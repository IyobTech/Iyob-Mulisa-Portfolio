import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react'
import { useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { assetUrl } from '../utils/assetUrl'

export interface LightboxItem {
  title: string
  subtitle?: string
  caption?: string
  badge?: string
  assetPath?: string
  downloadFilename?: string
}

interface LightboxModalProps {
  items: LightboxItem[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (idx: number) => void
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const { t } = useLanguage()
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined
  const current = isOpen ? items[activeIndex] : null

  useEffect(() => {
    if (!isOpen || activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length)
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length)
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex])

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <button
            type="button"
            className="lightbox-close icon-btn"
            onClick={onClose}
            aria-label={t.a11y.closeModal}
          >
            <X size={22} />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-nav lightbox-nav--prev icon-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  onChangeIndex((activeIndex - 1 + items.length) % items.length)
                }}
                aria-label={t.a11y.previousItem}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                className="lightbox-nav lightbox-nav--next icon-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  onChangeIndex((activeIndex + 1) % items.length)
                }}
                aria-label={t.a11y.nextItem}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <motion.div
            key={`${current.title}-${activeIndex}`}
            className="lightbox-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {current.assetPath && (
              <div className="lightbox-img-wrap">
                <img src={assetUrl(current.assetPath)} alt={current.title} />
              </div>
            )}
            <div className="lightbox-meta">
              <div>
                {current.badge && <span className="media-label">{current.badge}</span>}
                <h3>{current.title}</h3>
                {current.subtitle && <p className="lightbox-sub">{current.subtitle}</p>}
                {current.caption && <p className="lightbox-cap">{current.caption}</p>}
              </div>
              {current.downloadFilename && current.assetPath && (
                <a
                  href={assetUrl(current.assetPath)}
                  download={current.downloadFilename}
                  className="btn btn-primary"
                >
                  <Download size={15} />
                  <span>{t.learning.certDownload}</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
