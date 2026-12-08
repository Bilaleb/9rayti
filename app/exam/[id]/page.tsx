import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { EXAMS, findExam } from "@/lib/content";
import { pickFor } from "@/lib/content/subjects";
import ExamRunner from "@/components/ExamRunner";

export function generateStaticParams() {
  return EXAMS.map((exam) => ({ id: exam.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const exam = findExam(id);
  return { title: exam ? `${pickFor(exam.subject, exam.title, "fr")} · 9rayti` : "Examen · 9rayti" };
}

export default async function ExamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exam = findExam(id);
  if (!exam) notFound();
  return <ExamRunner exam={exam} />;
}
