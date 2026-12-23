"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useApp } from "@/lib/store";
import { isWavesValidated, wavePeriod, waveWavelength } from "@/lib/labs";
import MathText from "@/components/MathText";
import { ChallengeCard, LabReadout, LabSlider } from "./LabUi";

const DEFAULTS = { f: 3, v: 3, a: 2 };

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
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState(0);
  const phaseRef = useRef(0);

  const lambda = waveWavelength(v, f);
  const period = wavePeriod(f);
  const valid = isWavesValidated(v, f);

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // Animation loop: paused cleanly when the tab is hidden or the user pauses.
  useEffect(() => {
    if (typeof window === "undefined" || paused) return;
    let raf = 0;
    let last = performance.now();
    let running = true;
    const step = (now: number) => {
      if (!running) return;
      if (document.hidden) {
        last = now;
        raf = requestAnimationFrame(step);
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      phaseRef.current += dt * Math.PI * 2 * Math.min(3, Math.max(0.5, f)) * 0.22;
      setPhase(phaseRef.current);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const onVisibility = () => {
      last = performance.now();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [paused, f]);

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

  const points: string[] = [];
  for (let i = 0; i <= 140; i++) {
    const xm = (domain * i) / 140;
    const y = centerY - ampPx * Math.sin((2 * Math.PI * xm) / lambda - phase);
    points.push(`${i === 0 ? "M" : "L"} ${xOf(xm).toFixed(2)} ${y.toFixed(2)}`);
  }
  const wavePath = points.join(" ");

  // λ bracket drawn directly on the wave
  const bracketY = Math.min(H - bottom + 8, centerY + ampPx + 14);
  const bx1 = xOf(0);
  const bx2 = xOf(lambda);
  const midX = (bx1 + bx2) / 2;

  const reset = () => {
    setF(DEFAULTS.f);
    setV(DEFAULTS.v);
    setA(DEFAULTS.a);
  };

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.waves.title")}
          </h2>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-[11px] font-bold text-navy dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {paused ? <Play className="h-3.5 w-3.5 text-orange" /> : <Pause className="h-3.5 w-3.5 text-orange" />}
            {paused ? t("labs.waves.play") : t("labs.waves.pause")}
          </button>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.waves.sub")}</p>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500"
          role="img"
          aria-label={t("labs.waves.wave")}
        >
          {/* equilibrium axis */}
          <line
            x1={left}
            x2={W - right}
            y1={centerY}
            y2={centerY}
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="0.7"
            strokeDasharray="4 3"
          />
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.8" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.8" />
          {[0, domain / 2, domain].map((m, i) => (
            <text
              key={i}
              x={xOf(m)}
              y={H - bottom + 22}
              fontSize="7.5"
              textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"}
              fill="currentColor"
            >
              {m.toFixed(1)} m
            </text>
          ))}
          <text x={W - right} y={top + 4} fontSize="7.5" textAnchor="end" fill="currentColor">
            y (cm)
          </text>

          {/* wave */}
          <path d={wavePath} fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" />

          {/* λ bracket */}
          <g stroke="#dc2626" strokeWidth="1.2" fill="none">
            <line x1={bx1} x2={bx2} y1={bracketY} y2={bracketY} />
            <line x1={bx1} x2={bx1} y1={bracketY - 4} y2={bracketY + 4} />
            <line x1={bx2} x2={bx2} y1={bracketY - 4} y2={bracketY + 4} />
            <path d={`M ${bx1 + 5} ${bracketY - 3} L ${bx1} ${bracketY} L ${bx1 + 5} ${bracketY + 3}`} />
            <path d={`M ${bx2 - 5} ${bracketY - 3} L ${bx2} ${bracketY} L ${bx2 - 5} ${bracketY + 3}`} />
          </g>
          <text
            x={midX}
            y={bracketY - 5}
            fontSize="9"
            fontWeight="800"
            textAnchor="middle"
            fill="#dc2626"
          >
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

      <div className="card space-y-2 p-3.5">
        <LabSlider
          label={t("labs.waves.f")}
          value={f}
          min={1}
          max={10}
          step={0.1}
          display={`${f.toFixed(1)} Hz`}
          onChange={setF}
        />
        <LabSlider
          label={t("labs.waves.v")}
          value={v}
          min={1}
          max={10}
          step={0.1}
          display={`${v.toFixed(1)} m/s`}
          onChange={setV}
        />
        <LabSlider
          label={t("labs.waves.a")}
          value={a}
          min={1}
          max={5}
          step={0.5}
          display={`${a.toFixed(1)} cm`}
          onChange={setA}
        />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.waves.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
