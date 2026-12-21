import { NextResponse } from "next/server";
import { generate, isConfigured, AI_UNCONFIGURED_ERROR } from "@/lib/ai";

export const runtime = "nodejs";
export const maxDuration = 60;

type ExplainBody = {
  lessonTitle?: string;
  lessonSummary?: string;
  lessonContent?: string;
  explanation?: string;
  lang?: string;
  followUpQuestion?: string;
  followUpAnswer?: string;
};

function parseJsonObject(text: string): Record<string, unknown> | null {
  try {
    const cleaned = text
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "");
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start < 0 || end <= start) return null;
    const parsed = JSON.parse(cleaned.slice(start, end + 1));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  if (!isConfigured()) {
    return NextResponse.json(
      { error: "unconfigured", message: AI_UNCONFIGURED_ERROR },
      { status: 503 }
    );
  }

  let body: ExplainBody;
  try {
    body = (await request.json()) as ExplainBody;
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const lessonTitle = (body.lessonTitle ?? "").trim().slice(0, 200);
  const lessonSummary = (body.lessonSummary ?? "").trim().slice(0, 800);
  const lessonContent = (body.lessonContent ?? "").trim().slice(0, 5000);
  const explanation = (body.explanation ?? "").trim().slice(0, 4000);
  const followUpQuestion = (body.followUpQuestion ?? "").trim().slice(0, 800);
  const followUpAnswer = (body.followUpAnswer ?? "").trim().slice(0, 1500);
  const lang = body.lang === "ar" ? "ar" : "fr";

  if (!lessonTitle || explanation.length < 20) {
    return NextResponse.json({ error: "too_short" }, { status: 400 });
  }

  const languageHint =
    lang === "ar"
      ? "Réponds en arabe standard clair et simple (tous les champs JSON en arabe)."
      : "Réponds en français clair et simple (tous les champs JSON en français).";

  const followUpBlock = followUpQuestion
    ? `\nQuestion de suivi posée : ${followUpQuestion}\n${
        followUpAnswer
          ? `Réponse de l'élève à cette question : ${followUpAnswer}`
          : "L'élève n'a pas encore répondu à la question de suivi."
      }\nSi une réponse est fournie, évalue-la aussi dans feedback, mets à jour gaps, et pose une nouvelle question de suivi adaptée.`
    : "";

  const system = `Tu es un professeur de lycée marocain qui vérifie la compréhension d'une leçon à partir de l'explication d'un élève avec ses propres mots.

Leçon : ${lessonTitle}
Résumé officiel : ${lessonSummary}
Contenu de référence de la leçon :
${lessonContent}

Règles :
- Compare l'explication de l'élève au contenu de référence uniquement.
- Signale les erreurs, les confusions et les points importants oubliés.
- Ne donne pas un corrigé complet à la place de l'élève : aide-le à compléter sa pensée.
- Sois encourageant, précis et concis.
- Réponds STRICTEMENT avec un seul objet JSON valide, sans texte autour, au format :
{"feedback":"2 à 4 phrases de retour personnalisé","gaps":["point manquant ou imprécis", "..."],"followUp":"une seule question ciblée pour vérifier la suite"}
- gaps contient 0 à 4 éléments maximum.
- followUp contient une seule question.
${languageHint}${followUpBlock}`;

  const userContent = `Explication de l'élève :\n${explanation}${
    followUpAnswer ? `\n\nRéponse à la question de suivi :\n${followUpAnswer}` : ""
  }`;

  const result = await generate({
    system,
    messages: [{ role: "user", content: userContent }],
  });

  if (!result.ok) {
    return NextResponse.json(
      {
        error: result.code,
        message: result.code === "unconfigured" ? AI_UNCONFIGURED_ERROR : "ai_error",
      },
      { status: result.code === "unconfigured" ? 503 : 502 }
    );
  }

  const parsed = parseJsonObject(result.text);
  const feedback =
    parsed && typeof parsed.feedback === "string" ? parsed.feedback.trim() : "";
  const gaps =
    parsed && Array.isArray(parsed.gaps)
      ? parsed.gaps
          .filter((g): g is string => typeof g === "string" && g.trim().length > 0)
          .map((g) => g.trim())
          .slice(0, 4)
      : [];
  const followUp =
    parsed && typeof parsed.followUp === "string" ? parsed.followUp.trim() : "";

  if (!feedback) {
    return NextResponse.json({ error: "bad_response" }, { status: 502 });
  }

  return NextResponse.json({ feedback, gaps, followUp });
}
