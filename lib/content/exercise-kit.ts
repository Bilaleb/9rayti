import type {
  ExerciseDifficulty,
  ExerciseFiliere,
  ExerciseItem,
  ExerciseLevel,
  Localized,
  SubjectId,
} from "../types";

/** Bilingual pair helper: French text + Arabic text. */
export const T = (fr: string, ar: string): Localized => ({ fr, ar });

/** Monolingual text (Arabic-only, French-only, English subjects). */
export const M = (text: string): Localized => ({ fr: text, ar: text });

export type ExerciseSeed = {
  title?: Localized | string;
  statement: Localized | string;
  hints?: Array<Localized | string>;
  solution: Localized | string;
  minutes?: number;
  points?: number;
};

export type LessonExerciseSpec = {
  slug: string;
  subject: SubjectId;
  level: ExerciseLevel;
  filieres: ExerciseFiliere[];
  easy: ExerciseSeed;
  medium: ExerciseSeed;
  hard: ExerciseSeed;
};

const DEFAULTS: Record<
  ExerciseDifficulty,
  { minutes: number; points: number }
> = {
  easy: { minutes: 10, points: 3 },
  medium: { minutes: 20, points: 5 },
  hard: { minutes: 35, points: 7 },
};

function localized(value: Localized | string): Localized {
  return typeof value === "string" ? { fr: value, ar: value } : value;
}

function buildHints(hints: Array<Localized | string> | undefined): {
  fr: string[];
  ar: string[];
} {
  const list = hints ?? [];
  return {
    fr: list.map((h) => (typeof h === "string" ? h : h.fr)).filter(Boolean),
    ar: list.map((h) => (typeof h === "string" ? h : h.ar)).filter(Boolean),
  };
}

function one(
  spec: LessonExerciseSpec,
  difficulty: ExerciseDifficulty,
  seed: ExerciseSeed,
  index: number
): ExerciseItem {
  const defaults = DEFAULTS[difficulty];
  return {
    id: `ex-${spec.slug}-${difficulty}-${index}`,
    lessonSlug: spec.slug,
    subject: spec.subject,
    level: spec.level,
    filieres: spec.filieres,
    difficulty,
    estimatedMinutes: `${seed.minutes ?? defaults.minutes} min`,
    points: `${seed.points ?? defaults.points} pts`,
    title: localized(seed.title ?? `${difficulty}`),
    statement: localized(seed.statement),
    hints: buildHints(seed.hints),
    solution: localized(seed.solution),
  };
}

/** Build exactly one easy, one medium and one hard exercise for a lesson. */
export function buildExercises(spec: LessonExerciseSpec): ExerciseItem[] {
  return [
    one(spec, "easy", spec.easy, 1),
    one(spec, "medium", spec.medium, 1),
    one(spec, "hard", spec.hard, 1),
  ];
}

/** Fill a missing title from a localized default label. */
export function titled(
  title: Localized | string,
  seed: Omit<ExerciseSeed, "title">
): ExerciseSeed {
  return { ...seed, title };
}
