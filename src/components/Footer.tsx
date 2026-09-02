import { useT } from '../i18n'

export function Footer() {
  const t = useT()

  return (
    <footer className="footer">
      <div className="container footer-in">
        <span>© {new Date().getFullYear()} Nathan Barros Miranda</span>
        <span className="footer-mid">{t.footer.made}</span>
        <a href="#hero" className="to-top" data-magnetic>
          {t.footer.top} ↑
        </a>
      </div>
    </footer>
  )
}
