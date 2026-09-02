import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { pt, type Dict } from './dictionary'
import { en } from './en'

export type Lang = 'pt' | 'en'

const DICTS: Record<Lang, Dict> = { pt, en }
const STORE_KEY = 'nm_lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORE_KEY)
    if (saved === 'pt' || saved === 'en') return saved
  } catch {
  }

  return navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

type Ctx = { lang: Lang; t: Dict; setLang: (lang: Lang) => void; toggle: () => void }

const I18nContext = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = DICTS[lang].code
    try {
      localStorage.setItem(STORE_KEY, lang)
    } catch {
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const toggle = useCallback(() => setLangState((l) => (l === 'pt' ? 'en' : 'pt')), [])

  const value = useMemo<Ctx>(() => ({ lang, t: DICTS[lang], setLang, toggle }), [lang, setLang, toggle])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): Ctx {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n precisa estar dentro de <I18nProvider>')
  return ctx
}

export const useT = () => useI18n().t
