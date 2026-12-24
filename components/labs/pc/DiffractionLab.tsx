"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isDiffractionValidated, diffractionSpotWidth } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { lam: 550, a: 0.2, d: 1 };

export default function DiffractionLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [lam, setLam] = useState(DEFAULTS.lam);
  const [a, setA] = useState(DEFAULTS.a);
  const [d, setD] = useState(DEFAULTS.d);
const L = diffractionSpotWidth(lam, a, d);
  const valid = isDiffractionValidated(a, d);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.diffraction.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.diffraction.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.diffraction.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.diffraction.r.L")} value={`${L.toFixed(2)} m`} />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.diffraction.s.lam")} value={lam} min={400} max={750} step={5} display={`${lam} nm`} onChange={setLam} />
        <LabSlider label={t("labs.diffraction.s.a")} value={a} min={0.05} max={0.5} step={0.01} display={`${a} mm`} onChange={setA} />
        <LabSlider label={t("labs.diffraction.s.d")} value={d} min={0.5} max={3} step={0.1} display={`${d} m`} onChange={setD} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.diffraction.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setLam(DEFAULTS.lam);
          setA(DEFAULTS.a);
          setD(DEFAULTS.d);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
