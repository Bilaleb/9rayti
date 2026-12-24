"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isLensValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { fp: 5, oa: 10 };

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
  const v = o === fp ? NaN : (o * fp) / (o - fp);
  const gamma = Number.isFinite(v) ? Math.abs(v) / o : NaN;

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.lens.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.lens.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.lens.sub")}
        </p>
        <svg viewBox="0 0 320 190" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.lens.chart")}>
          <line x1="20" x2="300" y1="150" y2="150" stroke="currentColor" strokeWidth="0.9" />
          <line x1="40" x2="40" y1="20" y2="150" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="40" cy="150" r="3" fill="currentColor" />
          <line x1="40" x2="40" y1="20" y2="20" stroke="currentColor" strokeWidth="0.9" />
          <text x="36" y="24" fontSize="8" fill="currentColor">F</text>
          <circle cx={40 + fp * 10} cy="150" r="3" fill="currentColor" />
          <text x={`${40 + fp * 10}`} y="170" fontSize="8" fill="currentColor">F'</text>
          <circle cx={`${40 - o * 10}`} cy="150" r="3" fill="currentColor" />
          <text x={`${40 - o * 10}`} y="170" fontSize="8" fill="currentColor">O</text>
          <line x1="0" x2="0" y1="20" y2="150" stroke="currentColor" strokeWidth="0.9" />
          <text x="0" y="14" fontSize="8" fill="currentColor">OA'</text>
          {Number.isFinite(v) && (
            <circle cx={`${40 + (v < 0 ? -1 : 1) * Math.abs(v) * 10}`} cy="150" r="3" fill="#f97316" />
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
