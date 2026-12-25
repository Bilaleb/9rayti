"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isOsmosisValidated, osmosisState } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { cext: 1.6 };
const W = 320;
const H = 190;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const WATER = "#0ea5e9";

function WaterArrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const px = -uy;
  const py = ux;
  const bx = x2 - ux * 6.5;
  const by = y2 - uy * 6.5;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={WATER} strokeWidth="2.4" strokeLinecap="round" />
      <polygon
        points={`${nf(x2)},${nf(y2)} ${nf(bx + px * 3.4)},${nf(by + py * 3.4)} ${nf(bx - px * 3.4)},${nf(by - py * 3.4)}`}
        fill={WATER}
      />
    </g>
  );
}

export default function OsmosisLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [cext, setCext] = useState(DEFAULTS.cext);
  const state = osmosisState(cext);
  const st = t(`labs.osmosis.state.${state}`);
  const valid = isOsmosisValidated(cext);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // Plant cell: wall 196 x 128 centred at (160, 92).
  const cInt = 0.9;
  const diff = cext - cInt;
  const d = Math.min(1, Math.max(0, (Math.abs(diff) - 0.05) / (2 - cInt - 0.05)));
  const inset = state === "plasmolyse" ? 6 + d * 14 : 2;
  const vac = state === "turgescence" ? 0.92 : state === "isotonie" ? 0.72 : Math.max(0.32, 0.52 - d * 0.18);
  const wallX = 62;
  const wallY = 28;
  const wallW = 196;
  const wallH = 128;
  const memX = wallX + inset;
  const memY = wallY + inset;
  const memW = wallW - 2 * inset;
  const memH = wallH - 2 * inset;
  const memRX = Math.max(8, 26 - inset);
  const vacRX = 66 * vac;
  const vacRY = 44 * vac;

  const rows = state === "isotonie" ? [92] : [62, 92, 122];

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.osmosis.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.osmosis.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.osmosis.chart")}
        >
          <text x="10" y="18" fontSize="11" fontWeight="800" fill={WATER}>H₂O</text>
          <text x="160" y="20" fontSize="8" fontWeight="700" textAnchor="middle" fill="currentColor">
            {t("labs.osmosis.wall")}
          </text>

          {/* Water arrows */}
          {state === "turgescence" &&
            rows.map((y) => (
              <g key={`in-${y}`}>
                <WaterArrow x1={12} y1={y} x2={50} y2={y} />
                <WaterArrow x1={308} y1={y} x2={270} y2={y} />
              </g>
            ))}
          {state === "plasmolyse" &&
            rows.map((y) => (
              <g key={`out-${y}`}>
                <WaterArrow x1={50} y1={y} x2={12} y2={y} />
                <WaterArrow x1={270} y1={y} x2={308} y2={y} />
              </g>
            ))}
          {state === "isotonie" && (
            <g>
              <WaterArrow x1={16} y1={84} x2={50} y2={84} />
              <WaterArrow x1={50} y1={100} x2={16} y2={100} />
              <WaterArrow x1={304} y1={84} x2={270} y2={84} />
              <WaterArrow x1={270} y1={100} x2={304} y2={100} />
            </g>
          )}

          {/* Cell wall */}
          <rect
            x={wallX}
            y={wallY}
            width={wallW}
            height={wallH}
            rx="26"
            fill="#10b981"
            fillOpacity="0.08"
            stroke="#10b981"
            strokeWidth="3"
          />
          {/* Cell membrane */}
          <rect
            x={nf(memX)}
            y={nf(memY)}
            width={nf(memW)}
            height={nf(memH)}
            rx={nf(memRX)}
            fill="#10b981"
            fillOpacity="0.14"
            stroke="#10b981"
            strokeWidth="2.2"
          />
          {/* Vacuole */}
          <ellipse cx="160" cy="92" rx={nf(vacRX)} ry={nf(vacRY)} fill="#38bdf8" fillOpacity="0.34" stroke="#0ea5e9" strokeWidth="2" />
          <text x="160" y={nf(92 + Math.min(10, vacRY * 0.4))} fontSize="8" fontWeight="700" textAnchor="middle" fill="#0ea5e9">
            {t("labs.osmosis.vacuole")}
          </text>

          {/* Concentration legend */}
          <text x="160" y="178" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="currentColor">
            C_ext = {cext.toFixed(1)} mol/L  ·  C_int = {cInt.toFixed(1)} mol/L
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.osmosis.r.state")} value={st} accent />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.osmosis.s.cext")} value={cext} min={0.1} max={2} step={0.1} display={`${cext} mol/L`} onChange={setCext} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.osmosis.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setCext(DEFAULTS.cext);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
