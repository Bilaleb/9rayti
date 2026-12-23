import { test } from "node:test";
import assert from "node:assert/strict";
import { installFakeBrowser, makeProfile } from "./helpers";
import {
  ARENA_KEY,
  ARENA_MODES,
  BASE_POINTS,
  HUMANITES_SUBJECTS,
  QUESTIONS_PER_MODE,
  availableArenaModes,
  buildArenaQuestions,
  classifyPcCard,
  eligibleArenaCards,
  loadArenaRecords,
  overallBest,
  pointsForCorrect,
  rankFor,
  recordArenaMistake,
  saveArenaResult,
  streakMultiplier,
  type ArenaMode,
} from "../lib/arena";
import { answerTypeOf, hasBareLatexMath, isNearDuplicate, normalizeOption, textMatchesLang, unitOf } from "../lib/content/flashcards-engine";
import { getWrongAnswers } from "../lib/wrongAnswers";
import type { Profile } from "../lib/types";

const PROFILES: { name: string; profile: Profile }[] = [
  { name: "2bac pc FR", profile: makeProfile({ level: "2bac", track: "pc" }) },
  {
    name: "2bac pc خيار عربي",
    profile: makeProfile({ level: "2bac", track: "pc", arabicOption: true }),
  },
  { name: "1bac sciExp", profile: makeProfile({ level: "1bac", track: "sciExp" }) },
  { name: "2bac pc Bac Libre", profile: makeProfile({ level: "2bac", track: "pc", bacLibre: true }) },
];

test("each scientific profile gets a full 10-question deck in all three subject modes", () => {
  for (const { name, profile } of PROFILES) {
    for (const mode of ["physique", "chimie", "maths"] as ArenaMode[]) {
      const deck = buildArenaQuestions(mode, profile, "fr", "test-seed");
      assert.equal(
        deck.length,
        QUESTIONS_PER_MODE,
        `${name} / ${mode}: expected ${QUESTIONS_PER_MODE} questions, got ${deck.length}`
      );
    }
  }
});

test("chrono deck mixes subjects and has more than 10 questions", () => {
  const profile = makeProfile({ level: "2bac", track: "pc" });
  const deck = buildArenaQuestions("chrono", profile, "fr", "chrono-seed");
  assert.ok(deck.length > QUESTIONS_PER_MODE, `chrono deck has ${deck.length} questions`);
  const subjects = new Set(deck.map((q) => q.subject));
  assert.ok(subjects.size >= 2, "chrono mixes subjects");
  for (const q of deck) {
    assert.ok(["math", "pc", "svt"].includes(q.subject), `unexpected chrono subject ${q.subject}`);
  }
});

test("questions stay strictly filtered by subject, level, filière and language", () => {
  for (const { name, profile } of PROFILES) {
    const expectedLang = profile.arabicOption && profile.track === "pc" ? "ar" : "fr";
    const eligible = eligibleArenaCards(profile, "fr");
    const eligibleIds = new Set(eligible.map((c) => c.id));
    for (const mode of ARENA_MODES) {
      const deck = buildArenaQuestions(mode, profile, "fr", "filter-seed");
      for (const q of deck) {
        assert.ok(eligibleIds.has(q.id), `${name}/${mode}: ${q.id} not eligible`);
        const card = eligible.find((c) => c.id === q.id)!;
        assert.equal(q.lang, card.lang, `${name}/${mode}: wrong language for ${q.id}`);
        if (mode === "humanites") {
          assert.ok(HUMANITES_SUBJECTS.includes(q.subject), `${name}: ${q.id} not a humanities subject`);
          continue;
        }
        assert.equal(q.lang, expectedLang, `${name}/${mode}: wrong language for ${q.id}`);
        if (mode === "maths") assert.equal(q.subject, "math");
        if (mode === "svt") assert.equal(q.subject, "svt");
        if (mode === "physique" || mode === "chimie") {
          assert.equal(q.subject, "pc");
          assert.equal(classifyPcCard(card), mode, `${name}/${mode}: ${q.id} classified wrong`);
        }
        if (mode === "chrono") assert.ok(["math", "pc", "svt"].includes(q.subject));
      }
    }
  }
});

test("options are safe: same language, same answer type, unique and no bare LaTeX", () => {
  const profile = makeProfile({ level: "2bac", track: "pc" });
  for (const mode of ARENA_MODES) {
    const deck = buildArenaQuestions(mode, profile, "fr", "safety-seed");
    for (const q of deck) {
      assert.equal(q.options.length, 4, `${q.id}: 4 options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
      assert.ok(!hasBareLatexMath(q.prompt), `${q.id}: prompt has bare LaTeX`);
      assert.ok(!hasBareLatexMath(q.explanation), `${q.id}: explanation has bare LaTeX`);
      const correct = q.options[q.correctIndex];
      const type = answerTypeOf(correct, q.prompt);
      const unit = unitOf(correct);
      for (let i = 0; i < q.options.length; i++) {
        const opt = q.options[i];
        assert.ok(opt.trim().length > 0, `${q.id}: empty option`);
        assert.equal(hasBareLatexMath(opt), false, `${q.id}: bare LaTeX option ${opt}`);
        assert.equal(textMatchesLang(opt, q.lang, q.subject), true, `${q.id}: wrong language option ${opt}`);
        assert.equal(answerTypeOf(opt, q.prompt), type, `${q.id}: mixed answer type ${opt}`);
        if (type === "unit") assert.equal(unitOf(opt), unit, `${q.id}: mixed unit ${opt}`);
        for (let j = i + 1; j < q.options.length; j++) {
          assert.equal(isNearDuplicate(opt, q.options[j]), false, `${q.id}: near duplicate`);
          assert.notEqual(normalizeOption(opt), normalizeOption(q.options[j]), `${q.id}: duplicate`);
        }
      }
    }
  }
});

test("Arabic option decks are fully Arabic for sciences", () => {
  const profile = makeProfile({ level: "2bac", track: "pc", arabicOption: true });
  for (const mode of ["physique", "chimie", "maths"] as ArenaMode[]) {
    const deck = buildArenaQuestions(mode, profile, "fr", "ar-seed");
    assert.equal(deck.length, QUESTIONS_PER_MODE);
    for (const q of deck) {
      assert.equal(q.lang, "ar");
      assert.ok(textMatchesLang(q.prompt, q.lang, q.subject), `${q.id}: prompt ${q.prompt}`);
    }
  }
});

test("SVT decks cover SVT in French and Arabic", () => {
  const cases = [
    { profile: makeProfile({ level: "2bac", track: "svt" }), lang: "fr" },
    { profile: makeProfile({ level: "2bac", track: "svt", arabicOption: true }), lang: "ar" },
    { profile: makeProfile({ level: "1bac", track: "sciExp" }), lang: "fr" },
    { profile: makeProfile({ level: "1bac", track: "sciExp", arabicOption: true }), lang: "ar" },
  ];
  for (const { profile, lang } of cases) {
    const deck = buildArenaQuestions("svt", profile, "fr", "svt-seed");
    assert.equal(deck.length, QUESTIONS_PER_MODE);
    for (const q of deck) {
      assert.equal(q.subject, "svt");
      assert.equal(q.lang, lang);
      assert.ok(textMatchesLang(q.prompt, q.lang, q.subject), `${q.id}: prompt language`);
    }
  }
});

test("humanities decks cover 1ère Bac in French and Arabic", () => {
  const profiles = [
    makeProfile({ level: "1bac", track: "lettres" }),
    makeProfile({ level: "1bac", track: "eco" }),
  ];
  for (const profile of profiles) {
    for (const uiLang of ["fr", "ar"] as const) {
      const deck = buildArenaQuestions("humanites", profile, uiLang, "humanites-seed");
      assert.equal(deck.length, QUESTIONS_PER_MODE);
      const langs = new Set(deck.map((q) => q.lang));
      assert.ok(langs.has("fr"), `${profile.track}/${uiLang}: has French questions`);
      assert.ok(langs.has("ar"), `${profile.track}/${uiLang}: has Arabic questions`);
      for (const q of deck) {
        assert.ok(HUMANITES_SUBJECTS.includes(q.subject), `${q.id}: humanities subject`);
        assert.ok(["fr", "ar", "en"].includes(q.lang));
      }
    }
  }
});

test("available arena modes hide empty decks per profile", () => {
  const lettres = makeProfile({ level: "1bac", track: "lettres" });
  const modes = availableArenaModes(lettres, "fr");
  assert.ok(modes.includes("humanites"));
  assert.ok(modes.includes("maths"));
  assert.ok(!modes.includes("svt"));
  assert.ok(!modes.includes("physique"));
  assert.ok(!modes.includes("chimie"));
  const svtProfile = makeProfile({ level: "2bac", track: "svt" });
  const svtModes = availableArenaModes(svtProfile, "fr");
  assert.ok(svtModes.includes("svt"));
  assert.ok(svtModes.includes("humanites"));
});

test("decks are deterministic for a fixed seed", () => {
  const profile = makeProfile({ level: "2bac", track: "pc" });
  for (const mode of ARENA_MODES) {
    const a = buildArenaQuestions(mode, profile, "fr", "same-seed");
    const b = buildArenaQuestions(mode, profile, "fr", "same-seed");
    assert.deepEqual(a, b);
  }
});

test("PC cards split cleanly between Physique and Chimie", () => {
  const profile = makeProfile({ level: "2bac", track: "pc" });
  const pcCards = eligibleArenaCards(profile, "fr").filter((c) => c.subject === "pc");
  assert.ok(pcCards.length >= 20);
  for (const card of pcCards) {
    const kind = classifyPcCard(card);
    assert.ok(kind === "physique" || kind === "chimie");
    if (/chimie|mole|acide|equilibre-chimique|pile|cinetique|organique/.test(card.slug || "")) {
      assert.equal(kind, "chimie", `${card.id} should be chimie`);
    }
    if (/onde|radioactivite|dipole|oscillat|mecanique|newton/.test(card.slug || "")) {
      assert.equal(kind, "physique", `${card.id} should be physique`);
    }
  }
});

test("streak multiplier: x1 → x2 at 3 → x3 at 5", () => {
  assert.equal(streakMultiplier(0), 1);
  assert.equal(streakMultiplier(1), 1);
  assert.equal(streakMultiplier(2), 1);
  assert.equal(streakMultiplier(3), 2);
  assert.equal(streakMultiplier(4), 2);
  assert.equal(streakMultiplier(5), 3);
  assert.equal(streakMultiplier(12), 3);
  assert.equal(pointsForCorrect(1), BASE_POINTS);
  assert.equal(pointsForCorrect(3), BASE_POINTS * 2);
  assert.equal(pointsForCorrect(5), BASE_POINTS * 3);
});

test("rank tiers: Débutant → Confirmé → Major de promo", () => {
  assert.equal(rankFor(0), "debutant");
  assert.equal(rankFor(69), "debutant");
  assert.equal(rankFor(70), "confirme");
  assert.equal(rankFor(179), "confirme");
  assert.equal(rankFor(180), "major");
  assert.equal(rankFor(500), "major");
});

test("records persist per mode in 9rayti_arena_v1 and keep best score/streak", () => {
  const fake = installFakeBrowser();
  fake.reset();
  assert.deepEqual(loadArenaRecords(), {});
  const first = saveArenaResult("maths", { score: 60, bestStreak: 4 });
  assert.equal(first.newBestScore, true);
  assert.equal(first.newBestStreak, true);
  assert.equal(first.rank, "debutant");
  assert.ok(fake.storage.getItem(ARENA_KEY));
  const second = saveArenaResult("maths", { score: 40, bestStreak: 6 });
  assert.equal(second.newBestScore, false);
  assert.equal(second.newBestStreak, true);
  assert.equal(second.records.maths?.bestScore, 60);
  assert.equal(second.records.maths?.bestStreak, 6);
  assert.equal(second.records.maths?.games, 2);
  saveArenaResult("chimie", { score: 190, bestStreak: 8 });
  const stored = loadArenaRecords();
  assert.equal(stored.chimie?.bestScore, 190);
  assert.equal(stored.maths?.games, 2);
  assert.deepEqual(overallBest(stored), { bestScore: 190, bestStreak: 8, games: 3 });
  fake.storage.setItem(ARENA_KEY, "broken");
  assert.deepEqual(loadArenaRecords(), {});
});

test("missed arena questions go into the Review Vault", () => {
  const fake = installFakeBrowser();
  fake.reset();
  const profile = makeProfile({ level: "2bac", track: "pc" });
  const deck = buildArenaQuestions("physique", profile, "fr", "vault-seed");
  const q = deck[0];
  const wrongIndex = (q.correctIndex + 1) % q.options.length;
  recordArenaMistake(q, q.options[wrongIndex], profile);
  const vault = getWrongAnswers();
  const entry = vault.find((w) => w.questionId === `arena:${q.id}`);
  assert.ok(entry, "missed question recorded in vault");
  assert.equal(entry!.userAnswer, q.options[wrongIndex]);
  assert.equal(entry!.correctAnswer, q.options[q.correctIndex]);
  assert.equal(entry!.questionText, q.prompt);
  assert.equal(entry!.language, q.lang === "ar" ? "AR" : "FR");
  assert.equal(entry!.subject, "pc");
});
