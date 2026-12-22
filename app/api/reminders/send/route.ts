import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getPushServerConfig, sendDueReminders } from "@/lib/push-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function unauthorized() {
  return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
}

function safeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

async function handle(request: Request) {
  const cronSecret = (process.env.CRON_SECRET || "").trim();
  if (!cronSecret) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }
  const authorization = request.headers.get("authorization") || "";
  if (!safeEqual(authorization, `Bearer ${cronSecret}`)) return unauthorized();

  const config = getPushServerConfig();
  if (!config) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const summary = await sendDueReminders(new Date(), config);
    return NextResponse.json({ ok: true, ...summary });
  } catch (error) {
    console.error("Reminder push run failed:", error instanceof Error ? error.message : String(error));
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  return handle(request);
}

export async function POST(request: Request) {
  return handle(request);
}
