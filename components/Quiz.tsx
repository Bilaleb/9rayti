"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Flag, RotateCcw, Sparkles, Target, XCircle } from "lucide-react";
import { useApp } from "@/lib/store";
import { chatHref } from "@/lib/linking";
import { reportHref } from "@/lib/report";
import type { Question, SubjectId } from "@/lib/types";
import MathText from "./MathText";
import { ProgressRing } from "./Skeleton";
import { cn } from "@/lib/utils";
import { recordWrong } from "@/lib/wrongAnswers";
import { fixHref } from "@/lib/fix-weak-spot";

export default function Quiz({
  questions,
  onComplete,
  title,
  subject,
  lessonSlug,
  lessonTitle,
}: {
  questions: Question[];
  onComplete?: (score: number, total: number) => void;
  title?: string;
  subject?: SubjectId;
  lessonSlug?: string;
  lessonTitle?: string;
}) {
  const { t, state } = useApp();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[index];
  const revealed = selected !== null;
  const isCorrect = revealed && selected === q.answer;

  function choose(i: number) {
    if (revealed) return;
    setSelected(i);
    if (i === q.answer) {
      setScore((s) => s + 1);
    } else if (lessonSlug && subject && state.profile) {
      // Save the mistake at once so it is scheduled for review tomorrow.
      recordWrong({
        questionId: `${lessonSlug}:q${index}`,
        lessonSlug,
        subject,
        filiere: state.profile.track,
        level: state.profile.level,
        bacLibre: state.profile.bacLibre === true,
        language:
          state.lang === "ar" ||
          (!!state.profile.arabicOption &&
            (state.profile.track === "pc" || state.profile.track === "svt"))
            ? "AR"
            : "FR",
        questionText: q.q,
        userAnswer: q.options[i],
        correctAnswer: q.options[q.answer],
        explanation: q.explain,
        options: q.options,
      });
    }
  }

  function next() {
    if (index + 1 >= questions.length) {
      setDone(true);
      onComplete?.(score, questions.length);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  }

  if (!q) return null;

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="card p-5 text-center">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
          {title ?? t("lessons.quiz")}
        </p>
        {pct === 100 && (
          <div className="mx-auto mt-2 w-fit animate-pop">
            <ProgressRing value={100} size={88} label="100%" />
          </div>
        )}
        <p className="mt-2 text-4xl font-black text-navy dark:text-slate-100">
          {score}
          <span className="text-lg text-slate-400 dark:text-slate-500">/{questions.length}</span>
        </p>
        <p className="mt-1 text-sm font-semibold text-orange-dark">
          {pct >= 80 ? "🔥 Mzyan bzaf !" : pct >= 50 ? "👍 Presque !" : "💪 3awed m3aya"}
        </p>
        <button onClick={restart} className="btn-ghost mt-4 w-full">
          <RotateCcw className="h-4 w-4" /> {t("lessons.retry")}
        </button>
        <Link
          href={reportHref({
            from: "quiz",
            title: lessonTitle ?? title,
            subject,
          })}
          className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 underline decoration-slate-300 underline-offset-2 dark:text-slate-500"
        >
          <Flag className="h-3 w-3" /> {t("report.quizLink")}
        </Link>
      </div>
    );
  }

  return (
    <div className="card p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
          {title ?? t("lessons.quiz")} · {index + 1}/{questions.length}
        </p>
        <div className="flex gap-1">
          {questions.map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 w-4 rounded-full",
                i < index ? "bg-orange" : i === index ? "bg-orange/40" : "bg-slate-200"
              )}
            />
          ))}
        </div>
      </div>

      <div className="mb-3 font-medium text-navy dark:text-slate-100">
        <MathText>{q.q}</MathText>
      </div>

      <div className="space-y-2">
        {q.options.map((opt, i) => {
          const state = !revealed
            ? "idle"
            : i === q.answer
              ? "correct"
              : i === selected
                ? "wrong"
                : "idle";
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(i)}
              disabled={revealed}
              className={cn(
                "flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-start text-sm transition",
                state === "idle" &&
                  "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-orange/50",
                state === "correct" && "border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200",
                state === "wrong" && "border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200"
              )}
            >
              <span
                className={cn(
                  "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold",
                  state === "correct"
                    ? "border-emerald-400 dark:border-emerald-600 bg-emerald-500 text-white"
                    : state === "wrong"
                      ? "border-rose-400 dark:border-rose-600 bg-rose-500 text-white"
                      : "border-slate-300 text-slate-500 dark:text-slate-400"
                )}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="min-w-0 flex-1">
                <MathText className="text-inherit">{opt}</MathText>
              </span>
            </button>
          );
        })}
      </div>

      {revealed && (
        <div
          className={cn(
            "mt-3 rounded-xl px-3 py-2.5 text-sm",
            isCorrect ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200" : "bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200"
          )}
        >
          <p className="flex items-center gap-1.5 font-bold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4" /> {t("lessons.correct")}
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4" /> {t("lessons.wrong")}
              </>
            )}
          </p>
          <div className="mt-1 opacity-90">
            <MathText className="text-inherit">{q.explain}</MathText>
          </div>
          {!isCorrect && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {q && (
                <Link
                  href={fixHref({
                    lessonSlug,
                    subject,
                    questionIndex: index,
                    questionText: q.q,
                    correctAnswer: q.options[q.answer],
                    userAnswer: selected !== null ? q.options[selected] : undefined,
                    options: q.options,
                    explanation: q.explain,
                    questionId: lessonSlug ? `${lessonSlug}:q${index}` : undefined,
                  })}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-orange px-3 text-[11.5px] font-bold text-white active:scale-[0.98] dark:text-navy"
                >
                  <Target className="h-4 w-4 shrink-0" /> {t("fix.cta")}
                </Link>
              )}
              <Link
                href={chatHref({
                subject,
                lessonSlug,
                lessonTitle,
                context: `${lessonTitle ? `${lessonTitle}. ` : ""}${q.q} ${q.explain}`.slice(0, 1200),
                question: q.q,
              })}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-orange/30 bg-orange-soft px-3 text-[11px] font-bold text-orange-dark dark:bg-orange-950/40"
              >
                <Sparkles className="h-3.5 w-3.5" /> {t("ai.ask")}
              </Link>
            </div>
          )}
        </div>
      )}

      {revealed && (
        <button onClick={next} className="btn-primary mt-3 w-full">
          {index + 1 >= questions.length ? t("lessons.finish") : t("lessons.next")} →
        </button>
      )}

      <div className="mt-2 text-center">
        <Link
          href={reportHref({
            from: "quiz",
            title: lessonTitle ?? title,
            subject,
          })}
          className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 underline decoration-slate-300 underline-offset-2 hover:text-orange dark:text-slate-500"
        >
          <Flag className="h-3 w-3" /> {t("report.quizLink")}
        </Link>
      </div>
    </div>
  );
}
