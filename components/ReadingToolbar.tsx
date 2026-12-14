"use client";

import { Coffee, Maximize2, Minimize2, Moon, Sun } from "lucide-react";
import { useApp } from "@/lib/store";
import type { ReadingTheme, useReadingPrefs } from "@/lib/reading";

type Prefs = ReturnType<typeof useReadingPrefs>;

export default function ReadingToolbar({ prefs }: { prefs: Prefs }) {
  const { t } = useApp();

  const themes: { id: ReadingTheme; icon: typeof Sun; label: string }[] = [
    { id: "light", icon: Sun, label: t("reading.light") },
    { id: "sepia", icon: Coffee, label: t("reading.sepia") },
    { id: "dark", icon: Moon, label: t("reading.dark") },
  ];

  return (
    <div className="sticky top-2 z-20 flex flex-wrap items-center justify-between gap-1.5 rounded-2xl border border-slate-200/80 bg-white/95 px-2 py-1.5 shadow-card backdrop-blur dark:border-slate-700/80 dark:bg-slate-800/95">
      <span className="hidden px-1 text-[9.5px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500 sm:inline">
        {t("reading.tools")}
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={prefs.decrease}
          disabled={prefs.size <= 14}
          aria-label={t("reading.smaller")}
          className="grid h-7 w-7 place-items-center rounded-lg bg-slate-100 text-[11px] font-black text-navy transition active:scale-95 disabled:opacity-40 dark:bg-slate-700 dark:text-slate-100"
        >
          A−
        </button>
        <span className="w-5 text-center font-mono text-[10px] font-bold text-slate-400 dark:text-slate-500">
          {prefs.size}
        </span>
        <button
          type="button"
          onClick={prefs.increase}
          disabled={prefs.size >= 21}
          aria-label={t("reading.bigger")}
          className="grid h-7 w-7 place-items-center rounded-lg bg-slate-100 text-[11px] font-black text-navy transition active:scale-95 disabled:opacity-40 dark:bg-slate-700 dark:text-slate-100"
        >
          A+
        </button>
      </div>

      <div className="flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-700">
        {themes.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => prefs.setTheme(id)}
            aria-label={label}
            title={label}
            className={`grid h-6 w-6 place-items-center rounded-md transition ${
              prefs.theme === id
                ? "bg-white text-orange shadow-sm dark:bg-slate-800"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={prefs.toggleFocus}
        aria-label={prefs.focus ? t("reading.exitFocus") : t("reading.focus")}
        title={prefs.focus ? t("reading.exitFocus") : t("reading.focus")}
        className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold transition active:scale-95 ${
          prefs.focus
            ? "bg-orange text-white"
            : "bg-slate-100 text-navy dark:bg-slate-700 dark:text-slate-100"
        }`}
      >
        {prefs.focus ? (
          <Minimize2 className="h-3.5 w-3.5" />
        ) : (
          <Maximize2 className="h-3.5 w-3.5" />
        )}
        <span className="hidden sm:inline">
          {prefs.focus ? t("reading.exitFocus") : t("reading.focus")}
        </span>
      </button>
    </div>
  );
}
