"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isTangentValidated, tangentSlope } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { x0: 0 };
const W = 320;
const H = 190;
const L = 34;
const R = 14;
const T = 14;
const B = 28;
const n = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

export default function TangentLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [x0, setX0] = useState(DEFAULTS.x0);
  const fx = x0 * x0;
  const dfx = tangentSlope("x2", x0);
  const valid = isTangentValidated("x2", x0);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // f(x) = x^2; dynamic window keeps the point M(x0, f(x0)) visible.
  const xMin = -5;
  const xMax = Math.max(5, x0 + 2);
  const yMax = Math.max(34, xMax * xMax * 0.9, fx * 1.15 + 4);
  const yMin = -Math.max(6, yMax * 0.22);
  const plotW = W - L - R;
  const plotH = H - T - B;
  const xOf = (x: number) => L + ((x - xMin) / (xMax - xMin)) * plotW;
  const yOf = (y: number) => T + ((yMax - y) / (yMax - yMin)) * plotH;
  const zeroY = yOf(0);
  const zeroX = xOf(0);

  const curve = Array.from({ length: 81 }, (_, i) => {
    const x = xMin + ((xMax - xMin) * i) / 80;
    return `${i === 0 ? "M" : "L"} ${n(xOf(x))} ${n(yOf(x * x))}`;
  }).join(" ");

  // Tangent line T: y = f(x0) + f'(x0) (x - x0).
  const tanY = (x: number) => fx + dfx * (x - x0);
  const px = xOf(x0);
  const py = yOf(fx);
  const xTicks = [-4, -2, 0, 2, 4].filter((x) => x >= xMin && x <= xMax);
  const yTicks = [0, yMax / 2];
  const labelNearRight = px > W - 96;
  const labelX = labelNearRight ? px - 8 : px + 8;
  const labelY = Math.max(T + 10, py - 9);
  const yLabelAnchor = zeroX < 52 ? "start" : "end";
  const yLabelX = zeroX < 52 ? zeroX + 5 : zeroX - 5;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.tangent.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.tangent.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.tangent.chart")}
        >
          <defs>
            <clipPath id="tangent-clip">
              <rect x={L} y={T} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          {xTicks.map((x) => (
            <line key={`gx-${x}`} x1={xOf(x)} x2={xOf(x)} y1={T} y2={H - B} stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.8" />
          ))}
          {yTicks.map((y, i) => (
            <line key={`gy-${i}`} x1={L} x2={W - R} y1={yOf(y)} y2={yOf(y)} stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.8" />
          ))}
          <g clipPath="url(#tangent-clip)">
            <path d={curve} fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
            <line
              x1={xOf(xMin)}
              y1={yOf(tanY(xMin))}
              x2={xOf(xMax)}
              y2={yOf(tanY(xMax))}
              stroke="#f97316"
              strokeWidth="2.2"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
          </g>
          {/* Axes */}
          <line x1={L} x2={W - R} y1={zeroY} y2={zeroY} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${W - R},${zeroY} ${W - R - 7},${zeroY - 3.5} ${W - R - 7},${zeroY + 3.5}`} fill="currentColor" />
          <line x1={zeroX} x2={zeroX} y1={T} y2={H - B} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${zeroX},${T - 2} ${zeroX - 3.5},${T + 6} ${zeroX + 3.5},${T + 6}`} fill="currentColor" />
          <text x={W - R} y={zeroY + 13} fontSize="8" textAnchor="end" fill="currentColor">x</text>
          <text x={Math.min(W - 14, zeroX + 6)} y={T + 8} fontSize="8" fill="currentColor">y</text>
          {xTicks.map((x) => (
            <g key={`tx-${x}`}>
              <line x1={xOf(x)} x2={xOf(x)} y1={zeroY - 3} y2={zeroY + 3} stroke="currentColor" strokeWidth="0.9" />
              <text x={xOf(x)} y={Math.min(H - 3, zeroY + 14)} fontSize="7.5" textAnchor="middle" fill="currentColor">
                {x}
              </text>
            </g>
          ))}
          {yTicks.map((y, i) => (
            <text key={`ty-${i}`} x={yLabelX} y={yOf(y) + 2.5} fontSize="7.5" textAnchor={yLabelAnchor} fill="currentColor">
              {y.toFixed(0)}
            </text>
          ))}
          {/* Point M(x0, f(x0)) */}
          <line x1={px} x2={px} y1={py} y2={zeroY} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={px} cy={py} r="4.6" fill="#10b981" stroke="#fff" strokeWidth="1.2" />
          <text x={labelX} y={labelY} fontSize="8.5" fontWeight="700" textAnchor={labelNearRight ? "end" : "start"} fill="#10b981">
            M({x0.toFixed(1)} ; {fx.toFixed(1)})
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.tangent.r.fx")} value={`${fx.toFixed(2)}`} />
          <LabReadout label={t("labs.tangent.r.dfx")} value={`${dfx.toFixed(2)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.tangent.s.x0")} value={x0} min={-5} max={15} step={0.5} display={`${x0}`} onChange={setX0} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.tangent.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setX0(DEFAULTS.x0);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
