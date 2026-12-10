const KEY = "9rayti:srs:v1";
const INTERVALS = [1, 3, 7, 14]; // days

export type SrsItem = {
  id: string;
  kind: "flashcard" | "mistake";
  subject: string;
  title: string;
  due: string; // ISO date
  stage: number; // 0..3
  lastRated?: number;
};

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function addDays(iso: string, days: number): string {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function loadSrs(): SrsItem[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}

export function saveSrs(items: SrsItem[]) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* ignore */ }
}

export function enqueueSrs(item: Omit<SrsItem, "due" | "stage">) {
  const list = loadSrs();
  if (list.some((x) => x.id === item.id)) return;
  list.push({ ...item, due: todayISO(), stage: 0 });
  saveSrs(list);
}

export function dueSrs(today = todayISO()): SrsItem[] {
  return loadSrs().filter((x) => x.due <= today);
}

export function rateSrs(id: string, rating: number) {
  // rating: 0 (forgot) .. 3 (easy)
  const list = loadSrs();
  const item = list.find((x) => x.id === id);
  if (!item) return;
  if (rating <= 1) {
    item.stage = 0;
  } else {
    item.stage = Math.min(INTERVALS.length - 1, item.stage + 1);
  }
  item.lastRated = rating;
  item.due = addDays(todayISO(), INTERVALS[item.stage]);
  saveSrs(list);
}

export function removeSrs(id: string) {
  saveSrs(loadSrs().filter((x) => x.id !== id));
}