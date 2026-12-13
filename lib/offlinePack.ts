import type { Profile } from "./types";
import { examsFor, lessonsFor, vaultCardsFor } from "./content";
import {
  clearOfflineData,
  saveExamOffline,
  saveLessonOffline,
  saveVaultOffline,
} from "./offlineDb";

const META_KEY = "9rayti:offline-pack:v1";

export type PackCounts = { lessons: number; exams: number; vault: number };
export type PackMeta = PackCounts & { at: number };
export type PackProgress = { done: number; total: number };

/** What the one-tap download will save for the active track. */
export function packPlan(profile: Profile | null): PackCounts {
  return {
    lessons: lessonsFor(profile).length,
    exams: examsFor(profile).length,
    vault: vaultCardsFor(profile).length,
  };
}

export function readPackMeta(): PackMeta | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(META_KEY);
    if (!raw) return null;
    const meta = JSON.parse(raw) as PackMeta;
    if (!meta || typeof meta.lessons !== "number") return null;
    return meta;
  } catch {
    return null;
  }
}

export function hasOfflinePack(): boolean {
  const meta = readPackMeta();
  if (!meta) return false;
  return meta.lessons > 0;
}

/**
 * Save every lesson, quiz, mock exam and "Résumés & Lois" card of the active
 * track into IndexedDB. A Bac Libre profile gets the 2ème Bac programme plus
 * the 1ère Bac Histoire-Géographie, because `lessonsFor` handles that rule.
 */
export async function downloadProgram(
  profile: Profile,
  onProgress?: (progress: PackProgress) => void
): Promise<PackMeta> {
  const lessons = lessonsFor(profile);
  const exams = examsFor(profile);
  const cards = vaultCardsFor(profile);
  const total = lessons.length + exams.length + cards.length;
  let done = 0;
  const tick = () => {
    done += 1;
    onProgress?.({ done, total });
  };

  for (const lesson of lessons) {
    await saveLessonOffline(lesson);
    tick();
  }
  for (const exam of exams) {
    await saveExamOffline(exam);
    tick();
  }
  for (const card of cards) {
    await saveVaultOffline(card);
    tick();
  }

  const meta: PackMeta = {
    lessons: lessons.length,
    exams: exams.length,
    vault: cards.length,
    at: Date.now(),
  };
  try {
    localStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch {
    /* storage blocked: the IndexedDB copy still works */
  }
  return meta;
}

/** Remove the saved programme from this device. */
export async function clearOfflinePack(): Promise<void> {
  try {
    localStorage.removeItem(META_KEY);
  } catch {
    /* ignore */
  }
  await clearOfflineData();
}

/** Bytes used by the whole origin, if the browser gives an estimate. */
export async function storageUsed(): Promise<number | null> {
  try {
    const estimate = await navigator.storage?.estimate?.();
    return estimate?.usage ?? null;
  } catch {
    return null;
  }
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}
