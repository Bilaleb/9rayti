import { test } from "node:test";
import assert from "node:assert/strict";
import { weightsFor, projectedAverage } from "../lib/simulator";
import type { Track } from "../lib/types";

test("weightsFor 2bac = 25/25/50", () => {
  const w = weightsFor("2bac");
  assert.equal(w.cc, 0.25);
  assert.equal(w.regional, 0.25);
  assert.equal(w.national, 0.5);
});

test("weightsFor baclibre = 0/50/50", () => {
  const w = weightsFor("baclibre");
  assert.equal(w.cc, 0);
  assert.equal(w.regional, 0.5);
  assert.equal(w.national, 0.5);
});

test("weightsFor 1bac = 25/75/0", () => {
  const w = weightsFor("1bac");
  assert.equal(w.cc, 0.25);
  assert.equal(w.regional, 0.75);
  assert.equal(w.national, 0);
});

test("projectedAverage 2bac uses 25/25/50", () => {
  const track: Track = "pc";
  const r = projectedAverage("2bac", track, "12", {}, {});
  // cc=12*0.25 + regional(10)*0.25 + national(10)*0.5 = 3+2.5+5 = 10.5
  assert.ok(Math.abs(r - 10.5) < 1e-9);
});

test("projectedAverage baclibre uses 50/50", () => {
  const track: Track = "pc";
  const r = projectedAverage("baclibre", track, "0", {}, {});
  // regional(10)*0.5 + national(10)*0.5 = 10
  assert.ok(Math.abs(r - 10) < 1e-9);
});