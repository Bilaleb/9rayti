"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import {
  OHM_R_MAX,
  OHM_R_MIN,
  OHM_U_MAX,
  isOhmValidated,
  ohmCurrent,
  ohmPower,
} from "@/lib/labs";
import MathText from "@/components/MathText";
import { ChallengeCard, LabReadout, LabSlider } from "./LabUi";
import { SimControlsBar } from "./SimControlsBar";
import { LabExplanationAccordion } from "./LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { u: 6, r: 60 };

export default function OhmLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [u, setU] = useState(DEFAULTS.u);
  const [r, setR] = useState(DEFAULTS.r);

  const current = ohmCurrent(u, r);
  const power = ohmPower(u, r);
  const valid = isOhmValidated(u, r);

  // Chart I = f(U) for the chosen resistor (viewBox 320 × 190).
  const W = 320;
  const H = 190;
  const left = 34;
  const right = 12;
  const top = 14;
  const bottom = 28;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const iMax = useMemo(() => Math.max(0.05, OHM_U_MAX / Math.max(1, r)), [r]);
  const xOf = (v: number) => left + (Math.min(OHM_U_MAX, Math.max(0, v)) / OHM_U_MAX) * plotW;
  const yOf = (i: number) => top + ((iMax - Math.min(iMax, Math.max(0, i))) / iMax) * plotH;

  const uTicks = [0, 6, 12, 18, 24];
  const iTicks = [0, iMax / 2, iMax];

  const DOT_COUNT = 9;
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const glowRef = useRef<SVGRectElement>(null);
  const arrowRef = useRef<SVGPathElement>(null);

  // Circuit loop perimeter: rectangle (34,14)-(286,58), total length 592.
  const loopPoint = (p: number) => {
    const x0 = 34;
    const y0 = 14;
    const w = 252;
    const h = 44;
    const per = 2 * (w + h);
    let d = ((p % 1) + 1) % 1 * per;
    if (d <= w) return { x: x0 + d, y: y0 };
    d -= w;
    if (d <= h) return { x: x0 + w, y: y0 + d };
    d -= h;
    if (d <= w) return { x: x0 + w - d, y: y0 + h };
    d -= w;
    return { x: x0, y: y0 + h - d };
  };

  const drawFrame = (time: number) => {
    const speed = Math.max(0, Number.isFinite(current) ? current : 0) * 0.55;
    for (let i = 0; i < DOT_COUNT; i++) {
      const el = dotRefs.current[i];
      if (!el) continue;
      const p = loopPoint(time * speed + i / DOT_COUNT);
      el.setAttribute("cx", p.x.toFixed(2));
      el.setAttribute("cy", p.y.toFixed(2));
    }
    const heat = Math.min(1, (Number.isFinite(power) ? power : 0) / 4);
    glowRef.current?.setAttribute("fill-opacity", (0.08 + heat * 0.52).toFixed(3));
    arrowRef.current?.setAttribute("stroke-opacity", (0.55 + 0.45 * Math.sin(time * 5) ** 2).toFixed(3));
  };

  const resetParams = () => {
    setU(DEFAULTS.u);
    setR(DEFAULTS.r);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const speed0 = Math.max(0, Number.isFinite(current) ? current : 0) * 0.55;
  const heat0 = Math.min(1, (Number.isFinite(power) ? power : 0) / 4);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.ohm.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.ohm.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.ohm.sub")}
        </p>

        <svg
          viewBox="0 0 320 76"
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-400"
          role="img"
          aria-label={t("labs.ohm.circuit")}
        >
          {/* Resistor heat glow */}
          <rect ref={glowRef} x="169" y="2" width="64" height="26" rx="10" fill="#f97316" fillOpacity={0.08 + heat0 * 0.52} />
          <rect x="34" y="14" width="252" height="44" rx="6" fill="none" stroke="currentColor" strokeWidth="1.2" />
          {/* battery */}
          <line x1="74" y1="8" x2="74" y2="24" stroke="#f97316" strokeWidth="2" />
          <line x1="86" y1="12" x2="86" y2="20" stroke="#f97316" strokeWidth="2" />
          <text x="72" y="36" fontSize="9" fontWeight="700" fill="currentColor">U = {u.toFixed(1)} V</text>
          {/* resistor */}
          <path d="M 176 14 L 184 8 L 192 20 L 200 8 L 208 20 L 216 8 L 224 14" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <text x="176" y="42" fontSize="9" fontWeight="700" fill="currentColor">R = {r} Ω</text>
          {/* current arrow */}
          <path ref={arrowRef} d="M 120 36 h 34" stroke="#10b981" strokeWidth="1.8" />
          <path d="M 154 36 l -6 -4 v 8 z" fill="#10b981" />
          <text x="126" y="30" fontSize="9" fontWeight="700" fill="#10b981">
            I = {Number.isFinite(current) ? current.toFixed(2) : "∞"} A
          </text>
          {/* Flowing charge dots, speed proportional to I */}
          {Array.from({ length: DOT_COUNT }, (_, i) => {
            const p = loopPoint(sim.timeRef.current * speed0 + i / DOT_COUNT);
            return (
              <circle
                key={i}
                ref={(el) => { dotRefs.current[i] = el; }}
                cx={p.x}
                cy={p.y}
                r="2.3"
                fill="#10b981"
                stroke="#fff"
                strokeWidth="0.6"
              />
            );
          })}
        </svg>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-1 h-auto w-full text-slate-400 dark:text-slate-500"
          role="img"
          aria-label={t("labs.ohm.chart")}
        >
          {iTicks.map((i, idx) => (
            <g key={idx}>
              <line x1={left} x2={W - right} y1={yOf(i)} y2={yOf(i)} stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.6" />
              <text x={left - 4} y={yOf(i) + 3} fontSize="7.5" textAnchor="end" fill="currentColor">
                {i.toFixed(2)}
              </text>
            </g>
          ))}
          {uTicks.map((v) => (
            <text key={v} x={xOf(v)} y={H - 17} fontSize="7.5" textAnchor="middle" fill="currentColor">
              {v}
            </text>
          ))}
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={W - right} y={top - 3} fontSize="8" textAnchor="end" fill="currentColor">I (A)</text>
          <text x={W - right} y={H - 4} fontSize="7.5" textAnchor="end" fill="currentColor">U (V)</text>

          {/* I = U / R line */}
          <line x1={xOf(0)} y1={yOf(0)} x2={xOf(OHM_U_MAX)} y2={yOf(iMax)} stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />

          {/* operating point */}
          <line x1={xOf(u)} x2={xOf(u)} y1={yOf(current)} y2={H - bottom} stroke="#f97316" strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity="0.7" />
          <circle cx={xOf(u)} cy={yOf(current)} r="3.4" fill="#f97316" stroke="#fff" strokeWidth="1" />
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.ohm.i")} value={`${Number.isFinite(current) ? current.toFixed(2) : "∞"} A`} accent />
          <LabReadout label={t("labs.ohm.p")} value={`${power.toFixed(2)} W`} />
        </div>

        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-900/50">
          <MathText className="text-[13px]">
            {"$U = R \\times I$   et   $P = U \\times I$"}
          </MathText>
        </div>
      </div>

      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_ohm" />

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.ohm.u")} value={u} min={0} max={OHM_U_MAX} step={0.5} display={`${u.toFixed(1)} V`} onChange={setU} />
        <LabSlider label={t("labs.ohm.r")} value={r} min={OHM_R_MIN} max={OHM_R_MAX} step={5} display={`${r} Ω`} onChange={setR} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.ohm.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
