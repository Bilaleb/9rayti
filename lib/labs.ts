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
  | "tp_solution_ph"
  | "tp_rc"
  | "tp_rl"
  | "tp_lens"
  | "tp_freefall"
  | "tp_pendulum"
  | "tp_diffraction"
  | "tp_doppler"
  | "tp_cell"
  | "tp_tangent"
  | "tp_integral"
  | "tp_sequences"
  | "tp_complex"
  | "tp_binomial"
  | "tp_trig"
  | "tp_asymptotes"
  | "tp_enzyme"
  | "tp_punnett"
  | "tp_osmosis"
  | "tp_immunology"
  | "tp_geology";
export const TP_IDS: TpId[] = [
  "tp_titration",
  "tp_decay",
  "tp_waves",
  "tp_ohm",
  "tp_projectile",
  "tp_solution_ph",
  "tp_rc",
  "tp_rl",
  "tp_lens",
  "tp_freefall",
  "tp_pendulum",
  "tp_diffraction",
  "tp_doppler",
  "tp_cell",
  "tp_tangent",
  "tp_integral",
  "tp_sequences",
  "tp_complex",
  "tp_binomial",
  "tp_trig",
  "tp_asymptotes",
  "tp_enzyme",
  "tp_punnett",
  "tp_osmosis",
  "tp_immunology",
  "tp_geology",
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
  {
    id: "tp_rc",
    titleKey: "labs.rc.title",
    subKey: "labs.rc.sub",
    href: "/labs?tp=tp_rc",
    emoji: "🔌",
  },
  {
    id: "tp_rl",
    titleKey: "labs.rl.title",
    subKey: "labs.rl.sub",
    href: "/labs?tp=tp_rl",
    emoji: "🌀",
  },
  {
    id: "tp_lens",
    titleKey: "labs.lens.title",
    subKey: "labs.lens.sub",
    href: "/labs?tp=tp_lens",
    emoji: "🔭",
  },
  {
    id: "tp_freefall",
    titleKey: "labs.freefall.title",
    subKey: "labs.freefall.sub",
    href: "/labs?tp=tp_freefall",
    emoji: "🍃",
  },
  {
    id: "tp_pendulum",
    titleKey: "labs.pendulum.title",
    subKey: "labs.pendulum.sub",
    href: "/labs?tp=tp_pendulum",
    emoji: "🕊️",
  },
  {
    id: "tp_diffraction",
    titleKey: "labs.diffraction.title",
    subKey: "labs.diffraction.sub",
    href: "/labs?tp=tp_diffraction",
    emoji: "🌈",
  },
  {
    id: "tp_doppler",
    titleKey: "labs.doppler.title",
    subKey: "labs.doppler.sub",
    href: "/labs?tp=tp_doppler",
    emoji: "👤",
  },
  {
    id: "tp_cell",
    titleKey: "labs.cell.title",
    subKey: "labs.cell.sub",
    href: "/labs?tp=tp_cell",
    emoji: "🧪",
  },
  {
    id: "tp_tangent",
    titleKey: "labs.tangent.title",
    subKey: "labs.tangent.sub",
    href: "/labs?tp=tp_tangent",
    emoji: "📈",
  },
  {
    id: "tp_integral",
    titleKey: "labs.integral.title",
    subKey: "labs.integral.sub",
    href: "/labs?tp=tp_integral",
    emoji: "📊",
  },
  {
    id: "tp_sequences",
    titleKey: "labs.sequences.title",
    subKey: "labs.sequences.sub",
    href: "/labs?tp=tp_sequences",
    emoji: "🔢",
  },
  {
    id: "tp_complex",
    titleKey: "labs.complex.title",
    subKey: "labs.complex.sub",
    href: "/labs?tp=tp_complex",
    emoji: "📐",
  },
  {
    id: "tp_binomial",
    titleKey: "labs.binomial.title",
    subKey: "labs.binomial.sub",
    href: "/labs?tp=tp_binomial",
    emoji: "🎲",
  },
  {
    id: "tp_trig",
    titleKey: "labs.trig.title",
    subKey: "labs.trig.sub",
    href: "/labs?tp=tp_trig",
    emoji: "🔺",
  },
  {
    id: "tp_asymptotes",
    titleKey: "labs.asymptotes.title",
    subKey: "labs.asymptotes.sub",
    href: "/labs?tp=tp_asymptotes",
    emoji: "📉",
  },
  {
    id: "tp_enzyme",
    titleKey: "labs.enzyme.title",
    subKey: "labs.enzyme.sub",
    href: "/labs?tp=tp_enzyme",
    emoji: "🧬",
  },
  {
    id: "tp_punnett",
    titleKey: "labs.punnett.title",
    subKey: "labs.punnett.sub",
    href: "/labs?tp=tp_punnett",
    emoji: "🧬",
  },
  {
    id: "tp_osmosis",
    titleKey: "labs.osmosis.title",
    subKey: "labs.osmosis.sub",
    href: "/labs?tp=tp_osmosis",
    emoji: "💧",
  },
  {
    id: "tp_immunology",
    titleKey: "labs.immunology.title",
    subKey: "labs.immunology.sub",
    href: "/labs?tp=tp_immunology",
    emoji: "🛡️",
  },
  {
    id: "tp_geology",
    titleKey: "labs.geology.title",
    subKey: "labs.geology.sub",
    href: "/labs?tp=tp_geology",
    emoji: "🌋",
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
    tp_rc: { fr: "Circuit RC — Charge d'un condensateur", ar: "الدائرة RC — شحن مكثف" },
    tp_rl: { fr: "Circuit RL — Établissement du courant", ar: "الدائرة RL — تكوين التيار" },
    tp_lens: { fr: "Lentille mince convergente", ar: "العدسة الرقيقة المجمعة" },
    tp_freefall: { fr: "Chute libre verticale", ar: "السقوط العمودي" },
    tp_pendulum: { fr: "Pendule simple", ar: "النواس البسيط" },
    tp_diffraction: { fr: "Diffraction de la lumière", ar: "انعراج الضوء" },
    tp_doppler: { fr: "Effet Doppler", ar: "تأثير دوبلر" },
    tp_cell: { fr: "Pile électrochimique", ar: "العمود الكهروكيميائي" },
    tp_tangent: { fr: "Dérivée et tangente", ar: "المشتقة والمماس" },
    tp_integral: { fr: "Somme de Riemann & intégrale", ar: "مجموع ريمان والتكامل" },
    tp_sequences: { fr: "Suites numériques", ar: "المتتاليات العددية" },
    tp_complex: { fr: "Nombres complexes — Plan d'Argand", ar: "الأعداد المركبة — مستوى أرجاند" },
    tp_binomial: { fr: "Loi binomiale B(n, p)", ar: "قانون ثنائي الحدين B(n, p)" },
    tp_trig: { fr: "Cercle trigonométrique", ar: "الدائرة المثلثية" },
    tp_asymptotes: { fr: "Limites & asymptotes", ar: "النهايات والمقاربات" },
    tp_enzyme: { fr: "Activité enzymatique", ar: "نشاط إنزيمي" },
    tp_punnett: { fr: "Échiquier de Punnett", ar: "شبكة بونت" },
    tp_osmosis: { fr: "Osmose et perméabilité cellulaire", ar: "الأسموز ونفاذية الخلية" },
    tp_immunology: { fr: "Immunologie — Réponse immunitaire", ar: "علم المناعة — الاستجابة المناعية" },
    tp_geology: { fr: "Géologie — Tectonique des plaques", ar: "الجيولوجيا — تكتونية الصفائح" },
  };
  return titles[id][lang === "ar" ? "ar" : "fr"];
}

// ---------------------------------------------------------------------------
// Subject sections (3 sections: Physique-Chimie / Mathématiques / SVT)
// ---------------------------------------------------------------------------

export type LabSubjectId = "pc" | "math" | "svt";

export type LabSection = {
  id: LabSubjectId;
  titleKey: string;
  arTitleKey: string;
  count: number;
  labIds: TpId[];
};

export const LAB_SECTIONS: LabSection[] = [
  {
    id: "pc",
    titleKey: "labs.section.pc",
    arTitleKey: "labs.section.pc.ar",
    count: 14,
    labIds: [
      "tp_titration",
      "tp_decay",
      "tp_waves",
      "tp_ohm",
      "tp_projectile",
      "tp_solution_ph",
      "tp_rc",
      "tp_rl",
      "tp_lens",
      "tp_freefall",
      "tp_pendulum",
      "tp_diffraction",
      "tp_doppler",
      "tp_cell",
    ],
  },
  {
    id: "math",
    titleKey: "labs.section.math",
    arTitleKey: "labs.section.math.ar",
    count: 7,
    labIds: ["tp_tangent", "tp_integral", "tp_sequences", "tp_complex", "tp_binomial", "tp_trig", "tp_asymptotes"],
  },
  {
    id: "svt",
    titleKey: "labs.section.svt",
    arTitleKey: "labs.section.svt.ar",
    count: 5,
    labIds: ["tp_enzyme", "tp_punnett", "tp_osmosis", "tp_immunology", "tp_geology"],
  },
];

export function labSubjectOf(id: TpId): LabSubjectId {
  for (const section of LAB_SECTIONS) {
    if (section.labIds.includes(id)) return section.id;
  }
  return "pc";
}

// ---------------------------------------------------------------------------
// New TP validation rules
// ---------------------------------------------------------------------------

// Circuit RC: tau = R * C (C in µF) must reach 0,10 s (±0,01 s).
export const RC_TAU_TARGET = 0.1;
export const RC_TAU_TOLERANCE = 0.01;
export function rcTau(r: number, c: number): number {
  return r * c * 1e-6;
}
export function isRcValidated(r: number, c: number): boolean {
  const tau = rcTau(r, c);
  return Number.isFinite(tau) && Math.abs(tau - RC_TAU_TARGET) <= RC_TAU_TOLERANCE;
}

// Circuit RL: I_p = E / R must reach 0,10 A (±0,005 A).
export const RL_IP_TARGET = 0.1;
export const RL_IP_TOLERANCE = 0.005;
export function rlIp(e: number, r: number): number {
  return e / r;
}
export function isRlValidated(e: number, r: number): boolean {
  const ip = rlIp(e, r);
  return Number.isFinite(ip) && Math.abs(ip - RL_IP_TARGET) <= RL_IP_TOLERANCE;
}

// Thin lens: a real image of the same size has |OA| = 2 f' and gamma = -1.
export const LENS_TOLERANCE_CM = 0.5;
export const LENS_GAMMA_TARGET = -1.0;
export const LENS_GAMMA_TOLERANCE = 0.05;
export function lensImageDistance(o: number, fPrime: number): number {
  if (!(fPrime > 0) || !(o > 0) || o === fPrime) return NaN;
  return (o * fPrime) / (o - fPrime);
}
export function lensMagnification(o: number, fPrime: number): number {
  const v = lensImageDistance(o, fPrime);
  if (!Number.isFinite(v)) return NaN;
  return -v / o;
}
export function isLensValidated(fPrime: number, oa: number): boolean {
  const o = Math.abs(oa);
  const gamma = lensMagnification(o, fPrime);
  return (
    Number.isFinite(gamma) &&
    Math.abs(gamma - LENS_GAMMA_TARGET) <= LENS_GAMMA_TOLERANCE + 1e-9
  );
}

// Free fall: impact time t_f with the chosen planet gravity.
export const FREEFALL_TARGET_T = 2.0;
export const FREEFALL_TOLERANCE = 0.08;
export function freeFallImpactTime(h0: number, v0: number, g: number): number {
  if (!(g > 0) || !Number.isFinite(h0)) return 0;
  const disc = v0 * v0 + 2 * g * h0;
  if (!(disc >= 0)) return 0;
  return (v0 + Math.sqrt(disc)) / g;
}
export function isFreeFallValidated(h0: number, v0: number, g: number): boolean {
  // The challenge is on Earth (g = 9.8 m/s²) with no initial speed.
  if (Math.abs(g - 9.8) > 1e-9 || Math.abs(v0) > 1e-9) return false;
  const tf = freeFallImpactTime(h0, v0, g);
  return Number.isFinite(tf) && Math.abs(tf - FREEFALL_TARGET_T) <= FREEFALL_TOLERANCE;
}

// Simple pendulum: T_0 = 2 pi sqrt(L / g) must reach 2,0 s (±0,05 s).
export const PENDULUM_TARGET_T = 2.0;
export const PENDULUM_TARGET_TOLERANCE = 0.05;
export function pendulumPeriod(length: number, g: number): number {
  if (!(length > 0) || !(g > 0)) return 0;
  return 2 * Math.PI * Math.sqrt(length / g);
}
export function isPendulumValidated(length: number, g: number): boolean {
  // The challenge is on Earth (g = 9.8 m/s²).
  if (Math.abs(g - 9.8) > 1e-9) return false;
  const T = pendulumPeriod(length, g);
  return Number.isFinite(T) && Math.abs(T - PENDULUM_TARGET_T) <= PENDULUM_TARGET_TOLERANCE;
}

// Diffraction: the central spot width L = 2 lambda D / a doubles when a halves or D doubles.
// Reference slit width and screen distance of the lab (a = 0.2 mm, D = 1 m).
// The challenge is "adjust a or D to double L", so the target follows the current lambda:
// target = 2 * width(lambda, reference a, reference D).
export const DIFFRACTION_BASE_A = 0.2;
export const DIFFRACTION_BASE_D = 1;
export const DIFFRACTION_TOLERANCE = 0.05; // 5 %
export function diffractionSpotWidth(lambda: number, a: number, d: number): number {
  if (!(a > 0) || !(d > 0) || !(lambda > 0)) return NaN;
  return (2 * lambda * d) / a;
}
export function diffractionTargetWidth(lambda: number): number {
  return 2 * diffractionSpotWidth(lambda, DIFFRACTION_BASE_A, DIFFRACTION_BASE_D);
}
export function isDiffractionValidated(lambda: number, a: number, d: number): boolean {
  const L = diffractionSpotWidth(lambda, a, d);
  const target = diffractionTargetWidth(lambda);
  return (
    Number.isFinite(L) &&
    Number.isFinite(target) &&
    Math.abs(L - target) <= target * DIFFRACTION_TOLERANCE
  );
}

// Doppler: approaching source (v_s > 0) shifts f above f_0.
export const DOPPLER_WAVE_SPEED = 343;
export function dopplerObservedFrequency(f0: number, vs: number): number {
  if (!(f0 > 0)) return f0;
  // Approaching source (vs > 0) raises f; receding source (vs < 0) lowers f.
  if (vs > 0) return (f0 * DOPPLER_WAVE_SPEED) / (DOPPLER_WAVE_SPEED - vs);
  if (vs < 0) return (f0 * DOPPLER_WAVE_SPEED) / (DOPPLER_WAVE_SPEED - vs);
  return f0;
}
export function isDopplerValidated(f0: number, vs: number): boolean {
  if (!(f0 > 0) || !(vs > 0)) return false;
  return dopplerObservedFrequency(f0, vs) >= 1.2 * f0 - 1e-9;
}

// Electrochemical cell: the maximal EMF couple is Zn/Ag.
export type CellCoupleId = "zn_cu" | "fe_cu" | "zn_ag";
export const CELL_COUPLES: { id: CellCoupleId; e0: number }[] = [
  { id: "zn_cu", e0: 1.1 },
  { id: "fe_cu", e0: 0.44 },
  { id: "zn_ag", e0: 1.66 },
];
export function isCellValidated(couple: CellCoupleId | null): boolean {
  return couple === "zn_ag";
}

// Tangent slope |f'(x0)| <= 0,1 (horizontal tangent).
export type TangentFnId = "x2" | "cubic" | "ln";
export function tangentSlope(fn: TangentFnId, x: number): number {
  if (fn === "x2") return 2 * x;
  if (fn === "cubic") return 3 * x * x - 3;
  return 1 / x;
}
export function isTangentValidated(fn: TangentFnId, x0: number): boolean {
  if (fn === "ln" && !(x0 > 0)) return false;
  const slope = tangentSlope(fn, x0);
  return Number.isFinite(slope) && Math.abs(slope) <= 0.1 + 1e-9;
}

// Riemann sum: relative error |S_n - I| / I <= 5%.
export type IntegralFnId = "x2/4" | "sqrt";
export function integralExact(b: number, fn: IntegralFnId): number {
  if (fn === "x2/4") return (b * b * b) / 12;
  return (2 / 3) * Math.sqrt(b) * b;
}
export function integralRiemannSum(b: number, fn: IntegralFnId, n: number): number {
  if (!(n > 0) || !(b > 0)) return 0;
  const w = b / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const mid = ((i + 0.5) / n) * b;
    sum += (fn === "x2/4" ? (mid * mid) / 4 : Math.sqrt(mid)) * w;
  }
  return sum;
}
export function integralRelativeError(b: number, fn: IntegralFnId, n: number): number {
  const exact = integralExact(b, fn);
  if (!(exact > 0)) return 0;
  return Math.abs(integralRiemannSum(b, fn, n) - exact) / exact;
}
export function isIntegralValidated(b: number, fn: IntegralFnId, n: number): boolean {
  return integralRelativeError(b, fn, n) <= 0.05 + 1e-9;
}

// Sequences: a geometric sequence converges to 0 when |q| < 1.
export type SeqModeId = "arith" | "geom";
export function seqTerm(mode: SeqModeId, u0: number, r: number, k: number): number {
  if (mode === "arith") return u0 + (k - 1) * r;
  return u0 * Math.pow(r, k - 1);
}
export function isSequencesValidated(mode: SeqModeId, r: number): boolean {
  if (mode !== "geom") return false;
  return Math.abs(r) < 1;
}

// Complex plane: z on the unit circle with arg(z) = pi/2 (z = i).
export function isComplexValidated(a: number, b: number): boolean {
  const z = Math.hypot(a, b);
  const arg = Math.atan2(b, a);
  return Math.abs(z - 1) <= 1e-6 && Math.abs(arg - Math.PI / 2) <= 1e-6;
}

// Binomial law: E(X) = n p must reach 6,0 (±0,1).
export const BINOMIAL_E_TARGET = 6.0;
export const BINOMIAL_E_TOLERANCE = 0.1;
export function isBinomialValidated(n: number, p: number): boolean {
  const e = n * p;
  return Math.abs(e - BINOMIAL_E_TARGET) <= BINOMIAL_E_TOLERANCE;
}

// Trig: sin(theta) = cos(theta) in [0, pi/2] means theta = 45 deg.
export function isTrigValidated(thetaDeg: number): boolean {
  return Math.abs(thetaDeg - 45) <= 0.5;
}

// Rational function: horizontal asymptote y = a / c must reach 2,0.
export type AsymptoteFnId = "rat" | "inv";
export function isAsymptotesValidated(fn: AsymptoteFnId, a: number, c: number): boolean {
  if (fn !== "rat") return false;
  if (!(Math.abs(c) > 1e-9)) return false;
  return Math.abs(a / c - 2) <= 0.1;
}

// Enzyme kinetics: velocity peaks near 37 degC and pH 7.
export function enzymeVelocity(t: number, ph: number, s: number): number {
  const temp = Math.exp(-((t - 37) ** 2) / (2 * 15 * 15));
  const phf = Math.exp(-((ph - 7) ** 2) / (2 * 2.5 * 2.5));
  return temp * phf * (s / 100);
}
export function isEnzymeValidated(t: number, ph: number, s: number): boolean {
  return enzymeVelocity(t, ph, s) >= 0.9 - 1e-9;
}

// Punnett crosses: Aa x aa gives exactly 50% recessive phenotype [a].
export type PunnettCrossId = "het_het" | "het_hom" | "hom_hom" | "hom_het";
export function isPunnettValidated(cross: PunnettCrossId | null): boolean {
  return cross === "het_hom";
}

// Osmosis: isotonic when |C_ext - C_int| <= 0,05.
export const OSMOSIS_C_INT = 0.9;
export const OSMOSIS_TOLERANCE = 0.05;
export type OsmosisState = "turgescence" | "isotonie" | "plasmolyse";
export function osmosisState(cExt: number): OsmosisState {
  if (Math.abs(cExt - OSMOSIS_C_INT) <= OSMOSIS_TOLERANCE) return "isotonie";
  return cExt > OSMOSIS_C_INT ? "plasmolyse" : "turgescence";
}
export function isOsmosisValidated(cExt: number): boolean {
  return Math.abs(cExt - OSMOSIS_C_INT) <= OSMOSIS_TOLERANCE;
}

// Immunology: the secondary response (2nd contact) peak is at day 25.
export type ImmunologyModeId = "primary" | "secondary";
export const IMMUNOLOGY_PEAK_DAY = 25;
export const IMMUNOLOGY_PEAK_TOLERANCE = 1;
export function isImmunologyValidated(mode: ImmunologyModeId | null, time: number): boolean {
  return (
    mode === "secondary" &&
    Number.isFinite(time) &&
    Math.abs(time - IMMUNOLOGY_PEAK_DAY) <= IMMUNOLOGY_PEAK_TOLERANCE
  );
}

// Geology: collision mode and at least 30 Ma.
export type GeologyModeId = "subduction" | "collision" | "dorsale";
export const GEOLOGY_MIN_TIME_MA = 30;
export function isGeologyValidated(mode: GeologyModeId | null, time: number): boolean {
  return mode === "collision" && time >= GEOLOGY_MIN_TIME_MA;
}
