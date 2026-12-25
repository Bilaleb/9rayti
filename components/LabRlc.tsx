'use client'

import { useEffect } from 'react'
import { markSimulationCompleted, isSimulationCompleted } from '@/src/labsProgress'
import { updateStreakIfNewDay, getStreak } from '@/src/streak'

type RlcParams = { r: number; l: number; c: number }

export function LabRlc(): JSX.Element {
  const [params, setParams] = useState<RlcParams>({ r: 0, l: 0, c: 0 })
  const [done, setDone] = useState(false)

  // sync streak when finishing
  const finish = async () => {
    await markSimulationCompleted('rlc')
    updateStreakIfNewDay()
    setDone(true)
  }

  // on mount, try to read saved state from URL params if any
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const r = parseFloat(urlParams.get('r') || '0')
    const l = parseFloat(urlParams.get('l') || '0')
    const c = parseFloat(urlParams.get('c') || '0')
    if (r || l || c) setParams({ r, l, c })
  }, [])

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Laboratoire : Circuit RLC</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Résistance (Ω)</label>
          <input
            type="number"
            value={params.r}
            onChange={(e) => setParams({ ...params, r: Number(e.target.value) || 0 })}
            className="w-full padding border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Inductance (H)</label>
          <input
            type="number"
            value={params.l}
            onChange={(e) => setParams({ ...params, l: Number(e.target.value) || 0 })}
            className="w-full padding border rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Capacité (F)</label>
          <input
            type="number"
            value={params.c}
            onChange={(e) => setParams({ ...params, c: Number(e.target.value) || 0 })}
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

      {/* Shareable link example */}
      {params.r || params.l || params.c ? (
        <p className="mt-4 text-sm">
          Lien partageable :{" "}
          <code className="font-mono break-all">
            /simulator?sim=rlc&r={params.r}&l={params.l}&c={params.c}
          </code>
        </p>
      ) : null}
    </div>
  )
}
