import type { Lesson } from "../types";

export const LESSONS_BAC: Lesson[] = [
  {
    slug: "philo-connaissance",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "La connaissance", ar: "المعرفة", dar: "La connaissance" },
    summary: { fr: "Sources et limites de la connaissance humaine.", ar: "مصادر المعرفة وحدودها.", dar: "Sources et limites de la connaissance." },
    minutes: 6,
    chunks: [
      {
        title: "Les sources de la connaissance",
        body: String.raw`La connaissance peut venir de plusieurs sources :\n\n- **Les sens** : l'expérience sensible.\n- **La raison** : la déduction et le calcul.\n- **L'intuition** : la saisie immédiate.\n- **La tradition** : l'héritage culturel.\n\nChaque source a ses forces et ses limites : les sens peuvent se tromper, la raison peut être abstraite, l'intuition est subjective.`,
        checkpoint: {
          q: "Quelle source de connaissance est la plus liée à l'expérience sensible ?",
          options: ["La raison", "Les sens", "L'intuition", "La tradition"],
          answer: 1,
          explain: "Les sens sont la porte d'entrée de l'expérience sensible.",
        },
      },
      {
        title: "Le doute et la certitude",
        body: String.raw`Descartes utilise le doute méthodique pour fonder la certitude : « Je pense, donc je suis ».\n\nLe doute n'est pas une fin mais un outil pour distinguer le vrai du faux.\n\n> Une connaissance est certaine lorsqu'elle résiste au doute radical.`,
        checkpoint: {
          q: "La phrase « Je pense, donc je suis » illustre :",
          options: ["Le scepticisme", "La certitude fondamentale", "L'empirisme", "Le relativisme"],
          answer: 1,
          explain: "C'est le premier principe indubitable posé par Descartes.",
        },
      },
    ],
    extra: [
      {
        q: "L'empirisme affirme que la connaissance vient :",
        options: ["De la raison seule", "De l'expérience", "De la révélation", "De l'intuition"],
        answer: 1,
        explain: "L'empirisme fait de l'expérience la source principale du savoir.",
      },
    ],
    videos: [
      { title: { fr: "La connaissance — chapitre 1", ar: "المعرفة — الفصل 1", dar: "La connaissance — chapitre 1" }, url: "https://www.youtube.com/results?search_query=philosophie+bac+connaissance" },
      { title: { fr: "Le doute cartésien", ar: "الشك الديكارتي", dar: "Le doute cartésien" }, url: "https://www.youtube.com/results?search_query=doute+cartesien+bac" },
    ],
  },
  {
    slug: "philo-liberte",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "La liberté", ar: "الحرية", dar: "La liberté" },
    summary: { fr: "Déterminisme et liberté : le débat philosophique.", ar: "الحتمية والحرية: Debat philosophique.", dar: "Déterminisme et liberté." },
    minutes: 6,
    chunks: [
      {
        title: "Le déterminisme",
        body: String.raw`Le déterminisme affirme que tout événement a une cause. Dans ce cadre, la liberté serait une illusion.

**Exemples** : déterminisme physique, psychologique, social.

> Si tout est causé, peut-on vraiment choisir ?`,
        checkpoint: {
          q: "Le déterminisme nie :",
          options: ["La causalité", "La liberté", "La raison", "L'expérience"],
          answer: 1,
          explain: "Le déterminisme met en doute l'existence d'un choix libre.",
        },
      },
      {
        title: "La liberté comme autonomie",
        body: String.raw`Kant définit la liberté comme autonomie : se donner à soi-même sa propre loi.

Être libre, ce n'est pas faire ce que l'on veut, mais agir selon la raison.

**Liberté négative** (absence de contrainte) vs **liberté positive** (capacité d'agir).`,
        checkpoint: {
          q: "Pour Kant, la liberté est :",
          options: ["L'absence de lois", "L'autonomie", "Le hasard", "La contrainte"],
          answer: 1,
          explain: "L'autonomie est la capacité de se donner sa propre loi morale.",
        },
      },
    ],
    extra: [
      {
        q: "Le libre arbitre suppose :",
        options: ["Une causalité totale", "La possibilité de choisir", "L'absence de raison", "Le hasard pur"],
        answer: 1,
        explain: "Le libre arbitre pose que l'agent peut choisir entre plusieurs options.",
      },
    ],
    videos: [
      { title: { fr: "La liberté — déterminisme", ar: "الحرية — الحتمية", dar: "La liberté — déterminisme" }, url: "https://www.youtube.com/results?search_query=philosophie+bac+liberte+determinisme" },
      { title: { fr: "Kant et l'autonomie", ar: "كانت والأتمة", dar: "Kant et l'autonomie" }, url: "https://www.youtube.com/results?search_query=kant+liberte+autonomie+bac" },
    ],
  },
];
