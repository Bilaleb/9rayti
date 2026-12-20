import { test } from "node:test";
import assert from "node:assert/strict";
import { FLASHCARDS } from "../lib/content/flashcards";
import { buildStudyCards, cardContentLang, cardDir } from "../lib/content/flashcards-build";
import {
  answerTypeOf,
  buildChoices,
  hasBadUnicode,
  hasBareLatexMath,
  isNearDuplicate,
  normalizeOption,
  textMatchesLang,
  unitOf,
} from "../lib/content/flashcards-engine";
import { isBadConclusion, isTemplateQuestion } from "../lib/content/flashcards-quality";
import { getTextDir } from "../lib/flashcardText";
import type { Profile } from "../lib/types";

const profile = (level: "1bac" | "2bac", track: Profile["track"], extra: Partial<Profile> = {}): Profile => ({
  level,
  track,
  name: "test",
  onboarded: true,
  ...extra,
});

test("every flashcard has a real conclusion in French and Arabic", () => {
  for (const card of FLASHCARDS) {
    assert.ok(card.q?.fr?.trim(), `${card.id} missing French question`);
    assert.ok(card.q?.ar?.trim(), `${card.id} missing Arabic question`);
    assert.ok(card.answer?.fr?.trim(), `${card.id} missing French answer`);
    assert.ok(card.answer?.ar?.trim(), `${card.id} missing Arabic answer`);
    assert.ok(card.explain?.fr?.trim(), `${card.id} missing French conclusion`);
    assert.ok(card.explain?.ar?.trim(), `${card.id} missing Arabic conclusion`);
    assert.equal(isBadConclusion(card.explain.fr, card.answer.fr), false, `${card.id} fr echo/placeholder`);
    assert.equal(isBadConclusion(card.explain.ar, card.answer.ar), false, `${card.id} ar echo/placeholder`);
  }
});

test("QCM engine keeps strict subject, language and answer-type isolation", () => {
  const p = profile("1bac", "sciExp");
  const cards = buildStudyCards(p, "ar");

  const rhetoric = cards.find((card) => card.subject === "ar" && /الخطاب الإشهاري/.test(card.q));
  assert.ok(rhetoric, "Arabic rhetoric card exists");
  const rhetoricChoices = buildChoices(rhetoric, cards);
  assert.equal(rhetoricChoices.options.length, 4);
  for (const option of rhetoricChoices.options) {
    assert.equal(textMatchesLang(option, "ar", "ar"), true, `Arabic-only option: ${option}`);
    assert.equal(/[A-Za-z0-9]/.test(option), false, `No Latin/digit in rhetoric option: ${option}`);
  }
  assert.equal(rhetoricChoices.options.some((option) => /نجيب محفوظ|1989|\$/.test(option)), false);

  const versailles = cards.find((card) => /معاهدة فرساي/.test(card.q));
  assert.ok(versailles, "Versailles card exists");
  const yearChoices = buildChoices(versailles, cards);
  assert.ok(yearChoices.options.every((option) => /^\d{4}$/.test(option)), "All year options are 4-digit years");

  const hegel = buildStudyCards(profile("2bac", "lettres"), "ar").find((card) => /هيغل/.test(card.q));
  assert.ok(hegel, "Hegel card exists");
  const hegelCards = buildStudyCards(profile("2bac", "lettres"), "ar");
  const hegelChoices = buildChoices(hegel, hegelCards);
  for (let i = 0; i < hegelChoices.options.length; i++) {
    for (let j = i + 1; j < hegelChoices.options.length; j++) {
      assert.equal(isNearDuplicate(hegelChoices.options[i], hegelChoices.options[j]), false);
    }
  }
  assert.match(hegel.explain, /اعتراف وعي آخر/);
});

test("bare LaTeX commands in math are rejected and escaped commands pass", () => {
  assert.equal(hasBareLatexMath("$dfrac{5}{2}$"), true);
  assert.equal(hasBareLatexMath("$+infty$"), true);
  assert.equal(hasBareLatexMath("$sqrt{x}$"), true);
  assert.equal(hasBareLatexMath("$\\dfrac{5}{2}$"), false);
  assert.equal(hasBareLatexMath("$+\\infty$"), false);
  assert.equal(hasBareLatexMath("$\\sqrt{x}$"), false);
});

test("formulas and unit measurements are separate answer types", () => {
  assert.equal(answerTypeOf("$U = R \\cdot I$."), "formula");
  assert.equal(answerTypeOf("$I = U \\cdot R$."), "formula");
  assert.equal(answerTypeOf("$300\\,\\text{m/s}$"), "unit");
  assert.equal(answerTypeOf("0,12 m/s"), "unit");
  assert.equal(answerTypeOf("120 m/s"), "unit");
  assert.equal(unitOf("$300\\,\\text{m/s}$"), "m/s");
  assert.notEqual(answerTypeOf("$U = R \\cdot I$."), answerTypeOf("$300\\,\\text{m/s}$"));
});

test("Loi d'Ohm choices are formulas only across profiles and languages", () => {
  for (const current of [
    profile("1bac", "sciExp"),
    profile("2bac", "pc"),
    profile("2bac", "pc", { arabicOption: true }),
  ]) {
    const cards = buildStudyCards(current, "fr");
    const ohm = cards.find((card) => card.id === "deck:pc-ohm");
    assert.ok(ohm, `Ohm card exists for ${current.level}/${current.track}`);
    const choices = buildChoices(ohm, cards);
    assert.equal(choices.options.length, 4);
    assert.ok(choices.options.every((option) => answerTypeOf(option, ohm.q) === "formula"), `formulas only: ${choices.options.join(" | ")}`);
    assert.equal(choices.options.some((option) => /m\/s/.test(option)), false, "no speed values");
  }
});

test("near-duplicate guard strips Arabic ال and rejects containment", () => {
  assert.equal(normalizeOption("الاعتراف."), "اعتراف");
  assert.equal(isNearDuplicate("اعتراف الغير", "الاعتراف"), true);
  assert.equal(isNearDuplicate("1989", "1989."), true);
  assert.equal(isNearDuplicate("3x^2-3", "3x^2-3x"), false);
});

test("template, empty, echo and corrupted cards are rejected by quality guards", () => {
  assert.equal(isTemplateQuestion("ما هو موضوع الدرس « التحولات »؟"), true);
  assert.equal(isTemplateQuestion("أي فصل يتناول « الاعتراف »؟"), true);
  assert.equal(isTemplateQuestion("Quel chapitre traite de « Nomenclature » ?"), true);
  assert.equal(isBadConclusion("اعتراف الغير.", "اعتراف الغير"), true);
  assert.equal(isBadConclusion("هذا الدرس يتناول التحولات.", "التحولات"), true);
  assert.equal(hasBadUnicode("مفهوم概念 الشخص"), true);
  assert.equal(hasBadUnicode("ميل المماس при t=0"), true);
});

test("QCM choices are deterministic and distribute the correct answer", () => {
  const cards = buildStudyCards(profile("2bac", "pc"), "fr");
  const positions = new Set<number>();
  for (const card of cards.slice(0, 40)) {
    const first = buildChoices(card, cards);
    const second = buildChoices(card, cards);
    assert.deepEqual(first, second, `stable shuffle for ${card.id}`);
    assert.equal(first.options[first.correctIndex], card.answer);
    positions.add(first.correctIndex);
    for (const option of first.options) {
      assert.equal(textMatchesLang(option, card.lang, card.subject), true, `${card.id}: ${option}`);
    }
  }
  assert.ok(positions.size >= 3, "correct position rotates across choices");
});

test("content direction is decoupled from UI language", () => {
  assert.equal(getTextDir("Qui est le narrateur ?", "fr"), "ltr");
  assert.equal(getTextDir("How do you form the passive voice?", "en"), "ltr");
  assert.equal(getTextDir("ما هدف الخطاب الإشهاري؟", "ar"), "rtl");
  assert.equal(cardDir("fr"), "ltr");
  assert.equal(cardDir("ar"), "rtl");
  assert.equal(cardContentLang("fr", profile("1bac", "lettres", { arabicOption: true })), "fr");
  assert.equal(cardContentLang("pc", profile("2bac", "pc", { arabicOption: true })), "ar");
  assert.equal(cardContentLang("pc", profile("2bac", "sm", { arabicOption: true })), "fr");
  assert.equal(cardContentLang("philo", profile("2bac", "lettres")), "ar");
});

test("built decks for every profile have real takeaways and valid typed choices", () => {
  const profiles: Profile[] = [
    profile("1bac", "sciExp"),
    profile("1bac", "sciExp", { arabicOption: true }),
    profile("1bac", "sm"),
    profile("1bac", "eco"),
    profile("1bac", "lettres"),
    profile("2bac", "pc"),
    profile("2bac", "svt", { arabicOption: true }),
    profile("2bac", "sm"),
    profile("2bac", "eco"),
    profile("2bac", "lettres"),
    profile("2bac", "pc", { bacLibre: true }),
  ];
  for (const current of profiles) {
    const cards = buildStudyCards(current, "ar");
    assert.ok(cards.length > 0, `cards exist for ${current.level}/${current.track}`);
    for (const card of cards) {
      assert.equal(isBadConclusion(card.explain, card.answer), false, `${card.id}: real conclusion`);
      assert.equal(isTemplateQuestion(card.q), false, `${card.id}: no template question`);
      assert.equal(hasBadUnicode(card.q, card.answer, card.explain), false, `${card.id}: clean Unicode`);
      const choices = buildChoices(card, cards);
      assert.equal(choices.options.length, 4, `${card.id}: 4 choices`);
      assert.equal(choices.options[choices.correctIndex], card.answer, `${card.id}: correct index`);
      for (let i = 0; i < choices.options.length; i++) {
        assert.equal(
          textMatchesLang(choices.options[i], card.lang, card.subject),
          true,
          `${card.id}: option language ${choices.options[i]}`
        );
        for (let j = i + 1; j < choices.options.length; j++) {
          assert.equal(isNearDuplicate(choices.options[i], choices.options[j]), false, `${card.id}: near duplicate`);
        }
      }
      const type = answerTypeOf(card.answer, card.q);
      if (type === "year") {
        assert.ok(choices.options.every((option) => /^\d{4}$/.test(option)), `${card.id}: years only`);
      }
      if (type === "number") {
        assert.ok(choices.options.every((option) => answerTypeOf(option, card.q) === "number"), `${card.id}: numbers only`);
      }
      if (type === "formula") {
        assert.ok(choices.options.every((option) => answerTypeOf(option, card.q) === "formula"), `${card.id}: formulas only`);
      }
      if (type === "unit") {
        assert.ok(choices.options.every((option) => answerTypeOf(option, card.q) === "unit" && unitOf(option) === unitOf(card.answer)), `${card.id}: same unit only`);
      }
      if (type === "person") {
        assert.ok(choices.options.every((option) => answerTypeOf(option, card.q) === "person"), `${card.id}: people only`);
      }
    }
  }
});
