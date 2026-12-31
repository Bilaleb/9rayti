export type FocusPresetId = "classic" | "deep" | "sprint";
export type FocusLinkedKind = "free" | "lesson" | "exercise" | "bacblanc";
export type FocusAmbient = "silence" | "rain" | "white";

export type FocusPreset = {
  id: FocusPresetId;
  focusMin: number;
  breakMin: number;
  labelKey: string;
};

export const FOCUS_PRESETS: FocusPreset[] = [
  { id: "classic", focusMin: 25, breakMin: 5, labelKey: "flag.focus.classic" },
  { id: "deep", focusMin: 50, breakMin: 10, labelKey: "flag.focus.deep" },
  { id: "sprint", focusMin: 15, breakMin: 3, labelKey: "flag.focus.sprint" },
];

export type FocusLog = {
  id: string;
  date: string;
  minutes: number;
  targetMinutes: number;
  presetId: FocusPresetId;
  linkedKind: FocusLinkedKind;
  lessonSlug?: string;
  topicLabel: string;
  quizScore?: number;
  quizTotal?: number;
  createdAt: string;
  updatedAt: string;
};

export const FOCUS_LOGS_KEY = "9rayti_focus_logs_v1";

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

export function focusMinutesInLastDays(
  logs: FocusLog[],
  days = 7,
  now: Date = new Date()
): number {
  const cutoff = new Date(now.getTime());
  cutoff.setDate(cutoff.getDate() - (days - 1));
  cutoff.setHours(0, 0, 0, 0);
  return logs
    .filter((log) => new Date(log.createdAt).getTime() >= cutoff.getTime())
    .reduce((sum, log) => sum + (Number.isFinite(log.minutes) ? log.minutes : 0), 0);
}

export function focusLogsInLastDays(
  logs: FocusLog[],
  days = 7,
  now: Date = new Date()
): FocusLog[] {
  const cutoff = new Date(now.getTime());
  cutoff.setDate(cutoff.getDate() - (days - 1));
  cutoff.setHours(0, 0, 0, 0);
  return logs.filter((log) => new Date(log.createdAt).getTime() >= cutoff.getTime());
}
