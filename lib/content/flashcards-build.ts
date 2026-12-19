import type { Lang, Localized, Profile, SubjectId } from "../types";
import { canUseArabicOption } from "../types";
import { deckCardsFor, isArabicSubject, lessonsFor } from "./index";
import type { EngineCard } from "./flashcards-engine";
import { hasBadUnicode } from "./flashcards-engine";
import { isBadConclusion, isUsableFlashcardQuestion } from "./flashcards-quality";
import { getTextDir, type TextDir } from "../flashcardText";

export type { EngineCard } from "./flashcards-engine";

/** Content language of a card, independent from the UI language. */
export function cardContentLang(subject: SubjectId, profile?: Profile | null): "ar" | "fr" | "en" {
  if (subject === "en") return "en";
  if (isArabicSubject(subject)) return "ar";
  // French subject, Économie, Gestion/Comptabilité, SI and BIOF sciences
  // without خيار عربي are always rendered in French (LTR).
  if (subject === "math" || subject === "pc" || subject === "svt") {
    return !!profile?.arabicOption && canUseArabicOption(profile.track) ? "ar" : "fr";
  }
  return "fr";
}

export function cardDir(lang: "ar" | "fr" | "en"): TextDir {
  return getTextDir("", lang);
}

function localizedFor(lang: "ar" | "fr" | "en", value: Localized): string {
  if (lang === "ar") return value.ar || value.fr;
  return value.fr || value.ar;
}

/** Cards generated from the lesson checkpoints of the active programme. */
export function buildLessonCards(profile: Profile | null, uiLang: Lang = "fr"): EngineCard[] {
  const out: EngineCard[] = [];
  for (const lesson of lessonsFor(profile)) {
    const lang = cardContentLang(lesson.subject, profile);
    const arabicOnly = isArabicSubject(lesson.subject);
    const push = (key: string, question: (typeof lesson.chunks)[number]["checkpoint"]) => {
      if (!isUsableFlashcardQuestion(question)) return;
      const answer = question.options[question.answer];
      if (!answer || hasBadUnicode(answer)) return;
      out.push({
        id: `lesson:${lesson.slug}:${key}`,
        slug: lesson.slug,
        subject: lesson.subject,
        lang,
        q: question.q,
        answer,
        explain: question.explain,
        rawOptions: [...question.options],
        answerIndex: question.answer,
        levels: lesson.levels,
        tracks: lesson.tracks,
      });
    };

    lesson.chunks.forEach((chunk, index) => {
      if (lang === "ar") {
        const checkpoint = chunk.ar?.checkpoint ?? (arabicOnly ? chunk.checkpoint : undefined);
        if (checkpoint) push(`c${index}`, checkpoint);
      } else {
        push(`c${index}`, chunk.checkpoint);
      }
    });

    if (lang === "ar") {
      if (arabicOnly) {
        (lesson.extra || []).forEach((question, index) => push(`e${index}`, question));
      } else {
        (lesson.extraAr || []).forEach((question, index) => push(`a${index}`, question));
      }
    } else {
      (lesson.extra || []).forEach((question, index) => push(`e${index}`, question));
    }
  }
  // uiLang is intentionally unused: UI language switching must not flip card content.
  void uiLang;
  return out;
}

/** Curated deck cards, localized by content language instead of UI language. */
export function buildDeckCards(profile: Profile | null): EngineCard[] {
  const out: EngineCard[] = [];
  const allowedSubjects = profile ? new Set(lessonsFor(profile).map((lesson) => lesson.subject)) : null;
  for (const card of deckCardsFor(profile)) {
    if (allowedSubjects && !allowedSubjects.has(card.subject)) continue;
    const lang = cardContentLang(card.subject, profile);
    const q = localizedFor(lang, card.q);
    const answer = localizedFor(lang, card.answer);
    const explain = localizedFor(lang, card.explain);
    if (!q?.trim() || !answer?.trim() || !explain?.trim()) continue;
    if (hasBadUnicode(q, answer, explain)) continue;
    if (isBadConclusion(explain, answer)) continue;
    out.push({
      id: `deck:${card.id}`,
      slug: "",
      subject: card.subject,
      lang,
      q,
      answer,
      explain,
      levels: card.levels,
    });
  }
  return out;
}

/** All built-in flashcards for a profile. */
export function buildStudyCards(profile: Profile | null, uiLang: Lang = "fr"): EngineCard[] {
  return [...buildLessonCards(profile, uiLang), ...buildDeckCards(profile)];
}

/** Convert a student's custom card into the same engine card shape. */
export function customToEngineCard(
  card: { id: string; subject: SubjectId; q: string; answer: string; explain: string },
  profile?: Profile | null
): EngineCard {
  const arabic = /[\u0600-\u06FF]/.test(`${card.q} ${card.answer}`);
  const lang = arabic ? "ar" : cardContentLang(card.subject, profile);
  return {
    id: `custom:${card.id}`,
    subject: card.subject,
    lang,
    q: card.q,
    answer: card.answer,
    explain: card.explain,
  };
}
