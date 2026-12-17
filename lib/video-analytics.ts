import type { SubjectId } from "./types";

/**
 * Lightweight client-side video analytics, persisted in localStorage.
 * `reportVideoEvent` is the only exit point: it forwards to Plausible /
 * PostHog when they exist and dispatches a CustomEvent for a future backend.
 */
export type VideoScope = {
  videoId: string;
  lessonSlug: string;
  subject: SubjectId | string;
  level: "1bac" | "2bac" | string;
};

export type VideoStat = VideoScope & {
  openedCount: number;
  completed: boolean;
  lastWatchedAt: string | null;
};

const STORAGE_KEY = "9rayti:video-analytics:v1";
const CHANGE_EVENT = "9rayti:video-analytics";

function keyOf(scope: Pick<VideoScope, "lessonSlug" | "videoId">): string {
  return `${scope.lessonSlug}::${scope.videoId}`;
}

function hasWindow(): boolean {
  return typeof window !== "undefined";
}

export function readVideoStats(): Record<string, VideoStat> {
  if (!hasWindow()) return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    return parsed as Record<string, VideoStat>;
  } catch {
    return {};
  }
}

function writeVideoStats(stats: Record<string, VideoStat>): void {
  if (!hasWindow()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    /* storage unavailable (private mode, quota) */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Hook for Plausible, PostHog or a future backend endpoint. */
export function reportVideoEvent(name: string, props: Record<string, unknown>): void {
  if (!hasWindow()) return;
  const w = window as unknown as {
    plausible?: (event: string, opts?: { props?: Record<string, unknown> }) => void;
    posthog?: { capture?: (event: string, props?: Record<string, unknown>) => void };
  };
  try {
    w.plausible?.(name, { props });
  } catch {
    /* analytics blocked */
  }
  try {
    w.posthog?.capture?.(name, props);
  } catch {
    /* analytics blocked */
  }
  try {
    window.dispatchEvent(
      new CustomEvent("9rayti:video-report", { detail: { name, props } })
    );
  } catch {
    /* CustomEvent unavailable */
  }
}

function upsert(scope: VideoScope, patch: (current: VideoStat) => VideoStat): VideoStat {
  const stats = readVideoStats();
  const key = keyOf(scope);
  const now = new Date().toISOString();
  const current: VideoStat =
    stats[key] ?? {
      videoId: scope.videoId,
      lessonSlug: scope.lessonSlug,
      subject: scope.subject,
      level: scope.level,
      openedCount: 0,
      completed: false,
      lastWatchedAt: null,
    };
  // Always refresh scope metadata (subject / level can change with a profile).
  const next = patch({
    ...current,
    videoId: scope.videoId,
    lessonSlug: scope.lessonSlug,
    subject: scope.subject,
    level: scope.level,
  });
  stats[key] = next;
  writeVideoStats(stats);
  return next;
}

/** Call when a student clicks play or opens a timestamp. */
export function recordVideoOpen(scope: VideoScope): VideoStat {
  const next = upsert(scope, (current) => ({
    ...current,
    openedCount: current.openedCount + 1,
    lastWatchedAt: new Date().toISOString(),
  }));
  reportVideoEvent("Video Opened", {
    videoId: scope.videoId,
    lessonSlug: scope.lessonSlug,
    subject: scope.subject,
    level: scope.level,
    openedCount: next.openedCount,
  });
  return next;
}

/** Manual "Marquer comme vue" / "تمت المشاهدة" toggle. */
export function setVideoWatched(scope: VideoScope, watched: boolean): VideoStat {
  const next = upsert(scope, (current) => ({
    ...current,
    completed: watched,
    lastWatchedAt: new Date().toISOString(),
  }));
  reportVideoEvent("Video Watched Toggled", {
    videoId: scope.videoId,
    lessonSlug: scope.lessonSlug,
    subject: scope.subject,
    level: scope.level,
    completed: watched,
  });
  return next;
}

export function getVideoStat(scope: Pick<VideoScope, "lessonSlug" | "videoId">): VideoStat | null {
  return readVideoStats()[keyOf(scope)] ?? null;
}

export function isVideoWatched(scope: Pick<VideoScope, "lessonSlug" | "videoId">): boolean {
  return getVideoStat(scope)?.completed === true;
}

export function getVideoStats(): VideoStat[] {
  return Object.values(readVideoStats()).sort((a, b) =>
    (b.lastWatchedAt ?? "").localeCompare(a.lastWatchedAt ?? "")
  );
}

/** Videos with the most play clicks (useful to identify key videos). */
export function getMostWatchedVideos(limit = 5): VideoStat[] {
  return getVideoStats()
    .filter((s) => s.openedCount > 0)
    .sort((a, b) => b.openedCount - a.openedCount || (b.lastWatchedAt ?? "").localeCompare(a.lastWatchedAt ?? ""))
    .slice(0, limit);
}

/** Opened videos that were never marked as watched (weak or unclear videos). */
export function getLowValueVideos(limit = 5): VideoStat[] {
  return getVideoStats()
    .filter((s) => s.openedCount > 0 && !s.completed)
    .sort((a, b) => a.openedCount - b.openedCount || (a.lastWatchedAt ?? "").localeCompare(b.lastWatchedAt ?? ""))
    .slice(0, limit);
}

/** Tracked videos that were never opened (for example only toggled by mistake). */
export function getUnopenedVideos(limit = 5): VideoStat[] {
  return getVideoStats()
    .filter((s) => s.openedCount === 0)
    .slice(0, limit);
}

export function clearVideoAnalytics(): void {
  if (!hasWindow()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Subscribe to analytics changes (same tab and other tabs). Returns cleanup. */
export function subscribeVideoAnalytics(listener: () => void): () => void {
  if (!hasWindow()) return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}
