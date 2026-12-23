"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Lock, PencilLine, ShieldCheck } from "lucide-react";
import type { GuidedStep } from "@/lib/guided-steps";
import { getCompletedSteps, markGuidedStepDone } from "@/lib/guided-steps";
import { useApp } from "@/lib/store";
import { cn, fmt } from "@/lib/utils";
import MathText from "./MathText";
import ProgressBar from "./ProgressBar";

export default function GuidedLessonMode({
  steps,
  lessonSlug,
  lessonTitle,
  onGoExercises,
  onMastered,
  onExitGuided,
  mastered,
}: {
  steps: GuidedStep[];
  lessonSlug: string;
  lessonTitle: string;
  onGoExercises: () => void;
  onMastered: () => void;
  onExitGuided: () => void;
  mastered?: boolean;
}) {
  const { t } = useApp();
  const [completed, setCompleted] = useState<number[]>([]);
  const [expandedDone, setExpandedDone] = useState<number | null>(null);
  const [justMastered, setJustMastered] = useState(false);

  useEffect(() => {
    setCompleted(getCompletedSteps(lessonSlug));
  }, [lessonSlug]);

  const total = Math.max(1, steps.length);
  const doneSet = new Set(completed.filter((i) => i >= 0 && i < steps.length));
  const allDone = steps.length > 0 && steps.every((_, i) => doneSet.has(i));
  const currentIndex = allDone
    ? steps.length - 1
    : steps.findIndex((_, i) => !doneSet.has(i));
  const currentStepNumber = allDone ? steps.length : Math.max(1, currentIndex + 1);
  const pct = Math.min(100, Math.round((currentStepNumber / total) * 100));

  const markDone = (index: number) => {
    const next = markGuidedStepDone(lessonSlug, index);
    setCompleted(next);
    setExpandedDone(null);
  };

  const handleMastered = () => {
    onMastered();
    setJustMastered(true);
  };

  return (
    <section className="space-y-3" aria-label={t("guided.title")}>
      <div className="card p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] font-black uppercase tracking-wide text-orange">
              {t("guided.title")}
            </p>
            <h2 className="mt-0.5 truncate text-sm font-extrabold text-navy dark:text-slate-100">
              {lessonTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onExitGuided}
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-xl border border-slate-200 px-3 text-[11px] font-bold text-slate-600 transition hover:border-orange dark:border-slate-700 dark:text-slate-300"
          >
            {t("guided.exit")}
          </button>
        </div>
        <p className="mt-2 text-xs font-bold text-navy dark:text-slate-100">
          {fmt(t("guided.progress"), { i: currentStepNumber, n: total, pct })}
        </p>
        <ProgressBar value={pct} className="mt-1.5" />
      </div>

      {steps.map((step, index) => {
        const isDone = doneSet.has(index);
        const isCurrent = !allDone && index === currentIndex;
        const isLocked = !isDone && !isCurrent;
        const isOpen = isCurrent || expandedDone === index;

        if (isLocked) {
          return (
            <article
              key={index}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/70 p-3.5 opacity-70 dark:border-slate-700 dark:bg-slate-800/60"
              aria-disabled="true"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-400 dark:bg-slate-700 dark:text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10.5px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                  {fmt(t("guided.progress"), {
                    i: index + 1,
                    n: total,
                    pct: Math.round(((index + 1) / total) * 100),
                  })}
                </p>
                <p className="truncate text-sm font-bold text-slate-500 dark:text-slate-400" dir={step.dir}>
                  {step.stepTitle}
                </p>
                <p className="mt-0.5 text-[10.5px] text-slate-400 dark:text-slate-500">
                  {t("guided.locked")}
                </p>
              </div>
            </article>
          );
        }

        return (
          <article
            key={index}
            className={cn(
              "card overflow-hidden",
              isCurrent && "border-orange/50 ring-1 ring-orange/20",
              isDone && !isOpen && "border-emerald-200 dark:border-emerald-900/60"
            )}
          >
            <button
              type="button"
              onClick={() => {
                if (isDone) setExpandedDone(expandedDone === index ? null : index);
              }}
              className="flex min-h-[52px] w-full items-center gap-3 p-3.5 text-start"
              aria-expanded={isOpen}
            >
              <span
                className={cn(
                  "grid h-9 w-9 shrink-0 place-items-center rounded-xl text-xs font-black",
                  isDone
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                    : "bg-orange text-white"
                )}
              >
                {isDone ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10.5px] font-black uppercase tracking-wide text-orange">
                  {fmt(t("guided.progress"), {
                    i: index + 1,
                    n: total,
                    pct: Math.round(((index + 1) / total) * 100),
                  })}
                </span>
                <span
                  className="block text-sm font-extrabold leading-snug text-navy dark:text-slate-100"
                  dir={step.dir}
                >
                  {step.stepTitle}
                </span>
              </span>
              {isDone && (
                <span className="shrink-0 text-slate-400 dark:text-slate-500">
                  {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </span>
              )}
            </button>

            {isOpen && (
              <div className="space-y-3 border-t border-slate-100 px-3.5 pb-4 pt-3.5 dark:border-slate-700">
                <div dir={step.dir} className="text-[14.5px]">
                  <MathText>{step.explanation}</MathText>
                </div>

                {step.example && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900/50">
                    <p className="mb-1 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      <PencilLine className="h-3.5 w-3.5 text-orange" /> {t("guided.example")}
                    </p>
                    <div dir={step.dir}>
                      <MathText className="text-[13.5px]">{step.example}</MathText>
                    </div>
                  </div>
                )}

                {step.keyFormulaOrRule && (
                  <div className="rounded-xl border border-orange/30 bg-orange-soft/70 p-3 dark:bg-orange-950/30">
                    <p className="mb-1 text-[11px] font-black uppercase tracking-wide text-orange-dark dark:text-orange">
                      {t("guided.keyRule")}
                    </p>
                    <div dir={/^\s*\$/.test(step.keyFormulaOrRule) ? "ltr" : step.dir}>
                      <MathText className="text-[13.5px] font-semibold">
                        {step.keyFormulaOrRule}
                      </MathText>
                    </div>
                  </div>
                )}

                {isCurrent && !isDone && (
                  <button
                    type="button"
                    onClick={() => markDone(index)}
                    className="btn-primary min-h-[44px] w-full"
                  >
                    <CheckCircle2 className="h-4 w-4" /> {t("guided.understood")}
                  </button>
                )}

                {isDone && (
                  <p className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3.5 w-3.5" /> {t("guided.understood")} ✓
                  </p>
                )}
              </div>
            )}
          </article>
        );
      })}

      {allDone && (
        <div className="card animate-pop border-emerald-300 p-4 text-center dark:border-emerald-800">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h2 className="mt-2 text-base font-extrabold text-navy dark:text-slate-100">
            {t("guided.doneTitle")}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t("guided.doneSub")}</p>

          <div className="mt-3 grid grid-cols-1 gap-2">
            <button type="button" onClick={onGoExercises} className="btn-primary min-h-[44px] w-full">
              {t("guided.goExercises")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={handleMastered}
              disabled={mastered || justMastered}
              className={cn(
                "btn-ghost min-h-[44px] w-full",
                (mastered || justMastered) &&
                  "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
              )}
            >
              <CheckCircle2 className="h-4 w-4" />{" "}
              {mastered || justMastered ? t("guided.mastered") : t("guided.markMastered")}
            </button>
          </div>
          {(mastered || justMastered) && (
            <p className="mt-2 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              {t("guided.masteredHint")}
            </p>
          )}
        </div>
      )}

    </section>
  );
}
