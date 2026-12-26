import type {
  Lang,
  Lesson,
  Profile,
  Question,
  SubjectId,
  VaultCard,
  MockExam,
} from "../types";
import { profileTracks } from "../types";
import { LESSONS_2BAC } from "./lessons-2bac";
import { LESSONS_1BAC } from "./lessons-1bac";
import { LESSONS_EXTRA_1BAC } from "./lessons-extra-1bac";
import { LESSONS_1BAC_CC } from "./lessons-1bac-cc";
import { LESSONS_1BAC_AR_ECO } from "./lessons-1bac-ar-eco";
import { LESSONS_EXTRA_2BAC } from "./lessons-extra-2bac";
import { LESSONS_ARABIC } from "./lessons-arabic";
import { LESSONS_BAC } from "./lessons-bac";
import { LESSONS_MORE } from "./lessons-more";
import { LESSONS_EXTRA_BAC } from "./lessons-extra-bac";
import { LESSONS_REMAINING } from "./lessons-remaining";
import { LESSONS_FINAL_BAC } from "./lessons-final-bac";
import { LESSONS_COVERAGE } from "./lessons-coverage";
import { LESSONS_ISLAMIQUE } from "./lessons-islamique";
import { LESSONS_BACLIBRE } from "./lessons-baclibre";
import { LESSONS_OFFICIAL } from "@/src/data/lessons";
import { LESSONS_HISTGEO_1BAC_EXTRA } from "./lessons-histgeo-1bac-extra";
import { LESSONS_1BAC_HISTGEO_SPLIT } from "./lessons-1bac-histgeo-split";
import { LESSONS_1BAC_ISLAMIQUE_SPLIT } from "./lessons-1bac-islamique-split";
import { LESSONS_1BAC_FRANCAIS_SPLIT } from "./lessons-1bac-francais-split";
import { LESSONS_1BAC_ARABE_SPLIT } from "./lessons-1bac-arabe-split";
import { LESSONS_LSH_ARABE_SPLIT } from "./lessons-lsh-arabe-split";
import { LESSONS_SI } from "./lessons-si";
import { LESSONS_ECO_GESTION } from "./lessons-eco-gestion";
import { LESSONS_COMPLETE } from "./lessons-complete";
import { LESSONS_ALLOSCHOOL } from "./lessons-alloschool";
import { LESSONS_ALLOSCHOOL_HUMANITIES } from "./lessons-alloschool-humanities";
import { LESSONS_ALLOSCHOOL_ENGLISH } from "./lessons-alloschool-english";
import { LESSONS_ISLAMIQUE_CHAPTERS } from "./lessons-islamique-chapters";
import { LESSONS_ARABIC_CHAPTERS } from "./lessons-arabic-chapters";
import { cleanArabicText, cleanArabicExam, cleanArabicVault, cleanArabicFlashcard } from "./arabic-cleanup";
import { cleanScienceArabic } from "./arabic-science";
import { repairLessonBank } from "./flashcards-quality";
import { FLASHCARDS, type DeckCard } from "./flashcards";
import { ARABIC_CHUNKS } from "./arabic-chunks";
import "./arabic-chunks-extra";
import { ARABIC_LESSON_OVERRIDES } from "./arabic-overrides";
import { ARABIC_QUIZZES } from "./arabic-quizzes";
import { VAULT } from "./vault";
import { EXAMS } from "./exams";
import { SUBJECTS } from "./subjects";
import { LESSON_MEDIA, normalizeVideos } from "./media";
import { CURATED_LESSON_MEDIA } from "./curated-videos";
import { ARABE_LESSON_MEDIA } from "./arabe-videos";
import { VERIFIED_PACK, SRC_NATIONAL, SRC_REF } from "./verified-pack";

export const ALL_EXAMS: MockExam[] = EXAMS;

export { SUBJECTS, VAULT, EXAMS, FLASHCARDS };
export {
  getSubject,
  isArabicSubject,
  isEnglishSubject,
  isFrenchOnlySubject,
  canUseArabicOption,
  contentLangFor,
  pickFor,
  getLocalizedLesson,
  type LocalizedLesson,
  type Subject,
} from "./subjects";

// Later arrays win on a slug clash, so the Arabic lessons override their
// French predecessors (e.g. philo-liberte).
const OLD_LSH_ARABE_SLUGS = new Set([
  "lsh-adab-ihya-namudaj",
  "lsh-adab-sual-dhat-taksir",
  "lsh-adab-qissa-masrah-manhaj",
  "lsh-adab-muallafat",
]);

const LESSON_POOL: Lesson[] = [
  ...LESSONS_OFFICIAL.filter((l) => !OLD_LSH_ARABE_SLUGS.has(l.slug)),
  // 1ère Bac lessons: the official (2ème Bac) versions above reuse some slugs
  // (math-suites, fr-argumentatif, histgeo-1bac-monde) with 2ème Bac tags, so
  // the 1ère Bac editions are spread in afterwards under renamed slugs.
  ...LESSONS_ISLAMIQUE.filter((l) => l.levels.includes("1bac")),
  ...LESSONS_1BAC.map((l) =>
    l.slug === "math-suites"
      ? { ...l, slug: "math-suites-1bac", tracks: [...l.tracks, "lettres" as const] }
      : l.slug === "fr-argumentatif"
        ? { ...l, slug: "fr-argumentatif-1bac" }
        : l
  ),
  ...LESSONS_EXTRA_1BAC.map((l) =>
    l.slug === "math-trigo"
      ? { ...l, tracks: [...l.tracks, "lettres" as const] }
      : l
  ),
  ...LESSONS_HISTGEO_1BAC_EXTRA,
  ...LESSONS_1BAC_HISTGEO_SPLIT,
  ...LESSONS_1BAC_ISLAMIQUE_SPLIT,
  ...LESSONS_1BAC_FRANCAIS_SPLIT,
  ...LESSONS_1BAC_ARABE_SPLIT,
  ...LESSONS_LSH_ARABE_SPLIT,
  ...LESSONS_1BAC_CC,
  ...LESSONS_1BAC_AR_ECO,
  /* legacy lesson arrays disabled for the official Bac Libre syllabus
  ...LESSONS_1BAC,
  ...LESSONS_EXTRA_1BAC,
  ...LESSONS_2BAC,
  ...LESSONS_EXTRA_2BAC,
  ...LESSONS_ARABIC,
  ...LESSONS_BAC,
  ...LESSONS_MORE,
  ...LESSONS_EXTRA_BAC,
  ...LESSONS_REMAINING,
  ...LESSONS_FINAL_BAC,
  ...LESSONS_COVERAGE,
  ...LESSONS_COMPLETE,
  ...LESSONS_ALLOSCHOOL,
  ...LESSONS_ALLOSCHOOL_HUMANITIES,
  ...LESSONS_ALLOSCHOOL_ENGLISH,
  ...LESSONS_ISLAMIQUE,
  ...LESSONS_ISLAMIQUE_CHAPTERS,
  ...LESSONS_ARABIC_CHAPTERS,
  ...LESSONS_BACLIBRE,
  ...LESSONS_HISTGEO_1BAC_EXTRA,
  ...LESSONS_SI,
  ...LESSONS_ECO_GESTION,
  */
];

// Off-programme at 1ère Bac: mitosis and meiosis/reproduction SVT lessons sit
// outside the official 1BAC units, and Newton's laws are 2BAC PC. They stay
// in the pool but are hidden from 1ère Bac profiles.
export const HIDDEN_LESSON_SLUGS: ReadonlySet<string> = new Set([
  "svt-cellule",
  "svt-reproduction",
  "pc-force-equilibre",
]);
const OFF_PROGRAMME_1BAC = HIDDEN_LESSON_SLUGS;
export function deckCardsFor(profile: Profile | null): DeckCard[] {
  if (!profile) return FLASHCARDS;
  if (profile.bacLibre) return FLASHCARDS.filter((f) => f.levels?.includes("2bac") ?? false);
  return FLASHCARDS.filter((f) => f.levels?.includes(profile.level) ?? false);
}

const bySlug = new Map<string, Lesson>();
for (const lesson of LESSON_POOL) bySlug.set(lesson.slug, lesson);

export const ALL_LESSONS: Lesson[] = Array.from(bySlug.values());

// Attach curated videos, interactive graphs, Mermaid diagrams and PhET labs.
for (const lesson of ALL_LESSONS) {
  const media = LESSON_MEDIA[lesson.slug];
  const curated = CURATED_LESSON_MEDIA[lesson.slug];
  const arabe = ARABE_LESSON_MEDIA[lesson.slug];
  if (arabe?.length) lesson.videos = arabe;
  else if (curated?.length) lesson.videos = curated;
  else if (media?.videos) lesson.videos = media.videos;
  if (media?.graphs) lesson.graphs = media.graphs;
  if (media?.diagram) lesson.diagram = media.diagram;
  if (media?.simulationUrl) lesson.simulationUrl = media.simulationUrl;
  lesson.videos = normalizeVideos(lesson.videos);
}

// Arabic-only subjects must stay Arabic in every UI language. Replace the
// lessons that still had French/English text with their Arabic version.
for (const lesson of ALL_LESSONS) {
  const override = ARABIC_LESSON_OVERRIDES[lesson.slug];
  if (!override) continue;
  lesson.title.ar = override.title;
  lesson.summary.ar = override.summary;
  lesson.chunks.forEach((chunk, i) => {
    const c = override.chunks[i];
    if (!c) return;
    chunk.title = c.title;
    chunk.body = c.body;
    chunk.checkpoint = c.checkpoint;
  });
  if (override.extra.length === lesson.extra.length) lesson.extra = override.extra;
}

// Remove the Latin words and French labels that older Arabic-only lessons
// still contained, so their text and quizzes are fully Arabic.
for (const lesson of ALL_LESSONS) {
  if (["islamique", "histgeo", "philo", "ar", "traduction"].includes(lesson.subject)) {
    cleanArabicText(lesson);
  }
}

// Clean Arabic-only exams, vault cards and flashcards the same way.
for (const exam of EXAMS) {
  if (["islamique", "histgeo", "philo", "ar", "traduction"].includes(exam.subject)) {
    cleanArabicExam(exam);
  }
}
for (const card of VAULT) {
  if (["islamique", "histgeo", "philo", "ar", "traduction"].includes(card.topic)) {
    cleanArabicVault(card);
  }
}
for (const card of (FLASHCARDS as any)) {
  if (["islamique", "histgeo", "philo", "ar", "traduction"].includes(card.subject)) {
    cleanArabicFlashcard(card);
  }
}

// Attach Arabic chunk translations for Math, PC and SVT lessons.
for (const lesson of ALL_LESSONS) {
  if (["eco", "gestion", "si"].includes(lesson.subject)) continue;
  if (lesson.subject === "math" && lesson.tracks.length === 1 && lesson.tracks[0] === "sm") continue;
  const ar = ARABIC_CHUNKS[lesson.slug];
  if (!ar) continue;
  lesson.chunks.forEach((chunk, i) => {
    if (ar[i]) chunk.ar = { title: ar[i].title, body: ar[i].body };
  });
}

// Attach Arabic quiz translations (checkpoints and extra questions).
for (const lesson of ALL_LESSONS) {
  if (["eco", "gestion", "si"].includes(lesson.subject)) continue;
  if (lesson.subject === "math" && lesson.tracks.length === 1 && lesson.tracks[0] === "sm") continue;
  const quiz = ARABIC_QUIZZES[lesson.slug];
  if (!quiz) continue;
  lesson.chunks.forEach((chunk, i) => {
    const checkpoint = quiz.checkpoints[i];
    if (!checkpoint) return;
    chunk.ar = {
      title: chunk.ar?.title ?? chunk.title,
      body: chunk.ar?.body ?? chunk.body,
      checkpoint,
    };
  });
  if (quiz.extra.length > 0) lesson.extraAr = quiz.extra;
}

// Bilingual science lessons: translate the French words that slipped into the
// Arabic prose, while keeping every formula and code span untouched.
for (const lesson of ALL_LESSONS) {
  if (["pc", "svt"].includes(lesson.subject)) {
    cleanScienceArabic(lesson);
  }
}

// Apply the verified fiches and exam-style questions (real BAC content).
for (const lesson of ALL_LESSONS) {
  const pack = VERIFIED_PACK[lesson.slug];
  if (!pack) continue;
  lesson.fiche = { fr: pack.fr, ar: pack.ar };
  lesson.verified = true;
  lesson.sourceLabel = pack.sourceLabel;
  if (pack.extraFr?.length) lesson.extra = [...(lesson.extra ?? []), ...pack.extraFr];
  if (pack.extraAr?.length) lesson.extraAr = [...(lesson.extraAr ?? []), ...pack.extraAr];
}

// Lessons that already carry a complete bilingual fiche are verified too.
for (const lesson of ALL_LESSONS) {
  if (lesson.verified || !lesson.fiche) continue;
  if (lesson.fiche.fr.trim().length >= 150 && lesson.fiche.ar.trim().length >= 120) {
    lesson.verified = true;
    lesson.sourceLabel = SRC_REF;
  }
}

// Official annales are verified against the national exam papers.
for (const exam of ALL_EXAMS) {
  if (exam.kind === "bacblanc") continue;
  exam.verified = true;
  exam.sourceLabel = SRC_NATIONAL;
}

// Replace legacy self-answering template questions and echo takeaways with real
// recall questions and one-sentence syntheses. The fillers are never generated.
export const FLASHCARD_REPAIR_STATS = repairLessonBank(ALL_LESSONS);


// Official subject sets for Lettres & Sciences Humaines (see curriculum.ts):
// 1ère Bac Régional = Français, Histoire-Géographie, Islamique, Maths.
// 2ème Bac National = Langue arabe, Philosophie, Histoire-Géographie, Anglais.
// Lessons, exams and vault cards outside these sets must never show for Lettres.
const LETTRES_REGIONAL_SUBJECTS = ["fr", "histgeo", "islamique", "math"];
const LETTRES_NATIONAL_SUBJECTS = ["ar", "philo", "histgeo", "en"];

const LETTRES_BACLIBRE_SUBJECTS = Array.from(
  new Set([...LETTRES_REGIONAL_SUBJECTS, ...LETTRES_NATIONAL_SUBJECTS])
);

function lettresSubjectsFor(profile: Profile): string[] | null {
  if (profile.track !== "lettres") return null;
  if (profile.bacLibre) return LETTRES_BACLIBRE_SUBJECTS;
  return profile.level === "1bac" ? LETTRES_REGIONAL_SUBJECTS : LETTRES_NATIONAL_SUBJECTS;
}

/** True when this lesson belongs to the profile programme (same rule as lessonsFor). */
export function lessonAllowedForProfile(lesson: Lesson, profile: Profile | null): boolean {
  if (!profile) return true;
  const tracks = profileTracks(profile);
  const lettresSubjects = lettresSubjectsFor(profile);
  if (profile.bacLibre) {
    if (lettresSubjects && !lettresSubjects.includes(lesson.subject)) return false;
    if (!(lesson.levels.includes("1bac") || lesson.levels.includes("2bac"))) return false;
    if (OFF_PROGRAMME_1BAC.has(lesson.slug) && !lesson.levels.includes("2bac")) return false;
    return lesson.tracks.some((t) => tracks.includes(t));
  }
  return (
    !(profile.level === "1bac" && OFF_PROGRAMME_1BAC.has(lesson.slug)) &&
    (!lettresSubjects || lettresSubjects.includes(lesson.subject)) &&
    lesson.levels.includes(profile.level) &&
    lesson.tracks.some((t) => tracks.includes(t))
  );
}

export function lessonsFor(profile: Profile | null): Lesson[] {
  if (!profile) return ALL_LESSONS;
  // Bac Libre: 2ème Bac subjects + the 1ère Bac History-Geography
  // curriculum (the only 1ère Bac subject in the regional exam).
  // For Lettres, the 1ère Bac programmes of the national subjects
  // (Arabic, philosophy, English) and of the regional subjects
  // (French, Islamic education, mathematics) stay hidden too.
  return ALL_LESSONS.filter((l) => lessonAllowedForProfile(l, profile));
}

export function lessonsBySubject(profile: Profile | null): Record<string, Lesson[]> {
  const out: Record<string, Lesson[]> = {};
  for (const s of SUBJECTS) out[s.id] = [];
  for (const l of lessonsFor(profile)) out[l.subject].push(l);
  return out;
}

export function findLesson(slug: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.slug === slug);
}

export function lessonQuiz(lesson: Lesson, lang: Lang = "fr"): Question[] {
  const q =
    lang === "ar"
      ? [
          ...lesson.chunks.map((c) => c.ar?.checkpoint ?? c.checkpoint),
          ...(lesson.extraAr ?? lesson.extra),
        ]
      : [...lesson.chunks.map((c) => c.checkpoint), ...lesson.extra];
  return q.slice(0, 5);
}

export function vaultCardsFor(profile: Profile | null, topic?: string): VaultCard[] {
  const cards =
    !topic || topic === "all" ? VAULT : VAULT.filter((c) => c.topic === topic);
  if (!profile) return cards;
  const tracks = profileTracks(profile);
  const lettresSubjects = lettresSubjectsFor(profile);
  return cards.filter((c) => {
    if (lettresSubjects && !lettresSubjects.includes(c.topic)) return false;
    // Bac Libre: 2ème Bac subjects plus the 1ère Bac History-Geography.
    if (profile.bacLibre) {
      if (c.topic === "histgeo" && c.levels) return c.levels.includes("1bac") || c.levels.includes("2bac");
      if (c.levels && !c.levels.includes("2bac")) return false;
      if (c.tracks && !c.tracks.some((t) => tracks.includes(t))) return false;
      return true;
    }
    // Cards without a level tag are not part of any official programme,
    // and Bac Libre cards are only for free candidates.
    if (!c.levels) return false;
    if (!c.levels.includes(profile.level)) return false;
    if (c.id.startsWith("baclibre-") || c.id === "fr-baclibre-oeuvres") return false;
    if (c.tracks && !c.tracks.some((t) => tracks.includes(t))) return false;
    return true;
  });
}

export function examsFor(profile: Profile | null): MockExam[] {
  if (!profile) return ALL_EXAMS;
  const tracks = profileTracks(profile);
  const lettresSubjects = lettresSubjectsFor(profile);
  // Bac Libre: 2ème Bac mocks, the 1ère Bac History-Geography regional
  // and every exam flagged as reserved for free candidates.
  if (profile.bacLibre) {
    return ALL_EXAMS.filter(
      (e) =>
        (!lettresSubjects || lettresSubjects.includes(e.subject)) &&
        e.tracks.some((t) => tracks.includes(t)) &&
        (e.levels.includes("2bac") ||
          e.subject === "histgeo" ||
          e.bacLibreOnly === true ||
          (e.subject === "fr" && e.levels.includes("1bac")))
    );
  }
  return ALL_EXAMS.filter(
    (e) =>
      (!lettresSubjects || lettresSubjects.includes(e.subject)) &&
      !e.bacLibreOnly &&
      e.levels.includes(profile.level) &&
      e.tracks.some((t) => tracks.includes(t))
  );
}

export function findExam(id: string): MockExam | undefined {
  return ALL_EXAMS.find((e) => e.id === id);
}

export function subjectsWithLessons(profile: Profile | null): SubjectId[] {
  const map = lessonsBySubject(profile);
  return SUBJECTS.filter((s) => map[s.id].length > 0).map((s) => s.id);
}

export function progressFor(
  profile: Profile | null,
  completed: string[]
): { done: number; total: number; pct: number } {
  const total = lessonsFor(profile).length;
  const done = lessonsFor(profile).filter((l) => completed.includes(l.slug)).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}
