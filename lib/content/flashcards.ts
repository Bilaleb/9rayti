import type { Localized, SubjectId } from "../types";

export type DeckCard = {
  id: string;
  subject: SubjectId;
  q: Localized;
  answer: Localized;
  explain: Localized;
};

const L = (fr: string, ar: string): Localized => ({ fr, ar });
const AR = (text: string): Localized => ({ fr: text, ar: text });
const EN = (text: string): Localized => ({ fr: text, ar: text });

export const FLASHCARDS: DeckCard[] = [
  {
    id: "islamique-yasin",
    subject: "islamique",
    q: AR("لماذا تُسمى سورة يس قلب القرآن؟"),
    answer: AR("لأنها تجمع أصول العقيدة: التوحيد والبعث والحساب."),
    explain: AR("تركز على الإيمان بالله واليوم الآخر."),
  },
  {
    id: "islamique-maqasid",
    subject: "islamique",
    q: AR("ما هي الضروريات الخمس في مقاصد الشريعة؟"),
    answer: AR("الدين، النفس، العقل، النسل، المال."),
    explain: AR("حفظها يحقق مصالح العباد."),
  },
  {
    id: "si-analyse",
    subject: "si",
    q: L("Que décrit le diagramme pieuvre ?", "ماذا يصف مخطط الأخطبوط؟"),
    answer: L("Les fonctions du système et leurs liens.", "وظائف النظام والعلاقات بينها."),
    explain: L("Il relie le besoin aux contraintes.", "يربط الحاجة بالقيد."),
  },
  {
    id: "si-pid",
    subject: "si",
    q: L("Que signifie PID ?", "ماذا يعني PID؟"),
    answer: L("Proportionnel, Intégral, Dérivé.", "تناسبي، تكاملي، اشتقاقي."),
    explain: L("C'est un régulateur de boucle fermée.", "منظم للحلقة المغلقة."),
  },
  {
    id: "eco-offre",
    subject: "eco",
    q: L("Si l'offre augmente, que fait le prix ?", "إذا زاد العرض، ماذا يحدث للسعر؟"),
    answer: L("Le prix baisse.", "ينخفض السعر."),
    explain: L("L'offre et le prix varient en sens inverse.", "العرض والسعر يتغيران في اتجاهين متعاكسين."),
  },
  {
    id: "eco-pib",
    subject: "eco",
    q: L("Que mesure le PIB ?", "ماذا يقيس الناتج الداخلي الخام؟"),
    answer: L("La richesse produite dans un pays.", "الثروة المنتجة في بلد ما."),
    explain: L("Il sert à mesurer la croissance.", "يُستعمل لقياس النمو."),
  },
  {
    id: "gestion-bilan",
    subject: "gestion",
    q: L("Quelle est l'égalité du bilan ?", "ما هي معادلة الميزانية؟"),
    answer: L("Actif = Passif.", "الأصول = الخصوم."),
    explain: L("Les emplois égalent les ressources.", "الاستخدامات تساوي الموارد."),
  },
  {
    id: "gestion-resultat",
    subject: "gestion",
    q: L("Comment calculer le résultat ?", "كيف نحسب النتيجة؟"),
    answer: L("Produits - Charges.", "الإيرادات - المصاريف."),
    explain: L("Résultat positif = bénéfice.", "نتيجة موجبة = ربح."),
  },
  {
    id: "histgeo-guerre-froide",
    subject: "histgeo",
    q: AR("متى سقط جدار برلين؟"),
    answer: AR("سنة 1989."),
    explain: AR("كان ذلك علامة على نهاية الحرب الباردة."),
  },
  {
    id: "histgeo-mondialisation",
    subject: "histgeo",
    q: AR("ما هي العولمة؟"),
    answer: AR("تدفق السلع والخدمات ورؤوس الأموال بين الدول."),
    explain: AR("تربط الأسواق والاقتصادات عالمياً."),
  },
  {
    id: "en-passive",
    subject: "en",
    q: EN("How do you form the passive voice?"),
    answer: EN("Be + past participle."),
    explain: EN("Example: The book was written by the author."),
  },
  {
    id: "en-linking",
    subject: "en",
    q: EN("Which word shows contrast?"),
    answer: EN("However."),
    explain: EN("However introduces an opposite idea."),
  },
  {
    id: "fr-baclibre-oeuvres",
    subject: "fr",
    q: L("Qui a écrit Candide ?", "من كتب كانديد؟"),
    answer: L("Voltaire.", "فولتير."),
    explain: L("C'est un conte philosophique.", "هي قصة فلسفية."),
  },
  {
    id: "fr-baclibre-traduction",
    subject: "fr",
    q: L("Comment traduire « cellule » en arabe ?", "كيف نترجم « cellule » إلى العربية؟"),
    answer: L("خلية.", "خلية."),
    explain: L("Terme de SVT.", "مصطلح في علوم الحياة والأرض."),
  },
];
