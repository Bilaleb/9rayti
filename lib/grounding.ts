import type { Lang, Lesson, Profile, SubjectId } from "./types";
import { getLocalizedLesson, lessonsFor } from "./content";

export type GroundingSource = {
  lessonSlug: string;
  subject: SubjectId;
  title: string;
  snippet: string;
  lang: "fr" | "ar" | "en";
  score: number;
};

const STOPWORDS = new Set([
  "les", "des", "une", "dans", "pour", "avec", "sur", "par", "est", "sont", "que",
  "qui", "quoi", "comment", "pourquoi", "mon", "mes", "ton", "tes", "son", "ses",
  "cette", "cet", "aux", "pas", "plus", "mais", "donc", "alors", "comme", "tout",
  "tous", "toute", "toutes", "fait", "faire", "peux", "peut", "suis", "es", "etre",
  "avoir", "ai", "as", "a", "au", "en", "du", "de", "la", "le", "un", "et", "ou",
  "je", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles", "me", "te", "se",
  "ce", "ces", "mon", "ma", "mes", "explique", "expliquer", "exercice", "question",
  "في", "من", "على", "إلى", "عن", "مع", "هذا", "هذه", "ذلك", "التي", "الذي",
  "ما", "ماذا", "كيف", "لماذا", "هل", "هو", "هي", "أنا", "أنت", "نحن", "هم",
  "درس", "اشرح", "لي", "وضح", "تمرين", "سؤال", "الجواب", "جواب", "حل", "الحل",
  "من فضلك", "لو سمحت", "و", "أو", "ثم", "لكن", "لأن", "حتى", "قد", "كان",
]);

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u0623\u0625\u0622]/g, "\u0627")
    .replace(/\u0649/g, "\u064a")
    .replace(/\u0629/g, "\u0647")
    .replace(/[\u064b-\u065f\u0670]/g, "");
}

function tokens(value: string): string[] {
  return normalize(value)
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 2 && !STOPWORDS.has(word));
}

function containsAny(haystack: string, words: string[]): boolean {
  return words.some((word) => haystack.includes(word));
}

function lessonBody(lesson: Lesson, contentLang: "fr" | "ar"): string {
  const pieces: string[] = [];
  for (const chunk of lesson.chunks) {
    if (contentLang === "ar") pieces.push(chunk.ar?.body ?? chunk.body);
    else pieces.push(chunk.body);
  }
  if (lesson.fiche) pieces.push(contentLang === "ar" ? lesson.fiche.ar : lesson.fiche.fr);
  return pieces.join("\n");
}

/**
 * Find the app lessons that are most relevant to a student question. Pure
 * keyword scoring on real lesson titles, summaries and bodies; no AI calls.
 */
export function findGroundingSources(
  query: string,
  profile: Profile | null,
  uiLang: Lang,
  subject?: SubjectId | null,
  limit = 3
): GroundingSource[] {
  const queryTokens = tokens(query);
  if (queryTokens.length === 0) return [];
  const candidates = lessonsFor(profile).filter(
    (lesson) => !subject || lesson.subject === subject
  );
  const results: GroundingSource[] = [];

  for (const lesson of candidates) {
    const loc = getLocalizedLesson(lesson, {
      uiLang,
      arabicOption: profile?.arabicOption,
      track: profile?.track,
    });
    const title = normalize(loc.title);
    const summary = normalize(loc.summary);
    const body = normalize(lessonBody(lesson, loc.contentLang));

    let score = 0;
    for (const token of queryTokens) {
      if (title.includes(token)) score += 6;
      if (summary.includes(token)) score += 3;
      if (body.includes(token)) score += 1;
    }
    // A direct phrase match is a strong signal.
    const phrase = normalize(query).trim();
    if (phrase.length >= 6 && (title.includes(phrase) || summary.includes(phrase))) {
      score += 8;
    }
    if (score <= 0) continue;

    const rawBody = lessonBody(lesson, loc.contentLang);
    const sentences = rawBody
      .split(/\n+|(?<=[.!؟?])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const bestSentence =
      sentences.find((sentence) => containsAny(normalize(sentence), queryTokens)) ??
      sentences[0] ??
      loc.summary;
    const snippet = bestSentence.slice(0, 320);

    results.push({
      lessonSlug: lesson.slug,
      subject: lesson.subject,
      title: loc.title,
      snippet,
      lang:
        loc.contentLang === "ar"
          ? "ar"
          : lesson.subject === "en"
            ? "en"
            : "fr",
      score,
    });
  }

  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}

/** Text line injected in the 9ray AI system prompt with verified sources. */
export function groundingContext(sources: GroundingSource[]): string {
  if (sources.length === 0) return "";
  return sources
    .map(
      (source, index) =>
        `[Source ${index + 1}] ${source.title} (lessonSlug: ${source.lessonSlug}) : ${source.snippet}`
    )
    .join("\n");
}
