"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isComplexValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";
import { clamp, svgPoint } from "@/lib/svg-drag";

export const DEFAULTS = { a: 1, b: 0 };
const W = 320;
const H = 190;
const CX = 160;
const CY = 92;
const RAD = 78;
const SPAN = 5.5;
const SCALE = RAD / SPAN;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

export default function ComplexLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [a, setA] = useState(DEFAULTS.a);
  const [b, setB] = useState(DEFAULTS.b);

  const z = Math.hypot(a, b);
  const argDeg = (Math.atan2(b, a) * 180) / Math.PI;
  const valid = isComplexValidated(a, b);

  const xOf = (v: number) => CX + v * SCALE;
  const yOf = (v: number) => CY - v * SCALE;
  const unitR = SCALE;
  const px = xOf(a);
  const py = yOf(b);
  const theta = Math.atan2(b, a);
  const vLen = z * SCALE;
  const arcR = 24;
  const axisMinX = CX - RAD - 8;
  const axisMaxX = CX + RAD + 8;
  const axisTopY = CY - RAD - 8;
  const axisBotY = CY + RAD + 8;
  const hasZ = z > 1e-6 && Number.isFinite(z);
  const arcEndX = CX + arcR * Math.cos(theta);
  const arcEndY = CY - arcR * Math.sin(theta);
  const arcSweep = b >= 0 ? 0 : 1;
  const midTheta = theta / 2;
  const thetaLabelX = CX + 38 * Math.cos(midTheta);
  const thetaLabelY = CY - 38 * Math.sin(midTheta) + 3;
  const ux = hasZ ? (px - CX) / vLen : 0;
  const uy = hasZ ? (py - CY) / vLen : 0;
  const headLen = 9;
  const headHalf = 4;
  const baseX = px - ux * headLen;
  const baseY = py - uy * headLen;
  const labelNearRight = px > W - 84;
  const labelX = labelNearRight ? px - 8 : px + 8;
  const labelY = Math.max(14, Math.min(H - 32, py - 18));

  const pointRef = useRef<SVGCircleElement>(null);
  const labelRef = useRef<SVGTextElement>(null);
  const vectorRef = useRef<SVGLineElement>(null);
  const headRef = useRef<SVGPolygonElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const thetaLabelRef = useRef<SVGTextElement>(null);
  const argSpanRef = useRef<HTMLSpanElement>(null);
  const dragRef = useRef<number | null>(null);

  const drawAt = (av: number, bv: number) => {
    const zv = Math.hypot(av, bv);
    const th = Math.atan2(bv, av);
    const x = xOf(av);
    const y = yOf(bv);
    const has = zv > 1e-6 && Number.isFinite(zv);
    pointRef.current?.setAttribute("cx", nf(x));
    pointRef.current?.setAttribute("cy", nf(y));
    const nearRight = x > W - 84;
    const lbl = labelRef.current;
    if (lbl) {
      lbl.setAttribute("x", (nearRight ? x - 8 : x + 8).toFixed(1));
      lbl.setAttribute("y", Math.max(14, Math.min(H - 32, y - 18)).toFixed(1));
      lbl.setAttribute("text-anchor", nearRight ? "end" : "start");
      lbl.textContent = `M(${av.toFixed(1)} ; ${bv.toFixed(1)})`;
    }
    if (has) {
      const len = zv * SCALE;
      const dx = (x - CX) / len;
      const dy = (y - CY) / len;
      const bx = x - dx * headLen;
      const by = y - dy * headLen;
      vectorRef.current?.setAttribute("x2", nf(x));
      vectorRef.current?.setAttribute("y2", nf(y));
      headRef.current?.setAttribute(
        "points",
        `${nf(x)},${nf(y)} ${nf(bx - dy * headHalf)},${nf(by + dx * headHalf)} ${nf(bx + dy * headHalf)},${nf(by - dx * headHalf)}`
      );
      const aEndX = CX + arcR * Math.cos(th);
      const aEndY = CY - arcR * Math.sin(th);
      const sweep = bv >= 0 ? 0 : 1;
      arcRef.current?.setAttribute("d", `M ${nf(CX + arcR)} ${nf(CY)} A ${arcR} ${arcR} 0 0 ${sweep} ${nf(aEndX)} ${nf(aEndY)}`);
      thetaLabelRef.current?.setAttribute("x", nf(CX + 38 * Math.cos(th / 2)));
      thetaLabelRef.current?.setAttribute("y", nf(CY - 38 * Math.sin(th / 2) + 3));
    }
    if (argSpanRef.current) {
      argSpanRef.current.textContent = `${((Math.atan2(bv, av) * 180) / Math.PI).toFixed(0)}°`;
    }
  };

  const drawFrame = (time: number, dt: number) => {
    if (dt === 0) {
      drawAt(a, b);
      return;
    }
    const radius = z > 1e-6 ? z : 1;
    const base = Math.atan2(b, a);
    const th = base + time * 1.4;
    drawAt(radius * Math.cos(th), radius * Math.sin(th));
  };

  const resetParams = () => {
    setA(DEFAULTS.a);
    setB(DEFAULTS.b);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const pointFromEvent = (e: React.PointerEvent<SVGSVGElement>) => {
    const p = svgPoint(e.currentTarget, e);
    const av = clamp(Math.round(((p.x - CX) / SCALE) * 2) / 2, -5, 5);
    const bv = clamp(Math.round(((CY - p.y) / SCALE) * 2) / 2, -5, 5);
    setA(av);
    setB(bv);
  };
  const startDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    dragRef.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    sim.pause();
    pointFromEvent(e);
  };
  const moveDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragRef.current !== e.pointerId) return;
    pointFromEvent(e);
  };
  const endDrag = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragRef.current === e.pointerId) {
      dragRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.complex.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.complex.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr", touchAction: "none" }}
          className="mt-2 h-auto w-full cursor-grab text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.complex.chart")}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <defs>
            <clipPath id="complex-clip">
              <rect x="2" y="2" width={W - 4} height={H - 4} />
            </clipPath>
          </defs>
          <g clipPath="url(#complex-clip)">
            <circle cx={CX} cy={CY} r={unitR} fill="#3b82f6" fillOpacity="0.08" stroke="#3b82f6" strokeWidth="1.8" />
            <line x1={axisMinX} x2={axisMaxX} y1={CY} y2={CY} stroke="currentColor" strokeWidth="1" />
            <polygon points={`${axisMaxX + 5},${CY} ${axisMaxX - 3},${CY - 3.5} ${axisMaxX - 3},${CY + 3.5}`} fill="currentColor" />
            <line x1={CX} x2={CX} y1={axisBotY} y2={axisTopY} stroke="currentColor" strokeWidth="1" />
            <polygon points={`${CX},${axisTopY - 5} ${CX - 3.5},${axisTopY + 3} ${CX + 3.5},${axisTopY + 3}`} fill="currentColor" />
            <text x={axisMaxX} y={CY + 13} fontSize="8" textAnchor="end" fill="currentColor">Re</text>
            <text x={CX + 6} y={axisTopY + 2} fontSize="8" fill="currentColor">Im</text>
            <text x={CX - 6} y={CY - 4} fontSize="8" textAnchor="end" fill="currentColor">O</text>
            <text x={xOf(1)} y={CY + 12} fontSize="7.5" textAnchor="middle" fill="#3b82f6">1</text>
            <text x={xOf(-1)} y={CY + 12} fontSize="7.5" textAnchor="middle" fill="#3b82f6">-1</text>
            <text x={CX - 5} y={yOf(1) - 3} fontSize="7.5" textAnchor="end" fill="#3b82f6">i</text>
            <text x={CX - 5} y={yOf(-1) + 8} fontSize="7.5" textAnchor="end" fill="#3b82f6">-i</text>
            {hasZ && (
              <>
                <path
                  ref={arcRef}
                  d={`M ${nf(CX + arcR)} ${nf(CY)} A ${arcR} ${arcR} 0 0 ${arcSweep} ${nf(arcEndX)} ${nf(arcEndY)}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <text ref={thetaLabelRef} x={thetaLabelX} y={thetaLabelY} fontSize="11" fontWeight="800" textAnchor="middle" fill="#f59e0b">θ</text>
                <line ref={vectorRef} x1={CX} y1={CY} x2={nf(px)} y2={nf(py)} stroke="#f97316" strokeWidth="2.6" strokeLinecap="round" />
                <polygon
                  ref={headRef}
                  points={`${nf(px)},${nf(py)} ${nf(baseX - uy * headHalf)},${nf(baseY + ux * headHalf)} ${nf(baseX + uy * headHalf)},${nf(baseY - ux * headHalf)}`}
                  fill="#f97316"
                />
              </>
            )}
          </g>
          <circle ref={pointRef} cx={nf(px)} cy={nf(py)} r="6" fill="#10b981" stroke="#fff" strokeWidth="1.4" />
          <text ref={labelRef} x={labelX} y={labelY} fontSize="8.5" fontWeight="700" textAnchor={labelNearRight ? "end" : "start"} fill="#10b981">
            M({a.toFixed(1)} ; {b.toFixed(1)})
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.complex.r.z")} value={`${z.toFixed(2)}`} accent />
          <LabReadout label={t("labs.complex.r.th")} value={<span ref={argSpanRef}>{`${argDeg.toFixed(0)}°`}</span>} />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_complex" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.complex.s.a")} value={a} min={-5} max={5} step={0.5} display={`${a}`} onChange={setA} />
        <LabSlider label={t("labs.complex.s.b")} value={b} min={-5} max={5} step={0.5} display={`${b}`} onChange={setB} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.complex.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
