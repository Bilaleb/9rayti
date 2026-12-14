"use client";

import { useEffect, useState } from "react";

export type ReadingTheme = "light" | "sepia" | "dark";

type Stored = { size: number; theme: ReadingTheme };

const KEY = "9rayti:reading:v1";
const MIN = 14;
const MAX = 21;

function load(): Stored {
  if (typeof window === "undefined") return { size: 16, theme: "light" };
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || "{}") as Partial<Stored>;
    const size =
      typeof value.size === "number" && value.size >= MIN && value.size <= MAX
        ? value.size
        : 16;
    const theme: ReadingTheme =
      value.theme === "sepia" || value.theme === "dark" ? value.theme : "light";
    return { size, theme };
  } catch {
    return { size: 16, theme: "light" };
  }
}

export function useReadingPrefs() {
  const [size, setSizeState] = useState(16);
  const [theme, setThemeState] = useState<ReadingTheme>("light");
  const [focus, setFocusState] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const value = load();
    setSizeState(value.size);
    setThemeState(value.theme);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ size, theme } satisfies Stored));
    } catch {
      /* ignore */
    }
  }, [size, theme, loaded]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("reading-focus", focus);
    return () => document.documentElement.classList.remove("reading-focus");
  }, [focus]);

  const setSize = (value: number) =>
    setSizeState(Math.min(MAX, Math.max(MIN, value)));
  const setTheme = (value: ReadingTheme) => setThemeState(value);

  return {
    size,
    theme,
    focus,
    setSize,
    setTheme,
    decrease: () => setSizeState((value) => Math.max(MIN, value - 1)),
    increase: () => setSizeState((value) => Math.min(MAX, value + 1)),
    toggleFocus: () => setFocusState((value) => !value),
    setFocus: setFocusState,
  };
}
