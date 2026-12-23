"use client";

import { useEffect, useMemo, useState } from "react";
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
import { cn } from "@/lib/utils";

const DEFAULTS = { n: 1, v: 100, kind: "acid" as SolutionKind };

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

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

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

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500"
          role="img"
          aria-label={t("labs.solutionph.chart")}
        >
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
          {[100, 325, 550, 775, 1000].map((vol) => (
            <text key={vol} x={xOf(vol)} y={H - 12} fontSize="7.5" textAnchor="middle" fill="currentColor">
              {vol}
            </text>
          ))}
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 22} y={top + 6} fontSize="8" fill="currentColor">pH</text>
          <text x={W - right} y={H - 2} fontSize="7.5" textAnchor="end" fill="currentColor">
            V (mL)
          </text>

          {/* pH target line */}
          <line
            x1={left}
            x2={W - right}
            y1={yOf(SOLUTION_PH_TARGET)}
            y2={yOf(SOLUTION_PH_TARGET)}
            stroke="#10b981"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <text x={W - right - 2} y={yOf(SOLUTION_PH_TARGET) - 4} fontSize="7.5" fontWeight="700" textAnchor="end" fill="#10b981">
            pH {SOLUTION_PH_TARGET}
          </text>

          {/* curve */}
          <path d={pathD} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />

          {/* current point */}
          <line
            x1={xOf(v)}
            x2={xOf(v)}
            y1={yOf(ph)}
            y2={H - bottom}
            stroke="#f97316"
            strokeWidth="0.8"
            strokeDasharray="2 2"
            strokeOpacity="0.7"
          />
          <circle cx={xOf(v)} cy={yOf(ph)} r="3.4" fill="#f97316" stroke="#fff" strokeWidth="1" />
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.solutionph.ph")} value={ph.toFixed(2)} accent />
          <LabReadout
            label={t("labs.solutionph.c")}
            value={`${concentration.toFixed(4)} mol/L`}
          />
        </div>

        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-900/50">
          <MathText className="text-[13px]">
            {kind === "acid"
              ? "$pH = -\\log C$   et   $C = \\dfrac{n}{V}$"
              : "$pH = 14 + \\log C$   et   $C = \\dfrac{n}{V}$"}
          </MathText>
        </div>
      </div>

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
        <LabSlider
          label={t("labs.solutionph.n")}
          value={n}
          min={0.1}
          max={5}
          step={0.1}
          display={`${n.toFixed(1)} mmol`}
          onChange={setN}
        />
        <LabSlider
          label={t("labs.solutionph.v")}
          value={v}
          min={SOLUTION_V_MIN}
          max={SOLUTION_V_MAX}
          step={10}
          display={`${v.toFixed(0)} mL`}
          onChange={setV}
        />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.solutionph.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setN(DEFAULTS.n);
          setV(DEFAULTS.v);
          setKind(DEFAULTS.kind);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
