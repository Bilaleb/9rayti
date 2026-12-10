import type { AppState, Profile, SubjectId } from "./types";
import { lessonsFor, EXAMS, VAULT } from "./content";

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

  try {
    const raw = localStorage.getItem("9rayti:mistakes:v1");
    if (raw) {
      const items = JSON.parse(raw) as { subject?: SubjectId }[];
      for (const m of items) {
        if (m?.subject && relevant.has(m.subject)) weak.add(m.subject);
      }
    }
  } catch {
    // ignore
  }

  return Array.from(weak);
}

export type ReviewItem = {
  subject: SubjectId;
  lessonSlug: string | null;
  vaultId: string | null;
};

export function recommendedReview(state: AppState, profile: Profile | null): ReviewItem[] {
  const weak = weakSubjects(state, profile);
  const lessons = lessonsFor(profile);
  const items: ReviewItem[] = [];
  for (const subj of weak) {
    const subjectLessons = lessons.filter((l) => l.subject === subj);
    const next =
      subjectLessons.find((l) => !state.completed.includes(l.slug)) || subjectLessons[0];
    const vaultCard = VAULT.find((v) => v.topic === subj);
    items.push({
      subject: subj,
      lessonSlug: next?.slug ?? null,
      vaultId: vaultCard?.id ?? null,
    });
  }
  return items;
}