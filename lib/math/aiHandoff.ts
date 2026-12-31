import type { Lang } from "../types";
import { formatNumber } from "./evaluator";
import {
  formatInterval,
  formatLimit,
  type FunctionAnalysis,
  type FunctionFamily,
} from "./analyze";
import {
  formatSignInterval,
  formatVariationInterval,
} from "./variations";

export type FunctionAiHandoff =
  | { ok: true; question: string; context: string }
  | { ok: false; reason: "empty" | "invalid" };

type HandoffLabels = {
  question: (expression: string, derivative?: string) => string;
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
  derivativeLine: (value: string) => string;
  derivativeUnavailable: string;
  signTableLine: (value: string) => string;
  signPositive: (interval: string) => string;
  signNegative: (interval: string) => string;
  signZeroOn: (interval: string) => string;
  signZeroAt: (x: string) => string;
  signUndefinedAt: (x: string) => string;
  signUnavailable: string;
  signTruncated: string;
  variationsLine: (value: string) => string;
  increasingOn: (interval: string) => string;
  decreasingOn: (interval: string) => string;
  constantOn: (interval: string) => string;
  extremumAt: (kind: string, x: string, y: string) => string;
  variationsUnavailable: string;
  variationsTruncated: string;
};

const LABELS: Record<Lang, HandoffLabels> = {
  fr: {
    question: (expression, derivative) =>
      derivative
        ? `Explique-moi pas à pas, niveau Bac, l'étude complète de la fonction f(x) = ${expression}, à partir de f'(x) = ${derivative} et du tableau de signes fourni : domaine Df, limites, signe de f'(x), tableau de variations et asymptotes. Termine par les erreurs fréquentes à éviter.`
        : `Explique-moi pas à pas, niveau Bac, l'étude complète de la fonction f(x) = ${expression} : domaine Df, limites, dérivée f'(x), signe de f'(x), tableau de variations et asymptotes. Termine par les erreurs fréquentes à éviter.`,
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
    derivativeLine: (value) => `Dérivée f'(x) : ${value}`,
    derivativeUnavailable:
      "non calculée pour cette expression — à détailler étape par étape.",
    signTableLine: (value) => `Tableau de signes de f'(x) : ${value}`,
    signPositive: (interval) => `f'(x) > 0 sur ${interval}`,
    signNegative: (interval) => `f'(x) < 0 sur ${interval}`,
    signZeroOn: (interval) => `f'(x) = 0 sur ${interval}`,
    signZeroAt: (x) => `f'(x) = 0 en ${x}`,
    signUndefinedAt: (x) => `f'(x) non définie en ${x}`,
    signUnavailable: "à établir (dérivée non calculée).",
    signTruncated:
      "trop de changements de signe pour un tableau complet — à étudier par intervalles.",
    variationsLine: (value) => `Variations de f : ${value}`,
    increasingOn: (interval) => `croissante sur ${interval}`,
    decreasingOn: (interval) => `décroissante sur ${interval}`,
    constantOn: (interval) => `constante sur ${interval}`,
    extremumAt: (kind, x, y) => `${kind} en x = ${x}, f(${x}) = ${y}`,
    variationsUnavailable: "à établir (dérivée non calculée).",
    variationsTruncated:
      "trop de changements de signe — variation à étudier par intervalles.",
  },
  ar: {
    question: (expression, derivative) =>
      derivative
        ? `اشرح لي خطوة بخطوة، بمستوى الباك، دراسة الدالة f(x) = ${expression} اعتماداً على المشتقة f'(x) = ${derivative} وجدول الإشارة المرفق : مجموعة التعريف Df، النهايات، إشارة f'(x)، جدول التغيرات والمقاربات. واختم بالأخطاء الشائعة التي يجب تجنبها.`
        : `اشرح لي خطوة بخطوة، بمستوى الباك، دراسة الدالة f(x) = ${expression} كاملة: مجموعة التعريف Df، النهايات، المشتقة f'(x)، إشارة f'(x)، جدول التغيرات والمقاربات. واختم بالأخطاء الشائعة التي يجب تجنبها.`,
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
    derivativeLine: (value) => `المشتقة f'(x) : ${value}`,
    derivativeUnavailable:
      "غير محسوبة لهذا التعبير — تُحسب خطوة بخطوة.",
    signTableLine: (value) => `جدول إشارة f'(x) : ${value}`,
    signPositive: (interval) => `f'(x) > 0 على ${interval}`,
    signNegative: (interval) => `f'(x) < 0 على ${interval}`,
    signZeroOn: (interval) => `f'(x) = 0 على ${interval}`,
    signZeroAt: (x) => `f'(x) = 0 عند ${x}`,
    signUndefinedAt: (x) => `f'(x) غير معرفة عند ${x}`,
    signUnavailable: "يُنشأ خطوة بخطوة (المشتقة غير محسوبة).",
    signTruncated:
      "تغيرات إشارة كثيرة جداً لجدول كامل — تُدرس حسب المجالات.",
    variationsLine: (value) => `تغيرات الدالة f : ${value}`,
    increasingOn: (interval) => `متزايدة على ${interval}`,
    decreasingOn: (interval) => `متناقصة على ${interval}`,
    constantOn: (interval) => `ثابتة على ${interval}`,
    extremumAt: (kind, x, y) => `${kind} عند x = ${x}، f(${x}) = ${y}`,
    variationsUnavailable: "تُنشأ خطوة بخطوة (المشتقة غير محسوبة).",
    variationsTruncated:
      "تغيرات إشارة كثيرة جداً — تُدرس التغيرات حسب المجالات.",
  },
};

function describeSignTable(
  analysis: FunctionAnalysis,
  labels: HandoffLabels
): string {
  const table = analysis.signTable;
  if (!table) return labels.signUnavailable;
  if (table.truncated) return labels.signTruncated;
  const pieces: { at: number; order: number; text: string }[] = [];
  for (const segment of table.segments) {
    const interval = formatSignInterval(segment.from, segment.to);
    const text =
      segment.sign === "+"
        ? labels.signPositive(interval)
        : segment.sign === "-"
          ? labels.signNegative(interval)
          : labels.signZeroOn(interval);
    pieces.push({
      at: Number.isFinite(segment.from) ? segment.from : -Infinity,
      order: 1,
      text,
    });
  }
  for (const zero of table.zeros) {
    pieces.push({
      at: zero,
      order: 0,
      text: labels.signZeroAt(`x = ${formatNumber(zero)}`),
    });
  }
  for (const pole of table.poles) {
    pieces.push({
      at: pole,
      order: 0,
      text: labels.signUndefinedAt(`x = ${formatNumber(pole)}`),
    });
  }
  pieces.sort((a, b) => (a.at === b.at ? a.order - b.order : a.at - b.at));
  return pieces.map((piece) => piece.text).join(" · ");
}

function describeVariations(
  analysis: FunctionAnalysis,
  labels: HandoffLabels
): string {
  const summary = analysis.variationSummary;
  if (!summary) return labels.variationsUnavailable;
  if (summary.truncated) return labels.variationsTruncated;
  const zeros = analysis.signTable?.zeros ?? [];
  const parts = summary.segments.map((segment) => {
    const interval = formatVariationInterval(
      segment.from,
      segment.to,
      zeros
    );
    if (segment.direction === "increasing") return labels.increasingOn(interval);
    if (segment.direction === "decreasing") return labels.decreasingOn(interval);
    return labels.constantOn(interval);
  });
  for (const extremum of summary.extrema) {
    const x = formatNumber(extremum.x);
    parts.push(
      labels.extremumAt(
        labels.extremum[extremum.kind],
        x,
        formatNumber(extremum.y)
      )
    );
  }
  return parts.join(" · ") || labels.variationsUnavailable;
}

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
    labels.derivativeLine(analysis.derivative ?? labels.derivativeUnavailable),
    labels.signTableLine(describeSignTable(analysis, labels)),
    labels.variationsLine(describeVariations(analysis, labels)),
  ].join("\n");

  // Keep the question below the chat URL's 600-character limit so the
  // expression and the Bac instructions are never cut in the middle.
  const shortExpr = expr.length > 220 ? `${expr.slice(0, 219)}…` : expr;
  const shortDerivative =
    analysis.derivative && analysis.derivative.length > 120
      ? `${analysis.derivative.slice(0, 119)}…`
      : analysis.derivative ?? undefined;

  return {
    ok: true,
    question: labels.question(shortExpr, shortDerivative).slice(0, 600),
    context: context.slice(0, 1200),
  };
}
