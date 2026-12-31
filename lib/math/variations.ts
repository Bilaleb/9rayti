import {
  cleanNumber,
  compileExpression,
  formatNumber,
  type AngleMode,
  type CompiledExpression,
} from "./evaluator";
import {
  extractConstraints,
  type ExpressionConstraints,
} from "./constraints";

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

const CORE_MIN = -50;
const CORE_MAX = 50;
const CORE_GRID_COUNT = 4001;
const MAX_SCAN = 1_000_000_000;
const PROBE_RATIO = 1.005;
const OVERFLOW_LIMIT = 1e100;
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
  return cleanNumber(value);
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
  return (
    !Number.isFinite(fm) ||
    Math.abs(fm) > 4 * Math.max(Math.abs(fa), Math.abs(fb))
  );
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

export function refineBoundary(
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

function buildCoreGrid(): number[] {
  const step = (CORE_MAX - CORE_MIN) / (CORE_GRID_COUNT - 1);
  const xs: number[] = [];
  for (let i = 0; i < CORE_GRID_COUNT; i++) {
    xs.push(CORE_MIN + i * step);
  }
  return xs;
}

type OuterProbeResult = {
  farthest: number | null;
  events: number[];
  periodic: boolean;
  tooMany: boolean;
};

const MAX_EVENTS = 64;

/**
 * Look outside the core grid for derivative sign changes, function roots,
 * domain boundaries and poles. Stops on a repeating pattern (periodic
 * functions) or on too many discontinuities, and always stops at MAX_SCAN.
 */
function findOuterEvidence(
  fn: (x: number) => number,
  dfn: ((x: number) => number) | null,
  startMagnitude: number,
  direction: 1 | -1
): OuterProbeResult {
  const startX = direction * startMagnitude;
  const startDerivative = dfn ? dfn(startX) : NaN;
  let derivativeSign = Number.isNaN(startDerivative)
    ? 0
    : startDerivative > 1e-12
      ? 1
      : startDerivative < -1e-12
        ? -1
        : 0;
  const startValue = fn(startX);
  const startFinite = Number.isFinite(startValue);
  let previousKind: "finite" | "infinite" | "undefined" = startFinite
    ? "finite"
    : Number.isNaN(startValue)
      ? "undefined"
      : "infinite";
  let previousFiniteX = startX;
  let previousFiniteSign = startFinite ? Math.sign(startValue) : 0;
  let previousFiniteMagnitude = startFinite ? Math.abs(startValue) : null;
  const events: number[] = [];
  let lastEvidence: number | null = null;
  let discontinuities = 0;

  if (!startFinite && previousKind === "infinite") {
    // A pole or a logarithm starts on the core edge (for example 1/(x-50)).
    events.push(startMagnitude);
    lastEvidence = startMagnitude;
    discontinuities++;
  }

  const isPeriodicWith = (period: number, midpoints: number[]): boolean => {
    if (!(period > 0)) return false;
    let checks = 0;
    let matches = 0;
    for (const magnitude of midpoints) {
      if (magnitude + period > MAX_SCAN * 1.5) continue;
      const x1 = direction * magnitude;
      const x2 = direction * (magnitude + period);
      const f1 = fn(x1);
      const f2 = fn(x2);
      if (!Number.isFinite(f1) || !Number.isFinite(f2)) continue;
      let match =
        Math.abs(f1 - f2) <= 1e-2 * Math.max(1, Math.abs(f1), Math.abs(f2));
      if (match && dfn) {
        const d1 = dfn(x1);
        const d2 = dfn(x2);
        match =
          Number.isFinite(d1) &&
          Number.isFinite(d2) &&
          Math.abs(d1 - d2) <=
            1e-2 * Math.max(1, Math.abs(d1), Math.abs(d2));
      }
      checks++;
      if (match) matches++;
    }
    return checks > 0 && matches === checks;
  };

  const detectPeriod = (): boolean => {
    if (events.length < 4) return false;
    const recent = events.slice(-4);
    const gaps = [
      recent[1] - recent[0],
      recent[2] - recent[1],
      recent[3] - recent[2],
    ];
    const average = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
    if (!(average > 0)) return false;
    const spread = Math.max(...gaps) - Math.min(...gaps);
    if (spread > average * 0.1) return false;
    const midpoints = [
      (recent[0] + recent[1]) / 2,
      (recent[1] + recent[2]) / 2,
    ];
    for (let multiple = 1; multiple <= 6; multiple++) {
      if (isPeriodicWith(average * multiple, midpoints)) return true;
    }
    return false;
  };

  let magnitude = startMagnitude;
  let periodic = false;
  let tooMany = false;

  while (magnitude < MAX_SCAN) {
    magnitude = Math.min(MAX_SCAN, magnitude * PROBE_RATIO);
    const x = direction * magnitude;
    const fy = fn(x);
    const dy = dfn ? dfn(x) : NaN;
    const fySign = Math.sign(fy);
    let event = false;
    let discontinuity = false;

    if (Number.isFinite(fy)) {
      if (
        previousKind === "undefined" &&
        (previousFiniteMagnitude === null ||
          previousFiniteMagnitude <= OVERFLOW_LIMIT)
      ) {
        event = true;
        discontinuity = true;
      } else if (
        previousKind === "infinite" &&
        previousFiniteMagnitude !== null &&
        previousFiniteMagnitude <= OVERFLOW_LIMIT
      ) {
        event = true;
        discontinuity = true;
      } else if (
        previousKind === "finite" &&
        previousFiniteSign !== 0 &&
        fySign !== 0 &&
        fySign !== previousFiniteSign
      ) {
        event = true;
        discontinuity = isAsymptoteBetween(fn, previousFiniteX, x);
      }
      previousKind = "finite";
      previousFiniteX = x;
      previousFiniteSign = fySign;
      previousFiniteMagnitude = Math.abs(fy);
    } else if (Number.isNaN(fy)) {
      if (
        (previousKind === "finite" || previousKind === "infinite") &&
        previousFiniteMagnitude !== null &&
        previousFiniteMagnitude <= OVERFLOW_LIMIT
      ) {
        event = true;
        discontinuity = true;
      }
      previousKind = "undefined";
    } else {
      previousKind = "infinite";
    }

    if (
      Number.isFinite(fy) &&
      Number.isFinite(dy) &&
      Math.abs(dy) >= 1e-12
    ) {
      const nextSign = dy > 0 ? 1 : -1;
      if (derivativeSign === 0) {
        derivativeSign = nextSign;
      } else if (nextSign !== derivativeSign) {
        event = true;
        derivativeSign = nextSign;
      }
    }

    if (event) {
      events.push(magnitude);
      lastEvidence = magnitude;
      if (discontinuity) discontinuities++;
      if (detectPeriod()) {
        periodic = true;
        break;
      }
      if (discontinuities > MAX_CRITICAL || events.length > MAX_EVENTS) {
        tooMany = true;
        break;
      }
    }
  }

  return {
    farthest: lastEvidence,
    events,
    periodic,
    tooMany,
  };
}

/**
 * Build the sampling grid: the core grid plus geometric samples out to the
 * required extent, plus dense local samples inside each evidence bracket.
 */
function extendGrid(
  coreXs: number[],
  leftExtent: number,
  rightExtent: number,
  evidence: { magnitude: number; direction: 1 | -1 }[]
): number[] {
  const points = [...coreXs];
  if (rightExtent > CORE_MAX) {
    let magnitude = CORE_MAX;
    while (magnitude < rightExtent) {
      magnitude = Math.min(rightExtent, magnitude * PROBE_RATIO);
      points.push(magnitude);
    }
  }
  if (leftExtent > CORE_MAX) {
    let magnitude = CORE_MAX;
    while (magnitude < leftExtent) {
      magnitude = Math.min(leftExtent, magnitude * PROBE_RATIO);
      points.push(-magnitude);
    }
  }
  for (const item of evidence) {
    if (item.magnitude <= CORE_MAX + 1e-9) continue;
    const inner = Math.max(CORE_MAX, item.magnitude / PROBE_RATIO);
    const outer = Math.min(MAX_SCAN, item.magnitude * PROBE_RATIO);
    const steps = 64;
    for (let i = 1; i <= steps; i++) {
      const magnitude = inner + ((outer - inner) * i) / steps;
      points.push(item.direction * magnitude);
    }
  }
  points.sort((a, b) => a - b);
  const out: number[] = [];
  for (const point of points) {
    if (
      out.length === 0 ||
      Math.abs(point - out[out.length - 1]) >
        1e-9 * Math.max(1, Math.abs(point))
    ) {
      out.push(point);
    }
  }
  return out;
}

function buildExtentPlan(
  right: OuterProbeResult,
  left: OuterProbeResult,
  constraints: ExpressionConstraints
) {
  const leftCore = Math.abs(CORE_MIN);
  const rightExtent = Math.min(
    MAX_SCAN,
    Math.max(
      CORE_MAX,
      right.farthest === null ? CORE_MAX : right.farthest * 2,
      constraints.known ? constraints.rightExtent * 2 : 0
    )
  );
  const leftExtent = Math.min(
    MAX_SCAN,
    Math.max(
      leftCore,
      left.farthest === null ? leftCore : left.farthest * 2,
      constraints.known ? constraints.leftExtent * 2 : 0
    )
  );
  const evidence = [
    ...right.events.map((magnitude) => ({ magnitude, direction: 1 as const })),
    ...left.events.map((magnitude) => ({ magnitude, direction: -1 as const })),
  ];
  return { leftExtent, rightExtent, evidence };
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
export type FunctionVariationsResult = {
  variations: FunctionVariations;
  grid: number[];
};

function markTruncated(variations: FunctionVariations): FunctionVariations {
  return {
    signTable: {
      segments: [],
      zeros: [],
      poles: variations.signTable.poles,
      truncated: true,
    },
    variationSummary: {
      segments: [],
      extrema: [],
      truncated: true,
    },
  };
}

/**
 * Build the shared sampling grid for a function. Uses dfn for derivative sign
 * evidence when available, and exact expression constraints when known.
 */
export function buildFunctionGrid(
  fn: CompiledExpression,
  dfn: CompiledExpression | null,
  constraints: ExpressionConstraints
): { grid: number[]; periodic: boolean; tooMany: boolean } {
  const coreXs = buildCoreGrid();
  const right = findOuterEvidence(
    fn.evaluateRaw,
    dfn ? dfn.evaluateRaw : null,
    CORE_MAX,
    1
  );
  const left = findOuterEvidence(
    fn.evaluateRaw,
    dfn ? dfn.evaluateRaw : null,
    Math.abs(CORE_MIN),
    -1
  );
  if (right.periodic || left.periodic) {
    return { grid: coreXs, periodic: true, tooMany: false };
  }
  const plan = buildExtentPlan(right, left, constraints);
  return {
    grid: extendGrid(
      coreXs,
      plan.leftExtent,
      plan.rightExtent,
      plan.evidence
    ),
    periodic: false,
    tooMany: right.tooMany || left.tooMany,
  };
}

export function analyzeVariations(
  source: string,
  derivative: string,
  mode: AngleMode = "rad",
  constraints?: ExpressionConstraints
): FunctionVariations {
  return analyzeFunctionVariations(source, derivative, mode, constraints)
    .variations;
}

/** Analyze variations and return the sampling grid used for the analysis. */
export function analyzeFunctionVariations(
  source: string,
  derivative: string,
  mode: AngleMode = "rad",
  constraints?: ExpressionConstraints
): FunctionVariationsResult {
  const fn = compileExpression(source, mode);
  const dfn = compileExpression(derivative, mode);
  const cons = constraints ?? extractConstraints(source, mode);
  const analyzeGrid = (xs: number[]): FunctionVariations => {
    const ys: number[] = [];
    const dys: number[] = [];
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i];
      ys.push(fn.evaluate(x));
      dys.push(dfn.evaluate(x));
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
  while (cursor < xs.length) {
    while (cursor < xs.length && !Number.isFinite(ys[cursor])) cursor++;
    if (cursor >= xs.length) break;
    const start = cursor;
    while (cursor + 1 < xs.length && Number.isFinite(ys[cursor + 1])) cursor++;
    runs.push({ i0: start, i1: cursor });
    cursor++;
  }
  if (cons.known && cons.ranges.length === 0) return empty([], false);
  if (!cons.known && runs.length === 0) return empty();

  const isDefined = (x: number) => Number.isFinite(fn.evaluate(x));
  const pieces: { from: number; to: number }[] = [];
  const foundPoles: number[] = [];

  if (cons.known) {
    for (const range of cons.ranges) {
      if (range.to > range.from) {
        pieces.push({ from: range.from, to: range.to });
      }
    }
    for (const pole of cons.poles) {
      const inDomain = cons.ranges.some(
        (range) => pole >= range.from - 1e-7 && pole <= range.to + 1e-7
      );
      if (inDomain) foundPoles.push(pole);
    }
  } else {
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
      if (run.i1 === xs.length - 1) {
        to = Infinity;
      } else if (r + 1 < runs.length) {
        const next = runs[r + 1];
        const gap = xs[next.i0] - xs[run.i1];
        const localStep = Math.max(
          xs[run.i1] - xs[Math.max(0, run.i1 - 1)],
          xs[Math.min(xs.length - 1, next.i0 + 1)] - xs[next.i0]
        );
        if (gap <= localStep * 3.5) {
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
  const keptPoles = cons.known
    ? poles.filter((pole) =>
        cons.ranges.some(
          (range) => pole >= range.from - 1e-5 && pole <= range.to + 1e-5
        )
      )
    : poles;

  // Split domain pieces at interior poles.
  const splitPieces: { from: number; to: number }[] = [];
  for (const piece of pieces) {
    const inside = keptPoles.filter(
      (pole) =>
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
    for (let i = 0; i < xs.length; i++) {
      const x = xs[i];
      if (x <= piece.from + 1e-7 || x >= piece.to - 1e-7) continue;
      if (!Number.isFinite(ys[i]) || !Number.isFinite(dys[i])) continue;
      points.push({ x, dy: dys[i] });
    }
    for (let i = 0; i < points.length; i++) {
      const current = points[i];
      if (i === 0) continue;
      const previous = points[i - 1];
      if (
        previous.dy * current.dy <= 0 &&
        (previous.dy !== 0 || current.dy !== 0) &&
        Math.max(Math.abs(previous.dy), Math.abs(current.dy)) > 1e-9
      ) {
        const root = bisectRoot(
          dfn.evaluate,
          previous.x,
          current.x,
          previous.dy,
          current.dy
        );
        if (root !== null) zerosRaw.push(cleanNumber(root));
      }
      // Even-multiplicity zero: |f'| has a local minimum near 0.
      if (
        i + 1 < points.length &&
        Math.abs(current.dy) <= Math.abs(previous.dy) &&
        Math.abs(current.dy) <= Math.abs(points[i + 1].dy) &&
        Math.abs(current.dy) < 1e-2 &&
        Math.max(
          Math.abs(previous.dy),
          Math.abs(points[i + 1].dy)
        ) > 1e-9 &&
        (previous.dy !== 0 ||
          current.dy !== 0 ||
          points[i + 1].dy !== 0)
      ) {
        const root = refineLocalMinimum(
          dfn.evaluate,
          previous.x,
          points[i + 1].x
        );
        if (root !== null) zerosRaw.push(cleanNumber(root));
      }
    }
  }

  const zeros = uniqueSorted(zerosRaw).filter((zero) => {
    if (keptPoles.some((pole) => Math.abs(pole - zero) < 1e-4)) return false;
    return splitPieces.some(
      (piece) =>
        zero > piece.from + 1e-4 && zero < piece.to - 1e-4
    );
  });

  if (zeros.length > MAX_CRITICAL) {
    return empty(keptPoles, true);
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
      poles: keptPoles,
      truncated: false,
    },
    variationSummary: {
      segments: variationSegments,
      extrema,
      truncated: false,
    },
  };
  };

  const coreXs = buildCoreGrid();
  const core = analyzeGrid(coreXs);
  if (
    core.signTable.truncated ||
    core.variationSummary.truncated ||
    core.signTable.poles.length > MAX_CRITICAL
  ) {
    return { variations: core, grid: coreXs };
  }

  const right = findOuterEvidence(
    fn.evaluateRaw,
    dfn.evaluateRaw,
    CORE_MAX,
    1
  );
  const left = findOuterEvidence(
    fn.evaluateRaw,
    dfn.evaluateRaw,
    Math.abs(CORE_MIN),
    -1
  );
  if (right.periodic || left.periodic) {
    return { variations: markTruncated(core), grid: coreXs };
  }

  const plan = buildExtentPlan(right, left, cons);
  if (
    plan.rightExtent <= CORE_MAX &&
    plan.leftExtent <= Math.abs(CORE_MIN)
  ) {
    return { variations: core, grid: coreXs };
  }
  const grid = extendGrid(
    coreXs,
    plan.leftExtent,
    plan.rightExtent,
    plan.evidence
  );
  const result = analyzeGrid(grid);
  if (right.tooMany || left.tooMany) {
    return { variations: markTruncated(result), grid };
  }
  return { variations: result, grid };
}
