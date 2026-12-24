import type { Lang } from "./types";
import { translate } from "./i18n";

/** Shared Web Push reminder logic (safe to use in server routes and tests). */

export type PushLang = Lang;
export const DEFAULT_TIMEZONE = "Africa/Casablanca";
export const DEFAULT_REMINDER_TIME = "19:00";
export const MAX_ATTEMPTS_PER_DAY = 3;

export type PushSubscriptionRow = {
  id: string;
  endpoint: string;
  p256dh: string;
  auth_key: string;
  install_id: string;
  lang: PushLang;
  time: string;
  timezone: string;
  enabled: boolean;
  last_sent_on: string | null;
  last_attempt_on?: string | null;
  attempts_today?: number;
  failure_count?: number;
};

export type PushNotificationPayload = {
  title: string;
  body: string;
  url: string;
  tag: string;
  icon: string;
  badge: string;
};

export type ReminderBatchDeps = {
  send: (
    subscription: { endpoint: string; keys: { p256dh: string; auth: string } },
    payload: string,
    row: PushSubscriptionRow,
    localDate: string
  ) => Promise<unknown>;
  markSent: (row: PushSubscriptionRow, localDate: string) => Promise<void>;
  markFailed: (row: PushSubscriptionRow, localDate: string, message: string) => Promise<void>;
  remove: (row: PushSubscriptionRow) => Promise<void>;
  onError?: (message: string, error: unknown) => void;
};

export type ReminderBatchSummary = {
  checked: number;
  due: number;
  sent: number;
  failed: number;
  removed: number;
};

const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
const INSTALL_ID_RE = /^[A-Za-z0-9_-]{8,128}$/;
const formatterCache = new Map<string, Intl.DateTimeFormat>();

export function isValidReminderTime(value: unknown): value is string {
  return typeof value === "string" && TIME_RE.test(value.trim());
}

export function cleanTimezone(value: unknown): string {
  if (typeof value !== "string") return DEFAULT_TIMEZONE;
  const candidate = value.trim().slice(0, 64);
  if (!candidate) return DEFAULT_TIMEZONE;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: candidate }).format(new Date(0));
    return candidate;
  } catch {
    return DEFAULT_TIMEZONE;
  }
}

function formatterFor(timezone: string): Intl.DateTimeFormat {
  let formatter = formatterCache.get(timezone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    formatterCache.set(timezone, formatter);
  }
  return formatter;
}

/** Local calendar date and HH:MM time for one instant in an IANA timezone. */
export function localDateTime(timezone: unknown, now: Date = new Date()): {
  date: string;
  time: string;
} {
  const tz = cleanTimezone(timezone);
  const parts = formatterFor(tz).formatToParts(now);
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  let hour = pick("hour");
  if (hour === "24") hour = "00";
  return {
    date: `${pick("year")}-${pick("month")}-${pick("day")}`,
    time: `${hour}:${pick("minute")}`,
  };
}

/**
 * A subscription is due when it is enabled, not sent or attempted too many
 * times today, and the chosen local time has passed.
 */
export function isReminderDue(
  row: Pick<
    PushSubscriptionRow,
    "enabled" | "time" | "timezone" | "last_sent_on" | "last_attempt_on" | "attempts_today"
  >,
  now: Date = new Date()
): boolean {
  if (!row.enabled) return false;
  const local = localDateTime(row.timezone, now);
  if (row.last_sent_on === local.date) return false;
  if (
    row.last_attempt_on === local.date &&
    (row.attempts_today ?? 0) >= MAX_ATTEMPTS_PER_DAY
  ) {
    return false;
  }
  const time = isValidReminderTime(row.time) ? row.time.trim() : DEFAULT_REMINDER_TIME;
  return local.time >= time;
}

export function isExpiredEndpointError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const status = (error as { statusCode?: unknown; status?: unknown }).statusCode ??
    (error as { status?: unknown }).status;
  return status === 404 || status === 410;
}

export function reminderPushPayload(lang: PushLang): PushNotificationPayload {
  return {
    title: "9raya+",
    body: translate(lang, "reminders.pushBody"),
    url: "/plan",
    tag: "9rayti-daily-reminder",
    icon: "/icon-192.png",
    badge: "/favicon-32.png",
  };
}

export function sanitizePushEndpoint(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const endpoint = value.trim();
  if (!endpoint || endpoint.length > 4096) return null;
  try {
    const url = new URL(endpoint);
    return url.protocol === "https:" ? endpoint : null;
  } catch {
    return null;
  }
}

export function sanitizePushKeys(
  value: unknown
): { p256dh: string; auth: string } | null {
  if (!value || typeof value !== "object") return null;
  const keys = value as Record<string, unknown>;
  if (typeof keys.p256dh !== "string" || typeof keys.auth !== "string") return null;
  const p256dh = keys.p256dh.trim();
  const auth = keys.auth.trim();
  if (!p256dh || !auth || p256dh.length > 1024 || auth.length > 1024) return null;
  return { p256dh, auth };
}

export function sanitizeInstallId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const id = value.trim();
  return INSTALL_ID_RE.test(id) ? id : null;
}

/** Send one batch of due reminders; all I/O is injected for focused tests. */
export async function runReminderBatch(
  rows: PushSubscriptionRow[],
  now: Date,
  deps: ReminderBatchDeps,
  concurrency = 8
): Promise<ReminderBatchSummary> {
  const safeReport = (message: string, error: unknown) => {
    try {
      deps.onError?.(message, error);
    } catch {
      /* logging must not break the batch */
    }
  };

  let due: PushSubscriptionRow[];
  try {
    due = rows.filter((row) => isReminderDue(row, now));
  } catch (error) {
    safeReport("Failed to evaluate due reminders", error);
    return { checked: rows.length, due: 0, sent: 0, failed: 1, removed: 0 };
  }

  let sent = 0;
  let failed = 0;
  let removed = 0;

  async function handle(row: PushSubscriptionRow): Promise<void> {
    try {
      const localDate = localDateTime(row.timezone, now).date;
      const payload = JSON.stringify(reminderPushPayload(row.lang));
      const subscription = {
        endpoint: row.endpoint,
        keys: { p256dh: row.p256dh, auth: row.auth_key },
      };
      try {
        await deps.send(subscription, payload, row, localDate);
      } catch (error) {
        if (isExpiredEndpointError(error)) {
          try {
            await deps.remove(row);
            removed += 1;
          } catch (removeError) {
            failed += 1;
            safeReport("Failed to remove expired subscription", removeError);
          }
        } else {
          const message = error instanceof Error ? error.message.slice(0, 200) : "push failed";
          try {
            await deps.markFailed(row, localDate, message);
          } catch (markError) {
            safeReport("Failed to record push failure", markError);
          }
          failed += 1;
        }
        return;
      }
      try {
        await deps.markSent(row, localDate);
        sent += 1;
      } catch (markError) {
        failed += 1;
        safeReport("Failed to record sent reminder", markError);
      }
    } catch (error) {
      // Never let one malformed row or callback reject the whole batch.
      failed += 1;
      safeReport("Reminder batch row failed", error);
    }
  }

  const safeConcurrency = Math.max(1, Math.min(32, Math.floor(concurrency) || 1));
  for (let index = 0; index < due.length; index += safeConcurrency) {
    await Promise.all(due.slice(index, index + safeConcurrency).map(handle));
  }

  return { checked: rows.length, due: due.length, sent, failed, removed };
}
