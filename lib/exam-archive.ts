/**
 * Past exam archive (regional, national and Bac Libre).
 *
 * Every entry has a Sujet PDF and, when published, a Corrigé PDF. Links come
 * from the official CNEE archive (2019–2022), Ostad.ma PDFs (2023–2024) and
 * Watani PDFs (2025 sujets, corrigés not published yet).
 */

export type ArchiveLevel = "regional" | "national" | "baclibre";
export type ArchiveFiliere = "sm" | "pc" | "svt" | "se" | "lettres";
export type ArchiveSubject =
  | "math"
  | "pc"
  | "svt"
  | "philo"
  | "fr"
  | "ar"
  | "en"
  | "histgeo"
  | "eco"
  | "gestion"
  | "islamique";
export type ArchiveSession = "normale" | "rattrapage";
export type ArchiveSource = "CNEE" | "Ostad" | "Watani";
export type LocalizedText = { fr: string; ar: string };

export type ExamArchiveEntry = {
  id: string;
  levels: ArchiveLevel[];
  filieres: ArchiveFiliere[];
  subject: ArchiveSubject;
  year: number;
  session: ArchiveSession;
  sujetUrl: string;
  corrigeUrl?: string;
  region?: LocalizedText;
  source: ArchiveSource;
};

export type ArchiveFilters = {
  level: ArchiveLevel | "all";
  filiere: ArchiveFiliere | "all";
  subject: ArchiveSubject | "all";
  year: number | "all";
  session: ArchiveSession | "all";
};

/** Versioned localStorage key for the "Marquer comme fait" checkboxes. */
export const ARCHIVE_DONE_KEY = "9rayti_exam_archive_v1";
export const ARCHIVE_EVENT = "9rayti:exam-archive-changed";

const CNEE_NATIONAL = "https://cnee.men.gov.ma/NATIONAL";
const CNEE_REGIONAL = "https://cnee.men.gov.ma/REGIONAL";
const OSTAD_2024 = "https://fr.ostad.ma/wp-content/uploads/sites/2/2025/05/";
const OSTAD_2023 = "https://fr.ostad.ma/wp-content/uploads/sites/2/2024/05/";
const WATANI_PDF = "https://pdf.watani.page/pdf/national/";

const ALL_FILIERES: ArchiveFiliere[] = ["sm", "pc", "svt", "se", "lettres"];
const SCI_TECH: ArchiveFiliere[] = ["sm", "pc", "svt", "se"];
const LETTERS: ArchiveFiliere[] = ["lettres"];

const R = {
  casa: { fr: "Casablanca-Settat", ar: "الدار البيضاء-سطات" },
  orient: { fr: "Oriental", ar: "الشرق" },
  guelmim: { fr: "Guelmim-Oued Noun", ar: "كلميم-واد نون" },
  dakhla: { fr: "Dakhla-Oued Ed-Dahab", ar: "الداخلة-وادي الذهب" },
  tanger: { fr: "Tanger-Tétouan-Al Hoceïma", ar: "طنجة-تطوان-الحسيمة" },
  laayoune: { fr: "Laâyoune-Sakia El Hamra", ar: "العيون-الساقية الحمراء" },
  fes: { fr: "Fès-Meknès", ar: "فاس-مكناس" },
  marrakech: { fr: "Marrakech-Safi", ar: "مراكش-آسفي" },
};

function natId(
  year: number,
  session: ArchiveSession,
  subject: ArchiveSubject,
  filieres: ArchiveFiliere[]
): string {
  return `nat-${year}-${session}-${subject}-${filieres.join("-")}`;
}

function regId(
  year: number,
  session: ArchiveSession,
  subject: ArchiveSubject,
  regionSlug: string
): string {
  return `reg-${year}-${session}-${subject}-${regionSlug}`;
}

/** Official CNEE national exam. Files are stored as NS/RS (sujet) and NR/RR (corrigé). */
function cneeNat(
  year: number,
  session: ArchiveSession,
  subject: ArchiveSubject,
  filieres: ArchiveFiliere[],
  sujetFile: string,
  corrigeFile: string
): ExamArchiveEntry {
  return {
    id: natId(year, session, subject, filieres),
    levels: ["national", "baclibre"],
    filieres,
    subject,
    year,
    session,
    sujetUrl: `${CNEE_NATIONAL}/${year}/${sujetFile}`,
    corrigeUrl: `${CNEE_NATIONAL}/${year}/${corrigeFile}`,
    source: "CNEE",
  };
}

/** Official CNEE regional exam (2019–2021). */
function cneeReg(
  year: number,
  session: ArchiveSession,
  subject: ArchiveSubject,
  filieres: ArchiveFiliere[],
  regionSlug: string,
  region: LocalizedText,
  sujetFile: string,
  corrigeFile: string
): ExamArchiveEntry {
  return {
    id: regId(year, session, subject, regionSlug),
    levels: ["regional", "baclibre"],
    filieres,
    subject,
    year,
    session,
    sujetUrl: `${CNEE_REGIONAL}/${year}/${sujetFile}`,
    corrigeUrl: `${CNEE_REGIONAL}/${year}/${corrigeFile}`,
    region,
    source: "CNEE",
  };
}

/** Ostad.ma 2023 national PDFs (`sujet-603.pdf` + `corrige-604.pdf`). */
function ostad2023(
  session: ArchiveSession,
  subject: ArchiveSubject,
  filieres: ArchiveFiliere[],
  sujetNum: number,
  corrigeNum: number
): ExamArchiveEntry {
  return {
    id: natId(2023, session, subject, filieres),
    levels: ["national", "baclibre"],
    filieres,
    subject,
    year: 2023,
    session,
    sujetUrl: `${OSTAD_2023}sujet-${sujetNum}.pdf`,
    corrigeUrl: `${OSTAD_2023}corrige-${corrigeNum}.pdf`,
    source: "Ostad",
  };
}

/** Ostad.ma 2024 national PDFs (`PHSC2024S.pdf` + `PHSC2024R.pdf`). */
function ostad2024Nat(
  subject: ArchiveSubject,
  filieres: ArchiveFiliere[],
  sujetFile: string,
  corrigeFile: string
): ExamArchiveEntry {
  return {
    id: natId(2024, "normale", subject, filieres),
    levels: ["national", "baclibre"],
    filieres,
    subject,
    year: 2024,
    session: "normale",
    sujetUrl: `${OSTAD_2024}${sujetFile}`,
    corrigeUrl: `${OSTAD_2024}${corrigeFile}`,
    source: "Ostad",
  };
}

/** Ostad.ma 2024 regional PDFs. */
function ostad2024Reg(
  subject: ArchiveSubject,
  filieres: ArchiveFiliere[],
  regionSlug: string,
  region: LocalizedText,
  sujetFile: string,
  corrigeFile: string
): ExamArchiveEntry {
  return {
    id: regId(2024, "normale", subject, regionSlug),
    levels: ["regional", "baclibre"],
    filieres,
    subject,
    year: 2024,
    session: "normale",
    sujetUrl: `${OSTAD_2024}${sujetFile}`,
    corrigeUrl: `${OSTAD_2024}${corrigeFile}`,
    region,
    source: "Ostad",
  };
}

/** 2025 national sujet (corrigé PDF not published yet). */
function watani2025(
  session: ArchiveSession,
  subject: ArchiveSubject,
  filieres: ArchiveFiliere[],
  file: string
): ExamArchiveEntry {
  return {
    id: natId(2025, session, subject, filieres),
    levels: ["national", "baclibre"],
    filieres,
    subject,
    year: 2025,
    session,
    sujetUrl: `${WATANI_PDF}${file}`,
    source: "Watani",
  };
}

export const EXAM_ARCHIVE: ExamArchiveEntry[] = [
  // ---------- 2025 national (sujets PDF only; official corrigés pending) ----------
  watani2025("normale", "pc", ["pc"], "physique-chimie-2025-normale-0232ab31fb6d.pdf"),
  watani2025("rattrapage", "pc", ["pc"], "physique-chimie-2025-rattrapage-44093ac0795c.pdf"),
  watani2025("normale", "pc", ["svt"], "physique-chimie-2025-normale-688351708832.pdf"),
  watani2025("rattrapage", "pc", ["svt"], "physique-chimie-2025-rattrapage-ef230e69f41f.pdf"),

  // ---------- 2024 national (Ostad, BIOF PC & SVT) ----------
  ostad2024Nat("philo", ["pc", "svt"], "PHSC2024S.pdf", "PHSC2024R.pdf"),
  ostad2024Nat("en", ["pc", "svt"], "ENSC2024S.pdf", "ENSC2024R.pdf"),
  ostad2024Nat("math", ["pc", "svt"], "MTSC2024S.pdf", "MTSC2024R.pdf"),
  ostad2024Nat("pc", ["pc"], "PCSC2024S.pdf", "PCSC2024R.pdf"),
  ostad2024Nat("svt", ["pc"], "VTSC2024S.pdf", "VTSC2024R.pdf"),
  ostad2024Nat("pc", ["svt"], "PCSCVT2024S.pdf", "PCSCVT2024R.pdf"),
  ostad2024Nat("svt", ["svt"], "VTSCVT2024S.pdf", "VTSCVT2024R.pdf"),

  // ---------- 2023 national (Ostad, BIOF PC / SVT / SM) ----------
  // PC BIOF 2023 — normale
  ostad2023("normale", "svt", ["pc"], 603, 604),
  ostad2023("normale", "pc", ["pc"], 605, 606),
  ostad2023("normale", "math", ["pc"], 607, 608),
  ostad2023("normale", "philo", ["pc"], 609, 610),
  ostad2023("normale", "en", ["pc"], 611, 612),
  // PC BIOF 2023 — rattrapage
  ostad2023("rattrapage", "svt", ["pc"], 615, 616),
  ostad2023("rattrapage", "pc", ["pc"], 617, 618),
  ostad2023("rattrapage", "math", ["pc"], 619, 620),
  ostad2023("rattrapage", "philo", ["pc"], 621, 622),
  ostad2023("rattrapage", "en", ["pc"], 623, 624),
  // SVT BIOF 2023 — normale
  ostad2023("normale", "svt", ["svt"], 627, 628),
  ostad2023("normale", "pc", ["svt"], 629, 630),
  ostad2023("normale", "math", ["svt"], 631, 632),
  ostad2023("normale", "philo", ["svt"], 633, 634),
  ostad2023("normale", "en", ["svt"], 635, 636),
  // SVT BIOF 2023 — rattrapage
  ostad2023("rattrapage", "pc", ["svt"], 639, 640),
  ostad2023("rattrapage", "math", ["svt"], 643, 644),
  ostad2023("rattrapage", "svt", ["svt"], 647, 648),
  ostad2023("rattrapage", "philo", ["svt"], 649, 650),
  ostad2023("rattrapage", "en", ["svt"], 651, 652),
  // SM BIOF 2023 — normale
  ostad2023("normale", "pc", ["sm"], 655, 656),
  ostad2023("normale", "math", ["sm"], 659, 660),
  ostad2023("normale", "svt", ["sm"], 663, 664),
  ostad2023("normale", "philo", ["sm"], 665, 666),
  ostad2023("normale", "en", ["sm"], 667, 668),

  // ---------- 2022 national (CNEE) ----------
  cneeNat(2022, "rattrapage", "math", ["sm"], "RS%2024.pdf", "RR%2024.pdf"),
  cneeNat(2022, "rattrapage", "pc", ["pc"], "RS%2028.pdf", "RR%2028.pdf"),
  cneeNat(2022, "normale", "svt", ["svt"], "NS%2032.pdf", "NR%2032.pdf"),
  cneeNat(2022, "rattrapage", "svt", ["svt"], "RS%2032.pdf", "RR%2032.pdf"),
  cneeNat(2022, "normale", "svt", ["pc"], "NS%2034.pdf", "NR%2034.pdf"),
  cneeNat(2022, "rattrapage", "svt", ["pc"], "RS%2034.pdf", "RR%2034.pdf"),
  cneeNat(2022, "normale", "philo", ["sm", "pc", "svt", "se"], "NS%2005.pdf", "NR%2005.pdf"),
  cneeNat(2022, "rattrapage", "philo", ["sm", "pc", "svt", "se"], "RS%2005.pdf", "RR%2005.pdf"),
  cneeNat(2022, "normale", "histgeo", LETTERS, "NS%2006.pdf", "NR%2006.pdf"),
  cneeNat(2022, "rattrapage", "histgeo", LETTERS, "RS%2006.pdf", "RR%2006.pdf"),
  cneeNat(2022, "normale", "eco", ["se"], "NS%2052.pdf", "NR%2052.pdf"),
  cneeNat(2022, "rattrapage", "eco", ["se"], "RS%2052.pdf", "RR%2052.pdf"),
  cneeNat(2022, "normale", "gestion", ["se"], "NS%2053.pdf", "NR%2053.pdf"),
  cneeNat(2022, "rattrapage", "gestion", ["se"], "RS%2053.pdf", "RR%2053.pdf"),

  // ---------- 2021 national (CNEE) ----------
  cneeNat(2021, "normale", "math", ["sm"], "NS24.pdf", "NR24.pdf"),
  cneeNat(2021, "rattrapage", "math", ["sm"], "RS24%20MATH%20SMA-SMB.pdf", "RR24%20MATH%20SMA-SMB.pdf"),
  cneeNat(2021, "normale", "pc", ["pc"], "NS28.pdf", "NR28.pdf"),
  cneeNat(2021, "rattrapage", "pc", ["pc"], "RS28%20PC%20PC.pdf", "RR28%20PC%20PC.pdf"),
  cneeNat(2021, "normale", "pc", ["sm"], "NS30.pdf", "NR30.pdf"),
  cneeNat(2021, "normale", "svt", ["svt"], "NS32%20SVT%20SVT.pdf", "NR32%20SVT%20SVT.pdf"),
  cneeNat(2021, "normale", "svt", ["pc"], "NS34%20SVT%20PC.pdf", "NR34%20SVT%20PC.pdf"),
  cneeNat(2021, "normale", "philo", LETTERS, "NS03.pdf", "NR03.pdf"),
  cneeNat(2021, "rattrapage", "philo", LETTERS, "RS03%20PHIL%20LET.pdf", "RR03%20PHIL%20LET.pdf"),
  cneeNat(2021, "normale", "eco", ["se"], "NS52.pdf", "NR52.pdf"),
  cneeNat(2021, "normale", "gestion", ["se"], "NS53.pdf", "NR53.pdf"),

  // ---------- 2020 national (CNEE) ----------
  cneeNat(2020, "normale", "math", ["sm"], "NS%2024.pdf", "NR%2024.pdf"),
  cneeNat(2020, "rattrapage", "math", ["sm"], "RS%2024.pdf", "RR%2024.pdf"),
  cneeNat(2020, "normale", "pc", ["pc"], "NS%2028.pdf", "NR%2028.pdf"),
  cneeNat(2020, "rattrapage", "pc", ["pc"], "RS%2028.pdf", "RR%2028.pdf"),
  cneeNat(2020, "rattrapage", "pc", ["sm"], "RS%2030.pdf", "RR%2030.pdf"),
  cneeNat(2020, "normale", "svt", ["pc"], "NS%2034.pdf", "NR%2034.pdf"),
  cneeNat(2020, "rattrapage", "histgeo", LETTERS, "RS%2006.pdf", "RR%2006.pdf"),
  cneeNat(2020, "normale", "eco", ["se"], "NS%2052.pdf", "NR%2052.pdf"),

  // ---------- 2019 national (CNEE) ----------
  cneeNat(2019, "rattrapage", "math", ["sm"], "RS24.pdf", "RR24.pdf"),
  cneeNat(2019, "normale", "pc", ["pc"], "NS28.pdf", "NR28.pdf"),
  cneeNat(2019, "rattrapage", "pc", ["pc"], "RS%2028.pdf", "RR28.pdf"),
  cneeNat(2019, "normale", "pc", ["sm"], "NS30.pdf", "NR30.pdf"),
  cneeNat(2019, "normale", "svt", ["svt"], "NS32.pdf", "NR32.pdf"),
  cneeNat(2019, "rattrapage", "svt", ["svt"], "RS32.pdf", "RR32.pdf"),
  cneeNat(2019, "normale", "svt", ["pc"], "NS34.pdf", "NR34.pdf"),
  cneeNat(2019, "rattrapage", "svt", ["pc"], "RS34.pdf", "RR34.pdf"),
  cneeNat(2019, "normale", "philo", ["sm", "pc", "svt", "se"], "NS05.pdf", "NR05.pdf"),
  cneeNat(2019, "normale", "philo", LETTERS, "NS03.pdf", "NR03.pdf"),
  cneeNat(2019, "normale", "histgeo", LETTERS, "NS06.pdf", "NR06.pdf"),
  cneeNat(2019, "normale", "eco", ["se"], "NS52.pdf", "NR52.pdf"),
  cneeNat(2019, "rattrapage", "eco", ["se"], "RS52.pdf", "RR52.pdf"),
  cneeNat(2019, "normale", "gestion", ["se"], "NS53.pdf", "NR53.pdf"),
  cneeNat(2019, "rattrapage", "gestion", ["se"], "RS53.pdf", "RR53.pdf"),

  // ---------- 2024 regional (Ostad) ----------
  ostad2024Reg("islamique", ALL_FILIERES, "casa", R.casa, "EICS2024S.pdf", "EICS2024R.pdf"),
  ostad2024Reg("fr", ALL_FILIERES, "casa", R.casa, "FRCS2024S.pdf", "FRCS2024R.pdf"),
  ostad2024Reg("ar", SCI_TECH, "casa", R.casa, "ARCS2024S.pdf", "ARCS2024R.pdf"),
  ostad2024Reg("histgeo", SCI_TECH, "casa", R.casa, "HGCS2024S.pdf", "HGCS2024R.pdf"),
  ostad2024Reg("math", LETTERS, "casa", R.casa, "MTCS2024S.pdf", "MTCS2024R.pdf"),
  ostad2024Reg("islamique", ALL_FILIERES, "marrakech", R.marrakech, "EIMA2024S.pdf", "EIMA2024R.pdf"),
  ostad2024Reg("fr", ALL_FILIERES, "marrakech", R.marrakech, "FRMA2024S.pdf", "FRMA2024R.pdf"),

  // ---------- 2021 regional (CNEE) ----------
  cneeReg(2021, "normale", "math", LETTERS, "dakhla", R.dakhla, "DAKHLA_MATHS_LETTRE.LAAR_NS.pdf", "DAKHLA_MATHS_LETTRE.LAAR_NR.pdf"),

  // ---------- 2020 regional (CNEE) ----------
  cneeReg(2020, "normale", "islamique", ALL_FILIERES, "fes", R.fes, "FES_EI_TTBRANCH_NS.pdf", "FES_EI_TTBRANCH_NR.pdf"),

  // ---------- 2019 regional (CNEE) ----------
  cneeReg(2019, "normale", "fr", ALL_FILIERES, "casa", R.casa, "CASA_FR_LETTRE.SC.TECH.SCECO.ARTAP_NS_NR.pdf", "CASA_FR_LETTRE.SC.TECH.SCECO.ARTAP_NS_NR.pdf"),
  cneeReg(2019, "normale", "fr", ALL_FILIERES, "orient", R.orient, "ORIENTAL_FR_SC.TECH.LETTRE_NS.pdf", "ORIENTAL_FR_SC.TECH.LETTRE_NR.pdf"),
  cneeReg(2019, "normale", "fr", ALL_FILIERES, "dakhla", R.dakhla, "OUEDDAHAB_FR_SC.TECH.LETTRE_NS.pdf", "OUEDDAHAB_FR_SC.TECH.LETTRE_NR.pdf"),
  cneeReg(2019, "normale", "fr", ALL_FILIERES, "guelmim", R.guelmim, "GUELMIM_FR_LETTRE.SC.SCECO.TECH.ARTAP_NS.pdf", "GUELMIM_FR_LETTRE.SC.SCECO.TECH.ARTAP_NR.pdf"),
  cneeReg(2019, "normale", "math", LETTERS, "casa", R.casa, "CASA_MATHS_LETTRE.LAAR_NS_NR.pdf", "CASA_MATHS_LETTRE.LAAR_NS_NR.pdf"),
  cneeReg(2019, "normale", "math", LETTERS, "tanger", R.tanger, "TANGER_MATHS_LETTRE.LAAR_NS.pdf", "TANGER_MATHS_LETTRE.LAAR_NR.pdf"),
  cneeReg(2019, "normale", "math", LETTERS, "orient", R.orient, "ORIENTAL_MATHS_LETTRE.LAAR_NS.pdf", "ORIENTAL_MATHS_LETTRE.LAAR_NR.pdf"),
  cneeReg(2019, "normale", "math", LETTERS, "guelmim", R.guelmim, "GUELMIM_MATHS_LETTRE.LAAR_NS.pdf", "GUELMIM_MATHS_LETTRE.LAAR_NR.pdf"),
  cneeReg(2019, "normale", "math", LETTERS, "dakhla", R.dakhla, "OUEDDAHAB_MATHS_LETTRE.LAAR_NS.pdf", "OUEDDAHAB_MATHS_LETTRE.LAAR_NR.pdf"),
  cneeReg(2019, "rattrapage", "math", LETTERS, "dakhla", R.dakhla, "OUEDDAHAB_MATHS_LETTRE.LAAR_RS.pdf", "OUEDDAHAB_MATHS_LETTRE.LAAR_RR.pdf"),
  cneeReg(2019, "normale", "islamique", ALL_FILIERES, "tanger", R.tanger, "TANGER_EI_TTBRANCH_NS.pdf", "TANGER_EI_TTBRANCH_NR.pdf"),
  cneeReg(2019, "normale", "islamique", ALL_FILIERES, "dakhla", R.dakhla, "OUEDDAHAB_EI_TTBRANCH_NS.pdf", "OUEDDAHAB_EI_TTBRANCH_NR.pdf"),
  cneeReg(2019, "rattrapage", "islamique", ALL_FILIERES, "dakhla", R.dakhla, "OUEDDAHAB_EI_TTBRANCH_RS.pdf", "OUEDDAHAB_EI_TTBRANCH_RR.pdf"),
  cneeReg(2019, "normale", "islamique", ALL_FILIERES, "laayoune", R.laayoune, "LAAYOUNE_EI_TTBRANCH.BACPROF_NS.pdf", "LAAYOUNE_EI_TTBRANCH.BACPROF_NR.pdf"),
  cneeReg(2019, "normale", "islamique", ALL_FILIERES, "guelmim", R.guelmim, "GUELMIM_EI_TTBRANCH_NS.pdf", "GUELMIM_EI_TTBRANCH_NR.pdf"),
];

export const DEFAULT_ARCHIVE_FILTERS: ArchiveFilters = {
  level: "all",
  filiere: "all",
  subject: "all",
  year: "all",
  session: "all",
};

export const ARCHIVE_SUBJECT_ORDER: ArchiveSubject[] = [
  "math",
  "pc",
  "svt",
  "philo",
  "fr",
  "ar",
  "en",
  "histgeo",
  "eco",
  "gestion",
  "islamique",
];

export function filterArchiveEntries(
  entries: ExamArchiveEntry[],
  filters: ArchiveFilters
): ExamArchiveEntry[] {
  return entries.filter(
    (entry) =>
      (filters.level === "all" || entry.levels.includes(filters.level)) &&
      (filters.filiere === "all" || entry.filieres.includes(filters.filiere)) &&
      (filters.subject === "all" || entry.subject === filters.subject) &&
      (filters.year === "all" || entry.year === filters.year) &&
      (filters.session === "all" || entry.session === filters.session)
  );
}

export function sortArchiveEntries(entries: ExamArchiveEntry[]): ExamArchiveEntry[] {
  const levelOrder: Record<ArchiveLevel, number> = { regional: 0, national: 1, baclibre: 2 };
  return [...entries].sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year;
    const subject = ARCHIVE_SUBJECT_ORDER.indexOf(a.subject) - ARCHIVE_SUBJECT_ORDER.indexOf(b.subject);
    if (subject !== 0) return subject;
    if (a.session !== b.session) return a.session === "normale" ? -1 : 1;
    const level = levelOrder[a.levels[0]] - levelOrder[b.levels[0]];
    if (level !== 0) return level;
    return a.id.localeCompare(b.id);
  });
}

export function archiveYears(entries: ExamArchiveEntry[]): number[] {
  return Array.from(new Set(entries.map((entry) => entry.year))).sort((a, b) => b - a);
}

export function archiveSubjects(entries: ExamArchiveEntry[]): ArchiveSubject[] {
  const present = new Set(entries.map((entry) => entry.subject));
  return ARCHIVE_SUBJECT_ORDER.filter((subject) => present.has(subject));
}

export function loadArchiveDone(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(ARCHIVE_DONE_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((value): value is string => typeof value === "string");
  } catch {
    return [];
  }
}

export function saveArchiveDone(ids: string[]): string[] {
  const next = Array.from(new Set(ids));
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(ARCHIVE_DONE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(ARCHIVE_EVENT));
    } catch {
      /* storage unavailable */
    }
  }
  return next;
}

export function toggleArchiveDone(id: string): string[] {
  const current = loadArchiveDone();
  return saveArchiveDone(
    current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
  );
}
