import { test } from "node:test";
import assert from "node:assert/strict";
import { lessonsFor } from "../lib/content";
import type { Profile } from "../lib/types";

function profile(level: "1bac" | "2bac", track: any, bacLibre = false): Profile {
  return { level, track, name: "t", onboarded: true, bacLibre };
}

test("2bac PC returns PC lessons only at 2bac level", () => {
  const p = profile("2bac", "pc");
  const ls = lessonsFor(p);
  assert.ok(ls.length > 0);
  assert.ok(ls.every((l) => l.levels.includes("2bac")));
  assert.ok(ls.every((l) => l.tracks.includes("pc")));
});

test("Bac Libre returns 2bac + histgeo 1bac", () => {
  const p = profile("2bac", "pc", true);
  const ls = lessonsFor(p);
  assert.ok(ls.some((l) => l.subject === "histgeo" && l.levels.includes("1bac")));
  assert.ok(ls.every((l) => l.subject === "histgeo" ? l.levels.includes("1bac") : l.levels.includes("2bac")));
});

test("Bac Libre does not include 1bac non-histgeo lessons", () => {
  const p = profile("2bac", "pc", true);
  const ls = lessonsFor(p);
  const nonHistgeo1bac = ls.filter((l) => l.subject !== "histgeo" && l.levels.includes("1bac") && !l.levels.includes("2bac"));
  assert.equal(nonHistgeo1bac.length, 0);
});

test("1bac SVT returns SVT lessons at 1bac", () => {
  const p = profile("1bac", "svt");
  const ls = lessonsFor(p);
  assert.ok(ls.length > 0);
  assert.ok(ls.every((l) => l.levels.includes("1bac")));
});