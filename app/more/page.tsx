"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  Archive,
  BookMarked,
  Brain,
  Calculator,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Flag,
  FlaskConical,
  Gauge,
  Globe2,
  GraduationCap,
  Info,
  Lightbulb,
  LogOut,
  MessageCircle,
  Settings,
  Sparkles,
  Swords,
  Target,
  Timer,
  Trash2,
  UserRound,
} from "lucide-react";
import { getSupabase } from "@/lib/supabase";
import { useApp } from "@/lib/store";
import { LANGS, LEVEL_CHOICES, TRACKS, trackForLevel, tracksForLevel } from "@/lib/i18n";
import { canUseArabicOption } from "@/lib/content/subjects";
import { cn } from "@/lib/utils";
import ShareButton from "@/components/ShareButton";
import DailyReminders from "@/components/DailyReminders";
import ToolsDirectory from "@/components/ToolsDirectory";
import TodayFocus from "@/components/TodayFocus";
import VideoStatsPanel from "@/components/VideoStatsPanel";
import type { Lang, LevelChoice, Track } from "@/lib/types";

function ToolTile({
  href,
  icon: Icon,
  title,
  sub,
  tone = "orange",
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  sub: string;
  tone?: "orange" | "navy";
}) {
  return (
    <Link
      href={href}
      className="card flex min-h-[104px] flex-col justify-between gap-2 p-3.5 transition active:scale-[0.99]"
    >
      <span
        className={cn(
          "grid h-9 w-9 place-items-center rounded-xl",
          tone === "navy"
            ? "bg-navy text-orange dark:bg-slate-700"
            : "bg-orange-soft text-orange-dark dark:bg-orange-950/40"
        )}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-[12px] font-extrabold leading-tight text-navy dark:text-slate-100">
          {title}
        </span>
        <span className="mt-0.5 block text-[10.5px] leading-snug text-slate-500 dark:text-slate-400">
          {sub}
        </span>
      </span>
    </Link>
  );
}

function SectionTitle({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-1.5 px-1 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
      <Icon className="h-3.5 w-3.5" /> {children}
    </p>
  );
}

export default function MorePage() {
  const { state, t, ready, setLang, setTrack, saveProfile, reset } = useApp();
  const router = useRouter();
  const [name, setName] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(state.profile?.name ?? "");
  }, [state.profile?.name]);

  if (!ready) return null;

  const profile = state.profile;
  const levelChoice: LevelChoice = profile?.bacLibre
    ? "baclibre"
    : profile?.level ?? "2bac";

  return (
    <div className="fade-up space-y-5">
      <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("more.title")}</h1>

      {/* Today: one next best action */}
      <TodayFocus />

      {/* Profile */}
      <section className="card p-4">
        <div className="mb-3 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-base font-black text-white">
            {(profile?.name?.trim()?.[0] ?? "9").toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold text-navy dark:text-slate-100">
              {profile?.name?.trim() || t("profile.defaultName")}
            </p>
            <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
              {LEVEL_CHOICES.find((l) => l.id === levelChoice)?.label[state.lang]} ·{" "}
              {TRACKS.find((tr) => tr.id === profile?.track)?.label[state.lang]}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("onboarding.name")}
            maxLength={24}
            className="input min-h-[44px]"
          />
          <button
            onClick={() => {
              if (!profile) return;
              saveProfile({ ...profile, name: name.trim() });
              setSaved(true);
              setTimeout(() => setSaved(false), 1800);
            }}
            className="btn-ghost min-h-[44px] px-3"
            aria-label={t("common.save")}
          >
            <Check className="h-4 w-4 text-emerald-600" />
          </button>
        </div>
        {saved && (
          <p className="mt-1 text-[10.5px] font-semibold text-emerald-600">
            {t("more.saved")} ✓
          </p>
        )}
      </section>

      {/* 0. Flagship tools */}
      <section className="space-y-2.5">
        <SectionTitle icon={Sparkles}>{t("flag.stats.toolsTitle")}</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          <ToolTile href="/radar" icon={Target} title={t("flag.radar.title")} sub={t("flag.more.radarSub")} tone="navy" />
          <ToolTile href="/rescue" icon={CalendarDays} title={t("flag.rescue.title")} sub={t("flag.more.rescueSub")} />
          <ToolTile href="/formulas" icon={Calculator} title={t("flag.formulas.nav")} sub={t("flag.more.formulasSub")} tone="navy" />
          <ToolTile href="/focus" icon={Timer} title={t("flag.focus.title")} sub={t("flag.more.focusSub")} />
          <ToolTile href="/error-vault" icon={Brain} title={t("flag.vault.nav")} sub={t("flag.more.vaultSub")} tone="navy" />
          <ToolTile href="/devoir" icon={FileText} title={t("flag.devoir.cardTitle")} sub={t("flag.more.devoirSub")} />
        </div>
      </section>

      {/* 1. Pratique & Examens */}
      <section className="space-y-2.5">
        <SectionTitle icon={Swords}>{t("more.groupPractice")}</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          <ToolTile
            href="/exam-archive"
            icon={Archive}
            title={t("more.tile.archive")}
            sub={t("more.tile.archiveSub")}
            tone="navy"
          />
          <ToolTile
            href="/arena"
            icon={Swords}
            title={t("more.tile.arena")}
            sub={t("more.tile.arenaSub")}
          />
          <ToolTile
            href="/weekly-test"
            icon={ClipboardCheck}
            title={t("more.tile.weekly")}
            sub={t("more.tile.weeklySub")}
          />
          <ToolTile
            href="/timed-exam"
            icon={Timer}
            title={t("more.tile.timedExam")}
            sub={t("more.tile.timedExamSub")}
            tone="navy"
          />
        </div>
      </section>

      {/* 2. Révision & Suivi */}
      <section className="space-y-2.5">
        <SectionTitle icon={Target}>{t("more.groupRevision")}</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          <ToolTile
            href="/recall"
            icon={Brain}
            title={t("more.tile.recall")}
            sub={t("more.tile.recallSub")}
          />
          <ToolTile
            href="/weak-training"
            icon={Target}
            title={t("more.tile.weak")}
            sub={t("more.tile.weakSub")}
            tone="navy"
          />
          <ToolTile
            href="/vault"
            icon={BookMarked}
            title={t("more.tile.vault")}
            sub={t("more.tile.vaultSub")}
          />
          <ToolTile
            href="/readiness"
            icon={Gauge}
            title={t("more.tile.readiness")}
            sub={t("more.tile.readinessSub")}
            tone="navy"
          />
          <ToolTile
            href="/progress-report"
            icon={FileText}
            title={t("more.tile.report")}
            sub={t("more.tile.reportSub")}
          />
          <ToolTile
            href="/plan"
            icon={CalendarDays}
            title={t("more.tile.plan")}
            sub={t("more.tile.planSub2")}
            tone="navy"
          />
        </div>
      </section>

      {/* 3. Aide & Outils */}
      <section className="space-y-2.5">
        <SectionTitle icon={Sparkles}>{t("more.groupTools")}</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          <ToolTile
            href="/chat"
            icon={MessageCircle}
            title={t("more.tile.chat")}
            sub={t("more.tile.chatSub")}
          />
          <ToolTile
            href="/labs"
            icon={FlaskConical}
            title={t("more.tile.labs")}
            sub={t("more.tile.labsSub")}
            tone="navy"
          />
          <ToolTile
            href="/simulator"
            icon={Calculator}
            title={t("more.tile.simulator")}
            sub={t("more.tile.simulatorSub")}
          />
          <ToolTile
            href="/explain-back"
            icon={Lightbulb}
            title={t("more.tile.explain")}
            sub={t("more.tile.explainSub")}
            tone="navy"
          />
        </div>
      </section>

      {/* Remaining study tools stay one tap away, folded to avoid the flat wall */}
      <details className="card p-3.5">
        <summary className="flex min-h-[44px] cursor-pointer items-center gap-1.5 text-xs font-bold text-navy dark:text-slate-100">
          <ChevronRight className="h-4 w-4 shrink-0 text-orange transition rtl:rotate-180" />
          {t("more.moreTools")}
        </summary>
        <div className="mt-2">
          <ToolsDirectory showSettings={false} />
        </div>
      </details>

      {/* Settings & support */}
      <section className="space-y-3">
        <SectionTitle icon={Settings}>{t("more.sectionSettings")}</SectionTitle>

        <DailyReminders />

        {/* Report a problem */}
        <Link href="/report?from=more" className="card flex min-h-[56px] items-center gap-3 p-3.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-soft text-orange-dark dark:bg-orange-950/40">
            <Flag className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-bold text-navy dark:text-slate-100">
              {t("report.moreTitle")}
            </span>
            <span className="block text-[10.5px] text-slate-500 dark:text-slate-400">
              {t("report.moreSub")}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180 dark:text-slate-600" />
        </Link>

        {/* Level & track */}
        <section className="card p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <GraduationCap className="h-3.5 w-3.5" /> {t("more.level")} /{" "}
            {t("more.track")}
          </p>
          <div className="mb-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {LEVEL_CHOICES.map((l) => (
              <button
                key={l.id}
                onClick={() => {
                  if (!profile) return;
                  saveProfile({
                    ...profile,
                    level: l.id === "1bac" ? "1bac" : "2bac",
                    bacLibre: l.id === "baclibre",
                    track: trackForLevel(l.id, profile.track),
                  });
                }}
                className={cn(
                  "min-h-[44px] rounded-xl border px-2.5 py-2 text-[11px] font-bold transition",
                  levelChoice === l.id
                    ? "border-orange bg-orange-soft dark:bg-orange-950/40 text-navy dark:text-slate-100"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                )}
              >
                {l.label[state.lang]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tracksForLevel(levelChoice).map((tr) => (
              <button
                key={tr.id}
                onClick={() => setTrack(tr.id as Track)}
                className={cn(
                  "min-h-[44px] rounded-full border px-3 py-1.5 text-[11px] font-semibold transition",
                  profile?.track === tr.id
                    ? "border-navy bg-navy text-white"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                )}
              >
                {tr.emoji} {tr.label[state.lang]}
              </button>
            ))}
          </div>
        </section>

        {/* Language */}
        <section className="card p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <Globe2 className="h-3.5 w-3.5" /> {t("more.lang")}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {LANGS.map((l) => (
              <button
                key={l.id}
                onClick={() => setLang(l.id as Lang)}
                className={cn(
                  "min-h-[44px] rounded-xl border px-2 py-2 text-xs font-bold transition",
                  state.lang === l.id
                    ? "border-orange bg-orange-soft dark:bg-orange-950/40 text-orange-dark"
                    : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                )}
              >
                {l.label}
              </button>
            ))}
          </div>
          {canUseArabicOption(profile?.track) && (
            <button
              type="button"
              onClick={() => {
                if (!profile) return;
                saveProfile({ ...profile, arabicOption: !profile.arabicOption });
              }}
              className={cn(
                "mt-2 flex min-h-[44px] w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition",
                profile?.arabicOption
                  ? "border-orange bg-orange-soft dark:bg-orange-950/40 text-orange-dark"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              )}
            >
              <span className="text-start">
                <span className="block">{t("profile.arabicOption")}</span>
                <span className="block text-[10.5px] font-semibold opacity-80">
                  {profile?.arabicOption ? t("profile.arabicOptionOn") : t("profile.arabicOptionOff")}
                </span>
              </span>
              {profile?.arabicOption && <Check className="h-4 w-4 text-orange" />}
            </button>
          )}
        </section>

        {/* Share */}
        <section className="grid grid-cols-1 gap-2">
          <ShareButton className="btn-navy min-h-[44px] w-full" />
        </section>

        {/* Local video usage stats */}
        <VideoStatsPanel />

        {/* Account */}
        <section className="card p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <UserRound className="h-3.5 w-3.5" /> {t("more.account")}
          </p>
          <Link href="/login" className="btn-navy min-h-[44px] w-full">
            {t("more.signin")} / {t("more.signup")}
          </Link>
        </section>

        {/* Reset */}
        <section className="card p-4">
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="flex min-h-[44px] w-full items-center justify-center gap-1.5 text-xs font-bold text-rose-500 dark:text-rose-400"
            >
              <Trash2 className="h-3.5 w-3.5" /> {t("more.reset")}
            </button>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                {t("more.resetConfirm")}
              </p>
              <div className="flex gap-2">
                <button onClick={() => setConfirmReset(false)} className="btn-ghost min-h-[44px] flex-1">
                  {t("more.cancel")}
                </button>
                <button
                  onClick={() => {
                    reset();
                    setConfirmReset(false);
                  }}
                  className="btn min-h-[44px] flex-1 bg-rose-500 text-white"
                >
                  {t("more.confirm")}
                </button>
              </div>
            </div>
          )}
        </section>

        <p className="flex items-start gap-1.5 px-1 pb-2 text-[10.5px] leading-snug text-slate-400 dark:text-slate-500">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {t("more.about")}
        </p>

        {/* Logout */}
        <section className="card p-4">
          <button
            onClick={async () => {
              try {
                const client = getSupabase();
                await client?.auth.signOut();
              } catch {
                /* ignore */
              }
              reset();
              try {
                localStorage.removeItem("9rayti:guest");
              } catch {
                /* ignore */
              }
              router.replace("/login");
            }}
            className="flex min-h-[44px] w-full items-center justify-center gap-1.5 text-xs font-bold text-rose-500 dark:text-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" /> {t("more.signout")}
          </button>
        </section>
      </section>
    </div>
  );
}
