"use client";

import { useEffect, useMemo, useState } from "react";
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

const DEFAULTS = { va: 20, ca: 0.12, cb: 0.1, vb: 0 };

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

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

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
          viewBox={`0 0 ${W} ${H}`}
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
            <text key={v} x={xOf(v)} y={H - 12} fontSize="7.5" textAnchor="middle" fill="currentColor">
              {v}
            </text>
          ))}
          <line x1={left} x2={left} y1={top} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <line x1={left} x2={W - right} y1={H - bottom} y2={H - bottom} stroke="currentColor" strokeWidth="0.9" />
          <text x={left - 22} y={top + 6} fontSize="8" fill="currentColor">pH</text>
          <text x={W - right} y={H - 2} fontSize="7.5" textAnchor="end" fill="currentColor">V_B (mL)</text>

          {/* equivalence marker */}
          {inRange && (
            <g>
              <line
                x1={xOf(vbe)}
                x2={xOf(vbe)}
                y1={yOf(7)}
                y2={H - bottom}
                stroke="#10b981"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <line
                x1={left}
                x2={xOf(vbe)}
                y1={yOf(7)}
                y2={yOf(7)}
                stroke="#10b981"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle cx={xOf(vbe)} cy={yOf(7)} r="3.4" fill="#10b981" />
              <text
                x={Math.min(W - 34, Math.max(left + 6, xOf(vbe) + 4))}
                y={yOf(7) - 6}
                fontSize="7.5"
                fontWeight="700"
                fill="#10b981"
              >
                E
              </text>
            </g>
          )}

          {/* curve */}
          <path d={path} fill="none" stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />

          {/* current point */}
          <line
            x1={xOf(vb)}
            x2={xOf(vb)}
            y1={yOf(ph)}
            y2={H - bottom}
            stroke="#f97316"
            strokeWidth="0.8"
            strokeDasharray="2 2"
            strokeOpacity="0.7"
          />
          <circle cx={xOf(vb)} cy={yOf(ph)} r="3.2" fill="#f97316" stroke="#fff" strokeWidth="1" />
        </svg>

        {/* BBT color indicator */}
        <div className="mt-1">
          <p className="mb-1 text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
            {t("labs.titration.indicator")}
          </p>
          <div className="relative h-3 w-full rounded-full bg-gradient-to-r from-yellow-400 via-green-500 to-blue-500">
            <span
              className="absolute top-1/2 h-5 w-1.5 -translate-y-1/2 rounded-full bg-navy shadow dark:bg-white"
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
          <LabReadout
            label="V_BE"
            value={inRange ? `${vbe.toFixed(2)} mL` : "> 30 mL"}
          />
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

      <div className="card space-y-2 p-3.5">
        <LabSlider
          label={t("labs.titration.vb")}
          value={vb}
          min={0}
          max={30}
          step={0.1}
          display={`${vb.toFixed(1)} mL`}
          onChange={setVb}
        />
        <LabSlider
          label={t("labs.titration.ca")}
          value={ca}
          min={0.05}
          max={0.2}
          step={0.01}
          display={`${ca.toFixed(2)} mol/L`}
          onChange={setCa}
        />
        <LabSlider
          label={t("labs.titration.cb")}
          value={cb}
          min={0.05}
          max={0.2}
          step={0.01}
          display={`${cb.toFixed(2)} mol/L`}
          onChange={setCb}
        />
        <LabSlider
          label={t("labs.titration.va")}
          value={va}
          min={10}
          max={25}
          step={0.5}
          display={`${va.toFixed(1)} mL`}
          onChange={setVa}
        />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.titration.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setVa(DEFAULTS.va);
          setCa(DEFAULTS.ca);
          setCb(DEFAULTS.cb);
          setVb(DEFAULTS.vb);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
