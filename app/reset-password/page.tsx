"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";
import { useApp } from "@/lib/store";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { t } = useApp();
  const supabase = getSupabase();
  const authUnavailable = !supabase;

  const [ready, setReady] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) {
        setHasSession(!!session);
      }
    });
    void supabase.auth.getSession().then(({ data }) => {
      setHasSession(!!data.session);
      setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  if (authUnavailable) {
    return (
      <div className="fade-up mx-auto w-full max-w-md space-y-4 pt-8">
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-3 text-[11.5px] leading-snug text-slate-500 dark:text-slate-400">
          {t("more.authUnavailable")}
        </div>
        <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
          <Link href="/login" className="font-bold text-orange">
            {t("login.backHome")}
          </Link>
        </p>
      </div>
    );
  }

  if (!ready) return null;

  if (!hasSession) {
    return (
      <div className="fade-up mx-auto w-full max-w-md space-y-4 pt-8">
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
          {t("more.resetInvalid")}
        </h1>
        <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
          <Link href="/login" className="font-bold text-orange">
            {t("more.signin")}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="fade-up mx-auto w-full max-w-md space-y-4 pt-8">
      <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
        {t("more.newPassword")}
      </h1>

      {done ? (
        <div className="space-y-3">
          <p className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 text-[11px] text-emerald-800 dark:text-emerald-300">
            {message}
          </p>
          <button
            onClick={() => router.replace("/login")}
            className="btn-navy w-full"
          >
            {t("more.signin")}
          </button>
        </div>
      ) : (
        <form
          className="space-y-2"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!supabase) return;
            if (password !== confirm) {
              setMessage(t("more.passwordMismatch"));
              return;
            }
            setBusy(true);
            setMessage(null);
            const { error } = await supabase.auth.updateUser({ password });
            setBusy(false);
            if (error) setMessage(error.message);
            else {
              setDone(true);
              setMessage(t("more.passwordUpdated"));
            }
          }}
        >
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t("more.newPassword")}
            className="input"
          />
          <input
            type="password"
            required
            minLength={6}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder={t("more.confirmPassword")}
            className="input"
          />
          <button type="submit" disabled={busy} className="btn-navy w-full">
            {busy ? t("more.checking") : t("more.updatePassword")}
          </button>
          {message && (
            <p className="rounded-lg bg-amber-50 dark:bg-amber-950/40 px-3 py-2 text-[11px] text-amber-800 break-words">
              {message}
            </p>
          )}
        </form>
      )}

      <p className="text-center text-[11px] text-slate-400 dark:text-slate-500">
        <Link href="/login" className="font-bold text-orange">
          {t("login.backHome")}
        </Link>
      </p>
    </div>
  );
}
