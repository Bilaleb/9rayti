"use client";

import { useEffect, useMemo, useState } from "react";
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
  findLesson,
  getLocalizedLesson,
  lessonAllowedForProfile,
  lessonsFor,
  pickFor,
  SUBJECTS,
} from "@/lib/content";
import { buildStudyCards, customToEngineCard } from "@/lib/content/flashcards-build";
import {
  buildChoices,
  seededShuffle,
  type EngineCard,
} from "@/lib/content/flashcards-engine";
import { isBadConclusion, isTemplateQuestion } from "@/lib/content/flashcards-quality";
import { loadCustomFlashcards, type CustomFlashcard } from "@/lib/customFlashcards";
import { addMistakes } from "@/lib/mistakes";
import { captureMistake } from "@/lib/flagship/vaultStore";
import { getTextDir, textAlignClass } from "@/lib/flashcardText";
import MathText from "@/components/MathText";

type Srs = { interval: number; due: number; ease: number; reps: number };
type Mode = "flip" | "choice";

const KEY = "9rayti:flashcards:v1";

function loadSrs(): Record<string, Srs> {
  if (typeof window === "undefined") return {};
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}
function saveSrs(s: Record<string, Srs>) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore private-mode quota errors */
  }
}
function today() {
  return Math.floor(Date.now() / 86400000);
}

export default function FlashcardsPage() {
  const { state, t } = useApp();
  const [srs, setSrs] = useState<Record<string, Srs>>({});
  const [session, setSession] = useState<EngineCard[]>([]);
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
    if (slug && lessonsFor(state.profile).some((lesson) => lesson.slug === slug)) {
      setLessonFilter(slug);
    }
    setCustomOnly(params.get("custom") === "1");
    // Read the URL once on mount; profile changes must not re-apply old query params.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setCustom(loadCustomFlashcards());
  }, []);

  useEffect(() => {
    setSrs(loadSrs());
  }, []);

  const builtInCards = useMemo(
    () => buildStudyCards(state.profile, state.lang),
    [state.profile, state.lang]
  );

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

  const allCards = useMemo<EngineCard[]>(() => {
    const out: EngineCard[] = [];
    if (!customOnly) {
      for (const card of builtInCards) {
        if (lessonFilter && card.slug !== lessonFilter) continue;
        out.push(card);
      }
    }
    if (!lessonFilter) {
      const allowed = state.profile
        ? new Set(builtInCards.map((card) => card.subject))
        : null;
      for (const item of custom) {
        if (allowed && !allowed.has(item.subject)) continue;
        if (!item.q?.trim() || !item.answer?.trim() || !item.explain?.trim()) continue;
        if (isBadConclusion(item.explain, item.answer) || isTemplateQuestion(item.q)) continue;
        out.push(customToEngineCard(item, state.profile));
      }
    }
    return out;
  }, [builtInCards, custom, customOnly, lessonFilter, state.profile]);

  const cards = useMemo<EngineCard[]>(() => {
    if (subjectFilter === "all") return allCards;
    return allCards.filter((card) => card.subject === subjectFilter);
  }, [allCards, subjectFilter]);

  const dueCards = useMemo(() => {
    const now = today();
    return cards.filter((card) => {
      const scheduled = srs[card.id];
      return !scheduled || scheduled.due <= now;
    });
  }, [cards, srs]);

  const allDueCards = useMemo(() => {
    const now = today();
    return allCards.filter((card) => {
      const scheduled = srs[card.id];
      return !scheduled || scheduled.due <= now;
    });
  }, [allCards, srs]);

  const subjectPills = useMemo(() => {
    const subjectIds = Array.from(new Set(allCards.map((card) => card.subject)));
    const ordered = SUBJECTS.filter((subject) => subjectIds.includes(subject.id));
    const now = today();
    return [
      { id: "all", label: t("flashcards.all") ?? "Toutes", due: allDueCards.length },
      ...ordered.map((subject) => ({
        id: subject.id,
        label: pickFor(
          subject.id,
          subject.name,
          contentLangFor(state.lang, state.profile),
          state.profile?.track
        ),
        due: allCards.filter(
          (card) =>
            card.subject === subject.id &&
            (!srs[card.id] || srs[card.id].due <= now)
        ).length,
      })),
    ];
  }, [allCards, allDueCards, srs, state.lang, state.profile, t]);

  useEffect(() => {
    if (subjectFilter !== "all" && !allCards.some((card) => card.subject === subjectFilter)) {
      setSubjectFilter("all");
    }
  }, [allCards, subjectFilter]);

  const startSession = () => {
    const seed = `${today()}:${subjectFilter}:${lessonFilter || "all"}:${customOnly ? "custom" : "all"}`;
    const shuffled = seededShuffle(dueCards, seed).slice(0, 20);
    setSession(shuffled);
    setIdx(0);
    setRevealed(false);
    setPicked(null);
    setAnswered(0);
    setCorrect(0);
    setMissed(0);
  };

  useEffect(() => {
    setSession([]);
    setIdx(0);
    setRevealed(false);
    setPicked(null);
  }, [lessonFilter, customOnly, subjectFilter]);

  useEffect(() => {
    if (session.length === 0 && dueCards.length > 0) startSession();
    // startSession is intentionally triggered when the active deck becomes non-empty.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.length, dueCards.length]);

  const schedule = (card: EngineCard, quality: number) => {
    const prev = srs[card.id] || { interval: 0, due: today(), ease: 2.5, reps: 0 };
    let interval = prev.interval;
    let ease = prev.ease;
    let reps = prev.reps;

    if (quality < 3) {
      reps = 0;
      interval = 1;
      ease = Math.max(1.3, ease - 0.2);
    } else {
      if (quality >= 5) {
        interval = prev.reps === 0 ? 7 : Math.max(prev.interval + 1, Math.round(prev.interval * 2.2));
        ease = Math.min(3, ease + 0.15);
      } else {
        interval = prev.reps === 0 ? 3 : Math.max(prev.interval + 1, Math.round(prev.interval * 1.5));
        ease = Math.max(1.3, ease - 0.05);
      }
      reps = prev.reps + 1;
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
    const current = session[idx];
    if (!current) return;
    schedule(current, quality);
    advance();
  };

  const card = session[idx];
  const choices = useMemo(() => {
    if (!card) return null;
    try {
      return buildChoices(card, allCards);
    } catch {
      return null;
    }
  }, [card, allCards]);

  const options = choices?.options || [];
  const correctIndex = choices?.correctIndex ?? -1;
  const cardDir = card ? getTextDir(card.q, card.lang) : "ltr";
  const cardAlign = textAlignClass(cardDir);
  const explainDir = card ? getTextDir(card.explain, card.lang) : "ltr";
  const explainAlign = textAlignClass(explainDir);

  const choose = (optionIndex: number) => {
    if (!card || picked !== null || !choices) return;
    if (optionIndex < 0 || optionIndex >= choices.options.length) return;
    setPicked(optionIndex);
    const isCorrect = optionIndex === choices.correctIndex;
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
      captureMistake({
        questionId: `flashcard:${card.id}`,
        subject: card.subject || "general",
        lessonId: card.slug,
        questionText: card.q,
        userWrongAnswer: choices.options[optionIndex] ?? "",
        correctAnswer: choices.options[choices.correctIndex] ?? card.answer,
        explanation: card.explain,
        options: choices.options,
        language: card.lang === "ar" ? "ar" : "fr",
        level: state.profile?.level,
        track: state.profile?.track,
      });
      schedule(card, 0);
    }
  };

  const accuracy = answered ? Math.round((correct / answered) * 100) : 0;

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (!card) return;
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (mode === "choice") {
        if (picked === null && /^[1-4]$/.test(event.key)) {
          event.preventDefault();
          choose(Number(event.key) - 1);
        } else if (
          picked !== null &&
          (event.key === "Enter" || event.key === "ArrowRight" || event.key === "ArrowDown")
        ) {
          event.preventDefault();
          advance();
        }
      } else if (!revealed) {
        if (event.key === " " || event.code === "Space" || event.key === "Enter") {
          event.preventDefault();
          setRevealed(true);
        }
      } else if (event.key === "1") {
        event.preventDefault();
        rate(0);
      } else if (event.key === "2") {
        event.preventDefault();
        rate(3);
      } else if (event.key === "3") {
        event.preventDefault();
        rate(5);
      } else if (event.key === "Enter" || event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        rate(3);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  return (
    <div className="fade-up scroll-mt-32 space-y-4 pt-3">
      <div className="flex items-center justify-between gap-2">
        <Link
          href={lessonFilter ? `/lessons/${lessonFilter}` : "/lessons"}
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
        </Link>
        <span className="chip bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {dueCards.length} {t("flashcards.due")}
        </span>
      </div>

      <header className="space-y-1">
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
        <div className="scroll-mt-28 flex gap-2 overflow-x-auto pb-1">
          {subjectPills.map((pill) => (
            <button
              key={pill.id}
              type="button"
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

      <div className="scroll-mt-28 flex flex-wrap items-center justify-between gap-2">
        <div className="flex rounded-full bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => {
              setMode("flip");
              setPicked(null);
              setRevealed(false);
            }}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              mode === "flip"
                ? "bg-white text-navy shadow-sm dark:bg-slate-700 dark:text-white"
                : "text-slate-500"
            }`}
          >
            <Repeat className="h-3 w-3" /> {t("flashcards.modeFlip")}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("choice");
              setRevealed(false);
              setPicked(null);
            }}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              mode === "choice"
                ? "bg-white text-navy shadow-sm dark:bg-slate-700 dark:text-white"
                : "text-slate-500"
            }`}
          >
            <ListChecks className="h-3 w-3" /> {t("flashcards.modeChoice")}
          </button>
        </div>
        {mode === "choice" && answered > 0 && (
          <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {t("flashcards.accuracy")}:{" "}
            <strong className="text-navy dark:text-slate-100">{accuracy}%</strong>
            {missed > 0 && (
              <span className="ms-2 text-rose-500">
                · {missed} {t("mistakes.count")}
              </span>
            )}
          </span>
        )}
      </div>

      {session.length === 0 || !card ? (
        dueCards.length === 0 ? (
          <div className="card p-6 text-center">
            <p className="text-3xl">🎉</p>
            <p className="mt-2 text-sm font-bold text-navy dark:text-slate-100">
              {t("flashcards.allDone")}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t("flashcards.comeBack")}
            </p>
            <button
              type="button"
              onClick={() => {
                setSrs({});
                saveSrs({});
              }}
              className="btn-ghost mt-3"
            >
              <RotateCcw className="h-4 w-4" /> {t("flashcards.reset")}
            </button>
          </div>
        ) : (
          <div className="card p-6 text-center">
            <button type="button" onClick={startSession} className="btn-primary">
              {t("flashcards.start")} ({Math.min(20, dueCards.length)})
            </button>
          </div>
        )
      ) : (
        <div className="card p-4 pt-5 sm:p-5">
          <div
            dir="ltr"
            className="mb-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
          >
            <div
              className="h-full rounded-full bg-orange transition-all"
              style={{ width: `${((idx + 1) / session.length) * 100}%` }}
            />
          </div>
          <p
            dir="ltr"
            className="mb-2 inline-block text-[10.5px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500"
          >
            {idx + 1} / {session.length}
          </p>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-orange">
            {mode === "flip" ? (revealed ? t("flashcards.verso") : t("flashcards.recto")) : t("flashcards.modeChoice")}
          </p>
          <div
            dir={cardDir}
            className={`text-base font-semibold text-navy dark:text-slate-100 ${cardAlign}`}
          >
            <MathText className={cardAlign}>{card.q}</MathText>
          </div>

          {mode === "choice" ? (
            <>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {options.map((option, index) => {
                  const isPicked = picked === index;
                  const isRight = index === correctIndex;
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
                      type="button"
                      key={`${option}-${index}`}
                      onClick={() => choose(index)}
                      disabled={picked !== null}
                      dir={cardDir}
                      className={`flex items-start gap-2 rounded-xl border px-3 py-2.5 text-start text-[12.5px] font-semibold transition ${cardAlign} ${tone}`}
                    >
                      <span
                        dir="ltr"
                        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-slate-100 text-[10px] font-black dark:bg-slate-700"
                      >
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span dir={cardDir} className={`min-w-0 ${cardAlign}`}>
                        <MathText className={cardAlign}>{option}</MathText>
                      </span>
                    </button>
                  );
                })}
              </div>

              {picked !== null && (
                <div className="mt-3 space-y-2">
                  <p
                    className={`flex items-center gap-1.5 text-xs font-bold ${
                      picked === correctIndex ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {picked === correctIndex ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> {t("flashcards.correct")}
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" /> {t("flashcards.wrong")}
                      </>
                    )}
                  </p>
                  {picked !== correctIndex && (
                    <div
                      dir={cardDir}
                      className={`rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 dark:border-emerald-800 dark:bg-emerald-950/30 ${cardAlign}`}
                    >
                      <p className="mb-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                        {t("flashcards.rightAnswer")}
                      </p>
                      <div dir={cardDir} className={`text-[12px] font-bold text-emerald-900 dark:text-emerald-100 ${cardAlign}`}>
                        <MathText className={cardAlign}>{card.answer}</MathText>
                      </div>
                    </div>
                  )}
                  <div
                    dir={explainDir}
                    className={`rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 dark:border-amber-800 dark:bg-amber-950/30 ${explainAlign}`}
                  >
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                      {t("flashcards.retain")}
                    </p>
                    <div
                      dir={explainDir}
                      className={`text-[11.5px] text-amber-900 dark:text-amber-100 ${explainAlign}`}
                    >
                      <MathText className={explainAlign}>{card.explain}</MathText>
                    </div>
                  </div>
                  {picked !== correctIndex && (
                    <Link href="/mistakes" className="inline-block text-[10.5px] font-bold text-orange">
                      {t("flashcards.sentToMistakes")} →
                    </Link>
                  )}
                  <button type="button" onClick={advance} className="btn-primary w-full text-sm">
                    {t("flashcards.next")}
                  </button>
                </div>
              )}
            </>
          ) : !revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="btn-primary mt-4 w-full"
            >
              {t("flashcards.showAnswer")}
            </button>
          ) : (
            <>
              <div
                dir={cardDir}
                className={`mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-800 dark:bg-emerald-950/40 ${cardAlign}`}
              >
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                  {t("flashcards.rightAnswer")}
                </p>
                <div
                  dir={cardDir}
                  className={`text-sm font-bold text-emerald-900 dark:text-emerald-200 ${cardAlign}`}
                >
                  <MathText className={cardAlign}>{card.answer}</MathText>
                </div>
              </div>
              <div
                dir={explainDir}
                className={`mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 dark:border-amber-800 dark:bg-amber-950/30 ${explainAlign}`}
              >
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wide text-amber-700 dark:text-amber-300">
                  {t("flashcards.retain")}
                </p>
                <div
                  dir={explainDir}
                  className={`text-[11.5px] text-amber-900 dark:text-amber-100 ${explainAlign}`}
                >
                  <MathText className={explainAlign}>{card.explain}</MathText>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => rate(0)}
                  className="rounded-xl bg-rose-500 px-2 py-2 text-[11px] font-bold text-white"
                >
                  {t("flashcards.againDays")}
                </button>
                <button
                  type="button"
                  onClick={() => rate(3)}
                  className="rounded-xl bg-orange px-2 py-2 text-[11px] font-bold text-white"
                >
                  {t("flashcards.hardDays")}
                </button>
                <button
                  type="button"
                  onClick={() => rate(5)}
                  className="rounded-xl bg-emerald-500 px-2 py-2 text-[11px] font-bold text-white"
                >
                  {t("flashcards.easyDays")}
                </button>
              </div>
            </>
          )}
          <p className="mt-3 text-center text-[10px] text-slate-400 dark:text-slate-500">
            {t("flashcards.keyboardHint")}
          </p>
        </div>
      )}
    </div>
  );
}
