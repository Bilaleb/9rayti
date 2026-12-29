"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  CopyPlus,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  clearMistakes,
  deleteMistake,
  getMistakes,
  mistakeId,
  pullMistakes,
  upsertMistake,
  MISTAKES_EVENT,
  type Mistake,
} from "@/lib/mistakes";
import { addCustomFlashcards } from "@/lib/customFlashcards";
import { useApp } from "@/lib/store";
import { SUBJECTS, contentLangFor, pickFor } from "@/lib/content";
import {
  chatHref,
  findLessonByText,
  lessonQuizHref,
  vaultCardsForLesson,
  vaultHref,
} from "@/lib/linking";
import type { SubjectId } from "@/lib/types";
import MathText from "@/components/MathText";
import { fixHref } from "@/lib/fix-weak-spot";
import { Target } from "lucide-react";

type FormState = {
  subject: SubjectId;
  chapter: string;
  prompt: string;
  solution: string;
  note: string;
};

const EMPTY_FORM: FormState = {
  subject: "math",
  chapter: "",
  prompt: "",
  solution: "",
  note: "",
};

export default function MistakesPage() {
  const { state, t } = useApp();
  const [items, setItems] = useState<Mistake[]>([]);
  const [converted, setConverted] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Mistake | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);

  const load = useCallback(() => {
    setItems(getMistakes());
  }, []);

  useEffect(() => {
    load();
    void pullMistakes().then((list) => setItems(list));
    const onChange = () => load();
    window.addEventListener(MISTAKES_EVENT, onChange);
    return () => window.removeEventListener(MISTAKES_EVENT, onChange);
  }, [load]);

  function openAdd() {
    setEditing(null);
    setForm({ ...EMPTY_FORM, subject: "math" });
    setFormError(null);
    setFormOpen(true);
  }

  function openEdit(item: Mistake) {
    setEditing(item);
    setForm({
      subject: (item.subject as SubjectId) ?? "math",
      chapter: item.chapter ?? "",
      prompt: item.prompt,
      solution: item.solution,
      note: item.note ?? "",
    });
    setFormError(null);
    setFormOpen(true);
  }

  function saveForm(e: React.FormEvent) {
    e.preventDefault();
    if (!form.prompt.trim() || !form.solution.trim()) {
      setFormError(t("mistakes.required"));
      return;
    }
    const id = editing?.id ?? mistakeId();
    upsertMistake({
      id,
      examId: editing?.examId ?? `manual-${id}`,
      subject: form.subject,
      questionIndex: 0,
      prompt: form.prompt.trim(),
      solution: form.solution.trim(),
      chapter: form.chapter.trim() || undefined,
      note: form.note.trim() || undefined,
      date: editing?.date ?? new Date().toISOString().slice(0, 10),
      source: "manual",
    });
    setFormOpen(false);
    setEditing(null);
    setForm(EMPTY_FORM);
    load();
  }

  function remove(item: Mistake) {
    if (!window.confirm(t("mistakes.deleteConfirm"))) return;
    deleteMistake(item.id);
    load();
  }

  return (
    <div className="fade-up space-y-4">
      <div className="flex items-center justify-between">
        <Link
          href="/exam"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("mistakes.back")}
        </Link>
        {items.length > 0 && (
          <button
            onClick={() => {
              if (!window.confirm(t("mistakes.clearConfirm"))) return;
              clearMistakes();
              setItems([]);
              setConverted(0);
            }}
            className="text-xs font-bold text-rose-500 dark:text-rose-400"
          >
            <Trash2 className="inline h-3.5 w-3.5" /> {t("mistakes.clearAll")}
          </button>
        )}
      </div>

      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
          Carnet d&apos;erreurs
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {items.length} {t("mistakes.count")}
        </p>
      </header>

      <button onClick={openAdd} className="btn-primary w-full">
        <Plus className="h-4 w-4" /> {t("mistakes.add")}
      </button>

      {formOpen && (
        <form onSubmit={saveForm} className="card space-y-2.5 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
              {editing ? t("mistakes.edit") : t("mistakes.add")}
            </h2>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              aria-label={t("mistakes.cancel")}
              className="grid h-7 w-7 place-items-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {t("mistakes.subject")}
            <select
              value={form.subject}
              onChange={(e) =>
                setForm((f) => ({ ...f, subject: e.target.value as SubjectId }))
              }
              className="input mt-1 w-full"
            >
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.emoji} {pickFor(s.id, s.name, contentLangFor(state.lang, state.profile), state.profile?.track)}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {t("mistakes.chapter")}
            <input
              value={form.chapter}
              onChange={(e) => setForm((f) => ({ ...f, chapter: e.target.value }))}
              className="input mt-1 w-full"
              placeholder={t("mistakes.chapterPh")}
            />
          </label>

          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {t("mistakes.question")}
            <textarea
              value={form.prompt}
              onChange={(e) => setForm((f) => ({ ...f, prompt: e.target.value }))}
              rows={3}
              className="input mt-1 w-full resize-y"
              placeholder={t("mistakes.questionPh")}
            />
          </label>

          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {t("mistakes.answer")}
            <textarea
              value={form.solution}
              onChange={(e) => setForm((f) => ({ ...f, solution: e.target.value }))}
              rows={3}
              className="input mt-1 w-full resize-y"
              placeholder="Ex : $(uv)' = u'v + uv'$"
            />
          </label>

          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {t("mistakes.note")}
            <textarea
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              rows={2}
              className="input mt-1 w-full resize-y"
            />
          </label>

          {formError && (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-800 dark:bg-amber-950/40">
              {formError}
            </p>
          )}

          <div className="flex gap-2">
            <button type="submit" className="btn-navy flex-1 text-xs">
              <Save className="h-4 w-4" /> {t("mistakes.save")}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="btn-ghost text-xs"
            >
              {t("mistakes.cancel")}
            </button>
          </div>
        </form>
      )}

      {items.length > 0 && (
        <div className="card flex flex-wrap items-center gap-2 p-3">
          <button
            onClick={() => {
              const added = addCustomFlashcards(
                items.map((m) => ({
                  id: `mistake-${m.id}`,
                  subject: (m.subject || "math") as SubjectId,
                  q: m.prompt,
                  answer: m.solution,
                  explain: [m.chapter, m.note].filter(Boolean).join(" · ") || `${m.subject} · ${m.date}`,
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
            <Link href="/flashcards?custom=1" className="btn-ghost text-xs">
              {t("mistakes.viewCards")} ({converted})
            </Link>
          )}
        </div>
      )}

      {items.length === 0 && !formOpen && (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("mistakes.empty")}
        </div>
      )}

      <div className="space-y-3">
        {items.map((m) => {
          const subject = (m.subject || "math") as SubjectId;
          const lesson = findLessonByText(subject, m.prompt, state.profile);
          const vault = lesson ? vaultCardsForLesson(lesson)[0] ?? null : null;
          return (
            <details key={m.id} className="card p-4">
              <summary className="flex cursor-pointer items-start justify-between gap-2 text-sm font-bold text-navy dark:text-slate-100">
                <span className="min-w-0">
                  {m.subject}
                  {m.chapter ? ` · ${m.chapter}` : ""} · {m.date}
                  {m.source === "manual" && (
                    <span className="ms-2 rounded-full bg-orange-soft px-2 py-0.5 text-[9px] font-bold text-orange-dark dark:bg-orange-950/40">
                      {t("mistakes.manual")}
                    </span>
                  )}
                </span>
              </summary>
              <div className="mt-2 space-y-2">
                <div className="text-sm text-navy dark:text-slate-100">
                  <MathText>{m.prompt}</MathText>
                </div>
                <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
                  <MathText>{m.solution}</MathText>
                </div>
                {m.note && (
                  <p className="rounded-xl bg-amber-50 px-3 py-2 text-[11.5px] text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                    📝 {m.note}
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5">
                  <Link
                    href={fixHref({
                      lessonSlug: lesson?.slug,
                      subject,
                      questionText: m.prompt,
                      correctAnswer: m.solution,
                      explanation: m.solution,
                    })}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-orange px-3 text-[11.5px] font-bold text-white active:scale-[0.98] dark:text-navy"
                  >
                    <Target className="h-4 w-4 shrink-0" /> {t("fix.cta")}
                  </Link>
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
                      lessonTitle: lesson
                        ? pickFor(
                            lesson.subject,
                            lesson.title,
                            contentLangFor(state.lang, state.profile),
                            state.profile?.track
                          )
                        : undefined,
                      context: `${m.prompt} ${m.solution}`.slice(0, 1200),
                      question: m.prompt,
                    })}
                    className="rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[10.5px] font-bold text-orange-dark dark:bg-orange-950/40"
                  >
                    <Sparkles className="inline h-3 w-3" /> {t("mistakes.askAi")}
                  </Link>
                  <button
                    onClick={() => openEdit(m)}
                    className="rounded-full border border-slate-200 px-2.5 py-1 text-[10.5px] font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    <Pencil className="inline h-3 w-3" /> {t("mistakes.edit")}
                  </button>
                  <button
                    onClick={() => remove(m)}
                    className="rounded-full border border-rose-200 px-2.5 py-1 text-[10.5px] font-bold text-rose-600 dark:border-rose-900 dark:text-rose-400"
                  >
                    <Trash2 className="inline h-3 w-3" /> {t("mistakes.delete")}
                  </button>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
