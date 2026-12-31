"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ListChecks,
  RotateCcw,
  Target,
  XCircle,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { selectQuickQuiz } from "@/lib/quick-quiz";
import { fixHref } from "@/lib/fix-weak-spot";
import { captureMistake } from "@/lib/flagship/vaultStore";
import type { Lesson } from "@/lib/types";
import MathText from "./MathText";
import { cn } from "@/lib/utils";

export default function FicheQuickQuiz({
  lesson,
  contentLang,
}: {
  lesson: Lesson;
  contentLang: "fr" | "ar";
}) {
  const { state, t } = useApp();
  const [open, setOpen] = useState(false);
  const [round, setRound] = useState(0);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [missed, setMissed] = useState<
    { questionIndex: number; questionText: string; correctAnswer: string; userAnswer?: string; options: string[]; explanation: string }[]
  >([]);

  const questions = useMemo(
    () => selectQuickQuiz(lesson, contentLang, 3),
    // round changes re-select from the same deterministic bank.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lesson.slug, contentLang, round]
  );

  const q = questions[index];
  const revealed = selected !== null;
  const isCorrect = revealed && q ? selected === q.answer : false;

  if (questions.length === 0) return null;

  const dir = lesson.subject === "en" ? "ltr" : contentLang === "ar" ? "rtl" : "ltr";

  function choose(i: number) {
    if (!q || revealed) return;
    setSelected(i);
    if (i === q.answer) {
      setScore((s) => s + 1);
    } else {
      setMissed((list) => [
        ...list,
        {
          questionIndex: q.questionIndex,
          questionText: q.q,
          correctAnswer: q.options[q.answer],
          userAnswer: q.options[i],
          options: q.options,
          explanation: q.explain,
        },
      ]);
      if (state.profile) {
        captureMistake({
          questionId: `${lesson.slug}:quick:${q.questionIndex}`,
          subject: lesson.subject,
          lessonId: lesson.slug,
          questionText: q.q,
          userWrongAnswer: q.options[i],
          correctAnswer: q.options[q.answer],
          explanation: q.explain,
          options: q.options,
          language: contentLang,
          level: state.profile.level,
          track: state.profile.track,
        });
      }
    }
  }

  function next() {
    if (index + 1 >= questions.length) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  function restart() {
    setRound((r) => r + 1);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setDone(false);
    setMissed([]);
  }

  const total = questions.length;

  return (
    <div className="no-print mt-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-700 dark:bg-slate-900/50">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex min-h-[44px] w-full items-center justify-between gap-2 text-start"
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
            <ListChecks className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-extrabold text-navy dark:text-slate-100">
              {t("quickQuiz.title")} (3)
            </span>
            <span className="block truncate text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
              {t("quickQuiz.sub")}
            </span>
          </span>
        </span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
        )}
      </button>

      {open && !done && q && (
        <div className="mt-3 space-y-2.5 border-t border-slate-200 pt-3 dark:border-slate-700">
          <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
            <span>
              {t("quickQuiz.progress")
                .replace("{i}", String(index + 1))
                .replace("{n}", String(total))}
            </span>
            <span className="tabular-nums">{score}/{total}</span>
          </div>

          <div dir={dir} className="font-medium text-navy dark:text-slate-100">
            <MathText className="text-[14px]">{q.q}</MathText>
          </div>

          <div className="space-y-2">
            {q.options.map((option, i) => {
              const visual = !revealed
                ? "idle"
                : i === q.answer
                  ? "correct"
                  : i === selected
                    ? "wrong"
                    : "idle";
              return (
                <button
                  key={`${option}-${i}`}
                  type="button"
                  disabled={revealed}
                  onClick={() => choose(i)}
                  className={cn(
                    "flex min-h-[44px] w-full items-start gap-2.5 rounded-xl border px-3 py-2 text-start text-sm transition",
                    visual === "idle" &&
                      "border-slate-200 bg-white text-slate-700 hover:border-orange/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",
                    visual === "correct" &&
                      "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200",
                    visual === "wrong" &&
                      "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
                  )}
                >
                  <span className="min-w-0 flex-1">
                    <MathText className="text-inherit text-[13px]">{option}</MathText>
                  </span>
                </button>
              );
            })}
          </div>

          {revealed && (
            <div
              className={cn(
                "rounded-xl px-3 py-2 text-[12.5px]",
                isCorrect
                  ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                  : "bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
              )}
            >
              <p className="flex items-center gap-1.5 font-bold">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> {t("fix.correct")}
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4" /> {t("fix.wrong")}
                  </>
                )}
              </p>
              <div dir={dir} className="mt-1">
                <MathText className="text-inherit text-[12.5px]">{q.explain}</MathText>
              </div>
            </div>
          )}

          {revealed && (
            <button
              type="button"
              onClick={next}
              className="btn-primary min-h-[44px] w-full text-xs"
            >
              {index + 1 >= total ? t("quickQuiz.finish") : t("quickQuiz.next")}
            </button>
          )}
        </div>
      )}

      {open && done && (
        <div className="mt-3 space-y-2.5 border-t border-slate-200 pt-3 text-center dark:border-slate-700">
          <p className="text-2xl font-black text-navy dark:text-slate-100">
            {score}/{total}
          </p>
          <p className="text-xs font-bold text-orange-dark dark:text-orange">
            {score === total
              ? t("quickQuiz.perfect")
              : score >= Math.ceil(total / 2)
                ? t("quickQuiz.good")
                : t("quickQuiz.keepGoing")}
          </p>

          {missed.length > 0 && (
            <div className="space-y-1.5 text-start">
              <p className="text-[10.5px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t("quickQuiz.missed")}
              </p>
              {missed.map((m, i) => (
                <Link
                  key={`${m.questionIndex}-${i}`}
                  href={fixHref({
                    lessonSlug: lesson.slug,
                    subject: lesson.subject,
                    questionIndex: m.questionIndex,
                    questionText: m.questionText,
                    correctAnswer: m.correctAnswer,
                    userAnswer: m.userAnswer,
                    options: m.options,
                    explanation: m.explanation,
                  })}
                  className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-orange px-3 text-xs font-bold text-white active:scale-[0.98] dark:text-navy"
                >
                  <Target className="h-4 w-4 shrink-0" /> {t("quickQuiz.fixMistakes")}
                </Link>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={restart}
            className="btn-ghost min-h-[44px] w-full text-xs"
          >
            <RotateCcw className="h-4 w-4" /> {t("quickQuiz.restart")}
          </button>
        </div>
      )}
    </div>
  );
}
