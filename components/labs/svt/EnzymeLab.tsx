"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isEnzymeValidated, enzymeVelocity } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { T: 37, ph: 7, s: 90 };

export default function EnzymeLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [T, setT] = useState(DEFAULTS.T);
  const [ph, setPh] = useState(DEFAULTS.ph);
  const [s, setS] = useState(DEFAULTS.s);
const v = enzymeVelocity(T, ph, s);
  const valid = isEnzymeValidated(T, ph, s);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.enzyme.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.enzyme.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.enzyme.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.enzyme.r.v")} value={`${v.toFixed(2)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.enzyme.s.T")} value={T} min={10} max={70} step={1} display={`${T} °C`} onChange={setT} />
        <LabSlider label={t("labs.enzyme.s.ph")} value={ph} min={2} max={12} step={0.5} display={`${ph}`} onChange={setPh} />
        <LabSlider label={t("labs.enzyme.s.s")} value={s} min={0} max={100} step={5} display={`${s}%`} onChange={setS} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.enzyme.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setT(DEFAULTS.T);
          setPh(DEFAULTS.ph);
          setS(DEFAULTS.s);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
