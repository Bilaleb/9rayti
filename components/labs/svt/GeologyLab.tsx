"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isGeologyValidated, type GeologyModeId } from "@/lib/labs";
import { ChallengeCard, LabPills, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { mode: "collision" as GeologyModeId, v: 5, time: 35 };

const FEAT_KEY: Record<GeologyModeId, string> = {
  subduction: "labs.geology.c.g1",
  collision: "labs.geology.c.g2",
  dorsale: "labs.geology.c.g3",
};

export default function GeologyLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [mode, setMode] = useState<GeologyModeId>(DEFAULTS.mode);
  const [v, setV] = useState(DEFAULTS.v);
  const [time, setTime] = useState(DEFAULTS.time);
  const feat = t(FEAT_KEY[mode]);
  const valid = isGeologyValidated(mode, time);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);
  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.geology.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.geology.sub")}</p>
        <svg viewBox="0 0 320 120" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.geology.chart")}>
          <line x1="30" x2="300" y1="100" y2="100" stroke="currentColor" strokeWidth="0.9" />
          <line x1="30" x2="30" y1="10" y2="100" stroke="currentColor" strokeWidth="0.9" />
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.geology.r.feat")} value={feat} accent />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <p className="text-[11.5px] font-bold text-navy dark:text-slate-100">{t("labs.geology.c.mode")}</p>
        <LabPills
          label={t("labs.geology.c.mode")}
          value={mode}
          options={[
            { id: "subduction" as GeologyModeId, label: t("labs.geology.c.g1") },
            { id: "collision" as GeologyModeId, label: t("labs.geology.c.g2") },
            { id: "dorsale" as GeologyModeId, label: t("labs.geology.c.g3") },
          ]}
          onChange={setMode}
        />
        <LabSlider label={t("labs.geology.s.v")} value={v} min={1} max={10} step={1} display={`${v} cm/an`} onChange={setV} />
        <LabSlider label={t("labs.geology.s.time")} value={time} min={0} max={50} step={1} display={`${time} Ma`} onChange={setTime} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.geology.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setMode(DEFAULTS.mode);
          setV(DEFAULTS.v);
          setTime(DEFAULTS.time);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
