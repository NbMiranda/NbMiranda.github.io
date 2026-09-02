import { profile } from '../data/profile'
import { useT } from '../i18n'

const REPOS = [
  'https://github.com/NbMiranda/NbMiranda.github.io',
  'https://github.com/NbMiranda/NbMiranda.github.io/tree/main/apps/api-laravel',
  'https://github.com/NbMiranda/NbMiranda.github.io/tree/main/apps/ai-nest'
]

const STACKS = [
  ['React 18', 'TypeScript', 'Vite', 'Canvas 2D'],
  ['Laravel 13', 'PHP 8.4', 'PostgreSQL', 'Pest'],
  ['NestJS 11', 'TypeScript', 'Gemini / Groq', 'pgvector']
]

export function Arquitetura() {
  const t = useT()

  return (
    <section id="arquitetura" className="section section-arch">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-num">{t.arch.eyebrow}</span>
          <h2>
            {t.arch.title} <span className="red">{t.arch.titleAccent}</span>
          </h2>
          <p className="section-sub">{t.arch.sub}</p>
        </div>

        <div className="arch-grid">
          {t.arch.services.map((s, i) => (
            <article className="arch-card reveal" data-tilt key={s.name}>
              <header>
                <span className="arch-index">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{s.name}</h3>
                  <p className="arch-role">{s.role}</p>
                </div>
              </header>

              <p className="arch-detail">{s.detail}</p>

              <ul className="arch-facts">
                {s.facts.map(([value, label]) => (
                  <li key={label}>
                    <b>{value}</b>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>

              <div className="arch-stack">
                {STACKS[i].map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <footer>
                <span className="arch-host">{s.host}</span>
                <a href={REPOS[i]} target="_blank" rel="noopener">
                  {t.arch.seeCode} ↗
                </a>
              </footer>
            </article>
          ))}
        </div>

        <div className="arch-flow reveal">
          <h3>{t.arch.flowTitle}</h3>
          <ol>
            {t.arch.flow.map(([step, detail], i) => (
              <li key={step}>
                <span className="arch-step">{i + 1}</span>
                <b>{step}</b>
                <em>{detail}</em>
              </li>
            ))}
          </ol>
          <p className="arch-note">{t.arch.note}</p>
        </div>

        <a className="arch-cta reveal" href={profile.githubUrl} target="_blank" rel="noopener">
          {t.arch.cta} {profile.github} <span>→</span>
        </a>
      </div>
    </section>
  )
}
