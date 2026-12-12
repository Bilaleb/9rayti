"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useApp } from "@/lib/store";
import { ALL_LESSONS, SUBJECTS } from "@/lib/content";
import type { Question, SubjectId } from "@/lib/types";
import { recommendedReview } from "@/lib/weakTopics";
import Quiz from "@/components/Quiz";
import ReviewRecommendation from "@/components/ReviewRecommendation";

export default function CheckpointPage() {
  const { state, t } = useApp();
  const [subject, setSubject] = useState<string>("all");
  const [done, setDone] = useState(false);
  const review = recommendedReview(state, state.profile);

  const questions: Question[] = useMemo(() => {
    const out: Question[] = [];
    for (const l of ALL_LESSONS) {
      if (subject !== "all" && l.subject !== subject) continue;
      if (!l.levels.includes(state.profile?.level ?? "2bac")) continue;
      if (!l.tracks.includes(state.profile?.track ?? "pc")) continue;
      for (const c of l.chunks) out.push(c.checkpoint);
      out.push(...l.extra);
    }
    // shuffle
    return out.sort(() => Math.random() - 0.5).slice(0, 20);
  }, [subject, state.profile]);

  return (
    <div className="fade-up space-y-4">
      <div className="flex items-center justify-between">
        <Link href="/lessons" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> Retour
        </Link>
        <span className="chip bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{questions.length} questions</span>
      </div>

      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">Checkpoint</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Quiz rapide à partir des leçons.</p>
      </header>

      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => setSubject("all")}
          className={`rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition ${subject === "all" ? "border-navy bg-navy text-white" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}
        >
          Toutes
        </button>
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSubject(s.id)}
            className={`rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition ${subject === s.id ? "border-navy bg-navy text-white" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}
          >
            {s.emoji} {s.id}
          </button>
        ))}
      </div>

      {questions.length === 0 ? (
        <div className="card p-6 text-center text-sm text-slate-500">Aucune question.</div>
      ) : (
        <>
          <Quiz
            questions={questions}
            title="Checkpoint"
            subject={subject === "all" ? undefined : (subject as SubjectId)}
            onComplete={() => setDone(true)}
          />
          <ReviewRecommendation items={done ? review : []} />
        </>
      )}
    </div>
  );
}