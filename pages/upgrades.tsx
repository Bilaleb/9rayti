import type { ReactNode } from 'react'

// Simple data structure for the "More / Profile & Learning‑Hub upgrades"
type Upgrade = {
  id: string
  title: string
  description: string
  // optional link to a deeper page or external doc
  href?: string
}

// All the upgrades we are implementing for this release
const upgrades: Upgrade[] = [
  {
    id: 'tour',
    title: 'Onboarding tour',
    description: 'First‑time walkthrough that shows the home banner, language selector, simulator and labs.',
    href: '/onboarding',
  },
  {
    id: 'streaks',
    title: 'Daily review streaks',
    description: 'Earn a streak counter for consecutive days you complete a review or lab.',
    href: '/streaks',
  },
  {
    id: 'study-plan',
    title: 'Custom study plan',
    description: 'Set a target bac grade and receive a daily suggested lesson + lab.',
    href: '/study-plan',
  },
  {
    id: 'pdf-annotation',
    title: 'PDF annotation viewer',
    description: 'Open exam PDFs, highlight, add notes and export the annotated file.',
    href: '/pdf-viewer',
  },
  {
    id: 'what‑new',
    title: 'What\'s new banner',
    description: 'Shows a banner with the latest labs, exam papers or features added.',
    href: '/whats-new',
  },
]

export function UpgradesPage(): ReactNode {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">Mises à jour &amp; fonctionnalités</h1>
      <ul className="space-y-4">
        {upgrades.map((u) => (
          <li key={u.id} className="border rounded p-4">
            <h2 className="text-lg font-medium mb-2">{u.title}</h2>
            <p className="text-slate-600">{u.description}</p>
            {u.href && (
              <a
                href={u.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-orange underline"
              >
                Voir plus →
              </a>
            )}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default UpgradesPage
