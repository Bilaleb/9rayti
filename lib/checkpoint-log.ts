import type { SubjectId } from "./types";

const KEY = "9rayti_checkpoints_v1";
export const CHECKPOINT_EVENT = "9rayti:checkpoint-changed";

export type CheckpointAttempt = {
  id: string;
  date: string;
  subject: SubjectId | "all";
  score: number;
  total: number;
};

function norm(raw: Partial<CheckpointAttempt>): CheckpointAttempt | null {
  if (!raw || typeof raw.total !== "number" || raw.total <= 0) return null;
  const score = Math.max(0, Math.min(raw.total, Number(raw.score) || 0));
  return {
    id: raw.id || `cp-${raw.date || Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    date: raw.date || new Date().toISOString(),
    subject: (raw.subject || "all") as SubjectId | "all",
    score,
    total: raw.total,
  };
}

export function loadCheckpointAttempts(): CheckpointAttempt[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.map(norm).filter((x): x is CheckpointAttempt => x !== null);
  } catch {
    return [];
  }
}

export function saveCheckpointAttempt(
  attempt: Omit<CheckpointAttempt, "id" | "date"> & { id?: string; date?: string }
): CheckpointAttempt | null {
  const entry = norm({ ...attempt, date: attempt.date ?? new Date().toISOString() });
  if (!entry) return null;
  const list = [entry, ...loadCheckpointAttempts()].slice(0, 100);
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
      window.dispatchEvent(new CustomEvent(CHECKPOINT_EVENT));
    } catch {
      /* storage unavailable */
    }
  }
  return entry;
}
