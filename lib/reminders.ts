import type { AppState, Lang, Profile } from "./types";
import { translate } from "./i18n";
import { dueRecallsFor } from "./recall";
import { dueWrongAnswersForProfile, getWrongAnswers } from "./wrongAnswers";
import { buildDailyStudyPlan, getPlanDay } from "./study-plan";
import { localDayKey } from "./utils";

/** Versioned localStorage key for the opt-in daily study reminder. */
export const REMINDERS_KEY = "9rayti_reminders_v1";
export const REMINDER_EVENT = "9rayti:reminders-changed";
export const DEFAULT_REMINDER_TIME = "19:00";

export type ReminderSettings = {
  enabled: boolean;
  /** Local time in HH:MM format. */
  time: string;
  /** Local day key (YYYY-MM-DD) of the last reminder sent. */
  lastNotified: string;
};

export type PermissionState = NotificationPermission | "unsupported";

export function defaultReminderSettings(): ReminderSettings {
  return { enabled: false, time: DEFAULT_REMINDER_TIME, lastNotified: "" };
}

function cleanTime(value: unknown): string {
  if (typeof value !== "string") return DEFAULT_REMINDER_TIME;
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value.trim());
  return match ? value.trim() : DEFAULT_REMINDER_TIME;
}

export function loadReminderSettings(): ReminderSettings {
  if (typeof window === "undefined") return defaultReminderSettings();
  try {
    const parsed = JSON.parse(localStorage.getItem(REMINDERS_KEY) || "{}") as Partial<ReminderSettings>;
    return {
      enabled: parsed.enabled === true,
      time: cleanTime(parsed.time),
      lastNotified: typeof parsed.lastNotified === "string" ? parsed.lastNotified : "",
    };
  } catch {
    return defaultReminderSettings();
  }
}

export function saveReminderSettings(settings: ReminderSettings): ReminderSettings {
  const next: ReminderSettings = {
    enabled: settings.enabled === true,
    time: cleanTime(settings.time),
    lastNotified: typeof settings.lastNotified === "string" ? settings.lastNotified : "",
  };
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(REMINDERS_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(REMINDER_EVENT));
    } catch {
      /* storage unavailable */
    }
  }
  return next;
}

export function notificationsSupported(): boolean {
  return typeof window !== "undefined" && typeof Notification !== "undefined";
}

export function notificationPermission(): PermissionState {
  if (!notificationsSupported()) return "unsupported";
  try {
    return Notification.permission;
  } catch {
    return "unsupported";
  }
}

export async function requestReminderPermission(): Promise<PermissionState> {
  if (!notificationsSupported()) return "unsupported";
  try {
    if (Notification.permission !== "default") return Notification.permission;
    return await Notification.requestPermission();
  } catch {
    return "unsupported";
  }
}

/**
 * Number of due items today: lesson recalls, review-vault mistakes and
 * unfinished daily study-plan tasks.
 */
export function reminderDueCount(
  state: AppState,
  profile: Profile | null,
  lang: Lang = "fr",
  now: Date = new Date()
): number {
  const recalls = dueRecallsFor(state, profile, localDayKey(now)).length;
  const wrong = dueWrongAnswersForProfile(getWrongAnswers(), profile, lang, now).length;
  let planRemaining = 0;
  try {
    const plan = buildDailyStudyPlan(state, profile, localDayKey(now));
    const day = getPlanDay(plan.date);
    planRemaining = plan.tasks.filter(
      (task) => !day.done.includes(task.id) && !day.skipped.includes(task.id)
    ).length;
  } catch {
    /* storage unavailable: recall and wrong-answer counts still work */
  }
  return recalls + wrong + planRemaining;
}

export function reminderBody(count: number, lang: Lang): string {
  return translate(lang, "reminders.dueCount").replace("{n}", String(Math.max(1, count)));
}

/** Show a local notification through the service worker when available. */
export async function showReminderNotification(count: number, lang: Lang): Promise<boolean> {
  if (!notificationsSupported() || Notification.permission !== "granted") return false;
  const title = "9raya+";
  const body = reminderBody(count, lang);
  const options: NotificationOptions = {
    body,
    icon: "/icon-192.png",
    badge: "/favicon-32.png",
    tag: "9rayti-daily-reminder",
    data: { url: "/plan" },
  };
  try {
    if ("serviceWorker" in navigator) {
      const registration = await navigator.serviceWorker.getRegistration();
      if (registration) {
        await registration.showNotification(title, options);
        return true;
      }
    }
    new Notification(title, options);
    return true;
  } catch {
    return false;
  }
}

/**
 * Send the daily reminder once when the chosen time has passed and due items
 * exist. Safe to call repeatedly (for example from a 30-second timer).
 */
export async function maybeNotifyReminder(
  state: AppState,
  profile: Profile | null,
  lang: Lang,
  now: Date = new Date()
): Promise<boolean> {
  const settings = loadReminderSettings();
  if (!settings.enabled) return false;
  if (!notificationsSupported() || Notification.permission !== "granted") return false;
  const today = localDayKey(now);
  if (settings.lastNotified === today) return false;
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  if (`${hh}:${mm}` < settings.time) return false;
  const count = reminderDueCount(state, profile, lang, now);
  if (count <= 0) return false;
  const sent = await showReminderNotification(count, lang);
  if (sent) saveReminderSettings({ ...settings, lastNotified: today });
  return sent;
}
