"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isBinomialValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { n: 10, p: 0.6 };
const W = 320;
const H = 190;
const L = 34;
const R = 12;
const T = 22;
const B = 28;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

function binomialProbs(n: number, p: number): number[] {
  const out: number[] = [];
  let pr = Math.pow(1 - p, n);
  out.push(pr);
  for (let k = 1; k <= n; k++) {
    pr = pr * ((n - k + 1) / k) * (p / (1 - p));
    out.push(Number.isFinite(pr) && pr > 0 ? pr : 0);
  }
  return out;
}

export default function BinomialLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [n, setN] = useState(DEFAULTS.n);
  const [p, setP] = useState(DEFAULTS.p);
  const E = n * p;
  const valid = isBinomialValidated(n, p);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const probs = binomialProbs(n, p);
  const maxProb = Math.max(...probs, 1e-6);
  const yMax = maxProb * 1.18;
  const mode = Math.min(n, Math.max(0, Math.floor((n + 1) * p)));
  const plotW = W - L - R;
  const plotH = H - T - B;
  const baseY = H - B;
  const slotW = plotW / (n + 1);
  const barW = Math.max(1.6, slotW * 0.68);
  const xOf = (k: number) => L + slotW * (k + 0.5);
  const yOf = (v: number) => T + ((yMax - v) / yMax) * plotH;

  const xTicks = n <= 12 ? Array.from({ length: n + 1 }, (_, k) => k) : [0, Math.round(n / 2), n];
  const modeX = xOf(mode);
  const modeY = Math.max(T + 9, yOf(probs[mode]) - 8);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.binomial.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.binomial.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.binomial.chart")}
        >
          {[0.5, 1].map((f) => (
            <line key={f} x1={L} x2={W - R} y1={yOf(yMax * f)} y2={yOf(yMax * f)} stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.8" />
          ))}
          {probs.map((pr, k) => {
            const y = yOf(pr);
            const h = Math.max(0, baseY - y);
            const isMode = k === mode;
            return (
              <rect
                key={k}
                x={nf(xOf(k) - barW / 2)}
                y={nf(y)}
                width={nf(barW)}
                height={nf(h)}
                fill={isMode ? "#10b981" : "#f97316"}
                fillOpacity={isMode ? 0.85 : 0.55}
                stroke={isMode ? "#10b981" : "#f97316"}
                strokeWidth="0.8"
                rx={Math.min(2, barW / 3)}
              />
            );
          })}
          {/* Highlighted mode */}
          <line x1={modeX} x2={modeX} y1={T - 6} y2={baseY} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <text x={Math.min(W - 20, Math.max(L + 16, modeX))} y={modeY} fontSize="8" fontWeight="800" textAnchor="middle" fill="#10b981">
            mode k = {mode}
          </text>
          {/* Axes */}
          <line x1={L} x2={W - R} y1={baseY} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <line x1={L} x2={L} y1={T} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <text x={L + 6} y={T - 6} fontSize="8" fill="currentColor">P(X = k)</text>
          <text x={W - R} y={baseY + 13} fontSize="8" textAnchor="end" fill="currentColor">k</text>
          {xTicks.map((k) => (
            <g key={k}>
              <line x1={xOf(k)} x2={xOf(k)} y1={baseY - 3} y2={baseY + 3} stroke="currentColor" strokeWidth="0.9" />
              {n <= 12 && (
                <text x={xOf(k)} y={baseY + 13} fontSize="7.5" textAnchor="middle" fill="currentColor">
                  {k}
                </text>
              )}
            </g>
          ))}
          {n > 12 &&
            xTicks.map((k) => (
              <text key={`l-${k}`} x={xOf(k)} y={baseY + 13} fontSize="7.5" textAnchor="middle" fill="currentColor">
                {k}
              </text>
            ))}
          <text x={L - 5} y={yOf(maxProb) + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">
            {maxProb.toFixed(2)}
          </text>
          <text x={L - 5} y={baseY + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">0</text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.binomial.r.e")} value={`${E.toFixed(1)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.binomial.s.n")} value={n} min={1} max={20} step={1} display={`${n}`} onChange={setN} />
        <LabSlider label={t("labs.binomial.s.p")} value={p} min={0.1} max={0.9} step={0.05} display={`${p}`} onChange={setP} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.binomial.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setN(DEFAULTS.n);
          setP(DEFAULTS.p);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
