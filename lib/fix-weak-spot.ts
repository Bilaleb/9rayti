import type { Lang, Lesson, Profile, Question, SubjectId } from "./types";
import {
  ALL_LESSONS,
  findLesson,
  getLocalizedLesson,
  getSubject,
  lessonQuiz,
  lessonsFor,
} from "./content";
import { findLessonByText } from "./linking";

/** Everything the guided recovery view needs to rebuild one mistake. */
export type FixInput = {
  lessonSlug?: string;
  subject?: SubjectId;
  /** Index of the original question in the lesson quiz bank, when known. */
  questionIndex?: number;
  questionText: string;
  correctAnswer?: string;
  userAnswer?: string;
  options?: string[];
  explanation?: string;
  /** Review-vault question id, used to mark the mistake as mastered. */
  questionId?: string;
  /** Weak-training progress key, used to mark the item as mastered. */
  weakKey?: string;
};

export type FixStep = 1 | 2 | 3;

export type FixState = {
  step: FixStep;
  drillSelected: number | null;
  drillCorrect: boolean | null;
  retrySelected: number | null;
  retryCorrect: boolean | null;
  retryAttempts: number;
  resolved: boolean;
};

export type FixAction =
  | { type: "to-drill" }
  | { type: "answer-drill"; index: number; correct: boolean }
  | { type: "to-retry" }
  | { type: "answer-retry"; index: number; correct: boolean }
  | { type: "self-retry"; correct: boolean }
  | { type: "reset" };

export function initialFixState(): FixState {
  return {
    step: 1,
    drillSelected: null,
    drillCorrect: null,
    retrySelected: null,
    retryCorrect: null,
    retryAttempts: 0,
    resolved: false,
  };
}

/**
 * Pure 3-step state machine:
 *  1 read the exact fix → 2 one targeted drill → 3 retry the original.
 * The weak spot is resolved only when the original question is answered right.
 */
export function fixReducer(state: FixState, action: FixAction): FixState {
  switch (action.type) {
    case "to-drill":
      if (state.step !== 1) return state;
      return { ...state, step: 2 };
    case "to-retry":
      if (state.step === 3) return state;
      // From step 2, the drill must be answered first. From step 1 the view
      // only offers this when no drill question exists.
      if (state.step === 2 && state.drillCorrect === null) return state;
      return { ...state, step: 3 };
    case "answer-drill":
      if (state.step !== 2) return state;
      return {
        ...state,
        drillSelected: action.index,
        drillCorrect: action.correct,
      };
    case "answer-retry":
      if (state.step !== 3) return state;
      if (action.correct) {
        return {
          ...state,
          retrySelected: action.index,
          retryCorrect: true,
          resolved: true,
        };
      }
      return {
        ...state,
        retrySelected: action.index,
        retryCorrect: false,
        retryAttempts: state.retryAttempts + 1,
      };
    case "self-retry":
      if (state.step !== 3) return state;
      if (action.correct) {
        return { ...state, retryCorrect: true, resolved: true };
      }
      return {
        ...state,
        retryCorrect: false,
        retryAttempts: state.retryAttempts + 1,
      };
    case "reset":
      return initialFixState();
    default:
      return state;
  }
}

/** Builds a shareable URL for the guided fix flow. */
export function fixHref(input: FixInput): string {
  const params = new URLSearchParams();
  if (input.lessonSlug) params.set("lesson", input.lessonSlug);
  if (input.subject) params.set("subject", input.subject);
  if (typeof input.questionIndex === "number") params.set("qi", String(input.questionIndex));
  if (input.questionText) params.set("q", input.questionText.slice(0, 700));
  if (input.correctAnswer) params.set("ca", input.correctAnswer.slice(0, 300));
  if (input.userAnswer) params.set("ua", input.userAnswer.slice(0, 300));
  if (input.options && input.options.length > 0) {
    params.set("opts", JSON.stringify(input.options.map((o) => o.slice(0, 200))));
  }
  if (input.explanation) params.set("ex", input.explanation.slice(0, 700));
  if (input.questionId) params.set("id", input.questionId);
  if (input.weakKey) params.set("wk", input.weakKey);
  return `/fix?${params.toString()}`;
}

function firstValue(value: string | string[] | null | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value ?? undefined;
}

/** Reads the query string produced by fixHref. Never throws on bad input. */
export function parseFixParams(search: string): FixInput {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const input: FixInput = { questionText: params.get("q") ?? "" };
  const lesson = params.get("lesson");
  if (lesson) input.lessonSlug = lesson;
  const subject = params.get("subject");
  if (subject) input.subject = subject as SubjectId;
  const qi = params.get("qi");
  if (qi !== null && /^\d+$/.test(qi)) input.questionIndex = Number(qi);
  const ca = params.get("ca");
  if (ca) input.correctAnswer = ca;
  const ua = params.get("ua");
  if (ua) input.userAnswer = ua;
  const ex = params.get("ex");
  if (ex) input.explanation = ex;
  const id = params.get("id");
  if (id) input.questionId = id;
  const wk = params.get("wk");
  if (wk) input.weakKey = wk;
  const opts = params.get("opts");
  if (opts) {
    try {
      const parsed = JSON.parse(opts);
      if (Array.isArray(parsed) && parsed.every((o) => typeof o === "string")) {
        input.options = parsed;
      }
    } catch {
      /* malformed options are ignored; the view falls back to self-check */
    }
  }
  return input;
}

export type FicheSection = { heading: string; body: string };

function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\$/g, "")
    .trim();
}

/**
 * Splits a fiche into its bullet/paragraph blocks so one exact fix can be
 * highlighted. Works for French and Arabic fiches.
 */
export function splitFicheSections(markdown: string): FicheSection[] {
  const lines = markdown
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const sections: FicheSection[] = [];
  for (const line of lines) {
    const bullet = line.replace(/^[-*•]\s+/, "");
    const isHeading = /^#{1,4}\s+/.test(line);
    const body = isHeading ? line.replace(/^#{1,4}\s+/, "") : bullet;
    if (!body) continue;
    const boldMatch = body.match(/^\*\*(.+?)\*\*\s*[:\-–—]?\s*(.*)$/s);
    let heading = "";
    if (boldMatch) {
      heading = boldMatch[1].replace(/[:\-–—]\s*$/, "").trim();
    } else {
      const plain = stripMarkdown(body);
      heading = plain.split(/[.:：،؛]/)[0]?.trim() ?? "";
    }
    if (heading.length > 70) heading = heading.slice(0, 67).trimEnd() + "…";
    sections.push({ heading: heading || stripMarkdown(body).slice(0, 60), body });
  }
  return sections;
}

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "that", "this", "from", "what", "which", "when",
  "dans", "pour", "avec", "cette", "quel", "quelle", "est", "les", "des", "une",
  "sur", "par", "que", "qui", "pas", "plus", "son", "ses", "aux", "est", "sont",
]);

function tokens(text: string): string[] {
  const lower = text.toLowerCase();
  const words = lower.match(/[\p{L}\p{N}]+/gu) ?? [];
  return words.filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

function overlapScore(sourceTokens: string[], candidate: string): number {
  if (sourceTokens.length === 0) return 0;
  const candidateTokens = new Set(tokens(candidate));
  let score = 0;
  for (const token of sourceTokens) {
    if (candidateTokens.has(token)) score += 1;
  }
  return score;
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

export type FixOriginal = {
  q: string;
  options: string[] | null;
  answer: number | null;
  correctAnswer: string;
  explanation: string;
  userAnswer?: string;
};

export type FixPlan = {
  lesson: Lesson | null;
  lessonSlug: string | null;
  lessonTitle: string;
  subject: SubjectId;
  contentLang: Lang;
  dir: "ltr" | "rtl";
  verified: boolean;
  sourceLabel?: string;
  section: { heading: string; body: string; kind: "section" | "summary" | "explanation" };
  drill: { question: Question; index: number } | null;
  original: FixOriginal;
  weakKey?: string;
  questionId?: string;
};

function resolveLesson(
  input: FixInput,
  profile: Profile | null,
  subject: SubjectId
): Lesson | null {
  if (input.lessonSlug) {
    const bySlug = findLesson(input.lessonSlug);
    if (bySlug) return bySlug;
  }
  if (subject) {
    const byText = findLessonByText(
      subject,
      `${input.questionText} ${input.explanation ?? ""}`,
      profile
    );
    if (byText) return byText;
    const pool = lessonsFor(profile).filter((l) => l.subject === subject);
    if (pool.length > 0) return pool[0];
    const global = ALL_LESSONS.find((l) => l.subject === subject);
    if (global) return global;
  }
  return null;
}

/** Chooses the drill + original question and picks the best matching fiche block. */
export function planFix(
  input: FixInput,
  opts: { profile: Profile | null; lang: Lang }
): FixPlan {
  const { profile, lang } = opts;
  const directLesson = input.lessonSlug ? findLesson(input.lessonSlug) ?? null : null;
  const subjectGuess = input.subject ?? directLesson?.subject ?? null;
  const subject = subjectGuess ?? "math";
  const lesson = subjectGuess ? resolveLesson(input, profile, subjectGuess) : null;
  const loc = lesson
    ? getLocalizedLesson(lesson, {
        uiLang: lang,
        arabicOption: profile?.arabicOption,
        track: profile?.track,
      })
    : { contentLang: lang, dir: lang === "ar" ? ("rtl" as const) : ("ltr" as const), title: "" };
  const contentLang = loc.contentLang;
  const dir: "ltr" | "rtl" =
    subject === "en" ? "ltr" : contentLang === "ar" ? "rtl" : "ltr";
  const quiz = lesson ? lessonQuiz(lesson, contentLang) : [];
  const wanted = normalizeText(input.questionText);

  // 1. Resolve the original question.
  let originalQuestion: Question | null = null;
  if (
    typeof input.questionIndex === "number" &&
    input.questionIndex >= 0 &&
    input.questionIndex < quiz.length
  ) {
    const candidate = quiz[input.questionIndex];
    if (!wanted || normalizeText(candidate.q) === wanted || !input.options) {
      originalQuestion = candidate;
    }
  }
  if (!originalQuestion && wanted) {
    originalQuestion =
      quiz.find((q) => normalizeText(q.q) === wanted) ??
      (input.options && typeof input.options.length === "number"
        ? {
            q: input.questionText,
            options: input.options,
            answer: input.options.findIndex(
              (o) => normalizeText(o) === normalizeText(input.correctAnswer ?? "")
            ),
            explain: input.explanation ?? input.correctAnswer ?? "",
          }
        : null);
  }
  if (!originalQuestion && quiz.length > 0 && !input.questionText) {
    originalQuestion = quiz[0];
  }

  const original: FixOriginal = originalQuestion
    ? {
        q: originalQuestion.q,
        options: originalQuestion.options.length >= 2 ? [...originalQuestion.options] : null,
        answer: originalQuestion.answer,
        correctAnswer: originalQuestion.options[originalQuestion.answer] ?? input.correctAnswer ?? "",
        explanation: originalQuestion.explain || input.explanation || "",
        userAnswer: input.userAnswer,
      }
    : {
        q: input.questionText,
        options: input.options && input.options.length >= 2 ? [...input.options] : null,
        answer:
          input.options && input.options.length >= 2
            ? input.options.findIndex(
                (o) => normalizeText(o) === normalizeText(input.correctAnswer ?? "")
              )
            : null,
        correctAnswer: input.correctAnswer ?? "",
        explanation: input.explanation || input.correctAnswer || "",
        userAnswer: input.userAnswer,
      };

  // 2. Pick the exact fiche block (zero dead links: fall back to summary/explanation).
  const ficheText = lesson
    ? contentLang === "ar"
      ? lesson.fiche?.ar ?? lesson.fiche?.fr ?? ""
      : lesson.fiche?.fr ?? lesson.fiche?.ar ?? ""
    : "";
  const sections = splitFicheSections(ficheText);
  const queryText = `${input.questionText} ${input.correctAnswer ?? ""} ${
    input.explanation ?? ""
  } ${original.explanation}`;
  const queryTokens = tokens(queryText);
  let section: FixPlan["section"];
  if (sections.length > 0) {
    let best = sections[0];
    let bestScore = 0;
    for (const candidate of sections) {
      const score = overlapScore(queryTokens, `${candidate.heading} ${candidate.body}`);
      if (score > bestScore) {
        best = candidate;
        bestScore = score;
      }
    }
    section = {
      heading: best.heading || (contentLang === "ar" ? "ملخص" : "Fiche"),
      body: best.body,
      kind: "section",
    };
  } else if (lesson) {
    const summary = contentLang === "ar" ? lesson.summary.ar : lesson.summary.fr;
    section = {
      heading: loc.title,
      body: summary,
      kind: "summary",
    };
  } else {
    section = {
      heading: contentLang === "ar" ? "الفكرة الأساسية" : "Idée clé",
      body:
        original.explanation ||
        original.correctAnswer ||
        (contentLang === "ar" ? "راجع الدرس ثم أعد المحاولة." : "Relis la leçon puis réessaie."),
      kind: "explanation",
    };
  }

  // 3. One targeted drill: another real question on the same concept.
  let drill: FixPlan["drill"] = null;
  if (quiz.length > 0) {
    const originalText = normalizeText(original.q);
    let bestIndex = -1;
    let bestScore = -1;
    quiz.forEach((q, index) => {
      if (normalizeText(q.q) === originalText) return;
      if (typeof input.questionIndex === "number" && index === input.questionIndex) return;
      const score = overlapScore(queryTokens, `${q.q} ${q.explain}`);
      if (score > bestScore) {
        bestScore = score;
        bestIndex = index;
      }
    });
    if (bestIndex >= 0) {
      drill = { question: quiz[bestIndex], index: bestIndex };
    }
  }

  return {
    lesson,
    lessonSlug: lesson?.slug ?? input.lessonSlug ?? null,
    lessonTitle: lesson
      ? pickTitle(lesson, contentLang, profile)
      : getSubject(subject)?.name[contentLang] ?? "",
    subject,
    contentLang,
    dir,
    verified: lesson?.verified === true,
    sourceLabel: lesson?.sourceLabel,
    section,
    drill,
    original,
    weakKey: input.weakKey,
    questionId: input.questionId,
  };
}

function pickTitle(lesson: Lesson, contentLang: Lang, profile: Profile | null): string {
  const loc = getLocalizedLesson(lesson, {
    uiLang: contentLang,
    arabicOption: profile?.arabicOption,
    track: profile?.track,
  });
  return loc.title || lesson.title[contentLang] || lesson.title.fr;
}
