"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import {
  BookOpen,
  Flame,
  Home,
  Hourglass,
  LayoutGrid,
  Menu,
  MessageCircle,
  Moon,
  Search,
  Sun,
  Timer,
  UserRound,
  X,
} from "lucide-react"
import ToolsDirectory from "./ToolsDirectory"
import BrandLogo from "./BrandLogo"
import { useApp } from "@/lib/store"
import { LANGS } from "@/lib/i18n"
import { daysUntil, nationalBacDate, regionalBacDate } from "@/lib/utils"
import type { Lang } from "@/lib/types"
import { StreakDisplay } from "./StreakDisplay"

export default function Header() {
  const { state, t, setLang, ready } = useApp()
  const pathname = usePathname() ?? ""
  const isLogin = pathname === "/login"
  const [days, setDays] = useState<{
    regional: number
    national: number
  } | null>(null)
  const [dark, setDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const apply = () => {
      const h = Math.ceil(header.getBoundingClientRect().height)
      document.documentElement.style.setProperty("--app-header-h", `${h}px`)
    }
    apply()
    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(apply)
        : null
    observer?.observe(header)
    window.addEventListener("resize", apply)
    return () => {
      observer?.disconnect()
      window.removeEventListener("resize", apply)
    }
  }, [])
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [])
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"))
  }, [])
  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle("dark", next)
    try {
      localStorage.setItem("9rayti:theme", next ? "dark" : "light")
    } catch {
      /* ignore */
    }
  }

  const isLibre = !!state.profile?.bacLibre
  useEffect(() => {
    setDays({
      regional: daysUntil(regionalBacDate()),
      national: daysUntil(nationalBacDate()),
    })
  }, [state.profile?.level, isLibre])

  const countdownKey =
    state.profile?.level === "1bac" ? "countdown.regional" : "countdown.label"
  const count =
    days === null
      ? null
      : state.profile?.level === "1bac"
        ? days.regional
        : days.national
  const unit = (n: number | null) =>
    n === 1 ? t("countdown.day") : t("countdown.days")
  const label = state.profile?.name?.trim()
    ? state.profile.name.trim().split(" ")[0]
    : null
  const navItems = [
    { href: "/", label: t("nav.home"), icon: Home },
    { href: "/chat", label: t("nav.chat"), icon: MessageCircle },
    { href: "/lessons", label: t("nav.lessons"), icon: BookOpen },
    { href: "/exam", label: t("nav.exam"), icon: Timer },
    { href: "/more", label: t("nav.more"), icon: LayoutGrid },
  ]

  return (
    <header ref={headerRef} className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0f172a]">
      <div className="mx-auto w-full max-w-2xl px-2 pb-2.5 pt-3 sm:px-4 lg:max-w-5xl lg:px-6">
        <div className="flex items-center justify-between gap-2">
          <Link href="/" className="flex min-h-[44px] shrink-0 items-center">
            <BrandLogo />
          </Link>

          {!isLogin && (
          <div className="flex items-center gap-0.5 sm:gap-1">
            <StreakDisplay />

            <label className="relative">
              <span className="sr-only">{t("more.lang")}</span>
              <select
                value={state.lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="min-h-[44px] min-w-[44px] appearance-none rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-1 ps-2 pe-5 text-xs font-bold text-navy dark:text-slate-100 outline-none focus:border-orange"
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
              className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("9rayti:open-search"))
              }
              aria-label={t("search.title")}
              title={t("search.hint")}
              className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100 active:scale-95"
            >
              <Search className="h-4 w-4" />
            </button>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Menu"
                className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
              {menuOpen && (
                <div className="absolute end-0 top-11 z-40 w-64 max-w-[calc(100vw-1rem)] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 shadow-xl">
                  <ToolsDirectory compact onNavigate={() => setMenuOpen(false)} />
                </div>
              )}
            </div>

            <Link
              href="/more"
              aria-label={t("more.profile")}
              className="hidden h-11 w-11 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100 sm:grid"
            >
              <UserRound className="h-4 w-4" />
            </Link>
          </div>
          )}

          {!isLogin && (
          <div className="flex items-center gap-2">
            <div
              key={state.streakCount}
              className="animate-pop flex items-center gap-1 rounded-full bg-orange-soft dark:bg-orange-950/40 px-2.5 py-1 text-xs font-bold text-orange-dark dark:text-orange"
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
                className="min-h-[44px] min-w-[44px] appearance-none rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-1 ps-2 pe-5 text-xs font-bold text-navy dark:text-slate-100 outline-none focus:border-orange"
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
              className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("9rayti:open-search"))
              }
              aria-label={t("search.title")}
              title={t("search.hint")}
              className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100 active:scale-95"
            >
              <Search className="h-4 w-4" />
            </button>

            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="Menu"
                className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
              {menuOpen && (
                <div className="absolute end-0 top-11 z-40 w-64 max-w-[calc(100vw-1rem)] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 shadow-xl">
                  <ToolsDirectory compact onNavigate={() => setMenuOpen(false)} />
                </div>
              )}
            </div>

            <Link
              href="/more"
              aria-label={t("more.profile")}
              className="hidden h-11 w-11 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100 sm:grid"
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
              href === "/" ? pathname === "/" : pathname.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${`
                  active
                    ? "bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange"
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                `}`}
              >
                <Icon className="h-4 w-4" /> {itemLabel}
              </Link>
            )
          })}
        </nav>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="text-[13px] font-semibold italic text-orange-dark dark:text-orange">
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
  )
}
