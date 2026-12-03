import { iaIcons, wppLink } from '../data/profile'
import { useT } from '../i18n'
import { openChat } from './ChatDock'
import { RichText } from './RichText'

export function IA() {
  const t = useT()

  return (
    <section id="ia" className="section section-ia">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-num">{t.ia.eyebrow}</span>
          <h2>
            {t.ia.title} <span className="red">{t.ia.titleAccent}</span>
          </h2>
          <p className="section-sub">{t.ia.sub}</p>
        </div>

        <div className="ia-grid">
          <article className="ia-feature reveal">
            <div className="ia-badge">
              <span className="pulse-dot" /> {t.ia.badge}
            </div>
            <h3>{t.ia.featureTitle}</h3>
            <RichText text={t.ia.featureText} />

            <ul className="ia-list">
              {t.ia.bullets.map(([label, rest]) => (
                <li key={label}>
                  <b>{label}</b> {rest}
                </li>
              ))}
            </ul>

            <div className="ia-tags">
              {['LangChain', 'LangGraph', 'RAG', 'pgvector', 'WhatsApp API', 'Python', 'Docker'].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="ia-actions">
              <a
                href={wppLink('Oi Nathan! Quero saber mais sobre sua assistente de IA.')}
                target="_blank"
                rel="noopener"
                className="btn btn-primary"
                data-magnetic
              >
                {t.ia.ctaWpp} <span>→</span>
              </a>
              <button className="btn btn-ask" onClick={openChat}>
                <i />
                {t.ia.ctaChat}
              </button>
            </div>
          </article>

          <div className="ia-side">
            {t.ia.cards.map((card, i) => (
              <article
                className={'ia-card reveal' + (i === t.ia.cards.length - 1 ? ' highlight' : '')}
                data-tilt
                key={card.title}
              >
                <div className="skill-ico">{iaIcons[i]}</div>
                <h4>{card.title}</h4>
                <RichText text={card.text} />
              </article>
            ))}
          </div>
        </div>

        <article className="ia-feature ia-product reveal">
          <div className="ia-badge">
            <span className="pulse-dot" /> {t.ia.agenora.badge}
          </div>
          <h3>{t.ia.agenora.title}</h3>
          <RichText text={t.ia.agenora.text} />

          <ul className="ia-list">
            {t.ia.agenora.bullets.map(([label, rest]) => (
              <li key={label}>
                <b>{label}</b> {rest}
              </li>
            ))}
          </ul>

          <div className="ia-tags">
            {['NestJS', 'WhatsApp', 'LLM', 'Google Calendar', 'PWA'].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="ia-actions">
            <a href="https://agenora.com.br" target="_blank" rel="noopener" className="btn btn-primary" data-magnetic>
              {t.ia.agenora.cta} <span>→</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
