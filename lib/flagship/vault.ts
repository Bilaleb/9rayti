import type { Level, Localized, SubjectId, Track } from "../types";

export type VaultStage = 0 | 1 | 2;

export type VaultItem = {
  id: string;
  questionId: string;
  subject: SubjectId | string;
  lessonId?: string;
  questionText: Localized;
  userWrongAnswer: string;
  correctAnswer: string;
  explanation: Localized;
  options?: string[];
  stage: VaultStage;
  nextReviewAt: string;
  createdAt: string;
  updatedAt: string;
  wrongCount: number;
  level?: Level;
  track?: Track;
};

export type VaultFilter = "due" | "all" | "mastered";

export const VAULT_WRONG_DAYS = 2;
export const VAULT_CORRECT_DAYS = 7;

export function addDaysIso(now: Date, days: number): string {
  const d = new Date(now.getTime());
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

/** Wrong answer at any stage: reset to 0, due in 2 days, wrongCount + 1. */
export function nextAfterWrong(
  prevWrongCount: number,
  now: Date = new Date()
): { stage: VaultStage; nextReviewAt: string; wrongCount: number } {
  return {
    stage: 0,
    nextReviewAt: addDaysIso(now, VAULT_WRONG_DAYS),
    wrongCount: Math.max(0, prevWrongCount) + 1,
  };
}

/**
 * Correct retry:
 * stage 0 → stage 1, due in 7 days;
 * stage 1 → stage 2 mastered (removed from the due queue);
 * stage 2 stays mastered.
 */
export function nextAfterCorrect(
  stage: VaultStage,
  now: Date = new Date()
): { stage: VaultStage; nextReviewAt: string } {
  if (stage >= 2) {
    return { stage: 2, nextReviewAt: addDaysIso(now, 365) };
  }
  if (stage === 1) {
    return { stage: 2, nextReviewAt: addDaysIso(now, 365) };
  }
  return { stage: 1, nextReviewAt: addDaysIso(now, VAULT_CORRECT_DAYS) };
}

export function isVaultMastered(item: Pick<VaultItem, "stage">): boolean {
  return item.stage >= 2;
}

export function isVaultDue(item: VaultItem, now: Date = new Date()): boolean {
  if (isVaultMastered(item)) return false;
  const due = new Date(item.nextReviewAt).getTime();
  return Number.isFinite(due) && due <= now.getTime();
}

export function dueVaultItems(items: VaultItem[], now: Date = new Date()): VaultItem[] {
  return items.filter((item) => isVaultDue(item, now));
}

export function filterVaultItems(
  items: VaultItem[],
  opts: { filter?: VaultFilter; subject?: string; now?: Date; search?: string } = {}
): VaultItem[] {
  const now = opts.now ?? new Date();
  const filter = opts.filter ?? "due";
  const query = (opts.search ?? "").trim().toLowerCase();
  return items
    .filter((item) => {
      if (filter === "due" && !isVaultDue(item, now)) return false;
      if (filter === "mastered" && !isVaultMastered(item)) return false;
      if (opts.subject && opts.subject !== "all" && item.subject !== opts.subject) return false;
      if (query) {
        const hay = [
          item.questionText.fr,
          item.questionText.ar,
          item.correctAnswer,
          item.explanation.fr,
          item.explanation.ar,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (filter === "due") return a.nextReviewAt.localeCompare(b.nextReviewAt);
      return (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "");
    });
}

export function groupVaultByLesson(items: VaultItem[]): {
  key: string;
  subject: string;
  lessonId?: string;
  items: VaultItem[];
}[] {
  const groups = new Map<string, { key: string; subject: string; lessonId?: string; items: VaultItem[] }>();
  for (const item of items) {
    const key = `${item.subject}::${item.lessonId ?? "general"}`;
    const found = groups.get(key);
    if (found) found.items.push(item);
    else groups.set(key, { key, subject: item.subject, lessonId: item.lessonId, items: [item] });
  }
  return Array.from(groups.values());
}

export function localizeVaultText(text: Localized, lang: "fr" | "ar"): string {
  return (lang === "ar" ? text.ar || text.fr : text.fr || text.ar) || "";
}

export function vaultStageLabelKey(stage: VaultStage): string {
  return stage === 2 ? "flag.vault.stage2" : stage === 1 ? "flag.vault.stage1" : "flag.vault.stage0";
}
