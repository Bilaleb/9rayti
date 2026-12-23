import type { Lang, Lesson } from "./types";

/** Versioned localStorage key for validated virtual labs (TP). */
export const LABS_KEY = "9rayti_labs_v1";
export const LABS_EVENT = "9rayti:labs-changed";

export type TpId = "tp_titration" | "tp_decay" | "tp_waves";
export const TP_IDS: TpId[] = ["tp_titration", "tp_decay", "tp_waves"];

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
// Lesson → lab mapping (PC / Chimie lessons)
// ---------------------------------------------------------------------------

export function labForLesson(lesson: Pick<Lesson, "slug" | "subject">): TpId | null {
  if (lesson.subject !== "pc") return null;
  const slug = lesson.slug.toLowerCase();
  if (/(radioactiv|noyaux|nucleaire|decroissance)/.test(slug)) return "tp_decay";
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
  };
  return titles[id][lang === "ar" ? "ar" : "fr"];
}
