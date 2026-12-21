import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  WEEKLY_DURATION_SECONDS,
  WEEKLY_KEY,
  WEEKLY_QUESTION_COUNT,
  buildWeeklyTest,
  loadWeeklyAttempts,
  saveWeeklyAttempt,
  weekKeyFor,
  weekRangeFor,
} from "../lib/weekly-test";
import { installFakeBrowser, makeProfile, makeState } from "./helpers";

const env = installFakeBrowser();
const profile = makeProfile();

beforeEach(() => env.reset());

test("weekKeyFor returns Monday and weekRangeFor spans Monday to Sunday", () => {
  const thursday = new Date(2026, 11, 24, 12, 0, 0);
  assert.equal(weekKeyFor(thursday), "2026-12-21");
  assert.deepEqual(weekRangeFor(thursday), { start: "2026-12-21", end: "2026-12-27" });

  const sunday = new Date(2026, 11, 27, 18, 0, 0);
  assert.equal(weekKeyFor(sunday), "2026-12-21");
});

test("weekly test is deterministic, has 12 valid questions and mixes subjects", () => {
  const state = makeState({ profile });
  const date = new Date(2026, 11, 21);
  const a = buildWeeklyTest(state, profile, date);
  const b = buildWeeklyTest(state, profile, date);

  assert.deepEqual(a, b);
  assert.equal(a.length, WEEKLY_QUESTION_COUNT);
  assert.equal(new Set(a.map((question) => question.id)).size, a.length);
  assert.equal(new Set(a.map((question) => question.subject)).size >= 3, true);
  for (const question of a) {
    assert.ok(question.prompt.length > 0);
    assert.ok(question.options.length >= 2);
    assert.ok(question.answer >= 0 && question.answer < question.options.length);
    assert.ok(question.explanation.length > 0);
    assert.ok(question.dir === "ltr" || question.dir === "rtl");
  }
  assert.equal(a.some((question) => question.dir === "ltr"), true);
  assert.equal(a.some((question) => question.dir === "rtl"), true);
  assert.equal(WEEKLY_DURATION_SECONDS, 20 * 60);
});

test("Arabic option switches scientific questions to Arabic RTL", () => {
  const arabicProfile = makeProfile({ arabicOption: true });
  const questions = buildWeeklyTest(
    makeState({ profile: arabicProfile, lang: "ar" }),
    arabicProfile,
    new Date(2026, 11, 21)
  );
  const mathQuestions = questions.filter((question) => question.subject === "math");

  assert.equal(questions.length, WEEKLY_QUESTION_COUNT);
  assert.ok(mathQuestions.length > 0);
  for (const question of mathQuestions) assert.equal(question.dir, "rtl");
});

test("weekly attempts are persisted under the versioned key and sorted newest first", () => {
  const older = saveWeeklyAttempt({
    weekKey: "2026-12-14",
    date: "2026-12-15T10:00:00.000Z",
    correct: 6,
    total: 12,
    pct: 50,
    seconds: 800,
    wrong: [],
  });
  const newer = saveWeeklyAttempt({
    weekKey: "2026-12-21",
    date: "2026-12-22T10:00:00.000Z",
    correct: 9,
    total: 12,
    pct: 75,
    seconds: 700,
    wrong: [],
  });

  assert.ok(older?.id.startsWith("wt-"));
  assert.ok(newer?.id.startsWith("wt-"));
  const stored = JSON.parse(localStorage.getItem(WEEKLY_KEY) || "[]");
  assert.equal(Array.isArray(stored), true);
  assert.equal(stored.length, 2);

  const loaded = loadWeeklyAttempts();
  assert.equal(loaded.length, 2);
  assert.equal(loaded[0].id, newer?.id);
  assert.equal(loaded[0].pct, 75);
  assert.equal(loaded[1].id, older?.id);
  assert.equal(env.events.filter((event) => event === "9rayti:weekly-changed").length, 2);
});
