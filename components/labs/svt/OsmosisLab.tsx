"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isOsmosisValidated, osmosisState } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { cext: 0.9 };

export default function OsmosisLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [cext, setCext] = useState(DEFAULTS.cext);
  const st = t(`labs.osmosis.state.${osmosisState(cext)}`);
  const valid = isOsmosisValidated(cext);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.osmosis.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.osmosis.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.osmosis.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.osmosis.r.state")} value={st} accent />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.osmosis.s.cext")} value={cext} min={0.1} max={2} step={0.1} display={`${cext} mol/L`} onChange={setCext} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.osmosis.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setCext(DEFAULTS.cext);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
