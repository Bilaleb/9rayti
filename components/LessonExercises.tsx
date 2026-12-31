"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  EyeOff,
  Lightbulb,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import type { ExerciseVideoItem, Lesson } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/store";
import { getLocalizedLesson, isArabicSubject } from "@/lib/content/subjects";
import { exercisesForLesson, exerciseVideosForLesson } from "@/lib/content/exercises";
import { chatHref } from "@/lib/linking";
import { captureMistake } from "@/lib/flagship/vaultStore";
import {
  EXERCISE_PROGRESS_KEY as STORAGE_KEY,
  advanceHintStep,
  collapseHintSolution,
  readSolvedExercises,
} from "@/lib/exerciseProgress";
import { filterPlayableVideos, localizedText } from "@/lib/video-utils";
import {
  isVideoWatched,
  recordVideoOpen,
  setVideoWatched,
  type VideoScope,
} from "@/lib/video-analytics";
import MathText from "./MathText";
import VideoPlayer from "./VideoPlayer";
import VideoCard from "./VideoCard";
import VideoKeyMoments from "./VideoKeyMoments";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900";

type Difficulty = "easy" | "medium" | "hard";
type Filter = "all" | Difficulty;

const BADGE: Record<Difficulty, string> = {
  easy: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  hard: "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300",
};

function filiereAliases(track: string): string[] {
  switch (track) {
    case "sm":
      return ["sm", "smA", "smB"];
    case "sciExp":
      return ["sciExp", "sm", "pc", "svt"];
    case "pc":
      return ["pc", "sciExp"];
    case "svt":
      return ["svt", "sciExp"];
    case "eco":
      return ["se", "sgc"];
    case "lettres":
      return ["lettres"];
    default:
      return [track];
  }
}

export default function LessonExercises({ lesson }: { lesson: Lesson }) {
  const { state, t } = useApp();
  const profile = state.profile;
  const [filter, setFilter] = useState<Filter>("all");
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);
  const [revealStep, setRevealStep] = useState<Record<string, number>>({});
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [videoStart, setVideoStart] = useState(0);
  const [videoSeek, setVideoSeek] = useState(0);
  const [watchedVideos, setWatchedVideos] = useState<Record<string, boolean>>({});
  const [captured, setCaptured] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSolved(readSolvedExercises());
    setHydrated(true);
  }, []);

  // Close the video modal with Escape.
  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
        setVideoStart(0);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(solved));
    } catch {
      /* storage unavailable */
    }
  }, [solved, hydrated]);

  const loc = getLocalizedLesson(lesson, {
    uiLang: state.lang,
    arabicOption: profile?.arabicOption,
    track: profile?.track,
  });
  const contentLang = loc.contentLang;
  const rtl = contentLang === "ar";
  const isEn = lesson.subject === "en";
  const ui = rtl ? "ar" : isEn ? "en" : "fr";

  const level: "1bac" | "2bac" =
    lesson.levels.includes("1bac") && !lesson.levels.includes("2bac") ? "1bac" : "2bac";

  const exercises = useMemo(() => {
    const all = exercisesForLesson(lesson.slug);
    if (!profile) return all;
    const aliases = new Set(filiereAliases(profile.track));
    const allowed = all.filter((e) => e.filieres.some((f) => aliases.has(f)));
    return allowed.length >= 3 ? allowed : all;
  }, [lesson.slug, profile]);

  // Guardrails: exact lesson videos only, no invalid id, placeholder or duplicate.
  const videoLang: "fr" | "ar" | "en" = isArabicSubject(lesson.subject)
    ? "ar"
    : isEn
      ? "en"
      : lesson.subject === "fr" ||
          lesson.subject === "eco" ||
          lesson.subject === "gestion" ||
          lesson.subject === "si"
        ? "fr"
        : rtl
          ? "ar"
          : "fr";
  const videos = useMemo(() => {
    const all = filterPlayableVideos(exerciseVideosForLesson(lesson.slug));
    const matching = all.filter((v) => v.lang === videoLang);
    return matching.slice(0, 3);
  }, [lesson.slug, videoLang]);
  const videoIdsKey = videos.map((v) => v.youtubeId).join("|");

  // Hydrate watched flags from localStorage (client only).
  useEffect(() => {
    const next: Record<string, boolean> = {};
    for (const video of videos) {
      next[video.youtubeId] = isVideoWatched({ lessonSlug: lesson.slug, videoId: video.youtubeId });
    }
    setWatchedVideos(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.slug, videoIdsKey]);

  const visible = useMemo(
    () => (filter === "all" ? exercises : exercises.filter((e) => e.difficulty === filter)),
    [exercises, filter]
  );

  const counts = useMemo(
    () => ({
      all: exercises.length,
      easy: exercises.filter((e) => e.difficulty === "easy").length,
      medium: exercises.filter((e) => e.difficulty === "medium").length,
      hard: exercises.filter((e) => e.difficulty === "hard").length,
    }),
    [exercises]
  );

  const solvedCount = exercises.filter((e) => solved[e.id]).length;
  const pct = exercises.length ? Math.round((solvedCount / exercises.length) * 100) : 0;

  if (exercises.length === 0) return null;

  const L = {
    heading: { fr: "Exercices corrigés", ar: "تمارين مصححة", en: "Solved exercises" }[ui],
    sub: {
      fr: "3 niveaux progressifs : facile, moyen, difficile — avec indices et corrigés détaillés.",
      ar: "ثلاثة مستويات تدريجية: سهل، متوسط، صعب — مع تلميحات وحلول مفصلة.",
      en: "Three progressive levels — with hints and detailed corrections.",
    }[ui],
    all: { fr: "Tout", ar: "الكل", en: "All" }[ui],
    easy: { fr: "Facile", ar: "سهل", en: "Easy" }[ui],
    medium: { fr: "Moyen", ar: "متوسط", en: "Medium" }[ui],
    hard: { fr: "Difficile", ar: "صعب", en: "Hard" }[ui],
    solved: { fr: "exercices résolus", ar: "تمارين محلولة", en: "solved exercises" }[ui],
    hint: { fr: "Indice", ar: "تلميح", en: "Hint" }[ui],
    hint1: { fr: "Indice 1", ar: "تلميح 1", en: "Hint 1" }[ui],
    fallbackHint: {
      fr: "Relis l'énoncé, repère les données et ce qu'on te demande. Pense à la méthode avant de calculer.",
      ar: "أعد قراءة نص التمرين، حدد المعطيات والمطلوب، وفكّر في الطريقة قبل الحساب.",
      en: "Read the statement again, list the data and what is asked. Think about the method before calculating.",
    }[ui],
    tryAgain: { fr: "Essayer encore", ar: "حاول مجدداً", en: "Try again" }[ui],
    stepOf: { fr: "Étape {n} sur 3", ar: "المرحلة {n} من 3", en: "Step {n} of 3" }[ui],
    tryAgainBody: {
      fr: "Essaie maintenant sur ton cahier. Ne regarde la correction qu'après avoir écrit une première piste.",
      ar: "حاول الآن في دفترك. لا تنظر إلى الحل إلا بعد كتابة محاولة أولى.",
      en: "Try now in your notebook. Only open the correction after writing a first attempt.",
    }[ui],
    tried: { fr: "J'ai essayé", ar: "حاولت", en: "I tried" }[ui],
    fullSolution: { fr: "Voir la correction complète", ar: "عرض الحل المفصل", en: "Show full correction" }[ui],
    hideSolution: { fr: "Masquer la correction", ar: "إخفاء الحل", en: "Hide correction" }[ui],
    detailedSolution: { fr: "Corrigé détaillé", ar: "الحل المفصل", en: "Detailed correction" }[ui],
    markSolved: { fr: "Marquer comme résolu", ar: "تم الحل", en: "Mark as solved" }[ui],
    askAi: { fr: "Demander à 9ray AI", ar: "اسأل 9ray AI", en: "Ask 9ray AI" }[ui],
    videos: { fr: "Vidéos d'exercices corrigés", ar: "فيديوهات تمارين محلولة", en: "Solved-exercise videos" }[ui],
    minutes: { fr: "min", ar: "د", en: "min" }[ui],
    pts: { fr: "pts", ar: "ن", en: "pts" }[ui],
    empty: { fr: "Aucun exercice pour ce niveau.", ar: "لا توجد تمارين لهذا المستوى.", en: "No exercise for this level." }[ui],
    closeVideo: { fr: "Fermer la vidéo", ar: "إغلاق الفيديو", en: "Close video" }[ui],
    videoModal: { fr: "Vidéo d'exercice", ar: "فيديو تمرين", en: "Exercise video" }[ui],
  };

  const scopeFor = (v: ExerciseVideoItem): VideoScope => ({
    videoId: v.youtubeId,
    lessonSlug: lesson.slug,
    subject: lesson.subject,
    level,
  });
  const videoTitle = (v: ExerciseVideoItem) =>
    rtl ? v.titleAr?.trim() || v.title : v.title;
  const activeVideoItem = activeVideo
    ? videos.find((v) => v.youtubeId === activeVideo) ?? null
    : null;

  const tab = (key: Filter, label: string) => (
    <button
      key={key}
      onClick={() => setFilter(key)}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-bold transition",
        filter === key
          ? "border-orange bg-orange text-white"
          : "border-slate-200 bg-white text-slate-600 hover:border-orange/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
      )}
    >
      {label}
      <span
        className={cn(
          "rounded-full px-1.5 text-[10px] font-black",
          filter === key ? "bg-white/25 text-white" : "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300"
        )}
      >
        {counts[key]}
      </span>
    </button>
  );

  return (
    <section id="exercices" dir={rtl ? "rtl" : "ltr"} className="card scroll-mt-24 overflow-hidden p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="flex items-center gap-2 text-base font-extrabold text-navy dark:text-slate-100">
            <Award className="h-5 w-5 text-orange" />
            {L.heading}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{L.sub}</p>
        </div>
        <div className="min-w-[150px] text-end">
          <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {solvedCount} / {exercises.length} {L.solved}
          </p>
          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {tab("all", L.all)}
        {tab("easy", L.easy)}
        {tab("medium", L.medium)}
        {tab("hard", L.hard)}
      </div>

      <div className="mt-3 space-y-3">
        {visible.length === 0 && (
          <p className="rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-500 dark:bg-slate-800/60">
            {L.empty}
          </p>
        )}
        {visible.map((ex) => {
          const text = rtl ? ex.statement.ar || ex.statement.fr : ex.statement.fr || ex.statement.ar;
          const solution = rtl ? ex.solution.ar || ex.solution.fr : ex.solution.fr || ex.solution.ar;
          const title = rtl ? ex.title.ar || ex.title.fr : ex.title.fr || ex.title.ar;
          const hints = (rtl ? ex.hints.ar : ex.hints.fr).filter(Boolean);
          const isSolved = !!solved[ex.id];
          const step = revealStep[ex.id] ?? 0;
          const firstHint = hints[0] ?? L.fallbackHint;
          const setStep = (value: number) =>
            setRevealStep((prev) => ({ ...prev, [ex.id]: value }));
          const captureExercise = () => {
            if (captured[ex.id]) return;
            captureMistake({
              questionId: `exercise:${ex.id}`,
              subject: lesson.subject,
              lessonId: lesson.slug,
              questionText: title || loc.title,
              userWrongAnswer: state.lang === "ar" ? "لم أنجح في التمرين" : "Je n'ai pas réussi l'exercice",
              correctAnswer: solution,
              explanation: solution,
              language: state.lang,
              level: state.profile?.level,
              track: state.profile?.track,
            });
            setCaptured((old) => ({ ...old, [ex.id]: true }));
          };
          const aiHref = chatHref({
            subject: lesson.subject,
            lessonSlug: lesson.slug,
            lessonTitle: loc.title,
            context: `${title}\n${text}`,
            question: rtl
              ? `اشرح لي هذا التمرين خطوة بخطوة: ${title}`
              : isEn
                ? `Explain this exercise step by step: ${title}`
                : `Explique-moi cet exercice étape par étape : ${title}`,
          }).replace(/^\/chat/, "/ai");

          return (
            <article
              key={ex.id}
              className={cn(
                "rounded-2xl border p-3 transition",
                isSolved
                  ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/20"
                  : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800/60"
              )}
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={cn("chip text-[10px] font-black", BADGE[ex.difficulty])}>
                  {L[ex.difficulty]}
                </span>
                <span className="inline-flex items-center gap-1 text-[10.5px] text-slate-500 dark:text-slate-400">
                  <Clock className="h-3 w-3" /> {ex.estimatedMinutes.replace(/\s*min$/, "")} {L.minutes}
                </span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                  {ex.points.replace(/\s*pts$/, "")} {L.pts}
                </span>
                <button
                  type="button"
                  aria-pressed={isSolved}
                  onClick={() =>
                    setSolved((s) => {
                      const next = { ...s };
                      if (next[ex.id]) delete next[ex.id];
                      else next[ex.id] = true;
                      return next;
                    })
                  }
                  className={cn(
                    "ms-auto inline-flex min-h-[44px] items-center gap-1 rounded-full border px-3 text-[10.5px] font-bold transition",
                    isSolved
                      ? "border-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {L.markSolved}
                </button>
              </div>

              <h3 className="mt-2 text-sm font-extrabold text-navy dark:text-slate-100">{title}</h3>
              <MathText className="mt-1 text-[13.5px]" breaks>
                {text}
              </MathText>

              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {step === 0 && (
                  <button
                    onClick={() => setStep(advanceHintStep(step))}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 text-[11px] font-bold text-amber-700 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    {L.hint1}
                    <ChevronDown className="h-3 w-3" />
                  </button>
                )}
                {step === 2 && (
                  <button
                    onClick={() => {
                      setStep(advanceHintStep(step));
                      if (!isSolved) captureExercise();
                    }}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-orange/30 bg-orange-soft px-3 text-[11px] font-bold text-orange-dark dark:bg-orange-950/40 dark:text-orange"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {L.fullSolution}
                  </button>
                )}
                {step === 3 && (
                  <button
                    onClick={() => setStep(collapseHintSolution(step))}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-orange/30 bg-orange-soft px-3 text-[11px] font-bold text-orange-dark dark:bg-orange-950/40 dark:text-orange"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    {L.hideSolution}
                  </button>
                )}
                <Link
                  href={aiHref}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-slate-200 bg-white px-3 text-[11px] font-bold text-navy transition hover:border-orange/50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                >
                  <Sparkles className="h-3.5 w-3.5 text-orange" />
                  {L.askAi}
                </Link>
                <button
                  type="button"
                  onClick={captureExercise}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 text-[11px] font-bold text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300"
                >
                  {captured[ex.id] ? t("flag.vault.captured") : t("flag.vault.captureExercise")}
                </button>
              </div>

              {step >= 1 && (
                <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50/80 p-2.5 text-[12.5px] text-amber-900 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-200">
                  <p className="mb-1 text-[10.5px] font-black uppercase tracking-wide">
                    {L.hint1} · {L.stepOf.replace("{n}", "1")}
                  </p>
                  <MathText className="text-[12.5px]">{firstHint}</MathText>
                </div>
              )}

              {step === 1 && (
                <div className="mt-2 rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900 dark:bg-sky-950/20">
                  <p className="text-[12px] font-extrabold text-sky-800 dark:text-sky-200">
                    {L.tryAgain} · {L.stepOf.replace("{n}", "2")}
                  </p>
                  <p className="mt-1 text-[12px] leading-snug text-sky-800/90 dark:text-sky-200/90">
                    {L.tryAgainBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(advanceHintStep(step))}
                    className="mt-2 inline-flex min-h-[44px] items-center gap-1 rounded-full border border-sky-300 bg-white px-3 text-[11px] font-bold text-sky-800 dark:border-sky-700 dark:bg-slate-800 dark:text-sky-200"
                  >
                    {L.tried}
                  </button>
                </div>
              )}

              {step === 2 && (
                <p className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {L.tryAgain} · {L.stepOf.replace("{n}", "2")} → {L.fullSolution}
                </p>
              )}

              {step === 3 && (
                <div className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900 dark:bg-emerald-950/20">
                  <p className="mb-1 text-[11px] font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                    {L.detailedSolution} · {L.stepOf.replace("{n}", "3")}
                  </p>
                  <MathText className="text-[13px]" breaks>
                    {solution}
                  </MathText>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {videos.length > 0 && (
        <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-700">
          <h3 className="flex items-center gap-2 text-sm font-extrabold text-navy dark:text-slate-100">
            <Video className="h-4 w-4 text-rose-500" />
            {L.videos}
          </h3>
          <div className="mt-2 grid min-w-0 gap-2 md:grid-cols-2">
            {videos.map((v) => (
              <VideoCard
                key={v.id}
                youtubeId={v.youtubeId}
                title={videoTitle(v)}
                channel={v.channel}
                lang={v.lang}
                duration={v.duration}
                takeaway={localizedText(v.takeaway, ui)}
                badgeText={rtl ? v.focusAr ?? v.focus : v.focus}
                selected={activeVideo === v.youtubeId}
                onSelect={() => {
                  if (v.youtubeId !== activeVideo) {
                    setActiveVideo(v.youtubeId);
                    setVideoStart(0);
                    setVideoSeek(0);
                  }
                }}
                watched={!!watchedVideos[v.youtubeId]}
                onToggleWatched={() => {
                  const next = !watchedVideos[v.youtubeId];
                  setVideoWatched(scopeFor(v), next);
                  setWatchedVideos((prev) => ({ ...prev, [v.youtubeId]: next }));
                }}
                ui={ui}
              />
            ))}
          </div>
        </div>
      )}

      {activeVideo && activeVideoItem && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-2 sm:items-center sm:p-4"
          onClick={() => {
            setActiveVideo(null);
            setVideoStart(0);
          }}
          role="dialog"
          aria-modal="true"
          aria-label={L.videoModal}
          dir={rtl ? "rtl" : "ltr"}
        >
          <div
            className="my-auto w-full max-w-2xl min-w-0 overflow-hidden rounded-2xl bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="document"
          >
            <div className="flex items-center justify-between gap-2 px-3 py-2 text-white">
              <span className="min-w-0 truncate text-xs font-bold">{L.videos}</span>
              <button
                type="button"
                onClick={() => {
                  setActiveVideo(null);
                  setVideoStart(0);
                }}
                aria-label={L.closeVideo}
                title={L.closeVideo}
                className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20",
                  FOCUS
                )}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[88vh] overflow-y-auto bg-slate-950 p-2 sm:p-3">
              <VideoPlayer
                key={activeVideoItem.youtubeId}
                youtubeId={activeVideoItem.youtubeId}
                title={videoTitle(activeVideoItem)}
                duration={activeVideoItem.duration}
                start={videoStart}
                seekToken={videoSeek}
                ui={ui}
                onOpen={() => recordVideoOpen(scopeFor(activeVideoItem))}
              />
              <div className="mt-2 min-w-0 rounded-xl bg-slate-900 p-2.5">
                <p className="break-words text-xs font-bold text-white">
                  {videoTitle(activeVideoItem)}
                </p>
                {localizedText(activeVideoItem.takeaway, ui) && (
                  <p className="mt-1 break-words text-[11px] leading-snug text-slate-300">
                    {localizedText(activeVideoItem.takeaway, ui)}
                  </p>
                )}
                <div className="mt-2">
                  <VideoKeyMoments
                    timestamps={activeVideoItem.timestamps}
                    ui={ui}
                    activeSeconds={videoStart}
                    onSeek={(seconds) => {
                      setVideoStart(seconds);
                      setVideoSeek((token) => token + 1);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
