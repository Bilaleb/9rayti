import type { Lang, Lesson, SubjectId } from "./types";
import { getLocalizedLesson, isArabicSubject } from "./content/subjects";

/** Versioned localStorage key for guided-mode completed steps. */
export const GUIDED_KEY = "9rayti_guided_v1";
export const GUIDED_EVENT = "9rayti:guided-changed";

export type GuidedStep = {
  index: number;
  stepTitle: string;
  explanation: string;
  example: string;
  keyFormulaOrRule?: string;
  dir: "ltr" | "rtl";
};

export type GuidedProgress = Record<string, number[]>;

export type GuidedOptions = {
  contentLang?: Lang;
  arabicOption?: boolean | null;
  track?: string | null;
};

const ARABIC_RE = /[\u0600-\u06FF]/;

function dirOf(text: string): "ltr" | "rtl" {
  return ARABIC_RE.test(text) ? "rtl" : "ltr";
}

function readStore(): GuidedProgress {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(GUIDED_KEY) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: GuidedProgress = {};
    for (const [slug, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!Array.isArray(value)) continue;
      const steps = Array.from(
        new Set(
          value
            .map((n) => Number(n))
            .filter((n) => Number.isInteger(n) && n >= 0 && n < 20)
        )
      ).sort((a, b) => a - b);
      if (steps.length > 0) out[slug] = steps;
    }
    return out;
  } catch {
    return {};
  }
}

function persist(progress: GuidedProgress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(GUIDED_KEY, JSON.stringify(progress));
    window.dispatchEvent(new CustomEvent(GUIDED_EVENT));
  } catch {
    /* storage unavailable */
  }
}

export function loadGuidedProgress(): GuidedProgress {
  return readStore();
}

export function getCompletedSteps(lessonSlug: string): number[] {
  return readStore()[lessonSlug] ?? [];
}

export function saveCompletedSteps(lessonSlug: string, steps: number[]): number[] {
  const store = readStore();
  const clean = Array.from(
    new Set(steps.filter((n) => Number.isInteger(n) && n >= 0 && n < 20))
  ).sort((a, b) => a - b);
  if (clean.length === 0) delete store[lessonSlug];
  else store[lessonSlug] = clean;
  persist(store);
  return clean;
}

export function markGuidedStepDone(lessonSlug: string, stepIndex: number): number[] {
  const current = getCompletedSteps(lessonSlug);
  if (current.includes(stepIndex)) return current;
  return saveCompletedSteps(lessonSlug, [...current, stepIndex]);
}

export function clearGuidedProgress(lessonSlug: string): number[] {
  return saveCompletedSteps(lessonSlug, []);
}

// ---------------------------------------------------------------------------
// Step generation
// ---------------------------------------------------------------------------

type Labels = {
  example: string;
  keyRule: string;
  summary: string;
  keyPoint: string;
  guidedExample: string;
};

function labelsFor(lesson: Lesson, contentLang: Lang, dir: "ltr" | "rtl"): Labels {
  if (lesson.subject === "en") {
    return {
      example: "Example",
      keyRule: "Remember",
      summary: "Summary",
      keyPoint: "Key point",
      guidedExample: "Guided example",
    };
  }
  if (contentLang === "ar" || dir === "rtl") {
    return {
      example: "مثال",
      keyRule: "خلاصة",
      summary: "ملخص",
      keyPoint: "الفكرة الأساسية",
      guidedExample: "مثال موجه",
    };
  }
  return {
    example: "Exemple",
    keyRule: "À retenir",
    summary: "Résumé",
    keyPoint: "Idée clé",
    guidedExample: "Exemple guidé",
  };
}

const MAX_STEPS = 5;
const MIN_STEPS = 3;

/** Extract the first math span(s) from a text, preserving escaped LaTeX. */
export function extractFormula(text: string): string | undefined {
  if (!text) return undefined;
  const display = text.match(/\$\$([\s\S]+?)\$\$/);
  if (display && display[1].trim()) return `$$${display[1].trim()}$$`;
  const inline = Array.from(text.matchAll(/\$([^$\n]+)\$/g))
    .map((m) => m[1].trim())
    .filter(Boolean);
  if (inline.length === 0) return undefined;
  const chosen = inline.slice(0, 2);
  return chosen.map((f) => `$${f}$`).join(" ");
}

/** Pick a concrete example sentence from a text, keeping the lesson language. */
function pickExampleSentence(text: string): string | undefined {
  if (!text) return undefined;
  const cleaned = text.replace(/\r/g, "").trim();
  // Split on sentence ends that are not inside math ($...$) or numbers (0,5).
  const sentences: string[] = [];
  let buffer = "";
  let inMath = false;
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === "$") inMath = !inMath;
    buffer += ch;
    if (!inMath && /[\n]/.test(ch)) {
      if (buffer.trim()) sentences.push(buffer.trim());
      buffer = "";
      continue;
    }
    if (!inMath && /[.!؟?؛;]/.test(ch)) {
      const next = cleaned[i + 1];
      if (next === undefined || /\s/.test(next)) {
        if (buffer.trim()) sentences.push(buffer.trim());
        buffer = "";
      }
    }
  }
  if (buffer.trim()) sentences.push(buffer.trim());

  const exampleRe = /(exemple|ex\s*:|par exemple|application|مثال|مثلاً|مثلا|تطبيق|نموذج)/i;
  const found = sentences.find((s) => exampleRe.test(s));
  if (found) return found.slice(0, 420);
  return undefined;
}

function firstLine(text: string, max = 220): string {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trim()}…`;
}

/**
 * Build 3–5 bite-sized guided steps for any lesson.
 * Uses the existing chunks when available, then adds structured fallback
 * steps so every lesson (1ère Bac, 2ème Bac, Bac Libre, FR and AR) works.
 */
export function buildGuidedSteps(lesson: Lesson, opts: GuidedOptions = {}): GuidedStep[] {
  const uiLang: Lang = opts.contentLang ?? "fr";
  const loc = getLocalizedLesson(lesson, {
    uiLang,
    arabicOption: opts.arabicOption,
    track: opts.track,
  });
  const contentLang = loc.contentLang;
  const arabicOnly = isArabicSubject(lesson.subject as SubjectId);
  const useArChunks = contentLang === "ar" && !arabicOnly;
  const steps: GuidedStep[] = [];

  const chunkSteps = lesson.chunks.slice(0, MAX_STEPS);
  for (const chunk of chunkSteps) {
    const title =
      useArChunks && chunk.ar?.title ? chunk.ar.title : chunk.title;
    const body = useArChunks && chunk.ar?.body ? chunk.ar.body : chunk.body;
    const checkpoint =
      useArChunks && chunk.ar?.checkpoint ? chunk.ar.checkpoint : chunk.checkpoint;
    const text = `${title}\n${body}`;
    const dir = dirOf(text);
    const labels = labelsFor(lesson, contentLang, dir);

    const formula = extractFormula(body);
    const exampleFromBody = pickExampleSentence(body);
    const example = exampleFromBody
      ? exampleFromBody
      : checkpoint?.explain?.trim()
        ? checkpoint.explain.trim()
        : firstLine(body, 320);

    const keyFormulaOrRule = formula
      ? formula
      : checkpoint?.explain?.trim()
        ? `${labels.keyRule} : ${checkpoint.explain.trim()}`
        : undefined;

    steps.push({
      index: steps.length,
      stepTitle: firstLine(title, 90) || loc.title,
      explanation: body.trim() || loc.summary,
      example: example || loc.summary,
      keyFormulaOrRule,
      dir,
    });
  }

  // Structured fallbacks when the lesson has fewer than 3 chunks.
  if (steps.length < MIN_STEPS) {
    const summaryText = loc.summary?.trim() || "";
    const dir = dirOf(summaryText);
    const labels = labelsFor(lesson, contentLang, dir);
    const ficheText = lesson.fiche
      ? (contentLang === "ar" && !arabicOnly ? lesson.fiche.ar || lesson.fiche.fr : lesson.fiche.fr || lesson.fiche.ar)
      : "";
    const firstQuiz =
      contentLang === "ar" && !arabicOnly
        ? lesson.extraAr?.[0] ?? lesson.extra?.[0]
        : lesson.extra?.[0];

    const fallbackCandidates: GuidedStep[] = [
      {
        index: 0,
        stepTitle: labels.summary,
        explanation: summaryText || steps[0]?.explanation || loc.title,
        example: firstLine(ficheText || steps[0]?.example || summaryText, 360) || loc.title,
        keyFormulaOrRule: extractFormula(ficheText || summaryText),
        dir,
      },
      {
        index: 0,
        stepTitle: labels.keyPoint,
        explanation: firstLine(ficheText || summaryText || loc.title, 480) || loc.title,
        example: firstLine(steps[0]?.example || firstQuiz?.q || "", 320) || loc.title,
        keyFormulaOrRule: extractFormula(ficheText) ?? extractFormula(summaryText),
        dir,
      },
      {
        index: 0,
        stepTitle: labels.guidedExample,
        explanation: firstQuiz?.explain?.trim() || firstLine(ficheText || summaryText, 360) || loc.title,
        example: firstQuiz?.q?.trim() ? firstLine(firstQuiz.q, 300) : loc.title,
        keyFormulaOrRule: extractFormula(firstQuiz?.explain || ""),
        dir,
      },
    ];

    for (const candidate of fallbackCandidates) {
      if (steps.length >= MIN_STEPS) break;
      const duplicate = steps.some(
        (s) => s.explanation.trim() === candidate.explanation.trim() && s.stepTitle === candidate.stepTitle
      );
      if (!duplicate) steps.push({ ...candidate, index: steps.length });
    }
  }

  // Absolute safety: always return between 3 and 5 non-empty steps.
  while (steps.length < MIN_STEPS) {
    const dir = dirOf(loc.title);
    const labels = labelsFor(lesson, contentLang, dir);
    steps.push({
      index: steps.length,
      stepTitle: `${labels.keyPoint} ${steps.length + 1}`,
      explanation: loc.summary || loc.title,
      example: firstLine(loc.summary || loc.title, 300),
      keyFormulaOrRule: undefined,
      dir,
    });
  }

  return steps.slice(0, MAX_STEPS).map((step, i) => ({ ...step, index: i }));
}
