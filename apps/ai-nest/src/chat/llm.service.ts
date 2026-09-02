import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

export type ChatMessage = { role: 'system' | 'user'; content: string }
export type Provider = 'gemini' | 'groq'

export class LlmError extends Error {
  constructor(
    readonly status: number,
    readonly userMessage: string,
    readonly retryable: boolean
  ) {
    super(`llm_failed_${status}`)
  }
}

function explain(provider: Provider, status: number, body: string): LlmError {
  const keyVar = provider === 'groq' ? 'GROQ_API_KEY' : 'GEMINI_API_KEY'

  if (status === 401 || status === 403) {
    return new LlmError(status, `A chave em ${keyVar} foi recusada pelo provedor.`, false)
  }

  if (status === 404 && provider === 'gemini') {
    return new LlmError(
      status,
      'O modelo não existe para esta credencial. Chave do Gemini Code Assist / Cloud não serve para gerar conteúdo: ' +
        'gere uma chave de API em aistudio.google.com/apikey (começa com "AIza") ou use GROQ_API_KEY.',
      false
    )
  }

  if (status === 404) {
    return new LlmError(status, 'O modelo configurado não existe para esta conta.', false)
  }

  if (status === 429) {
    return new LlmError(status, 'A cota do provedor estourou. Tente de novo em alguns minutos.', true)
  }

  if (status >= 500) {
    return new LlmError(status, 'O provedor está sobrecarregado agora.', true)
  }

  return new LlmError(status, `O provedor recusou a chamada (${status}): ${body.slice(0, 120)}`, false)
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

@Injectable()
export class LlmService {
  private readonly logger = new Logger(LlmService.name)

  constructor(private readonly config: ConfigService) {}

  get provider(): Provider {
    const configured = this.config.get<string>('LLM_PROVIDER')
    if (configured === 'groq' || configured === 'gemini') return configured
    return this.config.get<string>('GROQ_API_KEY') ? 'groq' : 'gemini'
  }

  get model(): string {
    return this.provider === 'groq'
      ? this.config.get<string>('GROQ_MODEL', 'llama-3.3-70b-versatile')
      : this.config.get<string>('GEMINI_MODEL', 'gemini-3.5-flash-lite')
  }

  get configured(): boolean {
    const key = this.provider === 'groq' ? 'GROQ_API_KEY' : 'GEMINI_API_KEY'
    return Boolean(this.config.get<string>(key))
  }

  async *stream(messages: ChatMessage[]): AsyncGenerator<string> {
    const attempts = 3

    for (let attempt = 1; attempt <= attempts; attempt++) {
      try {
        yield* this.provider === 'groq' ? this.streamGroq(messages) : this.streamGemini(messages)
        return
      } catch (error) {
        const retryable = error instanceof LlmError && error.retryable
        if (!retryable || attempt === attempts) throw error

        this.logger.warn(`Tentativa ${attempt} falhou (${String(error)}), repetindo…`)
        await sleep(400 * attempt)
      }
    }
  }

  private async *streamGroq(messages: ChatMessage[]): AsyncGenerator<string> {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${this.config.getOrThrow<string>('GROQ_API_KEY')}`
      },
      body: JSON.stringify({
        model: this.model,
        messages,
        temperature: 0.2,
        max_tokens: Number(this.config.get('MAX_OUTPUT_TOKENS', 600)),
        stream: true
      })
    })

    if (!res.ok || !res.body) {
      const body = await res.text()
      this.logger.error(`Groq respondeu ${res.status}: ${body.slice(0, 200)}`)
      throw explain('groq', res.status, body)
    }

    for await (const payload of sseChunks(res.body)) {
      if (payload === '[DONE]') return
      try {
        const json = JSON.parse(payload) as { choices?: { delta?: { content?: string } }[] }
        const token = json.choices?.[0]?.delta?.content
        if (token) yield token
      } catch {
      }
    }
  }

  private async *streamGemini(messages: ChatMessage[]): AsyncGenerator<string> {
    const key = this.config.getOrThrow<string>('GEMINI_API_KEY')
    const system = messages.find((m) => m.role === 'system')?.content ?? ''
    const user = messages.filter((m) => m.role === 'user').map((m) => m.content).join('\n\n')

    const url =
      `https://generativelanguage.googleapis.com/v1beta/models/${this.model}` +
      `:streamGenerateContent?alt=sse&key=${key}`

    const call = (semThinking: boolean) =>
      fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [{ role: 'user', parts: [{ text: user }] }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: Number(this.config.get('MAX_OUTPUT_TOKENS', 600)),
            ...(semThinking ? { thinkingConfig: { thinkingBudget: 0 } } : {})
          }
        })
      })

    let res = await call(true)

    if (res.status === 400) {
      this.logger.log(`${this.model} não aceita thinkingConfig; repetindo sem o parâmetro`)
      res = await call(false)
    }

    if (!res.ok || !res.body) {
      const body = await res.text()
      this.logger.error(`Gemini respondeu ${res.status}: ${body.slice(0, 200)}`)
      throw explain('gemini', res.status, body)
    }

    for await (const payload of sseChunks(res.body)) {
      try {
        const json = JSON.parse(payload) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[]
        }
        const token = json.candidates?.[0]?.content?.parts?.[0]?.text
        if (token) yield token
      } catch {
      }
    }
  }
}

async function* sseChunks(body: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) return

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() ?? ''

    for (const line of lines) {
      const trimmed = line.trim()
      if (trimmed.startsWith('data:')) yield trimmed.slice(5).trim()
    }
  }
}
