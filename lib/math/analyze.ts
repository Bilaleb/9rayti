import {
  cleanNumber,
  compileExpression,
  formatNumber,
  normalizeExpression,
  type AngleMode,
  type CompiledExpression,
} from "./evaluator";
import { differentiateExpression } from "./derivative";
import {
  extractConstraints,
  type ExpressionConstraints,
} from "./constraints";
import {
  analyzeFunctionVariations,
  buildFunctionGrid,
  refineBoundary,
  type DerivativeSignTable,
  type VariationSummary,
} from "./variations";

const MAX_VERTICAL_ASYMPTOTES = 6;
const MAX_LIMIT_ROWS = MAX_VERTICAL_ASYMPTOTES * 2 + 2;

export type FunctionFamily =
  | "polynomial"
  | "rational"
  | "exponential"
  | "logarithmic"
  | "trigonometric"
  | "radical"
  | "absolute"
  | "constant"
  | "other";

export type Interval = {
  min: number;
  max: number;
  minOpen?: boolean;
  maxOpen?: boolean;
};

export type Extremum = { x: number; y: number; kind: "max" | "min" };

export type FunctionAnalysis = {
  family: FunctionFamily;
  degree: number | null;
  domain: Interval[];
  parity: "even" | "odd" | "none";
  roots: number[];
  yIntercept: number | null;
  extrema: Extremum[];
  asymptotes: { vertical: number[]; horizontal: number[] };
  limits: { at: string; value: number | null }[];
  derivative: string | null;
  signTable: DerivativeSignTable | null;
  variationSummary: VariationSummary | null;
  expression: string;
};

function detectFamily(source: string): { family: FunctionFamily; degree: number | null } {
  const text = normalizeExpression(source).toLowerCase();
  const hasX = /x/.test(text);
  if (!hasX) return { family: "constant", degree: 0 };
  if (/\b(sin|cos|tan|asin|acos|atan)\s*\(/.test(text)) {
    return { family: "trigonometric", degree: null };
  }
  if (/\b(ln|log|log10|log2)\s*\(/.test(text)) {
    return { family: "logarithmic", degree: null };
  }
  if (/\bexp\s*\(/.test(text) || /e\s*\^/.test(text)) {
    return { family: "exponential", degree: null };
  }
  if (/\bsqrt\s*\(/.test(text)) return { family: "radical", degree: null };
  if (/\babs\s*\(/.test(text) || /\|x/.test(text)) {
    return { family: "absolute", degree: null };
  }
  if (/\/[^+\-]*x/.test(text)) return { family: "rational", degree: null };
  const powers = Array.from(text.matchAll(/x\s*\^\s*(\d+)/g)).map((m) => Number(m[1]));
  if (powers.length) {
    return { family: "polynomial", degree: Math.max(...powers) };
  }
  if (/\bx\b/.test(text)) return { family: "polynomial", degree: 1 };
  return { family: "other", degree: null };
}

function samplePoints(fn: CompiledExpression, xs: number[]) {
  const out: { x: number; y: number }[] = [];
  for (const x of xs) {
    const y = fn.evaluate(x);
    if (Number.isFinite(y)) out.push({ x, y });
  }
  return out;
}

function buildDomainFromGrid(
  fn: CompiledExpression,
  xs: number[]
): Interval[] {
  const flags = xs.map((x) => Number.isFinite(fn.evaluate(x)));
  const isDefined = (x: number) => Number.isFinite(fn.evaluate(x));
  const intervals: Interval[] = [];
  let i = 0;
  while (i < xs.length) {
    while (i < xs.length && !flags[i]) i++;
    if (i >= xs.length) break;
    const i0 = i;
    while (i + 1 < xs.length && flags[i + 1]) i++;
    const i1 = i;
    let min: number;
    let minOpen: boolean;
    if (i0 === 0) {
      min = -Infinity;
      minOpen = true;
    } else {
      min = refineBoundary(isDefined, xs[i0 - 1], xs[i0]);
      minOpen = !isDefined(cleanNumber(min));
    }
    let max: number;
    let maxOpen: boolean;
    if (i1 === xs.length - 1) {
      max = Infinity;
      maxOpen = true;
    } else {
      max = refineBoundary(isDefined, xs[i1 + 1], xs[i1]);
      maxOpen = !isDefined(cleanNumber(max));
    }
    if (max >= min) intervals.push({ min, max, minOpen, maxOpen });
    i++;
  }
  return intervals;
}

function domainFromConstraints(constraints: ExpressionConstraints): Interval[] {
  return constraints.ranges.map((range) => ({
    min: range.from,
    max: range.to,
    minOpen: range.fromOpen,
    maxOpen: range.toOpen,
  }));
}

function bisect(
  fn: CompiledExpression,
  a: number,
  b: number,
  fa: number
): number | null {
  let low = a;
  let high = b;
  let value = fa;
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    const fmid = fn.evaluate(mid);
    if (!Number.isFinite(fmid)) return null;
    if (Math.abs(fmid) < 1e-9 || high - low < 1e-9) return mid;
    if (value * fmid < 0) {
      high = mid;
    } else {
      low = mid;
      value = fmid;
    }
  }
  return (low + high) / 2;
}

function refineRootMinimum(
  fn: CompiledExpression,
  a: number,
  b: number
): number | null {
  let low = a;
  let high = b;
  for (let i = 0; i < 60; i++) {
    const m1 = low + (high - low) / 3;
    const m2 = high - (high - low) / 3;
    const g1 = Math.abs(fn.evaluate(m1));
    const g2 = Math.abs(fn.evaluate(m2));
    if (!Number.isFinite(g1) || !Number.isFinite(g2)) return null;
    if (g1 < g2) high = m2;
    else low = m1;
  }
  const mid = (low + high) / 2;
  const value = fn.evaluate(mid);
  return Number.isFinite(value) && Math.abs(value) < 1e-5
    ? cleanNumber(mid)
    : null;
}

function findRoots(
  points: { x: number; y: number }[],
  fn: CompiledExpression,
  domain: Interval[]
) {
  const roots: number[] = [];
  const add = (value: number) => {
    const cleaned = cleanNumber(value);
    if (!Number.isFinite(cleaned)) return;
    if (!roots.some((r) => Math.abs(r - cleaned) < 1e-4)) roots.push(cleaned);
  };
  for (const interval of domain) {
    for (const bound of [interval.min, interval.max]) {
      if (!Number.isFinite(bound)) continue;
      const value = fn.evaluate(bound);
      if (Number.isFinite(value) && Math.abs(value) < 1e-8) add(bound);
    }
  }
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (a.y * b.y < 0) {
      const root = bisect(fn, a.x, b.x, a.y);
      if (root !== null) {
        const value = fn.evaluate(root);
        if (Number.isFinite(value) && Math.abs(value) < 1e-5) add(root);
      }
    }
  }
  // Even-multiplicity roots: |f| has a local minimum near zero.
  for (let i = 1; i < points.length - 1; i++) {
    const a = Math.abs(points[i - 1].y);
    const b = Math.abs(points[i].y);
    const c = Math.abs(points[i + 1].y);
    if (b <= a && b <= c && (b < a || b < c)) {
      const root = refineRootMinimum(fn, points[i - 1].x, points[i + 1].x);
      if (root !== null) add(root);
    }
  }
  return roots.sort((a, b) => a - b).slice(0, 12);
}

function findExtrema(points: { x: number; y: number }[]) {
  const out: Extremum[] = [];
  for (let i = 1; i < points.length - 1; i++) {
    const a = points[i - 1];
    const b = points[i];
    const c = points[i + 1];
    if (b.y > a.y && b.y >= c.y) out.push({ x: b.x, y: b.y, kind: "max" });
    else if (b.y < a.y && b.y <= c.y) out.push({ x: b.x, y: b.y, kind: "min" });
  }
  const strong = out
    .sort((a, b) => Math.abs(b.y) - Math.abs(a.y))
    .filter((item) => !out.some((other) => other !== item && Math.abs(other.x - item.x) < 0.05 && Math.abs(other.y - item.y) < 1e-6))
    .slice(0, 8)
    .sort((a, b) => a.x - b.x);
  return strong;
}

function detectParity(fn: CompiledExpression): "even" | "odd" | "none" {
  let even = 0;
  let odd = 0;
  let total = 0;
  for (const x of [0.4, 0.7, 1.1, 1.6, 2.3, 3.1, 4.2]) {
    const a = fn.evaluate(x);
    const b = fn.evaluate(-x);
    if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
    total++;
    const scale = Math.max(1, Math.abs(a), Math.abs(b));
    if (Math.abs(a - b) / scale < 1e-5) even++;
    if (Math.abs(a + b) / scale < 1e-5) odd++;
  }
  if (total < 3) return "none";
  if (even === total) return "even";
  if (odd === total) return "odd";
  return "none";
}

/**
 * Estimate the limit of f at ±∞ from very large magnitudes. Returns null when
 * the values diverge, oscillate or do not stabilize.
 */
function limitAtInfinity(
  fn: CompiledExpression,
  direction: 1 | -1
): number | null {
  const magnitudes = [1e4, 1e6, 1e8, 1e10];
  const values: number[] = [];
  for (const magnitude of magnitudes) {
    let raw = NaN;
    // A probe may land exactly on a pole (for example x = 1000). Try small
    // nearby offsets before treating the value as divergent.
    for (const offset of [0, 0.5, -0.5, 1.7, -1.7]) {
      const candidate = fn.evaluateRaw(direction * magnitude + offset);
      if (Number.isFinite(candidate)) {
        raw = candidate;
        break;
      }
    }
    if (!Number.isFinite(raw)) return null;
    values.push(raw);
  }
  const [v1, v2, v3, v4] = values;
  const a1 = Math.abs(v1);
  const a2 = Math.abs(v2);
  const a3 = Math.abs(v3);
  const a4 = Math.abs(v4);
  if (a4 > 1e9) return null;
  if (a2 > a1 * 1.5 && a3 > a2 * 1.5 && a4 > a3 * 1.5) return null;
  const d1 = Math.abs(v4 - v3);
  const d2 = Math.abs(v3 - v2);
  const scale = Math.max(1, Math.abs(v4), Math.abs(v3), Math.abs(v2));
  if (d1 > 5e-3 * scale || d2 > 5e-3 * scale) return null;
  if (Math.abs(v4) < 1e-3) return 0;
  const value = cleanNumber(Number(v4.toPrecision(6)));
  return Number.isFinite(value) ? value : null;
}

/** True when f blows up toward point from the given side inside the domain. */
function divergesOnSide(
  fn: CompiledExpression,
  point: number,
  side: 1 | -1
): boolean {
  const delta = Math.max(1e-6, Math.abs(point) * 1e-9);
  const v1 = fn.evaluate(point + side * delta);
  const v2 = fn.evaluate(point + side * (delta / 10));
  const v3 = fn.evaluate(point + side * (delta / 100));
  if (!Number.isFinite(v1) && !Number.isFinite(v2) && !Number.isFinite(v3)) {
    return false;
  }
  if (!Number.isFinite(v1) || !Number.isFinite(v2) || !Number.isFinite(v3)) {
    return true;
  }
  const m1 = Math.abs(v1);
  const m2 = Math.abs(v2);
  const m3 = Math.abs(v3);
  if (m3 > 1e4) return true;
  return m2 > m1 + 1 && m3 > m2 + 1;
}

export function analyzeFunction(
  source: string,
  mode: AngleMode = "rad"
): FunctionAnalysis {
  const fn = compileExpression(source, mode);
  const { family, degree } = detectFamily(source);
  const constraints = extractConstraints(source, mode);

  let derivative: string | null = null;
  try {
    derivative = differentiateExpression(source, mode);
  } catch {
    derivative = null;
  }

  let signTable: DerivativeSignTable | null = null;
  let variationSummary: VariationSummary | null = null;
  let grid: number[];
  if (derivative) {
    try {
      const result = analyzeFunctionVariations(
        source,
        derivative,
        mode,
        constraints
      );
      grid = result.grid;
      signTable = result.variations.signTable;
      variationSummary = result.variations.variationSummary;
    } catch {
      signTable = null;
      variationSummary = null;
      grid = buildFunctionGrid(fn, null, constraints).grid;
    }
  } else {
    grid = buildFunctionGrid(fn, null, constraints).grid;
  }

  const points = samplePoints(fn, grid);
  const domain = constraints.known
    ? domainFromConstraints(constraints)
    : buildDomainFromGrid(fn, grid);
  const roots = findRoots(points, fn, domain);
  const extrema =
    variationSummary && !variationSummary.truncated
      ? variationSummary.extrema.map((item) => ({
          x: cleanNumber(item.x),
          y: item.y,
          kind: item.kind,
        }))
      : findExtrema(points);
  const yInterceptRaw = fn.evaluate(0);
  const parity = detectParity(fn);

  const verticalCandidates: number[] = [];
  for (const interval of domain) {
    if (Number.isFinite(interval.min)) verticalCandidates.push(cleanNumber(interval.min));
    if (Number.isFinite(interval.max)) verticalCandidates.push(cleanNumber(interval.max));
  }
  for (const pole of signTable?.poles ?? []) {
    verticalCandidates.push(cleanNumber(pole));
  }
  const verticalSides: { x: number; left: boolean; right: boolean }[] = [];
  for (const candidate of verticalCandidates) {
    if (verticalSides.some((item) => Math.abs(item.x - candidate) < 1e-4)) continue;
    const left = divergesOnSide(fn, candidate, -1);
    const right = divergesOnSide(fn, candidate, 1);
    if (left || right) {
      verticalSides.push({ x: candidate, left, right });
    }
  }
  if (verticalSides.length > MAX_VERTICAL_ASYMPTOTES) {
    // Keep the asymptotes nearest to zero so periodic functions such as tan(x)
    // show a readable sample instead of every pole far out.
    verticalSides.sort(
      (a, b) => Math.abs(a.x) - Math.abs(b.x) || a.x - b.x
    );
    verticalSides.splice(MAX_VERTICAL_ASYMPTOTES);
  }
  verticalSides.sort((a, b) => a.x - b.x);
  const vertical = verticalSides.map((item) => item.x);

  const hasMinusInfinity = domain.some((interval) => interval.min === -Infinity);
  const hasPlusInfinity = domain.some((interval) => interval.max === Infinity);
  const minusLimit = hasMinusInfinity ? limitAtInfinity(fn, -1) : null;
  const plusLimit = hasPlusInfinity ? limitAtInfinity(fn, 1) : null;

  const horizontal: number[] = [];
  const hasHorizontal =
    family === "rational" ||
    family === "exponential" ||
    family === "logarithmic" ||
    family === "trigonometric";
  if (hasHorizontal) {
    for (const value of [minusLimit, plusLimit]) {
      if (value === null) continue;
      if (Math.abs(value) < 1e4) {
        if (!horizontal.some((h) => Math.abs(h - value) < 1e-3)) {
          horizontal.push(cleanNumber(value));
        }
      }
    }
  }

  const limitRows: { at: string; value: number | null }[] = [];
  if (hasMinusInfinity) limitRows.push({ at: "-∞", value: minusLimit });
  if (hasPlusInfinity) limitRows.push({ at: "+∞", value: plusLimit });
  for (const side of verticalSides) {
    if (limitRows.length >= MAX_LIMIT_ROWS) break;
    if (side.left) {
      limitRows.push({ at: `${formatNumber(side.x)}⁻`, value: null });
    }
    if (limitRows.length >= MAX_LIMIT_ROWS) break;
    if (side.right) {
      limitRows.push({ at: `${formatNumber(side.x)}⁺`, value: null });
    }
  }

  return {
    family,
    degree,
    domain,
    parity,
    roots,
    yIntercept: Number.isFinite(yInterceptRaw) ? yInterceptRaw : null,
    extrema,
    asymptotes: { vertical, horizontal },
    limits: limitRows,
    derivative,
    signTable,
    variationSummary,
    expression: source.trim(),
  };
}

/** Format a domain interval with French-style brackets. */
export function formatInterval(interval: Interval): string {
  const left = interval.min === -Infinity ? "-∞" : formatNumber(interval.min, 3);
  const right = interval.max === Infinity ? "+∞" : formatNumber(interval.max, 3);
  const openLeft = interval.min === -Infinity || interval.minOpen === true;
  const openRight = interval.max === Infinity || interval.maxOpen === true;
  return `${openLeft ? "]" : "["}${left} ; ${right}${openRight ? "[" : "]"}`;
}

export function formatLimit(value: number | null): string {
  if (value === null) return "±∞";
  if (Math.abs(value) > 1e6) return value > 0 ? "+∞" : "-∞";
  return formatNumber(value, 3);
}
