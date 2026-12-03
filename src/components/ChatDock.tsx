import { useEffect, useRef, useState } from 'react'
import { ChatMessages } from './ChatMessages'
import { useChat } from '../lib/useChat'
import { useT } from '../i18n'
import { WPP_DEFAULT } from '../data/profile'
import { WppIcon } from './Icons'

export const OPEN_CHAT = 'nm:open-chat'
export const openChat = () => dispatchEvent(new Event(OPEN_CHAT))

export function ChatDock() {
  const [open, setOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const t = useT()
  const { messages, busy, send, mode } = useChat()
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onOpen = () => setOpen(true)

    addEventListener('keydown', onKey)
    addEventListener(OPEN_CHAT, onOpen)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener(OPEN_CHAT, onOpen)
    }
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    void send(input)
    setInput('')
  }

  return (
    <>
      <div className={'dock' + (open ? ' open' : '') + (minimized ? ' minimized' : '')} role="dialog" aria-label={t.chat.title} aria-hidden={!open}>
        <div className="dock-head">
          <span className="aichat-dot" />
          <div className="dock-title">
            <b>{t.chat.title}</b>
            <span>{mode === 'rag' ? t.chat.modeRag : t.chat.modeLocal}</span>
          </div>
          <button className="dock-close" onClick={() => setMinimized((m) => !m)} aria-label={minimized ? t.chat.open : 'Minimizar'}>
            {minimized ? '▢' : '—'}
          </button>
          <button className="dock-close" onClick={() => setOpen(false)} aria-label={t.chat.close}>
            ✕
          </button>
        </div>

        <ChatMessages
          messages={messages}
          onAsk={send}
          empty={
            <div className="aichat-empty">
              <p>{t.chat.empty}</p>
            </div>
          }
        />

        {messages.length === 0 && (
          <div className="aichat-sugs">
            {t.chat.suggestions.slice(0, 3).map((s) => (
              <button key={s} onClick={() => send(s)} disabled={busy}>
                {s}
              </button>
            ))}
          </div>
        )}

        <form className="aichat-form" onSubmit={submit}>
          <input
            ref={inputRef}
            value={input}
            maxLength={400}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.chat.placeholder}
            aria-label={t.chat.inputLabel}
            disabled={busy}
          />
          <button type="submit" disabled={busy || !input.trim()}>
            {busy ? '…' : '→'}
          </button>
        </form>

        <a className="dock-wpp" href={WPP_DEFAULT} target="_blank" rel="noopener">
          <WppIcon size={15} />
          {t.chat.wpp}
        </a>
      </div>

      <button
        className={'dock-toggle' + (open ? ' open' : '')}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? t.chat.close : t.chat.open}
      >
        <span className="dock-toggle-icon">
          {open ? (
            '✕'
          ) : (
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z" strokeLinejoin="round" />
              <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
              <circle cx="12.5" cy="12" r="1" fill="currentColor" stroke="none" />
              <circle cx="16" cy="12" r="1" fill="currentColor" stroke="none" />
            </svg>
          )}
        </span>
        {!open && <span className="dock-tip">{t.chat.tip}</span>}
      </button>
    </>
  )
}
