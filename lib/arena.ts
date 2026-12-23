import type { Lang, Level, Profile, SubjectId, Track } from "./types";
import { lessonsFor } from "./content";
import { buildStudyCards, cardContentLang } from "./content/flashcards-build";
import {
  answerTypeOf,
  buildChoices,
  hasBadUnicode,
  hasBareLatexMath,
  isNearDuplicate,
  normalizeOption,
  seededShuffle,
  textMatchesLang,
  unitOf,
  type EngineCard,
} from "./content/flashcards-engine";
import { recordWrong } from "./wrongAnswers";

/** Versioned localStorage key for arena records. */
export const ARENA_KEY = "9rayti_arena_v1";
export const ARENA_EVENT = "9rayti:arena-changed";

export type ArenaMode = "physique" | "chimie" | "maths" | "svt" | "humanites" | "chrono";
export const ARENA_MODES: ArenaMode[] = [
  "physique",
  "chimie",
  "maths",
  "svt",
  "humanites",
  "chrono",
];

/** French and Arabic subjects of the 1ère Bac humanities stream. */
export const HUMANITES_SUBJECTS: SubjectId[] = [
  "fr",
  "ar",
  "histgeo",
  "islamique",
  "philo",
  "en",
  "traduction",
];

export const QUESTIONS_PER_MODE = 10;
export const CHRONO_SECONDS = 60;
export const CHRONO_PENALTY_SECONDS = 3;
export const BASE_POINTS = 10;
export const CHRONO_MAX_QUESTIONS = 80;

export const RANK_THRESHOLDS = { confirme: 70, major: 180 } as const;

export type ArenaRank = "debutant" | "confirme" | "major";

export type ArenaQuestion = {
  id: string;
  subject: SubjectId;
  lang: "fr" | "ar" | "en";
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  lessonSlug?: string;
};

export type ArenaModeRecord = {
  bestScore: number;
  bestStreak: number;
  games: number;
  updatedAt?: string;
};

export type ArenaRecords = Partial<Record<ArenaMode, ArenaModeRecord>>;

// ---------------------------------------------------------------------------
// Strict filtering and subject classification
// ---------------------------------------------------------------------------

const CHIMIE_SLUG_RE = /(chimie|mole|acide|equilibre-chimique|pile|cinetique|organique|reactions-acido)/;
const CHIMIE_TEXT_RE =
  /(\bacides?\b|\bbasique\b|\bpH\b|pK_a|pKa|\bmoles?\b|molaire|oxydation|réduction|\besters?\b|\balcools?\b|molécules?|\bions?\b|titrage|dosage|cinétique|\bpiles?\b|électrolyse|équilibre chimique|organique|carboxyle|hydrolyse|حمض|قاعدة|كيمياء|تفاعل|محلول|توازن|أنيون|كاتيون|تأكسد|إرجاع)/i;
const PHYSIQUE_TEXT_RE =
  /(\bondes?\b|radioactif|radioactivité|demi-vie|noyaux?|énergie de liaison|fission|fusion|condensateur|bobine|dipôle|circuit RLC|oscillateur|pendule|newton|projectile|chute|vitesse|champ|force magnétique|tension|courant|puissance|modulation|porteuse|longueur d'onde|célérité|période|موجة|موجات|نشاط إشعاعي|نصف العمر|نواة|نوى|طاقة الربط|انشطار|اندماج|مكثف|وشيعة|ثنائي القطب|دارة|تذبذب|نواس|نيوتن|مقذوف|سقوط|سرعة|مجال|توتر|تيار|استطاعة|تضمين|طول موجي|دور)/i;

/** Classify a PC card as Physique or Chimie, never crossing subjects. */
export function classifyPcCard(card: Pick<EngineCard, "slug" | "q" | "answer" | "explain">): "physique" | "chimie" {
  if (card.slug && CHIMIE_SLUG_RE.test(card.slug)) return "chimie";
  const text = `${card.q} ${card.answer} ${card.explain}`;
  if (PHYSIQUE_TEXT_RE.test(text) && !CHIMIE_TEXT_RE.test(text)) return "physique";
  if (CHIMIE_TEXT_RE.test(text)) return "chimie";
  return "physique";
}

function isCardSafe(card: EngineCard): boolean {
  const values = [card.q, card.answer, card.explain, ...(card.rawOptions ?? [])];
  if (values.some((v) => !v || !v.trim())) return false;
  if (hasBadUnicode(card.q, card.answer, card.explain)) return false;
  if (values.some((v) => hasBareLatexMath(v))) return false;
  return true;
}

/**
 * Cards strictly filtered by the active level, filière and content language.
 * Uses the same programme rules as /lessons and /flashcards.
 */
export function eligibleArenaCards(profile: Profile | null, uiLang: Lang = "fr"): EngineCard[] {
  const cards = buildStudyCards(profile, uiLang);
  const allowedSubjects = profile
    ? new Set(lessonsFor(profile).map((lesson) => lesson.subject))
    : null;
  const level: Level | null = profile ? (profile.bacLibre ? "2bac" : profile.level) : null;
  return cards.filter((card) => {
    if (allowedSubjects && !allowedSubjects.has(card.subject)) return false;
    if (level && card.levels && !card.levels.includes(level)) return false;
    if (card.lang !== cardContentLang(card.subject, profile)) return false;
    return isCardSafe(card);
  });
}

function sourceCardsFor(mode: ArenaMode, pool: EngineCard[]): EngineCard[] {
  if (mode === "maths") return pool.filter((c) => c.subject === "math");
  if (mode === "physique") {
    return pool.filter((c) => c.subject === "pc" && classifyPcCard(c) === "physique");
  }
  if (mode === "chimie") {
    return pool.filter((c) => c.subject === "pc" && classifyPcCard(c) === "chimie");
  }
  if (mode === "svt") return pool.filter((c) => c.subject === "svt");
  if (mode === "humanites") {
    return pool.filter((c) => HUMANITES_SUBJECTS.includes(c.subject));
  }
  // Chrono: mixed sprint over the science curriculum.
  return pool.filter((c) => c.subject === "math" || c.subject === "pc" || c.subject === "svt");
}

function questionFromCard(card: EngineCard, pool: EngineCard[]): ArenaQuestion | null {
  let choices;
  try {
    choices = buildChoices(card, pool);
  } catch {
    return null;
  }
  if (!Array.isArray(choices.options) || choices.options.length !== 4) return null;
  if (choices.correctIndex < 0 || choices.correctIndex >= choices.options.length) return null;
  if (choices.options[choices.correctIndex] !== card.answer) return null;
  // Final safety net: unique options, same language and same answer type,
  // no bare LaTeX and no duplicate/near-duplicate options.
  const correctType = answerTypeOf(card.answer, card.q);
  const correctUnit = correctType === "unit" ? unitOf(card.answer) : null;
  for (let i = 0; i < choices.options.length; i++) {
    const option = choices.options[i];
    if (!option || !option.trim()) return null;
    if (hasBadUnicode(option) || hasBareLatexMath(option)) return null;
    if (!textMatchesLang(option, card.lang, card.subject)) return null;
    if (answerTypeOf(option, card.q) !== correctType) return null;
    if (correctType === "unit" && unitOf(option) !== correctUnit) return null;
    for (let j = i + 1; j < choices.options.length; j++) {
      if (isNearDuplicate(option, choices.options[j])) return null;
    }
  }
  if (new Set(choices.options.map(normalizeOption)).size !== choices.options.length) return null;

  return {
    id: card.id,
    subject: card.subject,
    lang: card.lang,
    prompt: card.q.trim(),
    options: choices.options,
    correctIndex: choices.correctIndex,
    explanation: card.explain.trim(),
    lessonSlug: card.slug || undefined,
  };
}

/** Modes that have at least one usable card for the active profile. */
export function availableArenaModes(profile: Profile | null, uiLang: Lang = "fr"): ArenaMode[] {
  const pool = eligibleArenaCards(profile, uiLang);
  return ARENA_MODES.filter((mode) => sourceCardsFor(mode, pool).length > 0);
}

/**
 * Build an arena deck for one mode.
 * Physique / Chimie / Maths / SVT / Humanités → 10 questions. Chrono → 60 s sprint deck.
 */
export function buildArenaQuestions(
  mode: ArenaMode,
  profile: Profile | null,
  uiLang: Lang = "fr",
  seed = "arena"
): ArenaQuestion[] {
  const pool = eligibleArenaCards(profile, uiLang);
  const source = sourceCardsFor(mode, pool);
  const seen = new Set<string>();
  const unique = source.filter((card) => {
    const key = normalizeOption(card.q);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const profileKey = profile
    ? `${profile.level}:${profile.track}:${profile.bacLibre ? "libre" : "school"}:${profile.arabicOption ? "ar" : "fr"}`
    : "guest";
  const ordered = seededShuffle(unique, `${seed}:${mode}:${profileKey}`);
  const target = mode === "chrono" ? Math.min(CHRONO_MAX_QUESTIONS, ordered.length) : QUESTIONS_PER_MODE;
  const out: ArenaQuestion[] = [];
  for (const card of ordered) {
    if (out.length >= target) break;
    const question = questionFromCard(card, pool);
    if (question) out.push(question);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Scoring, streak multiplier and rank tiers
// ---------------------------------------------------------------------------

/** x1 → x2 after 3 correct → x3 after 5 correct. */
export function streakMultiplier(streak: number): 1 | 2 | 3 {
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

/** Points for a correct answer, given the streak AFTER this correct answer. */
export function pointsForCorrect(streakAfter: number): number {
  return BASE_POINTS * streakMultiplier(streakAfter);
}

export function rankFor(bestScore: number): ArenaRank {
  if (bestScore >= RANK_THRESHOLDS.major) return "major";
  if (bestScore >= RANK_THRESHOLDS.confirme) return "confirme";
  return "debutant";
}

export function overallBest(records: ArenaRecords): { bestScore: number; bestStreak: number; games: number } {
  let bestScore = 0;
  let bestStreak = 0;
  let games = 0;
  for (const mode of ARENA_MODES) {
    const rec = records[mode];
    if (!rec) continue;
    bestScore = Math.max(bestScore, rec.bestScore || 0);
    bestStreak = Math.max(bestStreak, rec.bestStreak || 0);
    games += rec.games || 0;
  }
  return { bestScore, bestStreak, games };
}

// ---------------------------------------------------------------------------
// Personal records in 9rayti_arena_v1
// ---------------------------------------------------------------------------

function isMode(value: unknown): value is ArenaMode {
  return typeof value === "string" && (ARENA_MODES as string[]).includes(value);
}

export function loadArenaRecords(): ArenaRecords {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(localStorage.getItem(ARENA_KEY) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: ArenaRecords = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (!isMode(key) || !value || typeof value !== "object") continue;
      const raw = value as Partial<ArenaModeRecord>;
      out[key] = {
        bestScore: Math.max(0, Number(raw.bestScore) || 0),
        bestStreak: Math.max(0, Number(raw.bestStreak) || 0),
        games: Math.max(0, Number(raw.games) || 0),
        updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : undefined,
      };
    }
    return out;
  } catch {
    return {};
  }
}

function persist(records: ArenaRecords): ArenaRecords {
  if (typeof window === "undefined") return records;
  try {
    localStorage.setItem(ARENA_KEY, JSON.stringify(records));
    window.dispatchEvent(new CustomEvent(ARENA_EVENT));
  } catch {
    /* storage unavailable */
  }
  return records;
}

export type ArenaSaveResult = {
  records: ArenaRecords;
  newBestScore: boolean;
  newBestStreak: boolean;
  rank: ArenaRank;
};

/** Save a finished game: keep the best score and best streak per mode. */
export function saveArenaResult(
  mode: ArenaMode,
  result: { score: number; bestStreak: number }
): ArenaSaveResult {
  const records = loadArenaRecords();
  const prev = records[mode] ?? { bestScore: 0, bestStreak: 0, games: 0 };
  const score = Math.max(0, Math.round(result.score));
  const bestStreak = Math.max(0, Math.round(result.bestStreak));
  const newBestScore = score > prev.bestScore;
  const newBestStreak = bestStreak > prev.bestStreak;
  const next: ArenaRecords = {
    ...records,
    [mode]: {
      bestScore: Math.max(prev.bestScore, score),
      bestStreak: Math.max(prev.bestStreak, bestStreak),
      games: prev.games + 1,
      updatedAt: new Date().toISOString(),
    },
  };
  persist(next);
  return {
    records: next,
    newBestScore,
    newBestStreak,
    rank: rankFor(next[mode]!.bestScore),
  };
}

/** Push a missed arena question into the Review Vault / Carnet d'erreurs. */
export function recordArenaMistake(
  question: ArenaQuestion,
  userAnswer: string,
  profile: Profile | null
): void {
  const level: Level = profile?.bacLibre ? "2bac" : (profile?.level ?? "2bac");
  recordWrong({
    questionId: `arena:${question.id}`,
    lessonSlug: question.lessonSlug,
    subject: question.subject,
    filiere: (profile?.track ?? "pc") as Track,
    level,
    bacLibre: profile?.bacLibre,
    language: question.lang === "ar" ? "AR" : "FR",
    questionText: question.prompt,
    userAnswer,
    correctAnswer: question.options[question.correctIndex],
    explanation: question.explanation,
    options: question.options,
  });
}
