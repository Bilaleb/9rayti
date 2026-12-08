"use client";

import Link from "next/link";
import { ALL_LESSONS, pickFor, SUBJECTS } from "@/lib/content";
import { useApp } from "@/lib/store";

function LessonList({ subject, levels }: { subject: string; levels: string[] }) {
  const { state } = useApp();
  const lessons = ALL_LESSONS.filter(
    (l) => l.subject === subject && l.levels.some((lv) => levels.includes(lv))
  );
  if (lessons.length === 0) return null;
  return (
    <div className="space-y-2">
      {lessons.map((l) => {
        const s = SUBJECTS.find((x) => x.id === l.subject)!;
        return (
          <Link
            key={l.slug}
            href={`/lessons/${l.slug}`}
            className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow-card"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-base" style={{ background: s.bg }}>
              {s.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-navy dark:text-slate-100">
                {pickFor(l.subject, l.title, state.lang)}
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                {pickFor(l.subject, l.summary, state.lang)}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default function BacLibrePage() {
  const { state } = useApp();
  return (
    <div className="fade-up space-y-5">
      <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">Bac Libre</h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Parcours pour les candidats libres (PC, SVT, Sciences Maths).
      </p>

      <section className="card p-4 space-y-2">
        <h2 className="text-sm font-bold text-navy dark:text-slate-100">Examen Régional</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">Français, Islamique, Arabe (2ème Bac) + Histoire-Géographie (1ère Bac).</p>
        <LessonList subject="fr" levels={["2bac"]} />
        <LessonList subject="islamique" levels={["2bac"]} />
        <LessonList subject="ar" levels={["2bac"]} />
        <LessonList subject="histgeo" levels={["1bac"]} />
      </section>

      <section className="card p-4 space-y-2">
        <h2 className="text-sm font-bold text-navy dark:text-slate-100">Examen National</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">Mathématiques, Physique-Chimie, SVT, Philosophie, Anglais (2ème Bac).</p>
        <LessonList subject="math" levels={["2bac"]} />
        <LessonList subject="pc" levels={["2bac"]} />
        <LessonList subject="svt" levels={["2bac"]} />
        <LessonList subject="si" levels={["2bac"]} />
        <LessonList subject="philo" levels={["2bac"]} />
        <LessonList subject="en" levels={["2bac"]} />
      </section>
    </div>
  );
}