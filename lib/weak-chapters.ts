import type {
  AppState,
  ExerciseDifficulty,
  Lang,
  Lesson,
  Profile,
  SubjectId,
} from "./types";
import {
  findLesson,
  getLocalizedLesson,
  getSubject,
  lessonQuiz,
  lessonsFor,
  pickFor,
} from "./content";
import { exercisesForLesson } from "./content/exercises";
import { buildLessonCards } from "./content/flashcards-build";
import { findLessonByText } from "./linking";
import { getMistakes } from "./mistakes";
import {
  getWrongAnswers,
  wrongAnswersForProfile,
} from "./wrongAnswers";

export const WEAK_KEY = "9rayti_weak_training_v1";
export const WEAK_EVENT = "9rayti:weak-changed";

export type WeakSource = "vault" | "checkpoint" | "flashcard" | "exercise";

export type WeakQuestion = {
  id: string;
  /** Stable key used to store the two-correct-answer streak. */
  key: string;
  source: WeakSource;
  subject: SubjectId;
  lessonSlug: string;
  prompt: string;
  correctAnswer: string;
  explanation: string;
  commonMistake?: string;
  options?: string[];
  userAnswer?: string;
  hint?: string;
  difficulty?: ExerciseDifficulty;
  lang: "ar" | "fr" | "en";
  /** Question ID in the Review Vault, when the item comes from it. */
  wrongId?: string;
};

export type WeakChapterGroup = {
  key: string;
  subject: SubjectId;
  lessonSlug: string;
  title: string;
  subjectTitle: string;
  emoji: string;
  mistakeCount: number;
  recentAt: string;
  masteredCount: number;
  priority: number;
  questions: WeakQuestion[];
};

export type WeakProgress = Record<
  string,
  { streak: number; mastered: boolean; updatedAt: string }
>;

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.،؟!?؛;:]+$/g, "")
    .trim();
}

export function loadWeakProgress(): WeakProgress {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(WEAK_KEY) || "{}");
    return parsed && typeof parsed === "object" ? (parsed as WeakProgress) : {};
  } catch {
    return {};
  }
}

function saveWeakProgress(progress: WeakProgress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(WEAK_KEY, JSON.stringify(progress));
    window.dispatchEvent(new CustomEvent(WEAK_EVENT));
  } catch {
    /* storage unavailable */
  }
}

/** Marks one weak item as mastered right away (used by Fix a Weak Spot). */
export function markWeakMastered(key: string): void {
  if (typeof window === "undefined") return;
  const progress = loadWeakProgress();
  saveWeakProgress({
    ...progress,
    [key]: {
      streak: Math.max(2, progress[key]?.streak ?? 0),
      mastered: true,
      updatedAt: new Date().toISOString(),
    },
  });
}

/** A correct answer twice in a row marks the item as mastered. */
export function recordWeakAnswer(
  key: string,
  correct: boolean
): { streak: number; mastered: boolean } {
  const progress = loadWeakProgress();
  const prev = progress[key] ?? { streak: 0, mastered: false, updatedAt: "" };
  const streak = correct ? prev.streak + 1 : 0;
  const mastered = correct ? streak >= 2 : false;
  const next = { streak, mastered, updatedAt: new Date().toISOString() };
  saveWeakProgress({ ...progress, [key]: next });
  return { streak, mastered };
}

function localizedLesson(lesson: Lesson, state: AppState): ReturnType<typeof getLocalizedLesson> {
  return getLocalizedLesson(lesson, {
    uiLang: state.lang,
    arabicOption: state.profile?.arabicOption,
    track: state.profile?.track,
  });
}

function localizedSubjectName(
  subject: SubjectId,
  lesson: Lesson,
  state: AppState
): string {
  const loc = localizedLesson(lesson, state);
  return pickFor(subject, getSubject(subject).name, loc.contentLang, state.profile?.track);
}

function languageOf(text: string, fallback: "ar" | "fr" | "en"): "ar" | "fr" | "en" {
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  return fallback;
}

function trackAliases(track: string | undefined): string[] {
  switch (track) {
    case "sm":
      return ["sm", "smA", "smB"];
    case "sciExp":
      return ["sciExp", "sm", "pc", "svt"];
    case "pc":
      return ["pc", "sciExp"];
    case "svt":
      return ["svt", "sciExp"];
    case "eco":
      return ["se", "sgc"];
    case "lettres":
      return ["lettres"];
    default:
      return track ? [track] : [];
  }
}

/**
 * Group all real mistakes (Review Vault + Carnet d'erreurs) by subject and
 * lessonSlug. Ranking uses the effective mistake count (mastered items reduce
 * priority) and, on ties, the most recent mistake date.
 */
export function rankWeakChapters(
  state: AppState,
  profile: Profile | null,
  opts?: { subject?: SubjectId | "all" }
): WeakChapterGroup[] {
  const lessons = lessonsFor(profile);
  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  const progress = loadWeakProgress();
  const groups = new Map<string, WeakChapterGroup>();
  const promptsByGroup = new Map<string, Set<string>>();

  const ensureGroup = (lesson: Lesson): WeakChapterGroup => {
    const key = `${lesson.subject}:${lesson.slug}`;
    let group = groups.get(key);
    if (!group) {
      const loc = localizedLesson(lesson, state);
      const subject = getSubject(lesson.subject);
      group = {
        key,
        subject: lesson.subject,
        lessonSlug: lesson.slug,
        title: loc.title,
        subjectTitle: localizedSubjectName(lesson.subject, lesson, state),
        emoji: subject.emoji,
        mistakeCount: 0,
        recentAt: "",
        masteredCount: 0,
        priority: 0,
        questions: [],
      };
      groups.set(key, group);
      promptsByGroup.set(key, new Set());
    }
    return group;
  };

  // 1. Review Vault entries (already scoped to the active level/track/language).
  for (const w of wrongAnswersForProfile(getWrongAnswers(), profile, state.lang)) {
    const lesson =
      (w.lessonSlug ? bySlug.get(w.lessonSlug) : undefined) ??
      findLessonByText(w.subject, w.questionText, profile);
    if (!lesson) continue;
    const group = ensureGroup(lesson);
    const prompts = promptsByGroup.get(group.key)!;
    const promptKey = normalizeText(w.questionText);
    const date = w.updatedAt || w.createdAt || "";
    group.mistakeCount += Math.max(1, w.wrongCount || 1);
    if (date > group.recentAt) group.recentAt = date;
    if (prompts.has(promptKey)) continue;
    prompts.add(promptKey);
    const fallbackLang = w.language === "AR" ? "ar" : "fr";
    group.questions.push({
      id: w.questionId,
      key: `${lesson.slug}:vault:${w.questionId}`,
      source: "vault",
      subject: lesson.subject,
      lessonSlug: lesson.slug,
      prompt: w.questionText,
      correctAnswer: w.correctAnswer,
      explanation: w.explanation || w.correctAnswer,
      commonMistake:
        w.userAnswer && w.userAnswer !== "—" && w.userAnswer !== "✗"
          ? w.userAnswer
          : undefined,
      options: w.options,
      userAnswer: w.userAnswer,
      lang: languageOf(w.questionText, fallbackLang),
      wrongId: w.questionId,
    });
  }

  // 2. Manual or exam mistakes from the Carnet d'erreurs (deduped by prompt).
  for (const m of getMistakes()) {
    const subject = m.subject as SubjectId;
    const lesson = findLessonByText(subject, `${m.chapter ?? ""} ${m.prompt}`, profile);
    if (!lesson) continue;
    const group = ensureGroup(lesson);
    const prompts = promptsByGroup.get(group.key)!;
    const promptKey = normalizeText(m.prompt);
    if (prompts.has(promptKey)) continue;
    prompts.add(promptKey);
    group.mistakeCount += 1;
    if (m.date > group.recentAt) group.recentAt = m.date;
    group.questions.push({
      id: m.id,
      key: `${lesson.slug}:mistake:${m.id}`,
      source: "vault",
      subject: lesson.subject,
      lessonSlug: lesson.slug,
      prompt: m.prompt,
      correctAnswer: m.solution,
      explanation: m.solution,
      commonMistake: m.note || m.chapter,
      lang: languageOf(m.prompt, lesson.subject === "en" ? "en" : "fr"),
    });
  }

  const list = Array.from(groups.values())
    .map((group) => {
      const masteredCount = group.questions.filter(
        (q) => progress[q.key]?.mastered
      ).length;
      return {
        ...group,
        masteredCount,
        priority: Math.max(0, group.mistakeCount - masteredCount * 0.5),
      };
    })
    .filter((group) => group.questions.length > 0)
    .filter((group) => !opts?.subject || opts.subject === "all" || group.subject === opts.subject)
    .sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      return b.recentAt.localeCompare(a.recentAt);
    });

  return list;
}

/**
 * Build a 5–8 question session for one weak chapter: the exact missed
 * questions first, then real checkpoints, flashcards and exercises from the
 * same lessonSlug.
 */
export function buildWeakSession(
  group: WeakChapterGroup,
  state: AppState
): WeakQuestion[] {
  const lesson = findLesson(group.lessonSlug);
  if (!lesson) return group.questions.slice(0, 8);

  const loc = localizedLesson(lesson, state);
  const contentLang = loc.contentLang;
  const exerciseLang: "ar" | "fr" | "en" =
    contentLang === "ar" ? "ar" : lesson.subject === "en" ? "en" : "fr";
  const seen = new Set<string>();

  const missed: WeakQuestion[] = [];
  for (const q of group.questions) {
    const k = normalizeText(q.prompt);
    if (seen.has(k)) continue;
    seen.add(k);
    missed.push(q);
  }

  const additional: WeakQuestion[] = [];

  // Checkpoints / quiz questions from the same lesson.
  const quiz = lessonQuiz(lesson, contentLang);
  quiz.forEach((q, index) => {
    const k = normalizeText(q.q);
    if (seen.has(k)) return;
    seen.add(k);
    additional.push({
      id: `checkpoint-${index}`,
      key: `${lesson.slug}:checkpoint:${index}`,
      source: "checkpoint",
      subject: lesson.subject,
      lessonSlug: lesson.slug,
      prompt: q.q,
      correctAnswer: q.options[q.answer] ?? "",
      explanation: q.explain,
      options: [...q.options],
      lang: languageOf(q.q, exerciseLang),
    });
  });

  // Flashcards generated from the same lesson.
  const cards = buildLessonCards(state.profile, state.lang).filter(
    (card) => card.slug === lesson.slug
  );
  cards.forEach((card) => {
    const k = normalizeText(card.q);
    if (seen.has(k)) return;
    seen.add(k);
    additional.push({
      id: `flash-${card.id}`,
      key: `${lesson.slug}:${card.id}`,
      source: "flashcard",
      subject: lesson.subject,
      lessonSlug: lesson.slug,
      prompt: card.q,
      correctAnswer: card.answer,
      explanation: card.explain,
      lang: card.lang,
    });
  });

  // Exercises from the same lesson (track-filtered, like LessonExercises).
  const aliases = new Set(trackAliases(state.profile?.track));
  const allExercises = exercisesForLesson(lesson.slug);
  const allowed = state.profile
    ? allExercises.filter((ex) => ex.filieres.some((f) => aliases.has(f)))
    : allExercises;
  const exercises = allowed.length >= 3 ? allowed : allExercises;
  exercises.forEach((ex) => {
    const title = contentLang === "ar" ? ex.title.ar || ex.title.fr : ex.title.fr || ex.title.ar;
    const statement =
      contentLang === "ar" ? ex.statement.ar || ex.statement.fr : ex.statement.fr || ex.statement.ar;
    const solution =
      contentLang === "ar" ? ex.solution.ar || ex.solution.fr : ex.solution.fr || ex.solution.ar;
    const hintList = (contentLang === "ar" ? ex.hints.ar : ex.hints.fr).filter(Boolean);
    const prompt = `${title}\n${statement}`;
    const k = normalizeText(prompt);
    if (seen.has(k)) return;
    seen.add(k);
    additional.push({
      id: `exercise-${ex.id}`,
      key: `${lesson.slug}:exercise:${ex.id}`,
      source: "exercise",
      subject: lesson.subject,
      lessonSlug: lesson.slug,
      prompt,
      correctAnswer: solution,
      explanation: solution,
      commonMistake: hintList[0],
      hint: hintList[0],
      difficulty: ex.difficulty,
      lang: exerciseLang,
    });
  });

  // Reserve two slots for additional practice when enough material exists.
  let session: WeakQuestion[];
  if (additional.length >= 2 && missed.length > 6) {
    session = [...missed.slice(0, 6), ...additional.slice(0, 2)];
  } else {
    session = [...missed];
    for (const item of additional) {
      if (session.length >= 8) break;
      session.push(item);
    }
  }

  return session.slice(0, 8);
}

/** Checkpoint history key used by other modules when they need a lightweight count. */
export function weakMistakePromptsFor(
  state: AppState,
  profile: Profile | null,
  subject: SubjectId
): string[] {
  const group = rankWeakChapters(state, profile, { subject })[0];
  return group ? group.questions.map((q) => q.prompt) : [];
}

/** UI language helper for callers that need the locale key type. */
export function weakLangKey(lang: Lang): "ar" | "fr" {
  return lang === "ar" ? "ar" : "fr";
}
