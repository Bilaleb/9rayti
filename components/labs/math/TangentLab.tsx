"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isTangentValidated, tangentSlope } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";
import { clamp, svgPoint } from "@/lib/svg-drag";

export const DEFAULTS = { x0: 2 };
const W = 320;
const H = 190;
const L = 34;
const R = 14;
const T = 14;
const B = 28;
const X_MIN = -5;
const X_MAX = 17;
const Y_MAX = 238;
const Y_MIN = -52;
const n = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

export default function TangentLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [x0, setX0] = useState(DEFAULTS.x0);
  const fx = x0 * x0;
  const dfx = tangentSlope("x2", x0);
  const valid = isTangentValidated("x2", x0);

  const plotW = W - L - R;
  const plotH = H - T - B;
  const xOf = (x: number) => L + ((x - X_MIN) / (X_MAX - X_MIN)) * plotW;
  const yOf = (y: number) => T + ((Y_MAX - y) / (Y_MAX - Y_MIN)) * plotH;
  const zeroY = yOf(0);
  const zeroX = xOf(0);

  const curve = Array.from({ length: 101 }, (_, i) => {
    const x = X_MIN + ((X_MAX - X_MIN) * i) / 100;
    return `${i === 0 ? "M" : "L"} ${n(xOf(x))} ${n(yOf(x * x))}`;
  }).join(" ");

  const xTicks = [-4, -2, 0, 2, 4, 8, 12, 16];
  const yTicks = [0, Y_MAX / 2];
  const yLabelAnchor = zeroX < 52 ? "start" : "end";
  const yLabelX = zeroX < 52 ? zeroX + 5 : zeroX - 5;

  const tangentRef = useRef<SVGLineElement>(null);
  const pointRef = useRef<SVGCircleElement>(null);
  const pointLabelRef = useRef<SVGTextElement>(null);
  const dropRef = useRef<SVGLineElement>(null);
  const fxSpanRef = useRef<HTMLSpanElement>(null);
  const dfxSpanRef = useRef<HTMLSpanElement>(null);
  const dragRef = useRef<number | null>(null);

  const drawPoint = (xa: number) => {
    const f = xa * xa;
    const df = tangentSlope("x2", xa);
    const px = xOf(xa);
    const py = yOf(f);
    const tanY = (x: number) => f + df * (x - xa);
    tangentRef.current?.setAttribute("x1", xOf(X_MIN).toFixed(2));
    tangentRef.current?.setAttribute("y1", yOf(tanY(X_MIN)).toFixed(2));
    tangentRef.current?.setAttribute("x2", xOf(X_MAX).toFixed(2));
    tangentRef.current?.setAttribute("y2", yOf(tanY(X_MAX)).toFixed(2));
    pointRef.current?.setAttribute("cx", px.toFixed(2));
    pointRef.current?.setAttribute("cy", py.toFixed(2));
    if (dropRef.current) {
      dropRef.current.setAttribute("x1", px.toFixed(2));
      dropRef.current.setAttribute("x2", px.toFixed(2));
      dropRef.current.setAttribute("y1", py.toFixed(2));
      dropRef.current.setAttribute("y2", zeroY.toFixed(2));
    }
    const labelNearRight = px > W - 96;
    const label = pointLabelRef.current;
    if (label) {
      label.setAttribute("x", (labelNearRight ? px - 8 : px + 8).toFixed(2));
      label.setAttribute("y", Math.max(T + 10, py - 9).toFixed(2));
      label.setAttribute("text-anchor", labelNearRight ? "end" : "start");
      label.textContent = `M(${xa.toFixed(1)} ; ${f.toFixed(1)})`;
    }
    if (fxSpanRef.current) fxSpanRef.current.textContent = f.toFixed(2);
    if (dfxSpanRef.current) dfxSpanRef.current.textContent = df.toFixed(2);
  };

  const drawFrame = (time: number, dt: number) => {
    if (dt === 0) {
      drawPoint(x0);
      return;
    }
    const sweep = X_MIN + ((time * 3) % (X_MAX - X_MIN));
    drawPoint(sweep);
  };

  const resetParams = () => {
    setX0(DEFAULTS.x0);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const px = xOf(x0);
  const py = yOf(fx);
  const tanY = (x: number) => fx + dfx * (x - x0);
  const labelNearRight = px > W - 96;
  const labelX = labelNearRight ? px - 8 : px + 8;
  const labelY = Math.max(T + 10, py - 9);

  const pointFromEvent = (e: React.PointerEvent<SVGSVGElement>) => {
    const p = svgPoint(e.currentTarget, e);
    const xa = clamp(Math.round((X_MIN + ((p.x - L) / plotW) * (X_MAX - X_MIN)) * 2) / 2, -5, 15);
    setX0(xa);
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
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.tangent.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.tangent.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr", touchAction: "none" }}
          className="mt-2 h-auto w-full cursor-grab text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.tangent.chart")}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <defs>
            <clipPath id="tangent-clip">
              <rect x={L} y={T} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          {xTicks.map((x) => (
            <line key={`gx-${x}`} x1={xOf(x)} x2={xOf(x)} y1={T} y2={H - B} stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.8" />
          ))}
          {yTicks.map((y, i) => (
            <line key={`gy-${i}`} x1={L} x2={W - R} y1={yOf(y)} y2={yOf(y)} stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.8" />
          ))}
          <g clipPath="url(#tangent-clip)">
            <path d={curve} fill="none" stroke="#3b82f6" strokeWidth="2.4" strokeLinecap="round" />
            <line
              ref={tangentRef}
              x1={xOf(X_MIN)}
              y1={yOf(tanY(X_MIN))}
              x2={xOf(X_MAX)}
              y2={yOf(tanY(X_MAX))}
              stroke="#f97316"
              strokeWidth="2.2"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
          </g>
          <line x1={L} x2={W - R} y1={zeroY} y2={zeroY} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${W - R},${zeroY} ${W - R - 7},${zeroY - 3.5} ${W - R - 7},${zeroY + 3.5}`} fill="currentColor" />
          <line x1={zeroX} x2={zeroX} y1={T} y2={H - B} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${zeroX},${T - 2} ${zeroX - 3.5},${T + 6} ${zeroX + 3.5},${T + 6}`} fill="currentColor" />
          <text x={W - R} y={zeroY + 13} fontSize="8" textAnchor="end" fill="currentColor">x</text>
          <text x={Math.min(W - 14, zeroX + 6)} y={T + 8} fontSize="8" fill="currentColor">y</text>
          {xTicks.map((x) => (
            <g key={`tx-${x}`}>
              <line x1={xOf(x)} x2={xOf(x)} y1={zeroY - 3} y2={zeroY + 3} stroke="currentColor" strokeWidth="0.9" />
              <text x={xOf(x)} y={Math.min(H - 3, zeroY + 14)} fontSize="7.5" textAnchor="middle" fill="currentColor">{x}</text>
            </g>
          ))}
          {yTicks.map((y, i) => (
            <text key={`ty-${i}`} x={yLabelX} y={yOf(y) + 2.5} fontSize="7.5" textAnchor={yLabelAnchor} fill="currentColor">{y.toFixed(0)}</text>
          ))}
          <line ref={dropRef} x1={px} x2={px} y1={py} y2={zeroY} stroke="#10b981" strokeWidth="1" strokeDasharray="3 3" />
          <circle ref={pointRef} cx={px} cy={py} r="6" fill="#10b981" stroke="#fff" strokeWidth="1.4" />
          <text ref={pointLabelRef} x={labelX} y={labelY} fontSize="8.5" fontWeight="700" textAnchor={labelNearRight ? "end" : "start"} fill="#10b981">
            M({x0.toFixed(1)} ; {fx.toFixed(1)})
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.tangent.r.fx")} value={<span ref={fxSpanRef}>{fx.toFixed(2)}</span>} />
          <LabReadout label={t("labs.tangent.r.dfx")} value={<span ref={dfxSpanRef}>{dfx.toFixed(2)}</span>} />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_tangent" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.tangent.s.x0")} value={x0} min={-5} max={15} step={0.5} display={`${x0}`} onChange={setX0} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.tangent.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
