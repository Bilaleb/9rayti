"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isOsmosisValidated, osmosisState } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { cext: 1.6 };
const W = 320;
const H = 190;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const WATER = "#0ea5e9";

const PARTICLES = Array.from({ length: 8 }, (_, i) => ({
  side: i % 2 === 0 ? -1 : 1, // -1: left outside, +1: right outside
  row: i % 3,
  phase: i / 8,
}));

export default function OsmosisLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [cext, setCext] = useState(DEFAULTS.cext);
  const state = osmosisState(cext);
  const st = t(`labs.osmosis.state.${state}`);
  const valid = isOsmosisValidated(cext);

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
  const rows = [62, 92, 122];

  const particleRefs = useRef<(SVGGElement | null)[]>([]);

  const particleAt = (side: number, phase: number, tt: number) => {
    const p = (tt * 0.42 + phase) % 1;
    if (state === "turgescence") {
      const x = side < 0 ? 12 + p * 54 : 308 - p * 54;
      return { x, opacity: Math.sin(Math.PI * p) };
    }
    if (state === "plasmolyse") {
      const x = side < 0 ? 58 - p * 46 : 262 + p * 46;
      return { x, opacity: Math.sin(Math.PI * p) };
    }
    const x = side < 0 ? 40 + Math.sin(tt * 1.3 + phase * 6) * 18 : 280 - Math.sin(tt * 1.3 + phase * 6) * 18;
    return { x, opacity: 0.75 };
  };

  const drawFrame = (tt: number, dt: number) => {
    const time = dt === 0 ? 0 : tt;
    PARTICLES.forEach((pt, i) => {
      const g = particleRefs.current[i];
      if (!g) return;
      const q = particleAt(pt.side, pt.phase, time);
      const y = rows[pt.row];
      g.setAttribute("transform", `translate(${q.x.toFixed(2)} ${y.toFixed(2)})`);
      g.setAttribute("opacity", q.opacity.toFixed(3));
    });
  };

  const resetParams = () => {
    setCext(DEFAULTS.cext);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const time0 = sim.isPlaying ? sim.timeRef.current : 0;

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

          {/* Animated water particles crossing the membrane in the net direction */}
          {PARTICLES.map((pt, i) => {
            const q = particleAt(pt.side, pt.phase, time0);
            return (
              <g
                key={i}
                ref={(el) => { particleRefs.current[i] = el; }}
                transform={`translate(${q.x.toFixed(2)} ${rows[pt.row].toFixed(2)})`}
                opacity={q.opacity.toFixed(3)}
              >
                <circle r="7.5" fill={WATER} fillOpacity="0.16" stroke={WATER} strokeWidth="1" />
                <text y="2.2" fontSize="5.4" fontWeight="800" textAnchor="middle" fill="#0369a1">H₂O</text>
              </g>
            );
          })}

          {/* Cell wall */}
          <rect x={wallX} y={wallY} width={wallW} height={wallH} rx="26" fill="#10b981" fillOpacity="0.08" stroke="#10b981" strokeWidth="3" />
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
            style={{ transition: "x 450ms ease, y 450ms ease, width 450ms ease, height 450ms ease, rx 450ms ease" }}
          />
          {/* Vacuole that swells or shrinks smoothly */}
          <ellipse
            cx="160"
            cy="92"
            rx={nf(vacRX)}
            ry={nf(vacRY)}
            fill="#38bdf8"
            fillOpacity="0.34"
            stroke="#0ea5e9"
            strokeWidth="2"
            style={{ transition: "rx 450ms ease, ry 450ms ease" }}
          />
          <text x="160" y={nf(92 + Math.min(10, vacRY * 0.4))} fontSize="8" fontWeight="700" textAnchor="middle" fill="#0ea5e9">
            {t("labs.osmosis.vacuole")}
          </text>

          <text x="160" y="178" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="currentColor">
            C_ext = {cext.toFixed(1)} mol/L  ·  C_int = {cInt.toFixed(1)} mol/L
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.osmosis.r.state")} value={st} accent />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_osmosis" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.osmosis.s.cext")} value={cext} min={0.1} max={2} step={0.1} display={`${cext} mol/L`} onChange={setCext} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.osmosis.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
