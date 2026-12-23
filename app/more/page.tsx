"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Archive,
  Check,
  ChevronRight,
  Flag,
  FlaskConical,
  Globe2,
  GraduationCap,
  Info,
  LogOut,
  Swords,
  Trash2,
  Trophy,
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
import VideoStatsPanel from "@/components/VideoStatsPanel";
import type { Lang, LevelChoice, Track } from "@/lib/types";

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
    <div className="fade-up space-y-4">
      <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("more.title")}</h1>

      {/* Profile */}
      <section className="card p-4">
        <div className="mb-3 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy text-lg font-black text-white">
            {(profile?.name?.trim()?.[0] ?? "9").toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-navy dark:text-slate-100">
              {profile?.name?.trim() || t("profile.defaultName")}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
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
            className="input"
          />
          <button
            onClick={() => {
              if (!profile) return;
              saveProfile({ ...profile, name: name.trim() });
              setSaved(true);
              setTimeout(() => setSaved(false), 1800);
            }}
            className="btn-ghost px-3"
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

      {/* Report a problem */}
      <Link href="/report?from=more" className="card flex items-center gap-3 p-3">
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

      {/* Daily study reminders */}
      <DailyReminders />

      {/* Past exam archive */}
      <Link href="/exam-archive" className="card flex items-center gap-3 p-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy text-white dark:bg-slate-700">
          <Archive className="h-4 w-4 text-orange" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12px] font-bold text-navy dark:text-slate-100">
            {t("archive.open")}
          </span>
          <span className="block text-[10.5px] text-slate-500 dark:text-slate-400">
            {t("archive.openSub")}
          </span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180 dark:text-slate-600" />
      </Link>

      {/* Practice: virtual labs & arena */}
      <section className="space-y-2">
        <p className="flex items-center gap-1.5 px-1 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <Swords className="h-3.5 w-3.5" /> {t("more.practice")}
        </p>
        <Link href="/labs" className="card flex items-center gap-3 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-soft text-orange-dark dark:bg-orange-950/40">
            <FlaskConical className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-bold text-navy dark:text-slate-100">
              {t("labs.navTitle")}
            </span>
            <span className="block text-[10.5px] text-slate-500 dark:text-slate-400">
              {t("labs.navSub")}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180 dark:text-slate-600" />
        </Link>
        <Link href="/arena" className="card flex items-center gap-3 p-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy text-orange dark:bg-slate-700">
            <Trophy className="h-4 w-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-bold text-navy dark:text-slate-100">
              {t("arena.navTitle")}
            </span>
            <span className="block text-[10.5px] text-slate-500 dark:text-slate-400">
              {t("arena.navSub")}
            </span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180 dark:text-slate-600" />
        </Link>
      </section>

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
                "rounded-xl border px-2.5 py-2 text-[11px] font-bold transition",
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
                "rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition",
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
                "rounded-xl border px-2 py-2 text-xs font-bold transition",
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
            "mt-2 flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-bold transition",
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
        <ShareButton className="btn-navy w-full" />
      </section>

      {/* Grouped tools directory */}
      <section className="space-y-1">
        <ToolsDirectory showSettings={false} />
      </section>

      {/* Local video usage stats */}
      <VideoStatsPanel />

      {/* Account */}
      <section className="card p-4">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <UserRound className="h-3.5 w-3.5" /> {t("more.account")}
        </p>
        <Link href="/login" className="btn-navy w-full">
          {t("more.signin")} / {t("more.signup")}
        </Link>
      </section>

      {/* Reset */}
      <section className="card p-4">
        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="flex w-full items-center justify-center gap-1.5 text-xs font-bold text-rose-500 dark:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" /> {t("more.reset")}
          </button>
        ) : (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              {t("more.resetConfirm")}
            </p>
            <div className="flex gap-2">
              <button onClick={() => setConfirmReset(false)} className="btn-ghost flex-1">
                {t("more.cancel")}
              </button>
              <button
                onClick={() => {
                  reset();
                  setConfirmReset(false);
                }}
                className="btn flex-1 bg-rose-500 text-white"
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
          className="flex w-full items-center justify-center gap-1.5 text-xs font-bold text-rose-500 dark:text-rose-400"
        >
          <LogOut className="h-3.5 w-3.5" /> {t("more.signout")}
        </button>
      </section>
    </div>
  );
}
