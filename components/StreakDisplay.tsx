'use client'

import { useState, useEffect } from 'react'
import { updateStreakIfNewDay } from '@/src/streak'

export function StreakDisplay() {
  const [streak, setStreak] = useState<number>(0)

  useEffect(() => {
    const update = () => {
      const s = updateStreakIfNewDay()
      setStreak(s)
    }
    update()
    const handleFocus = () => update()
    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [])

  return (
    <div className="flex items-center gap-2 text-sm text-slate-600">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-4 w-4 text-orange"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.212a1 1 0 0 0 .95.69h3.46l1.07-3.212c.3-.921.3-1.933 0-2.233l-1.07-3.212a1 1 0 0 0-.95-.69H6.231z" />
        <path
          fillRule="evenodd"
          d="M7.547 7.198a1 1 0 0 1 1.043-.777l.194-.564a1 1 0 0 1 .613-.218.122.122 0 0 1 .1.055l.194.564a1 1 0 0 1 .776 1.043l-.564.194a1.122.122 0 0 1-.218.613l-.564-.194z"
        />
      </svg>
      <span>{streak} jour{streak > 1 ? '' : ''}</span>
    </div>
  )
}
