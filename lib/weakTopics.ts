import type { AppState, Profile, SubjectId } from "./types";
import { ALL_LESSONS, EXAMS } from "./content";

export function weakSubjects(state: AppState, profile: Profile | null): SubjectId[] {
  const weak = new Set<SubjectId>();

  // Quiz-based: subjects whose average quiz score is below 60%.
  const bySubject: Record<string, { score: number; total: number; n: number }> = {};
  for (const [slug, r] of Object.entries(state.quiz)) {
    const lesson = ALL_LESSONS.find((l) => l.slug === slug);
    if (!lesson) continue;
    const s = lesson.subject;
    if (!bySubject[s]) bySubject[s] = { score: 0, total: 0, n: 0 };
    bySubject[s].score += r.score;
    bySubject[s].total += r.total;
    bySubject[s].n += 1;
  }
  for (const [subj, agg] of Object.entries(bySubject)) {
    if (agg.total > 0 && agg.score / agg.total < 0.6) {
      weak.add(subj as SubjectId);
    }
  }

  // Exam-based: exams scored below 50%.
  for (const [id, score] of Object.entries(state.exams)) {
    const exam = EXAMS.find((e) => e.id === id);
    if (!exam) continue;
    if (score < exam.totalPoints * 0.5) {
      weak.add(exam.subject);
    }
  }

  return Array.from(weak);
}
