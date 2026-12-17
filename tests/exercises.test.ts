import { test } from "node:test";
import assert from "node:assert/strict";
import { ALL_LESSONS, HIDDEN_LESSON_SLUGS } from "../lib/content/index";
import { EXERCISES, EXERCISE_VIDEOS, exercisesForLesson, exerciseVideosForLesson } from "../lib/content/exercises";
import type { ExerciseFiliere, Lesson } from "../lib/types";

const ARABIC_SUBJECTS = new Set(["philo", "ar", "histgeo", "islamique", "traduction"]);
const FRENCH_ONLY = new Set(["fr", "eco", "gestion", "si"]);
const ACTIVE_LESSONS = ALL_LESSONS.filter((l) => !HIDDEN_LESSON_SLUGS.has(l.slug));
const ACTIVE_BY_SLUG = new Map(ACTIVE_LESSONS.map((l) => [l.slug, l]));
const DIFFS = ["easy", "medium", "hard"] as const;
const SM_ONLY = new Set([
  "sm-structures-algebriques",
  "sm-arithmetique-z",
  "sm-espaces-vectoriels",
  "sm-probabilites-avance",
  "math-cc-denombrement",
]);

function coveredTracks(f: ExerciseFiliere): string[] {
  if (f === "sm" || f === "smA" || f === "smB") return ["sm"];
  if (f === "sciExp") return ["pc", "svt"];
  if (f === "se" || f === "sgc") return ["eco"];
  return [f];
}

function filiereAllowed(f: ExerciseFiliere, lesson: Lesson): boolean {
  const is1Bac = lesson.levels.includes("1bac") && !lesson.levels.includes("2bac");
  if (is1Bac && (f === "smA" || f === "smB")) return false;
  if (!is1Bac && (f === "sm" || f === "sciExp")) return false;
  return coveredTracks(f).every((t) => lesson.tracks.includes(t as Lesson["tracks"][number]));
}
import type { Track } from "../lib/types";

const EXERCISE_TOKEN = /(exercic|corrig|série|serie|examen|contrôle|controle|devoir|quiz|test|تمرين|تمارين|تصحيح|محلول|محلولة|حلول|سلسلة|سلاسل|فرض|امتحان|امتحانات|نموذج|تطبيقات|أنشطة|نشاط|solution|solved|practice)/i;
// Videos that are on-chapter lesson videos kept because no verified solved-exercise
// Arabic candidate was found. Documented in docs/accepted-lesson-videos.md.
const ACCEPTED_NON_EXERCISE_VIDEO_IDS = new Set([
  "vid-en-2bac-unit2-humour-1",
  "vid-en-2bac-unit2-humour-2",
  "vid-en-2bac-unit2-humour-3",
  "vid-en-2bac-unit4-sustainable-1",
  "vid-en-2bac-unit4-sustainable-2",
  "vid-en-2bac-unit4-sustainable-3",
  "vid-fr-argumentatif-1",
  "vid-fr-argumentatif-1bac-1",
  "vid-fr-argumentatif-1bac-2",
  "vid-fr-argumentatif-1bac-3",
  "vid-fr-argumentatif-2",
  "vid-fr-argumentatif-3",
  "vid-fr-langue-grammaire-temps-et-discours-1",
  "vid-fr-langue-grammaire-temps-et-discours-2",
  "vid-fr-langue-grammaire-temps-et-discours-3",
  "vid-gestion-1bac-comptabilite-1",
  "vid-gestion-1bac-comptabilite-2",
  "vid-gestion-1bac-comptabilite-3",
  "vid-histgeo-1bac-china-2",
  "vid-histgeo-1bac-monde-1",
  "vid-histgeo-1bac-monde-2",
  "vid-histgeo-1bac-monde-froide-2",
  "vid-histgeo-lesson-2-1",
  "vid-histgeo-lesson-2-2",
  "vid-histgeo-lesson-2-3",
  "vid-islamique-2bac-aqida-ilhad-1",
  "vid-islamique-2bac-aqida-ilhad-2",
  "vid-islamique-2bac-aqida-tawhid-1",
  "vid-islamique-2bac-aqida-tawhid-2",
  "vid-islamique-2bac-iqtida-ikmal-1",
  "vid-islamique-2bac-iqtida-ikmal-2",
  "vid-islamique-2bac-iqtida-wajib-1",
  "vid-islamique-2bac-iqtida-wajib-2",
  "vid-islamique-2bac-istijaba-nass-2",
  "vid-islamique-2bac-qist-nafs-2",
  "vid-islamique-2bac-yassine-1-1",
  "vid-islamique-2bac-yassine-1-2",
  "vid-islamique-2bac-yassine-2-1",
  "vid-islamique-2bac-yassine-3-1",
  "vid-islamique-2bac-yassine-3-2",
  "vid-islamique-2bac-yassine-4-1",
  "vid-islamique-2bac-yassine-4-2",
  "vid-islamique-2bac-yassine-5-1",
  "vid-islamique-2bac-yassine-5-2",
  "vid-islamique-2bac-yassine-6-1",
  "vid-islamique-2bac-yassine-6-2",
  "vid-islamique-lesson-22-1",
  "vid-islamique-lesson-22-2",
  "vid-lsh-hg-ola-harb-2",
  "vid-math-cc-barycentre-scalaire-1",
  "vid-math-cc-barycentre-scalaire-2",
  "vid-math-cc-barycentre-scalaire-3",
  "vid-math-cc-barycentre-scalaire-4",
  "vid-math-statistiques-1",
  "vid-math-suites-1bac-2",
  "vid-math-trigo-4",
  "vid-pc-equilibre-chimique-et-reactions-acido-basiques-2",
  "vid-pc-mole-4",
  "vid-pc-piles-et-electrolyse-4",
  "vid-si-chaine-energie-2",
  "vid-si-chaine-energie-3",
  "vid-sm-espaces-vectoriels-1",
  "vid-sm-espaces-vectoriels-2",
  "vid-svt-cc-nerveuse-2",
  "vid-svt-pollution-matieres-radioactives-1",
  "vid-svt-pollution-matieres-radioactives-2",
  "vid-svt-pollution-matieres-radioactives-4",
  "vid-traduction-lesson-2-2",
]);
const TITLE_STOP = new Set([
  "exercice", "exercices", "corrigé", "corrige", "correction", "serie", "série", "series", "exercise", "exercises", "lesson", "leçon", "cours", "chap", "chapitre", "bac", "2bac", "1bac", "pour", "avec", "dans", "les", "des", "une", "sur", "aux", "est", "par", "que", "qui", "plus", "tous", "toutes", "tout", "bien", "comment", "preparation", "préparation", "examen", "national", "regional", "régional", "controle", "contrôle", "devoir", "maths", "physique", "chimie", "svt", "francais", "français", "anglais", "arabe", "درس", "تمارين", "تمرين", "حلول", "محلولة", "محلول", "مصححة", "تصحيح", "سلسلة", "سلاسل", "الثانية", "الأولى", "باك", "أولى", "ثانية", "بكالوريا", "الوطني", "الجهوي", "فرض", "محروس", "نموذج", "مع", "على", "من", "في", "إلى", "عن", "هذا", "هذه", "جميع", "كل", "كيف", "طريقة", "شرح", "ملخص", "مراجعة", "أساسيات", "أهم", "أقوى", "أفضل", "تانية", "تالتة", "ثانوي", "ثانوية", "إعدادي", "اعدادي", "السنة", "الجزء", "المقطع", "مفهوم", "مفاهيم", "مجزوءة", "المادة", "مادة", "التربية", "الإسلامية", "le", "la", "les", "de", "du", "des", "un", "une", "et", "en", "a", "à", "au", "aux", "pour", "avec", "dans", "sur", "par", "que", "qui", "ce", "cette", "ces", "son", "sa", "ses", "mon", "ma", "mes", "ton", "ta", "tes", "notre", "nos", "votre", "vos", "leur", "leurs", "ne", "pas", "plus", "ou", "où", "mais", "donc", "or", "ni", "car", "si", "comme", "quand", "comment", "pourquoi", "quoi", "quel", "quelle", "quels", "quelles"
]);
function normAr(s: string) { return s.replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه"); }
function topicTokens(s: string | undefined): string[] {
  if (!s) return [];
  let t = s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  t = t.replace(/[^a-z0-9\u0600-\u06FF]+/g, " ");
  return t.split(/\s+/).map((w) => {
    let x = w;
    if (/[\u0600-\u06FF]/.test(x)) {
      x = normAr(x);
      if (x.startsWith("ال") && x.length > 4) x = x.slice(2);
      if (x.startsWith("و") && x.length > 4) x = x.slice(1);
    }
    return x;
  }).filter((w) => w.length >= (/^[a-z]/.test(w) ? 3 : 2) && !TITLE_STOP.has(w) && !TITLE_STOP.has(normAr(w)));
}

const CHAPTER_RULES: Record<string, { must: RegExp; forbid?: RegExp }> = {
  "math-limites": { must: /limite|asymptote|continuit|bijection/i },
  "math-derivation": { must: /dériv|tangente|variation|polynôme|rationnelle/i },
  "pc-modulation-amplitude": { must: /modulation|démodulation|porteuse/i, forbid: /immun|génétique/i },
  "pc-chute-frottements-champs": { must: /chute|frottement|projectile|champ/i, forbid: /immun|génétique/i },
  "pc-cc-champ-electrostatique": { must: /champ|électrique|Coulomb|électrostatique|plaque/i, forbid: /satellite|orbite|gravitation|Laplace/i },
  "pc-cc-champ-magnetique": { must: /magnétique|Laplace|tesla|courant|particule/i, forbid: /satellite|orbite|gravitation/i },
  "pc-cc-avancement": { must: /avancement|réactif limitant|bilan de matière|x_?max/i, forbid: /champ|magnétique/i },
  "svt-cc-hormonale": { must: /glycémie|insuline|glucagon|hormon/i },
  "svt-cc-nerveuse": { must: /neurone|potentiel d"action|synapse|nerveu/i },
  "pc-cc-reactions": { must: /acide|base|pH|oxydo|réduction|dosage|titrage/i, forbid: /ammoniac|combustion/i },
  "pc-cc-organique": { must: /alcane|alcène|alcool|organique|éthanol|isomère|combustion/i, forbid: /estérification|ester/i },
  "svt-immunologie": { must: /immun|VIH|SIDA|antigène|anticorps|lymphocyte/i, forbid: /Hardy|allélique/i },
  "svt-genetique-pop": { must: /fréquence|allél|Hardy|généalogique|population/i, forbid: /immun|SIDA|VIH/i },
  "svt-pollution-matieres-radioactives": { must: /radioact|pollution|iode|césium|déchet/i },
  "fr-1bac-boite-a-merveilles": { must: /Boîte à Merveilles|Sefrioui|Sidi Mohammed|Dar Chouafa/i },
  "fr-1bac-antigone": { must: /Antigone|Créon|Ismène/i },
  "fr-1bac-dernier-jour": { must: /Dernier Jour|Condamné|Hugo|Bicêtre|Conciergerie/i },
  "fr-1bac-langue": { must: /figure|métaphore|comparaison|discours|focalisation|registre/i },
};

test("no exercise or video references a missing or hidden lesson", () => {
  for (const ex of EXERCISES) {
    assert.ok(ACTIVE_BY_SLUG.has(ex.lessonSlug), `orphan/hidden exercise ${ex.id} -> ${ex.lessonSlug}`);
    assert.equal(HIDDEN_LESSON_SLUGS.has(ex.lessonSlug), false, `hidden lesson exercise ${ex.id}`);
  }
  for (const v of EXERCISE_VIDEOS) {
    assert.ok(ACTIVE_BY_SLUG.has(v.lessonSlug), `orphan/hidden video ${v.id} -> ${v.lessonSlug}`);
    assert.equal(HIDDEN_LESSON_SLUGS.has(v.lessonSlug), false, `hidden lesson video ${v.id}`);
  }
});

test("every visible lesson has 3 exercises with easy, medium, hard and complete corrections", () => {
  for (const lesson of ACTIVE_LESSONS) {
    const list = exercisesForLesson(lesson.slug);
    assert.ok(list.length >= 3, `${lesson.slug}: ${list.length} exercises`);
    for (const d of DIFFS) {
      const found = list.filter((e) => e.difficulty === d);
      assert.ok(found.length >= 1, `${lesson.slug}: missing ${d}`);
      for (const ex of found) {
        assert.equal(ex.id, `ex-${lesson.slug}-${ex.difficulty}-1`);
        assert.ok(ex.title.fr.trim() && ex.title.ar.trim(), `${ex.id}: empty title`);
        assert.ok(ex.statement.fr.trim().length > 20, `${ex.id}: empty French statement`);
        assert.ok(ex.statement.ar.trim().length > 20, `${ex.id}: empty Arabic statement`);
        assert.ok(ex.solution.fr.trim().length > 20, `${ex.id}: empty French correction`);
        assert.ok(ex.solution.ar.trim().length > 20, `${ex.id}: empty Arabic correction`);
        assert.ok(ex.hints.fr.length + ex.hints.ar.length >= 1, `${ex.id}: no hint`);
      }
    }
  }
});

test("exercise ids are unique and subject, level and filieres match the linked lesson", () => {
  const ids = new Set<string>();
  for (const ex of EXERCISES) {
    assert.equal(ids.has(ex.id), false, `duplicate exercise id ${ex.id}`);
    ids.add(ex.id);
    const lesson = ACTIVE_BY_SLUG.get(ex.lessonSlug);
    assert.ok(lesson, `orphan exercise ${ex.id}`);
    assert.equal(ex.subject, lesson!.subject, `${ex.id}: subject mismatch`);
    const levelOk =
      ex.level === "both"
        ? lesson!.levels.length === 2
        : lesson!.levels.length === 1 && lesson!.levels[0] === ex.level;
    assert.ok(levelOk, `${ex.id}: level ${ex.level} contradicts lesson [${lesson!.levels.join(",")}]`);
    assert.ok(ex.filieres.length > 0, `${ex.id}: no filiere`);
    for (const f of ex.filieres) {
      assert.ok(filiereAllowed(f, lesson!), `${ex.id}: filiere ${f} contradicts lesson tracks [${lesson!.tracks.join(",")}]`);
    }
    const covered = new Set<string>();
    for (const f of ex.filieres) for (const t of coveredTracks(f)) covered.add(t);
    for (const t of lesson!.tracks) {
      assert.ok(covered.has(t), `${ex.id}: lesson track ${t} not covered by exercise filieres [${ex.filieres.join(",")}]`);
    }
  }
});

test("sensitive PC-only, SVT-only and SM-only chapters keep their strict filières", () => {
  for (const slug of ["pc-modulation-amplitude", "pc-chute-frottements-champs", "svt-pollution-matieres-radioactives"]) {
    for (const ex of exercisesForLesson(slug)) {
      assert.equal(ex.filieres.includes("svt") || ex.filieres.includes("sciExp"), false, `${ex.id}: PC-only chapter includes SVT`);
      assert.deepEqual(ex.filieres, ["pc"], `${ex.id}: expected PC only`);
    }
  }
  for (const slug of ["svt-immunologie", "svt-genetique-pop"]) {
    for (const ex of exercisesForLesson(slug)) {
      assert.deepEqual(ex.filieres, ["svt"], `${ex.id}: expected SVT only`);
    }
  }
  for (const slug of ["sm-structures-algebriques", "sm-arithmetique-z", "sm-espaces-vectoriels", "sm-probabilites-avance"]) {
    for (const ex of exercisesForLesson(slug)) {
      assert.deepEqual([...ex.filieres].sort(), ["smA", "smB"], `${ex.id}: expected SM-A / SM-B only`);
    }
  }
});

test("exercise topics match their chapter (guards on sensitive chapters)", () => {
  for (const [slug, rule] of Object.entries(CHAPTER_RULES)) {
    for (const ex of exercisesForLesson(slug)) {
      const text = `${ex.title.fr}\n${ex.title.ar}\n${ex.statement.fr}\n${ex.statement.ar}`;
      assert.match(text, rule.must, `${ex.id}: topic does not match chapter ${slug}`);
      if (rule.forbid) assert.doesNotMatch(text, rule.forbid, `${ex.id}: off-chapter content in ${slug}`);
    }
  }
  const islamiqueSlugs = [
    "islamique-1bac-yassine", "islamique-1bac-tazkiya", "islamique-1bac-iqtida",
    "islamique-1bac-istijaba", "islamique-1bac-qist", "islamique-1bac-hikma",
  ];
  for (const slug of islamiqueSlugs) {
    assert.equal(exercisesForLesson(slug).length, 3, `${slug}: expected 3 exercises`);
  }
  const yassine = exercisesForLesson("islamique-1bac-yassine");
  assert.ok(yassine.some((e) => /يوسف/.test(e.statement.ar + e.title.ar)), "islamique-1bac-yassine must cover سورة يوسف");
  const works: Array<[string, string]> = [
    ["fr-1bac-boite-a-merveilles", "Boîte à Merveilles"],
    ["fr-1bac-antigone", "Antigone"],
    ["fr-1bac-dernier-jour", "Dernier Jour"],
  ];
  for (const [slug, work] of works) {
    const list = exercisesForLesson(slug);
    assert.equal(list.length, 3, `${slug}: expected 3 exercises`);
    assert.ok(list.some((e) => (e.statement.fr + e.title.fr).includes(work)), `${slug} must cover ${work}`);
  }
});

test("every visible lesson has 2-3 chapter-matched YouTube videos in its language rules", () => {
  for (const lesson of ACTIVE_LESSONS) {
    const vids = exerciseVideosForLesson(lesson.slug);
    assert.ok(vids.length >= 2, `${lesson.slug}: ${vids.length} videos`);
    if (["math", "pc", "svt"].includes(lesson.subject)) {
      assert.ok(vids.length <= 4, `${lesson.slug}: ${vids.length} videos`);
      assert.ok(vids.filter((v) => v.lang === "fr").length >= 2, `${lesson.slug}: need 2 French videos`);
      if (!SM_ONLY.has(lesson.slug)) {
        assert.ok(vids.filter((v) => v.lang === "ar").length >= 2, `${lesson.slug}: need 2 Arabic videos`);
      }
    } else {
      assert.ok(vids.length <= 3, `${lesson.slug}: ${vids.length} videos (need 2-3)`);
    }
    for (const v of vids) {
      assert.match(v.youtubeId, /^[A-Za-z0-9_-]{11}$/, `${v.id}: bad YouTube id`);
      assert.ok(lesson.levels.includes(v.level), `${v.id}: off-level`);
      assert.ok(v.title.trim() && v.channel.trim() && v.focus.trim(), `${v.id}: metadata`);
      if (ARABIC_SUBJECTS.has(lesson.subject)) assert.equal(v.lang, "ar", `${v.id}: Arabic expected`);
      if (FRENCH_ONLY.has(lesson.subject)) assert.equal(v.lang, "fr", `${v.id}: French expected`);
      if (lesson.subject === "en") assert.equal(v.lang, "en", `${v.id}: English expected`);
      if (["math", "pc", "svt"].includes(lesson.subject)) assert.ok(v.lang === "fr" || v.lang === "ar");
      const lessonTopicTokens = new Set([
        ...topicTokens(lesson.title.fr),
        ...topicTokens(lesson.title.ar),
        ...topicTokens(lesson.module ?? ""),
        ...(lesson.chunks ?? []).flatMap((c) => [topicTokens(c.title), topicTokens(c.body), topicTokens(c.ar?.title), topicTokens(c.ar?.body)]).flat(),
      ]);
      const videoTopicTokens = topicTokens(v.title);
      assert.ok(
        videoTopicTokens.some((t) => lessonTopicTokens.has(t)),
        `${v.id}: video title "${v.title}" does not match lesson topic "${lesson.title.fr}"`,
      );
      if (!ACCEPTED_NON_EXERCISE_VIDEO_IDS.has(v.id)) {
        assert.ok(
          EXERCISE_TOKEN.test(v.title),
          `${v.id}: video title "${v.title}" lacks an exercise/correction token`,
        );
      }
    }
  }
  const seen = new Set<string>();
  for (const lesson of ACTIVE_LESSONS) {
    for (const v of exerciseVideosForLesson(lesson.slug)) {
      assert.equal(seen.has(v.id), false, `duplicate video id ${v.id}`);
      seen.add(v.id);
    }
  }
});

export type _UnusedTrack = Track;
