"use client";

import { Clock3 } from "lucide-react";
import type { VideoTimestamp } from "@/lib/types";
import { cn } from "@/lib/utils";
import { localizedText, parseTimeToSeconds } from "@/lib/video-utils";

type Ui = "fr" | "ar" | "en";

const TEXT: Record<Ui, { title: string; seek: string }> = {
  fr: { title: "Moments clés", seek: "Aller au moment" },
  ar: { title: "أهم اللحظات", seek: "الانتقال إلى" },
  en: { title: "Key moments", seek: "Seek to" },
};

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900";

/** Clickable key moments; each chip seeks the YouTube embed to its time. */
export default function VideoKeyMoments({
  timestamps,
  ui = "fr",
  activeSeconds = 0,
  onSeek,
}: {
  timestamps?: VideoTimestamp[];
  ui?: Ui;
  activeSeconds?: number;
  onSeek: (seconds: number) => void;
}) {
  const L = TEXT[ui];
  const dir = ui === "ar" ? "rtl" : "ltr";
  const items = (timestamps ?? [])
    .map((item) => ({ ...item, seconds: parseTimeToSeconds(item.time) }))
    .filter((item) => item.seconds >= 0 && (item.time ?? "").trim().length > 0);

  if (items.length === 0) return null;

  return (
    <div dir={dir} className="min-w-0">
      <p className="flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
        <Clock3 className="h-3 w-3" aria-hidden="true" /> {L.title}
      </p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {items.map((item, index) => {
          const label = localizedText(item.label, ui, item.time);
          const active = activeSeconds === item.seconds && item.seconds > 0;
          return (
            <button
              key={`${item.time}-${index}`}
              type="button"
              onClick={() => onSeek(item.seconds)}
              aria-label={`${L.seek} ${item.time} : ${label}`}
              title={`${L.seek} ${item.time} : ${label}`}
              className={cn(
                "inline-flex max-w-full items-center gap-1.5 rounded-full border px-2 py-1 text-[10.5px] font-bold transition",
                active
                  ? "border-orange bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange"
                  : "border-slate-200 bg-white text-navy hover:border-orange/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100",
                FOCUS
              )}
            >
              <span className="shrink-0 rounded bg-slate-100 px-1 py-0.5 font-mono text-[9.5px] text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                {item.time}
              </span>
              <span className="min-w-0 break-words text-start">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
