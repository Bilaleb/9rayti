import type { Lesson } from "../types";

/**
 * Math, PC and SVT lessons are bilingual. Older Arabic versions sometimes
 * kept French words inside Arabic prose. This pass translates the most common
 * school words while protecting every formula, inline code and URL.
 */

const PROTECTED = /(\$\$[\s\S]*?\$\$|\$[^$]*\$|`[^`]*`|https?:\/\/\S+)/g;

const TERMS: [RegExp, string][] = [
  [/\btableau de variation\b/gi, "جدول التغيرات"],
  [/\bsens de variation\b/gi, "اتجاه التغير"],
  [/\bfonction dérivée\b/gi, "الدالة المشتقة"],
  [/\bfonction\b/gi, "الدالة"],
  [/\bdérivée\b/gi, "المشتقة"],
  [/\bprimitive\b/gi, "الدالة الأصلية"],
  [/\blimite\b/gi, "النهاية"],
  [/\bcontinuité\b/gi, "الاتصال"],
  [/\basymptote\b/gi, "المقارب"],
  [/\bcourbe\b/gi, "المنحنى"],
  [/\btangente\b/gi, "المماس"],
  [/\béquation\b/gi, "المعادلة"],
  [/\binéquation\b/gi, "المتراجحة"],
  [/\bsolution\b/gi, "الحل"],
  [/\bcalculer\b/gi, "احسب"],
  [/\bmontrer que\b/gi, "بيّن أن"],
  [/\bdéterminer\b/gi, "حدّد"],
  [/\ben déduire\b/gi, "استنتج"],
  [/\bsoit\b/gi, "لتكن"],
  [/\bon a\b/gi, "لدينا"],
  [/\bdonc\b/gi, "إذن"],
  [/\bcar\b/gi, "لأن"],
  [/\bavec\b/gi, "مع"],
  [/\bpour tout\b/gi, "لكل"],
  [/\bdans\b/gi, "في"],
  [/\bfonctions\b/gi, "الدوال"],
  [/\bvecteur\b/gi, "المتجهة"],
  [/\bpoint\b/gi, "النقطة"],
  [/\bdroite\b/gi, "المستقيم"],
  [/\bplan\b/gi, "المستوى"],
  [/\brepère\b/gi, "المعلم"],
  [/\bnombre\b/gi, "العدد"],
  [/\bentier\b/gi, "الصحيح"],
  [/\bréel\b/gi, "الحقيقي"],
  [/\bintervalle\b/gi, "المجال"],
  [/\bsuite\b/gi, "المتتالية"],
  [/\bprobabilité\b/gi, "الاحتمال"],
  [/\bintégrale\b/gi, "التكامل"],
  [/\baire\b/gi, "المساحة"],
  [/\bvolume\b/gi, "الحجم"],
  [/\bangle\b/gi, "الزاوية"],
  [/\bcercle\b/gi, "الدائرة"],
  [/\btriangle\b/gi, "المثلث"],
  [/\bthéorème\b/gi, "المبرهنة"],
  [/\bpropriété\b/gi, "الخاصية"],
  [/\bdéfinition\b/gi, "التعريف"],
  [/\bexemple\b/gi, "مثال"],
  [/\bexercice\b/gi, "تمرين"],
  [/\bréponse\b/gi, "الجواب"],
  [/\bquestion\b/gi, "السؤال"],
  [/\bmasse\b/gi, "الكتلة"],
  [/\bforce\b/gi, "القوة"],
  [/\bvitesse\b/gi, "السرعة"],
  [/\bénergie\b/gi, "الطاقة"],
  [/\btension\b/gi, "التوتر"],
  [/\bintensité\b/gi, "الشدة"],
  [/\bréaction\b/gi, "التفاعل"],
  [/\bmolécule\b/gi, "الجزيء"],
  [/\batome\b/gi, "الذرة"],
  [/\bcellule\b/gi, "الخلية"],
  [/\bgène\b/gi, "المورثة"],
  [/\bchromosome\b/gi, "الصبغي"],
  [/\borganisme\b/gi, "الكائن الحي"],
  [/\bespèce\b/gi, "النوع"],
  [/\bpopulation\b/gi, "الساكنة"],
  [/\bmilieu\b/gi, "الوسط"],
];

function hasArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

function fixProse(text: string): string {
  if (!hasArabic(text)) return text;
  let out = text;
  for (const [pattern, replacement] of TERMS) {
    out = out.replace(pattern, replacement);
  }
  return out
    .replace(/[ \t]{2,}/g, " ")
    .replace(/ +([،؛:.!؟])/g, "$1");
}

export function fixScienceArabic(text: string): string {
  if (!text) return text;
  const parts = text.split(PROTECTED);
  return parts
    .map((part, index) => (index % 2 === 1 ? part : fixProse(part)))
    .join("");
}

/** Clean the Arabic fields of a bilingual science lesson. */
export function cleanScienceArabic(lesson: Lesson): void {
  lesson.title.ar = fixScienceArabic(lesson.title.ar);
  lesson.summary.ar = fixScienceArabic(lesson.summary.ar);
  for (const chunk of lesson.chunks) {
    if (chunk.ar) {
      if (chunk.ar.title) chunk.ar.title = fixScienceArabic(chunk.ar.title);
      if (chunk.ar.body) chunk.ar.body = fixScienceArabic(chunk.ar.body);
      if (chunk.ar.checkpoint) {
        chunk.ar.checkpoint.q = fixScienceArabic(chunk.ar.checkpoint.q);
        chunk.ar.checkpoint.explain = fixScienceArabic(chunk.ar.checkpoint.explain);
        chunk.ar.checkpoint.options = chunk.ar.checkpoint.options.map(fixScienceArabic);
      }
    }
  }
  if (lesson.extraAr) {
    lesson.extraAr = lesson.extraAr.map((q) => ({
      ...q,
      q: fixScienceArabic(q.q),
      explain: fixScienceArabic(q.explain),
      options: q.options.map(fixScienceArabic),
    }));
  }
  if (lesson.fiche?.ar) {
    lesson.fiche.ar = fixScienceArabic(lesson.fiche.ar);
  }
}
