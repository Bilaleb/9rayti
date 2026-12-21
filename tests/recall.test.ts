import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  dueRecallsFor,
  loadRecalls,
  recallItemsFor,
  recordRecall,
} from "../lib/recall";
import { lessonsFor } from "../lib/content";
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
