import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_ARCHIVE_FILTERS,
  EXAM_ARCHIVE,
  archiveDurationMin,
  archiveLang,
  examTimerPhase,
  filterArchiveEntries,
  formatExamClock,
  formatExamDuration,
  type ArchiveFilters,
} from "../lib/exam-archive";

function filters(patch: Partial<ArchiveFilters> = {}): ArchiveFilters {
  return { ...DEFAULT_ARCHIVE_FILTERS, ...patch };
}

test("archive language filter separates Arabic, French and English papers", () => {
  const ar = filterArchiveEntries(EXAM_ARCHIVE, filters({ lang: "ar" }));
  const fr = filterArchiveEntries(EXAM_ARCHIVE, filters({ lang: "fr" }));
  const en = filterArchiveEntries(EXAM_ARCHIVE, filters({ lang: "en" }));
  assert.ok(ar.length > 0 && fr.length > 0 && en.length > 0);
  assert.equal(ar.length + fr.length + en.length, EXAM_ARCHIVE.length);
  assert.ok(ar.every((entry) => archiveLang(entry) === "ar"));
  assert.ok(fr.every((entry) => archiveLang(entry) === "fr"));
  assert.ok(en.every((entry) => archiveLang(entry) === "en" && entry.subject === "en"));
  // English papers are never counted under the FR filter.
  assert.ok(!fr.some((entry) => entry.subject === "en"));
  assert.ok(!ar.some((entry) => entry.subject === "en"));
  assert.ok(ar.some((entry) => entry.subject === "ar"));
  assert.ok(!ar.some((entry) => entry.subject === "math"));
  assert.equal(filterArchiveEntries(EXAM_ARCHIVE, filters({ lang: "fr" })).length, fr.length);
  // Each language pill selects only its own papers (FR, AR, EN).
  for (const lang of ["fr", "ar", "en"] as const) {
    const only = filterArchiveEntries(EXAM_ARCHIVE, filters({ lang }));
    assert.ok(only.length > 0, lang);
    assert.ok(only.every((entry) => archiveLang(entry) === lang), lang);
  }
  // Unknown combinations still work with the reset button data.
  const empty = filterArchiveEntries(EXAM_ARCHIVE, filters({ lang: "ar", subject: "pc", year: 2019 }));
  assert.equal(empty.length, 0);
});

test("archive duration follows official exam lengths", () => {
  const mathSm = EXAM_ARCHIVE.find((entry) => entry.id === "nat-2025-normale-math-sm");
  assert.ok(mathSm);
  assert.equal(archiveDurationMin(mathSm!), 240);
  assert.equal(formatExamDuration(240), "4h00");

  const mathPc = EXAM_ARCHIVE.find((entry) => entry.id === "nat-2025-normale-math-pc-svt");
  assert.equal(archiveDurationMin(mathPc!), 180);
  assert.equal(formatExamDuration(180), "3h00");

  const fr = EXAM_ARCHIVE.find((entry) => entry.subject === "fr");
  assert.equal(archiveDurationMin(fr!), 120);
  assert.equal(formatExamDuration(120), "2h00");
});

test("countdown clock formats H:MM:SS and warns under 15 minutes", () => {
  assert.equal(formatExamClock(7200), "2:00:00");
  assert.equal(formatExamClock(900), "15:00");
  assert.equal(formatExamClock(899), "14:59");
  assert.equal(formatExamClock(59), "00:59");
  assert.equal(formatExamClock(-5), "00:00");

  assert.equal(examTimerPhase(7200), "running");
  assert.equal(examTimerPhase(900), "running");
  assert.equal(examTimerPhase(899), "warning");
  assert.equal(examTimerPhase(1), "warning");
  assert.equal(examTimerPhase(0), "done");
});
