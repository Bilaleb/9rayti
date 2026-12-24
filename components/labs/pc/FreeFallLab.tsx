"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { freeFallImpactTime, isFreeFallValidated } from "@/lib/labs";
import { ChallengeCard, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { cn } from "@/lib/utils";

const PLANETS = [
  { id: "terre", label: "Terre", g: 9.8 },
  { id: "lune", label: "Lune", g: 1.6 },
  { id: "mars", label: "Mars", g: 3.7 },
] as const;

const DEFAULTS = { planet: "terre", h0: 20, v0: 0 };

export default function FreeFallLab({
  validated,
  onValidated,
}: {
  validated: boolean;
  onValidated: () => void;
}) {
  const { t } = useApp();
  const [planet, setPlanet] = useState<(typeof PLANETS)[number]["id"]>("terre");
  const [h0, setH0] = useState(DEFAULTS.h0);
  const [v0, setV0] = useState(DEFAULTS.v0);

  const g = PLANETS.find((p) => p.id === planet)?.g ?? 9.8;
  const tf = freeFallImpactTime(h0, v0, g);
  const vf = v0 - g * tf;
  const valid = isFreeFallValidated(h0, v0, g);

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("labs.freefall.title")}
          </h2>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
            {t("labs.freefall.chart")}
          </span>
        </div>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {t("labs.freefall.sub")}
        </p>
        <svg viewBox="0 0 320 190" className="mt-2 h-auto w-full text-slate-400 dark:text-slate-500" role="img" aria-label={t("labs.freefall.chart")}>
          <line x1="34" x2="300" y1="160" y2="160" stroke="currentColor" strokeWidth="0.9" />
          <line x1="34" x2="34" y1="14" y2="160" stroke="currentColor" strokeWidth="0.9" />
          <text x="30" y="164" fontSize="8" fill="currentColor">t (s)</text>
          <text x="30" y="8" fontSize="8" fill="currentColor">z (m)</text>
          <line x1="34" x2="34" y1="14" y2="160" stroke="currentColor" strokeWidth="0.9" />
          <text x="0" y="164" fontSize="8" fill="currentColor">t</text>
        </svg>
        <div className="mt-2 grid grid-cols-3 gap-2">
          <LabReadout label={t("labs.freefall.r.tf")} value={`${tf.toFixed(2)} s`} accent />
          <LabReadout label={t("labs.freefall.r.vf")} value={`${vf.toFixed(2)} m/s`} />
          <LabReadout label={t("labs.freefall.s.h0")} value={`${h0} m`} />
        </div>
      </div>

      <div className="flex gap-2">
        {PLANETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPlanet(p.id as (typeof PLANETS)[number]["id"])}
            className={cn(
              "min-h-[44px] shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold transition",
              planet === p.id
                ? "border-navy bg-navy text-white dark:border-orange dark:bg-orange"
                : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            {t(`labs.freefall.c.${p.id}`)}
          </button>
        ))}
      </div>

      <div className="card space-y-2 p-3.5">
        <LabSlider label={t("labs.freefall.s.h0")} value={h0} min={5} max={50} step={1} display={`${h0} m`} onChange={setH0} />
        <LabSlider label={t("labs.freefall.s.v0")} value={v0} min={0} max={15} step={0.5} display={`${v0} m/s`} onChange={setV0} />
      </div>

      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.freefall.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setPlanet("terre");
          setH0(DEFAULTS.h0);
          setV0(DEFAULTS.v0);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
