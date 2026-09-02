import { useEffect, useState } from 'react'

const TIMEZONE = 'America/Sao_Paulo'

function now(locale: string) {
  return new Intl.DateTimeFormat(locale, {
    timeZone: TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(new Date())
}

export function useClock(locale: string) {
  const [time, setTime] = useState(() => now(locale))

  useEffect(() => {
    setTime(now(locale))
    const id = setInterval(() => setTime(now(locale)), 1000)
    return () => clearInterval(id)
  }, [locale])

  return time
}
