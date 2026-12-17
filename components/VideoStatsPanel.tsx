"use client";

import { useEffect, useState } from "react";
import { BarChart3, ChevronDown, Eye, EyeOff, Trash2 } from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  clearVideoAnalytics,
  getLowValueVideos,
  getMostWatchedVideos,
  getVideoStats,
  subscribeVideoAnalytics,
  type VideoStat,
} from "@/lib/video-analytics";

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900";

const TEXT = {
  fr: {
    title: "Statistiques vidéos (locales)",
    sub: "Vidéos les plus ouvertes et vidéos faibles à remplacer.",
    most: "Les plus ouvertes",
    low: "Ouvertes mais non marquées comme vues",
    none: "Aucune donnée vidéo pour le moment.",
    opened: "ouvertures",
    watchedCount: "vues",
    tracked: "vidéos suivies",
    clear: "Effacer les statistiques",
    confirm: "Confirmer l'effacement ?",
    cancel: "Annuler",
  },
  ar: {
    title: "إحصائيات الفيديوهات (محلية)",
    sub: "الفيديوهات الأكثر فتحاً والفيديوهات الضعيفة التي يجب استبدالها.",
    most: "الأكثر فتحاً",
    low: "فيديوهات فُتحت ولم تُعلَّم كمشاهدة",
    none: "لا توجد بيانات فيديو بعد.",
    opened: "مرات الفتح",
    watchedCount: "مشاهدة",
    tracked: "فيديوهات متتبعة",
    clear: "مسح الإحصائيات",
    confirm: "تأكيد المسح؟",
    cancel: "إلغاء",
  },
} as const;

function StatRow({ stat, ui }: { stat: VideoStat; ui: "fr" | "ar" }) {
  return (
    <li className="flex min-w-0 items-center justify-between gap-2 rounded-lg bg-slate-50 px-2 py-1.5 text-[10.5px] dark:bg-slate-800/60">
      <span className="min-w-0 flex-1">
        <span className="block truncate font-bold text-navy dark:text-slate-100">
          {stat.lessonSlug}
        </span>
        <span className="block truncate font-mono text-[9.5px] text-slate-500 dark:text-slate-400">
          {stat.videoId}
        </span>
      </span>
      <span className="shrink-0 font-bold text-orange-dark dark:text-orange">
        {stat.openedCount} {TEXT[ui].opened}
      </span>
    </li>
  );
}

/**
 * Small local usage summary shown in /more. Uses the localStorage stats from
 * lib/video-analytics so weak or unopened videos can be found and replaced.
 */
export default function VideoStatsPanel() {
  const { state } = useApp();
  const ui: "fr" | "ar" = state.lang === "ar" ? "ar" : "fr";
  const L = TEXT[ui];
  const [open, setOpen] = useState(false);
  const [stats, setStats] = useState<VideoStat[]>([]);
  const [all, setAll] = useState<VideoStat[]>([]);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    const refresh = () => {
      setStats(getVideoStats());
      setAll(getVideoStats());
    };
    refresh();
    return subscribeVideoAnalytics(refresh);
  }, []);

  const most = getMostWatchedVideos(5);
  const low = getLowValueVideos(5);
  const watched = all.filter((s) => s.completed).length;
  const totalOpens = all.reduce((sum, s) => sum + s.openedCount, 0);

  return (
    <section dir={ui === "ar" ? "rtl" : "ltr"} className="card min-w-0 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className={cn(
          "flex w-full items-center justify-between gap-2 px-4 py-3 text-start",
          FOCUS
        )}
      >
        <span className="flex min-w-0 items-center gap-1.5 text-xs font-extrabold text-navy dark:text-slate-100">
          <BarChart3 className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
          <span className="min-w-0 break-words">{L.title}</span>
        </span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-slate-400 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="min-w-0 space-y-3 px-3 pb-3">
          <p className="text-[10.5px] leading-snug text-slate-500 dark:text-slate-400">{L.sub}</p>

          {stats.length === 0 ? (
            <p className="rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
              {L.none}
            </p>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                {[
                  [stats.length, L.tracked],
                  [watched, L.watchedCount],
                  [totalOpens, L.opened],
                ].map(([value, label], index) => (
                  <div
                    key={index}
                    className="min-w-0 rounded-lg bg-slate-50 px-1.5 py-2 dark:bg-slate-800/60"
                  >
                    <p className="text-sm font-black text-navy dark:text-slate-100">{value}</p>
                    <p className="break-words text-[9.5px] text-slate-500 dark:text-slate-400">
                      {label}
                    </p>
                  </div>
                ))}
              </div>

              {most.length > 0 && (
                <div className="min-w-0">
                  <p className="mb-1 flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <Eye className="h-3 w-3" aria-hidden="true" /> {L.most}
                  </p>
                  <ul className="space-y-1">
                    {most.map((stat) => (
                      <StatRow key={`${stat.lessonSlug}:${stat.videoId}`} stat={stat} ui={ui} />
                    ))}
                  </ul>
                </div>
              )}

              {low.length > 0 && (
                <div className="min-w-0">
                  <p className="mb-1 flex items-center gap-1 text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <EyeOff className="h-3 w-3" aria-hidden="true" /> {L.low}
                  </p>
                  <ul className="space-y-1">
                    {low.map((stat) => (
                      <StatRow key={`${stat.lessonSlug}:${stat.videoId}`} stat={stat} ui={ui} />
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {stats.length > 0 &&
            (!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className={cn(
                  "inline-flex items-center gap-1 text-[10.5px] font-bold text-rose-500 hover:underline dark:text-rose-400",
                  FOCUS
                )}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> {L.clear}
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10.5px] font-semibold text-rose-600 dark:text-rose-400">
                  {L.confirm}
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className={cn(
                    "rounded-full border border-slate-200 px-2.5 py-1 text-[10.5px] font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300",
                    FOCUS
                  )}
                >
                  {L.cancel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearVideoAnalytics();
                    setConfirmClear(false);
                  }}
                  className={cn(
                    "rounded-full bg-rose-500 px-2.5 py-1 text-[10.5px] font-bold text-white",
                    FOCUS
                  )}
                >
                  {L.confirm}
                </button>
              </div>
            ))}
        </div>
      )}
    </section>
  );
}
