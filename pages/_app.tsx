import type { AppProps } from 'next/app'
import { useDirection } from '@/src/useDirection'

function MyApp({ Component, pageProps }: AppProps) {
  const dir = useDirection() // this runs once on client side

  // The dir value is already applied inside useDirection, but we keep the attribute
  // for server-side rendering fallback.
  return <Component dir={dir} {...pageProps} />
}

export default MyApp
