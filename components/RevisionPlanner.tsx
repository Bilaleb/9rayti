"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Layers,
  ListChecks,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { buildDailyPlan, planDoneFor, togglePlanTask } from "@/lib/planner";
import { SUBJECTS, contentLangFor, pickFor } from "@/lib/content";

const ICONS = {
  review: Sparkles,
  lesson: BookOpen,
  drill: Layers,
} as const;

export default function RevisionPlanner() {
  const { state, t, markStudyDone } = useApp();
  const [done, setDone] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const tasks = mounted ? buildDailyPlan(state, state.profile) : [];

  useEffect(() => {
    setMounted(true);
    setDone(planDoneFor());
  }, []);

  const completed = tasks.filter((task) => done.includes(task.id)).length;

  function toggle(id: string) {
    const isDone = togglePlanTask(id);
    setDone(planDoneFor());
    if (isDone) markStudyDone();
  }

  if (tasks.length === 0) return null;

  return (
    <section className="card p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
          <ListChecks className="h-4 w-4 text-orange" /> {t("plan.title")}
        </h2>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
          {completed}/{tasks.length}
        </span>
      </div>
      <p className="mb-2 text-[10.5px] text-slate-500 dark:text-slate-400">
        {t("plan.sub")}
      </p>

      <div className="space-y-1.5">
        {tasks.map((task) => {
          const Icon = ICONS[task.kind];
          const subject = SUBJECTS.find((s) => s.id === task.subject);
          const isDone = done.includes(task.id);
          const reason =
            task.reason === "coefficient"
              ? t("plan.coeff")
              : task.reason === "recall"
                ? t("plan.recall")
                : task.reason === "ask"
                  ? t("plan.ask")
                  : t("plan.weak");
          return (
            <div
              key={task.id}
              className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 ${
                isDone
                  ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30"
                  : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"
              }`}
            >
              <button
                onClick={() => toggle(task.id)}
                aria-label={isDone ? t("plan.done") : t("plan.markDone")}
                className="grid h-6 w-6 shrink-0 place-items-center"
              >
                {isDone ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Circle className="h-5 w-5 text-slate-300 dark:text-slate-600" />
                )}
              </button>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-orange dark:bg-slate-900">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <Link href={task.href} className="min-w-0 flex-1">
                <p
                  className={`truncate text-xs font-bold ${
                    isDone
                      ? "text-slate-400 line-through dark:text-slate-500"
                      : "text-navy dark:text-slate-100"
                  }`}
                >
                  {task.title}
                </p>
                <p className="truncate text-[10px] text-slate-400 dark:text-slate-500">
                  {subject?.emoji}{" "}
                  {subject ? pickFor(subject.id, subject.name, contentLangFor(state.lang, state.profile), state.profile?.track) : ""} ·{" "}
                  {reason}
                  {task.coefficient ? ` · ×${task.coefficient}` : ""}
                </p>
              </Link>
            </div>
          );
        })}
      </div>

      {completed === tasks.length && (
        <p className="mt-2 text-center text-[10.5px] font-bold text-emerald-600 dark:text-emerald-400">
          {t("plan.allDone")}
        </p>
      )}
    </section>
  );
}
