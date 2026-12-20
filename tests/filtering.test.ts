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

test("Bac Libre combines Régional 1bac and National 2bac for the filière", () => {
  const p = profile("2bac", "pc", true);
  const ls = lessonsFor(p);
  assert.ok(ls.some((l) => l.subject === "histgeo" && l.levels.includes("1bac")));
  assert.ok(ls.some((l) => l.slug === "histgeo-1bac-maroc-bina" && l.levels.includes("2bac")));
  assert.ok(ls.some((l) => l.slug === "ar-1bac-khitab" && l.levels.includes("1bac")));
  assert.ok(ls.every((l) => l.levels.includes("1bac") || l.levels.includes("2bac")));
  assert.ok(ls.every((l) => l.tracks.includes("pc")));
});

test("misplaced 2bac histgeo cards stay out of 1ere Bac Regional", () => {
  const misplaced = ["histgeo-1bac-maroc-bina", "histgeo-1bac-monde-froide", "histgeo-1bac-decolonisation", "histgeo-1bac-maroc-geo"];
  for (const track of ["sciExp", "sm", "eco", "lettres"] as const) {
    const ls = lessonsFor(profile("1bac", track));
    for (const slug of misplaced) {
      assert.equal(ls.some((l) => l.slug === slug), false, `${slug} leaked into 1bac ${track}`);
    }
    for (const slug of ["histgeo-1bac-usa", "histgeo-1bac-eu", "histgeo-1bac-china"]) {
      assert.equal(ls.some((l) => l.slug === slug), true, `${slug} missing in 1bac ${track}`);
    }
  }
});

test("Bac Libre pc keeps 1bac regional Arabic without leaking other tracks", () => {
  const p = profile("2bac", "pc", true);
  const ls = lessonsFor(p);
  const ar1bac = ls.filter((l) => l.subject === "ar" && l.levels.includes("1bac"));
  assert.equal(ar1bac.length, 6);
  assert.equal(ls.some((l) => l.slug === "lsh-adab-ihya-namudaj"), false);
  assert.equal(ls.some((l) => l.slug === "gestion-1bac-comptabilite"), false);
});

test("1bac SVT returns SVT lessons at 1bac", () => {
  const p = profile("1bac", "svt");
  const ls = lessonsFor(p);
  assert.ok(ls.length > 0);
  assert.ok(ls.every((l) => l.levels.includes("1bac")));
});