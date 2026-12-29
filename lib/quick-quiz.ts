import type { Lang, Lesson, SubjectId } from "./types";
import { ALL_LESSONS, lessonQuiz } from "./content";

export type QuickQuizItem = {
  id: string;
  lessonSlug: string;
  subject: SubjectId;
  /** Index inside that lesson's quiz bank (used by the fix flow). */
  questionIndex: number;
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

function validQuestion(raw: {
  q?: string;
  options?: string[];
  answer?: number;
  explain?: string;
} | undefined): raw is { q: string; options: string[]; answer: number; explain: string } {
  if (!raw || typeof raw.q !== "string" || !raw.q.trim()) return false;
  if (!Array.isArray(raw.options) || raw.options.length < 2) return false;
  if (raw.options.some((o) => typeof o !== "string" || !o.trim())) return false;
  if (
    typeof raw.answer !== "number" ||
    raw.answer < 0 ||
    raw.answer >= raw.options.length
  ) {
    return false;
  }
  return true;
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

/**
 * Picks real quiz-bank questions for the end-of-fiche quick quiz.
 * It starts with the lesson's own quiz, then fills from the same subject's
 * verified quiz banks. It never invents or pads placeholder questions.
 */
export function selectQuickQuiz(
  lesson: Lesson,
  lang: Lang,
  count = 3,
  pool: Lesson[] = ALL_LESSONS
): QuickQuizItem[] {
  const out: QuickQuizItem[] = [];
  const seen = new Set<string>();

  const addFrom = (source: Lesson) => {
    const quiz = lessonQuiz(source, lang);
    quiz.forEach((q, index) => {
      if (out.length >= count) return;
      if (!validQuestion(q)) return;
      const key = normalize(q.q);
      if (seen.has(key)) return;
      seen.add(key);
      out.push({
        id: `${source.slug}:q${index}`,
        lessonSlug: source.slug,
        subject: source.subject,
        questionIndex: index,
        q: q.q,
        options: [...q.options],
        answer: q.answer,
        explain: q.explain || q.options[q.answer],
      });
    });
  };

  addFrom(lesson);
  if (out.length < count) {
    const sameSubject = pool.filter(
      (l) => l.subject === lesson.subject && l.slug !== lesson.slug
    );
    for (const candidate of sameSubject) {
      if (out.length >= count) break;
      addFrom(candidate);
    }
  }
  return out.slice(0, count);
}
