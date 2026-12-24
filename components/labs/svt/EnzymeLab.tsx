"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isEnzymeValidated, enzymeVelocity } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { T: 37, ph: 7, s: 90 };
const W = 320;
const H = 190;
const L = 34;
const R = 14;
const T0 = 16;
const B = 28;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

export default function EnzymeLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [T, setT] = useState(DEFAULTS.T);
  const [ph, setPh] = useState(DEFAULTS.ph);
  const [s, setS] = useState(DEFAULTS.s);
  const v = enzymeVelocity(T, ph, s);
  const valid = isEnzymeValidated(T, ph, s);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // v(T) at the current pH and [S]: bell curve centred on 37 degC.
  const tMin = 10;
  const tMax = 70;
  const peakV = enzymeVelocity(37, ph, s);
  const yMax = Math.max(0.15, peakV * 1.16);
  const plotW = W - L - R;
  const plotH = H - T0 - B;
  const xOf = (temp: number) => L + ((temp - tMin) / (tMax - tMin)) * plotW;
  const yOf = (val: number) => T0 + ((yMax - Math.min(yMax, Math.max(0, val))) / yMax) * plotH;
  const baseY = yOf(0);

  const coldX = xOf(10);
  const coldW = xOf(20) - coldX;
  const denatX = xOf(55);
  const denatW = xOf(70) - denatX;

  const curve = Array.from({ length: 61 }, (_, i) => {
    const temp = tMin + ((tMax - tMin) * i) / 60;
    return `${i === 0 ? "M" : "L"} ${nf(xOf(temp))} ${nf(yOf(enzymeVelocity(temp, ph, s)))}`;
  }).join(" ");

  const peakX = xOf(37);
  const peakY = yOf(enzymeVelocity(37, ph, s));
  const curX = xOf(T);
  const curY = yOf(v);
  const xTicks = [10, 30, 50, 70];

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.enzyme.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.enzyme.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.enzyme.chart")}
        >
          <defs>
            <clipPath id="enzyme-clip">
              <rect x={L} y={T0} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          {/* Denaturation / cold zones */}
          <rect x={coldX} y={T0} width={coldW} height={plotH} fill="#38bdf8" fillOpacity="0.14" />
          <rect x={denatX} y={T0} width={denatW} height={plotH} fill="#ef4444" fillOpacity="0.16" />
          <text x={coldX + coldW / 2} y={T0 + 11} fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#0ea5e9">
            {t("labs.enzyme.z.cold")}
          </text>
          <text x={denatX + denatW / 2} y={T0 + 11} fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#ef4444">
            {t("labs.enzyme.z.denat")}
          </text>
          {[0.5, 1].map((f) => (
            <line key={f} x1={L} x2={W - R} y1={yOf(yMax * f)} y2={yOf(yMax * f)} stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.8" />
          ))}
          <g clipPath="url(#enzyme-clip)">
            <path d={curve} fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
            {/* Peak optimum at 37 degC */}
            <line x1={peakX} x2={peakX} y1={peakY} y2={baseY} stroke="#10b981" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx={nf(peakX)} cy={nf(peakY)} r="4.2" fill="#10b981" stroke="#fff" strokeWidth="1" />
            {/* Current temperature */}
            <line x1={curX} x2={curX} y1={curY} y2={baseY} stroke="#f97316" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx={nf(curX)} cy={nf(curY)} r="4.8" fill="#f97316" stroke="#fff" strokeWidth="1.2" />
          </g>
          {/* Axes */}
          <line x1={L} x2={W - R} y1={baseY} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <line x1={L} x2={L} y1={T0} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <text x={W - R} y={baseY + 24} fontSize="8" textAnchor="end" fill="currentColor">T (°C)</text>
          <text x={L + 5} y={T0 - 4} fontSize="8" fill="currentColor">v</text>
          {xTicks.map((x) => (
            <g key={x}>
              <line x1={xOf(x)} x2={xOf(x)} y1={baseY - 3} y2={baseY + 3} stroke="currentColor" strokeWidth="0.9" />
              <text x={xOf(x)} y={baseY + 13} fontSize="7.5" textAnchor="middle" fill="currentColor">
                {x}
              </text>
            </g>
          ))}
          <text x={Math.min(W - 14, peakX)} y={Math.max(T0 + 24, peakY - 8)} fontSize="8" fontWeight="700" textAnchor="middle" fill="#10b981">
            37 °C
          </text>
          <text x={L - 5} y={yOf(yMax) + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">
            {yMax.toFixed(2)}
          </text>
          <text x={L - 5} y={baseY + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">0</text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.enzyme.r.v")} value={`${v.toFixed(2)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.enzyme.s.T")} value={T} min={10} max={70} step={1} display={`${T} °C`} onChange={setT} />
        <LabSlider label={t("labs.enzyme.s.ph")} value={ph} min={2} max={12} step={0.5} display={`${ph}`} onChange={setPh} />
        <LabSlider label={t("labs.enzyme.s.s")} value={s} min={0} max={100} step={5} display={`${s}%`} onChange={setS} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.enzyme.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setT(DEFAULTS.T);
          setPh(DEFAULTS.ph);
          setS(DEFAULTS.s);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
