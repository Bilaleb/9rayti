"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import {
  DECAY_TIME_MAX,
  decayCurve,
  decayLambda,
  decayPercent,
  decayRemaining,
  isDecayValidated,
  type DecayUnit,
} from "@/lib/labs";
import MathText from "@/components/MathText";
import { ChallengeCard, LabReadout, LabSlider } from "./LabUi";
import { SimControlsBar } from "./SimControlsBar";
import { LabExplanationAccordion } from "./LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";
import { cn } from "@/lib/utils";

export const DEFAULTS = { n0: 500, halfLife: 4, t: 0 };

const NUCLEI = Array.from({ length: 28 }, (_, i) => ({
  x: 26 + (i % 7) * 44,
  y: 14 + Math.floor(i / 7) * 17,
  threshold: ((i * 0.6180339887 + 0.13) % 1) || 0.05,
}));

export default function DecayLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [n0, setN0] = useState(DEFAULTS.n0);
  const [halfLife, setHalfLife] = useState(DEFAULTS.halfLife);
  const [time, setTime] = useState(DEFAULTS.t);
  const [unit, setUnit] = useState<DecayUnit>("s");

  const lambda = decayLambda(halfLife);
  const remaining = decayRemaining(n0, halfLife, time);
  const percent = decayPercent(halfLife, time);
  const curve = useMemo(() => decayCurve(n0, halfLife), [n0, halfLife]);
  const valid = isDecayValidated(halfLife, time);
  const unitLabel = t(`labs.decay.unit.${unit}`);

  const W = 320;
  const H = 190;
  const left = 32;
  const right = 12;
  const top = 14;
  const bottom = 28;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const xOf = (v: number) => left + (Math.min(DECAY_TIME_MAX, Math.max(0, v)) / DECAY_TIME_MAX) * plotW;
  const yOf = (n: number) => top + (1 - Math.min(1, Math.max(0, n / Math.max(1, n0)))) * plotH;
  const path = curve
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xOf(pt.t).toFixed(2)} ${yOf(pt.n).toFixed(2)}`)
    .join(" ");
  const halfMarks = [1, 2, 3]
    .map((k) => ({ k, at: k * halfLife }))
    .filter((m) => m.at <= DECAY_TIME_MAX);

  const nucleusRefs = useRef<(SVGCircleElement | null)[]>([]);
  const burstRefs = useRef<(SVGCircleElement | null)[]>([]);
  const prevDecayed = useRef<boolean[]>(new Array(NUCLEI.length).fill(false));
  const burstAt = useRef<number[]>(new Array(NUCLEI.length).fill(-10));
  const markerLineRef = useRef<SVGLineElement>(null);
  const markerDotRef = useRef<SVGCircleElement>(null);

  const reset = () => {
    setN0(DEFAULTS.n0);
    setHalfLife(DEFAULTS.halfLife);
    setTime(DEFAULTS.t);
    prevDecayed.current = new Array(NUCLEI.length).fill(false);
    burstAt.current = new Array(NUCLEI.length).fill(-10);
  };

  const drawFrame = (simTime: number) => {
    const visualTime = (time + simTime * 1.5) % DECAY_TIME_MAX;
    const decayedFraction = 1 - Math.exp(-decayLambda(halfLife) * visualTime);
    for (let i = 0; i < NUCLEI.length; i++) {
      const nuc = NUCLEI[i];
      const dot = nucleusRefs.current[i];
      const ring = burstRefs.current[i];
      const decayed = nuc.threshold <= decayedFraction;
      if (decayed && !prevDecayed.current[i]) {
        burstAt.current[i] = simTime;
      }
      prevDecayed.current[i] = decayed;
      const vx = Math.sin(simTime * 9 + i * 1.7) * 0.8;
      const vy = Math.cos(simTime * 7 + i * 1.1) * 0.8;
      const age = simTime - burstAt.current[i];
      if (dot) {
        dot.setAttribute("cx", (nuc.x + vx).toFixed(2));
        dot.setAttribute("cy", (nuc.y + vy).toFixed(2));
        dot.setAttribute(
          "fill",
          age >= 0 && age < 0.16 ? "#fbbf24" : decayed ? "#10b981" : "#f97316"
        );
      }
      if (ring) {
        const active = age >= 0 && age < 0.65;
        ring.setAttribute("cx", nuc.x.toFixed(2));
        ring.setAttribute("cy", nuc.y.toFixed(2));
        ring.setAttribute("r", active ? (5 + age * 26).toFixed(2) : "0");
        ring.setAttribute("stroke-opacity", active ? (0.85 * (1 - age / 0.65)).toFixed(3) : "0");
      }
    }
    // Keep the curve marker in sync with the decaying grid.
    const count = decayRemaining(n0, halfLife, visualTime);
    const mx = xOf(visualTime);
    const my = yOf(count);
    markerLineRef.current?.setAttribute("x1", mx.toFixed(2));
    markerLineRef.current?.setAttribute("x2", mx.toFixed(2));
    markerLineRef.current?.setAttribute("y1", my.toFixed(2));
    markerDotRef.current?.setAttribute("cx", mx.toFixed(2));
    markerDotRef.current?.setAttribute("cy", my.toFixed(2));
  };

  const sim = useLiveSim({ onFrame: drawFrame, onReset: reset });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const visualTime0 = sim.isPlaying
    ? (time + sim.timeRef.current * 1.5) % DECAY_TIME_MAX
    : time;
  const decayed0 = 1 - Math.exp(-lambda * visualTime0);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.decay.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.decay.curve")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.decay.sub")}</p>

        {/* Live nuclei grid: parent nuclei in orange, daughter nuclei in green */}
        <svg
          viewBox="0 0 320 78"
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.decay.title")}
        >
          {NUCLEI.map((n, i) => {
            const decayed = n.threshold <= decayed0;
            return (
              <g key={i}>
                <circle
                  ref={(el) => { burstRefs.current[i] = el; }}
                  cx={n.x}
                  cy={n.y}
                  r="0"
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="1.4"
                  strokeDasharray="2 2.5"
                  strokeOpacity="0"
                />
                <circle
                  ref={(el) => { nucleusRefs.current[i] = el; }}
                  cx={n.x}
                  cy={n.y}
                  r="5"
                  fill={decayed ? "#10b981" : "#f97316"}
                  stroke="#fff"
                  strokeWidth="0.8"
                />
              </g>
            );
          })}
        </svg>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500"
          role="img"
          aria-label={t("labs.decay.curve")}
        >
          {[0, 0.5, 1].map((r) => (
            <g key={r}>
              <line x1={left} x2={W - right} y1={yOf(r * n0)} y2={yOf(r * n0)} stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.6" />
              <text x={left - 4} y={yOf(r * n0) + 3} fontSize="7.5" textAnchor="end" fill="currentColor">
                {Math.round(r * n0)}
              </text>
            </g>
          ))}
          {[0, 10, 20, 30, 40].map((v) => (
            <text key={v} x={xOf(v)} y={H - 17} fontSize="7.5" textAnchor="middle" fill="currentColor">
              {v}
            </text>
          ))}
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 26} y={top + 4} fontSize="8" fill="currentColor">N</text>
          <text x={W - right} y={H - 4} fontSize="7.5" textAnchor="end" fill="currentColor">
            t ({unitLabel})
          </text>

          {halfMarks.map((m) => (
            <g key={m.k}>
              <line x1={xOf(m.at)} x2={xOf(m.at)} y1={yOf(decayRemaining(n0, halfLife, m.at))} y2={H - bottom} stroke="#64748b" strokeWidth="0.9" strokeDasharray="3 3" strokeOpacity="0.8" />
              <circle cx={xOf(m.at)} cy={yOf(decayRemaining(n0, halfLife, m.at))} r="2.4" fill="#64748b" />
              <text x={xOf(m.at)} y={top + 6} fontSize="7.5" fontWeight="700" textAnchor="middle" fill="currentColor">
                {m.k === 1 ? "t½" : `${m.k}t½`}
              </text>
            </g>
          ))}

          <path d={path} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />

          <line
            ref={markerLineRef}
            x1={xOf(visualTime0)}
            x2={xOf(visualTime0)}
            y1={yOf(decayRemaining(n0, halfLife, visualTime0))}
            y2={H - bottom}
            stroke="#f97316"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <circle
            ref={markerDotRef}
            cx={xOf(visualTime0)}
            cy={yOf(decayRemaining(n0, halfLife, visualTime0))}
            r="3.4"
            fill="#f97316"
            stroke="#fff"
            strokeWidth="1"
          />
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.decay.remaining")} value={`${Math.round(remaining)} / ${n0}`} accent />
          <LabReadout label={t("labs.decay.percent")} value={`${percent.toFixed(1)} %`} />
          <LabReadout label={t("labs.decay.lambda")} value={`${lambda.toFixed(3)} ${unitLabel === "s" ? "s⁻¹" : `1/${unitLabel}`}`} />
          <LabReadout label={t("labs.decay.half")} value={`${halfLife.toFixed(1)} ${unitLabel}`} />
        </div>

        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-900/50">
          <MathText className="text-[13px]">
            {"$N(t) = N_0\\,e^{-\\lambda t}$   avec   $\\lambda = \\dfrac{\\ln 2}{t_{1/2}}$"}
          </MathText>
        </div>
      </div>

      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_decay" />

      <div className="card space-y-2 p-3.5">
        <div className="flex items-center gap-1.5">
          {(["s", "day", "year"] as DecayUnit[]).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              className={cn(
                "min-h-[40px] flex-1 rounded-xl border text-[11px] font-bold transition",
                unit === u
                  ? "border-orange bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange"
                  : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
              )}
            >
              {t(`labs.decay.unit.${u}`)}
            </button>
          ))}
        </div>
        <LabSlider label={t("labs.decay.time")} value={time} min={0} max={40} step={0.5} display={`${time.toFixed(1)} ${unitLabel}`} onChange={setTime} />
        <LabSlider label={t("labs.decay.n0")} value={n0} min={100} max={1000} step={50} display={`${n0}`} onChange={setN0} />
        <LabSlider label={t("labs.decay.half")} value={halfLife} min={1} max={10} step={0.5} display={`${halfLife.toFixed(1)} ${unitLabel}`} onChange={setHalfLife} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.decay.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
