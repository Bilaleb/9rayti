import type { ReactNode } from 'react'

export default function WhatsNewPage(): ReactNode {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">Nouveautés</h1>
      <ul className="space-y-4">
        <li className="border rounded p-4">
          <h2 className="text-lg font-medium">Laboratoire Ohm (loi d’Ohm)</h2>
          <p className="text-slate-600">
            Nouvelle simulation interactive permettant de varier tension, courant et résistance et de générer un lien partageable.
          </p>
        </li>
        <li className="border rounded p-4">
          <h2 className="text-lg font-medium">Suivi de progression par simulation</h2>
          <p className="text-slate-600">
            Chaque simulation terminée est mémorisée en localStorage (ou future base de données) pour suivre vos acquis.
          </p>
        </li>
        <li className="border rounded p-4">
          <h2 className="text-lg font-medium">Streak quotidien</h2>
          <p className="text-slate-600">
            Compteur de jours consécutifs où vous effectuez une révision ou un laboratoire.
          </p>
        </li>
        <li className="border rounded p-4">
          <h2 className="text-lg font-medium">Plan d’étude suggéré</h2>
          <p className="text-slate-600">
            Proposition quotidienne d’une leçon et d’une simulation basées sur vos points faibles.
          </p>
        </li>
        <li className="border rounded p-4">
          <h2 className="text-lg font-medium">Visualisation PDF (à venir)</h2>
          <p className="text-slate-600">
            Capacité d’ouvrir et d’annoter des copies d’examen (bientôt disponible).
          </p>
        </li>
      </ul>
      <div className="mt-8">
        <a href="/upgrades" className="text-orange underline">
          Voir toutes les mises à jour →
        </a>
      </div>
    </main>
  )
}
