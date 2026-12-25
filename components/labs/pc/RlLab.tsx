"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isRlValidated, rlIp } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { l: 0.5, r: 100, e: 5 };

const DOT_COUNT = 8;
const ROUTE: [number, number][] = [
  [50, 72],
  [50, 24],
  [270, 24],
  [270, 72],
  [198, 72],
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

export default function RlLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [l, setL] = useState(DEFAULTS.l);
  const [r, setR] = useState(DEFAULTS.r);
  const [e, setE] = useState(DEFAULTS.e);

  const ip = rlIp(e, r);
  const valid = isRlValidated(e, r);
  const tau = l / r;

  // i(t) = I_p (1 - exp(-t/tau))
  const tMax = Math.max(5 * tau, 0.05);
  const W = 320;
  const H = 190;
  const left = 34;
  const right = 12;
  const top = 14;
  const bottom = 28;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const xOf = (tv: number) => left + (Math.min(tMax, Math.max(0, tv)) / tMax) * plotW;
  const yOf = (i: number) => top + ((ip - Math.max(0, Math.min(ip, i))) / ip) * plotH;
  const samples = 40;
  const path = Array.from({ length: samples }, (_, i) => {
    const tv = (tMax * i) / (samples - 1);
    const iVal = ip * (1 - Math.exp(-tv / tau));
    return `${i === 0 ? "M" : "L"} ${xOf(tv).toFixed(1)} ${yOf(iVal).toFixed(1)}`;
  }).join(" ");

  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const fieldRefs = useRef<(SVGEllipseElement | null)[]>([]);
  const liveLineRef = useRef<SVGLineElement>(null);
  const liveDotRef = useRef<SVGCircleElement>(null);
  const phaseRef = useRef(0);

  const drawFrame = (time: number, dt: number) => {
    const p = (time * 0.35) % 1;
    const tv = -tau * Math.log(1 - 0.95 * p);
    const frac = 1 - Math.exp(-tv / tau);
    phaseRef.current += dt * 0.9 * frac;
    for (let i = 0; i < DOT_COUNT; i++) {
      const el = dotRefs.current[i];
      if (!el) continue;
      const pt = pointOnRoute(phaseRef.current + (i / DOT_COUNT) * ROUTE_LEN);
      el.setAttribute("cx", pt.x.toFixed(2));
      el.setAttribute("cy", pt.y.toFixed(2));
      el.setAttribute("opacity", (0.3 + 0.7 * frac).toFixed(3));
    }
    fieldRefs.current.forEach((el, idx) => {
      if (!el) return;
      const pulse = 0.8 + 0.2 * Math.sin(time * 4 + idx * 0.8);
      const grow = 0.45 + 0.55 * frac * pulse;
      const baseRx = 13 + idx * 9;
      const baseRy = 7 + idx * 5;
      el.setAttribute("rx", (baseRx * grow).toFixed(2));
      el.setAttribute("ry", (baseRy * grow).toFixed(2));
      el.setAttribute("stroke-opacity", (0.15 + 0.65 * frac).toFixed(3));
    });
    const tvChart = Math.min(tMax, tv);
    const iChart = ip * (1 - Math.exp(-tvChart / tau));
    liveLineRef.current?.setAttribute("x1", xOf(tvChart).toFixed(2));
    liveLineRef.current?.setAttribute("x2", xOf(tvChart).toFixed(2));
    liveLineRef.current?.setAttribute("y2", yOf(iChart).toFixed(2));
    liveDotRef.current?.setAttribute("cx", xOf(tvChart).toFixed(2));
    liveDotRef.current?.setAttribute("cy", yOf(iChart).toFixed(2));
  };

  const resetParams = () => {
    setL(DEFAULTS.l);
    setR(DEFAULTS.r);
    setE(DEFAULTS.e);
    phaseRef.current = 0;
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const tv0 = -tau * Math.log(1 - 0.95 * ((sim.timeRef.current * 0.35) % 1));
  const frac0 = 1 - Math.exp(-tv0 / tau);
  const tvChart0 = Math.min(tMax, tv0);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.rl.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.rl.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.rl.sub")}
        </p>

        {/* Live RL circuit: current dots accelerate, field lines pulse */}
        <svg
          viewBox="0 0 320 96"
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.rl.chart")}
        >
          <path d="M 50 72 L 50 24 L 270 24 L 270 72 L 234 72" fill="none" stroke="currentColor" strokeWidth="1.4" />
          {/* Magnetic field around the coil */}
          {[0, 1, 2].map((idx) => (
            <ellipse
              key={idx}
              ref={(el) => { fieldRefs.current[idx] = el; }}
              cx="236"
              cy="48"
              rx={(13 + idx * 9) * (0.45 + 0.55 * frac0)}
              ry={(7 + idx * 5) * (0.45 + 0.55 * frac0)}
              fill="none"
              stroke="#3b82f6"
              strokeWidth="1.2"
              strokeOpacity={0.15 + 0.65 * frac0}
            />
          ))}
          {/* Battery */}
          <line x1="40" y1="42" x2="60" y2="42" stroke="#f97316" strokeWidth="2.4" />
          <line x1="45" y1="50" x2="55" y2="50" stroke="#f97316" strokeWidth="1.8" />
          <text x="64" y="60" fontSize="8" fontWeight="700" fill="currentColor">E = {e.toFixed(1)} V</text>
          {/* Resistor */}
          <path d="M 90 24 L 98 17 L 106 31 L 114 17 L 122 31 L 130 17 L 138 24" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <text x="114" y="42" fontSize="8" fontWeight="700" textAnchor="middle" fill="currentColor">R = {r} Ω</text>
          {/* Inductor coil */}
          <path d="M 198 72 q 5 -18 10 0 q 5 -18 10 0 q 5 -18 10 0 q 5 -18 10 0" fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
          <text x="228" y="92" fontSize="8" fontWeight="700" textAnchor="middle" fill="currentColor">L = {l} H</text>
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

        <svg viewBox={`0 0 ${W} ${H}`} style={{ direction: "ltr" }} className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300" role="img" aria-label={t("labs.rl.chart")}>
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 4} y={top + 4} fontSize="7.5" textAnchor="end" fill="currentColor">I_p</text>
          <text x={W - right} y={H - 4} fontSize="7.5" textAnchor="end" fill="currentColor">t (s)</text>
          <path d={path} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
          <line x1={left} x2={W - right} y1={yOf(ip)} y2={yOf(ip)} stroke="currentColor" strokeWidth="0.9" strokeDasharray="4 3" strokeOpacity="0.7" />
          <line x1={xOf(tau)} x2={xOf(tau)} y1={yOf(0.63 * ip)} y2={H - bottom} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={xOf(tau)} cy={yOf(0.63 * ip)} r="3.2" fill="#10b981" />
          <text x={Math.min(W - 40, xOf(tau) + 4)} y={Math.max(top + 8, yOf(0.63 * ip) - 5)} fontSize="7.5" fontWeight="700" fill="#10b981">0,63 I_p</text>
          {/* Live current point */}
          <line ref={liveLineRef} x1={xOf(tvChart0)} x2={xOf(tvChart0)} y1={yOf(ip * frac0)} y2={H - bottom} stroke="#2563eb" strokeWidth="1" strokeDasharray="2 2" />
          <circle ref={liveDotRef} cx={xOf(tvChart0)} cy={yOf(ip * frac0)} r="3.4" fill="#2563eb" stroke="#fff" strokeWidth="1" />
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.rl.r.ip")} value={`${Number.isFinite(ip) ? ip.toFixed(2) : "∞"} A`} accent />
          <LabReadout label={t("labs.rl.r.tau")} value={`${tau.toFixed(3)} s`} />
        </div>
      </div>

      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_rl" />

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.rl.s.l")} value={l} min={0.05} max={1.0} step={0.05} display={`${l} H`} onChange={setL} />
        <LabSlider label={t("labs.rl.s.r")} value={r} min={10} max={200} step={5} display={`${r} Ω`} onChange={setR} />
        <LabSlider label={t("labs.rl.s.e")} value={e} min={3} max={12} step={0.5} display={`${e} V`} onChange={setE} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.rl.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
