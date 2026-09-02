import 'dotenv/config'

const GREEN = '\x1b[32m'
const RED = '\x1b[31m'
const DIM = '\x1b[2m'
const OFF = '\x1b[0m'

const ok = (msg: string) => console.log(`${GREEN}✓${OFF} ${msg}`)
const fail = (msg: string, hint: string) => {
  console.log(`${RED}✗${OFF} ${msg}\n  ${DIM}${hint}${OFF}`)
  process.exitCode = 1
}

async function checkGemini(key: string) {
  const model = process.env.GEMINI_MODEL ?? 'gemini-flash-latest'
  const base = 'https://generativelanguage.googleapis.com/v1beta'

  const list = await fetch(`${base}/models?key=${key}`)
  if (!list.ok) {
    return fail(
      `A chave foi recusada já na listagem de modelos (HTTP ${list.status}).`,
      'Gere uma nova em aistudio.google.com/apikey'
    )
  }
  ok('chave aceita para leitura')

  const gen = await fetch(`${base}/models/${model}:generateContent?key=${key}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: 'responda apenas: ok' }] }],
      generationConfig: { maxOutputTokens: 10 }
    })
  })

  if (gen.ok) return ok(`gerou conteúdo com ${model} — pronto para usar`)

  if (gen.status === 404 || gen.status === 503) {
    const alternativas = await workingModels(key)
    return fail(
      `A chave é válida, mas "${model}" não respondeu (HTTP ${gen.status}).`,
      alternativas.length
        ? `Modelos que funcionam nesta conta: ${alternativas.join(', ')}.\n  ` +
          `Ajuste GEMINI_MODEL no .env.`
        : 'Nenhum modelo respondeu agora — pode ser sobrecarga temporária do Google. Tente de novo em alguns minutos.'
    )
  }

  if (gen.status === 429) {
    return fail('Cota estourada (HTTP 429).', 'Espere alguns minutos ou troque de projeto.')
  }

  return fail(
    `Falhou ao gerar (HTTP ${gen.status}).`,
    (await gen.text()).slice(0, 200)
  )
}

async function workingModels(key: string): Promise<string[]> {
  const base = 'https://generativelanguage.googleapis.com/v1beta'
  const list = (await (await fetch(`${base}/models?key=${key}`)).json()) as {
    models: { name: string; supportedGenerationMethods?: string[] }[]
  }

  const candidatos = list.models
    .filter((m) => m.supportedGenerationMethods?.includes('generateContent'))
    .map((m) => m.name.replace('models/', ''))
    .filter((n) => /flash|pro/.test(n) && !/image|tts|audio|live|vision|preview/.test(n))
    .slice(0, 8)

  const bons: string[] = []
  for (const nome of candidatos) {
    const r = await fetch(`${base}/models/${nome}:generateContent?key=${key}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: 'ok' }] }],
        generationConfig: { maxOutputTokens: 5, thinkingConfig: { thinkingBudget: 0 } }
      })
    })
    if (r.ok) bons.push(nome)
    if (bons.length === 3) break
  }
  return bons
}

async function checkGroq(key: string) {
  const model = process.env.GROQ_MODEL ?? 'llama-3.3-70b-versatile'

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      messages: [{ role: 'user', content: 'responda apenas: ok' }],
      max_tokens: 10
    })
  })

  if (res.ok) return ok(`gerou conteúdo com ${model} — pronto para usar`)
  if (res.status === 401) {
    return fail('Chave recusada (HTTP 401).', 'Gere outra em console.groq.com/keys')
  }
  return fail(`Falhou ao gerar (HTTP ${res.status}).`, (await res.text()).slice(0, 200))
}

async function main() {
  const gemini = process.env.GEMINI_API_KEY
  const groq = process.env.GROQ_API_KEY
  const provider = process.env.LLM_PROVIDER ?? (groq ? 'groq' : 'gemini')

  console.log(`provedor: ${provider}\n`)

  if (provider === 'groq') {
    if (!groq) return fail('GROQ_API_KEY vazia.', 'Pegue em console.groq.com/keys')
    return checkGroq(groq)
  }

  if (!gemini) return fail('GEMINI_API_KEY vazia.', 'Pegue em aistudio.google.com/apikey')
  return checkGemini(gemini)
}

void main()
