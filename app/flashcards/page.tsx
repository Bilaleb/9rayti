"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ListChecks,
  Repeat,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useApp } from "@/lib/store";
import {
  contentLangFor,
  deckCardsFor,
  findLesson,
  getLocalizedLesson,
  isArabicSubject,
  isEnglishSubject,
  lessonAllowedForProfile,
  lessonsFor,
  pickFor,
  SUBJECTS,
} from "@/lib/content";
import { FLASHCARDS } from "@/lib/content/flashcards";
import { loadCustomFlashcards, type CustomFlashcard } from "@/lib/customFlashcards";
import { addMistakes } from "@/lib/mistakes";
import type { SubjectId } from "@/lib/types";
import MathText from "@/components/MathText";

type Card = { id: string; slug: string; subject: string; q: string; answer: string; explain: string };
type Srs = { interval: number; due: number; ease: number; reps: number };
type Mode = "flip" | "choice";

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
  const [mode, setMode] = useState<Mode>("flip");
  const [picked, setPicked] = useState<number | null>(null);
  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [missed, setMissed] = useState(0);
  const [lessonFilter, setLessonFilter] = useState<string | null>(null);
  const [customOnly, setCustomOnly] = useState(false);
  const [custom, setCustom] = useState<CustomFlashcard[]>([]);
  const [subjectFilter, setSubjectFilter] = useState<string>("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("lesson");
    if (slug && lessonsFor(state.profile).some((l) => l.slug === slug)) setLessonFilter(slug);
    setCustomOnly(params.get("custom") === "1");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setCustom(loadCustomFlashcards());
  }, []);

  useEffect(() => {
    setSrs(loadSrs());
  }, []);

  const lessonTitle = useMemo(() => {
    if (!lessonFilter) return null;
    const lesson = findLesson(lessonFilter);
    return lesson && lessonAllowedForProfile(lesson, state.profile)
      ? getLocalizedLesson(lesson, {
          uiLang: state.lang,
          arabicOption: state.profile?.arabicOption,
          track: state.profile?.track,
        }).title
      : null;
  }, [lessonFilter, state.lang, state.profile]);

  const allCards = useMemo<Card[]>(() => {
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
        for (const f of deckCardsFor(state.profile)) {
          if (state.profile && !subjects.has(f.subject)) continue;
          out.push({
            id: `deck:${f.id}`,
            slug: "",
            subject: f.subject,
            q: pickFor(f.subject, f.q, contentLangFor(state.lang, state.profile), state.profile?.track),
            answer: pickFor(f.subject, f.answer, contentLangFor(state.lang, state.profile), state.profile?.track),
            explain: pickFor(f.subject, f.explain, contentLangFor(state.lang, state.profile), state.profile?.track),
          });
        }
      }
      const ownSubjects = state.profile ? lessons.length ? new Set(lessons.map((l) => l.subject)) : null : null;
      for (const f of custom) {
        if (ownSubjects && !ownSubjects.has(f.subject)) continue;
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

  const cards = useMemo<Card[]>(() => {
    if (subjectFilter === "all") return allCards;
    return allCards.filter((c) => c.subject === subjectFilter);
  }, [allCards, subjectFilter]);

  const dueCards = useMemo(() => {
    const now = today();
    return cards.filter((c) => { const s = srs[c.id]; return !s || s.due <= now; });
  }, [cards, srs]);

  const allDueCards = useMemo(() => {
    const now = today();
    return allCards.filter((c) => { const s = srs[c.id]; return !s || s.due <= now; });
  }, [allCards, srs]);

  const subjectPills = useMemo(() => {
    const subjectIds = Array.from(new Set(allCards.map((c) => c.subject)));
    const ordered = SUBJECTS.filter((s) => subjectIds.includes(s.id));
    const now = today();
    return [
      { id: "all", label: t("flashcards.all") ?? "Toutes", due: allDueCards.length },
      ...ordered.map((s) => ({
        id: s.id,
        label: pickFor(s.id, s.name, contentLangFor(state.lang, state.profile), state.profile?.track),
        due: allCards.filter((c) => c.subject === s.id && (!srs[c.id] || srs[c.id].due <= now)).length,
      })),
    ];
  }, [allCards, srs, state.lang, state.profile, subjectFilter]);

  const startSession = useCallback(() => {
    const shuffled = [...dueCards].sort(() => Math.random() - 0.5).slice(0, 20);
    setSession(shuffled);
    setIdx(0);
    setRevealed(false);
    setPicked(null);
    setAnswered(0);
    setCorrect(0);
    setMissed(0);
  }, [dueCards]);

  useEffect(() => {
    setSession([]);
    setIdx(0);
    setRevealed(false);
    setPicked(null);
  }, [lessonFilter, customOnly, subjectFilter]);

  useEffect(() => {
    if (session.length === 0 && dueCards.length > 0) startSession();
  }, [session.length, dueCards.length, startSession]);

  const schedule = (card: Card, quality: number) => {
    const prev = srs[card.id] || { interval: 0, due: today(), ease: 2.5, reps: 0 };
    let interval = prev.interval;
    let ease = prev.ease;
    let reps = prev.reps;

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
  };

  const advance = () => {
    setPicked(null);
    setRevealed(false);
    if (idx + 1 < session.length) {
      setIdx(idx + 1);
    } else {
      setSession([]);
      setIdx(0);
    }
  };

  const rate = (quality: number) => {
    const card = session[idx];
    if (!card) return;
    schedule(card, quality);
    advance();
  };

  const card = session[idx];

  function choose(option: string) {
    if (!card || picked !== null) return;
    const index = options.indexOf(option);
    setPicked(index);
    const isCorrect = option === card.answer;
    setAnswered((value) => value + 1);
    if (isCorrect) {
      setCorrect((value) => value + 1);
      schedule(card, 5);
    } else {
      setMissed((value) => value + 1);
      addMistakes([
        {
          id: `flash-${card.id}-${Date.now()}`,
          examId: `flashcard-${card.id}`,
          subject: card.subject || "general",
          questionIndex: 0,
          prompt: card.q,
          solution: card.answer,
          date: new Date().toISOString().slice(0, 10),
          chapter: card.explain,
          source: "manual",
        },
      ]);
      schedule(card, 0);
    }
  }

  const options = useMemo(() => {
    if (!card) return [];
    const all = [...cards, ...session].filter((item) => item.id !== card.id);
    const ordered = [
      ...all.filter((item) => item.subject === card.subject),
      ...all.filter((item) => item.subject !== card.subject),
    ];
    const unique = Array.from(
      new Set(
        ordered
          .map((item) => item.answer)
          .filter((answer) => answer && answer !== card.answer)
      )
    );
    const distractors = unique.slice(0, 12).sort(() => Math.random() - 0.5).slice(0, 3);
    while (distractors.length < 3) distractors.push("—");
    return [card.answer, ...distractors].sort(() => Math.random() - 0.5);
  }, [card?.id, cards, session]);

  const cardDir = card
    ? isEnglishSubject(card.subject as SubjectId)
      ? "ltr"
      : isArabicSubject(card.subject as SubjectId)
        ? "rtl"
        : undefined
    : undefined;

  const accuracy = answered ? Math.round((correct / answered) * 100) : 0;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!card) return;
      if (mode === "choice") {
        if (picked === null && /^[1-4]$/.test(e.key)) {
          const i = Number(e.key) - 1;
          if (options[i]) choose(options[i]);
        } else if (picked !== null && (e.key === "Enter" || e.key === "ArrowRight")) {
          advance();
        }
      } else {
        if (!revealed && e.key === "Enter") {
          setRevealed(true);
        } else if (revealed) {
          if (e.key === "1") rate(0);
          else if (e.key === "2") rate(2);
          else if (e.key === "3") rate(5);
          else if (e.key === "Enter" || e.key === "ArrowRight") advance();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [card, mode, picked, options, revealed, advance, rate]);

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

      {!lessonFilter && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {subjectPills.map((pill) => (
            <button
              key={pill.id}
              onClick={() => setSubjectFilter(pill.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                subjectFilter === pill.id
                  ? "bg-navy text-white dark:bg-slate-700"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {pill.label} · {pill.due}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex rounded-full bg-slate-100 p-1 dark:bg-slate-800">
          <button
            onClick={() => { setMode("flip"); setPicked(null); }}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${mode === "flip" ? "bg-white text-navy shadow-sm dark:bg-slate-700 dark:text-white" : "text-slate-500"}`}
          >
            <Repeat className="h-3 w-3" /> {t("flashcards.modeFlip")}
          </button>
          <button
            onClick={() => { setMode("choice"); setRevealed(false); }}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${mode === "choice" ? "bg-white text-navy shadow-sm dark:bg-slate-700 dark:text-white" : "text-slate-500"}`}
          >
            <ListChecks className="h-3 w-3" /> {t("flashcards.modeChoice")}
          </button>
        </div>
        {mode === "choice" && answered > 0 && (
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {t("flashcards.accuracy")}: <strong className="text-navy dark:text-slate-100">{accuracy}%</strong>
            {missed > 0 && (
              <span className="ms-2 text-rose-500">· {missed} {t("mistakes.count")}</span>
            )}
          </span>
        )}
      </div>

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
          <div className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-orange transition-all"
              style={{ width: `${((idx + 1) / session.length) * 100}%` }}
            />
          </div>
          <p className="mb-1 text-[10.5px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {idx + 1} / {session.length}
          </p>
          <div dir={cardDir} className="text-base font-semibold text-navy dark:text-slate-100">
            <MathText>{card.q}</MathText>
          </div>

          {mode === "choice" ? (
            <>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {options.map((option, index) => {
                  const isPicked = picked === index;
                  const isRight = option === card.answer;
                  const tone =
                    picked === null
                      ? "border-slate-200 bg-white text-navy hover:border-orange dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      : isRight
                        ? "border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200"
                        : isPicked
                          ? "border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200"
                          : "border-slate-200 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-800";
                  return (
                    <button
                      key={`${option}-${index}`}
                      onClick={() => choose(option)}
                      disabled={picked !== null}
                      dir={cardDir}
                      className={`flex items-start gap-2 rounded-xl border px-3 py-2.5 text-start text-[12.5px] font-semibold transition ${tone}`}
                    >
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-slate-100 text-[10px] font-black dark:bg-slate-700">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="min-w-0">
                        <MathText>{option}</MathText>
                      </span>
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <div className="mt-3 space-y-2">
                  <p className={`flex items-center gap-1.5 text-xs font-bold ${picked === options.indexOf(card.answer) ? "text-emerald-600" : "text-rose-600"}`}>
                    {picked === options.indexOf(card.answer) ? (
                      <><CheckCircle2 className="h-4 w-4" /> {t("flashcards.correct")}</>
                    ) : (
                      <><XCircle className="h-4 w-4" /> {t("flashcards.wrong")} — {t("flashcards.rightAnswer")}: <MathText>{card.answer}</MathText></>
                    )}
                  </p>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 dark:border-amber-800 dark:bg-amber-950/30">
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                      {t("flashcards.retain")}
                    </p>
                    <div className="text-[11.5px] text-amber-900 dark:text-amber-100">
                      <MathText>{card.explain}</MathText>
                    </div>
                  </div>
                  {picked !== options.indexOf(card.answer) && (
                    <Link href="/mistakes" className="inline-block text-[10.5px] font-bold text-orange">
                      {t("flashcards.sentToMistakes")} →
                    </Link>
                  )}
                  <button onClick={advance} className="btn-primary w-full text-sm">
                    {t("flashcards.next")}
                  </button>
                </div>
              )}
            </>
          ) : !revealed ? (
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
              </div>
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 dark:border-amber-800 dark:bg-amber-950/30">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                  {t("flashcards.retain")}
                </p>
                <div className="text-[11.5px] text-amber-900 dark:text-amber-100">
                  <MathText>{card.explain}</MathText>
                </div>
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
