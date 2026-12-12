"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";
import { useApp } from "@/lib/store";
import AuthPanel from "@/components/AuthPanel";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useApp();

  useEffect(() => {
    const client = getSupabase();
    if (!client) return;
    const { data: sub } = client.auth.onAuthStateChange((_event, session) => {
      if (session) router.replace("/");
    });
    client.auth.getSession().then(({ data }) => {
      if (data.session) router.replace("/");
    });
    return () => sub.subscription.unsubscribe();
  }, [router]);

  const continueAsGuest = () => {
    try {
      localStorage.setItem("9rayti:guest", "true");
    } catch {
      /* ignore */
    }
    router.replace("/");
  };

  return (
    <div className="fade-up mx-auto w-full max-w-md space-y-4 pt-8">
      <button
        onClick={() => {
          if (typeof window !== "undefined" && window.history.length > 1) {
            router.back();
          } else {
            router.push("/bac-libre");
          }
        }}
        aria-label={t("common.back")}
        className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-bold text-navy dark:text-slate-100"
      >
        {"<--"}
      </button>

      <div className="text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/icon.png"
          alt="9rayti"
          width={56}
          height={56}
          className="mx-auto h-14 w-14 rounded-2xl object-cover shadow-[0_4px_12px_rgba(249,115,22,0.35)]"
        />
        <h1 className="mt-3 text-2xl font-extrabold text-navy dark:text-slate-100">9rayti</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("app.tagline")}</p>
      </div>

      <div className="card p-4">
        <AuthPanel />
      </div>

      <button onClick={continueAsGuest} className="btn-ghost w-full">
        {t("login.guest")}
      </button>

      <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
        <Link href="/" className="font-bold text-orange">{t("login.backHome")}</Link>
      </p>
    </div>
  );
}
