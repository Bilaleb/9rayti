"use client";

import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { isPunnettValidated, type PunnettCrossId } from "@/lib/labs";
import { ChallengeCard, LabPills, LabReadout } from "@/components/labs/LabUi";

const DEFAULTS = { couple: "het_het" as PunnettCrossId };
const W = 320;
const H = 190;

// Share (%) of the recessive phenotype [a] for each cross.
const RECESSIVE_PCT: Record<PunnettCrossId, number> = {
  het_het: 25,
  het_hom: 50,
  hom_hom: 0,
  hom_het: 0,
};

// Gametes of parent 1 (columns) and parent 2 (rows).
const CROSSES: Record<PunnettCrossId, { cols: [string, string]; rows: [string, string] }> = {
  het_het: { cols: ["A", "a"], rows: ["A", "a"] },
  het_hom: { cols: ["A", "a"], rows: ["a", "a"] },
  hom_hom: { cols: ["A", "A"], rows: ["a", "a"] },
  hom_het: { cols: ["A", "A"], rows: ["A", "a"] },
};

const ORANGE = "#f97316";
const GREEN = "#10b981";

export default function PunnettLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [couple, setCouple] = useState<PunnettCrossId>(DEFAULTS.couple);
  const recessive = RECESSIVE_PCT[couple];
  const dominant = 100 - recessive;
  const valid = isPunnettValidated(couple);
  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

  const cross = CROSSES[couple];
  const cell = 46;
  const rowLabelW = 24;
  const gridX = 104;
  const cellsX = gridX + rowLabelW;
  const headY = 8;
  const cellsY = headY + 24;

  const grid = cross.rows.map((rowAllele, r) =>
    cross.cols.map((colAllele, c) => {
      const aCount = (rowAllele === "A" ? 1 : 0) + (colAllele === "A" ? 1 : 0);
      const genotype = aCount === 2 ? "AA" : aCount === 1 ? "Aa" : "aa";
      const isDominant = aCount > 0;
      return { r, c, genotype, isDominant, color: isDominant ? ORANGE : GREEN };
    })
  );
  const flat = grid.flat();

  const badge = (allele: string, cx: number, cy: number, key: string) => {
    const color = allele === "A" ? ORANGE : GREEN;
    return (
      <g key={key}>
        <circle cx={cx} cy={cy} r="10.5" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.5" />
        <text x={cx} y={cy + 4} fontSize="11" fontWeight="800" textAnchor="middle" fill={color}>
          {allele}
        </text>
      </g>
    );
  };

  const bars = [
    { label: "[A]", pct: dominant, color: ORANGE, y: 148 },
    { label: "[a]", pct: recessive, color: GREEN, y: 171 },
  ];

  return (
    <div className="space-y-3">
      <div className="card overflow-hidden p-3.5">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">{t("labs.punnett.title")}</h2>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("labs.punnett.sub")}</p>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ direction: "ltr" }}
          className="mt-2 h-auto w-full text-slate-500 dark:text-slate-300"
          role="img"
          aria-label={t("labs.punnett.chart")}
        >
          {/* Corner cross */}
          <text x={gridX + rowLabelW / 2} y={headY + 16} fontSize="13" fontWeight="800" textAnchor="middle" fill="currentColor">
            ×
          </text>
          {/* Gamete badges */}
          {cross.cols.map((allele, c) => badge(allele, cellsX + cell * c + cell / 2, headY + 12, `col-${c}`))}
          {cross.rows.map((allele, r) => badge(allele, gridX + rowLabelW / 2, cellsY + cell * r + cell / 2, `row-${r}`))}
          {/* 2x2 grid */}
          {flat.map((g) => {
            const x = cellsX + cell * g.c + 2;
            const y = cellsY + cell * g.r + 2;
            return (
              <g key={`${g.r}-${g.c}`}>
                <rect x={x} y={y} width={cell - 4} height={cell - 4} rx="9" fill={g.color} fillOpacity="0.18" stroke={g.color} strokeWidth="1.6" />
                <text
                  x={x + (cell - 4) / 2}
                  y={y + (cell - 4) / 2 + 5}
                  fontSize="14.5"
                  fontWeight="800"
                  textAnchor="middle"
                  fill={g.color}
                >
                  {g.genotype}
                </text>
              </g>
            );
          })}
          {/* Phenotypic bars */}
          {bars.map((b) => {
            const barW = (220 * b.pct) / 100;
            return (
              <g key={b.label}>
                <text x="8" y={b.y + 3} fontSize="9.5" fontWeight="800" fill={b.color}>
                  {b.label}
                </text>
                <rect x="38" y={b.y - 9} width="220" height="13" rx="5" fill="currentColor" fillOpacity="0.1" />
                {barW > 0 && <rect x="38" y={b.y - 9} width={barW} height="13" rx="5" fill={b.color} fillOpacity="0.85" />}
                <text x="264" y={b.y + 2.5} fontSize="9" fontWeight="800" fill="currentColor">
                  {b.pct}%
                </text>
              </g>
            );
          })}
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
