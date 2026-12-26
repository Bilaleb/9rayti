"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useApp } from "@/lib/store";
import { lessonsFor, contentLangFor, pickFor } from "@/lib/content";
import { dueRecallsFor } from "@/lib/recall";
import { getMistakes } from "@/lib/mistakes";
import { getWrongAnswers, isMastered, wrongMatchesProfile } from "@/lib/wrongAnswers";
import { loadWeeklyAttempts, weekKeyFor } from "@/lib/weekly-test";
import { LAB_META, loadLabProgress } from "@/lib/labs";
import { fillParams, pickTodayAction, type TodayAction, type TodayInput } from "@/lib/today";

/** One prominent daily starting point, computed from existing client state. */
export default function TodayFocus() {
  const { state, t, ready } = useApp();
  const [action, setAction] = useState<TodayAction | null>(null);

  useEffect(() => {
    if (!ready) return;
    const profile = state.profile;
    const dueRecalls = dueRecallsFor(state, profile).length;
    const mistakes = getMistakes().length;
    const weakCount = getWrongAnswers().filter(
      (item) => wrongMatchesProfile(item, profile) && !isMastered(item)
    ).length;
    const attempts = loadWeeklyAttempts();
    const currentWeek = weekKeyFor();
    const weeklyDone = attempts.some((attempt) => attempt.weekKey === currentWeek);
    const next = lessonsFor(profile).find((lesson) => !state.completed.includes(lesson.slug));
    const validated = loadLabProgress();
    const nextLab = LAB_META.find((lab) => !validated.includes(lab.id));
    const input: TodayInput = {
      dueRecalls,
      mistakes,
      weakCount,
      weeklyDone,
      nextLesson: next
        ? {
            slug: next.slug,
            title: pickFor(
              next.subject,
              next.title,
              contentLangFor(state.lang, profile),
              profile?.track
            ),
          }
        : null,
      nextLab: nextLab ? { href: nextLab.href } : null,
    };
    setAction(pickTodayAction(input));
  }, [ready, state]);

  if (!action) return null;

  const title = fillParams(t(action.titleKey), action.params);
  const desc = fillParams(t(action.descKey), action.params);

  return (
    <section
      aria-labelledby="today-focus-title"
      className="relative overflow-hidden rounded-2xl bg-navy p-4 text-white shadow-card"
    >
      <div className="pointer-events-none absolute -end-8 -top-8 h-24 w-24 rounded-full bg-orange/20 blur-2xl" />
      <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide text-slate-300 dark:text-slate-300">
        <Sparkles className="h-3.5 w-3.5 text-orange" />
        {t("today.title")}
      </p>
      <h2
        id="today-focus-title"
        className="mt-1.5 text-base font-extrabold leading-snug text-white"
      >
        {title}
      </h2>
      <p className="mt-1 text-xs leading-snug text-slate-200">{desc}</p>
      <Link
        href={action.href}
        className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-orange px-4 text-sm font-extrabold text-navy transition active:scale-[0.98]"
      >
        {t("today.cta")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
      </Link>
    </section>
  );
}
