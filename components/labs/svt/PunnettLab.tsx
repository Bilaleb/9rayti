"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isPunnettValidated, type PunnettCrossId } from "@/lib/labs";
import { ChallengeCard, LabPills, LabReadout } from "@/components/labs/LabUi";

const DEFAULTS = { couple: "het_hom" as PunnettCrossId };

// Share (%) of the recessive phenotype [a] for each cross.
const RECESSIVE_PCT: Record<PunnettCrossId, number> = {
  het_het: 25,
  het_hom: 50,
  hom_hom: 0,
  hom_het: 0,
};

export default function PunnettLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [couple, setCouple] = useState<PunnettCrossId>(DEFAULTS.couple);
  const recessive = RECESSIVE_PCT[couple];
  const dominant = 100 - recessive;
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
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.punnett.r.dominant")} value={`${dominant}%`} />
          <LabReadout label={t("labs.punnett.r.recessif")} value={`${recessive}%`} accent />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <p className="text-[11.5px] font-bold text-navy dark:text-slate-100">{t("labs.punnett.c.cross")}</p>
        <LabPills
          label={t("labs.punnett.c.cross")}
          value={couple}
          options={[
            { id: "het_het" as PunnettCrossId, label: t("labs.punnett.c.c1") },
            { id: "het_hom" as PunnettCrossId, label: t("labs.punnett.c.c2") },
            { id: "hom_hom" as PunnettCrossId, label: t("labs.punnett.c.c3") },
            { id: "hom_het" as PunnettCrossId, label: t("labs.punnett.c.c4") },
          ]}
          onChange={setCouple}
        />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.punnett.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setCouple(DEFAULTS.couple);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
