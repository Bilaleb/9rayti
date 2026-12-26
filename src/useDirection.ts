import { useEffect, useState } from 'react'

const STATE_KEY = '9rayti:state:v1'

function readStoredLang(): string | null {
  try {
    const raw = localStorage.getItem(STATE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as { lang?: unknown }
      if (typeof parsed.lang === 'string') return parsed.lang
    }
  } catch {
    /* ignore unreadable storage */
  }
  return localStorage.getItem('lang')
}

// Apply the app language and theme to <html> for Pages Router routes.
export function useDirection(): 'rtl' | 'ltr' {
  const [dir, setDir] = useState<'rtl' | 'ltr'>('ltr')

  useEffect(() => {
    const newDir = readStoredLang() === 'ar' ? 'rtl' : 'ltr'
    setDir(newDir)
    const html = document.documentElement
    html.setAttribute('dir', newDir)
    html.setAttribute('lang', newDir === 'rtl' ? 'ar' : 'fr')
    html.classList.toggle('rtl', newDir === 'rtl')
    html.classList.toggle('ltr', newDir === 'ltr')
    try {
      html.classList.toggle('dark', localStorage.getItem('9rayti:theme') === 'dark')
    } catch {
      /* ignore unreadable storage */
    }
  }, [])

  return dir
}
