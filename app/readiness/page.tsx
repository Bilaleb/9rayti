"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Circle,
  Gauge,
  Target,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { readinessFor, type ReadinessStatus } from "@/lib/readiness";
import { CHECKPOINT_EVENT } from "@/lib/checkpoint-log";
import { WEAK_EVENT } from "@/lib/weak-chapters";
import { WRONG_EVENT } from "@/lib/wrongAnswers";
import { ProgressRing } from "@/components/Skeleton";
import ProgressBar from "@/components/ProgressBar";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<ReadinessStatus, string> = {
  ready: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
  needs: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  risk: "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300",
  not_started: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

const STATUS_ICON: Record<ReadinessStatus, React.ReactNode> = {
  ready: <CheckCircle2 className="h-3.5 w-3.5" />,
  needs: <AlertTriangle className="h-3.5 w-3.5" />,
  risk: <AlertTriangle className="h-3.5 w-3.5" />,
  not_started: <Circle className="h-3.5 w-3.5" />,
};

const STATUS_KEY: Record<ReadinessStatus, string> = {
  ready: "readiness.ready",
  needs: "readiness.needsWork",
  risk: "readiness.atRisk",
  not_started: "readiness.notStarted",
};

export default function ReadinessPage() {
  const { state, t, ready } = useApp();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const bump = () => setTick((v) => v + 1);
    window.addEventListener(CHECKPOINT_EVENT, bump);
    window.addEventListener(WEAK_EVENT, bump);
    window.addEventListener(WRONG_EVENT, bump);
    window.addEventListener("storage", bump);
    return () => {
      window.removeEventListener(CHECKPOINT_EVENT, bump);
      window.removeEventListener(WEAK_EVENT, bump);
      window.removeEventListener(WRONG_EVENT, bump);
      window.removeEventListener("storage", bump);
    };
  }, []);

  const result = useMemo(
    () => readinessFor(state, state.profile),
    // tick refreshes after stored activity changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, tick]
  );

  if (!ready) return null;

  const daysLabel =
    result.daysToExam <= 0
      ? t("readiness.examToday")
      : result.daysToExam === 1
        ? t("readiness.dayLeft")
        : t("readiness.daysLeft").replace("{n}", String(result.daysToExam));
  const examLabel =
    result.examKind === "both"
      ? t("readiness.examBoth")
      : result.examKind === "regional"
        ? t("readiness.examRegional")
        : t("readiness.examNational");

  return (
    <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("plan.backHome")}
      </Link>

      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <Gauge className="h-5 w-5 text-orange" /> {t("readiness.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("readiness.sub")}</p>
      </header>

      <section className="card flex items-center gap-4 p-4">
        <ProgressRing value={result.overall} size={72} stroke={7} />
        <div className="min-w-0 flex-1">
          <p className="text-[10.5px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("readiness.overall")}
          </p>
          <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs font-bold text-navy dark:text-slate-100">
            <CalendarClock className="h-3.5 w-3.5 text-orange" /> {examLabel} · {daysLabel}
          </p>
          <p className="mt-1 text-[10.5px] leading-snug text-slate-500 dark:text-slate-400">
            {t("readiness.overallHint")}
          </p>
        </div>
      </section>

      {result.subjects.length === 0 ? (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("readiness.noLessons")}
        </div>
      ) : (
        <div className="space-y-3">
          {result.subjects.map((item) => {
            const isNew = item.status === "not_started";
            const parts = [
              { key: "readiness.coverage", value: item.breakdown.coverage },
              { key: "readiness.accuracy", value: item.breakdown.accuracy },
              { key: "readiness.exercises", value: item.breakdown.exercises },
              { key: "readiness.reviewHealth", value: item.breakdown.reviewHealth },
            ];
            return (
              <article key={item.subject} className="card overflow-hidden p-4">
                <div className="flex items-start gap-3">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-lg"
                    style={{ background: item.bg }}
                  >
                    {item.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
                        {item.name}
                      </h2>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black",
                          STATUS_STYLE[item.status]
                        )}
                      >
                        {STATUS_ICON[item.status]} {t(STATUS_KEY[item.status])}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
                      {item.completedLessons}/{item.totalLessons} {t("readiness.coverage").toLowerCase()}
                      {!isNew && item.weakChapters > 0
                        ? ` · ${t("readiness.weakCount").replace("{n}", String(item.weakChapters))}`
                        : ""}
                    </p>
                  </div>
                  {!isNew && (
                    <div className="shrink-0 text-end">
                      <p className="text-2xl font-black leading-none text-navy dark:text-slate-100">
                        {item.score}
                        <span className="text-xs font-bold text-slate-400">/100</span>
                      </p>
                      <p className="text-[9.5px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                        {t("readiness.priority")}
                      </p>
                    </div>
                  )}
                </div>

                {isNew ? (
                  <p className="mt-3 rounded-xl bg-slate-50 p-3 text-[12px] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                    {t("readiness.noActivity")}
                  </p>
                ) : (
                  <div className="mt-3 space-y-2">
                    {parts.map((part) => (
                      <div key={part.key}>
                        <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          <span>{t(part.key)}</span>
                          <span className="font-bold">
                            {part.value === null ? "—" : `${part.value}%`}
                          </span>
                        </div>
                        <ProgressBar value={part.value ?? 0} />
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
                    <Target className="h-3.5 w-3.5 text-orange" />
                    {item.weakChapters > 0
                      ? t("readiness.weakCount").replace("{n}", String(item.weakChapters))
                      : t("plan.detail.uncovered")}
                  </span>
                  <Link
                    href={item.nextHref}
                    className="btn-primary min-h-[44px] px-3 text-[11.5px]"
                  >
                    {isNew ? t("readiness.start") : t("readiness.fixNext")}
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
