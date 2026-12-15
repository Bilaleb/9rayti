import { NextResponse } from "next/server";
import { generate, isConfigured, AI_USER_ERROR, type ChatMessage } from "@/lib/ai";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  if (!isConfigured()) {
    return NextResponse.json({ error: "unconfigured", message: "Configure une clé IA côté serveur." }, { status: 503 });
  }
  let body: { text?: string; subject?: string; lang?: string } = {};
  try { body = await request.json(); } catch { return NextResponse.json({ error: "bad_request" }, { status: 400 }); }
  const text = (body.text ?? "").trim().slice(0, 8000);
  if (text.length < 40) return NextResponse.json({ error: "too_short" }, { status: 400 });

  const langHint = body.lang === "ar" ? "Réponds en arabe standard." : "Réponds en français.";
  const system = `Tu es « 9ray AI », professeur marocain qui corrige une dissertation de Baccalauréat (${body.subject || "philosophie/français"}). ${langHint}
Évalue la copie selon : problématisation, plan (thèse/antithèse/synthèse), arguments et références, langue et style. Donne une note sur 20 avec justification, puis des conseils concrets pour améliorer. Sois bienveillant mais précis. Format Markdown court.`;

  const result = await generate({ system, messages: [{ role: "user", content: text }] });
  if (!result.ok) return NextResponse.json({ error: result.code, message: AI_USER_ERROR }, { status: 502 });
  return NextResponse.json({ text: result.text });
}
