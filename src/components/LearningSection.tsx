import { motion } from 'framer-motion'
import {
  Award,
  BrainCircuit,
  Code2,
  Cpu,
  Download,
  Eye,
  FlaskConical,
  Layers,
  Lightbulb,
  Microscope,
} from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG } from '../data/profile'
import { assetUrl } from '../utils/assetUrl'
import { LightboxModal, type LightboxItem } from './LightboxModal'
import { OptionalMedia } from './OptionalMedia'

const DOMAIN_ICONS: Record<string, typeof Code2> = {
  fullstack: Code2,
  ai: BrainCircuit,
  ml: Layers,
  se: Cpu,
  research: Microscope,
  electronics: FlaskConical,
  'problem-solving': Lightbulb,
}

export function LearningSection() {
  const { t } = useLanguage()
  const [loadedCerts, setLoadedCerts] = useState<Record<string, boolean>>({})
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const certItems: LightboxItem[] = t.learning.certificates
    .filter((c) => loadedCerts[c.id])
    .map((c) => ({
      title: c.title,
      subtitle: `${c.institution} · ${c.period}`,
      caption: c.description,
      badge: c.period,
      assetPath: PROFILE_CONFIG.assets[c.fileKey],
      downloadFilename: c.filename,
    }))

  const inspectCert = (certId: string) => {
    const idx = t.learning.certificates
      .filter((c) => loadedCerts[c.id])
      .findIndex((c) => c.id === certId)
    if (idx >= 0) setLightboxIdx(idx)
  }

  return (
    <section id="learning" className="section learning-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">{t.learning.eyebrow}</p>
          <h2 className="section-title">{t.learning.title}</h2>
          <p className="section-lead">{t.learning.lead}</p>
        </motion.div>

        {/* Interactive Learning Domain Map */}
        <div className="domains-grid">
          {t.learning.domains.map((dom, idx) => {
            const Icon = DOMAIN_ICONS[dom.id] ?? Code2
            return (
              <motion.article
                key={dom.id}
                className="domain-node"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <div className="domain-node__head">
                  <span className="domain-node__icon">
                    <Icon size={18} />
                  </span>
                  <span className="domain-node__idx">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3>{dom.title}</h3>
                <p className="domain-node__focus">{dom.focus}</p>
                <p className="domain-node__desc">{dom.description}</p>
              </motion.article>
            )
          })}
        </div>

        <p className="learning-integrity">{t.learning.integrityNote}</p>

        {/* Certificates Exhibition Archive */}
        <div className="certs-block">
          <div className="tibeb-divider" aria-hidden="true">
            <span className="tibeb-diamond" />
          </div>
          <div className="section-header">
            <p className="eyebrow">{t.learning.certsEyebrow}</p>
            <h3 className="section-title section-title--sm">{t.learning.certsTitle}</h3>
            <p className="section-lead">{t.learning.certsLead}</p>
          </div>

          <div className="certs-grid">
            {t.learning.certificates.map((cert) => {
              const path = PROFILE_CONFIG.assets[cert.fileKey]
              const hasRealFile = Boolean(loadedCerts[cert.id])
              return (
                <article key={cert.id} className="cert-card">
                  <div className="cert-card__preview">
                    <OptionalMedia
                      src={path}
                      alt={cert.title}
                      enabled={Boolean(PROFILE_CONFIG.uploadedAssets[cert.fileKey])}
                      onLoaded={(ok) =>
                        setLoadedCerts((prev) => (prev[cert.id] === ok ? prev : { ...prev, [cert.id]: ok }))
                      }
                      fallback={
                        <div className="cert-placeholder">
                          <Award size={28} />
                          <span className="cert-placeholder__badge">{t.learning.certMissingBadge}</span>
                          <code>public/assets/{cert.filename}</code>
                        </div>
                      }
                    />
                  </div>
                  <div className="cert-card__body">
                    <p className="cert-card__meta">
                      <span>{cert.institution}</span>
                      <span>·</span>
                      <span>{cert.period}</span>
                    </p>
                    <h4>{cert.title}</h4>
                    <p>{cert.description}</p>

                    {hasRealFile && (
                      <div className="cert-card__actions">
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={() => inspectCert(cert.id)}
                        >
                          <Eye size={14} />
                          <span>{t.learning.certInspect}</span>
                        </button>
                        <a
                          href={assetUrl(path)}
                          download={cert.filename}
                          className="btn btn-emerald"
                        >
                          <Download size={14} />
                          <span>{t.learning.certDownload}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>

      <LightboxModal
        items={certItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  )
}
