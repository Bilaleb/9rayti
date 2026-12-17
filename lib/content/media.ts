import type {
  LessonDiagram,
  LessonGraph,
  LessonVideo,
  LessonVideoInput,
} from "../types";

export type LessonMedia = {
  videos?: LessonVideo[];
  graphs?: LessonGraph[];
  diagram?: LessonDiagram;
  simulationUrl?: { fr: string; ar: string };
};

const phet = (sim: string) => ({
  fr: `https://phet.colorado.edu/sims/html/${sim}/latest/${sim}_fr.html`,
  ar: `https://phet.colorado.edu/sims/html/${sim}/latest/${sim}_ar.html`,
});

/**
 * Curated, oEmbed-checked YouTube videos for the Moroccan Bac programme.
 * No YouTube Data API is used at runtime; the IDs are embedded with
 * youtube-nocookie.com.
 */
export const LESSON_MEDIA: Record<string, LessonMedia> = {
  "math-suites": {
    videos: [
      {
        title: "Suites arithmétiques et géométriques — 1ère Bac",
        titleAr: "المتتاليات الحسابية والهندسية — الأولى باك",
        channel: "Beztam Maths",
        youtubeId: "xVbM20uFBKc",
        lang: "fr",
      },
    ],
  },
  "math-1bac-limites": {
    videos: [
      {
        title: "Les limites — résumé complet 1ère Bac",
        titleAr: "النهايات — ملخص شامل الأولى باك",
        channel: "Driss DOTCOM",
        youtubeId: "xMimSZ0hZX8",
        lang: "fr",
      },
    ],
    graphs: [
      {
        title: { fr: "Limite de sin(x)/x en 0", ar: "نهاية sin(x)/x عند 0" },
        x: [-10, 10],
        y: [-1, 2],
        expressions: [
          {
            fn: "Math.sin(x)/x",
            label: { fr: "f(x) = sin(x)/x", ar: "f(x) = sin(x)/x" },
            color: "blue",
          },
        ],
        note: {
          fr: "Zoome sur 0 : la courbe semble passer par 1, mais f(0) n'existe pas.",
          ar: "قرّب عند 0: المنحنى يبدو ماراً من 1، لكن f(0) غير معرّفة.",
        },
      },
    ],
  },
  "math-geometrie-1bac": {
    videos: [
      {
        title: "Produit scalaire — exercice corrigé 1ère Bac",
        titleAr: "الجداء السلمي — تمرين مصحح الأولى باك",
        channel: "Driss DOTCOM",
        youtubeId: "CY4RtvBfq2Y",
        lang: "fr",
      },
    ],
  },
  "math-derivation": {
    videos: [
      {
        title: "La dérivation — résumé complet 1ère Bac",
        titleAr: "الاشتقاق — ملخص شامل الأولى باك",
        channel: "Driss DOTCOM",
        youtubeId: "-R7z1VhdOzs",
        lang: "fr",
      },
    ],
    graphs: [
      {
        title: {
          fr: "Fonction et fonction dérivée",
          ar: "الدالة والدالة المشتقة",
        },
        x: [-3, 3],
        y: [-6, 6],
        expressions: [
          {
            fn: "x*x*x - 3*x",
            label: { fr: "f(x) = x³ − 3x", ar: "f(x) = x³ − 3x" },
            color: "blue",
          },
          {
            fn: "3*x*x - 3",
            label: { fr: "f′(x) = 3x² − 3", ar: "f′(x) = 3x² − 3" },
            color: "orange",
            dashed: true,
          },
        ],
        note: {
          fr: "Les zéros de f′ donnent les extrema de f.",
          ar: "أصفار f′ تعطي القيم الحدية للدالة f.",
        },
      },
    ],
  },
  "math-limites": {
    videos: [
      {
        title: "Les limites — toutes les formes 2ème Bac",
        titleAr: "النهايات — جميع الحالات الثانية باك",
        channel: "Math_houara",
        youtubeId: "6EXrIBnjTS4",
        lang: "ar",
      },
      {
        title: "La continuité — cours complet 2ème Bac",
        titleAr: "الاتصال — درس كامل الثانية باك",
        channel: "Math_houara",
        youtubeId: "-C8NBroUPNM",
        lang: "ar",
      },
    ],
    graphs: [
      {
        title: {
          fr: "Forme indéterminée 0/0",
          ar: "شكل غير محدد 0/0",
        },
        x: [-8, 8],
        y: [-1, 2],
        expressions: [
          {
            fn: "Math.sin(x)/x",
            label: { fr: "f(x) = sin(x)/x", ar: "f(x) = sin(x)/x" },
            color: "green",
          },
        ],
        note: {
          fr: "En 0, le numérateur et le dénominateur tendent vers 0.",
          ar: "عند 0، البسط والمقام يقتربان من 0.",
        },
      },
    ],
  },
  "math-integrales": {
    videos: [
      {
        title: "Calcul intégral — cours complet 2ème Bac",
        titleAr: "الحساب التكاملي — درس كامل الثانية باك",
        channel: "Rabie Ghazouani",
        youtubeId: "zD1iYK8M4mw",
        lang: "ar",
      },
      {
        title: "Primitives — cours complet 2ème Bac",
        titleAr: "الأوليات — درس كامل الثانية باك",
        channel: "Driss DOTCOM",
        youtubeId: "hjnK-XNndJ4",
        lang: "fr",
      },
    ],
    graphs: [
      {
        title: { fr: "Fonction et primitive", ar: "الدالة والدالة الأصلية" },
        x: [-3, 3],
        y: [-6, 9],
        expressions: [
          {
            fn: "x*x",
            label: { fr: "f(x) = x²", ar: "f(x) = x²" },
            color: "blue",
          },
          {
            fn: "x*x*x/3",
            label: { fr: "F(x) = x³/3", ar: "F(x) = x³/3" },
            color: "violet",
            dashed: true,
          },
        ],
        note: {
          fr: "La dérivée de F est f. L'aire sous f se lit avec F.",
          ar: "مشتقة F هي f. المساحة تحت f تُحسب بواسطة F.",
        },
      },
    ],
  },
  "math-logarithme-2bac": {
    videos: [
      {
        title: "Fonctions logarithmes — 2ème Bac",
        titleAr: "الدوال اللوغاريتمية — الثانية باك",
        channel: "Rabie Ghazouani",
        youtubeId: "IWUcMDj0XhM",
        lang: "ar",
      },
    ],
    graphs: [
      {
        title: { fr: "Logarithme népérien", ar: "اللوغاريتم النيبيري" },
        x: [0.1, 8],
        y: [-3, 3],
        expressions: [
          {
            fn: "Math.log(x)",
            label: { fr: "ln(x)", ar: "ln(x)" },
            color: "orange",
          },
        ],
        note: {
          fr: "Le domaine est ]0 ; +∞[ et ln(1) = 0.",
          ar: "مجال التعريف هو ]0 ; +∞[ و ln(1) = 0.",
        },
      },
    ],
  },
  "math-trigonometrie-2bac": {
    graphs: [
      {
        title: {
          fr: "Fonctions sinus et cosinus",
          ar: "الدالتان الجيب والجيب التمام",
        },
        x: [-2 * Math.PI, 2 * Math.PI],
        y: [-1.5, 1.5],
        expressions: [
          {
            fn: "Math.sin(x)",
            label: { fr: "sin(x)", ar: "sin(x)" },
            color: "blue",
          },
          {
            fn: "Math.cos(x)",
            label: { fr: "cos(x)", ar: "cos(x)" },
            color: "orange",
          },
        ],
        note: {
          fr: "Période 2π. Déplace et zoome pour lire les valeurs remarquables.",
          ar: "الدورة 2π. حرّك وقرّب لقراءة القيم الاعتيادية.",
        },
      },
    ],
  },
  "math-2bac-probabilites": {
    graphs: [
      {
        title: {
          fr: "Courbe de Gauss (loi normale)",
          ar: "منحنى غوص (القانون الطبيعي)",
        },
        x: [-4, 4],
        y: [0, 0.5],
        expressions: [
          {
            fn: "Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)",
            label: { fr: "densité normale", ar: "الكثافة الطبيعية" },
            color: "green",
          },
        ],
        note: {
          fr: "L'aire totale sous la courbe vaut 1.",
          ar: "المساحة الكلية تحت المنحنى تساوي 1.",
        },
      },
    ],
  },
  "pc-dipole-rc": {
    videos: [
      {
        title: "Dipôle RC — charge du condensateur (partie 1)",
        titleAr: "ثنائي القطب RC — شحن المكثف (الجزء 1)",
        channel: "TOP PHYSIQUE CHIMIE",
        youtubeId: "sOQaDQkAY94",
        lang: "fr",
      },
      {
        title: "Dipôle RC — décharge et équations (partie 2)",
        titleAr: "ثنائي القطب RC — التفريغ والمعادلات (الجزء 2)",
        channel: "TOP PHYSIQUE CHIMIE",
        youtubeId: "1xgsRm7SQI8",
        lang: "fr",
      },
    ],
    graphs: [
      {
        title: {
          fr: "Charge d'un condensateur",
          ar: "شحن مكثف",
        },
        x: [0, 5],
        y: [0, 2.5],
        expressions: [
          {
            fn: "2*(1-Math.exp(-x))",
            label: { fr: "uC(t) = E(1 − e^(−t/τ))", ar: "uC(t) = E(1 − e^(−t/τ))" },
            color: "orange",
          },
        ],
        note: {
          fr: "La constante de temps τ se lit quand uC atteint 63 % de E.",
          ar: "ثابت الزمن τ يُقرأ عندما يبلغ uC نسبة 63% من E.",
        },
      },
    ],
    simulationUrl: phet("circuit-construction-kit-dc"),
  },
  "pc-2bac-electricite-avancee": {
    videos: [
      {
        title: "Circuit RLC — résonance et bande passante",
        titleAr: "دارة RLC — الرنين وعرض النطاق",
        channel: "BacVision Academy",
        youtubeId: "TNDAkeLtQ3I",
        lang: "fr",
      },
    ],
    simulationUrl: phet("circuit-construction-kit-dc"),
  },
  "pc-ondes": {
    videos: [
      {
        title: "Ondes électromagnétiques et modulation d'amplitude",
        titleAr: "الموجات الكهرومغناطيسية وتضمين السعة",
        channel: "BacVision Academy",
        youtubeId: "1T9x_eFNdR8",
        lang: "fr",
      },
      {
        title: "Ondes mécaniques progressives — 2ème Bac",
        titleAr: "الموجات الميكانيكية التقدمية — الثانية باك",
        channel: "Pr. BEN ALLA Abdelali",
        youtubeId: "muMU5CXbghM",
        lang: "fr",
      },
    ],
    graphs: [
      {
        title: { fr: "Ondes sinusoïdales", ar: "موجات جيبية" },
        x: [-6.5, 6.5],
        y: [-2.2, 2.2],
        expressions: [
          {
            fn: "Math.sin(x)",
            label: { fr: "sin(x)", ar: "sin(x)" },
            color: "blue",
          },
          {
            fn: "Math.sin(2*x)",
            label: { fr: "sin(2x)", ar: "sin(2x)" },
            color: "orange",
            dashed: true,
          },
        ],
        note: {
          fr: "Double fréquence = moitié de la longueur d'onde.",
          ar: "ضعف التردد = نصف طول الموجة.",
        },
      },
    ],
    simulationUrl: phet("wave-interference"),
  },
  "pc-acide-base": {
    videos: [
      {
        title: "Réactions acide-base — pH, pKa et prédominance",
        titleAr: "تفاعلات حمض-قاعدة — pH و pKa والسيادة",
        channel: "BacVision Academy",
        youtubeId: "5ifXERHJZhQ",
        lang: "fr",
      },
      {
        title: "Exercice acide-base et constante d'acidité",
        titleAr: "تمرين حمض-قاعدة وثابت الحموضة",
        channel: "Physique-Chimie scolaire free",
        youtubeId: "ByEKvCZAuI8",
        lang: "fr",
      },
    ],
    simulationUrl: phet("acid-base-solutions"),
  },
  "pc-mecanique": {
    videos: [
      {
        title: "Les trois lois de Newton — animation 2ème Bac",
        titleAr: "قوانين نيوتن الثلاثة — الثانية باك",
        channel: "BacVision Academy",
        youtubeId: "Lw6zjxO0oNk",
        lang: "fr",
      },
    ],
    graphs: [
      {
        title: {
          fr: "Chute libre : y(t) = ½gt²",
          ar: "السقوط الحر: y(t) = ½gt²",
        },
        x: [0, 3],
        y: [0, 45],
        expressions: [
          {
            fn: "0.5*9.81*x*x",
            label: { fr: "y(t)", ar: "y(t)" },
            color: "red",
          },
        ],
        note: {
          fr: "Avec g = 9,81 m·s⁻², la hauteur augmente comme t².",
          ar: "مع g = 9,81 m·s⁻²، الارتفاع يزيد مثل t².",
        },
      },
    ],
    simulationUrl: phet("forces-and-motion-basics"),
  },
  "pc-cinematique-2bac": {
    videos: [
      {
        title: "Les trois lois de Newton — physique 2ème Bac",
        titleAr: "قوانين نيوتن الثلاثة — الثانية باك",
        channel: "BacVision Academy",
        youtubeId: "Lw6zjxO0oNk",
        lang: "fr",
      },
    ],
    simulationUrl: phet("forces-and-motion-basics"),
  },
  "pc-force-equilibre": {
    videos: [
      {
        title: "Travail et énergie cinétique — 1ère Bac",
        titleAr: "الشغل والطاقة الحركية — الأولى باك",
        channel: "AdrarPhysic",
        youtubeId: "IZ2iJiCrKhk",
        lang: "fr",
      },
    ],
    simulationUrl: phet("forces-and-motion-basics"),
  },
  "pc-mole": {
    videos: [
      {
        title: "Quantité de matière et mole — 1ère Bac",
        titleAr: "كمية المادة والمول — الأولى باك",
        channel: "1BAC CHIMIE",
        youtubeId: "dLQaMqfnjUg",
        lang: "fr",
      },
    ],
  },
  "pc-oscillateurs-mecaniques-2bac": {
    videos: [
      {
        title: "Ondes mécaniques progressives — 2ème Bac",
        titleAr: "الموجات الميكانيكية التقدمية — الثانية باك",
        channel: "Pr. BEN ALLA Abdelali",
        youtubeId: "muMU5CXbghM",
        lang: "fr",
      },
    ],
    simulationUrl: phet("energy-skate-park"),
  },
  "svt-genetique": {
    videos: [
      {
        title: "Lois statistiques — monohybridisme (2ème Bac)",
        titleAr: "القوانين الإحصائية — أحادية الهجين (الثانية باك)",
        channel: "Prof. Faress",
        youtubeId: "GmgH1iTg96c",
        lang: "fr",
      },
      {
        title: "Transmission de l'information génétique",
        titleAr: "انتقال المعلومة الوراثية",
        channel: "Prof. Faress",
        youtubeId: "MxfASJ96Zls",
        lang: "fr",
      },
      {
        title: "Expression de l'information génétique",
        titleAr: "تعبير المعلومة الوراثية",
        channel: "Prof. Faress",
        youtubeId: "lf6uPeEkpSY",
        lang: "fr",
      },
    ],
    diagram: {
      title: { fr: "Du gène au caractère", ar: "من المورثة إلى الصفة" },
      code: `flowchart TD
  A[ADN] --> B[Transcription]
  B --> C[ARN messager]
  C --> D[Traduction]
  D --> E[Protéine]
  E --> F[Caractère visible]`,
      codeAr: `flowchart TD
  A[الحمض النووي ADN] --> B[النسخ]
  B --> C[ARN رسول]
  C --> D[الترجمة]
  D --> E[بروتين]
  E --> F[صفة ظاهرة]`,
    },
    simulationUrl: phet("gene-expression-essentials"),
  },
  "svt-2bac": {
    videos: [
      {
        title: "ATP et muscle — 2ème Bac",
        titleAr: "ATP والعضلة — الثانية باك",
        channel: "Prof. Faress",
        youtubeId: "6StiW84ervQ",
        lang: "fr",
      },
      {
        title: "Géologie — formation des chaînes de montagnes",
        titleAr: "الجيولوجيا — تشكل السلاسل الجبلية",
        channel: "Pr. AYYOUB LAMSAF",
        youtubeId: "jrOjZt9M7bE",
        lang: "fr",
      },
    ],
    diagram: {
      title: { fr: "Flux d'énergie cellulaire", ar: "تدفق الطاقة الخلوية" },
      code: `flowchart LR
  A[Glucose] --> B[Glycolyse]
  B --> C[Respiration cellulaire]
  C --> D[ATP]
  D --> E[Travail musculaire]`,
      codeAr: `flowchart LR
  A[الغلوكوز] --> B[تحلل الغلوكوز]
  B --> C[التنفس الخلوي]
  C --> D[ATP]
  D --> E[عمل عضلي]`,
    },
  },
  "svt-geologie-interne-2bac": {
    videos: [
      {
        title: "Phénomènes géologiques et tectonique des plaques",
        titleAr: "الظواهر الجيولوجية وتكتونية الصفائح",
        channel: "Pr. AYYOUB LAMSAF",
        youtubeId: "jrOjZt9M7bE",
        lang: "fr",
      },
    ],
    diagram: {
      title: { fr: "Subduction et collision", ar: "الاندساس والتصادم" },
      code: `flowchart LR
  A[Plaque océanique] --> B[Subduction]
  B --> C[Marginal basin]
  C --> D[Collision]
  D --> E[Chaîne de montagnes]`,
      codeAr: `flowchart LR
  A[صفيحة محيطية] --> B[اندساس]
  B --> C[حوض هامشي]
  C --> D[تصادم]
  D --> E[سلسلة جبلية]`,
    },
  },
  "svt-ecologie": {
    videos: [
      {
        title: "Pollution et contrôle des milieux naturels",
        titleAr: "التلوث ومراقبة الوسط الطبيعي",
        channel: "Prof. Faress",
        youtubeId: "o8qlJnxhdpw",
        lang: "fr",
      },
    ],
    diagram: {
      title: { fr: "Écosystème et pollution", ar: "النظام البيئي والتلوث" },
      code: `flowchart TD
  A[Soleil] --> B[Producteurs]
  B --> C[Consommateurs]
  C --> D[Décomposeurs]
  D --> A
  C --> E[Pollution]
  E --> F[Déséquilibre]`,
      codeAr: `flowchart TD
  A[الشمس] --> B[المنتجات]
  B --> C[المستهلكات]
  C --> D[المحللات]
  D --> A
  C --> E[التلوث]
  E --> F[اختلال التوازن]`,
    },
    simulationUrl: phet("natural-selection"),
  },
  "eco-offre-demande-2bac": {
    videos: [
      {
        title: "Le marché : loi de l'offre et de la demande",
        titleAr: "السوق: قانون العرض والطلب",
        channel: "Prof Youssef",
        youtubeId: "Afj_cPDKB7o",
        lang: "fr",
      },
      {
        title: "Économie générale : le marché — 2ème Bac",
        titleAr: "الاقتصاد العام: السوق — الثانية باك",
        channel: "Prof Youssef",
        youtubeId: "Ib0fAYNaYHw",
        lang: "fr",
      },
    ],
    diagram: {
      title: { fr: "Équilibre du marché", ar: "توازن السوق" },
      code: `flowchart LR
  A[Prix] --> B[Offre]
  A --> C[Demande]
  B --> D[Équilibre]
  C --> D
  D --> E[Quantité échangée]`,
      codeAr: `flowchart LR
  A[السعر] --> B[العرض]
  A --> C[الطلب]
  B --> D[التوازن]
  C --> D
  D --> E[الكمية المتداولة]`,
    },
  },
  "eco-2bac-macro": {
    videos: [
      {
        title: "L'inflation — 2ème Bac sciences économiques",
        titleAr: "التضخم — الثانية باك علوم اقتصادية",
        channel: "Prof Youssef",
        youtubeId: "Kulkw-JCXmk",
        lang: "fr",
      },
    ],
    diagram: {
      title: { fr: "Circuit économique", ar: "الدورة الاقتصادية" },
      code: `flowchart LR
  A[Ménages] --> B[Consommation]
  B --> C[Entreprises]
  C --> D[Revenus]
  D --> A
  C --> E[État]
  E --> A`,
      codeAr: `flowchart LR
  A[الأسر] --> B[الاستهلاك]
  B --> C[المقاولات]
  C --> D[المداخيل]
  D --> A
  C --> E[الدولة]
  E --> A`,
    },
  },
  "eco-concepts-1bac": {
    videos: [
      {
        title: "Le marché et la loi de l'offre et de la demande",
        titleAr: "السوق وقانون العرض والطلب",
        channel: "Prof Youssef",
        youtubeId: "Afj_cPDKB7o",
        lang: "fr",
      },
    ],
  },
  "fr-argumentation-2bac": {
    videos: [
      {
        title: "Le texte argumentatif — l'introduction (2ème Bac)",
        titleAr: "النص الحجاجي — المقدمة (الثانية باك)",
        channel: "Prof Youssef Talbi",
        youtubeId: "qOUeymoi_mQ",
        lang: "fr",
      },
    ],
  },
  "fr-figures": {
    videos: [
      {
        title: "Les figures de style — cours et exemples",
        titleAr: "الصور البلاغية — درس وأمثلة",
        channel: "Français Numérique Secondaire",
        youtubeId: "jCBHqgfVm8c",
        lang: "fr",
      },
    ],
  },
  "fr-dissertation": {
    videos: [
      {
        title: "Le texte argumentatif — méthode 2ème Bac",
        titleAr: "النص الحجاجي — المنهجية الثانية باك",
        channel: "Prof Youssef Talbi",
        youtubeId: "qOUeymoi_mQ",
        lang: "fr",
      },
    ],
  },
  "fr-baclibre-oeuvres": {
    videos: [
      {
        title: "La Boîte à merveilles — l'histoire complète",
        titleAr: "علبة العجائب — القصة كاملة",
        channel: "Prof Basma",
        youtubeId: "OXHjRl9tWpc",
        lang: "fr",
      },
    ],
  },
  "philo-1bac-personne": {
    videos: [
      {
        title: "مفهوم الشخص — خلاصة مركزة",
        titleAr: "مفهوم الشخص — خلاصة مركزة",
        channel: "COSMOPOLIS Academy",
        youtubeId: "WqpzKzS5rb0",
        lang: "ar",
      },
    ],
    diagram: {
      title: { fr: "Les dimensions de la personne", ar: "أبعاد الشخص" },
      code: `flowchart TD
  A[Personne] --> B[Corps]
  A --> C[Conscience]
  A --> D[Liberté]
  A --> E[Vie sociale]`,
      codeAr: `flowchart TD
  A[الشخص] --> B[الجسد]
  A --> C[الوعي]
  A --> D[الحرية]
  A --> E[الحياة الاجتماعية]`,
    },
  },
  "philo-2bac-histoire": {
    videos: [
      {
        title: "مفهوم التاريخ — دور الإنسان في التاريخ",
        titleAr: "مفهوم التاريخ — دور الإنسان في التاريخ",
        channel: "COSMOPOLIS Academy",
        youtubeId: "NPp4CkV15uI",
        lang: "ar",
      },
    ],
    diagram: {
      title: { fr: "Histoire et acteur humain", ar: "التاريخ والفاعل الإنساني" },
      code: `flowchart LR
  A[Passé] --> B[Événements]
  B --> C[Mémoire]
  C --> D[Interprétation]
  D --> E[Présent]`,
      codeAr: `flowchart LR
  A[الماضي] --> B[الأحداث]
  B --> C[الذاكرة]
  C --> D[التأويل]
  D --> E[الحاضر]`,
    },
  },
  "philo-2bac-verite": {
    videos: [
      {
        title: "Qu'est-ce que la vérité ? — cours de philosophie",
        titleAr: "ما هي الحقيقة؟ — درس فلسفة",
        channel: "Cours de Philosophie",
        youtubeId: "zbw6KRKUMCw",
        lang: "fr",
      },
    ],
    diagram: {
      title: { fr: "Les théories de la vérité", ar: "نظريات الحقيقة" },
      code: `flowchart TD
  A[Vérité] --> B[Correspondance]
  A --> C[Cohérence]
  A --> D[Pragmatisme]`,
      codeAr: `flowchart TD
  A[الحقيقة] --> B[المطابقة]
  A --> C[الاتساق]
  A --> D[الذرائعية]`,
    },
  },
  "histgeo-lesson-1": {
    videos: [
      {
        title: "التحولات الاقتصادية والمالية والاجتماعية والفكرية في القرن 19م",
        channel: "Kezakoo",
        youtubeId: "VZZZqk7k3bQ",
        lang: "ar",
      },
    ],
  },
  "histgeo-lesson-2": {
    videos: [
      {
        title: "التنافس الإمبريالي واندلاع الحرب العالمية الأولى",
        channel: "Driss DOTCOM",
        youtubeId: "ixYgr68dJpc",
        lang: "ar",
      },
    ],
  },
  "histgeo-lesson-4": {
    videos: [
      {
        title: "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
        channel: "الاجتماعيات ببساطة",
        youtubeId: "A7PFIJ1xKJU",
        lang: "ar",
      },
    ],
  },
  "histgeo-1bac-monde": {
    videos: [
      {
        title: "أوروبا من نهاية الحرب العالمية الأولى إلى أزمة 1929",
        channel: "الاجتماعيات ببساطة",
        youtubeId: "ozIJz48vjFo",
        lang: "ar",
      },
    ],
  },
  "histgeo-lesson-5": {
    videos: [
      {
        title: "نظام الحماية بالمغرب والاستغلال الاستعماري",
        channel: "الاجتماعيات ببساطة",
        youtubeId: "2P0bAHk4ijs",
        lang: "ar",
      },
    ],
  },
  "histgeo-lesson-6": {
    videos: [
      {
        title: "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
        channel: "Rabii Hajoui",
        youtubeId: "MqtUdqPS1nA",
        lang: "ar",
      },
    ],
  },
  "histgeo-lesson-7": {
    videos: [
      {
        title: "مفهوم التنمية: تعدد المقاربات والتقسيمات الكبرى للعالم — الأولى باك",
        titleAr: "مفهوم التنمية: تعدد المقاربات والتقسيمات الكبرى للعالم — الأولى باك",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "7jYBWrsM5JY",
        lang: "ar",
      },
      {
        title: "المجال المغربي: الموارد الطبيعية والبشرية — جغرافيا الأولى باك",
        titleAr: "المجال المغربي: الموارد الطبيعية والبشرية — جغرافيا الأولى باك",
        channel: "Driss DOTCOM",
        youtubeId: "ohmAmM27Im0",
        lang: "ar",
      },
    ],
  },
  "histgeo-lesson-8": {
    videos: [
      {
        title: "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
        channel: "Sohaib Lmouleh",
        youtubeId: "m2tBDkTQ2Z4",
        lang: "ar",
      },
    ],
  },
  "histgeo-lesson-9": {
    videos: [
      {
        title: "العالم العربي — ظاهرة التصحر",
        channel: "Madrassa",
        youtubeId: "wGkLznaeI9U",
        lang: "ar",
      },
    ],
  },
  "histgeo-1bac-maroc-geo": {
    videos: [
      {
        title: "المجال المغربي — الموارد الطبيعية والبشرية",
        channel: "Driss DOTCOM",
        youtubeId: "ohmAmM27Im0",
        lang: "ar",
      },
    ],
  },
  "fr-argumentatif-1bac": {
    videos: [
      {
        title: "Le texte argumentatif : l'introduction",
        channel: "Prof Youssef Talbi",
        youtubeId: "qOUeymoi_mQ",
        lang: "fr",
      },
    ],
  },
  "math-suites-1bac": {
    videos: [
      {
        title: "Les suites numériques 1bac — Cours détaillé avec exercices",
        channel: "Prof Abdel1",
        youtubeId: "b9F_qjzyiv0",
        lang: "fr",
      },
    ],
  },
  "math-trigo": {
    videos: [
      {
        title: "Calcul trigonométrique : exercice corrigé",
        channel: "Beztam Maths",
        youtubeId: "I7NGIQJwmfQ",
        lang: "fr",
      },
    ],
  },
  "math-statistiques": {
    videos: [
      {
        title: "Statistiques : 1BAC شرح بالدارجة",
        channel: "Prof Youssef",
        youtubeId: "si9Kl_gxG_M",
        lang: "fr",
      },
    ],
  },
  "math-cc-logique": {
    videos: [
      {
        title: "La logique mathématique — الشرح الكامل",
        channel: "Rabie Ghazouani",
        youtubeId: "6Rd3CL7bcto",
        lang: "fr",
      },
    ],
  },
  "math-cc-fonctions": {
    videos: [
      {
        title: "Généralités sur les fonctions — Partie 1",
        channel: "u math",
        youtubeId: "tIuFUY2n_bg",
        lang: "fr",
      },
    ],
  },
  "math-cc-barycentre": {
    videos: [
      {
        title: "Le barycentre dans le plan — Cours complet",
        channel: "Driss DOTCOM",
        youtubeId: "Ufyo1VUg6AE",
        lang: "fr",
      },
    ],
  },
  "math-cc-limites-derivation": {
    videos: [
      {
        title: "La dérivation — Résumé complet",
        channel: "Driss DOTCOM",
        youtubeId: "xl5rJEBUSrc",
        lang: "fr",
      },
    ],
  },
  "math-cc-denombrement": {
    videos: [
      {
        title: "Le dénombrement — Math de 1BAC SM",
        channel: "biadmostafa",
        youtubeId: "yODTn0TfAak",
        lang: "fr",
      },
    ],
  },
  "pc-cc-rotation-travail": {
    videos: [
      {
        title: "Mouvement de rotation autour d'un axe fixe — Cours complet",
        channel: "chargui physique",
        youtubeId: "rHamwtm_S64",
        lang: "fr",
      },
    ],
  },
  "pc-cc-energie": {
    videos: [
      {
        title: "Énergie mécanique, cinétique et potentielle — Exercices corrigés",
        channel: "Bac-tv Maroc",
        youtubeId: "NjfGPoKDucM",
        lang: "fr",
      },
    ],
  },
  "pc-cc-solutions": {
    videos: [
      {
        title: "La concentration et les solutions électrolytiques — Partie 1",
        channel: "Prof Ridouan",
        youtubeId: "VvyMoVCF6oM",
        lang: "fr",
      },
    ],
  },
  "pc-cc-reactions": {
    videos: [
      {
        title: "Réactions acido-basiques — Cours complet + exercices corrigés",
        channel: "Prof mouhibi",
        youtubeId: "5KZDbzf_l9E",
        lang: "fr",
      },
    ],
  },
  "pc-cc-organique": {
    videos: [
      {
        title: "La chimie organique — Cours complet + applications",
        channel: "Prof Mouhibi",
        youtubeId: "Aob3B8l7SJI",
        lang: "fr",
      },
    ],
  },
  "svt-cc-geologie-externe": {
    videos: [
      {
        title: "La carte paléogéographique — Cours complet",
        channel: "Ouissamsvt",
        youtubeId: "7_fx_VJ8RIE",
        lang: "fr",
      },
    ],
  },
  "svt-cc-matiere-organique": {
    videos: [
      {
        title: "Production de la matière organique — Unité 2",
        channel: "Pr AYYOUB LAMSAF",
        youtubeId: "huUAB7-tRoc",
        lang: "fr",
      },
    ],
  },
  "svt-cellule": {
    videos: [
      {
        title: "Les organites de la cellule et leurs fonctions",
        channel: "Mme. Science",
        youtubeId: "LBLdKedFeWE",
        lang: "fr",
      },
    ],
  },
  "svt-reproduction": {
    videos: [
      {
        title: "نقل الخبر الوراثي عبر التوالد الجنسي — الانقسام الاختزالي والإخصاب",
        channel: "LyceeNajah",
        youtubeId: "3_EKuGt9pU4",
        lang: "ar",
      },
    ],
  },
  "eco-1bac-generale": {
    videos: [
      {
        title: "Économie générale : l'activité économique et les agents économiques",
        channel: "Licence Facile",
        youtubeId: "dkyvZlzma20",
        lang: "fr",
      },
    ],
  },
  "gestion-1bac-comptabilite": {
    videos: [
      {
        title: "Comptabilité 1BAC : le bilan — Séance 1",
        channel: "AlloSchool Maroc",
        youtubeId: "QALut_PmEUY",
        lang: "fr",
      },
    ],
  },
  "math-fonctions-logarithmiques": {
    videos: [
      {
        title: "Fonctions logarithmes et exponentielles — Cours, méthodes et exercices",
        channel: "محبي الرياضيات",
        youtubeId: "twRTnj8f_jw",
        lang: "fr",
      },
    ],
  },
  "math-calcul-integral": {
    videos: [
      {
        title: "Maîtriser le calcul intégral — Exercices corrigés",
        channel: "Infomathpc",
        youtubeId: "pVqnepkI6Ao",
        lang: "fr",
      },
    ],
  },
  "math-equations-differentielles-2bac": {
    videos: [
      {
        title: "Équations différentielles 2BAC — Résumé avec exercices",
        channel: "Chadyyy",
        youtubeId: "QkN6hF-EdBc",
        lang: "fr",
      },
    ],
  },
  "math-complexes": {
    videos: [
      {
        title: "Nombres complexes — Résumé de cours",
        channel: "Math & Phys",
        youtubeId: "0JChohwl0FA",
        lang: "fr",
      },
    ],
  },
  "math-probabilites": {
    videos: [
      {
        title: "Probabilités 2BAC — Exercice corrigé examen national",
        channel: "Timath",
        youtubeId: "iiGe1M9_tr0",
        lang: "fr",
      },
    ],
  },
  "sm-structures-algebriques": {
    videos: [
      {
        title: "Structures algébriques — Groupes, anneaux et corps",
        channel: "Math & Phys",
        youtubeId: "xSYuuxsBf4c",
        lang: "fr",
      },
    ],
  },
  "sm-arithmetique-z": {
    videos: [
      {
        title: "Arithmétique dans Z — PGCD",
        channel: "Math & Phys",
        youtubeId: "kHyLLo4GOXY",
        lang: "fr",
      },
    ],
  },
  "sm-espaces-vectoriels": {
    videos: [
      {
        title: "Espaces vectoriels — Cours",
        channel: "Math & Phys",
        youtubeId: "g8sug8_fMgU",
        lang: "fr",
      },
    ],
  },
  "sm-probabilites-avance": {
    videos: [
      {
        title: "Probabilités — Variables aléatoires",
        channel: "Math & Phys",
        youtubeId: "MR2jDlPZO7M",
        lang: "fr",
      },
    ],
  },
  "pc-radioactivite": {
    videos: [
      {
        title: "Décroissance radioactive — Cours complet",
        channel: "Noureddine Physique",
        youtubeId: "Y4E8hmh5lJ8",
        lang: "fr",
      },
    ],
  },
  "pc-noyaux-energie-2bac": {
    videos: [
      {
        title: "Noyaux : masse et énergie",
        channel: "Noureddine Physique",
        youtubeId: "F3zMlBg7xDg",
        lang: "fr",
      },
    ],
  },
  "pc-dipole-rl": {
    videos: [
      {
        title: "Dipôle RL — Examen national corrigé",
        channel: "Math & Phys",
        youtubeId: "Am_DuIde6Y4",
        lang: "fr",
      },
    ],
  },
  "pc-oscillations-libres-dans-un-circuit-rlc-serie": {
    videos: [
      {
        title: "Oscillations libres dans un circuit RLC série — Exercice complet corrigé",
        channel: "pr. Mohamed Fathi",
        youtubeId: "G-9eJgHzCAU",
        lang: "fr",
      },
    ],
  },
  "pc-2bac-mecanique": {
    videos: [
      {
        title: "Mécanique 2BAC — Exercice complet + correction",
        channel: "Noureddine Physique",
        youtubeId: "Pe0Pdf1cbwQ",
        lang: "fr",
      },
    ],
  },
  "pc-cinetique-chimique-et-suivi-temporel": {
    videos: [
      {
        title: "Suivi temporel par conductance — Vitesse volumique",
        channel: "Noureddine Physique",
        youtubeId: "p9xWoJl0pp0",
        lang: "fr",
      },
    ],
  },
  "pc-equilibre-chimique-et-reactions-acido-basiques": {
    videos: [
      {
        title: "État d'équilibre d'un système chimique — Cours + astuces",
        channel: "Marwane Chargui",
        youtubeId: "yOEjjJpPGLQ",
        lang: "fr",
      },
    ],
  },
  "pc-piles-et-electrolyse": {
    videos: [
      {
        title: "Les piles — Cours complet",
        channel: "Noureddine Physique",
        youtubeId: "rfAeGeMYhQc",
        lang: "fr",
      },
    ],
  },
  "pc-chimie-organique-2bac": {
    videos: [
      {
        title: "Réactions d'estérification et d'hydrolyse — Exercice complet",
        channel: "Prof Ayoub PC",
        youtubeId: "VONKTsvY81Y",
        lang: "fr",
      },
    ],
  },
  "pc-modulation-amplitude": {
    videos: [
      {
        title: "La modulation d'amplitude — Démodulation",
        channel: "Noureddine Physique",
        youtubeId: "2u5sGb7IE88",
        lang: "fr",
      },
    ],
  },
  "pc-chute-frottements-champs": {
    videos: [
      {
        title: "Chute verticale avec frottement — Exercice corrigé",
        channel: "Prof Ayoub PC",
        youtubeId: "G8goS6Nw4Vo",
        lang: "fr",
      },
    ],
  },
  "svt-utilisation-matieres-2bac": {
    videos: [
      {
        title: "Consommation de la matière organique et flux d'énergie",
        channel: "SVT Mousstaid",
        youtubeId: "GHqTV8wXvp8",
        lang: "fr",
      },
    ],
  },
  "svt-nature-et-expression-de-l-information-genetique": {
    videos: [
      {
        title: "L'expression de l'information génétique — Résumé",
        channel: "SVT Mousstaid",
        youtubeId: "1lF9NJ_xAU0",
        lang: "fr",
      },
    ],
  },
  "svt-transmission-de-l-information-genetique-et-genie-genetique": {
    videos: [
      {
        title: "Transmission de l'information génétique — Méiose et brassage",
        channel: "Prof Faress",
        youtubeId: "MHVZb45eLRs",
        lang: "fr",
      },
    ],
  },
  "svt-genetique-pop": {
    videos: [
      {
        title: "Résumé de la génétique des populations",
        channel: "SVT Mousstaid",
        youtubeId: "bylquw6Njfc",
        lang: "fr",
      },
    ],
  },
  "svt-immunologie": {
    videos: [
      {
        title: "Immunologie — Réponse non spécifique et spécifique",
        channel: "Prof Faress",
        youtubeId: "zacsHwhC2RQ",
        lang: "fr",
      },
    ],
  },
  "svt-phenomenes-geologiques-internes": {
    videos: [
      {
        title: "Géologie interne — Subduction, obduction, collision",
        channel: "Prof Faress",
        youtubeId: "p2HNqrKvaD4",
        lang: "fr",
      },
    ],
  },
  "svt-pollution-matieres-radioactives": {
    videos: [
      {
        title: "Pollution, matières radioactives et contrôle qualité",
        channel: "Prof Faress",
        youtubeId: "KIeFlDnZZcE",
        lang: "fr",
      },
    ],
  },
  "philo-intro": {
    videos: [
      {
        title: "نشأة الفلسفة",
        channel: "عمر الشمة",
        youtubeId: "4PpxA4F-1hQ",
        lang: "ar",
      },
    ],
  },
  "philo-2bac-theorie-experience": {
    videos: [
      {
        title: "النظریة والتجربة — معايير علمية النظريات",
        channel: "دروس - Doroos",
        youtubeId: "LHZ0UoMpeIA",
        lang: "ar",
      },
    ],
  },
  "philo-lesson-4": {
    videos: [
      {
        title: "مفهوم الحقيقة",
        channel: "دروس - Doroos",
        youtubeId: "c9PE4zeCEtI",
        lang: "ar",
      },
    ],
  },
  "philo-lesson-5": {
    videos: [
      {
        title: "مفهوم الدولة",
        channel: "Dicarta Marwa",
        youtubeId: "-iN5B8iZjjw",
        lang: "ar",
      },
    ],
  },
  "philo-2bac-droit-justice": {
    videos: [
      {
        title: "مفهوم الحق والعدالة",
        channel: "prof : Tammar",
        youtubeId: "sL3FoIaEXUU",
        lang: "ar",
      },
    ],
  },
  "philo-lesson-7": {
    videos: [
      {
        title: "مراجعة شاملة لمجزوءة الأخلاق — الواجب، الحرية، السعادة",
        channel: "فيلوصوفيا النجاح",
        youtubeId: "5xFkVPbJo28",
        lang: "ar",
      },
    ],
  },
  "philo-lesson-8": {
    videos: [
      {
        title: "مفهوم الحرية",
        channel: "عبد العزيز اشهبون",
        youtubeId: "MHSRGuRSE6M",
        lang: "ar",
      },
    ],
  },
  "lsh-philo-olum-insaniyya": {
    videos: [
      {
        title: "العلمية في العلوم الإنسانية — الحصة 1",
        channel: "bacfacile",
        youtubeId: "owLWIyaJjX4",
        lang: "ar",
      },
    ],
  },
  "lsh-philo-ilm-ijtimai": {
    videos: [
      {
        title: "إميل دوركايم — موضعة الظاهرة الإنسانية والتفسير والفهم",
        channel: "Bac Libre Ma",
        youtubeId: "_WgeDCO5its",
        lang: "ar",
      },
    ],
  },
  "en-2bac-unit1-youth": {
    videos: [
      {
        title: "Unit 1 review: Gifts of Youth",
        channel: "Learn English & French مع مونية",
        youtubeId: "dLtG2eupApc",
        lang: "en",
      },
    ],
  },
  "en-2bac-unit2-humour": {
    videos: [
      {
        title: "Unit 2: Humour",
        channel: "English with Rimo",
        youtubeId: "HVZsCXbwXok",
        lang: "en",
      },
    ],
  },
  "en-2bac-unit3-education": {
    videos: [
      {
        title: "Unit 3 review: Education",
        channel: "Learn English & French مع مونية",
        youtubeId: "EWj3PbbU2wU",
        lang: "en",
      },
    ],
  },
  "en-2bac-unit4-sustainable": {
    videos: [
      {
        title: "Future simple and future perfect",
        channel: "English With Simo",
        youtubeId: "4wtQ4sjDcs8",
        lang: "en",
      },
    ],
  },
  "en-2bac-unit5-women": {
    videos: [
      {
        title: "Unit 5: Women — Grammar and writing",
        channel: "English With SAYAR",
        youtubeId: "gxTgu1lmjnk",
        lang: "en",
      },
    ],
  },
  "en-2bac-unit6-culture": {
    videos: [
      {
        title: "Phrasal verbs — Complete lesson",
        channel: "English With Simo",
        youtubeId: "O90j9KN4LIM",
        lang: "en",
      },
    ],
  },
  "en-2bac-unit7-citizenship": {
    videos: [
      {
        title: "Asking for and giving advice",
        channel: "الأكاديمية الجهوية للتربية والتكوين",
        youtubeId: "UOjfhip1FbI",
        lang: "en",
      },
    ],
  },
  "en-2bac-unit8-organizations": {
    videos: [
      {
        title: "Unit 8 vocabulary: International organizations",
        channel: "Learn English & French مع مونية",
        youtubeId: "EbCQQZmUR0g",
        lang: "en",
      },
    ],
  },
  "en-2bac-unit9-science": {
    videos: [
      {
        title: "Unit 9 vocabulary: Science and technology",
        channel: "استاذي UStudy",
        youtubeId: "A_dE_NLmT78",
        lang: "en",
      },
    ],
  },
  "en-2bac-unit10-braindrain": {
    videos: [
      {
        title: "Unit 10: Brain Drain — Review",
        channel: "Sara English",
        youtubeId: "MF4skBEr4hI",
        lang: "en",
      },
    ],
  },
  "fr-uvre-1-candide-voltaire": {
    videos: [
      {
        title: "Candide ou l'optimisme — Résumé des chapitres 1 à 4",
        channel: "TOP FRANÇAIS",
        youtubeId: "lQhMlJLdTig",
        lang: "fr",
      },
    ],
  },
  "fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux": {
    videos: [
      {
        title: "شرح رواية: Il était une fois un vieux couple heureux",
        channel: "Ali LAGHLALI",
        youtubeId: "y4_FN88H9ZU",
        lang: "ar",
      },
    ],
  },
  "fr-uvre-3-le-pere-goriot-balzac": {
    videos: [
      {
        title: "شرح رواية: Le Père Goriot",
        channel: "Ali LAGHLALI",
        youtubeId: "AO5k2LyGiU8",
        lang: "ar",
      },
    ],
  },
  "fr-langue-grammaire-temps-et-discours": {
    videos: [
      {
        title: "Le discours direct et le discours indirect",
        channel: "Prof Ouss",
        youtubeId: "thygKK4Nbbw",
        lang: "fr",
      },
    ],
  },
  "fr-argumentatif": {
    videos: [
      {
        title: "Le texte argumentatif — النص الحجاجي",
        channel: "Prof Ouss",
        youtubeId: "1OfSTL12ktM",
        lang: "fr",
      },
    ],
  },
  "lsh-adab-ihya-namudaj": {
    videos: [
      {
        title: "إحياء النموذج — شرح الدرس والمنهجية",
        channel: "الأستاذ ياسين بوشفرة",
        youtubeId: "gnLlTcqTAq0",
        lang: "ar",
      },
    ],
  },
  "lsh-adab-sual-dhat-taksir": {
    videos: [
      {
        title: "إحياء النموذج، سؤال الذات، تكسير البنية، تجديد الرؤيا",
        channel: "prof tarik el kaghat",
        youtubeId: "lmbKzr8L-Fg",
        lang: "ar",
      },
    ],
  },
  "lsh-adab-qissa-masrah-manhaj": {
    videos: [
      {
        title: "المسرحية بكل بساطة: تعريفها وعناصرها وعوامل ظهورها وروادها",
        channel: "عالم اللغة العربية",
        youtubeId: "hZbEf-9sVrQ",
        lang: "ar",
      },
    ],
  },
  "lsh-adab-muallafat": {
    videos: [
      {
        title: "أجي تفهم ظاهرة الشعر الحديث",
        channel: "الأستاذ ياسين بوشفرة",
        youtubeId: "hNMIUg4B7tk",
        lang: "ar",
      },
    ],
  },
  "lsh-hg-ola-harb": {
    videos: [
      {
        title: "العالم غداة الحرب العظمى",
        channel: "Driss DOTCOM",
        youtubeId: "NbftBKF5wwU",
        lang: "ar",
      },
    ],
  },
  "lsh-hg-harba-barda-tasfiyya": {
    videos: [
      {
        title: "الحرب العالمية الثانية 1939-1945: الأسباب والمراحل والنتائج",
        channel: "الاجتماعيات ببساطة",
        youtubeId: "Nr8hjcdckL4",
        lang: "ar",
      },
    ],
  },
  "lsh-hg-awlama-takattulat": {
    videos: [
      {
        title: "العولمة: المفهوم والآليات والفاعلون",
        channel: "Driss DOTCOM",
        youtubeId: "WmmuV9CMvZc",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-yassine-1": {
    videos: [
      {
        title: "المقطع الأول من سورة يس — الآية 1 إلى الآية 11",
        channel: "الحسين بيهي",
        youtubeId: "meONbsuKttU",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-yassine-2": {
    videos: [
      {
        title: "الشطر الثاني من سورة يس",
        channel: "الحسين بيهي",
        youtubeId: "b8rtPUpPkxY",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-yassine-3": {
    videos: [
      {
        title: "الشطر الثالث من سورة يس",
        channel: "الحسين بيهي",
        youtubeId: "c73o5GxLGFo",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-yassine-4": {
    videos: [
      {
        title: "الشطر الرابع من سورة يس",
        channel: "الحسين بيهي",
        youtubeId: "pw9qjoD8ajQ",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-yassine-5": {
    videos: [
      {
        title: "الشطر الخامس من سورة يس",
        channel: "الحسين بيهي",
        youtubeId: "1mt4NRtQ6zk",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-yassine-6": {
    videos: [
      {
        title: "الشطر السادس من سورة يس",
        channel: "الحسين بيهي",
        youtubeId: "Vu7UFF9Je8w",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-aqida-tawhid": {
    videos: [
      {
        title: "التوحيد والحرية",
        channel: "تعليم وتزكية",
        youtubeId: "FdVH3NZt1mY",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-aqida-ilhad": {
    videos: [
      {
        title: "الإلحاد بين الوهم والحقيقة",
        channel: "الأستاذ عبد الله كميدي",
        youtubeId: "1zQ8_eA4IuI",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-aqida-nazar": {
    videos: [
      {
        title: "النظر والتفكر سبيل العلم والإيمان",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "IaXvd2SU2co",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-aqida-quran": {
    videos: [
      {
        title: "القرآن الكريم منهج حياة",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "1GqsQObAFYs",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-istijaba-maqasid": {
    videos: [
      {
        title: "مدخل الاستجابة: مقاصد الشريعة الإسلامية",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "BVErPyHXBJQ",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-istijaba-ijtihad": {
    videos: [
      {
        title: "مدخل الاستجابة: الاجتهاد والتجديد",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "WLtRqYjN9l4",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-istijaba-nass": {
    videos: [
      {
        title: "ضوابط فهم النص الشرعي: القرآن والسنة",
        channel: "الكتاب والثقافة الإنسانية",
        youtubeId: "zlcPVTaBox8",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-istijaba-khasais": {
    videos: [
      {
        title: "مدخل الاستجابة: الخصائص العامة للشريعة الإسلامية",
        channel: "الحسين بيهي",
        youtubeId: "E3seibvHdcw",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-iqtida-ikmal": {
    videos: [
      {
        title: "إكمال الدين ووفاة الرسول",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "f6k3uMJzPwA",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-iqtida-kamal": {
    videos: [
      {
        title: "الرسول نموذج الكمال البشري",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "27pjpOxg7UU",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-iqtida-ali": {
    videos: [
      {
        title: "نماذج للتأسي: علي بن أبي طالب",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "kAqzaYBKCmA",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-iqtida-wajib": {
    videos: [
      {
        title: "واجبنا نحو الرسول",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "ysR0IhAkod8",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-qist-allah": {
    videos: [
      {
        title: "مدخل القسط: حق الله — الاعتزاز بالإسلام",
        channel: "الحسين بيهي",
        youtubeId: "id4-3s9pzZA",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-qist-nafs": {
    videos: [
      {
        title: "مدخل القسط: حق النفس — التوسط والاعتدال",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "iY5wrvjZrYM",
        lang: "ar",
      },
    ],
  },
  "islamique-lesson-22": {
    videos: [
      {
        title: "مدخل القسط: حق البيئة — إن الله جميل يحب الجمال",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "6dJxFfDIVsE",
        lang: "ar",
      },
    ],
  },
  "islamique-2bac-hikma-rahma": {
    videos: [
      {
        title: "مدخل الحكمة: الرحمة والرفق",
        channel: "الأستاذ أحمد نادي",
        youtubeId: "t8tUlk1FQl4",
        lang: "ar",
      },
    ],
  },
  "traduction-math-pc-svt": {
    videos: [
      {
        title: "مصطلحات علمية خاصة بمادة الفيزياء لمادة الترجمة",
        channel: "Math et Info",
        youtubeId: "XW1ZzC7pq7c",
        lang: "ar",
      },
    ],
  },
  "traduction-lesson-2": {
    videos: [
      {
        title: "الترجمة: ترجمة أدوات الربط المنطقية",
        channel: "Edu BAC",
        youtubeId: "j4F6NjWP0vk",
        lang: "ar",
      },
    ],
  },
  "traduction-lesson-3": {
    videos: [
      {
        title: "كيفية التعامل مع امتحان مادة الترجمة لباك حر",
        channel: "S.R.I.M.Y SCHOOL",
        youtubeId: "VogBqcLQtOs",
        lang: "ar",
      },
    ],
  },
  "eco-agregats-comptabilite-nationale": {
    videos: [
      {
        title: "Les agrégats de la comptabilité nationale",
        channel: "Ecobac",
        youtubeId: "7S0oiTbcyWU",
        lang: "fr",
      },
    ],
  },
  "eco-regulation-marche": {
    videos: [
      {
        title: "Le marché — Cours (Partie 1)",
        channel: "AlloSchool Maroc",
        youtubeId: "0iLKbL0l75U",
        lang: "fr",
      },
    ],
  },
  "eco-politique-budgetaire": {
    videos: [
      {
        title: "Politique budgétaire (Partie 1)",
        channel: "Café éco",
        youtubeId: "o1D18off3Cg",
        lang: "fr",
      },
    ],
  },
  "gestion-amortissements-provisions": {
    videos: [
      {
        title: "Comptabilité bac Maroc — Cours complet",
        channel: "Hamdis",
        youtubeId: "Cz81Y2R72hM",
        lang: "fr",
      },
    ],
  },
  "gestion-regularisation-analyse-financiere": {
    videos: [
      {
        title: "Comptabilité bac Maroc — Cours complet",
        channel: "Hamdis",
        youtubeId: "Cz81Y2R72hM",
        lang: "fr",
      },
    ],
  },
  "eoae-strategie-ressources-humaines": {
    videos: [
      {
        title: "Résumé : gestion des ressources humaines (GRH)",
        channel: "Licence Facile",
        youtubeId: "evPSoSCvpYU",
        lang: "fr",
      },
    ],
  },
  "si-analyse-fonctionnelle": {
    videos: [
      {
        title: "Analyse fonctionnelle 2BAC SM-B : FAST et SADT",
        titleAr: "التحليل الوظيفي الثانية باك علوم رياضية: FAST و SADT",
        channel: "math-aero",
        youtubeId: "9_FmkF5sYFs",
        lang: "fr",
      },
    ],
  },
  "si-chaine-energie": {
    videos: [
      {
        title: "Fonction alimenter — Chaîne d'énergie SM-B",
        channel: "Sciences de l'ingénieur",
        youtubeId: "qN-nC9kndPg",
        lang: "fr",
      },
    ],
  },
  "si-chaine-information": {
    videos: [
      {
        title: "Acquérir l'information — Les capteurs",
        channel: "Sciences de l'Ingénieur",
        youtubeId: "CJd5V1gNT08",
        lang: "fr",
      },
    ],
  },
  "eco-monnaie-politique-monetaire": {
    videos: [
      {
        title: "Économie générale 2BAC : les politiques économiques budgétaire et monétaire",
        titleAr: "الاقتصاد العام الثانية باك: السياستان الاقتصادية والنقدية",
        channel: "Prof Youssef",
        youtubeId: "vRIE-evFT_M",
        lang: "fr",
      },
    ],
  },
  "eco-commerce-exterieur-developpement": {
    videos: [
      {
        title: "Les échanges extérieurs : mesures et analyse 2BAC",
        titleAr: "التبادل الخارجي: القياس والتحليل الثانية باك",
        channel: "Plaisir de l'économie",
        youtubeId: "PHvk0K9oQQY",
        lang: "fr",
      },
    ],
  },
  "math-cc-barycentre-scalaire": {
    videos: [
      {
        title: "Le barycentre dans le plan — Cours complet 1 Bac",
        titleAr: "مركز الثقل في المستوى — درس كامل الأولى باك",
        channel: "Driss DOTCOM",
        youtubeId: "Ufyo1VUg6AE",
        lang: "fr",
      },
    ],
  },
  "fr-1bac-boite-a-merveilles": {
    videos: [
      {
        title: "La Boîte à Merveilles — Chapitre 2 : questions corrigées",
        titleAr: "علبة العجائب — الفصل الثاني: أسئلة مصححة",
        channel: "Youssef Fares يوسف فارس",
        youtubeId: "DdKONF2Mw5U",
        lang: "fr",
      },
      {
        title: "La Boîte à Merveilles — Le bain maure : examen régional corrigé",
        titleAr: "علبة العجائب — الحمام: امتحان جهوي مصحح",
        channel: "MAÎTRE MOHSSINE",
        youtubeId: "HlzzopqNjKU",
        lang: "fr",
      },
    ],
  },
  "fr-1bac-antigone": {
    videos: [
      {
        title: "Antigone — Questions et réponses 1ère Bac",
        titleAr: "أنتيغون — أسئلة وأجوبة الأولى باك",
        channel: "Driss DOTCOM",
        youtubeId: "IBMYlenFJ4o",
        lang: "fr",
      },
      {
        title: "Antigone — Scènes 16 à 18 : examen régional corrigé",
        titleAr: "أنتيغون — المشاهد 16 إلى 18: امتحان جهوي مصحح",
        channel: "قناة التفوق بامتياز",
        youtubeId: "dSkVrGyVU78",
        lang: "fr",
      },
    ],
  },
  "fr-1bac-dernier-jour": {
    videos: [
      {
        title: "Le Dernier Jour d'un Condamné — Questions et réponses",
        titleAr: "آخر يوم لمحكوم عليه بالإعدام — أسئلة وأجوبة",
        channel: "Driss DOTCOM",
        youtubeId: "pKInZ7pcknE",
        lang: "fr",
      },
      {
        title: "Le Dernier Jour d'un Condamné — examen régional corrigé",
        titleAr: "آخر يوم لمحكوم عليه بالإعدام — امتحان جهوي مصحح",
        channel: "Prof Hamid",
        youtubeId: "XYFCM0l4O4s",
        lang: "fr",
      },
    ],
  },
  "fr-1bac-langue": {
    videos: [
      {
        title: "Les figures de style — cours et exercice",
        titleAr: "الصور البلاغية — درس وتمرين",
        channel: "MAÎTRE MOHSSINE",
        youtubeId: "4MH3A9ky_i0",
        lang: "fr",
      },
      {
        title: "Discours direct et indirect — exercices corrigés",
        titleAr: "الخطاب المباشر وغير المباشر — تمارين مصححة",
        channel: "Prof Mouhcine",
        youtubeId: "iUxx2BxoFoI",
        lang: "fr",
      },
      {
        title: "La focalisation (point de vue) — exercices d'application",
        titleAr: "وجهة النظر السردية — تمارين تطبيقية",
        channel: "khadija Aamaliche",
        youtubeId: "Vr752I5G0Vk",
        lang: "fr",
      },
    ],
  },
  "islamique-1bac-yassine": {
    videos: [
      {
        title: "سورة يوسف: تصحيح تمارين مع منهجية الأجوبة",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "uReuYdhgujE",
        lang: "ar",
      },
      {
        title: "سورة يوسف الأولى باك: ملخص وتمارين محلولة",
        channel: "تلاوة مباركة",
        youtubeId: "_yB_65rPfOg",
        lang: "ar",
      },
    ],
  },
  "islamique-1bac-tazkiya": {
    videos: [
      {
        title: "الإيمان والغيب: مراجعة وتطبيقات من الامتحانات الجهوية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "CpOkoqvq9cQ",
        lang: "ar",
      },
      {
        title: "الإيمان والعلم والفلسفة: مراجعة وأسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "r3hb-TsCnig",
        lang: "ar",
      },
      {
        title: "مدخل التزكية: مراجعة سريعة وتطبيقات",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "JzoZcPgea8I",
        lang: "ar",
      },
    ],
  },
  "islamique-1bac-iqtida": {
    videos: [
      {
        title: "مدخل الاقتداء: تصحيح تمارين",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "T0hKWyMtRW4",
        lang: "ar",
      },
      {
        title: "صلح الحديبية وفتح مكة: دروس وعبر مع أسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "mCtVUY3v7h4",
        lang: "ar",
      },
      {
        title: "عثمان بن عفان: قوة البذل والحياء مع أسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "29AFAddnCjk",
        lang: "ar",
      },
    ],
  },
  "islamique-1bac-istijaba": {
    videos: [
      {
        title: "فقه الأسرة: وضعيات الزواج والطلاق",
        channel: "salah eddine Bannouri صلاح الدين بنوري",
        youtubeId: "VnQrnVPb6dI",
        lang: "ar",
      },
      {
        title: "مدخل الاستجابة: مراجعة سريعة وتطبيقات",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "Q2LMa9fGfuM",
        lang: "ar",
      },
      {
        title: "رعاية الأطفال وحقوقهم: ملخص وأسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "Za-b_s7Ytpk",
        lang: "ar",
      },
    ],
  },
  "islamique-1bac-qist": {
    videos: [
      {
        title: "حق النفس: الصبر واليقين مع أسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "cd4JFqLZoGo",
        lang: "ar",
      },
      {
        title: "حق الغير: العفة والحياء مع أسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "Fehfxy467Bo",
        lang: "ar",
      },
      {
        title: "مدخل القسط: مراجعة سريعة وتطبيقات",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "_Cu0lr-9C10",
        lang: "ar",
      },
    ],
  },
  "islamique-1bac-hikma": {
    videos: [
      {
        title: "الكفاءة والاستحقاق أساس التكليف: مراجعة وأسئلة",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "K3Y7b7q0sKk",
        lang: "ar",
      },
      {
        title: "العفو والتسامح: مراجعة وأسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "B1bvRaVz88Q",
        lang: "ar",
      },
      {
        title: "مدخل الحكمة: مراجعة سريعة وتطبيقات",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "pGPa0q0MOcE",
        lang: "ar",
      },
    ],
  },
  "ar-1bac-khitab": {
    videos: [
      {
        title: "الخطاب الإشهاري: تصحيح نموذج امتحان جهوي",
        channel: "Tafassil 24 TV",
        youtubeId: "6QZplx_GvVI",
        lang: "ar",
      },
      {
        title: "الخطاب الصحفي: تصحيح الامتحان الجهوي",
        channel: "الأستاذة خديجة عزيزي",
        youtubeId: "VOXMhKCwv0U",
        lang: "ar",
      },
      {
        title: "الخطاب السياسي: تصحيح نموذج امتحان جهوي",
        channel: "Tafassil 24 TV",
        youtubeId: "zG5f_rpQBm4",
        lang: "ar",
      },
    ],
  },
  "ar-1bac-qadaya": {
    videos: [
      {
        title: "الإنسان والتنمية: تمارين مع التصحيح",
        channel: "موقع الدعم المدرسي",
        youtubeId: "G1IJf6WGpmo",
        lang: "ar",
      },
      {
        title: "الإنسان والتكنولوجيا: تمارين مع التصحيح",
        channel: "موقع الدعم المدرسي",
        youtubeId: "ATNygX_LWeU",
        lang: "ar",
      },
      {
        title: "الإنسان ومشاكل الهجرة: درس وتصحيح امتحان جهوي",
        channel: "قناة أبو ريحانة التعليمية",
        youtubeId: "JyrpYVyaUvc",
        lang: "ar",
      },
    ],
  },
  "ar-1bac-mafahim": {
    videos: [
      {
        title: "مفهوم الحداثة: تصحيح امتحان جهوي",
        channel: "Fa'ida +",
        youtubeId: "rBP8S4WsxIw",
        lang: "ar",
      },
      {
        title: "مفهوم التواصل: تصحيح امتحان جهوي",
        channel: "Fa'ida +",
        youtubeId: "7HBvsfoGQTs",
        lang: "ar",
      },
      {
        title: "مفهوم الإبداع: درس وتصحيح امتحان جهوي",
        channel: "قناة أبو ريحانة التعليمية",
        youtubeId: "htab9Dacjq8",
        lang: "ar",
      },
    ],
  },
  "ar-1bac-qiyam-shiir": {
    videos: [
      {
        title: "قيمة التضامن في الشعر العربي: درس وتصحيح",
        channel: "قناة أبو ريحانة التعليمية",
        youtubeId: "wSho20pMJi0",
        lang: "ar",
      },
      {
        title: "قيمة التسامح في الشعر العربي: درس وتصحيح",
        channel: "قناة أبو ريحانة التعليمية",
        youtubeId: "Roc2F3j0Ecs",
        lang: "ar",
      },
      {
        title: "الشعر في الامتحانات الجهوية: تصحيح نماذج",
        channel: "قناة اللغة العربية ذ أحمد دامو",
        youtubeId: "R85_gBw-mzY",
        lang: "ar",
      },
    ],
  },
  "ar-1bac-ulum-lugha": {
    videos: [
      {
        title: "التمييز: شرح الدرس وتمارين وامتحانات جهوية",
        channel: "mourad kamouss مراد كموس",
        youtubeId: "oKtdNn6n8QA",
        lang: "ar",
      },
      {
        title: "العدد: شرح الدرس وتمارين وامتحانات جهوية",
        channel: "mourad kamouss مراد كموس",
        youtubeId: "cGYz4_YzArw",
        lang: "ar",
      },
      {
        title: "علوم اللغة: تمارين تطبيقية للجهوي",
        channel: "لغة عربية وتوجيه الأستاذ محمد",
        youtubeId: "3uhHWQnZ_yE",
        lang: "ar",
      },
    ],
  },
  "ar-1bac-taabir": {
    videos: [
      {
        title: "مهارة توسيع فكرة: تصحيح امتحان جهوي",
        channel: "Kezakoo",
        youtubeId: "g3oBYSOEtMg",
        lang: "ar",
      },
      {
        title: "مهارة تحليل صورة: تمرين تطبيقي خطوة بخطوة",
        channel: "📚قناة الدعم بامتياز",
        youtubeId: "CDPhaQh-pqg",
        lang: "ar",
      },
      {
        title: "تحليل صورة في التعبير والإنشاء: الامتحان الجهوي",
        channel: "Driss DOTCOM",
        youtubeId: "87rLARDQK0I",
        lang: "ar",
      },
    ],
  },
  "histgeo-1bac-usa": {
    videos: [
      {
        title: "الولايات المتحدة الأمريكية: تصحيح موضوع مقالي",
        channel: "said abouaanan",
        youtubeId: "Dft0dFDDxRk",
        lang: "ar",
      },
      {
        title: "الولايات المتحدة الأمريكية: تصحيح تمرين الجغرافيا",
        channel: "الإعداد في الاجتماعيات",
        youtubeId: "KfeUgaX1Luo",
        lang: "ar",
      },
    ],
  },
  "histgeo-1bac-eu": {
    videos: [
      {
        title: "الاتحاد الأوروبي نحو اندماج شامل: مراجعة ونقط مضمونة",
        channel: "محمد جاد Med Jad",
        youtubeId: "K9YLexXp25M",
        lang: "ar",
      },
      {
        title: "الاتحاد الأوروبي نحو اندماج شامل: درس الامتحان الجهوي",
        channel: "حنان موكادور hanane mogador",
        youtubeId: "WTRo0Ejs5NE",
        lang: "ar",
      },
    ],
  },
  "histgeo-1bac-china": {
    videos: [
      {
        title: "الصين قوة اقتصادية صاعدة: التمارين",
        channel: "AlloSchool Maroc",
        youtubeId: "6S5T-hC-2Qk",
        lang: "ar",
      },
      {
        title: "الصين قوة اقتصادية صاعدة: جغرافيا الأولى باك",
        channel: "Driss DOTCOM",
        youtubeId: "_VJnCzJ3i10",
        lang: "ar",
      },
    ],
  },
  "pc-cc-avancement": {
    videos: [
      {
        title: "Tableau d'avancement — exercices sur le suivi d'une transformation chimique",
        titleAr: "جدول التقدم — تمارين تتبع تحول كيميائي",
        channel: "TOP PHYSIQUE CHIMIE",
        youtubeId: "BpxIdvwQiXc",
        lang: "fr",
      },
      {
        title: "Suivi d'une transformation chimique — exercice corrigé 1ère Bac",
        titleAr: "تتبع تحول كيميائي — تمرين مصحح الأولى باك",
        channel: "Comprendre la physique-maria-",
        youtubeId: "5RxgnhbMZYI",
        lang: "fr",
      },
      {
        title: "Tableau d'avancement — série d'exercices 1ère Bac",
        titleAr: "جدول التقدم — سلسلة تمارين الأولى باك",
        channel: "AdrarPhysic",
        youtubeId: "1KuXNmNhCq8",
        lang: "ar",
      },
      {
        title: "Suivi d'une transformation chimique — correction d'exercice",
        titleAr: "تتبع تحول كيميائي — تصحيح تمرين",
        channel: "PC au lycée",
        youtubeId: "Hh7kWAHYdKc",
        lang: "ar",
      },
    ],
  },
  "pc-cc-champ-electrostatique": {
    videos: [
      {
        title: "Champ électrostatique — série d'exercices 1ère Bac",
        titleAr: "المجال الكهربائي السكوني — سلسلة تمارين الأولى باك",
        channel: "Prof Ridouan",
        youtubeId: "pNg5cCv2sb4",
        lang: "fr",
      },
      {
        title: "Champ électrostatique — exercice corrigé 1ère Bac",
        titleAr: "المجال الكهربائي السكوني — تمرين مصحح الأولى باك",
        channel: "Comprendre la physique-maria-",
        youtubeId: "pskl4XAcnQU",
        lang: "fr",
      },
      {
        title: "Champ électrostatique — série d'exercices 1 (arabe)",
        titleAr: "المجال الكهرساكن — سلسلة تمارين 1",
        channel: "AdrarPhysic",
        youtubeId: "WpNFjZa0iSA",
        lang: "ar",
      },
      {
        title: "Champ électrostatique — série d'exercices 2 (arabe)",
        titleAr: "المجال الكهرساكن — سلسلة تمارين 2",
        channel: "AdrarPhysic",
        youtubeId: "DKYQUnCPEj8",
        lang: "ar",
      },
    ],
  },
  "pc-cc-champ-magnetique": {
    videos: [
      {
        title: "Champ magnétique — série d'exercices 1ère Bac",
        titleAr: "المجال المغناطيسي — سلسلة تمارين الأولى باك",
        channel: "TOP PHYSIQUE CHIMIE",
        youtubeId: "2d1P5DOsxMk",
        lang: "fr",
      },
      {
        title: "Force de Laplace — exercice corrigé 1ère Bac",
        titleAr: "قوة لابلاس — تمرين مصحح الأولى باك",
        channel: "pc with Yacine",
        youtubeId: "YSsYbvYVaxA",
        lang: "fr",
      },
      {
        title: "Champ magnétique créé par un courant — correction d'exercice",
        titleAr: "المجال المغناطيسي المحدث من طرف تيار كهربائي — تصحيح تمرين",
        channel: "PC au lycée",
        youtubeId: "MNcM8aBGBxw",
        lang: "ar",
      },
      {
        title: "Champ magnétique — exercices 1ère Bac (arabe)",
        titleAr: "المجال المغناطيسي — تمارين الأولى باك",
        channel: "PC au lycée",
        youtubeId: "jCY99P9kSII",
        lang: "ar",
      },
    ],
  },
  "svt-cc-hormonale": {
    videos: [
      {
        title: "Régulation de la glycémie — exercices 1ère Bac",
        titleAr: "تنظيم نسبة السكر في الدم — تمارين الأولى باك",
        channel: "Parcours International",
        youtubeId: "lVWhvVmjTPA",
        lang: "fr",
      },
      {
        title: "Régulation de la glycémie — exercice corrigé",
        titleAr: "تنظيم نسبة السكر في الدم — تمرين مصحح",
        channel: "نور المعرفة SVT",
        youtubeId: "DhpPAc51IA4",
        lang: "fr",
      },
      {
        title: "Communication hormonale — série d'exercices 1ère Bac",
        titleAr: "التواصل الهرموني — سلسلة تمارين الأولى باك",
        channel: "abdelilah dannoun svt",
        youtubeId: "Ge1gNJE_0VU",
        lang: "ar",
      },
      {
        title: "Communication hormonale — exercices corrigés 1ère Bac",
        titleAr: "التواصل الهرموني — تمارين محلولة الأولى باك",
        channel: "abdltif Salim",
        youtubeId: "DbfwBnoNhO4",
        lang: "ar",
      },
    ],
  },
  "svt-cc-nerveuse": {
    videos: [
      {
        title: "Communication nerveuse — exercices d'application",
        titleAr: "التواصل العصبي — تمارين تطبيقية",
        channel: "svt internationale ozte",
        youtubeId: "U-VAB7aB0oQ",
        lang: "fr",
      },
      {
        title: "Potentiel d'action — correction détaillée",
        titleAr: "كمون العمل — تصحيح مفصل",
        channel: "ÉCOLE DU FUTUR",
        youtubeId: "9xhUns17-8w",
        lang: "fr",
      },
      {
        title: "Communication nerveuse — série d'exercices, exercice 1",
        titleAr: "التواصل العصبي — سلسلة تمارين، تمرين 1",
        channel: "DALAA للعلوم",
        youtubeId: "9fS-sICoEzI",
        lang: "ar",
      },
      {
        title: "Coordination neuro-hormonale — exercices et révision",
        titleAr: "التنسيق العصبي الهرموني — تمارين ومراجعة",
        channel: "Ikram science & إكرام للعلوم",
        youtubeId: "OQEVE3r76-M",
        lang: "ar",
      },
    ],
  },
};

export function normalizeVideos(
  input: LessonVideoInput[] | undefined
): LessonVideo[] {
  if (!input) return [];
  return input.flatMap((video) => {
    if ("youtubeId" in video && typeof video.youtubeId === "string") {
      return video.youtubeId
        ? [{ ...video, titleAr: video.titleAr ?? video.title }]
        : [];
    }
    const legacy = video as { title: { fr: string; ar: string }; url: string };
    const match =
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/.exec(
        legacy.url
      );
    if (!match) return [];
    return [
      {
        title: legacy.title.fr,
        titleAr: legacy.title.ar,
        channel: "YouTube",
        youtubeId: match[1],
        lang: "fr" as const,
      },
    ];
  });
}
