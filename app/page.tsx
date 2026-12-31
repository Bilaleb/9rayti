"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  Camera,
  ChevronRight,
  HardDriveDownload,
  MessageCircle,
  Sparkles,
  Zap,
} from "lucide-react";
import { useApp } from "@/lib/store";
import {
  SUBJECTS,
  lessonsBySubject,
  progressFor,
  pickFor,
  contentLangFor,
  canUseArabicOption,
} from "@/lib/content";
import ProgressBar from "@/components/ProgressBar";
import ExamCountdown from "@/components/ExamCountdown";
import StudyPlanCard from "@/components/StudyPlanCard";
import { localDayKey } from "@/lib/utils";
import { recommendedReview } from "@/lib/weakTopics";
import ReviewRecommendation from "@/components/ReviewRecommendation";
import ExpressRevision from "@/components/ExpressRevision";
import ReviewVaultCard from "@/components/ReviewVaultCard";
import { ErrorVaultHomeCard, RescueBanner } from "@/components/FlagshipHomeCards";

export default function HomePage() {
  const { state, t, ready } = useApp();
  if (!ready) return null;

  const map = lessonsBySubject(state.profile);
  const subjects = SUBJECTS.filter((s) => map[s.id].length > 0);
  const progress = progressFor(state.profile, state.completed);
  const review = recommendedReview(state, state.profile);
  const name = state.profile?.name?.trim();
  const goalDone = state.lastLessonDate === localDayKey();

  return (
    <div className="fade-up space-y-5">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-navy p-5 text-white shadow-card">
        <div className="absolute -end-10 -top-10 h-36 w-36 rounded-full bg-orange/20 blur-2xl" />
        <p className="text-sm font-medium text-slate-300 dark:text-slate-400">
          {t("home.hello")}
          {name ? `, ${name}` : ""} 👋
        </p>
        <h1 className="mt-1 text-2xl font-extrabold leading-tight">
          {t("app.tagline")}
        </h1>
        <p className="mt-1.5 text-sm text-slate-300 dark:text-slate-400">{t("home.sub")}</p>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs text-slate-300 dark:text-slate-400">
            <span>{t("lessons.progress")}</span>
            <span className="font-bold text-white">
              {progress.done}/{progress.total}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/15 dark:bg-slate-800/15">
            <div
              className="h-full rounded-full bg-orange transition-all"
              style={{ width: `${progress.pct}%` }}
            />
          </div>
        </div>

        <Link
          href="/lessons"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-orange px-4 py-2.5 text-sm font-bold text-white active:scale-[0.98]"
        >
          {t("home.continue")} <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      <ExamCountdown />

      <RescueBanner />

      <ErrorVaultHomeCard />

      <StudyPlanCard />

      <ReviewVaultCard />

      {/* Quick actions */}
      <section className="grid grid-cols-2 gap-3">
        <Link
          href="/chat"
          className="group relative overflow-hidden rounded-2xl border border-orange/20 bg-gradient-to-br from-orange-soft to-white p-4 shadow-card"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange text-white">
            <MessageCircle className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-extrabold text-navy dark:text-slate-100">{t("home.askAi")}</p>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
            {t("home.askAiDesc")}
          </p>
        </Link>

        <Link
          href="/correct"
          className="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-card"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy text-white">
            <Camera className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-extrabold text-navy dark:text-slate-100">{t("home.correct")}</p>
          <p className="mt-0.5 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
            {t("home.correctDesc")}
          </p>
        </Link>

        <Link
          href="/simulator"
          className="col-span-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-700 dark:bg-slate-800"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange text-white">
            <Calculator className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-extrabold text-navy dark:text-slate-100">{t("home.simulator")}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("home.simulatorDesc")}</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-orange rtl:rotate-180" />
        </Link>

        <Link
          href="/tools"
          className="col-span-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-700 dark:bg-slate-800"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-navy text-white">
            <Calculator className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-extrabold text-navy dark:text-slate-100">{t("tools.title")}</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("tools.sub")}</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-orange rtl:rotate-180" />
        </Link>
      </section>

      {/* Daily goal */}
      <section className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-card">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600">
          <Zap className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {t("home.today")}
          </p>
          <p className="text-sm font-bold text-navy dark:text-slate-100">{t("home.oneLesson")}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("home.streakHint")}</p>
        </div>
        <span
          className={`grid h-6 w-6 place-items-center rounded-full text-xs font-black ${
            goalDone ? "bg-emerald-500 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500"
          }`}
        >
          ✓
        </span>
      </section>

      <Link
        href="/downloads"
        className="flex items-center gap-3 rounded-2xl border border-orange/20 bg-orange-soft p-4 shadow-card dark:border-orange/30 dark:bg-orange-950/30"
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange text-white">
          <HardDriveDownload className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("offline.cardTitle")}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t("offline.cardSub")}
          </p>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-orange rtl:rotate-180" />
      </Link>

      {/* Subjects */}
      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="section-title">{t("home.chooseSubject")}</h2>
          <Link
            href="/lessons"
            className="flex items-center text-xs font-bold text-orange"
          >
            {t("home.seeAll")} <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-2 md:grid-cols-2">
          {subjects.map((s) => {
            const list = map[s.id];
            const done = list.filter((l) => state.completed.includes(l.slug)).length;
            const pct = list.length ? Math.round((done / list.length) * 100) : 0;
            return (
              <Link
                key={s.id}
                href="/lessons"
                className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow-card"
              >
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-lg"
                  style={{ background: s.bg }}
                >
                  {s.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-sm font-bold text-navy dark:text-slate-100">
                      {pickFor(
                        s.id,
                        s.name,
                        s.id === "math" || s.id === "pc" || s.id === "svt"
                          ? state.profile?.arabicOption && canUseArabicOption(state.profile?.track)
                            ? "ar"
                            : "fr"
                          : contentLangFor(state.lang, state.profile),
                        state.profile?.track
                      )}
                    </p>
                    <span className="shrink-0 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                      {done}/{list.length}
                    </span>
                  </div>
                  <ProgressBar value={pct} className="mt-1.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recommended to review */}
      <ReviewRecommendation items={review} />

      {/* Express revision mode */}
      <div id="express" className="scroll-mt-28">
        <ExpressRevision />
      </div>

      {/* Vault */}
      <Link
        href="/vault"
        className="flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-card"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-soft dark:bg-orange-950/40 text-orange-dark">
          <BookOpenCheck className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-navy dark:text-slate-100">{t("home.vault")}</p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("home.vaultDesc")}</p>
        </div>
        <Sparkles className="h-4 w-4 shrink-0 text-orange" />
      </Link>
    </div>
  );
}
