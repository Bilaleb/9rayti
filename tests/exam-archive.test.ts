import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";
import {
  ARCHIVE_DONE_KEY,
  ARCHIVE_EVENT,
  DEFAULT_ARCHIVE_FILTERS,
  EXAM_ARCHIVE,
  archiveCorrigeState,
  archiveCorrigeUrl,
  archiveMirrorName,
  archiveSourceKind,
  archiveSubjects,
  archiveVerified,
  archiveYears,
  filterArchiveEntries,
  loadArchiveDone,
  saveArchiveDone,
  sortArchiveEntries,
  toggleArchiveDone,
  type ArchiveFilters,
} from "../lib/exam-archive";
import { installFakeBrowser } from "./helpers";

const env = installFakeBrowser();

beforeEach(() => env.reset());

function filters(patch: Partial<ArchiveFilters>): ArchiveFilters {
  return { ...DEFAULT_ARCHIVE_FILTERS, ...patch };
}

test("archive filtering combines level, filiere, subject, year and session", () => {
  const exact = filterArchiveEntries(
    EXAM_ARCHIVE,
    filters({
      level: "national",
      filiere: "sm",
      subject: "math",
      year: 2023,
      session: "normale",
    })
  );
  assert.deepEqual(
    exact.map((entry) => entry.id),
    ["nat-2023-normale-math-sm"]
  );
  assert.ok(exact[0].sujetUrl.startsWith("https://"));
  assert.ok(exact[0].corrigeUrl?.startsWith("https://"));

  const rattrapage = filterArchiveEntries(
    EXAM_ARCHIVE,
    filters({
      level: "national",
      filiere: "sm",
      subject: "math",
      year: 2023,
      session: "rattrapage",
    })
  );
  assert.deepEqual(
    rattrapage.map((entry) => entry.id),
    ["nat-2023-rattrapage-math-sm"]
  );
  assert.ok(rattrapage[0].corrigeUrl?.startsWith("https://"));

  const mathsSE = filterArchiveEntries(
    EXAM_ARCHIVE,
    filters({ filiere: "se", subject: "math", year: 2022 })
  );
  assert.deepEqual(
    mathsSE.map((entry) => entry.id).sort(),
    ["nat-2022-normale-math-se", "nat-2022-rattrapage-math-se"]
  );

  const mismatch = filterArchiveEntries(
    EXAM_ARCHIVE,
    filters({ filiere: "lettres", subject: "pc", year: 2023 })
  );
  assert.equal(mismatch.length, 0);
});

test("archive level filters keep regional, national and Bac Libre scopes apart", () => {
  const national = filterArchiveEntries(
    EXAM_ARCHIVE,
    filters({ level: "national", year: 2023, filiere: "sm", subject: "math" })
  );
  const regional = filterArchiveEntries(
    EXAM_ARCHIVE,
    filters({ level: "regional", year: 2023, filiere: "sm", subject: "math" })
  );
  const bacLibre = filterArchiveEntries(
    EXAM_ARCHIVE,
    filters({ level: "baclibre", year: 2023, filiere: "sm", subject: "math" })
  );
  assert.equal(national.length, 2);
  assert.equal(regional.length, 0);
  assert.deepEqual(
    bacLibre.map((entry) => entry.id),
    national.map((entry) => entry.id)
  );

  const regionalOnly = filterArchiveEntries(
    EXAM_ARCHIVE,
    filters({ level: "regional", year: 2021, subject: "fr" })
  );
  assert.ok(regionalOnly.length > 0);
  assert.ok(regionalOnly.every((entry) => entry.levels.includes("regional")));
  assert.ok(regionalOnly.every((entry) => entry.corrigeUrl?.startsWith("https://")));
});

test("archive data has unique ids, valid links and sorted year options", () => {
  const ids = new Set(EXAM_ARCHIVE.map((entry) => entry.id));
  assert.equal(ids.size, EXAM_ARCHIVE.length);
  for (const entry of EXAM_ARCHIVE) {
    assert.ok(entry.sujetUrl.startsWith("https://"));
    assert.ok(entry.year >= 2019 && entry.year <= 2025);
    if (entry.corrigeUrl) assert.ok(entry.corrigeUrl.startsWith("https://"), entry.id);
    // A corrigé link that repeats the sujet PDF is not a real corrigé.
    if (entry.corrigeUrl === entry.sujetUrl) {
      assert.equal(archiveCorrigeUrl(entry), undefined, entry.id);
    }
  }
  const pending = EXAM_ARCHIVE.filter((entry) => !archiveCorrigeUrl(entry));
  assert.ok(pending.length > 0);
  // Data audit: no stored corrigé link repeats its sujet PDF any more.
  assert.ok(EXAM_ARCHIVE.every((entry) => entry.corrigeUrl !== entry.sujetUrl));
  assert.ok(pending.every((entry) => !entry.corrigeUrl));
  for (const level of ["regional", "national", "baclibre"] as const) {
    assert.ok(EXAM_ARCHIVE.some((entry) => entry.levels.includes(level)), level);
  }
  for (const filiere of ["sm", "pc", "svt", "se", "lettres"] as const) {
    assert.ok(EXAM_ARCHIVE.some((entry) => entry.filieres.includes(filiere)), filiere);
  }
  assert.ok(EXAM_ARCHIVE.some((entry) => entry.subject === "philo"));
  assert.ok(EXAM_ARCHIVE.some((entry) => entry.subject === "en"));
  assert.ok(EXAM_ARCHIVE.some((entry) => entry.session === "rattrapage"));
  assert.deepEqual(archiveYears(EXAM_ARCHIVE), [2025, 2024, 2023, 2022, 2021, 2020, 2019]);
  const subjects = archiveSubjects(EXAM_ARCHIVE);
  assert.ok(subjects.includes("math"));
  assert.ok(subjects.includes("islamique"));

  const sorted = sortArchiveEntries(EXAM_ARCHIVE);
  assert.equal(sorted.length, EXAM_ARCHIVE.length);
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(sorted[i - 1].year >= sorted[i].year);
  }
  assert.equal(filterArchiveEntries(EXAM_ARCHIVE, DEFAULT_ARCHIVE_FILTERS).length, EXAM_ARCHIVE.length);
});

test("archive badges and source labels stay honest about mirrors and corrigés", () => {
  // Every current link is an aggregator mirror, so none may claim official verification.
  for (const entry of EXAM_ARCHIVE) {
    assert.equal(entry.source, "mirror", entry.id);
    assert.equal(archiveSourceKind(entry), "mirror", entry.id);
    assert.equal(archiveVerified(entry), false, entry.id);
    assert.ok(["AlloSchool", "Moutamadris"].includes(archiveMirrorName(entry)), entry.id);
    assert.ok(!entry.sujetUrl.includes("gov.ma"), entry.id);
  }
  const distinctCorrige = EXAM_ARCHIVE.filter((entry) => archiveCorrigeUrl(entry));
  const missingCorrige = EXAM_ARCHIVE.filter((entry) => !entry.corrigeUrl);
  assert.ok(distinctCorrige.length > 0);
  assert.ok(missingCorrige.length > 0);
  // Distinct mirror corrigés are wired but stay honestly labelled as mirror.
  assert.ok(distinctCorrige.every((entry) => !archiveVerified(entry)));
  assert.ok(distinctCorrige.every((entry) => archiveCorrigeState(entry) === "mirror"));
  assert.ok(missingCorrige.every((entry) => archiveCorrigeState(entry) === "missing"));
  // A duplicate corrigé link is treated as missing in the UI.
  const duplicated = { ...EXAM_ARCHIVE[0], corrigeUrl: EXAM_ARCHIVE[0].sujetUrl };
  assert.equal(archiveCorrigeUrl(duplicated), undefined);
  assert.equal(archiveCorrigeState(duplicated), "missing");
  assert.equal(archiveVerified(duplicated), false);

  // An official host with its own corrigé qualifies; a duplicate or a mirror never does.
  const base = EXAM_ARCHIVE[0];
  const official = {
    ...base,
    source: "official" as const,
    sujetUrl: "https://www.men.gov.ma/sujet.pdf",
    corrigeUrl: "https://www.men.gov.ma/corrige.pdf",
  };
  assert.equal(archiveSourceKind(official), "official");
  assert.equal(archiveVerified(official), true);
  assert.equal(archiveCorrigeState(official), "official");
  assert.equal(archiveVerified({ ...official, corrigeUrl: official.sujetUrl }), false);
  assert.equal(archiveCorrigeState({ ...official, corrigeUrl: official.sujetUrl }), "missing");
  assert.equal(archiveVerified({ ...official, corrigeUrl: undefined }), false);
  assert.equal(archiveCorrigeState({ ...official, corrigeUrl: undefined }), "missing");
  const mirror = {
    ...official,
    source: "mirror" as const,
    sujetUrl: "https://www.alloschool.com/sujet.pdf",
    corrigeUrl: "https://www.alloschool.com/corrige.pdf",
  };
  assert.equal(archiveVerified(mirror), false);
  assert.equal(archiveCorrigeState(mirror), "mirror");
});

test("archive done checkbox toggles and persists in versioned localStorage", () => {
  const id = "nat-2023-normale-math-sm";
  assert.equal(ARCHIVE_DONE_KEY, "9rayti_exam_archive_v1");
  assert.deepEqual(loadArchiveDone(), []);

  assert.deepEqual(toggleArchiveDone(id), [id]);
  assert.deepEqual(loadArchiveDone(), [id]);
  assert.equal(localStorage.getItem(ARCHIVE_DONE_KEY), JSON.stringify([id]));
  assert.ok(env.events.includes(ARCHIVE_EVENT));

  assert.deepEqual(toggleArchiveDone(id), []);
  assert.deepEqual(loadArchiveDone(), []);

  assert.deepEqual(toggleArchiveDone("other-id"), ["other-id"]);
  assert.deepEqual(loadArchiveDone(), ["other-id"]);
});

test("archive done storage ignores duplicates and malformed values", () => {
  assert.deepEqual(saveArchiveDone(["b", "a", "b"]), ["b", "a"]);
  assert.equal(localStorage.getItem(ARCHIVE_DONE_KEY), JSON.stringify(["b", "a"]));

  localStorage.setItem(ARCHIVE_DONE_KEY, "not json");
  assert.deepEqual(loadArchiveDone(), []);

  localStorage.setItem(ARCHIVE_DONE_KEY, JSON.stringify({ id: "x" }));
  assert.deepEqual(loadArchiveDone(), []);

  localStorage.setItem(ARCHIVE_DONE_KEY, JSON.stringify([1, "x", null, { id: "y" }]));
  assert.deepEqual(loadArchiveDone(), ["x"]);
});
