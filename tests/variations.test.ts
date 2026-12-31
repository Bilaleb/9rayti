import { test } from "node:test";
import assert from "node:assert/strict";
import { analyzeFunction } from "../lib/math/analyze";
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
