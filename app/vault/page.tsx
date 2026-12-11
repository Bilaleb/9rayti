"use client";

import { useState } from "react";
import { BookMarked } from "lucide-react";
import { useApp } from "@/lib/store";
import { VAULT, VAULT_TOPICS } from "@/lib/content/vault";
import {
  getSubject,
  isArabicSubject,
  isEnglishSubject,
  pickFor,
} from "@/lib/content/subjects";
import MathText from "@/components/MathText";
import { cn } from "@/lib/utils";

export default function VaultPage() {
  const { state, t } = useApp();
  const [topic, setTopic] = useState<string>("math");
  const cards = VAULT.filter((c) => c.topic === topic).filter((c) => {
    const profile = state.profile;
    if (!profile) return true;
    // Bac Libre: 2ème Bac subjects plus the 1ère Bac History-Geography.
    if (profile.bacLibre) {
      if (c.topic === "histgeo" && c.levels) return c.levels.includes("1bac");
      return !c.levels || c.levels.includes("2bac");
    }
    if (c.levels && !c.levels.includes(profile.level)) return false;
    if (c.tracks && !c.tracks.includes(profile.track)) return false;
    return true;
  });

  return (
    <div className="fade-up space-y-4">
      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <BookMarked className="h-5 w-5 text-orange" /> {t("vault.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("vault.sub")}</p>
      </header>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {VAULT_TOPICS.map((tr) => {
          const subject = getSubject(tr.id);
          return (
            <button
              key={tr.id}
              onClick={() => setTopic(tr.id)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition",
                topic === tr.id
                  ? "border-navy bg-navy text-white"
                  : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              )}
            >
              {subject.emoji} {pickFor(subject.id, subject.name, state.lang)}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {cards.map((card) => {
          const arabicOnly = isArabicSubject(card.topic);
          const englishOnly = isEnglishSubject(card.topic);
          const rules =
            arabicOnly || englishOnly || state.lang === "fr"
              ? card.rules
              : card.rulesAr ?? card.rules;
          return (
            <article key={card.id} className="card overflow-hidden">
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 dark:bg-slate-900/70 px-4 py-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                <h2
                  dir={englishOnly ? "ltr" : undefined}
                  className="text-sm font-extrabold text-navy dark:text-slate-100"
                >
                  {pickFor(card.topic, card.title, state.lang)}
                </h2>
              </div>
              <ul
                dir={arabicOnly || (state.lang === "ar" && !englishOnly) ? "rtl" : undefined}
                className="divide-y divide-slate-100"
              >
                {rules.map((rule, i) => (
                  <li key={i} className="px-4 py-2.5 text-start">
                    <MathText className="text-[14px]">{rule}</MathText>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <p className="pb-1 text-center text-[10.5px] text-slate-400 dark:text-slate-500">
        ★ {t("vault.sub")}
      </p>
    </div>
  );
}
