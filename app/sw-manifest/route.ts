import { ALL_EXAMS, ALL_LESSONS } from "@/lib/content";

export const dynamic = "force-static";

/** Routes the service worker precaches after install. */
export function GET() {
  return Response.json({
    lessons: ALL_LESSONS.map((lesson) => lesson.slug),
    exams: ALL_EXAMS.map((exam) => exam.id),
  });
}
