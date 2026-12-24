"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isIntegralValidated, integralExact, integralRiemannSum } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { b: 3, n: 40 };

export default function IntegralLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [b, setB] = useState(DEFAULTS.b);
  const [n, setN] = useState(DEFAULTS.n);
const I = integralExact(b, "x2/4");
  const S = integralRiemannSum(b, "x2/4", n);
  const valid = isIntegralValidated(b, "x2/4", n);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.integral.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.integral.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.integral.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.integral.r.sn")} value={`${S.toFixed(2)}`} />
          <LabReadout label={t("labs.integral.r.i")} value={`${I.toFixed(2)}`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.integral.s.b")} value={b} min={1} max={5} step={0.5} display={`${b}`} onChange={setB} />
        <LabSlider label={t("labs.integral.s.n")} value={n} min={2} max={40} step={1} display={`${n}`} onChange={setN} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.integral.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setB(DEFAULTS.b);
          setN(DEFAULTS.n);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
