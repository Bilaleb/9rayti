"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isSequencesValidated, seqTerm } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { r: 1.5, n: 10 };
const W = 320;
const H = 190;
const L = 34;
const R = 14;
const T = 16;
const B = 28;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

export default function SequencesLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [r, setR] = useState(DEFAULTS.r);
  const [n, setN] = useState(DEFAULTS.n);
  const un = seqTerm("geom", 1, r, n);
  const valid = isSequencesValidated("geom", r);

  // Geometric sequence: u_0 = 1, u_k = r^k for k = 0..n-1.
  const terms = Array.from({ length: n }, (_, k) => seqTerm("geom", 1, r, k + 1));
  const finiteTerms = terms.map((v) => (Number.isFinite(v) ? v : 0));
  const dataMin = Math.min(0, ...finiteTerms);
  const dataMax = Math.max(0, ...finiteTerms);
  const span = Math.max(1e-6, dataMax - dataMin);
  const yMax = dataMax + span * 0.14;
  const yMin = dataMin - (dataMin < 0 ? span * 0.14 : span * 0.14);
  const plotW = W - L - R;
  const plotH = H - T - B;
  const xOf = (k: number) => L + (n <= 1 ? plotW / 2 : (k / (n - 1)) * plotW);
  const yOf = (v: number) => T + ((yMax - v) / (yMax - yMin)) * plotH;
  const zeroY = yOf(0);

  const points = finiteTerms.map((v, k) => ({ x: xOf(k), y: yOf(v), k }));
  const guide = points.map((p, i) => `${i === 0 ? "M" : "L"} ${nf(p.x)} ${nf(p.y)}`).join(" ");
  const xTicks = n <= 8 ? Array.from({ length: n }, (_, i) => i) : [0, Math.floor((n - 1) / 2), n - 1];
  const yTicks = [dataMin, dataMin + span / 2, dataMax];
  const last = points[points.length - 1];

  const guideRef = useRef<SVGPathElement>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);

  const drawReveal = (reveal: number) => {
    const visible = points.slice(0, Math.max(1, Math.min(n, reveal)));
    guideRef.current?.setAttribute(
      "d",
      visible.map((p, i) => `${i === 0 ? "M" : "L"} ${nf(p.x)} ${nf(p.y)}`).join(" ")
    );
    points.forEach((p, idx) => {
      const el = dotRefs.current[idx];
      if (!el) return;
      const isVisible = idx < reveal;
      el.setAttribute("opacity", isVisible ? "1" : "0.12");
      el.setAttribute("fill", idx === reveal - 1 ? "#10b981" : "#f97316");
      el.setAttribute("r", idx === reveal - 1 ? "4.4" : "3.3");
    });
  };

  const drawFrame = (time: number, dt: number) => {
    if (dt === 0) {
      drawReveal(n);
      return;
    }
    const reveal = 1 + Math.floor((time * 2.2) % n);
    drawReveal(reveal);
  };

  const resetParams = () => {
    setR(DEFAULTS.r);
    setN(DEFAULTS.n);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.sequences.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.sequences.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.sequences.chart")}
        >
          <defs>
            <clipPath id="seq-clip">
              <rect x={L} y={T} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          {xTicks.map((k) => (
            <line key={`gx-${k}`} x1={xOf(k)} x2={xOf(k)} y1={T} y2={H - B} stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.8" />
          ))}
          <g clipPath="url(#seq-clip)">
            {zeroY > T && zeroY < H - B && (
              <line x1={L} x2={W - R} y1={zeroY} y2={zeroY} stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.7" />
            )}
            <path ref={guideRef} d={guide} fill="none" stroke="#3b82f6" strokeWidth="1.6" strokeLinejoin="round" />
            {points.map((p) => (
              <circle
                key={p.k}
                ref={(el) => { dotRefs.current[p.k] = el; }}
                cx={p.x}
                cy={p.y}
                r={p.k === points.length - 1 ? 4.4 : 3.3}
                fill={p.k === points.length - 1 ? "#10b981" : "#f97316"}
              />
            ))}
          </g>
          <line x1={L} x2={W - R} y1={H - B} y2={H - B} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${W - R},${H - B} ${W - R - 7},${H - B - 3.5} ${W - R - 7},${H - B + 3.5}`} fill="currentColor" />
          <line x1={L} x2={L} y1={T} y2={H - B} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${L},${T - 2} ${L - 3.5},${T + 6} ${L + 3.5},${T + 6}`} fill="currentColor" />
          <text x={W - R} y={H - B + 24} fontSize="8" textAnchor="end" fill="currentColor">k</text>
          <text x={L + 6} y={T + 8} fontSize="8" fill="currentColor">u_k</text>
          {xTicks.map((k) => (
            <g key={`tx-${k}`}>
              <line x1={xOf(k)} x2={xOf(k)} y1={H - B - 3} y2={H - B + 3} stroke="currentColor" strokeWidth="0.9" />
              <text x={xOf(k)} y={H - B + 11} fontSize="7.5" textAnchor="middle" fill="currentColor">{k}</text>
            </g>
          ))}
          {yTicks.map((v, i) => (
            <text key={`ty-${i}`} x={L - 5} y={Math.min(H - B - 2, Math.max(T + 6, yOf(v) + 2.5))} fontSize="7.5" textAnchor="end" fill="currentColor">
              {Math.abs(v) < 100 ? v.toFixed(1) : v.toExponential(0)}
            </text>
          ))}
          {last && (
            <text
              x={Math.min(W - 12, Math.max(L + 24, last.x))}
              y={Math.min(H - B - 8, Math.max(T + 10, last.y - 9))}
              fontSize="8"
              fontWeight="700"
              textAnchor={last.x > W - 60 ? "end" : "start"}
              fill="#10b981"
            >
              u_{n - 1} = {Math.abs(un) < 1000 ? un.toFixed(2) : un.toExponential(1)}
            </text>
          )}
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.sequences.r.un")} value={`${un.toFixed(2)}`} />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_sequences" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.sequences.s.q")} value={r} min={-1.5} max={2} step={0.05} display={`${r}`} onChange={setR} />
        <LabSlider label={t("labs.sequences.s.n")} value={n} min={5} max={18} step={1} display={`${n}`} onChange={setN} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.sequences.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
