import { test } from "node:test";
import assert from "node:assert/strict";
import { installFakeBrowser } from "./helpers";
import {
  LABS_KEY,
  clearLabProgress,
  decayLambda,
  decayPercent,
  decayRemaining,
  isAsymptotesValidated,
  isBinomialValidated,
  isCellValidated,
  isComplexValidated,
  isDecayValidated,
  isDiffractionValidated,
  diffractionSpotWidth,
  dopplerObservedFrequency,
  isDopplerValidated,
  enzymeVelocity,
  isEnzymeValidated,
  isFreeFallValidated,
  isGeologyValidated,
  isImmunologyValidated,
  isIntegralValidated,
  integralRelativeError,
  isLensValidated,
  lensMagnification,
  isOhmValidated,
  isOsmosisValidated,
  isPendulumValidated,
  isPunnettValidated,
  isRcValidated,
  rcTau,
  isRlValidated,
  rlIp,
  isSequencesValidated,
  isTangentValidated,
  isTrigValidated,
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
import { DEFAULTS as titrationDefaults } from "../components/labs/TitrationLab";
import { DEFAULTS as decayDefaults } from "../components/labs/DecayLab";
import { DEFAULTS as wavesDefaults } from "../components/labs/WavesLab";
import { DEFAULTS as ohmDefaults } from "../components/labs/OhmLab";
import { DEFAULTS as projectileDefaults } from "../components/labs/ProjectileLab";
import { DEFAULTS as solutionPhDefaults } from "../components/labs/SolutionPhLab";
import { DEFAULTS as rcDefaults } from "../components/labs/pc/RcLab";
import { DEFAULTS as rlDefaults } from "../components/labs/pc/RlLab";
import { DEFAULTS as lensDefaults } from "../components/labs/pc/LensLab";
import { DEFAULTS as freeFallDefaults, PLANETS as freeFallPlanets } from "../components/labs/pc/FreeFallLab";
import { DEFAULTS as pendulumDefaults } from "../components/labs/pc/PendulumLab";
import { DEFAULTS as diffractionDefaults } from "../components/labs/pc/DiffractionLab";
import { DEFAULTS as dopplerDefaults } from "../components/labs/pc/DopplerLab";
import { DEFAULTS as cellDefaults } from "../components/labs/pc/CellLab";
import { DEFAULTS as tangentDefaults } from "../components/labs/math/TangentLab";
import { DEFAULTS as integralDefaults } from "../components/labs/math/IntegralLab";
import { DEFAULTS as sequencesDefaults } from "../components/labs/math/SequencesLab";
import { DEFAULTS as complexDefaults } from "../components/labs/math/ComplexLab";
import { DEFAULTS as binomialDefaults } from "../components/labs/math/BinomialLab";
import { DEFAULTS as trigDefaults } from "../components/labs/math/TrigLab";
import { DEFAULTS as asymptotesDefaults } from "../components/labs/math/AsymptotesLab";
import { DEFAULTS as enzymeDefaults } from "../components/labs/svt/EnzymeLab";
import { DEFAULTS as punnettDefaults } from "../components/labs/svt/PunnettLab";
import { DEFAULTS as osmosisDefaults } from "../components/labs/svt/OsmosisLab";
import { DEFAULTS as immunologyDefaults } from "../components/labs/svt/ImmunologyLab";
import { DEFAULTS as geologyDefaults } from "../components/labs/svt/GeologyLab";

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
  assert.equal(
    isTitrationValidated(titrationDefaults.va, titrationDefaults.ca, titrationDefaults.cb, titrationDefaults.vb),
    false,
    "component defaults must not validate"
  );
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
  assert.equal(
    isDecayValidated(decayDefaults.halfLife, decayDefaults.t),
    false,
    "component defaults must not validate"
  );
});

test("waves: wavelength, period and λ = 2.0 m challenge", () => {
  assert.ok(Math.abs(waveWavelength(6, 3) - 2) < 1e-12);
  assert.ok(Math.abs(wavePeriod(4) - 0.25) < 1e-12);
  assert.equal(isWavesValidated(4, 2), true);
  assert.equal(isWavesValidated(3, 1.5), true);
  assert.equal(isWavesValidated(6, 2), false);
  assert.equal(isWavesValidated(2.1, 1), false);
  assert.equal(isWavesValidated(wavesDefaults.v, wavesDefaults.f), false, "component defaults must not validate");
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
  assert.equal(isOhmValidated(ohmDefaults.u, ohmDefaults.r), false, "component defaults must not validate");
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
  assert.equal(
    isProjectileValidated(projectileDefaults.v0, projectileDefaults.h),
    false,
    "component defaults must not validate"
  );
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
  assert.equal(
    isSolutionPhValidated(solutionPhDefaults.n, solutionPhDefaults.v, solutionPhDefaults.kind),
    false,
    "component defaults must not validate"
  );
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

// ---------------------------------------------------------------------------
// New TPs: the DEFAULTS exported by each lab component must NOT validate the
// challenge, and the solved values must validate it. The tests import the
// component DEFAULTS, so a default change that validates on load fails here.
// ---------------------------------------------------------------------------

test("RC lab: defaults do not validate, solved R/C does", () => {
  assert.equal(isRcValidated(rcDefaults.r, rcDefaults.c), false, "component defaults must not validate");
  assert.ok(Math.abs(rcTau(1000, 50) - 0.05) < 1e-12);
  assert.equal(isRcValidated(1000, 100), true, "C = 100 uF gives tau = 0.10 s");
  assert.equal(isRcValidated(2000, 50), true, "R = 2000 ohm gives tau = 0.10 s");
  assert.equal(isRcValidated(500, 100), false, "tau = 0.05 s is out of tolerance");
});

test("RL lab: defaults do not validate, solved E/R does", () => {
  assert.equal(isRlValidated(rlDefaults.e, rlDefaults.r), false, "component defaults must not validate");
  assert.ok(Math.abs(rlIp(5, 100) - 0.05) < 1e-12);
  assert.equal(isRlValidated(5, 50), true, "R = 50 ohm gives I_p = 0.10 A");
  assert.equal(isRlValidated(10, 100), true, "E = 10 V gives I_p = 0.10 A");
  assert.equal(isRlValidated(5, 60), false, "I_p = 0.083 A is out of tolerance");
});

test("lens lab: defaults do not validate, solved object position does", () => {
  assert.equal(isLensValidated(lensDefaults.fp, lensDefaults.oa), false, "component defaults must not validate");
  assert.ok(Math.abs(lensMagnification(15, 5) - -0.5) < 1e-12);
  assert.equal(isLensValidated(5, -10), true, "OA = -10 cm = -2 f' gives gamma = -1");
  assert.ok(Math.abs(lensMagnification(10, 5) - -1) < 1e-12);
  assert.equal(isLensValidated(5, -10.5), false, "gamma = -0.91 is out of tolerance");
  assert.equal(isLensValidated(5, -5), false, "object at the focal point has no image");
});

test("free fall lab: defaults do not validate, solved Earth drop does", () => {
  const g0 = freeFallPlanets.find((p) => p.id === freeFallDefaults.planet)?.g ?? 9.8;
  assert.equal(
    isFreeFallValidated(freeFallDefaults.h0, freeFallDefaults.v0, g0),
    false,
    "component defaults must not validate"
  );
  assert.equal(isFreeFallValidated(20, 0, 9.8), true, "h0 = 20 m on Earth falls in 2.02 s");
  assert.equal(isFreeFallValidated(19, 0, 9.8), true, "h0 = 19 m is inside +-0.08 s");
  assert.equal(isFreeFallValidated(5, 0, 3.7), false, "Mars is not the Earth challenge");
  assert.equal(isFreeFallValidated(20, 5, 9.8), false, "v0 must be 0");
});

test("pendulum lab: defaults do not validate, solved Earth length does", () => {
  assert.equal(
    isPendulumValidated(pendulumDefaults.l, pendulumDefaults.g),
    false,
    "component defaults must not validate"
  );
  assert.equal(isPendulumValidated(1, 9.8), true, "L = 1 m on Earth gives T0 = 2.01 s");
  assert.equal(isPendulumValidated(0.2, 1.6), false, "the challenge is on Earth");
  assert.equal(isPendulumValidated(2.5, 9.8), false, "T0 = 3.17 s is out of tolerance");
});

test("diffraction lab: defaults do not validate, doubled width does", () => {
  assert.equal(
    isDiffractionValidated(diffractionDefaults.lam, diffractionDefaults.a, diffractionDefaults.d),
    false,
    "component defaults must not validate"
  );
  assert.ok(Math.abs(diffractionSpotWidth(550, 0.2, 1) - 5500) < 1e-9);
  assert.equal(isDiffractionValidated(550, 0.1, 1), true, "halving a doubles the width");
  assert.equal(isDiffractionValidated(550, 0.2, 2), true, "doubling D doubles the width");
  assert.equal(isDiffractionValidated(550, 0.2, 1.5), false, "width 8.25 mm is not doubled");
  assert.equal(isDiffractionValidated(650, 0.1, 1), true, "target doubles with lambda");
  assert.equal(isDiffractionValidated(650, 0.2, 2), true, "doubling D still doubles L at 650 nm");
  assert.equal(isDiffractionValidated(650, 0.2, 1), false, "default a and D are not doubled at 650 nm");
});

test("Doppler lab: defaults do not validate, approaching source does", () => {
  assert.equal(
    isDopplerValidated(dopplerDefaults.f0, dopplerDefaults.vs),
    false,
    "component defaults must not validate"
  );
  assert.equal(isDopplerValidated(600, 60), true, "v_s = 60 m/s gives f >= 1.2 f0");
  assert.equal(isDopplerValidated(600, -60), false, "a receding source does not validate");
  assert.ok(
    dopplerObservedFrequency(600, -60) < 600,
    "a receding source lowers the observed frequency"
  );
  assert.ok(dopplerObservedFrequency(600, 60) > 600, "an approaching source raises it");
});

test("electrochemical cell lab: defaults do not validate, Zn/Ag does", () => {
  assert.equal(isCellValidated(cellDefaults.couple), false, "component defaults must not validate");
  assert.equal(isCellValidated("fe_cu"), false, "Fe/Cu gives 0.44 V");
  assert.equal(isCellValidated("zn_ag"), true, "Zn/Ag gives the maximal 1.66 V");
  assert.equal(isCellValidated(null), false);
});

test("tangent lab: defaults do not validate, horizontal tangent does", () => {
  assert.equal(isTangentValidated("x2", tangentDefaults.x0), false, "component defaults must not validate");
  assert.equal(isTangentValidated("x2", 0), true, "f'(0) = 0 is horizontal");
  assert.equal(isTangentValidated("x2", 0.5), false, "f'(0.5) = 1 is not horizontal");
});

test("integral lab: defaults do not validate, larger n does", () => {
  assert.equal(
    isIntegralValidated(integralDefaults.b, "x2/4", integralDefaults.n),
    false,
    "component defaults must not validate"
  );
  assert.ok(integralRelativeError(3, "x2/4", 2) > 0.05, "n=2 gives 6.25 % error");
  assert.equal(isIntegralValidated(3, "x2/4", 4), true, "n=4 gives less than 5 % error");
  assert.equal(isIntegralValidated(3, "x2/4", 3), true, "n=3 already passes");
});

test("sequences lab: defaults do not validate, |q| < 1 does", () => {
  assert.equal(
    isSequencesValidated("geom", sequencesDefaults.r),
    false,
    "component defaults must not validate"
  );
  assert.equal(isSequencesValidated("geom", 0.5), true, "q=0.5 converges to 0");
  assert.equal(isSequencesValidated("geom", 1), false, "q=1 is constant, not convergent");
  assert.equal(isSequencesValidated("arith", 0.5), false, "the challenge needs geometric mode");
});

test("complex lab: defaults do not validate, z = i does", () => {
  assert.equal(isComplexValidated(complexDefaults.a, complexDefaults.b), false, "component defaults must not validate");
  assert.equal(isComplexValidated(0, 1), true, "z=i has |z|=1 and arg=pi/2");
  assert.equal(isComplexValidated(1, 1), false, "z=1+i is not on the unit circle");
  assert.equal(isComplexValidated(0, -1), false, "arg(z) = -pi/2");
});

test("binomial lab: defaults do not validate, E(X) = 6 does", () => {
  assert.equal(isBinomialValidated(binomialDefaults.n, binomialDefaults.p), false, "component defaults must not validate");
  assert.equal(isBinomialValidated(10, 0.6), true, "E(X) = 6");
  assert.equal(isBinomialValidated(15, 0.4), true, "E(X) = 6 with other n and p");
  assert.equal(isBinomialValidated(10, 0.5), false, "E(X) = 5 is out of tolerance");
});

test("trig lab: defaults do not validate, 45 degrees does", () => {
  assert.equal(isTrigValidated(trigDefaults.th), false, "component defaults must not validate");
  assert.equal(isTrigValidated(45), true, "45 deg gives sin = cos");
  assert.equal(isTrigValidated(225), false, "225 deg is outside [0, pi/2]");
});

test("asymptotes lab: defaults do not validate, y = 2 does", () => {
  assert.equal(
    isAsymptotesValidated("rat", asymptotesDefaults.a, asymptotesDefaults.c),
    false,
    "component defaults must not validate"
  );
  assert.equal(isAsymptotesValidated("rat", 4, 2), true, "a=4, c=2 gives y = 2");
  assert.equal(isAsymptotesValidated("rat", 6, 3), true, "a=6, c=3 gives y = 2");
  assert.equal(isAsymptotesValidated("inv", 4, 2), false, "the inverse function is not the challenge");
});

test("enzyme lab: defaults do not validate, optimum conditions do", () => {
  assert.equal(
    isEnzymeValidated(enzymeDefaults.T, enzymeDefaults.ph, enzymeDefaults.s),
    false,
    "component defaults must not validate"
  );
  assert.equal(isEnzymeValidated(37, 7, 90), true, "37 degC, pH 7, [S]=90 % gives v = 0.9");
  assert.equal(isEnzymeValidated(37, 7, 100), true, "maximum velocity is 1");
  assert.ok(Math.abs(enzymeVelocity(37, 7, 100) - 1) < 1e-12);
  assert.equal(isEnzymeValidated(25, 7, 100), false, "25 degC lowers the velocity");
});

test("Punnett lab: defaults do not validate, Aa x aa does", () => {
  assert.equal(isPunnettValidated(punnettDefaults.couple), false, "component defaults must not validate");
  assert.equal(isPunnettValidated("het_hom"), true, "Aa x aa gives 50 % recessive");
  assert.equal(isPunnettValidated("hom_hom"), false, "AA x aa gives 0 % recessive");
  assert.equal(isPunnettValidated("hom_het"), false, "AA x Aa gives 0 % recessive");
  assert.equal(isPunnettValidated(null), false);
});

test("osmosis lab: defaults do not validate, isotonic C_ext does", () => {
  assert.equal(isOsmosisValidated(osmosisDefaults.cext), false, "component defaults must not validate");
  assert.equal(isOsmosisValidated(0.9), true, "C_ext = C_int = 0.9 is isotonic");
  assert.equal(isOsmosisValidated(0.1), false, "hypotonic is not isotonic");
});

test("immunology lab: defaults do not validate, secondary peak does", () => {
  assert.equal(
    isImmunologyValidated(immunologyDefaults.mode, immunologyDefaults.t),
    false,
    "component defaults must not validate"
  );
  assert.equal(isImmunologyValidated("secondary", 25), true, "secondary peak is at day 25");
  assert.equal(isImmunologyValidated("secondary", 24), true, "day 24 is inside +-1 day");
  assert.equal(isImmunologyValidated("secondary", 10), false, "before the secondary peak");
  assert.equal(isImmunologyValidated("primary", 25), false, "primary mode cannot validate");
});

test("geology lab: defaults do not validate, collision >= 30 Ma does", () => {
  assert.equal(
    isGeologyValidated(geologyDefaults.mode, geologyDefaults.time),
    false,
    "component defaults must not validate"
  );
  assert.equal(isGeologyValidated("collision", 35), true, "collision at 35 Ma forms mountains");
  assert.equal(isGeologyValidated("collision", 30), true, "30 Ma is the minimum");
  assert.equal(isGeologyValidated("collision", 29), false, "29 Ma is too young");
  assert.equal(isGeologyValidated("dorsale", 40), false, "the ridge is not the challenge");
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
