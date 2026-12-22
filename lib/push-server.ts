import { sendNotification } from "web-push";
import {
  runReminderBatch,
  type PushLang,
  type PushSubscriptionRow,
  type ReminderBatchSummary,
} from "./push-reminders";

export type PushServerConfig = {
  supabaseUrl: string;
  supabaseServiceKey: string;
  vapidSubject: string;
  vapidPublicKey: string;
  vapidPrivateKey: string;
};

export type PushSubscriptionInput = {
  endpoint: string;
  p256dh: string;
  auth: string;
  installId: string;
  lang: PushLang;
  time: string;
  timezone: string;
};

const DEFAULT_VAPID_SUBJECT = "mailto:contact@9rayti.app";

export function getPushServerConfig(
  env: NodeJS.ProcessEnv = process.env
): PushServerConfig | null {
  const supabaseUrl = (env.NEXT_PUBLIC_SUPABASE_URL || env.SUPABASE_URL || "")
    .trim()
    .replace(/\/+$/, "");
  const supabaseServiceKey = (env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  const vapidPublicKey = (env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || "").trim();
  const vapidPrivateKey = (env.VAPID_PRIVATE_KEY || "").trim();
  const vapidSubject = (env.VAPID_SUBJECT || "").trim() || DEFAULT_VAPID_SUBJECT;
  if (!/^https:\/\//i.test(supabaseUrl)) return null;
  if (!supabaseServiceKey || !vapidPublicKey || !vapidPrivateKey) return null;
  if (!/^mailto:\S+@\S+/i.test(vapidSubject) && !/^https:\/\//i.test(vapidSubject)) {
    return null;
  }
  return {
    supabaseUrl,
    supabaseServiceKey,
    vapidSubject,
    vapidPublicKey,
    vapidPrivateKey,
  };
}

async function supabaseRequest(
  config: PushServerConfig,
  path: string,
  init: RequestInit = {}
): Promise<Response> {
  return fetch(`${config.supabaseUrl}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: config.supabaseServiceKey,
      Authorization: `Bearer ${config.supabaseServiceKey}`,
      "Content-Type": "application/json",
      ...((init.headers as Record<string, string> | undefined) ?? {}),
    },
    cache: "no-store",
  });
}

async function ensureOk(response: Response, action: string): Promise<void> {
  if (response.ok) return;
  const detail = await response.text().catch(() => "");
  throw new Error(`Supabase ${action} failed: ${response.status} ${detail.slice(0, 120)}`);
}

export async function upsertPushSubscription(
  config: PushServerConfig,
  input: PushSubscriptionInput
): Promise<void> {
  const response = await supabaseRequest(config, "push_subscriptions?on_conflict=endpoint", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify({
      endpoint: input.endpoint,
      p256dh: input.p256dh,
      auth_key: input.auth,
      install_id: input.installId,
      lang: input.lang,
      time: input.time,
      timezone: input.timezone,
      enabled: true,
      updated_at: new Date().toISOString(),
    }),
  });
  await ensureOk(response, "upsert subscription");
}

export async function removePushSubscription(
  config: PushServerConfig,
  endpoint: string,
  installId: string
): Promise<void> {
  const query = `endpoint=eq.${encodeURIComponent(endpoint)}&install_id=eq.${encodeURIComponent(installId)}`;
  const response = await supabaseRequest(config, `push_subscriptions?${query}`, {
    method: "DELETE",
    headers: { Prefer: "return=minimal" },
  });
  await ensureOk(response, "remove subscription");
}

/** Renew a browser push endpoint after pushsubscriptionchange. */
export async function replacePushSubscriptionEndpoint(
  config: PushServerConfig,
  oldEndpoint: string,
  next: { endpoint: string; p256dh: string; auth: string }
): Promise<boolean> {
  const query = `select=id&endpoint=eq.${encodeURIComponent(oldEndpoint)}&limit=1`;
  const lookup = await supabaseRequest(config, `push_subscriptions?${query}`, {
    method: "GET",
  });
  await ensureOk(lookup, "lookup subscription");
  const rows = (await lookup.json().catch(() => [])) as { id?: string }[];
  const id = Array.isArray(rows) ? rows[0]?.id : undefined;
  if (!id) return false;

  const response = await supabaseRequest(
    config,
    `push_subscriptions?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        endpoint: next.endpoint,
        p256dh: next.p256dh,
        auth_key: next.auth,
        updated_at: new Date().toISOString(),
      }),
    }
  );
  if (response.status === 409) {
    // The new endpoint is already stored (for example after the app synced it).
    // Drop the stale row so the device does not get two pushes.
    const cleanup = await supabaseRequest(
      config,
      `push_subscriptions?id=eq.${encodeURIComponent(id)}`,
      { method: "DELETE", headers: { Prefer: "return=minimal" } }
    );
    await ensureOk(cleanup, "remove stale subscription");
    return true;
  }
  await ensureOk(response, "refresh subscription");
  return true;
}

const SUBSCRIPTION_SELECT = [
  "id",
  "endpoint",
  "p256dh",
  "auth_key",
  "install_id",
  "lang",
  "time",
  "timezone",
  "enabled",
  "last_sent_on",
  "last_attempt_on",
  "attempts_today",
  "failure_count",
].join(",");

export const SUBSCRIPTION_PAGE_SIZE = 200;
const MAX_SUBSCRIPTION_PAGES = 100;
const SEND_TIME_BUDGET_MS = 45_000;

/** One keyset page of enabled subscriptions, ordered by id. */
export async function fetchEnabledSubscriptionsPage(
  config: PushServerConfig,
  afterId: string | null = null,
  limit: number = SUBSCRIPTION_PAGE_SIZE
): Promise<PushSubscriptionRow[]> {
  const safeLimit = Math.max(1, Math.min(500, Math.floor(limit) || SUBSCRIPTION_PAGE_SIZE));
  const cursor = afterId ? `&id=gt.${encodeURIComponent(afterId)}` : "";
  const response = await supabaseRequest(
    config,
    `push_subscriptions?select=${SUBSCRIPTION_SELECT}&enabled=eq.true${cursor}&order=id.asc&limit=${safeLimit}`,
    { method: "GET" }
  );
  await ensureOk(response, "load subscriptions");
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Supabase load subscriptions returned an unexpected payload");
  }
  return data as PushSubscriptionRow[];
}

export async function sendDueReminders(
  now: Date = new Date(),
  config: PushServerConfig | null = getPushServerConfig()
): Promise<ReminderBatchSummary | null> {
  if (!config) return null;
  const vapidDetails = {
    subject: config.vapidSubject,
    publicKey: config.vapidPublicKey,
    privateKey: config.vapidPrivateKey,
  };

  const sendBatch = (rows: PushSubscriptionRow[]) =>
    runReminderBatch(rows, now, {
      send: async (subscription, payload) => {
        await sendNotification(subscription, payload, {
          vapidDetails,
          TTL: 86_400,
          urgency: "normal",
          topic: "9rayti-remind",
        });
      },
      markSent: async (row, localDate) => {
        const response = await supabaseRequest(
          config,
          `push_subscriptions?id=eq.${encodeURIComponent(row.id)}`,
          {
            method: "PATCH",
            headers: { Prefer: "return=minimal" },
            body: JSON.stringify({
              last_sent_on: localDate,
              last_attempt_on: localDate,
              attempts_today: 0,
              failure_count: 0,
              last_error: null,
              updated_at: new Date().toISOString(),
            }),
          }
        );
        await ensureOk(response, "mark reminder sent");
      },
      markFailed: async (row, localDate, message) => {
        const attempts =
          row.last_attempt_on === localDate ? Math.max(0, row.attempts_today ?? 0) + 1 : 1;
        const response = await supabaseRequest(
          config,
          `push_subscriptions?id=eq.${encodeURIComponent(row.id)}`,
          {
            method: "PATCH",
            headers: { Prefer: "return=minimal" },
            body: JSON.stringify({
              last_attempt_on: localDate,
              attempts_today: attempts,
              failure_count: Math.max(0, row.failure_count ?? 0) + 1,
              last_error: message.slice(0, 200),
              updated_at: new Date().toISOString(),
            }),
          }
        );
        await ensureOk(response, "record reminder failure");
      },
      remove: async (row) => {
        const response = await supabaseRequest(
          config,
          `push_subscriptions?id=eq.${encodeURIComponent(row.id)}`,
          { method: "DELETE", headers: { Prefer: "return=minimal" } }
        );
        await ensureOk(response, "remove expired subscription");
      },
      onError: (message, error) => {
        console.error(message, error instanceof Error ? error.message : String(error));
      },
    });

  const totals: ReminderBatchSummary = {
    checked: 0,
    due: 0,
    sent: 0,
    failed: 0,
    removed: 0,
  };
  const deadline = Date.now() + SEND_TIME_BUDGET_MS;
  let cursor: string | null = null;

  for (let page = 0; page < MAX_SUBSCRIPTION_PAGES; page += 1) {
    if (page > 0 && Date.now() >= deadline) {
      console.warn(
        "Reminder push run reached its time budget; remaining subscriptions stay due for the next run"
      );
      break;
    }
    const rows = await fetchEnabledSubscriptionsPage(config, cursor);
    if (rows.length === 0) break;

    const summary = await sendBatch(rows);
    totals.checked += summary.checked;
    totals.due += summary.due;
    totals.sent += summary.sent;
    totals.failed += summary.failed;
    totals.removed += summary.removed;

    const lastId = rows[rows.length - 1]?.id;
    if (!lastId || lastId === cursor) break;
    cursor = lastId;
    if (rows.length < SUBSCRIPTION_PAGE_SIZE) break;
  }

  return totals;
}

