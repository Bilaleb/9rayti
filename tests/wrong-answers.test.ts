import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dueWrongAnswersForProfile,
  gradeWrong,
  wrongAnswersForProfile,
  type WrongAnswer,
} from "../lib/wrongAnswers";
import type { Profile } from "../lib/types";

function item(patch: Partial<WrongAnswer> = {}): WrongAnswer {
  const now = new Date().toISOString();
  return {
    questionId: "l:q0",
    lessonSlug: "l",
    subject: "pc",
    filiere: "pc",
    level: "2bac",
    language: "FR",
    questionText: "Q ?",
    userAnswer: "a",
    correctAnswer: "b",
    explanation: "e",
    options: ["a", "b"],
    wrongCount: 1,
    stage: 0,
    nextReviewAt: new Date().toISOString(),
    createdAt: now,
    updatedAt: now,
    ...patch,
  };
}

function profile(patch: Partial<Profile> = {}): Profile {
  return {
    level: "2bac",
    track: "pc",
    name: "t",
    onboarded: true,
    ...patch,
  };
}

test("due count respects Niveau: other level is hidden", () => {
  const list = [item(), item({ questionId: "l:q1", level: "1bac" })];
  assert.equal(dueWrongAnswersForProfile(list, profile(), "fr").length, 1);
  assert.equal(dueWrongAnswersForProfile(list, profile({ level: "1bac" }), "fr").length, 1);
});

test("due count respects Filière: other track is hidden", () => {
  const list = [item(), item({ questionId: "l:q1", filiere: "svt" })];
  assert.equal(dueWrongAnswersForProfile(list, profile(), "fr").length, 1);
  assert.equal(
    wrongAnswersForProfile(list, profile({ track: "svt" }), "fr").length,
    1
  );
});

test("due count respects Langue: FR item hidden in خيار عربي", () => {
  const list = [
    item({ questionId: "fr:q0", language: "FR" }),
    item({ questionId: "ar:q0", language: "AR", questionText: "سؤال ؟" }),
  ];
  assert.equal(dueWrongAnswersForProfile(list, profile(), "fr").length, 1);
  assert.equal(
    dueWrongAnswersForProfile(list, profile({ arabicOption: true }), "fr").length,
    1
  );
  assert.equal(dueWrongAnswersForProfile(list, profile(), "ar").length, 1);
});

test("Arabic-only subjects stay visible in every language", () => {
  const arSubject = item({ questionId: "p:q0", subject: "philo", language: "AR" });
  assert.equal(wrongAnswersForProfile([arSubject], profile(), "fr").length, 1);
});

test("1ère Bac sciExp covers pc and svt items", () => {
  const p = profile({ level: "1bac", track: "sciExp" });
  const list = [
    item({ level: "1bac", filiere: "pc" }),
    item({ questionId: "l:q1", level: "1bac", filiere: "svt" }),
  ];
  assert.equal(dueWrongAnswersForProfile(list, p, "fr").length, 2);
});

test("grading wrong resets stage and bumps wrongCount", async () => {
  const store = new Map<string, string>();
  const fakeStorage = {
    length: 0,
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => store.set(k, String(v)),
    removeItem: (k: string) => store.delete(k),
    clear: () => store.clear(),
    key: (_i: number) => null,
  };
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      localStorage: fakeStorage,
      dispatchEvent: () => true,
    },
  });
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get: () => fakeStorage,
  });
  (globalThis as any).CustomEvent = class {
    constructor(public type: string) {}
  };
  const mod = await import(`../lib/wrongAnswers?fresh=${Date.now()}`);
  mod.recordWrong({
    questionId: "l:q0",
    lessonSlug: "l",
    subject: "pc",
    filiere: "pc",
    level: "2bac",
    language: "FR",
    questionText: "Q ?",
    userAnswer: "a",
    correctAnswer: "b",
    explanation: "e",
    options: ["a", "b"],
  });
  assert.equal(store.size > 0, true);
  const graded = mod.gradeWrong("l:q0", false);
  assert.equal(graded?.stage, 0);
  assert.equal(graded?.wrongCount, 2);
  const first = mod.getWrongAnswers()[0];
  assert.equal(first.questionId, "l:q0");
  assert.ok(new Date(first.nextReviewAt).getTime() > Date.now());
});

test("gradeWrong on a missing question returns null", () => {
  assert.equal(gradeWrong("nope:q0", true), null);
});
