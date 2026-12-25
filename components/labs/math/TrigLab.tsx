"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isTrigValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";
import { svgPoint } from "@/lib/svg-drag";

export const DEFAULTS = { th: 30 };
const W = 320;
const H = 190;
const CX = 160;
const CY = 95;
const RAD = 64;
const ARC_R = 22;
const AXIS_W = RAD + 16;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");

function arcPath(deg: number): string {
  if (deg >= 359.5) {
    return `M ${CX + ARC_R} ${CY} A ${ARC_R} ${ARC_R} 0 1 1 ${CX - ARC_R} ${CY} A ${ARC_R} ${ARC_R} 0 1 1 ${CX + ARC_R} ${CY}`;
  }
  const rad = (deg * Math.PI) / 180;
  const ex = CX + ARC_R * Math.cos(rad);
  const ey = CY - ARC_R * Math.sin(rad);
  return `M ${nf(CX + ARC_R)} ${nf(CY)} A ${ARC_R} ${ARC_R} 0 ${deg > 180 ? 1 : 0} 0 ${nf(ex)} ${nf(ey)}`;
}

export default function TrigLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [th, setTh] = useState(DEFAULTS.th);
  const rad = (th * Math.PI) / 180;
  const s = Math.sin(rad);
  const c = Math.cos(rad);
  const valid = isTrigValidated(th);

  const px = CX + RAD * c;
  const py = CY - RAD * s;
  const thetaLabelX = CX + 36 * Math.cos(rad / 2);
  const thetaLabelY = CY - 36 * Math.sin(rad / 2) + 3;
  const cosLabelX = (CX + px) / 2;
  const cosLabelY = py < CY ? CY + 15 : CY - 8;
  const sinToRight = px >= CX - 10 || (px < CX - RAD * 0.55 && py > CY);
  const sinLabelX = sinToRight ? px + 7 : px - 7;
  const sinLabelY = Math.abs(py - CY) < 14 ? py - 6 : (CY + py) / 2 + 3;

  const pointRef = useRef<SVGCircleElement>(null);
  const radiusRef = useRef<SVGLineElement>(null);
  const triangleRef = useRef<SVGPolygonElement>(null);
  const cosLineRef = useRef<SVGLineElement>(null);
  const sinLineRef = useRef<SVGLineElement>(null);
  const arcRef = useRef<SVGPathElement>(null);
  const thetaLabelRef = useRef<SVGTextElement>(null);
  const cosLabelRef = useRef<SVGTextElement>(null);
  const sinLabelRef = useRef<SVGTextElement>(null);
  const sinSpanRef = useRef<HTMLSpanElement>(null);
  const cosSpanRef = useRef<HTMLSpanElement>(null);
  const dragRef = useRef<number | null>(null);

  const drawAt = (deg: number) => {
    const r = (deg * Math.PI) / 180;
    const sn = Math.sin(r);
    const cs = Math.cos(r);
    const x = CX + RAD * cs;
    const y = CY - RAD * sn;
    pointRef.current?.setAttribute("cx", nf(x));
    pointRef.current?.setAttribute("cy", nf(y));
    radiusRef.current?.setAttribute("x2", nf(x));
    radiusRef.current?.setAttribute("y2", nf(y));
    triangleRef.current?.setAttribute("points", `${CX},${CY} ${nf(x)},${CY} ${nf(x)},${nf(y)}`);
    cosLineRef.current?.setAttribute("x2", nf(x));
    sinLineRef.current?.setAttribute("x1", nf(x));
    sinLineRef.current?.setAttribute("y2", nf(y));
    arcRef.current?.setAttribute("d", arcPath(deg));
    thetaLabelRef.current?.setAttribute("x", nf(CX + 36 * Math.cos(r / 2)));
    thetaLabelRef.current?.setAttribute("y", nf(CY - 36 * Math.sin(r / 2) + 3));
    const cl = cosLabelRef.current;
    if (cl) {
      cl.setAttribute("x", nf((CX + x) / 2));
      cl.setAttribute("y", nf(Math.min(H - 6, y < CY ? CY + 15 : CY - 8)));
    }
    const toRight = x >= CX - 10 || (x < CX - RAD * 0.55 && y > CY);
    const sl = sinLabelRef.current;
    if (sl) {
      sl.setAttribute("x", nf(toRight ? Math.min(W - 6, x + 7) : Math.max(6, x - 7)));
      sl.setAttribute("y", nf(Math.min(H - 6, Math.max(12, Math.abs(y - CY) < 14 ? y - 6 : (CY + y) / 2 + 3))));
      sl.setAttribute("text-anchor", toRight ? "start" : "end");
    }
    if (sinSpanRef.current) sinSpanRef.current.textContent = sn.toFixed(2);
    if (cosSpanRef.current) cosSpanRef.current.textContent = cs.toFixed(2);
  };

  const drawFrame = (time: number, dt: number) => {
    if (dt === 0) {
      drawAt(th);
      return;
    }
    drawAt((th + time * 55) % 360);
  };

  const resetParams = () => {
    setTh(DEFAULTS.th);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const pointFromEvent = (e: React.PointerEvent<SVGSVGElement>) => {
    const p = svgPoint(e.currentTarget, e);
    let deg = (Math.atan2(CY - p.y, p.x - CX) * 180) / Math.PI;
    deg = ((deg % 360) + 360) % 360;
    setTh(Math.round(deg));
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
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.trig.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.trig.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr", touchAction: "none" }}
          className="mt-2 h-auto w-full cursor-grab text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.trig.chart")}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <defs>
            <clipPath id="trig-clip">
              <rect x="2" y="2" width={W - 4} height={H - 4} />
            </clipPath>
          </defs>
          <g clipPath="url(#trig-clip)">
            <circle cx={CX} cy={CY} r={RAD} fill="#3b82f6" fillOpacity="0.07" stroke="#3b82f6" strokeWidth="1.8" />
            <line x1={CX - AXIS_W} x2={CX + AXIS_W} y1={CY} y2={CY} stroke="currentColor" strokeWidth="1" />
            <polygon points={`${CX + AXIS_W + 4},${CY} ${CX + AXIS_W - 4},${CY - 3.5} ${CX + AXIS_W - 4},${CY + 3.5}`} fill="currentColor" />
            <line x1={CX} x2={CX} y1={CY + AXIS_W} y2={CY - AXIS_W} stroke="currentColor" strokeWidth="1" />
            <polygon points={`${CX},${CY - AXIS_W - 4} ${CX - 3.5},${CY - AXIS_W + 4} ${CX + 3.5},${CY - AXIS_W + 4}`} fill="currentColor" />
            <text x={CX + AXIS_W} y={CY + 13} fontSize="7.5" textAnchor="end" fill="currentColor">cos</text>
            <text x={CX + 6} y={CY - AXIS_W} fontSize="7.5" fill="currentColor">sin</text>
            <text x={CX - 7} y={CY + 12} fontSize="8" textAnchor="end" fill="currentColor">O</text>
            <text x={CX + RAD} y={CY + 12} fontSize="7" textAnchor="middle" fill="#3b82f6">1</text>
            <text x={CX - RAD} y={CY + 12} fontSize="7" textAnchor="middle" fill="#3b82f6">-1</text>
            <text x={CX - 5} y={CY - RAD - 3} fontSize="7" textAnchor="end" fill="#3b82f6">1</text>
            <text x={CX - 5} y={CY + RAD + 7} fontSize="7" textAnchor="end" fill="#3b82f6">-1</text>

            <polygon ref={triangleRef} points={`${CX},${CY} ${nf(px)},${CY} ${nf(px)},${nf(py)}`} fill="#f97316" fillOpacity="0.1" />
            <line ref={cosLineRef} x1={CX} y1={CY} x2={nf(px)} y2={CY} stroke="#3b82f6" strokeWidth="5" strokeLinecap="round" />
            <line ref={sinLineRef} x1={nf(px)} y1={CY} x2={nf(px)} y2={nf(py)} stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
            <line ref={radiusRef} x1={CX} y1={CY} x2={nf(px)} y2={nf(py)} stroke="#f97316" strokeWidth="2.2" strokeLinecap="round" />
            <path ref={arcRef} d={arcPath(th)} fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeLinecap="round" />
            <text ref={thetaLabelRef} x={thetaLabelX} y={thetaLabelY} fontSize="11" fontWeight="800" textAnchor="middle" fill="#f59e0b">θ</text>
            <circle ref={pointRef} cx={nf(px)} cy={nf(py)} r="6" fill="#f97316" stroke="#fff" strokeWidth="1.4" />
          </g>
          <text ref={cosLabelRef} x={cosLabelX} y={Math.min(H - 6, cosLabelY)} fontSize="8.5" fontWeight="700" textAnchor="middle" fill="#3b82f6">
            cos θ
          </text>
          <text
            ref={sinLabelRef}
            x={sinToRight ? Math.min(W - 6, sinLabelX) : Math.max(6, sinLabelX)}
            y={Math.min(H - 6, Math.max(12, sinLabelY))}
            fontSize="8.5"
            fontWeight="700"
            textAnchor={sinToRight ? "start" : "end"}
            fill="#10b981"
          >
            sin θ
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label="sin θ" value={<span ref={sinSpanRef}>{s.toFixed(2)}</span>} />
          <LabReadout label="cos θ" value={<span ref={cosSpanRef}>{c.toFixed(2)}</span>} />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_trig" />
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.trig.s.th")} value={th} min={0} max={360} step={1} display={`${th}°`} onChange={setTh} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.trig.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
