export type AiNote = {
  id: string;
  text: string;
  subject?: string;
  question?: string;
  createdAt: string;
};

const KEY = "9rayti:ai-notes:v1";

export function getAiNotes(): AiNote[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function addAiNote(note: Omit<AiNote, "id" | "createdAt">) {
  const item: AiNote = {
    ...note,
    id: `ai-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify([item, ...getAiNotes()].slice(0, 100)));
  } catch {
    /* ignore */
  }
  return item;
}

export function clearAiNotes() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
