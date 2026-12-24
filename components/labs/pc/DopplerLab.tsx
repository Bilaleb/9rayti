"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isDopplerValidated, dopplerObservedFrequency, DOPPLER_WAVE_SPEED } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { f0: 600, vs: 75 };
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
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // Wavefronts emitted every step while the source moves: centres shift by -(vs/c) * r.
  const shiftK = vs / DOPPLER_WAVE_SPEED;
  const wavefronts = Array.from({ length: 8 }, (_, i) => {
    const r = (i + 1) * 11;
    return { r, cx: CX - shiftK * r };
  });
  const arrowLen = vs === 0 ? 0 : 14 + (Math.abs(vs) / 100) * 34;
  const dir = vs > 0 ? 1 : -1;
  const arrowEndX = CX + dir * arrowLen;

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
            {/* Wavefronts */}
            {wavefronts.map((w, i) => (
              <circle
                key={i}
                cx={nf(w.cx)}
                cy={CY}
                r={w.r}
                fill="none"
                stroke={BLUE}
                strokeWidth="1.6"
                strokeOpacity={0.35 + i * 0.05}
              />
            ))}
            {/* Source velocity arrow */}
            {arrowLen > 0 && (
              <>
                <line x1={CX} y1={CY} x2={nf(arrowEndX)} y2={CY} stroke={ORANGE} strokeWidth="2.6" strokeLinecap="round" />
                <polygon
                  points={`${nf(arrowEndX + dir * 4)},${CY} ${nf(arrowEndX - dir * 6)},${CY - 4.5} ${nf(arrowEndX - dir * 6)},${CY + 4.5}`}
                  fill={ORANGE}
                />
              </>
            )}
            {/* Source */}
            <circle cx={CX} cy={CY} r="6" fill={ORANGE} stroke="#fff" strokeWidth="1.5" />
          </g>
          <text x="10" y="18" fontSize="8" fontWeight="700" fill={BLUE}>f₀ = {f0.toFixed(0)} Hz</text>
          <text x={W - 10} y="18" fontSize="8" fontWeight="700" textAnchor="end" fill={ORANGE}>f = {f.toFixed(1)} Hz</text>
          <text x="160" y="178" fontSize="8.5" fontWeight="700" textAnchor="middle" fill="currentColor">
            v_s = {vs} m/s
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.doppler.r.f")} value={`${f.toFixed(1)} Hz`} />
        </div>
      </div>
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
        onReset={() => {
          setF0(DEFAULTS.f0);
          setVs(DEFAULTS.vs);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
