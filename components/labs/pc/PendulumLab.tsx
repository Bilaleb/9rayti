"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isPendulumValidated, pendulumPeriod } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { l: 2, g: 9.8 };
const W = 320;
const H = 190;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const ORANGE = "#f97316";
const BLUE = "#3b82f6";

export default function PendulumLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [l, setL] = useState(DEFAULTS.l);
  const [g, setG] = useState(DEFAULTS.g);
  const T0 = pendulumPeriod(l, g);
  const valid = isPendulumValidated(l, g);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // Pendulum (left panel)
  const pivotX = 82;
  const pivotY = 20;
  const rodLen = 34 + (Math.max(0.2, Math.min(2.5, l)) / 2.5) * 90;
  const theta0 = (26 * Math.PI) / 180;
  const bobX = pivotX + rodLen * Math.sin(theta0);
  const bobY = pivotY + rodLen * Math.cos(theta0);
  const arcLeftX = pivotX - rodLen * Math.sin(theta0);
  const arcLeftY = pivotY + rodLen * Math.cos(theta0);
  const arcRightX = pivotX + rodLen * Math.sin(theta0);
  const arcRightY = pivotY + rodLen * Math.cos(theta0);
  const angleArcR = 22;
  const angleEndX = pivotX + angleArcR * Math.sin(theta0);
  const angleEndY = pivotY + angleArcR * Math.cos(theta0);
  const thetaLabelX = pivotX + 31 * Math.sin(theta0 / 2);
  const thetaLabelY = pivotY + 31 * Math.cos(theta0 / 2) + 3;

  // Theta(t) = theta0 cos(2 pi t / T0) over two periods (right panel)
  const px0 = 178;
  const px1 = 304;
  const py0 = 34;
  const py1 = 128;
  const midY = (py0 + py1) / 2;
  const ampY = (py1 - py0) / 2;
  const period = T0 > 0 && Number.isFinite(T0) ? T0 : 1;
  const tMax = 2 * period;
  const xOf = (tv: number) => px0 + (tv / tMax) * (px1 - px0);
  const wave = Array.from({ length: 121 }, (_, i) => {
    const tv = (tMax * i) / 120;
    const y = midY - ampY * Math.cos((2 * Math.PI * tv) / period);
    return `${i === 0 ? "M" : "L"} ${nf(xOf(tv))} ${nf(y)}`;
  }).join(" ");

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.pendulum.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.pendulum.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.pendulum.chart")}
        >
          {/* Support */}
          <line x1={pivotX - 26} x2={pivotX + 26} y1="12" y2="12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={pivotX - 18} x2={pivotX - 18} y1="12" y2="19" stroke="currentColor" strokeWidth="1.6" />
          <line x1={pivotX + 18} x2={pivotX + 18} y1="12" y2="19" stroke="currentColor" strokeWidth="1.6" />
          {/* Equilibrium + swing path */}
          <line x1={pivotX} x2={pivotX} y1={pivotY} y2={pivotY + rodLen + 12} stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.6" />
          <path
            d={`M ${nf(arcLeftX)} ${nf(arcLeftY)} A ${nf(rodLen)} ${nf(rodLen)} 0 0 0 ${nf(arcRightX)} ${nf(arcRightY)}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeDasharray="4 3"
            strokeOpacity="0.55"
          />
          {/* Rod + bob */}
          <line x1={pivotX} y1={pivotY} x2={nf(bobX)} y2={nf(bobY)} stroke={ORANGE} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={pivotX} cy={pivotY} r="3.4" fill="currentColor" />
          <circle cx={nf(bobX)} cy={nf(bobY)} r="9" fill={ORANGE} stroke="#fff" strokeWidth="1.4" />
          {/* Angle theta0 */}
          <path
            d={`M ${pivotX} ${pivotY + angleArcR} A ${angleArcR} ${angleArcR} 0 0 0 ${nf(angleEndX)} ${nf(angleEndY)}`}
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <text x={thetaLabelX} y={thetaLabelY} fontSize="10" fontWeight="800" textAnchor="middle" fill="#f59e0b">θ₀</text>
          <text x={nf(bobX + 13)} y={nf(bobY + 4)} fontSize="8" fontWeight="700" fill={ORANGE}>m</text>
          <text x={nf((pivotX + bobX) / 2 - 12)} y={nf((pivotY + bobY) / 2)} fontSize="8" fontWeight="700" fill="currentColor">L</text>

          {/* Temporal plot theta(t) */}
          <line x1={px0} x2={px1 + 5} y1={midY} y2={midY} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${px1 + 9},${midY} ${px1 + 1},${midY - 3.2} ${px1 + 1},${midY + 3.2}`} fill="currentColor" />
          <line x1={px0} x2={px0} y1={py0 - 6} y2={py1 + 6} stroke="currentColor" strokeWidth="1" />
          <text x={px0 - 5} y={py0 - 2} fontSize="8" textAnchor="end" fill="currentColor">θ</text>
          <text x={px1 + 2} y={midY + 13} fontSize="8" textAnchor="end" fill="currentColor">t</text>
          <path d={wave} fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
          {/* Period markers */}
          <line x1={xOf(period)} x2={xOf(period)} y1={py0 - 4} y2={py1 + 4} stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={xOf(tMax)} x2={xOf(tMax)} y1={py0 - 4} y2={py1 + 4} stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx={xOf(0)} cy={py0} r="3.4" fill={ORANGE} />
          <text x={xOf(period)} y={py1 + 16} fontSize="7.5" fontWeight="700" textAnchor="middle" fill={ORANGE}>T₀</text>
          <text x={xOf(tMax)} y={py1 + 16} fontSize="7.5" fontWeight="700" textAnchor="middle" fill={ORANGE}>2T₀</text>
          <text x={px0 + 4} y={py1 + 30} fontSize="8" fontWeight="700" fill="currentColor">
            T₀ = {T0.toFixed(2)} s
          </text>
          <text x={px0 + 4} y={py1 + 42} fontSize="7.5" fill="currentColor">
            L = {l.toFixed(2)} m · g = {g.toFixed(1)} m/s²
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.pendulum.r.T0")} value={`${T0.toFixed(2)} s`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.pendulum.s.L")} value={l} min={0.2} max={2.5} step={0.05} display={`${l} m`} onChange={setL} />
        <LabSlider label={t("labs.pendulum.s.g")} value={g} min={1.6} max={15} step={0.1} display={`${g} m/s²`} onChange={setG} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.pendulum.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setL(DEFAULTS.l);
          setG(DEFAULTS.g);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
