"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isTangentValidated, tangentSlope } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { x0: 0 };

export default function TangentLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [x0, setX0] = useState(DEFAULTS.x0);
const fx = x0 * x0;
  const dfx = tangentSlope("x2", x0);
  const valid = isTangentValidated("x2", x0);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.tangent.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.tangent.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.tangent.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.tangent.r.fx")} value={`${fx.toFixed(2)}`} />
          <LabReadout label={t("labs.tangent.r.dfx")} value={`${dfx.toFixed(2)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.tangent.s.x0")} value={x0} min={-5} max={15} step={0.5} display={`${x0}`} onChange={setX0} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.tangent.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setX0(DEFAULTS.x0);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
