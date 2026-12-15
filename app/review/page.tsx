"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  RotateCcw,
  Trash2,
  XCircle,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { SUBJECTS, contentLangFor, pickFor } from "@/lib/content";
import {
  WRONG_EVENT,
  clearWrong,
  deleteWrong,
  dueWrongAnswers,
  getWrongAnswers,
  gradeWrong,
  isMastered,
  pullWrongAnswers,
  type WrongAnswer,
} from "@/lib/wrongAnswers";
import type { SubjectId } from "@/lib/types";
import MathText from "@/components/MathText";
import { cn } from "@/lib/utils";

type Tab = "due" | "active" | "mastered";

function stageLabelKey(w: WrongAnswer): string {
  if (isMastered(w)) return "reviewVault.masteredBadge";
  if (w.stage === 1) return "reviewVault.stage3";
  if (w.stage === 2) return "reviewVault.stage7";
  return "reviewVault.stage1";
}

function fmtDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
    });
  } catch {
    return "";
  }
}

export default function ReviewPage() {
  const { state, t, ready } = useApp();
  const [items, setItems] = useState<WrongAnswer[]>([]);
  // All hooks must stay above the `if (!ready)` return below.
  const [tab, setTab] = useState<Tab>("due");
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | "all">("all");
  const [queueIdx, setQueueIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [freeText, setFreeText] = useState("");
  const [graded, setGraded] = useState<"correct" | "wrong" | null>(null);

  useEffect(() => {
    if (!ready) return;
    const load = () => setItems(getWrongAnswers());
    load();
    void pullWrongAnswers().then((list) => setItems(list));
    const onChange = () => load();
    window.addEventListener(WRONG_EVENT, onChange);
    return () => window.removeEventListener(WRONG_EVENT, onChange);
  }, [ready]);

  const cl = contentLangFor(state.lang, state.profile);
  const subjectsPresent = useMemo(
    () =>
      SUBJECTS.filter((s) => items.some((w) => w.subject === s.id)),
    [items]
  );
  const bySubject = (list: WrongAnswer[]) =>
    subjectFilter === "all"
      ? list
      : list.filter((w) => w.subject === subjectFilter);

  const due = bySubject(dueWrongAnswers(items));
  const active = bySubject(items.filter((w) => !isMastered(w)));
  const mastered = bySubject(items.filter((w) => isMastered(w)));

  const queue = tab === "due" ? due : tab === "active" ? active : mastered;
  const current: WrongAnswer | undefined = queue[Math.min(queueIdx, Math.max(0, queue.length - 1))];
  const inSession = tab === "due" && current && queue.length > 0;

  if (!ready) return null;

  function resetSession() {
    setQueueIdx(0);
    setPicked(null);
    setFreeText("");
    setGraded(null);
  }

  function grade(correct: boolean) {
    if (!current) return;
    const updated = gradeWrong(current.questionId, correct);
    setGraded(correct ? "correct" : "wrong");
    // Refresh the local list so counts and badges update at once.
    setItems(getWrongAnswers());
    void updated;
  }

  function next() {
    setPicked(null);
    setFreeText("");
    setGraded(null);
    setQueueIdx((i) => i + 1);
  }

  const isAr = current?.language === "AR" || /[\u0600-\u06FF]/.test(current?.questionText ?? "");
  const sessionDone = tab === "due" && queueIdx >= due.length && due.length > 0;

  return (
    <div className="fade-up space-y-4">
      <header>
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("reviewVault.backHome")}
        </Link>
        <h1 className="mt-1 flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <RotateCcw className="h-5 w-5 text-orange" /> {t("reviewVault.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("reviewVault.sub")}</p>
      </header>

      {/* Tabs: due today / active / mastered */}
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("reviewVault.title")}>
        {(
          [
            ["due", `${t("reviewVault.due")} (${due.length})`],
            ["active", `${t("reviewVault.active")} (${active.length})`],
            ["mastered", `${t("reviewVault.mastered")} (${mastered.length})`],
          ] as [Tab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
            onClick={() => {
              setTab(key);
              resetSession();
            }}
            className={
              tab === key
                ? "rounded-full bg-navy px-3 py-1.5 text-xs font-bold text-white dark:bg-slate-100 dark:text-navy"
                : "rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-navy dark:bg-slate-800 dark:text-slate-100"
            }
          >
            {label}
          </button>
        ))}
      </div>

      {/* Subject filter */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          aria-pressed={subjectFilter === "all"}
          onClick={() => {
            setSubjectFilter("all");
            resetSession();
          }}
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-bold",
            subjectFilter === "all"
              ? "bg-orange text-white"
              : "bg-slate-100 text-navy dark:bg-slate-800 dark:text-slate-100"
          )}
        >
          {t("reviewVault.allSubjects")}
        </button>
        {subjectsPresent.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={subjectFilter === s.id}
            onClick={() => {
              setSubjectFilter(s.id);
              resetSession();
            }}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-bold",
              subjectFilter === s.id
                ? "bg-orange text-white"
                : "bg-slate-100 text-navy dark:bg-slate-800 dark:text-slate-100"
            )}
          >
            {s.emoji} {pickFor(s.id, s.name, cl, state.profile?.track)}
          </button>
        ))}
      </div>

      {tab === "due" && inSession && !sessionDone ? (
        <section className="card p-4">
          <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="chip bg-orange-soft dark:bg-orange-950/40 text-orange-dark">
              {queueIdx + 1}/{queue.length} ·{" "}
              {pickFor(current.subject, SUBJECTS.find((s) => s.id === current.subject)?.name ?? { fr: current.subject, ar: current.subject }, cl, state.profile?.track)}
            </span>
            <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              {t(stageLabelKey(current))}
            </span>
            {current.wrongCount > 1 && (
              <span className="rounded-full bg-rose-50 px-1.5 py-0.5 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
                ×{current.wrongCount}
              </span>
            )}
          </div>

          <div dir={isAr ? "rtl" : "auto"} className="mb-3 font-medium text-navy dark:text-slate-100">
            <MathText>{current.questionText}</MathText>
          </div>

          {current.options && current.options.length > 0 ? (
            <div className="space-y-2" dir={isAr ? "rtl" : "auto"}>
              {current.options.map((opt, i) => {
                const stateCls =
                  graded === null
                    ? picked === i
                      ? "border-orange/60 bg-orange-soft dark:bg-orange-950/40"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                    : opt === current.correctAnswer
                      ? "border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40"
                      : (picked === i && graded === "wrong")
                        ? "border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 opacity-70";
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={graded !== null}
                    onClick={() => setPicked(i)}
                    className={cn(
                      "flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-start text-sm",
                      stateCls
                    )}
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <MathText className="text-inherit">{opt}</MathText>
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div dir={isAr ? "rtl" : "auto"}>
              <textarea
                value={freeText}
                disabled={graded !== null}
                onChange={(e) => setFreeText(e.target.value)}
                rows={4}
                placeholder="…"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 text-sm outline-none focus:border-orange"
              />
              <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                {t("reviewVault.yourLastAnswer")} : {current.userAnswer || "—"}
              </p>
            </div>
          )}

          {graded === null && (
            <button
              type="button"
              disabled={
                current.options && current.options.length > 0
                  ? picked === null
                  : freeText.trim() === ""
              }
              onClick={() =>
                grade(
                  current.options && current.options.length > 0
                    ? picked !== null && current.options[picked] === current.correctAnswer
                    : freeText.trim().toLowerCase() ===
                        current.correctAnswer.trim().toLowerCase()
                )
              }
              className="btn-primary mt-3 w-full disabled:opacity-40"
            >
              {t("reviewVault.check")}
            </button>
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
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> {t("reviewVault.correct")}
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 shrink-0" /> {t("reviewVault.wrong")}
                  </>
                )}
              </p>
              <div
                dir={isAr ? "rtl" : "auto"}
                className="rounded-xl bg-slate-50 dark:bg-slate-900 p-3 text-sm"
              >
                <p className="mb-1 text-[11px] font-bold text-slate-400 dark:text-slate-500">
                  {t("reviewVault.correctAnswer")}
                </p>
                <MathText>{current.correctAnswer}</MathText>
                {current.explanation && current.explanation !== current.correctAnswer && (
                  <div className="mt-2 opacity-90">
                    <MathText>{current.explanation}</MathText>
                  </div>
                )}
              </div>
              <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                {t("reviewVault.nextDue")} :{" "}
                {isMastered(current)
                  ? t("reviewVault.masteredBadge")
                  : `${fmtDate(current.nextReviewAt)} · ${t(stageLabelKey(current))}`}
              </p>
              <div className="flex gap-2">
                {(current.lessonSlug || current.examSlug) && (
                  <Link
                    href={
                      current.lessonSlug
                        ? `/lessons/${current.lessonSlug}?quiz=1`
                        : `/exam/${current.examSlug}`
                    }
                    className="btn-ghost flex-1 text-xs"
                  >
                    {current.lessonSlug
                      ? t("reviewVault.lessons")
                      : t("reviewVault.examLink")}
                  </Link>
                )}
                <button type="button" onClick={next} className="btn-primary flex-1">
                  {t("lessons.next")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          )}
        </section>
      ) : tab === "due" && sessionDone ? (
        <section className="card p-6 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
          <p className="mt-2 text-base font-extrabold text-navy dark:text-slate-100">
            {t("reviewVault.doneToday")}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t("reviewVault.allMastered")}
          </p>
          <Link href="/" className="btn-primary mt-4 inline-flex">
            <Home className="h-4 w-4" /> {t("reviewVault.backHome")}
          </Link>
        </section>
      ) : (
        <section className="space-y-2">
          {queue.length === 0 ? (
            <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {tab === "due"
                ? t("reviewVault.emptyDue")
                : tab === "active"
                  ? t("reviewVault.emptyActive")
                  : t("reviewVault.emptyMastered")}
            </div>
          ) : (
            queue.map((w) => {
              const wAr =
                w.language === "AR" || /[\u0600-\u06FF]/.test(w.questionText);
              return (
                <article key={w.questionId} className="card p-3">
                  <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[10.5px] font-bold">
                    <span className="chip bg-orange-soft dark:bg-orange-950/40 text-orange-dark">
                      {SUBJECTS.find((s) => s.id === w.subject)?.emoji}{" "}
                      {pickFor(
                        w.subject,
                        SUBJECTS.find((s) => s.id === w.subject)?.name ?? { fr: w.subject, ar: w.subject },
                        cl,
                        state.profile?.track
                      )}
                    </span>
                    <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      {t(stageLabelKey(w))}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500">
                      ×{w.wrongCount}
                    </span>
                  </div>
                  <div dir={wAr ? "rtl" : "auto"} className="text-sm text-navy dark:text-slate-100">
                    <MathText>{w.questionText.slice(0, 220)}</MathText>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {(w.lessonSlug || w.examSlug) && (
                      <Link
                        href={
                          w.lessonSlug
                            ? `/lessons/${w.lessonSlug}?quiz=1`
                            : `/exam/${w.examSlug}`
                        }
                        className="rounded-full bg-navy px-2.5 py-1 text-[10.5px] font-bold text-white"
                      >
                        {w.lessonSlug
                          ? t("reviewVault.lessons")
                          : t("reviewVault.examLink")}
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        deleteWrong(w.questionId);
                        setItems(getWrongAnswers());
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-[10.5px] font-bold text-slate-500 dark:border-slate-700 dark:text-slate-400"
                    >
                      <Trash2 className="h-3 w-3" /> {t("reviewVault.delete")}
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </section>
      )}

      {items.length > 0 && (
        <button
          type="button"
          onClick={() => {
            clearWrong();
            setItems([]);
            resetSession();
          }}
          className="btn-ghost w-full text-xs"
        >
          <Trash2 className="h-3.5 w-3.5" /> {t("reviewVault.clear")}
        </button>
      )}
    </div>
  );
}
