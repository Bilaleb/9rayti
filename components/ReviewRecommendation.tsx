"use client";

import Link from "next/link";
import { BookMarked, BookOpen, Layers, Sparkles } from "lucide-react";
import { useApp } from "@/lib/store";
import { SUBJECTS, contentLangFor, pickFor } from "@/lib/content";
import { chatHref, flashcardsHref, lessonQuizHref, vaultHref } from "@/lib/linking";
import type { ReviewItem } from "@/lib/weakTopics";

export default function ReviewRecommendation({
  items,
  title,
}: {
  items: ReviewItem[];
  title?: string;
}) {
  const { state, t } = useApp();
  if (items.length === 0) return null;

  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between">
        <h2 className="section-title flex items-center gap-1.5">
          <Sparkles className="h-4 w-4 text-orange" />
          {title ?? t("review.title")}
        </h2>
        <span className="text-[10.5px] font-semibold text-slate-400 dark:text-slate-500">
          {t("review.sub")}
        </span>
      </div>

      <div className="grid gap-2 md:grid-cols-2">
        {items.map((item) => {
          const subject = SUBJECTS.find((s) => s.id === item.subject);
          const reason =
            item.reason === "quiz"
              ? t("review.quiz")
              : item.reason === "mistake"
                ? t("review.mistake")
                : t("review.exam");
          return (
            <article
              key={`${item.lessonSlug ?? item.subject}-${item.reason}`}
              className="card p-3.5"
            >
              <div className="flex items-start gap-2.5">
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-base"
                  style={{ background: subject?.bg }}
                >
                  {subject?.emoji ?? "📘"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    {subject ? pickFor(subject.id, subject.name, contentLangFor(state.lang, state.profile), state.profile?.track) : item.subject}
                    {item.total && item.score !== undefined ? (
                      <span className="ms-1.5 rounded-full bg-rose-50 px-1.5 py-0.5 text-[9.5px] font-black text-rose-600 dark:bg-rose-950/40 dark:text-rose-300">
                        {item.reason === "mistake"
                          ? `${item.score}`
                          : `${item.score}/${item.total}`}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-sm font-extrabold leading-snug text-navy dark:text-slate-100">
                    {item.lessonTitle ?? reason}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-semibold text-orange-dark">
                    {reason}
                  </p>
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {item.lessonSlug && (
                  <Link
                    href={lessonQuizHref(item.lessonSlug)}
                    className="rounded-full border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[10.5px] font-bold text-navy dark:text-slate-100"
                  >
                    <BookOpen className="inline h-3 w-3" /> {t("review.lesson")}
                  </Link>
                )}
                {item.vaultId && (
                  <Link
                    href={vaultHref(item.vaultId)}
                    className="rounded-full border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[10.5px] font-bold text-navy dark:text-slate-100"
                  >
                    <BookMarked className="inline h-3 w-3" /> {t("review.vault")}
                  </Link>
                )}
                {item.lessonSlug && (
                  <Link
                    href={flashcardsHref(item.lessonSlug)}
                    className="rounded-full border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[10.5px] font-bold text-navy dark:text-slate-100"
                  >
                    <Layers className="inline h-3 w-3" /> {t("review.flashcards")}
                  </Link>
                )}
                <Link
                  href={chatHref({
                    subject: item.subject,
                    lessonSlug: item.lessonSlug ?? undefined,
                    lessonTitle: item.lessonTitle ?? undefined,
                    context: item.lessonTitle
                      ? `${reason}: ${item.lessonTitle}`
                      : reason,
                  })}
                  className="rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[10.5px] font-bold text-orange-dark dark:bg-orange-950/40"
                >
                  <Sparkles className="inline h-3 w-3" /> {t("review.ask")}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
