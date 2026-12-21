import type { AppState, Profile } from "./types";
import { lessonsFor } from "./content";
import { localDayKey } from "./utils";

/** Versioned localStorage key for the 1/3/7/14-day lesson recall queue. */
export const RECALL_KEY = "9rayti_recall_v1";
export const RECALL_EVENT = "9rayti:recall-changed";
export const RECALL_INTERVALS = [1, 3, 7, 14] as const;

export type RecallItem = {
  lessonSlug: string;
  /** 0 = J+1, 1 = J+3, 2 = J+7, 3 = J+14, 4 = mastered. */
  stage: number;
  due: string;
  addedAt: string;
  lastReviewedAt?: string;
  lastPct?: number;
};

function addDays(dateKey: string, days: number): string {
  const d = new Date(dateKey + "T00:00:00");
  d.setDate(d.getDate() + days);
  return localDayKey(d);
}

function norm(raw: Partial<RecallItem>): RecallItem | null {
  if (!raw || typeof raw.lessonSlug !== "string" || !raw.lessonSlug) return null;
  const stage = Math.max(0, Math.min(4, Number(raw.stage) || 0));
  return {
    lessonSlug: raw.lessonSlug,
    stage,
    due: typeof raw.due === "string" ? raw.due : localDayKey(),
    addedAt: raw.addedAt || new Date().toISOString(),
    lastReviewedAt: raw.lastReviewedAt,
    lastPct: typeof raw.lastPct === "number" ? raw.lastPct : undefined,
  };
}

export function loadRecalls(): RecallItem[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(RECALL_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.map(norm).filter((x): x is RecallItem => x !== null);
  } catch {
    return [];
  }
}

function persist(items: RecallItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(RECALL_KEY, JSON.stringify(items.slice(0, 500)));
    window.dispatchEvent(new CustomEvent(RECALL_EVENT));
  } catch {
    /* storage unavailable */
  }
}

function completedDay(state: AppState, slug: string): string {
  const iso = state.completedAt?.[slug];
  if (iso) {
    const d = new Date(iso);
    if (!Number.isNaN(d.getTime())) return localDayKey(d);
  }
  return state.lastLessonDate || localDayKey();
}

/** Add a first schedule (J+1) for each completed lesson of the active profile. */
export function ensureRecallSchedules(state: AppState, profile: Profile | null): RecallItem[] {
  const stored = loadRecalls();
  const existing = new Map(stored.map((x) => [x.lessonSlug, x]));
  let changed = false;
  for (const lesson of lessonsFor(profile)) {
    if (!state.completed.includes(lesson.slug)) continue;
    if (existing.has(lesson.slug)) continue;
    const day = completedDay(state, lesson.slug);
    const entry: RecallItem = {
      lessonSlug: lesson.slug,
      stage: 0,
      due: addDays(day, RECALL_INTERVALS[0]),
      addedAt: new Date().toISOString(),
    };
    existing.set(lesson.slug, entry);
    changed = true;
  }
  const list = Array.from(existing.values());
  if (changed) persist(list);
  const allowed = new Set(lessonsFor(profile).map((l) => l.slug));
  return list.filter((x) => allowed.has(x.lessonSlug));
}

function withImplicit(state: AppState, profile: Profile | null): RecallItem[] {
  const stored = loadRecalls();
  const existing = new Map(stored.map((x) => [x.lessonSlug, x]));
  for (const lesson of lessonsFor(profile)) {
    if (!state.completed.includes(lesson.slug)) continue;
    if (existing.has(lesson.slug)) continue;
    existing.set(lesson.slug, {
      lessonSlug: lesson.slug,
      stage: 0,
      due: addDays(completedDay(state, lesson.slug), RECALL_INTERVALS[0]),
      addedAt: new Date().toISOString(),
    });
  }
  return Array.from(existing.values());
}

export function recallItemsFor(state: AppState, profile: Profile | null): RecallItem[] {
  const allowed = new Set(lessonsFor(profile).map((l) => l.slug));
  return withImplicit(state, profile)
    .filter((x) => allowed.has(x.lessonSlug))
    .sort((a, b) => a.due.localeCompare(b.due));
}

export function dueRecallsFor(
  state: AppState,
  profile: Profile | null,
  today = localDayKey()
): RecallItem[] {
  return recallItemsFor(state, profile).filter(
    (x) => x.stage < 4 && x.due <= today
  );
}

export function recordRecall(
  lessonSlug: string,
  score: number,
  total: number,
  state?: AppState,
  profile?: Profile | null
): RecallItem | null {
  const list = state ? withImplicit(state, profile ?? null) : loadRecalls();
  const idx = list.findIndex((x) => x.lessonSlug === lessonSlug);
  if (idx < 0) return null;
  const prev = list[idx];
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = total > 0 && score / total >= 0.67;
  const now = localDayKey();
  let next: RecallItem;
  if (!passed) {
    next = {
      ...prev,
      stage: 0,
      due: addDays(now, RECALL_INTERVALS[0]),
      lastReviewedAt: new Date().toISOString(),
      lastPct: pct,
    };
  } else {
    const stage = Math.min(4, prev.stage + 1);
    next = {
      ...prev,
      stage,
      due: stage >= 4 ? "" : addDays(now, RECALL_INTERVALS[Math.min(stage, 3)]),
      lastReviewedAt: new Date().toISOString(),
      lastPct: pct,
    };
  }
  list[idx] = next;
  persist(list);
  return next;
}

export function recallStageKey(stage: number): string {
  if (stage >= 4) return "recall.mastered";
  if (stage === 1) return "recall.stage3";
  if (stage === 2) return "recall.stage7";
  if (stage === 3) return "recall.stage14";
  return "recall.stage1";
}
