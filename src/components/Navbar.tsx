import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import type { Language } from '../i18n/types'
import { MonogramIM } from './MonogramIM'
import { MusicPlayer } from './MusicPlayer'

const NAV_IDS = [
  'home',
  'about',
  'journey',
  'research',
  'projects',
  'learning',
  'gallery',
  'contact',
] as const

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'am', label: 'አማ' },
  { code: 'om', label: 'OROMO' },
]

export function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [activeId, setActiveId] = useState<string>('home')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.05, 0.25, 0.5] },
    )
    NAV_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className={scrolled ? 'site-nav site-nav--scrolled' : 'site-nav'}>
      <div className="site-nav__inner">
        <a
          href="#home"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('home')
          }}
        >
          <MonogramIM size={34} />
          <span className="brand-mark__text">
            <strong>Iyob Mulisa</strong>
          </span>
        </a>

        <nav className="nav-links" aria-label={t.a11y.mainNav}>
          {NAV_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeId === id ? 'nav-link nav-link--active' : 'nav-link'}
              onClick={(e) => {
                e.preventDefault()
                scrollTo(id)
              }}
            >
              {t.nav[id]}
              {activeId === id && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="nav-link__underline"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="lang-switch" role="group" aria-label={t.a11y.languageSelector}>
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                className={lang === opt.code ? 'lang-btn lang-btn--active' : 'lang-btn'}
                onClick={() => setLang(opt.code)}
                aria-pressed={lang === opt.code}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <MusicPlayer />

          <button
            type="button"
            className="theme-btn"
            onClick={toggleTheme}
            aria-label={t.a11y.toggleTheme}
            title={theme === 'obsidian' ? t.nav.themeLight : t.nav.themeDark}
          >
            {theme === 'obsidian' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.a11y.closeMenu : t.a11y.openMenu}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-drawer__inner">
              <div className="mobile-nav-grid">
                {NAV_IDS.map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={activeId === id ? 'mobile-nav-link mobile-nav-link--active' : 'mobile-nav-link'}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(id)
                    }}
                  >
                    {t.nav[id]}
                  </a>
                ))}
              </div>
              <div className="mobile-drawer__footer">
                <div className="lang-switch" role="group" aria-label={t.a11y.languageSelector}>
                  {LANG_OPTIONS.map((opt) => (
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
                <button type="button" className="btn btn-ghost mobile-theme-btn" onClick={toggleTheme}>
                  {theme === 'obsidian' ? <Sun size={15} /> : <Moon size={15} />}
                  <span>{theme === 'obsidian' ? t.nav.themeLight : t.nav.themeDark}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
