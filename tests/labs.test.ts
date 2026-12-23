import { test } from "node:test";
import assert from "node:assert/strict";
import { installFakeBrowser } from "./helpers";
import {
  LABS_KEY,
  clearLabProgress,
  decayLambda,
  decayPercent,
  decayRemaining,
  isDecayValidated,
  isOhmValidated,
  isProjectileValidated,
  isSolutionPhValidated,
  isTitrationValidated,
  isWavesValidated,
  labForLesson,
  ohmCurrent,
  ohmPower,
  projectilePath,
  projectileRange,
  projectileTime,
  solutionConcentration,
  solutionPh,
  solutionPhCurve,
  loadLabProgress,
  markTpValidated,
  titrationCurve,
  titrationPh,
  titrationVbe,
  wavePeriod,
  waveWavelength,
} from "../lib/labs";
import { findLesson } from "../lib/content";

test("titration: V_BE, pH curve and equivalence challenge", () => {
  assert.ok(Math.abs(titrationVbe(0.12, 20, 0.1) - 24) < 1e-9);
  assert.ok(Math.abs(titrationPh(0.1, 20, 0.1, 0) - 1) < 1e-6, "strong acid pH = 1");
  assert.ok(Math.abs(titrationPh(0.1, 20, 0.1, 20) - 7) < 1e-6, "pH = 7 at equivalence");
  assert.ok(titrationPh(0.1, 20, 0.1, 25) > 11, "basic after equivalence");
  const curve = titrationCurve(0.1, 20, 0.1);
  assert.equal(curve.length, 121);
  for (let i = 1; i < curve.length; i++) {
    assert.ok(curve[i].ph >= curve[i - 1].ph - 1e-9, "pH is non-decreasing");
  }
  assert.equal(isTitrationValidated(20, 0.1, 0.1, 20.4), true, "within ±0.5 mL");
  assert.equal(isTitrationValidated(20, 0.1, 0.1, 19.6), true, "within ±0.5 mL");
  assert.equal(isTitrationValidated(20, 0.1, 0.1, 19.4), false, "outside ±0.5 mL");
  assert.equal(isTitrationValidated(20, 0.1, 0.1, 20.6), false, "outside ±0.5 mL");
  assert.equal(isTitrationValidated(25, 0.2, 0.05, 30), false, "V_BE above slider range");
});

test("decay: exponential law, half-life markers and 25 % challenge", () => {
  assert.ok(Math.abs(decayLambda(4) - Math.LN2 / 4) < 1e-12);
  assert.ok(Math.abs(decayPercent(4, 4) - 50) < 1e-9, "half remains after t½");
  assert.ok(Math.abs(decayPercent(4, 8) - 25) < 1e-9, "quarter remains after 2 t½");
  assert.ok(Math.abs(decayPercent(4, 12) - 12.5) < 1e-9, "eighth remains after 3 t½");
  assert.ok(Math.abs(decayRemaining(1000, 2, 4) - 250) < 1e-9);
  assert.equal(isDecayValidated(4, 8), true);
  assert.equal(isDecayValidated(4, 7.5), false);
  assert.equal(isDecayValidated(4, 8.5), false);
  assert.equal(isDecayValidated(10, 20), true, "2 t½ reachable inside 0–40");
});

test("waves: wavelength, period and λ = 2.0 m challenge", () => {
  assert.ok(Math.abs(waveWavelength(6, 3) - 2) < 1e-12);
  assert.ok(Math.abs(wavePeriod(4) - 0.25) < 1e-12);
  assert.equal(isWavesValidated(4, 2), true);
  assert.equal(isWavesValidated(3, 1.5), true);
  assert.equal(isWavesValidated(6, 2), false);
  assert.equal(isWavesValidated(2.1, 1), false);
});

test("Ohm's law: I = U / R, power and I = 0.20 A challenge", () => {
  assert.ok(Math.abs(ohmCurrent(12, 60) - 0.2) < 1e-12);
  assert.equal(ohmCurrent(12, 0), Infinity);
  assert.ok(Math.abs(ohmPower(12, 60) - 2.4) < 1e-12);
  assert.equal(isOhmValidated(12, 60), true);
  assert.equal(isOhmValidated(12, 70), false, "I = 0.171 A is too low");
  assert.equal(isOhmValidated(14, 60), false, "I = 0.233 A is too high");
  assert.equal(isOhmValidated(0, 60), false);
  assert.equal(isOhmValidated(12, 0), false);
});

test("projectile: fall time, range, path and 40 m target challenge", () => {
  assert.ok(Math.abs(projectileTime(20) - Math.sqrt(40 / 9.8)) < 1e-12);
  assert.equal(projectileTime(0), 0);
  assert.ok(Math.abs(projectileRange(20, 20) - 20 * Math.sqrt(40 / 9.8)) < 1e-12);
  const path = projectilePath(20, 20);
  assert.equal(path.length, 81);
  assert.ok(Math.abs(path[0].x) < 1e-12 && Math.abs(path[0].y - 20) < 1e-12, "starts at h");
  assert.ok(Math.abs(path[path.length - 1].x - projectileRange(20, 20)) < 1e-9);
  assert.ok(Math.abs(path[path.length - 1].y) < 1e-9, "lands on the ground");
  for (const pt of path) assert.ok(pt.y >= 0);
  assert.equal(isProjectileValidated(20, 20), true);
  assert.equal(isProjectileValidated(12, 20), false, "range = 24.2 m");
  assert.equal(isProjectileValidated(40, 80), false, "range = 161.6 m");
});

test("solutions and pH: concentration, strong acid/base and dilution challenge", () => {
  assert.ok(Math.abs(solutionConcentration(1, 100) - 0.01) < 1e-12);
  assert.equal(solutionConcentration(1, 0), 0);
  assert.ok(Math.abs(solutionPh(1, 100, "acid") - 2) < 1e-9);
  assert.ok(Math.abs(solutionPh(1, 100, "base") - 12) < 1e-9);
  assert.ok(Math.abs(solutionPh(1, 1000, "acid") - 3) < 1e-9);
  assert.ok(Math.abs(solutionPh(0.01, 1000, "base") - 9) < 1e-9, "base pH = 14 + log C");
  assert.equal(solutionPh(0, 100, "acid"), 0);
  assert.equal(solutionPh(0, 100, "base"), 14);
  const curve = solutionPhCurve(1, "acid");
  assert.equal(curve.length, 121);
  for (let i = 1; i < curve.length; i++) {
    assert.ok(curve[i].ph >= curve[i - 1].ph - 1e-9, "dilution raises the pH");
  }
  assert.equal(isSolutionPhValidated(1, 1000, "acid"), true);
  assert.equal(isSolutionPhValidated(1, 100, "acid"), false);
  assert.equal(isSolutionPhValidated(0.5, 500, "acid"), true);
  assert.equal(isSolutionPhValidated(1, 1000, "base"), false, "base cannot pass the acid challenge");
});

test("validated TPs persist in 9rayti_labs_v1", () => {
  const fake = installFakeBrowser();
  fake.reset();
  assert.deepEqual(loadLabProgress(), []);
  assert.deepEqual(markTpValidated("tp_titration"), ["tp_titration"]);
  assert.deepEqual(markTpValidated("tp_titration"), ["tp_titration"], "idempotent");
  assert.deepEqual(markTpValidated("tp_waves"), ["tp_titration", "tp_waves"]);
  assert.ok(fake.storage.getItem(LABS_KEY));
  assert.deepEqual(loadLabProgress(), ["tp_titration", "tp_waves"]);
  fake.storage.setItem(LABS_KEY, JSON.stringify(["tp_decay", "bogus", "tp_decay"]));
  assert.deepEqual(loadLabProgress(), ["tp_decay"]);
  fake.storage.setItem(LABS_KEY, "not-json");
  assert.deepEqual(loadLabProgress(), []);
  clearLabProgress();
  assert.deepEqual(loadLabProgress(), []);
});

test("PC / Chimie lessons link to their matching simulation", () => {
  const ondes = findLesson("pc-ondes");
  const radio = findLesson("pc-radioactivite");
  const acide = findLesson("pc-acide-base");
  const math = findLesson("math-limites");
  if (ondes) assert.equal(labForLesson(ondes), "tp_waves");
  if (radio) assert.equal(labForLesson(radio), "tp_decay");
  if (acide) assert.equal(labForLesson(acide), "tp_titration");
  if (math) assert.equal(labForLesson(math), null);
  // At least one lesson must map to each lab.
  for (const slug of ["pc-ondes", "pc-radioactivite", "pc-acide-base"]) {
    const lesson = findLesson(slug);
    if (lesson) assert.ok(labForLesson(lesson), `${slug} should map to a lab`);
  }
  const meca = findLesson("pc-2bac-mecanique");
  const rc = findLesson("pc-dipole-rc");
  const mole = findLesson("pc-mole");
  if (meca) assert.equal(labForLesson(meca), "tp_projectile");
  if (rc) assert.equal(labForLesson(rc), "tp_ohm");
  if (mole) assert.equal(labForLesson(mole), "tp_solution_ph");
  assert.ok(meca && rc && mole, "mapped lessons exist");
});
