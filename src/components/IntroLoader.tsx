import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { MonogramIM } from './MonogramIM'

/**
 * Brief architectural entrance reveal (1.05s, skippable, disabled on reduced motion).
 */
export function IntroLoader() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => setVisible(false), 1150)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          role="status"
          aria-live="polite"
        >
          <motion.div
            className="intro-loader__inner"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="intro-loader__ring">
              <MonogramIM size={68} />
            </div>
            <p className="intro-loader__name">IYOB MULISA</p>
            <p className="intro-loader__sub">{t.loader.label}</p>
            <div className="intro-loader__bar" aria-hidden="true">
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <button
              type="button"
              className="intro-loader__skip"
              onClick={() => setVisible(false)}
            >
              {t.loader.skip}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
