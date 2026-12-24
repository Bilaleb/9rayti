"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isTrigValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { th: 45 };

export default function TrigLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [th, setTh] = useState(DEFAULTS.th);
const s = Math.sin((th * Math.PI) / 180);
  const valid = isTrigValidated(th);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.trig.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.trig.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.trig.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.trig.r.sin")} value={`${s.toFixed(2)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.trig.s.th")} value={th} min={0} max={360} step={1} display={`${th}°`} onChange={setTh} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.trig.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setTh(DEFAULTS.th);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
