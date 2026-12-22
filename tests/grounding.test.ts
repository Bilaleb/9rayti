import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildChatHintInstruction,
  buildChatSourcesInstruction,
  findGroundingSources,
  groundingContext,
} from "../lib/grounding";
import { getLocalizedLesson, lessonsFor } from "../lib/content";
import { makeProfile } from "./helpers";

const profile = makeProfile();

test("grounding ignores empty and stopword-only questions", () => {
  assert.deepEqual(findGroundingSources("", profile, "fr"), []);
  assert.deepEqual(findGroundingSources("les des une comment pourquoi", profile, "fr"), []);
});

test("grounding finds the lesson that matches the question and caps the result count", () => {
  const lessons = lessonsFor(profile);
  const target = lessons.find((lesson) => lesson.title.fr.trim().length >= 6);
  assert.ok(target);

  const results = findGroundingSources(target.title.fr, profile, "fr", null, 1);
  assert.equal(results.length, 1);
  assert.equal(results[0].lessonSlug, target.slug);
  assert.equal(results[0].subject, target.subject);
  assert.ok(results[0].score > 0);
  assert.ok(results[0].snippet.length > 0);
  assert.ok(results[0].snippet.length <= 320);

  const all = findGroundingSources(target.title.fr, profile, "fr", null, 10);
  assert.ok(all.length <= 10);
  for (let i = 1; i < all.length; i += 1) {
    assert.ok(all[i - 1].score >= all[i].score);
  }
});

test("grounding only returns lessons from the active profile and subject filter", () => {
  const lessons = lessonsFor(profile);
  const activeSlugs = new Set(lessons.map((lesson) => lesson.slug));
  const mathLesson = lessons.find((lesson) => lesson.subject === "math");
  assert.ok(mathLesson);

  const results = findGroundingSources(mathLesson.title.fr, profile, "fr", null, 20);
  assert.ok(results.length > 0);
  assert.equal(results.some((item) => !activeSlugs.has(item.lessonSlug)), false);

  const filtered = findGroundingSources(mathLesson.title.fr, profile, "fr", "fr", 20);
  assert.equal(filtered.every((item) => item.subject === "fr"), true);
});

test("grounding matches Arabic titles after Arabic normalization", () => {
  const arabicProfile = makeProfile({ arabicOption: true });
  const lessons = lessonsFor(arabicProfile);
  const target = lessons.find(
    (lesson) =>
      lesson.title.ar.trim().length >= 6 &&
      getLocalizedLesson(lesson, {
        uiLang: "ar",
        arabicOption: true,
        track: arabicProfile.track,
      }).contentLang === "ar"
  );
  assert.ok(target);

  const results = findGroundingSources(target.title.ar, arabicProfile, "ar", null, 5);
  assert.ok(results.some((item) => item.lessonSlug === target.slug));
});

test("groundingContext formats numbered verified sources", () => {
  assert.equal(groundingContext([]), "");
  const text = groundingContext([
    {
      lessonSlug: "math-limites",
      subject: "math",
      title: "Limites",
      snippet: "Une limite décrit le comportement d'une fonction.",
      lang: "fr",
      score: 12,
    },
  ]);
  assert.match(text, /^\[Source 1\] Limites \(lessonSlug: math-limites\) : Une limite/);
});

test("chat hint instruction depends on the photo and hint-first flag", () => {
  assert.equal(buildChatHintInstruction(true, false), "");
  assert.equal(buildChatHintInstruction(false, false), "");

  const hint = buildChatHintInstruction(true, true);
  assert.match(hint, /indice/i);
  assert.match(hint, /sans donner la réponse finale/i);

  const full = buildChatHintInstruction(false, true);
  assert.match(full, /étape par étape/i);
  assert.doesNotMatch(full, /UNIQUEMENT un indice/i);
});

test("chat sources instruction keeps up to three valid sources and grounds the answer", () => {
  const none = buildChatSourcesInstruction([]);
  assert.match(none, /Aucune source interne/i);

  const malformed = buildChatSourcesInstruction([
    { title: 123 as unknown as string, snippet: "x" },
    { title: "Sans snippet", snippet: null as unknown as string },
  ]);
  assert.match(malformed, /Aucune source interne/i);

  const instruction = buildChatSourcesInstruction([
    { title: "Source A", snippet: "A".repeat(600) },
    { title: "Source B", snippet: "B" },
    { title: "Source C", snippet: "C" },
    { title: "Source D", snippet: "D" },
  ]);
  assert.match(instruction, /\[1\] Source A : A{500}\n/);
  assert.match(instruction, /\[3\] Source C : C/);
  assert.doesNotMatch(instruction, /Source D/);
  assert.match(instruction, /cite le titre de la leçon/i);
});

test("localized lesson titles match the grounding language", () => {
  const lessons = lessonsFor(profile);
  const target = lessons.find((lesson) => lesson.title.fr.trim().length >= 6);
  assert.ok(target);
  const loc = getLocalizedLesson(target, { uiLang: "fr", track: profile.track });
  assert.equal(loc.title, target.title.fr);
});
