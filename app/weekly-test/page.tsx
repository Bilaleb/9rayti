"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { findLesson, getLocalizedLesson } from "@/lib/content";
import {
  WEEKLY_DURATION_SECONDS,
  WEEKLY_EVENT,
  WEEKLY_QUESTION_COUNT,
  buildWeeklyTest,
  loadWeeklyAttempts,
  saveWeeklyAttempt,
  weekKeyFor,
  weekRangeFor,
  type WeeklyAttempt,
  type WeeklyQuestion,
} from "@/lib/weekly-test";
import { rankWeakChapters } from "@/lib/weak-chapters";
import { recordWrong } from "@/lib/wrongAnswers";
import MathText from "@/components/MathText";
import ProgressBar from "@/components/ProgressBar";
import { cn } from "@/lib/utils";
import type { SubjectId } from "@/lib/types";
import { fixHref } from "@/lib/fix-weak-spot";
import { Target } from "lucide-react";

function mmss(total: number): string {
  const safe = Math.max(0, Math.round(total));
  return `${Math.floor(safe / 60)}:${(safe % 60).toString().padStart(2, "0")}`;
}

function fmtDate(value: string, lang: "fr" | "ar"): string {
  try {
    return new Date(value).toLocaleDateString(lang === "ar" ? "ar-MA" : "fr-FR", {
      day: "numeric",
      month: "short",
    });
  } catch {
    return "";
  }
}

export default function WeeklyTestPage() {
  const { state, t, ready } = useApp();
  const [hydrated, setHydrated] = useState(false);
  const [phase, setPhase] = useState<"intro" | "running" | "result">("intro");
  const [questions, setQuestions] = useState<WeeklyQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [remaining, setRemaining] = useState(WEEKLY_DURATION_SECONDS);
  const [elapsed, setElapsed] = useState(0);
  const [attempt, setAttempt] = useState<WeeklyAttempt | null>(null);
  const [attempts, setAttempts] = useState<WeeklyAttempt[]>([]);
  const [startError, setStartError] = useState<string | null>(null);

  useEffect(() => {
    setAttempts(loadWeeklyAttempts());
    setHydrated(true);
    const refresh = () => setAttempts(loadWeeklyAttempts());
    window.addEventListener(WEEKLY_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(WEEKLY_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    if (phase !== "running") return;
    const timer = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
      setElapsed((e) => e + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Auto-submit when the 20-minute timer runs out.
  useEffect(() => {
    if (phase === "running" && remaining <= 0) finishTest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, phase]);

  // All hooks are above this early return.
  if (!ready) return null;

  function localizedTitle(slug: string): string {
    const lesson = findLesson(slug);
    if (!lesson) return slug;
    return getLocalizedLesson(lesson, {
      uiLang: state.lang,
      arabicOption: state.profile?.arabicOption,
      track: state.profile?.track,
    }).title;
  }

  function startTest() {
    const built = buildWeeklyTest(state, state.profile);
    if (built.length === 0) {
      setStartError(t("weekly.noQuestions"));
      return;
    }
    setStartError(null);
    setQuestions(built);
    setIdx(0);
    setAnswers({});
    setRemaining(WEEKLY_DURATION_SECONDS);
    setElapsed(0);
    setAttempt(null);
    setPhase("running");
  }

  function finishTest() {
    if (phase !== "running" || questions.length === 0) return;
    const p = state.profile;
    const wk = weekKeyFor();
    let correct = 0;
    const wrong: WeeklyAttempt["wrong"] = [];
    questions.forEach((q, i) => {
      const chosen = answers[i];
      if (chosen === q.answer) {
        correct += 1;
        return;
      }
      wrong.push({
        lessonSlug: q.lessonSlug,
        subject: q.subject,
        prompt: q.prompt,
        explanation: q.explanation,
        correctAnswer: q.options[q.answer],
      });
      if (p) {
        recordWrong({
          questionId: `weekly:${wk}:${q.id}`,
          examSlug: `weekly:${wk}`,
          subject: q.subject,
          filiere: p.track,
          level: p.level,
          bacLibre: p.bacLibre === true,
          language: q.dir === "rtl" ? "AR" : "FR",
          questionText: q.prompt,
          userAnswer: chosen !== undefined ? q.options[chosen] : "—",
          correctAnswer: q.options[q.answer],
          explanation: q.explanation,
        });
      }
    });
    const total = questions.length;
    const pct = Math.round((correct / total) * 100);
    const saved = saveWeeklyAttempt({
      weekKey: wk,
      date: new Date().toISOString(),
      correct,
      total,
      pct,
      seconds: elapsed,
      wrong,
    });
    if (saved) setAttempt(saved);
    setAttempts(loadWeeklyAttempts());
    setPhase("result");
  }

  function exitTest() {
    if (typeof window !== "undefined" && !window.confirm(t("weekly.confirmExit"))) {
      return;
    }
    setPhase("intro");
    setQuestions([]);
    setIdx(0);
    setAnswers({});
    setRemaining(WEEKLY_DURATION_SECONDS);
    setElapsed(0);
  }

  function pickOption(optionIndex: number) {
    setAnswers((prev) => ({ ...prev, [idx]: optionIndex }));
  }

  function nextQuestion() {
    if (idx + 1 >= questions.length) {
      finishTest();
      return;
    }
    setIdx((i) => i + 1);
  }

  const answeredCount = Object.keys(answers).length;
  const others = attempt ? attempts.filter((a) => a.id !== attempt.id) : attempts;
  const previous = others[0] ?? null;
  const delta = attempt && previous ? attempt.pct - previous.pct : 0;
  const trendLabel = !previous
    ? t("weekly.firstAttempt")
    : delta > 0
      ? `${t("weekly.improve")} +${delta}%`
      : delta < 0
        ? `${t("weekly.decline")} ${delta}%`
        : t("weekly.stable");
  const best = attempts.reduce((b, a) => (a.pct > b.pct ? a : b), attempts[0]);
  const average =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.pct, 0) / attempts.length)
      : 0;
  const lastAttempt = attempts[0] ?? null;
  const trendBars = [...attempts].slice(0, 5).reverse();
  const weekRange = weekRangeFor();

  const topics: { lessonSlug: string; title: string; subject: SubjectId }[] = [];
  if (attempt) {
    const seen = new Set<string>();
    for (const w of attempt.wrong) {
      if (seen.has(w.lessonSlug)) continue;
      seen.add(w.lessonSlug);
      const lesson = findLesson(w.lessonSlug);
      if (lesson) topics.push({ lessonSlug: lesson.slug, title: localizedTitle(lesson.slug), subject: lesson.subject });
      if (topics.length >= 3) break;
    }
  }
  if (topics.length < 3) {
    for (const group of rankWeakChapters(state, state.profile)) {
      if (topics.some((x) => x.lessonSlug === group.lessonSlug)) continue;
      if (topics.length >= 3) break;
      topics.push({ lessonSlug: group.lessonSlug, title: group.title, subject: group.subject });
    }
  }

  // ---------- Running test ----------
  if (phase === "running" && questions[idx]) {
    const q = questions[idx];
    const qDir = q.dir;
    const chosen = answers[idx];
    return (
      <div className="fade-up space-y-3" dir={state.lang === "ar" ? "rtl" : "ltr"}>
        <div className="sticky top-[calc(var(--app-header-h,95px)+4px)] z-20 rounded-2xl border border-slate-200 bg-white p-3 shadow-card dark:border-slate-700 dark:bg-slate-800">
          <div className="flex items-center justify-between gap-2">
            <div
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-base font-black",
                remaining < 60
                  ? "bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400"
                  : "bg-navy text-white"
              )}
            >
              <Timer className="h-4 w-4" /> {mmss(remaining)}
            </div>
            <button
              type="button"
              onClick={exitTest}
              className="btn-ghost min-h-[44px] px-3 text-[11.5px]"
            >
              {t("weekly.exit")}
            </button>
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-2 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            <span>{t("weekly.question").replace("{i}", String(idx + 1)).replace("{n}", String(questions.length))}</span>
            <span>
              {t("weekly.answered")} : {answeredCount}/{questions.length}
            </span>
          </div>
          <ProgressBar
            value={((idx + (chosen !== undefined ? 1 : 0)) / questions.length) * 100}
            className="mt-1.5"
          />
        </div>

        <article className="card p-4">
          <div className="mb-2 flex flex-wrap items-center gap-1.5">
            <span className="chip bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
              {t("weekly.thisWeek")} · {mmss(elapsed)}
            </span>
          </div>
          <div dir={qDir} className="font-medium text-navy dark:text-slate-100">
            <MathText breaks>{q.prompt}</MathText>
          </div>
          <div className="mt-3 space-y-2" dir={qDir}>
            {q.options.map((opt, i) => (
              <button
                key={`${opt}-${i}`}
                type="button"
                onClick={() => pickOption(i)}
                aria-pressed={chosen === i}
                className={cn(
                  "flex min-h-[44px] w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-start text-sm transition",
                  chosen === i
                    ? "border-orange bg-orange-soft text-navy dark:bg-orange-950/30 dark:text-slate-100"
                    : "border-slate-200 bg-white text-navy hover:border-orange/60 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                )}
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="min-w-0 flex-1">
                  <MathText className="text-inherit text-[13px]">{opt}</MathText>
                </span>
              </button>
            ))}
          </div>
        </article>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            disabled={idx <= 0}
            className="btn-ghost min-h-[44px] flex-1 text-xs disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("timedExam.prev")}
          </button>
          <button
            type="button"
            onClick={nextQuestion}
            className="btn-primary min-h-[44px] flex-1 text-xs"
          >
            {idx + 1 >= questions.length ? t("weekly.finish") : t("weekly.next")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        </div>
      </div>
    );
  }

  // ---------- Result view ----------
  if (phase === "result" && attempt) {
    return (
      <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
        <div className="card p-5 text-center">
          <p className="text-4xl">{attempt.pct >= 80 ? "🏆" : attempt.pct >= 50 ? "💪" : "📚"}</p>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("weekly.results")}
          </p>
          <p className="mt-1 text-4xl font-black text-navy dark:text-slate-100">
            {attempt.correct}
            <span className="text-lg text-slate-400 dark:text-slate-500">/{attempt.total}</span>
          </p>
          <p className="mt-0.5 text-sm font-bold text-orange-dark dark:text-orange">{attempt.pct}%</p>
          <p
            className={cn(
              "mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold",
              previous && delta > 0
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                : previous && delta < 0
                  ? "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            <TrendingUp className="h-3.5 w-3.5" /> {trendLabel}
          </p>
          <p className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <Clock className="me-1 inline h-3.5 w-3.5 text-orange" /> {mmss(attempt.seconds)} ·{" "}
            {t("weekly.week")} {fmtDate(attempt.weekKey, state.lang)}
          </p>
          <p className="mt-1 text-[10.5px] font-semibold text-emerald-600 dark:text-emerald-400">
            ✓ {t("weekly.saved")}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={startTest}
              className="btn-primary min-h-[44px] flex-1 text-xs"
            >
              <RotateCcw className="h-4 w-4" /> {t("weekly.startNew")}
            </button>
            <Link href="/" className="btn-ghost min-h-[44px] flex-1 text-xs">
              {t("weekly.back")}
            </Link>
          </div>
        </div>

        <section className="card p-4">
          <h2 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <TrendingUp className="h-3.5 w-3.5 text-orange" /> {t("weekly.trend")}
          </h2>
          {trendBars.length > 0 && (
            <div className="mt-3 flex h-28 items-end gap-2">
              {trendBars.map((a) => (
                <div key={a.id} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                  <span className="text-[9.5px] font-bold text-slate-500 dark:text-slate-400">{a.pct}%</span>
                  <div className="flex h-16 w-full items-end overflow-hidden rounded-t-lg bg-slate-100 dark:bg-slate-800">
                    <div
                      className={cn(
                        "w-full rounded-t-lg",
                        a.id === attempt.id ? "bg-orange" : "bg-navy/70 dark:bg-slate-500"
                      )}
                      style={{ height: `${Math.max(4, a.pct)}%` }}
                    />
                  </div>
                  <span className="max-w-full truncate text-[9px] text-slate-400 dark:text-slate-500">
                    {fmtDate(a.date, state.lang)}
                  </span>
                </div>
              ))}
            </div>
          )}
          <p className="mt-2 text-[10.5px] text-slate-500 dark:text-slate-400">
            {t("weekly.attempts")} : {attempts.length}
          </p>
        </section>

        <section className="card p-4">
          <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("weekly.nextTopics")}
          </h2>
          {topics.length === 0 ? (
            <p className="mt-2 text-[12px] text-slate-500 dark:text-slate-400">
              {t("weekly.noNextTopics")}
            </p>
          ) : (
            <ul className="mt-2 space-y-2">
              {topics.map((topic) => (
                <li key={topic.lessonSlug} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-2.5 dark:border-slate-700">
                  <span className="min-w-0 flex-1 text-[12px] font-bold text-navy dark:text-slate-100">
                    {topic.title}
                  </span>
                  <Link
                    href={`/weak-training?chapter=${encodeURIComponent(topic.lessonSlug)}`}
                    className="btn-ghost min-h-[44px] px-3 text-[11px]"
                  >
                    {t("weekly.reviewTopic")}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("timedExam.review")}
          </h2>
          {questions.map((q, i) => {
            const chosen = answers[i];
            const ok = chosen === q.answer;
            return (
              <article key={q.id} className="card p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wide text-orange">
                    {t("weekly.question").replace("{i}", String(i + 1)).replace("{n}", String(questions.length))}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-black",
                      ok
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                    )}
                  >
                    {ok ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                    {ok ? t("weekly.correct") : t("weekly.wrong")}
                  </span>
                </div>
                <div dir={q.dir}>
                  <MathText breaks>{q.prompt}</MathText>
                </div>
                <div className="mt-2 space-y-1 text-[12px]">
                  {chosen !== undefined && !ok && (
                    <p className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300">
                      <span className="font-bold">{t("timedExam.yourAnswer")} : </span>
                      {q.options[chosen]}
                    </p>
                  )}
                  {!ok && (
                    <p dir={q.dir} className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200">
                      <span className="font-bold">{t("weekly.correctAnswer")} : </span>
                      <MathText className="inline text-[12px]">{q.options[q.answer]}</MathText>
                    </p>
                  )}
                  <div dir={q.dir} className="rounded-lg bg-slate-50 px-2.5 py-1.5 dark:bg-slate-900">
                    <span className="font-bold text-slate-500 dark:text-slate-400">
                      {t("weekly.explanation")} :{" "}
                    </span>
                    <MathText className="inline text-[12px]">{q.explanation}</MathText>
                  </div>
                </div>
                {!ok && (
                  <Link
                    href={fixHref({
                      lessonSlug: q.lessonSlug,
                      subject: q.subject,
                      questionText: q.prompt,
                      correctAnswer: q.options[q.answer],
                      userAnswer: chosen !== undefined ? q.options[chosen] : undefined,
                      options: q.options,
                      explanation: q.explanation,
                      questionId: `weekly:${weekKeyFor()}:${q.id}`,
                    })}
                    className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-orange px-3 text-[11.5px] font-bold text-white active:scale-[0.98] dark:text-navy"
                  >
                    <Target className="h-4 w-4 shrink-0" /> {t("fix.cta")}
                  </Link>
                )}
              </article>
            );
          })}
        </section>
      </div>
    );
  }

  // ---------- Intro view ----------
  return (
    <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("plan.backHome")}
      </Link>

      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <Sparkles className="h-5 w-5 text-orange" /> {t("weekly.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("weekly.sub")}</p>
      </header>

      <section className="card p-4">
        <div className="flex flex-wrap gap-1.5">
          <span className="chip bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
            <Clock className="h-3 w-3" /> {t("weekly.minutes")}
          </span>
          <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {WEEKLY_QUESTION_COUNT} {t("weekly.questionsCount").replace(/^\d+\s*/, "")}
          </span>
          <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {t("weekly.week")} · {fmtDate(weekRange.start, state.lang)} → {fmtDate(weekRange.end, state.lang)}
          </span>
        </div>
        {startError && (
          <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-rose-50 p-3 text-[12px] font-semibold text-rose-700 dark:bg-rose-950/30 dark:text-rose-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {startError}
          </p>
        )}
        <button type="button" onClick={startTest} className="btn-primary mt-3 min-h-[44px] w-full text-sm">
          <Play className="h-4 w-4" /> {t("weekly.start")}
        </button>
        <p className="mt-2 text-center text-[10.5px] text-slate-400 dark:text-slate-500">
          {t("timedExam.chooseHint")}
        </p>
      </section>

      <section className="card p-4">
        <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t("weekly.attempts")}
        </h2>
        {!hydrated ? (
          <p className="mt-3 text-center text-xs text-slate-400 dark:text-slate-500">{t("explain.loading")}</p>
        ) : attempts.length === 0 ? (
          <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">{t("weekly.noAttempts")}</p>
        ) : (
          <>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-slate-50 p-2.5 text-center dark:bg-slate-900">
                <p className="text-[9.5px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">{t("weekly.last")}</p>
                <p className="text-lg font-black text-navy dark:text-slate-100">{lastAttempt?.pct ?? 0}%</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5 text-center dark:bg-slate-900">
                <p className="text-[9.5px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">{t("weekly.best")}</p>
                <p className="text-lg font-black text-navy dark:text-slate-100">{best?.pct ?? 0}%</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5 text-center dark:bg-slate-900">
                <p className="text-[9.5px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">{t("weekly.average")}</p>
                <p className="text-lg font-black text-navy dark:text-slate-100">{average}%</p>
              </div>
            </div>
            <div className="mt-3 space-y-1.5">
              {attempts.slice(0, 5).map((a) => (
                <div key={a.id} className="flex items-center gap-2 text-[10.5px] text-slate-500 dark:text-slate-400">
                  <span className="w-16 shrink-0">{fmtDate(a.date, state.lang)}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-orange" style={{ width: `${a.pct}%` }} />
                  </div>
                  <span className="w-14 shrink-0 text-end font-bold">
                    {a.correct}/{a.total}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="card p-4">
        <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t("weekly.nextTopics")}
        </h2>
        {topics.length === 0 ? (
          <p className="mt-2 text-[12px] text-slate-500 dark:text-slate-400">{t("weekly.noNextTopics")}</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {topics.map((topic) => (
              <li key={topic.lessonSlug} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-2.5 dark:border-slate-700">
                <span className="min-w-0 flex-1 text-[12px] font-bold text-navy dark:text-slate-100">{topic.title}</span>
                <Link
                  href={`/weak-training?chapter=${encodeURIComponent(topic.lessonSlug)}`}
                  className="btn-ghost min-h-[44px] px-3 text-[11px]"
                >
                  {t("weekly.reviewTopic")}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
