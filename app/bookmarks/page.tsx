"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { useApp } from "@/lib/store";
import { ALL_LESSONS, lessonAllowedForProfile } from "@/lib/content";
import { contentLangFor, pickFor } from "@/lib/content/subjects";
import { getBookmarks, toggleBookmark, getNote, setNote } from "@/lib/bookmarks";
import { getAiNotes, clearAiNotes, type AiNote } from "@/lib/aiNotes";

export default function BookmarksPage() {
  const { state, t } = useApp();
  const [slugs, setSlugs] = useState<string[]>([]);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [aiNotes, setAiNotes] = useState<AiNote[]>([]);

  useEffect(() => {
    const refresh = () => {
      const s = getBookmarks();
      setSlugs(s);
      const n: Record<string, string> = {};
      s.forEach((slug) => { n[slug] = getNote(slug); });
      setNotes(n);
      setAiNotes(getAiNotes());
    };
    refresh();
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const lessons = slugs
    .map((slug) => ALL_LESSONS.find((l) => l.slug === slug))
    .filter((lesson): lesson is NonNullable<typeof lesson> => !!lesson)
    .filter((lesson) => lessonAllowedForProfile(lesson, state.profile));

  return (
    <div className="fade-up space-y-4">
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("bookmarks.title")}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{lessons.length} {t("bookmarks.count")}</p>
      </header>

      {lessons.length === 0 && (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("bookmarks.empty")}
        </div>
      )}

      <div className="space-y-3">
        {lessons.map((lesson) => (
          <div key={lesson.slug} className="card p-4">
            <div className="flex items-start justify-between gap-2">
              <Link href={`/lessons/${lesson.slug}`} className="min-w-0 flex-1">
                <p className="text-sm font-bold text-navy dark:text-slate-100">{pickFor(lesson.subject, lesson.title, contentLangFor(state.lang, state.profile), state.profile?.track)}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{lesson.minutes} min</p>
              </Link>
              <button
                onClick={() => { toggleBookmark(lesson.slug); setSlugs(getBookmarks()); }}
                aria-label={t("bookmarks.remove")}
                className="grid h-8 w-8 place-items-center rounded-full text-rose-500 dark:text-rose-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <textarea
              value={notes[lesson.slug] || ""}
              onChange={(e) => { setNote(lesson.slug, e.target.value); setNotes((n) => ({ ...n, [lesson.slug]: e.target.value })); }}
              placeholder={t("bookmarks.notePh")}
              rows={2}
              className="mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-xs text-navy dark:text-slate-100 outline-none focus:border-orange"
            />
          </div>
        ))}
      </div>

      {aiNotes.length > 0 && (
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
              {t("bookmarks.aiNotes")}
            </h2>
            <button
              onClick={() => { clearAiNotes(); setAiNotes([]); }}
              className="text-[11px] font-bold text-rose-500 dark:text-rose-400"
            >
              {t("bookmarks.clearAll")}
            </button>
          </div>
          {aiNotes.map((note) => (
            <article key={note.id} className="card p-3">
              <p className="mb-1 text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                {new Date(note.createdAt).toLocaleDateString(state.lang === "ar" ? "ar-MA" : "fr-FR")}
                {note.subject ? ` · ${note.subject}` : ""}
              </p>
              <p className="whitespace-pre-wrap text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {note.text}
              </p>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
