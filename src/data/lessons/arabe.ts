import type { Lesson } from "../../../lib/types";

/**
 * The 1ère Bac Arabic stubs that used to live here (ar-lesson-1..9) were
 * weak duplicates of the single 1ère Bac lesson `ar-1bac-regional` in
 * lib/content/lessons-1bac-ar-eco.ts, which covers the same topics
 * (أنواع الخطاب، قضايا معاصرة، مفاهيم، القيم الإنسانية، علوم اللغة،
 * التعبير والإنشاء) with full chunks and checkpoints. They were removed
 * so students see one strong lesson instead of nine thin duplicates.
 * Keep this export empty so LESSONS_OFFICIAL stays valid.
 */
export const ARABE_LESSONS: Lesson[] = [];
