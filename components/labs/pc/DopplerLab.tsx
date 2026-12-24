"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isDopplerValidated, dopplerObservedFrequency } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { f0: 600, vs: 75 };

export default function DopplerLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [f0, setF0] = useState(DEFAULTS.f0);
  const [vs, setVs] = useState(DEFAULTS.vs);
const f = dopplerObservedFrequency(f0, vs);
  const valid = isDopplerValidated(f0, vs);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.doppler.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.doppler.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.doppler.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.doppler.r.f")} value={`${f.toFixed(1)} Hz`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.doppler.s.f0")} value={f0} min={200} max={1000} step={10} display={`${f0} Hz`} onChange={setF0} />
        <LabSlider label={t("labs.doppler.s.vs")} value={vs} min={-100} max={100} step={5} display={`${vs} m/s`} onChange={setVs} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.doppler.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setF0(DEFAULTS.f0);
          setVs(DEFAULTS.vs);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
