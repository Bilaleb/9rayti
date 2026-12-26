import type { ReactElement } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { useLegacyI18n } from '@/src/useLegacyI18n'

const LINKS = [
  { href: '/more', key: 'ml.moreLink' },
  { href: '/upgrades', key: 'ml.upgradesLink' },
  { href: '/study-plan', key: 'ml.studyPlanLink' },
]

export default function MoreLegacyPage(): ReactElement {
  const { lang, t } = useLegacyI18n()
  return (
    <main
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="mx-auto min-h-dvh max-w-2xl space-y-4 p-4 sm:p-6"
    >
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t('ml.title')}</h1>
        <p className="mt-2 text-sm leading-snug text-slate-600 dark:text-slate-300">
          {t('ml.desc')}
        </p>
      </header>

      <div className="grid gap-2">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="card flex min-h-[48px] items-center justify-between gap-2 px-4 py-3 text-sm font-bold text-navy dark:text-slate-100"
          >
            <span className="min-w-0">{t(link.key)}</span>
            <ChevronRight className="h-4 w-4 shrink-0 text-orange rtl:rotate-180" />
          </Link>
        ))}
      </div>
    </main>
  )
}
