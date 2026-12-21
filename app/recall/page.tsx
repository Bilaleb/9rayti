"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Sparkles,
  XCircle,
} from "lucide-react";
import { useApp } from "@/lib/store";
import {
  findLesson,
  getLocalizedLesson,
} from "@/lib/content";
import {
  RECALL_EVENT,
  dueRecallsFor,
  ensureRecallSchedules,
  recallItemsFor,
  recallStageKey,
  recordRecall,
  type RecallItem,
} from "@/lib/recall";
import { localDayKey } from "@/lib/utils";
import MathText from "@/components/MathText";
import ProgressBar from "@/components/ProgressBar";
import { cn } from "@/lib/utils";
import type { AppState, Lang, Lesson, Question } from "@/lib/types";

type RecallQ = {
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

function buildRecallQuestions(
  lesson: Lesson,
  state: AppState,
  lang: Lang
): { questions: RecallQ[]; dir: "ltr" | "rtl" } {
  const loc = getLocalizedLesson(lesson, {
    uiLang: state.lang,
    arabicOption: state.profile?.arabicOption,
    track: state.profile?.track,
  });
  const useAr = loc.contentLang === "ar";
  const pool: Question[] = [];
  for (const chunk of lesson.chunks) {
    const q = useAr ? chunk.ar?.checkpoint ?? chunk.checkpoint : chunk.checkpoint;
    if (q) pool.push(q);
  }
  const extra = useAr ? lesson.extraAr ?? lesson.extra : lesson.extra;
  if (Array.isArray(extra)) pool.push(...extra);

  const seen = new Set<string>();
  const unique = pool.filter((q) => {
    if (!q || !q.q || seen.has(q.q)) return false;
    seen.add(q.q);
    return Array.isArray(q.options) && q.options.length > 1;
  });

  let offset = 0;
  const day = localDayKey();
  for (let i = 0; i < day.length; i++) offset = (offset + day.charCodeAt(i)) % 997;
  const picked: RecallQ[] = [];
  if (unique.length > 0) {
    const start = offset % unique.length;
    for (let i = 0; i < Math.min(3, unique.length); i++) {
      const q = unique[(start + i) % unique.length];
      picked.push({
        q: q.q,
        options: q.options,
        answer: q.answer,
        explain: q.explain,
      });
    }
  }
  return { questions: picked, dir: useAr ? "rtl" : "ltr" };
}

function fmtDay(value: string, lang: Lang): string {
  if (!value) return "";
  try {
    const d = new Date(`${value}T00:00:00`);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString(lang === "ar" ? "ar-MA" : "fr-FR", {
      day: "numeric",
      month: "short",
    });
  } catch {
    return value;
  }
}

export default function RecallPage() {
  const { state, t, ready } = useApp();
  const [tick, setTick] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [questions, setQuestions] = useState<RecallQ[]>([]);
  const [qDir, setQDir] = useState<"ltr" | "rtl">("ltr");
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [graded, setGraded] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [lastResult, setLastResult] = useState<RecallItem | null>(null);

  useEffect(() => {
    setHydrated(true);
    const bump = () => setTick((v) => v + 1);
    window.addEventListener(RECALL_EVENT, bump);
    window.addEventListener("storage", bump);
    return () => {
      window.removeEventListener(RECALL_EVENT, bump);
      window.removeEventListener("storage", bump);
    };
  }, []);

  // Create J+1 schedules for newly completed lessons of the active track.
  useEffect(() => {
    ensureRecallSchedules(state, state.profile);
    setTick((v) => v + 1);
  }, [
    state,
    state.completed.length,
    state.profile?.track,
    state.profile?.level,
    state.profile?.bacLibre,
  ]);

  const today = localDayKey();
  const due = useMemo(
    () =>
      dueRecallsFor(state, state.profile, today).filter((item) =>
        Boolean(findLesson(item.lessonSlug))
      ),
    // tick refreshes after localStorage updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, tick, today]
  );
  const allItems = useMemo(
    () =>
      recallItemsFor(state, state.profile).filter((item) =>
        Boolean(findLesson(item.lessonSlug))
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, tick]
  );
  const upcoming = allItems.filter(
    (item) => item.stage < 4 && item.due > today
  );
  const activeCount = allItems.filter((item) => item.stage < 4).length;

  if (!ready) return null;

  const activeLesson = activeSlug ? findLesson(activeSlug) : undefined;
  const activeItem = activeSlug
    ? allItems.find((x) => x.lessonSlug === activeSlug) ?? null
    : null;
  const activeTitle = activeLesson
    ? getLocalizedLesson(activeLesson, {
        uiLang: state.lang,
        arabicOption: state.profile?.arabicOption,
        track: state.profile?.track,
      }).title
    : "";
  const current = questions[idx];

  function startRecall(slug: string) {
    const lesson = findLesson(slug);
    if (!lesson) return;
    const built = buildRecallQuestions(lesson, state, state.lang);
    if (built.questions.length === 0) return;
    setActiveSlug(slug);
    setQuestions(built.questions);
    setQDir(built.dir);
    setIdx(0);
    setPicked(null);
    setGraded(false);
    setScore(0);
    setFinished(false);
    setLastResult(null);
  }

  function pick(opt: string) {
    if (graded || !current) return;
    setPicked(opt);
    setGraded(true);
    if (opt === current.options[current.answer]) setScore((s) => s + 1);
  }

  function next() {
    if (!current) return;
    if (idx + 1 >= questions.length) {
      const res = activeSlug
        ? recordRecall(activeSlug, score, questions.length, state, state.profile)
        : null;
      setLastResult(res);
      setFinished(true);
      setTick((v) => v + 1);
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    setGraded(false);
  }

  function backToDue() {
    setActiveSlug(null);
    setQuestions([]);
    setIdx(0);
    setPicked(null);
    setGraded(false);
    setFinished(false);
    setLastResult(null);
  }

  // ---------- Recall quiz ----------
  if (activeSlug && activeLesson && current && !finished) {
    const isCorrect = picked === current.options[current.answer];
    return (
      <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
        <button
          type="button"
          onClick={backToDue}
          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("recall.back")}
        </button>

        <header>
          <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
            <Sparkles className="h-5 w-5 text-orange" /> {t("recall.title")}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t("recall.sub")}</p>
        </header>

        <section className="card p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="chip bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
              {t("recall.question")
                .replace("{i}", String(idx + 1))
                .replace("{n}", String(questions.length))}
            </span>
            <span className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
              {t("recall.lesson")} : {activeTitle}
            </span>
          </div>
          <ProgressBar value={((idx + (graded ? 1 : 0)) / questions.length) * 100} />

          <div dir={qDir} className="mt-3 font-medium text-navy dark:text-slate-100">
            <MathText breaks>{current.q}</MathText>
          </div>

          <div className="mt-3 space-y-2" dir={qDir}>
            {current.options.map((opt, i) => {
              const right = i === current.answer;
              const chosen = picked === opt;
              const tone =
                !graded
                  ? "border-slate-200 bg-white text-navy hover:border-orange dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  : right
                    ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200"
                    : chosen
                      ? "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
                      : "border-slate-200 bg-white text-slate-400 opacity-70 dark:border-slate-700 dark:bg-slate-800";
              return (
                <button
                  key={`${opt}-${i}`}
                  type="button"
                  disabled={graded}
                  onClick={() => pick(opt)}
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

          {graded && (
            <div className="mt-3 space-y-2">
              <p
                className={cn(
                  "flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-bold",
                  isCorrect
                    ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                    : "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                )}
              >
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> {t("weak.correct")}
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 shrink-0" /> {t("weak.wrong")} ·{" "}
                    {t("weak.correctAnswer")} : {current.options[current.answer]}
                  </>
                )}
              </p>
              <div
                dir={qDir}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900"
              >
                <p className="mb-1 text-[10.5px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {t("weak.explanation")}
                </p>
                <MathText className="text-[12.5px]">{current.explain}</MathText>
              </div>
              <button
                type="button"
                onClick={next}
                className="btn-primary min-h-[44px] w-full text-sm"
              >
                {idx + 1 >= questions.length ? t("weekly.finish") : t("weak.next")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          )}
        </section>
      </div>
    );
  }

  // ---------- Recall result ----------
  if (activeSlug && activeLesson && finished) {
    const passed = questions.length > 0 && score / questions.length >= 0.67;
    const mastered = lastResult?.stage !== undefined && lastResult.stage >= 4;
    const nextText = mastered
      ? t("recall.mastered")
      : lastResult?.due
        ? t("recall.nextReview").replace("{date}", fmtDay(lastResult.due, state.lang))
        : "";
    return (
      <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
        <section className="card p-6 text-center">
          <p className="text-4xl">{mastered ? "🏆" : passed ? "✅" : "📚"}</p>
          <p className="mt-2 text-base font-extrabold text-navy dark:text-slate-100">
            {t("recall.done")}
          </p>
          <p className="mt-1 text-3xl font-black text-navy dark:text-slate-100">
            {score}
            <span className="text-lg text-slate-400">/{questions.length}</span>
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("recall.score")}</p>
          <p
            className={cn(
              "mt-2 rounded-xl px-3 py-2 text-xs font-bold",
              passed
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
            )}
          >
            {passed ? t("recall.passed") : t("recall.failed")}
          </p>
          {nextText && (
            <p className="mt-2 text-[11.5px] font-bold text-slate-500 dark:text-slate-400">
              <Clock className="me-1 inline h-3.5 w-3.5 text-orange" /> {nextText}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href={`/lessons/${encodeURIComponent(activeSlug)}`}
              className="btn-ghost min-h-[44px] flex-1 text-xs"
            >
              <BookOpen className="h-4 w-4" /> {t("recall.review")}
            </Link>
            <button
              type="button"
              onClick={backToDue}
              className="btn-primary min-h-[44px] flex-1 text-xs"
            >
              {t("recall.back")}
            </button>
          </div>
        </section>
      </div>
    );
  }

  // ---------- Due list ----------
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
          <Sparkles className="h-5 w-5 text-orange" /> {t("recall.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("recall.sub")}</p>
      </header>

      <div className="grid grid-cols-2 gap-2">
        <div className="card p-3">
          <p className="text-[10px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("recall.due")}
          </p>
          <p className="mt-0.5 text-2xl font-black text-navy dark:text-slate-100">{due.length}</p>
        </div>
        <div className="card p-3">
          <p className="text-[10px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("recall.active")}
          </p>
          <p className="mt-0.5 text-2xl font-black text-navy dark:text-slate-100">{activeCount}</p>
        </div>
      </div>

      {due.length === 0 ? (
        <section className="card p-6 text-center">
          <p className="text-3xl">🌿</p>
          <p className="mt-2 text-sm font-extrabold text-navy dark:text-slate-100">
            {t("recall.empty")}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t("recall.emptySub")}</p>
          <Link href="/lessons" className="btn-primary mt-4 min-h-[44px] text-xs">
            <BookOpen className="h-4 w-4" /> {t("recall.goLessons")}
          </Link>
        </section>
      ) : (
        <div className="space-y-3">
          <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("recall.due")} · {due.length}
          </h2>
          {hydrated &&
            due.map((item) => {
              const lesson = findLesson(item.lessonSlug);
              if (!lesson) return null;
              const title = getLocalizedLesson(lesson, {
                uiLang: state.lang,
                arabicOption: state.profile?.arabicOption,
                track: state.profile?.track,
              }).title;
              const overdue = item.due < today;
              return (
                <article key={item.lessonSlug} className="card p-4">
                  <div className="flex items-start gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-soft text-lg dark:bg-orange-950/40">
                      {lesson.subject === "math"
                        ? "📐"
                        : lesson.subject === "pc"
                          ? "⚗️"
                          : lesson.subject === "svt"
                            ? "🧬"
                            : "📘"}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5 text-[10px] font-black",
                            overdue
                              ? "bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
                              : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                          )}
                        >
                          {overdue ? t("recall.overdue") : t("recall.today")}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {t(recallStageKey(item.stage))}
                        </span>
                      </div>
                      <h3 className="mt-1 text-sm font-extrabold leading-snug text-navy dark:text-slate-100">
                        {title}
                      </h3>
                      <p className="mt-0.5 text-[10.5px] text-slate-400 dark:text-slate-500">
                        {t("recall.nextAt")} · {fmtDay(item.due, state.lang)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => startRecall(item.lessonSlug)}
                    className="btn-primary mt-3 min-h-[44px] w-full text-xs"
                  >
                    {t("recall.start")}
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </button>
                </article>
              );
            })}
        </div>
      )}

      {upcoming.length > 0 && (
        <section className="card p-4">
          <h2 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5 text-orange" /> {t("recall.schedule")}
          </h2>
          <ul className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
            {upcoming.slice(0, 8).map((item) => {
              const lesson = findLesson(item.lessonSlug);
              if (!lesson) return null;
              const title = getLocalizedLesson(lesson, {
                uiLang: state.lang,
                arabicOption: state.profile?.arabicOption,
                track: state.profile?.track,
              }).title;
              return (
                <li
                  key={item.lessonSlug}
                  className="flex items-center justify-between gap-2 py-2 text-[11.5px]"
                >
                  <span className="min-w-0 flex-1 truncate font-semibold text-navy dark:text-slate-100">
                    {title}
                  </span>
                  <span className="shrink-0 text-slate-400 dark:text-slate-500">
                    {fmtDay(item.due, state.lang)} · {t(recallStageKey(item.stage))}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {!hydrated && (
        <p className="text-center text-xs text-slate-400 dark:text-slate-500">
          {t("explain.loading")}
        </p>
      )}
    </div>
  );
}
