const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')
const AI_URL = (import.meta.env.VITE_AI_URL ?? '').replace(/\/$/, '')

export const hasApi = Boolean(API_URL)
export const hasAi = Boolean(AI_URL)

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T | null> {
  try {
    const res = await fetch(url, { signal })
    return res.ok ? ((await res.json()) as T) : null
  } catch {
    return null
  }
}

export type QStateRow = { state: string; q: number[]; visits: number }
export type ContactPayload = { name: string; email: string; subject?: string; message: string }

export const api = {
  visit: async (): Promise<void> => {
    if (!hasApi || sessionStorage.getItem('nm_visited')) return
    try {
      await fetch(`${API_URL}/api/stats/visit`, { method: 'POST' })
      sessionStorage.setItem('nm_visited', '1')
    } catch {
    }
  },

  contact: async (payload: ContactPayload): Promise<boolean> => {
    if (!hasApi) return false
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(payload)
      })
      return res.ok
    } catch {
      return false
    }
  },

  qtable: (signal?: AbortSignal) =>
    hasApi
      ? getJson<{ states: QStateRow[]; total_visits: number }>(`${API_URL}/api/qtable`, signal)
      : Promise.resolve(null),

  mergeQtable: async (states: QStateRow[]): Promise<boolean> => {
    if (!hasApi || states.length === 0) return false
    try {
      const res = await fetch(`${API_URL}/api/qtable/merge`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ states: states.slice(0, 100) })
      })
      return res.ok
    } catch {
      return false
    }
  }
}

export type ChatEvent =
  | { type: 'sources'; sources: { source: string; section: string | null }[] }
  | { type: 'token'; value: string }
  | { type: 'reset'; text: string }
  | { type: 'done' }
  | { type: 'error'; message: string }

export async function* askAi(
  question: string,
  lang: 'pt' | 'en',
  signal?: AbortSignal
): AsyncGenerator<ChatEvent> {
  if (!hasAi) {
    yield {
      type: 'error',
      message:
        lang === 'en'
          ? 'The AI service is not configured in this environment.'
          : 'O chat de IA ainda não está configurado neste ambiente.'
    }
    return
  }

  const res = await fetch(`${AI_URL}/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ question, lang }),
    signal
  })

  if (res.status === 429) {
    yield {
      type: 'error',
      message:
        lang === 'en'
          ? 'Easy there — too many questions in a short time. Try again in a bit.'
          : 'Calma lá — muitas perguntas em pouco tempo. Tenta de novo daqui a pouco.'
    }
    return
  }

  if (!res.ok || !res.body) {
    yield {
      type: 'error',
      message:
        lang === 'en'
          ? 'I could not reach the AI service right now.'
          : 'Não consegui falar com o serviço de IA agora.'
    }
    return
  }

  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const parts = buffer.split('\n\n')
    buffer = parts.pop() ?? ''

    for (const part of parts) {
      const line = part.trim()
      if (!line.startsWith('data:')) continue
      try {
        yield JSON.parse(line.slice(5).trim()) as ChatEvent
      } catch {
      }
    }
  }
}
