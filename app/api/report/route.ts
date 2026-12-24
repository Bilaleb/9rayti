import { NextResponse } from "next/server";
import {
  REPORT_TO,
  buildReportMailto,
  isReportCategory,
  reportMetadata,
  type ReportPayload,
} from "@/lib/report";
import { dataUrlParts } from "@/lib/utils";

export const runtime = "nodejs";
export const maxDuration = 30;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function clean(value: unknown, max = 4000): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function emailBody(payload: ReportPayload): { text: string; html: string } {
  const metadata = reportMetadata(payload);
  const text = [
    "Nouveau signalement 9raya+",
    "",
    payload.message,
    "",
    "--- Métadonnées ---",
    metadata,
    payload.screenshot
      ? `\nCapture: ${payload.screenshot.name} (${payload.screenshot.type})`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const rows = metadata
    .split("\n")
    .filter(Boolean)
    .map((row) => `<tr><td style="padding:4px 8px;vertical-align:top">${escapeHtml(row)}</td></tr>`)
    .join("");

  const html = `<div style="font-family:system-ui,sans-serif;line-height:1.6;color:#0f172a">
    <h2 style="color:#0f172a">Nouveau signalement 9raya+</h2>
    <p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border-radius:8px">${escapeHtml(payload.message)}</p>
    <table style="border-collapse:collapse;font-size:13px;color:#475569">${rows}</table>
  </div>`;

  return { text, html };
}

async function sendWithResend(payload: ReportPayload) {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return null;
  const to = process.env.REPORT_TO_EMAIL?.trim() || REPORT_TO;
  const from =
    process.env.REPORT_FROM_EMAIL?.trim() || "9raya+ <onboarding@resend.dev>";
  const { text, html } = emailBody(payload);
  const attachments = payload.screenshot
    ? [
        {
          filename: payload.screenshot.name || "capture.jpg",
          content: dataUrlParts(payload.screenshot.data).data,
        },
      ]
    : undefined;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email || undefined,
      subject: `[9raya+ report] ${payload.category}${
        payload.subject ? ` · ${payload.subject}` : ""
      }`,
      text,
      html,
      attachments,
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend ${res.status}: ${(await res.text()).slice(0, 200)}`);
  }
  return "resend";
}

async function sendWithWeb3Forms(payload: ReportPayload) {
  const key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!key) return null;
  const { text } = emailBody(payload);
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: key,
      subject: `[9raya+ report] ${payload.category}${
        payload.subject ? ` · ${payload.subject}` : ""
      }`,
      from_name: payload.name || "9raya+",
      email: payload.email || undefined,
      message: text,
    }),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  if (!res.ok || !data.success) {
    throw new Error(`Web3Forms ${res.status}`);
  }
  return "web3forms";
}

export async function POST(request: Request) {
  let body: Partial<ReportPayload> & { category?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const message = clean(body.message, 5000);
  if (message.length < 5) {
    return NextResponse.json({ ok: false, error: "empty" }, { status: 400 });
  }

  const payload: ReportPayload = {
    category: isReportCategory(body.category) ? body.category : "other",
    subject: clean(body.subject, 120) || undefined,
    message,
    name: clean(body.name, 80) || undefined,
    email: clean(body.email, 160) || undefined,
    page: clean(body.page, 80) || undefined,
    title: clean(body.title, 180) || undefined,
    url: clean(body.url, 500) || undefined,
    screenshot:
      body.screenshot &&
      typeof body.screenshot.data === "string" &&
      body.screenshot.data.startsWith("data:image/") &&
      body.screenshot.data.length < 6_000_000
        ? {
            name: clean(body.screenshot.name, 120) || "capture.jpg",
            type: clean(body.screenshot.type, 60) || "image/jpeg",
            data: body.screenshot.data,
          }
        : undefined,
    metadata:
      body.metadata && typeof body.metadata === "object"
        ? Object.fromEntries(
            Object.entries(body.metadata)
              .filter(
                ([key, value]) =>
                  typeof key === "string" &&
                  typeof value === "string" &&
                  key.length < 60 &&
                  value.length < 400
              )
              .slice(0, 14)
          )
        : undefined,
  };

  try {
    const provider = (await sendWithResend(payload)) ?? (await sendWithWeb3Forms(payload));
    if (provider) {
      return NextResponse.json({ ok: true, provider });
    }
  } catch (error) {
    console.error("Report email failed:", error);
    return NextResponse.json({
      ok: false,
      fallback: true,
      mailto: buildReportMailto(payload),
    });
  }

  // No email key yet: the client opens the student's mail app instead.
  return NextResponse.json({
    ok: false,
    fallback: true,
    mailto: buildReportMailto(payload),
  });
}
