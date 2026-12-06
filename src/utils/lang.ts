import { useEffect, useState } from 'react'
import type { Lang } from './whatsapp'

/*
  One RU/KZ choice for the whole site: the main page, /landing and /privacy.
  It is kept in localStorage, so the policy opened in a new tab from a form shows the same language.
  ?lang=ru or ?lang=kz in the address wins (handy for ad links).
*/
const LANG_KEY = 'avLang'

const isLang = (v: unknown): v is Lang => v === 'ru' || v === 'kz'

function initialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (isLang(fromUrl)) return fromUrl
    const stored = localStorage.getItem(LANG_KEY)
    if (isLang(stored)) return stored
  } catch { /* private mode */ }
  return 'ru'
}

export function useLang(): [Lang, (lang: Lang) => void] {
  const [lang, setLang] = useState<Lang>(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang === 'kz' ? 'kk' : 'ru'
    try { localStorage.setItem(LANG_KEY, lang) } catch { /* private mode */ }
  }, [lang])
  return [lang, setLang]
}

export const PRIVACY_PATH = '/privacy'
