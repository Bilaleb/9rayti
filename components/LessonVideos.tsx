"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink, Play, WifiOff, Youtube } from "lucide-react";
import { useApp } from "@/lib/store";
import type { LessonVideo, LessonVideoInput } from "@/lib/types";
import { normalizeVideos } from "@/lib/content/media";
import { cn } from "@/lib/utils";

function VideoCard({
  video,
  selected,
  onSelect,
}: {
  video: LessonVideo;
  selected: boolean;
  onSelect: () => void;
}) {
  const { state, t, isOnline } = useApp();
  return (
    <button
      onClick={onSelect}
      className={cn(
        "flex w-full items-center gap-2 rounded-xl border p-1.5 text-start transition",
        selected
          ? "border-orange bg-orange-soft dark:bg-orange-950/30"
          : "border-slate-200 bg-white hover:border-orange/50 dark:border-slate-700 dark:bg-slate-800"
      )}
    >
      <span className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 to-navy">
        {isOnline ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="grid h-full w-full place-items-center">
            <Youtube className="h-6 w-6 text-rose-400" />
          </span>
        )}
        <span className="absolute inset-0 grid place-items-center bg-black/25">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-navy">
            <Play className="ms-0.5 h-3.5 w-3.5 fill-current" />
          </span>
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[11.5px] font-bold text-navy dark:text-slate-100">
          {state.lang === "ar" ? video.titleAr ?? video.title : video.title}
        </span>
        <span className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-400 dark:text-slate-500">
          <Youtube className="h-3 w-3 text-rose-500" />
          {video.channel}
          {video.lang === "ar" ? " · AR" : video.lang === "en" ? " · EN" : " · FR"}
        </span>
      </span>
      <span className="sr-only">{t("lessons.videoPlay")}</span>
    </button>
  );
}

export default function LessonVideos({
  videos: input,
}: {
  videos: LessonVideoInput[];
}) {
  const { state, t, isOnline } = useApp();
  const videos = normalizeVideos(input);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  if (videos.length === 0) return null;
  const current = videos[Math.min(active, videos.length - 1)];

  return (
    <section className="card overflow-hidden">
      <button
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-start"
      >
        <span className="flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
          <Youtube className="h-4 w-4 text-rose-500" />
          {t("lessons.videoTitle")}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-slate-400 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div className="space-y-2 px-3 pb-3">
          {!isOnline ? (
            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[11.5px] leading-snug text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <WifiOff className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{t("lessons.videoOffline")}</span>
            </div>
          ) : (
            <>
              <div className="overflow-hidden rounded-xl bg-slate-950">
                <iframe
                  key={current.youtubeId}
                  src={`https://www.youtube-nocookie.com/embed/${current.youtubeId}?rel=0&modestbranding=1`}
                  title={
                    state.lang === "ar" ? current.titleAr ?? current.title : current.title
                  }
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="aspect-video w-full"
                />
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${current.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-400 hover:text-orange dark:text-slate-500"
              >
                <ExternalLink className="h-3 w-3" />
                {t("lessons.videoOpen")}
              </a>
            </>
          )}

          <div className="space-y-1.5">
            {videos.map((video, index) => (
              <VideoCard
                key={`${video.youtubeId}-${index}`}
                video={video}
                selected={index === active}
                onSelect={() => setActive(index)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
