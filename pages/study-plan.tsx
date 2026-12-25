import type { ReactNode, ReactElement } from 'react'

// Simple data structures
type Subject =
  | 'math'
  | 'physics'
  | 'svt'
  | 'philosophy'
  | 'french'
  | 'arabic'
  | 'history'
  | 'english'

type SimId = 'ohm' | 'rlc' | 'acid-base' | 'radioactive' // example sims

type PlanItem = {
  subject: Subject
  lessonLink: string // link to a lesson page
  simId?: SimId // optional sim to run
  reason: string // why this is suggested
}

// Mock data: which sims are linked to which subjects
const subjectSimMap: Record<Subject, SimId[]> = {
  math: ['ohm', 'rlc'],
  physics: ['ohm', 'acid-base'],
  svt: ['acid-base', 'radioactive'],
  philosophy: [],
  french: [],
  arabic: [],
  history: [],
  english: [],
}

// Mock lessons links (you would replace with real Next.js routes)
const lessonLinks: Record<Subject, string> = {
  math: '/lessons/math-ohm',
  physics: '/lessons/physics-ohm',
  svt: '/lessons/svt-acid-base',
  // others empty for now
}

// Helper: pick a subject with the lowest completed‑sim count (you could query progress)
function pickSuggestedSubject(completedSimCount: Record<Subject, number>): Subject {
  // simple: choose subject with smallest count; if tie, pick first
  let best: Subject = 'math'
  let bestCount = Infinity
  for (const s of Object.keys(completedSimCount) as Subject[]) {
    const c = completedSimCount[s]
    if (c < bestCount) {
      bestCount = c
      best = s
    }
  }
  return best
}

export function StudyPlanPage(): ReactElement {
  // In a real app you would fetch the user's progress from Supabase or localStorage.
  // Here we use dummy counts.
  const dummyCompleted: Record<Subject, number> = {
    math: 2,
    physics: 1,
    svt: 0,
    philosophy: 0,
    french: 0,
    arabic: 0,
    history: 0,
    english: 0,
  }

  const suggested = pickSuggestedSubject(dummyCompleted)
  const simIds = subjectSimMap[suggested] || []
  const simId = simIds.length > 0 ? simIds[0] : undefined
  const lessonLink = lessonLinks[suggested] || '#'
  const reason =
    simId !== undefined
      ? `Revue du ${suggested} + simulation ${simId}`
      : `Revue du ${suggested}`

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        {suggested === 'math'
          ? 'Plan d\'étude suggéré'
          : suggested === 'physics'
          ? 'Plan d\'étude suggéré'
          : suggested === 'svt'
          ? 'Plan d\'étude suggéré'
          : 'Plan d\'étude suggéré'}
      </h1>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
        <p className="mb-4">
          Nous suggérons de travailler sur le sujet <strong>{suggested}</strong> aujourd’hui.
        </p>

        <p className="mb-4">
          {simId !== undefined ? (
            <>
              <a
                href={simId === 'ohm' ? '/simulator' : '#'}
                className="text-orange underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lancer la simulation {simId}
              </a>{' '}
              {simId && <span className="ml-2">({simId})</span>}
            </>
          ) : null}
          <a
            href={lessonLink}
            className="text-orange underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Voir le leçon {suggested}
          </a>
        </p>

        <p className="text-sm text-slate-500">
          {reason}
        </p>

        <button
          onClick={() => {
            // could trigger some analytics or store the choice
            window.alert('Plan enregistré !')
          }}
          className="mt-4 btn-primary">
          Marquer comme effectué
        </button>
      </div>
    </main>
  )
}

export default StudyPlanPage
