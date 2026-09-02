import { Injectable } from '@nestjs/common'
import { chunks } from '../knowledge/generated'
import type { Chunk } from './rag.service'

const STOPWORDS = new Set([
  'o', 'a', 'os', 'as', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas',
  'por', 'para', 'pra', 'com', 'sem', 'que', 'qual', 'quais', 'como', 'onde', 'quando', 'ele', 'ela',
  'seu', 'sua', 'e', 'ou', 'me', 'meu', 'minha', 'ser', 'esta', 'este', 'isso', 'tem', 'ja', 'nathan'
])

const EN_PT: Record<string, string> = {
  who: 'quem', whos: 'quem', about: 'sobre', bio: 'perfil', profile: 'perfil',
  work: 'trabalho', works: 'trabalho', working: 'trabalho', job: 'trabalho', role: 'cargo',
  company: 'empresa', experience: 'experiencia', career: 'carreira', years: 'anos',
  education: 'formacao', degree: 'formacao', university: 'faculdade', studied: 'estudou',
  age: 'idade', old: 'idade', born: 'nasceu', live: 'mora', lives: 'mora', living: 'mora',
  city: 'cidade', from: 'origem', remote: 'remoto',
  stack: 'stack', skills: 'habilidades', languages: 'linguagens', language: 'linguagens',
  technologies: 'tecnologias', technology: 'tecnologias', tools: 'ferramentas',
  backend: 'backend', frontend: 'frontend', database: 'banco', databases: 'banco',
  infrastructure: 'infraestrutura', deploy: 'deploy', integrations: 'integracoes',
  integration: 'integracoes', payment: 'pagamento', messaging: 'mensageria',
  agent: 'agente', agents: 'agentes', assistant: 'assistente', memory: 'memoria',
  search: 'busca', model: 'modelo', production: 'producao', quality: 'qualidade',
  tests: 'testes', testing: 'testes', review: 'review',
  site: 'site', website: 'site', built: 'construido', build: 'construido', made: 'feito',
  code: 'codigo', repository: 'repositorio', games: 'jogos', game: 'jogo',
  hire: 'contratar', hiring: 'contratar', freelance: 'freelance', available: 'disponivel',
  price: 'preco', rate: 'preco', contact: 'contato', reach: 'contato'
}

const normalize = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ')

const tokenize = (t: string) =>
  normalize(t)
    .split(/\s+/)
    .map((w) => EN_PT[w] ?? w)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))

@Injectable()
export class LocalRetrieverService {
  private readonly docs = chunks.map((c) => ({
    ...c,
    tokens: [...tokenize(c.content), ...tokenize(c.title ?? ''), ...tokenize(c.section ?? '')]
  }))

  private readonly idf = (() => {
    const df = new Map<string, number>()
    for (const doc of this.docs) {
      for (const term of new Set(doc.tokens)) df.set(term, (df.get(term) ?? 0) + 1)
    }
    const idf = new Map<string, number>()
    for (const [term, count] of df) idf.set(term, Math.log(1 + this.docs.length / count))
    return idf
  })()

  private readonly avgLen =
    this.docs.reduce((sum, d) => sum + d.tokens.length, 0) / Math.max(1, this.docs.length)

  private fallback(limit: number): Chunk[] {
    return this.docs
      .map((doc, id) => ({
        id,
        content: doc.content,
        source: doc.source,
        section: doc.section,
        distance: 0.9
      }))
      .filter((doc) => doc.source.startsWith('01-'))
      .slice(0, limit)
  }

  retrieve(question: string, limit = 4): Chunk[] {
    const terms = tokenize(question)
    if (terms.length === 0) return []

    const K1 = 1.4
    const B = 0.72

    const scored = this.docs.map((doc, id) => {
      let score = 0

      for (const term of new Set(terms)) {
        const tf = doc.tokens.filter((t) => t === term || (term.length > 4 && t.startsWith(term))).length
        if (tf === 0) continue

        const idf = this.idf.get(term) ?? Math.log(1 + this.docs.length)
        score += idf * ((tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * doc.tokens.length) / this.avgLen)))
      }

      return {
        id,
        content: doc.content,
        source: doc.source,
        section: doc.section,
        distance: 1 / (1 + score),
        score
      }
    })

    const ranked = scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score)
    if (ranked.length === 0) return this.fallback(limit)

    const selected = ranked.slice(0, limit)

    const bestSource = ranked[0].source
    const siblings = ranked
      .slice(limit)
      .filter((s) => s.source === bestSource && s.score > ranked[0].score * 0.25)
      .slice(0, 2)

    return [...selected, ...siblings].map(({ score: _score, ...chunk }) => chunk)
  }
}
