"use client";

import Link from "next/link";
import { ChevronRight, Clock, Flag, Timer } from "lucide-react";
import { useApp } from "@/lib/store";
import {
  examsFor,
  getSubject,
  isArabicSubject,
  isEnglishSubject,
  isFrenchOnlySubject,
  canUseArabicOption,
  pickFor,
} from "@/lib/content";

export default function ExamPage() {
  const { state, t, ready } = useApp();
  if (!ready) return null;

  const exams = examsFor(state.profile);
  const arabicContent =
    canUseArabicOption(state.profile?.track) &&
    (state.lang === "ar" || !!state.profile?.arabicOption);

  return (
    <div className="fade-up space-y-4">
      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <Timer className="h-5 w-5 text-orange" /> {t("exam.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("exam.sub")}</p>
      </header>

      {exams.length === 0 && (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("exam.empty")}
        </div>
      )}

      <div className="space-y-3">
        {exams.map((exam) => {
          const subject = getSubject(exam.subject);
          const best = state.exams[exam.id];
          const frenchOnlyExam = isFrenchOnlySubject(exam.subject) || (exam.tracks.length === 1 && exam.tracks[0] === "sm");
          const showArabic = !frenchOnlyExam && (arabicContent || isArabicSubject(exam.subject));
          const rtl = showArabic;
          const title = showArabic
            ? exam.titleAr ??
              (isEnglishSubject(exam.subject)
                ? exam.title.ar
                : pickFor(exam.subject, exam.title, "ar", state.profile?.track))
            : pickFor(exam.subject, exam.title, "fr", state.profile?.track);
          return (
            <Link
              key={exam.id}
              href={`/exam/${exam.id}`}
              className="card block overflow-hidden"
            >
              <div className="flex items-start gap-3 p-4">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-lg"
                  style={{ background: subject.bg }}
                >
                  {subject.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <h2
                    dir={rtl ? "rtl" : undefined}
                    className="text-sm font-bold leading-snug text-navy dark:text-slate-100"
                  >
                    {title}
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] font-semibold text-slate-400 dark:text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {exam.durationMin} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Flag className="h-3 w-3" /> {exam.totalPoints}{" "}
                      {t("exam.points")}
                    </span>
                    {best !== undefined && (
                      <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 text-emerald-700 dark:text-emerald-300">
                        {best}/{exam.totalPoints}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight className="mt-3 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-400 rtl:rotate-180" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
