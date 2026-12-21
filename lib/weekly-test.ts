import type { AppState, Profile, SubjectId } from "./types";
import { getLocalizedLesson, lessonsFor } from "./content";
import { localDayKey } from "./utils";

export const WEEKLY_KEY = "9rayti_weekly_test_v1";
export const WEEKLY_EVENT = "9rayti:weekly-changed";
export const WEEKLY_QUESTION_COUNT = 12;
export const WEEKLY_DURATION_SECONDS = 20 * 60;

export type WeeklyQuestion = {
  id: string;
  lessonSlug: string;
  subject: SubjectId;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  dir: "ltr" | "rtl";
};

export type WeeklyWrong = {
  lessonSlug: string;
  subject: SubjectId;
  prompt: string;
  explanation: string;
  correctAnswer: string;
};

export type WeeklyAttempt = {
  id: string;
  weekKey: string;
  date: string;
  correct: number;
  total: number;
  pct: number;
  seconds: number;
  wrong: WeeklyWrong[];
};

/** Monday of the local week, used as a stable weekly seed and label. */
export function weekKeyFor(date = new Date()): string {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const offset = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - offset);
  return localDayKey(d);
}

export function weekRangeFor(date = new Date()): { start: string; end: string } {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const offset = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - offset);
  const startDate = new Date(d);
  const endDate = new Date(d);
  endDate.setDate(endDate.getDate() + 6);
  return { start: localDayKey(startDate), end: localDayKey(endDate) };
}

function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Deterministic 12-question mixed test for the current week and track. */
export function buildWeeklyTest(
  state: AppState,
  profile: Profile | null,
  date = new Date()
): WeeklyQuestion[] {
  const weekKey = weekKeyFor(date);
  const seed = hashSeed(
    `${weekKey}|${profile?.level ?? ""}|${profile?.track ?? ""}|${
      profile?.arabicOption ? "ar" : "fr"
    }`
  );
  const rng = mulberry32(seed);

  const bySubject = new Map<SubjectId, WeeklyQuestion[]>();
  for (const lesson of lessonsFor(profile)) {
    const loc = getLocalizedLesson(lesson, {
      uiLang: state.lang,
      arabicOption: profile?.arabicOption,
      track: profile?.track,
    });
    const useAr = loc.contentLang === "ar";
    const dir: "ltr" | "rtl" = useAr ? "rtl" : "ltr";
    const pool: WeeklyQuestion[] = [];
    let count = 0;

    const add = (raw: { q?: string; options?: string[]; answer?: number; explain?: string } | undefined, tag: string) => {
      if (!raw || !raw.q || !Array.isArray(raw.options) || raw.options.length < 2) return;
      if (
        typeof raw.answer !== "number" ||
        raw.answer < 0 ||
        raw.answer >= raw.options.length ||
        raw.options.some((o) => typeof o !== "string" || !o.trim())
      ) {
        return;
      }
      pool.push({
        id: `${lesson.slug}:${tag}:${count++}`,
        lessonSlug: lesson.slug,
        subject: lesson.subject,
        prompt: raw.q,
        options: raw.options,
        answer: raw.answer,
        explanation: raw.explain ?? raw.options[raw.answer],
        dir,
      });
    };

    lesson.chunks.forEach((chunk, i) => {
      add(useAr ? chunk.ar?.checkpoint ?? chunk.checkpoint : chunk.checkpoint, `cp${i}`);
    });
    const extra = useAr ? lesson.extraAr ?? lesson.extra : lesson.extra;
    if (Array.isArray(extra)) extra.forEach((q, i) => add(q, `ex${i}`));
    if (pool.length === 0) continue;

    const existing = bySubject.get(lesson.subject) ?? [];
    bySubject.set(lesson.subject, [...existing, ...shuffle(pool, rng)]);
  }

  const subjects = shuffle(Array.from(bySubject.keys()), rng);
  const lists = new Map<SubjectId, WeeklyQuestion[]>();
  for (const subject of subjects) {
    lists.set(subject, [...(bySubject.get(subject) ?? [])]);
  }

  const picked: WeeklyQuestion[] = [];
  const lessonCount = new Map<string, number>();
  const maxPerLesson = 2;
  let guard = 0;

  // Pass 1: round-robin across subjects, max 2 questions per lesson.
  let progressed = true;
  while (picked.length < WEEKLY_QUESTION_COUNT && progressed && guard < 500) {
    progressed = false;
    guard++;
    for (const subject of subjects) {
      if (picked.length >= WEEKLY_QUESTION_COUNT) break;
      const list = lists.get(subject);
      if (!list) continue;
      while (list.length > 0) {
        const candidate = list.shift()!;
        const used = lessonCount.get(candidate.lessonSlug) ?? 0;
        if (used >= maxPerLesson) continue;
        picked.push(candidate);
        lessonCount.set(candidate.lessonSlug, used + 1);
        progressed = true;
        break;
      }
    }
  }

  // Pass 2: fill any remaining slots without the per-lesson cap.
  if (picked.length < WEEKLY_QUESTION_COUNT) {
    for (const subject of subjects) {
      if (picked.length >= WEEKLY_QUESTION_COUNT) break;
      const list = lists.get(subject);
      if (!list) continue;
      while (list.length > 0 && picked.length < WEEKLY_QUESTION_COUNT) {
        picked.push(list.shift()!);
      }
    }
  }

  // Final deterministic shuffle so subjects are mixed through the test.
  return shuffle(picked, rng);
}

export function loadWeeklyAttempts(): WeeklyAttempt[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(WEEKLY_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (x): x is WeeklyAttempt =>
          !!x &&
          typeof x === "object" &&
          typeof x.id === "string" &&
          typeof x.correct === "number" &&
          typeof x.total === "number"
      )
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  } catch {
    return [];
  }
}

export function saveWeeklyAttempt(
  attempt: Omit<WeeklyAttempt, "id">
): WeeklyAttempt | null {
  if (typeof window === "undefined") return null;
  const entry: WeeklyAttempt = {
    ...attempt,
    id: `wt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
  };
  const next = [entry, ...loadWeeklyAttempts()].slice(0, 60);
  try {
    localStorage.setItem(WEEKLY_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(WEEKLY_EVENT));
  } catch {
    return entry;
  }
  return entry;
}
