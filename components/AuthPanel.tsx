"use client";

import { useEffect, useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { LogIn, LogOut, Mail, ShieldCheck } from "lucide-react";
import { useApp } from "@/lib/store";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export default function AuthPanel() {
  const { t } = useApp();
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [form, setForm] = useState({ email: "", password: "" });
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // A missing or malformed Supabase config must never crash the page.
  const [authUnavailable, setAuthUnavailable] = useState(
    !SUPABASE_URL || !SUPABASE_ANON
  );

  useEffect(() => {
    if (!SUPABASE_URL || !SUPABASE_ANON) return;
    let client: SupabaseClient;
    try {
      if (!/^https?:\/\//i.test(SUPABASE_URL)) throw new Error("bad url");
      client = createClient(SUPABASE_URL, SUPABASE_ANON, {
        auth: {
          // Use implicit flow so OAuth redirects return tokens in the URL hash,
          // which the client detects automatically (no separate callback route).
          flowType: "implicit",
          detectSessionInUrl: true,
          persistSession: true,
        },
      });
    } catch {
      setAuthUnavailable(true);
      return;
    }
    setSupabase(client);
    try {
      void client.auth
        .getSession()
        .then(({ data }) => {
          setEmail(data.session?.user.email ?? null);
        })
        .catch(() => {});
      const { data: sub } = client.auth.onAuthStateChange((_event, session) => {
        setEmail(session?.user.email ?? null);
      });
      return () => sub.subscription.unsubscribe();
    } catch {
      setAuthUnavailable(true);
    }
  }, []);

  if (authUnavailable) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-3 text-[11.5px] leading-snug text-slate-500 dark:text-slate-400">
        {t("more.authUnavailable")}
      </div>
    );
  }

  if (email) {
    return (
      <div className="space-y-2">
        <p className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
          <ShieldCheck className="h-4 w-4 text-emerald-500" />
          {t("more.signedInAs")} <strong className="text-navy dark:text-slate-100">{email}</strong>
        </p>
        <button
          onClick={async () => {
            await supabase?.auth.signOut();
          }}
          className="btn-ghost w-full"
        >
          <LogOut className="h-4 w-4" /> {t("more.signout")}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <p className="text-[11.5px] leading-snug text-slate-500 dark:text-slate-400">{t("more.guest")}</p>

      <form
        className="space-y-2"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!supabase) return;
          setBusy(true);
          setMessage(null);
          const { error } =
            mode === "in"
              ? await supabase.auth.signInWithPassword(form)
              : await supabase.auth.signUp(form);
          setBusy(false);
          if (error) setMessage(error.message || t("more.authError"));
          else if (mode === "up")
            setMessage("Compte créé — vérifie ton email si la confirmation est activée.");
        }}
      >
        <div className="relative">
          <Mail className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder={t("more.email")}
            className="input ps-10"
          />
        </div>
        <input
          type="password"
          required
          minLength={6}
          value={form.password}
          onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
          placeholder={t("more.password")}
          className="input"
        />
        <button type="submit" disabled={busy} className="btn-navy w-full">
          <LogIn className="h-4 w-4" />
          {mode === "in" ? t("more.signin") : t("more.signup")}
        </button>
      </form>

      <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-300 dark:text-slate-400">
        <span className="h-px flex-1 bg-slate-200" />
        {t("more.or")}
        <span className="h-px flex-1 bg-slate-200" />
      </div>

      <button
        onClick={async () => {
          if (!supabase) return;
          setBusy(true);
          setMessage(null);
          const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: `${window.location.origin}/` },
          });
          setBusy(false);
          if (error) setMessage(error.message || t("more.authError"));
        }}
        disabled={busy}
        className="btn-ghost w-full"
      >
        {t("more.google")}
      </button>

      <button
        onClick={() => {
          setMode((m) => (m === "in" ? "up" : "in"));
          setMessage(null);
        }}
        className="w-full text-center text-[11px] font-bold text-orange"
      >
        {mode === "in" ? t("more.signup") : t("more.signin")}
      </button>

      {message && (
        <p className="rounded-lg bg-amber-50 dark:bg-amber-950/40 px-3 py-2 text-[11px] text-amber-800">
          {message}
        </p>
      )}
    </div>
  );
}
