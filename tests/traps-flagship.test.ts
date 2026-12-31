import { test } from "node:test";
import assert from "node:assert/strict";
import {
  EXAM_TRAPS,
  filterTraps,
  filterTrapsForProfile,
  lessonTrapCount,
  trapsForLesson,
} from "../lib/flagship/traps";

test("trap seed covers at least 20 Moroccan Bac traps and all required subjects", () => {
  assert.ok(EXAM_TRAPS.length >= 20);
  const subjects = new Set(EXAM_TRAPS.map((t) => t.subject));
  for (const subject of ["math", "pc", "svt", "fr"]) assert.ok(subjects.has(subject as any));
  for (const trap of EXAM_TRAPS) {
    assert.ok(trap.title.fr && trap.title.ar);
    assert.ok(trap.wrongExample.fr && trap.wrongExample.ar);
    assert.ok(trap.rightExample.fr && trap.rightExample.ar);
    assert.ok(trap.whyPointsLost.fr && trap.whyPointsLost.ar);
    assert.ok(trap.quickRule.fr && trap.quickRule.ar);
    assert.ok(trap.track.length > 0 && trap.filiere.length > 0);
  }
});

test("trap filtering respects level, filiere, subject and lesson", () => {
  const oneBac = filterTraps(EXAM_TRAPS, { level: "1bac" });
  assert.ok(oneBac.length > 0);
  assert.ok(oneBac.every((t) => t.track.includes("1bac")));

  const sm = filterTraps(EXAM_TRAPS, { level: "2bac", filieres: ["SM"] });
  assert.ok(sm.some((t) => t.subject === "math"));
  assert.ok(sm.every((t) => t.filiere.includes("SM")));

  const lettres = filterTrapsForProfile(EXAM_TRAPS, {
    level: "2bac",
    track: "lettres",
    name: "T",
    onboarded: true,
  });
  assert.ok(lettres.length > 0);
  assert.ok(lettres.every((t) => t.filiere.includes("Lettres")));

  const lessonTraps = trapsForLesson("math-calcul-integral", null);
  assert.ok(lessonTraps.length >= 1);
  assert.ok(lessonTrapCount("math-calcul-integral") >= 1);
  assert.equal(trapsForLesson("unknown-lesson", null).length, 0);
});

test("libre profile sees Bac Libre traps", () => {
  const libre = filterTrapsForProfile(EXAM_TRAPS, {
    level: "2bac",
    track: "pc",
    name: "T",
    onboarded: true,
    bacLibre: true,
  });
  assert.ok(libre.length > 0);
  assert.ok(libre.every((t) => t.track.includes("libre")));
});
