import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG } from '../data/profile'
import type { Language } from '../i18n/types'
import { GitHubIcon } from './BrandIcons'
import { MonogramIM } from './MonogramIM'

const NAV_IDS = ['home', 'about', 'journey', 'research', 'projects', 'learning', 'gallery', 'contact'] as const
const LANGS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'am', label: 'አማ' },
  { code: 'om', label: 'OROMO' },
]

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { lang, setLang, t } = useLanguage()
  const year = CURRENT_YEAR

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="site-footer">
      <div className="tibeb-border-strip" aria-hidden="true" />
      <div className="container site-footer__inner">
        <div className="footer-brand">
          <div className="footer-brand__mark">
            <MonogramIM size={42} />
            <div>
              <strong>{PROFILE_CONFIG.fullName}</strong>
              <p>{t.footer.tagline}</p>
            </div>
          </div>
          <p className="footer-closing">{t.footer.closing}</p>
        </div>

        <div className="footer-col">
          <h4>{t.footer.navHeading}</h4>
          <ul>
            {NAV_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(id)
                  }}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>{t.footer.langHeading}</h4>
          <div className="lang-switch footer-lang">
            {LANGS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                className={lang === opt.code ? 'lang-btn lang-btn--active' : 'lang-btn'}
                onClick={() => setLang(opt.code)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <h4 className="footer-col__subhead">{t.footer.connectHeading}</h4>
          <a
            href={PROFILE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="footer-github"
          >
            <GitHubIcon size={16} />
            <span>github.com/IyobTech</span>
          </a>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>
          © {year} {t.footer.rights}
        </span>
        <span>{t.footer.builtNote}</span>
      </div>
    </footer>
  )
}
