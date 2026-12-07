import type {
  Lesson,
  Profile,
  Question,
  SubjectId,
  VaultCard,
  MockExam,
} from "../types";
import { LESSONS_2BAC } from "./lessons-2bac";
import { LESSONS_1BAC } from "./lessons-1bac";
import { VAULT } from "./vault";
import { EXAMS } from "./exams";
import { SUBJECTS } from "./subjects";

export { SUBJECTS, VAULT, EXAMS };
export { getSubject, type Subject } from "./subjects";

export const ALL_LESSONS: Lesson[] = [...LESSONS_1BAC, ...LESSONS_2BAC];

export function lessonsFor(profile: Profile | null): Lesson[] {
  if (!profile) return ALL_LESSONS;
  return ALL_LESSONS.filter(
    (l) =>
      l.levels.includes(profile.level) && l.tracks.includes(profile.track)
  );
}

export function lessonsBySubject(profile: Profile | null): Record<string, Lesson[]> {
  const out: Record<string, Lesson[]> = {};
  for (const s of SUBJECTS) out[s.id] = [];
  for (const l of lessonsFor(profile)) out[l.subject].push(l);
  return out;
}

export function findLesson(slug: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.slug === slug);
}

export function lessonQuiz(lesson: Lesson): Question[] {
  const q = [...lesson.chunks.map((c) => c.checkpoint), ...lesson.extra];
  return q.slice(0, 5);
}

export function vaultFor(topic?: string): VaultCard[] {
  if (!topic || topic === "all") return VAULT;
  return VAULT.filter((c) => c.topic === topic);
}

export function examsFor(profile: Profile | null): MockExam[] {
  if (!profile) return EXAMS;
  return EXAMS.filter(
    (e) => e.levels.includes(profile.level) && e.tracks.includes(profile.track)
  );
}

export function findExam(id: string): MockExam | undefined {
  return EXAMS.find((e) => e.id === id);
}

export function subjectsWithLessons(profile: Profile | null): SubjectId[] {
  const map = lessonsBySubject(profile);
  return SUBJECTS.filter((s) => map[s.id].length > 0).map((s) => s.id);
}

export function progressFor(
  profile: Profile | null,
  completed: string[]
): { done: number; total: number; pct: number } {
  const total = lessonsFor(profile).length;
  const done = lessonsFor(profile).filter((l) => completed.includes(l.slug)).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

