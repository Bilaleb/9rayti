import { test } from "node:test";
import assert from "node:assert/strict";
import { analyzeFunction, formatInterval } from "../lib/math/analyze";
import { buildFunctionAiHandoff } from "../lib/math/aiHandoff";

function near(actual: number | undefined, expected: number, tolerance = 1e-3) {
  assert.ok(actual !== undefined, "value exists");
  if (!Number.isFinite(expected)) {
    assert.equal(actual, expected);
    return;
  }
  assert.ok(
    Math.abs(actual - expected) < tolerance,
    `${actual} should be near ${expected}`
  );
}

test("builds a derivative sign table and variation summary for a polynomial", () => {
  const analysis = analyzeFunction("x^2 - 4*x + 3", "rad");
  assert.ok(analysis.signTable);
  assert.ok(analysis.variationSummary);

  assert.equal(analysis.signTable.truncated, false);
  assert.equal(analysis.signTable.segments.length, 2);
  assert.equal(analysis.signTable.segments[0].sign, "-");
  near(analysis.signTable.segments[0].from, -Infinity);
  near(analysis.signTable.segments[0].to, 2);
  assert.equal(analysis.signTable.segments[1].sign, "+");
  near(analysis.signTable.segments[1].from, 2);
  near(analysis.signTable.segments[1].to, Infinity);
  assert.equal(analysis.signTable.zeros.length, 1);
  near(analysis.signTable.zeros[0], 2);

  assert.equal(analysis.variationSummary.segments.length, 2);
  assert.equal(analysis.variationSummary.segments[0].direction, "decreasing");
  assert.equal(analysis.variationSummary.segments[1].direction, "increasing");
  assert.equal(analysis.variationSummary.extrema.length, 1);
  assert.equal(analysis.variationSummary.extrema[0].kind, "min");
  near(analysis.variationSummary.extrema[0].x, 2);
  near(analysis.variationSummary.extrema[0].y, -1);
});

test("scans beyond the -50..50 core to find an extremum farther out", () => {
  const analysis = analyzeFunction("x^2 - 400*x", "rad");
  assert.ok(analysis.signTable);
  assert.ok(analysis.variationSummary);

  assert.equal(analysis.signTable.truncated, false);
  assert.equal(analysis.signTable.zeros.length, 1);
  near(analysis.signTable.zeros[0], 200);
  assert.equal(analysis.signTable.segments.length, 2);
  assert.equal(analysis.signTable.segments[0].sign, "-");
  near(analysis.signTable.segments[0].to, 200);
  assert.equal(analysis.signTable.segments[1].sign, "+");
  near(analysis.signTable.segments[1].from, 200);
  near(analysis.signTable.segments[1].to, Infinity);

  assert.equal(analysis.variationSummary.extrema.length, 1);
  assert.equal(analysis.variationSummary.extrema[0].kind, "min");
  near(analysis.variationSummary.extrema[0].x, 200);
  near(analysis.variationSummary.extrema[0].y, -40000);
});

test("splits an extended table at a pole found beyond the core range", () => {
  const analysis = analyzeFunction("1/(x-100)^2", "rad");
  assert.ok(analysis.signTable);
  assert.ok(analysis.variationSummary);

  assert.equal(analysis.signTable.truncated, false);
  assert.equal(analysis.signTable.poles.length, 1);
  near(analysis.signTable.poles[0], 100);
  assert.equal(analysis.signTable.segments.length, 2);
  assert.equal(analysis.signTable.segments[0].sign, "+");
  near(analysis.signTable.segments[0].to, 100);
  assert.equal(analysis.signTable.segments[1].sign, "-");
  near(analysis.signTable.segments[1].from, 100);
  assert.equal(analysis.signTable.zeros.length, 0);
  assert.equal(analysis.variationSummary.extrema.length, 0);
  assert.equal(analysis.variationSummary.segments[0].direction, "increasing");
  assert.equal(analysis.variationSummary.segments[1].direction, "decreasing");
});

test("detects far domain boundaries and poles without a derivative sign change", () => {
  const boundary = analyzeFunction("sqrt(2000 - x)", "rad");
  assert.ok(boundary.signTable);
  assert.ok(boundary.variationSummary);
  assert.equal(boundary.signTable.truncated, false);
  assert.equal(boundary.signTable.segments.length, 1);
  near(boundary.signTable.segments[0].from, -Infinity);
  near(boundary.signTable.segments[0].to, 2000);
  assert.equal(boundary.signTable.segments[0].sign, "-");
  assert.equal(boundary.signTable.zeros.length, 0);
  assert.equal(boundary.signTable.poles.length, 0);
  assert.equal(boundary.variationSummary.segments.length, 1);
  near(boundary.variationSummary.segments[0].to, 2000);
  assert.equal(boundary.variationSummary.segments[0].direction, "decreasing");

  const pole = analyzeFunction("1/(x-1000)", "rad");
  assert.ok(pole.signTable);
  assert.ok(pole.variationSummary);
  assert.equal(pole.signTable.truncated, false);
  assert.equal(pole.signTable.poles.length, 1);
  near(pole.signTable.poles[0], 1000);
  assert.equal(pole.signTable.segments.length, 2);
  assert.ok(pole.signTable.segments.every((segment) => segment.sign === "-"));
  near(pole.signTable.segments[0].to, 1000);
  near(pole.signTable.segments[1].from, 1000);
  assert.equal(pole.signTable.zeros.length, 0);
  assert.ok(
    pole.variationSummary.segments.every(
      (segment) => segment.direction === "decreasing"
    )
  );

  const exponential = analyzeFunction("exp(x)", "rad");
  assert.ok(exponential.signTable);
  assert.equal(exponential.signTable.segments.length, 1);
  near(exponential.signTable.segments[0].from, -Infinity);
  near(exponential.signTable.segments[0].to, Infinity);
});

test("handles a rational function with a pole and a logarithmic domain", () => {
  const rational = analyzeFunction("1/(x-2)", "rad");
  assert.ok(rational.signTable);
  assert.equal(rational.signTable.poles.length, 1);
  near(rational.signTable.poles[0], 2);
  assert.equal(rational.signTable.segments.length, 2);
  assert.ok(rational.signTable.segments.every((segment) => segment.sign === "-"));
  assert.ok(
    rational.variationSummary?.segments.every(
      (segment) => segment.direction === "decreasing"
    )
  );
  assert.equal(rational.variationSummary?.extrema.length, 0);

  const logarithmic = analyzeFunction("ln(x)/x", "rad");
  assert.ok(logarithmic.signTable);
  assert.ok(logarithmic.variationSummary);
  near(logarithmic.signTable.segments[0].from, 0);
  assert.equal(logarithmic.signTable.segments[0].sign, "+");
  assert.equal(logarithmic.signTable.segments[1].sign, "-");
  near(logarithmic.signTable.zeros[0], Math.E);
  assert.equal(logarithmic.variationSummary.extrema[0].kind, "max");
  near(logarithmic.variationSummary.extrema[0].y, 1 / Math.E);
});

test("handles constant and unsupported functions", () => {
  const constant = analyzeFunction("3", "rad");
  assert.equal(constant.signTable?.segments.length, 1);
  assert.equal(constant.signTable?.segments[0].sign, "0");
  assert.equal(constant.variationSummary?.segments[0].direction, "constant");
  assert.equal(constant.variationSummary?.extrema.length, 0);

  const unsupported = analyzeFunction("floor(x)", "rad");
  assert.equal(unsupported.derivative, null);
  assert.equal(unsupported.signTable, null);
  assert.equal(unsupported.variationSummary, null);
});

test("marks oscillating functions as truncated instead of showing a false table", () => {
  const analysis = analyzeFunction("sin(x)", "rad");
  assert.equal(analysis.signTable?.truncated, true);
  assert.equal(analysis.variationSummary?.truncated, true);
  assert.equal(analysis.signTable?.segments.length, 0);
});

test("includes computed sign table and variation summary in the 9ray AI handoff", () => {
  const expression = "x^2 - 4*x + 3";
  const analysis = analyzeFunction(expression, "rad");
  const fr = buildFunctionAiHandoff(expression, analysis, "fr");
  assert.equal(fr.ok, true);
  if (!fr.ok) return;
  assert.match(fr.question, /tableau de signes fourni/i);
  assert.match(fr.context, /Tableau de signes de f'\(x\) : f'\(x\) < 0 sur \]-∞ ; 2\[/);
  assert.match(fr.context, /f'\(x\) = 0 en x = 2/);
  assert.match(fr.context, /f'\(x\) > 0 sur \]2 ; \+∞\[/);
  assert.match(fr.context, /Variations de f : décroissante sur \]-∞ ; 2\]/);
  assert.match(fr.context, /croissante sur \[2 ; \+∞\[/);
  assert.match(fr.context, /Minimum en x = 2, f\(2\) = -1/);

  const arExpression = "ln(x)/x";
  const arAnalysis = analyzeFunction(arExpression, "rad");
  const ar = buildFunctionAiHandoff(arExpression, arAnalysis, "ar");
  assert.equal(ar.ok, true);
  if (!ar.ok) return;
  assert.match(ar.context, /جدول إشارة f'\(x\)/);
  assert.match(ar.context, /f'\(x\) > 0 على \]0 ; 2\.718\[/);
  assert.match(ar.context, /f'\(x\) < 0 على \]2\.718 ; \+∞\[/);
  assert.match(ar.context, /تغيرات الدالة f : متزايدة على \]0 ; 2\.718\]/);
  assert.match(ar.context, /متناقصة على \[2\.718 ; \+∞\[/);
});


test("uses the extended scan for domain, roots, extrema, asymptotes and limits", () => {
  const boundary = analyzeFunction("sqrt(2000 - x)", "rad");
  assert.equal(boundary.domain.length, 1);
  near(boundary.domain[0].min, -Infinity);
  near(boundary.domain[0].max, 2000);
  assert.equal(boundary.domain[0].maxOpen, false);

  const pole = analyzeFunction("1/(x-1000)", "rad");
  assert.equal(pole.domain.length, 2);
  assert.equal(pole.asymptotes.vertical.length, 1);
  near(pole.asymptotes.vertical[0], 1000);
  assert.equal(pole.asymptotes.horizontal.length, 1);
  near(pole.asymptotes.horizontal[0], 0);
  const plusInfinity = pole.limits.find((limit) => limit.at === "+∞");
  assert.ok(plusInfinity);
  assert.equal(plusInfinity.value, 0);
  assert.ok(pole.limits.some((limit) => limit.at === "1000⁺" && limit.value === null));

  const polynomial = analyzeFunction("x^2 - 1e6", "rad");
  assert.equal(polynomial.roots.length, 2);
  near(polynomial.roots[0], -1000);
  near(polynomial.roots[1], 1000);
  assert.equal(polynomial.extrema.length, 1);
  near(polynomial.extrema[0].x, 0);
  near(polynomial.extrema[0].y, -1e6);

  const logarithmic = analyzeFunction("ln(x-1000)", "rad");
  assert.equal(logarithmic.domain.length, 1);
  near(logarithmic.domain[0].min, 1000);
  assert.equal(logarithmic.domain[0].minOpen, true);
  near(logarithmic.domain[0].max, Infinity);
  assert.ok(logarithmic.asymptotes.vertical.some((x) => Math.abs(x - 1000) < 1e-3));
  assert.ok(logarithmic.roots.some((root) => Math.abs(root - 1001) < 1e-3));

  const leftBoundary = analyzeFunction("sqrt(x+1000)", "rad");
  assert.equal(leftBoundary.domain.length, 1);
  near(leftBoundary.domain[0].min, -1000);
  assert.equal(leftBoundary.domain[0].minOpen, false);
  near(leftBoundary.domain[0].max, Infinity);
});

test("handles poles and domain boundaries exactly at ±50", () => {
  const right = analyzeFunction("1/(x-50)", "rad");
  assert.ok(right.signTable);
  assert.equal(right.signTable.poles.length, 1);
  near(right.signTable.poles[0], 50);
  assert.equal(right.signTable.segments.length, 2);
  near(right.signTable.segments[0].to, 50);
  near(right.signTable.segments[1].from, 50);
  assert.ok(right.asymptotes.vertical.some((x) => Math.abs(x - 50) < 1e-3));

  const rightSquare = analyzeFunction("1/(x-50)^2", "rad");
  assert.ok(rightSquare.signTable);
  assert.equal(rightSquare.signTable.poles.length, 1);
  near(rightSquare.signTable.poles[0], 50);
  assert.equal(rightSquare.signTable.segments.length, 2);
  assert.equal(rightSquare.signTable.segments[0].sign, "+");
  assert.equal(rightSquare.signTable.segments[1].sign, "-");

  const left = analyzeFunction("1/(x+50)", "rad");
  assert.ok(left.signTable);
  assert.equal(left.signTable.poles.length, 1);
  near(left.signTable.poles[0], -50);
  assert.equal(left.signTable.segments.length, 2);
  near(left.signTable.segments[0].to, -50);
  near(left.signTable.segments[1].from, -50);
});

test("stops periodic scans and marks the tables truncated", () => {
  const tangent = analyzeFunction("tan(x/10)", "rad");
  assert.equal(tangent.signTable?.truncated, true);
  assert.equal(tangent.variationSummary?.truncated, true);
  assert.equal(tangent.signTable?.segments.length, 0);
  assert.ok((tangent.signTable?.poles.length ?? 0) <= 8);

  const sine = analyzeFunction("sin(x/20)", "rad");
  assert.equal(sine.signTable?.truncated, true);
  assert.equal(sine.variationSummary?.truncated, true);
  assert.equal(sine.signTable?.segments.length, 0);
});

test("refines far ranges around evidence to catch close features", () => {
  const analysis = analyzeFunction("(x-1000)^2*(x-1004)^2", "rad");
  assert.ok(analysis.signTable);
  assert.equal(analysis.signTable.truncated, false);
  assert.equal(analysis.signTable.zeros.length, 3);
  near(analysis.signTable.zeros[0], 1000);
  near(analysis.signTable.zeros[1], 1002);
  near(analysis.signTable.zeros[2], 1004);
  assert.equal(analysis.signTable.segments.length, 4);
  assert.equal(analysis.roots.length, 2);
  near(analysis.roots[0], 1000);
  near(analysis.roots[1], 1004);
  assert.equal(analysis.extrema.length, 3);
  assert.equal(analysis.extrema[1].kind, "max");
  near(analysis.extrema[1].x, 1002);
});

test("solves exact domains and poles from the expression", () => {
  const radical = analyzeFunction("sqrt((x-1000)*(x-2000))", "rad");
  assert.equal(radical.domain.length, 2);
  near(radical.domain[0].max, 1000);
  assert.equal(radical.domain[0].maxOpen, false);
  near(radical.domain[1].min, 2000);
  assert.equal(radical.domain[1].minOpen, false);

  const logarithm = analyzeFunction("ln(x^2-2500)", "rad");
  assert.equal(logarithm.domain.length, 2);
  near(logarithm.domain[0].max, -50);
  assert.equal(logarithm.domain[0].maxOpen, true);
  near(logarithm.domain[1].min, 50);
  assert.equal(logarithm.domain[1].minOpen, true);
  assert.equal(logarithm.asymptotes.vertical.length, 2);
  near(logarithm.asymptotes.vertical[0], -50);
  near(logarithm.asymptotes.vertical[1], 50);

  const hole = analyzeFunction("(x^2-1)/(x-1)", "rad");
  assert.equal(hole.domain.length, 2);
  near(hole.domain[0].max, 1);
  assert.equal(hole.domain[0].maxOpen, true);
  near(hole.domain[1].min, 1);
  assert.equal(hole.domain[1].minOpen, true);
  assert.equal(hole.asymptotes.vertical.length, 0);
  assert.ok(hole.roots.some((root) => Math.abs(root + 1) < 1e-3));
  assert.ok(!hole.roots.some((root) => Math.abs(root - 1) < 1e-3));

  const exponential = analyzeFunction("exp(x)", "rad");
  assert.equal(exponential.domain.length, 1);
  near(exponential.domain[0].min, -Infinity);
  near(exponential.domain[0].max, Infinity);
  assert.equal(exponential.roots.length, 0);
});

test("cleans numerical noise and formats interval brackets", () => {
  const circle = analyzeFunction("sqrt(1e6 - x^2)", "rad");
  assert.equal(circle.extrema.length, 1);
  assert.equal(circle.extrema[0].x, 0);
  near(circle.extrema[0].y, 1000);
  assert.equal(circle.signTable?.zeros[0], 0);

  assert.equal(
    formatInterval({ min: -Infinity, max: 2000, minOpen: true, maxOpen: false }),
    "]-∞ ; 2000]"
  );
  assert.equal(
    formatInterval({ min: 1000, max: Infinity, minOpen: true, maxOpen: true }),
    "]1000 ; +∞["
  );
  const boundary = analyzeFunction("sqrt(2000 - x)", "rad");
  assert.equal(boundary.domain.map(formatInterval).join(" ∪ "), "]-∞ ; 2000]");
  const pole = analyzeFunction("1/(x-1000)", "rad");
  assert.equal(
    pole.domain.map(formatInterval).join(" ∪ "),
    "]-∞ ; 1000[ ∪ ]1000 ; +∞["
  );
});


test("avoids false domains, poles and truncated tables on common cases", () => {
  const halfPower = analyzeFunction("x^(1/2)", "rad");
  assert.equal(halfPower.domain.length, 1);
  near(halfPower.domain[0].min, 0);
  assert.equal(halfPower.domain[0].minOpen, false);
  near(halfPower.domain[0].max, Infinity);
  assert.ok(halfPower.roots.some((root) => Math.abs(root) < 1e-4));

  const inverseHalfPower = analyzeFunction("x^(-1/2)", "rad");
  assert.equal(inverseHalfPower.domain.length, 1);
  near(inverseHalfPower.domain[0].min, 0);
  assert.equal(inverseHalfPower.domain[0].minOpen, true);

  const damped = analyzeFunction("exp(-x)*sin(x)", "rad");
  assert.equal(damped.asymptotes.vertical.length, 0);
  assert.equal(damped.signTable?.poles.length, 0);

  const removable = analyzeFunction("(x-1)/(x-1)", "rad");
  assert.equal(removable.signTable?.truncated, false);
  assert.equal(removable.signTable?.segments.length, 2);
  assert.equal(removable.asymptotes.vertical.length, 0);

  const circle = analyzeFunction("sqrt(1e6 - x^2)", "rad");
  assert.equal(circle.roots.length, 2);
  near(circle.roots[0], -1000);
  near(circle.roots[1], 1000);
});


test("caps vertical asymptotes and limit rows for tan(x)", () => {
  const analysis = analyzeFunction("tan(x)", "rad");
  assert.equal(analysis.asymptotes.vertical.length, 6);
  assert.ok(analysis.limits.length <= 14);
  assert.equal(analysis.limits.length, 14);
  assert.ok(analysis.asymptotes.vertical.some((x) => Math.abs(x - Math.PI / 2) < 1e-3));
  assert.ok(analysis.asymptotes.vertical.some((x) => Math.abs(x + Math.PI / 2) < 1e-3));
  assert.ok(analysis.limits.some((limit) => limit.at.includes("1.5708")));
  assert.ok(!analysis.asymptotes.vertical.some((x) => Math.abs(x) > 10));
});
