const KEY = "9rayti:mistakes:v1";

export type Mistake = {
  examId: string;
  subject: string;
  questionIndex: number;
  prompt: string;
  solution: string;
  date: string;
};

export function getMistakes(): Mistake[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function addMistakes(items: Mistake[]) {
  if (items.length === 0) return;
  const list = getMistakes();
  const key = (m: Mistake) => `${m.examId}:${m.questionIndex}`;
  const seen = new Set(list.map(key));
  const fresh = items.filter((m) => !seen.has(key(m)));
  const next = [...fresh, ...list].slice(0, 200);
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

export function clearMistakes() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
