"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isBinomialValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { n: 10, p: 0.6 };

export default function BinomialLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [n, setN] = useState(DEFAULTS.n);
  const [p, setP] = useState(DEFAULTS.p);
const E = n * p;
  const valid = isBinomialValidated(n, p);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.binomial.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.binomial.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.binomial.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.binomial.r.e")} value={`${E.toFixed(1)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.binomial.s.n")} value={n} min={1} max={20} step={1} display={`${n}`} onChange={setN} />
        <LabSlider label={t("labs.binomial.s.p")} value={p} min={0.1} max={0.9} step={0.05} display={`${p}`} onChange={setP} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.binomial.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setN(DEFAULTS.n);
          setP(DEFAULTS.p);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
