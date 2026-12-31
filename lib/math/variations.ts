import { compileExpression, formatNumber, type AngleMode } from "./evaluator";

export type SignValue = "+" | "-" | "0";

export type SignSegment = {
  from: number;
  to: number;
  sign: SignValue;
};

export type DerivativeSignTable = {
  segments: SignSegment[];
  zeros: number[];
  poles: number[];
  truncated: boolean;
};

export type VariationDirection = "increasing" | "decreasing" | "constant";

export type VariationSegment = {
  from: number;
  to: number;
  direction: VariationDirection;
};

export type VariationExtremum = {
  x: number;
  y: number;
  kind: "min" | "max";
};

export type VariationSummary = {
  segments: VariationSegment[];
  extrema: VariationExtremum[];
  truncated: boolean;
};

export type FunctionVariations = {
  signTable: DerivativeSignTable;
  variationSummary: VariationSummary;
};

const RANGE_MIN = -50;
const RANGE_MAX = 50;
const GRID_COUNT = 4001;
const MAX_CRITICAL = 8;
const EPS = 1e-7;

function formatBound(value: number): string {
  if (value === -Infinity) return "-∞";
  if (value === Infinity) return "+∞";
  return formatNumber(value, 3);
}

/** Open interval notation used in a sign table, for example ]-∞ ; 2[. */
export function formatSignInterval(from: number, to: number): string {
  return `]${formatBound(from)} ; ${formatBound(to)}[`;
}

/**
 * Interval notation for a variation summary. A finite bound that is a zero of
 * f' is closed; a domain boundary, a pole or an infinity is open.
 */
export function formatVariationInterval(
  from: number,
  to: number,
  zeros: number[]
): string {
  if (from === -Infinity && to === Infinity) return "ℝ";
  const isZero = (value: number) =>
    Number.isFinite(value) && zeros.some((zero) => Math.abs(zero - value) < 1e-4);
  const left = from === -Infinity || !isZero(from) ? "]" : "[";
  const right = to === Infinity || !isZero(to) ? "[" : "]";
  return `${left}${formatBound(from)} ; ${formatBound(to)}${right}`;
}

function cleanBoundary(value: number): number {
  if (!Number.isFinite(value)) return value;
  if (Math.abs(value) < 1e-5) return 0;
  const rounded = Math.round(value);
  if (Math.abs(value - rounded) < 1e-4) return rounded;
  return Number(value.toPrecision(10));
}

function sameValue(a: number, b: number): boolean {
  return Math.abs(a - b) < 1e-4;
}

function uniqueSorted(values: number[]): number[] {
  const sorted = [...values].sort((a, b) => a - b);
  const out: number[] = [];
  for (const value of sorted) {
    if (!Number.isFinite(value)) continue;
    if (out.length === 0 || !sameValue(out[out.length - 1], value)) {
      out.push(value);
    }
  }
  return out;
}

function bisectRoot(
  fn: (x: number) => number,
  a: number,
  b: number,
  fa: number,
  fb: number
): number | null {
  if (!Number.isFinite(fa) || !Number.isFinite(fb)) return null;
  if (Math.abs(fa) < 1e-12) return a;
  if (Math.abs(fb) < 1e-12) return b;
  if (fa * fb > 0) return null;
  let lo = a;
  let hi = b;
  let flo = fa;
  for (let i = 0; i < 70; i++) {
    const mid = (lo + hi) / 2;
    const fm = fn(mid);
    if (!Number.isFinite(fm)) return null;
    if (Math.abs(fm) < 1e-11 || hi - lo < 1e-10) return mid;
    if (flo * fm <= 0) {
      hi = mid;
    } else {
      lo = mid;
      flo = fm;
    }
  }
  return (lo + hi) / 2;
}

/**
 * A sign change at high magnitude can be a root (bisection finds a zero) or a
 * vertical asymptote (values blow up or become NaN).
 */
function isAsymptoteBetween(
  fn: (x: number) => number,
  a: number,
  b: number
): boolean {
  const fa = fn(a);
  const fb = fn(b);
  if (!Number.isFinite(fa) || !Number.isFinite(fb)) return false;
  if (!(fa * fb < 0)) return false;
  if (Math.abs(fa) < 1e-7 || Math.abs(fb) < 1e-7) return false;
  let lo = a;
  let hi = b;
  let flo = fa;
  for (let i = 0; i < 55; i++) {
    const mid = (lo + hi) / 2;
    const fm = fn(mid);
    if (!Number.isFinite(fm)) return true;
    if (Math.abs(fm) < 1e-6) return false;
    if (flo * fm <= 0) {
      hi = mid;
    } else {
      lo = mid;
      flo = fm;
    }
  }
  const mid = (lo + hi) / 2;
  const fm = fn(mid);
  return !Number.isFinite(fm) || Math.abs(fm) > 1e-3;
}

function refinePole(fn: (x: number) => number, a: number, b: number): number {
  let lo = a;
  let hi = b;
  const magnitude = (x: number) => {
    const value = fn(x);
    return Number.isFinite(value) ? Math.abs(value) : Number.POSITIVE_INFINITY;
  };
  for (let i = 0; i < 100; i++) {
    const m1 = lo + (hi - lo) / 3;
    const m2 = hi - (hi - lo) / 3;
    const g1 = magnitude(m1);
    const g2 = magnitude(m2);
    if (g1 === Number.POSITIVE_INFINITY && g2 === Number.POSITIVE_INFINITY) {
      return (m1 + m2) / 2;
    }
    if (g1 === Number.POSITIVE_INFINITY || g1 >= g2) {
      hi = m2;
    } else {
      lo = m1;
    }
  }
  return cleanBoundary((lo + hi) / 2);
}

function refineBoundary(
  isDefined: (x: number) => boolean,
  invalidX: number,
  validX: number
): number {
  let lo = invalidX;
  let hi = validX;
  for (let i = 0; i < 70; i++) {
    const mid = (lo + hi) / 2;
    if (isDefined(mid)) hi = mid;
    else lo = mid;
  }
  return cleanBoundary((lo + hi) / 2);
}

function refineLocalMinimum(
  fn: (x: number) => number,
  a: number,
  b: number
): number | null {
  let lo = a;
  let hi = b;
  for (let i = 0; i < 60; i++) {
    const m1 = lo + (hi - lo) / 3;
    const m2 = hi - (hi - lo) / 3;
    const g1 = Math.abs(fn(m1));
    const g2 = Math.abs(fn(m2));
    if (!Number.isFinite(g1) || !Number.isFinite(g2)) return null;
    if (g1 < g2) hi = m2;
    else lo = m1;
  }
  const mid = (lo + hi) / 2;
  const value = fn(mid);
  return Number.isFinite(value) && Math.abs(value) < 1e-5 ? mid : null;
}

function interiorSamples(from: number, to: number): number[] {
  if (from === -Infinity && to === Infinity) return [-1, 0, 1];
  if (from === -Infinity) return [to - 1, to - 3];
  if (to === Infinity) return [from + 1, from + 3];
  const width = to - from;
  return [from + width * 0.33, from + width * 0.67];
}

function signOnInterval(
  dfn: (x: number) => number,
  from: number,
  to: number
): SignValue {
  let positive = false;
  let negative = false;
  for (const x of interiorSamples(from, to)) {
    if (!Number.isFinite(x)) continue;
    const value = dfn(x);
    if (!Number.isFinite(value)) continue;
    if (value > 1e-11) positive = true;
    else if (value < -1e-11) negative = true;
  }
  if (positive && !negative) return "+";
  if (negative && !positive) return "-";
  if (positive && negative) {
    // Numerical noise near 0 is ignored above; a real conflict means the
    // interval is too wide. The caller marks this as truncated through zeros.
    return positive ? "+" : "-";
  }
  return "0";
}

/**
 * Build a derivative sign table and a variation summary by sampling f and f'
 * numerically. Returns truncated empty segments when there are too many sign
 * changes for a readable table (for example sin(x) on all of ℝ).
 */
export function analyzeVariations(
  source: string,
  derivative: string,
  mode: AngleMode = "rad"
): FunctionVariations {
  const fn = compileExpression(source, mode);
  const dfn = compileExpression(derivative, mode);
  const step = (RANGE_MAX - RANGE_MIN) / (GRID_COUNT - 1);
  const xs: number[] = [];
  const ys: number[] = [];
  const dys: number[] = [];

  for (let i = 0; i < GRID_COUNT; i++) {
    const x = RANGE_MIN + i * step;
    const y = fn.evaluate(x);
    const dy = dfn.evaluate(x);
    xs.push(x);
    ys.push(y);
    dys.push(dy);
  }

  const empty = (
    poles: number[] = [],
    truncated = false
  ): FunctionVariations => ({
    signTable: { segments: [], zeros: [], poles, truncated },
    variationSummary: { segments: [], extrema: [], truncated },
  });

  // Constant function whose derivative is zero everywhere.
  if (dys.every((value) => Number.isFinite(value) && Math.abs(value) < 1e-12)) {
    return {
      signTable: {
        segments: [{ from: -Infinity, to: Infinity, sign: "0" }],
        zeros: [],
        poles: [],
        truncated: false,
      },
      variationSummary: {
        segments: [
          { from: -Infinity, to: Infinity, direction: "constant" },
        ],
        extrema: [],
        truncated: false,
      },
    };
  }

  // Runs where f is defined on the sampling grid.
  const runs: { i0: number; i1: number }[] = [];
  let cursor = 0;
  while (cursor < GRID_COUNT) {
    while (cursor < GRID_COUNT && !Number.isFinite(ys[cursor])) cursor++;
    if (cursor >= GRID_COUNT) break;
    const start = cursor;
    while (cursor + 1 < GRID_COUNT && Number.isFinite(ys[cursor + 1])) cursor++;
    runs.push({ i0: start, i1: cursor });
    cursor++;
  }
  if (runs.length === 0) return empty();

  const isDefined = (x: number) => Number.isFinite(fn.evaluate(x));
  const pieces: { from: number; to: number }[] = [];
  const foundPoles: number[] = [];
  let pendingStart: number | null = null;

  for (let r = 0; r < runs.length; r++) {
    const run = runs[r];
    let from: number;
    if (pendingStart !== null) {
      from = pendingStart;
      pendingStart = null;
    } else if (r === 0 && run.i0 === 0) {
      from = -Infinity;
    } else {
      from = refineBoundary(isDefined, xs[run.i0 - 1], xs[run.i0]);
    }

    let to: number;
    if (run.i1 === GRID_COUNT - 1) {
      to = Infinity;
    } else if (r + 1 < runs.length) {
      const next = runs[r + 1];
      const gap = xs[next.i0] - xs[run.i1];
      if (gap <= step * 3.5) {
        const pole = refinePole(fn.evaluate, xs[run.i1], xs[next.i0]);
        to = pole;
        pendingStart = pole;
        foundPoles.push(pole);
      } else {
        to = refineBoundary(isDefined, xs[run.i1 + 1], xs[run.i1]);
      }
    } else {
      to = refineBoundary(isDefined, xs[run.i1 + 1], xs[run.i1]);
    }
    if (to > from) pieces.push({ from, to });
  }

  // Poles inside a run: a sign change that never reaches zero, or a point
  // where f' is undefined while f is defined (vertical tangent).
  for (const run of runs) {
    for (let i = run.i0; i <= run.i1; i++) {
      if (
        !Number.isFinite(dys[i]) &&
        Number.isFinite(ys[i]) &&
        (i === run.i0 || Number.isFinite(dys[i - 1])) &&
        (i === run.i1 || Number.isFinite(dys[i + 1]))
      ) {
        foundPoles.push(xs[i]);
      }
    }
    for (let i = run.i0; i < run.i1; i++) {
      if (!Number.isFinite(ys[i]) || !Number.isFinite(ys[i + 1])) continue;
      if (!Number.isFinite(dys[i]) || !Number.isFinite(dys[i + 1])) continue;
      if (
        ys[i] * ys[i + 1] < 0 &&
        Math.abs(ys[i]) > 1e-7 &&
        Math.abs(ys[i + 1]) > 1e-7 &&
        isAsymptoteBetween(fn.evaluate, xs[i], xs[i + 1])
      ) {
        const pole = refinePole(fn.evaluate, xs[i], xs[i + 1]);
        foundPoles.push(pole);
      } else if (
        dys[i] * dys[i + 1] < 0 &&
        Math.abs(dys[i]) > 1e-7 &&
        Math.abs(dys[i + 1]) > 1e-7 &&
        isAsymptoteBetween(dfn.evaluate, xs[i], xs[i + 1])
      ) {
        const pole = refinePole(dfn.evaluate, xs[i], xs[i + 1]);
        foundPoles.push(pole);
      }
    }
  }

  const poles = uniqueSorted(foundPoles);

  // Split domain pieces at interior poles.
  const splitPieces: { from: number; to: number }[] = [];
  for (const piece of pieces) {
    const inside = poles.filter(
      (pole) =>
        Number.isFinite(piece.from) &&
        Number.isFinite(piece.to) &&
        pole > piece.from + 1e-5 &&
        pole < piece.to - 1e-5
    );
    if (inside.length === 0) {
      splitPieces.push(piece);
      continue;
    }
    let start = piece.from;
    for (const pole of inside) {
      splitPieces.push({ from: start, to: pole });
      start = pole;
    }
    splitPieces.push({ from: start, to: piece.to });
  }

  // Zeros of f' inside each piece.
  const zerosRaw: number[] = [];
  for (const piece of splitPieces) {
    const points: { x: number; dy: number }[] = [];
    for (let i = 0; i < GRID_COUNT; i++) {
      const x = xs[i];
      if (x <= piece.from + 1e-7 || x >= piece.to - 1e-7) continue;
      if (!Number.isFinite(ys[i]) || !Number.isFinite(dys[i])) continue;
      points.push({ x, dy: dys[i] });
    }
    for (let i = 0; i < points.length; i++) {
      const current = points[i];
      if (Math.abs(current.dy) < 1e-7) {
        zerosRaw.push(current.x);
      }
      if (i === 0) continue;
      const previous = points[i - 1];
      if (previous.dy * current.dy < 0) {
        const root = bisectRoot(
          dfn.evaluate,
          previous.x,
          current.x,
          previous.dy,
          current.dy
        );
        if (root !== null) zerosRaw.push(root);
      }
      // Even-multiplicity zero: |f'| has a local minimum near 0.
      if (
        i + 1 < points.length &&
        Math.abs(current.dy) <= Math.abs(previous.dy) &&
        Math.abs(current.dy) <= Math.abs(points[i + 1].dy) &&
        Math.abs(current.dy) < 1e-2
      ) {
        const root = refineLocalMinimum(
          dfn.evaluate,
          previous.x,
          points[i + 1].x
        );
        if (root !== null) zerosRaw.push(root);
      }
    }
  }

  const zeros = uniqueSorted(zerosRaw).filter((zero) => {
    if (poles.some((pole) => Math.abs(pole - zero) < 1e-4)) return false;
    return splitPieces.some(
      (piece) =>
        zero > piece.from + 1e-4 && zero < piece.to - 1e-4
    );
  });

  if (zeros.length > MAX_CRITICAL) {
    return empty(poles, true);
  }

  const signSegments: SignSegment[] = [];
  for (const piece of splitPieces) {
    const breaks = [
      piece.from,
      ...zeros.filter(
        (zero) => zero > piece.from + 1e-5 && zero < piece.to - 1e-5
      ),
      piece.to,
    ];
    for (let i = 0; i < breaks.length - 1; i++) {
      const from = breaks[i];
      const to = breaks[i + 1];
      if (!(to > from + 1e-9)) continue;
      signSegments.push({
        from,
        to,
        sign: signOnInterval(dfn.evaluate, from, to),
      });
    }
  }

  const variationSegments: VariationSegment[] = signSegments.map((segment) => ({
    from: segment.from,
    to: segment.to,
    direction:
      segment.sign === "+"
        ? "increasing"
        : segment.sign === "-"
          ? "decreasing"
          : "constant",
  }));

  const extrema: VariationExtremum[] = [];
  for (const zero of zeros) {
    const left = signSegments.find((segment) => sameValue(segment.to, zero));
    const right = signSegments.find((segment) => sameValue(segment.from, zero));
    if (!left || !right) continue;
    if (left.sign === right.sign) continue;
    const y = fn.evaluate(zero);
    if (!Number.isFinite(y)) continue;
    extrema.push({
      x: zero,
      y,
      kind: left.sign === "+" && right.sign === "-" ? "max" : "min",
    });
  }

  return {
    signTable: {
      segments: signSegments,
      zeros,
      poles,
      truncated: false,
    },
    variationSummary: {
      segments: variationSegments,
      extrema,
      truncated: false,
    },
  };
}
