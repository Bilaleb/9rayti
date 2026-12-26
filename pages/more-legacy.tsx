import type { ReactNode } from 'react'
import UpgradesPage from '@/pages/upgrades'

export default function MorePage(): ReactNode {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">Plus de fonctionnalités</h1>

      {/* Link to the dedicated upgrades page */}
      <div className="mb-6">
        <a
          href="/upgrades"
          className="text-orange underline block"
          target="_blank"
          rel="noopener noreferrer"
        >
          Voir les mises à jour & fonctionnalités →
        </a>
      </div>

      {/* Keep the existing “More” content minimal for now; you can expand later. */}
      <p className="text-slate-600">
        Cette page récapitule les nouvelles fonctionnalités en cours d'ajout :
        onboarding, suivi de streak, plan d’étude suggéré, laboratoires interactifs, etc.
      </p>
    </main>
  )
}
