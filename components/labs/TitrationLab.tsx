"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import {
  TITRATION_VB_MAX,
  isTitrationValidated,
  titrationCurve,
  titrationPh,
  titrationVbe,
} from "@/lib/labs";
import MathText from "@/components/MathText";
import { ChallengeCard, LabReadout, LabSlider } from "./LabUi";
import { SimControlsBar } from "./SimControlsBar";
import { LabExplanationAccordion } from "./LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { va: 20, ca: 0.12, cb: 0.1, vb: 0 };

function indicatorColor(ph: number): string {
  const p = Math.min(14, Math.max(0, ph));
  if (p <= 7) {
    const k = p / 7;
    const r = Math.round(250 + (34 - 250) * k);
    const g = Math.round(204 + (197 - 204) * k);
    const b = Math.round(21 + (94 - 21) * k);
    return `rgb(${r},${g},${b})`;
  }
  const k = (p - 7) / 7;
  const r = Math.round(34 + (59 - 34) * k);
  const g = Math.round(197 + (130 - 197) * k);
  const b = Math.round(94 + (246 - 94) * k);
  return `rgb(${r},${g},${b})`;
}

export default function TitrationLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [va, setVa] = useState(DEFAULTS.va);
  const [ca, setCa] = useState(DEFAULTS.ca);
  const [cb, setCb] = useState(DEFAULTS.cb);
  const [vb, setVb] = useState(DEFAULTS.vb);

  const vbe = titrationVbe(ca, va, cb);
  const ph = titrationPh(ca, va, cb, vb);
  const curve = useMemo(() => titrationCurve(ca, va, cb), [ca, va, cb]);
  const inRange = Number.isFinite(vbe) && vbe <= TITRATION_VB_MAX;
  const valid = isTitrationValidated(va, ca, cb, vb);

  // Chart geometry (viewBox 320 × 190)
  const W = 320;
  const H = 190;
  const left = 30;
  const right = 10;
  const top = 12;
  const bottom = 28;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const xOf = (v: number) => left + (Math.min(TITRATION_VB_MAX, Math.max(0, v)) / TITRATION_VB_MAX) * plotW;
  const yOf = (p: number) => top + ((14 - Math.min(14, Math.max(0, p))) / 14) * plotH;
  const path = curve
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xOf(pt.v).toFixed(2)} ${yOf(pt.ph).toFixed(2)}`)
    .join(" ");
  const markerRatio = inRange && vbe > 0 ? Math.min(1, Math.max(0, vb / vbe)) : 0;

  const dropRefs = useRef<(SVGCircleElement | null)[]>([]);
  const meniscusRef = useRef<SVGPathElement>(null);
  const eqGlowRef = useRef<SVGCircleElement>(null);
  const sweepPathRef = useRef<SVGPathElement>(null);
  const sweepDotRef = useRef<SVGCircleElement>(null);

  const resetParams = () => {
    setVa(DEFAULTS.va);
    setCa(DEFAULTS.ca);
    setCb(DEFAULTS.cb);
    setVb(DEFAULTS.vb);
  };

  const drawFrame = (time: number) => {
    // Falling droplets from the burette tip into the beaker.
    for (let i = 0; i < 5; i++) {
      const el = dropRefs.current[i];
      if (!el) continue;
      const p = (time * 1.3 + i / 5) % 1;
      el.setAttribute("cy", (39 + p * 20).toFixed(2));
      el.setAttribute("opacity", p < 0.06 || p > 0.94 ? "0" : "0.9");
    }
    // Swirling meniscus.
    const wave = Math.sin(time * 5) * 1.4;
    meniscusRef.current?.setAttribute(
      "d",
      `M 121 60 Q 140 ${(60 + wave).toFixed(2)} 160 60 T 199 60`
    );
    // Pulsing equivalence halo.
    const glow = eqGlowRef.current;
    if (glow) {
      const p = (time * 1.4) % 1;
      glow.setAttribute("r", (4 + p * 8).toFixed(2));
      glow.setAttribute("stroke-opacity", (0.55 * (1 - p)).toFixed(3));
    }
    // Progressive drawing of the pH curve with a bright tip.
    const progress = (time * 0.22) % 1;
    const count = Math.max(2, Math.floor(progress * (curve.length - 1)) + 1);
    const slice = curve.slice(0, count);
    const partial = slice
      .map((pt, i) => `${i === 0 ? "M" : "L"} ${xOf(pt.v).toFixed(2)} ${yOf(pt.ph).toFixed(2)}`)
      .join(" ");
    sweepPathRef.current?.setAttribute("d", partial);
    const tip = slice[slice.length - 1];
    const dot = sweepDotRef.current;
    if (tip && dot) {
      dot.setAttribute("cx", xOf(tip.v).toFixed(2));
      dot.setAttribute("cy", yOf(tip.ph).toFixed(2));
    }
  };

  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const liquidColor = indicatorColor(ph);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.titration.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.titration.curve")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.titration.sub")}
        </p>

        <svg
          viewBox="0 0 320 92"
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.titration.indicator")}
        >
          {/* Burette */}
          <rect x="149" y="2" width="22" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <rect x="152" y="5" width="16" height="18" fill={liquidColor} fillOpacity="0.55" />
          <path d="M 154 34 L 166 34 L 162 41 L 158 41 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1" />
          {/* Droplets */}
          {Array.from({ length: 5 }, (_, i) => (
            <circle
              key={i}
              ref={(el) => {
                dropRefs.current[i] = el;
              }}
              cx={160 + ((i % 3) - 1) * 1.4}
              cy={40 + i * 4}
              r="1.7"
              fill={liquidColor}
              opacity="0.9"
            />
          ))}
          {/* Beaker */}
          <path d="M 120 48 L 120 82 Q 120 88 126 88 L 194 88 Q 200 88 200 82 L 200 48" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <rect x="121" y="60" width="78" height="27" fill={liquidColor} fillOpacity="0.55" style={{ transition: "fill 300ms ease" }} />
          <path ref={meniscusRef} d="M 121 60 Q 140 60 160 60 T 199 60" fill="none" stroke={liquidColor} strokeWidth="2" />
          <text x="160" y="82" fontSize="8" fontWeight="700" textAnchor="middle" fill="#0f172a">
            pH {ph.toFixed(2)}
          </text>
        </svg>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500"
          role="img"
          aria-label={t("labs.titration.curve")}
        >
          {/* grid */}
          {[0, 7, 14].map((p) => (
            <g key={p}>
              <line
                x1={left}
                x2={W - right}
                y1={yOf(p)}
                y2={yOf(p)}
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="0.6"
              />
              <text x={left - 4} y={yOf(p) + 3} fontSize="8" textAnchor="end" fill="currentColor">
                {p}
              </text>
            </g>
          ))}
          {[0, 5, 10, 15, 20, 25, 30].map((v) => (
            <text key={v} x={xOf(v)} y={H - 17} fontSize="7.5" textAnchor="middle" fill="currentColor">
              {v}
            </text>
          ))}
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 29} y={top + 6} fontSize="8" fill="currentColor">pH</text>
          <text x={W - right} y={H - 4} fontSize="7.5" textAnchor="end" fill="currentColor">V_B (mL)</text>

          {/* equivalence marker */}
          {inRange && (
            <g>
              <line x1={xOf(vbe)} x2={xOf(vbe)} y1={yOf(7)} y2={H - bottom} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
              <line x1={left} x2={xOf(vbe)} y1={yOf(7)} y2={yOf(7)} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
              <circle ref={eqGlowRef} cx={xOf(vbe)} cy={yOf(7)} r="5" fill="none" stroke="#10b981" strokeWidth="2" strokeOpacity="0.5" />
              <circle cx={xOf(vbe)} cy={yOf(7)} r="3.4" fill="#10b981" />
              <text x={Math.min(W - 34, Math.max(left + 6, xOf(vbe) + 4))} y={yOf(7) - 6} fontSize="7.5" fontWeight="700" fill="#10b981">
                E
              </text>
            </g>
          )}

          {/* curve + live drawing sweep */}
          <path d={path} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
          <path ref={sweepPathRef} d="" fill="none" stroke="#fb923c" strokeWidth="2.8" strokeLinecap="round" strokeOpacity="0.85" />
          <circle ref={sweepDotRef} cx={xOf(0)} cy={yOf(ph)} r="2.6" fill="#fbbf24" stroke="#fff" strokeWidth="0.8" />

          {/* current point */}
          <line x1={xOf(vb)} x2={xOf(vb)} y1={yOf(ph)} y2={H - bottom} stroke="#f97316" strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity="0.7" />
          <circle cx={xOf(vb)} cy={yOf(ph)} r="3.2" fill="#f97316" stroke="#fff" strokeWidth="1" />
        </svg>

        {/* BBT color indicator */}
        <div className="mt-1">
          <p className="mb-1 text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
            {t("labs.titration.indicator")}
          </p>
          <div className="relative h-3 w-full rounded-full bg-gradient-to-r from-yellow-400 via-green-500 to-blue-500">
            <span
              className="absolute top-1/2 h-5 w-1.5 -translate-y-1/2 rounded-full bg-navy shadow transition-all duration-300 dark:bg-white"
              style={{ insetInlineStart: `calc(${(markerRatio * 100).toFixed(1)}% - 3px)` }}
            />
          </div>
          <div className="mt-0.5 flex justify-between text-[9.5px] font-bold text-slate-400 dark:text-slate-500">
            <span>{t("labs.titration.yellow")}</span>
            <span>{t("labs.titration.green")}</span>
            <span>{t("labs.titration.blue")}</span>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-2">
          <LabReadout label="pH" value={ph.toFixed(2)} accent />
          <LabReadout label="V_B" value={`${vb.toFixed(1)} mL`} />
          <LabReadout label="V_BE" value={inRange ? `${vbe.toFixed(2)} mL` : "> 30 mL"} />
        </div>
        {!inRange && (
          <p className="mt-1.5 text-[10.5px] font-semibold text-rose-500 dark:text-rose-400">
            {t("labs.titration.outOfRange")}
          </p>
        )}

        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-900/50">
          <p className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
            {t("labs.titration.equivalence")}
          </p>
          <MathText className="text-[13px]">
            {"$V_{BE} = \\dfrac{C_A V_A}{C_B}$   et   $pH + pOH = 14$"}
          </MathText>
        </div>
      </div>

      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_titration" />

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.titration.vb")} value={vb} min={0} max={30} step={0.1} display={`${vb.toFixed(1)} mL`} onChange={setVb} />
        <LabSlider label={t("labs.titration.ca")} value={ca} min={0.05} max={0.2} step={0.01} display={`${ca.toFixed(2)} mol/L`} onChange={setCa} />
        <LabSlider label={t("labs.titration.cb")} value={cb} min={0.05} max={0.2} step={0.01} display={`${cb.toFixed(2)} mol/L`} onChange={setCb} />
        <LabSlider label={t("labs.titration.va")} value={va} min={10} max={25} step={0.5} display={`${va.toFixed(1)} mL`} onChange={setVa} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.titration.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
