/**
 * Pure logic for the legacy /study-plan page, kept outside the React file so
 * it can be unit-tested. Every returned link is a real route (never "#") and
 * a simulation is only proposed when it maps to an existing lab.
 */

export type StudySubject =
  | "math"
  | "physics"
  | "svt"
  | "philosophy"
  | "french"
  | "arabic"
  | "history"
  | "english";

export const STUDY_SUBJECTS: StudySubject[] = [
  "math",
  "physics",
  "svt",
  "philosophy",
  "french",
  "arabic",
  "history",
  "english",
];

export type SimId = "ohm" | "rlc" | "acid-base" | "radioactive";

/** Simulation id → real experimental lab (TpId) in /labs. */
export const SIM_LAB_TP: Record<SimId, string> = {
  ohm: "tp_ohm",
  rlc: "tp_rl",
  "acid-base": "tp_titration",
  radioactive: "tp_decay",
};

/** Subject → /lessons?subject= id (matches SubjectId in lib/types). */
export const SUBJECT_LESSON_ID: Record<StudySubject, string> = {
  math: "math",
  physics: "pc",
  svt: "svt",
  philosophy: "philo",
  french: "fr",
  arabic: "ar",
  history: "histgeo",
  english: "en",
};

/** Which simulations can be suggested for each subject. */
export const SUBJECT_SIM_MAP: Record<StudySubject, SimId[]> = {
  math: ["ohm", "rlc"],
  physics: ["ohm", "acid-base"],
  svt: ["acid-base", "radioactive"],
  philosophy: [],
  french: [],
  arabic: [],
  history: [],
  english: [],
};

/** Real lab route for a simulation id, or null when the id is unknown. */
export function simLabHref(simId: string | undefined | null): string | null {
  if (!simId) return null;
  const tp = SIM_LAB_TP[simId as SimId];
  return tp ? `/labs?tp=${tp}` : null;
}

/** Always-valid lesson list route for a subject (never "#"). */
export function lessonListHref(subject: StudySubject): string {
  const id = SUBJECT_LESSON_ID[subject] ?? "math";
  return `/lessons?subject=${id}`;
}

export function emptyCompletedCounts(): Record<StudySubject, number> {
  return {
    math: 0,
    physics: 0,
    svt: 0,
    philosophy: 0,
    french: 0,
    arabic: 0,
    history: 0,
    english: 0,
  };
}

/** Subject with the fewest completed simulations (stable on ties). */
export function pickSuggestedSubject(counts: Record<StudySubject, number>): StudySubject {
  let best: StudySubject = "math";
  let bestCount = Infinity;
  for (const subject of STUDY_SUBJECTS) {
    const value = counts[subject] ?? 0;
    if (value < bestCount) {
      bestCount = value;
      best = subject;
    }
  }
  return best;
}

export type StudyPlanItem = {
  subject: StudySubject;
  /** Only set when a real lab exists for this simulation. */
  simId?: SimId;
  /** Real lab route, or null when the subject has no simulation. */
  simHref: string | null;
  /** Real /lessons route, never "#". */
  lessonHref: string;
  reasonKey: "sp.reasonSim" | "sp.reason";
};

export function buildStudyPlanItem(counts: Record<StudySubject, number>): StudyPlanItem {
  const subject = pickSuggestedSubject(counts);
  const candidate = (SUBJECT_SIM_MAP[subject] ?? []).find((id) => simLabHref(id) !== null);
  const simHref = simLabHref(candidate);
  return {
    subject,
    simId: simHref ? candidate : undefined,
    simHref,
    lessonHref: lessonListHref(subject),
    reasonKey: simHref ? "sp.reasonSim" : "sp.reason",
  };
}
