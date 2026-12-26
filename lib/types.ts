export type Lang = "fr" | "ar";
export type Level = "1bac" | "2bac";
export type LevelChoice = Level | "baclibre";
export type Track = "sm" | "pc" | "svt" | "sciExp" | "eco" | "lettres";
export type SubjectId =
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
  | "islamique"
  | "si"
  | "traduction";

export type Localized = { fr: string; ar: string; dar?: string };

/** خيار عربي (BIOF) ne concerne que les Sciences Expérimentales (PC/SVT, et Sciences Expérimentales en 1ère Bac). */
export function canUseArabicOption(track?: Track | null): boolean {
  return track === "pc" || track === "svt" || track === "sciExp";
}

/** Filière affichée en 1ère Bac : PC et SVT fusionnent en Sciences Expérimentales. */
export function isSciencesExperimentales(track?: Track | null): boolean {
  return track === "sciExp";
}

/** Tracks de contenu compatibles avec le profil (en 1ère Bac, sciExp couvre pc et svt). */
export function profileTracks(
  profile?: { level?: Level; bacLibre?: boolean; track?: Track | null } | null
): Track[] {
  if (!profile?.track) return [];
  if (profile.level === "1bac" && !profile.bacLibre && profile.track === "sciExp") {
    return ["pc", "svt"];
  }
  return [profile.track];
}

export type Profile = {
  level: Level;
  track: Track;
  name: string;
  onboarded: boolean;
  /** Mode candidat libre : 2ème Bac + Histoire-Géographie de 1ère Bac. */
  bacLibre?: boolean;
  /** Filière خيار عربي : épreuves scientifiques affichées en arabe. */
  arabicOption?: boolean;
};

export type Question = {
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

export type Chunk = {
  title: string;
  body: string;
  checkpoint: Question;
  /** Arabic translation of the chunk (used for Arabic-language students). */
  ar?: { title: string; body: string; checkpoint?: Question };
};

export type VideoTimestamp = {
  /** Clock time inside the video, e.g. "04:20". */
  time: string;
  label: Localized;
};

export type LessonVideo = {
  title: string;
  titleAr?: string;
  channel: string;
  youtubeId: string;
  lang: "fr" | "ar" | "en";
  /** Formatted video length, e.g. "12:40", when verified. */
  duration?: string;
  /** Bac level this video is intended for. */
  level?: "1bac" | "2bac" | "both";
  /** Course, solved exercises or exam preparation. */
  focus?: string;
  focusAr?: string;
  /** What the student will learn from this video (1-2 lines). */
  takeaway?: Localized;
  /** Clickable key moments inside the video. */
  timestamps?: VideoTimestamp[];
};

/** Old content used a search URL. New media is normalized in content/index.ts. */
export type LessonVideoInput = LessonVideo | { title: Localized; url: string };

export type ExerciseDifficulty = "easy" | "medium" | "hard";
export type ExerciseLevel = "1bac" | "2bac" | "both";
export type ExerciseFiliere =
  | "sm"
  | "smA"
  | "smB"
  | "pc"
  | "svt"
  | "sciExp"
  | "se"
  | "sgc"
  | "lettres";

/** One solved exercise attached to a lesson (Exercices corrigés / تمارين مصححة). */
export type ExerciseItem = {
  id: string;
  lessonSlug: string;
  subject: SubjectId;
  level: ExerciseLevel;
  filieres: ExerciseFiliere[];
  difficulty: ExerciseDifficulty;
  estimatedMinutes: string;
  points: string;
  title: Localized;
  statement: Localized;
  hints: { fr: string[]; ar: string[] };
  solution: Localized;
};

/** A verified YouTube exercise-correction video for one lesson chapter. */
export type ExerciseVideoItem = {
  id: string;
  lessonSlug: string;
  youtubeId: string;
  title: string;
  titleAr?: string;
  channel: string;
  duration: string;
  lang: "fr" | "ar" | "en";
  level: "1bac" | "2bac";
  focus: string;
  focusAr?: string;
  /** What the student will learn from this video (1-2 lines). */
  takeaway?: Localized;
  /** Clickable key moments inside the video. */
  timestamps?: VideoTimestamp[];
};

export type GraphExpression = {
  fn: string;
  label: Localized;
  color?: "red" | "orange" | "green" | "blue" | "indigo" | "violet" | "pink";
  dashed?: boolean;
};

export type LessonGraph = {
  title: Localized;
  x: [number, number];
  y: [number, number];
  expressions: GraphExpression[];
  note?: Localized;
};

export type LessonDiagram = {
  title: Localized;
  code: string;
  codeAr?: string;
};

export type Lesson = {
  slug: string;
  subject: SubjectId;
  levels: Level[];
  tracks: Track[];
  title: Localized;
  summary: Localized;
  minutes: number;
  chunks: Chunk[];
  extra: Question[];
  /** Arabic versions of the extra quiz questions. */
  extraAr?: Question[];
  /** Thematic module / unit name (official Bac module structure). */
  module?: string;
  /** Official exam tag: National or Régional. */
  examTag?: "National" | "Régional" | "Contrôle Continu";
  /** Structured summary sheet (Fiche de synthèse) content. */
  fiche?: Localized;
  /** Vidéos explicatives, une par chapitre de la leçon. */
  videos?: LessonVideoInput[];
  /** Interactive graphs rendered with Mafs. */
  graphs?: LessonGraph[];
  /** Mermaid schematic diagram (schéma bilan). */
  diagram?: LessonDiagram;
  /** Free PhET HTML5 simulation, with a localized URL. */
  simulationUrl?: Localized;
  /** Content checked against the official curriculum or an exam source. */
  verified?: boolean;
  /** Bilingual source name shown with the verification badge. */
  sourceLabel?: string;
};

export type VaultCard = {
  id: string;
  topic: SubjectId;
  title: Localized;
  /** French rules (Arabic rules for Arabic-only subjects). */
  rules: string[];
  /** Arabic rules for bilingual subjects. */
  rulesAr?: string[];
  /** School levels that use this card. Missing means all levels. */
  levels?: Level[];
  /** Tracks that use this card. Missing means all tracks. */
  tracks?: Track[];
};

export type ExamQuestion = {
  prompt: string;
  points: number;
  solution: string;
  /** Version arabe de l'énoncé (filière خيار عربي). */
  questionAr?: string;
  /** Version arabe des propositions QCM. */
  optionsAr?: string[];
  /** Version arabe du corrigé détaillé. */
  correctionAr?: string;
  /** Étapes de correction en arabe (alias de correctionAr). */
  solutionStepsAr?: string[];
};

export type MockExam = {
  id: string;
  subject: SubjectId;
  levels: Level[];
  tracks: Track[];
  title: Localized;
  durationMin: number;
  totalPoints: number;
  questions: ExamQuestion[];
  /** Épreuve réservée aux candidats libres (Bac Libre). */
  bacLibreOnly?: boolean;
  /** Annale officielle (2022-2024) ou Bac Blanc d'entraînement. Absent = annale. */
  kind?: "annale" | "bacblanc";
  /** Titre arabe de l'épreuve (خيار عربي). */
  titleAr?: string;
  /** Consignes officielles en arabe. */
  instructionsAr?: string;
  /** Consignes officielles en français. */
  instructionsFr?: string;
  /** Content checked against an official annale or the reference framework. */
  verified?: boolean;
  /** Bilingual source name shown with the verification badge. */
  sourceLabel?: string;
};

/** Version arabe complète d'un examen national. */
export type ExamArabic = {
  titleAr: string;
  instructionsAr?: string;
  questions: {
    questionAr: string;
    optionsAr?: string[];
    correctionAr: string;
    solutionStepsAr?: string[];
  }[];
};

export type AppState = {
  profile: Profile | null;
  /** ISO time of the last profile change. The newest profile wins when states merge. */
  profileUpdatedAt?: string;
  /** ISO time of the last language change. The newest language wins when states merge. */
  langUpdatedAt?: string;
  lang: Lang;
  streakCount: number;
  lastVisit: string | null;
  lastLessonDate: string | null;
  completed: string[];
  /** ISO timestamps for completed lessons (last-write-wins sync). */
  completedAt?: Record<string, string>;
  quiz: Record<string, { score: number; total: number; updatedAt?: string }>;
  exams: Record<string, number>;
  /** ISO timestamps for exam scores (last-write-wins sync). */
  examUpdatedAt?: Record<string, string>;
  soundOn: boolean;
};
