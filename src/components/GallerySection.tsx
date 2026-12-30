import { AnimatePresence, motion } from 'framer-motion'
import { Expand, ImagePlus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG } from '../data/profile'
import { assetUrl } from '../utils/assetUrl'
import { LightboxModal, type LightboxItem } from './LightboxModal'
import { OptionalMedia } from './OptionalMedia'

export function GallerySection() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<string>('all')
  const [loadedSlots, setLoadedSlots] = useState<Record<string, boolean>>({})
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const assetMap = PROFILE_CONFIG.assets as Record<string, string>

  const filteredItems = useMemo(() => {
    if (filter === 'all') return t.gallery.items
    return t.gallery.items.filter((item) => item.category === filter)
  }, [filter, t.gallery.items])

  const viewableItems = useMemo(
    () =>
      filteredItems.filter(
        (item) => item.kind !== 'slot' || Boolean(loadedSlots[item.id]),
      ),
    [filteredItems, loadedSlots],
  )

  const lightboxPayload: LightboxItem[] = viewableItems.map((item) => ({
    title: item.title,
    subtitle: t.gallery.categories[item.category],
    caption: item.caption,
    badge:
      item.kind === 'abstract'
        ? t.gallery.abstractBadge
        : item.kind === 'illustrative'
          ? t.gallery.illustrativeBadge
          : undefined,
    assetPath: assetMap[item.fileKey],
  }))

  const openPlate = (id: string) => {
    const idx = viewableItems.findIndex((i) => i.id === id)
    if (idx >= 0) setLightboxIdx(idx)
  }

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">{t.gallery.eyebrow}</p>
          <h2 className="section-title">{t.gallery.title}</h2>
          <p className="section-lead">{t.gallery.lead}</p>
        </motion.div>

        {/* Category Filter Bar */}
        <div className="gallery-filters" role="tablist" aria-label={t.gallery.title}>
          <button
            type="button"
            className={filter === 'all' ? 'filter-pill filter-pill--active' : 'filter-pill'}
            onClick={() => setFilter('all')}
            role="tab"
            aria-selected={filter === 'all'}
          >
            {t.gallery.allFilter}
          </button>
          {Object.entries(t.gallery.categories).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={filter === key ? 'filter-pill filter-pill--active' : 'filter-pill'}
              onClick={() => setFilter(key)}
              role="tab"
              aria-selected={filter === key}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Curated Masonry Layout */}
        <motion.div layout className="gallery-masonry">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const path = assetMap[item.fileKey]
              const isSlot = item.kind === 'slot'
              const isInteractive = !isSlot || Boolean(loadedSlots[item.id])

              return (
                <motion.figure
                  layout
                  key={item.id}
                  className={`gallery-item gallery-item--${item.ratio}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="gallery-item__frame">
                    {isSlot ? (
                      <OptionalMedia
                        src={path}
                        alt={item.title}
                        enabled={Boolean(PROFILE_CONFIG.uploadedAssets[item.fileKey])}
                        onLoaded={(ok) =>
                          setLoadedSlots((prev) =>
                            prev[item.id] === ok ? prev : { ...prev, [item.id]: ok },
                          )
                        }
                        fallback={
                          <div className="gallery-slot-plate">
                            <ImagePlus size={24} />
                            <span className="gallery-slot-plate__label">{t.gallery.slotLabel}</span>
                            {item.expectedFile && <code>{item.expectedFile}</code>}
                          </div>
                        }
                      />
                    ) : (
                      <img src={assetUrl(path)} alt={item.title} decoding="async" />
                    )}

                    {isInteractive && (
                      <button
                        type="button"
                        className="gallery-item__zoom"
                        onClick={() => openPlate(item.id)}
                        aria-label={`${t.a11y.openLightbox}: ${item.title}`}
                      >
                        <Expand size={16} />
                      </button>
                    )}

                    {!isSlot && (
                      <span className="media-label gallery-item__badge">
                        {item.kind === 'abstract'
                          ? t.gallery.abstractBadge
                          : t.gallery.illustrativeBadge}
                      </span>
                    )}
                  </div>
                  <figcaption className="gallery-item__cap">
                    <span className="gallery-item__cat">{t.gallery.categories[item.category]}</span>
                    <h4>{item.title}</h4>
                    <p>{item.caption}</p>
                  </figcaption>
                </motion.figure>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <LightboxModal
        items={lightboxPayload}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  )
}
