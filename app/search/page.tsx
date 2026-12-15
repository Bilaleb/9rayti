"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { useApp } from "@/lib/store";
import { examsFor, lessonsFor, vaultCardsFor } from "@/lib/content";
import { contentLangFor, pickFor } from "@/lib/content/subjects";

type Result = { kind: string; id: string; title: string; href: string; snippet: string };

export default function SearchPage() {
  const { state, t } = useApp();
  const [q, setQ] = useState("");

  const profile = state.profile;
  const results = useMemo<Result[]>(() => {
    const term = q.trim().toLowerCase();
    if (term.length < 2) return [];
    const out: Result[] = [];
    for (const l of lessonsFor(profile)) {
      const haystack = [l.title.fr, l.title.ar, l.summary.fr, l.summary.ar, ...l.chunks.map((c) => c.title + " " + c.body)].join(" ").toLowerCase();
      if (haystack.includes(term)) {
        out.push({ kind: t("search.kindLesson"), id: l.slug, title: pickFor(l.subject, l.title, contentLangFor(state.lang, profile), profile?.track), href: `/lessons/${l.slug}`, snippet: pickFor(l.subject, l.summary, contentLangFor(state.lang, profile), profile?.track).slice(0, 90) });
      }
    }
    for (const e of examsFor(profile)) {
      const haystack = [e.title.fr, e.title.ar, ...e.questions.map((x) => x.prompt + " " + x.solution)].join(" ").toLowerCase();
      if (haystack.includes(term)) {
        out.push({ kind: t("search.kindExam"), id: e.id, title: pickFor(e.subject, e.title, state.lang), href: `/exam/${e.id}`, snippet: (e.questions[0]?.prompt || "").slice(0, 90) });
      }
    }
    for (const v of vaultCardsFor(profile)) {
      const haystack = [v.title.fr, v.title.ar, ...v.rules].join(" ").toLowerCase();
      if (haystack.includes(term)) {
        out.push({ kind: t("search.kindCard"), id: v.id, title: pickFor(v.topic, v.title, contentLangFor(state.lang, profile), profile?.track), href: `/vault`, snippet: (v.rules[0] || "").slice(0, 90) });
      }
    }
    return out.slice(0, 40);
  }, [q, state.lang, profile]);

  return (
    <div className="fade-up space-y-4">
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("search.pageTitle")}</h1>
      </header>
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search.placeholder")} className="input ps-10" autoFocus />
      </div>
      {q.trim().length >= 2 && <p className="text-xs text-slate-500 dark:text-slate-400">{results.length} {t("search.results")}</p>}
      <div className="space-y-2">
        {results.map((r) => (
          <Link key={r.kind + r.id} href={r.href} className="card block p-3">
            <div className="flex items-center gap-2">
              <span className="chip bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">{r.kind}</span>
              <p className="text-sm font-bold text-navy dark:text-slate-100">{r.title}</p>
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">{r.snippet}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
