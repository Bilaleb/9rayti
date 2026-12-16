/** localStorage key for the per-exercise "Marquer comme résolu" toggles. */
export const EXERCISE_PROGRESS_KEY = "9rayti-exercise-progress-v1";

/** Read the solved-exercise map from localStorage. Safe on the server. */
export function readSolvedExercises(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(EXERCISE_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const clean: Record<string, boolean> = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (value === true) clean[id] = true;
    }
    return clean;
  } catch {
    return {};
  }
}
