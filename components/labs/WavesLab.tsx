"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isWavesValidated, wavePeriod, waveWavelength } from "@/lib/labs";
import MathText from "@/components/MathText";
import { ChallengeCard, LabReadout, LabSlider } from "./LabUi";
import { SimControlsBar } from "./SimControlsBar";
import { LabExplanationAccordion } from "./LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { f: 3, v: 3, a: 2 };

export default function WavesLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [f, setF] = useState(DEFAULTS.f);
  const [v, setV] = useState(DEFAULTS.v);
  const [a, setA] = useState(DEFAULTS.a);

  const lambda = waveWavelength(v, f);
  const period = wavePeriod(f);
  const valid = isWavesValidated(v, f);

  const W = 320;
  const H = 190;
  const left = 14;
  const right = 14;
  const top = 14;
  const bottom = 30;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const centerY = top + plotH / 2;
  const domain = Math.max(4, lambda * 2.5);
  const xOf = (m: number) => left + (Math.min(domain, Math.max(0, m)) / domain) * plotW;
  const ampPx = Math.min(plotH / 2 - 12, a * 6);

  const waveRef = useRef<SVGPathElement>(null);
  const markerRefs = useRef<(SVGCircleElement | null)[]>([]);
  const markerLineRefs = useRef<(SVGLineElement | null)[]>([]);
  const markers = Array.from({ length: 6 }, (_, i) => (domain * (i + 0.5)) / 6);

  const buildPath = (phase: number) => {
    const points: string[] = [];
    for (let i = 0; i <= 140; i++) {
      const xm = (domain * i) / 140;
      const y = centerY - ampPx * Math.sin((2 * Math.PI * xm) / lambda - phase);
      points.push(`${i === 0 ? "M" : "L"} ${xOf(xm).toFixed(2)} ${y.toFixed(2)}`);
    }
    return points.join(" ");
  };

  const drawFrame = (time: number) => {
    const phase = 2 * Math.PI * f * 0.35 * time;
    waveRef.current?.setAttribute("d", buildPath(phase));
    markers.forEach((xm, i) => {
      const y = centerY - ampPx * Math.sin((2 * Math.PI * xm) / lambda - phase);
      const circle = markerRefs.current[i];
      if (circle) circle.setAttribute("cy", y.toFixed(2));
      const line = markerLineRefs.current[i];
      if (line) line.setAttribute("y2", y.toFixed(2));
    });
  };

  const resetParams = () => {
    setF(DEFAULTS.f);
    setV(DEFAULTS.v);
    setA(DEFAULTS.a);
  };

  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const phase0 = 2 * Math.PI * f * 0.35 * sim.timeRef.current;
  const wavePath = buildPath(phase0);

  // λ bracket drawn directly on the wave
  const bracketY = Math.min(H - bottom + 8, centerY + ampPx + 14);
  const bx1 = xOf(0);
  const bx2 = xOf(lambda);
  const midX = (bx1 + bx2) / 2;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.waves.title")}
          </h2>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.waves.sub")}</p>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500"
          role="img"
          aria-label={t("labs.waves.wave")}
        >
          <line x1={left} x2={W - right} y1={centerY} y2={centerY} stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.7" strokeDasharray="4 3" />
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.8" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.8" />
          {[0, domain / 2, domain].map((m, i) => (
            <text key={i} x={xOf(m)} y={H - bottom + 22} fontSize="7.5" textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"} fill="currentColor">
              {m.toFixed(1)} m
            </text>
          ))}
          <text x={W - right} y={top + 4} fontSize="7.5" textAnchor="end" fill="currentColor">
            y (cm)
          </text>

          {/* wave */}
          <path ref={waveRef} d={wavePath} fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />

          {/* Oscillating particle markers */}
          {markers.map((xm, i) => {
            const y0 = centerY - ampPx * Math.sin((2 * Math.PI * xm) / lambda - phase0);
            return (
              <g key={i}>
                <line ref={(el) => { markerLineRefs.current[i] = el; }} x1={xOf(xm)} x2={xOf(xm)} y1={centerY} y2={y0} stroke="#3b82f6" strokeWidth="1" strokeOpacity="0.45" />
                <circle ref={(el) => { markerRefs.current[i] = el; }} cx={xOf(xm)} cy={y0} r="2.8" fill="#3b82f6" stroke="#fff" strokeWidth="0.8" />
              </g>
            );
          })}

          {/* λ bracket */}
          <g stroke="#dc2626" strokeWidth="1.2" fill="none">
            <line x1={bx1} x2={bx2} y1={bracketY} y2={bracketY} />
            <line x1={bx1} x2={bx1} y1={bracketY - 4} y2={bracketY + 4} />
            <line x1={bx2} x2={bx2} y1={bracketY - 4} y2={bracketY + 4} />
            <path d={`M ${bx1 + 5} ${bracketY - 3} L ${bx1} ${bracketY} L ${bx1 + 5} ${bracketY + 3}`} />
            <path d={`M ${bx2 - 5} ${bracketY - 3} L ${bx2} ${bracketY} L ${bx2 - 5} ${bracketY + 3}`} />
          </g>
          <text x={midX} y={bracketY - 5} fontSize="9" fontWeight="800" textAnchor="middle" fill="#dc2626">
            λ = {lambda.toFixed(2)} m
          </text>
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.waves.lambda")} value={`${lambda.toFixed(2)} m`} accent />
          <LabReadout label={t("labs.waves.period")} value={`${period.toFixed(3)} s`} />
        </div>

        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-900/50">
          <MathText className="text-[13px]">
            {"$\\lambda = \\dfrac{v}{f}$   et   $T = \\dfrac{1}{f}$"}
          </MathText>
        </div>
      </div>

      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_waves" />

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.waves.f")} value={f} min={1} max={10} step={0.1} display={`${f.toFixed(1)} Hz`} onChange={setF} />
        <LabSlider label={t("labs.waves.v")} value={v} min={1} max={10} step={0.1} display={`${v.toFixed(1)} m/s`} onChange={setV} />
        <LabSlider label={t("labs.waves.a")} value={a} min={1} max={5} step={0.5} display={`${a.toFixed(1)} cm`} onChange={setA} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.waves.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
