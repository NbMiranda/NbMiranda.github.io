import { useState } from 'react'
import { navLinks, WPP_DEFAULT } from '../data/profile'
import { useI18n } from '../i18n'
import { WppIcon } from './Icons'

export function Nav({ scrolled, active }: { scrolled: boolean; active: number }) {
  const [open, setOpen] = useState(false)
  const { t, lang, toggle } = useI18n()

  return (
    <>
      <header className={'nav' + (scrolled ? ' scrolled' : '')}>
        <a href="#hero" className="nav-logo" data-magnetic>
          &lt;NM/&gt;
        </a>

        <nav className="nav-links">
          {navLinks.map((l, i) => (
            <a key={l.href} href={l.href} className={'nav-link' + (i === active ? ' active' : '')}>
              {t.nav[l.key]}
            </a>
          ))}
        </nav>

        <button className="lang-toggle" onClick={toggle} title={t.nav.toggle} aria-label={t.nav.toggle}>
          <span className={lang === 'pt' ? 'on' : ''}>PT</span>
          <i />
          <span className={lang === 'en' ? 'on' : ''}>EN</span>
        </button>

        <a href={WPP_DEFAULT} target="_blank" rel="noopener" className="btn-wpp-nav" data-magnetic>
          <WppIcon />
          {t.nav.whatsapp}
        </a>

        <button
          className={'burger' + (open ? ' open' : '')}
          aria-label={t.nav.menu}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className={'mobile-menu' + (open ? ' open' : '')}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {t.nav[l.key]}
          </a>
        ))}
      </div>
    </>
  )
}
