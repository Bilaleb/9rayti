"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/store";
import { isCellValidated, CELL_COUPLES, type CellCoupleId } from "@/lib/labs";
import { ChallengeCard, LabPills, LabReadout, LabSlider } from "@/components/labs/LabUi";
import { SimControlsBar } from "@/components/labs/SimControlsBar";
import { LabExplanationAccordion } from "@/components/labs/LabExplanationAccordion";
import { useLiveSim } from "@/hooks/useLiveSim";

export const DEFAULTS = { couple: "zn_cu" as CellCoupleId, c2: 0.5 };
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

const ELECTRON_ROUTE: [number, number][] = [
  [79, 58],
  [79, 28],
  [241, 28],
  [241, 58],
];
const E_SEGS = ELECTRON_ROUTE.slice(1).map((p, i) => {
  const a = ELECTRON_ROUTE[i];
  return { x1: a[0], y1: a[1], x2: p[0], y2: p[1], len: Math.hypot(p[0] - a[0], p[1] - a[1]) };
});
const E_LEN = E_SEGS.reduce((sum, s) => sum + s.len, 0);
function pointOnWire(dist: number) {
  let d = ((dist % E_LEN) + E_LEN) % E_LEN;
  for (const s of E_SEGS) {
    if (d <= s.len) {
      const k = s.len > 0 ? d / s.len : 0;
      return { x: s.x1 + (s.x2 - s.x1) * k, y: s.y1 + (s.y2 - s.y1) * k };
    }
    d -= s.len;
  }
  return { x: ELECTRON_ROUTE[0][0], y: ELECTRON_ROUTE[0][1] };
}

export default function CellLab({ validated, onValidated }: { validated: boolean; onValidated: () => void }) {
  const { t } = useApp();
  const [couple, setCouple] = useState<CellCoupleId>(DEFAULTS.couple);
  const [c2, setC2] = useState(DEFAULTS.c2);

  // Nernst at 25 °C for M2+ + 2 e- : E = E0 + (0.059 / 2) log10([M2+]).
  const e0 = CELL_COUPLES.find((c) => c.id === couple)?.e0 ?? 0;
  const emf = e0 + (0.059 / 2) * Math.log10(c2);
  const valid = isCellValidated(couple);

  const [leftId, rightId] = couple.split("_");
  const left = METALS[leftId] ?? { name: leftId, ion: `${leftId}²⁺` };
  const right = METALS[rightId] ?? { name: rightId, ion: `${rightId}²⁺` };

  const electronRefs = useRef<(SVGCircleElement | null)[]>([]);
  const ionRefs = useRef<(SVGCircleElement | null)[]>([]);
  const phaseRef = useRef(0);

  const drawFrame = (time: number, dt: number) => {
    phaseRef.current += dt * 0.55;
    for (let i = 0; i < 7; i++) {
      const el = electronRefs.current[i];
      if (!el) continue;
      const p = pointOnWire(phaseRef.current + (i / 7) * E_LEN);
      el.setAttribute("cx", p.x.toFixed(2));
      el.setAttribute("cy", p.y.toFixed(2));
    }
    // Ion drift through the salt bridge: cations to the right, anions to the left.
    const span = 84;
    for (let i = 0; i < 4; i++) {
      const el = ionRefs.current[i];
      if (!el) continue;
      const cation = i < 2;
      const p = ((time * 0.35 + i * 0.25) % 1 + 1) % 1;
      const x = cation ? 118 + p * span : 202 - p * span;
      el.setAttribute("cx", x.toFixed(2));
      el.setAttribute("cy", (cation ? 62 : 68).toFixed(2));
      el.setAttribute("opacity", (0.45 + 0.5 * Math.sin(Math.PI * p)).toFixed(3));
    }
  };

  const resetParams = () => {
    setCouple(DEFAULTS.couple);
    setC2(DEFAULTS.c2);
    phaseRef.current = 0;
  };
  const sim = useLiveSim({ onFrame: drawFrame, onReset: resetParams });

  useEffect(() => {
    if (valid && !validated) onValidated();
  }, [valid, validated, onValidated]);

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
          <path d="M 104 106 L 104 72 Q 104 62 114 62 L 206 62 Q 216 62 216 72 L 216 106" fill="none" stroke={ORANGE} strokeWidth="6" strokeOpacity="0.45" strokeLinecap="round" />
          <path d="M 104 106 L 104 72 Q 104 62 114 62 L 206 62 Q 216 62 216 72 L 216 106" fill="none" stroke={ORANGE} strokeWidth="1.6" strokeLinecap="round" />
          {/* Ion drift dots through the salt bridge */}
          {Array.from({ length: 4 }, (_, i) => (
            <circle
              key={i}
              ref={(el) => { ionRefs.current[i] = el; }}
              cx={i < 2 ? 130 + i * 30 : 190 - (i - 2) * 30}
              cy={i < 2 ? 62 : 68}
              r="3"
              fill={i < 2 ? "#ef4444" : "#2563eb"}
              stroke="#fff"
              strokeWidth="0.6"
            />
          ))}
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
          {/* Flowing electron dots */}
          {Array.from({ length: 7 }, (_, i) => {
            const p = pointOnWire(phaseRef.current + (i / 7) * E_LEN);
            return (
              <circle
                key={i}
                ref={(el) => { electronRefs.current[i] = el; }}
                cx={p.x}
                cy={p.y}
                r="2.4"
                fill={GREEN}
                stroke="#fff"
                strokeWidth="0.6"
              />
            );
          })}
          {/* Voltmeter */}
          <circle cx="160" cy="28" r="23" fill={ORANGE} fillOpacity="0.12" stroke={ORANGE} strokeWidth="2" />
          <text x="160" y="23" fontSize="10" fontWeight="800" textAnchor="middle" fill={ORANGE}>V</text>
          <text x="160" y="37" fontSize="8.5" fontWeight="800" textAnchor="middle" fill="currentColor">{emf.toFixed(2)} V</text>
          {/* Metal labels under beakers */}
          <text x="79" y="184" fontSize="9.5" fontWeight="800" textAnchor="middle" fill="currentColor">{left.name}</text>
          <text x="241" y="184" fontSize="9.5" fontWeight="800" textAnchor="middle" fill="currentColor">{right.name}</text>
        </svg>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <LabReadout label={t("labs.cell.r.emf")} value={`${emf.toFixed(2)} V`} accent />
        </div>
      </div>
      <SimControlsBar sim={sim} />
      <LabExplanationAccordion id="tp_cell" />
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
        onReset={sim.reset}
        resetLabel={t("labs.reset")}
      />
    </div>
  );
}
