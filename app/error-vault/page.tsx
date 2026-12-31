"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, BookOpen, Check, ChevronRight, Sparkles, Trash2 } from "lucide-react";
import { useApp } from "@/lib/store";
import MathText from "@/components/MathText";
import { useErrorVault } from "@/lib/flagship/vaultStore";
import { dueVaultItems, filterVaultItems, isVaultMastered, type VaultFilter, type VaultItem } from "@/lib/flagship/vault";
import { chatHref } from "@/lib/linking";
import { fmt } from "@/lib/utils";

export default function ErrorVaultPage() {
  const { state, t } = useApp();
  const { items, ready, grade, remove, clear } = useErrorVault();
  const [filter, setFilter] = useState<VaultFilter>("due");
  const [subject, setSubject] = useState("all");
  const [session, setSession] = useState(false);
  const [queue, setQueue] = useState<VaultItem[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  const lang = state.lang;
  const visible = useMemo(() => filterVaultItems(items, { filter, subject, now: new Date() }), [items, filter, subject]);
  const due = dueVaultItems(items);
  const subjects = Array.from(new Set(items.map((item) => item.subject)));
  const reviewItems = session ? queue : [];
  const active = reviewItems[index];
  const progress = reviewItems.length ? Math.min(index + (feedback ? 1 : 0), reviewItems.length) : 0;
  const localized = (value: { fr: string; ar: string }) => value[lang] || value.fr;

  const begin = () => { setQueue(visible.slice()); setSession(true); setIndex(0); setRevealed(false); setFeedback(""); };
  const reviewOne = (item: VaultItem) => { setQueue([item]); setSession(true); setIndex(0); setRevealed(true); setFeedback(""); };
  const gradeActive = (correct: boolean) => {
    if (!active) return;
    const updated = grade(active.id, correct);
    if (correct && updated?.stage === 2) setFeedback(t("flag.vault.masteredFeedback"));
    else setFeedback(correct ? fmt(t("flag.vault.correctFeedback"), { n: updated?.stage === 1 ? 7 : 0 }) : t("flag.vault.wrongFeedback"));
  };
  const next = () => { setIndex((old) => old + 1); setRevealed(false); setFeedback(""); };
  const lessonHref = (item: VaultItem) => item.lessonId ? `/lessons/${item.lessonId}` : "/lessons";
  const askHref = (item: VaultItem) => chatHref({ subject: item.subject as any, lessonSlug: item.lessonId, question: fmt(t("flag.vault.askPrompt"), { q: localized(item.questionText), why: localized(item.explanation) }) });

  if (!ready) return null;
  return <div className="fade-up space-y-4">
    <Link href="/more" className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500"><ArrowLeft className="h-4 w-4 rtl:rotate-180"/>{t("common.back")}</Link>
    <header><h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("flag.vault.title")}</h1><p className="text-sm text-slate-500 dark:text-slate-400">{t("flag.vault.sub")}</p></header>
    {session ? <section className="card space-y-3 p-4">
      {!active||index>=reviewItems.length?<div className="py-5 text-center"><p className="text-lg font-extrabold">{t("flag.vault.sessionDone")}</p><p className="mt-1 text-sm text-slate-500">{fmt(t("flag.vault.sessionSummary"),{x:index,n:reviewItems.length})}</p><button className="btn-primary mt-4 min-h-[44px] w-full" onClick={()=>setSession(false)}>{t("flag.vault.finish")}</button></div>:<>
        <div className="flex justify-between text-[11px] font-bold text-slate-500"><span>{fmt(t("flag.vault.progress"),{i:index+1,n:reviewItems.length})}</span><span>{active.subject}</span></div><div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-700"><div className="h-1.5 rounded-full bg-orange" style={{width:`${progress/Math.max(1,reviewItems.length)*100}%`}}/></div>
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900"><p className="text-sm font-bold text-navy dark:text-slate-100">{localized(active.questionText)}</p>{active.options&&<div className="mt-3 space-y-1.5">{active.options.map((option,i)=><button key={i} disabled={revealed} onClick={()=>{setRevealed(true);gradeActive(option===active.correctAnswer)}} className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-start text-xs dark:border-slate-700 dark:bg-slate-800">{option}</button>)}</div>}</div>
        {!revealed&&<button onClick={()=>setRevealed(true)} className="btn-primary min-h-[44px] w-full text-xs">{t("flag.vault.reveal")}</button>}
        {revealed&&<div className="space-y-2"><div className="rounded-xl bg-rose-50 p-3 text-xs text-rose-900 dark:bg-rose-950/30 dark:text-rose-100"><b>{t("flag.vault.prevWrong")}:</b><p>{active.userWrongAnswer||"—"}</p></div><div className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-100"><b>{t("flag.vault.correct")}:</b><MathText className="text-inherit text-xs">{active.correctAnswer}</MathText><b className="mt-2 block">{t("flag.vault.explanation")}</b><MathText className="text-inherit text-xs">{localized(active.explanation)}</MathText></div>
          {active.options?<p className="rounded-xl bg-amber-50 p-2 text-xs text-amber-900 dark:bg-amber-950/30">{feedback||t("flag.vault.correctRetry")}</p>:<div className="grid grid-cols-2 gap-2"><button onClick={()=>gradeActive(true)} className="btn min-h-[44px] bg-emerald-600 text-xs text-white">{t("flag.vault.iWasRight")}</button><button onClick={()=>gradeActive(false)} className="btn min-h-[44px] bg-rose-600 text-xs text-white">{t("flag.vault.stillWrong")}</button></div>}
          {feedback&&<p role="status" className="text-center text-xs font-bold text-orange-dark">{feedback}</p>}
          <div className="grid grid-cols-2 gap-2"><Link href={lessonHref(active)} className="btn-ghost min-h-[44px] text-[10px]"><BookOpen className="h-4 w-4"/>{t("flag.vault.reviewLesson")}</Link><Link href={askHref(active)} className="btn-ghost min-h-[44px] text-[10px]"><Sparkles className="h-4 w-4 text-orange"/>{t("flag.vault.askAi")}</Link></div><button onClick={next} className="btn-primary min-h-[44px] w-full text-xs">{index+1>=reviewItems.length?t("flag.vault.finish"):t("flag.vault.next")}</button>
        </div>}
      </>}
    </section>:<>
      <div className="card flex flex-wrap gap-2 p-3">{(["due","all","mastered"] as const).map((f)=><button key={f} onClick={()=>setFilter(f)} className={`min-h-[44px] min-w-[44px] rounded-full px-3 text-xs font-bold ${filter===f?"bg-navy text-white":"bg-slate-100 dark:bg-slate-800"}`}>{t(`flag.vault.${f}`)} ({f==="due"?due.length:f==="all"?items.length:items.filter(isVaultMastered).length})</button>)}</div>
      <div className="flex flex-wrap gap-2"><button onClick={()=>setSubject("all")} className={`min-h-[44px] rounded-full px-3 text-xs font-bold ${subject==="all"?"bg-orange text-white":"bg-slate-100 dark:bg-slate-800"}`}>{t("flag.vault.allSubjects")}</button>{subjects.map(s=><button key={s} onClick={()=>setSubject(s)} className={`min-h-[44px] rounded-full px-3 text-xs font-bold ${subject===s?"bg-orange text-white":"bg-slate-100 dark:bg-slate-800"}`}>{s}</button>)}</div>
      {due.length>0&&filter==="due"&&<button onClick={begin} className="btn-primary min-h-[48px] w-full">{fmt(t("flag.vault.reviewNow"),{n:visible.length})}</button>}
      {!visible.length&&<div className="card p-5 text-center text-sm text-slate-500">{t(filter==="due"?"flag.vault.emptyDue":filter==="mastered"?"flag.vault.emptyMastered":"flag.vault.emptyAll")}</div>}
      <div className="space-y-2">{visible.map((item)=><article key={item.id} className="card p-3.5"><div className="flex items-start gap-2"><div className="min-w-0 flex-1"><p className="text-xs font-extrabold text-navy dark:text-slate-100">{localized(item.questionText)}</p><p className="mt-1 text-[10px] text-slate-500">{item.subject} · {fmt(t(item.stage===0?"flag.vault.stage0":item.stage===1?"flag.vault.stage1":"flag.vault.stage2"),{})} · {fmt(t("flag.vault.wrongCount"),{n:item.wrongCount})}</p></div><button onClick={()=>remove(item.id)} aria-label={t("flag.vault.delete")} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-slate-400"><Trash2 className="h-4 w-4"/></button></div><div className="mt-2 flex flex-wrap gap-2"><Link href={lessonHref(item)} className="btn-ghost min-h-[44px] flex-1 text-[10px]"><BookOpen className="h-4 w-4"/>{t("flag.vault.reviewLesson")}</Link><Link href={askHref(item)} className="btn-ghost min-h-[44px] flex-1 text-[10px]"><Sparkles className="h-4 w-4 text-orange"/>{t("flag.vault.askAi")}</Link><button onClick={()=>reviewOne(item)} className="btn-primary min-h-[44px] flex-1 text-[10px]">{t("flag.vault.reveal")} <ChevronRight className="h-4 w-4 rtl:rotate-180"/></button></div></article>)}</div>
      {items.length>0&&<div className="flex justify-end">{confirmClear?<div className="flex items-center gap-2"><span className="text-xs">{t("flag.vault.confirmClear")}</span><button onClick={()=>{clear();setConfirmClear(false)}} className="btn min-h-[44px] bg-rose-600 px-3 text-xs text-white">{t("more.confirm")}</button><button onClick={()=>setConfirmClear(false)} className="btn-ghost min-h-[44px] px-3 text-xs">{t("more.cancel")}</button></div>:<button onClick={()=>setConfirmClear(true)} className="btn-ghost min-h-[44px] px-3 text-xs text-rose-600"><Trash2 className="h-4 w-4"/>{t("flag.vault.clear")}</button>}</div>}
    </>}
  </div>;
}
