import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitType from 'split-type'
import { heroStats, profile, WPP_DEFAULT } from '../data/profile'
import { useClock } from '../hooks/useClock'
import { useTypewriter } from '../hooks/useTypewriter'
import { useI18n } from '../i18n'
import { RichText } from './RichText'

gsap.registerPlugin(ScrollTrigger)

export function Hero() {
  const { t, lang } = useI18n()
  const typed = useTypewriter(t.hero.roles)
  const clock = useClock(t.code)
  const root = useRef<HTMLElement>(null)
  const photo = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const split = new SplitType('.hero-name', { types: 'chars' })

      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from(split.chars, { yPercent: 118, duration: 1.15, stagger: 0.028 }, 0.15)
        .from('.hero-photo-frame', { clipPath: 'inset(100% 0 0 0)', duration: 1.4 }, 0.1)
        .from('.hero-meta > *', { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, 0.75)

      gsap.to('.hero-photo-inner', {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      })

      gsap.to('.hero-name-wrap', {
        yPercent: -28,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      })
    }, root)

    return () => ctx.revert()
  }, [lang])

  useEffect(() => {
    const el = photo.current
    if (!el || matchMedia('(hover:none)').matches) return

    const move = (e: MouseEvent) => {
      const x = (e.clientX / innerWidth - 0.5) * 2
      const y = (e.clientY / innerHeight - 0.5) * 2
      gsap.to(el, { rotateY: x * 5, rotateX: -y * 4, duration: 0.9, ease: 'power3.out' })
    }

    addEventListener('mousemove', move)
    return () => removeEventListener('mousemove', move)
  }, [])

  return (
    <section id="hero" className="hero" ref={root}>
      <div className="hero-grid">
        <div className="hero-left">
          <div className="hero-name-wrap">
            <h1 className="hero-name">NATHAN</h1>
            <h1 className="hero-name outline">MIRANDA</h1>
          </div>

          <div className="hero-meta">
            <div className="hero-badge">
              <span className="pulse-dot" /> {t.hero.badge}
            </div>

            <div className="hero-role">
              <span className="prompt">$</span>
              <span>{typed}</span>
              <span className="caret">▊</span>
            </div>

            <RichText className="hero-desc" text={t.hero.desc} />

            <div className="hero-actions">
              <a href="#skills" className="btn btn-primary" data-magnetic>
                {t.hero.ctaStack} <span>→</span>
              </a>
              <a href={WPP_DEFAULT} target="_blank" rel="noopener" className="btn btn-ghost" data-magnetic>
                {t.hero.ctaWpp}
              </a>
            </div>
          </div>
        </div>

        <div className="hero-photo-frame" ref={photo}>
          <div className="hero-photo-inner">
            <picture>
              <source srcSet="/nathan.webp" type="image/webp" />
              <img src="/nathan.jpg" width={760} height={760} alt={profile.name} decoding="async" />
            </picture>
          </div>

          <div className="hero-clock">
            <span>{t.contato.locationValue}</span>
            <b>{clock}</b>
          </div>
        </div>
      </div>

      <div className="hero-stats reveal">
        {heroStats.map((n, i) => (
          <div className="stat" key={i}>
            <b data-count={n}>0</b>
            <span>{t.hero.stats[i]}</span>
          </div>
        ))}
      </div>

      <a href="#sobre" className="scroll-hint" aria-label={t.hero.scroll}>
        <span />
      </a>
    </section>
  )
}
