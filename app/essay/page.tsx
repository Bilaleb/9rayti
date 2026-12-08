"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, Sparkles } from "lucide-react";
import { useApp } from "@/lib/store";
import MathText from "@/components/MathText";

export default function EssayPage() {
  const { state } = useApp();
  const [text, setText] = useState("");
  const [subject, setSubject] = useState("philo");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/essay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, subject, lang: state.lang }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Erreur");
      setResult(data.text);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fade-up space-y-4">
      <Link href="/more" className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400">
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> Retour
      </Link>
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">Correction de dissertation</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Colle ta dissertation, l'IA te donne une note et des conseils.</p>
      </header>

      <section className="card p-4 space-y-3">
        <div className="flex gap-2">
          {["philo", "fr"].map((s) => (
            <button
              key={s}
              onClick={() => setSubject(s)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${subject === s ? "border-orange bg-orange-soft dark:bg-orange-950/40 text-orange-dark" : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"}`}
            >
              {s === "philo" ? "Philosophie" : "Français"}
            </button>
          ))}
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder="Colle ta dissertation ici…"
          className="input"
        />
        <button onClick={submit} disabled={loading || text.trim().length < 40} className="btn-primary w-full">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {loading ? "Analyse…" : "Corriger"}
        </button>
        {error && <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{error}</p>}
      </section>

      {result && (
        <section className="card p-4">
          <MathText>{result}</MathText>
        </section>
      )}
    </div>
  );
}
