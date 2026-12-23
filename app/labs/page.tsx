"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FlaskConical, ShieldCheck } from "lucide-react";
import { useApp } from "@/lib/store";
import {
  LABS_EVENT,
  LAB_META,
  TP_IDS,
  loadLabProgress,
  markTpValidated,
  type TpId,
} from "@/lib/labs";
import ProgressBar from "@/components/ProgressBar";
import { ValidatedBadge } from "@/components/labs/LabUi";
import TitrationLab from "@/components/labs/TitrationLab";
import DecayLab from "@/components/labs/DecayLab";
import WavesLab from "@/components/labs/WavesLab";
import OhmLab from "@/components/labs/OhmLab";
import ProjectileLab from "@/components/labs/ProjectileLab";
import SolutionPhLab from "@/components/labs/SolutionPhLab";
import { cn, fmt } from "@/lib/utils";

function isTp(value: string | null): value is TpId {
  return !!value && (TP_IDS as string[]).includes(value);
}

function LabsContent() {
  const { t, ready } = useApp();
  const searchParams = useSearchParams();
  const initial = searchParams.get("tp");
  const [tab, setTab] = useState<TpId>(isTp(initial) ? initial : "tp_titration");
  const [validated, setValidated] = useState<TpId[]>([]);

  useEffect(() => {
    const tp = searchParams.get("tp");
    if (isTp(tp)) setTab(tp);
  }, [searchParams]);

  useEffect(() => {
    const refresh = () => setValidated(loadLabProgress());
    refresh();
    window.addEventListener(LABS_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(LABS_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const markValidated = useCallback((id: TpId) => {
    setValidated(markTpValidated(id));
  }, []);

  if (!ready) return null;

  const validatedCount = TP_IDS.filter((id) => validated.includes(id)).length;
  const pct = Math.round((validatedCount / TP_IDS.length) * 100);
  const isDone = (id: TpId) => validated.includes(id);

  return (
    <div className="fade-up space-y-4">
      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <FlaskConical className="h-5 w-5 text-orange" /> {t("labs.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("labs.sub")}</p>
      </header>

      <section className="card p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-extrabold text-navy dark:text-slate-100">
            {fmt(t("labs.validatedCount"), { x: validatedCount })}
          </p>
          <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" /> {pct}%
          </span>
        </div>
        <ProgressBar value={pct} className="mt-2" />
      </section>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {LAB_META.map((lab) => (
          <button
            key={lab.id}
            type="button"
            onClick={() => setTab(lab.id)}
            className={cn(
              "inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition",
              tab === lab.id
                ? "border-navy bg-navy text-white dark:border-orange dark:bg-orange"
                : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            <span>{lab.emoji}</span>
            <span>{t(lab.titleKey)}</span>
            {isDone(lab.id) && <span className="text-emerald-400">✓</span>}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {isDone(tab) && <ValidatedBadge label={t("labs.validated")} />}
      </div>

      {tab === "tp_titration" && (
        <TitrationLab
          key="tp_titration"
          validated={isDone("tp_titration")}
          onValidated={() => markValidated("tp_titration")}
        />
      )}
      {tab === "tp_decay" && (
        <DecayLab
          key="tp_decay"
          validated={isDone("tp_decay")}
          onValidated={() => markValidated("tp_decay")}
        />
      )}
      {tab === "tp_waves" && (
        <WavesLab
          key="tp_waves"
          validated={isDone("tp_waves")}
          onValidated={() => markValidated("tp_waves")}
        />
      )}
      {tab === "tp_ohm" && (
        <OhmLab
          key="tp_ohm"
          validated={isDone("tp_ohm")}
          onValidated={() => markValidated("tp_ohm")}
        />
      )}
      {tab === "tp_projectile" && (
        <ProjectileLab
          key="tp_projectile"
          validated={isDone("tp_projectile")}
          onValidated={() => markValidated("tp_projectile")}
        />
      )}
      {tab === "tp_solution_ph" && (
        <SolutionPhLab
          key="tp_solution_ph"
          validated={isDone("tp_solution_ph")}
          onValidated={() => markValidated("tp_solution_ph")}
        />
      )}
    </div>
  );
}

export default function LabsPage() {
  return (
    <Suspense fallback={null}>
      <LabsContent />
    </Suspense>
  );
}
