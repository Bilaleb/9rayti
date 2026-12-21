import { NextResponse } from "next/server";
import { streamGenerate, isConfigured, type ChatMessage } from "@/lib/ai";
import { fastTutorSystemPrompt } from "@/lib/prompts";
import { isArabicSubject, isEnglishSubject } from "@/lib/content/subjects";
import { dataUrlParts } from "@/lib/utils";
import type { SubjectId } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const SUBJECT_IDS: SubjectId[] = [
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
];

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
    profile?: {
      level?: "1bac" | "2bac";
      track?: string;
      bacLibre?: boolean;
      arabicOption?: boolean;
    };
    lessonTitle?: string;
    context?: string;
    weakTopics?: string[];
    image?: string;
    hintFirst?: boolean;
    sources?: { title?: string; snippet?: string }[];
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Keep only the recent turns and trim long text. A smaller payload starts
  // the answer faster and costs fewer tokens.
  const messages = (body.messages ?? [])
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-10)
    .map((m) => ({ ...m, content: m.content.slice(0, 2500) }));

  if (!messages.length) {
    return NextResponse.json({ error: "empty" }, { status: 400 });
  }

  const subjectId =
    typeof body.subject === "string" &&
    SUBJECT_IDS.includes(body.subject as SubjectId)
      ? (body.subject as SubjectId)
      : undefined;

  const arabicOption = body.profile?.arabicOption === true;
  const languageHint =
    subjectId && isArabicSubject(subjectId)
      ? "L'élève travaille une matière enseignée en arabe. Réponds en arabe standard simple."
      : subjectId && isEnglishSubject(subjectId)
        ? "Answer in English only."
        : arabicOption || body.lang === "ar"
          ? "L'élève a choisi l'arabe (خيار عربي). Réponds en arabe standard simple, même si la question mélange quelques mots en français."
          : body.lang === "dar"
            ? "Réponds en darija marocaine (lettres latines)."
            : "L'élève a choisi le français. Réponds en français.";

  const subjectLine = subjectId ? `Matière : ${subjectId}.` : "";
  const lessonLine = body.lessonTitle
    ? `Chapitre actif : ${body.lessonTitle}.`
    : "";
  const weakLine =
    Array.isArray(body.weakTopics) && body.weakTopics.length
      ? `Points faibles : ${body.weakTopics.slice(0, 3).join(", ")}.`
      : "";
  const contextLine =
    typeof body.context === "string" && body.context.trim()
      ? `Contenu étudié : ${body.context.trim().slice(0, 1200)}`
      : "";

  const image =
    typeof body.image === "string" &&
    body.image.startsWith("data:image/") &&
    body.image.length < 8_000_000
      ? dataUrlParts(body.image)
      : undefined;

  const hintFirstRequested = body.hintFirst === true && !!image;
  const photoLine = hintFirstRequested
    ? "L'élève demande un indice d'abord. Lis l'énoncé de la photo, reformule-le brièvement, puis donne UNIQUEMENT un indice de méthode ou une piste, sans donner la réponse finale ni la correction complète. Termine en demandant à l'élève d'essayer avant de voir la correction."
    : image
      ? "Lis l'énoncé de la photo, reformule-le, puis résous-le étape par étape."
      : "";

  const sources = (body.sources ?? [])
    .filter(
      (s): s is { title: string; snippet: string } =>
        !!s && typeof s.title === "string" && typeof s.snippet === "string"
    )
    .slice(0, 3);
  const sourcesLine = sources.length > 0
    ? `Sources vérifiées dans les leçons de l'application :\n${sources
        .map((s, i) => `[${i + 1}] ${s.title} : ${s.snippet.slice(0, 500)}`)
        .join("\n")}\nUtilise ces sources en priorité et cite le titre de la leçon. Si elles ne suffisent pas, dis clairement que ce point n'est pas dans les leçons de l'application et réponds avec prudence.`
    : "Aucune source interne ne correspond à cette question. Si tu réponds à une question de cours, précise clairement que ce point n'est pas dans les leçons de l'application.";

  const system = [
    fastTutorSystemPrompt(body.profile),
    subjectLine,
    lessonLine,
    contextLine,
    weakLine,
    photoLine,
    sourcesLine,
    languageHint,
  ]
    .filter(Boolean)
    .join("\n");

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      try {
        for await (const chunk of streamGenerate({ system, messages, image })) {
          sent = true;
          controller.enqueue(encoder.encode(chunk));
        }
      } catch (error) {
        console.error("9ray AI stream failed:", error);
        if (!sent) {
          controller.enqueue(
            encoder.encode("\u0000ERROR")
          );
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
