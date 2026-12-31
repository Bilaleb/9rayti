"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookMarked,
  BookOpenCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  Flag,
  FlaskConical,
  Layers,
  MoreHorizontal,
  Printer,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from "lucide-react";
import GuidedLessonMode from "./GuidedLessonMode";
import { buildGuidedSteps, getCompletedSteps } from "@/lib/guided-steps";
import { LABS_EVENT, isTpValidated, labForLesson, labTitle } from "@/lib/labs";
import { ensureRecallSchedules } from "@/lib/recall";
import { fmt } from "@/lib/utils";
import { isBookmarked, toggleBookmark, getNote, setNote } from "@/lib/bookmarks";
import { useApp } from "@/lib/store";
import {
  saveLessonOffline,
  isLessonOffline,
  removeLessonOffline,
  getLessonOffline,
} from "@/lib/offlineDb";
import {
  getSubject,
  getLocalizedLesson,
  isArabicSubject,
  isEnglishSubject,
  lessonAllowedForProfile,
  lessonQuiz,
  SUBJECTS,
  pickFor,
} from "@/lib/content";
import type { Lesson, Question } from "@/lib/types";
import MathText from "./MathText";
import Quiz from "./Quiz";
import VerifiedBadge from "./VerifiedBadge";
import ProgressBar from "./ProgressBar";
import { ProgressRing } from "./Skeleton";
import { moduleLabel } from "@/lib/content/curriculum";
import {
  chatHref,
  flashcardsHref,
  lessonQuizHref,
  vaultCardsForLesson,
  vaultHref,
} from "@/lib/linking";
import ReviewRecommendation from "./ReviewRecommendation";
import ReferenceDrawer from "./ReferenceDrawer";
import LessonVideos from "./LessonVideos";
import LessonGraphs from "./FunctionGraph";
import LessonDiagram from "./LessonDiagram";
import SimulationLab from "./SimulationLab";
import LessonExercises from "./LessonExercises";
import FicheQuickQuiz from "./FicheQuickQuiz";
import { TrapCards } from "./TrapCards";
import { cn } from "@/lib/utils";
import { reportHref } from "@/lib/report";

// A lesson counts as validated from 60 % of its quiz (3/5 for the usual quiz).
function passMark(total: number) {
  return Math.ceil(total * 0.6);
}

export default function LessonReader({ lesson: lessonProp }: { lesson: Lesson }) {
  const { state, t, saveQuiz, completeLesson, isOnline, ready } = useApp();
  const [lesson, setLesson] = useState<Lesson>(lessonProp);
  const [step, setStep] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [quizResult, setQuizResult] = useState<{
    score: number;
    total: number;
  } | null>(null);
  const [bookmarked, setBookmarked] = useState(false);
  const [note, setNoteText] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  const [fullView, setFullView] = useState(false);
  const [guidedMode, setGuidedMode] = useState(true);
  const [guidedDone, setGuidedDone] = useState(0);
  const [savedOffline, setSavedOffline] = useState(false);
  const [tpValidated, setTpValidated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const linkedTp = labForLesson(lesson);
  // Strict PC vs SVT gate, computed before any effect so a blocked lesson
  // never starts work (or renders) on a direct URL. Bac Libre uses the
  // same track rule. Hooks below are skipped when blocked.
  const _profile = state.profile;
  // Same programme rule as the lesson list (level, track, Lettres set,
  // off-programme 1BAC lessons), so a direct URL cannot open a hidden
  // lesson. Bac Libre uses the shared libre rule too.
  const _trackAllowed = !ready || lessonAllowedForProfile(lesson, _profile);
  const _loc = getLocalizedLesson(lesson, {
    uiLang: state.lang,
    arabicOption: _profile?.arabicOption,
    track: _profile?.track,
  });
  const contentLang = _loc.contentLang;
  const useArabicChunk =
    contentLang === "ar" &&
    !["eco", "gestion", "si"].includes(lesson.subject) &&
    !(lesson.subject === "math" && lesson.tracks.includes("sm") && !lesson.tracks.includes("pc"));
  useEffect(() => {
    try {
      setBannerDismissed(localStorage.getItem("9rayti:lessonLoginBanner") === "1");
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);
  useEffect(() => {
    if (!_trackAllowed) return;
    setBookmarked(isBookmarked(lesson.slug));
    setNoteText(getNote(lesson.slug));
    isLessonOffline(lesson.slug).then(setSavedOffline).catch(() => {});
    const offline = typeof navigator === "undefined" || !navigator.onLine;
    if (offline) {
      getLessonOffline(lesson.slug)
        .then((copy) => {
          if (copy) setLesson(copy as Lesson);
        })
        .catch(() => {});
    }
  }, [lesson.slug, isOnline]);
  // Must stay above the early returns below: hooks must run in the same
  // order on every render, or React throws when `ready` flips to true.
  useEffect(() => {
    if (!_trackAllowed) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("quiz") === "1") setStep(lesson.chunks.length);
  }, [lesson.slug, lesson.chunks.length]);
  useEffect(() => {
    if (!_trackAllowed) return;
    const refresh = () => setGuidedDone(getCompletedSteps(lesson.slug).length);
    refresh();
    window.addEventListener("9rayti:guided-changed", refresh);
    return () => window.removeEventListener("9rayti:guided-changed", refresh);
  }, [lesson.slug, _trackAllowed]);
  useEffect(() => {
    if (!_trackAllowed) return;
    const refresh = () => setTpValidated(linkedTp ? isTpValidated(linkedTp) : false);
    refresh();
    window.addEventListener(LABS_EVENT, refresh);
    return () => window.removeEventListener(LABS_EVENT, refresh);
  }, [linkedTp, _trackAllowed]);
  const guidedSteps = useMemo(
    () =>
      buildGuidedSteps(lesson, {
        contentLang: _loc.contentLang,
        arabicOption: _profile?.arabicOption,
        track: _profile?.track,
      }),
    [lesson, _loc.contentLang, _profile?.arabicOption, _profile?.track]
  );
  const passed = quizResult ? quizResult.score >= passMark(quizResult.total) : false;
  const quizPct = quizResult
    ? Math.round((quizResult.score / Math.max(1, quizResult.total)) * 100)
    : 0;

  const subject = getSubject(lesson.subject);
  const profile = state.profile;
  if (!ready) return null;
  const trackAllowed = _trackAllowed;
  if (!trackAllowed) {
    return (
      <div className="fade-up space-y-4">
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          <p className="font-bold text-navy dark:text-slate-100">{t("lessons.empty")}</p>
          <Link href="/lessons" className="btn-primary mt-3 inline-flex">
            {t("nav.lessons")}
          </Link>
        </div>
      </div>
    );
  }
  const ficheText = lesson.fiche
    ? pickFor(lesson.subject, lesson.fiche, contentLang, state.profile?.track)
    : "";
  const vaultCard = vaultCardsForLesson(lesson)[0] ?? null;
  const lessonTitleText = pickFor(lesson.subject, lesson.title, contentLang, state.profile?.track);
  const aiContext = `${lessonTitleText}. ${pickFor(
    lesson.subject,
    lesson.summary,
    contentLang,
    state.profile?.track
  )} ${ficheText}`.slice(0, 1200);
  const reviewItems =
    quizResult && !passed
      ? [
          {
            subject: lesson.subject,
            lessonSlug: lesson.slug,
            lessonTitle: lessonTitleText,
            vaultId: vaultCard?.id ?? null,
            reason: "quiz" as const,
            score: quizResult.score,
            total: quizResult.total,
          },
        ]
      : [];

  const isArabicScience =
    useArabicChunk && (["math", "pc", "svt"] as string[]).includes(lesson.subject);
  const showFicheBody =
    !isArabicScience || /[\u0600-\u06FF]/.test(ficheText);
  const totalSteps = lesson.chunks.length + 1;
  const isQuizStep = step === lesson.chunks.length;
  const chunk = lesson.chunks[step];

  return (
    <>
    <div className="fade-up space-y-4 lesson-screen">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/lessons"
          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
        </Link>
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={t("lessons.actions")}
            aria-expanded={menuOpen}
            className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100 active:scale-95"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
          {menuOpen && (
            <div className="absolute end-0 top-12 z-50 w-60 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-1.5 shadow-xl">
              <button
                type="button"
                onClick={() => setBookmarked(toggleBookmark(lesson.slug))}
                className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-xs font-bold text-navy dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700/60"
              >
                {bookmarked ? (
                  <BookmarkCheck className="h-4 w-4 text-orange" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
                {bookmarked ? t("lessons.bookmarked") : t("lessons.bookmark")}
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    if (savedOffline) {
                      await removeLessonOffline(lesson.slug);
                      setSavedOffline(false);
                    } else {
                      await saveLessonOffline(lesson);
                      setSavedOffline(true);
                    }
                  } catch {
                    /* ignore */
                  }
                  setMenuOpen(false);
                }}
                className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-xs font-bold text-navy dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700/60"
              >
                <span
                  className={cn(
                    "grid h-4 w-4 place-items-center rounded text-[10px]",
                    savedOffline
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                      : "text-navy dark:text-slate-100"
                  )}
                >
                  {savedOffline ? "✓" : "⬇"}
                </span>
                {savedOffline ? t("lessons.removeOffline") : t("lessons.saveOffline")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  window.print();
                }}
                className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-xs font-bold text-navy dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700/60"
              >
                <Printer className="h-4 w-4" /> {t("lessons.printPdf")}
              </button>
              <Link
                href={reportHref({
                  from: "lesson",
                  title: lessonTitleText,
                  subject: lesson.subject,
                })}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-xs font-bold text-navy dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700/60"
              >
                <Flag className="h-4 w-4" /> {t("report.lessonLink")}
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="chip bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {subject.emoji} {pickFor(subject.id, subject.name, contentLang, state.profile?.track)}
          </span>
          {lesson.module && (
            <span className="chip bg-orange-soft dark:bg-orange-950/40 text-orange-dark">
              {t("lessons.module")} · {moduleLabel(lesson.module, contentLang)}
            </span>
          )}
        </div>
        <h1 className="text-xl font-extrabold leading-tight text-navy dark:text-slate-100">
          {pickFor(lesson.subject, lesson.title, contentLang, state.profile?.track)}
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {pickFor(lesson.subject, lesson.summary, contentLang, state.profile?.track)}
        </p>
        <p className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <Clock className="h-3 w-3" /> {lesson.minutes} {t("lessons.minutes")} ·{" "}
          {guidedMode
            ? fmt(t("guided.progress"), {
                i: Math.min(guidedSteps.length, guidedDone + 1),
                n: guidedSteps.length,
                pct: Math.round(
                  (Math.min(guidedSteps.length, guidedDone + 1) / Math.max(1, guidedSteps.length)) * 100
                ),
              })
            : `${step + 1}/${totalSteps}`}
        </p>
        <ProgressBar
          value={
            guidedMode
              ? (Math.min(guidedSteps.length, guidedDone + 1) / Math.max(1, guidedSteps.length)) * 100
              : ((step + (answered || isQuizStep ? 1 : 0)) / totalSteps) * 100
          }
          className="mt-1"
        />
      </div>

      <TrapCards lessonId={lesson.slug} compact />

      {!bannerDismissed && (
        <div className="flex items-center gap-2 rounded-xl border border-orange/20 bg-orange-soft/60 px-3 py-1.5 text-[11px] leading-snug text-slate-600 dark:text-slate-300">
          <p className="min-w-0 flex-1">
            <Link href="/login" className="font-bold text-orange-dark">
              {t("lessons.signIn")}
            </Link>{" "}
            {t("lessons.progressSave")}
          </p>
          <button
            type="button"
            onClick={() => {
              setBannerDismissed(true);
              try {
                localStorage.setItem("9rayti:lessonLoginBanner", "1");
              } catch {
                /* ignore */
              }
            }}
            aria-label={t("common.close")}
            className="grid h-11 w-11 shrink-0 -my-2 place-items-center rounded-full text-slate-500 hover:bg-orange-soft dark:text-slate-400"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          aria-pressed={guidedMode}
          onClick={() => {
            setGuidedMode(true);
            setFullView(false);
          }}
          className={cn(
            "min-h-[44px] text-xs",
            guidedMode ? "btn-primary" : "btn-ghost"
          )}
        >
          <BookOpenCheck className="h-3.5 w-3.5" /> {t("guided.toggle")}
        </button>
        <button
          type="button"
          aria-pressed={!guidedMode}
          onClick={() => {
            setGuidedMode(false);
            setFullView(false);
          }}
          className={cn(
            "min-h-[44px] text-xs",
            !guidedMode ? "btn-primary" : "btn-ghost"
          )}
        >
          <FileText className="h-3.5 w-3.5" /> {t("lessons.fullView")}
        </button>
      </div>

      <div className={`grid gap-2.5 ${["math", "pc", "svt"].includes(lesson.subject) ? "grid-cols-2" : "grid-cols-1"}`}>
        {["math", "pc", "svt"].includes(lesson.subject) && (
          <Link
            href={`/formulas?lesson=${encodeURIComponent(lesson.slug)}`}
            className="btn-ghost min-h-[44px] px-2 py-1.5 text-[11px] leading-tight"
          >
            <span className="text-orange">Σ</span> {t("flag.formulas.lessonQuick")}
          </Link>
        )}
        <Link
          href={`/focus?lesson=${encodeURIComponent(lesson.slug)}`}
          className="btn-ghost min-h-[44px] px-2 py-1.5 text-[11px] leading-tight"
        >
          <Clock className="h-3.5 w-3.5 text-orange" /> {t("flag.focus.title")}
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <a href="#exercices" className="btn-ghost min-h-[44px] px-2 py-1.5 text-[11px] leading-tight">
          <FileText className="h-3.5 w-3.5 text-orange" />{" "}
          {contentLang === "ar" ? "تمارين" : "Exercices"}
        </a>
        <Link
          href={flashcardsHref(lesson.slug)}
          className="btn-ghost min-h-[44px] px-2 py-1.5 text-[11px] leading-tight"
        >
          <Layers className="h-3.5 w-3.5 text-orange" /> {t("lessons.flashcards")}
        </Link>
        <Link
          href={vaultCard ? vaultHref(vaultCard.id) : "/vault"}
          className="btn-ghost min-h-[44px] px-2 py-1.5 text-[11px] leading-tight"
        >
          <BookMarked className="h-3.5 w-3.5 text-orange" /> {t("lessons.viewVault")}
        </Link>
      </div>

      {!guidedMode && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setFullView((v) => !v)}
            className="btn-ghost min-h-[40px] px-3 text-[11px]"
          >
            <FileText className="h-3 w-3" />{" "}
            {fullView ? t("lessons.stepByStep") : t("lessons.fullView")}
          </button>
        </div>
      )}

      {guidedMode ? (
        <GuidedLessonMode
          steps={guidedSteps}
          lessonSlug={lesson.slug}
          lessonTitle={lessonTitleText}
          mastered={state.completed.includes(lesson.slug)}
          onGoExercises={() => {
            document.getElementById("exercices")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          onMastered={() => {
            completeLesson(lesson.slug);
            try {
              ensureRecallSchedules(
                {
                  ...state,
                  completed: state.completed.includes(lesson.slug)
                    ? state.completed
                    : [...state.completed, lesson.slug],
                },
                state.profile
              );
            } catch {
              /* recall schedule is best-effort */
            }
          }}
          onExitGuided={() => setGuidedMode(false)}
        />
      ) : fullView ? (
        <>
          {lesson.chunks.map((c, i) => (
            <article key={i} className="card p-4">
              <p className="text-[11px] font-black uppercase tracking-wide text-orange">
                {i + 1} / {lesson.chunks.length}
              </p>
              <h2 className="mb-2 mt-0.5 text-base font-extrabold text-navy dark:text-slate-100">
                {useArabicChunk && c.ar ? c.ar.title : c.title}
              </h2>
              <MathText>{useArabicChunk && c.ar ? c.ar.body : c.body}</MathText>
            </article>
          ))}

          <section className="card p-4" id="fiche">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <h2 className="text-base font-extrabold text-navy dark:text-slate-100">
                {t("lessons.fiche")}
              </h2>
              {lesson.verified && (
                <VerifiedBadge lang={state.lang} sourceLabel={lesson.sourceLabel} />
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print ms-auto inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-[11px] font-bold text-navy dark:border-slate-700 dark:text-slate-100"
              >
                <Printer className="h-4 w-4" /> {t("print.button")}
              </button>
            </div>
            <p className="mb-2 text-sm text-slate-500 dark:text-slate-400">
              {pickFor(lesson.subject, lesson.summary, contentLang, state.profile?.track)}
            </p>
            {lesson.fiche && showFicheBody && (
              <MathText>{ficheText}</MathText>
            )}
            <ul className="mt-2 list-disc space-y-1 ps-5 text-sm text-navy dark:text-slate-100">
              {lesson.chunks.map((c, i) => (
                <li key={i}>{useArabicChunk && c.ar ? c.ar.title : c.title}</li>
              ))}
            </ul>
            <FicheQuickQuiz lesson={lesson} contentLang={contentLang} />
          </section>

          <div className="flex gap-2">
            <button
              onClick={() => {
                setFullView(false);
                setStep(lesson.chunks.length);
              }}
              className="btn-primary flex-1"
            >
              {t("lessons.goToQuiz")}
            </button>
          </div>
        </>
      ) : !isQuizStep ? (
        <>
          <article className="card p-4">
            <p className="text-[11px] font-black uppercase tracking-wide text-orange">
              {step + 1} / {lesson.chunks.length}
            </p>
            <h2 className="mb-2 mt-0.5 text-base font-extrabold text-navy dark:text-slate-100">
              {useArabicChunk && chunk.ar ? chunk.ar.title : chunk.title}
            </h2>
            <MathText>{useArabicChunk && chunk.ar ? chunk.ar.body : chunk.body}</MathText>

            <Link
              href="/checkpoint"
              className="mt-4 inline-flex items-center gap-1 rounded-lg border border-orange/25 bg-orange-soft dark:bg-orange-950/40 px-3 py-2 text-[12px] font-bold text-orange-dark"
            >
              🎯 {isArabicSubject(lesson.subject) ? "سؤال سريع" : t("lessons.checkpoint")} →
            </Link>
          </article>

          <div className="flex gap-2">
            {step > 0 && (
              <button
                onClick={() => {
                  setStep((s) => s - 1);
                  setAnswered(false);
                }}
                className="btn-ghost flex-1"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t("lessons.prev")}
              </button>
            )}
            <button
              onClick={() => {
                setStep((s) => s + 1);
                setAnswered(true);
              }}
              className="btn-primary flex-1"
            >
              {t("lessons.next")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="card p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-extrabold text-navy dark:text-slate-100">{t("lessons.quiz")}</h2>
              {lesson.verified && (
                <VerifiedBadge lang={state.lang} sourceLabel={lesson.sourceLabel} />
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">5 {t("lessons.questions")} · {lesson.minutes} {t("lessons.minutes")}</p>
          </div>

          {!quizResult ? (
            <Quiz
              questions={lessonQuiz(lesson, contentLang)}
              subject={lesson.subject}
              lessonSlug={lesson.slug}
              lessonTitle={lessonTitleText}
              onComplete={(score, total) => {
                saveQuiz(lesson.slug, score, total);
                if (score >= passMark(total)) completeLesson(lesson.slug);
                setQuizResult({ score, total });
              }}
            />
          ) : (
            <>
            <div className="card p-5 text-center">
              {quizPct === 100 ? (
                <div className="mx-auto mb-1 w-fit animate-pop">
                  <ProgressRing value={100} size={88} label="100%" />
                </div>
              ) : (
                <p className="text-3xl">{passed ? "🎉" : "💪"}</p>
              )}
              <p className="mt-2 text-base font-extrabold text-navy dark:text-slate-100">
                {passed ? t("lessons.lessonDone") : t("lessons.quizFailed")}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {quizResult.score}/{quizResult.total} {t("lessons.score")}
              </p>
              {!passed && (
                <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                  {passMark(quizResult.total)}/{quizResult.total}{" "}
                  {t("lessons.passMark")}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-2">
                <Link
                  href={vaultCard ? vaultHref(vaultCard.id) : "/vault"}
                  className="btn-ghost flex-1 text-xs"
                >
                  <BookMarked className="h-3.5 w-3.5 text-orange" /> {t("lessons.viewVault")}
                </Link>
                <Link
                  href={flashcardsHref(lesson.slug)}
                  className="btn-ghost flex-1 text-xs"
                >
                  <Layers className="h-3.5 w-3.5 text-orange" /> {t("lessons.flashcards")}
                </Link>
                <Link
                  href={chatHref({
                    subject: lesson.subject,
                    lessonSlug: lesson.slug,
                    lessonTitle: lessonTitleText,
                    context: aiContext,
                  })}
                  className="btn-ghost flex-1 text-xs"
                >
                  <Sparkles className="h-3.5 w-3.5 text-orange" /> {t("lessons.askAi")}
                </Link>
              </div>
              <div className="mt-4 flex gap-2">
                {passed ? (
                  <>
                    <Link href="/lessons" className="btn-ghost flex-1">
                      {t("nav.lessons")}
                    </Link>
                    <Link href={`/chat?subject=${lesson.subject}`} className="btn-primary flex-1">
                      {t("home.askAi")}
                    </Link>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setQuizResult(null)}
                      className="btn-ghost flex-1"
                    >
                      <RotateCcw className="h-4 w-4" /> {t("lessons.retry")}
                    </button>
                    <Link href="/lessons" className="btn-primary flex-1">
                      {t("nav.lessons")}
                    </Link>
                  </>
                )}
              </div>
            </div>
            <ReviewRecommendation items={reviewItems} />
            </>
          )}
        </>
      )}

      {lesson.videos && lesson.videos.length > 0 && (
        <LessonVideos
          videos={lesson.videos}
          lessonSlug={lesson.slug}
          subject={lesson.subject}
          lang={contentLang}
          videoLang={
            isArabicSubject(lesson.subject)
              ? "ar"
              : lesson.subject === "en"
                ? "en"
                : lesson.subject === "fr" ||
                    lesson.subject === "eco" ||
                    lesson.subject === "gestion" ||
                    lesson.subject === "si"
                  ? "fr"
                  : contentLang
          }
          level={
            lesson.levels.includes("1bac") && !lesson.levels.includes("2bac")
              ? "1bac"
              : "2bac"
          }
        />
      )}

      {lesson.graphs && lesson.graphs.length > 0 && (
        <LessonGraphs graphs={lesson.graphs} />
      )}

      {lesson.diagram && <LessonDiagram diagram={lesson.diagram} />}

      {linkedTp && (
        <Link
          href={`/labs?tp=${linkedTp}`}
          className="card flex items-center gap-3 p-3"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-soft text-orange-dark dark:bg-orange-950/40">
            <FlaskConical className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[10.5px] font-black uppercase tracking-wide text-orange">
              {t("labs.linkedTp")}
            </span>
            <span className="block text-sm font-bold text-navy dark:text-slate-100">
              {labTitle(linkedTp, contentLang === "ar" ? "ar" : "fr")}
            </span>
            <span className="mt-1 flex flex-wrap items-center gap-1.5 text-[10.5px] text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-orange-dark dark:text-orange">{t("labs.goLab")}</span>
              {tpValidated && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                  ✓ {t("labs.validated")}
                </span>
              )}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180 dark:text-slate-600" />
        </Link>
      )}

      <SimulationLab simulationUrl={lesson.simulationUrl} />

      <LessonExercises lesson={lesson} />

      <section className="card p-3">
        <button
          onClick={() => setNoteOpen((o) => !o)}
          className="flex w-full items-center justify-between text-xs font-bold text-navy dark:text-slate-100"
        >
          <span>📝 {t("lessons.notes")}</span>
          <span className="text-slate-400 dark:text-slate-500">{noteOpen ? "▲" : "▼"}</span>
        </button>
        {noteOpen && (
          <textarea
            value={note}
            onChange={(e) => {
              setNoteText(e.target.value);
              setNote(lesson.slug, e.target.value);
            }}
            placeholder={t("lessons.notePlaceholder")}
            rows={4}
            className="mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-navy dark:text-slate-100 outline-none focus:border-orange"
          />
        )}
      </section>

      <p className="pb-1 text-center text-[10.5px] text-slate-400 dark:text-slate-500">
        {SUBJECTS.length} {t("lessons.subjects")} · {t("lessons.offline")}
      </p>

      <ReferenceDrawer />
    </div>
    {lesson.fiche && showFicheBody && (
      <section
        className="print-sheet"
        dir={contentLang === "ar" ? "rtl" : "ltr"}
      >
        <div className="print-head">
          <span>{t("print.header")}</span>
          <span>
            {subject.emoji}{" "}
            {pickFor(lesson.subject, subject.name, contentLang, state.profile?.track)}
          </span>
        </div>
        <h1 className="print-title">{lessonTitleText}</h1>
        {lesson.verified && (
          <p className="print-verified">
            ✓ {t("print.verified")} · {lesson.sourceLabel}
          </p>
        )}
        <div className="print-body">
          <MathText>{ficheText}</MathText>
        </div>
      </section>
    )}
    </>
  );
}
