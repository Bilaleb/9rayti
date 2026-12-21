import type { AppState, MockExam } from "./types";
import {
  canUseArabicOption,
  isArabicSubject,
  isFrenchOnlySubject,
  pickFor,
} from "./content/subjects";

/** True when the exam should be shown in Arabic (خيار عربي or Arabic UI). */
export function examUsesArabic(exam: MockExam, state: AppState): boolean {
  if (isArabicSubject(exam.subject)) return true;
  const isSm = exam.tracks.length === 1 && exam.tracks[0] === "sm";
  const frenchOnly =
    isFrenchOnlySubject(exam.subject) ||
    isSm ||
    !canUseArabicOption(state.profile?.track);
  if (frenchOnly) return false;
  return state.lang === "ar" || !!state.profile?.arabicOption;
}

/** Localized title of a mock exam, following the same rules as /exam. */
export function localizedExamTitle(exam: MockExam, state: AppState): string {
  if (examUsesArabic(exam, state)) {
    return (
      exam.titleAr ??
      pickFor(exam.subject, exam.title, "ar", state.profile?.track)
    );
  }
  return pickFor(exam.subject, exam.title, "fr", state.profile?.track);
}
