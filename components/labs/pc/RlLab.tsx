"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isRlValidated, rlIp } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { l: 0.5, r: 100, e: 5 };

export default function RlLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [l, setL] = useState(DEFAULTS.l);
  const [r, setR] = useState(DEFAULTS.r);
  const [e, setE] = useState(DEFAULTS.e);

  const ip = rlIp(e, r);
  const tau = l / r;
  const valid = isRlValidated(e, r);

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // i(t) = I_p (1 - exp(-t/tau))
  const tMax = Math.max(5 * tau, 0.05);
  const W = 320;
  const H = 190;
  const left = 34;
  const right = 12;
  const top = 14;
  const bottom = 28;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const xOf = (tv: number) => left + (Math.min(tMax, Math.max(0, tv)) / tMax) * plotW;
  const yOf = (i: number) => top + ((ip - Math.max(0, Math.min(ip, i))) / ip) * plotH;
  const samples = 40;
  const path = Array.from({ length: samples }, (_, i) => {
    const tv = (tMax * i) / (samples - 1);
    const iVal = ip * (1 - Math.exp(-tv / tau));
    return `${i === 0 ? "M" : "L"} ${xOf(tv).toFixed(1)} ${yOf(iVal).toFixed(1)}`;
  }).join(" ");

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.rl.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.rl.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.rl.sub")}
        </p>

        <svg viewBox={`0 0 ${W} ${H}`} style={{ direction: "ltr" }} className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300" role="img" aria-label={t("labs.rl.chart")}>
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 4} y={top + 4} fontSize="7.5" textAnchor="end" fill="currentColor">I_p</text>
          <text x={W - right} y={H - 2} fontSize="7.5" textAnchor="end" fill="currentColor">t (s)</text>
          <path d={path} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
          {/* Asymptote I_p and 0,63 I_p marker at t = tau */}
          <line x1={left} x2={W - right} y1={yOf(ip)} y2={yOf(ip)} stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 3" strokeOpacity="0.7" />
          <line x1={xOf(tau)} x2={xOf(tau)} y1={yOf(0.63 * ip)} y2={H - bottom} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={xOf(tau)} cy={yOf(0.63 * ip)} r="3.2" fill="#10b981" />
          <text x={Math.min(W - 40, xOf(tau) + 4)} y={Math.max(top + 8, yOf(0.63 * ip) - 5)} fontSize="7.5" fontWeight="700" fill="#10b981">0,63 I_p</text>
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.rl.r.ip")} value={`${Number.isFinite(ip) ? ip.toFixed(2) : "∞"} A`} accent />
          <LabReadout label={t("labs.rl.r.tau")} value={`${tau.toFixed(3)} s`} />
        </div>

      </div>

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.rl.s.l")} value={l} min={0.05} max={1.0} step={0.05} display={`${l} H`} onChange={setL} />
        <LabSlider label={t("labs.rl.s.r")} value={r} min={10} max={200} step={5} display={`${r} Ω`} onChange={setR} />
        <LabSlider label={t("labs.rl.s.e")} value={e} min={3} max={12} step={0.5} display={`${e} V`} onChange={setE} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.rl.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setL(DEFAULTS.l);
          setR(DEFAULTS.r);
          setE(DEFAULTS.e);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
