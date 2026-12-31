"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AlertTriangle, Check, ChevronDown, Sparkles } from "lucide-react";
import { useApp } from "@/lib/store";
import { fmt } from "@/lib/utils";
import MathText from "./MathText";
import ProgressBar from "./ProgressBar";
import { chatHref } from "@/lib/linking";
import { EXAM_TRAPS, filterTrapsForProfile, type ExamTrap } from "@/lib/flagship/traps";
import {
  mergeStringLists,
  useFlagshipState,
} from "@/lib/flagship/storage";

const MASTERY_KEY = "9rayti_trap_mastery_v1";

export function TrapCards({ lessonId, compact = false }: { lessonId?: string; compact?: boolean }) {
  const { state, t } = useApp();
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState<string[]>([]);
  const { value: mastered, setValue: setMastered } = useFlagshipState<string[]>(
    MASTERY_KEY,
    "trapMastery",
    [],
    mergeStringLists
  );
  const traps = useMemo(() => {
    if (lessonId) {
      const matched = EXAM_TRAPS.filter((trap) => trap.lessonId === lessonId);
      const profileMatched = filterTrapsForProfile(matched, state.profile);
      return profileMatched.length ? profileMatched : matched;
    }
    return filterTrapsForProfile(EXAM_TRAPS, state.profile);
  }, [lessonId, state.profile]);
  const display = compact ? traps.slice(0, 3) : traps;
  const masteredCount = traps.filter((trap) => mastered.includes(trap.id)).length;
  const examLang = state.lang === "ar" ? "ar" : "fr";
  const subjectFilter = lessonId ? `?lesson=${encodeURIComponent(lessonId)}` : "";

  if (!traps.length) return null;

  return (
    <section className="card overflow-hidden border-orange/20 p-3.5" dir={state.lang === "ar" ? "rtl" : "ltr"}>
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} className="flex min-h-[44px] w-full items-center gap-2 text-start">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange"><AlertTriangle className="h-4 w-4" /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-extrabold text-navy dark:text-slate-100">{t("flag.radar.lessonTitle")}</span>
          <span className="block text-[11px] text-slate-500 dark:text-slate-400">{t("flag.radar.lessonSub")} · {traps.length}</span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div className="mt-2 flex items-center justify-between gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
        <span>{fmt(t("flag.radar.progress"), { x: masteredCount, y: traps.length })}</span>
        <span>{masteredCount}/{traps.length}</span>
      </div>
      <ProgressBar value={traps.length ? masteredCount / traps.length * 100 : 0} className="mt-1" />
      {open && <div className="mt-3 space-y-2.5">
        {display.map((trap) => <TrapCard key={trap.id} trap={trap} lang={examLang} mastered={mastered.includes(trap.id)} revealed={revealed.includes(trap.id)} onReveal={() => setRevealed((old) => old.includes(trap.id) ? old : [...old, trap.id])} onMaster={() => setMastered((old) => old.includes(trap.id) ? old.filter((id) => id !== trap.id) : [...old, trap.id])} />)}
        {compact && traps.length > 3 && <Link href={`/radar${subjectFilter}`} className="btn-ghost min-h-[44px] w-full text-xs">{t("flag.radar.showMore")} ({traps.length - 3})</Link>}
        {compact && <Link href={`/radar${subjectFilter}`} className="btn-primary min-h-[44px] w-full text-xs">{t("flag.radar.openHub")}</Link>}
      </div>}
    </section>
  );
}

function TrapCard({ trap, lang, mastered, revealed, onReveal, onMaster }: { trap: ExamTrap; lang: "fr" | "ar"; mastered: boolean; revealed: boolean; onReveal: () => void; onMaster: () => void }) {
  const { t } = useApp();
  const localized = (value: { fr: string; ar: string }) => value[lang] || value.fr;
  const ask = fmt(t("flag.radar.askPrompt"), { title: localized(trap.title) });
  const aiHref = chatHref({ subject: trap.subject, lessonSlug: trap.lessonId, question: ask });
  return <article className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800/70">
    <div className="flex flex-wrap items-center gap-1.5">
      <h3 className="me-auto text-xs font-extrabold text-navy dark:text-slate-100">{localized(trap.title)}</h3>
      <span className={`rounded-full px-2 py-0.5 text-[9px] font-black ${trap.severity === "high" ? "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300" : "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300"}`}>{t(trap.severity === "high" ? "flag.radar.high" : "flag.radar.medium")}</span>
      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-bold text-slate-600 dark:bg-slate-700 dark:text-slate-300">{trap.examSource}</span>
    </div>
    {!revealed ? <>
      <p className="mt-2 text-[12px] font-semibold text-slate-600 dark:text-slate-300">{localized(trap.wrongExample)}</p>
      <button type="button" onClick={onReveal} className="btn-primary mt-2 min-h-[44px] w-full text-xs">{t("flag.radar.reveal")}</button>
    </> : <div className="mt-2 space-y-2">
      <div className="rounded-lg bg-rose-50 p-2.5 text-[12px] text-rose-900 dark:bg-rose-950/30 dark:text-rose-200"><p className="mb-1 font-black">❌ {t("flag.radar.wrong")}</p><MathText className="text-inherit text-[12px]">{localized(trap.wrongExample)}</MathText></div>
      <div className="rounded-lg bg-emerald-50 p-2.5 text-[12px] text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200"><p className="mb-1 font-black">✅ {t("flag.radar.right")}</p><MathText className="text-inherit text-[12px]">{localized(trap.rightExample)}</MathText><p className="mt-2 text-[11px]">{localized(trap.whyPointsLost)}</p><p className="mt-1 font-bold">💡 {localized(trap.quickRule)}</p></div>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={mastered} onClick={onMaster} className={`btn min-h-[44px] flex-1 text-xs ${mastered ? "bg-emerald-600 text-white" : "btn-ghost"}`}><Check className="h-4 w-4" />{mastered ? t("flag.radar.mastered") : t("flag.radar.understood")}</button>
        <Link href={aiHref} className="btn-ghost min-h-[44px] flex-1 text-xs"><Sparkles className="h-4 w-4 text-orange" />{t("flag.radar.askAi")}</Link>
      </div>
    </div>}
  </article>;
}
