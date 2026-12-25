"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { freeFallImpactTime, isFreeFallValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";
import { cn } from "@/lib/utils";

export const PLANETS = [
  { id: "terre", label: "Terre", g: 9.8 },
  { id: "lune", label: "Lune", g: 1.6 },
  { id: "mars", label: "Mars", g: 3.7 },
] as const;

export const DEFAULTS = { planet: "terre" as (typeof PLANETS)[number]["id"], h0: 10, v0: 0 };
const W = 320;
const H = 190;
const L = 34;
const R = 14;
const T = 16;
const B = 28;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const ORANGE = "#f97316";
const GREEN = "#10b981";
const BLUE = "#3b82f6";

export default function FreeFallLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [planet, setPlanet] = useState<(typeof PLANETS)[number]["id"]>(DEFAULTS.planet);
  const [h0, setH0] = useState(DEFAULTS.h0);
  const [v0, setV0] = useState(DEFAULTS.v0);

  const g = PLANETS.find((p) => p.id === planet)?.g ?? 9.8;
  const tf = freeFallImpactTime(h0, v0, g);
  const vf = v0 - g * tf;
  const valid = isFreeFallValidated(h0, v0, g);

  // z(t) = h0 + v0 t - 1/2 g t^2 until impact at t_f.
  const tMax = Math.max(tf * 1.12, 0.4);
  const zPeak = Math.max(h0, h0 + (v0 * v0) / (2 * Math.max(0.1, g)), 1);
  const zMax = zPeak * 1.12;
  const plotW = W - L - R;
  const plotH = H - T - B;
  const xOf = (tv: number) => L + (Math.max(0, Math.min(tMax, tv)) / tMax) * plotW;
  const yOf = (z: number) => T + ((zMax - Math.min(zMax, Math.max(0, z))) / zMax) * plotH;
  const groundY = yOf(0);

  const path = Array.from({ length: 49 }, (_, i) => {
    const tv = (Math.max(0.0001, tf) * i) / 48;
    const z = Math.max(0, h0 + v0 * tv - 0.5 * g * tv * tv);
    return `${i === 0 ? "M" : "L"} ${nf(xOf(tv))} ${nf(yOf(z))}`;
  }).join(" ");

  const ballRef = useRef<SVGCircleElement>(null);
  const vLineRef = useRef<SVGLineElement>(null);
  const vHeadRef = useRef<SVGPolygonElement>(null);

  const drawFrame = (time: number) => {
    const cycle = Math.max(0.8, tf * 0.65);
    const phase = (time / cycle) % 1;
    const tt = phase * tf;
    const z = Math.max(0, h0 + v0 * tt - 0.5 * g * tt * tt);
    const cx = xOf(tt);
    const cy = yOf(z);
    ballRef.current?.setAttribute("cx", cx.toFixed(2));
    ballRef.current?.setAttribute("cy", cy.toFixed(2));
    const speed = v0 + g * tt;
    const len = Math.min(34, speed * 0.9);
    vLineRef.current?.setAttribute("x1", cx.toFixed(2));
    vLineRef.current?.setAttribute("y1", cy.toFixed(2));
    vLineRef.current?.setAttribute("x2", cx.toFixed(2));
    vLineRef.current?.setAttribute("y2", (cy + len).toFixed(2));
    vHeadRef.current?.setAttribute(
      "points",
      `${cx.toFixed(2)},${(cy + len + 4).toFixed(2)} ${(cx - 3).toFixed(2)},${(cy + len - 3).toFixed(2)} ${(cx + 3).toFixed(2)},${(cy + len - 3).toFixed(2)}`
    );
  };

  const resetParams = () => {
    setPlanet(DEFAULTS.planet);
    setH0(DEFAULTS.h0);
    setV0(DEFAULTS.v0);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const cycle0 = Math.max(0.8, tf * 0.65);
  const phase0 = (sim.timeRef.current / cycle0) % 1;
  const tt0 = phase0 * tf;
  const z0 = Math.max(0, h0 + v0 * tt0 - 0.5 * g * tt0 * tt0);
  const bx0 = xOf(tt0);
  const by0 = yOf(z0);
  const speed0 = v0 + g * tt0;
  const len0 = Math.min(34, speed0 * 0.9);

  // Stroboscopic ghost dots at equal time steps (constant Δt): spacing grows with speed.
  const ghosts = Array.from({ length: 9 }, (_, i) => {
    const tv = (tf * i) / 8;
    const z = Math.max(0, h0 + v0 * tv - 0.5 * g * tv * tv);
    return { x: xOf(tv), y: yOf(z), i };
  });

  const impactX = xOf(tf);
  const startY = yOf(h0);
  const xTicks = [0, tf];
  const tfNearRight = impactX > W - 84;
  const tfLabelX = tfNearRight ? impactX - 6 : impactX + 6;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.freefall.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400">
            {t("labs.freefall.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.freefall.sub")}
        </p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.freefall.chart")}
        >
          <defs>
            <clipPath id="freefall-clip">
              <rect x={L} y={T} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          <line x1={L} x2={W - R} y1={yOf(zPeak)} y2={yOf(zPeak)} stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.8" />
          <line x1={L} x2={W - R} y1={groundY} y2={groundY} stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.8" />
          <g clipPath="url(#freefall-clip)">
            <path d={path} fill="none" stroke={ORANGE} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <line x1={L} x2={nf(xOf(0))} y1={nf(startY)} y2={nf(startY)} stroke={BLUE} strokeWidth="1.2" strokeDasharray="4 3" />
            <circle cx={nf(xOf(0))} cy={nf(startY)} r="4.2" fill={BLUE} stroke="#fff" strokeWidth="1" />
            {/* Stroboscopic ghost dots */}
            {ghosts.map((gh) => (
              <circle key={gh.i} cx={gh.x.toFixed(2)} cy={gh.y.toFixed(2)} r={gh.i === 0 ? 3 : 2} fill="#fbbf24" fillOpacity={gh.i === 0 ? 0.9 : 0.55} />
            ))}
            {/* Live falling ball and velocity vector */}
            <line ref={vLineRef} x1={bx0} y1={by0} x2={bx0} y2={by0 + len0} stroke={GREEN} strokeWidth="2" strokeLinecap="round" />
            <polygon
              ref={vHeadRef}
              points={`${bx0},${by0 + len0 + 4} ${bx0 - 3},${by0 + len0 - 3} ${bx0 + 3},${by0 + len0 - 3}`}
              fill={GREEN}
            />
            <circle ref={ballRef} cx={bx0} cy={by0} r="5.4" fill={ORANGE} stroke="#fff" strokeWidth="1.2" />
            <line x1={nf(impactX)} x2={nf(impactX)} y1={T} y2={groundY} stroke={GREEN} strokeWidth="1.2" strokeDasharray="4 3" />
            <circle cx={nf(impactX)} cy={groundY} r="4.6" fill={GREEN} stroke="#fff" strokeWidth="1.2" />
          </g>
          <line x1={L} x2={L} y1={T} y2={groundY} stroke="currentColor" strokeWidth="1" />
          <line x1={L} x2={W - R} y1={groundY} y2={groundY} stroke="currentColor" strokeWidth="1.1" />
          <polygon points={`${W - R},${groundY} ${W - R - 7},${groundY - 3.5} ${W - R - 7},${groundY + 3.5}`} fill="currentColor" />
          <text x={W - R} y={groundY + 13} fontSize="8" textAnchor="end" fill="currentColor">t (s)</text>
          <text x={L + 6} y={T - 3} fontSize="8" fill="currentColor">z (m)</text>
          <text x={L + 8} y={T + 9} fontSize="7.5" fill="currentColor">g = {g.toFixed(1)} m/s²</text>
          {xTicks.map((x, i) => (
            <g key={i}>
              <line x1={xOf(x)} x2={xOf(x)} y1={groundY - 3} y2={groundY + 3} stroke="currentColor" strokeWidth="0.9" />
              <text x={Math.min(W - 12, Math.max(L + 8, xOf(x)))} y={groundY + 13} fontSize="7.5" textAnchor={i === 0 ? "start" : "middle"} fill="currentColor">
                {x.toFixed(2)}
              </text>
            </g>
          ))}
          <text x={L - 5} y={yOf(h0) + 2.5} fontSize="7.5" textAnchor="end" fill={BLUE}>h₀</text>
          <text x={L - 5} y={groundY + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">0</text>
          <text x={tfLabelX} y={Math.max(T + 26, groundY - 8)} fontSize="8" fontWeight="800" textAnchor={tfNearRight ? "end" : "start"} fill={GREEN}>
            t_f = {tf.toFixed(2)} s
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <LabReadout label={t("labs.freefall.r.tf")} value={`${tf.toFixed(2)} s`} accent />
          <LabReadout label={t("labs.freefall.r.vf")} value={`${vf.toFixed(2)} m/s`} />
          <LabReadout label={t("labs.freefall.s.h0")} value={`${h0} m`} />
        </div>
      </div>

      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_freefall" />

      <div className="flex gap-2">
        {PLANETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPlanet(p.id as (typeof PLANETS)[number]["id"])}
            className={cn(
              "min-h-[44px] shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold transition",
              planet === p.id
                ? "border-navy bg-navy text-white dark:border-orange dark:bg-orange"
                : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            {t(`labs.freefall.c.${p.id}`)}
          </button>
        ))}
      </div>

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.freefall.s.h0")} value={h0} min={5} max={50} step={1} display={`${h0} m`} onChange={setH0} />
        <LabSlider label={t("labs.freefall.s.v0")} value={v0} min={0} max={15} step={0.5} display={`${v0} m/s`} onChange={setV0} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.freefall.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
