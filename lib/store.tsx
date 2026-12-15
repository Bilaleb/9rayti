"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { canUseArabicOption } from "./types";

/** 1ère Bac : PC/SVT fusionnent en Sciences Expérimentales. 2ème Bac/Bac Libre : séparation. */
function normalizeLevelTrack(profile: Profile): Profile {
  if (profile.level === "1bac" && !profile.bacLibre) {
    if (profile.track === "pc" || profile.track === "svt") {
      return { ...profile, track: "sciExp" };
    }
  } else if (profile.track === "sciExp") {
    return { ...profile, track: "pc" };
  }
  return profile;
}
import type { AppState, Lang, Level, Profile, Track } from "./types";
import { translate } from "./i18n";
import { localDayKey as todayKey } from "./utils";
import { getSupabase } from "./supabase";
import { loadCloudState, saveCloudState } from "./cloudSync";
import { mergeStates } from "./stateMerge";
import { notifyInstallValue } from "./installTrigger";

const STORAGE_KEY = "9rayti:state:v1";
const PENDING_KEY = "9rayti:sync-pending";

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

function loadStoredState(): AppState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return { ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<AppState>) };
  } catch {
    return null;
  }
}

function nowIso(): string {
  return new Date().toISOString();
}

/**
 * Merge and keep the current reference when nothing changed. A merge that
 * changes nothing must not return a new state: every new state is saved,
 * the save fires a storage event in the other tab, that tab merges and
 * saves back, and two tabs loop forever.
 */
function mergeKeepRef(current: AppState, incoming: AppState): AppState {
  const merged = mergeStates(current, incoming);
  return JSON.stringify(merged) === JSON.stringify(current) ? current : merged;
}

type Store = {
  state: AppState;
  ready: boolean;
  t: (key: string) => string;
  isOnline: boolean;
  /** True when progress made offline is still waiting for the account sync. */
  syncPending: boolean;
  setLang: (lang: Lang) => void;
  saveProfile: (profile: Profile) => void;
  setProfileName: (name: string) => void;
  setLevel: (level: Level) => void;
  setTrack: (track: Track) => void;
  completeLesson: (slug: string) => void;
  markStudyDone: () => void;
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
  const [cloudReady, setCloudReady] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [syncPending, setSyncPending] = useState(false);

  useEffect(() => {
    try {
      setSyncPending(localStorage.getItem(PENDING_KEY) === "1");
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    let loaded: AppState = loadStoredState() ?? DEFAULT_STATE;
    // The Darija option was removed: fall back to French for old saves.
    if (loaded.lang !== "fr" && loaded.lang !== "ar") {
      loaded = { ...loaded, lang: "fr" };
    }
    // Old saves have no profile time stamp. Give the stored profile one, so
    // a later merge does not silently keep an older copy. A stored profile
    // with arabicOption is newer than the old default, so keep that choice.
    if (loaded.profile && !loaded.profileUpdatedAt) {
      loaded = { ...loaded, profileUpdatedAt: nowIso() };
    }
    // Old saves have no language time stamp either, so a stored non-French
    // language wins over the old default instead of flipping back on reload.
    if (loaded.lang && loaded.lang !== "fr" && !loaded.langUpdatedAt) {
      loaded = { ...loaded, langUpdatedAt: nowIso() };
    }
    const today = todayKey();
    if (loaded.lastVisit !== today) {
      const next = loaded.lastVisit === yesterdayKey() ? loaded.streakCount + 1 : 1;
      loaded = { ...loaded, streakCount: next, lastVisit: today };
    }
    setState(loaded);
    setReady(true);
  }, []);

  // The interface direction follows the selected language so Arabic pages
  // render right-to-left.
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    try {
      document.cookie = `lang=${state.lang}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      /* ignore */
    }
  }, [state.lang]);

  // After the first completed quiz, let the install modal offer itself.
  useEffect(() => {
    if (!ready) return;
    if (Object.keys(state.quiz).length > 0) notifyInstallValue();
  }, [ready, state.quiz]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        localStorage.setItem(PENDING_KEY, "1");
      } else {
        localStorage.removeItem(PENDING_KEY);
      }
    } catch {
      /* storage full or blocked */
    }
  }, [state, ready]);

  // Pull account progress once the local state is ready. The save effect waits
  // for this pull, so local guest progress is never overwritten by the cloud.
  useEffect(() => {
    if (!ready) return;
    let active = true;

    const pull = async () => {
      const cloud = await loadCloudState();
      if (!active) return;
      if (cloud) setState((current) => mergeKeepRef(current, cloud));
      setCloudReady(true);
    };
    void pull();

    const client = getSupabase();
    if (!client) {
      setCloudReady(true);
      return;
    }
    const { data: sub } = client.auth.onAuthStateChange((event, session) => {
      if (!session) return;
      if (event !== "SIGNED_IN") return;
      setCloudReady(false);
      void loadCloudState().then((cloud) => {
        if (!active) return;
        if (cloud) setState((current) => mergeKeepRef(current, cloud));
        setCloudReady(true);
      });
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, [ready]);

  // Save progress to the account after a short pause. If the device is
  // offline, saveCloudState returns false and the pending marker stays set.
  useEffect(() => {
    if (!ready || !cloudReady) return;
    const timer = setTimeout(() => {
      void saveCloudState(state).then((ok) => {
        if (ok) setSyncPending(false);
      });
    }, 2000);
    return () => clearTimeout(timer);
  }, [state, ready, cloudReady]);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    // When the connection returns, merge the queued local changes with the
    // current state. Completed lessons are united; quiz and exam scores keep
    // the best result. This makes offline progress safe across tabs.
    const on = () => {
      setIsOnline(true);
      try {
        const stored = loadStoredState();
        setState((current) => {
          const merged = stored ? mergeKeepRef(current, stored) : current;
          // Push the queued offline progress to the account after reconnecting.
          // Keep the pending marker until the account really accepts the save.
          void saveCloudState(merged).then((ok) => {
            if (ok) {
              setSyncPending(false);
              try {
                localStorage.removeItem(PENDING_KEY);
              } catch {
                /* ignore */
              }
            }
          });
          return merged;
        });
      } catch {
        /* ignore */
      }
    };
    const off = () => {
      setIsOnline(false);
      setSyncPending(true);
      try {
        localStorage.setItem(PENDING_KEY, "1");
      } catch {
        /* ignore */
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const raw = event.newValue;
      if (!raw) return;
      try {
        const incoming = JSON.parse(raw) as AppState;
        setState((current) => mergeKeepRef(current, incoming));
      } catch {
        /* ignore malformed data */
      }
    };

    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setLang = useCallback((lang: Lang) => {
    setState((s) => (s.lang === lang ? s : { ...s, lang, langUpdatedAt: nowIso() }));
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = state.lang === "ar" ? "ar" : "fr";
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  }, [ready, state.lang]);

  const saveProfile = useCallback((profile: Profile) => {
    const normalized = normalizeLevelTrack(profile);
    const clean: Profile = {
      ...normalized,
      arabicOption: canUseArabicOption(normalized.track) ? normalized.arabicOption : false,
    };
    setState((s) => ({
      ...s,
      profile: { ...clean, onboarded: true },
      profileUpdatedAt: nowIso(),
    }));
  }, []);

  const setProfileName = useCallback((name: string) => {
    const clean = name.trim();
    if (!clean) return;
    setState((s) => {
      if (s.profile)
        return {
          ...s,
          profile: { ...s.profile, name: clean },
          profileUpdatedAt: nowIso(),
        };
      return {
        ...s,
        profile: { level: "2bac", track: "pc", name: clean, onboarded: false },
        profileUpdatedAt: nowIso(),
      };
    });
  }, []);

  const setLevel = useCallback((level: Level) => {
    setState((s) => {
      if (!s.profile) return s;
      const next = normalizeLevelTrack({ ...s.profile, level });
      return {
        ...s,
        profile: {
          ...next,
          arabicOption: canUseArabicOption(next.track) ? next.arabicOption : false,
        },
        profileUpdatedAt: nowIso(),
      };
    });
  }, []);

  const setTrack = useCallback((track: Track) => {
    setState((s) =>
      s.profile
        ? {
            ...s,
            profile: {
              ...s.profile,
              track,
              arabicOption: canUseArabicOption(track) ? s.profile.arabicOption : false,
            },
            profileUpdatedAt: nowIso(),
          }
        : s
    );
  }, []);

  const completeLesson = useCallback((slug: string) => {
    const now = new Date().toISOString();
    setState((s) => ({
      ...s,
      completed: s.completed.includes(slug)
        ? s.completed
        : [...s.completed, slug],
      completedAt: { ...(s.completedAt ?? {}), [slug]: now },
      lastLessonDate: todayKey(),
    }));
  }, []);

  const markStudyDone = useCallback(() => {
    const today = todayKey();
    setState((s) =>
      s.lastLessonDate === today ? s : { ...s, lastLessonDate: today }
    );
  }, []);

  const saveQuiz = useCallback((slug: string, score: number, total: number) => {
    setState((s) => {
      const prev = s.quiz[slug];
      if (prev && prev.score >= score && prev.updatedAt) return s;
      const now = new Date().toISOString();
      return { ...s, quiz: { ...s.quiz, [slug]: { score, total, updatedAt: now } } };
    });
  }, []);

  const saveExam = useCallback((id: string, score: number) => {
    const now = new Date().toISOString();
    setState((s) => ({
      ...s,
      exams: { ...s.exams, [id]: Math.max(s.exams[id] ?? 0, score) },
      examUpdatedAt: { ...(s.examUpdatedAt ?? {}), [id]: now },
    }));
  }, []);

  const reset = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(PENDING_KEY);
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
      syncPending,
      setLang,
      saveProfile,
      setProfileName,
      setLevel,
      setTrack,
      completeLesson,
      markStudyDone,
      saveQuiz,
      saveExam,
      reset,
    }),
    [
      state,
      ready,
      isOnline,
      syncPending,
      setLang,
      saveProfile,
      setProfileName,
      setLevel,
      setTrack,
      completeLesson,
      markStudyDone,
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
