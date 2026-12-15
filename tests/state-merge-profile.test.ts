import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeStates } from "../lib/stateMerge";
import type { AppState, Profile } from "../lib/types";

function state(patch: Partial<AppState> = {}): AppState {
  return {
    profile: null,
    lang: "fr",
    streakCount: 0,
    lastVisit: null,
    lastLessonDate: null,
    completed: [],
    quiz: {},
    exams: {},
    soundOn: true,
    ...patch,
  };
}

function profile(patch: Partial<Profile> = {}): Profile {
  return {
    level: "2bac",
    track: "pc",
    name: "t",
    onboarded: true,
    ...patch,
  };
}

test("newer local profile wins over older cloud profile", () => {
  const local = state({
    profile: profile({ arabicOption: true }),
    profileUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  const cloud = state({
    profile: profile({ arabicOption: false }),
    profileUpdatedAt: "2026-12-10T12:00:00.000Z",
  });
  const merged = mergeStates(local, cloud);
  assert.equal(merged.profile?.arabicOption, true);
  assert.equal(merged.profileUpdatedAt, "2026-12-15T12:00:00.000Z");
});

test("newer cloud profile wins over older local profile", () => {
  const local = state({
    profile: profile({ arabicOption: false }),
    profileUpdatedAt: "2026-12-10T12:00:00.000Z",
  });
  const cloud = state({
    profile: profile({ arabicOption: true }),
    profileUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  const merged = mergeStates(local, cloud);
  assert.equal(merged.profile?.arabicOption, true);
  assert.equal(merged.profileUpdatedAt, "2026-12-15T12:00:00.000Z");
});

test("timestamped local profile wins over untimestamped cloud profile", () => {
  const local = state({
    profile: profile({ arabicOption: true }),
    profileUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  const cloud = state({ profile: profile({ arabicOption: false }) });
  const merged = mergeStates(local, cloud);
  assert.equal(merged.profile?.arabicOption, true);
});

test("two untimestamped profiles keep the current one", () => {
  const local = state({ profile: profile({ arabicOption: true }) });
  const cloud = state({ profile: profile({ arabicOption: false }) });
  const merged = mergeStates(local, cloud);
  assert.equal(merged.profile?.arabicOption, true);
});

test("newer incoming language wins over older current language", () => {
  const current = state({
    lang: "fr",
    langUpdatedAt: "2026-12-10T12:00:00.000Z",
  });
  const incoming = state({
    lang: "ar",
    langUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  const merged = mergeStates(current, incoming);
  assert.equal(merged.lang, "ar");
  assert.equal(merged.langUpdatedAt, "2026-12-15T12:00:00.000Z");
});

test("older incoming language does not override newer current language", () => {
  const current = state({
    lang: "ar",
    langUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  const incoming = state({
    lang: "fr",
    langUpdatedAt: "2026-12-10T12:00:00.000Z",
  });
  const merged = mergeStates(current, incoming);
  assert.equal(merged.lang, "ar");
  assert.equal(merged.langUpdatedAt, "2026-12-15T12:00:00.000Z");
});

test("equal language stamps settle the same way in both directions", () => {
  // Same stamp, different language: the tie break must pick one winner in
  // both tab orders, or two tabs flip the choice back and forth forever.
  const a = state({
    lang: "ar",
    langUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  const b = state({
    lang: "fr",
    langUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  assert.equal(mergeStates(a, b).lang, mergeStates(b, a).lang);
  assert.equal(mergeStates(a, b).lang, "fr");
});

test("equal profile stamps settle the same way in both directions", () => {
  const a = state({
    profile: profile({ arabicOption: true }),
    profileUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  const b = state({
    profile: profile({ arabicOption: false }),
    profileUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  assert.deepEqual(
    mergeStates(a, b).profile?.arabicOption,
    mergeStates(b, a).profile?.arabicOption
  );
});

test("merging identical states changes nothing", () => {
  const s = state({
    profile: profile({ arabicOption: true }),
    profileUpdatedAt: "2026-12-15T12:00:00.000Z",
    lang: "ar",
    langUpdatedAt: "2026-12-15T12:00:00.000Z",
  });
  assert.deepEqual(JSON.parse(JSON.stringify(mergeStates(s, s))), {
    ...s,
    completedAt: {},
    examUpdatedAt: {},
  });
});
