import { test } from "node:test";
import assert from "node:assert/strict";
import type { Lesson } from "../lib/types";
import {
  WEAK_MULTIPLIER,
  buildRescuePlan,
  catchUpPlan,
  dayStatus,
  dailyCapacity,
  planDayNumber,
  priorityScore,
  prioritizeLessons,
  tasksForDay,
  type RescueConfig,
  type RescuePlan,
} from "../lib/flagship/rescue";

function lesson(slug: string, subject: Lesson["subject"], minutes = 15, tracks: Lesson["tracks"] = ["pc"]): Lesson {
  return {
    slug,
    subject,
    levels: ["2bac"],
    tracks,
    title: { fr: `Titre ${slug}`, ar: `عنوان ${slug}` },
    summary: { fr: "Résumé", ar: "ملخص" },
    minutes,
    chunks: [],
    extra: [],
    examTag: "National",
  };
}

const baseConfig: RescueConfig = {
  days: 10,
  dailyHours: 1,
  targetGrade: 14,
  confidence: { math: "yellow", pc: "yellow" },
  subjectCoefficients: { math: 7, pc: 7 },
  level: "2bac",
  track: "pc",
  startDate: "2027-01-01",
};

test("priority score uses coefficient × frequency × weakness multiplier", () => {
  assert.equal(priorityScore({ coefficient: 7, frequencyWeight: 1.3, confidence: "red" }), 7 * 1.3 * WEAK_MULTIPLIER.red);
  assert.ok(WEAK_MULTIPLIER.red > WEAK_MULTIPLIER.yellow);
  assert.ok(WEAK_MULTIPLIER.yellow > WEAK_MULTIPLIER.green);
});

test("low target or few days deprioritizes ultra-hard lessons into the deferred list", () => {
  const lessons = [
    lesson("math-limites", "math"),
    lesson("sm-arithmetique-z", "math", 26, ["sm"]),
    lesson("sm-espaces-vectoriels", "math", 28, ["sm"]),
  ];
  const relaxed = prioritizeLessons(lessons, { ...baseConfig, targetGrade: 16, days: 20 });
  assert.equal(relaxed.deferred.length, 0);
  const rescue = prioritizeLessons(lessons, { ...baseConfig, targetGrade: 10, days: 20 });
  assert.ok(rescue.deferred.length >= 1);
  assert.ok(rescue.deferred.some((d) => d.lessonSlug === "sm-arithmetique-z"));
  assert.ok(!rescue.prioritized.some((l) => l.slug === "sm-arithmetique-z"));
  const shortPlan = prioritizeLessons(lessons, { ...baseConfig, targetGrade: 16, days: 5 });
  assert.ok(shortPlan.deferred.length >= 1);
});

test("rescue plan is deterministic, covers each day and adds a Bac blanc every 7 days", () => {
  const lessons = [lesson("math-limites", "math"), lesson("pc-ondes", "pc")];
  const config = { ...baseConfig, days: 8, dailyHours: 2 as const };
  const a = buildRescuePlan({ config, lessons, now: new Date("2027-01-01T10:00:00Z"), id: "p1" });
  const b = buildRescuePlan({ config, lessons, now: new Date("2027-01-01T10:00:00Z"), id: "p1" });
  assert.deepEqual(a.tasks, b.tasks);
  assert.equal(new Set(a.tasks.map((t) => t.id)).size, a.tasks.length);
  for (let d = 1; d <= 8; d++) assert.ok(tasksForDay(a, d).length > 0);
  assert.ok(tasksForDay(a, 7).some((t) => t.kind === "bacblanc"));
  assert.ok(a.tasks.some((t) => t.kind === "lesson"));
  assert.ok(a.tasks.some((t) => t.kind === "exercise"));
  assert.ok(a.tasks.some((t) => t.kind === "trap"));
  assert.ok(tasksForDay(a, 1).length <= dailyCapacity(2) + 1);
});

test("smart catch-up redistributes incomplete overdue tasks without losing completed ones", () => {
  const lessons = [lesson("math-limites", "math"), lesson("pc-ondes", "pc")];
  const plan = buildRescuePlan({
    config: { ...baseConfig, days: 10, dailyHours: 1 },
    lessons,
    now: new Date("2027-01-01T10:00:00Z"),
    id: "p2",
  });
  const dayOne = tasksForDay(plan, 1);
  const doneId = dayOne[0].id;
  plan.completed[doneId] = "2027-01-01T12:00:00Z";
  const now = new Date("2027-01-04T10:00:00Z");
  assert.equal(planDayNumber(plan, now), 4);
  const before = plan.tasks.length;
  const result = catchUpPlan(plan, now);
  assert.ok(result.moved > 0);
  assert.equal(result.plan.tasks.length, before);
  assert.ok(result.plan.tasks.every((t) => t.day >= 1 && t.day <= 10));
  assert.ok(!result.plan.tasks.some((t) => t.day < 4 && !result.plan.completed[t.id]));
  assert.equal(result.plan.completed[doneId], "2027-01-01T12:00:00Z");
  assert.ok(result.plan.tasks.some((t) => t.id === doneId && t.day === 1));
  assert.equal(result.plan.updatedAt, now.toISOString());
  assert.equal(dayStatus(result.plan, 4, 4), "today");
});
