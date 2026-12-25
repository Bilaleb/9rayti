"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import {
  SOLUTION_PH_TARGET,
  SOLUTION_V_MAX,
  SOLUTION_V_MIN,
  isSolutionPhValidated,
  solutionConcentration,
  solutionPh,
  solutionPhCurve,
  type SolutionKind,
} from "@/lib/labs";
import MathText from "@/components/MathText";
import { ChallengeCard, LabReadout, LabSlider } from "./LabUi";
import { SimControlsBar } from "./SimControlsBar";
import { LabExplanationAccordion } from "./LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";
import { clamp } from "@/lib/svg-drag";
import { cn } from "@/lib/utils";

export const DEFAULTS = { n: 1, v: 100, kind: "acid" as SolutionKind };

function liquidColor(ph: number): string {
  const p = clamp(ph, 0, 14);
  if (p <= 7) {
    const k = p / 7;
    return `rgb(${Math.round(239 + (34 - 239) * k)},${Math.round(68 + (197 - 68) * k)},${Math.round(68 + (94 - 68) * k)})`;
  }
  const k = (p - 7) / 7;
  return `rgb(${Math.round(34 + (59 - 34) * k)},${Math.round(197 + (130 - 197) * k)},${Math.round(94 + (246 - 94) * k)})`;
}

const ION_COUNT = 12;
const IONS = Array.from({ length: ION_COUNT }, (_, i) => ({
  h3o: i % 2 === 0,
  rank: Math.floor(i / 2) / (ION_COUNT / 2),
  x: 58 + (i % 6) * 41,
  y: 48 + Math.floor(i / 6) * 22,
  phase: i * 0.9,
}));

export default function SolutionPhLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [n, setN] = useState(DEFAULTS.n);
  const [v, setV] = useState(DEFAULTS.v);
  const [kind, setKind] = useState<SolutionKind>(DEFAULTS.kind);

  const concentration = solutionConcentration(n, v);
  const ph = solutionPh(n, v, kind);
  const valid = isSolutionPhValidated(n, v, kind);
  const curve = useMemo(() => solutionPhCurve(n, kind), [n, kind]);

  // Chart pH = f(V) (viewBox 320 × 190).
  const W = 320;
  const H = 190;
  const left = 32;
  const right = 12;
  const top = 14;
  const bottom = 28;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const xOf = (vol: number) =>
    left + ((Math.min(SOLUTION_V_MAX, Math.max(SOLUTION_V_MIN, vol)) - SOLUTION_V_MIN) / (SOLUTION_V_MAX - SOLUTION_V_MIN)) * plotW;
  const yOf = (p: number) => top + ((14 - Math.min(14, Math.max(0, p))) / 14) * plotH;
  const pathD = curve
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xOf(pt.v).toFixed(2)} ${yOf(pt.ph).toFixed(2)}`)
    .join(" ");

  const ionRefs = useRef<(SVGGElement | null)[]>([]);
  const h3oFraction = clamp(0.5 + (7 - ph) / 10, 0.08, 0.92);

  const drawFrame = (time: number) => {
    IONS.forEach((ion, i) => {
      const g = ionRefs.current[i];
      if (!g) return;
      const x = clamp(ion.x + Math.sin(time * 0.9 + ion.phase) * 9, 48, 272);
      const y = clamp(ion.y + Math.cos(time * 1.2 + ion.phase * 1.3) * 3, 40, 74);
      g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const visible = ion.h3o
        ? ion.rank < h3oFraction
        : ion.rank < 1 - h3oFraction;
      g.setAttribute("opacity", visible ? "1" : "0.08");
    });
  };

  const resetParams = () => {
    setN(DEFAULTS.n);
    setV(DEFAULTS.v);
    setKind(DEFAULTS.kind);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const time0 = sim.timeRef.current;
  const fill = liquidColor(ph);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.solutionph.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.solutionph.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.solutionph.sub")}
        </p>

        {/* Beaker with floating H3O+ / OH- ions */}
        <svg
          viewBox="0 0 320 96"
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.solutionph.ph")}
        >
          <defs>
            <clipPath id="beaker-clip">
              <rect x="42" y="32" width="236" height="50" rx="4" />
            </clipPath>
          </defs>
          <path d="M 40 14 L 40 80 Q 40 90 50 90 L 270 90 Q 280 90 280 80 L 280 14" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <rect x="42" y="32" width="236" height="50" rx="4" fill={fill} fillOpacity="0.32" style={{ transition: "fill 300ms ease" }} />
          <line x1="42" x2="278" y1="32" y2="32" stroke={fill} strokeWidth="1.5" style={{ transition: "stroke 300ms ease" }} />
          <g clipPath="url(#beaker-clip)">
            {IONS.map((ion, i) => {
              const x = clamp(ion.x + Math.sin(time0 * 0.9 + ion.phase) * 9, 48, 272);
              const y = clamp(ion.y + Math.cos(time0 * 1.2 + ion.phase * 1.3) * 3, 40, 74);
              return (
                <g
                  key={i}
                  ref={(el) => { ionRefs.current[i] = el; }}
                  transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}
                  opacity={ion.h3o ? (ion.rank < h3oFraction ? 1 : 0.08) : ion.rank < 1 - h3oFraction ? 1 : 0.08}
                >
                  <circle cx="0" cy="0" r="8" fill={ion.h3o ? "#f97316" : "#3b82f6"} fillOpacity="0.18" stroke={ion.h3o ? "#f97316" : "#3b82f6"} strokeWidth="1" />
                  <text x="0" y="2.4" fontSize="6.4" fontWeight="800" textAnchor="middle" fill={ion.h3o ? "#ea580c" : "#2563eb"}>
                    {ion.h3o ? "H₃O⁺" : "OH⁻"}
                  </text>
                </g>
              );
            })}
          </g>
          <text x="160" y="88" fontSize="8" fontWeight="700" textAnchor="middle" fill="currentColor">
            pH {ph.toFixed(2)}
          </text>
        </svg>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500"
          role="img"
          aria-label={t("labs.solutionph.chart")}
        >
          {[0, 7, 14].map((p) => (
            <g key={p}>
              <line x1={left} x2={W - right} y1={yOf(p)} y2={yOf(p)} stroke="currentColor" strokeOpacity="0.25" strokeWidth="0.6" />
              <text x={left - 4} y={yOf(p) + 1} fontSize="8" textAnchor="end" fill="currentColor">{p}</text>
            </g>
          ))}
          {[100, 325, 550, 775, 1000].map((vol) => (
            <text key={vol} x={xOf(vol)} y={H - 17} fontSize="7.5" textAnchor={vol === 100 ? "start" : vol === 1000 ? "end" : "middle"} fill="currentColor">{vol}</text>
          ))}
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 29} y={top + 6} fontSize="8" fill="currentColor">pH</text>
          <text x={W - right} y={H - 4} fontSize="7.5" textAnchor="end" fill="currentColor">V (mL)</text>

          <line x1={left} x2={W - right} y1={yOf(SOLUTION_PH_TARGET)} y2={yOf(SOLUTION_PH_TARGET)} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <text x={W - right - 2} y={yOf(SOLUTION_PH_TARGET) - 4} fontSize="7.5" fontWeight="700" textAnchor="end" fill="#10b981">pH {SOLUTION_PH_TARGET}</text>

          <path d={pathD} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />

          <line x1={xOf(v)} x2={xOf(v)} y1={yOf(ph)} y2={H - bottom} stroke="#f97316" strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity="0.7" />
          <circle cx={xOf(v)} cy={yOf(ph)} r="3.4" fill="#f97316" stroke="#fff" strokeWidth="1" />
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.solutionph.ph")} value={ph.toFixed(2)} accent />
          <LabReadout label={t("labs.solutionph.c")} value={`${concentration.toFixed(4)} mol/L`} />
        </div>

        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-900/50">
          <MathText className="text-[13px]">
            {kind === "acid" ? "$pH = -\\log C$   et   $C = \\dfrac{n}{V}$" : "$pH = 14 + \\log C$   et   $C = \\dfrac{n}{V}$"}
          </MathText>
        </div>
      </div>

      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_solution_ph" />

      <div className="card space-y-2 p-3.5">
        <div>
          <p className="mb-1 text-[11.5px] font-bold text-navy dark:text-slate-100">
            {t("labs.solutionph.nature")}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(["acid", "base"] as SolutionKind[]).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kind === k}
                onClick={() => setKind(k)}
                className={cn(
                  "min-h-[44px] rounded-xl border px-3 text-xs font-bold transition",
                  kind === k
                    ? "border-orange bg-orange-soft text-navy dark:bg-orange-950/40 dark:text-slate-100"
                    : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                )}
              >
                {k === "acid" ? t("labs.solutionph.acid") : t("labs.solutionph.base")}
              </button>
            ))}
          </div>
        </div>
        <LabSlider label={t("labs.solutionph.n")} value={n} min={0.1} max={5} step={0.1} display={`${n.toFixed(1)} mmol`} onChange={setN} />
        <LabSlider label={t("labs.solutionph.v")} value={v} min={SOLUTION_V_MIN} max={SOLUTION_V_MAX} step={10} display={`${v.toFixed(0)} mL`} onChange={setV} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.solutionph.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
