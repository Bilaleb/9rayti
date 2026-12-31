import {
  compileExpression,
  formatNumber,
  normalizeExpression,
  type AngleMode,
  type CompiledExpression,
} from "./evaluator";
import { differentiateExpression } from "./derivative";
import {
  analyzeVariations,
  type DerivativeSignTable,
  type VariationSummary,
} from "./variations";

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

export type Interval = { min: number; max: number };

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

function sample(fn: CompiledExpression, min: number, max: number, count: number) {
  const out: { x: number; y: number }[] = [];
  const step = (max - min) / (count - 1);
  for (let i = 0; i < count; i++) {
    const x = min + i * step;
    const y = fn.evaluate(x);
    if (Number.isFinite(y) && Math.abs(y) < 1e12) out.push({ x, y });
  }
  return out;
}

function buildDomain(
  points: { x: number; y: number }[],
  min: number,
  max: number,
  step: number
): Interval[] {
  if (points.length === 0) return [];
  const intervals: Interval[] = [];
  let start = points[0].x;
  let previous = points[0].x;
  for (let i = 1; i < points.length; i++) {
    const x = points[i].x;
    if (x - previous > step * 2.5) {
      intervals.push({ min: start, max: previous });
      start = x;
    }
    previous = x;
  }
  intervals.push({ min: start, max: previous });
  return intervals.map((interval, index) => ({
    min: index === 0 && Math.abs(interval.min - min) < step * 2 ? -Infinity : interval.min,
    max:
      index === intervals.length - 1 && Math.abs(interval.max - max) < step * 2
        ? Infinity
        : interval.max,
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

function findRoots(points: { x: number; y: number }[], fn: CompiledExpression) {
  const roots: number[] = [];
  const add = (value: number) => {
    if (!roots.some((r) => Math.abs(r - value) < 1e-4)) roots.push(value);
  };
  for (let i = 0; i < points.length; i++) {
    if (Math.abs(points[i].y) < 1e-8) add(points[i].x);
    if (i === 0) continue;
    const a = points[i - 1];
    const b = points[i];
    if (a.y * b.y < 0) {
      const root = bisect(fn, a.x, b.x, a.y);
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
  // Keep the strongest extrema and avoid nearby duplicates.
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

function limits(points: { x: number; y: number }[]) {
  if (points.length === 0) return { at: 0, right: 0 };
  const last = points.slice(-5);
  const first = points.slice(0, 5);
  const avg = (arr: { y: number }[]) => arr.reduce((sum, p) => sum + p.y, 0) / arr.length;
  return { at: avg(last), right: avg(first) };
}

export function analyzeFunction(
  source: string,
  mode: AngleMode = "rad"
): FunctionAnalysis {
  const fn = compileExpression(source, mode);
  const { family, degree } = detectFamily(source);
  const min = -50;
  const max = 50;
  const count = 4001;
  const step = (max - min) / (count - 1);
  const points = sample(fn, min, max, count);
  const domain = buildDomain(points, min, max, step);
  const roots = findRoots(points, fn);
  const extrema = findExtrema(points);
  const yInterceptRaw = fn.evaluate(0);
  const parity = detectParity(fn);

  const vertical: number[] = [];
  for (let i = 1; i < domain.length; i++) {
    const gapStart = domain[i - 1].max;
    const gapEnd = domain[i].min;
    if (Number.isFinite(gapStart) && Number.isFinite(gapEnd)) {
      vertical.push((gapStart + gapEnd) / 2);
    }
  }

  const horizontal: number[] = [];
  const hasHorizontal =
    family === "rational" ||
    family === "exponential" ||
    family === "logarithmic" ||
    family === "trigonometric";
  if (points.length && hasHorizontal) {
    const edge = limits(points);
    for (const value of [edge.right, edge.at]) {
      if (!Number.isFinite(value)) continue;
      // A polynomial or a growing function does not have a finite limit.
      if (Math.abs(value) > 1e-6 && Math.abs(value) < 1e4) {
        if (!horizontal.some((h) => Math.abs(h - value) < 1e-3)) {
          horizontal.push(Number(value.toFixed(4)));
        }
      }
    }
  }

  const limitRows: { at: string; value: number | null }[] = [];
  if (points.length) {
    const edge = limits(points);
    const diverges = (value: number) =>
      family === "polynomial" ||
      family === "radical" ||
      !Number.isFinite(value) ||
      Math.abs(value) > 1e4;
    limitRows.push({
      at: "-∞",
      value: diverges(edge.right) ? null : edge.right,
    });
    limitRows.push({
      at: "+∞",
      value: diverges(edge.at) ? null : edge.at,
    });
    for (const x of vertical) {
      const left = fn.evaluate(x - 1e-4);
      const right = fn.evaluate(x + 1e-4);
      if (!Number.isFinite(left) || Math.abs(left) > 1e5) {
        limitRows.push({ at: `${formatNumber(x)}⁻`, value: null });
      }
      if (!Number.isFinite(right) || Math.abs(right) > 1e5) {
        limitRows.push({ at: `${formatNumber(x)}⁺`, value: null });
      }
    }
  }

  let derivative: string | null = null;
  try {
    derivative = differentiateExpression(source, mode);
  } catch {
    derivative = null;
  }

  let signTable: DerivativeSignTable | null = null;
  let variationSummary: VariationSummary | null = null;
  if (derivative) {
    try {
      const variations = analyzeVariations(source, derivative, mode);
      signTable = variations.signTable;
      variationSummary = variations.variationSummary;
    } catch {
      signTable = null;
      variationSummary = null;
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
  return `[${left} ; ${right}]`;
}

export function formatLimit(value: number | null): string {
  if (value === null) return "±∞";
  if (Math.abs(value) > 1e6) return value > 0 ? "+∞" : "-∞";
  return formatNumber(value, 3);
}
