"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isComplexValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { a: 0, b: 1 };
const W = 320;
const H = 190;
const CX = 160;
const CY = 92;
const RAD = 78;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

export default function ComplexLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [a, setA] = useState(DEFAULTS.a);
  const [b, setB] = useState(DEFAULTS.b);

  const z = Math.hypot(a, b);
  const argDeg = (Math.atan2(b, a) * 180) / Math.PI;
  const valid = isComplexValidated(a, b);

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // Argand plane: same scale on both axes, unit circle always visible.
  const maxAbs = Math.max(1, Math.abs(a), Math.abs(b));
  const span = Math.max(2, maxAbs * 1.15);
  const scale = RAD / span;
  const xOf = (v: number) => CX + v * scale;
  const yOf = (v: number) => CY - v * scale;
  const unitR = scale;
  const px = xOf(a);
  const py = yOf(b);
  const theta = Math.atan2(b, a);
  const vLen = z * scale;
  const arcR = 24;

  // Unit circle + axes
  const axisMinX = CX - RAD - 8;
  const axisMaxX = CX + RAD + 8;
  const axisTopY = CY - RAD - 8;
  const axisBotY = CY + RAD + 8;

  // Angle arc from +Re towards the vector (only when z != 0).
  const hasZ = z > 1e-6 && Number.isFinite(z);
  const arcEndX = CX + arcR * Math.cos(theta);
  const arcEndY = CY - arcR * Math.sin(theta);
  const arcLarge = Math.abs(theta) > Math.PI + 1e-6 ? 1 : 0;
  const arcSweep = b >= 0 ? 0 : 1;
  const midTheta = theta / 2;
  const thetaLabelX = CX + 38 * Math.cos(midTheta);
  const thetaLabelY = CY - 38 * Math.sin(midTheta) + 3;

  // Arrow head for the vector OM.
  const ux = hasZ ? (px - CX) / vLen : 0;
  const uy = hasZ ? (py - CY) / vLen : 0;
  const headLen = 9;
  const headHalf = 4;
  const baseX = px - ux * headLen;
  const baseY = py - uy * headLen;

  const labelNearRight = px > W - 84;
  const labelX = labelNearRight ? px - 8 : px + 8;
  const labelY = Math.max(14, Math.min(H - 32, py - 9));

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.complex.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.complex.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.complex.chart")}
        >
          <defs>
            <clipPath id="complex-clip">
              <rect x="2" y="2" width={W - 4} height={H - 4} />
            </clipPath>
          </defs>
          <g clipPath="url(#complex-clip)">
            {/* Unit circle */}
            <circle cx={CX} cy={CY} r={unitR} fill="#3b82f6" fillOpacity="0.08" stroke="#3b82f6" strokeWidth="1.8" />
            {/* Axes */}
            <line x1={axisMinX} x2={axisMaxX} y1={CY} y2={CY} stroke="currentColor" strokeWidth="1" />
            <polygon points={`${axisMaxX + 5},${CY} ${axisMaxX - 3},${CY - 3.5} ${axisMaxX - 3},${CY + 3.5}`} fill="currentColor" />
            <line x1={CX} x2={CX} y1={axisBotY} y2={axisTopY} stroke="currentColor" strokeWidth="1" />
            <polygon points={`${CX},${axisTopY - 5} ${CX - 3.5},${axisTopY + 3} ${CX + 3.5},${axisTopY + 3}`} fill="currentColor" />
            <text x={axisMaxX} y={CY + 13} fontSize="8" textAnchor="end" fill="currentColor">Re</text>
            <text x={CX + 6} y={axisTopY + 2} fontSize="8" fill="currentColor">Im</text>
            <text x={CX - 8} y={CY + 12} fontSize="8" textAnchor="end" fill="currentColor">O</text>
            <text x={xOf(1)} y={CY + 12} fontSize="7.5" textAnchor="middle" fill="#3b82f6">1</text>
            <text x={xOf(-1)} y={CY + 12} fontSize="7.5" textAnchor="middle" fill="#3b82f6">-1</text>
            <text x={CX - 5} y={yOf(1) - 3} fontSize="7.5" textAnchor="end" fill="#3b82f6">i</text>
            <text x={CX - 5} y={yOf(-1) + 8} fontSize="7.5" textAnchor="end" fill="#3b82f6">-i</text>

            {/* Angle arc theta */}
            {hasZ && (
              <>
                <path
                  d={`M ${nf(CX + arcR)} ${nf(CY)} A ${arcR} ${arcR} 0 ${arcLarge} ${arcSweep} ${nf(arcEndX)} ${nf(arcEndY)}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <text x={thetaLabelX} y={thetaLabelY} fontSize="11" fontWeight="800" textAnchor="middle" fill="#f59e0b">
                  θ
                </text>
              </>
            )}

            {/* Vector OM */}
            {hasZ && (
              <>
                <line x1={CX} y1={CY} x2={nf(px)} y2={nf(py)} stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" />
                <polygon
                  points={`${nf(px)},${nf(py)} ${nf(baseX - uy * headHalf)},${nf(baseY + ux * headHalf)} ${nf(baseX + uy * headHalf)},${nf(baseY - ux * headHalf)}`}
                  fill="#f97316"
                />
              </>
            )}
          </g>
          {/* Point M */}
          <circle cx={nf(px)} cy={nf(py)} r="4.6" fill="#10b981" stroke="#fff" strokeWidth="1.2" />
          <text x={labelX} y={labelY} fontSize="8.5" fontWeight="700" textAnchor={labelNearRight ? "end" : "start"} fill="#10b981">
            M({a.toFixed(1)} ; {b.toFixed(1)})
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.complex.r.z")} value={`${z.toFixed(2)}`} accent />
          <LabReadout label={t("labs.complex.r.th")} value={`${argDeg.toFixed(0)}°`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.complex.s.a")} value={a} min={-5} max={5} step={0.5} display={`${a}`} onChange={setA} />
        <LabSlider label={t("labs.complex.s.b")} value={b} min={-5} max={5} step={0.5} display={`${b}`} onChange={setB} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.complex.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setA(DEFAULTS.a);
          setB(DEFAULTS.b);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
