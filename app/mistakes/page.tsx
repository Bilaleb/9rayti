"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookMarked, BookOpen, CopyPlus, Sparkles, Trash2 } from "lucide-react";
import { getMistakes, clearMistakes, type Mistake } from "@/lib/mistakes";
import { addCustomFlashcards } from "@/lib/customFlashcards";
import { useApp } from "@/lib/store";
import {
  chatHref,
  findLessonByText,
  lessonQuizHref,
  vaultCardsForLesson,
  vaultHref,
} from "@/lib/linking";
import type { SubjectId } from "@/lib/types";
import MathText from "@/components/MathText";

export default function MistakesPage() {
  const { state, t } = useApp();
  const [items, setItems] = useState<Mistake[]>([]);
  const [converted, setConverted] = useState(0);
  useEffect(() => { setItems(getMistakes()); }, []);

  return (
    <div className="fade-up space-y-4">
      <div className="flex items-center justify-between">
        <Link href="/exam" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> Retour
        </Link>
        {items.length > 0 && (
                          <button
                  onClick={() => { clearMistakes(); setItems([]); setConverted(0); }}
                  className="text-xs font-bold text-rose-500 dark:text-rose-400"
                >
            <Trash2 className="inline h-3.5 w-3.5" /> Tout effacer
          </button>
        )}
      </div>
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">Carnet d'erreurs</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{items.length} question(s) à revoir</p>
      </header>

      {items.length > 0 && (
        <div className="card flex flex-wrap items-center gap-2 p-3">
          <button
            onClick={() => {
              const added = addCustomFlashcards(
                items.map((m) => ({
                  id: `mistake-${m.examId}-${m.questionIndex}`,
                  subject: m.subject as SubjectId,
                  q: m.prompt,
                  answer: m.solution,
                  explain: `${m.subject} · ${m.date}`,
                  source: "mistake",
                  createdAt: new Date().toISOString(),
                }))
              );
              setConverted(added);
            }}
            className="btn-navy flex-1 text-xs"
          >
            <CopyPlus className="h-4 w-4" /> {t("mistakes.convert")}
          </button>
          {converted > 0 && (
            <Link
              href="/flashcards?custom=1"
              className="btn-ghost text-xs"
            >
              {t("mistakes.viewCards")} ({converted})
            </Link>
          )}
        </div>
      )}

      {items.length === 0 && (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Aucune erreur enregistrée. Bravo !
        </div>
      )}

      <div className="space-y-3">
        {items.map((m, i) => {
          const subject = m.subject as SubjectId;
          const lesson = findLessonByText(subject, m.prompt, state.profile);
          const vault = lesson ? vaultCardsForLesson(lesson)[0] ?? null : null;
          return (
            <details key={i} className="card p-4">
              <summary className="cursor-pointer text-sm font-bold text-navy dark:text-slate-100">
                {m.subject} · {m.date}
              </summary>
              <div className="mt-2 space-y-2">
                <div className="text-sm text-navy dark:text-slate-100">
                  <MathText>{m.prompt}</MathText>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-900 p-3">
                  <MathText>{m.solution}</MathText>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {lesson && (
                    <Link
                      href={lessonQuizHref(lesson.slug)}
                      className="rounded-full bg-navy px-2.5 py-1 text-[10.5px] font-bold text-white"
                    >
                      <BookOpen className="inline h-3 w-3" /> {t("mistakes.train")}
                    </Link>
                  )}
                  {vault && (
                    <Link
                      href={vaultHref(vault.id)}
                      className="rounded-full border border-slate-200 px-2.5 py-1 text-[10.5px] font-bold text-navy dark:border-slate-700 dark:text-slate-100"
                    >
                      <BookMarked className="inline h-3 w-3" /> {t("mistakes.vault")}
                    </Link>
                  )}
                  <Link
                    href={chatHref({
                      subject,
                      lessonSlug: lesson?.slug,
                      lessonTitle: lesson?.title.fr,
                      context: `${m.prompt} ${m.solution}`.slice(0, 1200),
                      question: m.prompt,
                    })}
                    className="rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[10.5px] font-bold text-orange-dark dark:bg-orange-950/40"
                  >
                    <Sparkles className="inline h-3 w-3" /> {t("mistakes.askAi")}
                  </Link>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
