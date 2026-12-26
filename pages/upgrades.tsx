import type { ReactElement } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { useLegacyI18n } from '@/src/useLegacyI18n'

type Upgrade = {
  id: string
  titleKey: string
  descKey: string
  href: string
}

const UPGRADES: Upgrade[] = [
  { id: 'tour', titleKey: 'up.tour.title', descKey: 'up.tour.desc', href: '/onboarding' },
  { id: 'streaks', titleKey: 'up.streaks.title', descKey: 'up.streaks.desc', href: '/study-plan' },
  { id: 'study-plan', titleKey: 'up.studyPlan.title', descKey: 'up.studyPlan.desc', href: '/study-plan' },
  { id: 'pdf-annotation', titleKey: 'up.pdf.title', descKey: 'up.pdf.desc', href: '/pdf-viewer' },
  { id: 'what-new', titleKey: 'up.whatsNew.title', descKey: 'up.whatsNew.desc', href: '/whats-new' },
  { id: 'rtl-ltr', titleKey: 'up.rtl.title', descKey: 'up.rtl.desc', href: '/' },
]

export function UpgradesPage(): ReactElement {
  const { lang, t } = useLegacyI18n()
  return (
    <main
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="mx-auto min-h-dvh max-w-2xl space-y-4 p-4 sm:p-6"
    >
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t('up.title')}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t('up.sub')}</p>
      </header>

      <ul className="space-y-3">
        {UPGRADES.map((item) => (
          <li key={item.id} className="card p-4">
            <h2 className="text-base font-bold text-navy dark:text-slate-100">
              {t(item.titleKey)}
            </h2>
            <p className="mt-1 text-sm leading-snug text-slate-600 dark:text-slate-300">
              {t(item.descKey)}
            </p>
            <Link
              href={item.href}
              className="mt-2 inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-orange-dark dark:text-orange"
            >
              {t('up.seeMore')}
              <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/more"
        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 underline dark:text-slate-400"
      >
        {t('up.openMore')}
      </Link>
    </main>
  )
}

export default UpgradesPage
