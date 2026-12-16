import { test } from "node:test";
import assert from "node:assert/strict";
import { FLASHCARDS } from "../lib/content/flashcards";

test("every flashcard has a non-empty conclusion in French and Arabic", () => {
  for (const card of FLASHCARDS) {
    assert.ok(card.q?.fr?.trim(), `${card.id} missing French question`);
    assert.ok(card.q?.ar?.trim(), `${card.id} missing Arabic question`);
    assert.ok(card.answer?.fr?.trim(), `${card.id} missing French answer`);
    assert.ok(card.answer?.ar?.trim(), `${card.id} missing Arabic answer`);
    assert.ok(card.explain?.fr?.trim(), `${card.id} missing French conclusion`);
    assert.ok(card.explain?.ar?.trim(), `${card.id} missing Arabic conclusion`);
  }
});
