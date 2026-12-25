// Lab Ohm (loi d'Ohm) – interactive simulation
// Marks the simulation as completed for the current student and provides a shareable link.
'use client'

import { useEffect } from 'react'
import { markSimulationCompleted, isSimulationCompleted } from '@/src/labsProgress'
import { updateStreakIfNewDay, getStreak } from '@/src/streak'

// Ohm's law parameters
type OhmParams = { voltage: number; current: number; resistance: number }

const initialParams: OhmParams = { voltage: 0, current: 0, resistance: 10 }

export default function LabOhm() {
  const [params, setParams] = React.useState<OhmParams>(initialParams)
  const [completed, setCompleted] = React.useState(false)
  const [showShare, setShowShare] = React.useState(false)

  // Check if already marked completed (persisted in localStorage)
  useEffect(() => {
    const finished = isSimulationCompleted('ohm')
    setCompleted(finished)
    if (finished) {
      // optionally reset UI state
    }
  }, [])

  // When the user finishes (e.g., clicks “Terminé”), mark it and update streak
  const onFinish = () => {
    markSimulationCompleted('ohm')
    setCompleted(true)
    const newStreak = updateStreakIfNewDay()
    // you could display a toast with newStreak
  }

  // Generate a share URL that encodes the current parameter values
  const shareUrl = `${window.location.origin}/simulator?sim=ohm&v=${params.voltage}&i=${params.current}&r=${params.resistance}`

  return (
    <div className="p-8 bg-white dark:bg-slate-900 rounded-xl shadow-md max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Loi d'Ohm</h2>

      {/* Display current values */}
      <div className="mb-4">
        <label className="block text-sm font-medium">Tension (V)</label>
        <input
          type="number"
          value={params.voltage}
          onChange={(e) =>
            setParams({ ...params, voltage: Number(e.target.value) || 0 })
          }
          className="mt-1 block w-full rounded border px-3 py-2"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">Courant (A)</label>
        <input
          type="number"
          value={params.current}
          onChange={(e) =>
            setParams({ ...params, current: Number(e.target.value) || 0 })
          }
          className="mt-1 block w-full rounded border px-3 py-2"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium">Résistance (Ω)</label>
        <input
          type="number"
          value={params.resistance}
          onChange={(e) =>
            setParams({ ...params, resistance: Number(e.target.value) || 10 })
          }
          className="mt-1 block w-full rounded border px-3 py-2"
        />
      </div>

      <button
        onClick={onFinish}
        className="mt-6 w-full btn-primary"
        disabled={completed}
      >
        {completed ? 'Terminé ✅' : 'Terminer la simulation'}
      </button>

      {/* Share section */}
      {showShare && (
        <div className="mt-6">
          <h3 className="font-medium mb-2">Partager la configuration</h3>
          <input
            value={shareUrl}
            readOnly
            className="w-full rounded border px-3 py-2 text-sm"
          />
          <button
            onClick={() => navigator.clipboard?.writeText(shareUrl)}
            className="mt-2 text-orange underline"
          >
            Copier dans le presse‑papier
          </button>
          <button
            onClick={() => setShowShare(false)}
            className="mt-2 text-gray-500"
          >
            Fermer
          </button>
        </div>
      )}

      <button
        onClick={() => setShowShare(true)}
        className="mt-2 text-orange underline cursor-pointer"
      >
        Partager
      </button>
    </div>
  )
}
