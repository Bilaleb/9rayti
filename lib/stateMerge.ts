import type { AppState } from "./types";

/**
 * Merge two progress states without losing work:
 * - completed lessons are united
 * - quiz scores keep the best percentage
 * - exam scores keep the best score
 * - the current profile and language win
 */
export function mergeStates(current: AppState, incoming: AppState): AppState {
  const quiz = { ...current.quiz };
  for (const [slug, result] of Object.entries(incoming.quiz ?? {})) {
    const previous = quiz[slug];
    if (!previous || result.score / result.total > previous.score / previous.total) {
      quiz[slug] = result;
    }
  }

  const exams = { ...current.exams };
  for (const [id, score] of Object.entries(incoming.exams ?? {})) {
    exams[id] = Math.max(exams[id] ?? 0, score);
  }

  return {
    ...current,
    profile: current.profile ?? incoming.profile,
    completed: Array.from(
      new Set([...(current.completed ?? []), ...(incoming.completed ?? [])])
    ),
    quiz,
    exams,
    streakCount: Math.max(current.streakCount, incoming.streakCount),
    lastLessonDate: current.lastLessonDate ?? incoming.lastLessonDate,
    lastVisit: current.lastVisit ?? incoming.lastVisit,
  };
}
