import { useEffect, useRef } from 'react'
import { useT } from '../i18n'
import type { Msg } from '../lib/useChat'

export function ChatMessages({
  messages,
  empty,
  onAsk
}: {
  messages: Msg[]
  empty: React.ReactNode
  onAsk?: (question: string) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const t = useT()

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  return (
    <div className="aichat-log" ref={ref} role="log" aria-live="polite">
      {messages.length === 0 && empty}

      {messages.map((m, i) => (
        <div className={'aichat-msg ' + m.role} key={i}>
          <span className="aichat-who">{m.role === 'user' ? t.chat.you : 'ai'}</span>
          <div className="aichat-body">
            {m.pending ? (
              <span className="aichat-dots" aria-label={t.chat.typing}>
                <i />
                <i />
                <i />
              </span>
            ) : (
              m.text
            )}
            {!m.pending && m.text && <span className="aichat-typing" />}
            {m.sources?.length ? (
              <div className="aichat-sources">
                {m.sources.map((s, k) => (
                  <span key={k}>{s.section ?? s.source}</span>
                ))}
              </div>
            ) : null}

            {!m.pending && m.related?.length && onAsk ? (
              <div className="aichat-related">
                <span>{t.chat.related}</span>
                {m.related.map((r) => (
                  <button key={r} onClick={() => onAsk(r)}>
                    {r}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  )
}
