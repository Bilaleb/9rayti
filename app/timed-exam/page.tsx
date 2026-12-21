"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Flag,
  Play,
  Timer,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { examsFor, getSubject, pickFor } from "@/lib/content";
import { examUsesArabic, localizedExamTitle } from "@/lib/exam-display";
import { bestAttemptForExam, attemptsForExam } from "@/lib/timed-exam";
import TimedExamRunner from "@/components/TimedExamRunner";
import { cn } from "@/lib/utils";

export default function TimedExamPage() {
  const { state, t, ready } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSelectedId(params.get("exam"));
    setHydrated(true);
  }, []);

  const exams = useMemo(() => examsFor(state.profile), [state.profile]);
  const visible = useMemo(
    () =>
      subjectFilter === "all"
        ? exams
        : exams.filter((exam) => exam.subject === subjectFilter),
    [exams, subjectFilter]
  );
  const selected = selectedId ? exams.find((e) => e.id === selectedId) : undefined;
  const subjectIds = useMemo(
    () => Array.from(new Set(exams.map((e) => e.subject))),
    [exams]
  );

  if (!ready) return null;

  if (selected) {
    return (
      <TimedExamRunner
        exam={selected}
        onExit={() => {
          setSelectedId(null);
          try {
            window.history.replaceState(null, "", "/timed-exam");
          } catch {
            /* ignore */
          }
        }}
      />
    );
  }

  return (
    <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
      <Link
        href="/exam"
        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("nav.exam")}
      </Link>

      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <Timer className="h-5 w-5 text-orange" /> {t("timedExam.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("timedExam.sub")}</p>
      </header>

      {exams.length === 0 ? (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("timedExam.noExam")}
        </div>
      ) : (
        <>
          {subjectIds.length > 1 && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("timedExam.subject")}>
              <button
                type="button"
                onClick={() => setSubjectFilter("all")}
                aria-pressed={subjectFilter === "all"}
                className={cn(
                  "min-h-[44px] min-w-[44px] rounded-full px-3 text-[11px] font-bold",
                  subjectFilter === "all"
                    ? "bg-navy text-white"
                    : "bg-slate-100 text-navy dark:bg-slate-800 dark:text-slate-100"
                )}
              >
                {t("timedExam.allSubjects")}
              </button>
              {subjectIds.map((id) => {
                const subject = getSubject(id);
                const arabic = state.lang === "ar" || !!state.profile?.arabicOption;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSubjectFilter(id)}
                    aria-pressed={subjectFilter === id}
                    className={cn(
                      "min-h-[44px] min-w-[44px] rounded-full px-3 text-[11px] font-bold",
                      subjectFilter === id
                        ? "bg-navy text-white"
                        : "bg-slate-100 text-navy dark:bg-slate-800 dark:text-slate-100"
                    )}
                  >
                    {subject.emoji} {pickFor(id, subject.name, arabic ? "ar" : "fr", state.profile?.track)}
                  </button>
                );
              })}
            </div>
          )}

          <div className="space-y-3">
            {visible.map((exam) => {
              const subject = getSubject(exam.subject);
              const arabic = examUsesArabic(exam, state);
              const title = localizedExamTitle(exam, state);
              const best = hydrated ? bestAttemptForExam(exam.id) : null;
              const attempts = hydrated ? attemptsForExam(exam.id) : [];
              return (
                <article key={exam.id} className="card p-4">
                  <div className="flex items-start gap-3">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-lg"
                      style={{ background: subject.bg }}
                    >
                      {subject.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={
                            exam.kind === "bacblanc"
                              ? "rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-black text-orange-700 dark:bg-orange-950/40 dark:text-orange-300"
                              : "rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-black text-sky-700 dark:bg-sky-950/40 dark:text-sky-300"
                          }
                        >
                          {exam.kind === "bacblanc" ? t("exam.bacblancBadge") : t("exam.annaleBadge")}
                        </span>
                        {best && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-black text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                            <TrendingUp className="h-3 w-3" /> {t("timedExam.best")} : {best.score}/{exam.totalPoints}
                          </span>
                        )}
                      </div>
                      <h2
                        dir={arabic ? "rtl" : "ltr"}
                        className="mt-1 text-sm font-extrabold leading-snug text-navy dark:text-slate-100"
                      >
                        {title}
                      </h2>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {exam.durationMin} {t("common.min")}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Flag className="h-3 w-3" /> {exam.totalPoints} {t("timedExam.points")}
                        </span>
                        <span>{exam.questions.length} {t("timedExam.questions")}</span>
                        {attempts.length > 0 && (
                          <span>{attempts.length} {t("timedExam.attempts")}</span>
                        )}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(exam.id)}
                    className="btn-primary mt-3 min-h-[44px] w-full text-xs"
                  >
                    <Play className="h-4 w-4" /> {t("timedExam.start")}
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </button>
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
