"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isRcValidated, rcTau } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { r: 1000, c: 50, e: 5 };

const DOT_COUNT = 9;
// Wire route: battery bottom-left -> up -> across top -> down right -> back to capacitor.
const ROUTE: [number, number][] = [
  [60, 72],
  [60, 24],
  [250, 24],
  [250, 72],
  [162, 72],
];
const SEGS = ROUTE.slice(1).map((p, i) => {
  const a = ROUTE[i];
  return { x1: a[0], y1: a[1], x2: p[0], y2: p[1], len: Math.hypot(p[0] - a[0], p[1] - a[1]) };
});
const ROUTE_LEN = SEGS.reduce((sum, s) => sum + s.len, 0);

function pointOnRoute(dist: number): { x: number; y: number } {
  let d = ((dist % ROUTE_LEN) + ROUTE_LEN) % ROUTE_LEN;
  for (const s of SEGS) {
    if (d <= s.len) {
      const k = s.len > 0 ? d / s.len : 0;
      return { x: s.x1 + (s.x2 - s.x1) * k, y: s.y1 + (s.y2 - s.y1) * k };
    }
    d -= s.len;
  }
  return { x: ROUTE[0][0], y: ROUTE[0][1] };
}

export default function RcLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [r, setR] = useState(DEFAULTS.r);
  const [c, setC] = useState(DEFAULTS.c);
  const [e, setE] = useState(DEFAULTS.e);

  const tau = rcTau(r, c);
  const valid = isRcValidated(r, c);

  // u_C(t) = E(1 - exp(-t/tau)); t* is where u_C = 0.63 E.
  const tStar = tau * Math.log(1 / (1 - 0.63));
  const ec = 0.5 * c * 1e-6 * e * e;

  // Chart geometry (viewBox 320 × 190)
  const W = 320;
  const H = 190;
  const left = 34;
  const right = 12;
  const top = 14;
  const bottom = 28;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const tMax = Math.max(2 * tau, 0.5);
  const xOf = (tv: number) => left + (Math.min(tMax, Math.max(0, tv)) / tMax) * plotW;
  const yOf = (u: number) => top + ((e - Math.max(0, Math.min(e, u))) / e) * plotH;

  const samples = 40;
  const path = Array.from({ length: samples }, (_, i) => {
    const tv = (tMax * i) / (samples - 1);
    const u = e * (1 - Math.exp(-tv / tau));
    return `${i === 0 ? "M" : "L"} ${xOf(tv).toFixed(1)} ${yOf(u).toFixed(1)}`;
  }).join(" ");

  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const chargeLeftRef = useRef<SVGRectElement>(null);
  const chargeRightRef = useRef<SVGRectElement>(null);
  const liveLineRef = useRef<SVGLineElement>(null);
  const liveDotRef = useRef<SVGCircleElement>(null);
  const phaseRef = useRef(0);

  const drawFrame = (time: number, dt: number) => {
    const p = (time * 0.35) % 1;
    const tv = -tau * Math.log(1 - 0.98 * p);
    const charge = 1 - Math.exp(-tv / tau);
    const currentNorm = Math.max(0, 1 - charge);
    phaseRef.current += dt * 0.95 * currentNorm;
    for (let i = 0; i < DOT_COUNT; i++) {
      const el = dotRefs.current[i];
      if (!el) continue;
      const pt = pointOnRoute(phaseRef.current + (i / DOT_COUNT) * ROUTE_LEN);
      el.setAttribute("cx", pt.x.toFixed(2));
      el.setAttribute("cy", pt.y.toFixed(2));
      el.setAttribute("opacity", (0.35 + 0.65 * currentNorm).toFixed(3));
    }
    const bh = Math.max(0, charge * 28);
    if (chargeLeftRef.current) {
      chargeLeftRef.current.setAttribute("y", (74 - bh).toFixed(2));
      chargeLeftRef.current.setAttribute("height", bh.toFixed(2));
    }
    if (chargeRightRef.current) {
      chargeRightRef.current.setAttribute("y", (74 - bh).toFixed(2));
      chargeRightRef.current.setAttribute("height", bh.toFixed(2));
    }
    const tvChart = Math.min(tMax, tv);
    const uChart = e * (1 - Math.exp(-tvChart / tau));
    liveLineRef.current?.setAttribute("x1", xOf(tvChart).toFixed(2));
    liveLineRef.current?.setAttribute("x2", xOf(tvChart).toFixed(2));
    liveLineRef.current?.setAttribute("y2", yOf(uChart).toFixed(2));
    liveDotRef.current?.setAttribute("cx", xOf(tvChart).toFixed(2));
    liveDotRef.current?.setAttribute("cy", yOf(uChart).toFixed(2));
  };

  const resetParams = () => {
    setR(DEFAULTS.r);
    setC(DEFAULTS.c);
    setE(DEFAULTS.e);
    phaseRef.current = 0;
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const p0 = (sim.timeRef.current * 0.35) % 1;
  const tv0 = -tau * Math.log(1 - 0.98 * p0);
  const charge0 = 1 - Math.exp(-tv0 / tau);
  const bh0 = Math.max(0, charge0 * 28);
  const tvChart0 = Math.min(tMax, tv0);
  const uChart0 = e * (1 - Math.exp(-tvChart0 / tau));

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.rc.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.rc.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.rc.sub")}
        </p>

        {/* Live RC circuit: current dots and capacitor charge bars */}
        <svg
          viewBox="0 0 320 96"
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.rc.chart")}
        >
          <path d="M 60 72 L 60 24 L 250 24 L 250 72 L 162 72" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M 130 72 L 60 72" fill="none" stroke="currentColor" strokeWidth="1.4" />
          {/* Battery */}
          <line x1="50" y1="42" x2="70" y2="42" stroke="#f97316" strokeWidth="2.4" />
          <line x1="55" y1="50" x2="65" y2="50" stroke="#f97316" strokeWidth="1.8" />
          <text x="74" y="60" fontSize="8" fontWeight="700" fill="currentColor">E = {e.toFixed(1)} V</text>
          {/* Resistor */}
          <path d="M 96 24 L 104 17 L 112 31 L 120 17 L 128 31 L 136 17 L 144 24" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <text x="120" y="42" fontSize="8" fontWeight="700" textAnchor="middle" fill="currentColor">R = {r} Ω</text>
          {/* Capacitor plates + charge bars */}
          <line x1="134" y1="50" x2="134" y2="88" stroke="#f97316" strokeWidth="2.8" />
          <line x1="158" y1="50" x2="158" y2="88" stroke="#3b82f6" strokeWidth="2.8" />
          <rect ref={chargeLeftRef} x="124" y={74 - bh0} width="5" height={bh0} rx="2" fill="#f97316" />
          <rect ref={chargeRightRef} x="163" y={74 - bh0} width="5" height={bh0} rx="2" fill="#3b82f6" />
          <text x="146" y="92" fontSize="8" fontWeight="700" textAnchor="middle" fill="currentColor">C = {c} µF</text>
          {/* Flowing current dots */}
          {Array.from({ length: DOT_COUNT }, (_, i) => {
            const pt = pointOnRoute(phaseRef.current + (i / DOT_COUNT) * ROUTE_LEN);
            return (
              <circle
                key={i}
                ref={(el) => { dotRefs.current[i] = el; }}
                cx={pt.x}
                cy={pt.y}
                r="2.4"
                fill="#10b981"
                stroke="#fff"
                strokeWidth="0.6"
              />
            );
          })}
        </svg>

        <svg viewBox={`0 0 ${W} ${H}`} style={{ direction: "ltr" }} className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300" role="img" aria-label={t("labs.rc.chart")}>
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 4} y={top + 4} fontSize="7.5" textAnchor="end" fill="currentColor">E</text>
          <text x={W - right} y={H - 4} fontSize="7.5" textAnchor="end" fill="currentColor">t (s)</text>
          <path d={path} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
          <line x1={xOf(tStar)} x2={xOf(tStar)} y1={yOf(0.63 * e)} y2={H - bottom} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={xOf(tStar)} cy={yOf(0.63 * e)} r="3.2" fill="#10b981" />
          <text x={xOf(tStar) + 4} y={yOf(0.63 * e) - 5} fontSize="7.5" fontWeight="700" fill="#10b981">0,63 E</text>
          {/* Live charging point */}
          <line ref={liveLineRef} x1={xOf(tvChart0)} x2={xOf(tvChart0)} y1={yOf(uChart0)} y2={H - bottom} stroke="#2563eb" strokeWidth="1" strokeDasharray="2 2" />
          <circle ref={liveDotRef} cx={xOf(tvChart0)} cy={yOf(uChart0)} r="3.4" fill="#2563eb" stroke="#fff" strokeWidth="1" />
        </svg>

        <div className="mt-2 grid grid-cols-3 gap-2">
          <LabReadout label={t("labs.rc.r.tau")} value={`${tau.toFixed(3)} s`} accent />
          <LabReadout label={t("labs.rc.r.ec")} value={`${ec.toFixed(2)} J`} />
          <LabReadout label={t("labs.rc.r.uc")} value={`${(0.63 * e).toFixed(2)} V`} />
        </div>
      </div>

      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_rc" />

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.rc.s.r")} value={r} min={100} max={2000} step={10} display={`${r} Ω`} onChange={setR} />
        <LabSlider label={t("labs.rc.s.c")} value={c} min={10} max={200} step={5} display={`${c} µF`} onChange={setC} />
        <LabSlider label={t("labs.rc.s.e")} value={e} min={3} max={12} step={0.5} display={`${e} V`} onChange={setE} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.rc.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
