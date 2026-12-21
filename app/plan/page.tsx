"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Circle,
  Clock,
  ListChecks,
  RefreshCw,
  RotateCcw,
  SkipForward,
} from "lucide-react";
import { useApp } from "@/lib/store";
import {
  buildDailyStudyPlan,
  getPlanDay,
  planCountdownLabel,
  PLAN_EVENT,
  regeneratePlan,
  skipPlanTask,
  swapPlanTask,
  togglePlanTask,
  type PlanBlockKind,
} from "@/lib/study-plan";
import { SUBJECTS, contentLangFor, findLesson, getLocalizedLesson, pickFor } from "@/lib/content";
import { ProgressRing } from "@/components/Skeleton";
import { cn } from "@/lib/utils";

const BLOCK_ICON: Record<PlanBlockKind, string> = {
  warmup: "🔥",
  focus: "🎯",
  practice: "✍️",
  quickcheck: "⚡",
};

const BLOCK_TONE: Record<PlanBlockKind, string> = {
  warmup: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  focus: "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300",
  practice: "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300",
  quickcheck: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
};

export default function PlanPage() {
  const { state, t, ready, markStudyDone } = useApp();
  const [tick, setTick] = useState(0);
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const bump = () => setTick((v) => v + 1);
    window.addEventListener(PLAN_EVENT, bump);
    window.addEventListener("storage", bump);
    return () => {
      window.removeEventListener(PLAN_EVENT, bump);
      window.removeEventListener("storage", bump);
    };
  }, []);

  const plan = useMemo(
    () => buildDailyStudyPlan(state, state.profile),
    // tick refreshes after local storage updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, tick]
  );
  const day = useMemo(() => getPlanDay(plan.date), [plan.date, tick]);

  if (!ready) return null;

  const total = plan.tasks.length;
  const pct = total ? Math.round((plan.doneCount / total) * 100) : 0;
  const complete = total > 0 && plan.doneCount === total;

  function subjectLabel(subjectId: string, lessonSlug?: string): string {
    const subj = SUBJECTS.find((s) => s.id === subjectId);
    if (!subj) return subjectId;
    const lesson = lessonSlug ? findLesson(lessonSlug) : undefined;
    const lang = lesson
      ? getLocalizedLesson(lesson, {
          uiLang: state.lang,
          arabicOption: state.profile?.arabicOption,
          track: state.profile?.track,
        }).contentLang
      : contentLangFor(state.lang, state.profile);
    return pickFor(subj.id, subj.name, lang, state.profile?.track);
  }

  const countdown = planCountdownLabel(state, state.profile);

  function handleToggle(id: string) {
    const done = togglePlanTask(id, plan.date);
    if (done) markStudyDone();
    setTick((v) => v + 1);
  }

  function handleRegenerate() {
    regeneratePlan(plan.date);
    setFlash(true);
    window.setTimeout(() => setFlash(false), 2000);
    setTick((v) => v + 1);
  }

  return (
    <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("plan.backHome")}
        </Link>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[10.5px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          <CalendarClock className="h-3 w-3 text-orange" /> {countdown}
        </span>
      </div>

      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <ListChecks className="h-5 w-5 text-orange" /> {t("plan.dayTitle")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("plan.sub")}</p>
      </header>

      {plan.sprint && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-[12px] text-rose-800 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
          <p className="font-extrabold">🏁 {t("plan.sprint")}</p>
          <p className="mt-0.5 leading-snug">{t("plan.sprintSub")}</p>
        </div>
      )}

      <section className="card flex items-center gap-3 p-4">
        <ProgressRing value={pct} size={62} stroke={6} label={`${plan.doneCount}/${total}`} />
        <div className="min-w-0 flex-1">
          <p className="text-[10.5px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("plan.goal")}
          </p>
          <p className="text-sm font-extrabold text-navy dark:text-slate-100">
            {plan.doneCount}/{total} {t("plan.progress")} · {plan.totalMinutes} {t("plan.minutes")}
          </p>
          {complete ? (
            <p className="mt-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              {t("plan.allDone")}
            </p>
          ) : (
            <p className="mt-0.5 text-[10.5px] text-slate-500 dark:text-slate-400">
              {t("plan.sub")}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleRegenerate}
          className="btn-ghost min-h-[44px] shrink-0 px-3 text-[11px]"
        >
          <RotateCcw className="h-3.5 w-3.5" /> {t("plan.regenerate")}
        </button>
      </section>

      {flash && (
        <p className="rounded-xl bg-emerald-50 px-3 py-2 text-[11.5px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
          {t("plan.regenerated")}
        </p>
      )}

      {total === 0 ? (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("plan.empty")}
        </div>
      ) : (
        <div className="space-y-3">
          {plan.tasks.map((task, index) => {
            const done = day.done.includes(task.id) && !day.skipped.includes(task.id);
            const skipped = day.skipped.includes(task.id);
            return (
              <article
                key={task.id}
                className={cn(
                  "card p-4 transition",
                  done && "border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/20",
                  skipped && "opacity-60"
                )}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggle(task.id)}
                    aria-label={done ? t("plan.done") : t("plan.markDone")}
                    aria-pressed={done}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
                  >
                    {done ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                    ) : (
                      <Circle className="h-6 w-6 text-slate-300 dark:text-slate-600" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-black text-slate-500 dark:bg-slate-700 dark:text-slate-300">
                        {index + 1} · {t(`plan.block.${task.kind}`)}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-black",
                          BLOCK_TONE[task.kind]
                        )}
                      >
                        {BLOCK_ICON[task.kind]} {task.minutes} {t("plan.minutes")}
                      </span>
                      <span className="rounded-full bg-orange-soft px-2 py-0.5 text-[10px] font-bold text-orange-dark dark:bg-orange-950/40 dark:text-orange">
                        {t(`plan.reason.${task.reason}`)}
                      </span>
                      {done && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          ✓ {t("plan.done")}
                        </span>
                      )}
                      {skipped && (
                        <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-black text-slate-600 dark:bg-slate-700 dark:text-slate-200">
                          {t("plan.skipped")}
                        </span>
                      )}
                    </div>
                    <h2
                      className={cn(
                        "mt-1.5 text-sm font-extrabold text-navy dark:text-slate-100",
                        done && "text-slate-400 line-through dark:text-slate-500",
                        skipped && "line-through"
                      )}
                    >
                      {task.title}
                    </h2>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-slate-500 dark:text-slate-400">
                      {task.detail}
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-semibold text-slate-400 dark:text-slate-500">
                      <span>
                        {SUBJECTS.find((s) => s.id === task.subject)?.emoji}{" "}
                        {subjectLabel(task.subject, task.lessonSlug)}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {task.minutes} {t("plan.minutes")}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <Link
                    href={task.href}
                    className="btn-primary min-h-[44px] px-2 text-[11px]"
                  >
                    {t("plan.open")} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      swapPlanTask(task.kind, task.id, plan.date);
                      setTick((v) => v + 1);
                    }}
                    className="btn-ghost min-h-[44px] px-2 text-[11px]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> {t("plan.swap")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      skipPlanTask(task.id, plan.date);
                      setTick((v) => v + 1);
                    }}
                    aria-pressed={skipped}
                    className="btn-ghost min-h-[44px] px-2 text-[11px]"
                  >
                    <SkipForward className="h-3.5 w-3.5" />{" "}
                    {skipped ? t("more.cancel") : t("plan.skip")}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {complete && (
        <div className="card flex items-center gap-3 border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-extrabold text-emerald-800 dark:text-emerald-200">
              {t("plan.todayDone")}
            </p>
            <Link href="/readiness" className="inline-flex min-h-[44px] items-center text-[11px] font-bold text-emerald-700 underline dark:text-emerald-300">
              {t("readiness.title")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
