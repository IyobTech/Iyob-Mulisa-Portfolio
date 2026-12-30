import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { am } from '../i18n/am'
import { en } from '../i18n/en'
import { om } from '../i18n/om'
import type { Language, TranslationContent } from '../i18n/types'

const DICTIONARIES: Record<Language, TranslationContent> = { en, am, om }
const STORAGE_KEY = 'iyob-portfolio-lang'

interface LanguageContextValue {
  lang: Language
  setLang: (next: Language) => void
  t: TranslationContent
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'am' || saved === 'om') return saved
  } catch {
    // Storage may be unavailable in restricted contexts
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(readInitialLanguage)

  const setLang = (next: Language) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore write failures
    }
  }

  useEffect(() => {
    const dict = DICTIONARIES[lang]
    document.documentElement.lang = lang
    document.title = dict.meta.title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.meta.description)
    }
  }, [lang])

  const value = useMemo(
    () => ({ lang, setLang, t: DICTIONARIES[lang] }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
