import { useEffect, useState } from 'react'

export function useScroll(sectionIds: string[]) {
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    const onScroll = () => {
      const st = scrollY
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? (st / max) * 100 : 0)
      setScrolled(st > 40)
      let idx = -1
      sectionIds.forEach((id, i) => {
        const s = document.getElementById(id)
        if (s && s.offsetTop - 140 <= st) idx = i
      })
      setActive(idx)
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [sectionIds])

  return { progress, scrolled, active }
}
