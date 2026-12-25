"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import {
  PROJECTILE_G,
  PROJECTILE_TARGET_RANGE,
  isProjectileValidated,
  projectilePath,
  projectileRange,
  projectileTime,
} from "@/lib/labs";
import MathText from "@/components/MathText";
import { ChallengeCard, LabReadout, LabSlider } from "./LabUi";
import { SimControlsBar } from "./SimControlsBar";
import { LabExplanationAccordion } from "./LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";
import { clamp, svgPoint } from "@/lib/svg-drag";

export const DEFAULTS = { h: 20, v0: 12 };

export default function ProjectileLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [h, setH] = useState(DEFAULTS.h);
  const [v0, setV0] = useState(DEFAULTS.v0);

  const time = projectileTime(h);
  const range = projectileRange(v0, h);
  const finalSpeed = Math.sqrt(v0 * v0 + (PROJECTILE_G * time) ** 2);
  const valid = isProjectileValidated(v0, h);
  const path = useMemo(() => projectilePath(v0, h), [v0, h]);

  // Trajectory y(x) (viewBox 320 × 190).
  const W = 320;
  const H = 190;
  const left = 32;
  const right = 12;
  const top = 14;
  const bottom = 30;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const xMax = Math.max(50, range * 1.12, PROJECTILE_TARGET_RANGE * 1.15);
  const yMax = Math.max(20, h * 1.15);
  const xOf = (x: number) => left + (Math.min(xMax, Math.max(0, x)) / xMax) * plotW;
  const yOf = (y: number) => top + ((yMax - Math.min(yMax, Math.max(0, y))) / yMax) * plotH;

  const pathD = path
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xOf(pt.x).toFixed(2)} ${yOf(pt.y).toFixed(2)}`)
    .join(" ");

  const trailRef = useRef<SVGPathElement>(null);
  const ballRef = useRef<SVGCircleElement>(null);
  const vxLineRef = useRef<SVGLineElement>(null);
  const vxHeadRef = useRef<SVGPolygonElement>(null);
  const vyLineRef = useRef<SVGLineElement>(null);
  const vyHeadRef = useRef<SVGPolygonElement>(null);
  const dragRef = useRef<{ x: number; y: number; v0: number; h: number; id: number } | null>(null);

  const drawFrame = (simTime: number) => {
    const phase = (simTime * 0.55) % 1;
    const tt = phase * time;
    const x = v0 * tt;
    const y = h - 0.5 * PROJECTILE_G * tt * tt;
    const cx = xOf(x);
    const cy = yOf(y);

    // Fading trail for the flown part of the trajectory.
    const trailCount = Math.max(2, Math.floor(phase * (path.length - 1)) + 1);
    const trail = path
      .slice(0, trailCount)
      .map((pt, i) => `${i === 0 ? "M" : "L"} ${xOf(pt.x).toFixed(2)} ${yOf(pt.y).toFixed(2)}`)
      .join(" ");
    trailRef.current?.setAttribute("d", trail);

    ballRef.current?.setAttribute("cx", cx.toFixed(2));
    ballRef.current?.setAttribute("cy", cy.toFixed(2));

    // Live velocity vectors: vx stays constant, vy grows downwards.
    const vxLen = Math.min(34, v0 * 0.55);
    const vyLen = Math.min(34, PROJECTILE_G * tt * 0.55);
    vxLineRef.current?.setAttribute("x1", cx.toFixed(2));
    vxLineRef.current?.setAttribute("y1", cy.toFixed(2));
    vxLineRef.current?.setAttribute("x2", (cx + vxLen).toFixed(2));
    vxLineRef.current?.setAttribute("y2", cy.toFixed(2));
    vxHeadRef.current?.setAttribute(
      "points",
      `${(cx + vxLen + 4).toFixed(2)},${cy.toFixed(2)} ${(cx + vxLen - 3).toFixed(2)},${(cy - 3).toFixed(2)} ${(cx + vxLen - 3).toFixed(2)},${(cy + 3).toFixed(2)}`
    );
    vyLineRef.current?.setAttribute("x1", cx.toFixed(2));
    vyLineRef.current?.setAttribute("y1", cy.toFixed(2));
    vyLineRef.current?.setAttribute("x2", cx.toFixed(2));
    vyLineRef.current?.setAttribute("y2", (cy + vyLen).toFixed(2));
    vyHeadRef.current?.setAttribute(
      "points",
      `${cx.toFixed(2)},${(cy + vyLen + 4).toFixed(2)} ${(cx - 3).toFixed(2)},${(cy + vyLen - 3).toFixed(2)} ${(cx + 3).toFixed(2)},${(cy + vyLen - 3).toFixed(2)}`
    );
  };

  const resetParams = () => {
    setH(DEFAULTS.h);
    setV0(DEFAULTS.v0);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const startDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const p = svgPoint(svg, e);
    dragRef.current = { x: p.x, y: p.y, v0, h, id: e.pointerId };
    svg.setPointerCapture(e.pointerId);
    sim.pause();
  };
  const moveDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const p = svgPoint(e.currentTarget, e);
    const nextV0 = clamp(Math.round((d.v0 + ((p.x - d.x) * 35) / plotW) * 2) / 2, 5, 40);
    const nextH = clamp(Math.round(d.h + ((d.y - p.y) * 70) / plotH), 5, 80);
    setV0(nextV0);
    setH(nextH);
  };
  const endDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragRef.current?.id === e.pointerId) {
      dragRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const phase0 = (sim.timeRef.current * 0.55) % 1;
  const tt0 = phase0 * time;
  const x0 = v0 * tt0;
  const y0 = h - 0.5 * PROJECTILE_G * tt0 * tt0;
  const bx0 = xOf(x0);
  const by0 = yOf(y0);
  const trailCount0 = Math.max(2, Math.floor(phase0 * (path.length - 1)) + 1);
  const trail0 = path
    .slice(0, trailCount0)
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xOf(pt.x).toFixed(2)} ${yOf(pt.y).toFixed(2)}`)
    .join(" ");
  const vxLen0 = Math.min(34, v0 * 0.55);
  const vyLen0 = Math.min(34, PROJECTILE_G * tt0 * 0.55);
  const handleX = xOf(0) + 16 + ((v0 - 5) / 35) * 30;
  const handleY = yOf(h);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.projectile.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.projectile.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.projectile.sub")}
        </p>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr", touchAction: "none" }}
          className="mt-2 h-auto w-full cursor-grab text-slate-400 dark:text-slate-500"
          role="img"
          aria-label={t("labs.projectile.chart")}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <defs>
            <clipPath id="projectile-clip">
              <rect x={left} y={top} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          {/* ground and launch height */}
          <line x1={left} x2={W - right} y1={yOf(0)} y2={yOf(0)} stroke="currentColor" strokeWidth="1" />
          <line x1={left} x2={left} y1={top} y2={yOf(0)} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={top} y2={top} stroke="currentColor" strokeOpacity="0.2" strokeWidth="0.6" strokeDasharray="3 3" />
          <text x={left - 4} y={yOf(0) + 3} fontSize="7.5" textAnchor="end" fill="currentColor">0</text>
          <text x={left - 4} y={yOf(h) + 3} fontSize="7.5" textAnchor="end" fill="currentColor">{h}</text>
          <text x={left - 4} y={top + 4} fontSize="7.5" textAnchor="end" fill="currentColor">{Math.round(yMax)}</text>
          <text x={left} y={H - 10} fontSize="7.5" textAnchor="start" fill="currentColor">0</text>
          <text x={xOf(xMax)} y={H - 10} fontSize="7.5" textAnchor="end" fill="currentColor">{Math.round(xMax)} m</text>
          <text x={W - right} y={top - 3} fontSize="8" textAnchor="end" fill="currentColor">y (m)</text>

          {/* target at x = 40 m */}
          <line x1={xOf(PROJECTILE_TARGET_RANGE)} x2={xOf(PROJECTILE_TARGET_RANGE)} y1={top} y2={yOf(0)} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={xOf(PROJECTILE_TARGET_RANGE)} cy={yOf(0)} r="4" fill="none" stroke="#10b981" strokeWidth="1.4" />
          <circle cx={xOf(PROJECTILE_TARGET_RANGE)} cy={yOf(0)} r="1.4" fill="#10b981" />
          <text x={xOf(PROJECTILE_TARGET_RANGE)} y={top - 3} fontSize="7.5" fontWeight="700" textAnchor="middle" fill="#10b981">
            {t("labs.projectile.target")} 40 m
          </text>

          {/* launch platform */}
          <line x1={left - 10} x2={left + 5} y1={yOf(h)} y2={yOf(h)} stroke="currentColor" strokeWidth="2" />

          {/* trajectory (first path stays the full path for tests) */}
          <path d={pathD} fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />

          <g clipPath="url(#projectile-clip)">
            {/* Fading live trail */}
            <path ref={trailRef} d={trail0} fill="none" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.35" />

            {/* Velocity vectors */}
            <line ref={vxLineRef} x1={bx0} y1={by0} x2={bx0 + vxLen0} y2={by0} stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
            <polygon
              ref={vxHeadRef}
              points={`${bx0 + vxLen0 + 4},${by0} ${bx0 + vxLen0 - 3},${by0 - 3} ${bx0 + vxLen0 - 3},${by0 + 3}`}
              fill="#3b82f6"
            />
            <line ref={vyLineRef} x1={bx0} y1={by0} x2={bx0} y2={by0 + vyLen0} stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
            <polygon
              ref={vyHeadRef}
              points={`${bx0},${by0 + vyLen0 + 4} ${bx0 - 3},${by0 + vyLen0 - 3} ${bx0 + 3},${by0 + vyLen0 - 3}`}
              fill="#10b981"
            />
          </g>

          {/* Live projectile */}
          <circle ref={ballRef} cx={bx0} cy={by0} r="4.6" fill="#f97316" stroke="#fff" strokeWidth="1.2" />

          {/* start and landing points */}
          <circle cx={xOf(0)} cy={yOf(h)} r="3" fill="#f97316" />
          <circle cx={xOf(range)} cy={yOf(0)} r="3.4" fill="#f97316" stroke="#fff" strokeWidth="1" />

          {/* Draggable velocity vector handle */}
          <line x1={xOf(0)} y1={yOf(h)} x2={handleX} y2={handleY} stroke="#f97316" strokeWidth="1.6" strokeDasharray="3 2" opacity="0.8" />
          <circle cx={handleX} cy={handleY} r="6" fill="#fff" stroke="#f97316" strokeWidth="2.4" />
          <circle cx={handleX} cy={handleY} r="2.2" fill="#f97316" />
        </svg>

        <div className="mt-2 grid grid-cols-3 gap-2">
          <LabReadout label={t("labs.projectile.range")} value={`${range.toFixed(1)} m`} accent />
          <LabReadout label={t("labs.projectile.time")} value={`${time.toFixed(2)} s`} />
          <LabReadout label={t("labs.projectile.speed")} value={`${finalSpeed.toFixed(1)} m/s`} />
        </div>

        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-900/50">
          <MathText className="text-[13px]">
            {"$t = \\sqrt{\\dfrac{2h}{g}}$   et   $x = v_0 \\cdot t$"}
          </MathText>
        </div>
      </div>

      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_projectile" />

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.projectile.h")} value={h} min={5} max={80} step={1} display={`${h.toFixed(0)} m`} onChange={setH} />
        <LabSlider label={t("labs.projectile.v0")} value={v0} min={5} max={40} step={0.5} display={`${v0.toFixed(1)} m/s`} onChange={setV0} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.projectile.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
