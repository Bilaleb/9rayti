import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  REPORT_KEY,
  buildWeeklyReport,
  loadWeeklyReport,
  saveWeeklyReport,
} from "../lib/weekly-report";
import { examsFor, lessonsFor } from "../lib/content";
import { installFakeBrowser, makeProfile, makeState } from "./helpers";

const env = installFakeBrowser();
const profile = makeProfile();
const weekDate = new Date(2026, 11, 23, 12, 0, 0);
const inWeek = new Date(2026, 11, 22, 10, 0, 0).toISOString();
const previousWeek = new Date(2026, 11, 14, 10, 0, 0).toISOString();
const past = new Date(2026, 11, 20, 10, 0, 0).toISOString();

function seedWrongAnswers() {
  localStorage.setItem(
    "9rayti_wrong_answers",
    JSON.stringify([
      {
        questionId: "math-limites:q1",
        lessonSlug: "math-limites",
        subject: "math",
        filiere: "pc",
        level: "2bac",
        language: "FR",
        questionText: "Limite ?",
        userAnswer: "0",
        correctAnswer: "2",
        explanation: "Factoriser",
        wrongCount: 1,
        stage: 0,
        nextReviewAt: past,
        createdAt: inWeek,
        updatedAt: inWeek,
      },
      {
        questionId: "math-derivation:q2",
        lessonSlug: "math-derivation",
        subject: "math",
        filiere: "pc",
        level: "2bac",
        language: "FR",
        questionText: "Dérivée ?",
        userAnswer: "x",
        correctAnswer: "2x",
        explanation: "Puissance",
        wrongCount: 1,
        stage: 3,
        nextReviewAt: past,
        createdAt: inWeek,
        updatedAt: inWeek,
      },
      {
        questionId: "old:q3",
        lessonSlug: "math-suites",
        subject: "math",
        filiere: "pc",
        level: "2bac",
        language: "FR",
        questionText: "Ancienne erreur",
        userAnswer: "a",
        correctAnswer: "b",
        explanation: "e",
        wrongCount: 1,
        stage: 1,
        nextReviewAt: "2027-01-01T10:00:00.000Z",
        createdAt: previousWeek,
        updatedAt: previousWeek,
      },
    ])
  );
}

beforeEach(() => env.reset());

test("weekly report aggregates only real activity from the selected week", () => {
  seedWrongAnswers();
  const exam = examsFor(profile).find((item) => item.id === "math-national-pc");
  assert.ok(exam);
  const score = 14;
  const expectedExamPct = Math.round((score / exam.totalPoints) * 100);

  const state = makeState({
    profile,
    completed: ["math-limites", "math-derivation", "math-suites"],
    completedAt: {
      "math-limites": inWeek,
      "math-derivation": inWeek,
      "math-suites": previousWeek,
    },
    quiz: {
      "math-limites": { score: 4, total: 5, updatedAt: inWeek },
      "math-derivation": { score: 3, total: 5, updatedAt: inWeek },
      "math-suites": { score: 5, total: 5, updatedAt: previousWeek },
    },
    exams: { [exam.id]: score },
    examUpdatedAt: { [exam.id]: inWeek },
  });

  localStorage.setItem(
    "9rayti_checkpoints_v1",
    JSON.stringify([{ id: "cp1", date: inWeek, subject: "math", score: 4, total: 5 }])
  );
  localStorage.setItem(
    "9rayti_timed_exam_v1",
    JSON.stringify({
      [exam.id]: [
        {
          id: "te1",
          examId: exam.id,
          date: inWeek,
          score: 14,
          totalPoints: 20,
          pct: 70,
          seconds: 600,
          timePerQuestion: [],
          marked: 4,
          totalQuestions: 4,
        },
      ],
    })
  );
  localStorage.setItem(
    "9rayti_weekly_test_v1",
    JSON.stringify([
      {
        id: "wt1",
        weekKey: "2026-12-21",
        date: inWeek,
        correct: 9,
        total: 12,
        pct: 75,
        seconds: 700,
        wrong: [],
      },
    ])
  );
  localStorage.setItem(
    "9rayti_plan_v1",
    JSON.stringify({
      "2026-12-21": { done: ["a", "b"], skipped: [], swaps: {}, rotation: 0 },
      "2026-12-22": { done: ["a"], skipped: [], swaps: {}, rotation: 0 },
      "2026-12-14": { done: ["old"], skipped: [], swaps: {}, rotation: 0 },
    })
  );
  localStorage.setItem(
    "9rayti_recall_v1",
    JSON.stringify([
      {
        lessonSlug: "math-limites",
        stage: 0,
        due: "2020-01-01",
        addedAt: inWeek,
        lastReviewedAt: inWeek,
        lastPct: 80,
      },
      {
        lessonSlug: "math-derivation",
        stage: 1,
        due: "2027-01-10",
        addedAt: inWeek,
      },
      {
        lessonSlug: "math-suites",
        stage: 1,
        due: "2027-01-10",
        addedAt: inWeek,
      },
    ])
  );

  const report = buildWeeklyReport(state, profile, weekDate);

  assert.equal(report.rangeStart, "2026-12-21");
  assert.equal(report.rangeEnd, "2026-12-27");
  assert.equal(report.learner, "Youssef");
  assert.equal(report.level, "2bac");
  assert.equal(report.track, "pc");
  assert.equal(report.lessonsDone, 2);
  assert.equal(report.quizzes, 3);
  assert.equal(report.quizAvg, 73);
  assert.equal(report.exams, 1);
  assert.equal(report.examAvg, expectedExamPct);
  assert.equal(report.timedExams, 1);
  assert.equal(report.timedAvg, 70);
  assert.equal(report.weeklyTests, 1);
  assert.equal(report.weeklyTestAvg, 75);
  assert.equal(report.mistakes, 2);
  assert.equal(report.mastered, 1);
  assert.equal(report.dueReviews, 2);
  assert.equal(report.recallChecks, 1);
  assert.equal(report.planDone, 3);
  assert.equal(report.planTotal, 8);
  assert.equal(report.hasActivity, true);
  assert.ok(report.weakTopics.some((topic) => topic.lessonSlug === "math-limites"));
  assert.ok(report.weakTopics.length <= 3);
  assert.equal(report.daysToExam > 0, true);
  assert.equal(report.readiness >= 0 && report.readiness <= 100, true);
});

test("weekly report ignores lessons and quizzes outside the active profile", () => {
  const activeSlugs = new Set(lessonsFor(profile).map((lesson) => lesson.slug));
  const otherLesson = lessonsFor(makeProfile({ track: "lettres" })).find(
    (lesson) => !activeSlugs.has(lesson.slug)
  );
  assert.ok(otherLesson);

  const state = makeState({
    profile,
    completed: [otherLesson.slug],
    completedAt: { [otherLesson.slug]: inWeek },
    quiz: { [otherLesson.slug]: { score: 4, total: 5, updatedAt: inWeek } },
  });
  const report = buildWeeklyReport(state, profile, weekDate);

  assert.equal(report.lessonsDone, 0);
  assert.equal(report.quizzes, 0);
  assert.equal(report.hasActivity, false);
});

test("a week with no stored activity reports zeros and no activity flag", () => {
  const report = buildWeeklyReport(makeState({ profile }), profile, weekDate);

  assert.equal(report.hasActivity, false);
  assert.equal(report.lessonsDone, 0);
  assert.equal(report.quizzes, 0);
  assert.equal(report.quizAvg, null);
  assert.equal(report.exams, 0);
  assert.equal(report.examAvg, null);
  assert.equal(report.timedExams, 0);
  assert.equal(report.timedAvg, null);
  assert.equal(report.weeklyTests, 0);
  assert.equal(report.weeklyTestAvg, null);
  assert.equal(report.mistakes, 0);
  assert.equal(report.mastered, 0);
  assert.equal(report.dueReviews, 0);
  assert.equal(report.recallChecks, 0);
  assert.equal(report.planDone, 0);
  assert.equal(report.planTotal, 0);
  assert.deepEqual(report.weakTopics, []);
});

test("weekly report snapshot round-trips through the versioned key", () => {
  const report = buildWeeklyReport(makeState({ profile }), profile, weekDate);
  saveWeeklyReport(report);

  assert.equal(localStorage.getItem(REPORT_KEY) !== null, true);
  assert.deepEqual(loadWeeklyReport(), report);

  localStorage.setItem(REPORT_KEY, "not-json");
  assert.equal(loadWeeklyReport(), null);
});
