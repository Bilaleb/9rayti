'use client'

import { useEffect } from 'react'
import { markSimulationCompleted, isSimulationCompleted } from '@/src/labsProgress'
import { updateStreakIfNewDay, getStreak } from '@/src/streak'

type CircuitParams = { type: 'series' | 'parallel'; r?: number; l?: number; c?: number }

export function LabCircuit(): JSX.Element {
  const [params, setParams] = useState<CircuitParams>({ type: 'series' })
  const [done, setDone] = useState(false)

  // sync streak when finishing
  const finish = async () => {
    await markSimulationCompleted('circuit')
    updateStreakIfNewDay()
    setDone(true)
  }

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const type = (urlParams.get('type') as 'series' | 'parallel') || 'series'
    const r = parseFloat(urlParams.get('r') || '0')
    const l = parseFloat(urlParams.get('l') || '0')
    const c = parseFloat(urlParams.get('c') || '0')
    setParams({ type, r: isNaN(r) ? undefined : r, l: isNaN(l) ? undefined : l, c: isNaN(c) ? undefined : c })
  }, [])

  const displayParams = {
    series: `R=${params.r ?? '—'} Ω, L=${params.l ?? '—'} H, C=${params.c ?? '—'} F`,
    parallel: `R=${params.r ?? '—'} Ω || L=${params.l ?? '—'} H || C=${params.c ?? '—'} F`,
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Laboratoire : Circuit électrique</h2>
      <form className="space-y-4">
        <label className="flex items-center gap-2">
          <select
            value={params.type}
            onChange={(e) => setParams({ ...params, type: e.target.value as 'series' | 'parallel' })}
            className="padding border rounded w-48"
          >
            <option value="series"> Série</option>
            <option value="parallel"> Parallèle</option>
          </select>
          Type de circuit
        </label>

        <div>
          <label className="block text-sm font-medium">Résistance (Ω)</label>
          <input
            type="number"
            value={params.r ?? ''}
            onChange={(e) =>
              setParams({
                ...params,
                r: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            className="w-full padding border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Inductance (H)</label>
          <input
            type="number"
            value={params.l ?? ''}
            onChange={(e) =>
              setParams({
                ...params,
                l: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            className="w-full padding border rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Capacité (F)</label>
          <input
            type="number"
            value={params.c ?? ''}
            onChange={(e) =>
              setParams({
                ...params,
                c: e.target.value ? Number(e.target.value) : undefined,
              })
            }
            className="w-full padding border rounded"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={finish}
            className="flex-1 btn-primary"
            disabled={done}
          >
            Terminer
          </button>
          {done ? (
            <span className="text-orange">Terminé !</span>
          ) : null}
        </div>
      </form>

      {params.r !== undefined || params.l !== undefined || params.c !== undefined ? (
        <p className="mt-4 text-sm">
          Lien partageable :{" "}
          <code className="font-mono break-all">
            /simulator?sim=circuit&type={params.type}&r={params.r ?? 0}&l={params.l ?? 0}&c={params.c ?? 0}
          </code>
        </p>
      ) : null}
    </div>
  )
}
