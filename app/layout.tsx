import type { Metadata, Viewport } from "next";
import "./globals.css";
import "katex/dist/katex.min.css";
import "mafs/core.css";
import { AppProvider } from "@/lib/store";
import AppShell from "@/components/AppShell";

const BRAND = "9raya+";
const DESCRIPTION =
  "L'Bac fjib, Bac en poche ! 9raya+ — Cours, exercices, TP virtuels & 9ray AI pour le Bac Maroc.";

export const metadata: Metadata = {
  title: {
    default: "9raya+ — 9ray AI · Bac Maroc",
    template: "%s · 9raya+",
  },
  description: DESCRIPTION,
  applicationName: BRAND,
  appleWebApp: {
    capable: true,
    title: BRAND,
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    siteName: BRAND,
    title: "9raya+ — 9ray AI",
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: BRAND,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#F97316",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.webmanifest" crossOrigin="use-credentials" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('9rayti:theme');if(t==='dark')document.documentElement.classList.add('dark');}catch(e){}})();",
          }}
        />
      </head>
      <body className="min-h-dvh bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased">
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
