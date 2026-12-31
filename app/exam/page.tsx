"use client";

import Link from "next/link";
import { useState } from "react";
import { Archive, ChevronRight, Clock, FileText, Flag, Timer } from "lucide-react";
import { useApp } from "@/lib/store";
import VerifiedBadge from "@/components/VerifiedBadge";
import {
  examsFor,
  getSubject,
  isArabicSubject,
  isEnglishSubject,
  isFrenchOnlySubject,
  canUseArabicOption,
  pickFor,
} from "@/lib/content";

type ExamKindFilter = "all" | "annale" | "bacblanc";

export default function ExamPage() {
  const { state, t, ready } = useApp();
  const [kindFilter, setKindFilter] = useState<ExamKindFilter>("all");
  if (!ready) return null;

  const allExams = examsFor(state.profile);
  const exams =
    kindFilter === "all"
      ? allExams
      : allExams.filter((e) =>
          kindFilter === "bacblanc" ? e.kind === "bacblanc" : e.kind !== "bacblanc"
        );
  const countOf = (k: ExamKindFilter) =>
    k === "all"
      ? allExams.length
      : allExams.filter((e) =>
          k === "bacblanc" ? e.kind === "bacblanc" : e.kind !== "bacblanc"
        ).length;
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

      <Link href="/devoir" className="card flex items-center gap-3 border-orange/30 bg-orange-soft/60 p-3.5 dark:bg-orange-950/20">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange text-white">
          <FileText className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12px] font-extrabold text-navy dark:text-slate-100">{t("flag.devoir.cardTitle")}</span>
          <span className="block text-[10.5px] leading-snug text-slate-600 dark:text-slate-300">{t("flag.devoir.cardSub")} · {t("flag.devoir.cta")}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-orange rtl:rotate-180" />
      </Link>

      <Link href="/exam-archive" className="card flex items-center gap-3 p-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy text-orange dark:bg-slate-700">
          <Archive className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12px] font-bold text-navy dark:text-slate-100">
            {t("archive.open")}
          </span>
          <span className="block text-[10.5px] text-slate-500 dark:text-slate-400">
            {t("archive.openSub")}
          </span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180 dark:text-slate-600" />
      </Link>

      <div className="flex flex-wrap gap-2" role="group" aria-label={t("exam.title")}>
        {(
          [
            ["all", t("exam.all")],
            ["annale", t("exam.annales")],
            ["bacblanc", t("exam.bacblanc")],
          ] as [ExamKindFilter, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setKindFilter(key)}
            aria-pressed={kindFilter === key}
            className={
              kindFilter === key
                ? "rounded-full bg-navy px-3 py-1.5 text-xs font-bold text-white dark:bg-slate-100 dark:text-navy"
                : "rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-navy dark:bg-slate-800 dark:text-slate-100"
            }
          >
            {label} ({countOf(key)})
          </button>
        ))}
      </div>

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
                    <span
                      className={
                        exam.kind === "bacblanc"
                          ? "rounded-full bg-orange-50 dark:bg-orange-950/40 px-1.5 py-0.5 text-orange-700 dark:text-orange-300"
                          : "rounded-full bg-sky-50 dark:bg-sky-950/40 px-1.5 py-0.5 text-sky-700 dark:text-sky-300"
                      }
                    >
                      {exam.kind === "bacblanc" ? t("exam.bacblancBadge") : t("exam.annaleBadge")}
                    </span>
                    {best !== undefined && (
                      <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 text-emerald-700 dark:text-emerald-300">
                        {best}/{exam.totalPoints}
                      </span>
                    )}
                    {exam.verified && (
                      <VerifiedBadge lang={state.lang} sourceLabel={exam.sourceLabel} />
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
