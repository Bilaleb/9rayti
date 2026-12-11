import type { Lesson } from "../types";

/**
 * 2ème Bac Économie & Gestion: chapters that carry the highest coefficients
 * in the national exam (économie générale 6, comptabilité 4, organisation 3,
 * droit 1) but were still missing from the app.
 * Bilingual: French text plus inline Arabic translations of every chunk.
 */
export const LESSONS_ECO_GESTION: Lesson[] = [
  {
    slug: "eco-2bac-croissance",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Croissance économique", ar: "النمو الاقتصادي", dar: "Croissance" },
    summary: {
      fr: "Définition, mesure, sources et limites de la croissance.",
      ar: "التعريف والقياس والمصادر وحدود النمو.",
    },
    minutes: 6,
    module: "Macroéconomie",
    fiche: {
      fr: String.raw`- **Croissance** : hausse durable du PIB réel.
- **Taux de croissance** : $(PIB_t - PIB_{t-1}) / PIB_{t-1} \times 100$.
- **Sources** : capital, travail, progrès technique.
- **Limites** : inégalités, externalités, épuisement des ressources.`,
      ar: String.raw`- **النمو**: ارتفاع مستمر للناتج الداخلي الإجمالي الحقيقي.
- **معدل النمو**: $(PIB_t - PIB_{t-1}) / PIB_{t-1} \times 100$.
- **المصادر**: الرأسمال، العمل، التقدم التقني.
- **الحدود**: التفاوتات، الآثار الخارجية، استنزاف الموارد.`,
    },
    chunks: [
      {
        title: "Définir et mesurer la croissance",
        body: String.raw`La **croissance économique** est l'augmentation soutenue de la production réelle sur une longue période.

**Mesure** : on utilise le PIB réel, corrigé de l'inflation.

$$\text{Taux de croissance} = \frac{PIB_t - PIB_{t-1}}{PIB_{t-1}} \times 100$$

Le PIB **nominal** suit les prix. Le PIB **réel** mesure le volume produit. Une hausse des prix n'est pas de la croissance.

**Par habitant** : $PIB / population$ indique le niveau de vie moyen.`,
        ar: {
          title: "تعريف النمو وقياسه",
          body: String.raw`**النمو الاقتصادي** هو الارتفاع المستمر للإنتاج الحقيقي على مدى طويل.

**القياس**: نستعمل الناتج الداخلي الإجمالي الحقيقي بعد تصحيح الأسعار.

$$\text{معدل النمو} = \frac{PIB_t - PIB_{t-1}}{PIB_{t-1}} \times 100$$

الناتج **الاسمي** يتأثر بالأسعار، أما **الحقيقي** فيقيس حجم الإنتاج. ارتفاع الأسعار ليس نمواً.

**نصيب الفرد**: $PIB / population$ يبين مستوى العيش المتوسط.`,
          checkpoint: {
            q: "كيف نقيس النمو الاقتصادي؟",
            options: ["تغير الناتج الاسمي", "تغير الناتج الحقيقي", "تغير عدد السكان", "تغير الأسعار"],
            answer: 1,
            explain: "الناتج الحقيقي يصحح أثر الأسعار.",
          },
        },
        checkpoint: {
          q: "La croissance se mesure par la variation du PIB :",
          options: ["nominal", "réel", "par habitant seulement", "monétaire"],
          answer: 1,
          explain: "Le PIB réel est corrigé de l'inflation.",
        },
      },
      {
        title: "Les sources de la croissance",
        body: String.raw`Trois facteurs principaux :

1. **Capital** : machines, bâtiments, infrastructures.
2. **Travail** : quantité et qualité (formation, santé).
3. **Progrès technique** : innovation, organisation, savoir.

La **productivité globale des facteurs** mesure la part de croissance qui ne vient ni du capital ni du travail. C'est le « résidu » de Solow.

Une croissance **extensive** ajoute des facteurs. Une croissance **intensive** améliore leur rendement.`,
        ar: {
          title: "مصادر النمو",
          body: String.raw`ثلاثة عوامل أساسية:

1. **الرأسمال**: الآلات والمباني والبنيات التحتية.
2. **العمل**: الكمية والجودة (التكوين، الصحة).
3. **التقدم التقني**: الابتكار والتنظيم والمعرفة.

**الإنتاجية الإجمالية للعوامل** تقيس الجزء الذي لا يأتي من الرأسمال ولا من العمل، ويسمى «بقايا سولو».

النمو **الممتد** يضيف عوامل، والنمو **المكثف** يحسن مردوديتها.`,
          checkpoint: {
            q: "النمو المكثف يعتمد على:",
            options: ["زيادة عدد العمال", "تحسين المردودية", "زيادة الآلات فقط", "زيادة ساعات العمل"],
            answer: 1,
            explain: "المكثف يحسن الإنتاجية.",
          },
        },
        checkpoint: {
          q: "La croissance intensive repose sur :",
          options: ["plus de travail", "plus de capital", "la productivité", "plus d'heures"],
          answer: 2,
          explain: "Intensive = meilleure productivité des facteurs.",
        },
      },
      {
        title: "Limites et coûts de la croissance",
        body: String.raw`La croissance ne suffit pas au **développement** : elle ignore la répartition et le bien-être.

**Effets négatifs possibles** :
- inégalités de revenus ;
- pollution et épuisement des ressources ;
- destruction d'emplois par l'automatisation.

**Croissance durable** : elle doit rester compatible avec les ressources et le climat. On parle aussi de **découplage** entre PIB et émissions.`,
        ar: {
          title: "حدود النمو وتكاليفه",
          body: String.raw`النمو لا يكفي لتحقيق **التنمية**: فهو لا يقيس التوزيع ولا الرفاه.

**آثار سلبية محتملة**:
- تفاوت الدخول؛
- التلوث واستنزاف الموارد؛
- فقدان مناصب العمل بسبب الأتمتة.

**النمو المستدام** يجب أن يبقى متوافقاً مع الموارد والمناخ، ونتحدث أيضاً عن **الفصل** بين الناتج والانبعاثات.`,
          checkpoint: {
            q: "النمو لا يساوي التنمية لأنه:",
            options: ["لا يقيس التوزيع والرفاه", "لا يقيس الإنتاج", "لا يقيس الأسعار", "لا يهم الدولة"],
            answer: 0,
            explain: "التنمية تشمل التوزيع والرفاه.",
          },
        },
        checkpoint: {
          q: "La croissance ne suffit pas au développement car elle ignore :",
          options: ["la production", "la répartition", "les prix", "le commerce"],
          answer: 1,
          explain: "Le développement inclut la répartition et le bien-être.",
        },
      },
    ],
    extra: [
      {
        q: "Le PIB nominal augmente de 5 % et les prix de 5 %. Le PIB réel :",
        options: ["augmente de 10 %", "augmente de 5 %", "est stable", "baisse"],
        answer: 2,
        explain: "Croissance réelle ≈ croissance nominale - inflation = 0.",
      },
      {
        q: "Le « résidu » de Solow mesure :",
        options: ["le chômage", "la productivité globale des facteurs", "l'inflation", "la dette"],
        answer: 1,
        explain: "C'est la part non expliquée par le capital et le travail.",
      },
      {
        q: "Une externalité négative de la croissance est :",
        options: ["la formation", "la pollution", "l'épargne", "l'innovation"],
        answer: 1,
        explain: "La pollution est un coût supporté par la société.",
      },
    ],
    extraAr: [
      { q: "الناتج الاسمي يرتفع 5% والأسعار 5%. الناتج الحقيقي:", options: ["يرتفع 10%", "يرتفع 5%", "يبقى ثابتاً", "ينخفض"], answer: 2, explain: "النمو الحقيقي ≈ النمو الاسمي - التضخم = 0." },
      { q: "«بقايا سولو» تقيس:", options: ["البطالة", "الإنتاجية الإجمالية للعوامل", "التضخم", "الدين"], answer: 1, explain: "هي الجزء غير المفسر بالرأسمال والعمل." },
      { q: "أثر سلبي خارجي للنمو:", options: ["التكوين", "التلوث", "الادخار", "الابتكار"], answer: 1, explain: "التلوث تكلفة يتحملها المجتمع." },
    ],
  },
  {
    slug: "eco-2bac-politiques",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Politiques économiques", ar: "السياسات الاقتصادية", dar: "Politiques" },
    summary: {
      fr: "Politique budgétaire, politique monétaire et politiques structurelles.",
      ar: "السياسة المالية والنقدية والسياسات الهيكلية.",
    },
    minutes: 6,
    module: "Macroéconomie",
    fiche: {
      fr: String.raw`- **Budgétaire** : dépenses + recettes de l'État (relance ou rigueur).
- **Monétaire** : masse monétaire et taux directeur (Bank Al-Maghrib).
- **Structurelle** : long terme (formation, infrastructures, concurrence).
- **Conjoncturelle** : court terme (relance, stabilisation).`,
      ar: String.raw`- **المالية**: نفقات وإيرادات الدولة (إنعاش أو تقشف).
- **النقدية**: الكتلة النقدية وسعر الفائدة المديري (بنك المغرب).
- **الهيكلية**: المدى الطويل (التكوين، البنيات، المنافسة).
- **الظرفية**: المدى القصير (الإنعاش، الاستقرار).`,
    },
    chunks: [
      {
        title: "La politique budgétaire",
        body: String.raw`Elle utilise le **budget de l'État** : dépenses publiques et impôts.

- **Relance** : hausse des dépenses ou baisse des impôts → soutient la demande.
- **Rigueur** : baisse des dépenses ou hausse des impôts → réduit le déficit.

Un **déficit** se finance par l'emprunt, donc par la dette publique. Le **solde budgétaire** = recettes - dépenses.

Limite : effet d'**éviction** quand l'État emprunte et renchérit le crédit privé.`,
        ar: {
          title: "السياسة المالية",
          body: String.raw`تستعمل **ميزانية الدولة**: النفقات العمومية والضرائب.

- **الإنعاش**: زيادة النفقات أو تخفيض الضرائب ← دعم الطلب.
- **التقشف**: تخفيض النفقات أو زيادة الضرائب ← تقليص العجز.

يُموَّل **العجز** بالاقتراض، أي بالدين العمومي. **الرصيد المالي** = الإيرادات - النفقات.

حدّها: **مزاحمة** القطاع الخاص عندما ترفع الدولة سعر الفائدة.`,
          checkpoint: {
            q: "الإنعاش المالي يعتمد على:",
            options: ["تخفيض النفقات", "زيادة النفقات", "زيادة الضرائب", "تجميد الميزانية"],
            answer: 1,
            explain: "زيادة النفقات تدعم الطلب.",
          },
        },
        checkpoint: {
          q: "La relance budgétaire passe par :",
          options: ["moins de dépenses", "plus de dépenses", "plus d'impôts", "moins de crédit"],
          answer: 1,
          explain: "Plus de dépenses publiques soutient la demande.",
        },
      },
      {
        title: "La politique monétaire",
        body: String.raw`Elle est menée par la **banque centrale** (Bank Al-Maghrib au Maroc).

Instruments :
- **taux directeur** : taux des avances au système bancaire ;
- **réserves obligatoires** ;
- **open market** : achat ou vente de titres.

**Expansionniste** : baisse du taux → crédit moins cher → investissement et consommation.
**Restrictive** : hausse du taux → freine l'inflation.

Objectif principal : stabilité des prix, soutien de la croissance.`,
        ar: {
          title: "السياسة النقدية",
          body: String.raw`يقودها **البنك المركزي** (بنك المغرب).

الأدوات:
- **سعر الفائدة المديري**: سعر تسبيقات البنك المركزي للبنوك؛
- **الاحتياطي الإلزامي**؛
- **عمليات السوق المفتوحة**: شراء أو بيع السندات.

**توسعية**: تخفيض السعر ← ائتمان أرخص ← استثمار واستهلاك.
**انكماشية**: رفع السعر ← كبح التضخم.

الهدف الأساسي: استقرار الأسعار ودعم النمو.`,
          checkpoint: {
            q: "رفع سعر الفائدة المديري يهدف إلى:",
            options: ["تشجيع الائتمان", "كبح التضخم", "زيادة الاستهلاك", "تخفيض الضرائب"],
            answer: 1,
            explain: "الرفع يقلل الائتمان والطلب.",
          },
        },
        checkpoint: {
          q: "Une hausse du taux directeur vise à :",
          options: ["stimuler le crédit", "freiner l'inflation", "baisser les impôts", "augmenter la consommation"],
          answer: 1,
          explain: "Le crédit plus cher réduit la demande.",
        },
      },
      {
        title: "Politiques structurelles et limites",
        body: String.raw`Les **politiques structurelles** agissent sur l'offre et le long terme : éducation, santé, infrastructures, concurrence, code du travail.

Les **politiques conjoncturelles** agissent sur le court terme : budget et monnaie.

**Limites** :
- délais de décision et d'effet ;
- anticipations des agents ;
- contrainte extérieure (importations, change) ;
- risque d'inflation ou de dette.`,
        ar: {
          title: "السياسات الهيكلية وحدودها",
          body: String.raw`تؤثر **السياسات الهيكلية** في العرض والمدى الطويل: التعليم، الصحة، البنيات التحتية، المنافسة، مدونة الشغل.

أما **السياسات الظرفية** فتؤثر في المدى القصير: الميزانية والنقد.

**الحدود**:
- تأخر القرار والأثر؛
- توقعات الفاعلين؛
- القيد الخارجي (الواردات وسعر الصرف)؛
- خطر التضخم أو الدين.`,
          checkpoint: {
            q: "التكوين المهني سياسة:",
            options: ["ظرفية", "هيكلية", "نقدية", "مالية"],
            answer: 1,
            explain: "يؤثر في العرض على المدى الطويل.",
          },
        },
        checkpoint: {
          q: "La formation professionnelle est une politique :",
          options: ["conjoncturelle", "structurelle", "monétaire", "budgétaire"],
          answer: 1,
          explain: "Elle agit sur l'offre à long terme.",
        },
      },
    ],
    extra: [
      {
        q: "Le solde budgétaire est égal à :",
        options: ["dépenses - recettes", "recettes - dépenses", "dette - PIB", "PIB - impôts"],
        answer: 1,
        explain: "Solde = recettes moins dépenses.",
      },
      {
        q: "L'effet d'éviction désigne :",
        options: ["la baisse du chômage", "la hausse du crédit privé", "le recul de l'investissement privé", "la baisse des prix"],
        answer: 2,
        explain: "L'emprunt public renchérit le crédit privé.",
      },
      {
        q: "La politique monétaire au Maroc est menée par :",
        options: ["le Parlement", "Bank Al-Maghrib", "le ministère des Finances", "les banques privées"],
        answer: 1,
        explain: "Bank Al-Maghrib est la banque centrale.",
      },
    ],
    extraAr: [
      { q: "الرصيد المالي يساوي:", options: ["النفقات - الإيرادات", "الإيرادات - النفقات", "الدين - الناتج", "الناتج - الضرائب"], answer: 1, explain: "الرصيد = الإيرادات ناقص النفقات." },
      { q: "المزاحمة تعني:", options: ["انخفاض البطالة", "ارتفاع الائتمان الخاص", "تراجع استثمار الخاص", "انخفاض الأسعار"], answer: 2, explain: "اقتراض الدولة يرفع كلفة ائتمان الخاص." },
      { q: "السياسة النقدية في المغرب يقودها:", options: ["البرلمان", "بنك المغرب", "وزارة المالية", "البنوك الخاصة"], answer: 1, explain: "بنك المغرب هو البنك المركزي." },
    ],
  },
  {
    slug: "eco-2bac-statistiques",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Statistiques appliquées", ar: "الإحصاء التطبيقي", dar: "Statistiques" },
    summary: {
      fr: "Séries statistiques, moyennes, indices et taux de variation.",
      ar: "السلاسل الإحصائية والمتوسطات والرقم الاستدلالي.",
    },
    minutes: 6,
    module: "Statistiques",
    fiche: {
      fr: String.raw`- **Moyenne** : $\bar x = \sum n_i x_i / N$.
- **Médiane** : valeur qui coupe la série en deux.
- **Taux de variation** : $(V_1 - V_0) / V_0 \times 100$.
- **Indice** : $I_1 = V_1 / V_0 \times 100$.`,
      ar: String.raw`- **المتوسط**: $\bar x = \sum n_i x_i / N$.
- **الوسيط**: القيمة التي تقسم السلسلة إلى نصفين.
- **معدل التغير**: $(V_1 - V_0) / V_0 \times 100$.
- **الرقم الاستدلالي**: $I_1 = V_1 / V_0 \times 100$.`,
    },
    chunks: [
      {
        title: "Séries et représentations",
        body: String.raw`Une **série statistique** décrit un caractère sur une population.

- **Caractère qualitatif** : catégories (secteur, sexe).
- **Caractère quantitatif** : nombres (salaire, âge), discret ou continu.

**Effectif** $n_i$ : nombre d'individus de la modalité $i$. **Fréquence** : $f_i = n_i / N$.

Représentations : diagramme en bâtons, histogramme, diagramme circulaire, courbe cumulative.`,
        ar: {
          title: "السلاسل الإحصائية والتمثيلات",
          body: String.raw`**السلسلة الإحصائية** تصف خاصية داخل مجتمع.

- **خاصية كيفية**: فئات (قطاع، جنس).
- **خاصية كمية**: أعداد (أجر، سن)، منفصلة أو مستمرة.

**التكرار** $n_i$: عدد أفراد الفئة $i$. **التردد**: $f_i = n_i / N$.

التمثيلات: مخطط الأعمدة، المدرج التكراري، المخطط الدائري، المنحنى التراكمي.`,
          checkpoint: {
            q: "التردد يساوي:",
            options: ["عدد الأفراد", "التكرار ÷ المجموع", "المجموع ÷ التكرار", "المتوسط"],
            answer: 1,
            explain: "$f_i = n_i / N$.",
          },
        },
        checkpoint: {
          q: "La fréquence d'une modalité est :",
          options: ["son effectif", "effectif / effectif total", "la moyenne", "la médiane"],
          answer: 1,
          explain: "$f_i = n_i / N$.",
        },
      },
      {
        title: "Moyenne et médiane",
        body: String.raw`**Moyenne** : $\bar x = \dfrac{\sum n_i x_i}{N}$.

**Médiane** : valeur qui partage la population en deux moitiés. Elle résiste mieux aux valeurs extrêmes.

**Mode** : modalité la plus fréquente.

Comparer moyenne et médiane révèle la **dissymétrie** : salaires tirés vers le haut, par exemple.`,
        ar: {
          title: "المتوسط والوسيط",
          body: String.raw`**المتوسط**: $\bar x = \dfrac{\sum n_i x_i}{N}$.

**الوسيط**: القيمة التي تقسم المجتمع إلى نصفين، وهو أقل تأثراً بالقيم الشاذة.

**المنوال**: الفئة الأكثر تكراراً.

مقارنة المتوسط والوسيط تكشف **عدم التماثل**: مثلاً الأجور المرتفعة ترفع المتوسط.`,
          checkpoint: {
            q: "الوسيط أقل تأثراً بـ:",
            options: ["المجموع", "القيم الشاذة", "التكرار", "التردد"],
            answer: 1,
            explain: "الوسيط يعتمد على الترتيب لا على القيم القصوى.",
          },
        },
        checkpoint: {
          q: "La médiane est plus robuste que la moyenne face :",
          options: ["aux effectifs", "aux valeurs extrêmes", "aux fréquences", "aux indices"],
          answer: 1,
          explain: "Elle ne dépend pas des valeurs extrêmes.",
        },
      },
      {
        title: "Indices et taux de variation",
        body: String.raw`**Taux de variation** entre $V_0$ et $V_1$ :

$$t = \frac{V_1 - V_0}{V_0} \times 100$$

**Indice** base 100 : $I_1 = \dfrac{V_1}{V_0} \times 100$.

Propriétés : deux hausses de 10 % ne font pas 20 %, mais $1,1 \times 1,1 = 1,21$, soit **+21 %**. Une baisse de 20 % exige une hausse de 25 % pour revenir au départ.

L'**indice des prix** (IPC) mesure l'inflation.`,
        ar: {
          title: "الرقم الاستدلالي ومعدل التغير",
          body: String.raw`**معدل التغير** بين $V_0$ و $V_1$:

$$t = \frac{V_1 - V_0}{V_0} \times 100$$

**الرقم الاستدلالي** بأساس 100: $I_1 = \dfrac{V_1}{V_0} \times 100$.

خصائص: ارتفاعان متتاليان بـ 10% لا يساويان 20%، بل $1,1 \times 1,1 = 1,21$، أي **+21%**. وانخفاض 20% يتطلب ارتفاعاً بـ 25% للعودة إلى نقطة البداية.

**الرقم الاستدلالي للأسعار** (IPC) يقيس التضخم.`,
          checkpoint: {
            q: "ارتفاع 10% ثم 10% يساوي:",
            options: ["20%", "21%", "10%", "11%"],
            answer: 1,
            explain: "$1,1 \times 1,1 = 1,21$.",
          },
        },
        checkpoint: {
          q: "Deux hausses successives de 10 % donnent :",
          options: ["+20 %", "+21 %", "+10 %", "+11 %"],
          answer: 1,
          explain: "$1,1 \\times 1,1 = 1,21$.",
        },
      },
    ],
    extra: [
      {
        q: "Un indice base 100 passe à 120. La hausse est de :",
        options: ["12 %", "20 %", "120 %", "1,2 %"],
        answer: 1,
        explain: "(120 - 100) / 100 = +20 %.",
      },
      {
        q: "Un prix baisse de 20 %. Pour revenir au prix initial, il faut :",
        options: ["+20 %", "+25 %", "+10 %", "+30 %"],
        answer: 1,
        explain: "0,8 × 1,25 = 1.",
      },
      {
        q: "L'IPC mesure :",
        options: ["le chômage", "l'inflation", "le PIB", "la dette"],
        answer: 1,
        explain: "L'indice des prix à la consommation suit l'inflation.",
      },
    ],
    extraAr: [
      { q: "رقم استدلالي بأساس 100 يصبح 120. الارتفاع:", options: ["12%", "20%", "120%", "1,2%"], answer: 1, explain: "(120 - 100) / 100 = +20%." },
      { q: "سعر ينخفض 20%. للعودة إلى السعر الأول، يجب:", options: ["+20%", "+25%", "+10%", "+30%"], answer: 1, explain: "0,8 × 1,25 = 1." },
      { q: "IPC يقيس:", options: ["البطالة", "التضخم", "الناتج", "الدين"], answer: 1, explain: "رقم أسعار الاستهلاك يتتبع التضخم." },
    ],
  },
  {
    slug: "gestion-2bac-organisation",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Organisation des entreprises", ar: "تنظيم المقاولات", dar: "Organisation" },
    summary: {
      fr: "Structures, organigramme, fonctions et coordination.",
      ar: "الهياكل والمخطط التنظيمي والوظائف والتنسيق.",
    },
    minutes: 6,
    module: "Gestion",
    fiche: {
      fr: String.raw`- **Structure** : répartition des tâches et de l'autorité.
- **Organigramme** : schéma des services et des liens.
- **Fonctions** : direction, production, commercial, finance, RH.
- **Coordination** : unité de commandement, délégation.`,
      ar: String.raw`- **الهيكل**: توزيع المهام والسلطة.
- **المخطط التنظيمي**: رسم المصالح والعلاقات.
- **الوظائف**: الإدارة، الإنتاج، التجارة، المالية، الموارد البشرية.
- **التنسيق**: وحدة القيادة، التفويض.`,
    },
    chunks: [
      {
        title: "Les structures d'entreprise",
        body: String.raw`La **structure** définit la division du travail et la circulation de l'information.

- **Structure fonctionnelle** : par métier (production, commerce, finance). Simple, mais lourde à coordonner.
- **Structure divisionnaire** : par produit, région ou client. Autonomie et réactivité.
- **Structure matricielle** : double rattachement (projet + fonction).

Le choix dépend de la taille, de la stratégie et de l'environnement.`,
        ar: {
          title: "هياكل المقاولة",
          body: String.raw`**الهيكل** يحدد تقسيم العمل ومسار المعلومة.

- **الهيكل الوظيفي**: حسب المهنة (الإنتاج، التجارة، المالية). بسيط لكن تنسيقه ثقيل.
- **الهيكل التقسيمي**: حسب المنتج أو الجهة أو الزبون. استقلالية وسرعة.
- **الهيكل المصفوفي**: تبعية مزدوجة (مشروع + وظيفة).

الاختيار يتوقف على الحجم والاستراتيجية والمحيط.`,
          checkpoint: {
            q: "الهيكل المصفوفي يقوم على:",
            options: ["تبعية واحدة", "تبعية مزدوجة", "لا تبعية", "تبعية جهوية فقط"],
            answer: 1,
            explain: "مشروع + وظيفة.",
          },
        },
        checkpoint: {
          q: "La structure matricielle combine :",
          options: ["une seule hiérarchie", "projet et fonction", "produit et région", "aucune autorité"],
          answer: 1,
          explain: "Double rattachement : projet et fonction.",
        },
      },
      {
        title: "L'organigramme et les fonctions",
        body: String.raw`L'**organigramme** représente les services, les niveaux hiérarchiques et les liens.

Fonctions classiques (Fayol) :
- **direction** : objectifs et décisions ;
- **production** : transformation ;
- **commercial** : ventes et marketing ;
- **financière** : ressources et contrôle ;
- **ressources humaines** : recrutement et formation.

Les **fonctions de support** (comptabilité, informatique) n'agissent pas directement sur le produit.`,
        ar: {
          title: "المخطط التنظيمي والوظائف",
          body: String.raw`**المخطط التنظيمي** يمثل المصالح والمستويات الإدارية والعلاقات.

الوظائف الكلاسيكية (فايول):
- **الإدارة**: الأهداف والقرارات؛
- **الإنتاج**: التحويل؛
- **التجارة**: البيع والتسويق؛
- **المالية**: الموارد والمراقبة؛
- **الموارد البشرية**: التوظيف والتكوين.

**وظائف الدعم** (المحاسبة والمعلوميات) لا تؤثر مباشرة في المنتج.`,
          checkpoint: {
            q: "المخطط التنظيمي يبين:",
            options: ["الأرباح", "المصالح والعلاقات", "الأسعار", "الزبائن"],
            answer: 1,
            explain: "هو تمثيل للهيكل والعلاقات.",
          },
        },
        checkpoint: {
          q: "L'organigramme montre :",
          options: ["les bénéfices", "les services et liens", "les prix", "les clients"],
          answer: 1,
          explain: "C'est la représentation de la structure.",
        },
      },
      {
        title: "Coordination et dysfonctions",
        body: String.raw`Principes de coordination :
- **unité de commandement** : un seul chef par salarié ;
- **délégation** : transférer pouvoir et responsabilité ;
- **centralisation / décentralisation** des décisions.

Dysfonctions fréquentes :
- lourdeur hiérarchique et lenteur ;
- conflits de pouvoir ;
- doublons de tâches ;
- absence de contrôle.

Les **outils** : réunions, procédures, tableau de bord, système d'information.`,
        ar: {
          title: "التنسيق والاختلالات",
          body: String.raw`مبادئ التنسيق:
- **وحدة القيادة**: رئيس واحد لكل عامل؛
- **التفويض**: نقل السلطة والمسؤولية؛
- **المركزة / اللامركزية** في القرارات.

اختلالات شائعة:
- ثقل التراتبية وبطؤها؛
- صراعات السلطة؛
- تكرار المهام؛
- غياب المراقبة.

**الأدوات**: الاجتماعات، المساطر، لوحة القيادة، نظام المعلومات.`,
          checkpoint: {
            q: "التفويض يعني:",
            options: ["إلغاء المسؤولية", "نقل السلطة والمسؤولية", "زيادة المراقبة", "تقليل الأجور"],
            answer: 1,
            explain: "تفويض السلطة مع المسؤولية.",
          },
        },
        checkpoint: {
          q: "La délégation consiste à :",
          options: ["supprimer la responsabilité", "transférer pouvoir et responsabilité", "centraliser", "contrôler plus"],
          answer: 1,
          explain: "On transfère le pouvoir avec la responsabilité.",
        },
      },
    ],
    extra: [
      {
        q: "Une structure par produit est :",
        options: ["fonctionnelle", "divisionnaire", "matricielle", "informelle"],
        answer: 1,
        explain: "Division par produit, région ou client.",
      },
      {
        q: "L'unité de commandement signifie :",
        options: ["plusieurs chefs", "un seul chef", "aucun chef", "un chef par projet"],
        answer: 1,
        explain: "Un salarié ne reçoit d'ordres que d'un chef.",
      },
      {
        q: "La fonction ressources humaines s'occupe de :",
        options: ["la production", "le recrutement", "les ventes", "le bilan"],
        answer: 1,
        explain: "Recrutement, formation, gestion du personnel.",
      },
    ],
    extraAr: [
      { q: "هيكل حسب المنتج:", options: ["وظيفي", "تقسيمي", "مصفوفي", "غير رسمي"], answer: 1, explain: "تقسيم حسب المنتج أو الجهة أو الزبون." },
      { q: "وحدة القيادة تعني:", options: ["عدة رؤساء", "رئيس واحد", "لا رئيس", "رئيس لكل مشروع"], answer: 1, explain: "العامل لا يأخذ أوامر إلا من رئيس واحد." },
      { q: "وظيفة الموارد البشرية تهتم بـ:", options: ["الإنتاج", "التوظيف", "المبيعات", "الميزانية"], answer: 1, explain: "التوظيف والتكوين وإدارة الموظفين." },
    ],
  },
  {
    slug: "gestion-2bac-droit",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Droit et entreprise", ar: "القانون والمقاولة", dar: "Droit" },
    summary: {
      fr: "Sources du droit, personnalité juridique, contrat et responsabilité.",
      ar: "مصادر القانون، الشخصية القانونية، العقد والمسؤولية.",
    },
    minutes: 6,
    module: "Droit",
    fiche: {
      fr: String.raw`- **Sources** : Constitution, loi, règlement, coutume, jurisprudence.
- **Personne morale** : société, association.
- **Contrat** : accord de volontés créateur d'obligations.
- **Responsabilité** : civile (réparer) et pénale (punir).`,
      ar: String.raw`- **المصادر**: الدستور، القانون، التنظيم، العرف، الاجتهاد القضائي.
- **الشخص المعنوي**: شركة، جمعية.
- **العقد**: توافق إرادتين ينشئ التزامات.
- **المسؤولية**: مدنية (تعويض) وجنائية (عقاب).`,
    },
    chunks: [
      {
        title: "Les sources du droit",
        body: String.raw`Hiérarchie des normes :
1. **Constitution** ;
2. **lois** votées par le Parlement ;
3. **règlements** (décrets, arrêtés) ;
4. **coutume** et **jurisprudence** ;
5. **doctrine** (avis des juristes).

Le **droit objectif** est l'ensemble des règles. Les **droits subjectifs** sont les prérogatives des personnes.

Le droit commercial (Code de commerce) régit les commerçants et les actes de commerce.`,
        ar: {
          title: "مصادر القانون",
          body: String.raw`تراتبية القواعد:
1. **الدستور**؛
2. **القوانين** التي يصوت عليها البرلمان؛
3. **التنظيمات** (مراسيم وقرارات)؛
4. **العرف** و**الاجتهاد القضائي**؛
5. **الفقه** (آراء القانونيين).

**القانون الموضوعي** هو مجموع القواعد، و**الحقوق الذاتية** هي صلاحيات الأشخاص.

القانون التجاري (مدونة التجارة) ينظم التجار والأعمال التجارية.`,
          checkpoint: {
            q: "أعلى قاعدة قانونية هي:",
            options: ["القانون العادي", "الدستور", "العرف", "المرسوم"],
            answer: 1,
            explain: "الدستور في قمة الهرم.",
          },
        },
        checkpoint: {
          q: "La norme suprême est :",
          options: ["la loi", "la Constitution", "la coutume", "le décret"],
          answer: 1,
          explain: "La Constitution est au sommet de la hiérarchie.",
        },
      },
      {
        title: "Personne physique et personne morale",
        body: String.raw`La **personnalité juridique** donne des droits et des obligations.

- **Personne physique** : l'être humain, dès la naissance (nom, domicile, capacité).
- **Personne morale** : groupement doté de la personnalité (SA, SARL, association).

**Capacité** : aptitude à exercer ses droits. Les mineurs et les majeurs protégés sont **incapables**.

La société a un **siège**, un **patrimoine** et une **responsabilité** propres.`,
        ar: {
          title: "الشخص الذاتي والشخص المعنوي",
          body: String.raw`**الشخصية القانونية** تمنح حقوقاً والتزامات.

- **الشخص الذاتي**: الإنسان منذ الولادة (الاسم، الموطن، الأهلية).
- **الشخص المعنوي**: تجمع له شخصية قانونية (شركة مساهمة، شركة ذات مسؤولية محدودة، جمعية).

**الأهلية**: القدرة على ممارسة الحقوق. القاصر والمحجور **ناقصا الأهلية**.

للشركة **مقر** و**ذمة مالية** و**مسؤولية** خاصة بها.`,
          checkpoint: {
            q: "الشركة شخص:",
            options: ["ذاتي", "معنوي", "بلا شخصية", "عمومي فقط"],
            answer: 1,
            explain: "الشركة شخص معنوي.",
          },
        },
        checkpoint: {
          q: "Une société est une personne :",
          options: ["physique", "morale", "sans personnalité", "publique seulement"],
          answer: 1,
          explain: "La société est une personne morale.",
        },
      },
      {
        title: "Contrat et responsabilité",
        body: String.raw`Le **contrat** est un accord de volontés qui crée des obligations. Conditions de validité :
- **consentement** libre ;
- **capacité** des parties ;
- **objet** certain et licite ;
- **cause** licite.

**Responsabilité civile** : réparer le dommage (dommages-intérêts).
**Responsabilité pénale** : sanctionner une infraction (amende, prison).
**Responsabilité contractuelle** : inexécution du contrat.`,
        ar: {
          title: "العقد والمسؤولية",
          body: String.raw`**العقد** توافق إرادتين ينشئ التزامات. شروط صحته:
- **الرضا** الحر؛
- **الأهلية**؛
- **المحل** المعين والمشروع؛
- **السبب** المشروع.

**المسؤولية المدنية**: تعويض الضرر.
**المسؤولية الجنائية**: معاقبة الجريمة (غرامة أو حبس).
**المسؤولية التعاقدية**: عدم تنفيذ العقد.`,
          checkpoint: {
            q: "التعويض عن الضرر يدخل في:",
            options: ["المسؤولية الجنائية", "المسؤولية المدنية", "القانون التجاري", "العرف"],
            answer: 1,
            explain: "المدنية تعوض الضرر.",
          },
        },
        checkpoint: {
          q: "La réparation d'un dommage relève de la responsabilité :",
          options: ["pénale", "civile", "administrative", "commerciale"],
          answer: 1,
          explain: "La responsabilité civile répare le dommage.",
        },
      },
    ],
    extra: [
      {
        q: "Un mineur non émancipé est :",
        options: ["capable", "incapable", "responsable pénalement toujours", "commerçant"],
        answer: 1,
        explain: "Le mineur est frappé d'incapacité.",
      },
      {
        q: "La SARL est une :",
        options: ["personne physique", "personne morale", "association", "collectivité"],
        answer: 1,
        explain: "La SARL est une société, donc une personne morale.",
      },
      {
        q: "Le Code de commerce s'applique :",
        options: ["aux salariés seulement", "aux commerçants et actes de commerce", "aux associations", "aux mineurs"],
        answer: 1,
        explain: "Il régit les commerçants et les actes de commerce.",
      },
    ],
    extraAr: [
      { q: "القاصر غير البالغ:", options: ["أهلاً", "ناقص الأهلية", "مسؤول جنائياً دائماً", "تاجر"], answer: 1, explain: "القاصر يُضرب بعجز الأهلية." },
      { q: "الشركة ذات مسؤولية محدودة شخص:", options: ["ذاتي", "معنوي", "بدون شخصية", "عمومي فقط"], answer: 1, explain: "الشركة شخص معنوي." },
      { q: "مدونة التجارة تنطبق على:", options: ["الموظفين فقط", "التجار وأعمال التجارة", "الجمعيات", "القصر"], answer: 1, explain: "تنظم التجار وأعمال التجارة." },
    ],
  },
];
