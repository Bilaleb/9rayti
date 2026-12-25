import type { ReactNode } from 'react'

type Upgrade = {
  id: string
  title: string
  description: string
  href?: string
}

// Toutes les upgrades en cours pour cette version
const upgrades: Upgrade[] = [
  {
    id: 'tour',
    title: 'Onboarding tour',
    description: 'Première utilisation : marchepied qui présente l\'accueil, le sélecteur de langue, le simulateur et les laboratoires.',
    href: '/onboarding',
  },
  {
    id: 'streaks',
    title: 'Daily review streaks',
    description: 'Gagne un compteur de jours consécutifs où vous terminez une révision ou un laboratoire.',
    href: '/streak-display',
  },
  {
    id: 'study-plan',
    title: 'Plan d\'étude suggéré',
    description: 'En fonction de votre niveau et des simulations terminées, une leçon et une simulation sont proposées chaque jour.',
    href: '/study-plan',
  },
  {
    id: 'pdf-annotation',
    title: 'Visualisateur / annotations PDF',
    description: 'Ouvrez des copies d\'examens, surlignez, ajoutez des notes et exportez le PDF annoté.',
    href: '/pdf-viewer',
  },
  {
    id: 'what-new',
    title: "Quoi de neuf ?",
    description: 'Affiche un banner en haut avec les dernières simulations, papiers d\'examen ou fonctionnalités ajoutées.',
    href: '/whats-new',
  },
  {
    id: 'rtl-ltr',
    title: 'Support RTL / LTR',
    description: 'L\'interface s\'adapte automatiquement à l\'arabe (RTL) ou au français (LTR).',
    href: '/',
  },
]

export function UpgradesPage(): ReactNode {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">Mises à jour & fonctionnalités</h1>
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
