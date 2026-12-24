"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isAsymptotesValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { a: 4, c: 2 };

export default function AsymptotesLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [a, setA] = useState(DEFAULTS.a);
  const [c, setC] = useState(DEFAULTS.c);
const ha = a / c;
  const valid = isAsymptotesValidated("rat", a, c);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.asymptotes.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.asymptotes.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.asymptotes.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.asymptotes.r.ha")} value={`${ha.toFixed(1)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.asymptotes.s.a")} value={a} min={0} max={10} step={0.5} display={`${a}`} onChange={setA} />
        <LabSlider label={t("labs.asymptotes.s.c")} value={c} min={0.5} max={5} step={0.5} display={`${c}`} onChange={setC} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.asymptotes.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setA(DEFAULTS.a);
          setC(DEFAULTS.c);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
