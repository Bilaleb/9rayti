"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isIntegralValidated, integralExact, integralRiemannSum } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { b: 3, n: 2 };
const W = 320;
const H = 190;
const L = 34;
const R = 14;
const T = 14;
const B = 28;
const B_MAX = 5;
const ANIM_MAX_N = 60;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

export default function IntegralLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [b, setB] = useState(DEFAULTS.b);
  const [n, setN] = useState(DEFAULTS.n);
  const fn = (x: number) => (x * x) / 4;
  const I = integralExact(b, "x2/4");
  const S = integralRiemannSum(b, "x2/4", n);
  const valid = isIntegralValidated(b, "x2/4", n);

  const yMax = Math.max(1, fn(B_MAX) * 1.12);
  const plotW = W - L - R;
  const plotH = H - T - B;
  const xOf = (x: number) => L + (Math.min(B_MAX, Math.max(0, x)) / B_MAX) * plotW;
  const yOf = (y: number) => T + ((yMax - Math.min(yMax, Math.max(0, y))) / yMax) * plotH;
  const baseY = yOf(0);

  const rectAt = (i: number, count: number, bVal: number) => {
    const xa = (i / count) * bVal;
    const xb = ((i + 1) / count) * bVal;
    const hVal = fn((xa + xb) / 2);
    const x = xOf(xa);
    const w = Math.max(0.5, xOf(xb) - x);
    const y = yOf(hVal);
    return { x, y, w, h: baseY - y };
  };
  const rects = Array.from({ length: n }, (_, i) => rectAt(i, n, b));
  const curve = Array.from({ length: 61 }, (_, i) => {
    const x = (b * i) / 60;
    return `${i === 0 ? "M" : "L"} ${nf(xOf(x))} ${nf(yOf(fn(x)))}`;
  }).join(" ");

  const xTicks = [0, 1, 2, 3, 4, 5];
  const yTicks = [0, 2, 4, 6];
  const bLabelX = Math.min(W - 24, Math.max(L + 10, xOf(b)));

  const rectRefs = useRef<(SVGRectElement | null)[]>([]);
  const snRef = useRef<HTMLSpanElement>(null);

  const drawAt = (count: number) => {
    for (let i = 0; i < ANIM_MAX_N; i++) {
      const el = rectRefs.current[i];
      if (!el) continue;
      if (i < count) {
        const r = rectAt(i, count, b);
        el.setAttribute("x", nf(r.x));
        el.setAttribute("y", nf(r.y));
        el.setAttribute("width", nf(r.w));
        el.setAttribute("height", Math.max(0, r.h).toFixed(2));
        el.removeAttribute("display");
      } else {
        el.setAttribute("display", "none");
      }
    }
    if (snRef.current) snRef.current.textContent = integralRiemannSum(b, "x2/4", count).toFixed(2);
  };

  const drawFrame = (time: number, dt: number) => {
    if (dt === 0) {
      drawAt(n);
      return;
    }
    const progress = (time * 0.22) % 1;
    const vn = Math.min(ANIM_MAX_N, 2 + Math.floor(progress * (ANIM_MAX_N - 1)));
    drawAt(vn);
  };

  const resetParams = () => {
    setB(DEFAULTS.b);
    setN(DEFAULTS.n);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.integral.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.integral.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.integral.chart")}
        >
          <defs>
            <clipPath id="integral-clip">
              <rect x={L} y={T} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          {xTicks.map((x) => (
            <line key={`gx-${x}`} x1={xOf(x)} x2={xOf(x)} y1={T} y2={baseY} stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.8" />
          ))}
          {yTicks.filter((y) => y <= yMax).map((y) => (
            <line key={`gy-${y}`} x1={L} x2={W - R} y1={yOf(y)} y2={yOf(y)} stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.8" />
          ))}
          <g clipPath="url(#integral-clip)">
            {/* Up to 60 rectangles so Play can animate n from 2 to 60 without React renders */}
            {Array.from({ length: ANIM_MAX_N }, (_, i) => {
              const r = i < n ? rects[i] : null;
              return (
                <rect
                  key={i}
                  ref={(el) => { rectRefs.current[i] = el; }}
                  x={r ? r.x : L}
                  y={r ? r.y : baseY}
                  width={r ? r.w : 0}
                  height={r ? Math.max(0, r.h) : 0}
                  fill="#f97316"
                  fillOpacity="0.34"
                  stroke="#f97316"
                  strokeWidth="0.5"
                  display={r ? undefined : "none"}
                />
              );
            })}
            <path d={curve} fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
            <line x1={xOf(b)} x2={xOf(b)} y1={T} y2={baseY} stroke="#3b82f6" strokeWidth="1.2" strokeDasharray="4 3" strokeOpacity="0.8" />
          </g>
          <line x1={L} x2={W - R} y1={baseY} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${W - R},${baseY} ${W - R - 7},${baseY - 3.5} ${W - R - 7},${baseY + 3.5}`} fill="currentColor" />
          <line x1={L} x2={L} y1={T} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${L},${T - 2} ${L - 3.5},${T + 6} ${L + 3.5},${T + 6}`} fill="currentColor" />
          <text x={W - R} y={T + 10} fontSize="8" textAnchor="end" fill="currentColor">x</text>
          <text x={L + 6} y={T + 8} fontSize="8" fill="currentColor">y</text>
          {xTicks.map((x) => (
            <g key={`tx-${x}`}>
              <line x1={xOf(x)} x2={xOf(x)} y1={baseY - 3} y2={baseY + 3} stroke="currentColor" strokeWidth="0.9" />
              <text x={xOf(x)} y={baseY + 11} fontSize="7.5" textAnchor="middle" fill="currentColor">{x}</text>
            </g>
          ))}
          {yTicks.filter((y) => y <= yMax).map((y) => (
            <text key={`ty-${y}`} x={L - 5} y={yOf(y) + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">{y}</text>
          ))}
          <text x={bLabelX} y={baseY + 24} fontSize="8" fontWeight="700" textAnchor="middle" fill="#3b82f6">b = {b.toFixed(1)}</text>
          <text x={L + 8} y={T + 30} fontSize="8" fontWeight="700" fill="#3b82f6">C_f : x²/4</text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.integral.r.sn")} value={<span ref={snRef}>{S.toFixed(2)}</span>} />
          <LabReadout label={t("labs.integral.r.i")} value={`${I.toFixed(2)}`} />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_integral" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.integral.s.b")} value={b} min={1} max={5} step={0.5} display={`${b}`} onChange={setB} />
        <LabSlider label={t("labs.integral.s.n")} value={n} min={2} max={40} step={1} display={`${n}`} onChange={setN} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.integral.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
