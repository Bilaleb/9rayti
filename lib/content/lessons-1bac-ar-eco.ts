import type { Lesson } from "../types";

/**
 * 1ère Bac Régional Arabic (sciences/économie/gestion: أنواع الخطاب، قضايا
 * معاصرة، مفاهيم، القيم الإنسانية، علوم اللغة، التعبير والإنشاء) and
 * 1ère Bac Contrôle Continu Économie Générale & Comptabilité.
 * The Arabic lesson is Arabic-only (no Latin characters) and stays out of
 * Lettres: lettresSubjectsFor in index.ts filters subject `ar` out for
 * 1ère Bac Lettres, so tracks here never include `lettres` delivery risk.
 * Eco lessons are French-only (no Arabic chunks; subject flags enforce it).
 */

export const LESSONS_1BAC_AR_ECO: Lesson[] = [
  {
    slug: "ar-1bac-regional",
    subject: "ar",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "اللغة العربية — الأولى باك", ar: "اللغة العربية — الأولى باك", dar: "اللغة العربية — الأولى باك" },
    summary: {
      fr: "أنواع الخطاب، قضايا معاصرة، مفاهيم، القيم الإنسانية، علوم اللغة، التعبير والإنشاء.",
      ar: "أنواع الخطاب، قضايا معاصرة، مفاهيم، القيم الإنسانية، علوم اللغة، التعبير والإنشاء.",
      dar: "أنواع الخطاب، قضايا معاصرة، ومفاهيم.",
    },
    minutes: 7,
    module: "الأدب",
    examTag: "Régional",
    fiche: {
      fr: "أنواع الخطاب، قضايا معاصرة، مفاهيم، القيم الإنسانية، علوم اللغة، التعبير والإنشاء.",
      ar: "أنواع الخطاب، قضايا معاصرة، مفاهيم، القيم الإنسانية، علوم اللغة، التعبير والإنشاء.",
      dar: "الخطاب: إشهاري، صحفي، سياسي، حجاجي.",
    },
    chunks: [
      {
        title: "أنواع الخطاب",
        body: "يتنوع الخطاب بحسب مقامه وغايته: **الخطاب الإشهاري** يهدف إلى الإقناع بالسلعة عبر الإيجاز والإثارة، و**الخطاب الصحفي** ينقل الخبر بموضوعية ووضوح، و**الخطاب السياسي** يدافع عن موقف ويخاطب الجمهور بلغة التعبئة.\n\nلكل خطاب خصائصه: المرسل والمتلقي والرسالة والقناة والسياق. تحليل النص يبدأ بتحديد نوعه وغايته قبل الحكم على مضمونه.",
        checkpoint: {
          q: "الخطاب الذي ينقل الخبر بموضوعية هو:",
          options: ["الخطاب الإشهاري", "الخطاب الصحفي", "الخطاب السياسي", "الخطاب الأدبي"],
          answer: 1,
          explain: "الصحفي ينقل الخبر ويحلله بموضوعية ووضوح.",
        },
      },
      {
        title: "قضايا معاصرة ومفاهيم",
        body: "**التنمية** قضية معاصرة: نمو اقتصادي مقترن بعدالة اجتماعية وحماية للبيئة.\n\nو**الهجرة** قضية اجتماعية: تنقل السكان بحثاً عن العمل والأمن، لها أسباب اقتصادية وسياسية وديمغرافية.\n\nالمفاهيم المفتاحية: **الحداثة** (تجديد وسائل الإنتاج والفكر)، **التواصل** (تبادل الرسائل بقصد التأثير)، **الإبداع** (إنتاج جديد غير مسبوق). تعريف المفهوم بدقة نصف الطريق في أي تحليل.",
        checkpoint: {
          q: "التنمية في القضايا المعاصرة تعني:",
          options: ["النمو الاقتصادي وحده", "النمو مع العدالة الاجتماعية وحماية البيئة", "زيادة السكان", "التوسع العسكري"],
          answer: 1,
          explain: "التنمية شاملة: اقتصاد وعدالة وبيئة.",
        },
      },
      {
        title: "القيم الإنسانية وعلوم اللغة",
        body: "**القيم الإنسانية**: الحرية، الكرامة، التسامح، التضامن. النص الحجاجي الجيد يدافع عن قيمة ببراهين وأمثلة.\n\n**علوم اللغة**: النحو (ضبط أواخر الكلمات وقوانين الإعراب)، الصرف (بنية الكلمة وتصريفها)، البلاغة (تشبيه واستعارة وكناية)، **العروض** (أوزان الشعر وبحوره).\n\nالتعبير والإنشاء: مقدمة تطرح الموضوع، عرض ينظم الأفكار بفقرات مترابطة، خاتمة تلخص وتفتح آفاقاً.",
        checkpoint: {
          q: "علم اللغة الذي يضبط أواخر الكلمات هو:",
          options: ["الصرف", "النحو", "البلاغة", "العروض"],
          answer: 1,
          explain: "النحو يضبط الإعراب والبناء في الجملة.",
        },
      },
      {
        title: "التعبير والإنشاء: منهجية النص",
        body: "لإنتاج نص مقنع:\n\n1. حدد الغاية: إقناع أم إخبار أم تفسير؟\n2. نظّم الأفكار: مقدمة، عرض بفقرات مرتبة، خاتمة.\n3. استعمل روابط منطقية: أولاً، ثم، لذلك، غير أن.\n4. راجع اللغة: صحة النحو والإملاء ووضوح الأسلوب.\n\nفي التحليل، انتقل من بنية النص إلى مضمونه ثم إلى قيمته، ولا تقفز إلى الحكم قبل الوصف.",
        checkpoint: {
          q: "أول خطوة عند تحليل نص هي:",
          options: ["الحكم النهائي", "تحديد نوع الخطاب وغايته", "حفظ النص", "تغيير العنوان"],
          answer: 1,
          explain: "نبدأ بتحديد النوع والغاية قبل التحليل.",
        },
      },
    ],
    extra: [
      {
        q: "الخطاب الإشهاري يهدف أساساً إلى:",
        options: ["نقل الخبر", "الإقناع باقتناء سلعة أو خدمة", "السرد القصصي", "النقد الأدبي"],
        answer: 1,
        explain: "الإشهاري يقنع ويحث المتلقي على الاقتناء.",
      },
      {
        q: "رابط «لذلك» يفيد:",
        options: ["السبب", "النتيجة", "الاستثناء", "التشبيه"],
        answer: 1,
        explain: "«لذلك» رابط نتيجة واستنتاج.",
      },
    ],
  },
  {
    slug: "eco-1bac-generale",
    subject: "eco",
    levels: ["1bac"],
    tracks: ["eco"],
    title: { fr: "Économie générale : activité économique et agents", ar: "الاقتصاد العام: النشاط الاقتصادي والفاعلون", dar: "Économie générale 1BAC" },
    summary: {
      fr: "Familles, entreprises, État, reste du monde : mesurer et comprendre l'activité.",
      ar: "الأسر والمقاولات والدولة وباقي العالم: قياس وفهم النشاط الاقتصادي.",
      dar: "Les agents économiques et la mesure de l'activité.",
    },
    minutes: 6,
    module: "Macroéconomie",
    examTag: "Contrôle Continu",
    fiche: {
      fr: String.raw`- **Agents** : ménages, entreprises, administrations, reste du monde.\n- **PIB** : valeur des biens et services produits.\n- **Flux réels / monétaires** : biens contre revenus.\n- **Circuit** : les flux circulent entre les agents.\n- **Monnaie** : intermédiaire, unité de compte, réserve.`,
      ar: "فاعلون اقتصاديون وناتج داخلي خام وتدفقات.",
    },
    chunks: [
      {
        title: "Les agents économiques",
        body: String.raw`L'activité économique réunit quatre grands **agents** :\n\n- les **ménages** : consomment, offrent le travail, épargnent ;\n- les **entreprises** : produisent biens et services ;\n- les **administrations publiques** (État, collectivités) : services publics, redistribution ;\n- le **reste du monde** : commerce avec l'étranger.\n\nChaque agent remplit des **fonctions économiques** : produire, consommer, épargner, investir, redistribuer.`,
        checkpoint: {
          q: "Qui offre le travail et consomme principalement ?",
          options: ["L'État", "Les ménages", "Les banques", "Le reste du monde"],
          answer: 1,
          explain: "Les ménages fournissent le travail et consomment.",
        },
      },
      {
        title: "Mesurer l'activité : le PIB",
        body: String.raw`Le **produit intérieur brut (PIB)** mesure la valeur de tous les biens et services **finaux** produits sur le territoire pendant une période.\n\n$$PIB = C + I + G + (X - M)$$\n\navec $C$ consommation, $I$ investissement, $G$ dépenses publiques, $X$ exportations, $M$ importations.\n\nLimites : le PIB ignore le travail domestique non payé, l'informel et la qualité de vie.`,
        checkpoint: {
          q: "Dans $PIB = C + I + G + (X-M)$, $X-M$ mesure :",
          options: ["la consommation", "le solde extérieur", "l'épargne", "les impôts"],
          answer: 1,
          explain: "Exportations moins importations = solde des échanges extérieurs.",
        },
      },
      {
        title: "Flux et circuit économique",
        body: String.raw`Entre les agents circulent deux types de flux :\n\n- les **flux réels** : biens, services, travail ;\n- les **flux monétaires** : revenus, dépenses, paiements.\n\nLe **circuit économique** montre que la dépense des uns devient le revenu des autres : une consommation plus forte soutient la production et l'emploi.\n\nLa **monnaie** facilite ces échanges : intermédiaire, unité de compte et réserve de valeur.`,
        checkpoint: {
          q: "La dépense d'un agent devient :",
          options: ["une perte pour tous", "le revenu d'un autre agent", "de la monnaie détruite", "peu importe"],
          answer: 1,
          explain: "Dans le circuit, la dépense de l'un est le revenu de l'autre.",
        },
      },
    ],
    extra: [
      {
        q: "Le PIB mesure la production :",
        options: ["de l'année suivante", "des entreprises étrangères seulement", "sur le territoire national", "des ménages seulement"],
        answer: 2,
        explain: "PIB = production finale sur le territoire, quelle que soit la nationalité des producteurs.",
      },
      {
        q: "La fonction « unité de compte » de la monnaie sert à :",
        options: ["payer", "mesurer les valeurs dans la même unité", "épargner", "prêter"],
        answer: 1,
        explain: "Mesurer toutes les valeurs dans la même unité (M1).",
      },
    ],
  },
  {
    slug: "gestion-1bac-comptabilite",
    subject: "gestion",
    levels: ["1bac"],
    tracks: ["eco"],
    title: { fr: "Comptabilité : bilan et compte de résultat", ar: "المحاسبة: الميزانية وجدول النتائج", dar: "Comptabilité 1BAC" },
    summary: {
      fr: "Actif/passif, emplois/ressources, produits/charges et résultat.",
      ar: "الأصول والخصوم، الاستخدامات والموارد، المداخيل والأعباء والنتيجة.",
      dar: "Le bilan et le résultat : les bases de la comptabilité.",
    },
    minutes: 6,
    module: "Comptabilité",
    examTag: "Contrôle Continu",
    fiche: {
      fr: String.raw`- **Bilan** : Actif = Passif (emplois = ressources).\n- **Actif** : ce que l'entreprise possède (immobilisations, stocks, créances, banque).\n- **Passif** : ce qu'elle doit (capitaux propres + dettes).\n- **Résultat** : Produits − Charges.`,
      ar: "الأصول تساوي الخصوم؛ النتيجة تساوي المداخيل ناقص الأعباء.",
    },
    chunks: [
      {
        title: "Le bilan : emplois et ressources",
        body: String.raw`Le **bilan** photographie le patrimoine de l'entreprise à une date donnée.\n\n- À gauche, l'**actif** (les **emplois**) : ce que l'entreprise possède — immobilisations (terrains, machines), stocks, créances clients, banque et caisse.\n- À droite, le **passif** (les **ressources**) : capitaux propres (apports, bénéfices réservés) et dettes.\n\nToujours équilibré :\n\n$$\\text{Actif} = \\text{Passif}$$`,
        checkpoint: {
          q: "Dans le bilan, les dettes fournisseurs figurent au :",
          options: ["actif", "passif", "compte de résultat", "hors bilan"],
          answer: 1,
          explain: "Les dettes sont des ressources (passif).",
        },
      },
      {
        title: "Le compte de résultat",
        body: String.raw`Le **compte de résultat** explique la variation du patrimoine entre deux bilans.\n\n$$\\text{Résultat} = \\text{Produits} - \\text{Charges}$$\n\n- **Produits** : ventes, prestations.\n- **Charges** : achats consommés, salaires, dotations, impôts.\n\nRésultat positif : **bénéfice** (augmente les capitaux propres). Résultat négatif : **perte**.\n\n> Les produits augmentent le passif (au crédit des capitaux propres), les charges le diminuent.`,
        checkpoint: {
          q: "Un résultat positif est :",
          options: ["une perte", "un bénéfice", "une dette", "un stock"],
          answer: 1,
          explain: "Produits > charges ⇒ bénéfice.",
        },
      },
      {
        title: "Lire un bilan simple",
        body: String.raw`Exemple (en kDH) :\n\n- Actif : matériel 120, stocks 30, créances 20, banque 30 → total **200**.\n- Passif : capital 100, réserve 20, dettes fournisseurs 50, emprunt 30 → total **200**.\n\nContrôle : les deux colonnes sont équilibrées.\n\n ratios simples : part des capitaux propres = $120/200 = 60\\%$ : l'entreprise est peu endettée.`,
        checkpoint: {
          q: "Si l'actif total vaut 200 et les capitaux propres 120, la part des capitaux propres est :",
          options: ["40 %", "60 %", "80 %", "120 %"],
          answer: 1,
          explain: "$120 / 200 = 60\\%$.",
        },
      },
    ],
    extra: [
      {
        q: "Le bilan est établi :",
        options: ["à chaque vente", "à une date donnée (photo du patrimoine)", "uniquement en fin de carrière", "jamais"],
        answer: 1,
        explain: "Photo du patrimoine à une date donnée.",
      },
      {
        q: "Les ventes sont des :",
        options: ["charges", "produits", "dettes", "stocks"],
        answer: 1,
        explain: "Les ventes sont des produits (chiffre d'affaires).",
      },
    ],
  },
];
