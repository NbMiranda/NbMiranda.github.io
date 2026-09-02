import { FormEvent, useState } from 'react'
import { profile, WPP, WPP_DEFAULT } from '../data/profile'
import { useT } from '../i18n'
import { api, hasApi } from '../lib/api'
import { GithubIcon, LinkedinIcon, WppIcon } from './Icons'

export function Contato() {
  const t = useT()
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    setSending(true)
    if (!hasApi) return

    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    const ok = await api.contact({
      name: String(data.get('nome') ?? ''),
      email: String(data.get('email') ?? ''),
      subject: String(data.get('assunto') ?? '') || undefined,
      message: String(data.get('mensagem') ?? '')
    })

    if (ok) {
      form.reset()
      setSent(true)
      setSending(false)
      return
    }

    form.submit()
  }

  return (
    <section id="contato" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-num">{t.contato.eyebrow}</span>
          <h2>
            {t.contato.title} <span className="red">{t.contato.titleAccent}</span>
          </h2>
          <p className="section-sub">{t.contato.sub}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-side reveal">
            <a className="ctt" href={WPP_DEFAULT} target="_blank" rel="noopener">
              <div className="ctt-ico wpp">
                <WppIcon size={20} />
              </div>
              <div>
                <b>WhatsApp</b>
                <span>{profile.phoneLabel}</span>
              </div>
              <i>↗</i>
            </a>

            <a className="ctt" href={profile.githubUrl} target="_blank" rel="noopener">
              <div className="ctt-ico">
                <GithubIcon />
              </div>
              <div>
                <b>GitHub</b>
                <span>{profile.github}</span>
              </div>
              <i>↗</i>
            </a>

            <a className="ctt" href={profile.linkedin} target="_blank" rel="noopener">
              <div className="ctt-ico li">
                <LinkedinIcon />
              </div>
              <div>
                <b>LinkedIn</b>
                <span>nathan-barros-miranda</span>
              </div>
              <i>↗</i>
            </a>

            <div className="ctt static">
              <div className="ctt-ico">◉</div>
              <div>
                <b>{t.contato.location}</b>
                <span>{t.contato.locationValue}</span>
              </div>
            </div>

            <div className="ctt static">
              <div className="ctt-ico">◈</div>
              <div>
                <b>{t.contato.current}</b>
                <span>{t.contato.currentValue}</span>
              </div>
            </div>
          </div>

          <form
            className="contact-form reveal"
            action="https://formsubmit.co/nathanbmiranda@hotmail.com"
            method="POST"
            onSubmit={submit}
          >
            <input type="hidden" name="_subject" value="Novo contato pelo portfólio" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="text" name="_honey" style={{ display: 'none' }} />

            <div className="field">
              <input type="text" name="nome" id="f-nome" required placeholder=" " />
              <label htmlFor="f-nome">{t.contato.name}</label>
            </div>
            <div className="field">
              <input type="email" name="email" id="f-email" required placeholder=" " />
              <label htmlFor="f-email">{t.contato.email}</label>
            </div>
            <div className="field">
              <input type="text" name="assunto" id="f-assunto" placeholder=" " />
              <label htmlFor="f-assunto">{t.contato.subject}</label>
            </div>
            <div className="field">
              <textarea name="mensagem" id="f-msg" rows={5} required placeholder=" " />
              <label htmlFor="f-msg">{t.contato.message}</label>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={sending} data-magnetic>
              {sent ? t.contato.sent : sending ? t.contato.sending : <>{t.contato.send} <span>→</span></>}
            </button>

            <p className="form-note">
              {t.contato.formNote}{' '}
              <a href={`https://wa.me/${WPP}`} target="_blank" rel="noopener">
                {t.contato.formNoteLink}
              </a>
              .
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
