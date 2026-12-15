import type { AppState, Profile, SubjectId } from "./types";
import { lessonsFor, EXAMS, VAULT, contentLangFor, pickFor } from "./content";
import { getMistakes } from "./mistakes";
import { findLessonByText, vaultCardsForLesson } from "./linking";

export function weakSubjects(state: AppState, profile: Profile | null): SubjectId[] {
  const weak = new Set<SubjectId>();
  const lessons = lessonsFor(profile);
  const relevant = new Set(lessons.map((l) => l.subject));

  const bySubject: Record<string, { score: number; total: number; n: number }> = {};
  for (const [slug, r] of Object.entries(state.quiz)) {
    const lesson = lessons.find((l) => l.slug === slug);
    if (!lesson) continue;
    const s = lesson.subject;
    if (!bySubject[s]) bySubject[s] = { score: 0, total: 0, n: 0 };
    bySubject[s].score += r.score;
    bySubject[s].total += r.total;
    bySubject[s].n += 1;
  }
  for (const [subj, agg] of Object.entries(bySubject)) {
    if (!relevant.has(subj as SubjectId)) continue;
    if (agg.total > 0 && agg.score / agg.total < 0.6) {
      weak.add(subj as SubjectId);
    }
  }

  for (const [id, score] of Object.entries(state.exams)) {
    const exam = EXAMS.find((e) => e.id === id);
    if (!exam) continue;
    if (relevant.has(exam.subject) && score < exam.totalPoints * 0.5) {
      weak.add(exam.subject);
    }
  }

  for (const m of getMistakes()) {
    const subject = m.subject as SubjectId;
    if (relevant.has(subject)) weak.add(subject);
  }

  return Array.from(weak);
}

export type ReviewReason = "quiz" | "mistake" | "exam";

export type ReviewItem = {
  subject: SubjectId;
  lessonSlug: string | null;
  lessonTitle: string | null;
  vaultId: string | null;
  reason: ReviewReason;
  score?: number;
  total?: number;
};

function titleFor(
  lesson: ReturnType<typeof lessonsFor>[number],
  state: AppState
): string {
  return pickFor(
    lesson.subject,
    lesson.title,
    contentLangFor(state.lang, state.profile),
    state.profile?.track
  );
}

function vaultIdForLesson(
  lesson: ReturnType<typeof lessonsFor>[number]
): string | null {
  const card = vaultCardsForLesson(lesson)[0];
  if (card) return card.id;
  return VAULT.find((v) => v.topic === lesson.subject)?.id ?? null;
}

/**
 * Finds the chapters the student is really losing points on: quiz history,
 * mock-exam scores and the Carnet d'erreurs. Returns at most three items,
 * each ready to link to a lesson, a vault card and a flashcard deck.
 */
export function recommendedReview(
  state: AppState,
  profile: Profile | null
): ReviewItem[] {
  const lessons = lessonsFor(profile);
  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  const items: ReviewItem[] = [];
  const seenLessons = new Set<string>();
  const seenSubjects = new Set<string>();

  // 1. Weakest quiz chapters first.
  const weakQuizzes = Object.entries(state.quiz)
    .map(([slug, r]) => ({ slug, ...r, ratio: r.total ? r.score / r.total : 0 }))
    .filter((q) => q.ratio < 0.6)
    .sort((a, b) => a.ratio - b.ratio);

  for (const q of weakQuizzes) {
    const lesson = bySlug.get(q.slug);
    if (!lesson || seenLessons.has(lesson.slug)) continue;
    seenLessons.add(lesson.slug);
    seenSubjects.add(lesson.subject);
    items.push({
      subject: lesson.subject,
      lessonSlug: lesson.slug,
      lessonTitle: titleFor(lesson, state),
      vaultId: vaultIdForLesson(lesson),
      reason: "quiz",
      score: q.score,
      total: q.total,
    });
  }

  // 2. Chapters with mistakes in the Carnet d'erreurs.
  const mistakeGroups = new Map<
    string,
    { lessonSlug: string; subject: SubjectId; count: number }
  >();
  for (const m of getMistakes()) {
    const subject = m.subject as SubjectId;
    const lesson = findLessonByText(subject, m.prompt, profile);
    if (!lesson) continue;
    const key = lesson.slug;
    const current = mistakeGroups.get(key);
    if (current) current.count += 1;
    else
      mistakeGroups.set(key, {
        lessonSlug: lesson.slug,
        subject: lesson.subject,
        count: 1,
      });
  }

  for (const group of Array.from(mistakeGroups.values()).sort(
    (a, b) => b.count - a.count
  )) {
    if (seenLessons.has(group.lessonSlug)) continue;
    const lesson = bySlug.get(group.lessonSlug);
    if (!lesson) continue;
    seenLessons.add(group.lessonSlug);
    seenSubjects.add(group.subject);
    items.push({
      subject: group.subject,
      lessonSlug: lesson.slug,
      lessonTitle: titleFor(lesson, state),
      vaultId: vaultIdForLesson(lesson),
      reason: "mistake",
      score: group.count,
    });
  }

  // 3. Subjects with a low mock-exam score.
  for (const [id, score] of Object.entries(state.exams)) {
    const exam = EXAMS.find((e) => e.id === id);
    if (!exam || score >= exam.totalPoints * 0.5) continue;
    if (seenSubjects.has(exam.subject)) continue;
    const subjectLessons = lessons.filter((l) => l.subject === exam.subject);
    const next =
      subjectLessons.find((l) => !state.completed.includes(l.slug)) ??
      subjectLessons[0];
    if (!next) continue;
    seenSubjects.add(exam.subject);
    if (seenLessons.has(next.slug)) continue;
    seenLessons.add(next.slug);
    items.push({
      subject: exam.subject,
      lessonSlug: next.slug,
      lessonTitle: titleFor(next, state),
      vaultId: vaultIdForLesson(next),
      reason: "exam",
      score,
      total: exam.totalPoints,
    });
  }

  // 4. If nothing is weak yet, recommend the next unfinished chapters.
  if (items.length === 0) {
    const next = lessons.find((l) => !state.completed.includes(l.slug));
    if (next) {
      items.push({
        subject: next.subject,
        lessonSlug: next.slug,
        lessonTitle: titleFor(next, state),
        vaultId: vaultIdForLesson(next),
        reason: "quiz",
      });
    }
  }

  return items.slice(0, 3);
}
