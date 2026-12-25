// Student‑only daily‑review streak tracker
// Stores the last review date and the current streak count in localStorage.
type StreakState = {
  lastReviewDate: string // ISO date string, e.g. "2025-01-15"
  streak: number
}

const STORAGE_KEY = 'reviewStreak'

export function getStreak(): StreakState {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return { lastReviewDate: '', streak: 0 }
  return JSON.parse(raw)
}

export function saveStreak(state: StreakState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function updateStreakIfNewDay(): number {
  const state = getStreak()
  const today = new Date().toISOString().split('T')[0]
  if (state.lastReviewDate !== today) {
    // new day → reset or increment based on yesterday's activity
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    if (state.lastReviewDate === yesterday) {
      // user reviewed yesterday → streak continues
      state.streak += 1
    } else {
      // no review yesterday → start fresh (or set to 1 if today is first review)
      state.streak = 1
    }
    state.lastReviewDate = today
  } else {
    // same day as last review → streak stays as is
    // (you could also increment if you want multiple reviews per day)
  }
  saveStreak(state)
  return state.streak
}

export function resetStreak() {
  localStorage.removeItem(STORAGE_KEY)
}
