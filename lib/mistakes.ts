import { getSupabase } from "./supabase";

const KEY = "9rayti:mistakes:v1";
const CLOUD_KEY = "9rayti:mistakes";
export const MISTAKES_EVENT = "9rayti:mistakes-changed";

export type MistakeDraft = Omit<Mistake, "id"> & { id?: string };

export type Mistake = {
  id: string;
  examId: string;
  subject: string;
  questionIndex: number;
  prompt: string;
  solution: string;
  date: string;
  /** Chapter or lesson name, typed by the student. */
  chapter?: string;
  /** Optional personal note. */
  note?: string;
  /** Manual mistakes are typed by the student, not captured from an exam. */
  source?: "manual" | "exam" | "chat";
  updatedAt?: string;
};

export function mistakeId(): string {
  return `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function normalize(raw: Partial<Mistake>): Mistake {
  const examId = raw.examId ?? "manual";
  const questionIndex = raw.questionIndex ?? 0;
  return {
    id: raw.id || `legacy-${examId}-${questionIndex}`,
    examId,
    subject: raw.subject || "math",
    questionIndex,
    prompt: raw.prompt || "",
    solution: raw.solution || "",
    date: raw.date || new Date().toISOString().slice(0, 10),
    chapter: raw.chapter,
    note: raw.note,
    source: raw.source ?? "exam",
    updatedAt: raw.updatedAt,
  };
}

export function getMistakes(): Mistake[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(value) ? value.map(normalize) : [];
  } catch {
    return [];
  }
}

export function saveMistakes(items: Mistake[]) {
  if (typeof window === "undefined") return;
  const list = items.slice(0, 300);
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent(MISTAKES_EVENT));
  } catch {
    /* ignore */
  }
  void pushMistakes(list);
}

export function addMistakes(items: MistakeDraft[]) {
  if (items.length === 0) return;
  const list = getMistakes();
  const normalized = items.map((item) =>
    normalize({
      ...item,
      id: item.id ?? mistakeId(),
      updatedAt: item.updatedAt ?? new Date().toISOString(),
    })
  );
  const key = (m: Mistake) => m.id;
  const seen = new Set(list.map(key));
  const fresh = normalized.filter((m) => !seen.has(key(m)));
  saveMistakes([...fresh, ...list]);
}

export function upsertMistake(item: Mistake) {
  const list = getMistakes();
  const next = normalize({
    ...item,
    updatedAt: new Date().toISOString(),
  });
  const index = list.findIndex((m) => m.id === next.id);
  if (index >= 0) list[index] = next;
  else list.unshift(next);
  saveMistakes(list);
  return next;
}

export function deleteMistake(id: string) {
  saveMistakes(getMistakes().filter((m) => m.id !== id));
}

export function clearMistakes() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(KEY);
    window.dispatchEvent(new CustomEvent(MISTAKES_EVENT));
  } catch {
    /* ignore */
  }
  void pushMistakes([]);
}

/** Best-effort save to the signed-in user's Supabase metadata. */
async function pushMistakes(items: Mistake[]) {
  const client = getSupabase();
  if (!client) return;
  if (typeof navigator !== "undefined" && !navigator.onLine) return;
  try {
    const { data } = await client.auth.getSession();
    if (!data.session) return;
    await client.auth.updateUser({ data: { [CLOUD_KEY]: items } });
  } catch {
    /* offline or not signed in: local copy is still saved */
  }
}

/**
 * Pull mistakes saved with the account and merge them with the local list.
 * Newer edits win. Returns the merged list.
 */
export async function pullMistakes(): Promise<Mistake[]> {
  const client = getSupabase();
  if (!client) return getMistakes();
  try {
    const { data } = await client.auth.getSession();
    if (!data.session) return getMistakes();
    const cloud = data.session.user?.user_metadata?.[CLOUD_KEY];
    if (!Array.isArray(cloud)) return getMistakes();
    const merged = new Map<string, Mistake>();
    for (const item of cloud.map((c: Partial<Mistake>) => normalize(c))) {
      merged.set(item.id, item);
    }
    for (const item of getMistakes()) {
      const previous = merged.get(item.id);
      if (
        !previous ||
        (item.updatedAt ?? "") >= (previous.updatedAt ?? "")
      ) {
        merged.set(item.id, item);
      }
    }
    const list = Array.from(merged.values()).sort((a, b) =>
      (b.updatedAt ?? b.date).localeCompare(a.updatedAt ?? a.date)
    );
    saveMistakes(list);
    return list;
  } catch {
    return getMistakes();
  }
}
