import { test } from "node:test";
import assert from "node:assert/strict";
import { installFakeBrowser } from "./helpers";

const STORAGE_KEY = "labSimProgress";

async function loadLabsProgress() {
  // Make sure the Supabase branch is off before the module reads its env.
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return import("../src/labsProgress");
}

test("lab progress starts empty and saves a finished simulation to localStorage", async () => {
  const fake = installFakeBrowser();
  fake.reset();
  const { getProgress, markSimulationCompleted, isSimulationCompleted } =
    await loadLabsProgress();

  assert.deepEqual(await getProgress(), {});
  assert.equal(await isSimulationCompleted("ohm"), false);

  await markSimulationCompleted("ohm");

  assert.deepEqual(await getProgress(), { ohm: true });
  assert.equal(await isSimulationCompleted("ohm"), true);
  assert.equal(await isSimulationCompleted("rlc"), false);
  assert.deepEqual(JSON.parse(fake.storage.getItem(STORAGE_KEY) ?? "{}"), {
    ohm: true,
  });
});

test("markSimulationCompleted keeps earlier simulations and is idempotent", async () => {
  const fake = installFakeBrowser();
  fake.reset();
  const { getProgress, markSimulationCompleted } = await loadLabsProgress();

  await markSimulationCompleted("ohm");
  await markSimulationCompleted("rlc");
  await markSimulationCompleted("ohm");

  assert.deepEqual(await getProgress(), { ohm: true, rlc: true });
});

test("getProgress reads a saved map from localStorage", async () => {
  const fake = installFakeBrowser();
  fake.reset();
  const { getProgress, isSimulationCompleted } = await loadLabsProgress();

  fake.storage.setItem(
    STORAGE_KEY,
    JSON.stringify({ rlc: true, "acid-base": false })
  );

  assert.deepEqual(await getProgress(), { rlc: true, "acid-base": false });
  assert.equal(await isSimulationCompleted("rlc"), true);
  assert.equal(await isSimulationCompleted("acid-base"), false);
});

test("resetProgress clears the saved simulations", async () => {
  const fake = installFakeBrowser();
  fake.reset();
  const { getProgress, markSimulationCompleted, resetProgress } =
    await loadLabsProgress();

  await markSimulationCompleted("ohm");
  await resetProgress();

  assert.equal(fake.storage.getItem(STORAGE_KEY), null);
  assert.deepEqual(await getProgress(), {});
});
