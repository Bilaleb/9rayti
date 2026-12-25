import { useEffect, useState } from 'react'

// Determine direction from the app's language context (arabic => rtl, else ltr)
export function useDirection(): 'rtl' | 'ltr' {
  const [dir, setDir] = useState<'rtl' | 'ltr'>('ltr')

  useEffect(() => {
    // Read the current language from localStorage or a global state.
    // Here we simply check localStorage for 'lang' set by the app.
    const lang = localStorage.getItem('lang')
    const newDir = lang === 'ar' ? 'rtl' : 'ltr'
    if (dir !== newDir) {
      setDir(newDir)
      // Apply to the document element
      const html = document.documentElement
      html.setAttribute('dir', newDir)
      // also set CSS class for Tailwind utils
      html.classList.toggle('rtl', newDir === 'rtl')
      html.classList.toggle('ltr', newDir === 'ltr')
    }
  }, [dir])

  return dir
}
