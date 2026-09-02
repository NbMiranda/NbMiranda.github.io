import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skillIcons, skillLevels } from '../data/profile'
import { useI18n } from '../i18n'

gsap.registerPlugin(ScrollTrigger)

export function Skills() {
  const { t, lang } = useI18n()
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const trackEl = track.current
    if (!trackEl) return
    if (matchMedia('(max-width: 900px)').matches) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const distance = () => trackEl.scrollWidth - innerWidth + 96

      const tween = gsap.to(trackEl, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => '+=' + distance(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1
        }
      })

      gsap.utils.toArray<HTMLElement>('.skill-card').forEach((card) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 92%' }
        })

        card.querySelectorAll<HTMLElement>('.bars i').forEach((bar, k) => {
          gsap.to(bar, {
            width: bar.dataset.lvl + '%',
            duration: 0.9,
            delay: k * 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 88%' }
          })
        })
      })
    }, root)

    return () => ctx.revert()
  }, [lang])

  return (
    <section id="skills" className="section section-skills" ref={root}>
      <div className="skills-head">
        <div className="container">
          <span className="section-num">{t.skills.eyebrow}</span>
          <h2>
            {t.skills.title} <span className="red">{t.skills.titleAccent}</span>
          </h2>
          <p className="section-sub">{t.skills.sub}</p>
        </div>
      </div>

      <div className="skills-rail">
        <div className="skills-track" ref={track}>
          {t.skills.cards.map((card, i) => (
            <article className="skill-card" data-tilt key={card.title}>
              <div className="skill-head">
                <div className="skill-ico">{skillIcons[i]}</div>
                <span className="skill-index">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <ul className="bars">
                {card.bars.map((name, k) => (
                  <li key={name}>
                    <span>
                      {name}
                      <em>{skillLevels[i][k]}</em>
                    </span>
                    <i data-lvl={skillLevels[i][k]} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
