"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Clock,
  CloudUpload,
  Eye,
  EyeOff,
  Flag,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  XCircle,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { getSubject, isArabicSubject, isFrenchOnlySubject, canUseArabicOption, pickFor } from "@/lib/content";
import {
  chatHref,
  findLessonByText,
  flashcardsHref,
  lessonForSubject,
  lessonQuizHref,
  vaultCardsForLesson,
  vaultHref,
} from "@/lib/linking";
import type { MockExam } from "@/lib/types";
import MathText from "./MathText";
import ShareButton from "./ShareButton";
import VerifiedBadge from "./VerifiedBadge";
import ReferenceDrawer from "./ReferenceDrawer";
import { addMistakes } from "@/lib/mistakes";
import { enqueueSrs } from "@/lib/srs";
import { recordWrong } from "@/lib/wrongAnswers";
import { cn } from "@/lib/utils";

function mmss(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const EXAM_STORAGE_KEY = (id: string) => `9rayti:exam:${id}:v1`;

export default function ExamRunner({ exam }: { exam: MockExam }) {
  const { state, t, saveExam, isOnline, syncPending, ready } = useApp();
  const syncLabel = isOnline ? t("sync.pending") : t("sync.offlinePending");
  const syncBadge = (!isOnline || syncPending) && (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
      <CloudUpload className="h-3 w-3" /> {syncLabel}
    </span>
  );
  const subject = getSubject(exam.subject);
  const arabicOnly = isArabicSubject(exam.subject);
  const isSmMathOrPc = exam.tracks.length === 1 && exam.tracks[0] === "sm";
  const frenchOnlyContent =
    isFrenchOnlySubject(exam.subject) || isSmMathOrPc || !canUseArabicOption(state.profile?.track);
  const uiArabic =
    !frenchOnlyContent &&
    (state.lang === "ar" || !!state.profile?.arabicOption);
  const arabicContent = arabicOnly || uiArabic;
  const instructions = frenchOnlyContent && !arabicOnly ? exam.instructionsFr : uiArabic ? exam.instructionsAr : exam.instructionsFr;
  const examTitle = arabicContent
    ? exam.titleAr ?? pickFor(exam.subject, exam.title, "ar", state.profile?.track)
    : pickFor(exam.subject, exam.title, "fr", state.profile?.track);
  const examText = `${examTitle} ${exam.questions
    .map((q) => (arabicContent ? q.questionAr ?? q.prompt : q.prompt))
    .join(" ")}`;
  const subjectLabel = pickFor(subject.id, subject.name, arabicContent ? "ar" : "fr", state.profile?.track);
  const questionText = (q: MockExam["questions"][number]) =>
    arabicContent ? q.questionAr ?? q.prompt : q.prompt;
  const solutionText = (q: MockExam["questions"][number]) =>
    arabicContent ? q.correctionAr ?? q.solution : q.solution;
  const questionRtl = (q: MockExam["questions"][number]) =>
    arabicOnly || (arabicContent && !!q.questionAr);
  const solutionRtl = (q: MockExam["questions"][number]) =>
    arabicOnly || (arabicContent && !!q.correctionAr);
  const linkedLesson =
    findLessonByText(exam.subject, examText, state.profile) ??
    lessonForSubject(exam.subject, state.profile);
  const linkedVault = linkedLesson
    ? vaultCardsForLesson(linkedLesson)[0] ?? null
    : null;
  const examContext = `${examTitle}. ${exam.questions
    .map((q) => (arabicContent ? q.questionAr ?? q.prompt : q.prompt))
    .join(" ")
    .slice(0, 900)}`;

  const initial = (() => {
    try {
      const raw = localStorage.getItem(EXAM_STORAGE_KEY(exam.id));
      if (raw) return JSON.parse(raw) as any;
    } catch { /* ignore */ }
    return null;
  })();

  const [started, setStarted] = useState<boolean>(initial?.started ?? false);
  const [remaining, setRemaining] = useState<number>(initial?.remaining ?? exam.durationMin * 60);
  const [paused, setPaused] = useState<boolean>(initial?.paused ?? false);
  const [timeUp, setTimeUp] = useState<boolean>(initial?.timeUp ?? false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>(initial?.revealed ?? {});
  const [marks, setMarks] = useState<Record<number, "correct" | "wrong">>(initial?.marks ?? {});
  const [finished, setFinished] = useState<boolean>(initial?.finished ?? false);

  useEffect(() => {
    if (!started || paused || finished) return;
    const timer = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(timer);
          setTimeUp(true);
          setPaused(true);
          setRevealed(
            exam.questions.reduce<Record<number, boolean>>((acc, _q, i) => {
              acc[i] = true;
              return acc;
            }, {})
          );
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, paused, finished, exam.questions]);

  // Strict PC vs SVT gate: an exam outside the current track (or level,
  // with the Bac Libre 2bac + histgeo rule) is hidden even by direct URL.
  // Hooks below are skipped when blocked.
  const _profile = state.profile;
  const _trackAllowed =
    !ready ||
    !_profile ||
    (_profile.bacLibre
      ? exam.tracks.includes(_profile.track) &&
        (exam.levels.includes("2bac") || exam.subject === "histgeo" || exam.bacLibreOnly === true || (exam.subject === "fr" && exam.levels.includes("1bac")))
      : !exam.bacLibreOnly && exam.levels.includes(_profile.level) && exam.tracks.includes(_profile.track));

  // Persist in-progress exam state so a mobile reload never loses progress.
  useEffect(() => {
    if (!_trackAllowed) return;
    try {
      localStorage.setItem(
        EXAM_STORAGE_KEY(exam.id),
        JSON.stringify({ started, remaining, paused, timeUp, revealed, marks, finished })
      );
    } catch { /* ignore */ }
  }, [exam.id, started, remaining, paused, timeUp, revealed, marks, finished]);

  // Must stay above the early returns below: hooks must run in the same
  // order on every render, or React throws when `ready` flips to true.
  const score = useMemo(
    () =>
      exam.questions.reduce(
        (sum, q, i) => (marks[i] === "correct" ? sum + q.points : sum),
        0
      ),
    [marks, exam.questions]
  );

  const profile = state.profile;
  if (!ready) return null;
  const trackAllowed = _trackAllowed;
  if (!trackAllowed) {
    return (
      <div className="fade-up space-y-4">
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          <p className="font-bold text-navy dark:text-slate-100">{t("exam.empty")}</p>
          <Link href="/exam" className="btn-primary mt-3 inline-flex">
            {t("exam.title")}
          </Link>
        </div>
      </div>
    );
  }

  const best = state.exams[exam.id];

  function finish() {
    setFinished(true);
    setPaused(true);
    saveExam(exam.id, score);
    try { localStorage.removeItem(EXAM_STORAGE_KEY(exam.id)); } catch { /* ignore */ }
    const items = exam.questions
      .map((q, i) => ({ q, i }))
      .filter(({ i }) => marks[i] !== "correct")
      .map(({ q, i }) => ({
        examId: exam.id,
        subject: exam.subject,
        questionIndex: i,
                          prompt: questionText(q),
                  solution: solutionText(q),
                  date: new Date().toISOString().slice(0, 10),
      }));
    addMistakes(items);
    for (const it of items) {
      enqueueSrs({ id: `${it.examId}:${it.questionIndex}`, kind: "mistake", subject: it.subject, title: it.prompt.slice(0, 60) });
    }
    // Wrong-Answers Vault: schedule each missed question for review.
    const p = state.profile;
    if (p) {
      for (const it of items) {
        recordWrong({
          questionId: `${it.examId}:q${it.questionIndex}`,
          examSlug: it.examId,
          subject: it.subject,
          filiere: p.track,
          level: p.level,
          bacLibre: p.bacLibre === true,
          language: arabicContent ? "AR" : "FR",
          questionText: it.prompt,
          userAnswer: marks[it.questionIndex] === "wrong" ? "✗" : "—",
          correctAnswer: it.solution,
          explanation: it.solution,
        });
      }
    }
  }

  function restart() {
    try { localStorage.removeItem(EXAM_STORAGE_KEY(exam.id)); } catch { /* ignore */ }
    setStarted(false);
    setRemaining(exam.durationMin * 60);
    setPaused(false);
    setTimeUp(false);
    setRevealed({});
    setMarks({});
    setFinished(false);
  }

  if (!started && !finished) {
    return (
      <div className="fade-up space-y-4">
        <Link
          href="/exam"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("nav.exam")}
        </Link>

        <div className="card overflow-hidden">
          <div className="bg-navy p-5 text-white">
            <span className="chip bg-white/10 dark:bg-slate-800/10 text-white">
              {subject.emoji} {subjectLabel}
            </span>
            <h1
              dir={arabicContent || arabicOnly ? "rtl" : undefined}
              className="mt-2 text-xl font-extrabold leading-tight"
            >
              {examTitle}
            </h1>
            {exam.verified && (
              <div className="mt-2">
                <VerifiedBadge lang={state.lang} sourceLabel={exam.sourceLabel} />
              </div>
            )}
            <div className="mt-3 flex gap-4 text-xs text-slate-300 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-orange" /> {exam.durationMin} min
              </span>
              <span className="flex items-center gap-1">
                <Flag className="h-3.5 w-3.5 text-orange" /> {exam.totalPoints} pts
              </span>
            </div>
            {syncBadge && <div className="mt-3">{syncBadge}</div>}
          </div>
          <div className="space-y-3 p-4">
            {instructions && (
              <div
                dir={uiArabic ? "rtl" : "ltr"}
                className="rounded-xl bg-slate-50 dark:bg-slate-900 p-3"
              >
                <MathText breaks>{instructions}</MathText>
              </div>
            )}
            <p className="text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
              {t("exam.sub")}
            </p>
            <ol className="space-y-1.5">
              {exam.questions.map((q, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-600 dark:text-slate-300"
                >
                  <span>
                    {t("exam.question")} {i + 1}
                  </span>
                  <span className="font-bold text-orange-dark">
                    {q.points} {t("exam.points")}
                  </span>
                </li>
              ))}
            </ol>
            {best !== undefined && (
              <p className="text-center text-[11px] font-semibold text-emerald-600">
                {t("exam.saved")} · {best}/{exam.totalPoints}
              </p>
            )}
            <button onClick={() => setStarted(true)} className="btn-primary w-full">
              <Play className="h-4 w-4" /> {t("exam.start")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / exam.totalPoints) * 100);
    return (
      <div className="fade-up space-y-4">
        <div className="card p-6 text-center">
          <p className="text-4xl">{pct >= 80 ? "🏆" : pct >= 50 ? "💪" : "📚"}</p>
          <p className="mt-2 text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("lessons.score")}
          </p>
          <p className="text-4xl font-black text-navy dark:text-slate-100">
            {score}
            <span className="text-lg text-slate-400 dark:text-slate-500">/{exam.totalPoints}</span>
          </p>
          <p className="mt-1 text-sm font-semibold text-orange-dark">
            {t("exam.saved")}
          </p>
          {syncBadge && <div className="mt-2 flex justify-center">{syncBadge}</div>}
          <div className="mt-4 flex gap-2">
            <button onClick={restart} className="btn-ghost flex-1">
              <RotateCcw className="h-4 w-4" /> {t("exam.retry")}
            </button>
            <Link href="/exam" className="btn-primary flex-1">
              {t("nav.exam")}
            </Link>
            <ShareButton className="btn-ghost flex-1" />
          </div>
        </div>

        <section className="card p-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("exam.continue")}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {linkedLesson && (
              <Link
                href={lessonQuizHref(linkedLesson.slug)}
                className="rounded-full bg-navy px-2.5 py-1 text-[10.5px] font-bold text-white"
              >
                <BookOpen className="inline h-3 w-3" /> {t("exam.lesson")}
              </Link>
            )}
            {linkedVault && (
              <Link
                href={vaultHref(linkedVault.id)}
                className="rounded-full border border-slate-200 px-2.5 py-1 text-[10.5px] font-bold text-navy dark:border-slate-700 dark:text-slate-100"
              >
                <BookMarked className="inline h-3 w-3" /> {t("exam.vault")}
              </Link>
            )}
            {linkedLesson && (
              <Link
                href={flashcardsHref(linkedLesson.slug)}
                className="rounded-full border border-slate-200 px-2.5 py-1 text-[10.5px] font-bold text-navy dark:border-slate-700 dark:text-slate-100"
              >
                <Layers className="inline h-3 w-3" /> {t("exam.cards")}
              </Link>
            )}
            <Link
              href={chatHref({
                subject: exam.subject,
                lessonSlug: linkedLesson?.slug,
                lessonTitle: examTitle,
                context: examContext,
              })}
              className="rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[10.5px] font-bold text-orange-dark dark:bg-orange-950/40"
            >
              <Sparkles className="inline h-3 w-3" /> {t("ai.ask")}
            </Link>
          </div>
        </section>

        <div className="space-y-3">
          {exam.questions.map((q, i) => {
            const mark = marks[i];
            const earned = mark === "correct" ? q.points : 0;
            return (
              <article key={i} className="card p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-bold text-orange-dark">
                    {t("exam.question")} {i + 1} · {q.points}{" "}
                    {t("exam.points")}
                  </p>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10.5px] font-bold",
                      mark === "correct"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                        : "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                    )}
                  >
                    {mark === "correct" ? `+${earned}` : `0/${q.points}`}
                  </span>
                </div>
                <p className="mb-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {t("exam.yourAnswer")} : {" "}
                  {mark === "correct" ? "✓" : mark === "wrong" ? "✗" : "—"}
                </p>
                <div dir={solutionRtl(q) ? "rtl" : "auto"}>
                  <MathText breaks>{solutionText(q)}</MathText>
                </div>
                {mark !== "correct" && (
                  <Link
                    href={chatHref({
                      subject: exam.subject,
                      lessonSlug: linkedLesson?.slug,
                      lessonTitle: examTitle,
                      context: `${questionText(q)} ${solutionText(q)}`.slice(0, 1200),
                      question: questionText(q),
                    })}
                    className="mt-2 inline-flex items-center gap-1 rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[10.5px] font-bold text-orange-dark dark:bg-orange-950/40"
                  >
                    <Sparkles className="h-3 w-3" /> {t("ai.ask")}
                  </Link>
                )}
              </article>
            );
          })}
        </div>
        <button
          onClick={() => {
            const items = exam.questions
              .map((q, i) => ({ q, i }))
              .filter(({ i }) => marks[i] !== "correct")
              .map(({ q, i }) => ({
                examId: exam.id,
                subject: exam.subject,
                questionIndex: i,
                prompt: q.prompt,
                solution: q.solution,
                date: new Date().toISOString().slice(0, 10),
              }));
            addMistakes(items);
          }}
          className="btn-ghost w-full"
        >
          {t("mistakes.add") ?? "Ajouter les questions ratées au Carnet d'erreurs"}
        </button>
      </div>
    );
  }

  return (
    <div className="fade-up space-y-3">
      <div
        className={cn(
          "sticky z-20 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 shadow-card",
"top-[92px]"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <div
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-base font-black",
              remaining < 60 ? "bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400" : "bg-navy text-white"
            )}
          >
            <Timer className="h-4 w-4" />
            {mmss(remaining)}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setPaused((p) => !p)}
              disabled={timeUp}
              className="grid h-9 w-9 place-items-center rounded-xl bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100 disabled:opacity-40"
              aria-label={paused ? t("exam.resume") : t("exam.pause")}
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button onClick={finish} className="btn-navy px-3 py-2 text-xs">
              {t("exam.finish")}
            </button>
          </div>
        </div>
        <div className="mt-1 flex items-center justify-center gap-1.5">
          <p className="text-center text-[10px] font-semibold text-slate-400 dark:text-slate-500">
            {t("exam.timeLeft")} · {paused ? t("exam.pause") : t("exam.total")} ·{" "}
            {score}/{exam.totalPoints}
          </p>
          {syncBadge}
        </div>
      </div>

      {timeUp && (
        <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 px-3.5 py-2.5 text-xs font-bold text-rose-700 dark:text-rose-300">
          ⏰ {t("exam.alert")}
        </div>
      )}

      {!timeUp && remaining > 0 && remaining <= 300 && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 px-3.5 py-2.5 text-xs font-bold text-amber-700 dark:text-amber-300">
          ⚠️ {t("exam.timeLeft")} : {mmss(remaining)}
        </div>
      )}

      {exam.questions.map((q, i) => (
        <article key={i} className="card p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wide text-orange">
              {t("exam.question")} {i + 1}
            </span>
            <span className="chip bg-orange-soft dark:bg-orange-950/40 text-orange-dark">
              {q.points} {t("exam.points")}
            </span>
          </div>

          <div dir={questionRtl(q) ? "rtl" : "auto"}>
            <MathText breaks>{questionText(q)}</MathText>
          </div>
          {arabicContent && q.optionsAr && q.optionsAr.length > 0 && (
            <ul dir="rtl" className="mt-2 list-disc space-y-1 ps-5 text-[14px] text-slate-700 dark:text-slate-200">
              {q.optionsAr.map((opt, k) => (
                <li key={k}>{opt}</li>
              ))}
            </ul>
          )}

          <button
            onClick={() => setRevealed((r) => ({ ...r, [i]: !r[i] }))}
            className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-[11.5px] font-bold text-slate-600 dark:text-slate-300"
          >
            {revealed[i] ? (
              <>
                <EyeOff className="h-3.5 w-3.5" /> {t("exam.hideSolution")}
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" /> {t("exam.solution")}
              </>
            )}
          </button>

          {revealed[i] && (
            <div className="fade-up mt-3 space-y-3">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-3">
                <div dir={solutionRtl(q) ? "rtl" : "auto"}>
                  <MathText breaks>{solutionText(q)}</MathText>
                </div>
              </div>
              <Link
                href={chatHref({
                  subject: exam.subject,
                  lessonSlug: linkedLesson?.slug,
                  lessonTitle: examTitle,
                  context: `${questionText(q)} ${solutionText(q)}`.slice(0, 1200),
                  question: questionText(q),
                })}
                className="inline-flex items-center gap-1 rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[10.5px] font-bold text-orange-dark dark:bg-orange-950/40"
              >
                <Sparkles className="h-3 w-3" /> {t("ai.ask")}
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setMarks((m) => ({ ...m, [i]: "correct" }))}
                  className={cn(
                    "flex items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11.5px] font-bold",
                    marks[i] === "correct"
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300"
                  )}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> +{q.points}
                </button>
                <button
                  onClick={() => setMarks((m) => ({ ...m, [i]: "wrong" }))}
                  className={cn(
                    "flex items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[11.5px] font-bold",
                    marks[i] === "wrong"
                      ? "border-rose-400 dark:border-rose-600 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                  )}
                >
                  <XCircle className="h-3.5 w-3.5" /> 0
                </button>
              </div>
            </div>
          )}
        </article>
      ))}

      <button onClick={finish} className="btn-primary w-full">
        {t("exam.finish")}
      </button>

      <ReferenceDrawer />
    </div>
  );
}
