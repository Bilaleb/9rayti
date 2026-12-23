import { test } from "node:test";
import assert from "node:assert/strict";
import { installFakeBrowser } from "./helpers";
import { ALL_LESSONS } from "../lib/content";
import {
  GUIDED_KEY,
  buildGuidedSteps,
  clearGuidedProgress,
  extractFormula,
  getCompletedSteps,
  loadGuidedProgress,
  markGuidedStepDone,
  saveCompletedSteps,
} from "../lib/guided-steps";

test("every lesson builds 3 to 5 non-empty guided steps", () => {
  assert.ok(ALL_LESSONS.length > 0);
  for (const lesson of ALL_LESSONS) {
    const steps = buildGuidedSteps(lesson, { contentLang: "fr", track: "pc" });
    assert.ok(
      steps.length >= 3 && steps.length <= 5,
      `${lesson.slug}: ${steps.length} steps (expected 3–5)`
    );
    steps.forEach((step, i) => {
      assert.ok(step.stepTitle.trim().length > 0, `${lesson.slug} step ${i}: empty title`);
      assert.ok(step.explanation.trim().length > 0, `${lesson.slug} step ${i}: empty explanation`);
      assert.ok(step.example.trim().length > 0, `${lesson.slug} step ${i}: empty example`);
      assert.equal(step.index, i, `${lesson.slug} step ${i}: wrong index`);
      assert.ok(step.dir === "ltr" || step.dir === "rtl");
    });
  }
});

test("Arabic-only lessons give RTL Arabic steps even with a French UI", () => {
  const lesson = ALL_LESSONS.find((l) => l.subject === "philo" || l.subject === "ar");
  assert.ok(lesson, "Arabic lesson exists");
  const steps = buildGuidedSteps(lesson!, { contentLang: "fr", track: "lettres" });
  for (const step of steps) {
    assert.equal(step.dir, "rtl", `${lesson!.slug}: expected rtl`);
    assert.match(step.stepTitle, /[\u0600-\u06FF]/, `${lesson!.slug}: title should be Arabic`);
    assert.match(step.explanation, /[\u0600-\u06FF]/, `${lesson!.slug}: explanation should be Arabic`);
  }
});

test("BIOF PC lessons switch to Arabic RTL steps with the Arabic option", () => {
  const lesson = ALL_LESSONS.find(
    (l) => l.subject === "pc" && l.chunks.some((c) => c.ar?.body)
  );
  assert.ok(lesson, "PC lesson with Arabic chunks exists");
  const fr = buildGuidedSteps(lesson!, {
    contentLang: "fr",
    arabicOption: false,
    track: "pc",
  });
  assert.ok(fr.every((s) => s.dir === "ltr"), "French steps stay LTR");
  const ar = buildGuidedSteps(lesson!, {
    contentLang: "fr",
    arabicOption: true,
    track: "pc",
  });
  assert.ok(ar.some((s) => s.dir === "rtl"), "Arabic option gives RTL steps");
  assert.ok(
    ar.some((s) => /[\u0600-\u06FF]/.test(`${s.stepTitle} ${s.explanation}`)),
    "Arabic option gives Arabic text"
  );
});

test("French and English subjects stay LTR", () => {
  for (const subject of ["fr", "en"] as const) {
    const lesson = ALL_LESSONS.find((l) => l.subject === subject);
    assert.ok(lesson, `${subject} lesson exists`);
    const steps = buildGuidedSteps(lesson!, { contentLang: "fr", track: "pc" });
    assert.ok(steps.every((s) => s.dir === "ltr"), `${subject} steps stay LTR`);
  }
});

test("extractFormula keeps escaped LaTeX backslashes intact", () => {
  const formula = extractFormula("On sait que $V = \\dfrac{a}{b}$ et $\\lambda = \\dfrac{\\ln 2}{t_{1/2}}$");
  assert.ok(formula);
  assert.ok(formula!.includes("\\dfrac"), "keeps \\dfrac");
  assert.equal(formula!.includes("dfrac{"), true);
  assert.equal(/[^\\]dfrac/.test(formula!), false, "no stripped backslash");
  assert.equal(extractFormula("Pas de formule ici."), undefined);
});

test("guided progress persists in 9rayti_guided_v1 and survives reload", () => {
  const fake = installFakeBrowser();
  fake.reset();
  assert.equal(getCompletedSteps("pc-ondes").length, 0);
  assert.deepEqual(markGuidedStepDone("pc-ondes", 0), [0]);
  assert.deepEqual(markGuidedStepDone("pc-ondes", 0), [0], "idempotent");
  assert.deepEqual(markGuidedStepDone("pc-ondes", 1), [0, 1]);
  assert.deepEqual(saveCompletedSteps("pc-ondes", [2, 0, 2]), [0, 2]);
  assert.ok(fake.storage.getItem(GUIDED_KEY), "versioned key used");
  const reloaded = loadGuidedProgress();
  assert.deepEqual(reloaded["pc-ondes"], [0, 2]);
  assert.deepEqual(clearGuidedProgress("pc-ondes"), []);
  assert.equal(getCompletedSteps("pc-ondes").length, 0);
});

test("corrupted guided storage falls back to an empty state", () => {
  const fake = installFakeBrowser();
  fake.reset();
  fake.storage.setItem(GUIDED_KEY, "{not-json");
  assert.deepEqual(loadGuidedProgress(), {});
  fake.storage.setItem(GUIDED_KEY, JSON.stringify({ "pc-ondes": ["x", -1, 99, 3] }));
  assert.deepEqual(getCompletedSteps("pc-ondes"), [3]);
});
