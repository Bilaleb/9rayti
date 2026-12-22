import { test } from "node:test";
import assert from "node:assert/strict";
import {
  EXERCISE_HINT_STEPS,
  advanceHintStep,
  collapseHintSolution,
} from "../lib/exerciseProgress";

test("exercise hints advance one step and stop at the full correction", () => {
  assert.equal(EXERCISE_HINT_STEPS, 3);
  assert.equal(advanceHintStep(0), 1);
  assert.equal(advanceHintStep(1), 2);
  assert.equal(advanceHintStep(2), 3);
  assert.equal(advanceHintStep(3), 3);
  assert.equal(advanceHintStep(-1), 1);
  assert.equal(advanceHintStep(Number.NaN), 1);
});

test("hiding the full correction returns to the try-again step only", () => {
  assert.equal(collapseHintSolution(3), 2);
  assert.equal(collapseHintSolution(2), 2);
  assert.equal(collapseHintSolution(1), 1);
});
