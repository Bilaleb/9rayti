import type { Lang, Lesson, Localized, SubjectId } from "../types";

export type Subject = {
  id: SubjectId;
  name: Localized;
  emoji: string;
  color: string;
  bg: string;
  /**
   * Matières enseignées en arabe au lycée marocain (philosophie, arabe,
   * histoire-géographie). Leurs leçons restent en arabe quelle que soit la
   * langue de l'interface : on ne les traduit jamais en français.
   */
  arabicOnly?: boolean;
  /**
   * Matière enseignée en anglais : ses leçons restent en anglais quelle que
   * soit la langue de l'interface.
   */
  englishOnly?: boolean;
  /**
   * Matière enseignée en français uniquement (SM/SE/SGC) : son contenu reste
   * en français même si l'interface est en arabe. Jamais de version arabe.
   */
  frenchOnly?: boolean;
};

/** Vrai si la matière est enseignée en arabe : son contenu reste en arabe. */
export function isArabicSubject(id: SubjectId): boolean {
  return SUBJECTS.find((s) => s.id === id)?.arabicOnly === true;
}

/** Vrai si la matière est enseignée en anglais : son contenu reste en anglais. */
export function isFrenchOnlySubject(id: SubjectId): boolean {
  return SUBJECTS.find((s) => s.id === id)?.frenchOnly === true;
}

/** خيار عربي réservé aux Sciences Expérimentales (PC/SVT, et 1ère Bac Sciences Expérimentales). */
export function canUseArabicOption(track?: string | null): boolean {
  return track === "pc" || track === "svt" || track === "sciExp";
}

/**
 * Langue du contenu d'affichage : l'arabe pour le PC/SVT en خيار عربي,
 * même quand l'interface reste en français. À passer à pickFor.
 */
export function contentLangFor(
  lang: Lang,
  profile?: { track?: string | null; arabicOption?: boolean } | null
): Lang {
  return lang === "ar" ||
    (!!profile?.arabicOption && canUseArabicOption(profile.track))
    ? "ar"
    : "fr";
}

export function isEnglishSubject(id: SubjectId): boolean {
  return SUBJECTS.find((s) => s.id === id)?.englishOnly === true;
}

/**
 * Libellé à afficher pour une matière : les matières enseignées en arabe
 * gardent leur nom et leur contenu arabes, quelle que soit la langue de
 * l'interface.
 */
export function pickFor(
  id: SubjectId,
  value: Localized,
  lang: Lang,
  track?: string | null
): string {
  if (isArabicSubject(id)) return value.ar;
  if (isEnglishSubject(id)) return value.fr;
  if (isFrenchOnlySubject(id)) return value.fr;
  // Math/PC/SVT: Arabic label only for PC/SVT with the Arabic option; SM stays French.
  if (id === "math" || id === "pc" || id === "svt") {
    if (track && !canUseArabicOption(track)) return value.fr;
  }
  return value[lang] ?? value.fr;
}

/**
 * Unified language decision for a lesson's display (title, summary, body).
 * Returns the localized title/summary strings plus the content language and
 * text direction, so cards and detail views agree.
 *
 * - Arabic-only subjects: always Arabic / rtl.
 * - French-only or English subjects: always French / ltr.
 * - Math / PC / SVT: Arabic / rtl only when the خيار عربي option is on and
 *   the track allows it; otherwise French / ltr.
 * - Other subjects: follow the UI language.
 */
export type LocalizedLesson = {
  title: string;
  summary: string;
  contentLang: Lang;
  dir: "ltr" | "rtl";
};

export function getLocalizedLesson(
  lesson: Lesson,
  opts: { uiLang: Lang; arabicOption?: boolean | null; track?: string | null }
): LocalizedLesson {
  const { uiLang, arabicOption, track } = opts;
  const subject = lesson.subject;
  if (isArabicSubject(subject)) {
    return { title: lesson.title.ar, summary: lesson.summary.ar, contentLang: "ar", dir: "rtl" };
  }
  if (isFrenchOnlySubject(subject)) {
    return { title: lesson.title.fr, summary: lesson.summary.fr, contentLang: "fr", dir: "ltr" };
  }
  if (isEnglishSubject(subject)) {
    return { title: lesson.title.fr, summary: lesson.summary.fr, contentLang: "fr", dir: "ltr" };
  }
  if (subject === "math" || subject === "pc" || subject === "svt") {
    const canAr = !!arabicOption && canUseArabicOption(track);
    if (canAr) {
      return { title: lesson.title.ar, summary: lesson.summary.ar, contentLang: "ar", dir: "rtl" };
    }
    return { title: lesson.title.fr, summary: lesson.summary.fr, contentLang: "fr", dir: "ltr" };
  }
  if (uiLang === "ar") {
    return { title: lesson.title.ar, summary: lesson.summary.ar, contentLang: "ar", dir: "rtl" };
  }
  return { title: lesson.title.fr, summary: lesson.summary.fr, contentLang: "fr", dir: "ltr" };
}

export const SUBJECTS: Subject[] = [
  {
    id: "math",
    name: { fr: "Mathématiques", ar: "الرياضيات", dar: "Maths" },
    emoji: "📐",
    color: "#2563EB",
    bg: "#EFF6FF",
  },
  {
    id: "pc",
    name: { fr: "Physique-Chimie", ar: "الفيزياء والكيمياء", dar: "Physique-Chimie" },
    emoji: "⚛️",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    id: "svt",
    name: { fr: "SVT", ar: "علوم الحياة والأرض", dar: "SVT" },
    emoji: "🧬",
    color: "#059669",
    bg: "#ECFDF5",
  },
  {
    id: "philo",
    name: { fr: "Philosophie", ar: "الفلسفة", dar: "Philo" },
    emoji: "🧠",
    color: "#B45309",
    bg: "#FFFBEB",
    arabicOnly: true,
  },
  {
    id: "fr",
    name: { fr: "Français", ar: "الفرنسية", dar: "Français" },
    emoji: "🇫🇷",
    color: "#DB2777",
    bg: "#FDF2F8",
  },
  {
    id: "ar",
    name: { fr: "اللغة العربية", ar: "اللغة العربية", dar: "اللغة العربية" },
    emoji: "🕌",
    color: "#0F766E",
    bg: "#F0FDFA",
    arabicOnly: true,
  },
  {
    id: "histgeo",
    name: {
      fr: "Histoire-Géographie",
      ar: "التاريخ والجغرافيا",
      dar: "Tarikh w jougrafiya",
    },
    emoji: "🌍",
    color: "#92400E",
    bg: "#FEF3C7",
    arabicOnly: true,
  },
  {
    id: "en",
    name: { fr: "Anglais", ar: "الإنجليزية", dar: "English" },
    emoji: "🇬🇧",
    color: "#0284C7",
    bg: "#F0F9FF",
    englishOnly: true,
  },
  {
    id: "eco",
    name: { fr: "Économie", ar: "الاقتصاد", dar: "Économie" },
    emoji: "📈",
    color: "#16A34A",
    bg: "#F0FDF4",
    frenchOnly: true,
  },
  {
    id: "gestion",
    name: { fr: "Gestion & Comptabilité", ar: "التسيير والمحاسبة", dar: "Gestion" },
    emoji: "🧾",
    color: "#CA8A04",
    bg: "#FEFCE8",
    frenchOnly: true,
  },
  {
    id: "islamique",
    name: { fr: "Éducation Islamique", ar: "التربية الإسلامية", dar: "Islamique" },
    emoji: "☪️",
    color: "#15803D",
    bg: "#F0FDF4",
    arabicOnly: true,
  },
  {
    id: "si",
    name: { fr: "Sciences de l'Ingénieur", ar: "علوم المهندس", dar: "SI" },
    emoji: "⚙️",
    color: "#0369A1",
    bg: "#E0F2FE",
    frenchOnly: true,
  },
  {
    id: "traduction",
    name: { fr: "Traduction", ar: "الترجمة", dar: "Traduction" },
    emoji: "🌐",
    color: "#9333EA",
    bg: "#F3E8FF",
    arabicOnly: true,
  },
];

export function getSubject(id: SubjectId): Subject {
  return SUBJECTS.find((s) => s.id === id) ?? SUBJECTS[0];
}
