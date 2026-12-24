"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isImmunologyValidated, type ImmunologyModeId } from "@/lib/labs";
import { ChallengeCard, LabPills, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { mode: "secondary" as ImmunologyModeId, t: 10 };

export default function ImmunologyLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [mode, setMode] = useState<ImmunologyModeId>(DEFAULTS.mode);
  const [time, setTime] = useState(DEFAULTS.t);
  const phase = t(mode === "primary" ? "labs.immunology.c.i1" : "labs.immunology.c.i2");
  const valid = isImmunologyValidated(mode);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.immunology.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.immunology.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.immunology.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.immunology.r.phase")} value={phase} accent />
        </div>
      </div>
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
        onReset={() => {
          setMode(DEFAULTS.mode);
          setTime(DEFAULTS.t);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
