"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isRcValidated, rcTau } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { r: 1000, c: 100, e: 5 };

export default function RcLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [r, setR] = useState(DEFAULTS.r);
  const [c, setC] = useState(DEFAULTS.c);
  const [e, setE] = useState(DEFAULTS.e);

  const tau = rcTau(r, c);
  const valid = isRcValidated(r, c);

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // u_C(t) = E(1 - exp(-t/tau)); t* is where u_C = 0.63 E.
  const tStar = tau * Math.log(1 / (1 - 0.63));
  const ec = 0.5 * c * 1e-6 * e * e;

  // Chart geometry (viewBox 320 × 190)
  const W = 320;
  const H = 190;
  const left = 34;
  const right = 12;
  const top = 14;
  const bottom = 28;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const tMax = Math.max(2 * tau, 0.5);
  const xOf = (tv: number) => left + (Math.min(tMax, Math.max(0, tv)) / tMax) * plotW;
  const yOf = (u: number) => top + ((e - Math.max(0, Math.min(e, u))) / e) * plotH;

  const samples = 40;
  const path = Array.from({ length: samples }, (_, i) => {
    const tv = (tMax * i) / (samples - 1);
    const u = e * (1 - Math.exp(-tv / tau));
    return `${i === 0 ? "M" : "L"} ${xOf(tv).toFixed(1)} ${yOf(u).toFixed(1)}`;
  }).join(" ");

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.rc.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.rc.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.rc.sub")}
        </p>

        <svg viewBox={`0 0 ${W} ${H}`} style={{ direction: "ltr" }} className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300" role="img" aria-label={t("labs.rc.chart")}>
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 4} y={top + 4} fontSize="7.5" textAnchor="end" fill="currentColor">E</text>
          <text x={W - right} y={H - 2} fontSize="7.5" textAnchor="end" fill="currentColor">t (s)</text>
          <path d={path} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
          {/* 0.63 E marker */}
          <line x1={xOf(tStar)} x2={xOf(tStar)} y1={yOf(0.63 * e)} y2={H - bottom} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={xOf(tStar)} cy={yOf(0.63 * e)} r="3.2" fill="#10b981" />
          <text x={xOf(tStar) + 4} y={yOf(0.63 * e) - 5} fontSize="7.5" fontWeight="700" fill="#10b981">0,63 E</text>
        </svg>

        <div className="mt-2 grid grid-cols-3 gap-2">
          <LabReadout label={t("labs.rc.r.tau")} value={`${tau.toFixed(3)} s`} accent />
          <LabReadout label={t("labs.rc.r.ec")} value={`${ec.toFixed(2)} J`} />
          <LabReadout label={t("labs.rc.r.uc")} value={`${(0.63 * e).toFixed(2)} V`} />
        </div>

      </div>

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.rc.s.r")} value={r} min={100} max={2000} step={10} display={`${r} Ω`} onChange={setR} />
        <LabSlider label={t("labs.rc.s.c")} value={c} min={10} max={200} step={5} display={`${c} µF`} onChange={setC} />
        <LabSlider label={t("labs.rc.s.e")} value={e} min={3} max={12} step={0.5} display={`${e} V`} onChange={setE} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.rc.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setR(DEFAULTS.r);
          setC(DEFAULTS.c);
          setE(DEFAULTS.e);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
