import { test } from "node:test";
import assert from "node:assert/strict";
import {
  STUDY_SUBJECTS,
  SUBJECT_SIM_MAP,
  buildStudyPlanItem,
  emptyCompletedCounts,
  lessonListHref,
  pickSuggestedSubject,
  simLabHref,
  type StudySubject,
} from "../src/studyPlanPage";

test("simulation ids map to real labs and unknown ids return null", () => {
  assert.equal(simLabHref("ohm"), "/labs?tp=tp_ohm");
  assert.equal(simLabHref("rlc"), "/labs?tp=tp_rl");
  assert.equal(simLabHref("acid-base"), "/labs?tp=tp_titration");
  assert.equal(simLabHref("radioactive"), "/labs?tp=tp_decay");
  // Never launches an empty or broken target.
  assert.equal(simLabHref(""), null);
  assert.equal(simLabHref(undefined), null);
  assert.equal(simLabHref("does-not-exist"), null);
});

test("lesson links are real routes and never fall back to #", () => {
  for (const subject of STUDY_SUBJECTS) {
    const href = lessonListHref(subject);
    assert.ok(href.startsWith("/lessons?subject="), href);
    assert.notEqual(href, "#");
    assert.ok(!href.includes("#"));
  }
  assert.equal(lessonListHref("physics"), "/lessons?subject=pc");
  assert.equal(lessonListHref("history"), "/lessons?subject=histgeo");
});

test("study plan item never exposes an invalid simulation id", () => {
  const counts = emptyCompletedCounts();
  const item = buildStudyPlanItem(counts);
  assert.equal(item.subject, "math");
  assert.equal(item.simId, "ohm");
  assert.equal(item.simHref, "/labs?tp=tp_ohm");
  assert.equal(item.lessonHref, "/lessons?subject=math");
  assert.equal(item.reasonKey, "sp.reasonSim");
  assert.ok(item.simId && simLabHref(item.simId) !== null);

  // Philosophy has no simulation: no simId, no sim link, but a valid lesson link.
  const otherCounts = emptyCompletedCounts();
  for (const subject of STUDY_SUBJECTS) otherCounts[subject] = 2;
  otherCounts.philosophy = 0;
  const philosophy = buildStudyPlanItem(otherCounts);
  assert.equal(philosophy.subject, "philosophy");
  assert.equal(philosophy.simId, undefined);
  assert.equal(philosophy.simHref, null);
  assert.equal(philosophy.lessonHref, "/lessons?subject=philo");
  assert.equal(philosophy.reasonKey, "sp.reason");
});

test("every proposed simulation belongs to the subject map and ties are stable", () => {
  for (const subject of STUDY_SUBJECTS) {
    for (const simId of SUBJECT_SIM_MAP[subject]) {
      assert.ok(simLabHref(simId) !== null, `${subject}:${simId}`);
    }
  }
  const counts = emptyCompletedCounts() as Record<StudySubject, number>;
  assert.equal(pickSuggestedSubject(counts), "math");
  counts.math = 5;
  counts.physics = 5;
  counts.svt = 5;
  counts.philosophy = 5;
  counts.french = 5;
  counts.arabic = 5;
  counts.history = 5;
  counts.english = 5;
  assert.equal(pickSuggestedSubject(counts), "math");
});
