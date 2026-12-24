"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isCellValidated, CELL_COUPLES, type CellCoupleId } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { cn } from "@/lib/utils";

const DEFAULTS = { c2: 0.5 };

export default function CellLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [couple, setCouple] = useState<CellCoupleId>("zn_ag");
  const [c2, setC2] = useState(DEFAULTS.c2);
const emf = (CELL_COUPLES.find((c) => c.id === couple)?.e0 ?? 0) + 0 * c2;
  const valid = isCellValidated(couple);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.cell.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.cell.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.cell.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.cell.r.emf")} value={`${emf}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.cell.s.c2")} value={c2} min={0.01} max={2} step={0.01} display={`${c2} mol/L`} onChange={setC2} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.cell.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setCouple("zn_ag");
          setC2(DEFAULTS.c2);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
