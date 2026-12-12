"use client";

import { useEffect, useState } from "react";
import { Building2, CalendarClock, MapPin } from "lucide-react";
import { useApp } from "@/lib/store";
import { nationalBacDate, regionalBacDate } from "@/lib/utils";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function partsUntil(target: Date, now: number): Parts {
  const diff = Math.max(0, target.getTime() - now);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
  };
}

function pad(value: number) {
  return value.toString().padStart(2, "0");
}

function CountdownCard({
  icon,
  title,
  date,
  parts,
  active,
  unitDay,
}: {
  icon: React.ReactNode;
  title: string;
  date: string;
  parts: Parts | null;
  active: boolean;
  unitDay: string;
}) {
  return (
    <div
      className={`rounded-2xl border p-3.5 ${
        active
          ? "border-orange/40 bg-orange-soft dark:bg-orange-950/30"
          : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800"
      }`}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {icon} {title}
      </div>
      <p className="mt-0.5 text-[10.5px] text-slate-400 dark:text-slate-500">{date}</p>
      <div className="mt-2 flex items-end gap-2">
        <p className="text-3xl font-black leading-none text-navy dark:text-slate-100">
          {parts ? parts.days : "—"}
        </p>
        <p className="pb-0.5 text-[10px] font-bold text-slate-500 dark:text-slate-400">
          {unitDay}
        </p>
      </div>
      <p className="mt-1 font-mono text-[11px] font-bold text-orange-dark">
        {parts
          ? `${pad(parts.hours)}:${pad(parts.minutes)}:${pad(parts.seconds)}`
          : "--:--:--"}
      </p>
    </div>
  );
}

export default function ExamCountdown() {
  const { state, t } = useApp();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (now === null) return null;

  const regional = regionalBacDate();
  const national = nationalBacDate();
  const isFirstYear = state.profile?.level === "1bac";
  // Bac Libre students sit both exams, so both cards stay highlighted.
  const isLibre = !!state.profile?.bacLibre;

  const fmt = (date: Date) =>
    date.toLocaleDateString(state.lang === "ar" ? "ar-MA" : "fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <section className="card p-4">
      <h2 className="mb-2 flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
        <CalendarClock className="h-4 w-4 text-orange" /> {t("countdown.title")}
      </h2>
      <div className="grid grid-cols-2 gap-2">
        <CountdownCard
          icon={<MapPin className="h-3.5 w-3.5 text-orange" />}
          title={t("countdown.regionalShort")}
          date={fmt(regional)}
          parts={partsUntil(regional, now)}
          active={isFirstYear || isLibre}
          unitDay={t("countdown.days")}
        />
        <CountdownCard
          icon={<Building2 className="h-3.5 w-3.5 text-orange" />}
          title={t("countdown.nationalShort")}
          date={fmt(national)}
          parts={partsUntil(national, now)}
          active={!isFirstYear || isLibre}
          unitDay={t("countdown.days")}
        />
      </div>
    </section>
  );
}
