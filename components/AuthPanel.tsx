"use client";

import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { LogIn, LogOut, Mail, ShieldCheck, UserRound } from "lucide-react";
import { useApp } from "@/lib/store";
import { getSupabase } from "@/lib/supabase";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function formatAuthError(error: { message?: string; status?: number; code?: string } | null, t: (k: string) => string) {
  if (!error) return null;
  return `${error.message || t("more.authError")}${error.status ? ` (status ${error.status})` : ""}${error.code ? ` [${error.code}]` : ""}`;
}

export default function AuthPanel() {
  const { t, setProfileName } = useApp();
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [form, setForm] = useState({ email: "", password: "" });
  const [username, setUsername] = useState("");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [diag, setDiag] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  // A missing or malformed Supabase config must never crash the page.
  const [authUnavailable, setAuthUnavailable] = useState(
    !SUPABASE_URL || !SUPABASE_ANON
  );

  useEffect(() => {
    const client = getSupabase();
    if (!client) {
      setAuthUnavailable(true);
      return;
    }
    setSupabase(client);
    // Surface exact errors returned by Supabase in the OAuth redirect URL
    // (both hash and query forms).
    try {
      const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      const q = new URLSearchParams(window.location.search);
      for (const p of [params, q]) {
        const err = p.get("error");
        const desc = p.get("error_description");
        const code = p.get("error_code") || p.get("code");
        if (err || desc) {
          setMessage(
            [err, desc, code ? `(${code})` : null]
              .filter(Boolean)
              .join(" — ")
          );
        }
      }
    } catch {
      /* ignore */
    }
    try {
      void client.auth
        .getSession()
        .then(({ data, error }) => {
          if (error) setMessage(`getSession: ${error.message}${error.status ? ` (status ${error.status})` : ""}${error.code ? ` [${error.code}]` : ""}`);
          else setEmail(data.session?.user.email ?? null);
        })
        .catch((e: unknown) => {
          setMessage(`getSession threw: ${e instanceof Error ? e.message : String(e)}`);
        });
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
          const cleanUsername = username.trim();
          if (mode === "up" && cleanUsername.length < 3) {
            setMessage(t("more.usernameInvalid"));
            return;
          }
          setBusy(true);
          setMessage(null);
          const { error } =
            mode === "in"
              ? await supabase.auth.signInWithPassword(form)
              : await supabase.auth.signUp({
                  ...form,
                  options: { data: { username: cleanUsername } },
                });
          setBusy(false);
          if (error) setMessage(formatAuthError(error, t) ?? t("more.authError"));
          else if (mode === "up") {
            setProfileName(cleanUsername);
            setMessage(t("more.signupDone"));
          }
        }}
      >
        {mode === "up" && (
          <div className="relative">
            <UserRound className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              required
              minLength={3}
              maxLength={30}
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={t("more.username")}
              className="input ps-10"
            />
          </div>
        )}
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
          if (error) setMessage(formatAuthError(error, t) ?? t("more.authError"));
        }}
        disabled={busy}
        className="btn-ghost w-full"
      >
        {t("more.google")}
      </button>

      {mode === "in" && (
        <button
          type="button"
          onClick={async () => {
            if (!supabase) return;
            if (!form.email) {
              setMessage(t("more.forgotPasswordEmail"));
              return;
            }
            setBusy(true);
            setMessage(null);
            const { error } = await supabase.auth.resetPasswordForEmail(
              form.email,
              { redirectTo: `${window.location.origin}/reset-password` }
            );
            setBusy(false);
            if (error) setMessage(formatAuthError(error, t) ?? t("more.authError"));
            else setMessage(t("more.resetSent"));
          }}
          disabled={busy}
          className="w-full text-center text-[11px] font-bold text-slate-500 hover:text-orange dark:text-slate-400"
        >
          {t("more.forgotPassword")}
        </button>
      )}

      <button
        onClick={() => {
          setMode((m) => (m === "in" ? "up" : "in"));
          setUsername("");
          setMessage(null);
        }}
        className="w-full text-center text-[11px] font-bold text-orange"
      >
        {mode === "in" ? t("more.signup") : t("more.signin")}
      </button>

      {message && (
        <p className="rounded-lg bg-amber-50 dark:bg-amber-950/40 px-3 py-2 text-[11px] text-amber-800 break-words">
          {message}
        </p>
      )}

      <details className="text-[10.5px] text-slate-500 dark:text-slate-400">
        <summary className="cursor-pointer font-bold">{t("more.diagnose")}</summary>
        <div className="mt-1 space-y-1.5">
          <button
            type="button"
            disabled={checking || !supabase}
            onClick={async () => {
              if (!supabase) return;
              setChecking(true);
              setDiag(null);
              const lines: string[] = [];
              lines.push(`URL: ${SUPABASE_URL}`);
              lines.push(`anon key: ${SUPABASE_ANON ? SUPABASE_ANON.slice(0, 12) + "…" : "(missing)"}`);
              lines.push(`origin: ${typeof window !== "undefined" ? window.location.origin : "(ssr)"}`);
              try {
                const r = await fetch(`${SUPABASE_URL}/auth/v1/settings`, {
                  headers: { apikey: SUPABASE_ANON as string },
                });
                lines.push(`settings HTTP: ${r.status} ${r.statusText}`);
              } catch (e) {
                lines.push(`settings fetch error: ${e instanceof Error ? e.message : String(e)}`);
              }
              try {
                const { data, error } = await supabase.auth.getSession();
                if (error) lines.push(`getSession error: ${error.message} (status ${error.status ?? "?"}) [${error.code ?? ""}]`);
                else lines.push(`session: ${data.session ? data.session.user.email : "(none)"}`);
              } catch (e) {
                lines.push(`getSession threw: ${e instanceof Error ? e.message : String(e)}`);
              }
              try {
                const { data, error } = await supabase.auth.getUser();
                if (error) lines.push(`getUser error: ${error.message} (status ${error.status ?? "?"}) [${error.code ?? ""}]`);
                else lines.push(`user: ${data.user ? data.user.email : "(none)"}`);
              } catch (e) {
                lines.push(`getUser threw: ${e instanceof Error ? e.message : String(e)}`);
              }
              setDiag(lines.join("\n"));
              setChecking(false);
            }}
            className="btn-ghost w-full text-[10.5px]"
          >
            {checking ? t("more.checking") : t("more.runCheck")}
          </button>
          {diag && (
            <pre className="whitespace-pre-wrap rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-1.5 text-[10px] leading-snug break-words">
              {diag}
            </pre>
          )}
        </div>
      </details>
    </div>
  );
}
