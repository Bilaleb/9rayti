"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ListChecks, Timer } from "lucide-react";
import { useApp } from "@/lib/store";
import { buildDailyStudyPlan, getPlanDay, PLAN_EVENT } from "@/lib/study-plan";
import { RECALL_EVENT } from "@/lib/recall";
import { WRONG_EVENT } from "@/lib/wrongAnswers";
import { ProgressRing } from "@/components/Skeleton";

/** Compact « Plan du jour » card for the home screen. */
export default function StudyPlanCard() {
  const { state, t, ready } = useApp();
  const [mounted, setMounted] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setMounted(true);
    const bump = () => setTick((v) => v + 1);
    window.addEventListener(PLAN_EVENT, bump);
    window.addEventListener(RECALL_EVENT, bump);
    window.addEventListener(WRONG_EVENT, bump);
    window.addEventListener("storage", bump);
    return () => {
      window.removeEventListener(PLAN_EVENT, bump);
      window.removeEventListener(RECALL_EVENT, bump);
      window.removeEventListener(WRONG_EVENT, bump);
      window.removeEventListener("storage", bump);
    };
  }, []);

  const plan = useMemo(
    () => (mounted ? buildDailyStudyPlan(state, state.profile) : null),
    // tick forces a recount after localStorage changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mounted, state, tick]
  );

  const day = useMemo(
    () => (plan ? getPlanDay(plan.date) : null),
    // tick refreshes after local storage updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [plan, tick]
  );

  if (!ready || !plan || plan.tasks.length === 0) return null;

  const total = plan.tasks.length;
  const pct = total ? Math.round((plan.doneCount / total) * 100) : 0;
  const complete = total > 0 && plan.doneCount === total;
  const doneIds = new Set(day?.done ?? []);
  const skippedIds = new Set(day?.skipped ?? []);

  return (
    <section className="card p-4">
      <div className="flex items-start gap-3">
        <ProgressRing
          value={pct}
          size={58}
          stroke={6}
          label={`${plan.doneCount}/${total}`}
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
              <ListChecks className="h-4 w-4 text-orange" /> {t("plan.dayTitle")}
            </h2>
            {plan.sprint && (
              <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-black text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
                {t("plan.badgeSprint")}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {t("plan.goal")} · {plan.doneCount}/{total} {t("plan.progress")}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
              <Timer className="h-3 w-3 text-orange" /> {plan.totalMinutes} {t("plan.minutes")}
            </span>
            <span className="inline-flex gap-1" aria-hidden>
              {plan.tasks.map((task) => (
                <span
                  key={task.id}
                  className={`h-1.5 w-5 rounded-full ${
                    doneIds.has(task.id) && !skippedIds.has(task.id)
                      ? "bg-emerald-500"
                      : "bg-slate-200 dark:bg-slate-700"
                  }`}
                />
              ))}
            </span>
          </div>
          {complete && (
            <p className="mt-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              {t("plan.todayDone")}
            </p>
          )}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <Link href="/plan" className="btn-primary min-h-[44px] flex-1 text-xs">
          {t("plan.view")}
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </Link>
        <Link
          href="/readiness"
          className="btn-ghost min-h-[44px] px-3 text-xs"
        >
          {t("readiness.title")}
        </Link>
      </div>
    </section>
  );
}
