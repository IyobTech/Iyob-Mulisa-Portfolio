import { motion } from 'framer-motion'
import { Download, FileCheck2, Info } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG } from '../data/profile'
import { assetUrl } from '../utils/assetUrl'

export function ResearchSection() {
  const { t } = useLanguage()
  const [pdfAvailable, setPdfAvailable] = useState(false)

  useEffect(() => {
    if (!PROFILE_CONFIG.uploadedAssets.researchPdf) return
    let active = true
    fetch(assetUrl(PROFILE_CONFIG.assets.researchPdf), { method: 'HEAD' })
      .then((res) => {
        if (active && res.ok && (res.headers.get('content-type') || '').includes('pdf')) {
          setPdfAvailable(true)
        }
      })
      .catch(() => {
        // Optional file not uploaded yet
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="research" className="section research-section">
      <div className="tibeb-border-strip research-top-strip" aria-hidden="true" />
      <div className="container">
        <motion.div
          className="research-hero"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="eyebrow research-eyebrow">{t.research.eyebrow}</p>
          <h2 className="research-title">{t.research.title}</h2>
          <p className="research-subtitle">{t.research.subtitle}</p>
          <blockquote className="research-quote">{t.research.coreQuote}</blockquote>
          <p className="research-lead">{t.research.overviewLead}</p>
        </motion.div>

        {/* Visual comparison plate: traditional craft -> modern geometry */}
        <motion.div
          className="research-plate"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={assetUrl(PROFILE_CONFIG.assets.researchForgeArt)}
            alt={t.research.forgeMediaBadge}
            loading="lazy"
          />
          <span className="media-label research-plate__badge">{t.research.forgeMediaBadge}</span>
        </motion.div>

        {/* Dual lens comparison */}
        <div className="research-lens">
          <div className="research-lens__col">
            <span className="research-lens__num">I</span>
            <h3>{t.research.lensLeftTitle}</h3>
            <p>{t.research.lensLeftBody}</p>
          </div>
          <div className="research-lens__bridge" aria-hidden="true">
            <span className="tibeb-diamond" />
          </div>
          <div className="research-lens__col">
            <span className="research-lens__num">II</span>
            <h3>{t.research.lensRightTitle}</h3>
            <p>{t.research.lensRightBody}</p>
          </div>
        </div>

        {/* Eight-stage research paper architecture */}
        <div className="research-method">
          <p className="eyebrow research-eyebrow">{t.research.methodEyebrow}</p>
          <div className="research-steps-grid">
            {t.research.steps.map((s, idx) => (
              <motion.article
                key={s.num}
                className="research-step"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.05 }}
              >
                <span className="research-step__num">{s.num}</span>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Integrity footer + optional PDF download */}
        <div className="research-footer">
          <p className="research-integrity">
            <Info size={16} />
            <span>{t.research.integrityNote}</span>
          </p>

          <div className="research-download">
            {pdfAvailable ? (
              <a
                href={assetUrl(PROFILE_CONFIG.assets.researchPdf)}
                download="Iyob-Mulisa-Traditional-Technology-Research.pdf"
                className="btn btn-ivory-solid"
              >
                <Download size={16} />
                <span>{t.research.downloadLabel}</span>
              </a>
            ) : (
              <button
                type="button"
                className="btn btn-ivory-outline research-download--waiting"
                disabled
                aria-disabled="true"
              >
                <FileCheck2 size={16} />
                <span>{t.research.downloadLabel}</span>
              </button>
            )}
            <small>
              {pdfAvailable ? t.research.downloadReadyNote : t.research.downloadMissingNote}
            </small>
          </div>
        </div>
      </div>
    </section>
  )
}
