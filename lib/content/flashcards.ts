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
  {
    id: "eco-croissance",
    subject: "eco",
    q: L("Qu'est-ce que la croissance extensive ?", "ما هي النمو الممتد؟"),
    answer: L("L'ajout de facteurs de production.", "إضافة عوامل الإنتاج."),
    explain: L("La croissance intensive, elle, améliore la productivité.", "أما المكثف فيحسن الإنتاجية."),
  },
  {
    id: "eco-politique-budgetaire",
    subject: "eco",
    q: L("La relance budgétaire consiste à :", "الإنعاش المالي يعني:"),
    answer: L("Augmenter les dépenses ou baisser les impôts.", "زيادة النفقات أو تخفيض الضرائب."),
    explain: L("Elle soutient la demande agrégée.", "يدعم الطلب الإجمالي."),
  },
  {
    id: "eco-politique-monetaire",
    subject: "eco",
    q: L("Qui mène la politique monétaire au Maroc ?", "من يقود السياسة النقدية في المغرب؟"),
    answer: L("Bank Al-Maghrib.", "بنك المغرب."),
    explain: L("C'est la banque centrale.", "إنه البنك المركزي."),
  },
  {
    id: "eco-statistiques",
    subject: "eco",
    q: L("Comment calcule-t-on la moyenne ?", "كيف نحسب المتوسط؟"),
    answer: L("$\\bar x = \\sum n_i x_i / N$.", "$\\bar x = \\sum n_i x_i / N$."),
    explain: L("Somme des valeurs pondérées divisée par l'effectif.", "مجموع القيم الموزونة مقسوم على التكرار."),
  },
  {
    id: "eco-indice",
    subject: "eco",
    q: L("Deux hausses successives de 10 % donnent :", "ارتفاعان متتاليان بـ 10% يساويان:"),
    answer: L("+21 %.", "+21 %."),
    explain: L("$1,1 \\times 1,1 = 1,21$.", "$1,1 \\times 1,1 = 1,21$."),
  },
  {
    id: "gestion-organisation",
    subject: "gestion",
    q: L("La structure divisionnaire est organisée par :", "الهيكل التقسيمي ينظم حسب:"),
    answer: L("Produit, région ou client.", "المنتج أو الجهة أو الزبون."),
    explain: L("Elle donne de l'autonomie à chaque division.", "يعطي استقلالية لكل تقسيم."),
  },
  {
    id: "gestion-droit",
    subject: "gestion",
    q: L("Citez une condition de validité du contrat.", "اذكر شرطاً لصحة العقد."),
    answer: L("Le consentement libre.", "الرضا الحر."),
    explain: L("Les quatre conditions : consentement, capacité, objet, cause.", "الشروط الأربعة: الرضا، الأهلية، المحل، السبب."),
  },
  {
    id: "gestion-seuil",
    subject: "gestion",
    q: L("Formule du seuil de rentabilité :", "صيغة عتبة الربحية:"),
    answer: L("Charges fixes / taux de marge sur coût variable.", "المصاريف الثابتة ÷ معدل الهامش على التكلفة المتغيرة."),
    explain: L("Au-delà, l'entreprise est bénéficiaire.", "فوقها، المقاولة رابحة."),
  },
  {
    id: "gestion-amortissement",
    subject: "gestion",
    q: L("Taux linéaire sur 5 ans :", "المعدل الخطي على 5 سنوات:"),
    answer: L("20 %.", "20 %."),
    explain: L("$100 / 5 = 20$.", "$100 / 5 = 20$."),
  },
  {
    id: "fr-comprehension",
    subject: "fr",
    q: L("Avant de répondre à une question de compréhension :", "قبل الإجابة عن سؤال فهم:"),
    answer: L("Relire le passage concerné.", "أعد قراءة المقطع المعني."),
    explain: L("Justifier par une citation entre guillemets.", "برّر بشاهد بين مزدوجتين."),
  },
  {
    id: "fr-production",
    subject: "fr",
    q: L("Plan type de la production écrite régionale :", "خطة الإنتاج الكتابي الجهوي:"),
    answer: L("Introduction, développement, conclusion.", "مقدمة، عرض، خاتمة."),
    explain: L("Deux ou trois arguments avec exemples.", "حجتان أو ثلاثة مع أمثلة."),
  },
  {
    id: "fr-antigone",
    subject: "fr",
    q: L("Qui a écrit Antigone ?", "من كتب أنتيغون؟"),
    answer: L("Jean Anouilh.", "جان أنويه."),
    explain: L("Tragédie moderne, 1944.", "مأساة حديثة، 1944."),
  },
  {
    id: "fr-boite-merveilles",
    subject: "fr",
    q: L("Auteur de La Boîte à merveilles :", "كاتب صندوق العجائب:"),
    answer: L("Ahmed Sefrioui.", "أحمد السفريوي."),
    explain: L("Roman autobiographique, 1954.", "رواية سيرة ذاتية، 1954."),
  },
  {
    id: "fr-dernier-jour",
    subject: "fr",
    q: L("Le Dernier Jour d'un condamné est :", "آخر يوم لمحكوم عليه بالإعدام هي:"),
    answer: L("Un plaidoyer contre la peine de mort.", "دفاع ضد عقوبة الإعدام."),
    explain: L("Victor Hugo, roman à thèse, 1829.", "فيكتور هوغو، رواية ذات أطروحة، 1829."),
  },
  {
    id: "fr-traduction-methode",
    subject: "fr",
    q: L("Thème vs version :", "الترجمة إلى العربية مقابل إلى الفرنسية:"),
    answer: L("Thème = français vers arabe ; version = arabe vers français.", "الترجمة إلى العربية: من الفرنسية؛ وإلى الفرنسية: من العربية."),
    explain: L("Traduire le sens, jamais mot à mot.", "ترجم المعنى ولا تترجم كلمة بكلمة."),
  },
  {
    id: "si-rendement",
    subject: "si",
    q: L("Rendement global d'une chaîne :", "المردودية الإجمالية لسلسلة:"),
    answer: L("Produit des rendements de chaque fonction.", "جداء مردوديات كل وظيفة."),
    explain: L("Exemple : $0,9 \\times 0,8 \\times 0,95 = 0,684$.", "مثال: $0,9 \\times 0,8 \\times 0,95 = 0,684$."),
  },
  {
    id: "si-logique",
    subject: "si",
    q: L("La fonction $S = a \\cdot b + \\bar a \\cdot \\bar b$ est :", "الدالة $S = a \\cdot b + \\bar a \\cdot \\bar b$ هي:"),
    answer: L("XNOR (équivalence).", "XNOR (التكافؤ)."),
    explain: L("$S = 1$ quand $a = b$.", "$S = 1$ عندما $a = b$."),
  },
  {
    id: "math-derivee-produit",
    subject: "math",
    q: L("$(uv)' = $ ?", "$(uv)' = $ ؟"),
    answer: L("$u'v + uv'$.", "$u'v + uv'$."),
    explain: L("Règle du produit.", "قاعدة الجداء."),
  },
  {
    id: "math-integrale",
    subject: "math",
    q: L("$\\int_a^b f(x)\\,dx = $ ?", "$\\int_a^b f(x)\\,dx = $ ؟"),
    answer: L("$F(b) - F(a)$.", "$F(b) - F(a)$."),
    explain: L("Théorème fondamental de l'analyse.", "النظرية الأساسية في التحليل."),
  },
  {
    id: "pc-ohm",
    subject: "pc",
    q: L("Loi d'Ohm :", "قانون أوم:"),
    answer: L("$U = R \\cdot I$.", "$U = R \\cdot I$."),
    explain: L("Tension = résistance × intensité.", "الجهد = المقاومة × الشدة."),
  },
];
