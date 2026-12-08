"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Flame, Hourglass, Moon, Sun, UserRound } from "lucide-react";
import { useApp } from "@/lib/store";
import { LANGS } from "@/lib/i18n";
import { bacDate, daysUntil } from "@/lib/utils";
import type { Lang } from "@/lib/types";

export default function Header() {
  const { state, t, setLang, ready } = useApp();
  const [days, setDays] = useState<number | null>(null);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("9rayti:theme", next ? "dark" : "light");
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    setDays(daysUntil(bacDate()));
  }, []);

  const countdownKey =
    state.profile?.level === "1bac" ? "countdown.regional" : "countdown.label";
  const label = state.profile?.name?.trim()
    ? state.profile.name.trim().split(" ")[0]
    : null;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 dark:border-slate-700/70 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md">
      <div className="mx-auto w-full max-w-2xl px-4 pb-2.5 pt-3">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange text-lg font-black text-white shadow-[0_4px_12px_rgba(249,115,22,0.35)]">
              9
            </span>
            <span className="text-lg font-extrabold tracking-tight text-navy dark:text-slate-100">
              9rayti
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <div
              className="flex items-center gap-1 rounded-full bg-orange-soft dark:bg-orange-950/40 px-2.5 py-1 text-xs font-bold text-orange-dark"
              title={t("home.streakHint")}
            >
              <Flame className="h-3.5 w-3.5" />
              {state.streakCount}
            </div>

            <label className="relative">
              <span className="sr-only">{t("more.lang")}</span>
              <select
                value={state.lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="appearance-none rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-1 ps-2.5 pe-6 text-xs font-bold text-navy dark:text-slate-100 outline-none focus:border-orange"
              >
                {LANGS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.short}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute end-2 top-1/2 -translate-y-1/2 text-[8px] text-slate-400 dark:text-slate-500">
                ▼
              </span>
            </label>

            <button
              onClick={toggleTheme}
              aria-label="Theme"
              className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              href="/more"
              aria-label={t("more.profile")}
              className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
            >
              <UserRound className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="text-[13px] font-semibold italic text-orange-dark">
            {t("app.tagline")}
          </p>
          {ready && (
            <div className="flex items-center gap-1 rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-white">
              <Hourglass className="h-3 w-3 text-orange" />
              <span>{label ? `${label} · ` : ""}</span>
              <span>
                {t(countdownKey)}{" "}
                {days === null ? "—" : days}{" "}
                {days === 1 ? t("countdown.day") : t("countdown.days")}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
