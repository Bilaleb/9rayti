"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useApp } from "@/lib/store";
import { lessonsFor, pickFor } from "@/lib/content";
import { FLASHCARDS } from "@/lib/content/flashcards";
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
  const { state } = useApp();
  const [srs, setSrs] = useState<Record<string, Srs>>({});
  const [session, setSession] = useState<Card[]>([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const cards = useMemo<Card[]>(() => {
    const lessons = lessonsFor(state.profile);
    const out: Card[] = [];
    for (const l of lessons) {
      const qs = [...l.chunks.map((c) => c.checkpoint), ...l.extra];
      qs.forEach((q, i) => {
        out.push({ id: `${l.slug}:${i}`, slug: l.slug, subject: l.subject, q: q.q, answer: q.options[q.answer], explain: q.explain });
      });
    }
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
    return out;
  }, [state.profile, state.lang]);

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
    if (session.length === 0 && dueCards.length > 0) startSession();
  }, [session.length, dueCards.length, startSession]);

  const rate = (quality: number) => {
    const card = session[idx];
    if (!card) return;
    const prev = srs[card.id] || { interval: 0, due: today(), ease: 2.5, reps: 0 };
    let interval = prev.interval;
    let ease = prev.ease;
    if (quality < 2) {
      interval = 1;
      ease = Math.max(1.3, ease - 0.2);
    } else {
      if (prev.reps === 0) interval = 1;
      else if (prev.reps === 1) interval = 6;
      else interval = Math.round(prev.interval * ease);
      ease = Math.max(1.3, ease + (quality === 3 ? 0.15 : 0));
    }
    const next: Srs = { interval, due: today() + interval, ease, reps: prev.reps + 1 };
    const updated = { ...srs, [card.id]: next };
    setSrs(updated);
    saveSrs(updated);
    if (idx + 1 < session.length) { setIdx(idx + 1); setRevealed(false); }
    else { setSession([]); setIdx(0); setRevealed(false); }
  };

  const card = session[idx];

  return (
    <div className="fade-up space-y-4">
      <div className="flex items-center justify-between">
        <Link href="/lessons" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> Retour
        </Link>
        <span className="chip bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{dueCards.length} à réviser</span>
      </div>

      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">Flashcards</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Répétition espacée à partir des checkpoints de leçons.</p>
      </header>

      {dueCards.length === 0 ? (
        <div className="card p-6 text-center">
          <p className="text-3xl">🎉</p>
          <p className="mt-2 text-sm font-bold text-navy dark:text-slate-100">Tout est à jour !</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Reviens demain pour de nouvelles cartes.</p>
          <button onClick={() => { setSrs({}); saveSrs({}); }} className="btn-ghost mt-3">
            <RotateCcw className="h-4 w-4" /> Réinitialiser
          </button>
        </div>
      ) : session.length === 0 ? (
        <div className="card p-6 text-center">
          <button onClick={startSession} className="btn-primary">
            Commencer ({Math.min(20, dueCards.length)} cartes)
          </button>
        </div>
      ) : (
        <div className="card p-5">
          <p className="mb-1 text-[10.5px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {idx + 1} / {session.length}
          </p>
          <div className="text-base font-semibold text-navy dark:text-slate-100">
            <MathText>{card.q}</MathText>
          </div>

          {!revealed ? (
            <button onClick={() => setRevealed(true)} className="btn-primary mt-4 w-full">Voir la réponse</button>
          ) : (
            <>
              <div className="mt-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3">
                <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  <MathText>{card.answer}</MathText>
                </p>
                <p className="mt-1 text-xs text-emerald-800">{card.explain}</p>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2">
                <button onClick={() => rate(0)} className="rounded-xl bg-rose-500 px-2 py-2 text-xs font-bold text-white">Again</button>
                <button onClick={() => rate(1)} className="rounded-xl bg-orange px-2 py-2 text-xs font-bold text-white">Hard</button>
                <button onClick={() => rate(2)} className="rounded-xl bg-emerald-500 px-2 py-2 text-xs font-bold text-white">Good</button>
                <button onClick={() => rate(3)} className="rounded-xl bg-navy px-2 py-2 text-xs font-bold text-white">Easy</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
