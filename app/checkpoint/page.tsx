"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock3,
  Play,
  RotateCcw,
  Target,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { SUBJECTS, contentLangFor, getLocalizedLesson, lessonsFor, pickFor } from "@/lib/content";
import type { Profile, Question, SubjectId } from "@/lib/types";
import { LEVEL_CHOICES, trackForLevel } from "@/lib/i18n";
import { recommendedReview } from "@/lib/weakTopics";
import { lessonQuizHref } from "@/lib/linking";
import Quiz from "@/components/Quiz";
import ReviewRecommendation from "@/components/ReviewRecommendation";
import { ProgressRing, SkeletonCard } from "@/components/Skeleton";
import { saveCheckpointAttempt } from "@/lib/checkpoint-log";

type Status = "mastered" | "progress" | "not";

type LessonMeta = {
  slug: string;
  title: string;
  subject: SubjectId;
  status: Status;
  pct: number;
  failed: boolean;
  total: number;
  href: string;
};

const LEVEL_SHORT: Record<string, { fr: string; ar: string }> = {
  "1bac": { fr: "1ère Bac", ar: "الأولى باك" },
  "2bac": { fr: "2ème Bac", ar: "الثانية باك" },
  baclibre: { fr: "Bac Libre", ar: "باك حر" },
};

export default function CheckpointPage() {
  const { state, t, isOnline, ready, saveProfile } = useApp();
  const [subject, setSubject] = useState<string>("all");
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const review = recommendedReview(state, state.profile);

  const activeProfile = useMemo<Profile>(
    () =>
      state.profile ?? {
        name: "",
        level: "2bac",
        track: "pc",
        onboarded: true,
      },
    [state.profile]
  );
  const activeLevel = activeProfile.bacLibre
    ? "baclibre"
    : activeProfile.level;

  const lessons = useMemo(() => lessonsFor(activeProfile), [activeProfile]);

  const availableSubjects = useMemo(
    () => SUBJECTS.filter((s) => lessons.some((l) => l.subject === s.id)),
    [lessons]
  );

  const activeSubject =
    subject === "all" || availableSubjects.some((s) => s.id === subject)
      ? subject
      : "all";

  const metas = useMemo<LessonMeta[]>(() => {
    return lessons
      .filter((l) => activeSubject === "all" || l.subject === activeSubject)
      .map((l) => {
        const total = l.chunks.length + l.extra.length;
        const result = state.quiz[l.slug];
        const completed = state.completed.includes(l.slug);
        const scorePct = result
          ? Math.round((result.score / Math.max(1, result.total)) * 100)
          : 0;
        const pct = completed ? 100 : scorePct;
        const status: Status =
          completed || scorePct >= 80
            ? "mastered"
            : result
              ? "progress"
              : "not";
        const failed = !!result && scorePct < 50;
        return {
          slug: l.slug,
          title: getLocalizedLesson(l, { uiLang: state.lang, arabicOption: state.profile?.arabicOption, track: state.profile?.track }).title,
          subject: l.subject,
          status,
          pct,
          failed,
          total,
          href: result ? lessonQuizHref(l.slug) : `/lessons/${l.slug}`,
        };
      });
  }, [lessons, activeSubject, state.quiz, state.completed, state.lang, state.profile]);

  const mastered = metas.filter((m) => m.status === "mastered").length;
  const overallPct = metas.length
    ? Math.round((mastered / metas.length) * 100)
    : 0;
  const nextLesson = metas.find((m) => m.status !== "mastered");

  const questions: Question[] = useMemo(() => {
    const out: Question[] = [];
    for (const l of lessons) {
      if (activeSubject !== "all" && l.subject !== activeSubject) continue;
      for (const c of l.chunks) out.push(c.checkpoint);
      out.push(...l.extra);
    }
    return out.sort(() => Math.random() - 0.5).slice(0, 20);
  }, [lessons, activeSubject]);

  if (!ready) {
    return (
      <div className="fade-up space-y-4">
        <div className="flex items-center justify-between">
          <span className="skeleton h-3 w-20 rounded" />
          <span className="skeleton h-6 w-24 rounded-full" />
        </div>
        <div className="space-y-2">
          <span className="skeleton block h-6 w-1/2 rounded" />
          <span className="skeleton block h-3 w-3/4 rounded" />
        </div>
        <div className="flex gap-1.5">
          <span className="skeleton h-7 w-16 rounded-full" />
          <span className="skeleton h-7 w-20 rounded-full" />
          <span className="skeleton h-7 w-16 rounded-full" />
        </div>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard lines={2} />
      </div>
    );
  }

  return (
    <div className="fade-up space-y-4">
      <div className="flex items-center justify-between">
        <Link
          href="/lessons"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
        </Link>
        <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {mastered}/{metas.length} {t("checkpoint.masteredCount")}
        </span>
      </div>

      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
            {t("checkpoint.title")}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t("checkpoint.sub")}
          </p>
          {!isOnline && (
            <p className="mt-1 text-[10.5px] font-bold text-emerald-600 dark:text-emerald-400">
              ✓ {t("lessons.offline")}
            </p>
          )}
        </div>
        {metas.length > 0 && (
          <ProgressRing value={overallPct} size={58} stroke={6} />
        )}
      </header>

      <div className="card flex flex-wrap items-center gap-1.5 p-2">
        <span className="px-1 text-[10.5px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t("checkpoint.level")}
        </span>
        {LEVEL_CHOICES.map((l) => (
          <button
            key={l.id}
            onClick={() => {
              saveProfile({
                ...activeProfile,
                level: l.id === "1bac" ? "1bac" : "2bac",
                bacLibre: l.id === "baclibre",
                track: trackForLevel(l.id, activeProfile.track),
              });
              setSubject("all");
              setStarted(false);
              setDone(false);
            }}
            className={`rounded-full border px-2.5 py-1.5 text-[11px] font-bold transition ${
              activeLevel === l.id
                ? "border-orange bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange"
                : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            {LEVEL_SHORT[l.id][state.lang]}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setSubject("all")}
          className={`rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition ${
            activeSubject === "all"
              ? "border-navy bg-navy text-white"
              : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
          }`}
        >
          {t("checkpoint.allSubjects")}
        </button>
        {availableSubjects.map((s) => (
          <button
            key={s.id}
            onClick={() => setSubject(s.id)}
            className={`rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition ${
              activeSubject === s.id
                ? "border-navy bg-navy text-white"
                : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            {s.emoji} {pickFor(s.id, s.name, contentLangFor(state.lang, state.profile), state.profile?.track)}
          </button>
        ))}
      </div>

      {nextLesson && (
        <div className="card flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="min-w-0">
            <p className="text-[10.5px] font-bold uppercase tracking-wide text-orange">
              {t("checkpoint.resume")}
            </p>
            <p className="truncate text-sm font-extrabold text-navy dark:text-slate-100">
              {nextLesson.title}
            </p>
          </div>
          <Link href={nextLesson.href} className="btn-primary text-xs">
            <Play className="h-3.5 w-3.5" /> {t("checkpoint.start")}
          </Link>
        </div>
      )}

      {metas.length === 0 ? (
        <div className="card p-6 text-center text-sm text-slate-500">
          {t("checkpoint.noLessons")}
        </div>
      ) : (
        <div className="space-y-2">
          {metas.map((meta) => (
            <div key={meta.slug} className="card p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-start gap-2">
                  {meta.status === "mastered" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  ) : meta.status === "progress" ? (
                    <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                  )}
                  <div className="min-w-0">
                    <Link
                      href={`/lessons/${meta.slug}`}
                      className="block truncate text-[13px] font-bold text-navy dark:text-slate-100"
                    >
                      {meta.title}
                    </Link>
                    <p className="text-[10.5px] font-semibold text-slate-400 dark:text-slate-500">
                      {meta.status === "mastered"
                        ? t("checkpoint.mastered")
                        : meta.status === "progress"
                          ? meta.failed
                            ? t("checkpoint.failed")
                            : t("checkpoint.progress")
                          : t("checkpoint.notStarted")}
                      {" · "}
                      {meta.total} {t("lessons.questions")}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-xs font-extrabold text-navy dark:text-slate-100">
                  {meta.pct}%
                </span>
              </div>

              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                <div
                  className={`h-full rounded-full transition-all ${
                    meta.status === "mastered"
                      ? "bg-emerald-500"
                      : meta.status === "progress"
                        ? "bg-orange"
                        : "bg-slate-300 dark:bg-slate-600"
                  }`}
                  style={{ width: `${meta.pct}%` }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                  {t("checkpoint.progressLabel")} · {meta.pct}%
                </span>
                <Link
                  href={meta.href}
                  className="inline-flex items-center gap-1 text-[10.5px] font-bold text-orange-dark dark:text-orange"
                >
                  {meta.failed ? (
                    <>
                      <RotateCcw className="h-3 w-3" /> {t("checkpoint.review")}
                    </>
                  ) : (
                    <>
                      {t("checkpoint.resume")} <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                    </>
                  )}
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <section className="card p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
              <Target className="h-4 w-4 text-orange" /> {t("checkpoint.quick")}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t("checkpoint.quickSub")}
            </p>
          </div>
          {!started && (
            <button
              onClick={() => setStarted(true)}
              disabled={questions.length === 0}
              className="btn-primary text-xs"
            >
              {t("checkpoint.launch")} ({questions.length})
            </button>
          )}
        </div>

        {started && questions.length > 0 && (
          <div className="mt-3">
            <Quiz
              questions={questions}
              title="Checkpoint"
              subject={activeSubject === "all" ? undefined : (activeSubject as SubjectId)}
              onComplete={(score, total) => {
                setDone(true);
                saveCheckpointAttempt({
                  subject: activeSubject === "all" ? "all" : (activeSubject as SubjectId),
                  score,
                  total,
                });
              }}
            />
            <ReviewRecommendation items={done ? review : []} />
          </div>
        )}
      </section>
    </div>
  );
}
