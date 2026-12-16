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
  Play,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import type { Lesson } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/store";
import { getLocalizedLesson } from "@/lib/content/subjects";
import { exercisesForLesson, exerciseVideosForLesson } from "@/lib/content/exercises";
import { chatHref } from "@/lib/linking";
import MathText from "./MathText";

const STORAGE_KEY = "9rayti-exercise-progress-v1";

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
  const { state } = useApp();
  const profile = state.profile;
  const [filter, setFilter] = useState<Filter>("all");
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);
  const [openHint, setOpenHint] = useState<string | null>(null);
  const [openSolution, setOpenSolution] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") setSolved(parsed);
      }
    } catch {
      /* ignore corrupted storage */
    }
    setHydrated(true);
  }, []);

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

  const exercises = useMemo(() => {
    const all = exercisesForLesson(lesson.slug);
    if (!profile) return all;
    const aliases = new Set(filiereAliases(profile.track));
    const allowed = all.filter((e) => e.filieres.some((f) => aliases.has(f)));
    return allowed.length >= 3 ? allowed : all;
  }, [lesson.slug, profile]);

  const videos = useMemo(() => {
    const all = exerciseVideosForLesson(lesson.slug);
    const target = rtl ? "ar" : isEn ? "en" : "fr";
    const matching = all.filter((v) => v.lang === target);
    return (matching.length > 0 ? matching : all).slice(0, 3);
  }, [lesson.slug, rtl, isEn]);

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
    showSolution: { fr: "Voir la correction détaillée", ar: "عرض الحل المفصل", en: "Show detailed correction" }[ui],
    hideSolution: { fr: "Masquer la correction", ar: "إخفاء الحل", en: "Hide correction" }[ui],
    markSolved: { fr: "Marquer comme résolu", ar: "تم الحل", en: "Mark as solved" }[ui],
    askAi: { fr: "Demander à 9ray AI", ar: "اسأل 9ray AI", en: "Ask 9ray AI" }[ui],
    videos: { fr: "Vidéos d'exercices corrigés", ar: "فيديوهات تمارين محلولة", en: "Solved-exercise videos" }[ui],
    minutes: { fr: "min", ar: "د", en: "min" }[ui],
    pts: { fr: "pts", ar: "ن", en: "pts" }[ui],
    empty: { fr: "Aucun exercice pour ce niveau.", ar: "لا توجد تمارين لهذا المستوى.", en: "No exercise for this level." }[ui],
  };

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
          const hintOpen = openHint === ex.id;
          const solOpen = openSolution === ex.id;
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
                  onClick={() =>
                    setSolved((s) => {
                      const next = { ...s };
                      if (next[ex.id]) delete next[ex.id];
                      else next[ex.id] = true;
                      return next;
                    })
                  }
                  className={cn(
                    "ms-auto inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition",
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
                {hints.length > 0 && (
                  <button
                    onClick={() => setOpenHint(hintOpen ? null : ex.id)}
                    className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-700 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    {L.hint}
                    <ChevronDown className={cn("h-3 w-3 transition", hintOpen && "rotate-180")} />
                  </button>
                )}
                <button
                  onClick={() => setOpenSolution(solOpen ? null : ex.id)}
                  className="inline-flex items-center gap-1 rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[11px] font-bold text-orange-dark dark:bg-orange-950/40"
                >
                  {solOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {solOpen ? L.hideSolution : L.showSolution}
                </button>
                <Link
                  href={aiHref}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-navy transition hover:border-orange/50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
                >
                  <Sparkles className="h-3.5 w-3.5 text-orange" />
                  {L.askAi}
                </Link>
              </div>

              {hintOpen && hints.length > 0 && (
                <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50/80 p-2.5 text-[12.5px] text-amber-900 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-200">
                  <ul className="list-disc space-y-1 ps-4">
                    {hints.map((h, i) => (
                      <li key={i}>
                        <MathText className="text-[12.5px]">{h}</MathText>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {solOpen && (
                <div className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900 dark:bg-emerald-950/20">
                  <p className="mb-1 text-[11px] font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                    {L.showSolution.replace("Voir la ", "").replace("عرض ", "").replace("Show detailed ", "")}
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
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {videos.map((v) => (
              <button
                key={v.id}
                onClick={() => setActiveVideo(v.youtubeId)}
                className={cn(
                  "group flex w-full items-start gap-2 rounded-xl border border-slate-200 bg-white p-2 text-start transition hover:border-rose-300 dark:border-slate-700 dark:bg-slate-800"
                )}
              >
                <span className="relative h-16 w-28 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 to-navy">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 grid place-items-center bg-black/25">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-navy">
                      <Play className="ms-0.5 h-3.5 w-3.5 fill-current" />
                    </span>
                  </span>
                  {v.duration && (
                    <span className="absolute bottom-1 end-1 rounded bg-black/75 px-1 text-[9px] font-bold text-white">
                      {v.duration}
                    </span>
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block text-[12px] font-bold text-navy group-hover:text-rose-600 dark:text-slate-100">
                    {v.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[10.5px] text-slate-500 dark:text-slate-400">
                    {v.channel}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1">
                    <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] font-black text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                      {v.lang.toUpperCase()}
                    </span>
                    <span className="text-[9.5px] text-slate-400 dark:text-slate-500">{v.focus}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-3"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-2xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-slate-900 px-3 py-2 text-white">
              <span className="text-xs font-bold">{L.videos}</span>
              <button
                onClick={() => setActiveVideo(null)}
                aria-label="Close"
                className="grid h-7 w-7 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-video w-full">
              <iframe
                key={activeVideo}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo}?autoplay=1&rel=0`}
                title={L.videos}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
