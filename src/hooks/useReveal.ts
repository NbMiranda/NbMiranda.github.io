import { useEffect } from 'react'

const REDUCED = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function countUp(node: HTMLElement) {
  const target = Number(node.dataset.count)
  if (Number.isNaN(target)) return

  if (REDUCED()) {
    node.textContent = String(target)
    return
  }

  const dur = 1400
  const t0 = performance.now()
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur)
    node.textContent = String(Math.round(target * (1 - Math.pow(1 - k, 4))))
    if (k < 1) requestAnimationFrame(step)
  }
  step(t0)
}

const inViewport = (el: HTMLElement) => {
  const r = el.getBoundingClientRect()
  return r.top < innerHeight * 0.92 && r.bottom > 0
}

export function useReveal() {
  useEffect(() => {
    const activate = (el: HTMLElement) => {
      if (el.classList.contains('in')) return
      el.classList.add('in')

      el.querySelectorAll<HTMLElement>('.bars i').forEach((b, k) => {
        const fill = () => (b.style.width = b.dataset.lvl + '%')
        REDUCED() ? fill() : setTimeout(fill, 40 + k * 55)
      })

      el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          io.unobserve(e.target)
          activate(e.target as HTMLElement)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
    )

    let index = 0

    const scan = () => {
      document.querySelectorAll<HTMLElement>('.reveal:not(.in)').forEach((el) => {
        if (inViewport(el)) {
          io.unobserve(el)
          activate(el)
          return
        }

        if (el.dataset.revealWatched) return
        el.dataset.revealWatched = '1'
        el.style.transitionDelay = (index++ % 3) * 45 + 'ms'
        io.observe(el)
      })
    }

    scan()

    let queued: number | undefined
    const mo = new MutationObserver(() => {
      if (queued) return
      queued = window.setTimeout(() => {
        queued = undefined
        scan()
      }, 60)
    })
    mo.observe(document.body, { childList: true, subtree: true })

    addEventListener('scroll', scan, { passive: true })
    addEventListener('resize', scan)

    return () => {
      io.disconnect()
      mo.disconnect()
      removeEventListener('scroll', scan)
      removeEventListener('resize', scan)
      if (queued) clearTimeout(queued)
    }
  }, [])
}
