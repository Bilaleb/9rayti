import type { AppState, Profile, SubjectId } from "./types";
import {
  SUBJECTS,
  examsFor,
  getLocalizedLesson,
  lessonsFor,
  pickFor,
} from "./content";
import { EXERCISES } from "./content/exercises";
import { coefficientsForTrack } from "./content/curriculum";
import { loadCheckpointAttempts } from "./checkpoint-log";
import { readSolvedExercises } from "./exerciseProgress";
import { examCountdownFor, type ExamKind } from "./exam-countdown";
import { rankWeakChapters } from "./weak-chapters";
import {
  dueWrongAnswers,
  getWrongAnswers,
  isMastered,
  wrongAnswersForProfile,
} from "./wrongAnswers";
import { getMistakes } from "./mistakes";

export type ReadinessStatus = "ready" | "needs" | "risk" | "not_started";

export type SubjectReadiness = {
  subject: SubjectId;
  name: string;
  emoji: string;
  color: string;
  bg: string;
  hasActivity: boolean;
  score: number;
  status: ReadinessStatus;
  breakdown: {
    coverage: number;
    accuracy: number | null;
    exercises: number | null;
    reviewHealth: number;
  };
  totalLessons: number;
  completedLessons: number;
  weakChapters: number;
  weakLessonSlug?: string;
  nextHref: string;
  nextKind: "training" | "lesson" | "flashcards";
};

export type ReadinessResult = {
  overall: number;
  daysToExam: number;
  examKind: ExamKind;
  subjects: SubjectReadiness[];
};

type Attempt = { ratio: number; at: number };

function normalizePrompt(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function statusFor(score: number, hasActivity: boolean): ReadinessStatus {
  if (!hasActivity) return "not_started";
  if (score >= 75) return "ready";
  if (score >= 45) return "needs";
  return "risk";
}

function weightedAccuracy(attempts: Attempt[]): number | null {
  if (attempts.length === 0) return null;
  const recent = [...attempts].sort((a, b) => a.at - b.at).slice(-8);
  let sum = 0;
  let weightSum = 0;
  recent.forEach((attempt, index) => {
    const weight = index + 1;
    sum += attempt.ratio * weight;
    weightSum += weight;
  });
  return weightSum > 0 ? Math.max(0, Math.min(100, (sum / weightSum) * 100)) : null;
}

/**
 * Transparent 0–100 readiness score per subject:
 * coverage 30% + accuracy 30% + exercises 20% + review health 20%.
 * All inputs come from real stored student data.
 */
export function readinessFor(
  state: AppState,
  profile: Profile | null
): ReadinessResult {
  const lessons = lessonsFor(profile);
  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  const solved = readSolvedExercises();
  const checkpoints = loadCheckpointAttempts();
  const allowedExams = new Map(examsFor(profile).map((e) => [e.id, e]));
  const profileWrong = wrongAnswersForProfile(getWrongAnswers(), profile, state.lang);
  const dueWrong = dueWrongAnswers(profileWrong);
  // Lesson errors are copied into the mistakes notebook automatically. Do not
  // count those copies twice: the Review Vault entry already tracks them.
  const vaultKeys = new Set(
    profileWrong.map((w) => `${w.subject}:${normalizePrompt(w.questionText)}`)
  );
  const manualMistakes = getMistakes().filter(
    (m) =>
      m.source === "manual" &&
      !vaultKeys.has(`${m.subject}:${normalizePrompt(m.prompt)}`)
  );
  const weakGroups = rankWeakChapters(state, profile);
  const coef = coefficientsForTrack(profile?.track ?? "pc");
  const coefRows = profile?.bacLibre
    ? [...(coef?.regional ?? []), ...(coef?.national ?? [])]
    : profile?.level === "1bac"
      ? coef?.regional ?? []
      : coef?.national ?? [];
  const coefBySubject: Record<string, number> = {};
  for (const row of coefRows) coefBySubject[row.subject] = (coefBySubject[row.subject] ?? 0) + row.coeff;

  const subjectIds = Array.from(new Set(lessons.map((l) => l.subject)));
  const entries: SubjectReadiness[] = subjectIds.map((subject) => {
    const subj = SUBJECTS.find((s) => s.id === subject) ?? SUBJECTS[0];
    const subjectLessons = lessons.filter((l) => l.subject === subject);
    const slugs = new Set(subjectLessons.map((l) => l.slug));
    const firstLesson = subjectLessons[0];
    const firstLoc = firstLesson
      ? getLocalizedLesson(firstLesson, {
          uiLang: state.lang,
          arabicOption: profile?.arabicOption,
          track: profile?.track,
        })
      : undefined;
    const name = pickFor(
      subject,
      subj.name,
      firstLoc?.contentLang ?? (state.lang === "ar" ? "ar" : "fr"),
      profile?.track
    );

    // 1. Lesson coverage (30%).
    const completedLessons = subjectLessons.filter((l) =>
      state.completed.includes(l.slug)
    ).length;
    const coverage =
      subjectLessons.length > 0 ? (completedLessons / subjectLessons.length) * 100 : 0;

    // 2. Recent quiz/checkpoint/exam accuracy (30%), weighted to the newest.
    const attempts: Attempt[] = [];
    for (const lesson of subjectLessons) {
      const result = state.quiz[lesson.slug];
      if (result && result.total > 0) {
        attempts.push({
          ratio: result.score / result.total,
          at: result.updatedAt ? new Date(result.updatedAt).getTime() : 0,
        });
      }
    }
    for (const [examId, score] of Object.entries(state.exams)) {
      const exam = allowedExams.get(examId);
      if (!exam || exam.subject !== subject || exam.totalPoints <= 0) continue;
      const at = state.examUpdatedAt?.[examId]
        ? new Date(state.examUpdatedAt[examId]).getTime()
        : 0;
      attempts.push({ ratio: score / exam.totalPoints, at });
    }
    for (const attempt of checkpoints) {
      if (attempt.subject !== subject || attempt.total <= 0) continue;
      attempts.push({
        ratio: attempt.score / attempt.total,
        at: new Date(attempt.date).getTime(),
      });
    }
    const accuracy = weightedAccuracy(attempts);

    // 3. Solved exercises / available exercises (20%).
    const subjectExercises = EXERCISES.filter((ex) => slugs.has(ex.lessonSlug));
    const solvedCount = subjectExercises.filter((ex) => solved[ex.id]).length;
    const exercises =
      subjectExercises.length > 0 ? (solvedCount / subjectExercises.length) * 100 : null;

    // 4. Review health (20%): penalized by overdue reviews and unresolved mistakes.
    const subjectWrong = profileWrong.filter((w) => w.subject === subject);
    const unresolved = subjectWrong.filter((w) => !isMastered(w)).length;
    const overdue = dueWrong.filter((w) => w.subject === subject).length;
    const manual = manualMistakes.filter((m) => m.subject === subject).length;
    const reviewHealth = Math.max(
      0,
      100 - overdue * 20 - unresolved * 8 - manual * 5
    );

    const hasActivity =
      completedLessons > 0 ||
      attempts.length > 0 ||
      solvedCount > 0 ||
      subjectWrong.length > 0 ||
      manual > 0;

    const score = hasActivity
      ? Math.max(
          0,
          Math.min(
            100,
            Math.round(
              coverage * 0.3 +
                (accuracy ?? 0) * 0.3 +
                (exercises ?? 0) * 0.2 +
                reviewHealth * 0.2
            )
          )
        )
      : 0;
    const status = statusFor(score, hasActivity);

    // Weak chapters in this subject (real mistakes + low quiz scores).
    const subjectWeakGroups = weakGroups.filter((g) => g.subject === subject);
    const weakSlugs = new Set(subjectWeakGroups.map((g) => g.lessonSlug));
    for (const lesson of subjectLessons) {
      const r = state.quiz[lesson.slug];
      if (r && r.total > 0 && r.score / r.total < 0.6) weakSlugs.add(lesson.slug);
    }
    const weakLesson = Array.from(weakSlugs)[0];

    let nextHref: string;
    let nextKind: SubjectReadiness["nextKind"];
    if (weakLesson) {
      nextHref = `/weak-training?chapter=${encodeURIComponent(weakLesson)}&subject=${subject}`;
      nextKind = "training";
    } else {
      const nextLesson = subjectLessons.find((l) => !state.completed.includes(l.slug)) ?? firstLesson;
      if (nextLesson) {
        nextHref = `/lessons/${encodeURIComponent(nextLesson.slug)}`;
        nextKind = "lesson";
      } else {
        nextHref = "/flashcards";
        nextKind = "flashcards";
      }
    }

    return {
      subject,
      name,
      emoji: subj.emoji,
      color: subj.color,
      bg: subj.bg,
      hasActivity,
      score,
      status,
      breakdown: {
        coverage: Math.round(coverage),
        accuracy: accuracy === null ? null : Math.round(accuracy),
        exercises: exercises === null ? null : Math.round(exercises),
        reviewHealth: Math.round(reviewHealth),
      },
      totalLessons: subjectLessons.length,
      completedLessons,
      weakChapters: weakSlugs.size,
      weakLessonSlug: weakLesson,
      nextHref,
      nextKind,
    };
  });

  // Urgent first: at risk, then not started, needs work, ready.
  const order: Record<ReadinessStatus, number> = {
    risk: 0,
    not_started: 1,
    needs: 2,
    ready: 3,
  };
  entries.sort((a, b) => {
    if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
    return a.score - b.score;
  });

  const weights = entries.map((e) => coefBySubject[e.subject] ?? 1);
  const weightSum = weights.reduce((sum, w) => sum + w, 0);
  const overall =
    entries.length === 0 || weightSum <= 0
      ? 0
      : Math.round(
          entries.reduce((sum, e, i) => sum + e.score * weights[i], 0) / weightSum
        );
  const info = examCountdownFor(profile);

  return {
    overall,
    daysToExam: info.days,
    examKind: info.kind,
    subjects: entries,
  };
}

/** Localized title helper for the report (falls back to subject name). */
export function readinessSubjectTitle(
  subject: SubjectId,
  state: AppState,
  profile: Profile | null
): string {
  const subj = SUBJECTS.find((s) => s.id === subject) ?? SUBJECTS[0];
  return pickFor(subject, subj.name, state.lang, profile?.track);
}

