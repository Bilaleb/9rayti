import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  PLAN_KEY,
  buildDailyStudyPlan,
  getPlanDay,
  planWeekStats,
  regeneratePlan,
  skipPlanTask,
  swapPlanTask,
  togglePlanTask,
} from "../lib/study-plan";
import { localDayKey } from "../lib/utils";
import { installFakeBrowser, makeState } from "./helpers";

const env = installFakeBrowser();

function seedWrong(lessonSlug = "math-limites") {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  localStorage.setItem(
    "9rayti_wrong_answers",
    JSON.stringify([
      {
        questionId: `${lessonSlug}:q0`,
        lessonSlug,
        subject: "math",
        filiere: "pc",
        level: "2bac",
        language: "FR",
        questionText: "Question ratée",
        userAnswer: "0",
        correctAnswer: "2",
        explanation: "Explication",
        wrongCount: 1,
        stage: 0,
        nextReviewAt: yesterday.toISOString(),
        createdAt: yesterday.toISOString(),
        updatedAt: yesterday.toISOString(),
      },
    ])
  );
}

beforeEach(() => env.reset());

test("daily plan is deterministic for a date and always has 4 ordered blocks", () => {
  const profile = { level: "2bac" as const, track: "pc" as const, name: "Y", onboarded: true };
  const state = makeState({ profile });
  const a = buildDailyStudyPlan(state, profile, "2026-12-21");
  const b = buildDailyStudyPlan(state, profile, "2026-12-21");

  assert.deepEqual(a, b);
  assert.equal(a.tasks.length, 4);
  assert.deepEqual(
    a.tasks.map((task) => task.kind),
    ["warmup", "focus", "practice", "quickcheck"]
  );
  assert.equal(
    a.totalMinutes,
    a.tasks.reduce((sum, task) => sum + task.minutes, 0)
  );
  for (const task of a.tasks) {
    assert.equal(task.id.startsWith("2026-12-21:"), true);
    assert.ok(task.title.length > 0);
    assert.ok(task.href.startsWith("/"));
  }
});

test("weak chapters and due vault errors are prioritized in the daily plan", () => {
  const profile = { level: "2bac" as const, track: "pc" as const, name: "Y", onboarded: true };
  seedWrong("math-limites");
  const plan = buildDailyStudyPlan(makeState({ profile }), profile, "2026-12-21");

  assert.ok(plan.tasks.some((task) => task.lessonSlug === "math-limites"));
  assert.ok(plan.tasks.some((task) => task.reason === "vault" || task.reason === "weak"));
});

test("checking, skipping, swapping and regenerating only affect the selected date", () => {
  const dateA = "2026-12-21";
  const dateB = "2026-12-22";
  const profile = { level: "2bac" as const, track: "pc" as const, name: "Y", onboarded: true };
  const state = makeState({ profile });
  const plan = buildDailyStudyPlan(state, profile, dateA);
  const first = plan.tasks[0];
  const focus = plan.tasks[1];

  assert.equal(togglePlanTask(first.id, dateA), true);
  assert.deepEqual(getPlanDay(dateA).done, [first.id]);
  assert.equal(buildDailyStudyPlan(state, profile, dateA).doneCount, 1);
  assert.equal(buildDailyStudyPlan(state, profile, dateB).doneCount, 0);

  assert.equal(togglePlanTask(first.id, dateA), false);
  assert.equal(getPlanDay(dateA).done.length, 0);

  assert.equal(skipPlanTask(first.id, dateA), true);
  assert.deepEqual(getPlanDay(dateA).skipped, [first.id]);
  assert.equal(skipPlanTask(first.id, dateA), false);

  swapPlanTask("focus", focus.id, dateA);
  assert.equal(getPlanDay(dateA).swaps.focus, 1);
  assert.deepEqual(getPlanDay(dateA).done, []);

  regeneratePlan(dateA);
  const regenerated = getPlanDay(dateA);
  assert.equal(regenerated.rotation, 1);
  assert.deepEqual(regenerated.done, []);
  assert.deepEqual(regenerated.skipped, []);
  assert.deepEqual(regenerated.swaps, {});
  assert.equal(JSON.parse(localStorage.getItem(PLAN_KEY) || "{}")[dateB], undefined);
});

test("planWeekStats counts checked tasks from the last 7 calendar days", () => {
  const today = localDayKey();
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = localDayKey(yesterdayDate);

  localStorage.setItem(
    PLAN_KEY,
    JSON.stringify({
      [today]: { done: ["a", "b"], skipped: [], swaps: {}, rotation: 0 },
      [yesterday]: { done: ["c"], skipped: [], swaps: {}, rotation: 0 },
    })
  );

  assert.deepEqual(planWeekStats(7), { done: 3, total: 8 });
});
