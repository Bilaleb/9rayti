"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useApp } from "@/lib/store";
import { LANGS, LEVEL_CHOICES, trackForLevel, tracksForLevel } from "@/lib/i18n";
import { canUseArabicOption } from "@/lib/content/subjects";
import type { Lang, LevelChoice, Track } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function Onboarding() {
  const { state, saveProfile, setLang, t } = useApp();
  const [level, setLevel] = useState<LevelChoice>(
    state.profile?.bacLibre ? "baclibre" : state.profile?.level ?? "2bac"
  );
  const [track, setTrack] = useState<Track>(state.profile?.track ?? "pc");
  const [name, setName] = useState(state.profile?.name ?? "");
  const [arabicOption, setArabicOption] = useState<boolean>(
    state.profile?.arabicOption ?? false
  );

  if (state.profile?.onboarded) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy/60 backdrop-blur-sm sm:items-center">
      <div className="fade-up max-h-[96dvh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white dark:bg-slate-800 p-5 pb-8 shadow-2xl sm:rounded-3xl">
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-200 sm:hidden" />

        <div className="mb-5 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange text-2xl font-black text-white">
            9
          </span>
          <div>
            <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
              {t("onboarding.title")}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">{t("onboarding.sub")}</p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("onboarding.lang")}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {LANGS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLang(l.id as Lang)}
                  className={cn(
                    "rounded-xl border px-2 py-2.5 text-xs font-bold transition",
                    state.lang === l.id
                      ? "border-orange bg-orange-soft dark:bg-orange-950/40 text-orange-dark"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("onboarding.level")}
            </p>
            <div className="space-y-2">
              {LEVEL_CHOICES.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    setLevel(l.id);
                    setTrack((cur) => trackForLevel(l.id, cur));
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-start text-sm font-semibold transition",
                    level === l.id
                      ? "border-orange bg-orange-soft dark:bg-orange-950/40 text-navy dark:text-slate-100"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  )}
                >
                  <span>{l.label[state.lang]}</span>
                  {level === l.id && <Check className="h-4 w-4 text-orange" />}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("onboarding.track")}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {tracksForLevel(level).map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => setTrack(tr.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-start text-xs font-semibold transition",
                    track === tr.id
                      ? "border-orange bg-orange-soft dark:bg-orange-950/40 text-navy dark:text-slate-100"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  )}
                >
                  <span className="text-base">{tr.emoji}</span>
                  <span className="leading-tight">{tr.label[state.lang]}</span>
                </button>
              ))}
            </div>
          </div>

          {canUseArabicOption(track) && (
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {t("more.lang")}
            </p>
            <button
              type="button"
              onClick={() => setArabicOption((v) => !v)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl border px-3.5 py-3 text-start text-xs font-bold transition",
                arabicOption
                  ? "border-orange bg-orange-soft dark:bg-orange-950/40 text-orange-dark"
                  : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              )}
            >
              <span>
                <span className="block">{t("profile.arabicOption")}</span>
                <span className="block text-[10.5px] font-semibold opacity-80">
                  {arabicOption ? t("profile.arabicOptionOn") : t("profile.arabicOptionOff")}
                </span>
              </span>
              {arabicOption && <Check className="h-4 w-4 text-orange" />}
            </button>
          </div>
          )}

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("onboarding.name")}
            className="input"
            maxLength={24}
          />

          <button
            type="button"
            onClick={() =>
              saveProfile({
                level: level === "1bac" ? "1bac" : "2bac",
                bacLibre: level === "baclibre",
                track,
                arabicOption: canUseArabicOption(track) ? arabicOption : false,
                name: name.trim(),
                onboarded: true,
              })
            }
            className="btn-primary w-full"
          >
            {t("onboarding.go")} →
          </button>
        </div>
      </div>
    </div>
  );
}
