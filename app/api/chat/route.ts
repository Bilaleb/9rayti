import { NextResponse } from "next/server";
import { generate, isConfigured, type ChatMessage } from "@/lib/ai";
import { tutorSystemPrompt } from "@/lib/prompts";
import { isArabicSubject, isEnglishSubject } from "@/lib/content/subjects";
import { dataUrlParts } from "@/lib/utils";
import type { SubjectId } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  if (!isConfigured()) {
    return NextResponse.json(
      {
        error: "unconfigured",
        message:
          "Ajoute une clé GEMINI_API_KEY (gratuite) côté serveur pour activer 9ray AI.",
      },
      { status: 503 }
    );
  }

  let body: {
    messages?: ChatMessage[];
    lang?: string;
    subject?: string;
    profile?: { level?: "1bac" | "2bac"; track?: string };
    lessonTitle?: string;
    context?: string;
    weakTopics?: string[];
    image?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const messages = (body.messages ?? [])
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-16)
    .map((m) => ({ ...m, content: m.content.slice(0, 4000) }));

  if (!messages.length) {
    return NextResponse.json({ error: "empty" }, { status: 400 });
  }

  const subjectId =
    typeof body.subject === "string" &&
    [
      "math",
      "pc",
      "svt",
      "philo",
      "fr",
      "ar",
      "en",
      "histgeo",
      "eco",
      "gestion",
      "islamique",
      "si",
    ].includes(body.subject)
      ? (body.subject as SubjectId)
      : undefined;

  // Matières enseignées en arabe ou en anglais : l'IA répond dans la langue
  // de la matière, quelle que soit la langue de l'interface.
  const languageHint =
    subjectId && isArabicSubject(subjectId)
      ? "L'élève travaille une matière enseignée en arabe (philosophie, arabe, histoire-géographie). Réponds en arabe standard simple, même si l'interface est en français."
      : subjectId && isEnglishSubject(subjectId)
        ? "The student is studying the English subject (grammar, vocabulary, reading, writing). Answer in English only, even if the interface language is French or Arabic."
        : body.lang === "ar"
          ? "L'élève a choisi l'arabe. Réponds en arabe standard simple."
          : body.lang === "dar"
            ? "L'élève a choisi la darija. Réponds en darija marocaine (lettres latines), avec les termes scientifiques en français si nécessaire."
            : "L'élève a choisi le français. Réponds en français.";

  const subjectLine = subjectId
    ? `Matière concernée : ${subjectId}.`
    : "";
  const lessonLine = body.lessonTitle
    ? `Chapitre actif : ${body.lessonTitle}. Adapte tes explications à ce chapitre.`
    : "";
  const weakLine =
    Array.isArray(body.weakTopics) && body.weakTopics.length
      ? `Points faibles de l'élève : ${body.weakTopics.join(", ")}. Insiste sur ces points si pertinent.`
      : "";
  const contextLine =
    typeof body.context === "string" && body.context.trim()
      ? `Contenu exact que l'élève est en train d'étudier : ${body.context
          .trim()
          .slice(0, 2000)}\nRéponds en te basant sur ce contenu précis.`
      : "";

  const image =
    typeof body.image === "string" &&
    body.image.startsWith("data:image/") &&
    body.image.length < 8_000_000
      ? dataUrlParts(body.image)
      : undefined;

  const photoLine = image
    ? "L'élève a joint la photo d'un exercice manuscrit ou imprimé. Lis d'abord l'énoncé visible sur la photo, reformule-le, puis résous-le étape par étape dans le style du Bac marocain. Termine par la réponse finale encadrée."
    : "";

  const result = await generate({
    system: `${tutorSystemPrompt(body.profile)}\n${subjectLine}\n${lessonLine}\n${contextLine}\n${weakLine}\n${photoLine}\n\n${languageHint}`,
    messages,
    image,
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.code, message: result.message },
      { status: result.code === "unconfigured" ? 503 : 502 }
    );
  }

  return NextResponse.json({ text: result.text });
}
