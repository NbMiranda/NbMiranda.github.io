import { useEffect } from 'react'

export function useMagnetic(deps: unknown[] = []) {
  useEffect(() => {
    if (matchMedia('(hover:none)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cleanups: (() => void)[] = []

    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect()
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${
          (e.clientY - r.top - r.height / 2) * 0.32
        }px)`
      }
      const leave = () => (el.style.transform = '')
      el.addEventListener('mousemove', move)
      el.addEventListener('mouseleave', leave)
      cleanups.push(() => {
        el.removeEventListener('mousemove', move)
        el.removeEventListener('mouseleave', leave)
      })
    })

    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
      let raf = 0

      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height

        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
          el.style.setProperty('--mx', (px * 100).toFixed(1) + '%')
          el.style.setProperty('--my', (py * 100).toFixed(1) + '%')
          el.style.transform =
            `perspective(900px) rotateX(${((0.5 - py) * 9).toFixed(2)}deg) ` +
            `rotateY(${((px - 0.5) * 11).toFixed(2)}deg) translateY(-6px) scale(1.012)`
        })
      }

      const leave = () => {
        cancelAnimationFrame(raf)
        el.style.transform = ''
      }

      el.addEventListener('mousemove', move)
      el.addEventListener('mouseleave', leave)
      cleanups.push(() => {
        cancelAnimationFrame(raf)
        el.removeEventListener('mousemove', move)
        el.removeEventListener('mouseleave', leave)
      })
    })

    return () => cleanups.forEach((c) => c())
  }, deps)
}
