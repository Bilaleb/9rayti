"use client";

import { Check, CheckCircle2, Play, Youtube } from "lucide-react";
import { cn } from "@/lib/utils";
import { VIDEO_LANG_LABEL } from "@/lib/video-utils";

type Ui = "fr" | "ar" | "en";

const TEXT: Record<Ui, { markWatched: string; watched: string; play: string }> = {
  fr: { markWatched: "Marquer comme vue", watched: "Vue", play: "Lire la vidéo" },
  ar: { markWatched: "تمت المشاهدة", watched: "تمت المشاهدة", play: "تشغيل الفيديو" },
  en: { markWatched: "Mark as watched", watched: "Watched", play: "Play video" },
};

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900";

export type VideoCardProps = {
  youtubeId: string;
  title: string;
  channel?: string;
  lang: "fr" | "ar" | "en";
  duration?: string;
  takeaway?: string;
  badgeText?: string;
  selected?: boolean;
  onSelect: () => void;
  watched: boolean;
  onToggleWatched: () => void;
  ui?: Ui;
};

/**
 * Shared video list card: thumbnail facade, duration badge, title, takeaway,
 * language badge and the "Marquer comme vue" toggle. Fully responsive and
 * keyboard accessible; never nests one button inside another.
 */
export default function VideoCard({
  youtubeId,
  title,
  channel,
  lang,
  duration,
  takeaway,
  badgeText,
  selected = false,
  onSelect,
  watched,
  onToggleWatched,
  ui = "fr",
}: VideoCardProps) {
  const L = TEXT[ui];
  const dir = ui === "ar" ? "rtl" : "ltr";
  return (
    <div
      dir={dir}
      className={cn(
        "min-w-0 rounded-xl border transition",
        selected
          ? "border-orange bg-orange-soft dark:bg-orange-950/30"
          : "border-slate-200 bg-white hover:border-orange/50 dark:border-slate-700 dark:bg-slate-800"
      )}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        aria-label={`${L.play} : ${title}`}
        title={title}
        className={cn(
          "flex w-full min-w-0 items-start gap-2 rounded-xl p-2 text-start",
          FOCUS
        )}
      >
        <span className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 to-navy sm:h-16 sm:w-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 grid place-items-center bg-black/25">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-navy">
              <Play className="ms-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
            </span>
          </span>
          {duration && (
            <span className="absolute bottom-1 end-1 rounded bg-black/80 px-1 py-0.5 text-[9.5px] font-bold leading-none text-white">
              {duration}
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 block break-words text-[12px] font-bold text-navy dark:text-slate-100">
            {title}
          </span>
          {(channel || lang) && (
            <span className="mt-1 flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5 text-[10px] text-slate-500 dark:text-slate-400">
              <Youtube className="h-3 w-3 shrink-0 text-rose-500" aria-hidden="true" />
              {channel && (
                <span className="inline-flex min-w-0 items-center gap-1 rounded-full bg-rose-50 px-1.5 py-0.5 font-bold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                  <span className="min-w-0 max-w-[180px] truncate">{channel}</span>
                </span>
              )}
              <span className="shrink-0 font-bold">· {VIDEO_LANG_LABEL[lang]}</span>
            </span>
          )}
          {takeaway && (
            <span className="mt-1 line-clamp-2 block break-words text-[10.5px] leading-snug text-slate-600 dark:text-slate-300">
              {takeaway}
            </span>
          )}
        </span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-1.5 px-2 pb-2">
        <span className="inline-flex min-w-0 items-center gap-1">
          <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[9px] font-black text-slate-600 dark:bg-slate-700 dark:text-slate-300">
            {VIDEO_LANG_LABEL[lang]}
          </span>
          {badgeText && (
            <span className="break-words text-[9.5px] text-slate-500 dark:text-slate-400">
              {badgeText}
            </span>
          )}
        </span>
        <button
          type="button"
          onClick={onToggleWatched}
          aria-pressed={watched}
          aria-label={watched ? L.watched : L.markWatched}
          title={watched ? L.watched : L.markWatched}
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-bold transition",
            watched
              ? "border-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
              : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300",
            FOCUS
          )}
        >
          {watched ? (
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          ) : (
            <Check className="h-3 w-3" aria-hidden="true" />
          )}
          {watched ? L.watched : L.markWatched}
        </button>
      </div>
    </div>
  );
}
