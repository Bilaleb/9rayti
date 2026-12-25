"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isDiffractionValidated, diffractionSpotWidth } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { lam: 550, a: 0.2, d: 1 };
const W = 320;
const H = 190;
const L = 28;
const R = 14;
const T = 18;
const B = 46;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const ORANGE = "#f97316";
const GREEN = "#10b981";

export default function DiffractionLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [lam, setLam] = useState(DEFAULTS.lam);
  const [a, setA] = useState(DEFAULTS.a);
  const [d, setD] = useState(DEFAULTS.d);
  const Lval = diffractionSpotWidth(lam, a, d);
  const valid = isDiffractionValidated(lam, a, d);

  // Fraunhofer intensity I(X) = sinc^2(pi a X / (lambda D)); first zeros at +-lambda D / a.
  const lamM = lam * 1e-9;
  const aM = Math.max(1e-6, a * 1e-3);
  const firstZero = (lamM * d) / aM;
  const xSpan = Math.max(1e-9, 3.2 * firstZero);
  const intensity = (xm: number) => {
    const u = (Math.PI * aM * xm) / (lamM * d);
    if (Math.abs(u) < 1e-9) return 1;
    const s = Math.sin(u) / u;
    return s * s;
  };
  const plotW = W - L - R;
  const plotH = H - T - B;
  const baseY = H - B;
  const yMax = 1.08;
  const xOf = (xm: number) => L + ((xm + xSpan) / (2 * xSpan)) * plotW;
  const yOf = (val: number) => baseY - (Math.min(yMax, Math.max(0, val)) / yMax) * plotH;

  const samples = 241;
  const points = Array.from({ length: samples }, (_, i) => {
    const xm = -xSpan + (2 * xSpan * i) / (samples - 1);
    return { x: xOf(xm), y: yOf(intensity(xm)) };
  });
  const curve = points.map((p, i) => `${i === 0 ? "M" : "L"} ${nf(p.x)} ${nf(p.y)}`).join(" ");
  const area = `M ${nf(points[0].x)} ${baseY} ${points.map((p) => `L ${nf(p.x)} ${nf(p.y)}`).join(" ")} L ${nf(points[points.length - 1].x)} ${baseY} Z`;

  const zL = xOf(-firstZero);
  const zR = xOf(firstZero);
  const widthMm = (2 * firstZero * 1000).toFixed(2);
  const lambdaMm = (firstZero * 1000).toFixed(2);

  // Live wavefront geometry
  const gapHalf = 5 + a * 30;
  const midY = 55;
  const inRefs = useRef<(SVGLineElement | null)[]>([]);
  const outRefs = useRef<(SVGPathElement | null)[]>([]);

  const drawFrame = (time: number) => {
    for (let i = 0; i < 6; i++) {
      const line = inRefs.current[i];
      if (line) {
        const p = (time * 0.6 + i / 6) % 1;
        const x = 10 + p * 132;
        line.setAttribute("x1", x.toFixed(2));
        line.setAttribute("x2", x.toFixed(2));
        line.setAttribute("stroke-opacity", (0.35 + 0.5 * Math.sin(Math.PI * p)).toFixed(3));
      }
      const arc = outRefs.current[i];
      if (arc) {
        const r = ((time * 30 + i * 17) % 104) + 2;
        arc.setAttribute("d", `M 150 ${(midY - r).toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 150 ${(midY + r).toFixed(2)}`);
        arc.setAttribute("stroke-opacity", Math.max(0.08, 0.75 * (1 - r / 110)).toFixed(3));
      }
    }
  };

  const resetParams = () => {
    setLam(DEFAULTS.lam);
    setA(DEFAULTS.a);
    setD(DEFAULTS.d);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const time0 = sim.timeRef.current;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.diffraction.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.diffraction.sub")}</p>

        {/* Live wavefronts hitting the slit and diffracting beyond it */}
        <svg
          viewBox="0 0 320 110"
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.diffraction.title")}
        >
          <defs>
            <clipPath id="diffraction-wave-clip">
              <rect x="150" y="0" width="170" height="110" />
            </clipPath>
            <clipPath id="diffraction-in-clip">
              <rect x="0" y="0" width="147" height="110" />
            </clipPath>
          </defs>
          {/* Incoming plane wavefronts */}
          <g clipPath="url(#diffraction-in-clip)">
            {Array.from({ length: 6 }, (_, i) => {
              const p = (time0 * 0.6 + i / 6) % 1;
              const x = 10 + p * 132;
              return (
                <line
                  key={i}
                  ref={(el) => { inRefs.current[i] = el; }}
                  x1={x}
                  x2={x}
                  y1="8"
                  y2="102"
                  stroke="#3b82f6"
                  strokeWidth="1.6"
                  strokeOpacity={0.35 + 0.5 * Math.sin(Math.PI * p)}
                />
              );
            })}
          </g>
          {/* Barrier with adjustable slit */}
          <rect x="147" y="4" width="6" height={Math.max(1, midY - gapHalf - 4)} fill="#475569" />
          <rect x="147" y={midY + gapHalf} width="6" height={Math.max(1, 104 - (midY + gapHalf))} fill="#475569" />
          <text x="140" y="106" fontSize="7.5" fontWeight="700" textAnchor="end" fill="currentColor">a = {a.toFixed(2)} mm</text>
          {/* Diffracted circular wavefronts */}
          <g clipPath="url(#diffraction-wave-clip)">
            {Array.from({ length: 6 }, (_, i) => {
              const r = ((time0 * 30 + i * 17) % 104) + 2;
              return (
                <path
                  key={i}
                  ref={(el) => { outRefs.current[i] = el; }}
                  d={`M 150 ${(midY - r).toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 150 ${(midY + r).toFixed(2)}`}
                  fill="none"
                  stroke={ORANGE}
                  strokeWidth="1.5"
                  strokeOpacity={Math.max(0.08, 0.75 * (1 - r / 110))}
                />
              );
            })}
            <circle cx="150" cy={midY} r="3" fill={GREEN} />
          </g>
        </svg>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.diffraction.chart")}
        >
          <defs>
            <clipPath id="diffraction-clip">
              <rect x={L} y={T} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          <line x1={L} x2={W - R} y1={yOf(0.5)} y2={yOf(0.5)} stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.8" />
          <line x1={zL} x2={zL} y1={T} y2={baseY} stroke={GREEN} strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />
          <line x1={zR} x2={zR} y1={T} y2={baseY} stroke={GREEN} strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />
          <g clipPath="url(#diffraction-clip)">
            <path d={area} fill={ORANGE} fillOpacity="0.24" />
            <path d={curve} fill="none" stroke={ORANGE} strokeWidth="2.2" strokeLinejoin="round" />
          </g>
          <line x1={L} x2={W - R} y1={baseY} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <line x1={W / 2} x2={W / 2} y1={T} y2={baseY} stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" strokeOpacity="0.5" />
          <line x1={L} x2={L} y1={T} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <text x={L + 6} y={T - 4} fontSize="8" fill="currentColor">I / I₀</text>
          <text x={W - R} y={baseY + 13} fontSize="8" textAnchor="end" fill="currentColor">X</text>
          <text x={L - 5} y={yOf(1) + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">1</text>
          <text x={L - 5} y={baseY + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">0</text>
          <text x={W - R} y={T + 8} fontSize="7.5" textAnchor="end" fill="currentColor">λD/a = {lambdaMm} mm</text>
          <line x1={zL} x2={zR} y1={baseY + 12} y2={baseY + 12} stroke={GREEN} strokeWidth="1.8" />
          <line x1={zL} x2={zL} y1={baseY + 7} y2={baseY + 17} stroke={GREEN} strokeWidth="1.8" />
          <line x1={zR} x2={zR} y1={baseY + 7} y2={baseY + 17} stroke={GREEN} strokeWidth="1.8" />
          <text x={W / 2} y={baseY + 27} fontSize="8.5" fontWeight="800" textAnchor="middle" fill={GREEN}>
            L = {widthMm} mm
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.diffraction.r.L")} value={`${(Lval / 1000).toFixed(2)} mm`} />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_diffraction" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.diffraction.s.lam")} value={lam} min={400} max={750} step={5} display={`${lam} nm`} onChange={setLam} />
        <LabSlider label={t("labs.diffraction.s.a")} value={a} min={0.05} max={0.5} step={0.01} display={`${a} mm`} onChange={setA} />
        <LabSlider label={t("labs.diffraction.s.d")} value={d} min={0.5} max={3} step={0.1} display={`${d} m`} onChange={setD} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.diffraction.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
