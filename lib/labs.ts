import type { Lang, Lesson } from "./types";

/** Versioned localStorage key for validated virtual labs (TP). */
export const LABS_KEY = "9rayti_labs_v1";
export const LABS_EVENT = "9rayti:labs-changed";

export type TpId =
  | "tp_titration"
  | "tp_decay"
  | "tp_waves"
  | "tp_ohm"
  | "tp_projectile"
  | "tp_solution_ph";
export const TP_IDS: TpId[] = [
  "tp_titration",
  "tp_decay",
  "tp_waves",
  "tp_ohm",
  "tp_projectile",
  "tp_solution_ph",
];

export type LabMeta = {
  id: TpId;
  titleKey: string;
  subKey: string;
  href: string;
  emoji: string;
};

export const LAB_META: LabMeta[] = [
  {
    id: "tp_titration",
    titleKey: "labs.titration.title",
    subKey: "labs.titration.sub",
    href: "/labs?tp=tp_titration",
    emoji: "🧪",
  },
  {
    id: "tp_decay",
    titleKey: "labs.decay.title",
    subKey: "labs.decay.sub",
    href: "/labs?tp=tp_decay",
    emoji: "☢️",
  },
  {
    id: "tp_waves",
    titleKey: "labs.waves.title",
    subKey: "labs.waves.sub",
    href: "/labs?tp=tp_waves",
    emoji: "🌊",
  },
  {
    id: "tp_ohm",
    titleKey: "labs.ohm.title",
    subKey: "labs.ohm.sub",
    href: "/labs?tp=tp_ohm",
    emoji: "⚡",
  },
  {
    id: "tp_projectile",
    titleKey: "labs.projectile.title",
    subKey: "labs.projectile.sub",
    href: "/labs?tp=tp_projectile",
    emoji: "🎯",
  },
  {
    id: "tp_solution_ph",
    titleKey: "labs.solutionph.title",
    subKey: "labs.solutionph.sub",
    href: "/labs?tp=tp_solution_ph",
    emoji: "💧",
  },
];

function isTpId(value: unknown): value is TpId {
  return typeof value === "string" && (TP_IDS as string[]).includes(value);
}

export function loadLabProgress(): TpId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(LABS_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return Array.from(new Set(raw.filter(isTpId)));
  } catch {
    return [];
  }
}

export function isTpValidated(id: TpId): boolean {
  return loadLabProgress().includes(id);
}

function persist(ids: TpId[]): TpId[] {
  const clean = Array.from(new Set(ids.filter(isTpId)));
  if (typeof window === "undefined") return clean;
  try {
    localStorage.setItem(LABS_KEY, JSON.stringify(clean));
    window.dispatchEvent(new CustomEvent(LABS_EVENT));
  } catch {
    /* storage unavailable */
  }
  return clean;
}

export function markTpValidated(id: TpId): TpId[] {
  const current = loadLabProgress();
  if (current.includes(id)) return current;
  return persist([...current, id]);
}

export function clearLabProgress(): TpId[] {
  return persist([]);
}

// ---------------------------------------------------------------------------
// 1. Acid-base titration (strong acid / strong base, 25 °C)
// ---------------------------------------------------------------------------

export const TITRATION_VB_MAX = 30;
export const TITRATION_TOLERANCE = 0.5;

/** Equivalence volume V_BE = C_A · V_A / C_B. */
export function titrationVbe(ca: number, va: number, cb: number): number {
  if (!(cb > 0)) return Infinity;
  return (ca * va) / cb;
}

/** pH of a strong acid / strong base mixture (volumes in mL, concentrations in mol/L). */
export function titrationPh(ca: number, va: number, cb: number, vb: number): number {
  const total = va + vb;
  if (!(total > 0)) return 7;
  const excessAcid = ca * va - cb * vb; // mmol
  if (excessAcid > 1e-9) {
    const h = excessAcid / total; // mol/L
    return Math.max(0, Math.min(14, -Math.log10(h)));
  }
  if (excessAcid < -1e-9) {
    const oh = -excessAcid / total;
    return Math.max(0, Math.min(14, 14 + Math.log10(oh)));
  }
  return 7;
}

export function titrationCurve(
  ca: number,
  va: number,
  cb: number,
  vbMax = TITRATION_VB_MAX,
  samples = 121
): { v: number; ph: number }[] {
  const points: { v: number; ph: number }[] = [];
  for (let i = 0; i < samples; i++) {
    const v = (vbMax * i) / (samples - 1);
    points.push({ v, ph: titrationPh(ca, va, cb, v) });
  }
  return points;
}

/** Mini-challenge: reach the equivalence point (±0,5 mL) within slider range. */
export function isTitrationValidated(
  va: number,
  ca: number,
  cb: number,
  vb: number
): boolean {
  const vbe = titrationVbe(ca, va, cb);
  if (!Number.isFinite(vbe) || vbe > TITRATION_VB_MAX) return false;
  return Math.abs(vb - vbe) <= TITRATION_TOLERANCE;
}

// ---------------------------------------------------------------------------
// 2. Radioactive decay
// ---------------------------------------------------------------------------

export const DECAY_TIME_MAX = 40;

export type DecayUnit = "s" | "day" | "year";

export function decayLambda(halfLife: number): number {
  if (!(halfLife > 0)) return 0;
  return Math.LN2 / halfLife;
}

/** N(t) = N_0 · e^(−λ t), with λ = ln 2 / t½. */
export function decayRemaining(n0: number, halfLife: number, t: number): number {
  return n0 * Math.exp(-decayLambda(halfLife) * t);
}

/** Percentage of initial nuclei still present after time t. */
export function decayPercent(halfLife: number, t: number): number {
  return 100 * Math.exp(-decayLambda(halfLife) * t);
}

export function decayCurve(
  n0: number,
  halfLife: number,
  tMax = DECAY_TIME_MAX,
  samples = 121
): { t: number; n: number }[] {
  const points: { t: number; n: number }[] = [];
  for (let i = 0; i < samples; i++) {
    const t = (tMax * i) / (samples - 1);
    points.push({ t, n: decayRemaining(n0, halfLife, t) });
  }
  return points;
}

/** Mini-challenge: about 25 % of the initial nuclei remain (t ≈ 2 t½). */
export function isDecayValidated(halfLife: number, t: number): boolean {
  const pct = decayPercent(halfLife, t);
  return pct >= 23 && pct <= 27;
}

// ---------------------------------------------------------------------------
// 3. Mechanical waves
// ---------------------------------------------------------------------------

/** Wavelength λ = v / f. */
export function waveWavelength(v: number, f: number): number {
  if (!(f > 0)) return Infinity;
  return v / f;
}

/** Period T = 1 / f. */
export function wavePeriod(f: number): number {
  if (!(f > 0)) return Infinity;
  return 1 / f;
}

/** Mini-challenge: tune v and f to get λ = 2,0 m (±0,06 m). */
export function isWavesValidated(v: number, f: number): boolean {
  const lambda = waveWavelength(v, f);
  return Number.isFinite(lambda) && Math.abs(lambda - 2) <= 0.06;
}

// ---------------------------------------------------------------------------
// 4. Ohm's law (resistor circuit)
// ---------------------------------------------------------------------------

export const OHM_U_MAX = 24;
export const OHM_R_MIN = 10;
export const OHM_R_MAX = 120;
export const OHM_TARGET_CURRENT = 0.2;
export const OHM_TOLERANCE = 0.01;

/** Current I = U / R (A). */
export function ohmCurrent(u: number, r: number): number {
  if (!(r > 0)) return Infinity;
  return u / r;
}

/** Electrical power P = U · I = U² / R (W). */
export function ohmPower(u: number, r: number): number {
  const i = ohmCurrent(u, r);
  return Number.isFinite(i) ? u * i : 0;
}

/** Mini-challenge: reach I = 0,20 A (±0,01 A). */
export function isOhmValidated(u: number, r: number): boolean {
  const i = ohmCurrent(u, r);
  return Number.isFinite(i) && Math.abs(i - OHM_TARGET_CURRENT) <= OHM_TOLERANCE;
}

// ---------------------------------------------------------------------------
// 5. Projectile launched horizontally from a height h
// ---------------------------------------------------------------------------

export const PROJECTILE_G = 9.8;
export const PROJECTILE_TARGET_RANGE = 40;
export const PROJECTILE_TOLERANCE = 1;

/** Fall time t = sqrt(2h / g). */
export function projectileTime(h: number, g = PROJECTILE_G): number {
  if (!(h > 0) || !(g > 0)) return 0;
  return Math.sqrt((2 * h) / g);
}

/** Horizontal range x = v₀ · t = v₀ · sqrt(2h / g). */
export function projectileRange(v0: number, h: number, g = PROJECTILE_G): number {
  return v0 * projectileTime(h, g);
}

export function projectilePath(
  v0: number,
  h: number,
  g = PROJECTILE_G,
  samples = 81
): { x: number; y: number; t: number }[] {
  const total = projectileTime(h, g);
  const points: { x: number; y: number; t: number }[] = [];
  for (let i = 0; i < samples; i++) {
    const t = (total * i) / (samples - 1);
    const x = v0 * t;
    const y = Math.max(0, h - 0.5 * g * t * t);
    points.push({ x, y, t });
  }
  return points;
}

/** Mini-challenge: hit the target at x = 40 m (±1 m). */
export function isProjectileValidated(v0: number, h: number): boolean {
  const range = projectileRange(v0, h);
  return Number.isFinite(range) && Math.abs(range - PROJECTILE_TARGET_RANGE) <= PROJECTILE_TOLERANCE;
}

// ---------------------------------------------------------------------------
// 6. Solutions and pH (strong acid / strong base, dilution)
// ---------------------------------------------------------------------------

export type SolutionKind = "acid" | "base";

export const SOLUTION_V_MIN = 100;
export const SOLUTION_V_MAX = 1000;
export const SOLUTION_PH_TARGET = 3;
export const SOLUTION_PH_TOLERANCE = 0.05;

/** Concentration C = n / V (mmol/mL = mol/L). */
export function solutionConcentration(nMmol: number, vMl: number): number {
  if (!(nMmol > 0) || !(vMl > 0)) return 0;
  return nMmol / vMl;
}

/** pH of a strong acid or strong base solution at 25 °C. */
export function solutionPh(
  nMmol: number,
  vMl: number,
  kind: SolutionKind = "acid"
): number {
  const c = solutionConcentration(nMmol, vMl);
  if (!(c > 0)) return kind === "acid" ? 0 : 14;
  const ph = kind === "acid" ? -Math.log10(c) : 14 + Math.log10(c);
  return Math.max(0, Math.min(14, ph));
}

export function solutionPhCurve(
  nMmol: number,
  kind: SolutionKind = "acid",
  vMin = SOLUTION_V_MIN,
  vMax = SOLUTION_V_MAX,
  samples = 121
): { v: number; ph: number }[] {
  const points: { v: number; ph: number }[] = [];
  for (let i = 0; i < samples; i++) {
    const v = vMin + ((vMax - vMin) * i) / (samples - 1);
    points.push({ v, ph: solutionPh(nMmol, v, kind) });
  }
  return points;
}

/** Mini-challenge: dilute the acid to reach pH = 3,0 (±0,05). */
export function isSolutionPhValidated(
  nMmol: number,
  vMl: number,
  kind: SolutionKind = "acid"
): boolean {
  if (kind !== "acid") return false;
  const ph = solutionPh(nMmol, vMl, kind);
  return Math.abs(ph - SOLUTION_PH_TARGET) <= SOLUTION_PH_TOLERANCE;
}

// ---------------------------------------------------------------------------
// Lesson → lab mapping (PC / Chimie lessons)
// ---------------------------------------------------------------------------

export function labForLesson(lesson: Pick<Lesson, "slug" | "subject">): TpId | null {
  if (lesson.subject !== "pc") return null;
  const slug = lesson.slug.toLowerCase();
  if (/(radioactiv|noyaux|nucleaire|decroissance)/.test(slug)) return "tp_decay";
  if (/(newton|mouvements-plans|projectile|balistique|chute|2bac-mecanique)/.test(slug)) {
    return "tp_projectile";
  }
  if (/(dipole|rlc|ohm|electrocinetique|circuit-electrique)/.test(slug)) return "tp_ohm";
  if (/(solution|mole|concentration|dilution)/.test(slug)) return "tp_solution_ph";
  if (/(acide|chimie-acides|equilibre-chimique|dosage|titrage|cc-reactions|cinetique)/.test(slug)) {
    return "tp_titration";
  }
  if (/(onde|modulation)/.test(slug)) return "tp_waves";
  return null;
}

export function labMetaFor(id: TpId): LabMeta {
  return LAB_META.find((m) => m.id === id) ?? LAB_META[0];
}

export function labTitle(id: TpId, lang: Lang): string {
  const titles: Record<TpId, { fr: string; ar: string }> = {
    tp_titration: { fr: "Titrage acido-basique", ar: "المعايرة حمض-قاعدة" },
    tp_decay: { fr: "Décroissance radioactive", ar: "التناقص الإشعاعي" },
    tp_waves: { fr: "Ondes mécaniques", ar: "الموجات الميكانيكية" },
    tp_ohm: { fr: "Loi d'Ohm", ar: "قانون أوم" },
    tp_projectile: { fr: "Mouvement d'un projectile", ar: "حركة مقذوف" },
    tp_solution_ph: { fr: "Solutions et pH", ar: "المحاليل و pH" },
  };
  return titles[id][lang === "ar" ? "ar" : "fr"];
}
