"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isSequencesValidated, seqTerm } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { r: 0.5, n: 10 };

export default function SequencesLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [r, setR] = useState(DEFAULTS.r);
  const [n, setN] = useState(DEFAULTS.n);
const un = seqTerm("geom", 1, r, n);
  const valid = isSequencesValidated("geom", r);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.sequences.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.sequences.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.sequences.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.sequences.r.un")} value={`${un.toFixed(2)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.sequences.s.r")} value={r} min={-1.5} max={2} step={0.05} display={`${r}`} onChange={setR} />
        <LabSlider label={t("labs.sequences.s.n")} value={n} min={5} max={18} step={1} display={`${n}`} onChange={setN} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.sequences.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setR(DEFAULTS.r);
          setN(DEFAULTS.n);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
