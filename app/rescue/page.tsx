"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, Check, ChevronDown, Share2, ShieldAlert } from "lucide-react";
import { useApp } from "@/lib/store";
import { lessonsFor, getSubject } from "@/lib/content";
import { coefficientForSubject } from "@/lib/content/curriculum";
import { daysUntil, nationalBacDate, regionalBacDate, fmt } from "@/lib/utils";
import ProgressBar from "@/components/ProgressBar";
import { buildRescuePlan, catchUpPlan, dayStatus, localDayKey, planDayNumber, planProgress, tasksForDay, type Confidence, type RescueConfig, type RescuePlan, type RescueTask } from "@/lib/flagship/rescue";
import { useFlagshipState } from "@/lib/flagship/storage";

const KEY = "9rayti_rescue_plan_v1";

export default function RescuePage() {
  const { state, t, ready } = useApp();
  const profile = state.profile;
  const level = profile?.level ?? "2bac";
  const track = profile?.track ?? "pc";
  const bacDate = level === "1bac" ? regionalBacDate() : nationalBacDate();
  const suggestedDays = Math.max(1, daysUntil(bacDate));
  const availableLessons = lessonsFor(profile);
  const subjects = Array.from(new Set(availableLessons.map((l) => l.subject)));
  const coefficients = Object.fromEntries(subjects.map((subject) => [subject, coefficientForSubject(track, subject, level) ?? 1]));
  const { value: plan, setValue: setPlan } = useFlagshipState<RescuePlan | null>(KEY, "rescuePlan", null, (local, cloud) => {
    const valid = (value: RescuePlan | null): value is RescuePlan =>
      Boolean(value && typeof value === "object" && value.config && Array.isArray(value.tasks));
    if (!valid(local)) return valid(cloud) ? cloud : null;
    if (!valid(cloud)) return local;
    return (cloud.updatedAt ?? "") > (local.updatedAt ?? "") ? cloud : local;
  });
  const [step, setStep] = useState(1);
  const [days, setDays] = useState(suggestedDays);
  const [dailyHours, setDailyHours] = useState<1 | 2 | 3 | 4>(2);
  const [targetGrade, setTargetGrade] = useState(12);
  const [confidence, setConfidence] = useState<Record<string, Confidence>>({});
  const [day, setDay] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const lessonBySlug = useMemo(() => new Map(availableLessons.map((l) => [l.slug, l])), [availableLessons]);
  if (!ready) return null;

  const config: RescueConfig = {
    days, dailyHours, targetGrade, confidence, subjectCoefficients: coefficients,
    level, track, bacLibre: profile?.bacLibre, startDate: localDayKey(),
  };
  const activePlan = plan;
  const currentDay = activePlan ? Math.min(activePlan.config.days, planDayNumber(activePlan)) : 1;
  const selectedDay = day ?? currentDay;
  const dayTasks = activePlan ? tasksForDay(activePlan, selectedDay) : [];
  const progress = activePlan ? planProgress(activePlan) : { done: 0, total: 0, pct: 0 };
  const subjectName = (id: string) => getSubject(id as any).name[state.lang] ?? id;
  const createPlan = () => {
    const next = buildRescuePlan({ config, lessons: availableLessons });
    setPlan(next);
    setDay(1);
    setStep(3);
  };
  const toggleTask = (task: RescueTask) => {
    if (!activePlan) return;
    const completed = { ...activePlan.completed };
    if (completed[task.id]) delete completed[task.id];
    else completed[task.id] = new Date().toISOString();
    setPlan({ ...activePlan, completed, updatedAt: new Date().toISOString() });
  };
  const catchUp = () => {
    if (!activePlan) return;
    const result = catchUpPlan(activePlan);
    setPlan(result.plan);
    setNotice(result.moved ? fmt(t("flag.rescue.catchupDone"), { n: result.moved }) : t("flag.rescue.catchupNone"));
  };
  const share = () => {
    if (!activePlan) return;
    const next = activePlan.tasks.find((task) => !activePlan.completed[task.id]);
    const mission = next ? `${subjectName(next.subject)} · ${next.kind==="trap"?t("flag.rescue.trap"):next.kind==="exercise"?t("flag.rescue.exercise"):next.kind==="bacblanc"?t("flag.rescue.bacblanc"):t("flag.rescue.lessonReview")}` : t("flag.rescue.finished");
    const text = fmt(t("flag.rescue.shareMsg"), { done: progress.done, total: progress.total, next: mission });
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return <div className="fade-up space-y-4">
    <Link href="/more" className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500"><ArrowLeft className="h-4 w-4 rtl:rotate-180"/>{t("common.back")}</Link>
    <header><h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("flag.rescue.title")}</h1><p className="text-sm text-slate-500 dark:text-slate-400">{t("flag.rescue.bannerSub")}</p></header>

    {activePlan && <section className="card space-y-3 border-orange/20 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2"><div><h2 className="font-extrabold text-navy dark:text-slate-100">{t("flag.rescue.today")}</h2><p className="text-xs text-slate-500">{fmt(t("flag.rescue.tasksDone"), { x: progress.done, y: progress.total })}</p></div><button onClick={share} className="btn-ghost min-h-[44px] px-3 text-xs"><Share2 className="h-4 w-4"/>{t("flag.rescue.share")}</button></div>
      <ProgressBar value={progress.pct}/>
      <div className="flex gap-2 overflow-x-auto pb-1">{Array.from({length:activePlan.config.days},(_,i)=>i+1).map((n)=>{const status=dayStatus(activePlan,n,currentDay);return <button key={n} onClick={()=>setDay(n)} className={`min-h-[44px] shrink-0 rounded-full border px-3 text-[10px] font-bold ${selectedDay===n?"border-navy bg-navy text-white":"border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"}`}><span className="me-1">{status==="done"?"🟢":status==="today"?"🟠":status==="partial"?"🟠":"⚪"}</span>{fmt(t("flag.rescue.day"), {n})}</button>})}</div>
      <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-extrabold text-navy dark:text-slate-100">{fmt(t("flag.rescue.dayOfDays"), {i:selectedDay,n:activePlan.config.days})}</h3><button onClick={catchUp} className="btn-ghost min-h-[44px] px-3 text-[10px]">{t("flag.rescue.catchup")}</button></div>
      {notice&&<p role="status" className="rounded-xl bg-orange-soft p-2 text-xs text-orange-dark">{notice}</p>}
      {!dayTasks.length&&<p className="text-xs text-slate-500">{t("flag.rescue.noTasks")}</p>}
      <div className="space-y-2">{dayTasks.map((task)=>{const lesson=task.lessonSlug?lessonBySlug.get(task.lessonSlug):undefined;const done=!!activePlan.completed[task.id];const taskTitle=lesson?(lesson.title[state.lang]||lesson.title.fr):subjectName(task.subject);const href=task.kind==="trap"?`/radar?lesson=${encodeURIComponent(task.lessonSlug??"")}`:task.kind==="bacblanc"?"/exam":task.kind==="exercise"?`/lessons/${task.lessonSlug}#exercices`:`/lessons/${task.lessonSlug}`;const kindText=task.kind==="trap"?t("flag.rescue.trap"):task.kind==="exercise"?t("flag.rescue.exercise"):task.kind==="bacblanc"?t("flag.rescue.bacblanc"):t("flag.rescue.lessonReview");return <article key={task.id} className={`rounded-xl border p-3 ${done?"border-emerald-200 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/20":"border-slate-200 dark:border-slate-700"}`}>
        <div className="flex items-start gap-2"><button aria-label={t(done?"flag.rescue.done":"flag.rescue.today")} aria-pressed={done} onClick={()=>toggleTask(task)} className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${done?"border-emerald-500 bg-emerald-500 text-white":"border-slate-300 dark:border-slate-600"}`}>{done&&<Check className="h-4 w-4"/>}</button><div className="min-w-0 flex-1"><p className="text-xs font-extrabold text-navy dark:text-slate-100">{taskTitle}</p><p className="mt-0.5 text-[10px] text-slate-500">{kindText} · {fmt(t("flag.rescue.coeff"), {n:coefficients[task.subject]??1})} · {fmt(t("flag.rescue.minutes"), {n:task.minutes})}</p><Link href={href} className="mt-2 inline-flex min-h-[44px] items-center rounded-lg bg-orange-soft px-3 text-[10px] font-bold text-orange-dark dark:bg-orange-950/40">{task.kind==="trap"?t("flag.rescue.openTraps"):task.kind==="exercise"?t("flag.rescue.openExercise"):task.kind==="bacblanc"?t("flag.rescue.openExam"):t("flag.rescue.openLesson")}</Link></div></div>
      </article>})}</div>
      <details className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900"><summary className="flex min-h-[44px] cursor-pointer items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300"><ChevronDown className="h-4 w-4"/>{t("flag.rescue.deferredTitle")} ({activePlan.deferred.length})</summary><p className="my-2 text-[10px] text-slate-500">{t("flag.rescue.deferredHint")}</p><ul className="space-y-1">{activePlan.deferred.map((item)=><li key={item.lessonSlug} className="text-xs">{item.title[state.lang]||item.title.fr}</li>)}</ul></details>
      <button onClick={()=>{setPlan(null);setDay(null);setStep(1)}} className="btn-ghost min-h-[44px] w-full text-xs">{t("flag.rescue.restart")}</button>
    </section>}

    {(!activePlan || step<3)&&<section className="card space-y-4 p-4">
      <div className="flex gap-2">{[1,2,3].map((i)=><span key={i} className={`h-1.5 flex-1 rounded-full ${i<=step?"bg-orange":"bg-slate-200 dark:bg-slate-700"}`}/>)}</div>
      <p className="text-xs font-bold text-orange">{fmt(t("flag.rescue.stepOf"), {i:step,n:3})}</p>
      {step===1&&<div className="space-y-3">
        <label className="block text-xs font-bold">{t("flag.rescue.daysLabel")}<input type="number" min={1} max={365} value={days} onChange={e=>setDays(Math.max(1,Math.min(365,Number(e.target.value)||1)))} className="input mt-1 min-h-[44px]"/><span className="mt-1 block text-[10px] font-normal text-slate-500">{t("flag.rescue.daysHint")}</span></label>
        <fieldset><legend className="mb-1 text-xs font-bold">{t("flag.rescue.hoursLabel")}</legend><div className="grid grid-cols-2 gap-2">{([1,2,3,4] as const).map((h)=>{const key=h===1?"hour1":h===2?"hour2":h===3?"hour3":"hour4";return <button key={h} onClick={()=>setDailyHours(h)} className={`min-h-[44px] rounded-xl border px-2 text-xs font-bold ${dailyHours===h?"border-orange bg-orange-soft text-orange-dark":"border-slate-200 dark:border-slate-700"}`}>{t(`flag.rescue.${key}`)}</button>})}</div></fieldset>
        <label className="block text-xs font-bold">{t("flag.rescue.targetLabel")} · {targetGrade}/20<input type="range" min={10} max={16} step={1} value={targetGrade} onChange={e=>setTargetGrade(Number(e.target.value))} className="mt-2 w-full accent-orange"/><span className="flex justify-between text-[9px] font-semibold text-slate-500"><span>{t("flag.rescue.targetPass")}</span><span>{t("flag.rescue.targetGood")}</span><span>{t("flag.rescue.targetHigh")}</span><span>{t("flag.rescue.targetTop")}</span></span></label>
        <button onClick={()=>setStep(2)} className="btn-primary min-h-[44px] w-full text-xs">{t("flag.rescue.next")}</button>
      </div>}
      {step===2&&<div className="space-y-3"><h2 className="text-sm font-extrabold">{t("flag.rescue.confidenceTitle")}</h2><p className="text-[11px] text-slate-500">{t("flag.rescue.confidenceHint")}</p>{subjects.map((id)=>{const options=["red","yellow","green"] as const;return <div key={id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><div className="mb-2 flex justify-between gap-2 text-xs font-bold"><span>{getSubject(id).emoji} {getSubject(id).name[state.lang]}</span><span>{fmt(t("flag.rescue.coeff"), {n:coefficients[id]??1})}</span></div><div className="grid grid-cols-3 gap-1.5">{options.map((c)=>{const k=c==="red"?"red":c==="yellow"?"yellow":"green";return <button key={c} onClick={()=>setConfidence(old=>({...old,[id]:c}))} className={`min-h-[44px] rounded-lg border px-1 text-[10px] font-bold ${confidence[id]===c?c==="red"?"border-rose-400 bg-rose-50 text-rose-700":c==="green"?"border-emerald-400 bg-emerald-50 text-emerald-700":"border-amber-400 bg-amber-50 text-amber-700":"border-slate-200 text-slate-500 dark:border-slate-700"}`}>{t(`flag.rescue.${k}`)}</button>})}</div></div>})}<div className="flex gap-2"><button onClick={()=>setStep(1)} className="btn-ghost min-h-[44px] flex-1 text-xs">{t("common.back")}</button><button onClick={()=>setStep(3)} className="btn-primary min-h-[44px] flex-1 text-xs">{t("flag.rescue.next")}</button></div></div>}
      {step===3&&(()=>{const preview=buildRescuePlan({config,lessons:availableLessons,id:"preview"});const firstTasks=tasksForDay(preview,1);return <div className="space-y-3"><h2 className="text-sm font-extrabold">{t("flag.rescue.previewTitle")}</h2><p className="text-xs text-slate-500">{fmt(t("flag.rescue.previewSub"), {n:days,tasks:preview.tasks.length})}</p>{preview.deferred.length>0&&<p className="rounded-xl bg-orange-soft p-2 text-[11px] text-orange-dark">{fmt(t("flag.rescue.previewDeferred"), {n:preview.deferred.length})}</p>}<div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700"><p className="text-[10px] font-black uppercase text-slate-500">{fmt(t("flag.rescue.dayOfDays"), {i:1,n:days})}</p><ul className="mt-1 space-y-1">{firstTasks.map((task)=>{const lesson=task.lessonSlug?lessonBySlug.get(task.lessonSlug):undefined;const name=lesson?(lesson.title[state.lang]||lesson.title.fr):subjectName(task.subject);return <li key={task.id} className="flex items-center justify-between gap-2 text-xs"><span className="min-w-0 truncate">{name}</span><span className="shrink-0 text-[10px] text-slate-500">{task.kind==="trap"?t("flag.rescue.trap"):task.kind==="exercise"?t("flag.rescue.exercise"):task.kind==="bacblanc"?t("flag.rescue.bacblanc"):t("flag.rescue.lessonReview")} · {fmt(t("flag.rescue.minutes"),{n:task.minutes})}</span></li>})}</ul></div><p className="text-[10px] text-slate-500">{t("flag.rescue.targetHint")}</p><button onClick={createPlan} className="btn-primary min-h-[44px] w-full text-xs">{t("flag.rescue.start")}</button><button onClick={()=>setStep(2)} className="btn-ghost min-h-[44px] w-full text-xs">{t("common.back")}</button></div>})()}
    </section>}
    <p className="text-center text-[10px] text-slate-400">{t("flag.rescue.daysHint")}</p>
  </div>;
}
