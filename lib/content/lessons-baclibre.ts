import type { Lesson } from "../types";

export const LESSONS_BACLIBRE: Lesson[] = [
  {
    slug: "fr-baclibre-oeuvres",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Bac Libre : œuvres françaises", ar: "Bac Libre : المؤلفات الفرنسية", dar: "Bac Libre : œuvres" },
    summary: { fr: "Candide, Il était une fois un vieux couple heureux, Le Père Goriot.", ar: "كانديد، كان يا ما كان زوجان عجوزان سعيدان، الأب غوريو.", dar: "Bac Libre œuvres" },
    minutes: 7,
    module: "Littérature",
    fiche: { fr: String.raw`- Candide (Voltaire) : Conte philosophique satirique. Optimisme de Pangloss. Critique de la société…
- Il était une fois un vieux couple heureux (Khaïr-Eddine) : Roman marocain. Vieillesse, amour…
- Le Père Goriot (Balzac) : Réalisme. Paris, société, ambition, sacrifice paternel. Vautrin…
- Langue et production écrite : Figures de style, focalisation, registres, champs lexicaux, texte…`, ar: String.raw`- كانديد (فولتير): حكاية فلسفية ساخرة. تفاؤل بانغلوس. نقد المجتمع والحرب.
- كان يا ما كان زوجان عجوزان سعيدان (خير الدين): رواية مغربية. الشيخوخة، الحب، الذاكرة.
- الأب غوريو (بالزاك): واقعية. باريس، المجتمع، الطموح، تضحية الأب.
- لغة وإنتاج كتابي: صور أسلوبية، بؤرة سردية، سجلات، حقول معجمية.` },
    chunks: [
      {
        title: "Candide (Voltaire)",
        body: String.raw`Conte philosophique satirique. Optimisme de Pangloss. Critique de la société et de la guerre.`,
        checkpoint: {
          q: "Auteur de Candide :",
          options: ["Voltaire", "Balzac", "Hugo", "Zola"],
          answer: 0,
          explain: "Voltaire.",
        },
      },
      {
        title: "Il était une fois un vieux couple heureux (Khaïr-Eddine)",
        body: String.raw`Roman marocain. Vieillesse, amour, mémoire, critique sociale.`,
        checkpoint: {
          q: "Khaïr-Eddine est un auteur :",
          options: ["marocain", "français", "algérien", "tunisien"],
          answer: 0,
          explain: "Marocain.",
        },
      },
      {
        title: "Le Père Goriot (Balzac)",
        body: String.raw`Réalisme. Paris, société, ambition, sacrifice paternel. Vautrin, Rastignac.`,
        checkpoint: {
          q: "Balzac est associé au :",
          options: ["réalisme", "romantisme", "surréalisme", "classicisme"],
          answer: 0,
          explain: "Réalisme.",
        },
      },
      {
        title: "Langue et production écrite",
        body: String.raw`Figures de style, focalisation, registres, champs lexicaux, texte argumentatif.`,
        checkpoint: {
          q: "La focalisation désigne :",
          options: ["point de vue narratif", "temps du récit", "personnage", "lieu"],
          answer: 0,
          explain: "Point de vue narratif.",
        },
      },
    ],
    extra: [
      {
        q: "Un texte argumentatif vise à :",
        options: ["convaincre", "raconter", "décrire", "expliquer"],
        answer: 0,
        explain: "Convaincre.",
      },
    ],
    videos: [
      {
        title: { fr: "Candide", ar: "كانديد", dar: "Candide" },
        url: "https://www.youtube.com/results?search_query=Candide+Voltaire+résumé",
      },
      {
        title: { fr: "Père Goriot", ar: "الأب غوريو", dar: "Père Goriot" },
        url: "https://www.youtube.com/results?search_query=Père+Goriot+Balzac+résumé",
      },
    ],
  },
  {
    slug: "fr-baclibre-traduction",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Bac Libre : traduction scientifique", ar: "Bac Libre : الترجمة العلمية", dar: "Bac Libre : traduction" },
    summary: { fr: "Traduction de termes et textes scientifiques entre arabe et français.", ar: "ترجمة مصطلحات ونصوص علمية بين العربية والفرنسية.", dar: "Bac Libre : traduction" },
    minutes: 5,
    module: "Littérature",
    fiche: { fr: String.raw`- Stratégies de traduction : Traduction littérale, adaptation, équivalence. Vocabulaire…
- Termes scientifiques : Exemples : dérivée = اشتقاق، force = قوة، cellule = خلية، mole = مول.`, ar: String.raw`- استراتيجيات الترجمة: ترجمة حرفية، تكييف، معادلة. مفردات.
- مصطلحات علمية: مشتقة = dérivée، قوة = force، خلية = cellule، مول = mole.` },
    chunks: [
      {
        title: "Stratégies de traduction",
        body: String.raw`Traduction littérale, adaptation, équivalence. Vocabulaire scientifique (math, physique, chimie, SVT).`,
        checkpoint: {
          q: "La traduction littérale :",
          options: ["mot à mot", "sens général", "adaptation culturelle", "résumé"],
          answer: 0,
          explain: "Mot à mot.",
        },
      },
      {
        title: "Termes scientifiques",
        body: String.raw`Exemples : dérivée = اشتقاق، force = قوة، cellule = خلية، mole = مول.`,
        checkpoint: {
          q: "Cellule se traduit par :",
          options: ["خلية", "ذرة", "جزيء", "أنسجة"],
          answer: 0,
          explain: "خلية.",
        },
      },
    ],
    extra: [
      {
        q: "La traduction exige :",
        options: ["connaissance des deux langues", "une seule langue", "pas de dictionnaire", "ignorer le contexte"],
        answer: 0,
        explain: "Connaissance des deux langues.",
      },
    ],
    videos: [
      {
        title: { fr: "Traduction scientifique", ar: "الترجمة العلمية", dar: "Traduction" },
        url: "https://www.youtube.com/results?search_query=traduction+scientifique+arabe+français",
      },
    ],
  },
];