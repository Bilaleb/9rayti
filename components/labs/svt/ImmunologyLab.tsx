"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isImmunologyValidated, type ImmunologyModeId } from "@/lib/labs";
import { ChallengeCard, LabPills, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { mode: "primary" as ImmunologyModeId, t: 10 };
const W = 320;
const H = 190;
const L = 34;
const R = 12;
const T = 18;
const B = 30;
const DAYS = 35;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const ORANGE = "#f97316";
const GREEN = "#10b981";

// Rise-and-decay antibody curve: 0 before `start`, peak at `peak`, amplitude `amp`.
function response(day: number, start: number, peak: number, amp: number): number {
  if (day <= start) return 0;
  const u = (day - start) / (peak - start);
  if (!Number.isFinite(u) || u <= 0) return 0;
  return amp * u * Math.exp(1 - u);
}
const primary = (day: number) => response(day, 0, 7, 0.32);
const secondary = (day: number) => response(day, 17, 25, 1.0);

export default function ImmunologyLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [mode, setMode] = useState<ImmunologyModeId>(DEFAULTS.mode);
  const [time, setTime] = useState(DEFAULTS.t);
  const phase = t(mode === "primary" ? "labs.immunology.c.i1" : "labs.immunology.c.i2");
  const valid = isImmunologyValidated(mode, time);

  const yMax = 1.1;
  const plotW = W - L - R;
  const plotH = H - T - B;
  const xOf = (d: number) => L + (d / DAYS) * plotW;
  const yOf = (v: number) => T + ((yMax - Math.min(yMax, Math.max(0, v))) / yMax) * plotH;
  const baseY = H - B;

  const pathOf = (fn: (d: number) => number) =>
    Array.from({ length: 141 }, (_, i) => {
      const day = (DAYS * i) / 140;
      return `${i === 0 ? "M" : "L"} ${nf(xOf(day))} ${nf(yOf(fn(day)))}`;
    }).join(" ");
  const primaryPath = pathOf(primary);
  const secondaryPath = pathOf(secondary);

  const isPrimary = mode === "primary";
  const activeFn = isPrimary ? primary : secondary;
  const activeColor = isPrimary ? ORANGE : GREEN;
  const markerX = xOf(time);
  const markerY = yOf(activeFn(time));
  const markerNearRight = markerX > W - 58;
  const markerLabelX = markerNearRight ? markerX - 5 : markerX + 5;
  const xTicks = [0, 7, 14, 21, 28, 35];

  const markerLineRef = useRef<SVGLineElement>(null);
  const markerDotRef = useRef<SVGCircleElement>(null);
  const markerGlowRef = useRef<SVGCircleElement>(null);
  const highlightRef = useRef<SVGRectElement>(null);
  const dayLabelRef = useRef<SVGTextElement>(null);

  const drawFrame = (tt: number, dt: number) => {
    const day = dt === 0 ? time : (tt * 6) % DAYS;
    const x = xOf(day);
    const y = yOf(activeFn(day));
    markerLineRef.current?.setAttribute("x1", x.toFixed(2));
    markerLineRef.current?.setAttribute("x2", x.toFixed(2));
    markerDotRef.current?.setAttribute("cx", x.toFixed(2));
    markerDotRef.current?.setAttribute("cy", y.toFixed(2));
    if (markerGlowRef.current) {
      const pulse = (tt * 1.3) % 1;
      markerGlowRef.current.setAttribute("cx", x.toFixed(2));
      markerGlowRef.current.setAttribute("cy", y.toFixed(2));
      markerGlowRef.current.setAttribute("r", (6 + pulse * 10).toFixed(2));
      markerGlowRef.current.setAttribute("stroke-opacity", (0.5 * (1 - pulse)).toFixed(3));
    }
    if (highlightRef.current) {
      highlightRef.current.setAttribute("x", Math.max(L, x - 9).toFixed(2));
      highlightRef.current.setAttribute("width", Math.min(18, x + 18 - Math.max(L, x - 9)).toFixed(2));
    }
    const nearRight = x > W - 58;
    const dl = dayLabelRef.current;
    if (dl) {
      dl.setAttribute("x", (nearRight ? x - 5 : x + 5).toFixed(2));
      dl.setAttribute("text-anchor", nearRight ? "end" : "start");
      dl.textContent = `J${Math.round(day)}`;
    }
  };

  const resetParams = () => {
    setMode(DEFAULTS.mode);
    setTime(DEFAULTS.t);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const day0 = sim.isPlaying ? (sim.timeRef.current * 6) % DAYS : time;
  const mx0 = xOf(day0);
  const my0 = yOf(activeFn(day0));
  const nearRight0 = mx0 > W - 58;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.immunology.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.immunology.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.immunology.chart")}
        >
          <defs>
            <clipPath id="immuno-clip">
              <rect x={L} y={T} width={plotW} height={plotH} />
            </clipPath>
          </defs>
          {[0.5, 1].map((f) => (
            <line key={f} x1={L} x2={W - R} y1={yOf(yMax * f)} y2={yOf(yMax * f)} stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.8" />
          ))}
          <g clipPath="url(#immuno-clip)">
            {/* Moving phase highlight band behind the active curve */}
            <rect ref={highlightRef} x={Math.max(L, mx0 - 9)} y={T} width={18} height={plotH} fill={activeColor} fillOpacity="0.1" />
            <path d={primaryPath} fill="none" stroke={ORANGE} strokeWidth={isPrimary ? 2.8 : 1.7} strokeOpacity={isPrimary ? 1 : 0.6} strokeLinecap="round" />
            <path d={secondaryPath} fill="none" stroke={GREEN} strokeWidth={!isPrimary ? 2.8 : 1.7} strokeOpacity={!isPrimary ? 1 : 0.6} strokeLinecap="round" />
            <line x1={xOf(0)} x2={xOf(0)} y1={T} y2={baseY} stroke={ORANGE} strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />
            <line x1={xOf(17)} x2={xOf(17)} y1={T} y2={baseY} stroke={GREEN} strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.7" />
            <line ref={markerLineRef} x1={mx0} x2={mx0} y1={T} y2={baseY} stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 3" />
            <circle ref={markerGlowRef} cx={mx0} cy={my0} r="7" fill="none" stroke={activeColor} strokeWidth="2" strokeOpacity="0.4" />
            <circle ref={markerDotRef} cx={mx0} cy={my0} r="4.8" fill={activeColor} stroke="#fff" strokeWidth="1.2" />
          </g>
          <circle cx={xOf(0)} cy={T + 1} r="7.5" fill={ORANGE} />
          <text x={xOf(0)} y={T + 4.5} fontSize="8.5" fontWeight="800" textAnchor="middle" fill="#fff">1</text>
          <circle cx={xOf(17)} cy={T + 1} r="7.5" fill={GREEN} />
          <text x={xOf(17)} y={T + 4.5} fontSize="8.5" fontWeight="800" textAnchor="middle" fill="#fff">2</text>
          <line x1={L + 6} x2={L + 18} y1={T + 22} y2={T + 22} stroke={ORANGE} strokeWidth="2.4" />
          <text x={L + 22} y={T + 25} fontSize="8" fontWeight="700" fill={ORANGE}>{t("labs.immunology.l1")}</text>
          <line x1={L + 6} x2={L + 18} y1={T + 40} y2={T + 40} stroke={GREEN} strokeWidth="2.4" />
          <text x={L + 22} y={T + 40} fontSize="8" fontWeight="700" fill={GREEN}>{t("labs.immunology.l2")}</text>
          <line x1={L} x2={W - R} y1={baseY} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <line x1={L} x2={L} y1={T} y2={baseY} stroke="currentColor" strokeWidth="1" />
          <text x={L + 5} y={T - 5} fontSize="8" fill="currentColor">{t("labs.immunology.axis")}</text>
          <text x={L - 5} y={yOf(1) + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">1.0</text>
          <text x={L - 5} y={baseY + 2.5} fontSize="7.5" textAnchor="end" fill="currentColor">0</text>
          {xTicks.map((d) => (
            <g key={d}>
              <line x1={xOf(d)} x2={xOf(d)} y1={baseY - 3} y2={baseY + 3} stroke="currentColor" strokeWidth="0.9" />
              <text x={xOf(d)} y={baseY + 11} fontSize="7.5" textAnchor="middle" fill="currentColor">{d}</text>
            </g>
          ))}
          <text x={W - R} y={baseY + 25} fontSize="7.5" textAnchor="end" fill="currentColor">{t("labs.immunology.days")}</text>
          <text ref={dayLabelRef} x={nearRight0 ? mx0 - 5 : mx0 + 5} y={T + 12} fontSize="8" fontWeight="800" textAnchor={nearRight0 ? "end" : "start"} fill="currentColor">
            J{Math.round(day0)}
          </text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.immunology.r.phase")} value={phase} accent />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_immunology" />
      <div className="card space-y-2 p-3.5">
        <p className="text-[11.5px] font-bold text-navy dark:text-slate-100">{t("labs.immunology.c.mode")}</p>
        <LabPills
          label={t("labs.immunology.c.mode")}
          value={mode}
          options={[
            { id: "primary" as ImmunologyModeId, label: t("labs.immunology.c.i1") },
            { id: "secondary" as ImmunologyModeId, label: t("labs.immunology.c.i2") },
          ]}
          onChange={setMode}
        />
        <LabSlider label={t("labs.immunology.s.t")} value={time} min={0} max={35} step={1} display={`${time} jours`} onChange={setTime} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.immunology.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
