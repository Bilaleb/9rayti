"use client";

import type { Lang } from "./types";

/** Browser helpers for subscribing this device to Web Push reminders. */

export const PUSH_INSTALL_KEY = "9rayti_reminder_install_v1";

export type PushSyncResult =
  | "active"
  | "unconfigured"
  | "unsupported"
  | "denied"
  | "failed";

const VAPID_PUBLIC_KEY = (process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY || "").trim();

export function pushConfigured(): boolean {
  return VAPID_PUBLIC_KEY.length > 0;
}

export function pushSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof Notification !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window
  );
}

export function urlBase64ToUint8Array(value: string): Uint8Array<ArrayBuffer> {
  const padding = "=".repeat((4 - (value.length % 4)) % 4);
  const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(base64);
  const output = new Uint8Array(raw.length);
  for (let index = 0; index < raw.length; index += 1) {
    output[index] = raw.charCodeAt(index);
  }
  return output;
}

export function clientTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Casablanca";
  } catch {
    return "Africa/Casablanca";
  }
}

function getOrCreateInstallId(): string {
  if (typeof window === "undefined") return "server-install";
  try {
    const stored = localStorage.getItem(PUSH_INSTALL_KEY);
    if (stored && /^[A-Za-z0-9_-]{8,128}$/.test(stored)) return stored;
  } catch {
    /* storage unavailable */
  }
  let id = "";
  try {
    id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `inst-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
  } catch {
    id = `inst-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 14)}`;
  }
  try {
    localStorage.setItem(PUSH_INSTALL_KEY, id);
  } catch {
    /* storage unavailable: id remains valid for this session */
  }
  return id;
}

async function getRegistration(timeoutMs = 5000): Promise<ServiceWorkerRegistration | null> {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return null;
  try {
    const existing = await navigator.serviceWorker.getRegistration();
    if (existing) return existing;
    return await Promise.race([
      navigator.serviceWorker.ready,
      new Promise<null>((resolve) => setTimeout(() => resolve(null), timeoutMs)),
    ]);
  } catch {
    return null;
  }
}

export async function currentPushSubscription(): Promise<PushSubscription | null> {
  const registration = await getRegistration();
  if (!registration?.pushManager) return null;
  try {
    return await registration.pushManager.getSubscription();
  } catch {
    return null;
  }
}

async function saveSubscription(
  subscription: PushSubscription,
  lang: Lang,
  time: string
): Promise<boolean> {
  try {
    const json = subscription.toJSON();
    const keys = json.keys;
    if (!json.endpoint || !keys?.p256dh || !keys?.auth) return false;
    const response = await fetch("/api/reminders/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        endpoint: json.endpoint,
        keys: { p256dh: keys.p256dh, auth: keys.auth },
        installId: getOrCreateInstallId(),
        lang,
        time,
        timezone: clientTimezone(),
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function subscribeToPush(
  lang: Lang,
  time: string
): Promise<PushSyncResult> {
  if (!pushSupported()) return "unsupported";
  if (!pushConfigured()) return "unconfigured";
  if (Notification.permission !== "granted") return "denied";

  const registration = await getRegistration();
  if (!registration?.pushManager) return "failed";
  let subscription: PushSubscription | null = null;
  let created = false;
  try {
    subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
      });
      created = true;
    }
    const saved = await saveSubscription(subscription, lang, time);
    if (!saved) {
      if (created) {
        try {
          await subscription.unsubscribe();
        } catch {
          /* ignore */
        }
      }
      return "failed";
    }
    return "active";
  } catch {
    if (created && subscription) {
      try {
        await subscription.unsubscribe();
      } catch {
        /* ignore */
      }
    }
    return "failed";
  }
}

export async function syncPushSubscription(
  lang: Lang,
  time: string
): Promise<PushSyncResult> {
  if (!pushSupported()) return "unsupported";
  if (!pushConfigured()) return "unconfigured";
  if (Notification.permission !== "granted") return "denied";
  const existing = await currentPushSubscription();
  if (!existing) return subscribeToPush(lang, time);
  const saved = await saveSubscription(existing, lang, time);
  return saved ? "active" : "failed";
}

export async function unsubscribeFromPush(): Promise<void> {
  if (!pushSupported()) return;
  const subscription = await currentPushSubscription();
  if (!subscription) return;
  try {
    await fetch("/api/reminders/subscribe", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        endpoint: subscription.endpoint,
        installId: getOrCreateInstallId(),
      }),
      keepalive: true,
    });
  } catch {
    /* the sender removes expired endpoints later */
  }
  try {
    await subscription.unsubscribe();
  } catch {
    /* ignore */
  }
}
