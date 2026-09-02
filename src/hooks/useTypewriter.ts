import { useEffect, useRef, useState } from 'react'

export function useTypewriter(words: string[]) {
  const [text, setText] = useState('')
  const timer = useRef<number>()

  useEffect(() => {
    let r = 0
    let c = 0
    let del = false

    const tick = () => {
      const word = words[r]
      c += del ? -1 : 1
      setText(word.slice(0, c))
      let delay = del ? 32 : 62
      if (!del && c === word.length) {
        del = true
        delay = 1900
      } else if (del && c === 0) {
        del = false
        r = (r + 1) % words.length
        delay = 260
      }
      timer.current = window.setTimeout(tick, delay)
    }
    tick()
    return () => window.clearTimeout(timer.current)
  }, [words])

  return text
}
