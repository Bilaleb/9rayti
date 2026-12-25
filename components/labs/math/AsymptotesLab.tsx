"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isAsymptotesValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { a: 6, c: 2 };
const W = 320;
const H = 190;
const L = 32;
const R = 12;
const T = 14;
const B = 28;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

export default function AsymptotesLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [a, setA] = useState(DEFAULTS.a);
  const [c, setC] = useState(DEFAULTS.c);
  const ha = a / c;
  const valid = isAsymptotesValidated("rat", a, c);

  // f(x) = a x / (c x + 1): vertical asymptote x = -1/c, horizontal asymptote y = a/c.
  const f = (x: number) => (a * x) / (c * x + 1);
  const va = -1 / c;
  const xMin = -5;
  const xMax = 5;
  const yMax = Math.max(6, ha * 1.7 + 2, ha + 5);
  const yMin = -Math.max(4, ha * 0.55 + 1);
  const plotW = W - L - R;
  const plotH = H - T - B;
  const xOf = (x: number) => L + ((x - xMin) / (xMax - xMin)) * plotW;
  const yOf = (y: number) => T + ((yMax - y) / (yMax - yMin)) * plotH;
  const zeroY = yOf(0);

  const buildBranch = (xa: number, xb: number) => {
    if (!(xb > xa)) return "";
    const pts: string[] = [];
    let pen = false;
    for (let i = 0; i <= 70; i++) {
      const x = xa + ((xb - xa) * i) / 70;
      const y = f(x);
      if (!Number.isFinite(y) || Math.abs(y) > yMax * 2.2) {
        pen = false;
        continue;
      }
      const cy = yOf(Math.max(yMin - 10, Math.min(yMax + 10, y)));
      pts.push(`${pen ? "L" : "M"} ${nf(xOf(x))} ${nf(cy)}`);
      pen = true;
    }
    return pts.join(" ");
  };
  const eps = 0.025;
  const leftBranch = buildBranch(xMin, va - eps);
  const rightBranch = buildBranch(va + eps, xMax);

  const xTicks = [-4, -2, 0, 2, 4];
  const yTicks = [0, ha].filter((v) => v >= yMin && v <= yMax);
  const vaLabelAnchor = xOf(va) > W - 82 ? "end" : "start";
  const vaLabelX = xOf(va) > W - 82 ? xOf(va) - 5 : xOf(va) + 5;

  const dotLeftRef = useRef<SVGCircleElement>(null);
  const dotRightRef = useRef<SVGCircleElement>(null);

  const drawFrame = (time: number, dt: number) => {
    if (dt === 0) {
      const p = 0;
      const lx = xMin + (va - eps - xMin) * p;
      const rx = va + eps + (xMax - (va + eps)) * p;
      dotLeftRef.current?.setAttribute("cx", nf(xOf(lx)));
      dotLeftRef.current?.setAttribute("cy", nf(yOf(Math.max(yMin - 10, Math.min(yMax + 10, f(lx))))));
      dotRightRef.current?.setAttribute("cx", nf(xOf(rx)));
      dotRightRef.current?.setAttribute("cy", nf(yOf(Math.max(yMin - 10, Math.min(yMax + 10, f(rx))))));
      return;
    }
    const p = (time * 0.22) % 1;
    const lx = xMin + (va - eps - xMin) * p;
    const rx = va + eps + (xMax - (va + eps)) * p;
    const ly = Math.max(yMin - 10, Math.min(yMax + 10, f(lx)));
    const ry = Math.max(yMin - 10, Math.min(yMax + 10, f(rx)));
    dotLeftRef.current?.setAttribute("cx", nf(xOf(lx)));
    dotLeftRef.current?.setAttribute("cy", nf(yOf(ly)));
    dotRightRef.current?.setAttribute("cx", nf(xOf(rx)));
    dotRightRef.current?.setAttribute("cy", nf(yOf(ry)));
  };

  const resetParams = () => {
    setA(DEFAULTS.a);
    setC(DEFAULTS.c);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const lx0 = xMin;
  const ly0 = Math.max(yMin - 10, Math.min(yMax + 10, f(lx0)));
  const rx0 = va + eps;
  const ry0 = Math.max(yMin - 10, Math.min(yMax + 10, f(rx0)));

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.asymptotes.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.asymptotes.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.asymptotes.chart")}
        >
          <defs>
            <clipPath id="asym-clip">
              <rect x={L} y={T} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          {xTicks.map((x) => (
            <line key={`gx-${x}`} x1={xOf(x)} x2={xOf(x)} y1={T} y2={H - B} stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.8" />
          ))}
          {yTicks.map((y, i) => (
            <line key={`gy-${i}`} x1={L} x2={W - R} y1={yOf(y)} y2={yOf(y)} stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.8" />
          ))}
          <g clipPath="url(#asym-clip)">
            <line x1={xOf(va)} x2={xOf(va)} y1={T} y2={H - B} stroke="#ef4444" strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={L} x2={W - R} y1={yOf(ha)} y2={yOf(ha)} stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5 4" />
            <path d={leftBranch} fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d={rightBranch} fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            {/* Animated dots approaching the asymptotes */}
            <circle ref={dotLeftRef} cx={nf(xOf(lx0))} cy={nf(yOf(ly0))} r="4" fill="#10b981" stroke="#fff" strokeWidth="1" />
            <circle ref={dotRightRef} cx={nf(xOf(rx0))} cy={nf(yOf(ry0))} r="4" fill="#10b981" stroke="#fff" strokeWidth="1" />
          </g>
          <line x1={L} x2={W - R} y1={zeroY} y2={zeroY} stroke="currentColor" strokeWidth="1" />
          <line x1={xOf(0)} x2={xOf(0)} y1={T} y2={H - B} stroke="currentColor" strokeWidth="1" />
          <text x={W - R} y={zeroY + 13} fontSize="8" textAnchor="end" fill="currentColor">x</text>
          <text x={L + 6} y={T + 9} fontSize="8" fill="currentColor">y</text>
          {xTicks.map((x) => (
            <text key={`tx-${x}`} x={xOf(x)} y={Math.min(H - 3, zeroY + 14)} fontSize="7.5" textAnchor="middle" fill="currentColor">{x}</text>
          ))}
          {yTicks.map((y, i) => (
            <text key={`ty-${i}`} x={xOf(0) > 54 ? xOf(0) - 5 : xOf(0) + 5} y={Math.min(H - B - 2, Math.max(T + 8, yOf(y) + 2.5))} fontSize="7.5" textAnchor={xOf(0) > 54 ? "end" : "start"} fill="currentColor">
              {y.toFixed(1)}
            </text>
          ))}
          <text x={vaLabelX} y={T + 11} fontSize="8" fontWeight="700" textAnchor={vaLabelAnchor} fill="#ef4444">x = {va.toFixed(2)}</text>
          <text x={L + 5} y={Math.max(T + 24, yOf(ha) - 5)} fontSize="8" fontWeight="700" fill="#3b82f6">y = {ha.toFixed(1)}</text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.asymptotes.r.ha")} value={`${ha.toFixed(1)}`} />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_asymptotes" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.asymptotes.s.a")} value={a} min={0} max={10} step={0.5} display={`${a}`} onChange={setA} />
        <LabSlider label={t("labs.asymptotes.s.c")} value={c} min={0.5} max={5} step={0.5} display={`${c}`} onChange={setC} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.asymptotes.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
