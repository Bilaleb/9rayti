import type { Level, Localized, SubjectId, Track } from "../types";
import type { Lesson } from "../types";
import { EXAM_TRAPS, type ExamTrap } from "./traps";

export type Confidence = "red" | "yellow" | "green";

export type RescueConfig = {
  days: number;
  dailyHours: 1 | 2 | 3 | 4;
  targetGrade: number;
  confidence: Record<string, Confidence>;
  subjectCoefficients: Record<string, number>;
  level: Level;
  track: Track;
  bacLibre?: boolean;
  startDate: string;
};

export type RescueTaskKind = "lesson" | "exercise" | "trap" | "bacblanc";

export type RescueTask = {
  id: string;
  day: number;
  kind: RescueTaskKind;
  subject: SubjectId;
  lessonSlug?: string;
  trapId?: string;
  minutes: number;
  priority: number;
  order: number;
};

export type DeferredLesson = {
  lessonSlug: string;
  subject: SubjectId;
  title: Localized;
};

export type RescuePlan = {
  id: string;
  createdAt: string;
  updatedAt: string;
  config: RescueConfig;
  tasks: RescueTask[];
  completed: Record<string, string>;
  deferred: DeferredLesson[];
};

export const RESCUE_PLAN_KEY = "9rayti_rescue_plan_v1";

export const WEAK_MULTIPLIER: Record<Confidence, number> = {
  red: 1.6,
  yellow: 1,
  green: 0.35,
};

/** Semantically hard chapters that give little return for a pass target or a very short plan. */
export const HARD_LESSON_SLUGS = new Set([
  "sm-arithmetique-z",
  "sm-espaces-vectoriels",
  "sm-structures-algebriques",
  "sm-probabilites-avance",
  "math-equations-differentielles-2bac",
  "math-geometrie-1bac",
  "math-complexes",
  "pc-modulation-amplitude",
  "pc-chute-frottements-champs",
  "pc-oscillations-libres-dans-un-circuit-rlc-serie",
  "svt-genetique-pop",
]);

export function localDayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function daysBetweenKeys(startKey: string, nowKey: string): number {
  const start = new Date(`${startKey}T00:00:00`);
  const end = new Date(`${nowKey}T00:00:00`);
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime())) return 1;
  return Math.round((end.getTime() - start.getTime()) / 86400000);
}

/** 1-based day number of the plan for `now`. Day 1 is the start date. */
export function planDayNumber(plan: RescuePlan, now: Date = new Date()): number {
  const diff = daysBetweenKeys(plan.config.startDate, localDayKey(now)) + 1;
  return Math.max(1, diff);
}

export function examFrequencyWeight(lesson: Pick<Lesson, "examTag" | "minutes">): number {
  if (lesson.examTag === "National") return 1.3;
  if (lesson.examTag === "Régional") return 1.1;
  if (lesson.examTag === "Contrôle Continu") return 0.8;
  // Longer lessons usually cover a whole exam exercise; a small deterministic bonus.
  return lesson.minutes >= 20 ? 1.05 : 1;
}

/** Deterministic priority: coefficient × exam frequency weight × weakness multiplier. */
export function priorityScore(args: {
  coefficient: number;
  frequencyWeight: number;
  confidence: Confidence;
}): number {
  return args.coefficient * args.frequencyWeight * WEAK_MULTIPLIER[args.confidence];
}

export function isHardLesson(lesson: Pick<Lesson, "slug" | "tracks" | "minutes" | "subject">): boolean {
  if (HARD_LESSON_SLUGS.has(lesson.slug)) return true;
  return (
    (lesson.subject === "math" || lesson.subject === "pc") &&
    lesson.tracks.includes("sm") &&
    lesson.minutes >= 25
  );
}

export function dailyCapacity(dailyHours: 1 | 2 | 3 | 4): number {
  return dailyHours === 1 ? 3 : dailyHours === 2 ? 4 : dailyHours === 3 ? 6 : 7;
}

function lessonsPerDay(dailyHours: 1 | 2 | 3 | 4): number {
  return dailyHours <= 2 ? 1 : 2;
}

function exercisesPerDay(_dailyHours: 1 | 2 | 3 | 4): number {
  return 1;
}

function trapsPerDay(dailyHours: 1 | 2 | 3 | 4): number {
  return dailyHours === 1 ? 1 : 2;
}

function trapsForSubject(subject: SubjectId, lessonSlug: string, list: ExamTrap[] = EXAM_TRAPS): ExamTrap[] {
  const exact = list.filter((t) => t.lessonId === lessonSlug);
  if (exact.length > 0) return exact;
  return list.filter((t) => t.subject === subject);
}

export type PlannedLesson = {
  slug: string;
  subject: SubjectId;
  title: Localized;
  minutes: number;
  examTag?: Lesson["examTag"];
  tracks: Track[];
  score: number;
};

export function prioritizeLessons(
  lessons: Lesson[],
  config: RescueConfig
): { prioritized: PlannedLesson[]; deferred: DeferredLesson[] } {
  const rows: PlannedLesson[] = lessons
    .filter((l) => l.subject !== "gestion" && l.subject !== "si")
    .map((lesson) => {
      const coefficient = config.subjectCoefficients[lesson.subject] ?? 1;
      const confidence = config.confidence[lesson.subject] ?? "yellow";
      return {
        slug: lesson.slug,
        subject: lesson.subject,
        title: lesson.title,
        minutes: lesson.minutes,
        examTag: lesson.examTag,
        tracks: lesson.tracks,
        score: priorityScore({
          coefficient,
          frequencyWeight: examFrequencyWeight(lesson),
          confidence,
        }),
      };
    })
    .sort((a, b) => b.score - a.score || a.slug.localeCompare(b.slug));

  const skipHard = config.targetGrade <= 10 || config.days <= 7;
  const hard = rows.filter((r) =>
    isHardLesson({
      slug: r.slug,
      subject: r.subject,
      tracks: r.tracks,
      minutes: r.minutes,
    })
  );
  const main = skipHard ? rows.filter((r) => !hard.includes(r)) : rows;
  // Keep a usable plan when every lesson is considered hard.
  const prioritized = main.length > 0 ? main : rows;
  const deferred =
    skipHard && main.length > 0
      ? hard.map((r) => ({
          lessonSlug: r.slug,
          subject: r.subject,
          title: r.title,
        }))
      : [];
  return { prioritized, deferred };
}

export function buildRescuePlan(args: {
  config: RescueConfig;
  lessons: Lesson[];
  now?: Date;
  id?: string;
}): RescuePlan {
  const now = args.now ?? new Date();
  const config: RescueConfig = {
    ...args.config,
    days: Math.max(1, Math.min(365, Math.round(args.config.days))),
  };
  const { prioritized, deferred } = prioritizeLessons(args.lessons, config);
  const tasks: RescueTask[] = [];
  const allTraps = EXAM_TRAPS;
  let lessonCursor = 0;
  let trapCursor = 0;

  if (prioritized.length === 0) {
    return {
      id: args.id ?? `rescue-${now.getTime()}`,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
      config,
      tasks,
      completed: {},
      deferred,
    };
  }

  for (let day = 1; day <= config.days; day++) {
    let order = 0;
    const lessonCount = lessonsPerDay(config.dailyHours);
    const exCount = exercisesPerDay(config.dailyHours);
    const trapCount = trapsPerDay(config.dailyHours);

    for (let i = 0; i < lessonCount; i++) {
      const lesson = prioritized[lessonCursor % prioritized.length];
      lessonCursor++;
      tasks.push({
        id: `d${day}-lesson-${lesson.slug}-${i}`,
        day,
        kind: "lesson",
        subject: lesson.subject,
        lessonSlug: lesson.slug,
        minutes: 25,
        priority: lesson.score,
        order: order++,
      });
      for (let e = 0; e < exCount; e++) {
        tasks.push({
          id: `d${day}-exercise-${lesson.slug}-${i}-${e}`,
          day,
          kind: "exercise",
          subject: lesson.subject,
          lessonSlug: lesson.slug,
          minutes: 20,
          priority: lesson.score * 0.95,
          order: order++,
        });
      }
    }

    const trapLesson = prioritized[(lessonCursor - 1 + prioritized.length) % prioritized.length];
    for (let t = 0; t < trapCount; t++) {
      const candidates = trapsForSubject(trapLesson.subject, trapLesson.slug, allTraps);
      if (candidates.length === 0) continue;
      const trap = candidates[trapCursor % candidates.length] as ExamTrap;
      trapCursor++;
      tasks.push({
        id: `d${day}-trap-${trap.id}-${t}`,
        day,
        kind: "trap",
        subject: trap.subject,
        lessonSlug: trap.lessonId,
        trapId: trap.id,
        minutes: 10,
        priority: trapLesson.score * 0.8,
        order: order++,
      });
    }

    if (day % 7 === 0) {
      const subject = prioritized[0].subject;
      tasks.push({
        id: `d${day}-bacblanc`,
        day,
        kind: "bacblanc",
        subject,
        lessonSlug: prioritized[0].slug,
        minutes: 60,
        priority: prioritized[0].score * 0.6,
        order: order++,
      });
    }
  }

  return {
    id: args.id ?? `rescue-${now.getTime()}`,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    config,
    tasks,
    completed: {},
    deferred,
  };
}

export function tasksForDay(plan: RescuePlan, day: number): RescueTask[] {
  return plan.tasks
    .filter((t) => t.day === day)
    .sort((a, b) => a.order - b.order);
}

export function dayStatus(
  plan: RescuePlan,
  day: number,
  currentDay: number
): "done" | "today" | "upcoming" | "partial" {
  const list = tasksForDay(plan, day);
  if (day === currentDay) return "today";
  if (list.length > 0 && list.every((t) => Boolean(plan.completed[t.id]))) return "done";
  if (day < currentDay) return "partial";
  return "upcoming";
}

export function planProgress(plan: RescuePlan): { done: number; total: number; pct: number } {
  const total = plan.tasks.length;
  const done = plan.tasks.filter((t) => Boolean(plan.completed[t.id])).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

/**
 * Moves unchecked overdue tasks (day < currentDay) onto the remaining days,
 * without touching completed tasks or the order of future tasks. Tasks spread
 * round-robin through days that still have free slots.
 */
export function catchUpPlan(
  plan: RescuePlan,
  now: Date = new Date()
): { plan: RescuePlan; moved: number } {
  const currentDay = planDayNumber(plan, now);
  if (currentDay <= 1) return { plan, moved: 0 };
  const totalDays = plan.config.days;
  const overdue = plan.tasks
    .filter((t) => t.day < currentDay && !plan.completed[t.id])
    .sort((a, b) => b.priority - a.priority || a.day - b.day || a.order - b.order);
  if (overdue.length === 0) return { plan, moved: 0 };

  const overdueIds = new Set(overdue.map((t) => t.id));
  const remaining = plan.tasks.filter((t) => !overdueIds.has(t.id));
  const capacity = dailyCapacity(plan.config.dailyHours);
  const counts = new Map<number, number>();
  for (const task of remaining) {
    counts.set(task.day, (counts.get(task.day) ?? 0) + 1);
  }
  const days: number[] = [];
  for (let d = currentDay; d <= totalDays; d++) days.push(d);
  if (days.length === 0) days.push(totalDays);

  const movedTasks: RescueTask[] = [];
  let orderSeed = 100;
  for (const task of overdue) {
    let target = days.find((d) => (counts.get(d) ?? 0) < capacity);
    if (target === undefined) target = days[days.length - 1];
    counts.set(target, (counts.get(target) ?? 0) + 1);
    movedTasks.push({ ...task, day: target, order: orderSeed++ });
  }

  return {
    plan: {
      ...plan,
      tasks: [...remaining, ...movedTasks],
      updatedAt: now.toISOString(),
    },
    moved: movedTasks.length,
  };
}

export function rescueShareMessage(args: {
  done: number;
  total: number;
  nextMission: string;
  template: string;
}): string {
  return args.template
    .replace("{done}", String(args.done))
    .replace("{total}", String(args.total))
    .replace("{next}", args.nextMission);
}
