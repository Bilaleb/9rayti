"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { useApp } from "@/lib/store";
import {
  SUBJECTS,
  contentLangFor,
  findLesson,
  getLocalizedLesson,
  pickFor,
} from "@/lib/content";
import {
  WEAK_EVENT,
  buildWeakSession,
  rankWeakChapters,
  recordWeakAnswer,
  type WeakQuestion,
} from "@/lib/weak-chapters";
import { WRONG_EVENT, gradeWrong } from "@/lib/wrongAnswers";
import MathText from "@/components/MathText";
import ProgressBar from "@/components/ProgressBar";
import { cn } from "@/lib/utils";
import type { SubjectId } from "@/lib/types";
import { fixHref } from "@/lib/fix-weak-spot";

function fmtDate(value: string, lang: "fr" | "ar"): string {
  if (!value) return "—";
  try {
    const d = new Date(value.length === 10 ? `${value}T00:00:00` : value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString(lang === "ar" ? "ar-MA" : "fr-FR", {
      day: "numeric",
      month: "short",
    });
  } catch {
    return value;
  }
}

const SOURCE_KEY: Record<WeakQuestion["source"], string> = {
  vault: "weak.vaultTag",
  checkpoint: "weak.checkpointTag",
  flashcard: "weak.flashcardTag",
  exercise: "weak.exerciseTag",
};

export default function WeakTrainingPage() {
  const { state, t, ready } = useApp();
  const [tick, setTick] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | "all">("all");
  const [chapterSlug, setChapterSlug] = useState<string | null>(null);
  const [session, setSession] = useState<WeakQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [graded, setGraded] = useState<"correct" | "wrong" | null>(null);
  const [streak, setStreak] = useState(0);
  const [masteredItem, setMasteredItem] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const chapter = params.get("chapter");
    const subject = params.get("subject");
    if (chapter) setChapterSlug(chapter);
    if (subject && SUBJECTS.some((s) => s.id === subject)) {
      setSubjectFilter(subject as SubjectId);
    }
    setHydrated(true);
    const bump = () => setTick((v) => v + 1);
    window.addEventListener(WEAK_EVENT, bump);
    window.addEventListener(WRONG_EVENT, bump);
    window.addEventListener("storage", bump);
    return () => {
      window.removeEventListener(WEAK_EVENT, bump);
      window.removeEventListener(WRONG_EVENT, bump);
      window.removeEventListener("storage", bump);
    };
  }, []);

  const allGroups = useMemo(
    () => rankWeakChapters(state, state.profile),
    // tick refreshes after localStorage updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, tick]
  );
  const visibleGroups = useMemo(
    () =>
      subjectFilter === "all"
        ? allGroups
        : allGroups.filter((g) => g.subject === subjectFilter),
    [allGroups, subjectFilter]
  );
  const activeGroup = chapterSlug
    ? allGroups.find((g) => g.lessonSlug === chapterSlug) ?? null
    : null;

  function startChapter(slug: string) {
    const group = allGroups.find((g) => g.lessonSlug === slug);
    if (!group) return;
    setChapterSlug(slug);
    setSession(buildWeakSession(group, state));
    setIdx(0);
    setPicked(null);
    setRevealed(false);
    setGraded(null);
    setStreak(0);
    setMasteredItem(false);
    setScore(0);
    setFinished(false);
  }

  // Deep link /weak-training?chapter=... starts the session automatically.
  useEffect(() => {
    if (!hydrated || !chapterSlug || session.length > 0 || finished) return;
    const group = allGroups.find((g) => g.lessonSlug === chapterSlug);
    if (!group) return;
    const items = buildWeakSession(group, state);
    if (items.length > 0) {
      setSession(items);
      setIdx(0);
      setPicked(null);
      setRevealed(false);
      setGraded(null);
      setStreak(0);
      setMasteredItem(false);
      setScore(0);
    }
    // Only run when the chapter or group list changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, chapterSlug, allGroups, finished]);

  if (!ready) return null;

  const subjectIds = Array.from(new Set(allGroups.map((g) => g.subject)));
  const current = session[idx];
  const isMcq = !!current?.options && current.options.length > 1;
  const inSession = !!chapterSlug && session.length > 0 && !finished;

  function grade(correct: boolean, choice?: string) {
    if (!current || graded) return;
    if (choice !== undefined) setPicked(choice);
    setGraded(correct ? "correct" : "wrong");
    if (correct) setScore((s) => s + 1);
    const res = recordWeakAnswer(current.key, correct);
    setStreak(res.streak);
    setMasteredItem(res.mastered);
    if (current.wrongId) {
      try {
        gradeWrong(current.wrongId, correct);
      } catch {
        /* ignore storage errors */
      }
    }
    setTick((v) => v + 1);
  }

  function next() {
    if (idx + 1 >= session.length) {
      setFinished(true);
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    setRevealed(false);
    setGraded(null);
    setStreak(0);
    setMasteredItem(false);
  }

  function backToList() {
    setChapterSlug(null);
    setSession([]);
    setIdx(0);
    setFinished(false);
    setGraded(null);
    setPicked(null);
    setRevealed(false);
  }

  function subjectName(subjectId: SubjectId, lessonSlug?: string): string {
    const subj = SUBJECTS.find((s) => s.id === subjectId) ?? SUBJECTS[0];
    const lesson = lessonSlug ? findLesson(lessonSlug) : undefined;
    const lang = lesson
      ? getLocalizedLesson(lesson, {
          uiLang: state.lang,
          arabicOption: state.profile?.arabicOption,
          track: state.profile?.track,
        }).contentLang
      : contentLangFor(state.lang, state.profile);
    return pickFor(subj.id, subj.name, lang, state.profile?.track);
  }

  const commonMistakeText = current
    ? current.userAnswer && current.userAnswer !== "—" && current.userAnswer !== "✗"
      ? `${t("weak.yourAnswer")} : ${current.userAnswer}`
      : current.commonMistake
        ? current.commonMistake
        : picked
          ? `${t("weak.yourAnswer")} : ${picked}`
          : `${t("weak.correctAnswer")} : ${current.correctAnswer}`
    : "";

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
          <Target className="h-5 w-5 text-orange" /> {t("weak.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("weak.sub")}</p>
      </header>

      {inSession && current ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={backToList}
              className="btn-ghost min-h-[44px] px-3 text-[11.5px]"
            >
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("weak.backChapters")}
            </button>
            <span className="chip bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
              {t("weak.questionOf")
                .replace("{i}", String(idx + 1))
                .replace("{n}", String(session.length))}
            </span>
          </div>

          <ProgressBar value={((idx + (graded ? 1 : 0)) / session.length) * 100} />

          <section className="card p-4">
            <div className="mb-2 flex flex-wrap items-center gap-1.5 text-[10.5px] font-bold">
              <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {SUBJECTS.find((s) => s.id === current.subject)?.emoji}{" "}
                {subjectName(current.subject, current.lessonSlug)}
              </span>
              <span className="rounded-full bg-orange-soft px-2 py-0.5 text-orange-dark dark:bg-orange-950/40 dark:text-orange">
                {t(SOURCE_KEY[current.source])}
              </span>
              {current.wrongId && (
                <span className="rounded-full bg-rose-50 px-2 py-0.5 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
                  {t("weak.requeued")}
                </span>
              )}
              {masteredItem && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  ★ {t("weak.masterBadge")}
                </span>
              )}
            </div>

            <div dir={current.lang === "ar" ? "rtl" : "ltr"} className="font-medium text-navy dark:text-slate-100">
              <MathText>{current.prompt}</MathText>
            </div>

            {current.hint && (
              <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50/80 p-2.5 text-[12px] text-amber-900 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-200">
                <span className="font-black">💡 {t("weak.hint")} : </span>
                <MathText className="inline text-[12px]">{current.hint}</MathText>
              </div>
            )}

            {isMcq ? (
              <div className="mt-3 space-y-2" dir={current.lang === "ar" ? "rtl" : "ltr"}>
                {current.options!.map((opt, i) => {
                  const isPicked = picked === opt;
                  const isRight = opt === current.correctAnswer;
                  const tone =
                    graded === null
                      ? "border-slate-200 bg-white text-navy hover:border-orange dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      : isRight
                        ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200"
                        : isPicked
                          ? "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
                          : "border-slate-200 bg-white text-slate-400 opacity-70 dark:border-slate-700 dark:bg-slate-800";
                  return (
                    <button
                      key={`${opt}-${i}`}
                      type="button"
                      disabled={graded !== null}
                      onClick={() => grade(opt === current.correctAnswer, opt)}
                      className={cn(
                        "flex min-h-[44px] w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-start text-sm",
                        tone
                      )}
                    >
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <MathText className="text-inherit text-[13px]">{opt}</MathText>
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-3 space-y-2">
                {!revealed && graded === null && (
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    className="btn-ghost min-h-[44px] w-full text-xs"
                  >
                    <BookOpen className="h-4 w-4" /> {t("weak.showAnswer")}
                  </button>
                )}
                {revealed && graded === null && (
                  <>
                    <div
                      dir={current.lang === "ar" ? "rtl" : "ltr"}
                      className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-900 dark:bg-emerald-950/30"
                    >
                      <p className="mb-1 text-[10.5px] font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                        {t("weak.correctAnswer")}
                      </p>
                      <MathText className="text-[13px]">{current.correctAnswer}</MathText>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => grade(true)}
                        className="btn min-h-[44px] bg-emerald-500 text-xs text-white"
                      >
                        <CheckCircle2 className="h-4 w-4" /> {t("weak.gradeCorrect")}
                      </button>
                      <button
                        type="button"
                        onClick={() => grade(false)}
                        className="btn-ghost min-h-[44px] text-xs"
                      >
                        <XCircle className="h-4 w-4" /> {t("weak.gradeWrong")}
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {graded !== null && (
              <div className="mt-3 space-y-2">
                <p
                  className={cn(
                    "flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-bold",
                    graded === "correct"
                      ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                      : "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                  )}
                >
                  {graded === "correct" ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 shrink-0" /> {t("weak.correct")}
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 shrink-0" /> {t("weak.wrong")}
                    </>
                  )}
                  <span className="ms-auto text-[10.5px] font-black">
                    {t("weak.streak").replace("{n}", String(streak))}
                  </span>
                </p>
                {masteredItem && (
                  <p className="rounded-xl bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                    ★ {t("weak.twoInRow")}
                  </p>
                )}
                <div
                  dir={current.lang === "ar" ? "rtl" : "ltr"}
                  className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900 dark:bg-rose-950/20"
                >
                  <p className="mb-1 text-[10.5px] font-black uppercase tracking-wide text-rose-700 dark:text-rose-300">
                    ⚠ {t("weak.commonMistake")}
                  </p>
                  <MathText className="text-[12.5px]">{commonMistakeText}</MathText>
                </div>
                <div
                  dir={current.lang === "ar" ? "rtl" : "ltr"}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900"
                >
                  <p className="mb-1 text-[10.5px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    {t("weak.explanation")}
                  </p>
                  <MathText className="text-[12.5px]">
                    {current.explanation || current.correctAnswer}
                  </MathText>
                </div>
                {graded === "wrong" && (
                  <Link
                    href={fixHref({
                      lessonSlug: current.lessonSlug,
                      subject: current.subject,
                      questionText: current.prompt,
                      correctAnswer: current.correctAnswer,
                      userAnswer: picked ?? current.userAnswer,
                      options: current.options,
                      explanation: current.explanation,
                      questionId: current.wrongId,
                      weakKey: current.key,
                    })}
                    className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-orange px-3 text-xs font-bold text-white active:scale-[0.98] dark:text-navy"
                  >
                    <Target className="h-4 w-4 shrink-0" /> {t("fix.cta")}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={next}
                  className="btn-primary min-h-[44px] w-full text-sm"
                >
                  {idx + 1 >= session.length ? t("weak.finish") : t("weak.next")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            )}
          </section>

          <div className="flex flex-wrap gap-2">
            <Link
              href={`/lessons/${encodeURIComponent(current.lessonSlug)}`}
              className="btn-ghost min-h-[44px] flex-1 text-xs"
            >
              <BookOpen className="h-4 w-4" /> {t("weak.openLesson")}
            </Link>
            <Link
              href={`/flashcards?lesson=${encodeURIComponent(current.lessonSlug)}`}
              className="btn-ghost min-h-[44px] flex-1 text-xs"
            >
              <Layers className="h-4 w-4" /> {t("weak.goFlashcards")}
            </Link>
          </div>
        </>
      ) : finished && activeGroup ? (
        <section className="card p-6 text-center">
          <p className="text-3xl">{score === session.length ? "🏆" : "💪"}</p>
          <p className="mt-2 text-base font-extrabold text-navy dark:text-slate-100">
            {t("weak.sessionDone")}
          </p>
          <p className="mt-1 text-3xl font-black text-navy dark:text-slate-100">
            {score}
            <span className="text-lg text-slate-400">/{session.length}</span>
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("weak.score")}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => startChapter(activeGroup.lessonSlug)}
              className="btn-ghost min-h-[44px] flex-1 text-xs"
            >
              <RotateCcw className="h-4 w-4" /> {t("weak.tryAgain")}
            </button>
            <button
              type="button"
              onClick={backToList}
              className="btn-primary min-h-[44px] flex-1 text-xs"
            >
              {t("weak.backChapters")}
            </button>
          </div>
        </section>
      ) : (
        <>
          {subjectIds.length > 1 && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t("weak.subjectFilter")}>
              <button
                type="button"
                onClick={() => setSubjectFilter("all")}
                aria-pressed={subjectFilter === "all"}
                className={cn(
                  "min-h-[44px] rounded-full px-3 text-[11px] font-bold",
                  subjectFilter === "all"
                    ? "bg-navy text-white"
                    : "bg-slate-100 text-navy dark:bg-slate-800 dark:text-slate-100"
                )}
              >
                {t("weak.allSubjects")}
              </button>
              {subjectIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSubjectFilter(id)}
                  aria-pressed={subjectFilter === id}
                  className={cn(
                    "min-h-[44px] rounded-full px-3 text-[11px] font-bold",
                    subjectFilter === id
                      ? "bg-navy text-white"
                      : "bg-slate-100 text-navy dark:bg-slate-800 dark:text-slate-100"
                  )}
                >
                  {subjectName(id)}
                </button>
              ))}
            </div>
          )}

          {visibleGroups.length === 0 ? (
            <section className="card p-6 text-center">
              <p className="text-3xl">🎯</p>
              <p className="mt-2 text-sm font-extrabold text-navy dark:text-slate-100">
                {t("weak.emptyTitle")}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t("weak.emptySub")}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Link href="/checkpoint" className="btn-primary min-h-[44px] text-xs">
                  {t("weak.goCheckpoint")}
                </Link>
                <Link href="/flashcards" className="btn-ghost min-h-[44px] text-xs">
                  <Layers className="h-4 w-4" /> {t("weak.goFlashcards")}
                </Link>
              </div>
            </section>
          ) : (
            <div className="space-y-3">
              <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t("weak.chapters")}
              </h2>
              {visibleGroups.map((group) => {
                const allMastered =
                  group.questions.length > 0 &&
                  group.masteredCount >= group.questions.length;
                return (
                  <article key={group.key} className="card p-4">
                    <div className="flex items-start gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-soft text-lg dark:bg-orange-950/40">
                        {group.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
                            {group.subjectTitle}
                          </span>
                          <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-black text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
                            {t("weak.mistakesCount").replace("{n}", String(group.mistakeCount))}
                          </span>
                          {allMastered && (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                              ★ {t("weak.mastered")}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 text-sm font-extrabold text-navy dark:text-slate-100">
                          {group.title}
                        </h3>
                        <p className="mt-0.5 text-[10.5px] text-slate-400 dark:text-slate-500">
                          {t("weak.lastMistake")} · {fmtDate(group.recentAt, state.lang)}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
                        {t("weak.remaining").replace(
                          "{n}",
                          String(Math.max(0, group.questions.length - group.masteredCount))
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => startChapter(group.lessonSlug)}
                        className="btn-primary min-h-[44px] px-3 text-[11.5px]"
                      >
                        <Sparkles className="h-3.5 w-3.5" /> {t("weak.startTraining")}
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
