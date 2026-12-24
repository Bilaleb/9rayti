"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isTrigValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { th: 45 };
const W = 320;
const H = 190;
const CX = 160;
const CY = 95;
const RAD = 64;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

export default function TrigLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [th, setTh] = useState(DEFAULTS.th);
  const rad = (th * Math.PI) / 180;
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const valid = isTrigValidated(th);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const px = CX + RAD * c;
  const py = CY - RAD * s;
  const hypX = px;
  const hypY = py;
  const arcR = 22;
  const arcEndX = CX + arcR * c;
  const arcEndY = CY - arcR * s;
  const fullTurn = th >= 359.5;
  const arcLarge = th > 180 ? 1 : 0;
  const midRad = rad / 2;
  const thetaLabelX = CX + 36 * Math.cos(midRad);
  const thetaLabelY = CY - 36 * Math.sin(midRad) + 3;

  // cos projection label (along the horizontal leg)
  const cosLabelX = (CX + px) / 2;
  const cosLabelY = py < CY ? CY + 15 : CY - 8;
  // sin projection label (along the vertical leg)
  const sinToRight = px >= CX - 10;
  const sinLabelX = sinToRight ? px + 7 : px - 7;
  const sinLabelY = Math.abs(py - CY) < 14 ? py - 6 : (CY + py) / 2 + 3;

  const axisW = RAD + 16;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.trig.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.trig.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.trig.chart")}
        >
          <defs>
            <clipPath id="trig-clip">
              <rect x="2" y="2" width={W - 4} height={H - 4} />
            </clipPath>
          </defs>
          <g clipPath="url(#trig-clip)">
            {/* Unit circle */}
            <circle cx={CX} cy={CY} r={RAD} fill="#3b82f6" fillOpacity="0.07" stroke="#3b82f6" strokeWidth="1.8" />
            {/* Axes */}
            <line x1={CX - axisW} x2={CX + axisW} y1={CY} y2={CY} stroke="currentColor" strokeWidth="1" />
            <polygon points={`${CX + axisW + 4},${CY} ${CX + axisW - 4},${CY - 3.5} ${CX + axisW - 4},${CY + 3.5}`} fill="currentColor" />
            <line x1={CX} x2={CX} y1={CY + axisW} y2={CY - axisW} stroke="currentColor" strokeWidth="1" />
            <polygon points={`${CX},${CY - axisW - 4} ${CX - 3.5},${CY - axisW + 4} ${CX + 3.5},${CY - axisW + 4}`} fill="currentColor" />
            <text x={CX + axisW} y={CY + 13} fontSize="7.5" textAnchor="end" fill="currentColor">cos</text>
            <text x={CX + 6} y={CY - axisW} fontSize="7.5" fill="currentColor">sin</text>
            <text x={CX - 7} y={CY + 12} fontSize="8" textAnchor="end" fill="currentColor">O</text>
            <text x={CX + RAD} y={CY + 12} fontSize="7" textAnchor="middle" fill="#3b82f6">1</text>
            <text x={CX - RAD} y={CY + 12} fontSize="7" textAnchor="middle" fill="#3b82f6">-1</text>
            <text x={CX - 5} y={CY - RAD - 3} fontSize="7" textAnchor="end" fill="#3b82f6">1</text>
            <text x={CX - 5} y={CY + RAD + 7} fontSize="7" textAnchor="end" fill="#3b82f6">-1</text>

            {/* Right triangle */}
            <polygon points={`${CX},${CY} ${nf(px)},${CY} ${nf(px)},${nf(py)}`} fill="#f97316" fillOpacity="0.1" />
            {/* cos projection on x-axis */}
            <line x1={CX} y1={CY} x2={nf(px)} y2={CY} stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
            {/* sin projection */}
            <line x1={nf(px)} y1={CY} x2={nf(px)} y2={nf(py)} stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
            {/* Radius OP */}
            <line x1={CX} y1={CY} x2={nf(hypX)} y2={nf(hypY)} stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />

            {/* Angle arc */}
            {fullTurn ? (
              <circle cx={CX} cy={CY} r={arcR} fill="none" stroke="#f59e0b" strokeWidth="1.8" />
            ) : (
              <path
                d={`M ${nf(CX + arcR)} ${nf(CY)} A ${arcR} ${arcR} 0 ${arcLarge} 0 ${nf(arcEndX)} ${nf(arcEndY)}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
            <text x={thetaLabelX} y={thetaLabelY} fontSize="11" fontWeight="800" textAnchor="middle" fill="#f59e0b">θ</text>

            {/* Point P */}
            <circle cx={nf(px)} cy={nf(py)} r="4.8" fill="#f97316" stroke="#fff" strokeWidth="1.2" />
          </g>
          <text x={cosLabelX} y={Math.min(H - 6, cosLabelY)} fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#3b82f6">
            cos θ
          </text>
          <text
            x={sinToRight ? Math.min(W - 6, sinLabelX) : Math.max(6, sinLabelX)}
            y={Math.min(H - 6, Math.max(12, sinLabelY))}
            fontSize="8.5"
            fontWeight="700"
            textAnchor={sinToRight ? "start" : "end"}
            fill="#10b981"
          >
            sin θ
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.trig.r.sin")} value={`${s.toFixed(2)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.trig.s.th")} value={th} min={0} max={360} step={1} display={`${th}°`} onChange={setTh} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.trig.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setTh(DEFAULTS.th);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
