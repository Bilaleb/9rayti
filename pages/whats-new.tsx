import type { ReactElement } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { useLegacyI18n } from '@/src/useLegacyI18n'

const ITEMS = [
  { id: 'ohm', titleKey: 'wn.ohm.title', descKey: 'wn.ohm.desc' },
  { id: 'progress', titleKey: 'wn.progress.title', descKey: 'wn.progress.desc' },
  { id: 'streak', titleKey: 'wn.streak.title', descKey: 'wn.streak.desc' },
  { id: 'plan', titleKey: 'wn.plan.title', descKey: 'wn.plan.desc' },
  { id: 'pdf', titleKey: 'wn.pdf.title', descKey: 'wn.pdf.desc' },
]

export default function WhatsNewPage(): ReactElement {
  const { lang, t } = useLegacyI18n()
  return (
    <main
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="mx-auto min-h-dvh max-w-2xl space-y-4 p-4 sm:p-6"
    >
      <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t('wn.title')}</h1>
      <ul className="space-y-3">
        {ITEMS.map((item) => (
          <li key={item.id} className="card p-4">
            <h2 className="text-base font-bold text-navy dark:text-slate-100">
              {t(item.titleKey)}
            </h2>
            <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">
              {t(item.descKey)}
            </p>
          </li>
        ))}
      </ul>
      <Link
        href="/upgrades"
        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-orange-dark dark:text-orange"
      >
        {t('wn.allUpdates')}
        <ChevronRight className="h-4 w-4 rtl:rotate-180" />
      </Link>
    </main>
  )
}
