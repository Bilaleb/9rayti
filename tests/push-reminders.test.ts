import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_TIMEZONE,
  MAX_ATTEMPTS_PER_DAY,
  cleanTimezone,
  isExpiredEndpointError,
  isReminderDue,
  localDateTime,
  reminderPushPayload,
  runReminderBatch,
  sanitizeInstallId,
  sanitizePushEndpoint,
  sanitizePushKeys,
  type PushSubscriptionRow,
} from "../lib/push-reminders";

const NOW = new Date("2026-12-22T18:05:00.000Z"); // 19:05 in Europe/Paris

function makeRow(patch: Partial<PushSubscriptionRow> = {}): PushSubscriptionRow {
  return {
    id: "sub-1",
    endpoint: "https://push.example/sub",
    p256dh: "key",
    auth_key: "auth",
    install_id: "install-123",
    lang: "fr",
    time: "19:00",
    timezone: "Europe/Paris",
    enabled: true,
    last_sent_on: null,
    ...patch,
  };
}

test("localDateTime uses the subscription timezone and handles date rollover", () => {
  assert.deepEqual(localDateTime("Europe/Paris", NOW), {
    date: "2026-12-22",
    time: "19:05",
  });
  assert.deepEqual(localDateTime("UTC", NOW), {
    date: "2026-12-22",
    time: "18:05",
  });
  assert.deepEqual(localDateTime("America/New_York", NOW), {
    date: "2026-12-22",
    time: "13:05",
  });
  assert.deepEqual(localDateTime("Asia/Tokyo", new Date("2026-12-22T23:30:00.000Z")), {
    date: "2026-12-23",
    time: "08:30",
  });
  assert.equal(cleanTimezone("Europe/Paris"), "Europe/Paris");
  assert.equal(cleanTimezone("Not/AZone"), DEFAULT_TIMEZONE);
  assert.equal(cleanTimezone(""), DEFAULT_TIMEZONE);
});

test("isReminderDue respects chosen time, sent day, enabled flag and retry cap", () => {
  const beforeTime = new Date("2026-12-22T17:55:00.000Z"); // 18:55 local
  assert.equal(isReminderDue(makeRow(), beforeTime), false);
  assert.equal(isReminderDue(makeRow(), NOW), true);
  assert.equal(isReminderDue(makeRow({ time: "19:06" }), NOW), false);
  assert.equal(isReminderDue(makeRow({ last_sent_on: "2026-12-22" }), NOW), false);
  assert.equal(isReminderDue(makeRow({ enabled: false }), NOW), false);
  assert.equal(
    isReminderDue(
      makeRow({
        last_attempt_on: "2026-12-22",
        attempts_today: MAX_ATTEMPTS_PER_DAY,
      }),
      NOW
    ),
    false
  );
  assert.equal(
    isReminderDue(
      makeRow({
        last_attempt_on: "2026-12-22",
        attempts_today: MAX_ATTEMPTS_PER_DAY - 1,
      }),
      NOW
    ),
    true
  );
  assert.equal(
    isReminderDue(
      makeRow({
        last_attempt_on: "2026-12-21",
        attempts_today: MAX_ATTEMPTS_PER_DAY,
      }),
      NOW
    ),
    true
  );
});

test("push payload uses generic FR/AR copy and opens the daily plan", () => {
  const fr = reminderPushPayload("fr");
  assert.equal(fr.title, "9raya+");
  assert.equal(fr.body, "Des révisions t'attendent aujourd'hui sur 9raya+");
  assert.equal(fr.url, "/plan");
  assert.equal(fr.tag, "9rayti-daily-reminder");
  assert.equal(fr.body.includes("{n}"), false);

  const ar = reminderPushPayload("ar");
  assert.equal(ar.body, "لديك مراجعات اليوم على 9raya+");
  assert.equal(ar.body.includes("{n}"), false);
  assert.equal(ar.url, "/plan");
});

test("subscription input sanitizers accept valid values and reject unsafe ones", () => {
  assert.equal(
    sanitizePushEndpoint("https://fcm.googleapis.com/fcm/send/abc"),
    "https://fcm.googleapis.com/fcm/send/abc"
  );
  assert.equal(sanitizePushEndpoint("http://example.com/push"), null);
  assert.equal(sanitizePushEndpoint("not a url"), null);
  assert.equal(sanitizePushEndpoint("https://example.com/" + "a".repeat(4100)), null);

  assert.deepEqual(sanitizePushKeys({ p256dh: " key ", auth: " auth " }), {
    p256dh: "key",
    auth: "auth",
  });
  assert.equal(sanitizePushKeys({ p256dh: "key" }), null);
  assert.equal(sanitizePushKeys({ p256dh: "", auth: "auth" }), null);
  assert.equal(sanitizePushKeys(null), null);

  assert.equal(sanitizeInstallId("123e4567-e89b-12d3-a456-426614174000"), "123e4567-e89b-12d3-a456-426614174000");
  assert.equal(sanitizeInstallId("short"), null);
  assert.equal(sanitizeInstallId("bad id with spaces"), null);
});

test("expired endpoint errors are detected by status code", () => {
  assert.equal(isExpiredEndpointError({ statusCode: 404 }), true);
  assert.equal(isExpiredEndpointError({ statusCode: 410 }), true);
  assert.equal(isExpiredEndpointError({ status: 410 }), true);
  assert.equal(isExpiredEndpointError({ statusCode: 500 }), false);
  assert.equal(isExpiredEndpointError(new Error("network")), false);
  assert.equal(isExpiredEndpointError(null), false);
});

test("runReminderBatch sends only due rows once and records the local date", async () => {
  const rows = [
    makeRow({ id: "fr-due", lang: "fr", time: "19:00" }),
    makeRow({
      id: "ar-due",
      endpoint: "https://push.example/ar",
      lang: "ar",
      time: "19:00",
    }),
    makeRow({ id: "already-sent", last_sent_on: "2026-12-22" }),
    makeRow({ id: "later", time: "20:00" }),
    makeRow({ id: "disabled", enabled: false }),
  ];
  const sends: { id: string; payload: Record<string, string>; p256dh: string }[] = [];
  const sentDates: { id: string; date: string }[] = [];
  const failures: string[] = [];
  const removed: string[] = [];

  const summary = await runReminderBatch(rows, NOW, {
    send: async (subscription, payload, row) => {
      sends.push({
        id: row.id,
        payload: JSON.parse(payload) as Record<string, string>,
        p256dh: subscription.keys.p256dh,
      });
    },
    markSent: async (row, localDate) => {
      sentDates.push({ id: row.id, date: localDate });
    },
    markFailed: async (row) => {
      failures.push(row.id);
    },
    remove: async (row) => {
      removed.push(row.id);
    },
  });

  assert.deepEqual(summary, { checked: 5, due: 2, sent: 2, failed: 0, removed: 0 });
  assert.deepEqual(sends.map((entry) => entry.id).sort(), ["ar-due", "fr-due"]);
  assert.equal(sends.every((entry) => entry.p256dh === "key"), true);
  assert.equal(
    sends.find((entry) => entry.id === "fr-due")?.payload.body,
    "Des révisions t'attendent aujourd'hui sur 9raya+"
  );
  assert.equal(
    sends.find((entry) => entry.id === "ar-due")?.payload.body,
    "لديك مراجعات اليوم على 9raya+"
  );
  assert.deepEqual(
    sentDates.map((entry) => entry.date),
    ["2026-12-22", "2026-12-22"]
  );
  assert.deepEqual(failures, []);
  assert.deepEqual(removed, []);
});

test("runReminderBatch removes expired endpoints and records other failures", async () => {
  const rows = [
    makeRow({ id: "gone", endpoint: "https://push.example/gone" }),
    makeRow({ id: "flaky", endpoint: "https://push.example/flaky" }),
  ];
  const removed: string[] = [];
  const failures: { id: string; date: string; message: string }[] = [];
  const sent: string[] = [];

  const summary = await runReminderBatch(rows, NOW, {
    send: async (_subscription, _payload, row) => {
      if (row.id === "gone") {
        throw Object.assign(new Error("Gone"), { statusCode: 410 });
      }
      throw Object.assign(new Error("Push service error"), { statusCode: 503 });
    },
    markSent: async (row) => {
      sent.push(row.id);
    },
    markFailed: async (row, localDate, message) => {
      failures.push({ id: row.id, date: localDate, message });
    },
    remove: async (row) => {
      removed.push(row.id);
    },
  });

  assert.deepEqual(summary, { checked: 2, due: 2, sent: 0, failed: 1, removed: 1 });
  assert.deepEqual(removed, ["gone"]);
  assert.deepEqual(sent, []);
  assert.equal(failures.length, 1);
  assert.equal(failures[0].id, "flaky");
  assert.equal(failures[0].date, "2026-12-22");
  assert.match(failures[0].message, /Push service error/);
});

test("runReminderBatch bounds concurrency and keeps going when callbacks throw", async () => {
  const rows = Array.from({ length: 10 }, (_, index) =>
    makeRow({ id: `row-${index}`, endpoint: `https://push.example/${index}` })
  );
  let inFlight = 0;
  let peak = 0;
  const errors: string[] = [];

  const summary = await runReminderBatch(
    rows,
    NOW,
    {
      send: async () => {
        inFlight += 1;
        peak = Math.max(peak, inFlight);
        await new Promise((resolve) => setTimeout(resolve, 5));
        inFlight -= 1;
      },
      markSent: async (row) => {
        if (row.id === "row-3") throw new Error("mark failed");
      },
      markFailed: async () => {},
      remove: async () => {},
      onError: () => {
        errors.push("log failed");
        throw new Error("logger exploded");
      },
    },
    3
  );

  assert.equal(peak <= 3, true);
  assert.deepEqual(summary, { checked: 10, due: 10, sent: 9, failed: 1, removed: 0 });
  assert.equal(errors.length, 1);
});
