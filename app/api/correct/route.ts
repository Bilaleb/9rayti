import { NextResponse } from "next/server";
import { generate, isConfigured, AI_USER_ERROR, type ChatMessage } from "@/lib/ai";
import { correctorSystemPrompt } from "@/lib/prompts";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_BASE64 = 6_000_000; // ≈ 4.5 MB binary

export async function POST(request: Request) {
  if (!isConfigured()) {
    return NextResponse.json(
      {
        error: "unconfigured",
        message:
          "Ajoute une clé GEMINI_API_KEY (gratuite) côté serveur pour activer la correction.",
      },
      { status: 503 }
    );
  }

  let body: {
    image?: string;
    note?: string;
    lang?: string;
    profile?: { level?: "1bac" | "2bac"; track?: string };
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const match = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(body.image ?? "");
  if (!match) {
    return NextResponse.json({ error: "invalid_image" }, { status: 400 });
  }
  if (match[2].length > MAX_BASE64) {
    return NextResponse.json({ error: "too_large" }, { status: 413 });
  }

  const languageHint =
    body.lang === "ar"
      ? "Réponds en arabe standard simple."
      : body.lang === "dar"
        ? "Réponds en darija marocaine en lettres latines, en gardant les formules en notation française."
        : "Réponds en français.";

  const note = (body.note ?? "").trim().slice(0, 600);
  const content: ChatMessage = {
    role: "user",
    content: note
      ? `Corrige cet exercice. Précision de l'élève : ${note}`
      : "Corrige cet exercice et suis exactement les trois parties demandées.",
  };

  const result = await generate({
    system: `${correctorSystemPrompt(body.profile)}\n\n${languageHint}`,
    messages: [content],
    image: { mime: match[1], data: match[2] },
  });

  if (!result.ok) {
    return NextResponse.json(
      { error: result.code, message: AI_USER_ERROR },
      { status: result.code === "unconfigured" ? 503 : 502 }
    );
  }

  return NextResponse.json({ text: result.text });
}
