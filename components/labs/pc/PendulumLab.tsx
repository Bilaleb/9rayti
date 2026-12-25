"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isPendulumValidated, pendulumPeriod } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { l: 2, g: 9.8 };
const W = 320;
const H = 190;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const ORANGE = "#f97316";
const BLUE = "#3b82f6";

export default function PendulumLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [l, setL] = useState(DEFAULTS.l);
  const [g, setG] = useState(DEFAULTS.g);
  const T0 = pendulumPeriod(l, g);
  const valid = isPendulumValidated(l, g);

  const THETA0 = (26 * Math.PI) / 180;
  const thetaRef = useRef(THETA0);
  const omegaRef = useRef(0);
  const trailRef = useRef<{ x: number; y: number }[]>([]);

  const rodRef = useRef<SVGLineElement>(null);
  const bobRef = useRef<SVGCircleElement>(null);
  const massRef = useRef<SVGTextElement>(null);
  const angleArcRef = useRef<SVGPathElement>(null);
  const angleLabelRef = useRef<SVGTextElement>(null);
  const trailPathRef = useRef<SVGPathElement>(null);
  const keRef = useRef<SVGRectElement>(null);
  const peRef = useRef<SVGRectElement>(null);

  // Pendulum geometry
  const pivotX = 82;
  const pivotY = 20;
  const rodLen = 34 + (Math.max(0.2, Math.min(2.5, l)) / 2.5) * 90;
  const angleArcR = 22;

  // Temporal plot theta(t) over two periods (right panel)
  const px0 = 178;
  const px1 = 304;
  const py0 = 34;
  const py1 = 128;
  const midY = (py0 + py1) / 2;
  const ampY = (py1 - py0) / 2;
  const period = T0 > 0 && Number.isFinite(T0) ? T0 : 1;
  const tMax = 2 * period;
  const xOf = (tv: number) => px0 + (tv / tMax) * (px1 - px0);
  const wave = Array.from({ length: 121 }, (_, i) => {
    const tv = (tMax * i) / 120;
    const y = midY - ampY * Math.cos((2 * Math.PI * tv) / period);
    return `${i === 0 ? "M" : "L"} ${nf(xOf(tv))} ${nf(y)}`;
  }).join(" ");

  const drawFrame = (time: number, dt: number) => {
    const L = Math.max(0.2, Math.min(2.5, l));
    const G = Math.max(0.1, g);
    // RK4 integration of theta'' = -(g/L) sin(theta), two substeps per frame.
    const steps = 2;
    const h = Math.min(dt, 0.05) / steps;
    for (let s = 0; s < steps; s++) {
      const th = thetaRef.current;
      const om = omegaRef.current;
      const k1th = om;
      const k1om = -(G / L) * Math.sin(th);
      const k2th = om + 0.5 * h * k1om;
      const k2om = -(G / L) * Math.sin(th + 0.5 * h * k1th);
      const k3th = om + 0.5 * h * k2om;
      const k3om = -(G / L) * Math.sin(th + 0.5 * h * k2th);
      const k4th = om + h * k3om;
      const k4om = -(G / L) * Math.sin(th + h * k3th);
      thetaRef.current = th + (h / 6) * (k1th + 2 * k2th + 2 * k3th + k4th);
      omegaRef.current = om + (h / 6) * (k1om + 2 * k2om + 2 * k3om + k4om);
    }

    const theta = thetaRef.current;
    const bx = pivotX + rodLen * Math.sin(theta);
    const by = pivotY + rodLen * Math.cos(theta);
    rodRef.current?.setAttribute("x2", nf(bx));
    rodRef.current?.setAttribute("y2", nf(by));
    bobRef.current?.setAttribute("cx", nf(bx));
    bobRef.current?.setAttribute("cy", nf(by));
    massRef.current?.setAttribute("x", nf(bx + 13));
    massRef.current?.setAttribute("y", nf(by + 4));
    const aEndX = pivotX + angleArcR * Math.sin(theta);
    const aEndY = pivotY + angleArcR * Math.cos(theta);
    const sweep = theta >= 0 ? 0 : 1;
    angleArcRef.current?.setAttribute(
      "d",
      `M ${pivotX} ${pivotY + angleArcR} A ${angleArcR} ${angleArcR} 0 0 ${sweep} ${nf(aEndX)} ${nf(aEndY)}`
    );
    angleLabelRef.current?.setAttribute("x", nf(pivotX + 31 * Math.sin(theta / 2)));
    angleLabelRef.current?.setAttribute("y", nf(pivotY + 31 * Math.cos(theta / 2) + 3));

    // Fading trail for the swing.
    const trail = trailRef.current;
    followTrail(trail, bx, by);
    trailPathRef.current?.setAttribute(
      "d",
      trail.map((p, i) => `${i === 0 ? "M" : "L"} ${nf(p.x)} ${nf(p.y)}`).join(" ")
    );

    // Live kinetic / potential energy bars (m = 1).
    const total = Math.max(1e-6, G * L * (1 - Math.cos(THETA0)));
    const ke = 0.5 * L * L * omegaRef.current * omegaRef.current;
    const pe = G * L * (1 - Math.cos(theta));
    const maxW = 104;
    keRef.current?.setAttribute("width", Math.max(0, Math.min(maxW, (ke / total) * maxW)).toFixed(2));
    peRef.current?.setAttribute("width", Math.max(0, Math.min(maxW, (pe / total) * maxW)).toFixed(2));
  };

  const resetParams = () => {
    setL(DEFAULTS.l);
    setG(DEFAULTS.g);
    thetaRef.current = THETA0;
    omegaRef.current = 0;
    trailRef.current = [];
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const theta = thetaRef.current;
  const bobX = pivotX + rodLen * Math.sin(theta);
  const bobY = pivotY + rodLen * Math.cos(theta);
  const arcLeftX = pivotX - rodLen * Math.sin(THETA0);
  const arcLeftY = pivotY + rodLen * Math.cos(THETA0);
  const arcRightX = pivotX + rodLen * Math.sin(THETA0);
  const arcRightY = pivotY + rodLen * Math.cos(THETA0);
  const angleEndX = pivotX + angleArcR * Math.sin(theta);
  const angleEndY = pivotY + angleArcR * Math.cos(theta);
  const thetaLabelX = pivotX + 31 * Math.sin(theta / 2);
  const thetaLabelY = pivotY + 31 * Math.cos(theta / 2) + 3;
  const total0 = Math.max(1e-6, g * l * (1 - Math.cos(THETA0)));
  const ke0 = 0.5 * l * l * omegaRef.current * omegaRef.current;
  const pe0 = g * l * (1 - Math.cos(theta));
  const maxW = 104;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.pendulum.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.pendulum.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.pendulum.chart")}
        >
          {/* Support */}
          <line x1={pivotX - 26} x2={pivotX + 26} y1="12" y2="12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <line x1={pivotX - 18} x2={pivotX - 18} y1="12" y2="19" stroke="currentColor" strokeWidth="1.6" />
          <line x1={pivotX + 18} x2={pivotX + 18} y1="12" y2="19" stroke="currentColor" strokeWidth="1.6" />
          {/* Equilibrium + swing path */}
          <line x1={pivotX} x2={pivotX} y1={pivotY} y2={pivotY + rodLen + 12} stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.6" />
          <path d={`M ${nf(arcLeftX)} ${nf(arcLeftY)} A ${nf(rodLen)} ${nf(rodLen)} 0 0 0 ${nf(arcRightX)} ${nf(arcRightY)}`} fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 3" strokeOpacity="0.55" />
          {/* Fading swing trail */}
          <path ref={trailPathRef} d="" fill="none" stroke="#fb923c" strokeWidth="2.2" strokeOpacity="0.3" strokeLinecap="round" />
          {/* Rod + bob */}
          <line ref={rodRef} x1={pivotX} y1={pivotY} x2={nf(bobX)} y2={nf(bobY)} stroke={ORANGE} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={pivotX} cy={pivotY} r="3.4" fill="currentColor" />
          <circle ref={bobRef} cx={nf(bobX)} cy={nf(bobY)} r="9" fill={ORANGE} stroke="#fff" strokeWidth="1.4" />
          {/* Angle theta */}
          <path ref={angleArcRef} d={`M ${pivotX} ${pivotY + angleArcR} A ${angleArcR} ${angleArcR} 0 0 ${theta >= 0 ? 0 : 1} ${nf(angleEndX)} ${nf(angleEndY)}`} fill="none" stroke="#f59e0b" strokeWidth="1.6" strokeLinecap="round" />
          <text ref={angleLabelRef} x={thetaLabelX} y={thetaLabelY} fontSize="10" fontWeight="800" textAnchor="middle" fill="#f59e0b">θ</text>
          <text ref={massRef} x={nf(bobX + 13)} y={nf(bobY + 4)} fontSize="8" fontWeight="700" fill={ORANGE}>m</text>
          <text x={nf((pivotX + bobX) / 2 - 12)} y={nf((pivotY + bobY) / 2)} fontSize="8" fontWeight="700" fill="currentColor">L</text>

          {/* Temporal plot theta(t) */}
          <line x1={px0} x2={px1 + 5} y1={midY} y2={midY} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${px1 + 9},${midY} ${px1 + 1},${midY - 3.2} ${px1 + 1},${midY + 3.2}`} fill="currentColor" />
          <line x1={px0} x2={px0} y1={py0 - 6} y2={py1 + 6} stroke="currentColor" strokeWidth="1" />
          <text x={px0 - 5} y={py0 - 2} fontSize="8" textAnchor="end" fill="currentColor">θ</text>
          <text x={px1 + 2} y={midY + 13} fontSize="8" textAnchor="end" fill="currentColor">t</text>
          <path d={wave} fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
          <line x1={xOf(period)} x2={xOf(period)} y1={py0 - 4} y2={py1 + 4} stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1={xOf(tMax)} x2={xOf(tMax)} y1={py0 - 4} y2={py1 + 4} stroke={ORANGE} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx={xOf(0)} cy={py0} r="3.4" fill={ORANGE} />
          <text x={xOf(period)} y={py1 + 16} fontSize="7.5" fontWeight="700" textAnchor="middle" fill={ORANGE}>T₀</text>
          <text x={xOf(tMax)} y={py1 + 16} fontSize="7.5" fontWeight="700" textAnchor="middle" fill={ORANGE}>2T₀</text>
          <text x={px0 + 4} y={py1 + 35} fontSize="8" fontWeight="700" fill="currentColor">T₀ = {T0.toFixed(2)} s</text>
          <text x={px0 + 4} y={py1 + 47} fontSize="7.5" fill="currentColor">L = {l.toFixed(2)} m · g = {g.toFixed(1)} m/s²</text>

          {/* Live kinetic / potential energy bars */}
          <text x={px0} y={137} fontSize="7" fontWeight="800" fill={ORANGE}>Ec</text>
          <rect x="196" y="133" width="104" height="6" rx="3" fill="currentColor" fillOpacity="0.12" />
          <rect ref={keRef} x="196" y="133" width={Math.max(0, Math.min(maxW, (ke0 / total0) * maxW))} height="6" rx="3" fill={ORANGE} />
          <text x={px0} y={150} fontSize="7" fontWeight="800" fill={BLUE}>Ep</text>
          <rect x="196" y="144" width="104" height="6" rx="3" fill="currentColor" fillOpacity="0.12" />
          <rect ref={peRef} x="196" y="144" width={Math.max(0, Math.min(maxW, (pe0 / total0) * maxW))} height="6" rx="3" fill={BLUE} />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.pendulum.r.T0")} value={`${T0.toFixed(2)} s`} />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_pendulum" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.pendulum.s.L")} value={l} min={0.2} max={2.5} step={0.05} display={`${l} m`} onChange={setL} />
        <LabSlider label={t("labs.pendulum.s.g")} value={g} min={1.6} max={15} step={0.1} display={`${g} m/s²`} onChange={setG} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.pendulum.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}

function followTrail(trail: { x: number; y: number }[], x: number, y: number) {
  const last = trail[trail.length - 1];
  if (!last || Math.hypot(last.x - x, last.y - y) > 1.5) {
    trail.push({ x, y });
    if (trail.length > 26) trail.shift();
  }
}
