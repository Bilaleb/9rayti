"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { AppState, Lang, Level, Profile, Track } from "./types";
import { translate } from "./i18n";
import { localDayKey as todayKey } from "./utils";

const STORAGE_KEY = "9rayti:state:v1";

const DEFAULT_STATE: AppState = {
  profile: null,
  lang: "fr",
  streakCount: 0,
  lastVisit: null,
  lastLessonDate: null,
  completed: [],
  quiz: {},
  exams: {},
  soundOn: true,
};

type Store = {
  state: AppState;
  ready: boolean;
  t: (key: string) => string;
  isOnline: boolean;
  setLang: (lang: Lang) => void;
  saveProfile: (profile: Profile) => void;
  setLevel: (level: Level) => void;
  setTrack: (track: Track) => void;
  completeLesson: (slug: string) => void;
  saveQuiz: (slug: string, score: number, total: number) => void;
  saveExam: (id: string, score: number) => void;
  reset: () => void;
};

const AppContext = createContext<Store | null>(null);

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayKey(d);
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [ready, setReady] = useState(false);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    let loaded: AppState = DEFAULT_STATE;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        loaded = { ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<AppState>) };
      }
    } catch {
      loaded = DEFAULT_STATE;
    }
    // The Darija option was removed: fall back to French for old saves.
    if (loaded.lang !== "fr" && loaded.lang !== "ar") {
      loaded = { ...loaded, lang: "fr" };
    }
    const today = todayKey();
    if (loaded.lastVisit !== today) {
      const next = loaded.lastVisit === yesterdayKey() ? loaded.streakCount + 1 : 1;
      loaded = { ...loaded, streakCount: next, lastVisit: today };
    }
    setState(loaded);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked */
    }
  }, [state, ready]);

  useEffect(() => {
    setIsOnline(navigator.onLine);
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  const setLang = useCallback((lang: Lang) => {
    setState((s) => ({ ...s, lang }));
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = state.lang === "ar" ? "ar" : "fr";
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  }, [ready, state.lang]);

  const saveProfile = useCallback((profile: Profile) => {
    setState((s) => ({ ...s, profile: { ...profile, onboarded: true } }));
  }, []);

  const setLevel = useCallback((level: Level) => {
    setState((s) =>
      s.profile ? { ...s, profile: { ...s.profile, level } } : s
    );
  }, []);

  const setTrack = useCallback((track: Track) => {
    setState((s) =>
      s.profile ? { ...s, profile: { ...s.profile, track } } : s
    );
  }, []);

  const completeLesson = useCallback((slug: string) => {
    setState((s) => ({
      ...s,
      completed: s.completed.includes(slug)
        ? s.completed
        : [...s.completed, slug],
      lastLessonDate: todayKey(),
    }));
  }, []);

  const saveQuiz = useCallback((slug: string, score: number, total: number) => {
    setState((s) => {
      const prev = s.quiz[slug];
      if (prev && prev.score >= score) return s;
      return { ...s, quiz: { ...s.quiz, [slug]: { score, total } } };
    });
  }, []);

  const saveExam = useCallback((id: string, score: number) => {
    setState((s) => ({
      ...s,
      exams: { ...s.exams, [id]: Math.max(s.exams[id] ?? 0, score) },
    }));
  }, []);

  const reset = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<Store>(
    () => ({
      state,
      ready,
      t: (key: string) => translate(state.lang, key),
      isOnline,
      setLang,
      saveProfile,
      setLevel,
      setTrack,
      completeLesson,
      saveQuiz,
      saveExam,
      reset,
    }),
    [
      state,
      ready,
      isOnline,
      setLang,
      saveProfile,
      setLevel,
      setTrack,
      completeLesson,
      saveQuiz,
      saveExam,
      reset,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): Store {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
