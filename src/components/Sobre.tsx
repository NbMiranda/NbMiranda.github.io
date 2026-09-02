import { profile } from '../data/profile'
import { useT } from '../i18n'
import { RichText } from './RichText'

export function Sobre() {
  const t = useT()
  const term = t.sobre.term

  return (
    <section id="sobre" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-num">{t.sobre.eyebrow}</span>
          <h2>
            {t.sobre.title} <span className="red">{t.sobre.titleAccent}</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-text reveal">
            <RichText text={t.sobre.p1} />
            <RichText text={t.sobre.p2} />
            <RichText text={t.sobre.p3} />
            <RichText text={t.sobre.p4} />

            <div className="about-tags">
              {t.sobre.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="about-card reveal">
            <figure className="about-photo">
              <picture>
                <source srcSet="/nathan.webp" type="image/webp" />
                <img
                  src="/nathan.jpg"
                  width={760}
                  height={760}
                  alt={profile.name}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption>
                <b>{profile.name}</b>
                <span>{t.sobre.role}</span>
              </figcaption>
            </figure>

            <div className="term">
              <div className="term-bar">
                <i />
                <i />
                <i />
                <img className="term-avatar" src="/nathan.webp" alt="" width={26} height={26} loading="lazy" />
                <span>~/nathan</span>
              </div>
              <pre>
                <code>
                  <span className="c-g">$</span> whoami --full{'\n'}
                  <span className="c-r">{term.name.padEnd(8)}</span>: {profile.name}{'\n'}
                  <span className="c-r">{term.role.padEnd(8)}</span>: {term.roleValue}{'\n'}
                  <span className="c-r">{term.company.padEnd(8)}</span>: {profile.company}{'\n'}
                  <span className="c-r">{term.location.padEnd(8)}</span>: {term.locationValue}{'\n'}
                  <span className="c-r">{term.degree.padEnd(8)}</span>: {term.degreeValue}{'\n'}
                  <span className="c-r">{'github'.padEnd(8)}</span>: {profile.github}{'\n'}
                  {'\n'}
                  <span className="c-g">$</span> cat stack.json{'\n'}
                  {'{\n  '}
                  <span className="c-b">"backend"</span> : [<span className="c-y">"Laravel"</span>,{' '}
                  <span className="c-y">"Node.js"</span>, <span className="c-y">"Python"</span>],
                  {'\n  '}
                  <span className="c-b">"frontend"</span>: [<span className="c-y">"Vue.js"</span>,{' '}
                  <span className="c-y">"React"</span>, <span className="c-y">"TypeScript"</span>],
                  {'\n  '}
                  <span className="c-b">"data"</span>    : [<span className="c-y">"PostgreSQL"</span>,{' '}
                  <span className="c-y">"MySQL"</span>, <span className="c-y">"pgvector"</span>],
                  {'\n  '}
                  <span className="c-b">"infra"</span>   : [<span className="c-y">"Docker"</span>,{' '}
                  <span className="c-y">"Kubernetes"</span>, <span className="c-y">"CI/CD"</span>],
                  {'\n  '}
                  <span className="c-b">"ai"</span>      : [<span className="c-y">"LangChain"</span>,{' '}
                  <span className="c-y">"LangGraph"</span>, <span className="c-y">"RAG"</span>]{'\n}'}
                  {'\n\n'}
                  <span className="c-g">$</span> status{'\n'}
                  <span className="c-g">● {term.status}</span> {term.statusText}
                  <span className="caret">▊</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
