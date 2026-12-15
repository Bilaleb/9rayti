"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookMarked, BookOpen, Download, Flag, Layers, Sparkles } from "lucide-react";
import { useApp } from "@/lib/store";
import { VAULT, VAULT_TOPICS } from "@/lib/content/vault";
import { vaultCardsFor } from "@/lib/content";
import {
  canUseArabicOption,
  contentLangFor,
  getSubject,
  isArabicSubject,
  isEnglishSubject,
  pickFor,
} from "@/lib/content/subjects";
import {
  chatHref,
  flashcardsHref,
  lessonForVault,
  lessonQuizHref,
} from "@/lib/linking";
import {
  isVaultOffline,
  removeVaultOffline,
  saveVaultOffline,
} from "@/lib/offlineDb";
import MathText from "@/components/MathText";
import ShareFicheButton from "@/components/ShareFicheButton";
import { reportHref } from "@/lib/report";
import { cn } from "@/lib/utils";

export default function VaultPage() {
  const { state, t } = useApp();
  const [topic, setTopic] = useState<string>("math");
  const [highlight, setHighlight] = useState<string | null>(null);
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  const cards = useMemo(
    () => vaultCardsFor(state.profile, topic),
    [topic, state.profile]
  );

  // Show only topic tabs that have cards for this profile.
  const visibleTopics = useMemo(
    () =>
      VAULT_TOPICS.filter(
        (tr) => vaultCardsFor(state.profile, tr.id).length > 0
      ),
    [state.profile]
  );

  useEffect(() => {
    if (visibleTopics.length && !visibleTopics.some((tr) => tr.id === topic)) {
      setTopic(visibleTopics[0].id);
    }
  }, [visibleTopics, topic]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cardId = params.get("card");
    if (!cardId) return;
    const card = VAULT.find((c) => c.id === cardId);
    if (!card) return;
    setTopic(card.topic);
    setHighlight(card.id);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all(
      cards.map((card) =>
        isVaultOffline(card.id)
          .then((value) => [card.id, value] as const)
          .catch(() => [card.id, false] as const)
      )
    ).then((entries) => {
      if (active) setSaved(Object.fromEntries(entries));
    });
    return () => {
      active = false;
    };
  }, [cards]);

  useEffect(() => {
    if (!highlight) return;
    const timer = setTimeout(() => {
      document.getElementById(`vault-${highlight}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 150);
    return () => clearTimeout(timer);
  }, [highlight, topic]);

  async function toggleOffline(id: string) {
    try {
      if (saved[id]) {
        await removeVaultOffline(id);
        setSaved((current) => ({ ...current, [id]: false }));
      } else {
        const card = VAULT.find((c) => c.id === id);
        if (!card) return;
        await saveVaultOffline(card);
        setSaved((current) => ({ ...current, [id]: true }));
      }
    } catch {
      /* IndexedDB can be blocked; the on-screen card still works. */
    }
  }

  return (
    <div className="fade-up space-y-4">
      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <BookMarked className="h-5 w-5 text-orange" /> {t("vault.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("vault.sub")}</p>
      </header>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {visibleTopics.map((tr) => {
          const subject = getSubject(tr.id);
          return (
            <button
              key={tr.id}
              onClick={() => {
                setTopic(tr.id);
                setHighlight(null);
              }}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition",
                topic === tr.id
                  ? "border-navy bg-navy text-white"
                  : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              )}
            >
              {subject.emoji}{" "}
              {pickFor(
                subject.id,
                subject.name,
                subject.id === "math" || subject.id === "pc" || subject.id === "svt"
                  ? state.profile?.arabicOption && canUseArabicOption(state.profile?.track)
                    ? "ar"
                    : "fr"
                  : contentLangFor(state.lang, state.profile),
                state.profile?.track
              )}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {cards.map((card) => {
          const arabicOnly = isArabicSubject(card.topic);
          const englishOnly = isEnglishSubject(card.topic);
          const contentLang = contentLangFor(state.lang, state.profile);
          const rules =
            arabicOnly || englishOnly || contentLang === "fr"
              ? card.rules
              : card.rulesAr ?? card.rules;
          const lesson = lessonForVault(card, state.profile);
          const title = pickFor(card.topic, card.title, contentLang, state.profile?.track);
          const context = `${title}. ${rules.slice(0, 4).join(" ")}`;
          return (
            <article
              key={card.id}
              id={`vault-${card.id}`}
              className={cn(
                "card overflow-hidden scroll-mt-28",
                highlight === card.id && "ring-2 ring-orange ring-offset-2 dark:ring-offset-slate-900"
              )}
            >
              <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5 dark:bg-slate-900/70">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                <h2
                  dir={englishOnly ? "ltr" : undefined}
                  className="min-w-0 flex-1 text-sm font-extrabold text-navy dark:text-slate-100"
                >
                  {title}
                </h2>
                <button
                  onClick={() => void toggleOffline(card.id)}
                  aria-label={
                    saved[card.id] ? t("vault.removeOffline") : t("vault.saveOffline")
                  }
                  title={saved[card.id] ? t("vault.savedOffline") : t("vault.saveOffline")}
                  className={cn(
                    "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs",
                    saved[card.id]
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  )}
                >
                  {saved[card.id] ? "✓" : <Download className="h-3.5 w-3.5" />}
                </button>
              </div>
              <ul
                dir={englishOnly ? "ltr" : arabicOnly || contentLangFor(state.lang, state.profile) === "ar" ? "rtl" : undefined}
                className="divide-y divide-slate-100 dark:divide-slate-700"
              >
                {rules.map((rule, i) => (
                  <li key={i} className="px-4 py-2.5 text-start">
                    <MathText className="text-[14px]">{rule}</MathText>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 border-t border-slate-100 px-3.5 py-2.5 dark:border-slate-700">
                {lesson && (
                  <>
                    <Link
                      href={lessonQuizHref(lesson.slug)}
                      className="rounded-full bg-navy px-2.5 py-1 text-[10.5px] font-bold text-white"
                    >
                      <BookOpen className="inline h-3 w-3" /> {t("vault.train")}
                    </Link>
                    <Link
                      href={flashcardsHref(lesson.slug)}
                      className="rounded-full border border-slate-200 px-2.5 py-1 text-[10.5px] font-bold text-navy dark:border-slate-700 dark:text-slate-100"
                    >
                      <Layers className="inline h-3 w-3" /> {t("vault.cards")}
                    </Link>
                  </>
                )}
                <Link
                  href={chatHref({
                    subject: card.topic,
                    lessonSlug: lesson?.slug,
                    lessonTitle: title,
                    context,
                  })}
                  className="rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[10.5px] font-bold text-orange-dark dark:bg-orange-950/40"
                >
                  <Sparkles className="inline h-3 w-3" /> {t("vault.askAi")}
                </Link>
                <ShareFicheButton
                  title={title}
                  rules={rules}
                  rtl={arabicOnly || contentLangFor(state.lang, state.profile) === "ar"}
                />
                <Link
                  href={reportHref({ from: "vault", title, subject: card.topic })}
                  className="inline-flex items-center gap-1 px-1 py-1 text-[10px] font-semibold text-slate-400 underline decoration-slate-300 underline-offset-2 hover:text-orange dark:text-slate-500"
                >
                  <Flag className="h-3 w-3" /> {t("report.vaultLink")}
                </Link>
              </div>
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
