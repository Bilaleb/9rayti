import { ALL_LESSONS, EXAMS } from "@/lib/content";

// Static JSON, regenerated at build time from the content files.
export const dynamic = "force-static";

export function GET() {
  return new Response(
    JSON.stringify({
      lessons: ALL_LESSONS.map((lesson) => lesson.slug),
      exams: EXAMS.map((exam) => exam.id),
    }),
    { headers: { "content-type": "application/json" } }
  );
}
