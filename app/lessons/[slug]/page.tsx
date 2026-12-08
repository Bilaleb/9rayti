import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALL_LESSONS, findLesson } from "@/lib/content";
import { pickFor } from "@/lib/content/subjects";
import LessonReader from "@/components/LessonReader";

export function generateStaticParams() {
  return ALL_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = findLesson(slug);
  if (!lesson) return { title: "Leçon · 9rayti" };
  return {
    title: `${pickFor(lesson.subject, lesson.title, "fr")} · 9rayti`,
    description: pickFor(lesson.subject, lesson.summary, "fr"),
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = findLesson(slug);
  if (!lesson) notFound();
  return <LessonReader lesson={lesson} />;
}
