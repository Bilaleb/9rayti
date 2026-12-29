"use client";

import { useEffect, useMemo, useReducer, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Target,
  XCircle,
} from "lucide-react";
import { useApp } from "@/lib/store";
import {
  fixReducer,
  initialFixState,
  parseFixParams,
  planFix,
  type FixInput,
} from "@/lib/fix-weak-spot";
import { masterWrong } from "@/lib/wrongAnswers";
import { markWeakMastered } from "@/lib/weak-chapters";
import { SUBJECTS, pickFor } from "@/lib/content";
import type { Question, SubjectId } from "@/lib/types";
import MathText from "@/components/MathText";
import VerifiedBadge from "@/components/VerifiedBadge";
import { cn } from "@/lib/utils";

function subjectName(id: SubjectId, lang: "fr" | "ar"): string {
  const subject = SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
  return pickFor(subject.id, subject.name, lang);
}

function StepPill({
  index,
  label,
  active,
  done,
}: {
  index: number;
  label: string;
  active: boolean;
  done: boolean;
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 items-center gap-1.5 rounded-xl border px-2 py-2 text-[10.5px] font-bold",
        active
          ? "border-orange/50 bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange"
          : done
            ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300"
            : "border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
      )}
    >
      <span
        className={cn(
          "grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-black",
          active
            ? "bg-orange text-white"
            : done
              ? "bg-emerald-500 text-white"
              : "bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300"
        )}
      >
        {done ? "✓" : index}
      </span>
      <span className="min-w-0 truncate">{label}</span>
    </div>
  );
}

function OptionButton({
  option,
  state,
  disabled,
  onClick,
}: {
  option: string;
  state: "idle" | "correct" | "wrong";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex min-h-[44px] w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-start text-sm transition",
        state === "idle" &&
          "border-slate-200 bg-white text-slate-700 hover:border-orange/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200",
        state === "correct" &&
          "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200",
        state === "wrong" &&
          "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
      )}
    >
      <span className="min-w-0 flex-1">
        <MathText className="text-inherit text-[13.5px]">{option}</MathText>
      </span>
    </button>
  );
}

function QuestionBlock({
  question,
  dir,
}: {
  question: Pick<Question, "q">;
  dir: "ltr" | "rtl";
}) {
  return (
    <div dir={dir} className="font-medium text-navy dark:text-slate-100">
      <MathText className="text-[15px]">{question.q}</MathText>
    </div>
  );
}

export default function FixPage() {
  const { state, t, ready } = useApp();
  const [hydrated, setHydrated] = useState(false);
  const [input, setInput] = useState<FixInput | null>(null);
  const [st, dispatch] = useReducer(fixReducer, undefined, initialFixState);
  const [showAnswer, setShowAnswer] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    setInput(parseFixParams(window.location.search));
    setHydrated(true);
  }, []);

  const plan = useMemo(
    () =>
      input
        ? planFix(input, { profile: state.profile, lang: state.lang })
        : null,
    [input, state.profile, state.lang]
  );

  useEffect(() => {
    if (!st.resolved || !input) return;
    try {
      if (input.questionId) masterWrong(input.questionId);
      if (input.weakKey) markWeakMastered(input.weakKey);
    } catch {
      /* storage is best-effort */
    }
    setToast(true);
    const id = window.setTimeout(() => setToast(false), 3200);
    return () => window.clearTimeout(id);
  }, [st.resolved, input]);

  if (!ready || !hydrated) return null;

  const dir = state.lang === "ar" ? "rtl" : "ltr";
  const empty = !input || (!input.questionText && !input.lessonSlug && !plan?.original.correctAnswer);

  if (empty || !plan) {
    return (
      <div className="fade-up space-y-4" dir={dir}>
        <Link
          href="/mistakes"
          className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
        </Link>
        <section className="card p-6 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
            <Target className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-extrabold text-navy dark:text-slate-100">
            {t("fix.empty")}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t("fix.emptySub")}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link href="/mistakes" className="btn-primary min-h-[44px] text-xs">
              {t("fix.backMistakes")}
            </Link>
            <Link href="/weak-training" className="btn-ghost min-h-[44px] text-xs">
              {t("fix.backWeak")}
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const drill = plan.drill;
  const originalHasOptions =
    !!plan.original.options &&
    plan.original.options.length >= 2 &&
    typeof plan.original.answer === "number" &&
    plan.original.answer >= 0 &&
    plan.original.answer < plan.original.options.length;

  const backHref = input.weakKey ? "/weak-training" : "/mistakes";

  return (
    <div className="fade-up space-y-4" dir={dir}>
      <Link
        href={backHref}
        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
      </Link>

      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <Target className="h-5 w-5 shrink-0 text-orange" /> {t("fix.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("fix.sub")}</p>
      </header>

      <div className="grid grid-cols-3 gap-1.5">
        <StepPill
          index={1}
          label={t("fix.step1")}
          active={st.step === 1}
          done={st.step > 1}
        />
        <StepPill
          index={2}
          label={t("fix.step2")}
          active={st.step === 2}
          done={st.step > 2}
        />
        <StepPill
          index={3}
          label={t("fix.step3")}
          active={st.step === 3}
          done={st.resolved}
        />
      </div>

      {st.step === 1 && (
        <section className="card space-y-3 p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {subjectName(plan.subject, plan.contentLang)}
            </span>
            {plan.lessonTitle && (
              <span className="min-w-0 break-words text-[11px] font-bold text-navy dark:text-slate-100">
                {plan.lessonTitle}
              </span>
            )}
            {plan.verified && (
              <VerifiedBadge lang={state.lang} sourceLabel={plan.sourceLabel} />
            )}
          </div>

          <div className="rounded-xl border border-orange/30 bg-orange-soft/70 p-3 dark:bg-orange-950/30">
            <p className="text-[10.5px] font-black uppercase tracking-wide text-orange-dark dark:text-orange">
              {plan.section.kind === "section"
                ? t("fix.fromLesson")
                : plan.section.kind === "summary"
                  ? t("fix.summaryNote")
                  : t("fix.fallbackNote")}
            </p>
            <h2 className="mt-1 text-sm font-extrabold text-navy dark:text-slate-100">
              {plan.section.heading}
            </h2>
            <div dir={plan.dir} className="mt-1.5">
              <MathText className="text-[14px] text-navy dark:text-slate-100">
                {plan.section.body}
              </MathText>
            </div>
          </div>

          {input.userAnswer && (
            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-2.5 text-[12px] text-rose-800 dark:border-rose-900 dark:bg-rose-950/20 dark:text-rose-200">
              <span className="font-black">{t("fix.yourAnswer")} : </span>
              <MathText className="inline text-[12px]">{input.userAnswer}</MathText>
            </div>
          )}

          {plan.lessonSlug && (
            <Link
              href={`/lessons/${encodeURIComponent(plan.lessonSlug)}#fiche`}
              className="btn-ghost min-h-[44px] w-full text-xs"
            >
              <BookOpen className="h-4 w-4" /> {t("fix.openFiche")}
            </Link>
          )}

          <button
            type="button"
            onClick={() => dispatch(drill ? { type: "to-drill" } : { type: "to-retry" })}
            className="btn-primary min-h-[44px] w-full text-sm"
          >
            {drill ? t("fix.toDrill") : t("fix.toRetry")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        </section>
      )}

      {st.step === 2 && drill && (
        <section className="card space-y-3 p-4">
          <div>
            <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
              {t("fix.drillTitle")}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t("fix.drillHint")}
            </p>
          </div>

          <QuestionBlock question={drill.question} dir={plan.dir} />

          <div className="space-y-2">
            {drill.question.options.map((option, i) => {
              const answered = st.drillSelected !== null;
              const visual = !answered
                ? "idle"
                : i === drill.question.answer
                  ? "correct"
                  : i === st.drillSelected
                    ? "wrong"
                    : "idle";
              return (
                <OptionButton
                  key={`${option}-${i}`}
                  option={option}
                  state={visual}
                  disabled={answered}
                  onClick={() =>
                    dispatch({
                      type: "answer-drill",
                      index: i,
                      correct: i === drill.question.answer,
                    })
                  }
                />
              );
            })}
          </div>

          {st.drillCorrect !== null && (
            <div
              className={cn(
                "rounded-xl px-3 py-2.5 text-sm",
                st.drillCorrect
                  ? "bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                  : "bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
              )}
            >
              <p className="flex items-center gap-1.5 font-bold">
                {st.drillCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" /> {t("fix.correct")}
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4" /> {t("fix.wrong")}
                  </>
                )}
              </p>
              <div dir={plan.dir} className="mt-1">
                <MathText className="text-[13px] text-inherit">
                  {drill.question.explain}
                </MathText>
              </div>
            </div>
          )}

          {st.drillCorrect !== null && (
            <button
              type="button"
              onClick={() => dispatch({ type: "to-retry" })}
              className="btn-primary min-h-[44px] w-full text-sm"
            >
              {t("fix.toRetry")} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          )}
        </section>
      )}

      {st.step === 3 && (
        <section className="card space-y-3 p-4">
          <div>
            <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
              {t("fix.retryTitle")}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {t("fix.retryHint")}
            </p>
          </div>

          <QuestionBlock question={{ q: plan.original.q }} dir={plan.dir} />

          {originalHasOptions && plan.original.options && plan.original.answer !== null ? (
            <div className="space-y-2">
              {plan.original.options.map((option, i) => {
                const answered = st.retrySelected !== null;
                const visual = !answered
                  ? "idle"
                  : i === plan.original.answer
                    ? "correct"
                    : i === st.retrySelected
                      ? "wrong"
                      : "idle";
                return (
                  <OptionButton
                    key={`${option}-${i}`}
                    option={option}
                    state={visual}
                    disabled={st.resolved}
                    onClick={() =>
                      dispatch({
                        type: "answer-retry",
                        index: i,
                        correct: i === plan.original.answer,
                      })
                    }
                  />
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {!showAnswer && !st.resolved && (
                <button
                  type="button"
                  onClick={() => setShowAnswer(true)}
                  className="btn-ghost min-h-[44px] w-full text-xs"
                >
                  <BookOpen className="h-4 w-4" /> {t("fix.showAnswer")}
                </button>
              )}
              {showAnswer && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-900 dark:bg-emerald-950/30">
                  <p className="mb-1 text-[10.5px] font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                    {t("fix.explanation")}
                  </p>
                  <div dir={plan.dir}>
                    <MathText className="text-[13px]">
                      {plan.original.explanation || plan.original.correctAnswer}
                    </MathText>
                  </div>
                </div>
              )}
              {showAnswer && !st.resolved && (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => dispatch({ type: "self-retry", correct: true })}
                    className="btn min-h-[44px] bg-emerald-500 text-xs text-white"
                  >
                    <CheckCircle2 className="h-4 w-4" /> {t("fix.selfYes")}
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch({ type: "self-retry", correct: false })}
                    className="btn-ghost min-h-[44px] text-xs"
                  >
                    <XCircle className="h-4 w-4" /> {t("fix.selfNo")}
                  </button>
                </div>
              )}
            </div>
          )}

          {st.retryCorrect === false && !st.resolved && (
            <p className="rounded-xl bg-amber-50 px-3 py-2 text-[12px] font-semibold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
              {t("fix.wrong")}
            </p>
          )}

          {st.resolved && (
            <div className="animate-pop rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-center dark:border-emerald-800 dark:bg-emerald-950/40">
              <p className="flex items-center justify-center gap-1.5 text-sm font-extrabold text-emerald-800 dark:text-emerald-200">
                <CheckCircle2 className="h-4 w-4" /> {t("fix.resolved")}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                {t("fix.resolvedSub")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {plan.lessonSlug && (
                  <Link
                    href={`/lessons/${encodeURIComponent(plan.lessonSlug)}`}
                    className="btn-ghost min-h-[44px] flex-1 text-xs"
                  >
                    <BookOpen className="h-4 w-4" /> {t("fix.openFiche")}
                  </Link>
                )}
                <Link href={backHref} className="btn-primary min-h-[44px] flex-1 text-xs">
                  {backHref === "/weak-training" ? t("fix.backWeak") : t("fix.backMistakes")}
                </Link>
              </div>
            </div>
          )}
        </section>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            dispatch({ type: "reset" });
            setShowAnswer(false);
          }}
          className="btn-ghost min-h-[44px] flex-1 text-xs"
        >
          <RotateCcw className="h-4 w-4" /> {t("quickQuiz.restart")}
        </button>
        <Link href="/mistakes" className="btn-ghost min-h-[44px] flex-1 text-xs">
          {t("fix.backMistakes")}
        </Link>
      </div>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed inset-x-4 bottom-24 z-50 mx-auto max-w-sm animate-pop rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-center text-xs font-extrabold text-emerald-800 shadow-lg dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
        >
          ✓ {t("fix.resolvedToast")}
        </div>
      )}
    </div>
  );
}
