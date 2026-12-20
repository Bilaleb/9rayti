import type { ExerciseItem, ExerciseVideoItem } from "../types";
import { EXERCISES_MATH } from "./exercises-math";
import { EXERCISES_PC } from "./exercises-pc";
import { EXERCISES_SVT } from "./exercises-svt";
import { EXERCISES_ECO } from "./exercises-eco";
import { EXERCISES_SI } from "./exercises-si";
import { EXERCISES_EN } from "./exercises-en";
import { EXERCISES_LETTRES } from "./exercises-lettres";
import { EXERCISES_PHILO } from "./exercises-philo";
import { EXERCISES_HISTGEO } from "./exercises-histgeo";
import { EXERCISES_ISLAMIQUE } from "./exercises-islamique";
import { EXERCISES_REGIONAL } from "./exercises-regional";
import { EXERCISES_1BAC_FR_SPLIT } from "./exercises-1bac-fr-split";
import { EXERCISES_1BAC_AR_SPLIT } from "./exercises-1bac-ar-split";
import { EXERCISES_LSH_AR_SPLIT } from "./exercises-lsh-ar-split";
import { EXERCISES_1BAC_ISLAMIQUE_SPLIT } from "./exercises-1bac-islamique-split";
import { EXERCISES_1BAC_GEO_SPLIT } from "./exercises-1bac-geo-split";
import { EXERCISES_1BAC_PC_SVT_SPLIT } from "./exercises-1bac-pc-svt-split";
import { EXERCISE_VIDEOS as BASE_EXERCISE_VIDEOS } from "./exercise-videos";
import { CURATED_EXERCISE_VIDEOS } from "./curated-videos";
import { ARABE_EXERCISE_VIDEOS } from "./arabe-videos";
import { ALL_LESSONS, HIDDEN_LESSON_SLUGS } from "./index";

const curatedById = new Map(CURATED_EXERCISE_VIDEOS.map((v) => [v.id, v]));
const activeSlugs = new Set(
  ALL_LESSONS.filter((l) => !HIDDEN_LESSON_SLUGS.has(l.slug)).map((l) => l.slug)
);
const arabeSlugs = new Set(ARABE_EXERCISE_VIDEOS.map((v) => v.lessonSlug));
/** Base catalog with verified approved-channel replacements applied by slot id. */
export const EXERCISE_VIDEOS: ExerciseVideoItem[] = [
  ...BASE_EXERCISE_VIDEOS.map((v) => curatedById.get(v.id) ?? v).filter(
    (v) => activeSlugs.has(v.lessonSlug) && !arabeSlugs.has(v.lessonSlug)
  ),
  ...ARABE_EXERCISE_VIDEOS,
];

/** All exercises for all 146 lessons (3 per lesson: easy, medium, hard). */
export const EXERCISES: ExerciseItem[] = [
  ...EXERCISES_MATH,
  ...EXERCISES_PC,
  ...EXERCISES_SVT,
  ...EXERCISES_ECO,
  ...EXERCISES_SI,
  ...EXERCISES_EN,
  ...EXERCISES_LETTRES,
  ...EXERCISES_PHILO,
  ...EXERCISES_HISTGEO,
  ...EXERCISES_ISLAMIQUE,
  ...EXERCISES_REGIONAL,
  ...EXERCISES_1BAC_FR_SPLIT,
  ...EXERCISES_1BAC_AR_SPLIT,
  ...EXERCISES_LSH_AR_SPLIT,
  ...EXERCISES_1BAC_ISLAMIQUE_SPLIT,
  ...EXERCISES_1BAC_GEO_SPLIT,
  ...EXERCISES_1BAC_PC_SVT_SPLIT,
];

export function exercisesForLesson(slug: string): ExerciseItem[] {
  const order = { easy: 0, medium: 1, hard: 2 } as const;
  return EXERCISES.filter((e) => e.lessonSlug === slug).sort(
    (a, b) => order[a.difficulty] - order[b.difficulty]
  );
}

export function exerciseVideosForLesson(slug: string): ExerciseVideoItem[] {
  return EXERCISE_VIDEOS.filter((v) => v.lessonSlug === slug);
}
