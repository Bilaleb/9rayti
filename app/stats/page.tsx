"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useApp } from "@/lib/store";
import { SUBJECTS, contentLangFor, getSubject, lessonsFor } from "@/lib/content";
import { pickFor } from "@/lib/content/subjects";
import { weakSubjects } from "@/lib/weakTopics";
import ProgressBar from "@/components/ProgressBar";

export default function StatsPage() {
  const { state, t } = useApp();
  const completed = state.completed.length;
  const quizEntries = Object.entries(state.quiz);
  const quizAvg =
    quizEntries.length === 0
      ? 0
      : Math.round(
          (quizEntries.reduce((s, [, v]) => s + v.score / v.total, 0) / quizEntries.length) * 100
        );
  const examEntries = Object.entries(state.exams);
  const examAvg =
    examEntries.length === 0
      ? 0
      : Math.round(examEntries.reduce((s, [, v]) => s + v, 0) / examEntries.length);

  const weak = weakSubjects(state, state.profile);
  const lessons = lessonsFor(state.profile);
  const perSubject = SUBJECTS.map((s) => {
    const list = lessons.filter((l) => l.subject === s.id);
    const done = list.filter((l) => state.completed.includes(l.slug)).length;
    const quizzes = list
      .map((l) => state.quiz[l.slug])
      .filter((q): q is { score: number; total: number } => Boolean(q));
    const avg = quizzes.length
      ? Math.round(
          (quizzes.reduce((sum, q) => sum + q.score / q.total, 0) / quizzes.length) * 100
        )
      : null;
    return { s, total: list.length, done, avg };
  }).filter((x) => x.total > 0);

  return (
    <div className="fade-up space-y-4">
      <Link href="/more" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
      </Link>
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("stats.title")}</h1>
        {state.profile?.bacLibre && (
          <p className="mt-1 inline-flex rounded-full bg-orange-soft dark:bg-orange-950/40 px-2.5 py-1 text-[11px] font-bold text-orange-dark">
            {t("stats.bacLibre")}
          </p>
        )}
      </header>

      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4 text-center">
          <p className="text-2xl font-black text-navy dark:text-slate-100">{completed}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("stats.lessonsDone")}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-black text-navy dark:text-slate-100">{state.streakCount}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("stats.streak")}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-black text-navy dark:text-slate-100">{quizAvg}%</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("stats.quizAvg")}</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-black text-navy dark:text-slate-100">{examAvg || "—"}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("stats.examAvg")}</p>
        </div>
      </div>

      <section className="card p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
{t("stats.bySubject")}
        </p>
        <div className="space-y-3">
          {perSubject.map(({ s, total, done, avg }) => {
            const pct = total ? Math.round((done / total) * 100) : 0;
            return (
              <Link key={s.id} href={`/lessons?subject=${s.id}`} className="block">
                <div className="mb-1 flex items-center justify-between gap-2 text-[12px] font-semibold text-navy dark:text-slate-100">
                  <span className="truncate">
                    {s.emoji} {pickFor(s.id, s.name, contentLangFor(state.lang, state.profile), state.profile?.track)}
                  </span>
                  <span className="shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
                    {done}/{total}
                    {avg !== null ? ` · ${avg}%` : ""}
                  </span>
                </div>
                <ProgressBar value={pct} />
              </Link>
            );
          })}
        </div>
      </section>

      {weak.length > 0 && (
        <section className="card p-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">{t("stats.toStrengthen")}</p>
          <ul className="space-y-1.5">
            {weak.map((id) => (
              <li key={id} className="text-sm text-navy dark:text-slate-100">
                <Link href={`/lessons?subject=${id}`} className="hover:underline">
                  • {SUBJECTS.find((s) => s.id === id)?.emoji} {pickFor(id, getSubject(id).name, contentLangFor(state.lang, state.profile), state.profile?.track)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card p-4">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">{t("stats.plan")}</p>
        <ul className="space-y-1.5 text-sm text-navy dark:text-slate-100">
          {(weak.length ? weak : perSubject.filter((x) => x.done < x.total).map((x) => x.s.id as any))
            .slice(0, 2)
            .map((id: any) => (
              <li key={id}>• {t("stats.review")} {SUBJECTS.find((s) => s.id === id)?.emoji} {pickFor(id, getSubject(id).name, contentLangFor(state.lang, state.profile), state.profile?.track)}</li>
            ))}
          <li>• {t("stats.finishLesson")}</li>
          <li>• {t("stats.flashcards")}</li>
        </ul>
      </section>

      <p className="text-[10.5px] text-slate-400 dark:text-slate-500">{t("stats.encourage")}</p>
    </div>
  );
}
