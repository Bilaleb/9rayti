import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  dueRecallsFor,
  ensureRecallSchedules,
  loadRecalls,
  recallItemsFor,
  recallStageKey,
  recordRecall,
} from "../lib/recall";
import { lessonsFor } from "../lib/content";
import { localDayKey } from "../lib/utils";
import { installFakeBrowser, makeProfile, makeState } from "./helpers";

const env = installFakeBrowser();
const profile = makeProfile();

beforeEach(() => env.reset());

test("recall queue only shows lessons from the active profile and keeps other profile items stored", () => {
  const activeLessons = lessonsFor(profile);
  const activeSlugs = new Set(activeLessons.map((lesson) => lesson.slug));
  const otherProfile = makeProfile({ level: "1bac" });
  const otherLesson = lessonsFor(otherProfile).find((lesson) => !activeSlugs.has(lesson.slug));
  assert.ok(otherLesson);
  const activeLesson = activeLessons[0];
  assert.ok(activeLesson);

  localStorage.setItem(
    "9rayti_recall_v1",
    JSON.stringify([
      {
        lessonSlug: activeLesson.slug,
        stage: 0,
        due: "2020-01-01",
        addedAt: "2020-01-01T10:00:00.000Z",
      },
      {
        lessonSlug: otherLesson.slug,
        stage: 0,
        due: "2020-01-01",
        addedAt: "2020-01-01T10:00:00.000Z",
      },
    ])
  );

  const state = makeState({
    profile,
    completed: [activeLesson.slug, otherLesson.slug],
    completedAt: {
      [activeLesson.slug]: "2026-12-20T10:00:00.000Z",
      [otherLesson.slug]: "2026-12-20T10:00:00.000Z",
    },
  });

  const items = recallItemsFor(state, profile);
  assert.equal(items.some((item) => item.lessonSlug === otherLesson.slug), false);
  const due = dueRecallsFor(state, profile, "2026-12-21");
  assert.deepEqual(
    due.map((item) => item.lessonSlug),
    [activeLesson.slug]
  );

  recordRecall(activeLesson.slug, 3, 3, state, profile);
  assert.equal(
    loadRecalls().some((item) => item.lessonSlug === otherLesson.slug),
    true
  );
});

function localDayAfter(days: number): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return localDayKey(d);
}

test("ensureRecallSchedules adds one J+1 entry per completed lesson without duplicates", () => {
  const lesson = lessonsFor(profile)[0];
  assert.ok(lesson);
  const state = makeState({
    profile,
    completed: [lesson.slug],
    completedAt: { [lesson.slug]: new Date(2026, 11, 20, 12, 0, 0).toISOString() },
  });

  const first = ensureRecallSchedules(state, profile);
  assert.equal(first.length, 1);
  assert.equal(first[0].lessonSlug, lesson.slug);
  assert.equal(first[0].stage, 0);
  assert.equal(first[0].due, "2026-12-21");
  assert.equal(loadRecalls().length, 1);

  const second = ensureRecallSchedules(state, profile);
  assert.equal(second.length, 1);
  assert.equal(loadRecalls().length, 1);
});

test("recall review passes advance 1, 3, 7, 14 days until mastered", () => {
  const lesson = lessonsFor(profile)[0];
  assert.ok(lesson);
  const state = makeState({
    profile,
    completed: [lesson.slug],
    completedAt: { [lesson.slug]: new Date(2026, 11, 20, 12, 0, 0).toISOString() },
  });
  ensureRecallSchedules(state, profile);

  const expected = [
    { stage: 1, due: localDayAfter(3), key: "recall.stage3" },
    { stage: 2, due: localDayAfter(7), key: "recall.stage7" },
    { stage: 3, due: localDayAfter(14), key: "recall.stage14" },
    { stage: 4, due: "", key: "recall.mastered" },
  ];
  for (const step of expected) {
    const result = recordRecall(lesson.slug, 3, 3, state, profile);
    assert.ok(result);
    assert.equal(result.stage, step.stage);
    assert.equal(result.due, step.due);
    assert.equal(result.lastPct, 100);
    assert.equal(recallStageKey(result.stage), step.key);
  }

  assert.equal(dueRecallsFor(state, profile, localDayAfter(30)).length, 0);
});

test("a failed recall resets the stage and schedules the lesson for tomorrow", () => {
  const lesson = lessonsFor(profile)[0];
  assert.ok(lesson);
  const state = makeState({
    profile,
    completed: [lesson.slug],
    completedAt: { [lesson.slug]: new Date(2026, 11, 20, 12, 0, 0).toISOString() },
  });
  ensureRecallSchedules(state, profile);
  assert.equal(recordRecall(lesson.slug, 3, 3, state, profile)?.stage, 1);

  const failed = recordRecall(lesson.slug, 1, 3, state, profile);
  assert.ok(failed);
  assert.equal(failed.stage, 0);
  assert.equal(failed.due, localDayAfter(1));
  assert.equal(failed.lastPct, 33);
  assert.equal(recordRecall("unknown-lesson", 3, 3, state, profile), null);
});

test("dueRecallsFor only returns scheduled items due today or earlier", () => {
  const lesson = lessonsFor(profile)[0];
  assert.ok(lesson);
  const state = makeState({ profile, completed: [lesson.slug] });
  ensureRecallSchedules(state, profile);
  localStorage.setItem(
    "9rayti_recall_v1",
    JSON.stringify([
      { lessonSlug: lesson.slug, stage: 0, due: "2026-12-21", addedAt: "2026-12-20T00:00:00.000Z" },
    ])
  );

  assert.equal(dueRecallsFor(state, profile, "2026-12-20").length, 0);
  assert.equal(dueRecallsFor(state, profile, "2026-12-21").length, 1);
  assert.equal(dueRecallsFor(state, profile, "2026-12-22").length, 1);
});
