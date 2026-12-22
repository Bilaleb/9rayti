import { NextResponse } from "next/server";
import {
  cleanTimezone,
  isValidReminderTime,
  sanitizeInstallId,
  sanitizePushEndpoint,
  sanitizePushKeys,
} from "@/lib/push-reminders";
import { createRateLimiter, createRecentCache } from "@/lib/push-rate-limit";
import {
  getPushServerConfig,
  removePushSubscription,
  replacePushSubscriptionEndpoint,
  upsertPushSubscription,
} from "@/lib/push-server";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 4096;
const ipLimiter = createRateLimiter({ limit: 30, windowMs: 60_000, maxKeys: 5000 });
const endpointLimiter = createRateLimiter({ limit: 10, windowMs: 60_000, maxKeys: 5000 });
const recentUpserts = createRecentCache({ ttlMs: 60_000, maxKeys: 5000 });

function badRequest(error = "bad_request") {
  return NextResponse.json({ ok: false, error }, { status: 400 });
}

function unconfigured() {
  return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
}

function rateLimited(retryAfterSeconds: number) {
  return NextResponse.json(
    { ok: false, error: "rate_limited", retryAfterSeconds },
    { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
  );
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const first = forwarded.split(",")[0]?.trim();
  const ip = first || request.headers.get("x-real-ip")?.trim() || "unknown";
  return ip.slice(0, 64);
}

async function readJsonBody(request: Request): Promise<Record<string, unknown> | null> {
  const length = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(length) && length > MAX_BODY_BYTES) return null;
  try {
    const parsed = (await request.json()) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const byIp = ipLimiter.check(clientKey(request));
  if (!byIp.allowed) return rateLimited(byIp.retryAfterSeconds);

  const body = await readJsonBody(request);
  if (!body) return badRequest();

  const endpoint = sanitizePushEndpoint(body.endpoint);
  const keys = sanitizePushKeys(body.keys);
  if (!endpoint || !keys) return badRequest();

  const byEndpoint = endpointLimiter.check(endpoint);
  if (!byEndpoint.allowed) return rateLimited(byEndpoint.retryAfterSeconds);

  const config = getPushServerConfig();
  if (!config) return unconfigured();

  // Service worker renewal: old endpoint is a capability for the stored row.
  if (typeof body.oldEndpoint === "string" && body.oldEndpoint.trim()) {
    const oldEndpoint = sanitizePushEndpoint(body.oldEndpoint);
    if (!oldEndpoint) return badRequest();
    try {
      const refreshed = await replacePushSubscriptionEndpoint(config, oldEndpoint, {
        endpoint,
        p256dh: keys.p256dh,
        auth: keys.auth,
      });
      return NextResponse.json({ ok: true, refreshed });
    } catch (error) {
      console.error("Reminder subscription refresh failed:", error instanceof Error ? error.message : String(error));
      return NextResponse.json({ ok: false, error: "save_failed" }, { status: 500 });
    }
  }

  const installId = sanitizeInstallId(body.installId);
  if (!installId) return badRequest();
  const lang = body.lang === "ar" ? "ar" : "fr";
  const time = isValidReminderTime(body.time) ? body.time.trim() : "19:00";
  const timezone = cleanTimezone(body.timezone);

  // Skip identical repeated syncs (for example on every focus/effect) so
  // other tabs or a tight retry loop do not write the same row again.
  const dedupeKey = [endpoint, installId, lang, time, timezone].join("\n");
  if (recentUpserts.has(dedupeKey)) {
    return NextResponse.json({ ok: true, deduped: true });
  }

  try {
    await upsertPushSubscription(config, {
      endpoint,
      p256dh: keys.p256dh,
      auth: keys.auth,
      installId,
      lang,
      time,
      timezone,
    });
    recentUpserts.remember(dedupeKey);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Reminder subscription save failed:", error instanceof Error ? error.message : String(error));
    return NextResponse.json({ ok: false, error: "save_failed" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const byIp = ipLimiter.check(clientKey(request));
  if (!byIp.allowed) return rateLimited(byIp.retryAfterSeconds);

  const body = await readJsonBody(request);
  if (!body) return badRequest();

  const endpoint = sanitizePushEndpoint(body.endpoint);
  const installId = sanitizeInstallId(body.installId);
  if (!endpoint || !installId) return badRequest();

  const byEndpoint = endpointLimiter.check(endpoint);
  if (!byEndpoint.allowed) return rateLimited(byEndpoint.retryAfterSeconds);

  const config = getPushServerConfig();
  if (!config) return unconfigured();

  try {
    await removePushSubscription(config, endpoint, installId);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Reminder subscription delete failed:", error instanceof Error ? error.message : String(error));
    return NextResponse.json({ ok: false, error: "delete_failed" }, { status: 500 });
  }
}
