import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import { readinessFor } from "../lib/readiness";
import { exercisesForLesson } from "../lib/content/exercises";
import { lessonsFor } from "../lib/content";
import { EXERCISE_PROGRESS_KEY } from "../lib/exerciseProgress";
import { installFakeBrowser, makeState } from "./helpers";

const env = installFakeBrowser();
const profile = { level: "2bac" as const, track: "pc" as const, name: "Y", onboarded: true };

beforeEach(() => env.reset());

test("a subject with no activity stays not_started with no fake accuracy", () => {
  const result = readinessFor(makeState({ profile }), profile);
  const math = result.subjects.find((subject) => subject.subject === "math");

  assert.ok(math);
  assert.equal(math.hasActivity, false);
  assert.equal(math.status, "not_started");
  assert.equal(math.score, 0);
  assert.equal(math.completedLessons, 0);
  assert.equal(math.breakdown.coverage, 0);
  assert.equal(math.breakdown.accuracy, null);
  assert.equal(result.daysToExam > 0, true);
  assert.equal(result.subjects[0].status, "not_started");
});

test("full coverage, perfect quizzes and solved exercises make a subject ready", () => {
  const mathLessons = lessonsFor(profile).filter((lesson) => lesson.subject === "math");
  const completed = mathLessons.map((lesson) => lesson.slug);
  const quiz: Record<string, { score: number; total: number; updatedAt: string }> = {};
  const solved: Record<string, boolean> = {};
  const now = new Date().toISOString();

  for (const lesson of mathLessons) {
    quiz[lesson.slug] = { score: 5, total: 5, updatedAt: now };
  }
  for (const lesson of mathLessons) {
    for (const exercise of exercisesForLesson(lesson.slug)) solved[exercise.id] = true;
  }
  localStorage.setItem(EXERCISE_PROGRESS_KEY, JSON.stringify(solved));

  const state = makeState({
    profile,
    completed,
    completedAt: Object.fromEntries(completed.map((slug) => [slug, now])),
    quiz,
  });
  const result = readinessFor(state, profile);
  const math = result.subjects.find((subject) => subject.subject === "math");

  assert.ok(math);
  assert.equal(math.hasActivity, true);
  assert.equal(math.score, 100);
  assert.equal(math.status, "ready");
  assert.equal(math.breakdown.coverage, 100);
  assert.equal(math.breakdown.accuracy, 100);
  assert.equal(math.breakdown.exercises, 100);
  assert.equal(math.breakdown.reviewHealth, 100);
  assert.equal(math.weakChapters, 0);
});

test("a vault error copied to the mistakes notebook is not penalized twice", () => {
  const now = new Date().toISOString();
  const past = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
  const wrong = {
    questionId: "math-limites:q1",
    lessonSlug: "math-limites",
    subject: "math",
    filiere: "pc",
    level: "2bac",
    language: "FR",
    questionText: "Limite",
    userAnswer: "0",
    correctAnswer: "2",
    explanation: "Factoriser",
    wrongCount: 1,
    stage: 0,
    nextReviewAt: past,
    createdAt: past,
    updatedAt: now,
  };
  localStorage.setItem("9rayti_wrong_answers", JSON.stringify([wrong]));
  localStorage.setItem(
    "9rayti:mistakes:v1",
    JSON.stringify([
      {
        id: wrong.questionId,
        examId: "math-limites",
        subject: "math",
        questionIndex: 0,
        prompt: wrong.questionText,
        solution: wrong.explanation,
        date: now.slice(0, 10),
        source: "manual",
      },
    ])
  );
  const state = makeState({
    profile,
    completed: ["math-limites"],
    completedAt: { "math-limites": now },
  });
  const result = readinessFor(state, profile);
  const math = result.subjects.find((subject) => subject.subject === "math");

  assert.ok(math);
  // 100 - 20 (one overdue review) - 8 (one unresolved vault error).
  // The notebook copy of the same error adds no extra -5 penalty.
  assert.equal(math.breakdown.reviewHealth, 72);
});

test("low quiz scores and unresolved due mistakes put a subject at risk and sort it first", () => {
  const now = new Date().toISOString();
  const past = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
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
        questionText: "Limite",
        userAnswer: "0",
        correctAnswer: "2",
        explanation: "Factoriser",
        wrongCount: 2,
        stage: 0,
        nextReviewAt: past,
        createdAt: past,
        updatedAt: now,
      },
    ])
  );
  const state = makeState({
    profile,
    completed: ["math-limites"],
    completedAt: { "math-limites": now },
    quiz: { "math-limites": { score: 0, total: 5, updatedAt: now } },
  });
  const result = readinessFor(state, profile);
  const math = result.subjects.find((subject) => subject.subject === "math");

  assert.ok(math);
  assert.equal(math.status, "risk");
  assert.equal(math.score < 45, true);
  assert.ok(math.weakChapters > 0);
  assert.equal(math.weakLessonSlug, "math-limites");
  assert.equal(math.nextKind, "training");
  assert.ok(math.nextHref.startsWith("/weak-training?chapter=math-limites"));
  assert.equal(result.subjects[0].subject, "math");
  assert.equal(result.subjects[0].status, "risk");
});
