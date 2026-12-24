"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isCellValidated, CELL_COUPLES, type CellCoupleId } from "@/lib/labs";
import { ChallengeCard, LabPills, LabReadout, LabSlider } from "@/components/labs/LabUi";

const DEFAULTS = { couple: "zn_ag" as CellCoupleId, c2: 0.5 };
const W = 320;
const H = 190;
const nf = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "0");
const ORANGE = "#f97316";
const GREEN = "#10b981";
const BLUE = "#0ea5e9";

const METALS: Record<string, { name: string; ion: string }> = {
  zn: { name: "Zn", ion: "Zn²⁺" },
  fe: { name: "Fe", ion: "Fe²⁺" },
  cu: { name: "Cu", ion: "Cu²⁺" },
  ag: { name: "Ag", ion: "Ag⁺" },
};

export default function CellLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [couple, setCouple] = useState<CellCoupleId>(DEFAULTS.couple);
  const [c2, setC2] = useState(DEFAULTS.c2);

  // Nernst at 25 °C for M2+ + 2 e- : E = E0 + (0.059 / 2) log10([M2+]).
  const e0 = CELL_COUPLES.find((c) => c.id === couple)?.e0 ?? 0;
  const emf = e0 + (0.059 / 2) * Math.log10(c2);
  const valid = isCellValidated(couple);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const [leftId, rightId] = couple.split("_");
  const left = METALS[leftId] ?? { name: leftId, ion: `${leftId}²⁺` };
  const right = METALS[rightId] ?? { name: rightId, ion: `${rightId}²⁺` };

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.cell.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.cell.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.cell.chart")}
        >
          {/* Beakers */}
          <path d="M 30 84 L 30 166 Q 30 172 36 172 L 122 172 Q 128 172 128 166 L 128 84" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M 192 84 L 192 166 Q 192 172 198 172 L 284 172 Q 290 172 290 166 L 290 84" fill="none" stroke="currentColor" strokeWidth="1.5" />
          {/* Solutions */}
          <rect x="32" y="104" width="94" height="66" rx="3" fill={BLUE} fillOpacity="0.24" />
          <line x1="32" x2="126" y1="104" y2="104" stroke={BLUE} strokeWidth="1.3" />
          <rect x="194" y="104" width="94" height="66" rx="3" fill={BLUE} fillOpacity="0.24" />
          <line x1="194" x2="288" y1="104" y2="104" stroke={BLUE} strokeWidth="1.3" />
          {/* Salt bridge */}
          <path
            d="M 104 106 L 104 72 Q 104 62 114 62 L 206 62 Q 216 62 216 72 L 216 106"
            fill="none"
            stroke={ORANGE}
            strokeWidth="6"
            strokeOpacity="0.45"
            strokeLinecap="round"
          />
          <path
            d="M 104 106 L 104 72 Q 104 62 114 62 L 206 62 Q 216 62 216 72 L 216 106"
            fill="none"
            stroke={ORANGE}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Electrodes */}
          <rect x="73" y="58" width="12" height="106" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
          <rect x="235" y="58" width="12" height="106" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
          <text x="79" y="156" fontSize="9" fontWeight="800" textAnchor="middle" fill="#0f172a">{left.name}</text>
          <text x="241" y="156" fontSize="9" fontWeight="800" textAnchor="middle" fill="#0f172a">{right.name}</text>
          {/* Ions */}
          <text x="40" y="124" fontSize="9" fontWeight="700" fill={BLUE}>{left.ion}</text>
          <text x="280" y="124" fontSize="9" fontWeight="700" textAnchor="end" fill={BLUE}>{right.ion}</text>
          {/* External wire */}
          <path d="M 79 58 L 79 28 L 137 28" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M 183 28 L 241 28 L 241 58" fill="none" stroke="currentColor" strokeWidth="1.6" />
          {/* Electron flow (anode -> cathode) */}
          <polygon points="112,23.5 121,28 112,32.5" fill={GREEN} />
          <polygon points="216,23.5 225,28 216,32.5" fill={GREEN} />
          <text x="92" y="19" fontSize="9" fontWeight="800" fill={GREEN}>e⁻</text>
          <text x="200" y="19" fontSize="9" fontWeight="800" fill={GREEN}>e⁻</text>
          {/* Voltmeter */}
          <circle cx="160" cy="28" r="23" fill={ORANGE} fillOpacity="0.12" stroke={ORANGE} strokeWidth="2" />
          <text x="160" y="23" fontSize="10" fontWeight="800" textAnchor="middle" fill={ORANGE}>V</text>
          <text x="160" y="37" fontSize="8.5" fontWeight="800" textAnchor="middle" fill="currentColor">{emf.toFixed(2)} V</text>
          {/* Metal labels under beakers */}
          <text x="79" y="186" fontSize="9.5" fontWeight="800" textAnchor="middle" fill="currentColor">{left.name}</text>
          <text x="241" y="186" fontSize="9.5" fontWeight="800" textAnchor="middle" fill="currentColor">{right.name}</text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.cell.r.emf")} value={`${emf.toFixed(2)} V`} accent />
        </div>
      </div>
      <div className="card space-y-2 p-3.5">
        <p className="text-[11.5px] font-bold text-navy dark:text-slate-100">{t("labs.cell.c.couple")}</p>
        <LabPills
          label={t("labs.cell.c.couple")}
          value={couple}
          options={CELL_COUPLES.map((c) => ({ id: c.id, label: t(`labs.cell.c.${c.id}`) }))}
          onChange={setCouple}
        />
        <LabSlider label={t("labs.cell.s.c2")} value={c2} min={0.01} max={2} step={0.01} display={`${c2} mol/L`} onChange={setC2} />
      </div>
      <ChallengeCard
        title={t("labs.challenge")}
        text={t("labs.cell.challenge")}
        validated={validated}
        validatedLabel={t("labs.validated")}
        doneText={t("labs.tpDone")}
        onReset={() => {
          setCouple(DEFAULTS.couple);
          setC2(DEFAULTS.c2);
        }}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
