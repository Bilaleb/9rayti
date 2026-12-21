import type { AppState, Lesson, Profile, SubjectId } from "./types";
import {
  findLesson,
  getSubject,
  getLocalizedLesson,
  lessonsFor,
  pickFor,
  examsFor,
  lessonQuiz,
} from "./content";
import { exercisesForLesson } from "./content/exercises";
import { coefficientsForTrack } from "./content/curriculum";
import { localizedExamTitle } from "./exam-display";
import { examCountdownFor, type ExamKind } from "./exam-countdown";
import { dueRecallsFor } from "./recall";
import { rankWeakChapters, type WeakChapterGroup } from "./weak-chapters";
import {
  dueWrongAnswersForProfile,
  getWrongAnswers,
} from "./wrongAnswers";
import { localDayKey } from "./utils";
import { translate } from "./i18n";

export const PLAN_KEY = "9rayti_plan_v1";
export const PLAN_EVENT = "9rayti:plan-changed";

export type PlanBlockKind = "warmup" | "focus" | "practice" | "quickcheck";

export type PlanDayState = {
  done: string[];
  skipped: string[];
  swaps: Partial<Record<PlanBlockKind, number>>;
  rotation: number;
};

export type StudyPlanTask = {
  id: string;
  kind: PlanBlockKind;
  minutes: number;
  subject: SubjectId;
  lessonSlug?: string;
  title: string;
  detail: string;
  href: string;
  reason: string;
};

export type DailyStudyPlan = {
  date: string;
  sprint: boolean;
  daysToExam: number;
  examKind: ExamKind;
  tasks: StudyPlanTask[];
  totalMinutes: number;
  doneCount: number;
  skippedCount: number;
};

type PlanStore = Record<string, PlanDayState>;

function emptyDay(): PlanDayState {
  return { done: [], skipped: [], swaps: {}, rotation: 0 };
}

export function loadPlanStore(): PlanStore {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(PLAN_KEY) || "{}");
    return parsed && typeof parsed === "object" ? (parsed as PlanStore) : {};
  } catch {
    return {};
  }
}

function savePlanStore(store: PlanStore) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PLAN_KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent(PLAN_EVENT));
  } catch {
    /* storage unavailable */
  }
}

export function getPlanDay(date = localDayKey()): PlanDayState {
  const raw = loadPlanStore()[date];
  if (!raw) return emptyDay();
  return {
    done: Array.isArray(raw.done) ? raw.done : [],
    skipped: Array.isArray(raw.skipped) ? raw.skipped : [],
    swaps: raw.swaps && typeof raw.swaps === "object" ? raw.swaps : {},
    rotation: Number(raw.rotation) || 0,
  };
}

function setPlanDay(date: string, day: PlanDayState) {
  const store = loadPlanStore();
  store[date] = day;
  savePlanStore(store);
}

export function togglePlanTask(id: string, date = localDayKey()): boolean {
  const day = getPlanDay(date);
  const done = new Set(day.done);
  const nextDone = !done.has(id);
  if (nextDone) done.add(id);
  else done.delete(id);
  setPlanDay(date, { ...day, done: Array.from(done) });
  return nextDone;
}

export function skipPlanTask(id: string, date = localDayKey()): boolean {
  const day = getPlanDay(date);
  const skipped = new Set(day.skipped);
  const nextSkipped = !skipped.has(id);
  if (nextSkipped) skipped.add(id);
  else skipped.delete(id);
  setPlanDay(date, {
    ...day,
    skipped: Array.from(skipped),
    done: nextSkipped ? day.done.filter((x) => x !== id) : day.done,
  });
  return nextSkipped;
}

export function swapPlanTask(
  kind: PlanBlockKind,
  currentId: string,
  date = localDayKey()
): void {
  const day = getPlanDay(date);
  setPlanDay(date, {
    ...day,
    done: day.done.filter((x) => x !== currentId),
    skipped: day.skipped.filter((x) => x !== currentId),
    swaps: { ...day.swaps, [kind]: (day.swaps[kind] ?? 0) + 1 },
  });
}

export function regeneratePlan(date = localDayKey()): void {
  const prev = getPlanDay(date);
  setPlanDay(date, {
    done: [],
    skipped: [],
    swaps: {},
    rotation: prev.rotation + 1,
  });
}

/** Sum of plan tasks checked during the last N calendar days (for the report). */
export function planWeekStats(days = 7): { done: number; total: number } {
  const store = loadPlanStore();
  let done = 0;
  let total = 0;
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const entry = store[localDayKey(d)];
    if (!entry) continue;
    done += Array.isArray(entry.done) ? entry.done.length : 0;
    total += 4;
  }
  return { done, total };
}

function coefficientBySubject(profile: Profile | null): Record<string, number> {
  const tc = coefficientsForTrack(profile?.track ?? "pc");
  if (!tc) return {};
  const rows = profile?.bacLibre
    ? [...tc.regional, ...tc.national]
    : profile?.level === "1bac"
      ? tc.regional
      : tc.national;
  const out: Record<string, number> = {};
  for (const row of rows) out[row.subject] = (out[row.subject] ?? 0) + row.coeff;
  return out;
}

type Candidate = Omit<StudyPlanTask, "kind" | "minutes"> & { score: number };

function lessonTitle(lesson: Lesson, state: AppState): string {
  return getLocalizedLesson(lesson, {
    uiLang: state.lang,
    arabicOption: state.profile?.arabicOption,
    track: state.profile?.track,
  }).title;
}

function subjectNameFor(
  subject: SubjectId,
  state: AppState,
  fallbackLesson?: Lesson
): string {
  const subj = getSubject(subject);
  const loc = fallbackLesson
    ? getLocalizedLesson(fallbackLesson, {
        uiLang: state.lang,
        arabicOption: state.profile?.arabicOption,
        track: state.profile?.track,
      }).contentLang
    : undefined;
  const lang =
    loc ??
    (state.lang === "ar" &&
    !["math", "pc", "svt"].includes(subject)
      ? "ar"
      : "fr");
  return pickFor(subject, subj.name, lang, state.profile?.track);
}

function t(state: AppState, key: string): string {
  return translate(state.lang, key);
}

function daysLabel(state: AppState, info: ReturnType<typeof examCountdownFor>): string {
  if (info.days <= 0) return t(state, "plan.examToday");
  const key =
    info.kind === "both"
      ? "plan.examBoth"
      : info.kind === "regional"
        ? "plan.examRegional"
        : "plan.examNational";
  return t(state, key).replace("{n}", String(info.days));
}

function pickVariant<T>(list: T[], kind: PlanBlockKind, day: PlanDayState): T | undefined {
  if (!list.length) return undefined;
  const raw = (day.swaps[kind] ?? 0) + day.rotation;
  return list[((raw % list.length) + list.length) % list.length];
}

function quizRatio(state: AppState, slug: string): number | undefined {
  const r = state.quiz[slug];
  if (!r || !r.total) return undefined;
  return r.score / r.total;
}

function warmupCandidates(
  state: AppState,
  profile: Profile | null,
  lessons: Lesson[],
  weakGroups: WeakChapterGroup[],
  coef: Record<string, number>
): Candidate[] {
  const out: Candidate[] = [];
  const wrong = dueWrongAnswersForProfile(getWrongAnswers(), profile, state.lang);
  const dueRecalls = dueRecallsFor(state, profile);

  if (wrong.length > 0) {
    const first = wrong[0];
    const lesson =
      lessons.find((l) => l.slug === first.lessonSlug) ??
      lessons.find((l) => l.subject === first.subject);
    const subject = lesson?.subject ?? (first.subject as SubjectId);
    const weak = weakGroups.find((g) => g.lessonSlug === lesson?.slug);
    out.push({
      id: "",
      subject,
      lessonSlug: lesson?.slug,
      title: lesson ? lessonTitle(lesson, state) : subjectNameFor(subject, state),
      detail: t(state, "plan.detail.vault").replace("{n}", String(wrong.length)),
      href: "/review",
      reason: "vault",
      score: 100 + (coef[subject] ?? 0),
      ...(weak ? {} : {}),
    });
  }

  if (dueRecalls.length > 0) {
    const lesson = findLesson(dueRecalls[0].lessonSlug);
    if (lesson) {
      out.push({
        id: "",
        subject: lesson.subject,
        lessonSlug: lesson.slug,
        title: lessonTitle(lesson, state),
        detail: t(state, "plan.detail.recall").replace("{n}", String(dueRecalls.length)),
        href: "/recall",
        reason: "recall",
        score: 90 + (coef[lesson.subject] ?? 0),
      });
    }
  }

  for (const group of weakGroups.slice(0, 3)) {
    out.push({
      id: "",
      subject: group.subject,
      lessonSlug: group.lessonSlug,
      title: group.title,
      detail: t(state, "plan.detail.weak"),
      href: `/weak-training?chapter=${encodeURIComponent(group.lessonSlug)}&subject=${group.subject}`,
      reason: "weak",
      score: 75 + group.priority * 3 + (coef[group.subject] ?? 0),
    });
  }

  const firstIncomplete = lessons.find((l) => !state.completed.includes(l.slug));
  if (firstIncomplete) {
    out.push({
      id: "",
      subject: firstIncomplete.subject,
      lessonSlug: firstIncomplete.slug,
      title: lessonTitle(firstIncomplete, state),
      detail: t(state, "plan.detail.uncovered"),
      href: `/lessons/${encodeURIComponent(firstIncomplete.slug)}?quiz=1`,
      reason: "uncovered",
      score: 40 + (coef[firstIncomplete.subject] ?? 0),
    });
  }

  if (out.length === 0 && lessons[0]) {
    const lesson = lessons[0];
    out.push({
      id: "",
      subject: lesson.subject,
      lessonSlug: lesson.slug,
      title: lessonTitle(lesson, state),
      detail: t(state, "plan.detail.practice"),
      href: `/lessons/${encodeURIComponent(lesson.slug)}?quiz=1`,
      reason: "recall",
      score: 10,
    });
  }

  return out.sort((a, b) => b.score - a.score);
}

function focusCandidates(
  state: AppState,
  lessons: Lesson[],
  weakGroups: WeakChapterGroup[],
  coef: Record<string, number>,
  sprint: boolean
): Candidate[] {
  const weakBySlug = new Map(weakGroups.map((g) => [g.lessonSlug, g]));
  return lessons
    .map<Candidate>((lesson) => {
      const group = weakBySlug.get(lesson.slug);
      const ratio = quizRatio(state, lesson.slug);
      const c = coef[lesson.subject] ?? 0;
      let score = c * 2 + (sprint ? c * 2 : 0);
      if (group) score += group.priority * 10 + 20 + (ratio !== undefined ? (1 - ratio) * 8 : 0);
      if (!state.completed.includes(lesson.slug)) score += 8;
      if (ratio !== undefined && ratio < 0.6) score += (0.6 - ratio) * 12;
      const reason = group ? "weak" : !state.completed.includes(lesson.slug) ? "uncovered" : "coefficient";
      const detail = group
        ? t(state, "plan.detail.weak")
        : !state.completed.includes(lesson.slug)
          ? t(state, "plan.detail.uncovered")
          : t(state, "plan.detail.coefficient");
      return {
        id: "",
        subject: lesson.subject,
        lessonSlug: lesson.slug,
        title: lessonTitle(lesson, state),
        detail,
        href: group
          ? `/weak-training?chapter=${encodeURIComponent(lesson.slug)}&subject=${lesson.subject}`
          : `/lessons/${encodeURIComponent(lesson.slug)}`,
        reason,
        score,
      };
    })
    .sort((a, b) => b.score - a.score);
}

function practiceCandidates(
  state: AppState,
  profile: Profile | null,
  lessons: Lesson[],
  weakGroups: WeakChapterGroup[],
  coef: Record<string, number>,
  sprint: boolean,
  focus?: StudyPlanTask
): Candidate[] {
  const out: Candidate[] = [];
  if (sprint) {
    const exams = examsFor(profile)
      .map((exam) => {
        const annale = exam.kind !== "bacblanc";
        return {
          exam,
          score: (coef[exam.subject] ?? 0) * 4 + (annale ? 12 : 0),
        };
      })
      .sort((a, b) => b.score - a.score);
    for (const { exam, score } of exams) {
      out.push({
        id: "",
        subject: exam.subject,
        title: localizedExamTitle(exam, state),
        detail: t(state, "plan.detail.exam"),
        href: `/timed-exam?exam=${encodeURIComponent(exam.id)}${sprint ? "&sprint=1" : ""}`,
        reason: "sprintExam",
        score,
      });
    }
  }

  const weakBySlug = new Map(weakGroups.map((g) => [g.lessonSlug, g]));
  const ordered = [...lessons].sort((a, b) => {
    const sa = (weakBySlug.has(a.slug) ? 50 : 0) + (coef[a.subject] ?? 0) * 3 +
      (quizRatio(state, a.slug) !== undefined ? (1 - (quizRatio(state, a.slug) ?? 0)) * 10 : 0);
    const sb = (weakBySlug.has(b.slug) ? 50 : 0) + (coef[b.subject] ?? 0) * 3 +
      (quizRatio(state, b.slug) !== undefined ? (1 - (quizRatio(state, b.slug) ?? 0)) * 10 : 0);
    return sb - sa;
  });
  for (const lesson of ordered) {
    const ratio = quizRatio(state, lesson.slug);
    const difficulty = ratio === undefined || ratio < 0.5 ? "easy" : ratio < 0.75 ? "medium" : "hard";
    const group = weakBySlug.get(lesson.slug);
    const title = lessonTitle(lesson, state);
    const detail = `${t(state, "plan.detail.practice")} · ${t(state, "plan.detail.difficulty").replace(
      "{level}",
      t(state, `plan.detail.${difficulty}`)
    )}`;
    out.push({
      id: "",
      subject: lesson.subject,
      lessonSlug: lesson.slug,
      title,
      detail,
      href: group
        ? `/weak-training?chapter=${encodeURIComponent(lesson.slug)}&subject=${lesson.subject}`
        : `/lessons/${encodeURIComponent(lesson.slug)}#exercices`,
      reason: "practice",
      score: (group ? 45 + group.priority * 4 : 10) + (coef[lesson.subject] ?? 0) * 3,
    });
  }

  // Prefer a different lesson than the focus block when another exists.
  const withoutFocus = focus?.lessonSlug
    ? out.filter((c) => c.lessonSlug !== focus.lessonSlug)
    : out;
  return (withoutFocus.length ? withoutFocus : out).sort((a, b) => b.score - a.score);
}

function quickCandidates(
  state: AppState,
  lessons: Lesson[],
  weakGroups: WeakChapterGroup[],
  coef: Record<string, number>,
  sprint: boolean
): Candidate[] {
  const weakBySlug = new Map(weakGroups.map((g) => [g.lessonSlug, g]));
  return lessons
    .map<Candidate>((lesson) => {
      const group = weakBySlug.get(lesson.slug);
      return {
        id: "",
        subject: lesson.subject,
        lessonSlug: lesson.slug,
        title: lessonTitle(lesson, state),
        detail: `${t(state, "plan.detail.quickcheck")} · ${t(state, "plan.reason.quickcheck")}`,
        href: `/flashcards?lesson=${encodeURIComponent(lesson.slug)}`,
        reason: sprint ? "sprint" : "recall",
        score:
          (group ? 40 + group.priority * 4 : 0) +
          (coef[lesson.subject] ?? 0) * 3 +
          (state.completed.includes(lesson.slug) ? 5 : 0),
      };
    })
    .sort((a, b) => b.score - a.score);
}

/**
 * Deterministic daily plan for one calendar date. Same date + same stored
 * swaps/rotation give the same plan. Completion is stored per date and resets
 * automatically the next morning.
 */
export function buildDailyStudyPlan(
  state: AppState,
  profile: Profile | null,
  date = localDayKey()
): DailyStudyPlan {
  const lessons = lessonsFor(profile);
  const info = examCountdownFor(profile);
  const sprint = info.days <= 14;
  const day = getPlanDay(date);
  const coef = coefficientBySubject(profile);
  const weakGroups = rankWeakChapters(state, profile);

  if (lessons.length === 0) {
    return {
      date,
      sprint,
      daysToExam: info.days,
      examKind: info.kind,
      tasks: [],
      totalMinutes: 0,
      doneCount: 0,
      skippedCount: 0,
    };
  }

  const warmups = warmupCandidates(state, profile, lessons, weakGroups, coef);
  const focuses = focusCandidates(state, lessons, weakGroups, coef, sprint);

  const chosenWarmup = pickVariant(warmups, "warmup", day);
  const chosenFocus = pickVariant(focuses, "focus", day);

  const makeTask = (
    candidate: Candidate,
    kind: PlanBlockKind,
    minutes: number
  ): StudyPlanTask => ({
    id: `${date}:${kind}:${candidate.subject}:${candidate.lessonSlug ?? candidate.href}`,
    kind,
    minutes,
    subject: candidate.subject,
    lessonSlug: candidate.lessonSlug,
    title: candidate.title,
    detail: candidate.detail,
    href: candidate.href,
    reason: candidate.reason,
  });

  const tasks: StudyPlanTask[] = [];
  if (chosenWarmup) tasks.push(makeTask(chosenWarmup, "warmup", 10));
  const focusTask = chosenFocus ? makeTask(chosenFocus, "focus", 25) : undefined;
  if (focusTask) tasks.push(focusTask);

  const practices = practiceCandidates(
    state,
    profile,
    lessons,
    weakGroups,
    coef,
    sprint,
    focusTask
  );
  let chosenPractice = pickVariant(practices, "practice", day);
  if (!chosenPractice && focusTask) {
    const lesson = lessons.find((l) => l.slug === focusTask.lessonSlug) ?? lessons[0];
    chosenPractice = {
      id: "",
      subject: lesson.subject,
      lessonSlug: lesson.slug,
      title: lessonTitle(lesson, state),
      detail: t(state, "plan.detail.practice"),
      href: `/lessons/${encodeURIComponent(lesson.slug)}#exercices`,
      reason: "practice",
      score: 0,
    };
  }
  const practiceTask = chosenPractice ? makeTask(chosenPractice, "practice", 20) : undefined;
  if (practiceTask) tasks.push(practiceTask);

  let quickies = quickCandidates(state, lessons, weakGroups, coef, sprint);
  const usedSlugs = new Set([focusTask?.lessonSlug, practiceTask?.lessonSlug].filter(Boolean));
  const freshQuickies = quickies.filter((c) => !usedSlugs.has(c.lessonSlug));
  if (freshQuickies.length) quickies = freshQuickies;
  const chosenQuick = pickVariant(quickies, "quickcheck", day);
  if (chosenQuick) tasks.push(makeTask(chosenQuick, "quickcheck", 5));

  const ids = new Set(tasks.map((x) => x.id));
  const doneCount = tasks.filter(
    (x) => day.done.includes(x.id) && !day.skipped.includes(x.id)
  ).length;
  const skippedCount = tasks.filter((x) => day.skipped.includes(x.id)).length;

  // Keep the plan at 4 blocks when one list was unexpectedly empty.
  void ids;
  void daysLabel;

  return {
    date,
    sprint,
    daysToExam: info.days,
    examKind: info.kind,
    tasks,
    totalMinutes: tasks.reduce((sum, task) => sum + task.minutes, 0),
    doneCount,
    skippedCount,
  };
}

/** Small helper used by /plan and /readiness tests to check available material. */
export function planLessonHasExercises(slug: string): boolean {
  return exercisesForLesson(slug).length > 0;
}

/** Text of the next exam countdown for the active profile. */
export function planCountdownLabel(state: AppState, profile: Profile | null): string {
  return daysLabel(state, examCountdownFor(profile));
}

/** Checkpoints for a lesson, exposed for quick-check summaries. */
export function lessonCheckpointCount(lesson: Lesson, lang: "fr" | "ar" = "fr"): number {
  return lessonQuiz(lesson, lang).length;
}
