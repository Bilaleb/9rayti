import type { AppState } from "./types";

function ts(a: string | undefined): number {
  if (!a) return 0;
  const n = Date.parse(a);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Merge two progress states without losing work, using last-write-wins by
 * updated_at per item when timestamps are available, falling back to the
 * previous best-score behaviour for legacy records.
 */
export function mergeStates(current: AppState, incoming: AppState): AppState {
  // Quiz: per-slug last-write-wins by updatedAt, else best percentage.
  const quiz = { ...current.quiz };
  for (const [slug, result] of Object.entries(incoming.quiz ?? {})) {
    const previous = quiz[slug];
    if (!previous) {
      quiz[slug] = result;
      continue;
    }
    const incomingTs = ts(result.updatedAt);
    const currentTs = ts(previous.updatedAt);
    if (incomingTs > 0 || currentTs > 0) {
      if (incomingTs >= currentTs) quiz[slug] = result;
    } else if (result.score / result.total > previous.score / previous.total) {
      quiz[slug] = result;
    }
  }

  // Exams: per-id last-write-wins by examUpdatedAt, else max score.
  const exams = { ...current.exams };
  const examUpdatedAt = { ...(current.examUpdatedAt ?? {}) };
  for (const [id, score] of Object.entries(incoming.exams ?? {})) {
    const currentTs = ts(examUpdatedAt[id]);
    const incomingTs = ts(incoming.examUpdatedAt?.[id]);
    if (incomingTs > 0 || currentTs > 0) {
      if (incomingTs >= currentTs) {
        exams[id] = score;
        if (incoming.examUpdatedAt?.[id]) examUpdatedAt[id] = incoming.examUpdatedAt[id];
      }
    } else {
      exams[id] = Math.max(exams[id] ?? 0, score);
    }
  }

  // Completed: union, track completedAt timestamps.
  const completed = Array.from(
    new Set([...(current.completed ?? []), ...(incoming.completed ?? [])])
  );
  const completedAt = { ...(current.completedAt ?? {}) };
  for (const [slug, t] of Object.entries(incoming.completedAt ?? {})) {
    if (ts(t) >= ts(completedAt[slug])) completedAt[slug] = t;
  }

  return {
    ...current,
    profile: current.profile ?? incoming.profile,
    completed,
    completedAt,
    quiz,
    exams,
    examUpdatedAt,
    streakCount: Math.max(current.streakCount, incoming.streakCount),
    lastLessonDate: current.lastLessonDate ?? incoming.lastLessonDate,
    lastVisit: current.lastVisit ?? incoming.lastVisit,
  };
}