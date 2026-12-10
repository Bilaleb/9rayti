import type { Lesson } from "../types";

// Older Arabic-only lessons still mixed Latin words and French school labels
// into Arabic text and quizzes. These literal replacements clean every field
// shown to the student, in both interface languages.
export const ARABIC_TEXT_FIXES: [string, string][] = [
  // Literal backslash-n sequences from older raw strings
  ["\\n", "\n"],
  // French school labels and history abbreviations
  ["1ère année", "السنة الأولى"],
  ["2ème année", "السنة الثانية"],
  ["19e siècle", "القرن التاسع عشر"],
  ["20e siècle", "القرن العشرون"],
  ["WWII", "الحرب العالمية الثانية"],
  ["WWI", "الحرب العالمية الأولى"],
  ["IDH", "مؤشر التنمية البشرية"],
  ["ALENA", "الألينا"],
  ["ASEAN", "الأسيان"],
  // Broken mixed phrases left in the old lessons
  ["ال jihad", "الجهاد"],
  ["include:", "تشمل:"],
  ["among them.", "منهم."],
  ["Muslim", "مسلم"],
  ["ال dying", "المحتضر"],
  ["often for:", "غالباً عند:"],
  ["means:", "تعني:"],
  ["الموضوع = thème.", "الموضوع هو الفكرة التي يعالجها النص."],
  ["ماذا says؟", "ماذا يقول النص؟"],
  ["Zaman et lieu.", "الزمان والمكان."],
  ["الjectories", "المسارات"],
  ["eudaimonia هي:", "السعادة الأرسطية هي:"],
  ["Cogito هو:", "الكوجيتو هو:"],
  ["Kant يجمع بين:", "كانط يجمع بين:"],
  ["FTN هي:", "الشركات المتعددة الجنسيات هي:"],
  ["IDE تعني:", "الاستثمارات الأجنبية المباشرة تعني:"],
  ["OMC تنظم:", "المنظمة العالمية للتجارة تنظم:"],
  ["الهيدونيسم ي centered على:", "مذهب اللذة يقوم على:"],
  ["الذاكرة تربط present بالماضي", "الذاكرة تربط الحاضر بالماضي"],
  ["العمل واعٍ = intention.", "العمل الواعي = قصد."],
  ["UMA تعني:", "اتحاد المغرب العربي يعني:"],
  ["UMA هو اتحاد المغرب العربي.", "اتحاد المغرب العربي منظمة جهوية مغاربية."],
  // Foreign terms replaced by their Arabic equivalent
  ["(literal + implicite)", "(الحرفي والضمني)"],
  ["(ästhetique, idéologique, humain)", "(جمالية، إيديولوجية، إنسانية)"],
  ["(culturel, historique)", "(ثقافي، تاريخي)"],
  ["(pourquoi ce texte compte)", "(لماذا يهم هذا النص)"],
  ["genre", "الجنس الأدبي"],
  ["Naturwissenschaften vs Geisteswissenschaften (شرح vs فهم)", "العلوم الطبيعية مقابل العلوم الإنسانية (الشرح مقابل الفهم)"],
  ["مimesis", "المحاكاة"],
  ["mimesis", "المحاكاة"],
  [" vs ", " مقابل "],
  ["eudaimonia", "السعادة"],
  ["intention", "قصد"],
  ["Cogito", "الكوجيتو"],
  ["Léviathan", "الليفياثان"],
  ["Weber", "فيبر"],
  ["Hobbes", "هوبز"],
  ["Locke", "لوك"],
  ["Rousseau", "روسو"],
  ["Rawls", "رولز"],
  ["Kant", "كانط"],
  ["Marx", "ماركس"],
  ["Descartes", "ديكارت"],
  ["Leibniz", "لايبنتز"],
  ["Hume", "هيوم"],
  ["Spinoza", "سبينوزا"],
  ["Levinas", "ليفيناس"],
  ["Dilthey", "دلتاي"],
  ["Berlin", "برلين"],
  ["Aristote", "أرسطو"],
  ["FTN", "الشركات المتعددة الجنسيات"],
  ["OMC", "المنظمة العالمية للتجارة"],
  ["FMI", "صندوق النقد الدولي"],
  ["BM", "البنك الدولي"],
  ["IDE", "الاستثمارات الأجنبية المباشرة"],
  ["SALT", "سالت"],
  ["thème", "الموضوع"],
];

function fix(text: string): string {
  let out = text;
  for (const [from, to] of ARABIC_TEXT_FIXES) out = out.split(from).join(to);
  return out;
}

export function cleanArabicText(lesson: Lesson): void {
  lesson.title.ar = fix(lesson.title.ar);
  lesson.summary.ar = fix(lesson.summary.ar);
  for (const chunk of lesson.chunks) {
    chunk.title = fix(chunk.title);
    chunk.body = fix(chunk.body);
    chunk.checkpoint.q = fix(chunk.checkpoint.q);
    chunk.checkpoint.explain = fix(chunk.checkpoint.explain);
    chunk.checkpoint.options = chunk.checkpoint.options.map(fix);
  }
  lesson.extra = lesson.extra.map((q) => ({
    q: fix(q.q),
    options: q.options.map(fix),
    answer: q.answer,
    explain: fix(q.explain),
  }));
}
