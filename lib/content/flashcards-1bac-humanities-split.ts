import type { Localized, SubjectId } from "../types";

export type DeckCard = {
  id: string;
  subject: SubjectId;
  levels?: ("1bac" | "2bac")[];
  q: Localized;
  answer: Localized;
  explain: Localized;
};

const L = (fr: string, ar: string): Localized => ({ fr, ar });
const AR = (text: string): Localized => ({ fr: text, ar: text });

export const FLASHCARDS_1BAC_HUMANITIES_SPLIT: DeckCard[] = [
  {
    id: "fc-fr-1bac-boite-1",
    levels: ["1bac"],
    subject: "fr",
    q: L("Qui est le narrateur de La Boîte à Merveilles ?", "من هو راوي رواية علبة العجائب؟"),
    answer: L("Sidi Mohammed, un enfant de six ans.", "سيدي محمد، طفل في السادسة."),
    explain: L("À retenir : roman autobiographique d'Ahmed Sefrioui (1954), entre solitude et merveilleux.", "خلاصة: رواية سيرة ذاتية لأحمد السفريوي، تمزج الوحدة بالعجائبي."),
  },
  {
    id: "fc-fr-1bac-antigone-1",
    levels: ["1bac"],
    subject: "fr",
    q: L("Quel conflit oppose Antigone et Créon ?", "ما الصراع بين أنتيغون وكريون؟"),
    answer: L("Le devoir familial et les lois divines contre la raison d'État.", "الواجب العائلي والقوانين الإلهية ضد مصلحة الدولة."),
    explain: L("À retenir : tragédie moderne de Jean Anouilh, fatalité annoncée par le Prologue.", "خلاصة: تراجيديا حديثة لجان أنوي، يعلن الممهد مسبقاً عن القدر المحتوم."),
  },
  {
    id: "fc-fr-1bac-dernier-jour-1",
    levels: ["1bac"],
    subject: "fr",
    q: L("Quelle thèse défend Victor Hugo dans Le Dernier Jour d'un Condamné ?", "ما الأطروحة التي يدافع عنها فيكتور هوغو في آخر يوم لمحكوم عليه بالإعدام؟"),
    answer: L("L'abolition de la peine de mort.", "إلغاء عقوبة الإعدام."),
    explain: L("À retenir : roman à thèse (1829), journal d'un condamné anonyme, registres pathétique et tragique.", "خلاصة: رواية ذات أطروحة، يوميات محكوم مجهول، بأسلوب مؤثر ومأساوي."),
  },
  {
    id: "fc-fr-1bac-langue-1",
    levels: ["1bac"],
    subject: "fr",
    q: L("Quelle est la différence entre discours indirect et indirect libre ?", "ما الفرق بين الخطاب غير المباشر والخطاب غير المباشر الحر؟"),
    answer: L("L'indirect utilise « que » ; l'indirect libre mêle les paroles au récit sans guillemets.", "غير المباشر يستعمل «أن»؛ والحر يمزج الكلام بالسرد دون علامات تنصيص."),
    explain: L("À retenir : maîtriser figures de style, registres et focalisation éclaire le sens du texte.", "خلاصة: إتقان الصور البيانية والأساليب ووجهات النظر يوضح معنى النص."),
  },
  {
    id: "fc-ar-1bac-khitab-1",
    levels: ["1bac"],
    subject: "ar",
    q: AR("ما هدف الخطاب الإشهاري؟"),
    answer: AR("إقناع المتلقي باقتناء منتج أو خدمة."),
    explain: AR("خلاصة: الخطاب الإشهاري يوظف الصورة والأساليب الإنشائية للتأثير."),
  },
  {
    id: "fc-ar-1bac-qadaya-1",
    levels: ["1bac"],
    subject: "ar",
    q: AR("ما القضايا المعاصرة الكبرى في مجزوءة النصوص؟"),
    answer: AR("الإنسان والتنمية، الإنسان والتكنولوجيا، الإنسان ومشاكل الهجرة."),
    explain: AR("خلاصة: هذه القضايا مدارها الإنسان وتتطلب وعياً وتنمية مستدامة."),
  },
  {
    id: "fc-ar-1bac-mafahim-1",
    levels: ["1bac"],
    subject: "ar",
    q: AR("ما هي عناصر العملية التواصلية؟"),
    answer: AR("المرسل، الرسالة، القناة، المستقبل، الرجع، السياق."),
    explain: AR("خلاصة: التواصل تفاعل وفهم مشترك لا مجرد إرسال."),
  },
  {
    id: "fc-ar-1bac-qiyam-shiir-1",
    levels: ["1bac"],
    subject: "ar",
    q: AR("اذكر ثلاث قيم إنسانية في الشعر العربي."),
    answer: AR("التضامن، التسامح، الجمال."),
    explain: AR("خلاصة: الشعر العربي يجمع الجمال بالأخلاق ويلامس وجدان المتلقي."),
  },
  {
    id: "fc-ar-1bac-ulum-lugha-1",
    levels: ["1bac"],
    subject: "ar",
    q: AR("ما هو التمييز؟"),
    answer: AR("اسم نكرة يفسر إبهاماً في اسم أو جملة قبله."),
    explain: AR("خلاصة: التمييز يزيل الإبهام والطباق والمقابلة يقويان المعنى."),
  },
  {
    id: "fc-ar-1bac-taabir-1",
    levels: ["1bac"],
    subject: "ar",
    q: AR("ما خطوات تحليل صورة؟"),
    answer: AR("وصف العناصر، تفسير الإيحاءات، استخلاص الرسالة."),
    explain: AR("خلاصة: التعبير والإنشاء مهارات ترتيب الأفكار وربطها والاستنتاج."),
  },
  {
    id: "fc-islamique-1bac-yassine-1",
    levels: ["1bac"],
    subject: "islamique",
    q: AR("ما أبرز قيم سورة يوسف؟"),
    answer: AR("الصبر، العفة، التخطيط، العفو، التوحيد."),
    explain: AR("خلاصة: سورة يوسف مدرسة في الأخلاق والتدبير والتوكل على الله."),
  },
  {
    id: "fc-islamique-1bac-tazkiya-1",
    levels: ["1bac"],
    subject: "islamique",
    q: AR("ما حقيقة الإيمان؟"),
    answer: AR("تصديق بالقلب وقول باللسان وعمل بالجوارح."),
    explain: AR("خلاصة: الإيمان بالغيب لا يتعارض مع العلم، وعمارة الأرض مسؤولية المؤمن."),
  },
  {
    id: "fc-islamique-1bac-iqtida-1",
    levels: ["1bac"],
    subject: "islamique",
    q: AR("ما دلالة صلح الحديبية وفتح مكة؟"),
    answer: AR("الحكمة والمرونة والوفاء بالعهد والعفو عند القدرة."),
    explain: AR("خلاصة: السيرة النبوية مدرسة في التفاوض والشورى والبذل."),
  },
  {
    id: "fc-islamique-1bac-istijaba-1",
    levels: ["1bac"],
    subject: "islamique",
    q: AR("ما حكم الطلاق في الإسلام؟"),
    answer: AR("جائز عند استحالة العشرة، وهو آخر الحلول."),
    explain: AR("خلاصة: الأسرة نواة المجتمع، والزواج ميثاق غليظ ومقاصده العفة والسكن."),
  },
  {
    id: "fc-islamique-1bac-qist-1",
    levels: ["1bac"],
    subject: "islamique",
    q: AR("ما هي الحقوق الأربعة في مدخل القسط؟"),
    answer: AR("حق الله، حق النفس، حق الغير، حق البيئة."),
    explain: AR("خلاصة: القسط قيام بالمسؤولية والعدل في كل الحقوق."),
  },
  {
    id: "fc-islamique-1bac-hikma-1",
    levels: ["1bac"],
    subject: "islamique",
    q: AR("ما أساس التكليف بالمسؤولية؟"),
    answer: AR("الكفاءة والاستحقاق."),
    explain: AR("خلاصة: العفو والتسامح والوقاية من الفواحش قيم تبني المجتمع."),
  },
];
