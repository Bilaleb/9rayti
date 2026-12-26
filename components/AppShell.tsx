"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, WifiOff } from "lucide-react";
import Header from "./Header";
import LiquidGlassToggle from "./LiquidGlassToggle";
import InstallModal from "./InstallModal";
import Onboarding from "./Onboarding";
import AuthGuard from "./AuthGuard";
import QuickJump from "./QuickJump";
import SeoHead from "./SeoHead";
import { useApp } from "@/lib/store";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { isOnline, t, ready } = useApp();
  const pathname = usePathname() ?? "";
  const isPublicPage =
    pathname === "/login" ||
    pathname === "/bac-libre" ||
    pathname === "/offline";

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      /* offline support is optional */
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const apply = () => {
      const dark = localStorage.getItem("9rayti:theme") === "dark";
      document.documentElement.classList.toggle("dark", dark);
    };
    apply();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "9rayti:theme") apply();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <div className="min-h-dvh">
      <SeoHead />
      <Header />

      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="offline-banner sticky top-[92px] z-20 mx-auto flex w-full max-w-2xl items-center gap-2 bg-navy px-4 py-2 text-xs font-medium text-white lg:max-w-5xl lg:px-6"
        >
          <WifiOff className="h-4 w-4 shrink-0 text-orange" />
          <span>{t("more.offline")}</span>
        </div>
      )}

      <AuthGuard />
      <main className="app-main mx-auto w-full max-w-2xl px-4 pb-28 pt-4 lg:max-w-5xl lg:px-6 lg:pb-10">{children}</main>

      {!isPublicPage && !pathname.startsWith("/chat") && (
        <Link
          href="/chat"
          aria-label="9ray AI"
          title="9ray AI"
          className="fixed end-4 bottom-[calc(76px+env(safe-area-inset-bottom))] z-30 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-navy text-orange shadow-lg shadow-black/25 transition hover:scale-105 hover:border-orange/60 active:scale-95 dark:border-white/15 dark:bg-[#131622] dark:text-orange lg:hidden"
        >
          <Sparkles className="h-5 w-5" strokeWidth={2.2} />
        </Link>
      )}

      {!isPublicPage && <LiquidGlassToggle />}
      <QuickJump />
      <InstallModal />
      {ready && !isPublicPage && <Onboarding />}
    </div>
  );
}
