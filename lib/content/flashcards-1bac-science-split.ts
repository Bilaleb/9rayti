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

export const FLASHCARDS_1BAC_SCIENCE_SPLIT: DeckCard[] = [
  {
    id: "fc-histgeo-1bac-usa-1",
    levels: ["1bac"],
    subject: "histgeo",
    q: AR("ما أبرز مظاهر القوة الاقتصادية للولايات المتحدة الأمريكية؟"),
    answer: AR("فلاحة حديثة وصناعة متقدمة وتجارة خارجية واسعة."),
    explain: AR("خلاصة: قوة اقتصادية عظمى تواجه تحديات اجتماعية وبيئية."),
  },
  {
    id: "fc-histgeo-1bac-eu-1",
    levels: ["1bac"],
    subject: "histgeo",
    q: AR("ما مظاهر الاندماج في الاتحاد الأوروبي؟"),
    answer: AR("حرية التنقل والسوق الموحدة والعملة اليورو."),
    explain: AR("خلاصة: اندماج شامل رغم المعيقات الجهوية وأزمة الهجرة."),
  },
  {
    id: "fc-histgeo-1bac-china-1",
    levels: ["1bac"],
    subject: "histgeo",
    q: AR("ما عوامل صعود الصين اقتصادياً؟"),
    answer: AR("القوة البشرية والموارد الطبيعية وسياسة الانفتاح والتصنيع."),
    explain: AR("خلاصة: قوة اقتصادية صاعدة تواجه تفاوتاً وتحديات بيئية."),
  },
  {
    id: "fc-pc-cc-champ-electrostatique-1",
    levels: ["1bac"],
    subject: "pc",
    q: L("Loi de Coulomb entre deux charges :", "قانون كولوم بين شحنتين:"),
    answer: L("$F = k\\dfrac{|q_1 q_2|}{r^2}$.", "$F = k\\dfrac{|q_1 q_2|}{r^2}$."),
    explain: L("À retenir : champ uniforme entre plaques $E = U/d$.", "خلاصة: المجال منتظم بين صفيحتين و$E = U/d$."),
  },
  {
    id: "fc-pc-cc-champ-magnetique-1",
    levels: ["1bac"],
    subject: "pc",
    q: L("Force de Laplace sur un conducteur :", "قوة لابلاس على ناقل:"),
    answer: L("$F = B I L \\sin\\theta$.", "$F = B I L \\sin\\theta$."),
    explain: L("À retenir : champ magnétique en tesla, force perpendiculaire au plan conducteur-champ.", "خلاصة: المجال المغناطيسي بالتسلا والقوة عمودية على مستوى الناقل والمجال."),
  },
  {
    id: "fc-pc-cc-avancement-1",
    levels: ["1bac"],
    subject: "pc",
    q: L("Comment déterminer le réactif limitant ?", "كيف نحدد المتفاعل المحد؟"),
    answer: L("Par le plus petit rapport $n_i/\\nu$.", "بأصغر نسبة $n_i/\\nu$."),
    explain: L("À retenir : $x_{\\max}$ fixe le bilan de matière final.", "خلاصة: $x_{\\max}$ يحدد الحصيلة المادية النهائية."),
  },
  {
    id: "fc-svt-cc-hormonale-1",
    levels: ["1bac"],
    subject: "svt",
    q: L("Quelle hormone fait baisser la glycémie ?", "ما الهرمون الذي يخفض نسبة السكر في الدم؟"),
    answer: L("L'insuline, sécrétée par les cellules β.", "الأنسولين الذي تفرزه خلايا بيتا."),
    explain: L("À retenir : insuline et glucagon sont antagonistes et régulés par rétrocontrôle négatif.", "خلاصة: الأنسولين والغلوكاغون متضادان وينظمان بتغذية راجعة سالبة."),
  },
  {
    id: "fc-svt-cc-nerveuse-1",
    levels: ["1bac"],
    subject: "svt",
    q: L("Quel est le potentiel de repos d'un neurone ?", "ما هو كمون الراحة عند العصبون؟"),
    answer: L("Environ -70 mV.", "حوالي -70 mV."),
    explain: L("À retenir : potentiel d'action « tout ou rien », synapse chimique unidirectionnelle.", "خلاصة: كمون العمل «الكل أو لا شيء» والمشبك الكيميائي أحادي الاتجاه."),
  },
];
