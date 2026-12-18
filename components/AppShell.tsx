"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { WifiOff } from "lucide-react";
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
  const pathname = usePathname();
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
        <div className="offline-banner sticky top-[92px] z-20 mx-auto flex w-full max-w-2xl items-center gap-2 bg-navy px-4 py-2 text-xs font-medium text-white lg:max-w-5xl lg:px-6">
          <WifiOff className="h-4 w-4 shrink-0 text-orange" />
          <span>{t("more.offline")}</span>
        </div>
      )}

      <AuthGuard />
      <main className="app-main mx-auto w-full max-w-2xl px-4 pb-28 pt-4 lg:max-w-5xl lg:px-6 lg:pb-10">{children}</main>

      {!isPublicPage && <LiquidGlassToggle />}
      <QuickJump />
      <InstallModal />
      {ready && !isPublicPage && <Onboarding />}
    </div>
  );
}
