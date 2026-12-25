// Student‑only lab progress tracker
// Priorities: 1️⃣ Supabase (when user is logged in) 2️⃣ localStorage fallback
import { getSupabase, isAuthAvailable } from '@/lib/supabase'

type SimProgress = Record<string, boolean> // simId → completed

const STORAGE_KEY = 'labSimProgress'

/**
 * Helper: get the current user id (or 'guest' if not authenticated)
 */
async function getCurrentUserId(): Promise<string> {
  try {
    const supa = getSupabase()
    const { data, error } = await supa.auth.getUser()
    if (error || !data?.user) return 'guest'
    return data.user.id
  } catch {
    return 'guest'
  }
}

/**
 * Get the completion map.
 * If the user is authenticated we read from Supabase, otherwise localStorage.
 */
export async function getProgress(): Promise<SimProgress> {
  if (isAuthAvailable()) {
    const supa = getSupabase()
    const { data, error } = await supa
      .from('user_sim_progress')
      .select('sim_id, completed')
    if (error) console.error('Supabase progress error', error)
    else if (data) {
      const map: SimProgress = {}
      data.forEach((r: any) => (map[r.sim_id] = r.completed))
      return map
    }
  }
  // fallback to localStorage
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : {}
}

/**
 * Mark a simulation as completed.
 * Writes to Supabase if the user is authenticated, otherwise localStorage.
 */
export async function markSimulationCompleted(simId: string) {
  if (isAuthAvailable()) {
    const supa = getSupabase()
    const userId = await getCurrentUserId()
    const { error } = await supa
      .from('user_sim_progress')
      .upsert({ sim_id: simId, completed: true, user_id: userId }, {
        onConflict: 'sim_id,user_id',
      })
    if (error) console.error('Supabase mark error', error)
    else {
      // keep localStorage in sync for offline / non‑auth users
      const progress = getProgress()
      progress[simId] = true
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    }
  } else {
    const progress = getProgress()
    progress[simId] = true
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }
}

/**
 * Check whether a simulation is already completed.
 */
export async function isSimulationCompleted(simId: string): Promise<boolean> {
  if (isAuthAvailable()) {
    const supa = getSupabase()
    const { data, error } = await supa
      .from('user_sim_progress')
      .select('completed')
      .eq('sim_id', simId)
    if (error) console.error('Supabase check error', error)
    else if (data && data.length) return data[0].completed
  }
  const progress = getProgress()
  return progress[simId] ?? false
}

/**
 * Reset all progress (clears both Supabase and localStorage for the current user).
 */
export async function resetProgress() {
  if (isAuthAvailable()) {
    const supa = getSupabase()
    const userId = await getCurrentUserId()
    await supa.from('user_sim_progress').delete().eq('user_id', userId)
  }
  localStorage.removeItem(STORAGE_KEY)
}
