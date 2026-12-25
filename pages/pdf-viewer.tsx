import type { ReactNode, ReactElement } from 'react'

export default function PdfViewerPage(): ReactNode {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Consultation de PDF</h1>
      <p className="text-slate-600">
        Le visualiseur de PDF n'est pas encore implémenté. Vous pouvez y revenir plus tard.
      </p>
      <button
        onClick={() => window.history.back()}
        className="mt-4 btn-primary"
      >
        Retour à l'accueil
      </button>
    </main>
  )
}
