"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useApp } from "@/lib/store";
import {
  findLesson,
  isArabicSubject,
  isEnglishSubject,
  lessonsFor,
  pickFor,
} from "@/lib/content";
import { FLASHCARDS } from "@/lib/content/flashcards";
import { loadCustomFlashcards, type CustomFlashcard } from "@/lib/customFlashcards";
import type { SubjectId } from "@/lib/types";
import MathText from "@/components/MathText";

type Card = { id: string; slug: string; subject: string; q: string; answer: string; explain: string };
type Srs = { interval: number; due: number; ease: number; reps: number };

const KEY = "9rayti:flashcards:v1";

function loadSrs(): Record<string, Srs> {
  if (typeof window === "undefined") return {};
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}
function saveSrs(s: Record<string, Srs>) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ }
}
function today() { return Math.floor(Date.now() / 86400000); }

export default function FlashcardsPage() {
  const { state, t } = useApp();
  const [srs, setSrs] = useState<Record<string, Srs>>({});
  const [session, setSession] = useState<Card[]>([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [lessonFilter, setLessonFilter] = useState<string | null>(null);
  const [customOnly, setCustomOnly] = useState(false);
  const [custom, setCustom] = useState<CustomFlashcard[]>([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("lesson");
    if (slug && findLesson(slug)) setLessonFilter(slug);
    setCustomOnly(params.get("custom") === "1");
  }, []);

  useEffect(() => {
    setCustom(loadCustomFlashcards());
  }, []);

  const lessonTitle = useMemo(() => {
    if (!lessonFilter) return null;
    const lesson = findLesson(lessonFilter);
    return lesson ? pickFor(lesson.subject, lesson.title, state.lang) : null;
  }, [lessonFilter, state.lang]);

  const cards = useMemo<Card[]>(() => {
    const lessons = lessonsFor(state.profile);
    const out: Card[] = [];
    if (!customOnly) {
      for (const l of lessons) {
        if (lessonFilter && l.slug !== lessonFilter) continue;
        const qs = [...l.chunks.map((c) => c.checkpoint), ...l.extra];
        qs.forEach((q, i) => {
          out.push({ id: `${l.slug}:${i}`, slug: l.slug, subject: l.subject, q: q.q, answer: q.options[q.answer], explain: q.explain });
        });
      }
    }
    if (!lessonFilter) {
      if (!customOnly) {
        const subjects = new Set(lessons.map((l) => l.subject));
        for (const f of FLASHCARDS) {
          if (state.profile && !subjects.has(f.subject)) continue;
          out.push({
            id: `deck:${f.id}`,
            slug: "",
            subject: f.subject,
            q: pickFor(f.subject, f.q, state.lang),
            answer: pickFor(f.subject, f.answer, state.lang),
            explain: pickFor(f.subject, f.explain, state.lang),
          });
        }
      }
      for (const f of custom) {
        out.push({
          id: `custom:${f.id}`,
          slug: "",
          subject: f.subject,
          q: f.q,
          answer: f.answer,
          explain: f.explain,
        });
      }
    }
    return out;
  }, [state.profile, state.lang, lessonFilter, customOnly, custom]);

  useEffect(() => { setSrs(loadSrs()); }, []);

  const dueCards = useMemo(() => {
    const t = today();
    return cards.filter((c) => { const s = srs[c.id]; return !s || s.due <= t; });
  }, [cards, srs]);

  const startSession = useCallback(() => {
    const shuffled = [...dueCards].sort(() => Math.random() - 0.5).slice(0, 20);
    setSession(shuffled);
    setIdx(0);
    setRevealed(false);
  }, [dueCards]);

  useEffect(() => {
    setSession([]);
    setIdx(0);
    setRevealed(false);
  }, [lessonFilter, customOnly]);

  useEffect(() => {
    if (session.length === 0 && dueCards.length > 0) startSession();
  }, [session.length, dueCards.length, startSession]);

  const rate = (quality: number) => {
    const card = session[idx];
    if (!card) return;
    const prev = srs[card.id] || { interval: 0, due: today(), ease: 2.5, reps: 0 };
    let interval = prev.interval;
    let ease = prev.ease;
    let reps = prev.reps;

    // SM-2: quality 0 = À revoir, 2 = Difficile, 5 = Facile.
    if (quality < 3) {
      reps = 0;
      interval = 1;
      ease = Math.max(1.3, ease - 0.2);
    } else {
      reps = prev.reps + 1;
      if (reps === 1) interval = 1;
      else if (reps === 2) interval = 6;
      else interval = Math.max(1, Math.round(prev.interval * ease));
      ease = Math.max(1.3, ease + (quality === 5 ? 0.15 : -0.15));
    }

    const next: Srs = { interval, due: today() + interval, ease, reps };
    const updated = { ...srs, [card.id]: next };
    setSrs(updated);
    saveSrs(updated);
    if (idx + 1 < session.length) { setIdx(idx + 1); setRevealed(false); }
    else { setSession([]); setIdx(0); setRevealed(false); }
  };

  const card = session[idx];
  const cardDir = card
    ? isEnglishSubject(card.subject as SubjectId)
      ? "ltr"
      : isArabicSubject(card.subject as SubjectId)
        ? "rtl"
        : undefined
    : undefined;

  return (
    <div className="fade-up space-y-4">
      <div className="flex items-center justify-between">
        <Link
          href={lessonFilter ? `/lessons/${lessonFilter}` : "/lessons"}
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
        </Link>
        <span className="chip bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          {dueCards.length} {t("flashcards.due")}
        </span>
      </div>

      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
          {t("flashcards.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {lessonTitle
            ? `${t("flashcards.filtered")} · ${lessonTitle}`
            : customOnly
              ? t("flashcards.custom")
              : t("flashcards.sub")}
        </p>
      </header>

      {dueCards.length === 0 ? (
        <div className="card p-6 text-center">
          <p className="text-3xl">🎉</p>
          <p className="mt-2 text-sm font-bold text-navy dark:text-slate-100">{t("flashcards.allDone")}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t("flashcards.comeBack")}</p>
          <button onClick={() => { setSrs({}); saveSrs({}); }} className="btn-ghost mt-3">
            <RotateCcw className="h-4 w-4" /> {t("flashcards.reset")}
          </button>
        </div>
      ) : session.length === 0 ? (
        <div className="card p-6 text-center">
          <button onClick={startSession} className="btn-primary">
            {t("flashcards.start")} ({Math.min(20, dueCards.length)})
          </button>
        </div>
      ) : (
        <div className="card p-5">
          <p className="mb-1 text-[10.5px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {idx + 1} / {session.length}
          </p>
          <div dir={cardDir} className="text-base font-semibold text-navy dark:text-slate-100">
            <MathText>{card.q}</MathText>
          </div>

          {!revealed ? (
            <button onClick={() => setRevealed(true)} className="btn-primary mt-4 w-full">
              {t("flashcards.showAnswer")}
            </button>
          ) : (
            <>
              <div
                dir={cardDir}
                className="mt-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3"
              >
                <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  <MathText>{card.answer}</MathText>
                </p>
                <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-200">
                  <MathText>{card.explain}</MathText>
                </p>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <button onClick={() => rate(0)} className="rounded-xl bg-rose-500 px-2 py-2 text-xs font-bold text-white">{t("flashcards.again")}</button>
                <button onClick={() => rate(2)} className="rounded-xl bg-orange px-2 py-2 text-xs font-bold text-white">{t("flashcards.hard")}</button>
                <button onClick={() => rate(5)} className="rounded-xl bg-emerald-500 px-2 py-2 text-xs font-bold text-white">{t("flashcards.easy")}</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
