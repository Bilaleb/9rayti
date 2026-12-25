// Student‑only lab progress tracker
// Stores completion status per simulation in localStorage (or could be synced to Supabase later)
type SimProgress = Record<string, boolean> // simId → completed

const STORAGE_KEY = 'labSimProgress'

export function getProgress(): SimProgress {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : {}
}

export function markSimulationCompleted(simId: string) {
  const progress = getProgress()
  progress[simId] = true
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

export function isSimulationCompleted(simId: string): boolean {
  return getProgress()[simId] ?? false
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY)
}
