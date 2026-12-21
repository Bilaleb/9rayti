import type { AppState, Profile, SubjectId } from "./types";
import { examsFor, lessonsFor } from "./content";
import { examCountdownFor } from "./exam-countdown";
import { readinessFor } from "./readiness";
import {
  MASTERED_STAGE,
  dueWrongAnswers,
  getWrongAnswers,
  wrongAnswersForProfile,
} from "./wrongAnswers";
import { dueRecallsFor, recallItemsFor } from "./recall";
import { loadCheckpointAttempts } from "./checkpoint-log";
import { loadTimedHistory } from "./timed-exam";
import { loadWeeklyAttempts, weekRangeFor } from "./weekly-test";
import { loadPlanStore } from "./study-plan";
import { rankWeakChapters } from "./weak-chapters";
import { localDayKey } from "./utils";

export const REPORT_KEY = "9rayti_weekly_report_v1";

export type WeeklyReportTopic = {
  lessonSlug: string;
  subject: SubjectId;
  title: string;
  count: number;
};

export type WeeklyReport = {
  generatedAt: string;
  rangeStart: string;
  rangeEnd: string;
  learner: string;
  level: "1bac" | "2bac";
  track: string;
  bacLibre: boolean;
  daysToExam: number;
  readiness: number;
  lessonsDone: number;
  quizzes: number;
  quizAvg: number | null;
  exams: number;
  examAvg: number | null;
  timedExams: number;
  timedAvg: number | null;
  weeklyTests: number;
  weeklyTestAvg: number | null;
  mistakes: number;
  mastered: number;
  dueReviews: number;
  recallChecks: number;
  planDone: number;
  planTotal: number;
  weakTopics: WeeklyReportTopic[];
  hasActivity: boolean;
};

function dayOf(iso: string | undefined | null): string | null {
  if (!iso) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return localDayKey(d);
}

function inRange(iso: string | undefined | null, start: string, end: string): boolean {
  const day = dayOf(iso);
  return !!day && day >= start && day <= end;
}

function avg(values: number[]): number | null {
  if (values.length === 0) return null;
  return Math.round(values.reduce((sum, v) => sum + v, 0) / values.length);
}

function weekDays(start: string): string[] {
  const days: string[] = [];
  const base = new Date(`${start}T00:00:00`);
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    days.push(localDayKey(d));
  }
  return days;
}

/** Real weekly summary built only from the student's stored activity. */
export function buildWeeklyReport(
  state: AppState,
  profile: Profile | null,
  date = new Date()
): WeeklyReport {
  const { start, end } = weekRangeFor(date);
  const wrong = wrongAnswersForProfile(getWrongAnswers(), profile, state.lang);
  const activeSlugs = new Set(lessonsFor(profile).map((lesson) => lesson.slug));

  // Lessons completed during the week (active profile only).
  const lessonsDone = state.completed.filter(
    (slug) => activeSlugs.has(slug) && inRange(state.completedAt?.[slug], start, end)
  ).length;

  // Lesson quizzes (latest record per lesson) + checkpoint sessions this week.
  const quizPcts: number[] = [];
  for (const [slug, record] of Object.entries(state.quiz)) {
    if (!activeSlugs.has(slug)) continue;
    if (record.total > 0 && inRange(record.updatedAt, start, end)) {
      quizPcts.push((record.score / record.total) * 100);
    }
  }
  for (const attempt of loadCheckpointAttempts()) {
    if (attempt.total > 0 && inRange(attempt.date, start, end)) {
      quizPcts.push((attempt.score / attempt.total) * 100);
    }
  }

  // Mock exams (bac blanc / annales) finished this week.
  const allowedExams = new Map(examsFor(profile).map((exam) => [exam.id, exam]));
  const examPcts: number[] = [];
  for (const [examId, score] of Object.entries(state.exams)) {
    if (!inRange(state.examUpdatedAt?.[examId], start, end)) continue;
    const exam = allowedExams.get(examId);
    if (!exam || exam.totalPoints <= 0) continue;
    examPcts.push(Math.max(0, Math.min(100, (score / exam.totalPoints) * 100)));
  }

  // Timed national/régional exams.
  const timedAttempts = Object.values(loadTimedHistory())
    .flat()
    .filter((attempt) => inRange(attempt.date, start, end));
  const timedPcts = timedAttempts.map((a) => a.pct);

  // Weekly tests.
  const weeklyAttempts = loadWeeklyAttempts().filter((attempt) =>
    inRange(attempt.date, start, end)
  );
  const weeklyPcts = weeklyAttempts.map((a) => a.pct);

  // Mistakes / review vault.
  const mistakes = wrong.filter((w) => inRange(w.createdAt, start, end)).length;
  const mastered = wrong.filter(
    (w) => w.stage >= MASTERED_STAGE && inRange(w.updatedAt, start, end)
  ).length;
  const dueReviews =
    dueWrongAnswers(wrong).length + dueRecallsFor(state, profile).length;

  // Lesson recall checks done this week.
  const recallChecks = recallItemsFor(state, profile).filter((item) =>
    inRange(item.lastReviewedAt, start, end)
  ).length;

  // Daily plan tasks checked during the calendar week.
  const planStore = loadPlanStore();
  let planDone = 0;
  let planTotal = 0;
  for (const day of weekDays(start)) {
    const entry = planStore[day];
    if (!entry) continue;
    planTotal += 4;
    planDone += Array.isArray(entry.done) ? Math.min(4, entry.done.length) : 0;
  }

  const weakTopics = rankWeakChapters(state, profile)
    .slice(0, 3)
    .map((group) => ({
      lessonSlug: group.lessonSlug,
      subject: group.subject,
      title: group.title,
      count: group.mistakeCount,
    }));

  const countdown = examCountdownFor(profile);
  const readiness = readinessFor(state, profile).overall;

  const quizzes = quizPcts.length;
  const exams = examPcts.length;
  const timedExams = timedAttempts.length;
  const weeklyTests = weeklyAttempts.length;
  const hasActivity =
    lessonsDone > 0 ||
    quizzes > 0 ||
    exams > 0 ||
    timedExams > 0 ||
    weeklyTests > 0 ||
    mistakes > 0 ||
    mastered > 0 ||
    recallChecks > 0 ||
    planDone > 0;

  return {
    generatedAt: new Date().toISOString(),
    rangeStart: start,
    rangeEnd: end,
    learner: profile?.name?.trim() ?? "",
    level: profile?.level ?? "2bac",
    track: profile?.track ?? "pc",
    bacLibre: profile?.bacLibre === true,
    daysToExam: countdown.days,
    readiness,
    lessonsDone,
    quizzes,
    quizAvg: avg(quizPcts),
    exams,
    examAvg: avg(examPcts),
    timedExams,
    timedAvg: avg(timedPcts),
    weeklyTests,
    weeklyTestAvg: avg(weeklyPcts),
    mistakes,
    mastered,
    dueReviews,
    recallChecks,
    planDone,
    planTotal,
    weakTopics,
    hasActivity,
  };
}

export function loadWeeklyReport(): WeeklyReport | null {
  if (typeof window === "undefined") return null;
  try {
    const parsed = JSON.parse(localStorage.getItem(REPORT_KEY) || "null");
    if (!parsed || typeof parsed !== "object" || typeof parsed.generatedAt !== "string") {
      return null;
    }
    return parsed as WeeklyReport;
  } catch {
    return null;
  }
}

export function saveWeeklyReport(report: WeeklyReport): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(REPORT_KEY, JSON.stringify(report));
  } catch {
    /* storage unavailable */
  }
}
