"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Bookmark, BookmarkCheck, Calculator, Search } from "lucide-react";
import MathText from "@/components/MathText";
import { useApp } from "@/lib/store";
import { FORMULAS, FORMULA_BOOKMARKS_KEY, buildSubstitution, computeFormula, filterFormulas, formatFormulaNumber, type FormulaEntry, type FormulaInput, type FormulaSubject } from "@/lib/flagship/formulas";
import { mergeStringLists, useFlagshipState } from "@/lib/flagship/storage";
import { lessonsFor } from "@/lib/content";

export default function FormulasPage() {
  const { state, t } = useApp();
  const [query,setQuery]=useState("");
  const [subject,setSubject]=useState<FormulaSubject|"all">("all");
  const [lessonId,setLessonId]=useState("");
  const [open,setOpen]=useState<string[]>([]);
  const [examples,setExamples]=useState<string[]>([]);
  const [inputs,setInputs]=useState<Record<string,Record<string,FormulaInput>>>({});
  const {value:bookmarks,setValue:setBookmarks}=useFlagshipState<string[]>(FORMULA_BOOKMARKS_KEY,"formulaBookmarks",[],mergeStringLists);
  useEffect(()=>{const p=new URLSearchParams(window.location.search);setLessonId(p.get("lesson")||"");},[]);
  const profileTrack=state.profile?.bacLibre?"libre":state.profile?.level||"2bac";
  const activeLessons=lessonsFor(state.profile);
  const formulas=useMemo(()=>filterFormulas(FORMULAS,{subject,search:query,lessonId:lessonId||undefined,bookmarks}),[subject,query,lessonId,bookmarks]);
  const toggle=(id:string)=>setOpen(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  const setExample=(formula:FormulaEntry)=>{setExamples(old=>old.includes(formula.id)?old.filter(x=>x!==formula.id):[...old,formula.id]);setOpen(old=>old.includes(formula.id)?old:[...old,formula.id]);setInputs(old=>({...old,[formula.id]:Object.fromEntries(formula.variables.map(v=>[v.symbol,{value:formula.examExample.givenValues[v.symbol]??0,unit:v.defaultUnit}]))}));};
  const lang=state.lang;
  return <div className="fade-up space-y-4">
    <Link href="/more" className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500"><ArrowLeft className="h-4 w-4 rtl:rotate-180"/>{t("common.back")}</Link>
    <header><h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("flag.formulas.title")}</h1><p className="text-sm text-slate-500 dark:text-slate-400">{t("flag.formulas.sub")}</p></header>
    {lessonId&&<div className="card flex items-center justify-between gap-2 p-3 text-xs"><span>{t("flag.formulas.lessonFilter")}</span><button onClick={()=>setLessonId("")} className="btn-ghost min-h-[44px] px-3 text-xs">{t("flag.formulas.clearFilter")}</button></div>}
    <label className="relative block"><Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/><input className="input min-h-[44px] ps-10" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t("flag.formulas.search")}/></label>
    <div className="flex flex-wrap gap-2">{(["all","Math","PC","SVT"] as const).map((id)=><button key={id} onClick={()=>setSubject(id)} className={`min-h-[44px] min-w-[44px] rounded-full px-3 text-xs font-bold ${subject===id?"bg-navy text-white":"bg-slate-100 text-navy dark:bg-slate-800 dark:text-slate-100"}`}>{id==="all"?t("flag.formulas.all"):t(`flag.formulas.${id.toLowerCase()}`)}</button>)}</div>
    {!formulas.length&&<div className="card p-5 text-center text-sm text-slate-500">{t("flag.formulas.empty")}</div>}
    <div className="space-y-3">{formulas.filter(f=>f.track.includes(profileTrack as any)).map(formula=><FormulaCard key={formula.id} formula={formula} lang={lang} isOpen={open.includes(formula.id)} isExample={examples.includes(formula.id)} bookmarked={bookmarks.includes(formula.id)} inputs={inputs[formula.id]??Object.fromEntries(formula.variables.map(v=>[v.symbol,{value:formula.examExample.givenValues[v.symbol]??1,unit:v.defaultUnit}]))} onToggle={()=>toggle(formula.id)} onBookmark={()=>setBookmarks(old=>old.includes(formula.id)?old.filter(x=>x!==formula.id):[...old,formula.id])} onExample={()=>setExample(formula)} onInput={(symbol,input)=>setInputs(old=>({...old,[formula.id]:{...(old[formula.id]??{}),[symbol]:input}}))} onPrefill={()=>{setOpen(old=>old.includes(formula.id)?old:[...old,formula.id]);setInputs(old=>({...old,[formula.id]:Object.fromEntries(formula.variables.map(v=>[v.symbol,{value:formula.examExample.givenValues[v.symbol]??0,unit:v.defaultUnit}]))}));}} lesson={activeLessons.find(l=>l.slug===formula.lessonId)}/>)}</div>
  </div>;
}

function FormulaCard({formula,lang,isOpen,isExample,bookmarked,inputs,onToggle,onBookmark,onExample,onInput,onPrefill,lesson}:{formula:FormulaEntry;lang:"fr"|"ar";isOpen:boolean;isExample:boolean;bookmarked:boolean;inputs:Record<string,FormulaInput>;onToggle:()=>void;onBookmark:()=>void;onExample:()=>void;onInput:(symbol:string,input:FormulaInput)=>void;onPrefill:()=>void;lesson?:{title:{fr:string;ar:string};slug:string}}){
  const {t}=useApp();
  const result=computeFormula(formula,inputs);
  const name=formula.name[lang]||formula.name.fr;
  return <article className="card p-4" dir={lang==="ar"?"rtl":"ltr"}>
    <div className="flex items-start gap-2"><button onClick={onToggle} aria-expanded={isOpen} className="min-h-[44px] min-w-0 flex-1 text-start"><span className="block text-sm font-extrabold text-navy dark:text-slate-100">{name}</span><span className="mt-1 block text-[10px] font-bold uppercase text-orange">{formula.subject} · {lesson?.title[lang]??formula.lessonId}</span></button><button onClick={onBookmark} aria-label={t(bookmarked?"flag.formulas.unbookmark":"flag.formulas.bookmark")} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 dark:bg-slate-700">{bookmarked?<BookmarkCheck className="h-4 w-4 text-orange"/>:<Bookmark className="h-4 w-4"/>}</button></div>
    <div dir="ltr" className="mt-2 overflow-x-auto rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-900"><MathText className="text-base font-bold text-navy dark:text-slate-100">{`$${formula.latex}$`}</MathText></div>
    {isOpen&&<div className="mt-3 space-y-2.5">
      <div className="grid gap-2 sm:grid-cols-2">{formula.variables.map(variable=><label key={variable.symbol} className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300"><span>{variable.label[lang]||variable.label.fr} <b dir="ltr">({variable.symbol})</b></span><div className="mt-1 flex gap-1"><input type="number" inputMode="decimal" value={inputs[variable.symbol]?.value??0} onChange={e=>onInput(variable.symbol,{value:Number(e.target.value),unit:inputs[variable.symbol]?.unit??variable.defaultUnit})} className="input min-h-[44px] min-w-0 px-3"/><select aria-label={t("flag.formulas.unit")} value={inputs[variable.symbol]?.unit??variable.defaultUnit} onChange={e=>onInput(variable.symbol,{value:inputs[variable.symbol]?.value??0,unit:e.target.value})} className="min-h-[44px] max-w-[100px] rounded-xl border border-slate-200 bg-white px-2 text-xs dark:border-slate-700 dark:bg-slate-800">{[variable.defaultUnit,...(variable.altUnits??[]).map(u=>u.unit)].map((unit,index)=><option key={`${unit}-${index}`} value={unit}>{unit}</option>)}</select></div></label>)}</div>
      {result&&<div className="rounded-xl bg-navy p-3 text-white"><p className="text-[10px] font-bold uppercase text-orange">{t("flag.formulas.result")}</p><p className="mt-1 text-lg font-black"><span dir="ltr">{formula.resultLabel.symbol} = {formatFormulaNumber(result.result)} {formula.resultLabel.unit}</span></p><p className="mt-1 break-words text-[10px] text-slate-200">{t("flag.formulas.substitution")}: {buildSubstitution(formula,result)}</p></div>}
      <button onClick={onExample} className="btn-ghost min-h-[44px] w-full text-xs">{t(isExample?"flag.formulas.hideExample":"flag.formulas.example")}</button>
      {isExample&&<div className="rounded-xl border border-orange/20 bg-orange-soft/50 p-3 dark:bg-orange-950/20"><p className="text-[10px] font-bold text-orange-dark">{formula.examExample.source}</p><MathText className="mt-1 text-xs">{formula.examExample.statement[lang]||formula.examExample.statement.fr}</MathText><button onClick={onPrefill} className="btn-primary mt-2 min-h-[44px] w-full text-xs">{t("flag.formulas.testValues")}</button><details className="mt-2 text-xs"><summary className="min-h-[44px] cursor-pointer py-2 font-bold">{t("flag.formulas.result")}</summary><MathText>{formula.examExample.solution[lang]||formula.examExample.solution.fr}</MathText></details></div>}
      {lesson&&<Link href={`/lessons/${lesson.slug}`} className="btn-ghost min-h-[44px] w-full text-xs">{t("flag.formulas.openLesson")} →</Link>}
    </div>}
  </article>;
}
