"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useApp } from "@/lib/store";
import { SUBJECTS, getSubject } from "@/lib/content";
import { pickFor } from "@/lib/content/subjects";
import { weakSubjects } from "@/lib/weakTopics";

export default function StatsPage() {
  const { state } = useApp();
  const completed = state.completed.length;
  const quizEntries = Object.entries(state.quiz);
  const quizAvg =
    quizEntries.length === 0
      ? 0
      : Math.round(
          (quizEntries.reduce((s, [, v]) => s + v.score / v.total, 0) / quizEntries.length) * 100
        );
  const examEntries = Object.entries(state.exams);
  const examAvg =
    examEntries.length === 0
      ? 0
      : Math.round(examEntries.reduce((s, [, v]) => s + v, 0) / examEntries.length);

  const weak = weakSubjects(state, state.profile);

  return (
    <div className="fade-up space-y-4">
      <Link href="/more" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> Retour
      </Link>
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">Statistiques</h1>
      </header>

      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4 text-center">
          <p className="text-2xl font-black text-navy dark:text-slate-100">{completed}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Leçons validées</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-black text-navy dark:text-slate-100">{state.streakCount}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Jours de suite</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-black text-navy dark:text-slate-100">{quizAvg}%</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Moyenne quiz</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-black text-navy dark:text-slate-100">{examAvg || "—"}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">Moyenne examens</p>
        </div>
      </div>

      {weak.length > 0 && (
        <section className="card p-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">À renforcer</p>
          <ul className="space-y-1.5">
            {weak.map((id) => (
              <li key={id} className="text-sm text-navy dark:text-slate-100">
                <Link href={`/lessons?subject=${id}`} className="hover:underline">
                  • {SUBJECTS.find((s) => s.id === id)?.emoji} {pickFor(id, getSubject(id).name, state.lang)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="text-[10.5px] text-slate-400 dark:text-slate-500">Continue à t'entraîner pour faire monter ces chiffres !</p>
    </div>
  );
}
