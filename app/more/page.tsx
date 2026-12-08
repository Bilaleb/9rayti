"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookMarked,
  Bookmark,
  Check,
  Globe2,
  GraduationCap,
  Info,
  BarChart3,
  Layers,
  Search,
  Sparkles,
  Trash2,
  UserRound,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { LANGS, LEVELS, TRACKS } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import ShareButton from "@/components/ShareButton";
import type { Lang, Level, Track } from "@/lib/types";

export default function MorePage() {
  const { state, t, ready, setLang, setLevel, setTrack, saveProfile, reset } =
    useApp();
  const [name, setName] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(state.profile?.name ?? "");
  }, [state.profile?.name]);

  if (!ready) return null;

  const profile = state.profile;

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
              {profile?.name?.trim() || "Élève 9rayti"}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {LEVELS.find((l) => l.id === profile?.level)?.label[state.lang]} ·{" "}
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
            aria-label="Enregistrer"
          >
            <Check className="h-4 w-4 text-emerald-600" />
          </button>
        </div>
        {saved && (
          <p className="mt-1 text-[10.5px] font-semibold text-emerald-600">
            Enregistré ✓
          </p>
        )}
      </section>

      {/* Level & track */}
      <section className="card p-4">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <GraduationCap className="h-3.5 w-3.5" /> {t("more.level")} /{" "}
          {t("more.track")}
        </p>
        <div className="mb-2 grid grid-cols-2 gap-2">
          {LEVELS.map((l) => (
            <button
              key={l.id}
              onClick={() => setLevel(l.id as Level)}
              className={cn(
                "rounded-xl border px-2.5 py-2 text-[11px] font-bold transition",
                profile?.level === l.id
                  ? "border-orange bg-orange-soft dark:bg-orange-950/40 text-navy dark:text-slate-100"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              )}
            >
              {l.label[state.lang]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TRACKS.map((tr) => (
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
      </section>

      {/* Vault shortcut + share */}
      <section className="grid grid-cols-1 gap-2">
        <Link href="/vault" className="btn-ghost w-full justify-start">
          <BookMarked className="h-4 w-4 text-orange" /> {t("home.vault")}
        </Link>
        <Link href="/search" className="btn-ghost w-full justify-start">
          <Search className="h-4 w-4 text-orange" /> Recherche
        </Link>
        <Link href="/flashcards" className="btn-ghost w-full justify-start">
          <Layers className="h-4 w-4 text-orange" /> Flashcards
        </Link>
        <Link href="/checkpoint" className="btn-ghost w-full justify-start">
          <Check className="h-4 w-4 text-orange" /> Checkpoint
        </Link>
        <Link href="/bookmarks" className="btn-ghost w-full justify-start">
          <Bookmark className="h-4 w-4 text-orange" /> Favoris & notes
        </Link>
        <Link href="/mistakes" className="btn-ghost w-full justify-start">
          <Trash2 className="h-4 w-4 text-orange" /> Carnet d'erreurs
        </Link>
        <Link href="/essay" className="btn-ghost w-full justify-start">
          <Sparkles className="h-4 w-4 text-orange" /> Correction dissertation
        </Link>
        <Link href="/stats" className="btn-ghost w-full justify-start">
          <BarChart3 className="h-4 w-4 text-orange" /> Statistiques
        </Link>
        <ShareButton className="btn-navy w-full" />
      </section>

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
    </div>
  );
}
