import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2, Clock, ExternalLink, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG } from '../data/profile'
import type { ProjectCaseStudy } from '../i18n/types'
import { assetUrl } from '../utils/assetUrl'
import { GitHubIcon } from './BrandIcons'
import { OptionalMedia } from './OptionalMedia'

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null
  onClose: () => void
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { t } = useLanguage()
  const [simStage, setSimStage] = useState(0)

  const handleClose = () => {
    setSimStage(0)
    onClose()
  }

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSimStage(0)
        onClose()
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  const getVisual = (id: ProjectCaseStudy['id']) => {
    if (id === 'ambo-health-hub') {
      return {
        art: PROFILE_CONFIG.assets.healthHubArt,
        screenshot: PROFILE_CONFIG.assets.healthHubUi,
        hasScreenshot: Boolean(PROFILE_CONFIG.uploadedAssets.healthHubUi),
        demo: PROFILE_CONFIG.liveDemos.amboHealthHub,
      }
    }
    if (id === 'ai-scam-detector') {
      return {
        art: PROFILE_CONFIG.assets.aiScamArt,
        screenshot: PROFILE_CONFIG.assets.aiScamUi,
        hasScreenshot: Boolean(PROFILE_CONFIG.uploadedAssets.aiScamUi),
        demo: PROFILE_CONFIG.liveDemos.aiScamDetector,
      }
    }
    return {
      art: PROFILE_CONFIG.assets.motorsArt,
      screenshot: PROFILE_CONFIG.assets.photoIlfeta,
      hasScreenshot: Boolean(PROFILE_CONFIG.uploadedAssets.photoIlfeta),
      demo: null,
    }
  }

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.article
            className="modal-panel modal-panel--case"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            {(() => {
              const visual = getVisual(project.id)
              return (
                <>
                  <header className="case-head">
                    <div>
                      <p className="case-kicker">
                        <span>{project.number}</span>
                        <span>·</span>
                        <span>{project.category}</span>
                      </p>
                      <h3 id="case-study-title" className="case-title">
                        {project.title}
                      </h3>
                      <span className={`status-tag status-tag--${project.statusKind}`}>
                        {project.statusLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={handleClose}
                      aria-label={t.a11y.closeModal}
                    >
                      <X size={20} />
                    </button>
                  </header>

                  <div className="case-media">
                    <OptionalMedia
                      src={visual.screenshot}
                      alt={project.title}
                      enabled={visual.hasScreenshot}
                      fallback={
                        <img src={assetUrl(visual.art)} alt={project.mediaBadge} />
                      }
                    />
                    <span className="media-label case-media__badge">{project.mediaBadge}</span>
                  </div>

                  {/* Case-study structured flow */}
                  <div className="case-grid">
                    <div className="case-block">
                      <h4>{t.projects.caseStudyLabels.problem}</h4>
                      <p>{project.problem}</p>
                    </div>
                    <div className="case-block">
                      <h4>{t.projects.caseStudyLabels.research}</h4>
                      <p>{project.research}</p>
                    </div>
                    <div className="case-block">
                      <h4>{t.projects.caseStudyLabels.solution}</h4>
                      <p>{project.solution}</p>
                    </div>
                    <div className="case-block">
                      <h4>{t.projects.caseStudyLabels.interface}</h4>
                      <p>{project.interfaceNote}</p>
                    </div>
                  </div>

                  {/* System architecture diagram */}
                  <div className="case-arch">
                    <h4>{t.projects.caseStudyLabels.architecture}</h4>
                    <p>{project.architecture}</p>
                    <div className="arch-nodes">
                      {project.architectureNodes.map((node, idx) => (
                        <div key={node} className="arch-node">
                          <span>{String(idx + 1).padStart(2, '0')}</span>
                          <strong>{node}</strong>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Conceptual interactive workflow visualizer ONLY for AI Scam Detector */}
                  {project.id === 'ai-scam-detector' && (
                    <div className="ai-workflow-box">
                      <div className="ai-workflow-box__head">
                        <h4>{t.projects.caseStudyLabels.simulatorTitle}</h4>
                        <p>{t.projects.caseStudyLabels.simulatorNotice}</p>
                      </div>
                      <div className="ai-workflow-steps">
                        {t.projects.caseStudyLabels.simulatorStages.map((st, idx) => (
                          <button
                            key={st.label}
                            type="button"
                            className={idx === simStage ? 'wf-step wf-step--active' : 'wf-step'}
                            onClick={() => setSimStage(idx)}
                          >
                            <strong>{st.label}</strong>
                          </button>
                        ))}
                      </div>
                      <p className="ai-workflow-detail">
                        {t.projects.caseStudyLabels.simulatorStages[simStage].desc}
                      </p>
                    </div>
                  )}

                  {/* Honest feature separation */}
                  <div className="case-features">
                    <div className="case-feature-col case-feature-col--done">
                      <h4>
                        <CheckCircle2 size={16} />
                        <span>{project.implementedTitle}</span>
                      </h4>
                      <ul>
                        {project.implementedFeatures.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="case-feature-col case-feature-col--pending">
                      <h4>
                        <Clock size={16} />
                        <span>{project.plannedTitle}</span>
                      </h4>
                      <ul>
                        {project.plannedFeatures.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="case-status-box">
                    <div>
                      <h4>{t.projects.caseStudyLabels.development}</h4>
                      <p>{project.developmentNote}</p>
                    </div>
                    <div>
                      <h4>{t.projects.caseStudyLabels.currentStatus}</h4>
                      <p>{project.currentStatus}</p>
                    </div>
                  </div>

                  {project.limitationsNote && (
                    <div className="case-warning">
                      <AlertTriangle size={16} />
                      <p>
                        <strong>{t.projects.caseStudyLabels.limitations}:</strong>{' '}
                        {project.limitationsNote}
                      </p>
                    </div>
                  )}

                  <footer className="case-actions">
                    <a
                      href={PROFILE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn btn-primary"
                    >
                      <GitHubIcon size={16} />
                      <span>{t.projects.repoLabel}</span>
                    </a>
                    {visual.demo ? (
                      <a
                        href={visual.demo}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="btn btn-emerald"
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <span className="case-demo-note">{t.projects.demoUnset}</span>
                    )}
                  </footer>
                </>
              )
            })()}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
