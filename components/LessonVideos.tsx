"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Languages, Youtube } from "lucide-react";
import type { LessonVideo, LessonVideoInput, SubjectId } from "@/lib/types";
import { normalizeVideos } from "@/lib/content/media";
import { cn } from "@/lib/utils";
import VideoPlayer from "./VideoPlayer";
import VideoCard from "./VideoCard";
import VideoKeyMoments from "./VideoKeyMoments";
import {
  filterPlayableVideos,
  localizedText,
  videoTitleFor,
} from "@/lib/video-utils";
import {
  isVideoWatched,
  recordVideoOpen,
  setVideoWatched,
  type VideoScope,
} from "@/lib/video-analytics";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900";

const TEXT = {
  fr: {
    title: "Vidéos explicatives",
    onlyLang: "Langue du cours uniquement",
    allLangs: "Afficher aussi les autres langues",
  },
  ar: {
    title: "فيديوهات شرح",
    onlyLang: "لغة الدرس فقط",
    allLangs: "عرض اللغات الأخرى أيضاً",
  },
} as const;

/**
 * Curated lesson videos: language-matched to the lesson content, deduplicated,
 * guarded against broken/placeholder entries, and tracked locally.
 */
export default function LessonVideos({
  videos: input,
  lessonSlug,
  subject,
  lang,
  videoLang,
  level,
}: {
  videos: LessonVideoInput[];
  lessonSlug: string;
  subject: SubjectId;
  /** Content language from getLocalizedLesson ("fr" or "ar"). */
  lang: "fr" | "ar";
  /** Language required for this subject/track (FR BIOF, AR option, Arabic-taught...). */
  videoLang: "fr" | "ar" | "en";
  level: "1bac" | "2bac";
}) {
  const ui: "fr" | "ar" = lang === "ar" ? "ar" : "fr";
  const dir = ui === "ar" ? "rtl" : "ltr";
  const T = TEXT[ui];

  const clean = useMemo(() => filterPlayableVideos(normalizeVideos(input)), [input]);
  const matching = useMemo(() => clean.filter((v) => v.lang === videoLang), [clean, videoLang]);
  const others = useMemo(() => clean.filter((v) => v.lang !== videoLang), [clean, videoLang]);

  const [open, setOpen] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [start, setStart] = useState(0);
  const [seekToken, setSeekToken] = useState(0);
  const [watched, setWatched] = useState<Record<string, boolean>>({});

  // Strict language match: other languages appear only when the student asks.
  const visible = useMemo<LessonVideo[]>(
    () => (showAll ? [...matching, ...others] : matching),
    [showAll, matching, others]
  );
  const current = visible.find((v) => v.youtubeId === activeId) ?? visible[0] ?? null;
  const watchedKey = visible.map((v) => v.youtubeId).join("|");

  // Hydrate watched flags from localStorage (client only).
  useEffect(() => {
    const next: Record<string, boolean> = {};
    for (const video of visible) {
      next[video.youtubeId] = isVideoWatched({ lessonSlug, videoId: video.youtubeId });
    }
    setWatched(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonSlug, watchedKey]);

  // Keep the selected video valid when the language filter changes.
  useEffect(() => {
    if (visible.length > 0 && !visible.some((v) => v.youtubeId === activeId)) {
      setActiveId(visible[0].youtubeId);
      setStart(0);
      setSeekToken(0);
    }
  }, [visible, activeId]);

  const scopeFor = (video: LessonVideo): VideoScope => ({
    videoId: video.youtubeId,
    lessonSlug,
    subject,
    level,
  });

  const selectVideo = (video: LessonVideo) => {
    if (video.youtubeId === current?.youtubeId) return;
    setActiveId(video.youtubeId);
    setStart(0);
    setSeekToken(0);
  };

  const toggleWatched = (video: LessonVideo) => {
    const next = !watched[video.youtubeId];
    setVideoWatched(scopeFor(video), next);
    setWatched((prev) => ({ ...prev, [video.youtubeId]: next }));
  };

  const seekTo = (seconds: number) => {
    setStart(seconds);
    setSeekToken((token) => token + 1);
  };

  // Hooks are all above this point; no verified video in the required
  // language hides the card cleanly instead of showing a mismatched video.
  if (clean.length === 0 || matching.length === 0 || !current) return null;

  const canShowAll = others.length > 0;
  const playerTitle = videoTitleFor(current, ui);

  return (
    <section dir={dir} className="card min-w-0 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="lesson-videos-panel"
        className={cn(
          "flex w-full items-center justify-between gap-2 px-3 py-3 text-start sm:px-4",
          FOCUS
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
          <Youtube className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
          <span className="min-w-0 break-words">
            {T.title} <span className="text-slate-400 dark:text-slate-500">({visible.length})</span>
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-slate-400 transition-transform",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id="lesson-videos-panel" className="min-w-0 space-y-2 px-2.5 pb-3 sm:px-3">
          <VideoPlayer
            key={current.youtubeId}
            youtubeId={current.youtubeId}
            title={playerTitle}
            duration={current.duration}
            start={start}
            seekToken={seekToken}
            ui={ui}
            onOpen={() => recordVideoOpen(scopeFor(current))}
          />

          <VideoKeyMoments
            timestamps={current.timestamps}
            ui={ui}
            activeSeconds={start}
            onSeek={seekTo}
          />

          {canShowAll && (
            <button
              type="button"
              onClick={() => setShowAll((value) => !value)}
              aria-pressed={showAll}
              className={cn(
                "inline-flex max-w-full items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10.5px] font-bold text-navy transition hover:border-orange/50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100",
                FOCUS
              )}
            >
              <Languages className="h-3.5 w-3.5 shrink-0 text-orange" aria-hidden="true" />
              <span className="min-w-0 break-words">
                {showAll ? T.onlyLang : `${T.allLangs} (${others.length})`}
              </span>
            </button>
          )}

          <div className="min-w-0 space-y-1.5">
            {visible.map((video) => (
              <VideoCard
                key={video.youtubeId}
                youtubeId={video.youtubeId}
                title={videoTitleFor(video, ui)}
                channel={video.channel}
                lang={video.lang}
                duration={video.duration}
                takeaway={localizedText(video.takeaway, ui)}
                badgeText={
                  (ui === "ar" ? video.focusAr ?? video.focus : video.focus) ??
                  (video.level === "both" ? "1BAC / 2BAC" : video.level?.toUpperCase())
                }
                selected={video.youtubeId === current.youtubeId}
                onSelect={() => selectVideo(video)}
                watched={!!watched[video.youtubeId]}
                onToggleWatched={() => toggleWatched(video)}
                ui={ui}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
