import type { AppState } from "./types";

function ts(a: string | undefined): number {
  if (!a) return 0;
  const n = Date.parse(a);
  return Number.isFinite(n) ? n : 0;
}

/**
 * True when the incoming choice is the newest. A later time stamp wins. On
 * an equal time stamp the larger key wins, so every tab picks the same
 * winner and the copies converge instead of fighting. Two untimestamped
 * choices keep the current one (legacy behaviour).
 */
function isNewer(
  currentTs: number,
  incomingTs: number,
  currentKey: string,
  incomingKey: string
): boolean {
  if (incomingTs !== currentTs) return incomingTs > currentTs;
  return incomingTs > 0 && incomingKey > currentKey;
}

/**
 * Merge two progress states without losing work, using last-write-wins by
 * updated_at per item when timestamps are available, falling back to the
 * previous best-score behaviour for legacy records.
 */
export function mergeStates(current: AppState, incoming: AppState): AppState {
  // Profile: the newest change wins, by profileUpdatedAt.
  const pickProfile =
    !!incoming.profile &&
    (!current.profile ||
      isNewer(
        ts(current.profileUpdatedAt),
        ts(incoming.profileUpdatedAt),
        JSON.stringify(current.profile ?? ""),
        JSON.stringify(incoming.profile)
      ));
  const profile = pickProfile ? incoming.profile : current.profile;
  const profileUpdatedAt = pickProfile
    ? incoming.profileUpdatedAt
    : current.profileUpdatedAt;

  // Language: the newest change wins, by langUpdatedAt. Without this, two
  // open tabs fight: each tab writes its own language, the storage event
  // merges it back, and the saved language flips on reload.
  const pickLang = isNewer(
    ts(current.langUpdatedAt),
    ts(incoming.langUpdatedAt),
    current.lang,
    incoming.lang
  );
  const lang = pickLang ? incoming.lang : current.lang;
  const langUpdatedAt = pickLang ? incoming.langUpdatedAt : current.langUpdatedAt;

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
    profile,
    ...(profileUpdatedAt ? { profileUpdatedAt } : {}),
    lang,
    ...(langUpdatedAt ? { langUpdatedAt } : {}),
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
