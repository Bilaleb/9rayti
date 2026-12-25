"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isGeologyValidated, type GeologyModeId } from "@/lib/labs";
import { ChallengeCard, LabPills, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { mode: "subduction" as GeologyModeId, v: 5, time: 10 };
const W = 320;
const H = 190;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const ORANGE = "#f97316";
const OCEAN = "#0ea5e9";
const RED = "#ef4444";

const FEAT_KEY: Record<GeologyModeId, string> = {
  subduction: "labs.geology.c.g1",
  collision: "labs.geology.c.g2",
  dorsale: "labs.geology.c.g3",
};

/** Dark pill label kept fully inside the SVG viewBox in both FR and AR. */
function PillLabel({
  x,
  y,
  text,
  color,
  align = "start",
}: {
  x: number;
  y: number;
  text: string;
  color: string;
  align?: "start" | "middle" | "end";
}) {
  const w = Math.min(W - 8, Math.max(28, text.length * 4.7 + 12));
  const rawX = align === "middle" ? x - w / 2 : align === "end" ? x - w : x;
  const rx = Math.min(W - w - 4, Math.max(4, rawX));
  const ry = Math.min(H - 13, Math.max(3, y - 9));
  const tx = align === "middle" ? rx + w / 2 : align === "end" ? rx + w - 4 : rx + 4;
  return (
    <g>
      <rect x={rx.toFixed(1)} y={ry.toFixed(1)} width={w.toFixed(1)} height="13" rx="4" fill="#0f172a" fillOpacity="0.84" />
      <text
        x={tx.toFixed(1)}
        y={(ry + 9.4).toFixed(1)}
        fontSize="7.5"
        fontWeight="800"
        textAnchor={align === "middle" ? "middle" : align === "end" ? "end" : "start"}
        fill={color}
      >
        {text}
      </text>
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const bx = x2 - ux * 7;
  const by = y2 - uy * 7;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <polygon points={`${nf(x2)},${nf(y2)} ${nf(bx - uy * 3.8)},${nf(by + ux * 3.8)} ${nf(bx + uy * 3.8)},${nf(by - ux * 3.8)}`} fill={color} />
    </g>
  );
}

export default function GeologyLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [mode, setMode] = useState<GeologyModeId>(DEFAULTS.mode);
  const [v, setV] = useState(DEFAULTS.v);
  const [time, setTime] = useState(DEFAULTS.time);
  const feat = t(FEAT_KEY[mode]);
  const valid = isGeologyValidated(mode, time);

  const tFrac = Math.min(1, Math.max(0, time / 50));
  const vFrac = Math.min(1, Math.max(0, v / 10));

  // ---- Subduction ----
  const subFoci = Math.max(3, Math.round(3 + tFrac * 5 + vFrac * 2));
  const subPoints = Array.from({ length: subFoci }, (_, i) => {
    const s = 0.06 + (0.86 * i) / Math.max(1, subFoci - 1);
    return { x: 140 + 96 * s, y: 66 + 108 * s };
  });

  // ---- Collision ----
  const colFoci = Math.max(3, Math.round(3 + tFrac * 4 + vFrac * 2));
  const colMountainH = 4 + 36 * tFrac;
  const colPoints = Array.from({ length: colFoci }, (_, i) => {
    const s = colFoci === 1 ? 0.5 : i / (colFoci - 1);
    return { x: 160 + (i % 2 === 0 ? -5 : 5), y: 78 + s * 92 };
  });
  const ridgeTop = 52 - colMountainH;
  const mountainPoints = (h: number) =>
    `104,52 128,${nf(52 - h * 0.55)} 142,${nf(52 - h * 0.35)} 160,${nf(52 - h)} 180,${nf(52 - h * 0.5)} 196,${nf(52 - h * 0.72)} 214,52`;

  // ---- Dorsale ----
  const dorGap = 7 + tFrac * 9;
  const dorXL = 160 - dorGap;
  const dorXR = 160 + dorGap;
  const dorFoci = Math.max(2, Math.round(2 + tFrac * 3 + vFrac * 2));
  const dorPoints = Array.from({ length: dorFoci }, (_, i) => ({
    x: 160 + (i % 2 === 0 ? -11 : 11),
    y: 86 + i * 11,
  }));

  const ringRefs = useRef<(SVGCircleElement | null)[]>([]);
  const subOceanRef = useRef<SVGPolygonElement>(null);
  const subContRef = useRef<SVGPolygonElement>(null);
  const colLeftRef = useRef<SVGPolygonElement>(null);
  const colRightRef = useRef<SVGPolygonElement>(null);
  const mountainRef = useRef<SVGPolygonElement>(null);
  const dorLeftRef = useRef<SVGPolygonElement>(null);
  const dorRightRef = useRef<SVGPolygonElement>(null);
  const magmaRefs = useRef<(SVGCircleElement | null)[]>([]);

  const ringBase = mode === "subduction" ? 0 : mode === "collision" ? 24 : 48;
  const activePoints = mode === "subduction" ? subPoints : mode === "collision" ? colPoints : dorPoints;

  const magmaPos = (kind: "sub" | "dor", i: number, tt: number) => {
    const p = (tt * 0.28 + i / 6) % 1;
    if (kind === "sub") {
      return {
        x: 226 + (i % 3) * 26 + Math.sin(tt * 1.7 + i) * 4,
        y: 162 - p * 112,
        opacity: 0.15 + 0.75 * Math.sin(Math.PI * p),
      };
    }
    return {
      x: 160 + Math.sin(tt * 1.5 + i * 1.2) * (5 + dorGap * 0.6),
      y: 184 - p * 118,
      opacity: 0.15 + 0.75 * Math.sin(Math.PI * p),
    };
  };

  const drawFrame = (tt: number, dt: number) => {
    const shift = dt === 0 ? 0 : Math.sin(tt * (0.5 + v * 0.08)) * (2 + v * 0.55);
    if (mode === "subduction") {
      subOceanRef.current?.setAttribute("transform", `translate(${shift.toFixed(2)} 0)`);
      subContRef.current?.setAttribute("transform", `translate(${(-shift * 0.35).toFixed(2)} 0)`);
    } else if (mode === "collision") {
      colLeftRef.current?.setAttribute("transform", `translate(${shift.toFixed(2)} 0)`);
      colRightRef.current?.setAttribute("transform", `translate(${(-shift).toFixed(2)} 0)`);
      const h = dt === 0 ? colMountainH : colMountainH + Math.sin(tt * 1.6) * 1.6;
      mountainRef.current?.setAttribute("points", mountainPoints(h));
    } else {
      dorLeftRef.current?.setAttribute("transform", `translate(${(-shift).toFixed(2)} 0)`);
      dorRightRef.current?.setAttribute("transform", `translate(${shift.toFixed(2)} 0)`);
    }

    // Expanding, fading seismic pulses around each focus.
    activePoints.forEach((p, i) => {
      for (let j = 0; j < 2; j++) {
        const el = ringRefs.current[ringBase + i * 2 + j];
        if (!el) continue;
        const phase = (tt * 0.85 + i * 0.21 + j * 0.5) % 1;
        el.setAttribute("cx", p.x.toFixed(2));
        el.setAttribute("cy", p.y.toFixed(2));
        el.setAttribute("r", (3 + phase * 17).toFixed(2));
        el.setAttribute("stroke-opacity", (0.72 * (1 - phase)).toFixed(3));
      }
    });

    // Rising magma / asthenosphere particles.
    if (mode === "subduction") {
      for (let i = 0; i < 6; i++) {
        const el = magmaRefs.current[i];
        if (!el) continue;
        const q = magmaPos("sub", i, dt === 0 ? 0 : tt);
        el.setAttribute("cx", q.x.toFixed(2));
        el.setAttribute("cy", q.y.toFixed(2));
        el.setAttribute("opacity", q.opacity.toFixed(3));
      }
    } else if (mode === "dorsale") {
      for (let i = 0; i < 6; i++) {
        const el = magmaRefs.current[6 + i];
        if (!el) continue;
        const q = magmaPos("dor", i, dt === 0 ? 0 : tt);
        el.setAttribute("cx", q.x.toFixed(2));
        el.setAttribute("cy", q.y.toFixed(2));
        el.setAttribute("opacity", q.opacity.toFixed(3));
      }
    }
  };

  const resetParams = () => {
    setMode(DEFAULTS.mode);
    setV(DEFAULTS.v);
    setTime(DEFAULTS.time);
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const subRings = (p: { x: number; y: number }, i: number) => (
    <g key={`sub-${i}`}>
      {[0, 1].map((j) => (
        <circle
          key={j}
          ref={(el) => { ringRefs.current[0 + i * 2 + j] = el; }}
          cx={p.x}
          cy={p.y}
          r={5 + j * 4}
          fill="none"
          stroke={RED}
          strokeWidth="1"
          strokeOpacity={0.5 - j * 0.15}
        />
      ))}
      <circle cx={p.x} cy={p.y} r="2.9" fill={RED} stroke="#fff" strokeWidth="0.6" />
    </g>
  );

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.geology.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.geology.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.geology.chart")}
        >
          {mode === "subduction" && (
            <g>
              <rect x="0" y="40" width="144" height="22" fill="#38bdf8" fillOpacity="0.3" />
              <polygon ref={subOceanRef} points="0,62 132,62 244,190 226,190 118,78 0,78" fill={OCEAN} fillOpacity="0.4" stroke={OCEAN} strokeWidth="1.3" />
              <polygon ref={subContRef} points="132,62 320,50 320,190 256,190" fill="#f59e0b" fillOpacity="0.34" stroke="#f59e0b" strokeWidth="1.4" />
              <path d="M 118 62 L 136 62 L 148 76" fill="none" stroke={ORANGE} strokeWidth="2.2" strokeLinecap="round" />
              {/* Volcanoes */}
              <polygon points="222,58 240,26 258,58" fill={RED} fillOpacity="0.32" stroke={RED} strokeWidth="1.4" />
              <circle cx="240" cy="28" r="3" fill={ORANGE} />
              <polygon points="276,55 288,34 300,55" fill={RED} fillOpacity="0.32" stroke={RED} strokeWidth="1.4" />
              <circle cx="288" cy="36" r="2.4" fill={ORANGE} />
              {/* Rising magma plume particles */}
              {Array.from({ length: 6 }, (_, i) => {
                const q = magmaPos("sub", i, 0);
                return (
                  <circle
                    key={i}
                    ref={(el) => { magmaRefs.current[i] = el; }}
                    cx={q.x.toFixed(2)}
                    cy={q.y.toFixed(2)}
                    r="2.2"
                    fill={ORANGE}
                    opacity={q.opacity.toFixed(3)}
                  />
                );
              })}
              {subPoints.map((p, i) => subRings(p, i))}
              <PillLabel x={8} y={35} text={t("labs.geology.ocean")} color={OCEAN} />
              <PillLabel x={96} y={56} text={t("labs.geology.trench")} color={ORANGE} align="end" />
              <PillLabel x={240} y={20} text={t("labs.geology.volcan")} color="#fca5a5" align="middle" />
              <PillLabel x={W - 6} y={H - 7} text={t("labs.geology.sismic")} color="#fca5a5" align="end" />
            </g>
          )}

          {mode === "collision" && (
            <g>
              <polygon ref={colLeftRef} points="0,52 140,52 156,190 0,190" fill="#f59e0b" fillOpacity="0.32" stroke="#f59e0b" strokeWidth="1.4" />
              <polygon ref={colRightRef} points="180,52 320,52 320,190 164,190" fill="#f59e0b" fillOpacity="0.32" stroke="#f59e0b" strokeWidth="1.4" />
              <polygon ref={mountainRef} points={mountainPoints(colMountainH)} fill="#f59e0b" fillOpacity="0.55" stroke={ORANGE} strokeWidth="1.7" strokeLinejoin="round" />
              <Arrow x1={26} y1={98} x2={78} y2={98} color={ORANGE} />
              <Arrow x1={294} y1={98} x2={242} y2={98} color={ORANGE} />
              <line x1="160" x2="160" y1={nf(ridgeTop + 4)} y2="186" stroke={RED} strokeWidth="1.5" strokeDasharray="5 4" />
              {colPoints.map((p, i) => (
                <g key={`col-${i}`}>
                  {[0, 1].map((j) => (
                    <circle
                      key={j}
                      ref={(el) => { ringRefs.current[24 + i * 2 + j] = el; }}
                      cx={p.x}
                      cy={p.y}
                      r={5 + j * 4}
                      fill="none"
                      stroke={RED}
                      strokeWidth="1"
                      strokeOpacity={0.5 - j * 0.15}
                    />
                  ))}
                  <circle cx={p.x} cy={p.y} r="2.9" fill={RED} stroke="#fff" strokeWidth="0.6" />
                </g>
              ))}
              <PillLabel x={160} y={Math.max(14, ridgeTop - 3)} text={t("labs.geology.mountains")} color="#fcd34d" align="middle" />
              <PillLabel x={168} y={181} text={t("labs.geology.suture")} color="#fca5a5" />
              <PillLabel x={W - 6} y={H - 7} text={t("labs.geology.sismic")} color="#fca5a5" align="end" />
            </g>
          )}

          {mode === "dorsale" && (
            <g>
              <rect x="0" y="34" width="320" height="34" fill="#38bdf8" fillOpacity="0.24" />
              <polygon ref={dorLeftRef} points={`0,66 ${nf(dorXL)},66 ${nf(dorXL + 6)},190 0,190`} fill={OCEAN} fillOpacity="0.4" stroke={OCEAN} strokeWidth="1.3" />
              <polygon ref={dorRightRef} points={`${nf(dorXR)},66 320,66 320,190 ${nf(dorXR - 6)},190`} fill={OCEAN} fillOpacity="0.4" stroke={OCEAN} strokeWidth="1.3" />
              <polygon
                points={`${nf(dorXL - 2)},190 ${nf(dorXL + 3)},74 155,64 165,64 ${nf(dorXR - 3)},74 ${nf(dorXR + 2)},190`}
                fill={RED}
                fillOpacity="0.35"
                stroke={ORANGE}
                strokeWidth="1.3"
              />
              <ellipse cx="160" cy="76" rx="17" ry="9" fill={ORANGE} fillOpacity="0.7" />
              <polygon points={`${nf(dorXL - 4)},66 160,42 ${nf(dorXR + 4)},66`} fill={OCEAN} fillOpacity="0.5" stroke={OCEAN} strokeWidth="1.4" />
              {/* Rising asthenosphere particles */}
              {Array.from({ length: 6 }, (_, i) => {
                const q = magmaPos("dor", i, 0);
                return (
                  <circle
                    key={i}
                    ref={(el) => { magmaRefs.current[6 + i] = el; }}
                    cx={q.x.toFixed(2)}
                    cy={q.y.toFixed(2)}
                    r="2.2"
                    fill={ORANGE}
                    opacity={q.opacity.toFixed(3)}
                  />
                );
              })}
              <Arrow x1={86} y1={104} x2={40} y2={104} color={ORANGE} />
              <Arrow x1={234} y1={104} x2={280} y2={104} color={ORANGE} />
              {dorPoints.map((p, i) => (
                <g key={`dor-${i}`}>
                  {[0, 1].map((j) => (
                    <circle
                      key={j}
                      ref={(el) => { ringRefs.current[48 + i * 2 + j] = el; }}
                      cx={p.x}
                      cy={p.y}
                      r={5 + j * 4}
                      fill="none"
                      stroke={RED}
                      strokeWidth="1"
                      strokeOpacity={0.5 - j * 0.15}
                    />
                  ))}
                  <circle cx={p.x} cy={p.y} r="2.9" fill={RED} stroke="#fff" strokeWidth="0.6" />
                </g>
              ))}
              <PillLabel x={160} y={38} text={t("labs.geology.ridge")} color="#fcd34d" align="middle" />
              <PillLabel x={W - 6} y={H - 7} text={t("labs.geology.sismic")} color="#fca5a5" align="end" />
            </g>
          )}
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.geology.r.feat")} value={feat} accent />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_geology" />
      <div className="card space-y-2 p-3.5">
        <p className="text-[11.5px] font-bold text-navy dark:text-slate-100">{t("labs.geology.c.mode")}</p>
        <LabPills
          label={t("labs.geology.c.mode")}
          value={mode}
          options={[
            { id: "subduction" as GeologyModeId, label: t("labs.geology.c.g1") },
            { id: "collision" as GeologyModeId, label: t("labs.geology.c.g2") },
            { id: "dorsale" as GeologyModeId, label: t("labs.geology.c.g3") },
          ]}
          onChange={setMode}
        />
        <LabSlider label={t("labs.geology.s.v")} value={v} min={1} max={10} step={1} display={`${v} cm/an`} onChange={setV} />
        <LabSlider label={t("labs.geology.s.time")} value={time} min={0} max={50} step={1} display={`${time} Ma`} onChange={setTime} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.geology.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
