import { test } from "node:test";
import assert from "node:assert/strict";
import { analyzeFunction } from "../lib/math/analyze";
import { buildFunctionAiHandoff } from "../lib/math/aiHandoff";

test("builds a French Bac-level 9ray AI handoff from f(x) and its analysis", () => {
  const expression = "x^2 - 4*x + 3";
  const analysis = analyzeFunction(expression, "rad");
  const handoff = buildFunctionAiHandoff(expression, analysis, "fr");

  assert.equal(handoff.ok, true);
  if (!handoff.ok) return;
  assert.ok(handoff.question.length <= 600);
  assert.ok(handoff.context.length <= 1200);
  assert.match(handoff.question, /f\(x\) = x\^2 - 4\*x \+ 3/);
  assert.match(handoff.question, /niveau Bac/i);
  assert.match(handoff.question, /f'\(x\) = 2\*x - 4/);
  assert.match(handoff.question, /tableau de variations/i);
  assert.match(handoff.question, /asymptotes/i);
  assert.match(handoff.question, /erreurs fréquentes/i);

  assert.match(handoff.context, /Fonction étudiée : f\(x\) = x\^2 - 4\*x \+ 3/);
  assert.match(handoff.context, /Domaine de définition Df :/);
  assert.match(handoff.context, /Limites :/);
  assert.match(handoff.context, /Points critiques \/ extremums :/);
  assert.match(handoff.context, /Dérivée f'\(x\) : 2\*x - 4/);
  assert.match(handoff.context, /Minimum \(2 ; -1\)/);
});

test("builds an Arabic handoff with Arabic labels and math expressions intact", () => {
  const expression = "ln(x)/x";
  const analysis = analyzeFunction(expression, "rad");
  const handoff = buildFunctionAiHandoff(expression, analysis, "ar");

  assert.equal(handoff.ok, true);
  if (!handoff.ok) return;
  assert.ok(handoff.question.length <= 600);
  assert.match(handoff.question, /f\(x\) = ln\(x\)\/x/);
  assert.match(handoff.question, /خطوة بخطوة/);
  assert.match(handoff.question, /الباك/);
  assert.match(handoff.question, /f'\(x\) = \(-ln\(x\) \+ 1\)\/x\^2/);
  assert.match(handoff.question, /جدول التغيرات/);
  assert.match(handoff.question, /الأخطاء الشائعة/);

  assert.match(handoff.context, /الدالة المدروسة : f\(x\) = ln\(x\)\/x/);
  assert.match(handoff.context, /مجموعة التعريف Df :/);
  assert.match(handoff.context, /النهايات :/);
  assert.match(handoff.context, /المشتقة f'\(x\) : \(-ln\(x\) \+ 1\)\/x\^2/);
  assert.match(handoff.context, /المقاربات :/);
  assert.ok(handoff.context.includes("x = 0") || handoff.context.includes("x = 1"));
});

test("rejects empty input and invalid expressions", () => {
  assert.deepEqual(buildFunctionAiHandoff("   ", null, "fr"), {
    ok: false,
    reason: "empty",
  });
  assert.deepEqual(
    buildFunctionAiHandoff("x^2 +", null, "fr"),
    { ok: false, reason: "invalid" }
  );
  assert.deepEqual(
    buildFunctionAiHandoff("", analyzeFunction("x", "rad"), "ar"),
    { ok: false, reason: "empty" }
  );
});

test("keeps long expressions and context within the chat URL limits", () => {
  const expression = `sin(${"x+".repeat(120)}x)`;
  const analysis = analyzeFunction("x^2", "rad");
  const handoff = buildFunctionAiHandoff(expression, analysis, "fr");

  assert.equal(handoff.ok, true);
  if (!handoff.ok) return;
  assert.ok(handoff.question.length <= 600);
  assert.ok(handoff.context.length <= 1200);
  assert.ok(handoff.question.includes("f(x) = sin("));
});
