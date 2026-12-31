import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dueVaultItems,
  filterVaultItems,
  groupVaultByLesson,
  isVaultDue,
  isVaultMastered,
  nextAfterCorrect,
  nextAfterWrong,
  type VaultItem,
} from "../lib/flagship/vault";

const NOW = new Date("2027-01-10T10:00:00.000Z");

test("wrong answer resets to stage 0, due in 2 days, wrongCount increments", () => {
  const first = nextAfterWrong(0, NOW);
  assert.equal(first.stage, 0);
  assert.equal(first.wrongCount, 1);
  assert.equal(first.nextReviewAt, new Date("2027-01-12T10:00:00.000Z").toISOString());
  const again = nextAfterWrong(first.wrongCount, NOW);
  assert.equal(again.wrongCount, 2);
  assert.equal(again.stage, 0);
});

test("correct retry moves stage 0 → 1 (+7 days) → 2 mastered", () => {
  const one = nextAfterCorrect(0, NOW);
  assert.equal(one.stage, 1);
  assert.equal(one.nextReviewAt, new Date("2027-01-17T10:00:00.000Z").toISOString());
  const two = nextAfterCorrect(1, NOW);
  assert.equal(two.stage, 2);
  const three = nextAfterCorrect(2, NOW);
  assert.equal(three.stage, 2);
});

test("due queue excludes mastered and future reviews", () => {
  const base = {
    subject: "math",
    lessonId: "math-limites",
    questionText: { fr: "Q", ar: "س" },
    userWrongAnswer: "A",
    correctAnswer: "B",
    explanation: { fr: "E", ar: "ش" },
    createdAt: NOW.toISOString(),
    updatedAt: NOW.toISOString(),
    wrongCount: 1,
  } satisfies Partial<VaultItem>;
  const items: VaultItem[] = [
    { ...base, id: "due", questionId: "due", stage: 0, nextReviewAt: "2027-01-09T10:00:00.000Z" } as VaultItem,
    { ...base, id: "future", questionId: "future", stage: 0, nextReviewAt: "2027-01-12T10:00:00.000Z" } as VaultItem,
    { ...base, id: "mastered", questionId: "mastered", stage: 2, nextReviewAt: "2027-01-01T10:00:00.000Z" } as VaultItem,
  ];
  const due = dueVaultItems(items, NOW);
  assert.deepEqual(due.map((x) => x.id), ["due"]);
  assert.equal(isVaultDue(items[1], NOW), false);
  assert.equal(isVaultMastered(items[2]), true);
  assert.deepEqual(filterVaultItems(items, { filter: "all", now: NOW }).map((x) => x.id).sort(), ["due", "future", "mastered"]);
  assert.deepEqual(filterVaultItems(items, { filter: "mastered", now: NOW }).map((x) => x.id), ["mastered"]);
  assert.deepEqual(filterVaultItems(items, { filter: "due", subject: "math", now: NOW }).map((x) => x.id), ["due"]);
  assert.equal(filterVaultItems(items, { filter: "due", subject: "pc", now: NOW }).length, 0);
});

test("vault items group by subject and lesson", () => {
  const make = (id: string, lessonId?: string) =>
    ({
      id,
      questionId: id,
      subject: "pc",
      lessonId,
      questionText: { fr: "Q", ar: "س" },
      userWrongAnswer: "",
      correctAnswer: "",
      explanation: { fr: "", ar: "" },
      stage: 0,
      nextReviewAt: NOW.toISOString(),
      createdAt: NOW.toISOString(),
      updatedAt: NOW.toISOString(),
      wrongCount: 1,
    }) as VaultItem;
  const groups = groupVaultByLesson([make("a", "pc-ondes"), make("b", "pc-ondes"), make("c")]);
  assert.equal(groups.length, 2);
  assert.equal(groups[0].items.length, 2);
});
