import { AnimatePresence, motion } from 'framer-motion'
import { FileText, MapPin, Printer, X } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG } from '../data/profile'
import { assetUrl } from '../utils/assetUrl'

const MAP_COORDS: Record<string, { x: number; y: number }> = {
  ilfeta: { x: 110, y: 175 },
  ifaboru: { x: 255, y: 115 },
  ethiocoders: { x: 420, y: 175 },
  'ambo-stem': { x: 585, y: 115 },
  eaii: { x: 750, y: 170 },
}

export function AboutSection() {
  const { t } = useLanguage()
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ilfeta')
  const [profileOpen, setProfileOpen] = useState(false)

  const selectedNode =
    t.about.mapNodes.find((n) => n.id === selectedNodeId) ?? t.about.mapNodes[0]

  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Philosophy header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h2 className="section-title">{t.about.title}</h2>
          <p className="section-lead">{t.about.lead}</p>
        </motion.div>

        {/* Signature architectural quote + weave banner */}
        <motion.div
          className="weave-feature"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={assetUrl(PROFILE_CONFIG.assets.weaveBanner)}
            alt={t.about.bannerCaption}
            className="weave-feature__img"
            loading="lazy"
          />
          <div className="weave-feature__overlay">
            <blockquote className="weave-feature__quote">{t.about.philosophyQuote}</blockquote>
            <span className="media-label">{t.about.bannerCaption}</span>
          </div>
        </motion.div>

        {/* Six Core Principles */}
        <div className="tenets-grid">
          {t.about.tenets.map((item, idx) => (
            <motion.article
              key={item.title}
              className="tenet-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="tenet-item__num">{String(idx + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </motion.article>
          ))}
        </div>

        {/* Ethiopian Identity Manifesto + Printable Profile Action */}
        <div className="identity-panel">
          <div className="identity-panel__copy">
            <p className="eyebrow">{t.about.identityEyebrow}</p>
            <h3 className="identity-panel__title">{t.about.identityTitle}</h3>
            <p className="identity-panel__body">{t.about.identityBody}</p>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setProfileOpen(true)}
            >
              <FileText size={16} />
              <span>{t.about.profileCta}</span>
            </button>
          </div>

          <div className="identity-panel__visual">
            <img
              src={assetUrl(PROFILE_CONFIG.assets.cosmosArt)}
              alt={t.about.identityEyebrow}
              loading="lazy"
            />
          </div>
        </div>

        {/* Technology Evolution Progression */}
        <div className="evolution-block">
          <div className="tibeb-divider" aria-hidden="true">
            <span className="tibeb-diamond" />
          </div>
          <h3 className="subsection-title">{t.about.evolutionTitle}</h3>
          <div className="evolution-track">
            {t.about.evolutionSteps.map((s, idx) => (
              <motion.div
                key={s.step}
                className="evolution-step"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
              >
                <div className="evolution-step__head">
                  <span className="evolution-step__idx">{String(idx + 1).padStart(2, '0')}</span>
                  {idx < t.about.evolutionSteps.length - 1 && (
                    <span className="evolution-step__connector" aria-hidden="true" />
                  )}
                </div>
                <h4>{s.step}</h4>
                <p>{s.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive Journey Map */}
        <div className="journey-map-block">
          <div className="section-header">
            <p className="eyebrow">{t.about.mapEyebrow}</p>
            <h3 className="section-title section-title--sm">{t.about.mapTitle}</h3>
            <p className="section-lead">{t.about.mapLead}</p>
          </div>

          <div className="journey-map-card">
            <div className="journey-map-svg-wrap">
              <svg viewBox="0 0 860 280" className="journey-map-svg" role="img" aria-label={t.about.mapTitle}>
                <defs>
                  <linearGradient id="goldPathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#199770" />
                    <stop offset="50%" stopColor="#c8a258" />
                    <stop offset="100%" stopColor="#4ec4cf" />
                  </linearGradient>
                </defs>
                {/* Subtle topographic arc guides */}
                <path
                  d="M 40 220 Q 430 40 820 220"
                  fill="none"
                  stroke="rgba(200,162,88,0.12)"
                  strokeDasharray="4 6"
                  strokeWidth="1"
                />
                <path
                  d="M 80 70 Q 430 245 780 70"
                  fill="none"
                  stroke="rgba(25,151,112,0.14)"
                  strokeDasharray="4 6"
                  strokeWidth="1"
                />
                {/* Connecting trajectory */}
                <path
                  d="M 110 175 C 180 175, 190 115, 255 115 C 330 115, 345 175, 420 175 C 495 175, 515 115, 585 115 C 660 115, 680 170, 750 170"
                  fill="none"
                  stroke="url(#goldPathGrad)"
                  strokeWidth="2.4"
                  strokeOpacity="0.78"
                />
                {t.about.mapNodes.map((node, idx) => {
                  const pt = MAP_COORDS[node.id] ?? { x: 110 + idx * 160, y: 150 }
                  const isActive = node.id === selectedNode.id
                  return (
                    <g
                      key={node.id}
                      className="map-node"
                      transform={`translate(${pt.x}, ${pt.y})`}
                      onClick={() => setSelectedNodeId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelectedNodeId(node.id)
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isActive}
                      aria-label={node.name}
                    >
                      <circle r={isActive ? 24 : 16} className={isActive ? 'map-node__halo map-node__halo--active' : 'map-node__halo'} />
                      <circle r={isActive ? 9 : 6.5} className={isActive ? 'map-node__core map-node__core--active' : 'map-node__core'} />
                      <text y={idx % 2 === 0 ? 38 : -28} textAnchor="middle" className="map-node__idx">
                        {String(idx + 1).padStart(2, '0')}
                      </text>
                      <text y={idx % 2 === 0 ? 56 : -44} textAnchor="middle" className="map-node__label">
                        {node.name.split(' ').slice(0, 2).join(' ')}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>

            <div className="journey-map-detail">
              <div className="journey-map-detail__pills">
                {t.about.mapNodes.map((node, idx) => (
                  <button
                    key={node.id}
                    type="button"
                    className={node.id === selectedNode.id ? 'map-pill map-pill--active' : 'map-pill'}
                    onClick={() => setSelectedNodeId(node.id)}
                  >
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  <p className="journey-map-detail__phase">
                    <MapPin size={14} />
                    <span>{selectedNode.phase}</span>
                  </p>
                  <h4>{selectedNode.name}</h4>
                  <p>{selectedNode.summary}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Printable Personal Profile Modal */}
      <AnimatePresence>
        {profileOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProfileOpen(false)}
          >
            <motion.div
              className="modal-panel modal-panel--compact"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="profile-modal-title"
            >
              <div className="modal-head">
                <div>
                  <h3 id="profile-modal-title">{t.about.profileModalTitle}</h3>
                  <p>{t.about.profileModalSubtitle}</p>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => setProfileOpen(false)}
                  aria-label={t.a11y.closeModal}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="profile-facts">
                {t.about.profileFacts.map((fact) => (
                  <div key={fact.label} className="profile-fact-row">
                    <span>{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </div>
                ))}
              </div>
              <p className="modal-integrity-note">{t.about.profileModalNotice}</p>
              <div className="modal-actions">
                <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                  <Printer size={16} />
                  <span>{t.about.profilePrintBtn}</span>
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setProfileOpen(false)}>
                  {t.a11y.closeModal}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
