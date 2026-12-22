/** localStorage key for the per-exercise "Marquer comme résolu" toggles. */
export const EXERCISE_PROGRESS_KEY = "9rayti-exercise-progress-v1";

/** Number of progressive hint steps: hint, try again, then full correction. */
export const EXERCISE_HINT_STEPS = 3;

/** Move the hint ladder one step forward, capped at the full correction. */
export function advanceHintStep(step: number): number {
  if (!Number.isFinite(step) || step < 0) return 1;
  return Math.min(EXERCISE_HINT_STEPS, Math.floor(step) + 1);
}

/** Hide the full correction and go back to the "try again" step. */
export function collapseHintSolution(step: number): number {
  return step === EXERCISE_HINT_STEPS ? 2 : step;
}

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
