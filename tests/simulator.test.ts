import { test } from "node:test";
import assert from "node:assert/strict";
import {
  initialSimLevel,
  leverageFor,
  projectedAverage,
  requiredForTarget,
  rowKey,
  weightsFor,
  type Scores,
} from "../lib/simulator";
import {
  coefficientsForTrack,
  type CoeffRow,
} from "../lib/content/curriculum";
import type { Track } from "../lib/types";

const FILIERES: Track[] = ["sm", "pc", "svt", "eco", "lettres"];

function fill(rows: CoeffRow[], value: number): Scores {
  return Object.fromEntries(
    rows.map((row, index) => [rowKey(row, index), String(value)])
  );
}

function sumCoeffs(rows: CoeffRow[]): number {
  return rows.reduce((sum, row) => sum + row.coeff, 0);
}

test("weightsFor 2bac = 25/25/50", () => {
  const w = weightsFor("2bac");
  assert.equal(w.cc, 0.25);
  assert.equal(w.regional, 0.25);
  assert.equal(w.national, 0.5);
});

test("weightsFor baclibre has no stage weighting", () => {
  const w = weightsFor("baclibre");
  assert.deepEqual(w, { cc: 0, regional: 0, national: 0 });
});

test("1ère Bac falls back to 2ème Bac, Bac Libre stays Bac Libre", () => {
  assert.equal(initialSimLevel({ level: "1bac" }), "2bac");
  assert.equal(initialSimLevel({ level: "2bac" }), "2bac");
  assert.equal(initialSimLevel({ level: "2bac", bacLibre: true }), "baclibre");
  assert.equal(initialSimLevel(undefined), "2bac");
});

test("projectedAverage 2bac uses 25/25/50 for every filière", () => {
  for (const track of FILIERES) {
    const tc = coefficientsForTrack(track);
    assert.ok(tc, `coefficients for ${track}`);
    const regional = fill(tc.regional, 14);
    const national = fill(tc.national, 16);
    const r = projectedAverage("2bac", track, "12", regional, national);
    // 12*0.25 + 14*0.25 + 16*0.5 = 3 + 3.5 + 8 = 14.5
    assert.ok(Math.abs(r - 14.5) < 1e-9, `${track}: got ${r}`);
  }
});

test("projectedAverage baclibre is a direct weighted average across all subjects", () => {
  for (const track of FILIERES) {
    const tc = coefficientsForTrack(track);
    assert.ok(tc, `coefficients for ${track}`);
    const regional = fill(tc.regional, 8);
    const national = fill(tc.national, 16);
    const regionalTotal = sumCoeffs(tc.regional);
    const nationalTotal = sumCoeffs(tc.national);
    const expected =
      (regionalTotal * 8 + nationalTotal * 16) / (regionalTotal + nationalTotal);
    // The old 50/50 stage model would always return 12 here.
    assert.notEqual(Math.abs(expected - 12) < 1e-9, true, `${track} must not use 50/50`);
    const r = projectedAverage("baclibre", track, "0", regional, national);
    assert.ok(Math.abs(r - expected) < 1e-9, `${track}: got ${r}, expected ${expected}`);
  }
});

test("projectedAverage baclibre counts missing grades as 10/20", () => {
  const track: Track = "pc";
  const r = projectedAverage("baclibre", track, "0", {}, {});
  assert.ok(Math.abs(r - 10) < 1e-9);
});

test("requiredForTarget baclibre uses combined coefficient totals", () => {
  const track: Track = "pc";
  const tc = coefficientsForTrack(track);
  assert.ok(tc);
  const regional = fill(tc.regional, 10);
  const regionalTotal = sumCoeffs(tc.regional);
  const nationalTotal = sumCoeffs(tc.national);
  const totalCoeff = regionalTotal + nationalTotal;
  const expected = (14 * totalCoeff - 10 * regionalTotal) / nationalTotal;
  const result = requiredForTarget("baclibre", track, 14, "0", regional, {});
  assert.ok(result.required !== null);
  assert.ok(Math.abs(result.required - expected) < 1e-9, `got ${result.required}`);
  assert.equal(result.reached, false);
});

test("baclibre leverage shares use combined coefficients", () => {
  for (const track of FILIERES) {
    const tc = coefficientsForTrack(track);
    assert.ok(tc, `coefficients for ${track}`);
    const combinedTotal = sumCoeffs(tc.regional) + sumCoeffs(tc.national);
    const items = leverageFor("baclibre", track, 100);
    const totalShare = items.reduce((sum, item) => sum + item.share, 0);
    assert.ok(Math.abs(totalShare - 1) < 1e-9, `${track}: shares sum ${totalShare}`);
    for (const item of items) {
      const expected = item.row.coeff / combinedTotal;
      assert.ok(Math.abs(item.share - expected) < 1e-9, `${track}: ${item.row.subject}`);
    }
  }
});
