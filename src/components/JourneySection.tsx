import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, ImagePlus, LayoutList, Columns3 } from 'lucide-react'
import { useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG } from '../data/profile'
import { assetUrl } from '../utils/assetUrl'
import { OptionalMedia } from './OptionalMedia'

export function JourneySection() {
  const { t } = useLanguage()
  const [viewMode, setViewMode] = useState<'vertical' | 'horizontal'>('vertical')
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const hScrollRef = useRef<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  const shiftHorizontal = (dir: number) => {
    if (!hScrollRef.current) return
    hScrollRef.current.scrollBy({ left: dir * 460, behavior: 'smooth' })
  }

  const renderMilestoneVisual = (number: string, badge: string, placeholderNote: string, stages?: string[]) => {
    if (number === '01') {
      return (
        <div className="milestone-media">
          <img
            src={assetUrl(PROFILE_CONFIG.assets.motorsArt)}
            alt={badge}
            loading="lazy"
          />
          <span className="media-label milestone-media__badge">{badge}</span>
        </div>
      )
    }

    if (number === '02') {
      return (
        <div className="milestone-media milestone-media--plate">
          <OptionalMedia
            src={PROFILE_CONFIG.assets.certMinistry}
            alt={badge}
            enabled={Boolean(PROFILE_CONFIG.uploadedAssets.certMinistry)}
            fallback={
              <div className="editorial-plate">
                <span className="editorial-plate__num">II</span>
                <p className="editorial-plate__title">Grade 8 Ministry Examination</p>
                <p className="editorial-plate__sub">→ Ambo Ifa Boru Special Boarding Secondary School</p>
                <span className="editorial-plate__hint">
                  <ImagePlus size={13} />
                  {placeholderNote}
                </span>
              </div>
            }
          />
          <span className="media-label milestone-media__badge">{badge}</span>
        </div>
      )
    }

    if (number === '03') {
      return (
        <div className="milestone-media milestone-media--stages">
          <OptionalMedia
            src={PROFILE_CONFIG.assets.certEthiocoders}
            alt={badge}
            enabled={Boolean(PROFILE_CONFIG.uploadedAssets.certEthiocoders)}
            fallback={
              <div className="four-stage-plate">
                <div className="four-stage-grid">
                  {(stages ?? ['01', '02', '03', '04']).map((st) => (
                    <div key={st} className="four-stage-cell">
                      <CheckCircle2 size={16} />
                      <span>{st}</span>
                    </div>
                  ))}
                </div>
                <p className="editorial-plate__hint">
                  <ImagePlus size={13} />
                  {placeholderNote}
                </p>
              </div>
            }
          />
          <span className="media-label milestone-media__badge">{badge}</span>
        </div>
      )
    }

    if (number === '04') {
      return (
        <div className="milestone-media">
          <img
            src={assetUrl(PROFILE_CONFIG.assets.researchForgeArt)}
            alt={badge}
            loading="lazy"
          />
          <span className="media-label milestone-media__badge">{badge}</span>
        </div>
      )
    }

    if (number === '05') {
      return (
        <div className="milestone-media">
          <img
            src={assetUrl(PROFILE_CONFIG.assets.healthHubArt)}
            alt={badge}
            loading="lazy"
          />
          <span className="media-label milestone-media__badge">{badge}</span>
        </div>
      )
    }

    return (
      <div className="milestone-media">
        <img
          src={assetUrl(PROFILE_CONFIG.assets.aiScamArt)}
          alt={badge}
          loading="lazy"
        />
        <span className="media-label milestone-media__badge">{badge}</span>
      </div>
    )
  }

  return (
    <section id="journey" className="section journey-section">
      <div className="container">
        <div className="journey-top-row">
          <motion.div
            className="section-header journey-header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">{t.journey.eyebrow}</p>
            <h2 className="section-title">{t.journey.title}</h2>
            <p className="section-lead">{t.journey.lead}</p>
          </motion.div>

          {/* Desktop view switcher */}
          <div className="timeline-mode-toggle" role="group">
            <button
              type="button"
              className={viewMode === 'vertical' ? 'mode-btn mode-btn--active' : 'mode-btn'}
              onClick={() => setViewMode('vertical')}
              aria-pressed={viewMode === 'vertical'}
            >
              <LayoutList size={15} />
              <span>{t.journey.viewVertical}</span>
            </button>
            <button
              type="button"
              className={viewMode === 'horizontal' ? 'mode-btn mode-btn--active' : 'mode-btn'}
              onClick={() => setViewMode('horizontal')}
              aria-pressed={viewMode === 'horizontal'}
            >
              <Columns3 size={15} />
              <span>{t.journey.viewHorizontal}</span>
            </button>
          </div>
        </div>

        {/* Vertical Chronicle */}
        {viewMode === 'vertical' ? (
          <div ref={timelineRef} className="timeline-vertical">
            <div className="timeline-rail" aria-hidden="true">
              <motion.div className="timeline-rail__progress" style={{ scaleY }} />
            </div>

            {t.journey.milestones.map((m, idx) => (
              <motion.article
                key={m.number}
                className={idx % 2 === 1 ? 'milestone-row milestone-row--reverse' : 'milestone-row'}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="milestone-marker" aria-hidden="true">
                  <span>{m.number}</span>
                </div>

                <div className="milestone-content">
                  <div className="milestone-meta">
                    <span className="milestone-period">{m.period}</span>
                    <span className="milestone-sep">·</span>
                    <span className="milestone-place">{m.place}</span>
                  </div>
                  <h3 className="milestone-title">{m.title}</h3>
                  <p className="milestone-subtitle">{m.subtitle}</p>
                  <div className="milestone-body">
                    {m.narrative.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  {m.quote && <blockquote className="milestone-quote">{m.quote}</blockquote>}
                  <div className="milestone-lesson">
                    <span className="milestone-lesson__label">{m.lessonLabel}</span>
                    <p>{m.lesson}</p>
                  </div>
                </div>

                <div className="milestone-visual-col">
                  {renderMilestoneVisual(m.number, m.mediaBadge, m.placeholderNote, m.stages)}
                  <p className="milestone-slot-note">{m.placeholderNote}</p>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          /* Desktop Horizontal Track */
          <div className="timeline-horizontal-wrap">
            <div className="timeline-h-controls">
              <span className="timeline-h-hint">{t.journey.scrollPrompt}</span>
              <div className="timeline-h-arrows">
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => shiftHorizontal(-1)}
                  aria-label={t.a11y.previousItem}
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => shiftHorizontal(1)}
                  aria-label={t.a11y.nextItem}
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div ref={hScrollRef} className="timeline-h-track">
              {t.journey.milestones.map((m) => (
                <article key={m.number} className="timeline-h-card">
                  {renderMilestoneVisual(m.number, m.mediaBadge, m.placeholderNote, m.stages)}
                  <div className="timeline-h-card__body">
                    <div className="milestone-meta">
                      <span className="milestone-num-inline">{m.number}</span>
                      <span className="milestone-period">{m.period}</span>
                    </div>
                    <p className="milestone-place">{m.place}</p>
                    <h3 className="milestone-title">{m.title}</h3>
                    <p className="milestone-subtitle">{m.subtitle}</p>
                    {m.narrative.map((p, i) => (
                      <p key={i} className="timeline-h-card__p">
                        {p}
                      </p>
                    ))}
                    {m.quote && <blockquote className="milestone-quote">{m.quote}</blockquote>}
                    <div className="milestone-lesson">
                      <span className="milestone-lesson__label">{m.lessonLabel}</span>
                      <p>{m.lesson}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
