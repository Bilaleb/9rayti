"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FlaskConical, ShieldCheck } from "lucide-react";
import { useApp } from "@/lib/store";
import {
  LABS_EVENT,
  LAB_META,
  TP_IDS,
  LAB_SECTIONS,
  loadLabProgress,
  markTpValidated,
  labSubjectOf,
  type TpId,
  type LabSubjectId,
} from "@/lib/labs";
import ProgressBar from "@/components/ProgressBar";
import { ValidatedBadge } from "@/components/labs/LabUi";
import TitrationLab from "@/components/labs/TitrationLab";
import DecayLab from "@/components/labs/DecayLab";
import WavesLab from "@/components/labs/WavesLab";
import OhmLab from "@/components/labs/OhmLab";
import ProjectileLab from "@/components/labs/ProjectileLab";
import SolutionPhLab from "@/components/labs/SolutionPhLab";
import RcLab from "@/components/labs/pc/RcLab";
import RlLab from "@/components/labs/pc/RlLab";
import LensLab from "@/components/labs/pc/LensLab";
import FreeFallLab from "@/components/labs/pc/FreeFallLab";
import PendulumLab from "@/components/labs/pc/PendulumLab";
import DiffractionLab from "@/components/labs/pc/DiffractionLab";
import DopplerLab from "@/components/labs/pc/DopplerLab";
import CellLab from "@/components/labs/pc/CellLab";
import TangentLab from "@/components/labs/math/TangentLab";
import IntegralLab from "@/components/labs/math/IntegralLab";
import SequencesLab from "@/components/labs/math/SequencesLab";
import ComplexLab from "@/components/labs/math/ComplexLab";
import BinomialLab from "@/components/labs/math/BinomialLab";
import TrigLab from "@/components/labs/math/TrigLab";
import AsymptotesLab from "@/components/labs/math/AsymptotesLab";
import EnzymeLab from "@/components/labs/svt/EnzymeLab";
import PunnettLab from "@/components/labs/svt/PunnettLab";
import OsmosisLab from "@/components/labs/svt/OsmosisLab";
import ImmunologyLab from "@/components/labs/svt/ImmunologyLab";
import GeologyLab from "@/components/labs/svt/GeologyLab";
import { cn, fmt } from "@/lib/utils";

function isTp(value: string | null): value is TpId {
  return !!value && (TP_IDS as string[]).includes(value);
}

type Section = (typeof LAB_SECTIONS)[number];

function LabsContent() {
  const { t, ready, state } = useApp();
  const searchParams = useSearchParams();
  const initial = searchParams?.get("tp") ?? null;
  const [tab, setTab] = useState<TpId>(isTp(initial) ? initial : "tp_titration");
  const [section, setSection] = useState<LabSubjectId>(() => (isTp(initial) ? labSubjectOf(initial) : "pc"));
  const [validated, setValidated] = useState<TpId[]>([]);

  useEffect(() => {
    const tp = searchParams?.get("tp") ?? null;
    if (isTp(tp)) {
      setTab(tp);
      setSection(labSubjectOf(tp));
    }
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

  useEffect(() => {
    const el = document.getElementById(`section-${labSubjectOf(tab)}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [tab]);

  const markValidated = useCallback((id: TpId) => {
    setValidated(markTpValidated(id));
  }, []);

  if (!ready) return null;

  const validatedCount = TP_IDS.filter((id) => validated.includes(id)).length;
  const pct = Math.round((validatedCount / TP_IDS.length) * 100);
  const isDone = (id: TpId) => validated.includes(id);
  const sectionTitle = (sec: Section) => (state.lang === "ar" ? t(sec.arTitleKey) : t(sec.titleKey));

  const renderCurrentLab = () => {
    switch (tab) {
      case "tp_titration":
        return <TitrationLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_decay":
        return <DecayLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_waves":
        return <WavesLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_ohm":
        return <OhmLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_projectile":
        return <ProjectileLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_solution_ph":
        return <SolutionPhLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_rc":
        return <RcLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_rl":
        return <RlLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_lens":
        return <LensLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_freefall":
        return <FreeFallLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_pendulum":
        return <PendulumLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_diffraction":
        return <DiffractionLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_doppler":
        return <DopplerLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_cell":
        return <CellLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_tangent":
        return <TangentLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_integral":
        return <IntegralLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_sequences":
        return <SequencesLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_complex":
        return <ComplexLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_binomial":
        return <BinomialLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_trig":
        return <TrigLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_asymptotes":
        return <AsymptotesLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_enzyme":
        return <EnzymeLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_punnett":
        return <PunnettLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_osmosis":
        return <OsmosisLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_immunology":
        return <ImmunologyLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      case "tp_geology":
        return <GeologyLab key={tab} validated={isDone(tab)} onValidated={() => markValidated(tab)} />;
      default:
        return null;
    }
  };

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
        {LAB_SECTIONS.map((sec) => (
          <button
            key={sec.id}
            type="button"
            onClick={() => {
              setSection(sec.id);
              document.getElementById(`section-${sec.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={cn(
              "inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition",
              section === sec.id
                ? "border-navy bg-navy text-white dark:border-orange dark:bg-orange"
                : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            <span>{sectionTitle(sec)}</span>
            <span className="text-[11px] font-bold opacity-80">({sec.count})</span>
          </button>
        ))}
      </div>

      {LAB_SECTIONS.map((sec) => {
        const doneCount = sec.labIds.filter((id) => isDone(id)).length;
        const secPct = Math.round((doneCount / sec.count) * 100);
        return (
          <section key={sec.id} id={`section-${sec.id}`} className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
                <span>{LAB_META.find((m) => m.id === sec.labIds[0])?.emoji}</span>
                {sectionTitle(sec)}
              </h2>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {doneCount}/{sec.count} {state.lang === "ar" ? "تجارب مكتملة" : "TP validés"}
              </span>
            </div>
            <ProgressBar value={secPct} />
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
              {sec.labIds.map((id) => {
                const meta = LAB_META.find((m) => m.id === id);
                if (!meta) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    className={cn(
                      "inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition",
                      tab === id
                        ? "border-navy bg-navy text-white dark:border-orange dark:bg-orange"
                        : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    )}
                  >
                    <span>{meta.emoji}</span>
                    <span>{t(meta.titleKey)}</span>
                    {isDone(id) && <ValidatedBadge label={t("labs.validated")} />}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {isDone(tab) && <ValidatedBadge label={t("labs.validated")} />}

      {renderCurrentLab()}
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
