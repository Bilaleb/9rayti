import { test } from "node:test";
import assert from "node:assert/strict";
import {
  FORMULAS,
  buildSubstitution,
  computeFormula,
  convertToDefaultUnit,
  filterFormulas,
} from "../lib/flagship/formulas";

function byId(id: string) {
  const formula = FORMULAS.find((f) => f.id === id);
  assert.ok(formula, `formula ${id} exists`);
  return formula!;
}

test("formula seed has 18+ Moroccan Bac formulas for Math, PC and SVT", () => {
  assert.ok(FORMULAS.length >= 18);
  for (const subject of ["Math", "PC", "SVT"] as const) {
    assert.ok(FORMULAS.filter((f) => f.subject === subject).length >= 4);
  }
  for (const formula of FORMULAS) {
    assert.ok(formula.variables.length > 0);
    assert.ok(formula.examExample.givenValues);
    const inputs = Object.fromEntries(
      formula.variables.map((v) => [
        v.symbol,
        { value: formula.examExample.givenValues[v.symbol] ?? NaN, unit: v.defaultUnit },
      ])
    );
    const result = computeFormula(formula, inputs);
    assert.ok(result && Number.isFinite(result.result), `${formula.id} computes its example`);
  }
});

test("formula compute handles physics, math and SVT examples", () => {
  const speed = computeFormula(byId("pc-speed"), {
    d: { value: 300, unit: "m" },
    t: { value: 20, unit: "s" },
  });
  assert.equal(speed?.result, 15);

  const pH = computeFormula(byId("pc-ph"), {
    "[H3O+]": { value: 0.001, unit: "mol/L" },
  });
  assert.ok(Math.abs((pH?.result ?? 0) - 3) < 1e-9);

  const delta = computeFormula(byId("math-discriminant"), {
    a: { value: 2 },
    b: { value: -5 },
    c: { value: 2 },
  });
  assert.equal(delta?.result, 9);

  const yieldPct = computeFormula(byId("svt-atp-yield"), {
    nATP: { value: 38 },
    Eglucose: { value: 2870 },
  });
  assert.ok(Math.abs((yieldPct?.result ?? 0) - 40.383) < 0.1);
});

test("unit conversion runs before compute (cm→m, mL→L, km/h→m/s, min→s)", () => {
  const dVar = byId("pc-speed").variables.find((v) => v.symbol === "d")!;
  const tVar = byId("pc-speed").variables.find((v) => v.symbol === "t")!;
  assert.equal(convertToDefaultUnit(dVar, 300, "km"), 300000);
  assert.equal(convertToDefaultUnit(dVar, 150, "cm"), 1.5);
  assert.equal(convertToDefaultUnit(tVar, 2, "min"), 120);

  const speed = computeFormula(byId("pc-speed"), {
    d: { value: 150, unit: "cm" },
    t: { value: 10, unit: "s" },
  });
  assert.ok(Math.abs((speed?.result ?? 0) - 0.15) < 1e-9);

  const conc = computeFormula(byId("pc-concentration"), {
    n: { value: 50, unit: "mmol" },
    V: { value: 250, unit: "mL" },
  });
  assert.ok(Math.abs((conc?.result ?? 0) - 0.2) < 1e-9);

  const kinetic = computeFormula(byId("pc-kinetic"), {
    m: { value: 1000, unit: "g" },
    v: { value: 72, unit: "km/h" },
  });
  assert.ok(Math.abs((kinetic?.result ?? 0) - 200) < 1e-9);

  assert.equal(
    computeFormula(byId("pc-speed"), { d: { value: 100 }, t: { value: 0 } }),
    null
  );
});

test("formula search, subject filter, bookmarks pin and substitution string", () => {
  const speed = byId("pc-speed");
  const bookmarked = filterFormulas(FORMULAS, { subject: "PC", bookmarks: ["math-discriminant"] });
  assert.ok(bookmarked.some((f) => f.subject === "PC"));
  const mathPinned = filterFormulas(FORMULAS, { subject: "Math", bookmarks: ["math-derivative-sqrt"], search: "dérivée" });
  assert.equal(mathPinned[0].id, "math-derivative-sqrt");
  assert.equal(filterFormulas(FORMULAS, { subject: "SVT", search: "zzz" }).length, 0);

  const result = computeFormula(speed, { d: { value: 300 }, t: { value: 20 } })!;
  const line = buildSubstitution(speed, result);
  assert.match(line, /v = d \/ t/);
  assert.match(line, /15 m\/s/);
});
