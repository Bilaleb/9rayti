import { SRC_NATIONAL, SRC_REF, VERIFIED_MATH, type VerifiedPackEntry } from "./verified-math";
import { VERIFIED_PC } from "./verified-pc";
import { VERIFIED_SVT } from "./verified-svt-misc";
import { VERIFIED_1BAC } from "./verified-1bac";
import { VERIFIED_2BAC_1BAC_EXTRA } from "./verified-2bac-1bac-extra";
import { VERIFIED_REMAINING } from "./verified-remaining";

export { SRC_NATIONAL, SRC_REF, type VerifiedPackEntry };

/**
 * Verified fiches and exam-style questions for core BAC lessons.
 * Every entry has FR + AR text and a named source label.
 */
export const VERIFIED_PACK: Record<string, VerifiedPackEntry> = {
  ...VERIFIED_MATH,
  ...VERIFIED_PC,
  ...VERIFIED_SVT,
  ...VERIFIED_1BAC,
  ...VERIFIED_2BAC_1BAC_EXTRA,
  ...VERIFIED_REMAINING,
};
