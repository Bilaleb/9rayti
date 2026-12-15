"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Clock, Sparkles, Timer } from "lucide-react";
import { useApp } from "@/lib/store";
import { recommendedReview } from "@/lib/weakTopics";
import { nationalBacDate, regionalBacDate, daysUntil } from "@/lib/utils";
import { SUBJECTS, contentLangFor, pickFor } from "@/lib/content";
import { chatHref, lessonQuizHref, vaultHref } from "@/lib/linking";
import type { ReviewItem } from "@/lib/weakTopics";

export default function ExpressRevision() {
  const { state, t, ready } = useApp();
  const items = useMemo(
    () => (ready ? recommendedReview(state, state.profile) : []),
    [ready, state]
  );

  if (!ready) return null;

  const rDays = daysUntil(regionalBacDate());
  const nDays = daysUntil(nationalBacDate());
  const nearest =
    rDays <= nDays
      ? { label: t("express.regional"), days: rDays }
      : { label: t("express.national"), days: nDays };
  const lastWeek = rDays <= 14 || nDays <= 14;

  const daysLabel =
    nearest.days === 1
      ? t("express.daysLeftOne")
      : t("express.daysLeft").replace("{n}", String(nearest.days));

  return (
    <section className="card p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
          <Timer className="h-4 w-4 text-orange" /> {t("express.title")}
        </h2>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
            lastWeek
              ? "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300"
              : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
          }`}
        >
          {lastWeek ? t("express.lastWeek") : `${nearest.label} · ${daysLabel}`}
        </span>
      </div>
      <p className="mb-2 text-[10.5px] text-slate-500 dark:text-slate-400">
        {t("express.sub")}
      </p>
      <p className="mb-3 flex items-center gap-1.5 text-[11px] font-bold text-orange-dark">
        <Clock className="h-3.5 w-3.5" />
        {t("express.today")} : {nearest.label} · {daysLabel}
      </p>

      {items.length === 0 ? (
        <p className="rounded-xl bg-slate-50 px-3 py-2.5 text-[11.5px] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
          {t("express.empty")}
        </p>
      ) : (
        <div className="space-y-1.5">
          {items.map((item: ReviewItem) => {
            const subject = SUBJECTS.find((s) => s.id === item.subject);
            const reason =
              item.reason === "quiz"
                ? t("review.quiz")
                : item.reason === "mistake"
                  ? t("review.mistake")
                  : t("review.exam");
            return (
              <div
                key={`${item.lessonSlug ?? item.subject}-${item.reason}`}
                className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-900"
              >
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-sm"
                  style={{ background: subject?.bg }}
                >
                  {subject?.emoji ?? "📘"}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11.5px] font-extrabold text-navy dark:text-slate-100">
                    {item.lessonTitle ?? reason}
                  </p>
                  <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                    {subject ? pickFor(subject.id, subject.name, contentLangFor(state.lang, state.profile), state.profile?.track) : item.subject}{" "}
                    · {reason}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  {item.lessonSlug && (
                    <Link
                      href={lessonQuizHref(item.lessonSlug)}
                      className="rounded-full bg-navy px-2 py-0.5 text-[9.5px] font-bold text-white"
                    >
                      {t("express.weak")}
                    </Link>
                  )}
                  {item.vaultId && (
                    <Link
                      href={vaultHref(item.vaultId)}
                      className="rounded-full border border-slate-200 px-2 py-0.5 text-[9.5px] font-bold text-navy dark:border-slate-700 dark:text-slate-100"
                    >
                      {t("review.vault")}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Link
        href="/exam"
        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange px-3 py-2 text-[11.5px] font-bold text-white"
      >
        <Sparkles className="h-3.5 w-3.5" /> {t("express.practice")}
      </Link>
    </section>
  );
}
