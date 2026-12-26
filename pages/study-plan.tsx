import type { ReactNode, ReactElement } from 'react'
import { useState, useEffect } from 'react'
import { markSimulationCompleted, isSimulationCompleted } from '@/src/labsProgress'
import { getSupabase, isAuthAvailable } from '@/lib/supabase'

type Subject =
  | 'math'
  | 'physics'
  | 'svt'
  | 'philosophy'
  | 'french'
  | 'arabic'
  | 'history'
  | 'english'

type SimId = 'ohm' | 'rlc' | 'acid-base' | 'radioactive'

type PlanItem = {
  subject: Subject
  lessonLink: string // link to a lesson page
  simId?: SimId // optional sim to run
  reason: string // why this is suggested
}

// Which simulations are linked to which subjects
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

// Lesson links (replace with real routes when ready)
const lessonLinks: Record<Subject, string> = {
  math: '/lessons/math-ohm',
  physics: '/lessons/physics-ohm',
  svt: '/lessons/svt-acid-base',
  philosophy: '#',
  french: '#',
  arabic: '#',
  history: '#',
  english: '#',
}

// ---------------------------------------------------------------------------
// Helper: fetch how many simulations the current user has completed per subject
// ---------------------------------------------------------------------------
async function fetchCompletedCounts(): Promise<Record<Subject, number>> {
  const counts: Record<Subject, number> = {
    math: 0,
    physics: 0,
    svt: 0,
    philosophy: 0,
    french: 0,
    arabic: 0,
    history: 0,
    english: 0,
  }

  if (!isAuthAvailable()) {
    // return zeros so the UI still works without a Supabase backend
    return counts
  }

  const supa = getSupabase()
  if (!supa) return counts
  try {
    // Get all completed simulations for the current user
    const { data, error } = await supa
      .from('user_sim_progress')
      .select('sim_id')
      .eq('completed', true) // only completed rows
    if (error) throw error

    // Map sim_id → subject using our static map
    const simToSubject: Record<SimId, Subject[]> = {} as Record<SimId, Subject[]>
    // Build reverse lookup
    Object.entries(subjectSimMap).forEach(([sub, sims]) => {
      sims.forEach((sid) => {
        if (!simToSubject[sid]) simToSubject[sid] = []
        simToSubject[sid].push(sub as Subject)
      })
    })

    // Increment counts
    ;(data as any[]).forEach((row: any) => {
      const simId: SimId = row.sim_id as SimId
      const possibleSubjects = simToSubject[simId] || []
      // if a simulation belongs to multiple subjects, count it for each
      possibleSubjects.forEach((sub) => {
        counts[sub] = (counts[sub] || 0) + 1
      })
    })
  } catch (e) {
    console.error('Failed to fetch completed counts', e)
  }

  return counts
}

export default function StudyPlanPage(): ReactElement {
  const [completedCounts, setCompletedCounts] = useState<Record<Subject, number>>({
    math: 2,
    physics: 1,
    svt: 0,
    philosophy: 0,
    french: 0,
    arabic: 0,
    history: 0,
    english: 0,
  })

  useEffect(() => {
    // Initial fetch; after that we could re‑fetch periodically or on focus
    ;(async () => {
      const counts = await fetchCompletedCounts()
      setCompletedCounts(counts)
    })()
  }, [])

  // Pick the subject with the fewest completed simulations
  function pickSuggestedSubject(
    completedSimCount: Record<Subject, number>
  ): Subject {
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

  const suggested = pickSuggestedSubject(completedCounts)
  const simIds = subjectSimMap[suggested] || []
  const simId = simIds.length > 0 ? simIds[0] : undefined
  const lessonLink = lessonLinks[suggested] || '#'

  const reason =
    simId !== undefined
      ? `Revue du ${suggested} + simulation ${simId}`
      : `Revue du ${suggested}`

  // -------------------------------------------------------------------------
  // Handler: mark the chosen simulation as completed and update streak
  // -------------------------------------------------------------------------
  const handleMarkCompleted = async (id: SimId) => {
    await markSimulationCompleted(id)
    // refresh counts so the UI updates immediately
    const newCounts = await fetchCompletedCounts()
    setCompletedCounts(newCounts)
  }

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

        <p className="text-sm text-slate-500">{reason}</p>

        <button
          onClick={() => handleMarkCompleted(simId as SimId)}
          className="mt-4 btn-primary"
        >
          Marquer comme effectué
        </button>
      </div>
    </main>
  )
}
