"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isPunnettValidated, type PunnettCrossId } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { cn } from "@/lib/utils";

const DEFAULTS = { };

export default function PunnettLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [couple, setCouple] = useState<PunnettCrossId>("het_hom");
  const valid = isPunnettValidated(couple);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.punnett.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.punnett.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.punnett.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
      </div>
      <div className="card space-y-2 p-3.5">

      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.punnett.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setCouple("het_hom");
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
