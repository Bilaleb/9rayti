import type { Lang } from "../types";
import { formatNumber } from "./evaluator";
import {
  formatInterval,
  formatLimit,
  type FunctionAnalysis,
  type FunctionFamily,
} from "./analyze";

export type FunctionAiHandoff =
  | { ok: true; question: string; context: string }
  | { ok: false; reason: "empty" | "invalid" };

type HandoffLabels = {
  question: (expression: string) => string;
  functionLine: (expression: string) => string;
  family: Record<FunctionFamily, string>;
  degree: (degree: string) => string;
  typeLine: (value: string) => string;
  domainLine: (value: string) => string;
  parityLine: (value: string) => string;
  parity: Record<FunctionAnalysis["parity"], string>;
  limitsLine: (value: string) => string;
  extremaLine: (value: string) => string;
  extremum: Record<"max" | "min", string>;
  rootsLine: (value: string) => string;
  noRoots: string;
  yInterceptLine: (value: string) => string;
  none: string;
  asymptotesLine: (value: string) => string;
  vertical: string;
  horizontal: string;
  derivativeLine: string;
  variationsLine: string;
};

const LABELS: Record<Lang, HandoffLabels> = {
  fr: {
    question: (expression) =>
      `Explique-moi pas à pas, niveau Bac, l'étude complète de la fonction f(x) = ${expression} : domaine Df, limites, dérivée f'(x), signe de f'(x), tableau de variations et asymptotes. Termine par les erreurs fréquentes à éviter.`,
    functionLine: (expression) => `Fonction étudiée : f(x) = ${expression}`,
    family: {
      polynomial: "Fonction polynomiale",
      rational: "Fonction rationnelle",
      exponential: "Fonction exponentielle",
      logarithmic: "Fonction logarithmique",
      trigonometric: "Fonction trigonométrique",
      radical: "Fonction racine",
      absolute: "Fonction valeur absolue",
      constant: "Fonction constante",
      other: "Fonction quelconque",
    },
    degree: (degree) => `Degré : ${degree}`,
    typeLine: (value) => `Type : ${value}`,
    domainLine: (value) => `Domaine de définition Df : ${value}`,
    parityLine: (value) => `Parité : ${value}`,
    parity: {
      even: "Paire",
      odd: "Impaire",
      none: "Ni paire ni impaire",
    },
    limitsLine: (value) => `Limites : ${value}`,
    extremaLine: (value) => `Points critiques / extremums : ${value}`,
    extremum: { max: "Maximum", min: "Minimum" },
    rootsLine: (value) => `Racines : ${value}`,
    noRoots: "Aucune racine réelle",
    yInterceptLine: (value) => `Ordonnée à l'origine : ${value}`,
    none: "Aucune",
    asymptotesLine: (value) => `Asymptotes : ${value}`,
    vertical: "Verticale",
    horizontal: "Horizontale",
    derivativeLine:
      "Dérivée f'(x) : non fournie par l'outil — à calculer étape par étape.",
    variationsLine:
      "Tableau de signes de f'(x) et tableau de variations : à établir.",
  },
  ar: {
    question: (expression) =>
      `اشرح لي خطوة بخطوة، بمستوى الباك، دراسة الدالة f(x) = ${expression} كاملة: مجموعة التعريف Df، النهايات، المشتقة f'(x)، إشارة f'(x)، جدول التغيرات والمقاربات. واختم بالأخطاء الشائعة التي يجب تجنبها.`,
    functionLine: (expression) => `الدالة المدروسة : f(x) = ${expression}`,
    family: {
      polynomial: "دالة كثير الحدود",
      rational: "دالة جذرية (كسرية)",
      exponential: "دالة أسية",
      logarithmic: "دالة لوغاريتمية",
      trigonometric: "دالة مثلثية",
      radical: "دالة جذر",
      absolute: "دالة القيمة المطلقة",
      constant: "دالة ثابتة",
      other: "دالة عامة",
    },
    degree: (degree) => `الدرجة : ${degree}`,
    typeLine: (value) => `النوع : ${value}`,
    domainLine: (value) => `مجموعة التعريف Df : ${value}`,
    parityLine: (value) => `الزوجية : ${value}`,
    parity: {
      even: "زوجية",
      odd: "فردية",
      none: "لا زوجية ولا فردية",
    },
    limitsLine: (value) => `النهايات : ${value}`,
    extremaLine: (value) => `النقط الحرجة / القيم الحدية : ${value}`,
    extremum: { max: "قيمة عظمى", min: "قيمة صغرى" },
    rootsLine: (value) => `الجذور : ${value}`,
    noRoots: "لا توجد جذور حقيقية",
    yInterceptLine: (value) => `المقطع مع محور الأراتيب : ${value}`,
    none: "لا شيء",
    asymptotesLine: (value) => `المقاربات : ${value}`,
    vertical: "عمودي",
    horizontal: "أفقي",
    derivativeLine:
      "المشتقة f'(x) : غير محسوبة في الأداة — تُحسب خطوة بخطوة.",
    variationsLine:
      "جدول إشارة f'(x) وجدول التغيرات : يُنشأ خطوة بخطوة.",
  },
};

export function buildFunctionAiHandoff(
  expression: string,
  analysis: FunctionAnalysis | null,
  lang: Lang = "fr"
): FunctionAiHandoff {
  const expr = expression.trim();
  if (!expr) return { ok: false, reason: "empty" };
  if (!analysis) return { ok: false, reason: "invalid" };

  const labels = LABELS[lang] ?? LABELS.fr;
  const domain = analysis.domain.map(formatInterval).join(" ∪ ") || "∅";
  const limits =
    analysis.limits
      .map((limit) => `lim ${limit.at} = ${formatLimit(limit.value)}`)
      .join(" · ") || labels.none;
  const extrema =
    analysis.extrema.length > 0
      ? analysis.extrema
          .map(
            (item) =>
              `${labels.extremum[item.kind]} (${formatNumber(item.x)} ; ${formatNumber(item.y)})`
          )
          .join(" · ")
      : labels.none;
  const roots =
    analysis.roots.length > 0
      ? analysis.roots.map((root) => `x = ${formatNumber(root)}`).join(" · ")
      : labels.noRoots;
  const yIntercept =
    analysis.yIntercept === null
      ? labels.none
      : `(0 ; ${formatNumber(analysis.yIntercept)})`;
  const asymptotes = [
    ...analysis.asymptotes.vertical.map(
      (x) => `${labels.vertical} x = ${formatNumber(x)}`
    ),
    ...analysis.asymptotes.horizontal.map(
      (y) => `${labels.horizontal} y = ${formatNumber(y)}`
    ),
  ].join(" · ");

  const context = [
    labels.functionLine(expr),
    labels.typeLine(labels.family[analysis.family]),
    ...(analysis.degree !== null
      ? [labels.degree(String(analysis.degree))]
      : []),
    labels.domainLine(domain),
    labels.parityLine(labels.parity[analysis.parity]),
    labels.limitsLine(limits),
    labels.extremaLine(extrema),
    labels.rootsLine(roots),
    labels.yInterceptLine(yIntercept),
    labels.asymptotesLine(asymptotes || labels.none),
    labels.derivativeLine,
    labels.variationsLine,
  ].join("\n");

  // Keep the question below the chat URL's 600-character limit so the
  // expression and the Bac instructions are never cut in the middle.
  const shortExpr = expr.length > 220 ? `${expr.slice(0, 219)}…` : expr;

  return {
    ok: true,
    question: labels.question(shortExpr).slice(0, 600),
    context: context.slice(0, 1200),
  };
}
