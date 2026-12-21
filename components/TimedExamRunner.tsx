"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Flag,
  Pause,
  Play,
  RotateCcw,
  Save,
  Sparkles,
  Timer,
  TrendingUp,
  XCircle,
} from "lucide-react";
import type { MockExam } from "@/lib/types";
import { useApp } from "@/lib/store";
import { getSubject, isArabicSubject, pickFor } from "@/lib/content";
import { examUsesArabic, localizedExamTitle } from "@/lib/exam-display";
import { chatHref } from "@/lib/linking";
import { recordWrong } from "@/lib/wrongAnswers";
import {
  attemptsForExam,
  clearTimedSession,
  defaultTimedSession,
  loadTimedSession,
  saveTimedAttempt,
  saveTimedSession,
  type TimedSession,
} from "@/lib/timed-exam";
import MathText from "./MathText";
import ProgressBar from "./ProgressBar";
import { cn } from "@/lib/utils";

function mmss(total: number): string {
  const safe = Math.max(0, Math.round(total));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function TimedExamRunner({
  exam,
  onExit,
}: {
  exam: MockExam;
  onExit: () => void;
}) {
  const { state, t, ready, saveExam } = useApp();
  const [session, setSession] = useState<TimedSession>(() => {
    const saved = loadTimedSession(exam.id);
    return saved && saved.examId === exam.id
      ? saved
      : defaultTimedSession(exam.id, exam.durationMin);
  });
  const [historyTick, setHistoryTick] = useState(0);

  const arabicContent = examUsesArabic(exam, state);
  const arabicOnly = isArabicSubject(exam.subject);
  const title = localizedExamTitle(exam, state);
  const subject = getSubject(exam.subject);
  const subjectLabel = pickFor(
    subject.id,
    subject.name,
    arabicContent ? "ar" : "fr",
    state.profile?.track
  );
  const instructions = arabicContent
    ? exam.instructionsAr ?? exam.instructionsFr
    : exam.instructionsFr ?? exam.instructionsAr;

  const questionText = (q: MockExam["questions"][number]) =>
    arabicContent ? q.questionAr ?? q.prompt : q.prompt;
  const solutionText = (q: MockExam["questions"][number]) =>
    arabicContent ? q.correctionAr ?? q.solution : q.solution;
  const questionRtl = (q: MockExam["questions"][number]) =>
    arabicOnly || (arabicContent && !!q.questionAr);

  const score = exam.questions.reduce(
    (sum, q, i) => (session.marks[i] === "correct" ? sum + q.points : sum),
    0
  );
  const markedCount = Object.values(session.marks).filter(Boolean).length;
  const answeredCount = Object.values(session.answers).filter((v) => v.trim()).length;

  // Tick the timer and accumulate time per question.
  useEffect(() => {
    if (!session.started || session.paused || session.finished) return;
    const timer = window.setInterval(() => {
      setSession((prev) => {
        if (!prev.started || prev.paused || prev.finished) return prev;
        const remaining = Math.max(0, prev.remaining - 1);
        const timePerQuestion = [...prev.timePerQuestion];
        timePerQuestion[prev.activeQuestion] =
          (timePerQuestion[prev.activeQuestion] ?? 0) + 1;
        const elapsed = prev.elapsed + 1;
        if (remaining <= 0) {
          const revealed = exam.questions.reduce<Record<number, boolean>>(
            (acc, _q, index) => {
              acc[index] = true;
              return acc;
            },
            {}
          );
          return {
            ...prev,
            remaining: 0,
            paused: true,
            phase: "grading",
            revealed,
            elapsed,
            timePerQuestion,
          };
        }
        return { ...prev, remaining, elapsed, timePerQuestion };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [session.started, session.paused, session.finished, exam.questions]);

  // Persist the in-progress paper so a reload never loses answers or time.
  useEffect(() => {
    if (session.started) saveTimedSession(session);
  }, [session]);

  // All hooks are above this early return.
  if (!ready) return null;

  const attempts = attemptsForExam(exam.id);
  void historyTick;
  const q = exam.questions[session.activeQuestion];
  const qDir = q ? (questionRtl(q) ? "rtl" : "ltr") : "ltr";

  function begin() {
    setSession({
      ...defaultTimedSession(exam.id, exam.durationMin),
      started: true,
    });
  }

  function restart() {
    clearTimedSession();
    setSession({
      ...defaultTimedSession(exam.id, exam.durationMin),
      started: true,
    });
    setHistoryTick((v) => v + 1);
  }

  function goToQuestion(index: number) {
    const nextIndex = Math.max(0, Math.min(exam.questions.length - 1, index));
    setSession((prev) => ({ ...prev, activeQuestion: nextIndex }));
  }

  function setAnswer(index: number, value: string) {
    setSession((prev) => ({
      ...prev,
      answers: { ...prev.answers, [index]: value },
    }));
  }

  function togglePause() {
    setSession((prev) => ({ ...prev, paused: !prev.paused }));
  }

  function goGrading() {
    const answered = Object.values(session.answers).some((v) => v.trim());
    const message = answered
      ? t("timedExam.finishConfirm")
      : t("timedExam.emptyConfirm");
    if (typeof window !== "undefined" && !window.confirm(message)) return;
    const revealed = exam.questions.reduce<Record<number, boolean>>(
      (acc, _q, index) => {
        acc[index] = true;
        return acc;
      },
      {}
    );
    setSession((prev) => ({ ...prev, phase: "grading", paused: true, revealed }));
  }

  function mark(index: number, value: "correct" | "wrong") {
    setSession((prev) => ({
      ...prev,
      marks: { ...prev.marks, [index]: value },
      revealed: { ...prev.revealed, [index]: true },
    }));
  }

  function toggleReveal(index: number) {
    setSession((prev) => ({
      ...prev,
      revealed: { ...prev.revealed, [index]: !prev.revealed[index] },
    }));
  }

  function saveResult() {
    const p = state.profile;
    const pct = Math.round((score / Math.max(1, exam.totalPoints)) * 100);
    saveTimedAttempt({
      examId: exam.id,
      date: new Date().toISOString(),
      score,
      totalPoints: exam.totalPoints,
      pct,
      seconds: session.elapsed,
      timePerQuestion: session.timePerQuestion,
      marked: markedCount,
      totalQuestions: exam.questions.length,
    });
    saveExam(exam.id, score);
    if (p) {
      exam.questions.forEach((item, index) => {
        if (session.marks[index] === "correct") return;
        const prompt = questionText(item);
        const solution = solutionText(item);
        recordWrong({
          questionId: `${exam.id}:q${index}`,
          examSlug: exam.id,
          subject: exam.subject,
          filiere: p.track,
          level: p.level,
          bacLibre: p.bacLibre === true,
          language: arabicContent ? "AR" : "FR",
          questionText: prompt,
          userAnswer: session.answers[index]?.slice(0, 300) || "—",
          correctAnswer: solution,
          explanation: solution,
        });
      });
    }
    setSession((prev) => ({
      ...prev,
      phase: "done",
      finished: true,
      paused: true,
    }));
    setHistoryTick((v) => v + 1);
  }

  // ---------- Intro: choose/start the paper ----------
  if (!session.started) {
    const best = attempts.length
      ? attempts.reduce((b, a) => (a.score > b.score ? a : b), attempts[0])
      : null;
    return (
      <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
        <button
          type="button"
          onClick={onExit}
          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("timedExam.back")}
        </button>

        <div className="card overflow-hidden">
          <div className="bg-navy p-5 text-white">
            <span className="chip bg-white/10 text-white">
              {subject.emoji} {subjectLabel}
            </span>
            <h1
              dir={arabicContent ? "rtl" : "ltr"}
              className="mt-2 text-xl font-extrabold leading-tight"
            >
              {title}
            </h1>
            <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-300">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-orange" /> {exam.durationMin} {t("common.min")}
              </span>
              <span className="flex items-center gap-1">
                <Flag className="h-3.5 w-3.5 text-orange" /> {exam.totalPoints} {t("timedExam.points")}
              </span>
              <span className="flex items-center gap-1">
                <Timer className="h-3.5 w-3.5 text-orange" /> {exam.questions.length}{" "}
                {t("timedExam.questions")}
              </span>
            </div>
          </div>
          <div className="space-y-3 p-4">
            {instructions && (
              <div dir={arabicContent ? "rtl" : "ltr"} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
                <MathText breaks>{instructions}</MathText>
              </div>
            )}
            <p className="text-[12.5px] leading-relaxed text-slate-600 dark:text-slate-300">
              {t("timedExam.gradeHint")}
            </p>
            <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
              ⏳ {t("timedExam.chooseHint")}
            </p>

            {attempts.length > 0 && (
              <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  <TrendingUp className="h-3.5 w-3.5 text-orange" /> {t("timedExam.previous")}
                </p>
                {best && (
                  <div className="flex items-center justify-between text-xs font-bold text-navy dark:text-slate-100">
                    <span>{t("timedExam.best")}</span>
                    <span>
                      {best.score}/{exam.totalPoints} · {best.pct}%
                    </span>
                  </div>
                )}
                <div className="mt-2 space-y-1">
                  {attempts.slice(0, 5).map((a) => (
                    <div key={a.id} className="flex items-center gap-2 text-[10.5px] text-slate-500 dark:text-slate-400">
                      <span className="w-20 shrink-0">{new Date(a.date).toLocaleDateString()}</span>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div className="h-full rounded-full bg-orange" style={{ width: `${a.pct}%` }} />
                      </div>
                      <span className="w-14 shrink-0 text-end font-bold">
                        {a.score}/{a.totalPoints}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button type="button" onClick={begin} className="btn-primary min-h-[44px] w-full">
              <Play className="h-4 w-4" /> {t("timedExam.start")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Result view ----------
  if (session.phase === "done") {
    const totalPoints = Math.max(1, exam.totalPoints);
    const pct = Math.round((score / totalPoints) * 100);
    const previous = attempts[1] ?? null;
    const delta = previous ? score - previous.score : null;
    const trend = [...attempts].slice(0, 5).reverse();
    return (
      <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
        <div className="card p-6 text-center">
          <p className="text-4xl">{pct >= 80 ? "🏆" : pct >= 50 ? "💪" : "📚"}</p>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("timedExam.results")}
          </p>
          <p className="mt-1 text-4xl font-black text-navy dark:text-slate-100">
            {score}
            <span className="text-lg text-slate-400 dark:text-slate-500">/{exam.totalPoints}</span>
          </p>
          <p
            className={cn(
              "mt-1 text-sm font-bold",
              pct >= 50 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
            )}
          >
            {pct >= 50 ? t("timedExam.pass") : t("timedExam.fail")} · {pct}%
          </p>
          {delta !== null && (
            <p className="mt-1 text-[11.5px] font-bold text-slate-500 dark:text-slate-400">
              {delta > 0
                ? t("timedExam.deltaBetter").replace("{n}", String(delta))
                : delta < 0
                  ? t("timedExam.deltaWorse").replace("{n}", String(Math.abs(delta)))
                  : t("timedExam.deltaSame")}
            </p>
          )}
          <p className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {t("timedExam.timeUsed")} : {mmss(session.elapsed)} · {t("timedExam.marked")
              .replace("{n}", String(markedCount))
              .replace("{total}", String(exam.questions.length))}
          </p>
          <p className="mt-1 text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400">
            ✓ {t("timedExam.saved")}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={restart} className="btn-ghost min-h-[44px] flex-1 text-xs">
              <RotateCcw className="h-4 w-4" /> {t("timedExam.retry")}
            </button>
            <button type="button" onClick={onExit} className="btn-primary min-h-[44px] flex-1 text-xs">
              {t("timedExam.back")}
            </button>
          </div>
        </div>

        <section className="card p-4">
          <h2 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <TrendingUp className="h-3.5 w-3.5 text-orange" /> {t("timedExam.trend")}
          </h2>
          {trend.length > 0 && (
            <div className="mt-3 flex h-28 items-end gap-2">
              {trend.map((a) => (
                <div key={a.id} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                  <span className="text-[9.5px] font-bold text-slate-500 dark:text-slate-400">
                    {a.pct}%
                  </span>
                  <div className="flex h-16 w-full items-end overflow-hidden rounded-t-lg bg-slate-100 dark:bg-slate-800">
                    <div
                      className="w-full rounded-t-lg bg-orange"
                      style={{ height: `${Math.max(4, a.pct)}%` }}
                    />
                  </div>
                  <span className="max-w-full truncate text-[9px] text-slate-400 dark:text-slate-500">
                    {new Date(a.date).toLocaleDateString(undefined, { day: "numeric", month: "short" })}
                  </span>
                </div>
              ))}
            </div>
          )}
          <p className="mt-2 text-[10.5px] text-slate-500 dark:text-slate-400">
            {t("timedExam.attempts")} : {attempts.length}
          </p>
        </section>

        <section className="card p-4">
          <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("timedExam.timePerQuestion")}
          </h2>
          <ul className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {exam.questions.map((_item, index) => (
              <li
                key={index}
                className="flex items-center justify-between rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-900 dark:text-slate-300"
              >
                <span>
                  {t("timedExam.question")} {index + 1}
                </span>
                <span className="font-mono font-bold text-orange-dark dark:text-orange">
                  {mmss(session.timePerQuestion[index] ?? 0)}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("timedExam.review")}
          </h2>
          {exam.questions.map((item, index) => {
            const markValue = session.marks[index];
            return (
              <article key={index} className="card p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wide text-orange">
                    {t("timedExam.question")} {index + 1} · {item.points} {t("timedExam.points")}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-black",
                      markValue === "correct"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                    )}
                  >
                    {markValue === "correct" ? `+${item.points}` : `0/${item.points}`}
                  </span>
                </div>
                <div dir={questionRtl(item) ? "rtl" : "ltr"}>
                  <MathText breaks>{questionText(item)}</MathText>
                </div>
                {session.answers[index]?.trim() && (
                  <div dir="auto" className="mt-2 rounded-xl bg-slate-50 p-2.5 text-[12px] text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                    <span className="font-bold">{t("timedExam.yourAnswer")} : </span>
                    {session.answers[index]}
                  </div>
                )}
                <div dir={questionRtl(item) ? "rtl" : "ltr"} className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-2.5 dark:border-emerald-900 dark:bg-emerald-950/20">
                  <MathText breaks>{solutionText(item)}</MathText>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  // ---------- Grading view ----------
  if (session.phase === "grading") {
    return (
      <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3.5 dark:border-amber-900 dark:bg-amber-950/30">
          <p className="text-sm font-extrabold text-amber-900 dark:text-amber-200">
            ✍️ {t("timedExam.grading")}
          </p>
          <p className="mt-0.5 text-[11.5px] leading-snug text-amber-800 dark:text-amber-300">
            {t("timedExam.gradeHint")}
          </p>
          {session.remaining <= 0 && (
            <p className="mt-1 text-[11px] font-bold text-rose-700 dark:text-rose-300">
              ⏰ {t("timedExam.timeUp")}
            </p>
          )}
        </div>

        <section className="space-y-3">
          {exam.questions.map((item, index) => {
            const markValue = session.marks[index];
            const shown = session.revealed[index] !== false;
            return (
              <article key={index} className="card p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wide text-orange">
                    {t("timedExam.question")} {index + 1} · {item.points} {t("timedExam.points")}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                    {t("timedExam.marked")
                      .replace("{n}", String(Object.values(session.marks).filter(Boolean).length))
                      .replace("{total}", String(exam.questions.length))}
                  </span>
                </div>
                <div dir={questionRtl(item) ? "rtl" : "ltr"}>
                  <MathText breaks>{questionText(item)}</MathText>
                </div>
                {arabicContent && item.optionsAr && item.optionsAr.length > 0 && (
                  <ul dir="rtl" className="mt-2 list-disc space-y-1 ps-5 text-[13px] text-slate-700 dark:text-slate-200">
                    {item.optionsAr.map((opt, k) => (
                      <li key={k}>{opt}</li>
                    ))}
                  </ul>
                )}
                {session.answers[index]?.trim() && (
                  <div dir="auto" className="mt-2 rounded-xl bg-slate-50 p-2.5 text-[12px] text-slate-600 dark:bg-slate-900 dark:text-slate-300">
                    <span className="font-bold">{t("timedExam.yourAnswer")} : </span>
                    {session.answers[index]}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => toggleReveal(index)}
                  className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-[11.5px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                >
                  {shown ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> {t("timedExam.hideSolution")}
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> {t("timedExam.showSolution")}
                    </>
                  )}
                </button>

                {shown && (
                  <div dir={questionRtl(item) ? "rtl" : "ltr"} className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900 dark:bg-emerald-950/20">
                    <MathText breaks>{solutionText(item)}</MathText>
                  </div>
                )}

                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => mark(index, "correct")}
                    aria-pressed={markValue === "correct"}
                    className={cn(
                      "flex min-h-[44px] items-center justify-center gap-1 rounded-xl border px-2 text-[11.5px] font-bold",
                      markValue === "correct"
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                    )}
                  >
                    <CheckCircle2 className="h-4 w-4" /> {t("timedExam.correct")} +{item.points}
                  </button>
                  <button
                    type="button"
                    onClick={() => mark(index, "wrong")}
                    aria-pressed={markValue === "wrong"}
                    className={cn(
                      "flex min-h-[44px] items-center justify-center gap-1 rounded-xl border px-2 text-[11.5px] font-bold",
                      markValue === "wrong"
                        ? "border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-600 dark:bg-rose-950/40 dark:text-rose-300"
                        : "border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                    )}
                  >
                    <XCircle className="h-4 w-4" /> {t("timedExam.wrong")} 0
                  </button>
                </div>

                <Link
                  href={`${chatHref({
                    subject: exam.subject,
                    lessonTitle: title,
                    context: `${questionText(item)} ${solutionText(item)}`.slice(0, 1000),
                    question: questionText(item),
                  })}&hint=1`}
                  className="mt-2 inline-flex min-h-[44px] items-center gap-1 rounded-full border border-orange/30 bg-orange-soft px-3 text-[10.5px] font-bold text-orange-dark dark:bg-orange-950/40 dark:text-orange"
                >
                  <Sparkles className="h-3 w-3" /> {t("timedExam.photoHelp")}
                </Link>
              </article>
            );
          })}
        </section>

        {markedCount < exam.questions.length && (
          <p className="rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
            {t("timedExam.markAll")}
          </p>
        )}

        <button
          type="button"
          onClick={saveResult}
          className="btn-primary min-h-[44px] w-full text-sm"
        >
          <Save className="h-4 w-4" /> {t("timedExam.save")}
        </button>
      </div>
    );
  }

  // ---------- Running view ----------
  return (
    <div className="fade-up space-y-3" dir={state.lang === "ar" ? "rtl" : "ltr"}>
      <div className="sticky top-[calc(var(--app-header-h,95px)+4px)] z-20 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-card dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center justify-between gap-2">
          <div
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-base font-black",
              session.remaining < 60
                ? "bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400"
                : "bg-navy text-white"
            )}
          >
            <Timer className="h-4 w-4" /> {mmss(session.remaining)}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePause}
              aria-label={session.paused ? t("timedExam.resume") : t("timedExam.pause")}
              className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-navy dark:bg-slate-700 dark:text-slate-100"
            >
              {session.paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={goGrading}
              className="btn-navy min-h-[44px] px-3 text-xs"
            >
              {t("timedExam.finish")}
            </button>
          </div>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
          <span>{t("timedExam.timer")} · {t("timedExam.answered")} : {answeredCount}/{exam.questions.length}</span>
          <span>
            {t("timedExam.score")} : {score}/{exam.totalPoints}
          </span>
        </div>
        <ProgressBar
          value={(answeredCount / Math.max(1, exam.questions.length)) * 100}
          className="mt-1.5"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("timedExam.back")}
        </button>
        <span className="chip bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
          {subject.emoji} {subjectLabel}
        </span>
      </div>

      {q && (
        <article className="card p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-[11px] font-black uppercase tracking-wide text-orange">
              {t("timedExam.question")} {session.activeQuestion + 1} {t("timedExam.of")}{" "}
              {exam.questions.length}
            </span>
            <span className="chip bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
              {q.points} {t("timedExam.points")}
            </span>
          </div>
          <div dir={qDir}>
            <MathText breaks>{questionText(q)}</MathText>
          </div>
          {arabicContent && q.optionsAr && q.optionsAr.length > 0 && (
            <ul dir="rtl" className="mt-2 list-disc space-y-1 ps-5 text-[13.5px] text-slate-700 dark:text-slate-200">
              {q.optionsAr.map((opt, k) => (
                <li key={k}>{opt}</li>
              ))}
            </ul>
          )}
          <label className="mt-3 block text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {t("timedExam.yourAnswer")}
            <textarea
              value={session.answers[session.activeQuestion] ?? ""}
              onChange={(e) => setAnswer(session.activeQuestion, e.target.value)}
              rows={6}
              dir={qDir}
              placeholder={t("timedExam.answerPh")}
              className="input mt-1 resize-y"
            />
          </label>
          <p className="mt-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
            ✓ {t("timedExam.answerSaved")}
          </p>
        </article>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => goToQuestion(session.activeQuestion - 1)}
          disabled={session.activeQuestion <= 0}
          className="btn-ghost min-h-[44px] flex-1 text-xs disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("timedExam.prev")}
        </button>
        <button
          type="button"
          onClick={() => goToQuestion(session.activeQuestion + 1)}
          disabled={session.activeQuestion >= exam.questions.length - 1}
          className="btn-primary min-h-[44px] flex-1 text-xs disabled:opacity-40"
        >
          {t("timedExam.next")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </button>
      </div>

      <button
        type="button"
        onClick={goGrading}
        className="btn-navy min-h-[44px] w-full text-xs"
      >
        {t("timedExam.finish")}
      </button>
    </div>
  );
}
