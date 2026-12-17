"use client";

import { useEffect, useRef, useState } from "react";
import {
  ExternalLink,
  Loader2,
  Play,
  RefreshCw,
  WifiOff,
  Youtube,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import { isValidYoutubeId } from "@/lib/video-utils";

type Ui = "fr" | "ar" | "en";

const TEXT: Record<
  Ui,
  {
    play: string;
    loading: string;
    slow: string;
    failed: string;
    offline: string;
    retry: string;
    open: string;
  }
> = {
  fr: {
    play: "Lire la vidéo",
    loading: "Chargement de la vidéo…",
    slow: "La vidéo ne démarre pas ?",
    failed: "Impossible de charger cette vidéo.",
    offline: "Vous êtes hors ligne. La vidéo ne peut pas être lue.",
    retry: "Réessayer",
    open: "Ouvrir sur YouTube",
  },
  ar: {
    play: "تشغيل الفيديو",
    loading: "جار تحميل الفيديو…",
    slow: "الفيديو لا يبدأ؟",
    failed: "تعذر تحميل هذا الفيديو.",
    offline: "أنت غير متصل بالإنترنت. لا يمكن تشغيل الفيديو.",
    retry: "إعادة المحاولة",
    open: "فتح في يوتيوب",
  },
  en: {
    play: "Play video",
    loading: "Loading video…",
    slow: "Video does not start?",
    failed: "This video could not be loaded.",
    offline: "You are offline. The video cannot play.",
    retry: "Retry",
    open: "Open on YouTube",
  },
};

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900";

/**
 * Lightweight YouTube facade: a thumbnail first, the iframe only after a
 * click. Handles offline, load errors, slow embeds and always shows an
 * "Ouvrir sur YouTube" fallback link. `start` seeks the embed to a key moment.
 */
export default function VideoPlayer({
  youtubeId,
  title,
  duration,
  start = 0,
  seekToken = 0,
  ui = "fr",
  onOpen,
  className,
}: {
  youtubeId: string;
  title: string;
  duration?: string;
  start?: number;
  /** Incremented on every timestamp click so 00:00 also restarts the player. */
  seekToken?: number;
  ui?: Ui;
  onOpen?: () => void;
  className?: string;
}) {
  const { isOnline } = useApp();
  const L = TEXT[ui];
  const dir = ui === "ar" ? "rtl" : "ltr";
  const startAt = Math.max(0, Math.floor(start));
  const valid = isValidYoutubeId(youtubeId);

  const [started, setStarted] = useState(false);
  const [phase, setPhase] = useState<"idle" | "loading" | "ready">("idle");
  const [failed, setFailed] = useState(false);
  const [slow, setSlow] = useState(false);
  const [nonce, setNonce] = useState(0);
  const startedRef = useRef(false);
  const onOpenRef = useRef(onOpen);

  useEffect(() => {
    onOpenRef.current = onOpen;
  }, [onOpen]);

  // A timestamp click while the facade is still visible starts playback there.
  useEffect(() => {
    if ((startAt <= 0 && seekToken === 0) || startedRef.current) return;
    startedRef.current = true;
    setStarted(true);
    setPhase("loading");
    onOpenRef.current?.();
  }, [startAt, seekToken]);

  // Changing video, timestamp or retry reloads the iframe in loading state.
  useEffect(() => {
    if (!started) return;
    setPhase("loading");
    setSlow(false);
    setFailed(false);
  }, [startAt, seekToken, youtubeId, nonce, started]);

  // Slow embed detector: shows the YouTube fallback when no load event comes.
  useEffect(() => {
    if (!started || phase === "ready" || failed || !isOnline) return;
    const timer = window.setTimeout(() => setSlow(true), 9000);
    return () => window.clearTimeout(timer);
  }, [started, phase, failed, isOnline, youtubeId, startAt, nonce]);

  const openPlayer = () => {
    if (!isOnline || !valid) return;
    startedRef.current = true;
    setStarted(true);
    setPhase("loading");
    setFailed(false);
    setSlow(false);
    onOpenRef.current?.();
  };

  const retry = () => {
    setFailed(false);
    setPhase("loading");
    setSlow(false);
    setNonce((n) => n + 1);
  };

  const watchUrl = `https://www.youtube.com/watch?v=${youtubeId}${startAt > 0 ? `&t=${startAt}s` : ""}`;
  const openLink = valid ? (
    <a
      href={watchUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex max-w-full items-center gap-1 text-[11px] font-bold text-orange-dark hover:underline dark:text-orange",
        FOCUS
      )}
      title={L.open}
    >
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{L.open}</span>
    </a>
  ) : null;

  if (!valid) {
    return (
      <div dir={dir} className={cn("min-w-0", className)}>
        <div className="grid aspect-video w-full place-items-center rounded-xl bg-slate-100 p-4 text-center text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {L.failed}
        </div>
      </div>
    );
  }

  return (
    <div dir={dir} className={cn("min-w-0 space-y-2", className)}>
      <div className="relative w-full overflow-hidden rounded-xl bg-slate-950">
        {!isOnline ? (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 p-4 text-center text-xs font-semibold text-amber-100">
            <WifiOff className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span>{L.offline}</span>
          </div>
        ) : !started ? (
          <button
            type="button"
            onClick={openPlayer}
            aria-label={`${L.play} : ${title}`}
            title={`${L.play} : ${title}`}
            className={cn(
              "group relative block aspect-video w-full overflow-hidden bg-gradient-to-br from-slate-800 to-navy text-start",
              FOCUS
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 grid place-items-center bg-black/30 transition group-hover:bg-black/40">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-navy shadow-lg">
                <Play className="ms-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </span>
            </span>
            {duration && (
              <span className="absolute bottom-2 end-2 rounded-md bg-black/80 px-1.5 py-0.5 text-[11px] font-bold text-white">
                {duration}
              </span>
            )}
            <span className="sr-only">{L.play}</span>
          </button>
        ) : failed ? (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 p-4 text-center text-xs font-semibold text-rose-100">
            <Youtube className="h-7 w-7 shrink-0 text-rose-400" aria-hidden="true" />
            <span>{L.failed}</span>
            <button
              type="button"
              onClick={retry}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-white/20",
                FOCUS
              )}
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              {L.retry}
            </button>
          </div>
        ) : (
          <>
            <iframe
              key={`${youtubeId}-${startAt}-${nonce}-${seekToken}`}
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&modestbranding=1&autoplay=1${
                startAt > 0 ? `&start=${startAt}` : ""
              }`}
              title={title || L.play}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => {
                setPhase("ready");
                setSlow(false);
              }}
              onError={() => setFailed(true)}
              className="aspect-video h-full w-full border-0"
            />
            {phase !== "ready" && (
              <div className="pointer-events-none absolute inset-0 grid place-items-center bg-slate-950/55 text-white">
                <span className="flex flex-col items-center gap-2 text-xs font-semibold">
                  <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" />
                  {L.loading}
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {started && isOnline && !failed && slow && phase !== "ready" && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] font-semibold leading-snug text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          {L.slow}
        </p>
      )}

      {openLink && <div className="flex flex-wrap items-center gap-x-2 gap-y-1">{openLink}</div>}
    </div>
  );
}
