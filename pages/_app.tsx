import type { AppProps } from 'next/app'
import '@/app/globals.css'
import { useDirection } from '@/src/useDirection'

function MyApp({ Component, pageProps }: AppProps) {
  // Apply direction, language and theme globally (sets attrs on <html>)
  useDirection()
  return (
    <div className="min-h-dvh bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased">
      <Component {...pageProps} />
    </div>
  )
}

export default MyApp
