import { cleanNumber, type AngleMode } from "./evaluator";
import {
  containsX,
  evaluateConstantAst,
  parseExpressionAst,
  type Expr,
} from "./derivative";

export type DomainRange = {
  from: number;
  to: number;
  fromOpen: boolean;
  toOpen: boolean;
};

export type ExpressionConstraints = {
  known: boolean;
  ranges: DomainRange[];
  /** Exact x values where a denominator or a negative power is zero. */
  poles: number[];
  /** Farthest finite bound on each side, used to extend the sampling grid. */
  leftExtent: number;
  rightExtent: number;
};

const UNKNOWN: ExpressionConstraints = {
  known: false,
  ranges: [],
  poles: [],
  leftExtent: 0,
  rightExtent: 0,
};

function trimPoly(coeff: number[]): number[] {
  const out = [...coeff];
  if (out.length === 0) return [0];
  const scale = Math.max(...out.map((value) => Math.abs(value)), 1);
  while (out.length > 1 && Math.abs(out[out.length - 1]) <= 1e-12 * scale) {
    out.pop();
  }
  return out;
}

function addPoly(a: number[], b: number[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    out.push((a[i] ?? 0) + (b[i] ?? 0));
  }
  return trimPoly(out);
}

function mulPoly(a: number[], b: number[]): number[] {
  const out = new Array<number>(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      out[i + j] += a[i] * b[j];
    }
  }
  return trimPoly(out);
}

/** Polynomial coefficients in ascending powers of x, or null if not polynomial. */
function polyOf(expr: Expr, mode: AngleMode): number[] | null {
  switch (expr.type) {
    case "num":
      return [expr.value];
    case "const": {
      const value = evaluateConstantAst(expr, mode);
      return value === null ? null : [value];
    }
    case "var":
      return [0, 1];
    case "neg": {
      const inner = polyOf(expr.arg, mode);
      return inner ? inner.map((value) => -value) : null;
    }
    case "add": {
      let out: number[] = [0];
      for (const arg of expr.args) {
        const part = polyOf(arg, mode);
        if (!part) return null;
        out = addPoly(out, part);
      }
      return out;
    }
    case "mul": {
      let out: number[] = [1];
      for (const arg of expr.args) {
        const part = polyOf(arg, mode);
        if (!part) return null;
        out = mulPoly(out, part);
      }
      return out;
    }
    case "div": {
      const num = polyOf(expr.num, mode);
      const den = polyOf(expr.den, mode);
      if (!num || !den) return null;
      const trimmed = trimPoly(den);
      if (trimmed.length !== 1 || Math.abs(trimmed[0]) < 1e-12) return null;
      return trimPoly(num.map((value) => value / trimmed[0]));
    }
    case "pow": {
      const expValue = evaluateConstantAst(expr.exp, mode);
      if (expValue === null || !Number.isInteger(expValue)) return null;
      if (expValue < 0 || expValue > 8) return null;
      const base = polyOf(expr.base, mode);
      if (!base) return null;
      let out: number[] = [1];
      for (let i = 0; i < expValue; i++) out = mulPoly(out, base);
      return out;
    }
    case "fn": {
      if (containsX(expr)) return null;
      const value = evaluateConstantAst(expr, mode);
      return value === null ? null : [value];
    }
  }
}

function evalPoly(poly: number[], x: number): number {
  let out = 0;
  for (let i = poly.length - 1; i >= 0; i--) out = out * x + poly[i];
  return out;
}

function polynomialRoots(poly: number[]): number[] | null {
  const coeff = trimPoly(poly);
  const degree = coeff.length - 1;
  if (degree === 0) return [];
  if (degree === 1) {
    const root = -coeff[0] / coeff[1];
    return Number.isFinite(root) ? [cleanNumber(root)] : null;
  }
  if (degree === 2) {
    const [c, b, a] = coeff;
    const disc = b * b - 4 * a * c;
    const tolerance = 1e-12 * (b * b + Math.abs(4 * a * c) + 1);
    if (disc < -tolerance) return [];
    if (disc <= tolerance) return [cleanNumber(-b / (2 * a))];
    const sqrtDisc = Math.sqrt(disc);
    const q = -0.5 * (b + (b >= 0 ? sqrtDisc : -sqrtDisc));
    const r1 = q / a;
    const r2 = q !== 0 ? c / q : -b / a;
    const roots = [cleanNumber(r1), cleanNumber(r2)].sort((x, y) => x - y);
    if (Math.abs(roots[1] - roots[0]) < 1e-9) return [roots[0]];
    return roots;
  }
  return null;
}

function mergeRanges(ranges: DomainRange[]): DomainRange[] {
  const sorted = [...ranges].sort((a, b) => a.from - b.from);
  const out: DomainRange[] = [];
  for (const range of sorted) {
    if (range.to < range.from) continue;
    if (range.to === range.from && (range.fromOpen || range.toOpen)) continue;
    const last = out[out.length - 1];
    if (
      last &&
      (range.from < last.to ||
        (range.from === last.to && !last.toOpen && !range.fromOpen))
    ) {
      if (range.to > last.to) {
        last.to = range.to;
        last.toOpen = range.toOpen;
      } else if (range.to === last.to) {
        last.toOpen = last.toOpen && range.toOpen;
      }
      continue;
    }
    out.push({ ...range });
  }
  return out;
}

function intersectRanges(a: DomainRange[], b: DomainRange[]): DomainRange[] {
  const out: DomainRange[] = [];
  for (const left of a) {
    for (const right of b) {
      const from = Math.max(left.from, right.from);
      const to = Math.min(left.to, right.to);
      const fromOpen =
        left.from === right.from
          ? left.fromOpen || right.fromOpen
          : left.from > right.from
            ? left.fromOpen
            : right.fromOpen;
      const toOpen =
        left.to === right.to
          ? left.toOpen || right.toOpen
          : left.to < right.to
            ? left.toOpen
            : right.toOpen;
      if (from > to) continue;
      if (from === to && (fromOpen || toOpen)) continue;
      out.push({ from, to, fromOpen, toOpen });
    }
  }
  return mergeRanges(out);
}

function polynomialConditionRanges(
  poly: number[],
  mode: "ge" | "gt" | "ne"
): DomainRange[] | null {
  const coeff = trimPoly(poly);
  const degree = coeff.length - 1;
  if (degree === 0) {
    const value = coeff[0];
    if (mode === "ne") {
      return Math.abs(value) < 1e-12
        ? []
        : [{ from: -Infinity, to: Infinity, fromOpen: true, toOpen: true }];
    }
    const pass = mode === "ge" ? value >= -1e-12 : value > 1e-12;
    return pass
      ? [{ from: -Infinity, to: Infinity, fromOpen: true, toOpen: true }]
      : [];
  }
  const roots = polynomialRoots(coeff);
  if (!roots) return null;
  const bounds = [-Infinity, ...roots, Infinity];
  if (mode === "ne") {
    const out: DomainRange[] = [];
    for (let i = 0; i < bounds.length - 1; i++) {
      out.push({
        from: bounds[i],
        to: bounds[i + 1],
        fromOpen: true,
        toOpen: true,
      });
    }
    return out;
  }
  const out: DomainRange[] = [];
  for (let i = 0; i < bounds.length - 1; i++) {
    const from = bounds[i];
    const to = bounds[i + 1];
    let sample: number;
    if (from === -Infinity && to === Infinity) sample = 0;
    else if (from === -Infinity) sample = to - Math.max(1, Math.abs(to));
    else if (to === Infinity) sample = from + Math.max(1, Math.abs(from));
    else sample = (from + to) / 2;
    const value = evalPoly(coeff, sample);
    const pass = mode === "ge" ? value >= 0 : value > 0;
    if (pass) {
      out.push({
        from,
        to,
        fromOpen: from === -Infinity || mode === "gt",
        toOpen: to === Infinity || mode === "gt",
      });
    }
  }
  if (mode === "ge") {
    for (const root of roots) {
      out.push({ from: root, to: root, fromOpen: false, toOpen: false });
    }
  }
  return mergeRanges(out);
}

function linearRange(
  expr: Expr,
  mode: AngleMode
): DomainRange[] | null {
  const poly = polyOf(expr, mode);
  if (!poly) return null;
  const coeff = trimPoly(poly);
  if (coeff.length > 2) return null;
  const b = coeff[0] ?? 0;
  const a = coeff[1] ?? 0;
  if (Math.abs(a) < 1e-12) {
    return Math.abs(b) <= 1 + 1e-12
      ? [{ from: -Infinity, to: Infinity, fromOpen: true, toOpen: true }]
      : [];
  }
  const r1 = cleanNumber((-1 - b) / a);
  const r2 = cleanNumber((1 - b) / a);
  const from = Math.min(r1, r2);
  const to = Math.max(r1, r2);
  return [{ from, to, fromOpen: false, toOpen: false }];
}

type Atomic = {
  ranges: DomainRange[];
  poles: number[];
};

function addExclusion(base: Expr, mode: AngleMode, out: Atomic[]): boolean {
  const poly = polyOf(base, mode);
  if (!poly) return false;
  const ranges = polynomialConditionRanges(poly, "ne");
  if (!ranges) return false;
  const roots = polynomialRoots(poly) ?? [];
  out.push({ ranges, poles: roots.filter(Number.isFinite) });
  return true;
}

function walk(
  expr: Expr,
  mode: AngleMode,
  out: Atomic[]
): boolean {
  switch (expr.type) {
    case "num":
    case "var":
    case "const":
      return true;
    case "neg":
      return walk(expr.arg, mode, out);
    case "add":
    case "mul":
      return expr.args.every((arg) => walk(arg, mode, out));
    case "div": {
      if (!walk(expr.num, mode, out)) return false;
      if (!walk(expr.den, mode, out)) return false;
      return addExclusion(expr.den, mode, out);
    }
    case "pow": {
      if (!walk(expr.base, mode, out)) return false;
      if (!walk(expr.exp, mode, out)) return false;
      if (containsX(expr.exp)) return false;
      const expValue = evaluateConstantAst(expr.exp, mode);
      if (expValue === null) return false;
      if (!Number.isInteger(expValue)) {
        const poly = polyOf(expr.base, mode);
        if (!poly) return false;
        const ranges = polynomialConditionRanges(
          poly,
          expValue < 0 ? "gt" : "ge"
        );
        if (!ranges) return false;
        out.push({ ranges, poles: [] });
        return true;
      }
      return expValue < 0 ? addExclusion(expr.base, mode, out) : true;
    }
    case "fn": {
      const name = expr.name;
      if (expr.args.length === 1) {
        const arg = expr.args[0];
        if (!walk(arg, mode, out)) return false;
        if (name === "sqrt" || name === "ln" || name === "log" || name === "log10" || name === "log2") {
          const poly = polyOf(arg, mode);
          if (!poly) return false;
          const ranges = polynomialConditionRanges(
            poly,
            name === "sqrt" ? "ge" : "gt"
          );
          if (!ranges) return false;
          out.push({ ranges, poles: [] });
          return true;
        }
        if (name === "asin" || name === "acos") {
          const ranges = linearRange(arg, mode);
          if (!ranges) return false;
          out.push({ ranges, poles: [] });
          return true;
        }
      }
      return expr.args.every((arg) => walk(arg, mode, out));
    }
  }
}

function extentOf(value: number): number {
  return Number.isFinite(value) ? Math.abs(value) : 0;
}

/**
 * Extract exact domain ranges and poles from denominators, square roots,
 * logarithms and inverse sine/cosine when their arguments are linear or
 * quadratic polynomials. Returns known=false when a constraint is too complex,
 * so callers can fall back to numerical scanning.
 */
export function extractConstraints(
  source: string,
  mode: AngleMode = "rad"
): ExpressionConstraints {
  const expr = parseExpressionAst(source);
  if (!expr) return UNKNOWN;
  const atoms: Atomic[] = [];
  try {
    if (!walk(expr, mode, atoms)) return UNKNOWN;
  } catch {
    return UNKNOWN;
  }
  let ranges: DomainRange[] = [
    { from: -Infinity, to: Infinity, fromOpen: true, toOpen: true },
  ];
  const poles: number[] = [];
  const seenPoles = new Set<number>();
  for (const atom of atoms) {
    ranges = intersectRanges(ranges, atom.ranges);
    for (const pole of atom.poles) {
      const key = cleanNumber(pole);
      if (!seenPoles.has(key)) {
        seenPoles.add(key);
        poles.push(key);
      }
    }
  }
  ranges = mergeRanges(ranges);
  let leftExtent = 0;
  let rightExtent = 0;
  for (const range of ranges) {
    for (const bound of [range.from, range.to]) {
      if (!Number.isFinite(bound)) continue;
      const magnitude = extentOf(bound);
      if (bound < 0) leftExtent = Math.max(leftExtent, magnitude);
      else if (bound > 0) rightExtent = Math.max(rightExtent, magnitude);
    }
  }
  for (const pole of poles) {
    const magnitude = extentOf(pole);
    if (pole < 0) leftExtent = Math.max(leftExtent, magnitude);
    else if (pole > 0) rightExtent = Math.max(rightExtent, magnitude);
  }
  return {
    known: true,
    ranges,
    poles: [...poles].sort((a, b) => a - b),
    leftExtent,
    rightExtent,
  };
}
