import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildDevoir,
  distributePoints,
  exerciseCountFor,
  type DevoirCandidate,
} from "../lib/flagship/devoir";

function candidate(
  id: string,
  lessonSlug: string,
  difficulty: DevoirCandidate["difficulty"] = "medium",
  kind: DevoirCandidate["sourceKind"] = "exercise"
): DevoirCandidate {
  return {
    id,
    lessonSlug,
    lessonTitle: { fr: `Leçon ${lessonSlug}`, ar: `درس ${lessonSlug}` },
    subject: "math",
    title: { fr: `Exercice ${id}`, ar: `تمرين ${id}` },
    statement: { fr: `Énoncé ${id}`, ar: `نص ${id}` },
    solution: { fr: `Solution ${id}`, ar: `حل ${id}` },
    hints: { fr: [`Indice ${id}`], ar: [`تلميح ${id}`] },
    difficulty,
    sourceKind: kind,
  };
}

test("point distribution always sums to 20 with clean allocations", () => {
  assert.deepEqual(distributePoints(1), [20]);
  assert.deepEqual(distributePoints(2), [10, 10]);
  assert.deepEqual(distributePoints(3), [6, 8, 6]);
  assert.deepEqual(distributePoints(4), [5, 5, 5, 5]);
  assert.deepEqual(distributePoints(5), [4, 4, 4, 4, 4]);
  for (let n = 1; n <= 8; n++) {
    const points = distributePoints(n);
    assert.equal(points.length, n);
    assert.equal(points.reduce((a, b) => a + b, 0), 20);
    assert.ok(points.every((p) => Number.isInteger(p) && p > 0));
  }
  assert.equal(exerciseCountFor(45), 2);
  assert.equal(exerciseCountFor(60), 3);
  assert.equal(exerciseCountFor(120), 4);
});

test("Devoir assembler covers selected lessons and distributes /20", () => {
  const candidates = [
    candidate("a1", "math-limites", "easy"),
    candidate("a2", "math-limites", "hard"),
    candidate("b1", "math-derivation", "medium"),
    candidate("b2", "math-derivation", "hard"),
    candidate("c1", "math-suites", "easy", "quiz"),
    candidate("c2", "math-suites", "medium", "quiz"),
  ];
  const devoir = buildDevoir({
    subject: "math",
    lessonSlugs: ["math-limites", "math-derivation", "math-suites"],
    lessonTitles: [
      { fr: "Limites", ar: "النهايات" },
      { fr: "Dérivation", ar: "الاشتقاق" },
      { fr: "Suites", ar: "المتتاليات" },
    ],
    candidates,
    durationMin: 60,
    difficulty: "standard",
    now: new Date("2027-01-10T10:00:00.000Z"),
    id: "d1",
  });
  assert.ok(devoir);
  assert.equal(devoir!.exercises.length, 3);
  assert.equal(devoir!.totalPoints, 20);
  assert.deepEqual(devoir!.exercises.map((e) => e.points), [6, 8, 6]);
  assert.deepEqual(new Set(devoir!.exercises.map((e) => e.lessonSlug)).size, 3);
  for (const slug of ["math-limites", "math-derivation", "math-suites"]) {
    assert.ok(devoir!.lessonSlugs.includes(slug));
    assert.ok(devoir!.exercises.some((e) => e.lessonSlug === slug));
  }
});

test("Devoir duration changes exercise count and exigeant prefers harder items", () => {
  const candidates = [
    candidate("easy", "math-limites", "easy"),
    candidate("medium", "math-derivation", "medium"),
    candidate("hard", "math-suites", "hard"),
    candidate("hard2", "math-limites", "hard"),
  ];
  const short = buildDevoir({
    subject: "math",
    lessonSlugs: ["math-limites", "math-derivation"],
    lessonTitles: [],
    candidates,
    durationMin: 45,
    difficulty: "exigeant",
  });
  assert.equal(short!.exercises.length, 2);
  assert.equal(short!.totalPoints, 20);
  assert.ok(short!.exercises.some((e) => e.difficulty === "hard"));
  const long = buildDevoir({
    subject: "math",
    lessonSlugs: ["math-limites", "math-derivation", "math-suites"],
    lessonTitles: [],
    candidates,
    durationMin: 120,
    difficulty: "standard",
  });
  assert.equal(long!.exercises.length, 4);
  assert.equal(long!.totalPoints, 20);
  assert.equal(buildDevoir({
    subject: "math",
    lessonSlugs: ["math-limites", "math-derivation"],
    lessonTitles: [],
    candidates: [],
    durationMin: 60,
    difficulty: "standard",
  }), null);
});
