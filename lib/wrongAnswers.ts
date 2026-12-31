"use client";

/**
 * Wrong-Answers Review Vault (« À revoir » / « أخطائي للمراجعة »).
 *
 * Every wrong answer from a lesson quiz or a mock exam is stored locally
 * (localStorage key `9rayti_wrong_answers`) and synced to the account when
 * the student is signed in. Each entry carries a spaced-repetition stage:
 *   stage 0 → due in 1 day, stage 1 → 3 days, stage 2 → 7 days, stage 3 → mastered.
 * A later wrong answer on the same question resets it to stage 0 (+1 day)
 * and increments `wrongCount`.
 */
import { getSupabase } from "./supabase";
import { addMistakes } from "./mistakes";
import { captureMistake } from "./flagship/vaultStore";
import { SUBJECTS, contentLangFor } from "./content/subjects";
import { profileTracks } from "./types";
import type { Lang, Level, Profile, SubjectId, Track } from "./types";

export const WRONG_KEY = "9rayti_wrong_answers";
const CLOUD_KEY = "9rayti:wrong_answers";
export const WRONG_EVENT = "9rayti:wrong-changed";

/** Days until the next review for each stage (index 3 = mastered, never due). */
export const STAGE_DAYS = [1, 3, 7] as const;
export const MASTERED_STAGE = 3;

export type WrongAnswer = {
  /** Stable id: `${lessonSlug|examSlug}:${questionId}`. */
  questionId: string;
  lessonSlug?: string;
  examSlug?: string;
  subject: SubjectId;
  /** Filière of the student when the mistake was made. */
  filiere: Track;
  level: Level;
  bacLibre?: boolean;
  language: "FR" | "AR";
  questionText: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  /** MCQ options for lesson-quiz questions (exam questions are free text). */
  options?: string[];
  wrongCount: number;
  /** 0 = revoir demain, 1 = +3 jours, 2 = +7 jours, 3 = maîtrisé. */
  stage: number;
  nextReviewAt: string; // ISO timestamp
  createdAt: string;
  updatedAt: string;
};

export type WrongDraft = Omit<
  WrongAnswer,
  "wrongCount" | "stage" | "nextReviewAt" | "createdAt" | "updatedAt"
>;

function norm(raw: Partial<WrongAnswer>): WrongAnswer | null {
  if (!raw || typeof raw.questionId !== "string" || !raw.questionId) return null;
  const stage = Math.min(MASTERED_STAGE, Math.max(0, raw.stage ?? 0));
  return {
    questionId: raw.questionId,
    lessonSlug: raw.lessonSlug,
    examSlug: raw.examSlug,
    subject: (raw.subject ?? "math") as SubjectId,
    filiere: (raw.filiere ?? "pc") as Track,
    level: (raw.level ?? "2bac") as Level,
    bacLibre: raw.bacLibre === true,
    language: raw.language === "AR" ? "AR" : "FR",
    questionText: raw.questionText ?? "",
    userAnswer: raw.userAnswer ?? "",
    correctAnswer: raw.correctAnswer ?? "",
    explanation: raw.explanation ?? "",
    options: Array.isArray(raw.options) ? raw.options : undefined,
    wrongCount: Math.max(1, raw.wrongCount ?? 1),
    stage,
    nextReviewAt: raw.nextReviewAt ?? new Date().toISOString(),
    createdAt: raw.createdAt ?? new Date().toISOString(),
    updatedAt: raw.updatedAt ?? new Date().toISOString(),
  };
}

export function getWrongAnswers(): WrongAnswer[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(WRONG_KEY) || "[]");
    if (!Array.isArray(value)) return [];
    return value.map(norm).filter((x): x is WrongAnswer => x !== null);
  } catch {
    return [];
  }
}

function persist(list: WrongAnswer[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(WRONG_KEY, JSON.stringify(list.slice(0, 500)));
    window.dispatchEvent(new CustomEvent(WRONG_EVENT));
  } catch {
    /* ignore */
  }
  void pushWrong(list);
}

function inDays(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

/**
 * Record a wrong answer. A new question starts at stage 0 (due tomorrow).
 * The same question answered wrong again increments `wrongCount` and resets
 * the schedule to +1 day, even if it was already mastered.
 */
export function recordWrong(draft: WrongDraft): WrongAnswer {
  const list = getWrongAnswers();
  const now = new Date().toISOString();
  const idx = list.findIndex((x) => x.questionId === draft.questionId);
  let entry: WrongAnswer;
  if (idx >= 0) {
    const prev = list[idx];
    entry = {
      ...prev,
      ...draft,
      wrongCount: prev.wrongCount + 1,
      stage: 0,
      nextReviewAt: inDays(1),
      updatedAt: now,
    };
    list[idx] = entry;
  } else {
    entry = {
      ...draft,
      wrongCount: 1,
      stage: 0,
      nextReviewAt: inDays(1),
      createdAt: now,
      updatedAt: now,
    };
    list.unshift(entry);
  }
  persist(list);
  // Keep the existing « Carnet d'erreurs » fed too, so /mistakes stays useful.
  addMistakes([
    {
      id: draft.questionId,
      examId: draft.examSlug ?? draft.lessonSlug ?? "quiz",
      subject: draft.subject,
      questionIndex: 0,
      prompt: draft.questionText,
      solution: draft.explanation || draft.correctAnswer,
      date: now.slice(0, 10),
      source: draft.examSlug ? "exam" : "manual",
    },
  ]);
  // Feed the intelligent error vault (J+2 / J+7 / mastered) too.
  captureMistake({
    questionId: draft.questionId,
    subject: draft.subject,
    lessonId: draft.lessonSlug,
    questionText: draft.questionText,
    userWrongAnswer: draft.userAnswer,
    correctAnswer: draft.correctAnswer,
    explanation: draft.explanation || draft.correctAnswer,
    options: draft.options,
    language: draft.language === "AR" ? "ar" : "fr",
    level: draft.level,
    track: draft.filiere,
  });
  return entry;
}

/**
 * Grade a review attempt.
 * Correct: stage 0 → +3 days, 1 → +7 days, 2 → mastered.
 * Wrong: back to stage 0, due tomorrow, wrongCount + 1.
 */
export function gradeWrong(questionId: string, correct: boolean): WrongAnswer | null {
  const list = getWrongAnswers();
  const idx = list.findIndex((x) => x.questionId === questionId);
  if (idx < 0) return null;
  const prev = list[idx];
  const now = new Date().toISOString();
  let entry: WrongAnswer;
  if (!correct) {
    entry = {
      ...prev,
      stage: 0,
      nextReviewAt: inDays(1),
      wrongCount: prev.wrongCount + 1,
      updatedAt: now,
    };
  } else if (prev.stage >= 2) {
    entry = { ...prev, stage: MASTERED_STAGE, updatedAt: now };
  } else {
    const stage = prev.stage + 1;
    entry = {
      ...prev,
      stage,
      nextReviewAt: inDays(STAGE_DAYS[stage]),
      updatedAt: now,
    };
  }
  list[idx] = entry;
  persist(list);
  return entry;
}

/** Marks one wrong answer as fully mastered (used by Fix a Weak Spot). */
export function masterWrong(questionId: string): WrongAnswer | null {
  const list = getWrongAnswers();
  const idx = list.findIndex((x) => x.questionId === questionId);
  if (idx < 0) return null;
  const entry: WrongAnswer = {
    ...list[idx],
    stage: MASTERED_STAGE,
    updatedAt: new Date().toISOString(),
  };
  list[idx] = entry;
  persist(list);
  return entry;
}

export function deleteWrong(questionId: string) {
  persist(getWrongAnswers().filter((x) => x.questionId !== questionId));
}

export function clearWrong() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(WRONG_KEY);
    window.dispatchEvent(new CustomEvent(WRONG_EVENT));
  } catch {
    /* ignore */
  }
  void pushWrong([]);
}

export function isMastered(w: WrongAnswer): boolean {
  return w.stage >= MASTERED_STAGE;
}

/** Due = not mastered and nextReviewAt is today or past. */
export function dueWrongAnswers(
  list: WrongAnswer[],
  now: Date = new Date()
): WrongAnswer[] {
  return list.filter(
    (w) => !isMastered(w) && new Date(w.nextReviewAt).getTime() <= now.getTime()
  );
}

/**
 * An item belongs to the active profile when its Niveau (level) and
 * Filière (track) match the profile, and — for the bilingual science
 * subjects (math/pc/svt) — its Langue matches the active content language
 * (interface language, or خيار عربي for PC/SVT). Subjects taught in one
 * language only (arabicOnly / frenchOnly / englishOnly, and SM science)
 * keep their single version in every mode, so the language label never
 * hides them. With no profile, level/track pass (like `lessonsFor(null)`)
 * but the language filter still follows the interface language.
 */
export function wrongMatchesProfile(
  w: WrongAnswer,
  profile: Profile | null | undefined,
  lang: Lang = "fr"
): boolean {
  if (profile) {
    const tracks = profileTracks(profile);
    // 1ère Bac items recorded under "sciExp" cover both pc and svt.
    const itemTracks: Track[] =
      w.filiere === "sciExp" ? ["pc", "svt", "sciExp"] : [w.filiere];
    if (!itemTracks.some((t) => tracks.includes(t))) return false;
    if (profile.bacLibre) {
      // Bac Libre: 2bac (plus the 1ère Bac histgeo/fr regional papers).
      const levelOk =
        w.level === "2bac" ||
        w.subject === "histgeo" ||
        (w.subject === "fr" && w.level === "1bac");
      if (!levelOk) return false;
    } else if (w.level !== profile.level) return false;
  }
  if (w.subject === "math" || w.subject === "pc" || w.subject === "svt") {
    const subject = SUBJECTS.find((s) => s.id === w.subject);
    const singleLanguage =
      subject?.arabicOnly === true ||
      subject?.frenchOnly === true ||
      subject?.englishOnly === true ||
      w.filiere === "sm"; // SM science content stays in French.
    if (!singleLanguage) {
      const expected: WrongAnswer["language"] =
        contentLangFor(lang, profile ?? null) === "ar" ? "AR" : "FR";
      if (w.language !== expected) return false;
    }
  }
  return true;
}

export function wrongAnswersForProfile(
  list: WrongAnswer[],
  profile: Profile | null | undefined,
  lang: Lang = "fr"
): WrongAnswer[] {
  return list.filter((w) => wrongMatchesProfile(w, profile, lang));
}

/** Due items for the active Niveau/Filière/Langue. */
export function dueWrongAnswersForProfile(
  list: WrongAnswer[],
  profile: Profile | null | undefined,
  lang: Lang = "fr",
  now: Date = new Date()
): WrongAnswer[] {
  return dueWrongAnswers(wrongAnswersForProfile(list, profile, lang), now);
}

/** Best-effort save to the signed-in user's Supabase metadata. */
async function pushWrong(items: WrongAnswer[]) {
  const client = getSupabase();
  if (!client) return;
  if (typeof navigator !== "undefined" && !navigator.onLine) return;
  try {
    const { data } = await client.auth.getSession();
    if (!data.session) return;
    await client.auth.updateUser({ data: { [CLOUD_KEY]: items.slice(0, 300) } });
  } catch {
    /* offline or not signed in: local copy is still saved */
  }
}

/** Pull cloud wrong answers and merge (newer edit wins per question). */
export async function pullWrongAnswers(): Promise<WrongAnswer[]> {
  const client = getSupabase();
  if (!client) return getWrongAnswers();
  try {
    const { data } = await client.auth.getSession();
    if (!data.session) return getWrongAnswers();
    const cloud = data.session.user?.user_metadata?.[CLOUD_KEY];
    if (!Array.isArray(cloud)) return getWrongAnswers();
    const merged = new Map<string, WrongAnswer>();
    for (const c of cloud) {
      const n = norm(c as Partial<WrongAnswer>);
      if (n) merged.set(n.questionId, n);
    }
    for (const item of getWrongAnswers()) {
      const prev = merged.get(item.questionId);
      if (!prev || item.updatedAt >= prev.updatedAt) merged.set(item.questionId, item);
    }
    const list = Array.from(merged.values()).sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt)
    );
    persist(list);
    return list;
  } catch {
    return getWrongAnswers();
  }
}
