import { test } from "node:test";
import assert from "node:assert/strict";
import { analyzeFunction } from "../lib/math/analyze";
import { differentiateExpression } from "../lib/math/derivative";
import { compileExpression } from "../lib/math/evaluator";

test("computes common Bac function derivatives symbolically", () => {
  assert.equal(differentiateExpression("x^2 - 4*x + 3"), "2*x - 4");
  assert.equal(differentiateExpression("ln(x)/x"), "(-ln(x) + 1)/x^2");
  assert.equal(differentiateExpression("1/(x-2)"), "-1/(x - 2)^2");
  assert.equal(differentiateExpression("sqrt(x+3)"), "1/(2*sqrt(x + 3))");
  assert.equal(differentiateExpression("abs(x)"), "sign(x)");
  assert.equal(differentiateExpression("x^3 - 3*x"), "3*x^2 - 3");
  assert.equal(differentiateExpression("exp(2*x)"), "2*exp(2*x)");
  assert.equal(differentiateExpression("sin(x)"), "cos(x)");
  assert.equal(differentiateExpression("x^2", "deg"), "2*x");
});

test("derivative expressions evaluate to the finite-difference derivative", () => {
  const cases: { expression: string; points: number[] }[] = [
    { expression: "x^2 - 4*x + 3", points: [-2, 0, 1.5, 3] },
    { expression: "ln(x)/x", points: [0.5, 1, 2, 4] },
    { expression: "exp(-x)*sin(x)", points: [-0.7, 0, 0.8, 2] },
    { expression: "1/(x-2)", points: [-1, 0, 3, 5] },
    { expression: "sqrt(x+3)", points: [-1, 0, 2, 6] },
    { expression: "x^3 - 3*x", points: [-2, -0.5, 1, 3] },
  ];
  for (const { expression, points } of cases) {
    const derivative = differentiateExpression(expression, "rad");
    assert.ok(derivative, `derivative exists for ${expression}`);
    const fn = compileExpression(expression, "rad");
    const dfn = compileExpression(derivative!, "rad");
    for (const x of points) {
      const h = 1e-5;
      const approx = (fn.evaluate(x + h) - fn.evaluate(x - h)) / (2 * h);
      const exact = dfn.evaluate(x);
      assert.ok(
        Math.abs(approx - exact) < 1e-3,
        `${expression} at ${x}: derivative ${exact} vs finite difference ${approx}`
      );
    }
  }
});

test("analyzeFunction stores computed derivative and returns null when unsupported", () => {
  assert.equal(analyzeFunction("x^2 - 4*x + 3", "rad").derivative, "2*x - 4");
  assert.equal(analyzeFunction("ln(x)/x", "rad").derivative, "(-ln(x) + 1)/x^2");
  assert.equal(analyzeFunction("floor(x)", "rad").derivative, null);
});
