"use client";

import { useEffect, useMemo, useState } from "react";
import { Bell, BellOff, Clock, Info } from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { PLAN_EVENT } from "@/lib/study-plan";
import { RECALL_EVENT } from "@/lib/recall";
import { WRONG_EVENT } from "@/lib/wrongAnswers";
import {
  DEFAULT_REMINDER_TIME,
  REMINDER_EVENT,
  defaultReminderSettings,
  loadReminderSettings,
  maybeNotifyReminder,
  notificationPermission,
  notificationsSupported,
  reminderDueCount,
  requestReminderPermission,
  saveReminderSettings,
  showReminderNotification,
  type PermissionState,
  type ReminderSettings,
} from "@/lib/reminders";

export default function DailyReminders() {
  const { state, t, ready } = useApp();
  const [settings, setSettings] = useState<ReminderSettings>(defaultReminderSettings);
  const [permission, setPermission] = useState<PermissionState>("default");
  const [message, setMessage] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    setSettings(loadReminderSettings());
    setPermission(notificationPermission());
    const refresh = () => {
      setSettings(loadReminderSettings());
      setPermission(notificationPermission());
      setTick((v) => v + 1);
    };
    const events = [REMINDER_EVENT, PLAN_EVENT, RECALL_EVENT, WRONG_EVENT, "storage"];
    events.forEach((name) => window.addEventListener(name, refresh));
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      events.forEach((name) => window.removeEventListener(name, refresh));
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  // Check every 30 seconds whether the chosen time has arrived and due items
  // exist. Only runs when reminders are enabled, so no permission prompt or
  // notification appears on first load.
  useEffect(() => {
    if (!ready || !settings.enabled) return;
    let active = true;
    const check = () => {
      if (!active) return;
      void maybeNotifyReminder(state, state.profile, state.lang).then((sent) => {
        if (sent) {
          setSettings(loadReminderSettings());
          setMessage(t("reminders.todayDone"));
        }
      });
    };
    check();
    const timer = window.setInterval(check, 30_000);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [ready, settings.enabled, state, state.profile, state.lang, t]);

  const due = useMemo(
    () => reminderDueCount(state, state.profile, state.lang),
    // tick refreshes after local storage changes from other tools.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state, state.profile, state.lang, tick]
  );

  if (!ready) return null;

  const unsupported = permission === "unsupported";

  async function toggle() {
    if (settings.enabled) {
      setSettings(saveReminderSettings({ ...settings, enabled: false }));
      setMessage(t("reminders.disabled"));
      return;
    }
    if (!notificationsSupported()) {
      setPermission("unsupported");
      setMessage(t("reminders.unsupported"));
      return;
    }
    const result = await requestReminderPermission();
    setPermission(result);
    if (result === "granted") {
      setSettings(saveReminderSettings({ ...settings, enabled: true }));
      setMessage(t("reminders.granted"));
      return;
    }
    if (result === "unsupported") {
      setMessage(t("reminders.unsupported"));
    } else if (result === "denied") {
      setMessage(t("reminders.denied"));
    } else {
      setMessage(t("reminders.denied"));
    }
  }

  async function changeTime(value: string) {
    setSettings(saveReminderSettings({ ...settings, time: value || DEFAULT_REMINDER_TIME }));
  }

  async function testReminder() {
    setTesting(true);
    try {
      if (!notificationsSupported()) {
        setMessage(t("reminders.unsupported"));
        return;
      }
      let current: PermissionState = Notification.permission;
      if (current === "default") {
        current = await requestReminderPermission();
        setPermission(current);
      }
      if (current !== "granted") {
        setMessage(t("reminders.noPermission"));
        return;
      }
      const sent = await showReminderNotification(Math.max(1, due), state.lang);
      setMessage(sent ? t("reminders.testSent") : t("reminders.unsupported"));
    } finally {
      setTesting(false);
    }
  }

  return (
    <section className="card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {settings.enabled ? (
              <Bell className="h-3.5 w-3.5 text-orange" />
            ) : (
              <BellOff className="h-3.5 w-3.5" />
            )}
            {t("reminders.title")}
          </p>
          <p className="mt-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
            {t("reminders.sub")}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={settings.enabled}
          aria-label={t("reminders.enable")}
          onClick={() => void toggle()}
          disabled={unsupported && settings.enabled}
          className={cn(
            "relative mt-0.5 inline-flex h-11 w-[52px] shrink-0 items-center rounded-full border p-1 transition",
            settings.enabled
              ? "border-orange bg-orange"
              : "border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
          )}
        >
          <span
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full bg-white text-[10px] font-black shadow-sm transition-transform",
              settings.enabled
                ? "translate-x-5 text-orange-dark rtl:-translate-x-5"
                : "translate-x-0 text-slate-400"
            )}
          >
            {settings.enabled ? "ON" : "OFF"}
          </span>
        </button>
      </div>

      <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2 dark:border-slate-700">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
          <Clock className="h-4 w-4" />
        </span>
        <label htmlFor="reminder-time" className="min-w-0 flex-1">
          <span className="block text-[11px] font-extrabold text-navy dark:text-slate-100">
            {t("reminders.time")}
          </span>
          <span className="block text-[10px] text-slate-400 dark:text-slate-500">
            {settings.enabled ? t("reminders.on") : t("reminders.off")} ·{" "}
            {t("reminders.planNote")}
          </span>
        </label>
        <input
          id="reminder-time"
          type="time"
          value={settings.time}
          onChange={(e) => void changeTime(e.target.value)}
          aria-label={t("reminders.time")}
          className="input min-h-[44px] w-[104px] shrink-0 px-2 text-center text-xs font-bold"
        />
      </div>

      <div
        className={cn(
          "mt-3 rounded-xl border px-3 py-2 text-[11px] font-semibold leading-snug",
          due > 0
            ? "border-orange/25 bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange"
            : "border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400"
        )}
      >
        {due > 0
          ? t("reminders.dueCount").replace("{n}", String(due))
          : t("reminders.none")}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void testReminder()}
          disabled={testing}
          className="btn-ghost min-h-[44px] flex-1 px-3 text-[11px] font-bold"
        >
          <Bell className="h-3.5 w-3.5" /> {t("reminders.test")}
        </button>
      </div>

      {(unsupported || permission === "denied" || message) && (
        <p
          role="status"
          className={cn(
            "mt-2 flex items-start gap-1.5 rounded-xl px-3 py-2 text-[10.5px] font-semibold leading-snug",
            permission === "denied" || unsupported
              ? "bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
          )}
        >
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            {message ??
              (unsupported ? t("reminders.unsupported") : t("reminders.denied"))}
          </span>
        </p>
      )}

      <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-slate-50 px-3 py-2 text-[10.5px] font-semibold leading-snug text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <span>{t("reminders.appOpenNote")}</span>
      </p>

      <p className="mt-2 px-1 text-[10px] leading-snug text-slate-400 dark:text-slate-500">
        {t("reminders.how")}
      </p>
    </section>
  );
}
