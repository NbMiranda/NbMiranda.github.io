import { useCallback, useEffect, useRef, useState } from 'react'
import { askAi, hasAi, type ChatEvent } from './api'
import { localAnswer } from '../data/knowledge'
import { useI18n } from '../i18n'
import { Typewriter } from './typewriter'

export type Source = { source: string; section: string | null }
export type Msg = {
  role: 'user' | 'ai'
  text: string
  sources?: Source[]
  pending?: boolean
  related?: string[]
}

export function useChat() {
  const { lang } = useI18n()
  const [messages, setMessages] = useState<Msg[]>([])
  const [busy, setBusy] = useState(false)
  const abort = useRef<AbortController>()
  const typer = useRef<Typewriter>()

  useEffect(() => () => typer.current?.stop(), [])

  const patch = useCallback(
    (fn: (msg: Msg) => Msg) =>
      setMessages((m) => m.map((msg, i) => (i === m.length - 1 ? fn(msg) : msg))),
    []
  )

  const newTyper = useCallback(
    (onDone?: () => void) => {
      const t = new Typewriter(
        (text) => patch((msg) => ({ ...msg, pending: false, text })),
        onDone
      )
      typer.current = t
      return t
    },
    [patch]
  )

  const typeLocal = useCallback(
    (question: string) => {
      const hit = localAnswer(question, lang)

      patch((msg) => ({
        ...msg,
        pending: false,
        sources: [{ source: lang === 'en' ? 'local base' : 'base local', section: hit.section }],
        related: hit.related.slice(0, 3)
      }))

      return new Promise<void>((resolve) => {
        const t = newTyper(resolve)
        t.push(hit.answer)
        t.end()
      })
    },
    [lang, newTyper, patch]
  )

  const send = useCallback(
    async (question: string) => {
      const q = question.trim()
      if (!q || busy) return

      setBusy(true)
      typer.current?.stop()
      setMessages((m) => [...m, { role: 'user', text: q }, { role: 'ai', text: '', pending: true }])

      abort.current?.abort()
      abort.current = new AbortController()

      try {
        if (!hasAi) {
          await typeLocal(q)
          return
        }

        let streamed = false
        let vetado = false

        const done = new Promise<void>((resolve) => {
          const t = newTyper(resolve)

          void (async () => {
            try {
              for await (const event of askAi(q, lang, abort.current!.signal) as AsyncGenerator<ChatEvent>) {
                if (event.type === 'token') {
                  streamed = true
                  t.push(event.value)
                }

                if (event.type === 'sources') patch((msg) => ({ ...msg, sources: event.sources }))

                if (event.type === 'reset') {
                  vetado = true
                  t.stop()
                  patch((msg) => ({ ...msg, pending: false, text: '' }))
                  const recusa = newTyper(resolve)
                  recusa.push(event.text)
                  recusa.end()
                }

                if (event.type === 'error' && !streamed) {
                  await typeLocal(q)
                  resolve()
                  return
                }
              }
            } catch {
              await typeLocal(q)
              resolve()
              return
            }

            if (!vetado) t.end()
          })()
        })

        await done
      } finally {
        setBusy(false)
      }
    },
    [busy, lang, newTyper, patch, typeLocal]
  )

  const clear = useCallback(() => {
    abort.current?.abort()
    typer.current?.stop()
    setMessages([])
  }, [])

  return { messages, busy, send, clear, mode: hasAi ? 'rag' : 'local' } as const
}
