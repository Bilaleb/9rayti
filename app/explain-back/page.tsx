"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { getLocalizedLesson, lessonsFor } from "@/lib/content";
import MathText from "@/components/MathText";
import { cn } from "@/lib/utils";

const EXPLAIN_KEY = "9rayti_explain_v1";

type ExplainEntry = {
  id: string;
  lessonSlug: string;
  lessonTitle: string;
  explanation: string;
  feedback: string;
  gaps: string[];
  followUp: string;
  followUpAnswer?: string;
  createdAt: string;
};

function loadExplainHistory(): ExplainEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(EXPLAIN_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (x): x is ExplainEntry =>
          !!x &&
          typeof x === "object" &&
          typeof x.id === "string" &&
          typeof x.lessonSlug === "string" &&
          typeof x.feedback === "string"
      )
      .map((x) => ({
        ...x,
        lessonTitle: typeof x.lessonTitle === "string" ? x.lessonTitle : x.lessonSlug,
        explanation: typeof x.explanation === "string" ? x.explanation : "",
        gaps: Array.isArray(x.gaps)
          ? x.gaps.filter((gap): gap is string => typeof gap === "string")
          : [],
        followUp: typeof x.followUp === "string" ? x.followUp : "",
        createdAt: typeof x.createdAt === "string" ? x.createdAt : "",
      }));
  } catch {
    return [];
  }
}

function persistExplainHistory(entries: ExplainEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(EXPLAIN_KEY, JSON.stringify(entries.slice(0, 25)));
  } catch {
    /* storage unavailable */
  }
}

function fmtDate(value: string, lang: "fr" | "ar"): string {
  try {
    return new Date(value).toLocaleDateString(lang === "ar" ? "ar-MA" : "fr-FR", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

type ApiFeedback = { feedback?: string; gaps?: string[]; followUp?: string; error?: string };

export default function ExplainBackPage() {
  const { state, t, ready } = useApp();
  const [hydrated, setHydrated] = useState(false);
  const [lessonSlug, setLessonSlug] = useState("");
  const [explanation, setExplanation] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ExplainEntry | null>(null);
  const [history, setHistory] = useState<ExplainEntry[]>([]);
  const [followUpAnswer, setFollowUpAnswer] = useState("");
  const [followUpBusy, setFollowUpBusy] = useState(false);

  useEffect(() => {
    setHistory(loadExplainHistory());
    setHydrated(true);
    const onStorage = () => setHistory(loadExplainHistory());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const lessons = useMemo(
    () =>
      lessonsFor(state.profile).map((lesson) => ({
        lesson,
        title: getLocalizedLesson(lesson, {
          uiLang: state.lang,
          arabicOption: state.profile?.arabicOption,
          track: state.profile?.track,
        }).title,
      })),
    [state.profile, state.lang]
  );

  if (!ready) return null;

  const selected = lessons.find((x) => x.lesson.slug === lessonSlug);
  const payloadFor = (lesson: (typeof lessons)[number]) => {
    const loc = getLocalizedLesson(lesson.lesson, {
      uiLang: state.lang,
      arabicOption: state.profile?.arabicOption,
      track: state.profile?.track,
    });
    const useAr = loc.contentLang === "ar";
    const content = lesson.lesson.chunks
      .map((chunk) => {
        const ar = useAr ? chunk.ar : undefined;
        return `${ar?.title ?? chunk.title}\n${ar?.body ?? chunk.body}`;
      })
      .join("\n\n")
      .slice(0, 4500);
    return {
      lessonTitle: loc.title,
      lessonSummary: loc.summary,
      lessonContent: content,
    };
  };

  function upsertHistory(entry: ExplainEntry) {
    const prev = loadExplainHistory();
    const next = [entry, ...prev.filter((x) => x.id !== entry.id)].slice(0, 25);
    persistExplainHistory(next);
    setHistory(next);
  }

  async function submitExplanation() {
    if (!selected || busy) return;
    const text = explanation.trim();
    if (text.length < 20) {
      setError(t("explain.tooShort"));
      return;
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setError(t("explain.offline"));
      return;
    }
    setBusy(true);
    setError(null);
    setResult(null);
    setFollowUpAnswer("");
    try {
      const res = await fetch("/api/explain-back", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payloadFor(selected),
          explanation: text,
          lang: state.lang,
        }),
      });
      const data = (await res.json()) as ApiFeedback;
      if (!res.ok || !data.feedback) {
        setError(
          res.status === 503 && data.error === "unconfigured"
            ? t("explain.setup")
            : t("explain.error")
        );
        return;
      }
      const entry: ExplainEntry = {
        id: `ex-${Date.now().toString(36)}`,
        lessonSlug: selected.lesson.slug,
        lessonTitle: selected.title,
        explanation: text,
        feedback: data.feedback,
        gaps: Array.isArray(data.gaps) ? data.gaps : [],
        followUp: data.followUp ?? "",
        createdAt: new Date().toISOString(),
      };
      setResult(entry);
      upsertHistory(entry);
    } catch {
      setError(t("explain.error"));
    } finally {
      setBusy(false);
    }
  }

  async function submitFollowUp() {
    if (!result || followUpBusy) return;
    const answer = followUpAnswer.trim();
    if (answer.length < 3) return;
    const lesson = lessons.find((x) => x.lesson.slug === result.lessonSlug);
    if (!lesson) {
      setError(t("explain.error"));
      return;
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setError(t("explain.offline"));
      return;
    }
    setFollowUpBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/explain-back", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payloadFor(lesson),
          explanation: result.explanation,
          lang: state.lang,
          followUpQuestion: result.followUp,
          followUpAnswer: answer,
        }),
      });
      const data = (await res.json()) as ApiFeedback;
      if (!res.ok || !data.feedback) {
        setError(
          res.status === 503 && data.error === "unconfigured"
            ? t("explain.setup")
            : t("explain.error")
        );
        return;
      }
      const updated: ExplainEntry = {
        ...result,
        feedback: data.feedback,
        gaps: Array.isArray(data.gaps) ? data.gaps : [],
        followUp: data.followUp || result.followUp,
        followUpAnswer: answer,
      };
      setResult(updated);
      upsertHistory(updated);
    } catch {
      setError(t("explain.error"));
    } finally {
      setFollowUpBusy(false);
    }
  }

  function reset() {
    setResult(null);
    setExplanation("");
    setFollowUpAnswer("");
    setError(null);
    setLessonSlug("");
  }

  function openEntry(entry: ExplainEntry) {
    setResult(entry);
    setLessonSlug(entry.lessonSlug);
    setExplanation(entry.explanation);
    setFollowUpAnswer(entry.followUpAnswer ?? "");
    setError(null);
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      /* ignore */
    }
  }

  function clearHistory() {
    try {
      if (typeof window !== "undefined" && !window.confirm(t("explain.clear"))) return;
    } catch {
      /* ignore */
    }
    persistExplainHistory([]);
    setHistory([]);
    setResult(null);
  }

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
          <MessageCircle className="h-5 w-5 text-orange" /> {t("explain.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("explain.sub")}</p>
      </header>

      {!result && (
        <section className="card space-y-3 p-4">
          <label className="block text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("explain.chooseLesson")}
            <select
              value={lessonSlug}
              onChange={(e) => setLessonSlug(e.target.value)}
              className="input mt-1 min-h-[44px]"
            >
              <option value="">{t("explain.pickLesson")}</option>
              {lessons.map((item) => (
                <option key={item.lesson.slug} value={item.lesson.slug}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>

          {selected && (
            <p className="rounded-xl bg-orange-soft px-3 py-2 text-[12px] font-semibold text-orange-dark dark:bg-orange-950/40 dark:text-orange">
              💡 {t("explain.prompt")}
            </p>
          )}

          <label className="block text-[11px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("explain.yourExplanation")}
            <textarea
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              rows={8}
              maxLength={4000}
              placeholder={t("explain.placeholder")}
              className="input mt-1 resize-y"
            />
          </label>
          <p className="text-end text-[10px] font-semibold text-slate-400 dark:text-slate-500">
            {explanation.trim().length}/4000
          </p>

          {error && (
            <p className="flex items-start gap-1.5 rounded-xl bg-rose-50 p-3 text-[12px] font-semibold text-rose-700 dark:bg-rose-950/30 dark:text-rose-300">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
            </p>
          )}

          <button
            type="button"
            onClick={submitExplanation}
            disabled={busy || !selected}
            className="btn-primary min-h-[44px] w-full text-sm disabled:opacity-50"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> {t("explain.thinking")}
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> {t("explain.start")}
              </>
            )}
          </button>
        </section>
      )}

      {result && (
        <>
          <section className="card p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="chip bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
                <BookOpen className="h-3 w-3" /> {t("explain.lesson")} : {result.lessonTitle}
              </span>
              <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                ✓ {t("explain.saved")}
              </span>
            </div>

            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
              <p className="mb-1 text-[10.5px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t("explain.yourExplanation")}
              </p>
              <p dir="auto" className="whitespace-pre-wrap text-[12.5px] leading-relaxed text-slate-700 dark:text-slate-200">
                {result.explanation}
              </p>
            </div>

            <div className="mt-3 rounded-xl border border-orange/25 bg-orange-soft/60 p-3 dark:border-orange/30 dark:bg-orange-950/20">
              <p className="mb-1 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide text-orange-dark dark:text-orange">
                <Sparkles className="h-3.5 w-3.5" /> {t("explain.feedback")}
              </p>
              <MathText className="text-[13px]" breaks>
                {result.feedback}
              </MathText>
            </div>

            <div className="mt-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
              <p className="mb-1.5 text-[10.5px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {t("explain.gaps")}
              </p>
              {result.gaps.length === 0 ? (
                <p className="flex items-start gap-1.5 text-[12px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> {t("explain.noGaps")}
                </p>
              ) : (
                <ul className="list-disc space-y-1.5 ps-4">
                  {result.gaps.map((gap, i) => (
                    <li key={i} className="text-[12.5px] leading-snug">
                      <MathText className="text-[12.5px]">{gap}</MathText>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {result.followUp && (
              <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900 dark:bg-sky-950/20">
                <p className="mb-1 text-[10.5px] font-black uppercase tracking-wide text-sky-700 dark:text-sky-300">
                  {t("explain.followUp")}
                </p>
                <MathText className="text-[13px]" breaks>
                  {result.followUp}
                </MathText>

                {result.followUpAnswer ? (
                  <div className="mt-2">
                    <p className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {t("explain.followUpDone")}
                    </p>
                    <p dir="auto" className="mt-1 whitespace-pre-wrap rounded-lg bg-white/70 p-2 text-[12px] text-slate-700 dark:bg-slate-900/60 dark:text-slate-200">
                      {result.followUpAnswer}
                    </p>
                  </div>
                ) : (
                  <div className="mt-2">
                    <label className="block text-[11px] font-bold text-sky-800 dark:text-sky-200">
                      {t("explain.answerFollowUp")}
                      <textarea
                        value={followUpAnswer}
                        onChange={(e) => setFollowUpAnswer(e.target.value)}
                        rows={3}
                        maxLength={1500}
                        placeholder={t("explain.followUpPh")}
                        className="input mt-1 resize-y bg-white dark:bg-slate-900"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={submitFollowUp}
                      disabled={followUpBusy || followUpAnswer.trim().length < 3}
                      className="btn-primary mt-2 min-h-[44px] w-full text-xs disabled:opacity-50"
                    >
                      {followUpBusy ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> {t("explain.thinking")}
                        </>
                      ) : (
                        <>
                          <Send className="h-3.5 w-3.5" /> {t("explain.sendFollowUp")}
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}

            {error && (
              <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-rose-50 p-3 text-[12px] font-semibold text-rose-700 dark:bg-rose-950/30 dark:text-rose-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {error}
              </p>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={reset}
                className="btn-ghost min-h-[44px] flex-1 text-xs"
              >
                <RotateCcw className="h-4 w-4" /> {t("explain.chooseAnother")}
              </button>
              <Link
                href={`/lessons/${encodeURIComponent(result.lessonSlug)}`}
                className="btn-ghost min-h-[44px] flex-1 text-xs"
              >
                <BookOpen className="h-4 w-4" /> {t("recall.review")}
              </Link>
            </div>
          </section>
        </>
      )}

      <section className="card p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("explain.history")}
          </h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={clearHistory}
              className="inline-flex min-h-[44px] items-center gap-1 text-[11px] font-bold text-rose-600 dark:text-rose-400"
            >
              <Trash2 className="h-3.5 w-3.5" /> {t("explain.clear")}
            </button>
          )}
        </div>

        {!hydrated ? (
          <p className="mt-3 text-center text-xs text-slate-400 dark:text-slate-500">
            {t("explain.loading")}
          </p>
        ) : history.length === 0 ? (
          <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
            {t("explain.emptyHistory")}
          </p>
        ) : (
          <ul className="mt-2 space-y-2">
            {history.map((entry) => (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => openEntry(entry)}
                  className={cn(
                    "w-full rounded-xl border p-3 text-start transition",
                    result?.id === entry.id
                      ? "border-orange bg-orange-soft/50 dark:bg-orange-950/20"
                      : "border-slate-200 bg-white hover:border-orange/50 dark:border-slate-700 dark:bg-slate-800"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="min-w-0 flex-1 truncate text-[12px] font-extrabold text-navy dark:text-slate-100">
                      {entry.lessonTitle}
                    </span>
                    <span className="shrink-0 text-[9.5px] text-slate-400 dark:text-slate-500">
                      {fmtDate(entry.createdAt, state.lang)}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[11px] text-slate-500 dark:text-slate-400">
                    {entry.feedback}
                  </p>
                  {entry.gaps.length > 0 && (
                    <span className="mt-1 inline-block rounded-full bg-amber-50 px-2 py-0.5 text-[9.5px] font-black text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
                      {t("explain.gaps")} · {entry.gaps.length}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
