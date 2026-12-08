"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Trash2 } from "lucide-react";
import { getMistakes, clearMistakes, type Mistake } from "@/lib/mistakes";
import MathText from "@/components/MathText";

export default function MistakesPage() {
  const [items, setItems] = useState<Mistake[]>([]);
  useEffect(() => { setItems(getMistakes()); }, []);

  return (
    <div className="fade-up space-y-4">
      <div className="flex items-center justify-between">
        <Link href="/exam" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> Retour
        </Link>
        {items.length > 0 && (
          <button
            onClick={() => { clearMistakes(); setItems([]); }}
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

      {items.length === 0 && (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Aucune erreur enregistrée. Bravo !
        </div>
      )}

      <div className="space-y-3">
        {items.map((m, i) => (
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
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
