import { test } from "node:test";
import assert from "node:assert/strict";
import { selectQuickQuiz } from "../lib/quick-quiz";
import { ALL_LESSONS, findLesson } from "../lib/content";

test("quick quiz picks 3 real unique questions from the lesson quiz bank", () => {
  const lesson = findLesson("math-derivation");
  assert.ok(lesson);
  const items = selectQuickQuiz(lesson!, "fr", 3);
  assert.equal(items.length, 3);
  assert.equal(new Set(items.map((i) => i.q)).size, 3);
  for (const item of items) {
    assert.equal(item.lessonSlug, lesson!.slug);
    assert.equal(item.subject, "math");
    assert.ok(item.q.trim().length > 0);
    assert.ok(item.options.length >= 2);
    assert.ok(item.options.every((o) => o.trim().length > 0));
    assert.ok(item.answer >= 0 && item.answer < item.options.length);
    assert.ok(item.explain.trim().length > 0);
  }
});

test("quick quiz fills missing slots from the same subject verified bank without placeholders", () => {
  const lesson = findLesson("math-derivation");
  assert.ok(lesson);
  const items = selectQuickQuiz(lesson!, "fr", 8);
  assert.equal(items.length, 8);
  assert.equal(new Set(items.map((i) => i.q)).size, 8);
  assert.ok(items.every((i) => i.subject === "math"));
  // The first questions come from this lesson, the rest from the same subject.
  assert.ok(items.slice(0, 3).every((i) => i.lessonSlug === lesson!.slug));
  assert.ok(items.slice(3).some((i) => i.lessonSlug !== lesson!.slug));
  for (const item of items) {
    assert.ok(item.q.trim().length > 0);
    assert.ok(item.options.length >= 2);
    assert.ok(item.explain.trim().length > 0);
  }
});

test("quick quiz uses Arabic questions for Arabic-only subjects", () => {
  const lesson = findLesson("philo-1bac-personne");
  assert.ok(lesson);
  const items = selectQuickQuiz(lesson!, "ar", 3);
  assert.equal(items.length, 3);
  for (const item of items) {
    assert.match(item.q, /[\u0600-\u06FF]/);
    assert.ok(item.options.length >= 2);
  }
});

test("quick quiz question indexes point to real lesson quiz questions", () => {
  const lesson = findLesson("pc-ondes-lumineuses") ?? ALL_LESSONS.find((l) => l.subject === "pc");
  assert.ok(lesson);
  const items = selectQuickQuiz(lesson!, "fr", 3);
  for (const item of items) {
    const source = ALL_LESSONS.find((l) => l.slug === item.lessonSlug);
    assert.ok(source);
    const reset = selectQuickQuiz(source!, "fr", 20).find(
      (q) => q.lessonSlug === item.lessonSlug && q.questionIndex === item.questionIndex
    );
    assert.ok(reset, "question index resolves back to the same bank item");
  }
});
