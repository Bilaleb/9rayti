import { test } from "node:test";
import assert from "node:assert/strict";
import { installFakeBrowser } from "./helpers";
import {
  getStreak,
  resetStreak,
  saveStreak,
  updateStreakIfNewDay,
} from "../src/streak";

const STORAGE_KEY = "reviewStreak";

function dayOffset(days: number): string {
  return new Date(Date.now() - days * 86400000).toISOString().split("T")[0];
}

test("first review starts the streak at 1 and a second review the same day keeps it", () => {
  const fake = installFakeBrowser();
  fake.reset();

  assert.equal(updateStreakIfNewDay(), 1);
  assert.deepEqual(getStreak(), {
    lastReviewDate: dayOffset(0),
    streak: 1,
  });

  assert.equal(updateStreakIfNewDay(), 1);
  assert.equal(getStreak().streak, 1);
});

test("a review the day after continues the streak", () => {
  const fake = installFakeBrowser();
  fake.reset();
  saveStreak({ lastReviewDate: dayOffset(1), streak: 4 });

  assert.equal(updateStreakIfNewDay(), 5);
  assert.deepEqual(getStreak(), {
    lastReviewDate: dayOffset(0),
    streak: 5,
  });
});

test("a review after a gap restarts the streak at 1", () => {
  const fake = installFakeBrowser();
  fake.reset();
  saveStreak({ lastReviewDate: dayOffset(3), streak: 7 });

  assert.equal(updateStreakIfNewDay(), 1);
  assert.equal(getStreak().streak, 1);
  assert.equal(getStreak().lastReviewDate, dayOffset(0));
});

test("saveStreak persists and resetStreak clears the stored state", () => {
  const fake = installFakeBrowser();
  fake.reset();

  saveStreak({ lastReviewDate: dayOffset(2), streak: 3 });
  assert.ok(fake.storage.getItem(STORAGE_KEY));
  assert.deepEqual(getStreak(), { lastReviewDate: dayOffset(2), streak: 3 });

  resetStreak();
  assert.equal(fake.storage.getItem(STORAGE_KEY), null);
  assert.deepEqual(getStreak(), { lastReviewDate: "", streak: 0 });
});
