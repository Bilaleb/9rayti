"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isGeologyValidated, type GeologyModeId } from "@/lib/labs";
import { ChallengeCard, LabPills, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { mode: "subduction" as GeologyModeId, v: 5, time: 10 };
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

function Focus({ x, y, ring }: { x: number; y: number; ring?: boolean }) {
  return (
    <g>
      {ring && <circle cx={nf(x)} cy={nf(y)} r="5.5" fill="none" stroke={RED} strokeWidth="1" strokeOpacity="0.55" />}
      <circle cx={nf(x)} cy={nf(y)} r="2.9" fill={RED} stroke="#fff" strokeWidth="0.6" />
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
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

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

  // ---- Dorsale ----
  const dorGap = 7 + tFrac * 9;
  const dorXL = 160 - dorGap;
  const dorXR = 160 + dorGap;
  const dorFoci = Math.max(2, Math.round(2 + tFrac * 3 + vFrac * 2));
  const dorPoints = Array.from({ length: dorFoci }, (_, i) => ({
    x: 160 + (i % 2 === 0 ? -11 : 11),
    y: 86 + i * 11,
  }));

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
              {/* Ocean */}
              <rect x="0" y="40" width="144" height="22" fill="#38bdf8" fillOpacity="0.3" />
              <text x="8" y="35" fontSize="8" fontWeight="700" fill={OCEAN}>{t("labs.geology.ocean")}</text>
              {/* Oceanic lithosphere dipping under the continent */}
              <polygon points="0,62 132,62 244,190 226,190 118,78 0,78" fill={OCEAN} fillOpacity="0.4" stroke={OCEAN} strokeWidth="1.3" />
              {/* Continental lithosphere */}
              <polygon points="132,62 320,50 320,190 256,190" fill="#f59e0b" fillOpacity="0.34" stroke="#f59e0b" strokeWidth="1.4" />
              {/* Trench */}
              <path d="M 118 62 L 136 62 L 148 76" fill="none" stroke={ORANGE} strokeWidth="2.2" strokeLinecap="round" />
              <text x="96" y="56" fontSize="7.5" fontWeight="700" textAnchor="end" fill={ORANGE}>{t("labs.geology.trench")}</text>
              {/* Volcanoes */}
              <polygon points="222,58 240,26 258,58" fill={RED} fillOpacity="0.32" stroke={RED} strokeWidth="1.4" />
              <circle cx="240" cy="28" r="3" fill={ORANGE} />
              <polygon points="276,55 288,34 300,55" fill={RED} fillOpacity="0.32" stroke={RED} strokeWidth="1.4" />
              <circle cx="288" cy="36" r="2.4" fill={ORANGE} />
              <text x="240" y="20" fontSize="7.5" fontWeight="700" textAnchor="middle" fill={RED}>{t("labs.geology.volcan")}</text>
              {/* Seismic foci along the slab */}
              {subPoints.map((p, i) => (
                <Focus key={i} x={p.x} y={p.y} ring={i % 3 === 0} />
              ))}
              <text x={W - 8} y={H - 7} fontSize="7.5" fontWeight="700" textAnchor="end" fill={RED}>{t("labs.geology.sismic")}</text>
            </g>
          )}

          {mode === "collision" && (
            <g>
              {/* Two continental blocks */}
              <polygon points="0,52 140,52 156,190 0,190" fill="#f59e0b" fillOpacity="0.32" stroke="#f59e0b" strokeWidth="1.4" />
              <polygon points="180,52 320,52 320,190 164,190" fill="#f59e0b" fillOpacity="0.32" stroke="#f59e0b" strokeWidth="1.4" />
              {/* Mountain chain growing with time */}
              <polygon
                points={`104,52 128,${nf(52 - colMountainH * 0.55)} 142,${nf(52 - colMountainH * 0.35)} 160,${nf(ridgeTop)} 180,${nf(52 - colMountainH * 0.5)} 196,${nf(52 - colMountainH * 0.72)} 214,52`}
                fill="#f59e0b"
                fillOpacity="0.55"
                stroke={ORANGE}
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <text x="160" y={Math.max(9, ridgeTop - 4)} fontSize="8" fontWeight="800" textAnchor="middle" fill={ORANGE}>
                {t("labs.geology.mountains")}
              </text>
              {/* Compression arrows */}
              <Arrow x1={26} y1={98} x2={78} y2={98} color={ORANGE} />
              <Arrow x1={294} y1={98} x2={242} y2={98} color={ORANGE} />
              {/* Suture */}
              <line x1="160" x2="160" y1={nf(ridgeTop + 4)} y2="186" stroke={RED} strokeWidth="1.5" strokeDasharray="5 4" />
              <text x="168" y="186" fontSize="7.5" fontWeight="700" fill={RED}>{t("labs.geology.suture")}</text>
              {/* Seismic foci */}
              {colPoints.map((p, i) => (
                <Focus key={i} x={p.x} y={p.y} ring={i % 3 === 0} />
              ))}
              <text x={W - 8} y={H - 7} fontSize="7.5" fontWeight="700" textAnchor="end" fill={RED}>{t("labs.geology.sismic")}</text>
            </g>
          )}

          {mode === "dorsale" && (
            <g>
              {/* Ocean */}
              <rect x="0" y="34" width="320" height="34" fill="#38bdf8" fillOpacity="0.24" />
              {/* Oceanic plates diverging */}
              <polygon points={`0,66 ${nf(dorXL)},66 ${nf(dorXL + 6)},190 0,190`} fill={OCEAN} fillOpacity="0.4" stroke={OCEAN} strokeWidth="1.3" />
              <polygon points={`${nf(dorXR)},66 320,66 320,190 ${nf(dorXR - 6)},190`} fill={OCEAN} fillOpacity="0.4" stroke={OCEAN} strokeWidth="1.3" />
              {/* Magma upwelling */}
              <polygon
                points={`${nf(dorXL - 2)},190 ${nf(dorXL + 3)},74 155,64 165,64 ${nf(dorXR - 3)},74 ${nf(dorXR + 2)},190`}
                fill={RED}
                fillOpacity="0.35"
                stroke={ORANGE}
                strokeWidth="1.3"
              />
              <ellipse cx="160" cy="76" rx="17" ry="9" fill={ORANGE} fillOpacity="0.7" />
              {/* Ridge relief */}
              <polygon points={`${nf(dorXL - 4)},66 160,42 ${nf(dorXR + 4)},66`} fill={OCEAN} fillOpacity="0.5" stroke={OCEAN} strokeWidth="1.4" />
              <text x="160" y="38" fontSize="8.5" fontWeight="800" textAnchor="middle" fill={ORANGE}>
                {t("labs.geology.ridge")}
              </text>
              {/* Divergence arrows */}
              <Arrow x1={86} y1={104} x2={40} y2={104} color={ORANGE} />
              <Arrow x1={234} y1={104} x2={280} y2={104} color={ORANGE} />
              {/* Seismic foci near the axis */}
              {dorPoints.map((p, i) => (
                <Focus key={i} x={p.x} y={p.y} ring={i === 0} />
              ))}
              <text x={W - 8} y={H - 7} fontSize="7.5" fontWeight="700" textAnchor="end" fill={RED}>{t("labs.geology.sismic")}</text>
            </g>
          )}
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.geology.r.feat")} value={feat} accent />
        </div>
      </div>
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
        onReset={() => {
          setMode(DEFAULTS.mode);
          setV(DEFAULTS.v);
          setTime(DEFAULTS.time);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
