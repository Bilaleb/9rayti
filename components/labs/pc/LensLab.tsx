"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isLensValidated, lensImageDistance, lensMagnification } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { fp: 5, oa: -15 };
const W = 320;
const H = 190;
const CX = 160;
const AXIS_Y = 126;
const BENCH_L = 16;
const BENCH_R = 304;
const OBJ_H = 34;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const BLUE = "#3b82f6";
const GREEN = "#10b981";
const ORANGE = "#f97316";

export default function LensLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [fp, setFp] = useState(DEFAULTS.fp);
  const [oa, setOa] = useState(DEFAULTS.oa);
  const valid = isLensValidated(fp, oa);

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  // Thin lens: 1/f' = 1/o + 1/v with o = |OA|; gamma = |v| / o.
  const o = Math.abs(oa);
  const v = lensImageDistance(o, fp);
  const gamma = lensMagnification(o, fp);

  // Optical bench scale (px per cm) keeps object, lens and focal points in view.
  const hasV = Number.isFinite(v);
  const span = Math.max(1, Math.min(38, Math.max(o, fp, hasV ? Math.abs(v) : 0, 2 * fp) * 1.15));
  const scale = (CX - BENCH_L - 10) / span;
  const xO = CX - o * scale;
  const xF = CX - fp * scale;
  const xF2 = CX + fp * scale;
  const xI = hasV ? CX + v * scale : NaN;
  const real = hasV && v > 0;
  const imgH = hasV ? Math.min(92, OBJ_H * Math.abs(gamma)) : 0;
  const objTipX = xO;
  const objTipY = AXIS_Y - OBJ_H;
  const imgTipY = real ? AXIS_Y + imgH : AXIS_Y - imgH;
  const showImage = hasV && Number.isFinite(xI) && xI > 2 && xI < W - 2;

  // Principal rays from the object tip A.
  const ray1EndY = AXIS_Y - OBJ_H + (OBJ_H / (fp * scale)) * (BENCH_R - CX);
  const ray2EndY = AXIS_Y + (OBJ_H / (o * scale)) * (BENCH_R - CX);
  const imgLabelRight = xI > W - 44;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.lens.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400">
            {t("labs.lens.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.lens.sub")}
        </p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.lens.chart")}
        >
          <defs>
            <clipPath id="lens-clip">
              <rect x="2" y="2" width={W - 4} height={H - 4} />
            </clipPath>
          </defs>
          {/* Optical axis */}
          <line x1={BENCH_L} x2={BENCH_R} y1={AXIS_Y} y2={AXIS_Y} stroke="currentColor" strokeWidth="1" />
          <polygon points={`${BENCH_R + 4},${AXIS_Y} ${BENCH_R - 4},${AXIS_Y - 3.5} ${BENCH_R - 4},${AXIS_Y + 3.5}`} fill="currentColor" />
          {/* Focal ticks and points */}
          <line x1={xF} x2={xF} y1={AXIS_Y - 5} y2={AXIS_Y + 5} stroke={ORANGE} strokeWidth="1.4" />
          <line x1={xF2} x2={xF2} y1={AXIS_Y - 5} y2={AXIS_Y + 5} stroke={ORANGE} strokeWidth="1.4" />
          <circle cx={nf(xF)} cy={AXIS_Y} r="3" fill={ORANGE} />
          <circle cx={nf(xF2)} cy={AXIS_Y} r="3" fill={ORANGE} />
          <text x={nf(xF)} y={AXIS_Y + 17} fontSize="8.5" fontWeight="700" textAnchor="middle" fill={ORANGE}>F</text>
          <text x={nf(Math.min(W - 10, xF2))} y={AXIS_Y + 17} fontSize="8.5" fontWeight="700" textAnchor="middle" fill={ORANGE}>F&apos;</text>

          <g clipPath="url(#lens-clip)">
            {/* Principal rays */}
            <path
              d={`M ${nf(objTipX)} ${nf(objTipY)} L ${CX} ${nf(objTipY)} L ${BENCH_R} ${nf(ray1EndY)}`}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.3"
            />
            <path
              d={`M ${nf(objTipX)} ${nf(objTipY)} L ${CX} ${AXIS_Y} L ${BENCH_R} ${nf(ray2EndY)}`}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.3"
            />

            {/* Converging lens */}
            <line x1={CX} x2={CX} y1={AXIS_Y - 52} y2={AXIS_Y + 52} stroke={ORANGE} strokeWidth="2.4" />
            <polygon points={`${CX},${AXIS_Y - 60} ${CX - 5.5},${AXIS_Y - 50} ${CX + 5.5},${AXIS_Y - 50}`} fill={ORANGE} />
            <polygon points={`${CX},${AXIS_Y + 60} ${CX - 5.5},${AXIS_Y + 50} ${CX + 5.5},${AXIS_Y + 50}`} fill={ORANGE} />
            <circle cx={CX} cy={AXIS_Y} r="2.6" fill={ORANGE} />

            {/* Object OA (upright, blue) */}
            <line x1={nf(xO)} x2={nf(xO)} y1={AXIS_Y} y2={nf(objTipY)} stroke={BLUE} strokeWidth="2.8" strokeLinecap="round" />
            <polygon
              points={`${nf(xO)},${nf(objTipY - 2)} ${nf(xO - 4.5)},${nf(objTipY + 7)} ${nf(xO + 4.5)},${nf(objTipY + 7)}`}
              fill={BLUE}
            />

            {/* Image A'B' (real inverted or virtual upright, green) */}
            {hasV && (
              <>
                <line
                  x1={nf(xI)}
                  x2={nf(xI)}
                  y1={AXIS_Y}
                  y2={nf(imgTipY)}
                  stroke={GREEN}
                  strokeWidth="2.6"
                  strokeDasharray={real ? undefined : "5 3"}
                  strokeLinecap="round"
                />
                <polygon
                  points={
                    real
                      ? `${nf(xI)},${nf(imgTipY + 2)} ${nf(xI - 4.5)},${nf(imgTipY - 7)} ${nf(xI + 4.5)},${nf(imgTipY - 7)}`
                      : `${nf(xI)},${nf(imgTipY - 2)} ${nf(xI - 4.5)},${nf(imgTipY + 7)} ${nf(xI + 4.5)},${nf(imgTipY + 7)}`
                  }
                  fill={GREEN}
                />
              </>
            )}
          </g>

          <text x={nf(Math.max(10, xO - 5))} y={nf(objTipY + 3)} fontSize="8.5" fontWeight="800" textAnchor="end" fill={BLUE}>A</text>
          <text x={nf(xO)} y={AXIS_Y + 17} fontSize="8.5" fontWeight="700" textAnchor="middle" fill={BLUE}>O</text>
          {showImage && (
            <text
              x={imgLabelRight ? nf(xI - 6) : nf(xI + 6)}
              y={nf(Math.max(10, Math.min(H - 6, imgTipY + (real ? 10 : -4))))}
              fontSize="8.5"
              fontWeight="800"
              textAnchor={imgLabelRight ? "end" : "start"}
              fill={GREEN}
            >
              A&apos;
            </text>
          )}
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.lens.r.gamma")} value={Number.isFinite(gamma) ? gamma.toFixed(2) : "—"} accent />
          <LabReadout label={t("labs.lens.r.oa")} value={Number.isFinite(v) ? `${v.toFixed(1)} cm` : "—"} />
        </div>
      </div>

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.lens.s.fp")} value={fp} min={2} max={10} step={0.5} display={`${fp} cm`} onChange={setFp} />
        <LabSlider label={t("labs.lens.s.oa")} value={oa} min={-25} max={-3} step={1} display={`${oa} cm`} onChange={setOa} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.lens.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setFp(DEFAULTS.fp);
          setOa(DEFAULTS.oa);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
