"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabase } from "@/lib/supabase";
import AuthPanel from "@/components/AuthPanel";

export default function LoginPage() {
  const router = useRouter();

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
      <div className="text-center">
        <span className="grid h-14 w-14 mx-auto place-items-center rounded-2xl bg-orange text-2xl font-black text-white shadow-[0_4px_12px_rgba(249,115,22,0.35)]">
          9
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-navy dark:text-slate-100">9rayti</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Ma t7fedch l'fikra… 3ich-ha!</p>
      </div>

      <div className="card p-4">
        <AuthPanel />
      </div>

      <button onClick={continueAsGuest} className="btn-ghost w-full">
        Continuer en mode invité
      </button>

      <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
        <Link href="/" className="font-bold text-orange">Retour à l'accueil</Link>
      </p>
    </div>
  );
}