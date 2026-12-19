import type { Level, SubjectId, Track } from "../types";

export type CardLang = "ar" | "fr" | "en";
export type AnswerType = "year" | "number" | "person" | "concept";

export type EngineCard = {
  id: string;
  subject: SubjectId;
  lang: CardLang;
  q: string;
  answer: string;
  explain: string;
  /** Authored MCQ options, when the card comes from a lesson checkpoint. */
  rawOptions?: string[];
  answerIndex?: number;
  levels?: Level[];
  tracks?: Track[];
  slug?: string;
};

export type CardChoices = {
  options: string[];
  correctIndex: number;
};

const ARABIC_RE = /[\u0600-\u06FF]/;
const LATIN_RE = /[A-Za-z]/;
const ARABIC_DIACRITICS_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
const BAD_UNICODE_RE =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u3000-\u30FF\u3400-\u9FFF\uAC00-\uD7AF\u0400-\u04FF\uFFFD]/;

const YEAR_RE =
  /^\s*(?:(?:سنة|عام|في|environ|vers|en|l'an|year)\s+)?(\d{4})\s*[.،؟!?]?\s*$/i;
const NUMBER_RE =
  /^\s*[$]?\s*[-+−]?\d+(?:[.,]\d+)?\s*(?:\/\s*\d+(?:[.,]\d+)?\s*)?(?:%|٪|mV|kV|V|mA|A|Ω|W|kW|J|kJ|N|C|F|H|T|Hz|kHz|MHz|m|cm|mm|km|nm|µm|g|kg|mg|mol|mmol|L|mL|s|ms|µs|ns|°C|K|u|UA|années?|ans?|jours?|cycles?|سنة|سنوات|يوم|أيام)?\s*[$]?\s*[.،؟!?]?\s*$/i;

const PERSON_QUESTION_RE =
  /(?:qui\s+a\s+écrit|\bauteur(?:e)?\b|narrateur|narratrice|personnage\s+(?:principal|ambitieux)|philosophe|penseur|ما\s+مؤلف|من\s+مؤلف|من\s+كتب|من\s+هو\s+(?:ال)?(?:كاتب|مؤلف|راوي|فيلسوف|مفكر|شاعر|أديب)|كاتب\s+رواية|راوي\s+رواية|شخصية\s+(?:رئيسية|طموحة))/i;
const INSTITUTION_RE =
  /(?:banque|bank|minist|organi|unesco|unicef|onu|oms|fmi|bm|بنك|بنك المغرب|منظمة|مؤسسة|وزارة|شركة|هيئة|مجلس|جمعية)/i;
const NOT_A_PERSON_RE =
  /(?:omniscient|interne\b|externe\b|pathétique|tragique|satirique|comique|narratif|focalis|registre|genre\b|roman\b|conte\b|tragédie|comédie|auteur\b|personnage|style\b|point de vue|المؤلف|الراوي|شخصية|أسلوب|سجل|جنس|رواية|قصة|مسرحية|ملحمة)/i;

function looksLikePerson(value: string): boolean {
  const v = (value || "").trim();
  if (!v || NOT_A_PERSON_RE.test(v)) return false;
  if (ARABIC_RE.test(v)) return v.length <= 70;
  const first = v.replace(/^[«"']+/, "").split(/\s+/)[0] || "";
  return /^[A-ZÀ-ÖØ-Þ]/.test(first);
}

/** Detect characters that never belong in Arabic/French/English content. */
export function hasBadUnicode(...values: string[]): boolean {
  return values.some((value) => BAD_UNICODE_RE.test(value || ""));
}

/** Strip Arabic diacritics and unify common letter variants for comparisons. */
export function normalizeForCompare(value: string): string {
  return normalizeOption(value)
    .replace(ARABIC_DIACRITICS_RE, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه");
}

/** Normalize an option before equality, dedupe and near-duplicate checks. */
export function normalizeOption(value: string): string {
  let out = (value || "").normalize("NFKC").trim().toLowerCase();
  out = out.replace(/\$/g, " ").replace(/\s+/g, " ");
  out = out.replace(/[.،؟!?؛;:]+$/g, "").trim();
  // Arabic definite article: الاعتراف -> اعتراف.
  out = out.replace(/^ال(?=\S{2,})/, "");
  return out.replace(/\s+/g, " ").trim();
}

export function detectTextLang(text: string): CardLang {
  const value = text || "";
  const arabic = (value.match(/[\u0600-\u06FF]/g) || []).length;
  const latin = (value.match(/[A-Za-z]/g) || []).length;
  if (arabic > 0 && arabic >= latin) return "ar";
  return "fr";
}

/** True when every visible character matches the card content language. */
export function textMatchesLang(text: string, lang: CardLang, subject?: SubjectId): boolean {
  const value = text || "";
  if (!value.trim() || hasBadUnicode(value)) return false;
  if (lang === "ar") {
    const formulaSubject = subject === "math" || subject === "pc" || subject === "svt";
    if (!formulaSubject && LATIN_RE.test(value)) return false;
    const numericOnly = /^[\d\s.,+\-−%٪/]+$/.test(value);
    return ARABIC_RE.test(value) || formulaSubject || numericOnly;
  }
  // French and English cards must not carry Arabic prose in the options.
  if (ARABIC_RE.test(value)) return false;
  const formulaSubject = subject === "math" || subject === "pc" || subject === "svt";
  if (formulaSubject) return true;
  return LATIN_RE.test(value) || /\d/.test(value);
}

/** Classify an answer so all distractors share its semantic type. */
export function answerTypeOf(answer: string, question = ""): AnswerType {
  const value = (answer || "").trim();
  if (YEAR_RE.test(value)) return "year";
  if (NUMBER_RE.test(value)) return "number";
  if (/^[\s$]*[+\-−]?\s*(?:\\?infty|∞)[\s$]*[.,،؟!?]?$/.test(value)) return "number";
  if (
    PERSON_QUESTION_RE.test(question) &&
    !INSTITUTION_RE.test(value) &&
    looksLikePerson(value)
  ) {
    return "person";
  }
  return "concept";
}

function tokens(value: string): string[] {
  return normalizeForCompare(value)
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

/** Near-duplicate guard: equality, leading-ال equality, containment, >80% word overlap. */
export function isNearDuplicate(a: string, b: string): boolean {
  const na = normalizeOption(a);
  const nb = normalizeOption(b);
  if (!na || !nb) return false;
  if (na === nb) return true;
  if (normalizeForCompare(a) === normalizeForCompare(b)) return true;

  const numeric = /^[\d\s.,+−%-]+$/.test(na) && /^[\d\s.,+−%-]+$/.test(nb);
  // Formulas and numeric values are distinct as soon as one symbol differs.
  const mathy =
    /[$=^\\<>+\-−*/∞√∫]/.test(na) ||
    /[$=^\\<>+\-−*/∞√∫]/.test(nb) ||
    /\d/.test(na) ||
    /\d/.test(nb);

  const ta = tokens(a);
  const tb = tokens(b);
  if (ta.length === 0 || tb.length === 0) return false;

  if (!numeric && !mathy) {
    const compactA = na.replace(/\s+/g, " ");
    const compactB = nb.replace(/\s+/g, " ");
    if (compactA.length >= 3 && compactB.length >= 3) {
      // Word-bounded containment: "اعتراف الغير" contains "اعتراف", but "3x" is not "3x+1".
      const [shortTokens, longTokens] = ta.length <= tb.length ? [ta, tb] : [tb, ta];
      let contiguous = false;
      for (let start = 0; start + shortTokens.length <= longTokens.length; start++) {
        if (shortTokens.every((token, offset) => longTokens[start + offset] === token)) {
          contiguous = true;
          break;
        }
      }
      if (contiguous) return true;
    }
    const setB = new Set(tb);
    const shared = new Set(ta.filter((word) => setB.has(word))).size;
    const overlap = shared / Math.min(ta.length, tb.length);
    if (overlap > 0.8) return true;
  }
  return false;
}

export function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Deterministic shuffle: the same key always gives the same order. */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  const out = [...items];
  let state = hashString(seed) || 1;
  for (let i = out.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function correctPositionFor(cardId: string): number {
  return hashString(cardId) % 4;
}

function sameScope(card: EngineCard, candidate: EngineCard): boolean {
  if (card.levels && candidate.levels) {
    if (!card.levels.some((level) => candidate.levels!.includes(level))) return false;
  }
  if (card.tracks && candidate.tracks) {
    if (!card.tracks.some((track) => candidate.tracks!.includes(track))) return false;
  }
  return true;
}

function buildShuffled(card: EngineCard, distractors: string[]): CardChoices {
  const target = correctPositionFor(card.id);
  const rest = seededShuffle(distractors.slice(0, 3), `${card.id}:distractors`);
  const options = [...rest];
  options.splice(target, 0, card.answer);
  return { options, correctIndex: target };
}

function validAuthoredChoices(card: EngineCard): CardChoices | null {
  if (!Array.isArray(card.rawOptions) || card.rawOptions.length !== 4) return null;
  const clean = card.rawOptions.map((option) => String(option || "").trim());
  if (clean.some((option) => !option || hasBadUnicode(option) || !textMatchesLang(option, card.lang, card.subject))) {
    return null;
  }
  const answerNorm = normalizeForCompare(card.answer);
  const correctIndex =
    typeof card.answerIndex === "number" && clean[card.answerIndex]
      ? card.answerIndex
      : clean.findIndex((option) => normalizeForCompare(option) === answerNorm);
  if (correctIndex < 0) return null;
  const correct = clean[correctIndex];
  if (isNearDuplicate(correct, card.answer) === false && normalizeOption(correct) !== normalizeOption(card.answer)) {
    return null;
  }
  for (let i = 0; i < clean.length; i++) {
    for (let j = i + 1; j < clean.length; j++) {
      if (isNearDuplicate(clean[i], clean[j])) return null;
    }
  }
  const type = answerTypeOf(card.answer, card.q);
  if (type === "year" && !clean.every((option) => answerTypeOf(option, card.q) === "year")) return null;
  if (type === "number" && !clean.every((option) => answerTypeOf(option, card.q) === "number")) return null;

  const distractors = clean.filter((_, index) => index !== correctIndex);
  const target = correctPositionFor(card.id);
  const rest = seededShuffle(distractors, `${card.id}:distractors`);
  const options = [...rest];
  options.splice(target, 0, card.answer);
  return { options, correctIndex: target };
}

/** Small subject-specific fallback bank, used only when authored pools are too small. */
const FALLBACK: Partial<Record<SubjectId, Partial<Record<CardLang, Partial<Record<AnswerType, string[]>>>>>> = {
  math: {
    fr: {
      number: ["0", "1", "−1", "2"],
      concept: ["$x^2$", "$1/x$", "$e^x$", "aucune valeur"],
    },
    ar: {
      number: ["0", "1", "−1", "2"],
      concept: ["$x^2$", "$1/x$", "$e^x$", "لا قيمة"],
    },
  },
  pc: {
    fr: {
      number: ["0", "1", "−1", "2"],
      concept: ["aucune de ces réponses", "une constante arbitraire", "le signe opposé", "la même grandeur"],
    },
    ar: {
      number: ["0", "1", "−1", "2"],
      concept: ["لا شيء من ذلك", "ثابت اعتباطي", "الإشارة المعاكسة", "نفس المقدار"],
    },
  },
  svt: {
    fr: {
      number: ["0", "1", "2", "4"],
      concept: ["aucune de ces réponses", "la paroi cellulaire", "le noyau seulement", "un mécanisme indépendant"],
    },
    ar: {
      number: ["0", "1", "2", "4"],
      concept: ["لا شيء من ذلك", "الجدار الخلوي", "النواة فقط", "آلية مستقلة"],
    },
  },
  philo: {
    ar: {
      concept: ["الإحساس", "اللاشعور", "الضرورة", "المصلحة الفردية"],
      person: ["أفلاطون", "ديكارت", "كانت", "سبينوزا"],
    },
  },
  ar: {
    ar: {
      concept: ["التقرير", "المجاز", "الطباق", "الجناس"],
    },
  },
  histgeo: {
    ar: {
      year: ["1914", "1929", "1945", "1956"],
      number: ["1912", "1956", "1975", "1991"],
      concept: ["حلف وارسو", "عصبة الأمم", "مؤتمر باندونغ", "الاتحاد الأوروبي"],
    },
  },
  islamique: {
    ar: {
      concept: ["الاستقامة", "التقوى", "الإخلاص", "التوازن"],
    },
  },
  traduction: {
    ar: {
      concept: ["الترجمة الحرفية", "الأسلوب الأدبي", "المصطلح الفلسفي", "الحقل الدلالي"],
    },
  },
  fr: {
    fr: {
      concept: ["la comparaison", "la métaphore", "le registre pathétique", "la focalisation externe"],
      person: ["Victor Hugo", "Émile Zola", "Guy de Maupassant", "Molière"],
    },
  },
  eco: {
    fr: {
      number: ["0 %", "5 %", "10 %", "25 %"],
      concept: ["la consommation finale", "l'épargne nationale", "le solde budgétaire", "la balance commerciale"],
    },
  },
  gestion: {
    fr: {
      number: ["10 %", "20 %", "25 %", "50 %"],
      concept: ["la trésorerie nette", "le résultat d'exploitation", "le budget prévisionnel", "la valeur ajoutée"],
    },
  },
  si: {
    fr: {
      concept: ["une fonction contrainte", "une fonction technique", "un organe de commande", "un capteur analogique"],
    },
  },
  en: {
    en: {
      concept: ["a noun clause", "the present perfect", "a relative pronoun", "the passive voice"],
    },
  },
};

function fallbackCandidates(
  card: EngineCard,
  type: AnswerType,
  existing: string[]
): string[] {
  const bank = FALLBACK[card.subject]?.[card.lang]?.[type] || [];
  if (type === "year" && bank.length === 0) {
    // A year answer must always get four-digit year distractors.
    return ["1914", "1929", "1945", "1975", "1989", "1991", "2000"].filter(
      (year) => !isNearDuplicate(year, card.answer) && !existing.some((item) => isNearDuplicate(item, year))
    );
  }
  return bank.filter(
    (item) =>
      textMatchesLang(item, card.lang, card.subject) &&
      !isNearDuplicate(item, card.answer) &&
      !existing.some((used) => isNearDuplicate(used, item))
  );
}

/**
 * Build the 4 QCM choices for one card.
 * Rules: same subject + same content language + same answer type, no near-duplicates,
 * and a deterministic correct-answer position.
 */
export function buildChoices(card: EngineCard, pool: EngineCard[]): CardChoices {
  const authored = validAuthoredChoices(card);
  if (authored) return authored;

  const type = answerTypeOf(card.answer, card.q);
  const candidates: string[] = [];
  const addCandidate = (value: string, ownerQuestion?: string) => {
    const option = (value || "").trim();
    if (!option) return;
    if (!textMatchesLang(option, card.lang, card.subject)) return;
    if (isNearDuplicate(option, card.answer)) return;
    if (candidates.some((used) => isNearDuplicate(used, option))) return;
    const candidateType = ownerQuestion !== undefined
      ? answerTypeOf(option, ownerQuestion)
      : buildTypeForCandidate(option, card, pool);
    if (candidateType !== type) return;
    candidates.push(option);
  };

  const scoped = pool
    .filter(
      (candidate) =>
        candidate.id !== card.id &&
        candidate.subject === card.subject &&
        candidate.lang === card.lang &&
        sameScope(card, candidate)
    )
    .sort((a, b) => hashString(`${card.id}:${a.id}`) - hashString(`${card.id}:${b.id}`));

  for (const candidate of scoped) {
    // Person cards take names from other person answers, never random role options.
    if (type !== "person") {
      for (const option of candidate.rawOptions || []) addCandidate(option, candidate.q);
    }
    addCandidate(candidate.answer, candidate.q);
    if (candidates.length >= 12) break;
  }

  if (candidates.length < 3) {
    for (const option of fallbackCandidates(card, type, candidates)) addCandidate(option, card.q);
  }

  // Last-resort typed numeric placeholders keep the format strict without crossing types.
  if (candidates.length < 3) {
    const numeric = type === "year" || type === "number";
    const base = numeric ? (type === "year" ? [1914, 1929, 1945, 1975, 1989, 1991] : [1, 2, 3, 4, 5]) : [];
    for (const value of base) {
      if (candidates.length >= 3) break;
      addCandidate(String(value), card.q);
    }
  }

  const distractors = candidates.slice(0, 3);
  if (distractors.length < 3) {
    // Never show fewer than four choices; this branch is covered by the verify-content guards.
    throw new Error(`Not enough ${type} distractors for flashcard ${card.id}`);
  }
  return buildShuffled(card, distractors);
}

function buildTypeForCandidate(option: string, card: EngineCard, pool: EngineCard[]): AnswerType {
  // The option belongs to the card language/subject; classify it with its own question when known.
  const owner = pool.find(
    (candidate) =>
      candidate.id !== card.id &&
      (normalizeOption(candidate.answer) === normalizeOption(option) ||
        (candidate.rawOptions || []).some((raw) => normalizeOption(raw) === normalizeOption(option)))
  );
  return answerTypeOf(option, owner?.q || "");
}

/** Build choices for a whole card list; exported for tests and verification. */
export function buildChoiceMap(cards: EngineCard[]): Map<string, CardChoices> {
  const map = new Map<string, CardChoices>();
  for (const card of cards) map.set(card.id, buildChoices(card, cards));
  return map;
}
