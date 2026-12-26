import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_EXAMS, ALL_LESSONS } from "../lib/content/index";
import { VERIFIED_PACK } from "../lib/content/verified-pack";

test("verified pack entries are bilingual, sourced and attached to real lessons", () => {
  const slugs = new Set(ALL_LESSONS.map((lesson) => lesson.slug));
  const entries = Object.entries(VERIFIED_PACK);
  assert.ok(entries.length >= 15);
  for (const [slug, pack] of entries) {
    assert.ok(slugs.has(slug), `unknown lesson ${slug}`);
    assert.ok(pack.fr.trim().length >= 150, `${slug}: short FR fiche`);
    assert.ok(pack.ar.trim().length >= 120, `${slug}: short AR fiche`);
    assert.ok(pack.sourceLabel.trim().length > 0, `${slug}: missing source label`);
    for (const question of [...(pack.extraFr ?? []), ...(pack.extraAr ?? [])]) {
      assert.ok(question.options.length >= 3, `${slug}: too few options`);
      assert.ok(question.answer >= 0 && question.answer < question.options.length);
      assert.equal(new Set(question.options.map((o) => o.trim().toLowerCase())).size, question.options.length);
      assert.ok(question.explain.trim().length >= 40, `${slug}: short explanation`);
    }
  }
});

test("verified lessons and exam papers always carry a fiche and a source", () => {
  const verifiedLessons = ALL_LESSONS.filter((lesson) => lesson.verified);
  assert.ok(verifiedLessons.length >= Object.keys(VERIFIED_PACK).length);
  for (const lesson of verifiedLessons) {
    assert.ok(lesson.fiche?.fr?.trim(), `${lesson.slug}: missing FR fiche`);
    assert.ok(lesson.fiche?.ar?.trim(), `${lesson.slug}: missing AR fiche`);
    assert.ok(lesson.sourceLabel?.trim(), `${lesson.slug}: missing source label`);
  }

  const annales = ALL_EXAMS.filter((exam) => exam.kind !== "bacblanc");
  assert.ok(annales.length > 0);
  for (const exam of annales) {
    assert.equal(exam.verified, true, `${exam.id}: annale not verified`);
    assert.ok(exam.sourceLabel?.trim(), `${exam.id}: missing source label`);
  }
  for (const exam of ALL_EXAMS.filter((e) => e.kind === "bacblanc")) {
    assert.notEqual(exam.verified, true, `${exam.id}: bac blanc must not claim official source`);
  }
});
