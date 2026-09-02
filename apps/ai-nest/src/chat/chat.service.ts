import { Injectable, Logger } from '@nestjs/common'
import { Chunk, RagService } from '../rag/rag.service'
import { classify, type Lang, REFUSAL, sanitize, systemPrompt } from './guardrails'
import { LlmError, LlmService } from './llm.service'
import { UsageService } from './usage.service'

export type ChatEvent =
  | { type: 'sources'; sources: { source: string; section: string | null }[] }
  | { type: 'token'; value: string }
  | { type: 'reset'; text: string }
  | { type: 'done' }
  | { type: 'error'; message: string }

@Injectable()
export class ChatService {
  private readonly logger = new Logger(ChatService.name)

  constructor(
    private readonly rag: RagService,
    private readonly llm: LlmService,
    private readonly usage: UsageService,
  ) {}

  async *ask(question: string, lang: Lang = 'pt'): AsyncGenerator<ChatEvent> {
    if (classify(question) === 'refuse') {
      const secao = lang === 'en' ? 'outside my scope' : 'fora do meu escopo'
      yield { type: 'sources', sources: [{ source: 'scope', section: secao }] }
      for (const pedaco of REFUSAL[lang].match(/.{1,3}/gs) ?? []) {
        yield { type: 'token', value: pedaco }
      }
      yield { type: 'done' }
      return
    }

    if (!this.llm.configured) {
      yield {
        type: 'error',
        message:
          'O serviço de IA está no ar, mas sem chave de LLM configurada. Defina GEMINI_API_KEY ou GROQ_API_KEY no ambiente do servidor.'
      }
      return
    }

    try {
      if (!(await this.usage.withinBudget())) {
        yield {
          type: 'error',
          message:
            'O orçamento diário de IA deste portfólio acabou. Tenta amanhã, ou chama o Nathan direto no WhatsApp.',
        }
        return
      }
    } catch (error) {
      this.logger.error(error)
      yield { type: 'error', message: 'O serviço de IA está indisponível agora. Tenta de novo em instantes.' }
      return
    }

    let chunks: Chunk[] = []

    try {
      chunks = await this.rag.retrieve(question, 5)
    } catch (error) {
      this.logger.error(error)
      yield { type: 'error', message: 'Não consegui buscar o contexto agora. Tenta de novo em instantes.' }
      return
    }

    yield {
      type: 'sources',
      sources: chunks.map((c) => ({ source: c.source, section: c.section })),
    }

    const context = chunks
      .map((c, i) => `[${i + 1}] (${c.source}${c.section ? ' · ' + c.section : ''})\n${c.content}`)
      .join('\n\n')

    let answer = ''
    const buffer: string[] = []

    try {
      for await (const token of this.llm.stream([
        { role: 'system', content: systemPrompt(lang) },
        { role: 'user', content: `TRECHOS:\n${context}\n\nPERGUNTA: ${question}` },
      ])) {
        answer += token
        buffer.push(token)

        if (answer.length < 60) continue
        if (buffer.length) {
          const saida = buffer.splice(0, buffer.length).join('')
          if (!answer.includes('```')) yield { type: 'token', value: saida }
        }
      }

      const limpo = sanitize(answer, lang)
      if (limpo !== answer) {
        yield { type: 'reset', text: limpo }
      } else if (buffer.length) {
        yield { type: 'token', value: buffer.join('') }
      }
    } catch (error) {
      this.logger.error(error)
      yield {
        type: 'error',
        message:
          error instanceof LlmError
            ? error.userMessage
            : 'O modelo não respondeu agora. Tenta de novo em instantes.'
      }
      return
    }

    try {
      await this.usage.record(context.length + answer.length)
    } catch (error) {
      this.logger.warn(error)
    }

    yield { type: 'done' }
  }
}
