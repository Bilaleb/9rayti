import { test } from "node:test";
import assert from "node:assert/strict";
import { fillParams, pickTodayAction, type TodayInput } from "../lib/today";

const base: TodayInput = {
  dueRecalls: 0,
  mistakes: 0,
  weakCount: 0,
  weeklyDone: false,
  nextLesson: { slug: "math-limites", title: "Limites et continuité" },
  nextLab: { href: "/labs?tp=tp_ohm" },
};

test("due recall cards win the Today slot", () => {
  const action = pickTodayAction({ ...base, dueRecalls: 3, mistakes: 2, weeklyDone: false });
  assert.equal(action.kind, "recall");
  assert.equal(action.href, "/recall");
  assert.equal(action.titleKey, "today.recall.title");
  assert.equal(fillParams("Réviser {n} cartes", action.params), "Réviser 3 cartes");
});

test("mistakes or weak topics suggest Weak Training when no recall is due", () => {
  const withMistakes = pickTodayAction({ ...base, mistakes: 1 });
  assert.equal(withMistakes.kind, "weak");
  assert.equal(withMistakes.href, "/weak-training");

  const withWeak = pickTodayAction({ ...base, weakCount: 4 });
  assert.equal(withWeak.kind, "weak");
  assert.equal(withWeak.href, "/weak-training");
});

test("weekly test comes before lessons when it is not done this week", () => {
  const action = pickTodayAction({ ...base, weeklyDone: false });
  assert.equal(action.kind, "weekly");
  assert.equal(action.href, "/weekly-test");

  const done = pickTodayAction({ ...base, weeklyDone: true });
  assert.equal(done.kind, "lesson");
  assert.equal(done.href, "/lessons/math-limites");
  assert.equal(fillParams("Continuer : {title}", done.params), "Continuer : Limites et continuité");
});

test("fallback continues the next incomplete lab, then the lesson list", () => {
  const lab = pickTodayAction({ ...base, weeklyDone: true, nextLesson: null });
  assert.equal(lab.kind, "lab");
  assert.equal(lab.href, "/labs?tp=tp_ohm");

  const start = pickTodayAction({
    ...base,
    weeklyDone: true,
    nextLesson: null,
    nextLab: null,
  });
  assert.equal(start.kind, "start");
  assert.equal(start.href, "/lessons");
});
