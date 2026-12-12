import type { SubjectId } from "./types";

export type CustomFlashcard = {
  id: string;
  subject: SubjectId;
  q: string;
  answer: string;
  explain: string;
  source: string;
  createdAt: string;
};

const KEY = "9rayti:custom-flashcards:v1";

export function loadCustomFlashcards(): CustomFlashcard[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function saveCustomFlashcards(cards: CustomFlashcard[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(cards.slice(0, 300)));
  } catch {
    /* ignore */
  }
}

export function addCustomFlashcards(cards: CustomFlashcard[]): number {
  if (cards.length === 0) return 0;
  const current = loadCustomFlashcards();
  const seen = new Set(current.map((card) => card.id));
  const fresh = cards.filter((card) => !seen.has(card.id));
  if (fresh.length === 0) return 0;
  saveCustomFlashcards([...fresh, ...current]);
  return fresh.length;
}

export function clearCustomFlashcards() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
