import type { Profile } from "./types";
import { daysUntil, nationalBacDate, regionalBacDate } from "./utils";

export type ExamKind = "regional" | "national" | "both";

export type ExamCountdown = {
  regional: number;
  national: number;
  days: number;
  kind: ExamKind;
};

/**
 * Days left for the active track, using the real countdown dates.
 * 1ère Bac -> Régional. 2ème Bac -> National. Bac Libre -> the nearest of both.
 */
export function examCountdownFor(profile: Profile | null): ExamCountdown {
  const regional = daysUntil(regionalBacDate());
  const national = daysUntil(nationalBacDate());
  if (profile?.bacLibre) {
    return { regional, national, days: Math.min(regional, national), kind: "both" };
  }
  if (profile?.level === "1bac") {
    return { regional, national, days: regional, kind: "regional" };
  }
  return { regional, national, days: national, kind: "national" };
}

/** Subject coefficients used by the current profile, summed for Bac Libre. */
export function examDaysKey(info: ExamCountdown): string {
  if (info.kind === "both") return "plan.examBoth";
  return info.kind === "regional" ? "plan.examRegional" : "plan.examNational";
}
