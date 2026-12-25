"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isDopplerValidated, dopplerObservedFrequency, DOPPLER_WAVE_SPEED } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { f0: 600, vs: 30 };
const W = 320;
const H = 190;
const CX = 160;
const CY = 92;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const BLUE = "#3b82f6";
const ORANGE = "#f97316";

export default function DopplerLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [f0, setF0] = useState(DEFAULTS.f0);
  const [vs, setVs] = useState(DEFAULTS.vs);
  const f = dopplerObservedFrequency(f0, vs);
  const valid = isDopplerValidated(f0, vs);

  // Wavefronts emitted every step while the source moves: centres shift by -(vs/c) * r.
  const shiftK = vs / DOPPLER_WAVE_SPEED;
  const wave = (i: number, time: number) => {
    const r = ((time * 24 + i * 16) % 124) + 3;
    return { r, cx: CX - shiftK * r, opacity: 0.2 + 0.6 * (1 - r / 130) };
  };
  const arrowLen = vs === 0 ? 0 : 14 + (Math.abs(vs) / 100) * 34;
  const dir = vs > 0 ? 1 : -1;
  const arrowEndX = CX + dir * arrowLen;

  const waveRefs = useRef<(SVGCircleElement | null)[]>([]);
  const drawFrame = (time: number) => {
    for (let i = 0; i < 8; i++) {
      const el = waveRefs.current[i];
      if (!el) continue;
      const w = wave(i, time);
      el.setAttribute("cx", nf(w.cx));
      el.setAttribute("r", w.r.toFixed(2));
      el.setAttribute("stroke-opacity", w.opacity.toFixed(3));
    }
  };

  const resetParams = () => {
    setF0(DEFAULTS.f0);
    setVs(DEFAULTS.vs);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const time0 = sim.timeRef.current;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.doppler.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.doppler.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.doppler.chart")}
        >
          <defs>
            <clipPath id="doppler-clip">
              <rect x="2" y="2" width={W - 4} height={H - 4} />
            </clipPath>
          </defs>
          <g clipPath="url(#doppler-clip)">
            {Array.from({ length: 8 }, (_, i) => {
              const w = wave(i, time0);
              return (
                <circle
                  key={i}
                  ref={(el) => { waveRefs.current[i] = el; }}
                  cx={nf(w.cx)}
                  cy={CY}
                  r={w.r.toFixed(2)}
                  fill="none"
                  stroke={BLUE}
                  strokeWidth="1.6"
                  strokeOpacity={w.opacity.toFixed(3)}
                />
              );
            })}
            {arrowLen > 0 && (
              <>
                <line x1={CX} y1={CY} x2={nf(arrowEndX)} y2={CY} stroke={ORANGE} strokeWidth="2.6" strokeLinecap="round" />
                <polygon
                  points={`${nf(arrowEndX + dir * 4)},${CY} ${nf(arrowEndX - dir * 6)},${CY - 4.5} ${nf(arrowEndX - dir * 6)},${CY + 4.5}`}
                  fill={ORANGE}
                />
              </>
            )}
            <circle cx={CX} cy={CY} r="6" fill={ORANGE} stroke="#fff" strokeWidth="1.5" />
          </g>
          <text x="10" y="18" fontSize="8" fontWeight="700" fill={BLUE}>f₀ = {f0.toFixed(0)} Hz</text>
          <text x={W - 10} y="18" fontSize="8" fontWeight="700" textAnchor="end" fill={ORANGE}>f = {f.toFixed(1)} Hz</text>
          <text x="160" y="178" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="currentColor">v_s = {vs} m/s</text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.doppler.r.f")} value={`${f.toFixed(1)} Hz`} />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_doppler" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.doppler.s.f0")} value={f0} min={200} max={1000} step={10} display={`${f0} Hz`} onChange={setF0} />
        <LabSlider label={t("labs.doppler.s.vs")} value={vs} min={-100} max={100} step={5} display={`${vs} m/s`} onChange={setVs} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.doppler.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
