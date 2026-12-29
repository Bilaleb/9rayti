import { test } from "node:test";
import assert from "node:assert/strict";
import {
  fixHref,
  fixReducer,
  initialFixState,
  parseFixParams,
  planFix,
  splitFicheSections,
  type FixState,
} from "../lib/fix-weak-spot";
import { findLesson, lessonQuiz } from "../lib/content";
import { makeProfile } from "./helpers";

test("fix flow state machine walks read → drill → retry and resolves only on a correct retry", () => {
  let state = initialFixState();
  assert.equal(state.step, 1);
  assert.equal(state.resolved, false);

  // Guard rails: cannot jump or answer out of order.
  assert.equal(fixReducer(state, { type: "answer-drill", index: 0, correct: true }).drillCorrect, null);
  assert.equal(fixReducer(state, { type: "answer-retry", index: 0, correct: true }).resolved, false);

  state = fixReducer(state, { type: "to-drill" });
  assert.equal(state.step, 2);

  // Cannot go to retry before answering the drill.
  assert.equal(fixReducer(state, { type: "to-retry" }).step, 2);

  state = fixReducer(state, { type: "answer-drill", index: 2, correct: false });
  assert.equal(state.drillSelected, 2);
  assert.equal(state.drillCorrect, false);

  state = fixReducer(state, { type: "to-retry" });
  assert.equal(state.step, 3);

  // A wrong retry records the attempt but does not resolve the weak spot.
  state = fixReducer(state, { type: "answer-retry", index: 1, correct: false });
  assert.equal(state.retryCorrect, false);
  assert.equal(state.resolved, false);
  assert.equal(state.retryAttempts, 1);

  // A correct retry resolves it.
  state = fixReducer(state, { type: "answer-retry", index: 0, correct: true });
  assert.equal(state.retryCorrect, true);
  assert.equal(state.resolved, true);

  state = fixReducer(state, { type: "reset" });
  assert.deepEqual(state, initialFixState());
});

test("fix flow self-grading resolves a free-text mistake and handles a wrong self-check", () => {
  let state: FixState = { ...initialFixState(), step: 3 };
  state = fixReducer(state, { type: "self-retry", correct: false });
  assert.equal(state.resolved, false);
  assert.equal(state.retryAttempts, 1);
  state = fixReducer(state, { type: "self-retry", correct: true });
  assert.equal(state.resolved, true);
  assert.equal(state.retryCorrect, true);
});

test("fixHref and parseFixParams round-trip French and Arabic mistakes", () => {
  const input = {
    lessonSlug: "math-derivation",
    subject: "math" as const,
    questionIndex: 2,
    questionText: "La dérivée de $x^2$ est :",
    correctAnswer: "$2x$",
    userAnswer: "$x$",
    options: ["$2x$", "$x$", "$x^2$"],
    explanation: "On applique $(x^n)'=nx^{n-1}$.",
    questionId: "math-derivation:q2",
    weakKey: "math-derivation:checkpoint:2",
  };
  const href = fixHref(input);
  assert.ok(href.startsWith("/fix?"));
  const parsed = parseFixParams(href.slice(href.indexOf("?")));
  assert.equal(parsed.lessonSlug, input.lessonSlug);
  assert.equal(parsed.subject, input.subject);
  assert.equal(parsed.questionIndex, 2);
  assert.equal(parsed.questionText, input.questionText);
  assert.equal(parsed.correctAnswer, input.correctAnswer);
  assert.equal(parsed.userAnswer, input.userAnswer);
  assert.deepEqual(parsed.options, input.options);
  assert.equal(parsed.questionId, input.questionId);
  assert.equal(parsed.weakKey, input.weakKey);

  const arabic = fixHref({
    subject: "philo",
    questionText: "ما هو مفهوم الشخص؟",
    correctAnswer: "كائن واع بذاته",
  });
  const parsedAr = parseFixParams(arabic.slice(arabic.indexOf("?")));
  assert.equal(parsedAr.questionText, "ما هو مفهوم الشخص؟");
  assert.equal(parsedAr.correctAnswer, "كائن واع بذاته");

  // Malformed options are ignored instead of throwing.
  const bad = parseFixParams("?q=test&opts=not-json");
  assert.equal(bad.options, undefined);
  assert.equal(bad.questionText, "test");
});

test("splitFicheSections extracts the FR and AR fiche blocks", () => {
  const sections = splitFicheSections(
    "- **Dérivées usuelles :** $(x^n)'=nx^{n-1}$.\n- **Tangente :** $y=f'(a)(x-a)+f(a)$."
  );
  assert.equal(sections.length, 2);
  assert.equal(sections[0].heading, "Dérivées usuelles");
  assert.ok(sections[0].body.includes("nx^{n-1}"));
  const ar = splitFicheSections(
    "الشخص هو الكائن الواعي.\n- الهوية الشخصية تقوم على الوعي والذاكرة.\n- الشخص قيمة أخلاقية."
  );
  assert.ok(ar.length >= 2);
  assert.ok(ar[1].body.includes("الهوية"));
});

test("planFix picks the exact fiche section, a targeted drill and the original question", () => {
  const lesson = findLesson("math-derivation");
  assert.ok(lesson, "math-derivation must exist");
  const profile = makeProfile({ track: "pc" });
  const quiz = lessonQuiz(lesson!, "fr");
  const original = quiz[1];
  const plan = planFix(
    {
      lessonSlug: lesson!.slug,
      subject: "math",
      questionIndex: 1,
      questionText: original.q,
      correctAnswer: original.options[original.answer],
      explanation: original.explain,
    },
    { profile, lang: "fr" }
  );

  assert.equal(plan.lessonSlug, lesson!.slug);
  assert.equal(plan.section.kind, "section");
  assert.ok(plan.section.body.length > 0);
  assert.ok(plan.section.heading.length > 0);
  assert.equal(plan.original.q, original.q);
  assert.equal(plan.original.correctAnswer, original.options[original.answer]);
  assert.ok(plan.drill, "a drill question from the same bank must exist");
  assert.notEqual(plan.drill!.question.q, original.q);
  assert.ok(plan.drill!.question.options.length >= 2);
  assert.equal(plan.verified, true);
  assert.ok(plan.sourceLabel && plan.sourceLabel.length > 0);
});

test("planFix has zero dead links: it falls back to the closest subject fiche and concept box", () => {
  const profile = makeProfile({ track: "pc" });
  const fallback = planFix(
    {
      subject: "math",
      questionText: "question inconnue sans leçon précise",
      correctAnswer: "réponse",
    },
    { profile, lang: "fr" }
  );
  assert.ok(fallback.lesson, "falls back to a real lesson in the subject");
  assert.equal(fallback.lessonSlug, fallback.lesson!.slug);
  assert.ok(
    fallback.section.kind === "section" || fallback.section.kind === "summary",
    "shows a fiche block or concept summary"
  );
  assert.ok(fallback.section.body.length > 0);

  const noLesson = planFix(
    {
      questionText: "Question orpheline",
      correctAnswer: "La bonne réponse",
      explanation: "Explication de secours",
    },
    { profile: null, lang: "fr" }
  );
  assert.equal(noLesson.section.kind, "explanation");
  assert.ok(noLesson.section.body.includes("Explication de secours"));
  assert.equal(noLesson.original.correctAnswer, "La bonne réponse");
});

test("planFix keeps Arabic content right-to-left for Arabic-only subjects", () => {
  const lesson = findLesson("philo-1bac-personne");
  assert.ok(lesson, "philo-1bac-personne must exist");
  const quiz = lessonQuiz(lesson!, "ar");
  const original = quiz[0];
  const plan = planFix(
    {
      lessonSlug: lesson!.slug,
      subject: "philo",
      questionIndex: 0,
      questionText: original.q,
      correctAnswer: original.options[original.answer],
      explanation: original.explain,
    },
    { profile: makeProfile({ track: "lettres" }), lang: "ar" }
  );
  assert.equal(plan.dir, "rtl");
  assert.equal(plan.section.kind, "section");
  assert.match(plan.section.body, /[\u0600-\u06FF]/);
  assert.ok(plan.drill);
});
