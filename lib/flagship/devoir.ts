import type { ExerciseDifficulty, Level, Localized, SubjectId, Track } from "../types";

export type DevoirSourceKind = "exercise" | "quiz";
export type DevoirDifficulty = "standard" | "exigeant";

export type DevoirCandidate = {
  id: string;
  lessonSlug: string;
  lessonTitle: Localized;
  subject: SubjectId;
  title: Localized;
  statement: Localized;
  solution: Localized;
  hints: { fr: string[]; ar: string[] };
  difficulty: ExerciseDifficulty;
  sourceKind: DevoirSourceKind;
};

export type DevoirExercise = DevoirCandidate & {
  points: number;
};

export type Devoir = {
  id: string;
  createdAt: string;
  updatedAt: string;
  subject: SubjectId;
  lessonSlugs: string[];
  lessonTitles: Localized[];
  durationMin: number;
  difficulty: DevoirDifficulty;
  exercises: DevoirExercise[];
  totalPoints: number;
  level?: Level;
  track?: Track;
};

export const DEVOIRS_KEY = "9rayti_devoirs_v1";

/**
 * Splits 20 points into clean, whole point allocations.
 * 2 exercises → 10 + 10, 3 → 6 + 8 + 6, 4 → 5 × 4.
 */
export function distributePoints(count: number): number[] {
  const n = Math.max(0, Math.floor(count));
  if (n === 0) return [];
  if (n === 1) return [20];
  if (n === 2) return [10, 10];
  if (n === 3) return [6, 8, 6];
  if (n === 4) return [5, 5, 5, 5];
  if (n === 5) return [4, 4, 4, 4, 4];
  const base = Math.floor(20 / n);
  const points = Array(n).fill(base);
  let remainder = 20 - base * n;
  let i = 0;
  while (remainder > 0 && n > 0) {
    if (points[i % n] < base + 1) {
      points[i % n] += 1;
      remainder--;
    }
    i++;
    if (i > n * 4) break;
  }
  return points;
}

export function exerciseCountFor(durationMin: number): number {
  if (durationMin <= 45) return 2;
  if (durationMin >= 120) return 4;
  return 3;
}

function difficultyRank(difficulty: ExerciseDifficulty, mode: DevoirDifficulty): number {
  if (mode === "standard") return difficulty === "easy" ? 0 : difficulty === "medium" ? 1 : 2;
  return difficulty === "hard" ? 0 : difficulty === "medium" ? 1 : 2;
}

/**
 * Assembles a Devoir from real candidates only. It covers the selected lessons
 * first, fills from remaining candidates, and always sums to /20.
 */
export function buildDevoir(args: {
  subject: SubjectId;
  lessonSlugs: string[];
  lessonTitles: Localized[];
  candidates: DevoirCandidate[];
  durationMin: number;
  difficulty: DevoirDifficulty;
  level?: Level;
  track?: Track;
  now?: Date;
  id?: string;
}): Devoir | null {
  const now = args.now ?? new Date();
  const wanted = exerciseCountFor(args.durationMin);
  const allowed = new Set(args.lessonSlugs);
  const pool = args.candidates.filter((c) => allowed.has(c.lessonSlug));
  if (pool.length === 0) return null;

  const lessonOrder = new Map(args.lessonSlugs.map((s, i) => [s, i]));
  const sorted = [...pool].sort((a, b) => {
    const byLesson = (lessonOrder.get(a.lessonSlug) ?? 99) - (lessonOrder.get(b.lessonSlug) ?? 99);
    if (byLesson !== 0) return byLesson;
    const byDiff = difficultyRank(a.difficulty, args.difficulty) - difficultyRank(b.difficulty, args.difficulty);
    if (byDiff !== 0) return byDiff;
    return a.id.localeCompare(b.id);
  });

  const picked: DevoirCandidate[] = [];
  const used = new Set<string>();

  // One exercise per selected lesson first, so every checked lesson is covered.
  for (const slug of args.lessonSlugs) {
    if (picked.length >= wanted) break;
    const candidate = sorted.find((c) => c.lessonSlug === slug && !used.has(c.id));
    if (candidate) {
      picked.push(candidate);
      used.add(candidate.id);
    }
  }
  // Fill the remaining slots with the best candidates from all checked lessons.
  for (const candidate of sorted) {
    if (picked.length >= wanted) break;
    if (used.has(candidate.id)) continue;
    picked.push(candidate);
    used.add(candidate.id);
  }
  if (picked.length === 0) return null;

  const points = distributePoints(picked.length);
  const exercises: DevoirExercise[] = picked.map((candidate, index) => ({
    ...candidate,
    points: points[index] ?? 0,
  }));
  const totalPoints = exercises.reduce((sum, ex) => sum + ex.points, 0);

  return {
    id: args.id ?? `devoir-${now.getTime()}`,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    subject: args.subject,
    lessonSlugs: args.lessonSlugs,
    lessonTitles: args.lessonTitles,
    durationMin: args.durationMin,
    difficulty: args.difficulty,
    exercises,
    totalPoints,
    level: args.level,
    track: args.track,
  };
}

export function formatDevoirClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
