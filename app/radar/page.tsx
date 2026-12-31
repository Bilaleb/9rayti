"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { useApp } from "@/lib/store";
import { fmt } from "@/lib/utils";
import { TrapCards } from "@/components/TrapCards";
import { EXAM_TRAPS, filterTrapsForProfile, type ExamTrap } from "@/lib/flagship/traps";
import { mergeStringLists, useFlagshipState } from "@/lib/flagship/storage";
import MathText from "@/components/MathText";
import ProgressBar from "@/components/ProgressBar";
import { chatHref } from "@/lib/linking";
import { Check, Sparkles } from "lucide-react";

const KEY = "9rayti_trap_mastery_v1";

export default function RadarPage() {
  const { state, t } = useApp();
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [revealed, setRevealed] = useState<string[]>([]);
  const [lessonFilter, setLessonFilter] = useState("");
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("lesson");
    if (value) setLessonFilter(value);
  }, []);
  const { value: mastered, setValue: setMastered } = useFlagshipState<string[]>(KEY, "trapMastery", [], mergeStringLists);
  const base = useMemo(() => filterTrapsForProfile(EXAM_TRAPS, state.profile), [state.profile]);
  const filtered = useMemo(() => filterTrapsForProfile(EXAM_TRAPS, state.profile, { subject: subject === "all" ? undefined : subject, search }).filter((x) => !lessonFilter || x.lessonId === lessonFilter), [state.profile, subject, search, lessonFilter]);
  const count = base.filter((x) => mastered.includes(x.id)).length;
  const lang = state.lang;
  const subjects = Array.from(new Set(filterTrapsForProfile(EXAM_TRAPS, state.profile).map((x) => x.subject)));
  const label = (trap: ExamTrap, field: "title" | "wrongExample" | "rightExample" | "whyPointsLost" | "quickRule") => trap[field][lang] || trap[field].fr;

  return <div className="fade-up space-y-4">
    <Link href="/more" className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500"><ArrowLeft className="h-4 w-4 rtl:rotate-180"/>{t("common.back")}</Link>
    <header><h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("flag.radar.title")}</h1><p className="text-sm text-slate-500 dark:text-slate-400">{t("flag.radar.sub")}</p></header>
    <section className="card p-4"><div className="flex justify-between gap-3 text-xs font-bold"><span>{fmt(t("flag.radar.progress"), {x:count,y:base.length})}</span><span>{count}/{base.length}</span></div><ProgressBar value={base.length ? count/base.length*100 : 0} className="mt-2"/>{lessonFilter && <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-orange-soft px-2 py-1 text-[11px] font-bold text-orange-dark"><span>{fmt(t("flag.radar.lessonFilter"), {lesson: lessonFilter})}</span><button onClick={() => setLessonFilter("")} className="min-h-[44px] px-2 underline">{t("flag.formulas.clearFilter")}</button></div>}</section>
    <label className="relative block"><Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder={t("flag.formulas.search")} className="input min-h-[44px] ps-10"/></label>
    <div className="flex flex-wrap gap-2"><button className={`min-h-[44px] min-w-[44px] rounded-full px-3 text-xs font-bold ${subject === "all" ? "bg-navy text-white" : "bg-slate-100 dark:bg-slate-800"}`} onClick={()=>setSubject("all")}>{t("flag.formulas.all")}</button>{subjects.map((id)=><button key={id} onClick={()=>setSubject(id)} className={`min-h-[44px] min-w-[44px] rounded-full px-3 text-xs font-bold ${subject === id ? "bg-navy text-white" : "bg-slate-100 dark:bg-slate-800"}`}>{t(`vault.${id}`) === `vault.${id}` ? id.toUpperCase() : t(`vault.${id}`)}</button>)}</div>
    {!filtered.length && <div className="card p-5 text-center text-sm text-slate-500">{t("flag.radar.empty")}</div>}
    <div className="space-y-3">{filtered.map((trap)=><article key={trap.id} className="card space-y-2 p-4" dir={lang === "ar" ? "rtl" : "ltr"}>
      <div className="flex flex-wrap items-start gap-2"><h2 className="me-auto text-sm font-extrabold text-navy dark:text-slate-100">{label(trap,"title")}</h2><span className="rounded-full bg-orange-soft px-2 py-1 text-[10px] font-bold text-orange-dark">{trap.examSource}</span><span className="rounded-full bg-rose-50 px-2 py-1 text-[10px] font-bold text-rose-700">{t(trap.severity === "high" ? "flag.radar.high" : "flag.radar.medium")}</span></div>
      {!revealed.includes(trap.id) ? <><MathText className="text-sm">{label(trap,"wrongExample")}</MathText><button onClick={()=>setRevealed(x=>[...x,trap.id])} className="btn-primary min-h-[44px] w-full text-xs">{t("flag.radar.reveal")}</button></> : <div className="space-y-2"><div className="rounded-xl bg-rose-50 p-3 text-rose-900 dark:bg-rose-950/30 dark:text-rose-100"><b>❌ {t("flag.radar.wrong")}</b><MathText>{label(trap,"wrongExample")}</MathText></div><div className="rounded-xl bg-emerald-50 p-3 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100"><b>✅ {t("flag.radar.right")}</b><MathText>{label(trap,"rightExample")}</MathText><p className="mt-2 text-xs">{label(trap,"whyPointsLost")}</p><p className="mt-1 text-xs font-bold">💡 {label(trap,"quickRule")}</p></div><div className="flex flex-wrap gap-2"><button onClick={()=>setMastered(old=>old.includes(trap.id)?old.filter(x=>x!==trap.id):[...old,trap.id])} className={`btn min-h-[44px] flex-1 text-xs ${mastered.includes(trap.id)?"bg-emerald-600 text-white":"btn-ghost"}`}><Check className="h-4 w-4"/>{mastered.includes(trap.id)?t("flag.radar.mastered"):t("flag.radar.understood")}</button><Link className="btn-ghost min-h-[44px] flex-1 text-xs" href={chatHref({subject:trap.subject,lessonSlug:trap.lessonId,question:fmt(t("flag.radar.askPrompt"), {title:label(trap,"title")})})}><Sparkles className="h-4 w-4 text-orange"/>{t("flag.radar.askAi")}</Link></div></div>}
    </article>)}</div>
  </div>;
}
