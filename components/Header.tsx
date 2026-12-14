"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BarChart3, BookMarked, Bookmark, BookOpen, Calculator, Check, Flame, GraduationCap, Home, Hourglass, Layers, LayoutGrid, Menu, MessageCircle, Moon, Search, Sparkles, Sun, Timer, Trash2, UserRound, X } from "lucide-react";
import { useApp } from "@/lib/store";
import { LANGS } from "@/lib/i18n";
import { daysUntil, nationalBacDate, regionalBacDate } from "@/lib/utils";
import type { Lang } from "@/lib/types";

export default function Header() {
  const { state, t, setLang, ready } = useApp();
  const pathname = usePathname();
  const isLogin = pathname === "/login";
  const [days, setDays] = useState<{
    regional: number;
    national: number;
  } | null>(null);
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);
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

  const isLibre = !!state.profile?.bacLibre;
  useEffect(() => {
    setDays({
      regional: daysUntil(regionalBacDate()),
      national: daysUntil(nationalBacDate()),
    });
  }, [state.profile?.level, isLibre]);

  const countdownKey =
    state.profile?.level === "1bac" ? "countdown.regional" : "countdown.label";
  const count =
    days === null
      ? null
      : state.profile?.level === "1bac"
        ? days.regional
        : days.national;
  const unit = (n: number | null) =>
    n === 1 ? t("countdown.day") : t("countdown.days");
  const label = state.profile?.name?.trim()
    ? state.profile.name.trim().split(" ")[0]
    : null;
  const navItems = [
    { href: "/", label: t("nav.home"), icon: Home },
    { href: "/chat", label: t("nav.chat"), icon: MessageCircle },
    { href: "/lessons", label: t("nav.lessons"), icon: BookOpen },
    { href: "/exam", label: t("nav.exam"), icon: Timer },
    { href: "/more", label: t("nav.more"), icon: LayoutGrid },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 dark:border-slate-700/70 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md">
      <div className="mx-auto w-full max-w-2xl px-4 pb-2.5 pt-3 lg:max-w-5xl lg:px-6">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl shadow-[0_4px_12px_rgba(249,115,22,0.35)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.png" alt="9rayti" width={36} height={36} className="h-full w-full object-cover" />
            </span>
            <span className="text-lg font-extrabold tracking-tight text-navy dark:text-slate-100">
              9rayti
            </span>
          </Link>

          {!isLogin && (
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
              href="/search"
              aria-label="Recherche"
              className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
            >
              <Search className="h-4 w-4" />
            </Link>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Menu"
                className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
              {menuOpen && (
                <div className="absolute end-0 top-10 z-40 w-56 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 shadow-lg">
                  {[
                    { href: "/vault", icon: BookMarked, label: t("menu.vault") },
                    { href: "/flashcards", icon: Layers, label: t("menu.flashcards") },
                    { href: "/checkpoint", icon: Check, label: t("menu.checkpoint") },
                    { href: "/bac-libre", icon: GraduationCap, label: t("menu.baclibre") },
                    { href: "/bookmarks", icon: Bookmark, label: t("menu.bookmarks") },
                    { href: "/mistakes", icon: Trash2, label: t("menu.mistakes") },
                    { href: "/essay", icon: Sparkles, label: t("menu.essay") },
                    { href: "/stats", icon: BarChart3, label: t("menu.stats") },
                    { href: "/simulator", icon: Calculator, label: t("menu.simulator") },
                    { href: "/tools", icon: Calculator, label: t("menu.tools") },
                  ].map((it) => {
                    const Icon = it.icon;
                    return (
                      <Link
                        key={it.href}
                        href={it.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-navy dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700"
                      >
                        <Icon className="h-4 w-4 text-orange" /> {it.label}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/more"
              aria-label={t("more.profile")}
              className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
            >
              <UserRound className="h-4 w-4" />
            </Link>
          </div>
          )}
        </div>

        {!isLogin && (
        <>
        <nav className="mt-2 hidden items-center gap-1 lg:flex">
          {navItems.map(({ href, label: itemLabel, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-orange-soft text-orange-dark dark:bg-orange-950/40"
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="h-4 w-4" /> {itemLabel}
              </Link>
            );
          })}
        </nav>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="text-[13px] font-semibold italic text-orange-dark">
            {t("app.tagline")}
          </p>
          {ready && (
            <div className="flex flex-wrap items-center gap-1 rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-white">
              <Hourglass className="h-3 w-3 text-orange" />
              <span>{label ? `${label} · ` : ""}</span>
              {isLibre ? (
                <span className="flex flex-wrap items-center gap-1">
                  <span>
                    {t("countdown.regional")}{" "}
                    {days === null ? "—" : days.regional} {unit(days?.regional ?? null)}
                  </span>
                  <span aria-hidden>·</span>
                  <span>
                    {t("countdown.label")}{" "}
                    {days === null ? "—" : days.national} {unit(days?.national ?? null)}
                  </span>
                </span>
              ) : (
                <span>
                  {t(countdownKey)}{" "}
                  {count === null ? "—" : count} {unit(count)}
                </span>
              )}
            </div>
          )}
        </div>
        </>
        )}
      </div>
    </header>
  );
}
