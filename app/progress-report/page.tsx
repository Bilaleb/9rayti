"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  RefreshCw,
  Share2,
  Target,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { TRACKS } from "@/lib/i18n";
import {
  buildWeeklyReport,
  saveWeeklyReport,
} from "@/lib/weekly-report";
import { PLAN_EVENT } from "@/lib/study-plan";
import { CHECKPOINT_EVENT } from "@/lib/checkpoint-log";
import { WEAK_EVENT } from "@/lib/weak-chapters";
import { WRONG_EVENT } from "@/lib/wrongAnswers";
import { RECALL_EVENT } from "@/lib/recall";
import { TIMED_EVENT } from "@/lib/timed-exam";
import { WEEKLY_EVENT } from "@/lib/weekly-test";
import { ProgressRing } from "@/components/Skeleton";

const LEVEL_LABEL: Record<"1bac" | "2bac", { fr: string; ar: string }> = {
  "1bac": { fr: "1ère Bac", ar: "الأولى باكالوريا" },
  "2bac": { fr: "2ème Bac", ar: "الثانية باكالوريا" },
};

export default function ProgressReportPage() {
  const { state, t, ready } = useApp();
  const [hydrated, setHydrated] = useState(false);
  const [tick, setTick] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  useEffect(() => {
    setHydrated(true);
    const bump = () => setTick((v) => v + 1);
    const events = [
      "storage",
      PLAN_EVENT,
      CHECKPOINT_EVENT,
      WEAK_EVENT,
      WRONG_EVENT,
      RECALL_EVENT,
      TIMED_EVENT,
      WEEKLY_EVENT,
    ];
    events.forEach((event) => window.addEventListener(event, bump));
    return () => events.forEach((event) => window.removeEventListener(event, bump));
  }, []);

  const report = useMemo(
    () => buildWeeklyReport(state, state.profile),
    // tick refreshes after localStorage updates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, tick]
  );

  // Persist the latest real snapshot.
  useEffect(() => {
    if (ready && report) saveWeeklyReport(report);
  }, [ready, report]);

  // All hooks are above this early return.
  if (!ready) return null;

  const lang = state.lang;
  const levelLabel = report.bacLibre
    ? lang === "ar"
      ? "الباك الحر"
      : "Bac Libre"
    : LEVEL_LABEL[report.level][lang];
  const trackMeta = TRACKS.find((item) => item.id === report.track);
  const trackLabel = trackMeta
    ? lang === "ar"
      ? trackMeta.label.ar
      : trackMeta.label.fr
    : report.track;

  const fmtDay = (value: string): string => {
    try {
      return new Date(`${value}T00:00:00`).toLocaleDateString(
        lang === "ar" ? "ar-MA" : "fr-FR",
        { day: "numeric", month: "short" }
      );
    } catch {
      return value;
    }
  };
  const avgText = (value: number | null): string =>
    value === null ? "—" : `${value}%`;

  const message = [
    t("reportWeekly.shareTitle"),
    t("reportWeekly.messageHeader"),
    t("reportWeekly.messageName").replace("{name}", report.learner || t("reportWeekly.notSet")),
    `${t("reportWeekly.level")} : ${levelLabel} · ${t("reportWeekly.track")} : ${trackLabel}`,
    t("reportWeekly.week")
      .replace("{start}", fmtDay(report.rangeStart))
      .replace("{end}", fmtDay(report.rangeEnd)),
    t("reportWeekly.messageDays").replace("{n}", String(report.daysToExam)),
    t("reportWeekly.messageReadiness").replace("{score}", String(report.readiness)),
    t("reportWeekly.messageLessons").replace("{n}", String(report.lessonsDone)),
    t("reportWeekly.messageQuizzes")
      .replace("{n}", String(report.quizzes))
      .replace("{avg}", avgText(report.quizAvg)),
    t("reportWeekly.messageExams")
      .replace("{n}", String(report.exams))
      .replace("{avg}", avgText(report.examAvg)),
    t("reportWeekly.messageTests")
      .replace("{n}", String(report.weeklyTests))
      .replace("{avg}", avgText(report.weeklyTestAvg)),
    t("reportWeekly.messageWeak").replace(
      "{list}",
      report.weakTopics.length > 0
        ? report.weakTopics.map((item) => item.title).join(" · ")
        : t("reportWeekly.messageWeakNone")
    ),
    t("reportWeekly.messagePlan")
      .replace("{done}", String(report.planDone))
      .replace("{total}", String(report.planTotal)),
    ...(report.hasActivity ? [] : [t("reportWeekly.messageNone")]),
    t("reportWeekly.messageFooter"),
  ].join("\n");
  const waHref = `https://wa.me/?text=${encodeURIComponent(message)}`;

  async function copyReport() {
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard) {
        throw new Error("clipboard unavailable");
      }
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setCopyError(null);
    } catch {
      setCopied(false);
      setCopyError(t("reportWeekly.copyError"));
    }
  }

  const stats: { label: string; value: string; sub?: string }[] = [
    { label: t("reportWeekly.lessonsDone"), value: String(report.lessonsDone) },
    {
      label: t("reportWeekly.quizzes"),
      value: String(report.quizzes),
      sub: `${t("reportWeekly.quizAvg")} : ${avgText(report.quizAvg)}`,
    },
    {
      label: t("reportWeekly.exams"),
      value: String(report.exams),
      sub: `${t("reportWeekly.examAvg")} : ${avgText(report.examAvg)}`,
    },
    {
      label: t("reportWeekly.timedExams"),
      value: String(report.timedExams),
      sub: `${t("timedExam.average")} : ${avgText(report.timedAvg)}`,
    },
    {
      label: t("reportWeekly.weeklyTests"),
      value: String(report.weeklyTests),
      sub: `${t("reportWeekly.weeklyTestAvg")} : ${avgText(report.weeklyTestAvg)}`,
    },
    { label: t("reportWeekly.mistakes"), value: String(report.mistakes) },
    { label: t("reportWeekly.mastered"), value: String(report.mastered) },
    { label: t("reportWeekly.dueReviews"), value: String(report.dueReviews) },
    { label: t("reportWeekly.recallChecks"), value: String(report.recallChecks) },
    {
      label: t("reportWeekly.planDone"),
      value: `${report.planDone}/${report.planTotal}`,
      sub: t("reportWeekly.planTotal").replace("{n}", String(report.planTotal)),
    },
  ];

  return (
    <div className="fade-up space-y-4" dir={lang === "ar" ? "rtl" : "ltr"}>
      <Link
        href="/"
        className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("reportWeekly.back")}
      </Link>

      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <ClipboardCheck className="h-5 w-5 text-orange" /> {t("reportWeekly.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("reportWeekly.sub")}</p>
      </header>

      <section className="card flex items-start gap-4 p-4">
        <ProgressRing value={report.readiness} size={72} stroke={7} />
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("reportWeekly.learner")}
          </p>
          <p className="truncate text-sm font-extrabold text-navy dark:text-slate-100">
            {report.learner || t("reportWeekly.notSet")}
          </p>
          <p className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {levelLabel} · {trackLabel}
          </p>
          <p className="mt-1 text-[10.5px] text-slate-500 dark:text-slate-400">
            {t("reportWeekly.week")
              .replace("{start}", fmtDay(report.rangeStart))
              .replace("{end}", fmtDay(report.rangeEnd))}
          </p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-bold text-navy dark:text-slate-200">
            <span>
              {t("reportWeekly.daysToExam")} : {report.daysToExam}
            </span>
            <span>·</span>
            <span>
              {t("reportWeekly.readiness")} : {report.readiness}%
            </span>
          </p>
        </div>
      </section>

      {!report.hasActivity && (
        <section className="card p-4">
          <p className="flex items-start gap-2 text-[12px] font-semibold text-amber-800 dark:text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> {t("reportWeekly.noActivity")}
          </p>
          <Link href="/plan" className="btn-primary mt-3 min-h-[44px] w-full text-xs">
            <Target className="h-4 w-4" /> {t("plan.view")}
          </Link>
        </section>
      )}

      <section className="card p-4">
        <h2 className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {t("reportWeekly.overall")}
        </h2>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900"
            >
              <p className="text-[9.5px] font-black uppercase leading-tight tracking-wide text-slate-400 dark:text-slate-500">
                {item.label}
              </p>
              <p className="mt-1 text-xl font-black leading-none text-navy dark:text-slate-100">
                {item.value}
              </p>
              {item.sub && (
                <p className="mt-1 text-[9.5px] font-semibold leading-snug text-slate-500 dark:text-slate-400">
                  {item.sub}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="card p-4">
        <h2 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <Target className="h-3.5 w-3.5 text-orange" /> {t("reportWeekly.weakTopics")}
        </h2>
        {report.weakTopics.length === 0 ? (
          <p className="mt-2 text-[12px] text-slate-500 dark:text-slate-400">
            {t("reportWeekly.noWeak")}
          </p>
        ) : (
          <ul className="mt-2 space-y-2">
            {report.weakTopics.map((topic) => (
              <li
                key={topic.lessonSlug}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-2.5 dark:border-slate-700"
              >
                <span className="min-w-0 flex-1 text-[12px] font-bold text-navy dark:text-slate-100">
                  {topic.title}
                  <span className="ms-1.5 rounded-full bg-rose-50 px-2 py-0.5 text-[9.5px] font-black text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
                    {t("weak.mistakesCount").replace("{n}", String(topic.count))}
                  </span>
                </span>
                <Link
                  href={`/weak-training?chapter=${encodeURIComponent(topic.lessonSlug)}`}
                  className="btn-ghost min-h-[44px] px-3 text-[11px]"
                >
                  {t("weak.startTraining")}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card p-4">
        <p className="rounded-xl bg-orange-soft/70 p-3 text-[11.5px] font-semibold leading-snug text-orange-dark dark:bg-orange-950/30 dark:text-orange">
          💬 {t("reportWeekly.parentHint")}
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="btn-primary min-h-[44px] flex-1 text-xs"
          >
            <Share2 className="h-4 w-4" /> {t("reportWeekly.shareWhatsApp")}
          </a>
          <button
            type="button"
            onClick={() => void copyReport()}
            className="btn-ghost min-h-[44px] flex-1 text-xs"
          >
            {copied ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {t("reportWeekly.copied")}
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" /> {t("reportWeekly.copy")}
              </>
            )}
          </button>
        </div>
        {copyError && (
          <p className="mt-2 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
            {copyError}
          </p>
        )}
        <button
          type="button"
          onClick={() => setTick((v) => v + 1)}
          className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-3 text-[11px] font-bold text-navy dark:bg-slate-800 dark:text-slate-200"
        >
          <RefreshCw className="h-3.5 w-3.5" /> {t("reportWeekly.refresh")}
        </button>
        {hydrated && (
          <p className="mt-2 text-center text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
            ✓ {t("reportWeekly.saved")} ·{" "}
            {new Date(report.generatedAt).toLocaleTimeString(
              lang === "ar" ? "ar-MA" : "fr-FR",
              { hour: "2-digit", minute: "2-digit" }
            )}
          </p>
        )}
      </section>
    </div>
  );
}
