"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Flame,
  Play,
  RotateCcw,
  Timer,
  Trophy,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import { useApp } from "@/lib/store";
import {
  ARENA_EVENT,
  ARENA_MODES,
  CHRONO_PENALTY_SECONDS,
  CHRONO_SECONDS,
  availableArenaModes,
  buildArenaQuestions,
  loadArenaRecords,
  overallBest,
  pointsForCorrect,
  rankFor,
  recordArenaMistake,
  saveArenaResult,
  streakMultiplier,
  type ArenaMode,
  type ArenaQuestion,
  type ArenaRecords,
  type ArenaSaveResult,
} from "@/lib/arena";
import MathText from "@/components/MathText";
import ProgressBar from "@/components/ProgressBar";
import { cn, fmt } from "@/lib/utils";
import { fixHref } from "@/lib/fix-weak-spot";
import { Target } from "lucide-react";

const MODE_EMOJI: Record<ArenaMode, string> = {
  physique: "⚡",
  chimie: "🧪",
  maths: "📐",
  svt: "🧬",
  humanites: "📚",
  chrono: "⏱️",
};

function rankKey(rank: "debutant" | "confirme" | "major"): string {
  return `arena.rank.${rank}`;
}

export default function ArenaPage() {
  const { t, state, ready } = useApp();
  const [screen, setScreen] = useState<"menu" | "play" | "result">("menu");
  const [mode, setMode] = useState<ArenaMode>("physique");
  const [questions, setQuestions] = useState<ArenaQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastGain, setLastGain] = useState(0);
  const [timeLeft, setTimeLeft] = useState(CHRONO_SECONDS);
  const [records, setRecords] = useState<ArenaRecords>({});
  const [lastResult, setLastResult] = useState<ArenaSaveResult | null>(null);
  const [lastScore, setLastScore] = useState(0);
  const [lastBestStreak, setLastBestStreak] = useState(0);
  const [emptyMode, setEmptyMode] = useState<ArenaMode | null>(null);

  const scoreRef = useRef(0);
  const bestStreakRef = useRef(0);
  const selectedRef = useRef<number | null>(null);

  useEffect(() => {
    const refresh = () => setRecords(loadArenaRecords());
    refresh();
    window.addEventListener(ARENA_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(ARENA_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const menuModes = useMemo(
    () => availableArenaModes(state.profile, state.lang),
    [state.profile, state.lang]
  );

  const q = questions[index] ?? null;
  const revealed = selected !== null;
  const isCorrect = revealed && !!q && selected === q.correctIndex;

  const finishGame = useCallback(() => {
    const saved = saveArenaResult(mode, {
      score: scoreRef.current,
      bestStreak: bestStreakRef.current,
    });
    setRecords(saved.records);
    setLastResult(saved);
    setLastScore(scoreRef.current);
    setLastBestStreak(bestStreakRef.current);
    setSelected(null);
    selectedRef.current = null;
    setScreen("result");
  }, [mode]);

  const goNext = useCallback(() => {
    if (index + 1 >= questions.length) {
      finishGame();
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    selectedRef.current = null;
    setLastGain(0);
  }, [index, questions.length, finishGame]);

  // Chrono countdown: one tick per second while playing.
  useEffect(() => {
    if (screen !== "play" || mode !== "chrono") return;
    if (timeLeft <= 0) {
      finishGame();
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearTimeout(id);
  }, [screen, mode, timeLeft, finishGame]);

  // Chrono auto-advance after the correction flashes briefly.
  useEffect(() => {
    if (screen !== "play" || mode !== "chrono" || selected === null) return;
    const id = setTimeout(() => goNext(), 1300);
    return () => clearTimeout(id);
  }, [screen, mode, selected, goNext]);

  const startGame = (m: ArenaMode) => {
    const deck = buildArenaQuestions(m, state.profile, state.lang, `${Date.now()}`);
    if (deck.length === 0) {
      setEmptyMode(m);
      return;
    }
    setEmptyMode(null);
    setMode(m);
    setQuestions(deck);
    setIndex(0);
    setSelected(null);
    selectedRef.current = null;
    setScore(0);
    scoreRef.current = 0;
    setStreak(0);
    setBestStreak(0);
    bestStreakRef.current = 0;
    setLastGain(0);
    setTimeLeft(CHRONO_SECONDS);
    setLastResult(null);
    setScreen("play");
  };

  const answer = (optionIndex: number) => {
    if (!q || selectedRef.current !== null) return;
    selectedRef.current = optionIndex;
    setSelected(optionIndex);
    const correct = optionIndex === q.correctIndex;
    if (correct) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak > bestStreakRef.current) {
        bestStreakRef.current = nextStreak;
        setBestStreak(nextStreak);
      }
      const gain = pointsForCorrect(nextStreak);
      const nextScore = score + gain;
      setScore(nextScore);
      scoreRef.current = nextScore;
      setLastGain(gain);
    } else {
      setStreak(0);
      setLastGain(0);
      if (mode === "chrono") {
        setTimeLeft((time) => Math.max(0, time - CHRONO_PENALTY_SECONDS));
      }
      recordArenaMistake(q, q.options[optionIndex], state.profile);
    }
  };

  if (!ready) return null;

  const overall = overallBest(records);
  const overallRank = rankFor(overall.bestScore);

  if (screen === "play") {
    if (!q) {
      return (
        <div className="fade-up space-y-4">
          <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
            {t("arena.noQuestions")}
            <button onClick={() => setScreen("menu")} className="btn-primary mt-3 w-full">
              {t("arena.back")}
            </button>
          </div>
        </div>
      );
    }
    const multiplier = streakMultiplier(streak);
    const progress =
      mode === "chrono"
        ? (timeLeft / CHRONO_SECONDS) * 100
        : (index / Math.max(1, questions.length)) * 100;
    return (
      <div className="fade-up space-y-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              scoreRef.current = 0;
              bestStreakRef.current = 0;
              setScreen("menu");
            }}
            className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300"
          >
            <X className="h-4 w-4" /> {t("arena.quit")}
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-soft px-3 py-1 text-xs font-extrabold text-orange-dark dark:bg-orange-950/40 dark:text-orange">
            {MODE_EMOJI[mode]} {t(`arena.mode.${mode}`)}
          </span>
        </div>

        <div className="card p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {mode === "chrono"
                  ? fmt(t("arena.questionN"), { i: index + 1 })
                  : fmt(t("arena.questionOf"), { i: index + 1, n: questions.length })}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-sm font-extrabold text-navy dark:text-slate-100">
                <Trophy className="h-3.5 w-3.5 text-orange" /> {t("arena.score")}:{" "}
                <span dir="ltr">{score}</span>
                {lastGain > 0 && revealed && isCorrect && (
                  <span className="animate-pop text-[11px] font-black text-emerald-600 dark:text-emerald-400">
                    +{lastGain}
                  </span>
                )}
              </p>
            </div>
            <div className="text-end">
              <p className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-extrabold text-navy dark:bg-slate-700 dark:text-slate-100">
                <Flame className="h-3.5 w-3.5 text-orange" />{" "}
                <span dir="ltr">x{multiplier}</span> · <span dir="ltr">{streak}</span>
              </p>
              {mode === "chrono" && (
                <p
                  className={cn(
                    "mt-1 inline-flex items-center gap-1 text-lg font-black tabular-nums",
                    timeLeft <= 10 ? "text-rose-500" : "text-navy dark:text-slate-100"
                  )}
                >
                  <Timer className="h-4 w-4" /> <span dir="ltr">{timeLeft}s</span>
                </p>
              )}
            </div>
          </div>
          <ProgressBar value={progress} className="mt-2" />
          {mode === "chrono" && (
            <p className="mt-1 text-[10.5px] font-semibold text-slate-400 dark:text-slate-500">
              {t("arena.streakHint")}
            </p>
          )}
        </div>

        <article className="card p-4">
          <div
            className="font-semibold text-navy dark:text-slate-100"
            dir={q.lang === "ar" ? "rtl" : "ltr"}
          >
            <MathText className="text-[15px]">{q.prompt}</MathText>
          </div>

          <div className="mt-3 space-y-2">
            {q.options.map((opt, i) => {
              const visual = !revealed
                ? "idle"
                : i === q.correctIndex
                  ? "correct"
                  : i === selected
                    ? "wrong"
                    : "idle";
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => answer(i)}
                  disabled={revealed}
                  className={cn(
                    "flex min-h-[44px] w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-start text-sm transition",
                    visual === "idle" &&
                      "border-slate-200 bg-white text-slate-700 hover:border-orange/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",
                    visual === "correct" &&
                      "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200",
                    visual === "wrong" &&
                      "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold",
                      visual === "correct"
                        ? "border-emerald-400 bg-emerald-500 text-white dark:border-emerald-600"
                        : visual === "wrong"
                          ? "border-rose-400 bg-rose-500 text-white dark:border-rose-600"
                          : "border-slate-300 text-slate-500 dark:border-slate-600 dark:text-slate-400"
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
                isCorrect
                  ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                  : "bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200"
              )}
            >
              <p className="flex items-center gap-1.5 font-extrabold">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> {t("arena.correct")} ✅
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4" /> {t("arena.wrong")} ❌
                    {mode === "chrono" && (
                      <span className="ms-auto text-[11px] font-black">{t("arena.penalty")}</span>
                    )}
                  </>
                )}
              </p>
              <div dir={q.lang === "ar" ? "rtl" : "ltr"} className="mt-1.5">
                <p className="text-[10.5px] font-black uppercase tracking-wide opacity-70">
                  {t("arena.takeaway")}
                </p>
                <MathText className="text-inherit text-[13px]">{q.explanation}</MathText>
              </div>
              {!isCorrect && (
                <Link
                  href={fixHref({
                    lessonSlug: q.lessonSlug,
                    subject: q.subject,
                    questionText: q.prompt,
                    correctAnswer: q.options[q.correctIndex],
                    userAnswer: selected !== null ? q.options[selected] : undefined,
                    options: q.options,
                    explanation: q.explanation,
                    questionId: `arena:${q.id}`,
                  })}
                  className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-orange px-3 text-[11.5px] font-bold text-white active:scale-[0.98] dark:text-navy"
                >
                  <Target className="h-4 w-4 shrink-0" /> {t("fix.cta")}
                </Link>
              )}
            </div>
          )}
        </article>

        {revealed && mode !== "chrono" && (
          <button type="button" onClick={goNext} className="btn-primary min-h-[44px] w-full">
            {index + 1 >= questions.length ? t("arena.result") : t("arena.next")}
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        )}
        {revealed && mode === "chrono" && (
          <p className="text-center text-[10.5px] font-semibold text-slate-400 dark:text-slate-500">
            {t("arena.timeLeft")}: <span dir="ltr">{timeLeft}s</span>
          </p>
        )}
      </div>
    );
  }

  if (screen === "result") {
    const resultRank = lastResult?.rank ?? rankFor(lastScore);
    return (
      <div className="fade-up space-y-4">
        <div className="card p-5 text-center">
          <p className="text-[11px] font-black uppercase tracking-wide text-orange">
            {t("arena.result")} · {MODE_EMOJI[mode]} {t(`arena.mode.${mode}`)}
          </p>
          <p className="mt-2 text-4xl font-black tabular-nums text-navy dark:text-slate-100" dir="ltr">
            {lastScore}
          </p>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {t("arena.score")} · {t("arena.bestStreak")}:{" "}
            <span dir="ltr">{lastBestStreak}</span>
          </p>
          {(lastResult?.newBestScore || lastResult?.newBestStreak) && (
            <p className="mt-2 inline-flex animate-pop items-center gap-1 rounded-full bg-orange-soft px-3 py-1 text-xs font-extrabold text-orange-dark dark:bg-orange-950/40 dark:text-orange">
              <Zap className="h-3.5 w-3.5" /> {t("arena.newRecord")}
            </p>
          )}
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-orange/30 bg-orange-soft/70 px-3 py-1.5 text-xs font-extrabold text-orange-dark dark:bg-orange-950/30 dark:text-orange">
            <Trophy className="h-3.5 w-3.5" /> {t("arena.rank")}: {t(rankKey(resultRank))}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => startGame(mode)} className="btn-primary min-h-[44px]">
              <RotateCcw className="h-4 w-4" /> {t("arena.replay")}
            </button>
            <button
              type="button"
              onClick={() => setScreen("menu")}
              className="btn-ghost min-h-[44px]"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("arena.back")}
            </button>
          </div>
          <Link
            href="/review"
            className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-orange underline"
          >
            {t("arena.reviewLink")} →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up space-y-4">
      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <Trophy className="h-5 w-5 text-orange" /> {t("arena.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("arena.sub")}</p>
      </header>

      <section className="card p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10.5px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">
              {t("arena.rank")}
            </p>
            <p className="text-base font-extrabold text-navy dark:text-slate-100">
              {t(rankKey(overallRank))}
            </p>
          </div>
          <div className="text-end">
            <p className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
              {t("arena.best")}
            </p>
            <p className="text-lg font-black tabular-nums text-orange-dark dark:text-orange" dir="ltr">
              {overall.bestScore}
            </p>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <span>
            {t("arena.bestStreak")}: <span dir="ltr">🔥 {overall.bestStreak}</span>
          </span>
          <span>
            {t("arena.games")}: <span dir="ltr">{overall.games}</span>
          </span>
        </div>
        <ProgressBar
          value={Math.min(100, (overall.bestScore / 180) * 100)}
          className="mt-2"
        />
      </section>

      {emptyMode && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-600 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300">
          {t("arena.noQuestions")}
        </p>
      )}

      <div className="grid grid-cols-1 gap-2.5">
        {menuModes.map((m) => {
          const rec = records[m];
          return (
            <section key={m} className="card flex items-center gap-3 p-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-soft text-lg dark:bg-orange-950/40">
                {MODE_EMOJI[m]}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
                  {t(`arena.mode.${m}`)}
                </h2>
                <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                  {t(`arena.mode.${m}.desc`)}
                </p>
                {rec && (
                  <p className="mt-0.5 text-[10.5px] font-bold text-orange-dark dark:text-orange">
                    {t("arena.best")}: <span dir="ltr">{rec.bestScore}</span> ·{" "}
                    {t("arena.bestStreak")}: <span dir="ltr">{rec.bestStreak}</span>
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => startGame(m)}
                className="btn-primary min-h-[44px] shrink-0 px-3 text-xs"
              >
                <Play className="h-3.5 w-3.5" /> {t("arena.play")}
              </button>
            </section>
          );
        })}
      </div>

      {ARENA_MODES.some((m) => records[m]) && (
        <section className="card p-3.5">
          <p className="mb-2 text-[11px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("arena.records")}
          </p>
          <div className="space-y-1.5">
            {ARENA_MODES.filter((m) => records[m]).map((m) => {
              const rec = records[m]!;
              return (
                <div
                  key={m}
                  className="flex items-center justify-between gap-2 text-xs font-semibold text-navy dark:text-slate-100"
                >
                  <span>
                    {MODE_EMOJI[m]} {t(`arena.mode.${m}`)}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400" dir="ltr">
                    {rec.bestScore} pts · 🔥 {rec.bestStreak} · {rec.games}×
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-400 dark:text-slate-500">
        {t("arena.reviewNote")}{" "}
        <Link href="/review" className="font-bold text-orange underline">
          {t("arena.reviewLink")}
        </Link>
      </p>
    </div>
  );
}
