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

        takeaway: {
          fr: "À retenir : Suites arithmétiques, géométriques, convergence et suites récurrentes.",
          ar: "ملخص الدرس بالعربية: المتتاليات الحسابية والهندسية، التقارب والمتتاليات التراجعية.",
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

        takeaway: {
          fr: "À retenir : Produit scalaire et vectoriel, équation cartésienne du plan et sphère.",
          ar: "ملخص الدرس بالعربية: الجداء السلمي والمتّجهي، معادلة المستوى الديكارتية والكرة.",
        },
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

        takeaway: {
          fr: "À retenir : Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
          ar: "ملخص الدرس بالعربية: العدد المشتق، المماس، الاشتقاق، التغيرات والفروع اللانهائية.",
        },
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

        takeaway: {
          fr: "En arabe : Limites et continuité — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: النهايات والاتصال مع أمثلة وتمارين تطبيقية.",
        },
      },
      {
        title: "La continuité — cours complet 2ème Bac",
        titleAr: "الاتصال — درس كامل الثانية باك",
        channel: "Math_houara",
        youtubeId: "-C8NBroUPNM",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Limites et continuité — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: النهايات والاتصال مع أمثلة وتمارين تطبيقية.",
        },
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
  "math-logarithme-2bac": {
    videos: [
      {
        title: "Fonctions logarithmes — 2ème Bac",
        titleAr: "الدوال اللوغاريتمية — الثانية باك",
        channel: "Rabie Ghazouani",
        youtubeId: "IWUcMDj0XhM",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Fonctions exponentielles — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: الدوال الأسية مع أمثلة وتمارين تطبيقية.",
        },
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
  "pc-dipole-rc": {
    videos: [
      {
        title: "Dipôle RC — charge du condensateur (partie 1)",
        titleAr: "ثنائي القطب RC — شحن المكثف (الجزء 1)",
        channel: "TOP PHYSIQUE CHIMIE",
        youtubeId: "sOQaDQkAY94",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Charge et décharge d'un condensateur, constante de temps τ et énergie.",
          ar: "ملخص الدرس بالعربية: شحن المكثفة وتفريغها وثابت الزمن والطاقة المخزنة.",
        },
      },
      {
        title: "Dipôle RC — décharge et équations (partie 2)",
        titleAr: "ثنائي القطب RC — التفريغ والمعادلات (الجزء 2)",
        channel: "TOP PHYSIQUE CHIMIE",
        youtubeId: "1xgsRm7SQI8",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Charge et décharge d'un condensateur, constante de temps τ et énergie.",
          ar: "ملخص الدرس بالعربية: شحن المكثفة وتفريغها وثابت الزمن والطاقة المخزنة.",
        },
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
  "pc-ondes": {
    videos: [
      {
        title: "Ondes électromagnétiques et modulation d'amplitude",
        titleAr: "الموجات الكهرومغناطيسية وتضمين السعة",
        channel: "BacVision Academy",
        youtubeId: "1T9x_eFNdR8",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Ondes progressives, périodiques, célérité, longueur d'onde et diffraction.",
          ar: "ملخص الدرس بالعربية: الموجات المتقدمة والدورية والسرعة وطول الموجة والحيود.",
        },
      },
      {
        title: "Ondes mécaniques progressives — 2ème Bac",
        titleAr: "الموجات الميكانيكية التقدمية — الثانية باك",
        channel: "Pr. BEN ALLA Abdelali",
        youtubeId: "muMU5CXbghM",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Ondes progressives, périodiques, célérité, longueur d'onde et diffraction.",
          ar: "ملخص الدرس بالعربية: الموجات المتقدمة والدورية والسرعة وطول الموجة والحيود.",
        },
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
  "pc-mole": {
    videos: [
      {
        title: "Quantité de matière et mole — 1ère Bac",
        titleAr: "كمية المادة والمول — الأولى باك",
        channel: "1BAC CHIMIE",
        youtubeId: "dLQaMqfnjUg",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Quantité de matière, concentration et dilution.",
          ar: "ملخص الدرس بالعربية: كمية المادة، التركيز والتخفيف.",
        },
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

        takeaway: {
          fr: "À retenir : Pendule élastique, pendule pesant, période propre et énergie mécanique.",
          ar: "ملخص الدرس بالعربية: النواس المرن والنواس الثقلي والدور الخاص والطاقة الميكانيكية.",
        },
      },
    ],
    simulationUrl: phet("energy-skate-park"),
  },
  "fr-figures": {
    videos: [
      {
        title: "Les figures de style — cours et exemples",
        titleAr: "الصور البلاغية — درس وأمثلة",
        channel: "Français Numérique Secondaire",
        youtubeId: "jCBHqgfVm8c",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Analogie, insistance, opposition et atténuation dans les œuvres.",
          ar: "ملخص الدرس بالعربية: Analogie, insistance, opposition et atténuation dans les œuvres.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الوضع البشري : الشخص. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الوضع البشري : الشخص. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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
  "histgeo-lesson-1": {
    videos: [
      {
        title: "التحولات الاقتصادية والمالية والاجتماعية والفكرية في القرن 19م",
        channel: "Kezakoo",
        youtubeId: "VZZZqk7k3bQ",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: التحولات الاقتصادية والمالية والاجتماعية والفكرية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: التحولات الاقتصادية والمالية والاجتماعية والفكرية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: التنافس الإمبريالي واندلاع الحرب العالمية الأولى. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: التنافس الإمبريالي واندلاع الحرب العالمية الأولى. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الضغوط الاستعمارية على المغرب ومحاولات الإصلاح. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الضغوط الاستعمارية على المغرب ومحاولات الإصلاح. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: العالم من 1914 إلى 1945. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: العالم من 1914 إلى 1945. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: نظام الحماية بالمغرب والاستغلال الاستعماري. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: نظام الحماية بالمغرب والاستغلال الاستعماري. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مفهوم التنمية والمجال المغربي. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مفهوم التنمية والمجال المغربي. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "المجال المغربي: الموارد الطبيعية والبشرية — جغرافيا الأولى باك",
        titleAr: "المجال المغربي: الموارد الطبيعية والبشرية — جغرافيا الأولى باك",
        channel: "Driss DOTCOM",
        youtubeId: "ohmAmM27Im0",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مفهوم التنمية والمجال المغربي. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مفهوم التنمية والمجال المغربي. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الاختيارات الكبرى لسياسة إعداد التراب الوطني. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الاختيارات الكبرى لسياسة إعداد التراب الوطني. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: العالم العربي : مشكل الماء وظاهرة التصحر. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: العالم العربي : مشكل الماء وظاهرة التصحر. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: جغرافية المغرب. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: جغرافية المغرب. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "À retenir : Thèse, arguments, exemples et connecteurs logiques.",
          ar: "ملخص الدرس بالعربية: الأطروحة، الحجج، الأمثلة والروابط المنطقية.",
        },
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

        takeaway: {
          fr: "À retenir : Suites arithmétiques, géométriques et sommes des termes.",
          ar: "ملخص الدرس بالعربية: المتتاليات الحسابية والهندسية ومجموع الحدود.",
        },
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

        takeaway: {
          fr: "À retenir : Cercle trigonométrique, équations et formules d'addition.",
          ar: "ملخص الدرس بالعربية: الدائرة المثلثية، المعادلات وصيغ الجمع.",
        },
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

        takeaway: {
          fr: "À retenir : Moyenne, médiane, quartiles, écart-type et lecture d'un diagramme.",
          ar: "ملخص الدرس بالعربية: المتوسط، الوسيط، الربيعيات، الانحراف المعياري وقراءة المبيان.",
        },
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

        takeaway: {
          fr: "À retenir : Propositions, quantificateurs, implications et contraposées.",
          ar: "ملخص الدرس بالعربية: القضايا، المكممات، الاستلزام والعكس النقيض.",
        },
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

        takeaway: {
          fr: "À retenir : Image, antécédent, parité, composée et graphique.",
          ar: "ملخص الدرس بالعربية: الصورة، السوابق، الزوجية، التركيب والتمثيل المبياني.",
        },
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

        takeaway: {
          fr: "À retenir : Limites en un point et à l'infini, nombre dérivé, équation de la tangente.",
          ar: "ملخص الدرس بالعربية: النهايات عند نقطة وعند اللانهاية، العدد المشتق، معادلة المماس.",
        },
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

        takeaway: {
          fr: "À retenir : Cardinal d'un ensemble, arrangements, combinaisons et principe multiplicatif.",
          ar: "ملخص الدرس بالعربية: عدد عناصر مجموعة، ترتيبات، توفيقات ومبدأ الضرب.",
        },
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

        takeaway: {
          fr: "À retenir : Moment d'une force, travail d'un couple, travail et puissance.",
          ar: "ملخص الدرس بالعربية: عزم قوة، شغل مزدوجة، الشغل والقدرة.",
        },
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

        takeaway: {
          fr: "À retenir : Théorème de l'énergie cinétique, énergie potentielle de pesanteur, conservation.",
          ar: "ملخص الدرس بالعربية: مبرهنة الطاقة الحركية، طاقة الوضع الثقالية، الانحفاظ.",
        },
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

        takeaway: {
          fr: "À retenir : Concentration, dilution, conductivité et suivi d'une transformation.",
          ar: "ملخص الدرس بالعربية: التركيز، التخفيف، الناقلية ومتابعة تحول كيميائي.",
        },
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

        takeaway: {
          fr: "À retenir : Couple acide-base, pH, oxydant, réducteur et dosage direct.",
          ar: "ملخص الدرس بالعربية: الثنائية حمض-قاعدة، الأس الهيدروجيني، المؤكسد والمرجع وجرعة مباشرة.",
        },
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

        takeaway: {
          fr: "À retenir : Formules brutes et développées, combustion, isomères et alcools.",
          ar: "ملخص الدرس بالعربية: الصيغ المجملة والمطورة، الاحتراق، المتماكبات والكحولات.",
        },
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

        takeaway: {
          fr: "À retenir : Carte paléogéographique, principes stratigraphiques, reconstitution de l'histoire d'une région sédimentaire.",
          ar: "ملخص الدرس بالعربية: البطاقة الجغرافية القديمة، مبادئ علم الطبقات، إعادة بناء تاريخ منطقة رسوبية.",
        },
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

        takeaway: {
          fr: "À retenir : Échanges plante-sol, absorption de l'eau, photosynthèse et bilan énergétique.",
          ar: "ملخص الدرس بالعربية: تبادلات النبات والتربة، امتصاص الماء، التركيب الضوئي والحصيلة الطاقية.",
        },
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

        takeaway: {
          fr: "À retenir : Membrane, organites et mitose.",
          ar: "ملخص الدرس بالعربية: الغشاء، العضيات والانقسام الخيطي.",
        },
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

        takeaway: {
          fr: "En arabe : Reproduction sexuée et méiose — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: التكاثر الجنسي والانقسام المنصف مع أمثلة وتمارين تطبيقية.",
        },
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

        takeaway: {
          fr: "À retenir : Familles, entreprises, État, reste du monde : mesurer et comprendre l'activité.",
          ar: "ملخص الدرس بالعربية: الأسر والمقاولات والدولة وباقي العالم: قياس وفهم النشاط الاقتصادي.",
        },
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

        takeaway: {
          fr: "À retenir : Actif/passif, emplois/ressources, produits/charges et résultat.",
          ar: "ملخص الدرس بالعربية: الأصول والخصوم، الاستخدامات والموارد، المداخيل والأعباء والنتيجة.",
        },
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

        takeaway: {
          fr: "À retenir : Fonction ln, propriétés, limites et dérivée.",
          ar: "ملخص الدرس بالعربية: دالة ln، خصائصها، النهايات والمشتقة.",
        },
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

        takeaway: {
          fr: "À retenir : Primitives, intégration par parties, aires.",
          ar: "ملخص الدرس بالعربية: الأوليات، التكامل بالاجزاء، المساحات.",
        },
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

        duration: "17:06",
        takeaway: {
          fr: "À retenir : Résoudre y'=ay, y'+ay=b et y''+ω²y=0 avec conditions initiales.",
          ar: "ملخص الدرس بالعربية: حل y'=ay، y'+ay=b و y''+ω²y=0 مع شروط ابتدائية.",
        },
        timestamps: [
          { time: "0:00", label: { fr: "Introduction", ar: "مقدمة" } },
          { time: "5:40", label: { fr: "Point clé", ar: "الفكرة الأساسية" } },
          { time: "11:15", label: { fr: "Exemple et méthode", ar: "مثال ومنهجية" } },
        ],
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

        takeaway: {
          fr: "À retenir : Forme algébrique, trigonométrique, exponentielle et géométrie.",
          ar: "ملخص الدرس بالعربية: الشكل الجبري، التثليثي، الأسي والهندسة.",
        },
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

        takeaway: {
          fr: "À retenir : Dénombrement, probabilité conditionnelle, indépendance et loi binomiale.",
          ar: "ملخص الدرس بالعربية: العد، الاحتمال الشرطي، الاستقلال والقانون ذي الحدين.",
        },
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

        duration: "42:13",
        takeaway: {
          fr: "À retenir : Lois de composition, groupe, sous-groupe, anneau, corps et exemples concrets.",
          ar: "ملخص الدرس بالعربية: قوانين التركيب والزمرة والزمرة الجزئية والحلقة والحقل مع أمثلة.",
        },
        timestamps: [
          { time: "0:00", label: { fr: "Introduction", ar: "مقدمة" } },
          { time: "13:55", label: { fr: "Point clé", ar: "الفكرة الأساسية" } },
          { time: "27:50", label: { fr: "Exemple et méthode", ar: "مثال ومنهجية" } },
        ],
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

        takeaway: {
          fr: "À retenir : Divisibilité, pgcd, ppcm, théorème de Bézout, nombres premiers et congruences.",
          ar: "ملخص الدرس بالعربية: القابلية للقسمة، القاسم المشترك الأكبر، نظرية بيزو والأعداد الأولية.",
        },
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

        takeaway: {
          fr: "À retenir : Sous-espace, famille libre/liée, base, dimension et coordonnées.",
          ar: "ملخص الدرس بالعربية: فضاء جزئي، عائلة حرة ومقيدة، أساس وبعد وإحداثيات.",
        },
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

        takeaway: {
          fr: "À retenir : Variables aléatoires, espérance, variance, loi binomiale et conditionnement.",
          ar: "ملخص الدرس بالعربية: المتغيرات العشوائية، الأمل والتجاين والتوزيع الثنائي والاحتمال الشرطي.",
        },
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

        takeaway: {
          fr: "À retenir : Stabilité du noyau, loi de décroissance, demi-vie et datation.",
          ar: "ملخص الدرس بالعربية: استقرار النواة وقانون الانحلال وعمر النصف والتأريخ الإشعاعي.",
        },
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

        takeaway: {
          fr: "À retenir : Défaut de masse, énergie de liaison, fission et fusion nucléaires.",
          ar: "ملخص الدرس بالعربية: عجز الكتلة وطاقة الربط والانشطار والاندماج النوويان.",
        },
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

        duration: "25:45",
        takeaway: {
          fr: "À retenir : Établissement et rupture du courant dans une bobine, constante de temps.",
          ar: "ملخص الدرس بالعربية: إقامة التيار في الوشيعة وانقطاعه وثابت الزمن.",
        },
        timestamps: [
          { time: "0:00", label: { fr: "Introduction", ar: "مقدمة" } },
          { time: "8:30", label: { fr: "Point clé", ar: "الفكرة الأساسية" } },
          { time: "17:00", label: { fr: "Exemple et méthode", ar: "مثال ومنهجية" } },
        ],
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

        takeaway: {
          fr: "À retenir : Régimes pseudo-périodique, apériodique et critique; pseudo-période.",
          ar: "ملخص الدرس بالعربية: الأنظمة شبه الدورية وغير الدورية والحرجة والدور الشبه الدوري.",
        },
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

        takeaway: {
          fr: "À retenir : Trois lois de Newton, chute libre, projectile et satellites.",
          ar: "ملخص الدرس بالعربية: قوانين نيوتن الثلاثة والسقوط الحر والمقذوفات والأقمار الصناعية.",
        },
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

        takeaway: {
          fr: "À retenir : Vitesse de réaction, facteurs cinétiques, méthode des tangentes.",
          ar: "ملخص الدرس بالعربية: سرعة التفاعل والعوامل الحركية وطريقة المماس التتبعية.",
        },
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

        takeaway: {
          fr: "À retenir : Constante d'équilibre, pH, tampons.",
          ar: "ملخص الدرس بالعربية: ثابت التوازن وقيمة الأس الهيدروجيني pH والمحاليل المنظمة.",
        },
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

        takeaway: {
          fr: "À retenir : Piles galvaniques, fem, électrolyse forcée.",
          ar: "ملخص الدرس بالعربية: الأعمدة الغلفانية والقوة المحركة الكهربائية والتحليل الكهربائي القسري.",
        },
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

        takeaway: {
          fr: "À retenir : Alcools, acides carboxyliques, esters, rendement et saponification.",
          ar: "ملخص الدرس بالعربية: الكحولات والأحماض الكربوكسيلية والإسترات والمردود والتصبن.",
        },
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

        takeaway: {
          fr: "À retenir : Signal modulant, porteuse haute fréquence, taux de modulation, spectre et démodulation par détection d'enveloppe.",
          ar: "ملخص الدرس بالعربية: الإشارة المعدّلة، الموجة الحاملة عالية التردد، معدل التضمين، الطيف وفك التضمين بكشف الغلاف.",
        },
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

        takeaway: {
          fr: "À retenir : Frottements fluides et vitesse limite ; mouvement d'une charge dans un champ électrique uniforme et dans un champ magnétique.",
          ar: "ملخص الدرس بالعربية: الاحتكاكات المائعة والسرعة الحدية؛ حركة شحنة في مجال كهربائي منتظم وفي مجال مغناطيسي.",
        },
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

        takeaway: {
          fr: "À retenir : Respiration cellulaire, fermentation, ATP et contraction musculaire.",
          ar: "ملخص الدرس بالعربية: التنفس الخلوي والتخمر والطاقة (ATP) وتقلص العضلة.",
        },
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

        takeaway: {
          fr: "À retenir : ADN, réplication, transcription, traduction.",
          ar: "ملخص الدرس بالعربية: الحمض النووي DNA والاستنساخ والترجمة.",
        },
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

        takeaway: {
          fr: "À retenir : Méiose, brassages chromosomiques, lois de Mendel et OGM.",
          ar: "ملخص الدرس بالعربية: الانقسام المنصف والتبادل الصبغي وقوانين مندل والكائنات المعدلة وراثياً.",
        },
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

        takeaway: {
          fr: "À retenir : Arbres généalogiques, anomalies chromosomiques et loi de Hardy-Weinberg.",
          ar: "ملخص الدرس بالعربية: شجرة النسب والشذوذات الصبغية وقانون هاردي-واينبرغ.",
        },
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

        takeaway: {
          fr: "À retenir : Soi et non-soi, immunité innée et adaptative, vaccination et dysfonctionnements.",
          ar: "ملخص الدرس بالعربية: الذاتي وغير الذاتي والمناعة الفطرية والتكيفية والتلقيح واضطرابات المناعة.",
        },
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

        takeaway: {
          fr: "À retenir : Tectonique des plaques, chaînes de montagnes, métamorphisme et granitisation.",
          ar: "ملخص الدرس بالعربية: تكتونيك الصفائح وسلاسل الجبال والتحول والتغرانيت.",
        },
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

        takeaway: {
          fr: "À retenir : Déchets ménagers, pollution de l'eau, de l'air et des sols, matières radioactives et contrôle de la qualité de l'environnement.",
          ar: "ملخص الدرس بالعربية: النفايات المنزلية، تلوث الماء والهواء والتربة، المواد المشعة ومراقبة جودة البيئة.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: ما هي الفلسفة؟. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: ما هي الفلسفة؟. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: المعرفة : النظرية والتجربة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: المعرفة : النظرية والتجربة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: المعرفة : الحقيقة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: المعرفة : الحقيقة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: السياسة : الدولة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: السياسة : الدولة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: السياسة : الحق والعدالة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: السياسة : الحق والعدالة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الأخلاق : الواجب. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الأخلاق : الواجب. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الأخلاق : الحرية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الأخلاق : الحرية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الفلسفة: مسألة العلمية في العلوم الإنسانية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الفلسفة: مسألة العلمية في العلوم الإنسانية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "À retenir : Youth vocabulary, expressing opinion, gerund and infinitive, describing a person.",
          ar: "ملخص الدرس بالعربية: Youth vocabulary, expressing opinion, gerund and infinitive, describing a person.",
        },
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

        takeaway: {
          fr: "À retenir : Humour vocabulary, asking for clarification, modals, writing a funny story.",
          ar: "ملخص الدرس بالعربية: Humour vocabulary, asking for clarification, modals, writing a funny story.",
        },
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

        takeaway: {
          fr: "À retenir : Education vocabulary, expressing purpose, past perfect, narrative paragraph.",
          ar: "ملخص الدرس بالعربية: Education vocabulary, expressing purpose, past perfect, narrative paragraph.",
        },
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

        takeaway: {
          fr: "À retenir : Environment vocabulary, cause and effect, future forms, formal letter.",
          ar: "ملخص الدرس بالعربية: Environment vocabulary, cause and effect, future forms, formal letter.",
        },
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

        takeaway: {
          fr: "À retenir : Gender vocabulary, addition and concession, passive voice, book/film review.",
          ar: "ملخص الدرس بالعربية: Gender vocabulary, addition and concession, passive voice, book/film review.",
        },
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

        takeaway: {
          fr: "À retenir : Culture vocabulary, defining, apologising and complaining, phrasal verbs.",
          ar: "ملخص الدرس بالعربية: Culture vocabulary, defining, apologising and complaining, phrasal verbs.",
        },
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

        takeaway: {
          fr: "À retenir : Citizenship vocabulary, asking and giving advice, reported speech.",
          ar: "ملخص الدرس بالعربية: Citizenship vocabulary, asking and giving advice, reported speech.",
        },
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

        takeaway: {
          fr: "À retenir : Organization vocabulary, reacting to news, linking words and acronyms.",
          ar: "ملخص الدرس بالعربية: Organization vocabulary, reacting to news, linking words and acronyms.",
        },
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

        takeaway: {
          fr: "À retenir : Technology vocabulary, certainty and uncertainty, conditionals and wish.",
          ar: "ملخص الدرس بالعربية: Technology vocabulary, certainty and uncertainty, conditionals and wish.",
        },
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

        takeaway: {
          fr: "À retenir : Migration vocabulary, expressing regret, relative pronouns, argumentative essay.",
          ar: "ملخص الدرس بالعربية: Migration vocabulary, expressing regret, relative pronouns, argumentative essay.",
        },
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

        takeaway: {
          fr: "À retenir : Conte philosophique, critique de l'optimisme, satire.",
          ar: "ملخص الدرس بالعربية: Conte philosophique, critique de l'optimisme, satire.",
        },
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

        takeaway: {
          fr: "À retenir : Discours direct/indirect, temps, subjonctif.",
          ar: "ملخص الدرس بالعربية: Discours direct/indirect, temps, subjonctif.",
        },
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

        takeaway: {
          fr: "À retenir : Plan dialectique ou analytique, thèse, arguments, connecteurs et rédaction.",
          ar: "ملخص الدرس بالعربية: Plan dialectique ou analytique, thèse, arguments, connecteurs et rédaction.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الأدب العربي: إحياء النموذج. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الأدب العربي: إحياء النموذج. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الأدب العربي: سؤال الذات وتكسير البنية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الأدب العربي: سؤال الذات وتكسير البنية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الأدب العربي: القصة والمسرحية والمناهج. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الأدب العربي: القصة والمسرحية والمناهج. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: التاريخ: العالم غداة الحرب العالمية الأولى. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: التاريخ: العالم غداة الحرب العالمية الأولى. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الحرب العالمية الثانية والقطبية الثنائية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الحرب العالمية الثانية والقطبية الثنائية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: سورة يس : الجزء الأول (الآيات 1 – 11). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: سورة يس : الجزء الأول (الآيات 1 – 11). ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: سورة يس : الجزء الثاني (الآيات 12 – 28). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: سورة يس : الجزء الثاني (الآيات 12 – 28). ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: سورة يس : الجزء الثالث (الآيات 29 – 43). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: سورة يس : الجزء الثالث (الآيات 29 – 43). ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: سورة يس : الجزء الرابع (الآيات 44 – 53). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: سورة يس : الجزء الرابع (الآيات 44 – 53). ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: سورة يس : الجزء الخامس (الآيات 54 – 67). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: سورة يس : الجزء الخامس (الآيات 54 – 67). ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: سورة يس : الجزء السادس (الآيات 68 – 82). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: سورة يس : الجزء السادس (الآيات 68 – 82). ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: التوحيد والحرية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: التوحيد والحرية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الإلحاد بين الوهم والحقيقة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الإلحاد بين الوهم والحقيقة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: النظر والتفكر سبيل العلم والإيمان. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: النظر والتفكر سبيل العلم والإيمان. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: القرآن الكريم منهج حياة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: القرآن الكريم منهج حياة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مقاصد الشريعة الإسلامية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مقاصد الشريعة الإسلامية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الاجتهاد والتجديد. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الاجتهاد والتجديد. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: ضوابط فهم النص الشرعي. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: ضوابط فهم النص الشرعي. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الخصائص العامة للشريعة الإسلامية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الخصائص العامة للشريعة الإسلامية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: إكمال الدين ووفاة الرسول ﷺ. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: إكمال الدين ووفاة الرسول ﷺ. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الرسول ﷺ نموذج الكمال البشري. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الرسول ﷺ نموذج الكمال البشري. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: نماذج للتأسي : علي بن أبي طالب. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: نماذج للتأسي : علي بن أبي طالب. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: واجبنا نحو الرسول ﷺ. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: واجبنا نحو الرسول ﷺ. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: حق الله : الاعتزاز بالإسلام. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: حق الله : الاعتزاز بالإسلام. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: حق النفس : التوسط والاعتدال. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: حق النفس : التوسط والاعتدال. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: حق البيئة : التوسط والاعتدال في استغلال البيئة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: حق البيئة : التوسط والاعتدال في استغلال البيئة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: التصوف : الرحمة والرفق. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: التصوف : الرحمة والرفق. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة). ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: بنية الجملة العلمية وأدوات الربط. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: بنية الجملة العلمية وأدوات الربط. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: ترجمة نصوص علمية تطبيقية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: ترجمة نصوص علمية تطبيقية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "À retenir : PIB, PNB, revenu national, valeur ajoutée : mesurer la richesse produite au Maroc.",
          ar: "ملخص الدرس بالعربية: الناتج الداخلي الخام والدخل الوطني والقيمة المضافة.",
        },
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

        takeaway: {
          fr: "À retenir : Offre, demande, équilibre, élasticités et défaillances du marché.",
          ar: "ملخص الدرس بالعربية: العرض والطلب والتوازن والمرونة وإخفاقات السوق.",
        },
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

        takeaway: {
          fr: "À retenir : Solde budgétaire, déficit, dette publique et effets de la relance.",
          ar: "ملخص الدرس بالعربية: التوازن الميزاناتي والعجز والدين العمومي وآثار الإنعاش.",
        },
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

        takeaway: {
          fr: "À retenir : Plan d'amortissement linéaire et dégressif, provisions pour risques et charges.",
          ar: "ملخص الدرس بالعربية: جدول الإهتلاك الخطي والمتناقص ومؤونات المخاطر والأعباء.",
        },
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

        takeaway: {
          fr: "À retenir : Charges et produits constatés d'avance, à payer/recevoir, puis ratios de structure et de rentabilité.",
          ar: "ملخص الدرس بالعربية: أعباء ومنتوجات مسجلة مسبقا ومستحقة ثم نسب البنية والمردودية.",
        },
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

        takeaway: {
          fr: "À retenir : Diagnostic SWOT, stratégies de croissance et gestion des ressources humaines.",
          ar: "ملخص الدرس بالعربية: التشخيص الاستراتيجي وخيارات النمو وتدبير الموارد البشرية.",
        },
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

        takeaway: {
          fr: "À retenir : Bête à cornes, diagramme FAST, fonctions de service et cahier des charges (SM-B).",
          ar: "ملخص الدرس بالعربية: تحليل وظيفي وبنية وظيفية ونظامة وظيفية ودفتر التحملات.",
        },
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

        takeaway: {
          fr: "À retenir : Alimenter, distribuer, convertir, transmettre, agir : bilan de puissance (SM-B).",
          ar: "ملخص الدرس بالعربية: تغذية وتوزيع وتحويل ونقل طاقة وفعل وحصيلة قدرة.",
        },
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

        takeaway: {
          fr: "À retenir : Acquérir, traiter, communiquer : capteurs, automate et retour d'information (SM-B).",
          ar: "ملخص الدرس بالعربية: اقتناء ومعالجة وإرسال وإرجاع المعلومة وحلقة مغلقة.",
        },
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

        takeaway: {
          fr: "À retenir : Fonctions de la monnaie, masse monétaire et instruments de Bank Al-Maghrib.",
          ar: "ملخص الدرس بالعربية: وظائف النقود والكتلة النقدية وأدوات بنك المغرب.",
        },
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

        takeaway: {
          fr: "À retenir : Balance commerciale, taux de couverture, compétitivité et stratégies de développement.",
          ar: "ملخص الدرس بالعربية: الميزان التجاري ونسبة التغطية والتنافسية واستراتيجيات التنمية.",
        },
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

        takeaway: {
          fr: "À retenir : Moyenne pondérée, projeté, orthogonalité et norme.",
          ar: "ملخص الدرس بالعربية: المعدل الموزون، الإسقاط، التعامد والمعيار.",
        },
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

        takeaway: {
          fr: "À retenir : Roman autobiographique : Sidi Mohammed, Dar Chouafa, Lalla Zoubida, Maâlem Abdeslam, le merveilleux, la solitude et les thèmes principaux.",
          ar: "ملخص الدرس بالعربية: رواية سيرة ذاتية: سيدي محمد، دار الشوافة، لالة زبيدة، معلم عبد السلام، العجائبي، الوحدة والأغراض الرئيسية.",
        },
      },
      {
        title: "La Boîte à Merveilles — Le bain maure : examen régional corrigé",
        titleAr: "علبة العجائب — الحمام: امتحان جهوي مصحح",
        channel: "MAÎTRE MOHSSINE",
        youtubeId: "HlzzopqNjKU",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Roman autobiographique : Sidi Mohammed, Dar Chouafa, Lalla Zoubida, Maâlem Abdeslam, le merveilleux, la solitude et les thèmes principaux.",
          ar: "ملخص الدرس بالعربية: رواية سيرة ذاتية: سيدي محمد، دار الشوافة، لالة زبيدة، معلم عبد السلام، العجائبي، الوحدة والأغراض الرئيسية.",
        },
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

        takeaway: {
          fr: "À retenir : Tragédie moderne : Prologue, Antigone vs Ismène, face-à-face Antigone / Créon, anachronismes, le tragique et la fatalité.",
          ar: "ملخص الدرس بالعربية: مأساة حديثة: المقدمة، أنتيغون وإزمين، المواجهة بين أنتيغون وكريون، المفارقات التاريخية، التراجيدي والقدر.",
        },
      },
      {
        title: "Antigone — Scènes 16 à 18 : examen régional corrigé",
        titleAr: "أنتيغون — المشاهد 16 إلى 18: امتحان جهوي مصحح",
        channel: "قناة التفوق بامتياز",
        youtubeId: "dSkVrGyVU78",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Tragédie moderne : Prologue, Antigone vs Ismène, face-à-face Antigone / Créon, anachronismes, le tragique et la fatalité.",
          ar: "ملخص الدرس بالعربية: مأساة حديثة: المقدمة، أنتيغون وإزمين، المواجهة بين أنتيغون وكريون، المفارقات التاريخية، التراجيدي والقدر.",
        },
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

        takeaway: {
          fr: "À retenir : Roman à thèse : Bicêtre, la Conciergerie, l'Hôtel de Ville, le réquisitoire contre la peine de mort, les registres pathétique et tragique.",
          ar: "ملخص الدرس بالعربية: رواية أطروحة: بِسيتر، الكونسيرجري، بلدية المدينة، المرافعة ضد عقوبة الإعدام، الأسلوبان المرضي والتراجيدي.",
        },
      },
      {
        title: "Le Dernier Jour d'un Condamné — examen régional corrigé",
        titleAr: "آخر يوم لمحكوم عليه بالإعدام — امتحان جهوي مصحح",
        channel: "Prof Hamid",
        youtubeId: "XYFCM0l4O4s",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Roman à thèse : Bicêtre, la Conciergerie, l'Hôtel de Ville, le réquisitoire contre la peine de mort, les registres pathétique et tragique.",
          ar: "ملخص الدرس بالعربية: رواية أطروحة: بِسيتر، الكونسيرجري، بلدية المدينة، المرافعة ضد عقوبة الإعدام، الأسلوبان المرضي والتراجيدي.",
        },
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

        takeaway: {
          fr: "À retenir : Métaphore, comparaison, personnification, hyperbole, antithèse, litote ; discours direct, indirect et indirect libre ; points de vue…",
          ar: "ملخص الدرس بالعربية: الاستعارة والتشبيه والتشخيص والمبالغة والطباق والكناية؛ الكلام المباشر وغير المباشر والحر؛ وجهة النظر الداخلية والخارجية والعالم بكل شيء…",
        },
      },
      {
        title: "Discours direct et indirect — exercices corrigés",
        titleAr: "الخطاب المباشر وغير المباشر — تمارين مصححة",
        channel: "Prof Mouhcine",
        youtubeId: "iUxx2BxoFoI",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Métaphore, comparaison, personnification, hyperbole, antithèse, litote ; discours direct, indirect et indirect libre ; points de vue…",
          ar: "ملخص الدرس بالعربية: الاستعارة والتشبيه والتشخيص والمبالغة والطباق والكناية؛ الكلام المباشر وغير المباشر والحر؛ وجهة النظر الداخلية والخارجية والعالم بكل شيء…",
        },
      },
      {
        title: "La focalisation (point de vue) — exercices d'application",
        titleAr: "وجهة النظر السردية — تمارين تطبيقية",
        channel: "khadija Aamaliche",
        youtubeId: "Vr752I5G0Vk",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Métaphore, comparaison, personnification, hyperbole, antithèse, litote ; discours direct, indirect et indirect libre ; points de vue…",
          ar: "ملخص الدرس بالعربية: الاستعارة والتشبيه والتشخيص والمبالغة والطباق والكناية؛ الكلام المباشر وغير المباشر والحر؛ وجهة النظر الداخلية والخارجية والعالم بكل شيء…",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: سورة يوسف : المضامين والقيم والأحكام. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: سورة يوسف : المضامين والقيم والأحكام. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "سورة يوسف الأولى باك: ملخص وتمارين محلولة",
        channel: "تلاوة مباركة",
        youtubeId: "_yB_65rPfOg",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: سورة يوسف : المضامين والقيم والأحكام. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: سورة يوسف : المضامين والقيم والأحكام. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "الإيمان والعلم والفلسفة: مراجعة وأسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "r3hb-TsCnig",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "مدخل التزكية: مراجعة سريعة وتطبيقات",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "JzoZcPgea8I",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "صلح الحديبية وفتح مكة: دروس وعبر مع أسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "mCtVUY3v7h4",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "عثمان بن عفان: قوة البذل والحياء مع أسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "29AFAddnCjk",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "مدخل الاستجابة: مراجعة سريعة وتطبيقات",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "Q2LMa9fGfuM",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "رعاية الأطفال وحقوقهم: ملخص وأسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "Za-b_s7Ytpk",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "حق الغير: العفة والحياء مع أسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "Fehfxy467Bo",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "مدخل القسط: مراجعة سريعة وتطبيقات",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "_Cu0lr-9C10",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "العفو والتسامح: مراجعة وأسئلة تطبيقية",
        channel: "قناة سلم النجاح التعليمية (Sullam El najah channel)",
        youtubeId: "B1bvRaVz88Q",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "مدخل الحكمة: مراجعة سريعة وتطبيقات",
        channel: "Sohaib Lmouleh صهيب لمولح",
        youtubeId: "pGPa0q0MOcE",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة أنواع الخطاب. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة أنواع الخطاب. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "الخطاب الصحفي: تصحيح الامتحان الجهوي",
        channel: "الأستاذة خديجة عزيزي",
        youtubeId: "VOXMhKCwv0U",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة أنواع الخطاب. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة أنواع الخطاب. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "الخطاب السياسي: تصحيح نموذج امتحان جهوي",
        channel: "Tafassil 24 TV",
        youtubeId: "zG5f_rpQBm4",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة أنواع الخطاب. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة أنواع الخطاب. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "الإنسان والتكنولوجيا: تمارين مع التصحيح",
        channel: "موقع الدعم المدرسي",
        youtubeId: "ATNygX_LWeU",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "الإنسان ومشاكل الهجرة: درس وتصحيح امتحان جهوي",
        channel: "قناة أبو ريحانة التعليمية",
        youtubeId: "JyrpYVyaUvc",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة مفاهيم. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة مفاهيم. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "مفهوم التواصل: تصحيح امتحان جهوي",
        channel: "Fa'ida +",
        youtubeId: "7HBvsfoGQTs",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة مفاهيم. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة مفاهيم. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "مفهوم الإبداع: درس وتصحيح امتحان جهوي",
        channel: "قناة أبو ريحانة التعليمية",
        youtubeId: "htab9Dacjq8",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة مفاهيم. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة مفاهيم. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة القيم الإنسانية في الشعر العربي. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة القيم الإنسانية في الشعر العربي. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "قيمة التسامح في الشعر العربي: درس وتصحيح",
        channel: "قناة أبو ريحانة التعليمية",
        youtubeId: "Roc2F3j0Ecs",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة القيم الإنسانية في الشعر العربي. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة القيم الإنسانية في الشعر العربي. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "الشعر في الامتحانات الجهوية: تصحيح نماذج",
        channel: "قناة اللغة العربية ذ أحمد دامو",
        youtubeId: "R85_gBw-mzY",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: مجزوءة القيم الإنسانية في الشعر العربي. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: مجزوءة القيم الإنسانية في الشعر العربي. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: علوم اللغة (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: علوم اللغة (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "العدد: شرح الدرس وتمارين وامتحانات جهوية",
        channel: "mourad kamouss مراد كموس",
        youtubeId: "cGYz4_YzArw",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: علوم اللغة (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: علوم اللغة (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "علوم اللغة: تمارين تطبيقية للجهوي",
        channel: "لغة عربية وتوجيه الأستاذ محمد",
        youtubeId: "3uhHWQnZ_yE",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: علوم اللغة (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: علوم اللغة (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: التعبير والإنشاء (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: التعبير والإنشاء (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "مهارة تحليل صورة: تمرين تطبيقي خطوة بخطوة",
        channel: "📚قناة الدعم بامتياز",
        youtubeId: "CDPhaQh-pqg",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: التعبير والإنشاء (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: التعبير والإنشاء (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "تحليل صورة في التعبير والإنشاء: الامتحان الجهوي",
        channel: "Driss DOTCOM",
        youtubeId: "87rLARDQK0I",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: التعبير والإنشاء (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: التعبير والإنشاء (الأولى باك). ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الولايات المتحدة الأمريكية : قوة اقتصادية عظمى. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الولايات المتحدة الأمريكية : قوة اقتصادية عظمى. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "الولايات المتحدة الأمريكية: تصحيح تمرين الجغرافيا",
        channel: "الإعداد في الاجتماعيات",
        youtubeId: "KfeUgaX1Luo",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: الولايات المتحدة الأمريكية : قوة اقتصادية عظمى. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الولايات المتحدة الأمريكية : قوة اقتصادية عظمى. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الاتحاد الأوروبي : نحو اندماج شامل. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الاتحاد الأوروبي : نحو اندماج شامل. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "الاتحاد الأوروبي نحو اندماج شامل: درس الامتحان الجهوي",
        channel: "حنان موكادور hanane mogador",
        youtubeId: "WTRo0Ejs5NE",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: الاتحاد الأوروبي : نحو اندماج شامل. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الاتحاد الأوروبي : نحو اندماج شامل. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "أهم أفكار الدرس: الصين : قوة اقتصادية صاعدة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الصين : قوة اقتصادية صاعدة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
      },
      {
        title: "الصين قوة اقتصادية صاعدة: جغرافيا الأولى باك",
        channel: "Driss DOTCOM",
        youtubeId: "_VJnCzJ3i10",
        lang: "ar",

        takeaway: {
          fr: "أهم أفكار الدرس: الصين : قوة اقتصادية صاعدة. ركّز على الأمثلة والتمارين في الفيديو.",
          ar: "أهم أفكار الدرس: الصين : قوة اقتصادية صاعدة. ركّز على الأمثلة والتمارين في الفيديو.",
        },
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

        takeaway: {
          fr: "À retenir : Avancement x, réactif limitant, avancement maximal et bilan de matière.",
          ar: "ملخص الدرس بالعربية: التقدم x، المتفاعل المحد، التقدم الأقصى والحصيلة المادية.",
        },
      },
      {
        title: "Suivi d'une transformation chimique — exercice corrigé 1ère Bac",
        titleAr: "تتبع تحول كيميائي — تمرين مصحح الأولى باك",
        channel: "Comprendre la physique-maria-",
        youtubeId: "5RxgnhbMZYI",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Avancement x, réactif limitant, avancement maximal et bilan de matière.",
          ar: "ملخص الدرس بالعربية: التقدم x، المتفاعل المحد، التقدم الأقصى والحصيلة المادية.",
        },
      },
      {
        title: "Tableau d'avancement — série d'exercices 1ère Bac",
        titleAr: "جدول التقدم — سلسلة تمارين الأولى باك",
        channel: "AdrarPhysic",
        youtubeId: "1KuXNmNhCq8",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Tableau d'avancement et suivi d'une transformation chimique — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: جدول التقدم وتتبع تحول كيميائي مع أمثلة وتمارين تطبيقية.",
        },
      },
      {
        title: "Suivi d'une transformation chimique — correction d'exercice",
        titleAr: "تتبع تحول كيميائي — تصحيح تمرين",
        channel: "PC au lycée",
        youtubeId: "Hh7kWAHYdKc",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Tableau d'avancement et suivi d'une transformation chimique — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: جدول التقدم وتتبع تحول كيميائي مع أمثلة وتمارين تطبيقية.",
        },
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

        takeaway: {
          fr: "À retenir : Loi de Coulomb, champ électrique créé par une charge et champ uniforme entre deux plaques.",
          ar: "ملخص الدرس بالعربية: قانون كولوم، المجال الكهربائي الذي تُنشئه شحنة، والمجال المنتظم بين صفيحتين.",
        },
      },
      {
        title: "Champ électrostatique — exercice corrigé 1ère Bac",
        titleAr: "المجال الكهربائي السكوني — تمرين مصحح الأولى باك",
        channel: "Comprendre la physique-maria-",
        youtubeId: "pskl4XAcnQU",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Loi de Coulomb, champ électrique créé par une charge et champ uniforme entre deux plaques.",
          ar: "ملخص الدرس بالعربية: قانون كولوم، المجال الكهربائي الذي تُنشئه شحنة، والمجال المنتظم بين صفيحتين.",
        },
      },
      {
        title: "Champ électrostatique — série d'exercices 1 (arabe)",
        titleAr: "المجال الكهرساكن — سلسلة تمارين 1",
        channel: "AdrarPhysic",
        youtubeId: "WpNFjZa0iSA",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Champ électrostatique — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: المجال الكهربائي السكوني (الكهرساكن) مع أمثلة وتمارين تطبيقية.",
        },
      },
      {
        title: "Champ électrostatique — série d'exercices 2 (arabe)",
        titleAr: "المجال الكهرساكن — سلسلة تمارين 2",
        channel: "AdrarPhysic",
        youtubeId: "DKYQUnCPEj8",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Champ électrostatique — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: المجال الكهربائي السكوني (الكهرساكن) مع أمثلة وتمارين تطبيقية.",
        },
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

        takeaway: {
          fr: "À retenir : Champ créé par un courant, force magnétique et force de Laplace.",
          ar: "ملخص الدرس بالعربية: المجال المغناطيسي المحدث من طرف تيار كهربائي، القوة المغناطيسية وقوة لابلاس.",
        },
      },
      {
        title: "Force de Laplace — exercice corrigé 1ère Bac",
        titleAr: "قوة لابلاس — تمرين مصحح الأولى باك",
        channel: "pc with Yacine",
        youtubeId: "YSsYbvYVaxA",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Champ créé par un courant, force magnétique et force de Laplace.",
          ar: "ملخص الدرس بالعربية: المجال المغناطيسي المحدث من طرف تيار كهربائي، القوة المغناطيسية وقوة لابلاس.",
        },
      },
      {
        title: "Champ magnétique créé par un courant — correction d'exercice",
        titleAr: "المجال المغناطيسي المحدث من طرف تيار كهربائي — تصحيح تمرين",
        channel: "PC au lycée",
        youtubeId: "MNcM8aBGBxw",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Champ magnétique — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: المجال المغناطيسي مع أمثلة وتمارين تطبيقية.",
        },
      },
      {
        title: "Champ magnétique — exercices 1ère Bac (arabe)",
        titleAr: "المجال المغناطيسي — تمارين الأولى باك",
        channel: "PC au lycée",
        youtubeId: "jCY99P9kSII",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Champ magnétique — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: المجال المغناطيسي مع أمثلة وتمارين تطبيقية.",
        },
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

        takeaway: {
          fr: "À retenir : Glycémie, îlots de Langerhans, insuline, glucagon, foie, muscles et rétrocontrôle.",
          ar: "ملخص الدرس بالعربية: نسبة السكر في الدم، جزر لانجرهانز، الأنسولين، الغلوكاغون، الكبد، العضلات والتغذية الراجعة.",
        },
      },
      {
        title: "Régulation de la glycémie — exercice corrigé",
        titleAr: "تنظيم نسبة السكر في الدم — تمرين مصحح",
        channel: "نور المعرفة SVT",
        youtubeId: "DhpPAc51IA4",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Glycémie, îlots de Langerhans, insuline, glucagon, foie, muscles et rétrocontrôle.",
          ar: "ملخص الدرس بالعربية: نسبة السكر في الدم، جزر لانجرهانز، الأنسولين، الغلوكاغون، الكبد، العضلات والتغذية الراجعة.",
        },
      },
      {
        title: "Communication hormonale — série d'exercices 1ère Bac",
        titleAr: "التواصل الهرموني — سلسلة تمارين الأولى باك",
        channel: "abdelilah dannoun svt",
        youtubeId: "Ge1gNJE_0VU",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Communication hormonale : régulation de la glycémie — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: التواصل الهرموني: تنظيم نسبة السكر في الدم مع أمثلة وتمارين تطبيقية.",
        },
      },
      {
        title: "Communication hormonale — exercices corrigés 1ère Bac",
        titleAr: "التواصل الهرموني — تمارين محلولة الأولى باك",
        channel: "abdltif Salim",
        youtubeId: "DbfwBnoNhO4",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Communication hormonale : régulation de la glycémie — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: التواصل الهرموني: تنظيم نسبة السكر في الدم مع أمثلة وتمارين تطبيقية.",
        },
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

        takeaway: {
          fr: "À retenir : Excitabilité, conductibilité, potentiel de repos et d'action, propagation et transmission synaptique.",
          ar: "ملخص الدرس بالعربية: الاستثارة، التوصيل، كمون الراحة وكمون العمل، الانتشار والانتقال المشبكي.",
        },
      },
      {
        title: "Potentiel d'action — correction détaillée",
        titleAr: "كمون العمل — تصحيح مفصل",
        channel: "ÉCOLE DU FUTUR",
        youtubeId: "9xhUns17-8w",
        lang: "fr",

        takeaway: {
          fr: "À retenir : Excitabilité, conductibilité, potentiel de repos et d'action, propagation et transmission synaptique.",
          ar: "ملخص الدرس بالعربية: الاستثارة، التوصيل، كمون الراحة وكمون العمل، الانتشار والانتقال المشبكي.",
        },
      },
      {
        title: "Communication nerveuse — série d'exercices, exercice 1",
        titleAr: "التواصل العصبي — سلسلة تمارين، تمرين 1",
        channel: "DALAA للعلوم",
        youtubeId: "9fS-sICoEzI",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Communication nerveuse : neurone, potentiel d'action et synapse — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: التواصل العصبي: العصبون، كمون العمل والمشبك مع أمثلة وتمارين تطبيقية.",
        },
      },
      {
        title: "Coordination neuro-hormonale — exercices et révision",
        titleAr: "التنسيق العصبي الهرموني — تمارين ومراجعة",
        channel: "Ikram science & إكرام للعلوم",
        youtubeId: "OQEVE3r76-M",
        lang: "ar",

        takeaway: {
          fr: "En arabe : Communication nerveuse : neurone, potentiel d'action et synapse — explications, exemples et méthode de révision.",
          ar: "شرح بالعربية: التواصل العصبي: العصبون، كمون العمل والمشبك مع أمثلة وتمارين تطبيقية.",
        },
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
