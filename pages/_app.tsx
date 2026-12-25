import type { AppProps } from 'next/app'
import { useDirection } from '@/src/useDirection'

function MyApp({ Component, pageProps }: AppProps) {
  // Apply direction globally (useDirection sets dir on <html>)
  useDirection()
  return <Component {...pageProps} />
}

export default MyApp
