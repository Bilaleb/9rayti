"use client";

import { useEffect } from "react";
import { WifiOff } from "lucide-react";
import Header from "./Header";
import BottomNav from "./BottomNav";
import Onboarding from "./Onboarding";
import { useApp } from "@/lib/store";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { isOnline, t, ready } = useApp();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production") return;
    navigator.serviceWorker.register("/sw.js").catch(() => {
      /* offline support is optional */
    });
  }, []);

  return (
    <div className="min-h-dvh">
      <Header />

      {!isOnline && (
        <div className="sticky top-[92px] z-20 mx-auto flex w-full max-w-2xl items-center gap-2 bg-navy px-4 py-2 text-xs font-medium text-white">
          <WifiOff className="h-4 w-4 shrink-0 text-orange" />
          <span>{t("more.offline")}</span>
        </div>
      )}

      <main className="mx-auto w-full max-w-2xl px-4 pb-28 pt-4">{children}</main>

      <BottomNav />
      {ready && <Onboarding />}
    </div>
  );
}
