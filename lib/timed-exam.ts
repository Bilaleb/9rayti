export const TIMED_HISTORY_KEY = "9rayti_timed_exam_v1";
export const TIMED_SESSION_KEY = "9rayti_timed_exam_session_v1";
export const TIMED_EVENT = "9rayti:timed-changed";

export type TimedPhase = "running" | "grading" | "done";

export type TimedAttempt = {
  id: string;
  examId: string;
  date: string;
  score: number;
  totalPoints: number;
  pct: number;
  seconds: number;
  timePerQuestion: number[];
  marked: number;
  totalQuestions: number;
};

export type TimedSession = {
  examId: string;
  started: boolean;
  paused: boolean;
  finished: boolean;
  phase: TimedPhase;
  remaining: number;
  answers: Record<number, string>;
  marks: Record<number, "correct" | "wrong">;
  revealed: Record<number, boolean>;
  activeQuestion: number;
  timePerQuestion: number[];
  elapsed: number;
};

export function defaultTimedSession(examId: string, durationMin: number): TimedSession {
  return {
    examId,
    started: false,
    paused: false,
    finished: false,
    phase: "running",
    remaining: Math.max(1, durationMin) * 60,
    answers: {},
    marks: {},
    revealed: {},
    activeQuestion: 0,
    timePerQuestion: [],
    elapsed: 0,
  };
}

export function loadTimedHistory(): Record<string, TimedAttempt[]> {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(TIMED_HISTORY_KEY) || "{}");
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, TimedAttempt[]>)
      : {};
  } catch {
    return {};
  }
}

export function attemptsForExam(examId: string): TimedAttempt[] {
  const list = loadTimedHistory()[examId];
  if (!Array.isArray(list)) return [];
  return [...list].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

export function bestAttemptForExam(examId: string): TimedAttempt | null {
  const list = attemptsForExam(examId);
  if (list.length === 0) return null;
  return list.reduce((best, item) =>
    item.pct > best.pct || (item.pct === best.pct && item.score > best.score)
      ? item
      : best
  );
}

export function saveTimedAttempt(
  attempt: Omit<TimedAttempt, "id">
): TimedAttempt | null {
  if (typeof window === "undefined") return null;
  const entry: TimedAttempt = {
    ...attempt,
    id: `te-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
  };
  const history = loadTimedHistory();
  history[attempt.examId] = [entry, ...(history[attempt.examId] ?? [])].slice(0, 25);
  try {
    localStorage.setItem(TIMED_HISTORY_KEY, JSON.stringify(history));
    window.dispatchEvent(new CustomEvent(TIMED_EVENT));
  } catch {
    return entry;
  }
  return entry;
}

export function loadTimedSession(examId: string): TimedSession | null {
  if (typeof window === "undefined") return null;
  try {
    const parsed = JSON.parse(localStorage.getItem(TIMED_SESSION_KEY) || "null");
    if (!parsed || parsed.examId !== examId || typeof parsed !== "object") return null;
    return parsed as TimedSession;
  } catch {
    return null;
  }
}

export function saveTimedSession(session: TimedSession): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(TIMED_SESSION_KEY, JSON.stringify(session));
  } catch {
    /* storage unavailable */
  }
}

export function clearTimedSession(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(TIMED_SESSION_KEY);
  } catch {
    /* storage unavailable */
  }
}
