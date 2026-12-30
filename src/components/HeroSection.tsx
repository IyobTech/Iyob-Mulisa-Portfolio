import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Compass, Sparkles, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG } from '../data/profile'
import { assetUrl } from '../utils/assetUrl'
import { EthiopianAstrolabeCanvas } from './EthiopianAstrolabeCanvas'
import { MonogramIM } from './MonogramIM'
import { OptionalMedia } from './OptionalMedia'

export function HeroSection() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement | null>(null)
  const [simpleOpen, setSimpleOpen] = useState(false)
  const [portraitLoaded, setPortraitLoaded] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const artY = useTransform(scrollYProgress, [0, 1], [0, 72])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 32])

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" ref={sectionRef} className="hero-section">
      {/* Ambient architectural lighting backdrop */}
      <div className="hero-ambient" aria-hidden="true">
        <div className="hero-ambient__emerald" />
        <div className="hero-ambient__gold" />
        <div className="hero-ambient__geometry" />
      </div>

      <div className="container hero-grid">
        {/* Left editorial column */}
        <motion.div className="hero-copy" style={{ y: copyY }}>
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.hero.name}
          </motion.h1>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.hero.tagline}
          </motion.p>

          <motion.p
            className="hero-statement"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.hero.statement}
          </motion.p>

          <motion.div
            className="hero-descriptions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>{t.hero.description}</p>
            <p className="hero-descriptions__sub">{t.hero.additional}</p>
          </motion.div>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" className="btn btn-primary" onClick={() => jumpTo('journey')}>
              <span>{t.hero.ctaJourney}</span>
              <ArrowRight size={16} />
            </button>
            <button type="button" className="btn btn-emerald" onClick={() => jumpTo('projects')}>
              <span>{t.hero.ctaProjects}</span>
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => jumpTo('contact')}>
              <span>{t.hero.ctaConnect}</span>
            </button>
          </motion.div>

          <motion.div
            className="hero-simple-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.68 }}
          >
            <button
              type="button"
              className="hero-simple-trigger"
              onClick={() => setSimpleOpen((v) => !v)}
              aria-expanded={simpleOpen}
            >
              <Compass size={15} />
              <span>{t.hero.simpleIntroTrigger}</span>
            </button>

            <AnimatePresence>
              {simpleOpen && (
                <motion.div
                  className="simple-intro-panel"
                  initial={{ opacity: 0, height: 0, y: -6 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -6 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="simple-intro-panel__head">
                    <h3>{t.hero.simpleIntroTitle}</h3>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => setSimpleOpen(false)}
                      aria-label={t.hero.simpleIntroClose}
                    >
                      <X size={16} />
                    </button>
                  </div>
                  {t.hero.simpleIntroBody.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Right visual sanctuary: Ethiopian Futurism art + 3D Astrolabe + replaceable portrait slot */}
        <motion.div
          className="hero-visual"
          style={{ y: artY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="sanctuary-frame">
            <img
              src={assetUrl(PROFILE_CONFIG.assets.heroArt)}
              alt={t.hero.artLabel}
              className="sanctuary-frame__backdrop"
              loading="eager"
            />
            <div className="sanctuary-frame__vignette" aria-hidden="true" />

            {/* Live Three.js concentric rings & emerald prism overlay */}
            <EthiopianAstrolabeCanvas className="sanctuary-frame__three" />

            {/* Architectural corner braces */}
            <span className="corner-brace corner-brace--tl" aria-hidden="true" />
            <span className="corner-brace corner-brace--tr" aria-hidden="true" />
            <span className="corner-brace corner-brace--bl" aria-hidden="true" />
            <span className="corner-brace corner-brace--br" aria-hidden="true" />

            {/* Real portrait slot: displays photo seamlessly once uploadedAssets.portrait is true */}
            <OptionalMedia
              src={PROFILE_CONFIG.assets.portrait}
              alt={t.hero.portraitAlt}
              className="sanctuary-frame__portrait"
              loading="eager"
              enabled={Boolean(PROFILE_CONFIG.uploadedAssets.portrait)}
              onLoaded={setPortraitLoaded}
              fallback={
                <div className="portrait-plate">
                  <div className="portrait-plate__ring">
                    <MonogramIM size={58} />
                  </div>
                  <p className="portrait-plate__title">{t.hero.portraitSlotTitle}</p>
                  <p className="portrait-plate__hint">{t.hero.portraitSlotHint}</p>
                </div>
              }
            />

            <div className="sanctuary-frame__caption">
              <Sparkles size={12} />
              <span>{portraitLoaded ? t.hero.name : t.hero.artLabel}</span>
            </div>
          </div>

          <div className="hero-side-quote">
            <span>{t.hero.supportingTagline}</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        className="scroll-cue"
        onClick={() => jumpTo('about')}
        aria-label={t.hero.scrollHint}
      >
        <span className="scroll-cue__text">{t.hero.scrollHint}</span>
        <span className="scroll-cue__line">
          <ArrowDown size={14} />
        </span>
      </button>
    </section>
  )
}
