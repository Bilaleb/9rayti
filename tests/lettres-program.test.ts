import { test } from "node:test";
import assert from "node:assert/strict";
import { lessonsFor, examsFor, vaultCardsFor } from "../lib/content/index";
import { TRACK_COEFFICIENTS, EXAM_SPLIT } from "../lib/content/curriculum";
import type { Profile } from "../lib/types";

const lettres1: Profile = { level: "1bac", track: "lettres", name: "t", onboarded: true };
const lettres2: Profile = { level: "2bac", track: "lettres", name: "t", onboarded: true };

test("Lettres coefficients match the official regional and national subjects", () => {
  const tc = TRACK_COEFFICIENTS.find((t) => t.track === "lettres")!;
  assert.deepEqual(
    tc.regional.map((r) => [r.subject, r.coeff]),
    [
      ["fr", 4],
      ["histgeo", 3],
      ["islamique", 2],
      ["math", 1],
    ]
  );
  assert.deepEqual(
    tc.national.map((r) => [r.subject, r.coeff]),
    [
      ["ar", 4],
      ["philo", 3],
      ["histgeo", 3],
      ["en", 4],
    ]
  );
});

test("regional banner states the 1ère Bac programme", () => {
  assert.equal(EXAM_SPLIT.regional.fr, "Examen Régional (Programme 1ère Bac)");
  assert.match(EXAM_SPLIT.regional.ar, /الأولى باك/);
});

test("1ère Bac Lettres has no philosophy or Arabic-subject content", () => {
  const subjects = new Set(lessonsFor(lettres1).map((l) => l.subject));
  assert.equal(subjects.has("philo"), false);
  assert.equal(subjects.has("ar"), false);
  assert.deepEqual([...subjects].sort(), ["fr", "histgeo", "islamique", "math"]);

  const examSubjects = new Set(examsFor(lettres1).map((e) => e.subject));
  assert.equal(examSubjects.has("philo"), false);
  assert.equal(examSubjects.has("ar"), false);

  const vaultPhilo = vaultCardsFor(lettres1).filter((c) => c.topic === "philo");
  assert.equal(vaultPhilo.length, 0);
});

test("2ème Bac Lettres national subjects are present with lessons", () => {
  const subjects = new Set(lessonsFor(lettres2).map((l) => l.subject));
  for (const s of ["ar", "philo", "histgeo", "en"] as const) {
    assert.equal(subjects.has(s), true, `missing national subject ${s}`);
  }
  const slugs = new Set(lessonsFor(lettres2).map((l) => l.slug));
  assert.equal(slugs.has("lsh-adab-muallafat"), true);
});

test("1ère Bac Islamic exam uses Sourate Youssef, not Yassine", () => {
  const exam = examsFor(lettres1).find((e) => e.id === "islamique-regional-bacblanc")!;
  const text = exam.titleAr + exam.questions.map((q) => q.prompt + q.solution).join("\n");
  assert.match(text, /يوسف/);
  assert.doesNotMatch(text, /يس/);
});

test("strict Lettres sets hide every other subject", () => {
  const libre: Profile = { level: "2bac", track: "lettres", name: "t", onboarded: true, bacLibre: true };
  const national = [...new Set(lessonsFor(lettres2).map((l) => l.subject))].sort();
  assert.deepEqual(national, ["ar", "en", "histgeo", "philo"]);

  const libreSubjects = [...new Set(lessonsFor(libre).map((l) => l.subject))].sort();
  assert.deepEqual(libreSubjects, ["ar", "en", "histgeo", "philo"]);

  const nationalExams = [...new Set(examsFor(lettres2).map((e) => e.subject))].sort();
  assert.deepEqual(nationalExams, ["ar", "en", "histgeo", "philo"]);

  const nationalVault: string[] = [...new Set(vaultCardsFor(lettres2).map((c) => c.topic))].sort();
  for (const s of ["ar", "philo", "histgeo", "en"]) assert.equal(nationalVault.includes(s), true);
  assert.equal(nationalVault.includes("fr"), false);
  assert.equal(nationalVault.includes("islamique"), false);
  assert.equal(nationalVault.includes("math"), false);
  assert.equal(nationalVault.includes("traduction"), false);
});
