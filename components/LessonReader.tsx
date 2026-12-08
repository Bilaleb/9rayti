"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { isBookmarked, toggleBookmark, getNote, setNote } from "@/lib/bookmarks";
import { useApp } from "@/lib/store";
import { getSubject, lessonQuiz, SUBJECTS, pickFor } from "@/lib/content";
import type { Lesson, Question } from "@/lib/types";
import MathText from "./MathText";
import Quiz from "./Quiz";
import ProgressBar from "./ProgressBar";
import { cn } from "@/lib/utils";

// A lesson counts as validated from 60 % of its quiz (3/5 for the usual quiz).
function passMark(total: number) {
  return Math.ceil(total * 0.6);
}

function Checkpoint({ q }: { q: Question }) {
  const { t } = useApp();
  const [selected, setSelected] = useState<number | null>(null);
  const revealed = selected !== null;

  return (
    <div className="mt-4 rounded-2xl border border-orange/25 bg-orange-soft dark:bg-orange-950/40/60 p-3.5">
      <p className="mb-2 text-[11px] font-black uppercase tracking-wide text-orange-dark">
        {t("lessons.checkpoint")}
      </p>
      <div className="text-sm font-medium text-navy dark:text-slate-100">
        <MathText>{q.q}</MathText>
      </div>
      <div className="mt-2 space-y-1.5">
        {q.options.map((opt, i) => {
          const state = !revealed
            ? "idle"
            : i === q.answer
              ? "correct"
              : i === selected
                ? "wrong"
                : "idle";
          return (
            <button
              key={i}
              type="button"
              disabled={revealed}
              onClick={() => setSelected(i)}
              className={cn(
                "flex w-full items-center gap-2 rounded-lg border bg-white dark:bg-slate-800 px-3 py-2 text-start text-[13px] transition",
                state === "idle" && "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200",
                state === "correct" && "border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200",
                state === "wrong" && "border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200"
              )}
            >
              <span className="font-bold text-slate-400 dark:text-slate-500">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="min-w-0 flex-1">
                <MathText className="text-inherit">{opt}</MathText>
              </span>
            </button>
          );
        })}
      </div>
      {revealed && (
        <p
          className={cn(
            "mt-2 flex items-start gap-1.5 text-xs",
            selected === q.answer ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"
          )}
        >
          {selected === q.answer ? (
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          ) : (
            <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          )}
          <span>
            {selected === q.answer ? t("lessons.correct") : t("lessons.wrong")}{" "}
            {q.explain}
          </span>
        </p>
      )}
    </div>
  );
}

export default function LessonReader({ lesson }: { lesson: Lesson }) {
  const { state, t, saveQuiz, completeLesson } = useApp();
  const [step, setStep] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [quizResult, setQuizResult] = useState<{
    score: number;
    total: number;
  } | null>(null);
  const [bookmarked, setBookmarked] = useState(false);
  const [note, setNoteText] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  useEffect(() => {
    setBookmarked(isBookmarked(lesson.slug));
    setNoteText(getNote(lesson.slug));
  }, [lesson.slug]);
  const passed = quizResult ? quizResult.score >= passMark(quizResult.total) : false;

  const subject = getSubject(lesson.subject);
  const totalSteps = lesson.chunks.length + 1;
  const isQuizStep = step === lesson.chunks.length;
  const chunk = lesson.chunks[step];

  return (
    <div className="fade-up space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/lessons"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
        </Link>
        <span className="chip bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          {subject.emoji} {pickFor(subject.id, subject.name, state.lang)}
        </span>
        <button
          onClick={() => setBookmarked(toggleBookmark(lesson.slug))}
          aria-label="Bookmark"
          className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-navy dark:text-slate-100"
        >
          {bookmarked ? (
            <BookmarkCheck className="h-4 w-4 text-orange" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
        </button>
      </div>

      <div>
        <h1 className="text-xl font-extrabold leading-tight text-navy dark:text-slate-100">
          {pickFor(lesson.subject, lesson.title, state.lang)}
        </h1>
        <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <Clock className="h-3 w-3" /> {lesson.minutes} {t("lessons.minutes")} ·{" "}
          {step + 1}/{totalSteps}
        </p>
        <ProgressBar
          value={((step + (answered || isQuizStep ? 1 : 0)) / totalSteps) * 100}
          className="mt-2.5"
        />
      </div>

      {!isQuizStep ? (
        <>
          <article className="card p-4">
            <p className="text-[11px] font-black uppercase tracking-wide text-orange">
              {step + 1} / {lesson.chunks.length}
            </p>
            <h2 className="mb-2 mt-0.5 text-base font-extrabold text-navy dark:text-slate-100">
              {chunk.title}
            </h2>
            <MathText>{chunk.body}</MathText>

            <Checkpoint key={step} q={chunk.checkpoint} />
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
            <h2 className="text-base font-extrabold text-navy dark:text-slate-100">{t("lessons.quiz")}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">5 questions · {lesson.minutes} min</p>
          </div>

          {!quizResult ? (
            <Quiz
              questions={lessonQuiz(lesson)}
              onComplete={(score, total) => {
                saveQuiz(lesson.slug, score, total);
                if (score >= passMark(total)) completeLesson(lesson.slug);
                setQuizResult({ score, total });
              }}
            />
          ) : (
            <div className="card p-5 text-center">
              <p className="text-3xl">{passed ? "🎉" : "💪"}</p>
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
          )}
        </>
      )}

      {lesson.videos && lesson.videos.length > 0 && (
        <section className="card p-4">
          <h2 className="mb-2 text-sm font-extrabold text-navy dark:text-slate-100">🎬 Vidéos</h2>
          <ul className="space-y-1.5">
            {lesson.videos.map((v, i) => (
              <li key={i}>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-navy dark:text-slate-100 hover:border-orange"
                >
                  <span className="text-orange">▶</span>
                  <span className="min-w-0 flex-1 truncate">
                    {pickFor(lesson.subject, v.title, state.lang)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card p-3">
        <button
          onClick={() => setNoteOpen((o) => !o)}
          className="flex w-full items-center justify-between text-xs font-bold text-navy dark:text-slate-100"
        >
          <span>📝 Notes</span>
          <span className="text-slate-400 dark:text-slate-500">{noteOpen ? "▲" : "▼"}</span>
        </button>
        {noteOpen && (
          <textarea
            value={note}
            onChange={(e) => {
              setNoteText(e.target.value);
              setNote(lesson.slug, e.target.value);
            }}
            placeholder="Tes notes sur cette leçon…"
            rows={4}
            className="mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 text-sm text-navy dark:text-slate-100 outline-none focus:border-orange"
          />
        )}
      </section>

      <p className="pb-1 text-center text-[10.5px] text-slate-400 dark:text-slate-500">
        {SUBJECTS.length} matières · disponible hors ligne
      </p>
    </div>
  );
}
