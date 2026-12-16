import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_LESSONS } from "../lib/content/index";
import { EXERCISES, EXERCISE_VIDEOS, exercisesForLesson, exerciseVideosForLesson } from "../lib/content/exercises";

const ARABIC_SUBJECTS = new Set(["philo", "ar", "histgeo", "islamique", "traduction"]);
const FRENCH_ONLY = new Set(["fr", "eco", "gestion", "si"]);

test("every lesson has at least 3 exercises covering easy, medium and hard", () => {
  for (const lesson of ALL_LESSONS) {
    const list = exercisesForLesson(lesson.slug);
    assert.ok(list.length >= 3, `${lesson.slug}: ${list.length} exercises`);
    for (const d of ["easy", "medium", "hard"] as const) {
      assert.ok(list.some((e) => e.difficulty === d), `${lesson.slug}: missing ${d}`);
    }
    for (const ex of list) {
      assert.ok(ex.statement.fr.trim() && ex.statement.ar.trim(), `${ex.id}: empty statement`);
      assert.ok(ex.solution.fr.trim() && ex.solution.ar.trim(), `${ex.id}: empty correction`);
      assert.ok(ex.hints.fr.length + ex.hints.ar.length >= 1, `${ex.id}: no hint`);
      assert.equal(ex.id, `ex-${lesson.slug}-${ex.difficulty}-1`);
    }
  }
});

test("exercise ids are unique and linked to an existing lesson and subject", () => {
  const ids = new Set<string>();
  const bySlug = new Map(ALL_LESSONS.map((l) => [l.slug, l]));
  for (const ex of EXERCISES) {
    assert.equal(ids.has(ex.id), false, `duplicate id ${ex.id}`);
    ids.add(ex.id);
    const lesson = bySlug.get(ex.lessonSlug);
    assert.ok(lesson, `orphan exercise ${ex.id}`);
    assert.equal(ex.subject, lesson!.subject);
    assert.ok(ex.filieres.length > 0, `${ex.id}: no filiere`);
  }
});

test("track separation is respected for PC-only and SVT-only chapters", () => {
  for (const slug of ["pc-modulation-amplitude", "pc-chute-frottements-champs", "svt-pollution-matieres-radioactives"]) {
    for (const ex of exercisesForLesson(slug)) {
      assert.equal(ex.filieres.includes("svt"), false, `${ex.id}: PC-only chapter includes SVT`);
      assert.deepEqual(ex.filieres, ["pc"]);
    }
  }
  for (const slug of ["svt-immunologie", "svt-genetique-pop"]) {
    for (const ex of exercisesForLesson(slug)) {
      assert.deepEqual(ex.filieres, ["svt"]);
    }
  }
  for (const slug of ["sm-structures-algebriques", "sm-arithmetique-z", "sm-espaces-vectoriels", "sm-probabilites-avance"]) {
    for (const ex of exercisesForLesson(slug)) {
      assert.ok(ex.filieres.every((f) => f === "smA" || f === "smB"), `${ex.id}: SM-only lesson includes other tracks`);
    }
  }
});

const SM_ONLY = new Set(["sm-structures-algebriques", "sm-arithmetique-z", "sm-espaces-vectoriels", "sm-probabilites-avance", "math-cc-denombrement"]);

test("every lesson has 2-3 valid YouTube exercise videos per language", () => {
  for (const lesson of ALL_LESSONS) {
    const vids = exerciseVideosForLesson(lesson.slug);
    assert.ok(vids.length >= 2, `${lesson.slug}: ${vids.length} videos`);
    if (["math", "pc", "svt"].includes(lesson.subject)) {
      assert.ok(vids.length <= 4, `${lesson.slug}: ${vids.length} videos`);
      assert.ok(vids.filter((v) => v.lang === "fr").length >= 2, `${lesson.slug}: <2 French videos`);
      if (!SM_ONLY.has(lesson.slug)) {
        assert.ok(vids.filter((v) => v.lang === "ar").length >= 2, `${lesson.slug}: <2 Arabic videos`);
      }
    } else {
      assert.ok(vids.length <= 3, `${lesson.slug}: ${vids.length} videos`);
    }
    for (const v of vids) {
      assert.match(v.youtubeId, /^[A-Za-z0-9_-]{11}$/, `${v.id}: bad YouTube id`);
      assert.ok(lesson.levels.includes(v.level), `${v.id}: off-level`);
      assert.ok(v.title.trim() && v.channel.trim() && v.focus.trim(), `${v.id}: metadata`);
      if (ARABIC_SUBJECTS.has(lesson.subject)) assert.equal(v.lang, "ar", `${v.id}: Arabic expected`);
      if (FRENCH_ONLY.has(lesson.subject)) assert.equal(v.lang, "fr", `${v.id}: French expected`);
      if (lesson.subject === "en") assert.equal(v.lang, "en", `${v.id}: English expected`);
      if (["math", "pc", "svt"].includes(lesson.subject)) assert.ok(v.lang === "fr" || v.lang === "ar");
    }
  }
  assert.ok(EXERCISE_VIDEOS.length >= ALL_LESSONS.length * 2);
  const seen = new Set<string>();
  for (const lesson of ALL_LESSONS) {
    for (const v of exerciseVideosForLesson(lesson.slug)) {
      assert.equal(seen.has(v.id), false, `duplicate video id ${v.id}`);
      seen.add(v.id);
    }
  }
});
