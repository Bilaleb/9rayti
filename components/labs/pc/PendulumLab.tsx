"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isPendulumValidated, pendulumPeriod } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { l: 1, g: 9.8 };

export default function PendulumLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [l, setL] = useState(DEFAULTS.l);
  const [g, setG] = useState(DEFAULTS.g);
const T0 = pendulumPeriod(l, g);
  const valid = isPendulumValidated(l, g);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.pendulum.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.pendulum.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.pendulum.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.pendulum.r.T0")} value={`${T0.toFixed(2)} s`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.pendulum.s.L")} value={l} min={0.2} max={2.5} step={0.05} display={`${l} m`} onChange={setL} />
        <LabSlider label={t("labs.pendulum.s.g")} value={g} min={1.6} max={15} step={0.1} display={`${g} m/s²`} onChange={setG} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.pendulum.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setL(DEFAULTS.l);
          setG(DEFAULTS.g);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
