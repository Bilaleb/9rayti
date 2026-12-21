import type { AppState, Profile } from "../lib/types";

/** Minimal browser storage stub for localStorage-backed modules under Node. */
export function installFakeBrowser() {
  const store = new Map<string, string>();
  const events: string[] = [];

  const storage = {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  } as Storage;

  const win = {
    localStorage: storage,
    dispatchEvent: (event: Event) => {
      events.push((event as { type?: string })?.type ?? "");
      return true;
    },
    addEventListener: () => {},
    removeEventListener: () => {},
  };

  Object.defineProperty(globalThis, "window", {
    configurable: true,
    writable: true,
    value: win,
  });
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    get: () => storage,
  });
  (globalThis as { CustomEvent?: unknown }).CustomEvent = class {
    type: string;
    constructor(type: string) {
      this.type = type;
    }
  };

  return {
    storage,
    events,
    reset() {
      store.clear();
      events.length = 0;
    },
  };
}

export function makeProfile(patch: Partial<Profile> = {}): Profile {
  return {
    level: "2bac",
    track: "pc",
    name: "Youssef",
    onboarded: true,
    ...patch,
  };
}

export function makeState(patch: Partial<AppState> = {}): AppState {
  return {
    profile: null,
    lang: "fr",
    streakCount: 0,
    lastVisit: null,
    lastLessonDate: null,
    completed: [],
    completedAt: {},
    quiz: {},
    exams: {},
    examUpdatedAt: {},
    soundOn: false,
    ...patch,
  };
}
