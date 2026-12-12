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
  "fr-1bac-oeuvres": {
    videos: [
      {
        title: "La Boîte à merveilles — révision complète 1ère Bac",
        titleAr: "علبة العجائب — مراجعة شاملة الأولى باك",
        channel: "قناة التفوق بامتياز",
        youtubeId: "bKpvxnHHcEo",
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
};

export function normalizeVideos(
  input: LessonVideoInput[] | undefined
): LessonVideo[] {
  if (!input) return [];
  return input.flatMap((video) => {
    if ("youtubeId" in video && typeof video.youtubeId === "string") {
      return video.youtubeId ? [video] : [];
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
