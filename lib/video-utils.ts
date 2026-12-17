import type { Localized } from "./types";

/** A YouTube video id is always 11 characters. */
export function isValidYoutubeId(id: string | undefined | null): boolean {
  return !!id && /^[A-Za-z0-9_-]{11}$/.test(id.trim());
}

/** Titles that mean "placeholder" and must never be shown to a student. */
const PLACEHOLDER_TITLE =
  /^(test|test video|placeholder|dummy|lorem|à venir|coming soon|vidéo supprimée|video removed|private video|unavailable)\b/i;

export function isPlaceholderTitle(title: string | undefined | null): boolean {
  return !title || !title.trim() || PLACEHOLDER_TITLE.test(title.trim());
}

/** "04:20" or "1:02:30" -> seconds. Returns 0 for invalid input. */
export function parseTimeToSeconds(value: string | undefined | null): number {
  if (!value) return 0;
  const parts = value.trim().split(":").map(Number);
  if (parts.length < 2 || parts.length > 3 || parts.some((n) => !Number.isFinite(n) || n < 0)) {
    return 0;
  }
  return parts.length === 2
    ? parts[0] * 60 + parts[1]
    : parts[0] * 3600 + parts[1] * 60 + parts[2];
}

/** Seconds -> "04:20" or "1:02:30". */
export function formatSeconds(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rest = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(rest).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

type PlayableLike = {
  youtubeId: string;
  title?: string;
  titleAr?: string;
};

/**
 * Strict client guardrail: drop invalid ids, placeholder titles and duplicate
 * videos. A lesson with no clean video hides the whole video section.
 */
export function filterPlayableVideos<T extends PlayableLike>(videos: T[]): T[] {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const video of videos) {
    if (!isValidYoutubeId(video.youtubeId)) continue;
    if (isPlaceholderTitle(video.title) && isPlaceholderTitle(video.titleAr)) continue;
    if (seen.has(video.youtubeId)) continue;
    seen.add(video.youtubeId);
    out.push(video);
  }
  return out;
}

/** Pick the video title in the active content language, with safe fallback. */
export function videoTitleFor(
  video: { title?: string; titleAr?: string },
  ui: "fr" | "ar" | "en"
): string {
  if (ui === "ar") return video.titleAr?.trim() || video.title || "";
  return video.title?.trim() || video.titleAr || "";
}

/** Pick the localized text of a takeaway / label with safe fallback. */
export function localizedText(
  value: Localized | undefined,
  ui: "fr" | "ar" | "en",
  fallback = ""
): string {
  if (!value) return fallback;
  if (ui === "ar") return value.ar?.trim() || value.fr?.trim() || fallback;
  return value.fr?.trim() || value.ar?.trim() || fallback;
}

export const VIDEO_LANG_LABEL: Record<"fr" | "ar" | "en", string> = {
  fr: "FR",
  ar: "AR",
  en: "EN",
};
