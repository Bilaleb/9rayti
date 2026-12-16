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
  // Leftover foreign tokens found in fiches, exams and vault cards
  ["socio-", "اجتماعي-"],
  ["Tiers-Monde", "العالم الثالث"],
  ["Les chemins de l'indépendance : Après 1945, les empires coloniaux s'effondrent.", "مسارات الاستقلال : بعد 1945 تهاوت الإمبراطوريات الاستعمارية."],
  ["- Formation des États - Enjeux économiques", "- تشكل الدول - القضايا الاقتصادية"],
  ["- Le territoire - Population et développement", "- التراب - السكان والتنمية"],
  ["- La guerre froide - La décolonisation", "- الحرب الباردة - تصفية الاستعمار"],
  ["- Les flux - Les acteurs - Inégalités", "- التدفقات - الفاعلون - التفاوتات"],
  ["- Bipolarisation - Les crises - La détente", "- القطبية الثنائية - الأزمات - الانفراج"],
  ["- 概念 الشخص : الشخص هو كائن عاقل، حر، مسؤول، يمتلك وعيا وذاكرة، ويتميز بالكرامة. - الوعي والهوية : الوعي (لوك) أساس الهوي", "- مفهوم الشخص : الشخص كائن عاقل، حر، مسؤول، يمتلك وعيا وذاكرة، ويتميز بالكرامة. - الوعي والهوية : الوعي (لوك) أساس الهوية"],
  ["-  개념 السعادة : السعادة: غاية أخلاقية. أرسطو: εὐδαιμονία = فضيلة + عقل. - اللذة والسعادة : اللذة (هيدونيسم) vs السعادة (", "- مفهوم السعادة : السعادة غاية أخلاقية. أرسطو: السعادة = فضيلة + عقل. - اللذة والسعادة : اللذة (مذهب اللذة) مقابل السعادة ("],
  ["εὐδαιμονία", "السعادة"],
  ["概念", "مفهوم"],
  ["개념", "개념"],
  ["- قراءة النص : **القراءة** = فهم المعنى (literal + implicite).", "- قراءة النص : **القراءة** = فهم المعنى (الحرفي والضمني)."],
  ["(literal + implicite)", "(الحرفي والضمني)"],
  ["개념", "مفهوم"],
  ["εὐδαιμονία = فضيلة + عقل", "السعادة = فضيلة + عقل"],
  ["(هيدونيسم)", "(مذهب اللذة)"],
  ["Dilthey", "ديلتاي"],
  ["Arendt", "أرندت"],
  ["Naturwissenschaften", "العلوم الطبيعية"],
  ["Geisteswissenschaften", "العلوم الإنسانية"],
  ["by France", "من طرف فرنسا"],
  ["1ère année", "السنة الأولى"],
  ["2ème année", "السنة الثانية"],
  ["19e siècle", "القرن التاسع عشر"],
  ["20e siècle", "القرن العشرون"],
  ["WWII", "الحرب العالمية الثانية"],
  ["WWI", "الحرب العالمية الأولى"],
  ["Le Maghreb contemporain", "المغرب المعاصر"],
  ["La décolonisation", "تصفية الاستعمار"],
  ["La mondialisation", "العولمة"],
  ["La guerre froide", "الحرب الباردة"],
  ["Géographie du Maroc", "جغرافية المغرب"],
  ["Le territoire", "التراب"],
  ["Population et développement", "السكان والتنمية"],
  ["Flux, acteurs, inégalités.", "تدفقات، فاعلون، تفاوتات."],
  ["Bipolarisation, crises, détente.", "قطبية ثنائية، أزمات، انفراج."],
  ["États, sociétés et enjeux au Maghreb.", "دول، مجتمعات، قضايا في المغرب."],
  ["Territoire, population et développement.", "تراب، سكان، تنمية."],
  ["Guerre froide, décolonisation et mondialisation.", "حرب باردة، تصفية استعمار، عولمة."],
  ["Indépendances, guerres de libération et Tiers-Monde.", "استقلالات، حروب تحرير، عالم ثالث."],
  ["La décolonisation", "تصفية الاستعمار"],
  ["Islamique 1bac", "التربية الإسلامية 1 bac"],
  ["Islamique 2bac", "التربية الإسلامية 2 bac"],
  // newline-aware fiche leaks
  ["- Formation des États\n- Enjeux économiques", "- تشكل الدول\n- القضايا الاقتصادية"],
  ["- Les flux\n- Les acteurs\n- Inégalités", "- التدفقات\n- الفاعلون\n- التفاوتات"],
  ["- Bipolarisation\n- Les crises\n- La détente", "- القطبية الثنائية\n- الأزمات\n- الانفراج"],
  ["Le العالم الثالث : Le **العالم الثالث** = pays nouvellement indépendants, non alignés, en…", "العالم الثالث : **العالم الثالث** = دول مستقلة حديثاً، غير منحازة…"],
  ["Néocolonialisme : Le **néocolonialisme**: domination économique et culturelle sans occupation…", "الاستعمار الجديد : **الاستعمار الجديد**: هيمنة اقتصادية وثقافية بدون احتلال…"],
  ["demanding reforms and…", "مطالبين بإصلاحات و…"],
  ["Construction of the modern state: reforms, education…", "بناء الدولة الحديثة: إصلاحات، تعليم…"],
  ["violence ≠ power; power arises from collective action.", "العنف ≠ السلطة؛ السلطة تنشأ من الفعل الجماعي."],
  ["Le ", ""],
];

function fix(text: string): string {
  let out = text;
  for (const [from, to] of ARABIC_TEXT_FIXES) out = out.split(from).join(to);
  return out;
}

export function cleanArabicText(lesson: Lesson): void {
  lesson.title.ar = fix(lesson.title.ar);
  lesson.title.fr = lesson.title.ar;
  lesson.title.dar = lesson.title.ar;
  lesson.summary.ar = fix(lesson.summary.ar);
  lesson.summary.fr = lesson.summary.ar;
  lesson.summary.dar = lesson.summary.ar;
  for (const chunk of lesson.chunks) {
    chunk.title = fix(chunk.title);
    chunk.body = fix(chunk.body);
    chunk.checkpoint.q = fix(chunk.checkpoint.q);
    chunk.checkpoint.explain = fix(chunk.checkpoint.explain);
    chunk.checkpoint.options = chunk.checkpoint.options.map(fix);
    if (chunk.ar) {
      if (chunk.ar.title) chunk.ar.title = fix(chunk.ar.title);
      if (chunk.ar.body) chunk.ar.body = fix(chunk.ar.body);
      if (chunk.ar.checkpoint) {
        chunk.ar.checkpoint.q = fix(chunk.ar.checkpoint.q);
        chunk.ar.checkpoint.explain = fix(chunk.ar.checkpoint.explain);
        chunk.ar.checkpoint.options = chunk.ar.checkpoint.options.map(fix);
      }
    }
  }
  lesson.extra = (lesson.extra || []).map((q) => ({
    q: fix(q.q),
    options: q.options.map(fix),
    answer: q.answer,
    explain: fix(q.explain),
  }));
  if (lesson.extraAr) {
    lesson.extraAr = lesson.extraAr.map((q) => ({
      q: fix(q.q),
      options: q.options.map(fix),
      answer: q.answer,
      explain: fix(q.explain),
    }));
  }
  if (lesson.fiche) {
    lesson.fiche.ar = fix(lesson.fiche.ar);
    lesson.fiche.fr = lesson.fiche.ar;
    lesson.fiche.dar = lesson.fiche.ar;
  }
}

export function cleanArabicExam(exam: any): void {
  if (!exam) return;
  if (exam.title) {
    if (exam.title.ar) exam.title.ar = fix(exam.title.ar);
    exam.title.fr = exam.title.ar;
    exam.title.dar = exam.title.ar;
  }
  for (const q of exam.questions || []) {
    q.prompt = fix(q.prompt);
    q.solution = fix(q.solution);
  }
}

export function cleanArabicVault(card: any): void {
  if (!card) return;
  if (card.title) {
    if (card.title.ar) card.title.ar = fix(card.title.ar);
    card.title.fr = card.title.ar;
    card.title.dar = card.title.ar;
  }
  if (Array.isArray(card.rules)) card.rules = card.rules.map(fix);
}

export function cleanArabicFlashcard(card: any): void {
  if (!card) return;
  for (const k of ['q','answer','explain']) {
    if (card[k] && card[k].ar) {
      card[k].ar = fix(card[k].ar);
      card[k].fr = card[k].ar;
      card[k].dar = card[k].ar;
    }
  }
}
