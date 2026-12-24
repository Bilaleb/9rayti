import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  defaultReminderSettings,
  loadReminderSettings,
  reminderBody,
  reminderDueCount,
  saveReminderSettings,
  REMINDERS_KEY,
} from "../lib/reminders";
import { RECALL_KEY } from "../lib/recall";
import { WRONG_KEY, type WrongAnswer } from "../lib/wrongAnswers";
import { buildDailyStudyPlan, skipPlanTask, togglePlanTask } from "../lib/study-plan";
import { lessonsFor } from "../lib/content";
import { installFakeBrowser, makeProfile, makeState } from "./helpers";

const env = installFakeBrowser();
const profile = makeProfile();
const now = new Date(2026, 11, 22, 12, 0, 0);
const today = "2026-12-22";

beforeEach(() => env.reset());

function seedRecall(lessonSlug: string, due: string, stage = 0) {
  const stored = JSON.parse(localStorage.getItem(RECALL_KEY) || "[]") as unknown[];
  stored.push({ lessonSlug, stage, due, addedAt: "2026-12-20T10:00:00.000Z" });
  localStorage.setItem(RECALL_KEY, JSON.stringify(stored));
}

function seedWrong(patch: Partial<WrongAnswer> = {}) {
  const yesterday = new Date(now.getTime() - 86_400_000).toISOString();
  const entry: WrongAnswer = {
    questionId: "math-limites:q0",
    lessonSlug: "math-limites",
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
    nextReviewAt: yesterday,
    createdAt: yesterday,
    updatedAt: yesterday,
    ...patch,
  };
  const stored = JSON.parse(localStorage.getItem(WRONG_KEY) || "[]") as WrongAnswer[];
  stored.push(entry);
  localStorage.setItem(WRONG_KEY, JSON.stringify(stored));
}

function baselineTasks(state: ReturnType<typeof makeState>) {
  return buildDailyStudyPlan(state, profile, today).tasks.length;
}

test("reminder due count sums due recalls, wrong answers and open plan tasks", () => {
  const state = makeState({ profile, lang: "fr" });
  const base = reminderDueCount(state, profile, "fr", now);
  assert.equal(base, baselineTasks(state));
  assert.ok(base > 0);

  const lesson = lessonsFor(profile)[0];
  assert.ok(lesson);
  seedRecall(lesson.slug, today);
  assert.equal(reminderDueCount(state, profile, "fr", now), base + 1);

  seedWrong();
  assert.equal(reminderDueCount(state, profile, "fr", now), base + 2);
});

test("reminder due count ignores future, mastered and other-profile items", () => {
  const state = makeState({ profile, lang: "fr" });
  const base = reminderDueCount(state, profile, "fr", now);
  const lesson = lessonsFor(profile)[0];
  assert.ok(lesson);

  seedRecall(lesson.slug, "2026-12-23");
  assert.equal(reminderDueCount(state, profile, "fr", now), base);

  localStorage.setItem(
    RECALL_KEY,
    JSON.stringify([
      { lessonSlug: lesson.slug, stage: 4, due: today, addedAt: "2026-12-20T10:00:00.000Z" },
    ])
  );
  assert.equal(reminderDueCount(state, profile, "fr", now), base);

  seedWrong({ questionId: "future", nextReviewAt: "2026-12-23T12:00:00.000Z" });
  seedWrong({ questionId: "mastered", stage: 3 });
  seedWrong({ questionId: "other-lang", language: "AR" });
  seedWrong({ questionId: "other-level", level: "1bac" });
  seedWrong({ questionId: "other-track", filiere: "lettres" });
  assert.equal(reminderDueCount(state, profile, "fr", now), base);
});

test("marking plan tasks done or skipped lowers the reminder due count", () => {
  const state = makeState({ profile, lang: "fr" });
  const base = reminderDueCount(state, profile, "fr", now);
  const tasks = buildDailyStudyPlan(state, profile, today).tasks;
  assert.ok(tasks.length >= 2);

  assert.equal(togglePlanTask(tasks[0].id, today), true);
  assert.equal(reminderDueCount(state, profile, "fr", now), base - 1);

  assert.equal(skipPlanTask(tasks[1].id, today), true);
  assert.equal(reminderDueCount(state, profile, "fr", now), base - 2);

  assert.equal(togglePlanTask(tasks[0].id, today), false);
  assert.equal(reminderDueCount(state, profile, "fr", now), base - 1);
});

test("reminder text and settings use the expected language and versioned key", () => {
  assert.equal(reminderBody(3, "fr"), "3 rappels t'attendent aujourd'hui sur 9raya+");
  assert.equal(reminderBody(3, "ar"), "لديك 3 مراجعات اليوم على 9raya+");
  assert.equal(reminderBody(0, "fr"), reminderBody(1, "fr"));

  assert.equal(REMINDERS_KEY, "9rayti_reminders_v1");
  assert.deepEqual(loadReminderSettings(), defaultReminderSettings());

  const saved = saveReminderSettings({ enabled: true, time: "25:99", lastNotified: today });
  assert.deepEqual(saved, { enabled: true, time: "19:00", lastNotified: today });
  assert.deepEqual(loadReminderSettings(), saved);

  localStorage.setItem(REMINDERS_KEY, "bad json");
  assert.deepEqual(loadReminderSettings(), defaultReminderSettings());
});
