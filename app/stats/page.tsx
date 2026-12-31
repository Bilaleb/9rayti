"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useApp } from "@/lib/store";
import { SUBJECTS, contentLangFor, getLocalizedLesson, getSubject, lessonsFor } from "@/lib/content";
import { pickFor } from "@/lib/content/subjects";
import { EXERCISE_COUNTS } from "@/lib/content/exercise-counts";
import { readSolvedExercises } from "@/lib/exerciseProgress";
import { weakSubjects } from "@/lib/weakTopics";
import ProgressBar from "@/components/ProgressBar";
import { EXAM_TRAPS } from "@/lib/flagship/traps";
import { mergeByUpdatedAt, mergeStringLists, useFlagshipState } from "@/lib/flagship/storage";
import { FOCUS_LOGS_KEY, focusMinutesInLastDays, type FocusLog } from "@/lib/flagship/focus";
import { useErrorVault } from "@/lib/flagship/vaultStore";
import { dueVaultItems } from "@/lib/flagship/vault";
import { fmt } from "@/lib/utils";

export default function StatsPage() {
  const { state, t } = useApp();
  const { value: masteredTraps } = useFlagshipState<string[]>("9rayti_trap_mastery_v1", "trapMastery", [], mergeStringLists);
  const { value: focusLogs } = useFlagshipState<FocusLog[]>(FOCUS_LOGS_KEY, "focusLogs", [], mergeByUpdatedAt);
  const { items: vaultItems } = useErrorVault();
  const trapDone = EXAM_TRAPS.filter((trap) => masteredTraps.includes(trap.id)).length;
  const focusWeek = focusMinutesInLastDays(focusLogs);
  const vaultDue = dueVaultItems(vaultItems).length;
  const [solvedExercises, setSolvedExercises] = useState<Record<string, boolean>>({});
  useEffect(() => {
    setSolvedExercises(readSolvedExercises());
  }, []);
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
  const exerciseProgress = useMemo(() => {
    const solvedIds = Object.keys(solvedExercises).filter((id) => solvedExercises[id]);
    const perSubject = SUBJECTS.map((s) => {
      const rows = lessons
        .filter((l) => l.subject === s.id && EXERCISE_COUNTS[l.slug])
        .map((lesson) => {
          const prefix = `ex-${lesson.slug}-`;
          const done = solvedIds.filter((id) => id.startsWith(prefix)).length;
          return { lesson, done, total: EXERCISE_COUNTS[lesson.slug] };
        });
      const done = rows.reduce((sum, r) => sum + r.done, 0);
      const total = rows.reduce((sum, r) => sum + r.total, 0);
      return { s, done, total, lessons: rows.filter((r) => r.done > 0) };
    }).filter((x) => x.total > 0);
    return {
      done: perSubject.reduce((sum, x) => sum + x.done, 0),
      total: perSubject.reduce((sum, x) => sum + x.total, 0),
      perSubject,
    };
  }, [lessons, solvedExercises]);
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
          {t("flag.stats.toolsTitle")}
        </p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <Link href="/radar" className="flex min-h-[64px] flex-col items-center justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-900">
            <p className="text-xl font-black text-navy dark:text-slate-100">{trapDone}/{EXAM_TRAPS.length}</p>
            <p className="text-[10px] text-slate-500">{t("flag.stats.traps")}</p>
          </Link>
          <Link href="/focus" className="flex min-h-[64px] flex-col items-center justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-900">
            <p className="text-xl font-black text-navy dark:text-slate-100">{focusWeek}</p>
            <p className="text-[10px] text-slate-500">{t("flag.stats.focus")}</p>
            <p className="text-[9px] text-slate-400">{fmt(t("flag.stats.focusSessions"), { n: focusLogs.length })}</p>
          </Link>
          <Link href="/error-vault" className="flex min-h-[64px] flex-col items-center justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-900">
            <p className="text-xl font-black text-navy dark:text-slate-100">{vaultDue}</p>
            <p className="text-[10px] text-slate-500">{t("flag.stats.vault")}</p>
          </Link>
        </div>
      </section>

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

      <section className="card p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("stats.exercisesBySubject")}
          </p>
          <span className="shrink-0 text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {exerciseProgress.done}/{exerciseProgress.total} {t("stats.exercisesSolved")}
          </span>
        </div>
        {exerciseProgress.done === 0 && (
          <p className="text-xs text-slate-500 dark:text-slate-400">{t("stats.exercisesNoData")}</p>
        )}
        <div className="space-y-3">
          {exerciseProgress.perSubject.map(({ s, done, total, lessons: solvedLessons }) => {
            const pct = total ? Math.round((done / total) * 100) : 0;
            return (
              <div key={s.id}>
                <div className="mb-1 flex items-center justify-between gap-2 text-[12px] font-semibold text-navy dark:text-slate-100">
                  <span className="truncate">
                    {s.emoji} {pickFor(s.id, s.name, contentLangFor(state.lang, state.profile), state.profile?.track)}
                  </span>
                  <span className="shrink-0 text-[11px] text-slate-500 dark:text-slate-400">
                    {done}/{total}
                  </span>
                </div>
                <ProgressBar value={pct} />
                {solvedLessons.length > 0 && (
                  <ul className="mt-1.5 space-y-1">
                    {solvedLessons.map(({ lesson, done: lessonDone, total: lessonTotal }) => {
                      const localized = getLocalizedLesson(lesson, {
                        uiLang: state.lang,
                        arabicOption: state.profile?.arabicOption,
                        track: state.profile?.track,
                      });
                      return (
                        <li key={lesson.slug}>
                          <Link
                            href={`/lessons/${lesson.slug}#exercices`}
                            className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2 py-1 text-[11px] text-slate-600 hover:underline dark:bg-slate-800/60 dark:text-slate-300"
                          >
                            <span className="truncate">{localized.title}</span>
                            <span className="shrink-0 font-bold">
                              {lessonDone}/{lessonTotal}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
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
