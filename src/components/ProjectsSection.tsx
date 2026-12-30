import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG } from '../data/profile'
import type { ProjectCaseStudy } from '../i18n/types'
import { assetUrl } from '../utils/assetUrl'
import { GitHubIcon } from './BrandIcons'
import { CaseStudyModal } from './CaseStudyModal'
import { OptionalMedia } from './OptionalMedia'

export function ProjectsSection() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<ProjectCaseStudy | null>(null)

  const getCardVisual = (id: ProjectCaseStudy['id']) => {
    if (id === 'ambo-health-hub') {
      return {
        art: PROFILE_CONFIG.assets.healthHubArt,
        ui: PROFILE_CONFIG.assets.healthHubUi,
        hasUi: Boolean(PROFILE_CONFIG.uploadedAssets.healthHubUi),
      }
    }
    if (id === 'ai-scam-detector') {
      return {
        art: PROFILE_CONFIG.assets.aiScamArt,
        ui: PROFILE_CONFIG.assets.aiScamUi,
        hasUi: Boolean(PROFILE_CONFIG.uploadedAssets.aiScamUi),
      }
    }
    return {
      art: PROFILE_CONFIG.assets.motorsArt,
      ui: PROFILE_CONFIG.assets.photoIlfeta,
      hasUi: Boolean(PROFILE_CONFIG.uploadedAssets.photoIlfeta),
    }
  }

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">{t.projects.eyebrow}</p>
          <h2 className="section-title">{t.projects.title}</h2>
          <p className="section-lead">{t.projects.lead}</p>
        </motion.div>

        <div className="projects-stack">
          {t.projects.items.map((proj, idx) => {
            const v = getCardVisual(proj.id)
            return (
              <motion.article
                key={proj.id}
                className={idx % 2 === 1 ? 'project-card project-card--flip' : 'project-card'}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.74, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="project-card__media" onClick={() => setSelected(proj)}>
                  <OptionalMedia
                    src={v.ui}
                    alt={proj.title}
                    enabled={v.hasUi}
                    fallback={
                      <img src={assetUrl(v.art)} alt={proj.mediaBadge} decoding="async" />
                    }
                  />
                  <span className="media-label project-card__badge">{proj.mediaBadge}</span>
                </div>

                <div className="project-card__body">
                  <div className="project-card__top">
                    <span className="project-num">{proj.number}</span>
                    <span className={`status-tag status-tag--${proj.statusKind}`}>
                      {proj.statusLabel}
                    </span>
                  </div>
                  <p className="project-cat">{proj.category}</p>
                  <h3 className="project-title">{proj.title}</h3>
                  <p className="project-summary">{proj.summary}</p>

                  <div className="project-preview-list">
                    {proj.architectureNodes.slice(0, 4).map((node) => (
                      <span key={node} className="project-chip">
                        {node}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setSelected(proj)}
                    >
                      <span>{proj.ctaCaseStudy}</span>
                      <ArrowUpRight size={16} />
                    </button>
                    <a
                      href={PROFILE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn btn-ghost"
                    >
                      <GitHubIcon size={15} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
