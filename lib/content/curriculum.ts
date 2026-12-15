import type { SubjectId, Track } from "../types";

export type ExamType = "regional" | "national";

export type CoeffRow = {
  subject: SubjectId | string;
  label: { fr: string; ar: string };
  coeff: number;
  note?: string;
};

export type TrackCoefficients = {
  track: Track;
  label: { fr: string; ar: string };
  regional: CoeffRow[];
  national: CoeffRow[];
};

export const TRACK_COEFFICIENTS: TrackCoefficients[] = [
  {
    track: "pc",
    label: { fr: "Sciences Physiques (PC)", ar: "علوم فيزيائية" },
    regional: [
      { subject: "ar", label: { fr: "Langue arabe", ar: "اللغة العربية" }, coeff: 2 },
      { subject: "fr", label: { fr: "Français", ar: "الفرنسية" }, coeff: 4 },
      { subject: "islamique", label: { fr: "Éducation islamique", ar: "التربية الإسلامية" }, coeff: 2 },
      { subject: "histgeo", label: { fr: "Histoire-Géographie", ar: "التاريخ والجغرافيا" }, coeff: 2 },
      { subject: "fr", label: { fr: "Traduction (candidats libres)", ar: "الترجمة" }, coeff: 2 },
      { subject: "pe", label: { fr: "Éducation physique", ar: "التربية البدنية" }, coeff: 1, note: "Sous réserve de dispense" },
    ],
    national: [
      { subject: "math", label: { fr: "Mathématiques", ar: "الرياضيات" }, coeff: 7 },
      { subject: "pc", label: { fr: "Physique-Chimie", ar: "الفيزياء والكيمياء" }, coeff: 7 },
      { subject: "svt", label: { fr: "SVT", ar: "علوم الحياة والأرض" }, coeff: 5 },
      { subject: "philo", label: { fr: "Philosophie", ar: "الفلسفة" }, coeff: 2 },
      { subject: "en", label: { fr: "Deuxième langue", ar: "اللغة الأجنبية الثانية" }, coeff: 2 },
    ],
  },
  {
    track: "sm",
    label: { fr: "Sciences Maths (SM)", ar: "علوم رياضية" },
    regional: [
      { subject: "ar", label: { fr: "Langue arabe", ar: "اللغة العربية" }, coeff: 2 },
      { subject: "fr", label: { fr: "Français", ar: "الفرنسية" }, coeff: 4 },
      { subject: "islamique", label: { fr: "Éducation islamique", ar: "التربية الإسلامية" }, coeff: 2 },
      { subject: "histgeo", label: { fr: "Histoire-Géographie", ar: "التاريخ والجغرافيا" }, coeff: 2 },
      { subject: "fr", label: { fr: "Traduction (candidats libres)", ar: "الترجمة" }, coeff: 2 },
      { subject: "pe", label: { fr: "Éducation physique", ar: "التربية البدنية" }, coeff: 1, note: "Sous réserve de dispense" },
    ],
    national: [
      { subject: "math", label: { fr: "Mathématiques", ar: "الرياضيات" }, coeff: 9 },
      { subject: "pc", label: { fr: "Physique-Chimie", ar: "الفيزياء والكيمياء" }, coeff: 7 },
      { subject: "svt", label: { fr: "SVT", ar: "علوم الحياة والأرض" }, coeff: 3 },
      { subject: "philo", label: { fr: "Philosophie", ar: "الفلسفة" }, coeff: 2 },
      { subject: "en", label: { fr: "Deuxième langue", ar: "اللغة الأجنبية الثانية" }, coeff: 2 },
    ],
  },
  {
    track: "svt",
    label: { fr: "SVT", ar: "علوم الحياة والأرض" },
    regional: [
      { subject: "ar", label: { fr: "Langue arabe", ar: "اللغة العربية" }, coeff: 2 },
      { subject: "fr", label: { fr: "Français", ar: "الفرنسية" }, coeff: 4 },
      { subject: "islamique", label: { fr: "Éducation islamique", ar: "التربية الإسلامية" }, coeff: 2 },
      { subject: "histgeo", label: { fr: "Histoire-Géographie", ar: "التاريخ والجغرافيا" }, coeff: 2 },
      { subject: "fr", label: { fr: "Traduction (candidats libres)", ar: "الترجمة" }, coeff: 2 },
      { subject: "pe", label: { fr: "Éducation physique", ar: "التربية البدنية" }, coeff: 1, note: "Sous réserve de dispense" },
    ],
    national: [
      { subject: "math", label: { fr: "Mathématiques", ar: "الرياضيات" }, coeff: 7 },
      { subject: "svt", label: { fr: "SVT", ar: "علوم الحياة والأرض" }, coeff: 7 },
      { subject: "pc", label: { fr: "Physique-Chimie", ar: "الفيزياء والكيمياء" }, coeff: 5 },
      { subject: "philo", label: { fr: "Philosophie", ar: "الفلسفة" }, coeff: 2 },
      { subject: "en", label: { fr: "Deuxième langue", ar: "اللغة الأجنبية الثانية" }, coeff: 2 },
    ],
  },
  {
    track: "eco",
    label: { fr: "Économie & Gestion", ar: "علوم اقتصادية" },
    regional: [
      { subject: "ar", label: { fr: "Langue arabe", ar: "اللغة العربية" }, coeff: 2 },
      { subject: "fr", label: { fr: "Français", ar: "الفرنسية" }, coeff: 3 },
      { subject: "islamique", label: { fr: "Éducation islamique", ar: "التربية الإسلامية" }, coeff: 2 },
      { subject: "philo", label: { fr: "Philosophie (SE/SGC, selon le programme du Régional Éco/Gestion)", ar: "الفلسفة (SE/SGC، حسب برنامج الجهوي الاقتصادي)" }, coeff: 2 },
      { subject: "eco", label: { fr: "Droit & Informatique de gestion", ar: "القانون ومعلومات التدبير" }, coeff: 2 },
    ],
    national: [
      { subject: "eco", label: { fr: "Économie générale & statistiques", ar: "الاقتصاد العام والإحصاء" }, coeff: 6, note: "SE 6 · SGC 3" },
      { subject: "gestion", label: { fr: "Comptabilité & mathématiques financières", ar: "المحاسبة والرياضيات المالية" }, coeff: 4, note: "SE 4 · SGC 6" },
      { subject: "gestion", label: { fr: "EOAE — Organisation des entreprises", ar: "EOAE — تنظيم المقاولات" }, coeff: 3, note: "SE 3 · SGC 6" },
      { subject: "math", label: { fr: "Mathématiques", ar: "الرياضيات" }, coeff: 4 },
      { subject: "histgeo", label: { fr: "Histoire-Géographie", ar: "التاريخ والجغرافيا" }, coeff: 3, note: "SE 3 · SGC 2" },
      { subject: "philo", label: { fr: "Philosophie", ar: "الفلسفة" }, coeff: 2 },
      { subject: "en", label: { fr: "Deuxième langue", ar: "اللغة الأجنبية الثانية" }, coeff: 2 },
    ],
  },
  {
    track: "lettres",
    label: { fr: "Lettres & Sciences Humaines", ar: "الآداب والعلوم الإنسانية" },
    regional: [
      { subject: "fr", label: { fr: "Français", ar: "الفرنسية" }, coeff: 4 },
      { subject: "math", label: { fr: "Mathématiques", ar: "الرياضيات" }, coeff: 1 },
      { subject: "islamique", label: { fr: "Éducation islamique", ar: "التربية الإسلامية" }, coeff: 2 },
      { subject: "pe", label: { fr: "Éducation physique", ar: "التربية البدنية" }, coeff: 1, note: "Sous réserve de dispense" },
    ],
    national: [
      { subject: "ar", label: { fr: "Arabe et littérature", ar: "العربية والأدب" }, coeff: 4 },
      { subject: "en", label: { fr: "Deuxième langue", ar: "اللغة الأجنبية الثانية" }, coeff: 4 },
      { subject: "histgeo", label: { fr: "Histoire-Géographie", ar: "التاريخ والجغرافيا" }, coeff: 3 },
      { subject: "philo", label: { fr: "Philosophie", ar: "الفلسفة" }, coeff: 3 },
    ],
  },
];

export function coefficientsForTrack(track: Track): TrackCoefficients | undefined {
  const found = TRACK_COEFFICIENTS.find((t) => t.track === track);
  if (found) return found;
  // 1ère Bac Sciences Expérimentales uses the Sciences Physiques coefficients.
  if (track === "sciExp") return TRACK_COEFFICIENTS.find((t) => t.track === "pc");
  return undefined;
}

export function coefficientForSubject(
  track: Track,
  subject: SubjectId,
  level: "1bac" | "2bac"
): number | undefined {
  const tc = coefficientsForTrack(track);
  if (!tc) return undefined;
  const rows = level === "1bac" ? tc.regional : tc.national;
  const row = rows.find((r) => r.subject === subject);
  return row?.coeff;
}

export const PROVINCE_NOTE = {
  updated: "14 novembre 2026",
  source: "https://candidaturesbac.men.gov.ma/DemandeCandidature/Index",
  summary: {
    fr: "La disponibilité de l'option arabe ou française (BIOF) varie selon la province. Certaines provinces (ex. Oriental) n'offrent que l'option française (BIOF) pour les filières scientifiques. Vérifie toujours sur le portail officiel avant de confirmer ton inscription.",
    ar: "يختلف توفر الخيار العربي أو الفرنسي (BIOF) حسب الإقليم. بعض الأقاليم (مثل الجهة الشرقية) تقدم فقط الخيار الفرنسي (BIOF) للمسالك العلمية. تحقق دائماً من البوابة الرسمية قبل تأكيد ترشيحك.",
  },
};

export const EXAM_SPLIT = {
  regional: {
    fr: "Examen Régional (1ère Bac pour l'Histoire-Géographie, 2ème Bac pour les autres matières régionales)",
    ar: "الامتحان الجهوي (الأولى باك للتاريخ والجغرافيا، الثانية باك لبقية المواد الجهوية)",
  },
  national: {
    fr: "Examen National (2ème Bac)",
    ar: "الامتحان الوطني (الثانية باك)",
  },
};

// Arabic labels for the module names used on the lesson cards.
const MODULE_AR: Record<string, string> = {
  Analyse: "التحليل",
  Algèbre: "الجبر",
  Géométrie: "الهندسة",
  "Probabilités & Statistiques": "الاحتمالات والإحصاء",
  Mécanique: "الميكانيك",
  Électricité: "الكهرباء",
  Optique: "البصريات",
  Chimie: "الكيمياء",
  Nucléaire: "النووي",
  Génétique: "الوراثة",
  Géologie: "الجيولوجيا",
  Écologie: "البيئة",
  Physiologie: "الفيزيولوجيا",
  "Sciences de l'Ingénieur": "علوم المهندس",
  Grammaire: "القواعد",
  Littérature: "الأدب",
  "Expression écrite et orale": "التعبير الكتابي والشفوي",
  Microéconomie: "الاقتصاد الجزئي",
  Macroéconomie: "الاقتصاد الكلي",
  Statistiques: "الإحصاء",
  Comptabilité: "المحاسبة",
  Gestion: "التسيير",
  Finance: "المالية",
  "Maroc (المغرب)": "المغرب",
  "Histoire (التاريخ)": "التاريخ",
  "Géographie (الجغرافيا)": "الجغرافيا",
  "Notions (المفاهيم)": "المفاهيم",
  "Madakhil (مداخل)": "مداخل",
};

export function moduleLabel(module: string, lang: "fr" | "ar"): string {
  if (lang !== "ar") return module;
  return MODULE_AR[module] ?? module;
}

// Thematic module names (official Bac module structure) used for grouping.
export const SUBJECT_MODULES: Record<string, string[]> = {
  fr: ["Grammaire", "Littérature", "Expression écrite et orale"],
  ar: ["النحو والصرف", "البلاغة", "الأدب"],
  en: ["Grammar", "Reading", "Writing"],
  eco: ["Microéconomie", "Macroéconomie", "Statistiques"],
  gestion: ["Comptabilité", "Gestion", "Finance"],
  si: ["Sciences de l'Ingénieur"],
  islamique: [
    "Madakhil (مداخل)",
    "Sourate Youssef (سورة يوسف)",
    "Sourate Yassine (سورة يس)",
    "Maqasid & Charia (مقاصد الشريعة)",
    "Ijtihad & Tajdid (الاجتهاد والتجديد)",
  ],
  philo: ["Majzou'at (المجزوءات)", "Notions (المفاهيم)", "Textes (النصوص)"],
  histgeo: ["Histoire (التاريخ)", "Géographie (الجغرافيا)", "Maroc (المغرب)"],
  math: ["Analyse", "Algèbre", "Géométrie", "Probabilités & Statistiques"],
  pc: ["Mécanique", "Électricité", "Optique", "Chimie", "Nucléaire"],
  svt: ["Génétique", "Géologie", "Écologie", "Physiologie"],
};
