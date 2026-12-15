"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { useApp } from "@/lib/store";
import {
  WRONG_EVENT,
  dueWrongAnswersForProfile,
  getWrongAnswers,
  pullWrongAnswers,
} from "@/lib/wrongAnswers";

/** Compact « À revoir aujourd'hui » card for the home screen. */
export default function ReviewVaultCard() {
  const { state, t, ready } = useApp();
  const [due, setDue] = useState(0);

  useEffect(() => {
    if (!ready) return;
    const load = () =>
      setDue(
        dueWrongAnswersForProfile(getWrongAnswers(), state.profile, state.lang)
          .length
      );
    load();
    void pullWrongAnswers().then(load);
    const onChange = () => load();
    window.addEventListener(WRONG_EVENT, onChange);
    return () => window.removeEventListener(WRONG_EVENT, onChange);
    // state.lang / state.profile are read by load: recount on change.
  }, [ready, state.lang, state.profile]);

  if (!ready) return null;

  return (
    <section className="flex items-center gap-3 rounded-2xl border border-orange/20 bg-orange-soft p-4 shadow-card dark:border-orange-950/30">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange text-white">
        <RotateCcw className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {t("reviewVault.cardSub")}
        </p>
        {due > 0 ? (
          <p className="text-base font-extrabold text-navy dark:text-slate-100">
            {t("reviewVault.cardTitle")} · {due}
          </p>
        ) : (
          <p className="flex items-center gap-1.5 text-base font-extrabold text-navy dark:text-slate-100">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            {t("reviewVault.allMastered")}
          </p>
        )}
      </div>
      {due > 0 && (
        <Link
          href="/review"
          className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-orange px-3 py-2 text-xs font-bold text-white active:scale-[0.98]"
        >
          {t("reviewVault.reviewNow")}
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </Link>
      )}
    </section>
  );
}
