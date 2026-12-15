import type { AppState, Profile, SubjectId } from "./types";
import { contentLangFor, lessonsFor } from "./content";
import { coefficientsForTrack } from "./content/curriculum";
import {
  chatHref,
  flashcardsHref,
  lessonQuizHref,
  vaultHref,
} from "./linking";
import { recommendedReview, type ReviewItem } from "./weakTopics";
import { localDayKey } from "./utils";

export type PlanKind = "review" | "lesson" | "drill";

export type PlanTask = {
  id: string;
  kind: PlanKind;
  subject: SubjectId;
  title: string;
  reason: string;
  href: string;
  coefficient: number | null;
};

const KEY = "9rayti:plan:v1";

function loadPlan(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

function savePlan(plan: Record<string, string[]>) {
  try {
    localStorage.setItem(KEY, JSON.stringify(plan));
  } catch {
    /* ignore */
  }
}

export function planDoneFor(date = localDayKey()): string[] {
  return loadPlan()[date] ?? [];
}

export function togglePlanTask(id: string, date = localDayKey()): boolean {
  const plan = loadPlan();
  const current = new Set(plan[date] ?? []);
  const nextDone = !current.has(id);
  if (nextDone) current.add(id);
  else current.delete(id);
  plan[date] = Array.from(current);
  savePlan(plan);
  return nextDone;
}

function coefficientBySubject(
  profile: Profile | null
): Record<string, number> {
  const tc = coefficientsForTrack(profile?.track ?? "pc");
  if (!tc) return {};
  // Bac Libre candidates sit both the regional and the national exam.
  const rows = profile?.bacLibre
    ? [...tc.regional, ...tc.national]
    : profile?.level === "1bac"
      ? tc.regional
      : tc.national;
  const out: Record<string, number> = {};
  for (const row of rows) {
    out[row.subject] = (out[row.subject] ?? 0) + row.coeff;
  }
  return out;
}

function taskFromReview(
  item: ReviewItem,
  date: string,
  coefficient: number | null
): PlanTask {
  return {
    id: `${date}:review:${item.lessonSlug ?? item.subject}`,
    kind: "review",
    subject: item.subject,
    title: item.lessonTitle ?? item.subject,
    reason: item.reason,
    href: item.lessonSlug
      ? lessonQuizHref(item.lessonSlug)
      : item.vaultId
        ? vaultHref(item.vaultId)
        : "/lessons",
    coefficient,
  };
}

/**
 * Daily plan: one weak chapter, one high-coefficient chapter and one
 * active-recall drill. The order adapts to the Carnet d'erreurs and the
 * track coefficients.
 */
export function buildDailyPlan(
  state: AppState,
  profile: Profile | null
): PlanTask[] {
  const date = localDayKey();
  const lessons = lessonsFor(profile);
  const coef = coefficientBySubject(profile);
  const review = recommendedReview(state, profile);
  const weak = new Set(review.map((item) => item.lessonSlug));
  const lang = contentLangFor(state.lang, profile);

  const ranked = lessons
    .filter((lesson) => !state.completed.includes(lesson.slug))
    .map((lesson) => ({
      lesson,
      score:
        (coef[lesson.subject] ?? 0) * 3 +
        (weak.has(lesson.slug) ? 6 : 0) +
        (review.some((item) => item.lessonSlug === lesson.slug) ? 4 : 0),
    }))
    .sort((a, b) => b.score - a.score);

  const tasks: PlanTask[] = [];
  const used = new Set<string>();

  if (review[0]) {
    const lesson = lessons.find((l) => l.slug === review[0].lessonSlug);
    tasks.push(taskFromReview(review[0], date, coef[review[0].subject] ?? null));
    if (review[0].lessonSlug) used.add(review[0].lessonSlug);
    if (lesson) used.add(lesson.slug);
  }

  const nextLesson =
    ranked.find((item) => !used.has(item.lesson.slug))?.lesson ??
    lessons.find((lesson) => !used.has(lesson.slug)) ??
    lessons[0];

  if (nextLesson) {
    used.add(nextLesson.slug);
    tasks.push({
      id: `${date}:lesson:${nextLesson.slug}`,
      kind: "lesson",
      subject: nextLesson.subject,
      title: lang === "ar" ? nextLesson.title.ar : nextLesson.title.fr,
      reason: "coefficient",
      href: lessonQuizHref(nextLesson.slug),
      coefficient: coef[nextLesson.subject] ?? null,
    });
  }

  const drillLesson =
    lessons.find((lesson) => weak.has(lesson.slug)) ??
    ranked.find((item) => !used.has(item.lesson.slug))?.lesson ??
    nextLesson;

  if (drillLesson) {
    tasks.push({
      id: `${date}:drill:${drillLesson.slug}`,
      kind: "drill",
      subject: drillLesson.subject,
      title: lang === "ar" ? drillLesson.title.ar : drillLesson.title.fr,
      reason: "recall",
      href: flashcardsHref(drillLesson.slug),
      coefficient: coef[drillLesson.subject] ?? null,
    });
  }

  // A fourth quick link to the AI tutor with the day's top subject.
  if (tasks[0]) {
    tasks.push({
      id: `${date}:ask:${tasks[0].subject}`,
      kind: "drill",
      subject: tasks[0].subject,
      title: tasks[0].title,
      reason: "ask",
      href: chatHref({
        subject: tasks[0].subject,
        context: `Plan de révision: ${tasks[0].title}`,
      }),
      coefficient: tasks[0].coefficient,
    });
  }

  return tasks.slice(0, 3);
}
