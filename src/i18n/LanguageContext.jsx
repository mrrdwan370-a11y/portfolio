import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from './translations'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'omar-portfolio-lang'

function readStoredLang() {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (fromUrl === 'ar' || fromUrl === 'en') return fromUrl
  } catch {
    /* ignore malformed URLs */
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'ar' || stored === 'en') return stored
  } catch {
    /* storage can be blocked; fall back to the default */
  }
  return 'ar'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStoredLang)
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    const t = translations[lang]
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    document.title = t.meta.title

    const setMeta = (selector, value) => {
      const el = document.querySelector(selector)
      if (el) el.setAttribute('content', value)
    }
    setMeta('meta[name="description"]', t.meta.description)
    setMeta('meta[property="og:title"]', t.meta.title)
    setMeta('meta[property="og:description"]', t.meta.description)
    setMeta('meta[property="og:locale"]', lang === 'ar' ? 'ar_EG' : 'en_US')

    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang, dir])

  const value = useMemo(
    () => ({
      lang,
      dir,
      setLang,
      toggle: () => setLang((current) => (current === 'ar' ? 'en' : 'ar')),
      t: translations[lang],
      isRtl: dir === 'rtl',
    }),
    [lang, dir],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
