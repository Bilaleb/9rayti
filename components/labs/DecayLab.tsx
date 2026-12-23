"use client";

import { useEffect, useMemo, useState } from "react";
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
import { cn } from "@/lib/utils";

const DEFAULTS = { n0: 500, halfLife: 4, t: 0 };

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

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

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

  const reset = () => {
    setN0(DEFAULTS.n0);
    setHalfLife(DEFAULTS.halfLife);
    setTime(DEFAULTS.t);
  };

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

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500"
          role="img"
          aria-label={t("labs.decay.curve")}
        >
          {[0, 0.5, 1].map((r) => (
            <g key={r}>
              <line
                x1={left}
                x2={W - right}
                y1={yOf(r * n0)}
                y2={yOf(r * n0)}
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="0.6"
              />
              <text x={left - 4} y={yOf(r * n0) + 3} fontSize="7.5" textAnchor="end" fill="currentColor">
                {Math.round(r * n0)}
              </text>
            </g>
          ))}
          {[0, 10, 20, 30, 40].map((v) => (
            <text key={v} x={xOf(v)} y={H - 12} fontSize="7.5" textAnchor="middle" fill="currentColor">
              {v}
            </text>
          ))}
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 26} y={top + 4} fontSize="8" fill="currentColor">N</text>
          <text x={W - right} y={H - 2} fontSize="7.5" textAnchor="end" fill="currentColor">
            t ({unitLabel})
          </text>

          {/* dashed half-life markers */}
          {halfMarks.map((m) => (
            <g key={m.k}>
              <line
                x1={xOf(m.at)}
                x2={xOf(m.at)}
                y1={yOf(decayRemaining(n0, halfLife, m.at))}
                y2={H - bottom}
                stroke="#64748b"
                strokeWidth="0.9"
                strokeDasharray="3 3"
                strokeOpacity="0.8"
              />
              <circle
                cx={xOf(m.at)}
                cy={yOf(decayRemaining(n0, halfLife, m.at))}
                r="2.4"
                fill="#64748b"
              />
              <text
                x={xOf(m.at)}
                y={top + 6}
                fontSize="7.5"
                fontWeight="700"
                textAnchor="middle"
                fill="currentColor"
              >
                {m.k === 1 ? "t½" : `${m.k}t½`}
              </text>
            </g>
          ))}

          {/* curve */}
          <path d={path} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />

          {/* current time marker */}
          <line
            x1={xOf(time)}
            x2={xOf(time)}
            y1={yOf(remaining)}
            y2={H - bottom}
            stroke="#f97316"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <circle cx={xOf(time)} cy={yOf(remaining)} r="3.4" fill="#f97316" stroke="#fff" strokeWidth="1" />
        </svg>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout
            label={t("labs.decay.remaining")}
            value={`${Math.round(remaining)} / ${n0}`}
            accent
          />
          <LabReadout label={t("labs.decay.percent")} value={`${percent.toFixed(1)} %`} />
          <LabReadout
            label={t("labs.decay.lambda")}
            value={`${lambda.toFixed(3)} ${unitLabel === "s" ? "s⁻¹" : `1/${unitLabel}`}`}
          />
          <LabReadout label={t("labs.decay.half")} value={`${halfLife.toFixed(1)} ${unitLabel}`} />
        </div>

        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-900/50">
          <MathText className="text-[13px]">
            {"$N(t) = N_0\\,e^{-\\lambda t}$   avec   $\\lambda = \\dfrac{\\ln 2}{t_{1/2}}$"}
          </MathText>
        </div>
      </div>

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
        <LabSlider
          label={t("labs.decay.time")}
          value={time}
          min={0}
          max={40}
          step={0.5}
          display={`${time.toFixed(1)} ${unitLabel}`}
          onChange={setTime}
        />
        <LabSlider
          label={t("labs.decay.n0")}
          value={n0}
          min={100}
          max={1000}
          step={50}
          display={`${n0}`}
          onChange={setN0}
        />
        <LabSlider
          label={t("labs.decay.half")}
          value={halfLife}
          min={1}
          max={10}
          step={0.5}
          display={`${halfLife.toFixed(1)} ${unitLabel}`}
          onChange={setHalfLife}
        />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.decay.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
