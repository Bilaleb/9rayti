import type { Lesson } from "../types";

export const LESSONS_SI: Lesson[] = [
  {
    slug: "si-2bac",
    subject: "si",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Sciences de l'Ingénieur 2ème Bac", ar: "علوم المهندس 2ème Bac", dar: "SI 2bac" },
    summary: { fr: "Analyse et conception de systèmes, automatique, mécanique, électronique.", ar: "تحليل وتصميم الأنظمة، الأتمتة، الميكانيك، الإلكترونيات.", dar: "SI 2bac" },
    minutes: 7,
    module: "Sciences de l'Ingénieur",
    fiche: { fr: String.raw`- Analyse fonctionnelle : Cahier des charges, diagramme pieuvre, fonctions principales/contraintes.
- Automatique : Boucle ouverte/fermée, régulation PID, capteurs, actionneurs.
- Mécanique : Transmission de puissance, engrenages, poulies, arbres, roulements.
- Électronique : Amplificateurs, filtres, convertisseurs, microcontrôleurs.`, ar: String.raw`- التحليل الوظيفي: دفتر التحملات، مخطط الأخطبوط، الوظائف الرئيسية/القيود.
- الأتمتة: حلقة مفتوحة/مغلقة، تنظيم PID، مستشعرات، مشغلات.
- الميكانيك: نقل القدرة، تروس، بكرات، محاور، محامل.
- الإلكترونيات: مكبرات، مرشحات، محولات، متحكمات دقيقة.` },
    chunks: [
      {
        title: "Analyse fonctionnelle",
        body: String.raw`Cahier des charges, diagramme pieuvre, fonctions principales/contraintes.`,
        checkpoint: {
          q: "Le diagramme pieuvre sert à :",
          options: ["identifier les fonctions", "dessiner", "calculer", "programmer"],
          answer: 0,
          explain: "Identifier les fonctions.",
        },
      },
      {
        title: "Automatique",
        body: String.raw`Boucle ouverte/fermée, régulation PID, capteurs, actionneurs.`,
        checkpoint: {
          q: "Un capteur mesure :",
          options: ["une grandeur physique", "un courant", "une tension", "une force"],
          answer: 0,
          explain: "Une grandeur physique.",
        },
      },
      {
        title: "Mécanique",
        body: String.raw`Transmission de puissance, engrenages, poulies, arbres, roulements.`,
        checkpoint: {
          q: "Un engrenage transmet :",
          options: ["puissance", "chaleur", "lumière", "son"],
          answer: 0,
          explain: "Puissance.",
        },
      },
      {
        title: "Électronique",
        body: String.raw`Amplificateurs, filtres, convertisseurs, microcontrôleurs.`,
        checkpoint: {
          q: "Un microcontrôleur est :",
          options: ["un ordinateur embarqué", "un moteur", "un capteur", "un actionneur"],
          answer: 0,
          explain: "Un ordinateur embarqué.",
        },
      },
    ],
    extra: [
      {
        q: "SI remplace SVT pour :",
        options: ["SM-B", "SM-A", "PC", "SVT"],
        answer: 0,
        explain: "SM-B.",
      },
    ],
    videos: [
      {
        title: { fr: "Analyse fonctionnelle", ar: "التحليل الوظيفي", dar: "Analyse" },
        url: "https://www.youtube.com/results?search_query=sciences+ingénieur+analyse+fonctionnelle",
      },
      {
        title: { fr: "Automatique", ar: "الأتمتة", dar: "Automatique" },
        url: "https://www.youtube.com/results?search_query=sciences+ingénieur+automatique",
      },
    ],
  },
];