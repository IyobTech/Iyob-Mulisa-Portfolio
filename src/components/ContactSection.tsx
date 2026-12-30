import { motion } from 'framer-motion'
import { ArrowUpRight, Info, Mail, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { PROFILE_CONFIG, type ContactChannel } from '../data/profile'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const CHANNEL_ICON: Record<ContactChannel['id'], typeof Mail> = {
  github: GitHubIcon as unknown as typeof Mail,
  email: Mail,
  linkedin: LinkedInIcon as unknown as typeof Mail,
  telegram: Send,
}

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="section contact-section">
      <div className="container-narrow">
        <motion.div
          className="section-header section-header--center"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72 }}
        >
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-lead">{t.contact.lead}</p>
        </motion.div>

        <div className="contact-grid">
          {PROFILE_CONFIG.contactChannels.map((ch, idx) => {
            const Icon = CHANNEL_ICON[ch.id]
            const isLive = Boolean(ch.href)

            const inner = (
              <>
                <div className="contact-card__head">
                  <span className="contact-card__icon">
                    <Icon size={20} />
                  </span>
                  <span className={isLive ? 'status-tag status-tag--completed' : 'status-tag status-tag--planned'}>
                    {isLive ? t.contact.configured : t.contact.placeholderTag}
                  </span>
                </div>
                <h3>{ch.label}</h3>
                <p className="contact-card__val">
                  {isLive ? ch.displayValue : t.contact.placeholderNote}
                </p>
                {isLive && (
                  <span className="contact-card__cta">
                    <span>{t.contact.openLink}</span>
                    <ArrowUpRight size={15} />
                  </span>
                )}
              </>
            )

            return (
              <motion.div
                key={ch.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                {isLive && ch.href ? (
                  <a
                    href={ch.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="contact-card contact-card--live"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="contact-card contact-card--placeholder">{inner}</div>
                )}
              </motion.div>
            )
          })}
        </div>

        <div className="contact-form-notice">
          <Info size={18} />
          <div>
            <h4>{t.contact.formNoticeTitle}</h4>
            <p>{t.contact.formNoticeBody}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
