// Client-side bookmarks + per-lesson notes. Stored in localStorage so they
// work offline and without an account.

const BK_KEY = "9rayti:bookmarks:v1";
const NOTE_KEY = (slug: string) => `9rayti:note:${slug}`;

export function getBookmarks(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(BK_KEY) || "[]") as string[];
  } catch {
    return [];
  }
}

export function isBookmarked(slug: string): boolean {
  return getBookmarks().includes(slug);
}

export function toggleBookmark(slug: string): boolean {
  const list = getBookmarks();
  const next = list.includes(slug)
    ? list.filter((s) => s !== slug)
    : [...list, slug];
  try {
    localStorage.setItem(BK_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  return next.includes(slug);
}

export function getNote(slug: string): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(NOTE_KEY(slug)) || "";
  } catch {
    return "";
  }
}

export function setNote(slug: string, text: string) {
  try {
    if (text.trim() === "") localStorage.removeItem(NOTE_KEY(slug));
    else localStorage.setItem(NOTE_KEY(slug), text);
  } catch {
    /* ignore */
  }
}
