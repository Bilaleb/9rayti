"use client";

import { useMemo } from "react";
import type { Lang, Level, Localized, Track } from "../types";
import {
  mergeByUpdatedAt,
  pushCloudFeature,
  readLocal,
  useFlagshipState,
  writeLocal,
} from "./storage";
import {
  nextAfterCorrect,
  nextAfterWrong,
  type VaultItem,
  type VaultStage,
} from "./vault";

export const VAULT_KEY = "9rayti_error_vault_v1";
export const VAULT_EVENT = "9rayti:vault-changed";

export type CaptureInput = {
  questionId: string;
  subject: string;
  lessonId?: string;
  questionText: string | Localized;
  userWrongAnswer: string;
  correctAnswer: string;
  explanation: string | Localized;
  options?: string[];
  language?: Lang;
  level?: Level;
  track?: Track;
};

function toLocalized(value: string | Localized): Localized {
  if (typeof value === "string") return { fr: value, ar: value };
  return { fr: value.fr || value.ar || "", ar: value.ar || value.fr || "" };
}

function norm(raw: Partial<VaultItem>): VaultItem | null {
  if (!raw || typeof raw.questionId !== "string" || !raw.questionId) return null;
  const stage = Math.min(2, Math.max(0, Number(raw.stage ?? 0))) as VaultStage;
  const now = new Date().toISOString();
  return {
    id: typeof raw.id === "string" && raw.id ? raw.id : raw.questionId,
    questionId: raw.questionId,
    subject: raw.subject ?? "math",
    lessonId: raw.lessonId,
    questionText: toLocalized(raw.questionText ?? ""),
    userWrongAnswer: raw.userWrongAnswer ?? "",
    correctAnswer: raw.correctAnswer ?? "",
    explanation: toLocalized(raw.explanation ?? ""),
    options: Array.isArray(raw.options) ? raw.options : undefined,
    stage,
    nextReviewAt: raw.nextReviewAt ?? now,
    createdAt: raw.createdAt ?? now,
    updatedAt: raw.updatedAt ?? now,
    wrongCount: Math.max(1, raw.wrongCount ?? 1),
    level: raw.level,
    track: raw.track,
  };
}

export function getVaultItems(): VaultItem[] {
  const raw = readLocal<Partial<VaultItem>[]>(VAULT_KEY, []);
  if (!Array.isArray(raw)) return [];
  return raw.map(norm).filter((x): x is VaultItem => x !== null);
}

function saveVault(items: VaultItem[]) {
  const sorted = [...items].sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""));
  const value = sorted.slice(0, 800);
  writeLocal(VAULT_KEY, value);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(VAULT_EVENT));
  }
  void pushCloudFeature("errorVault", value);
}

/** Save or update a mistake. The same question resets to stage 0 (+2 days). */
export function captureMistake(draft: CaptureInput, now: Date = new Date()): VaultItem {
  const items = getVaultItems();
  const nowIso = now.toISOString();
  const idx = items.findIndex((x) => x.questionId === draft.questionId);
  const q = toLocalized(draft.questionText);
  const exp = toLocalized(draft.explanation);
  if (idx >= 0) {
    const prev = items[idx];
    const sched = nextAfterWrong(prev.wrongCount, now);
    const entry: VaultItem = {
      ...prev,
      subject: draft.subject,
      lessonId: draft.lessonId ?? prev.lessonId,
      questionText: q,
      userWrongAnswer: draft.userWrongAnswer,
      correctAnswer: draft.correctAnswer,
      explanation: exp,
      options: draft.options ?? prev.options,
      stage: sched.stage,
      nextReviewAt: sched.nextReviewAt,
      wrongCount: sched.wrongCount,
      level: draft.level ?? prev.level,
      track: draft.track ?? prev.track,
      updatedAt: nowIso,
    };
    items[idx] = entry;
    saveVault(items);
    return entry;
  }
  const sched = nextAfterWrong(0, now);
  const entry: VaultItem = {
    id: draft.questionId,
    questionId: draft.questionId,
    subject: draft.subject,
    lessonId: draft.lessonId,
    questionText: q,
    userWrongAnswer: draft.userWrongAnswer,
    correctAnswer: draft.correctAnswer,
    explanation: exp,
    options: draft.options,
    stage: sched.stage,
    nextReviewAt: sched.nextReviewAt,
    createdAt: nowIso,
    updatedAt: nowIso,
    wrongCount: sched.wrongCount,
    level: draft.level,
    track: draft.track,
  };
  items.unshift(entry);
  saveVault(items);
  return entry;
}

/** Grade one review attempt and update the spaced-repetition stage. */
export function gradeVaultItem(
  id: string,
  correct: boolean,
  now: Date = new Date()
): VaultItem | null {
  const items = getVaultItems();
  const idx = items.findIndex((x) => x.id === id || x.questionId === id);
  if (idx < 0) return null;
  const prev = items[idx];
  const nowIso = now.toISOString();
  let entry: VaultItem;
  if (!correct) {
    const sched = nextAfterWrong(prev.wrongCount, now);
    entry = {
      ...prev,
      stage: sched.stage,
      nextReviewAt: sched.nextReviewAt,
      wrongCount: sched.wrongCount,
      updatedAt: nowIso,
    };
  } else {
    const sched = nextAfterCorrect(prev.stage, now);
    entry = {
      ...prev,
      stage: sched.stage,
      nextReviewAt: sched.nextReviewAt,
      updatedAt: nowIso,
    };
  }
  items[idx] = entry;
  saveVault(items);
  return entry;
}

export function deleteVaultItem(id: string) {
  saveVault(getVaultItems().filter((x) => x.id !== id && x.questionId !== id));
}

export function clearVault() {
  saveVault([]);
}

export function useErrorVault() {
  const { value, ready, setValue } = useFlagshipState<VaultItem[]>(
    VAULT_KEY,
    "errorVault",
    [],
    mergeByUpdatedAt
  );
  const items = useMemo(
    () =>
      value
        .map(norm)
        .filter((x): x is VaultItem => x !== null)
        .sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "")),
    [value]
  );
  return {
    items,
    ready,
    grade: (id: string, correct: boolean) => gradeVaultItem(id, correct),
    remove: (id: string) => deleteVaultItem(id),
    clear: () => {
      clearVault();
      setValue([]);
    },
  };
}
