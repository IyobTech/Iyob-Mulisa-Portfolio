import React, { createContext, useContext, useEffect, useState } from 'react'

export type ThemeMode = 'obsidian' | 'parchment'
const STORAGE_KEY = 'iyob-portfolio-theme'

interface ThemeContextValue {
  theme: ThemeMode
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'obsidian' || saved === 'parchment') return saved
  } catch {
    // Ignore storage issues
  }
  return 'obsidian'
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'obsidian' ? '#070a0d' : '#f4efe4')
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Ignore storage failures
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'obsidian' ? 'parchment' : 'obsidian'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
