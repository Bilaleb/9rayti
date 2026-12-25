"use client";

import { useEffect, useRef } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useApp } from "@/lib/store";
import type { LiveSim, SimSpeed } from "@/hooks/useLiveSim";
import { cn } from "@/lib/utils";

const SPEEDS: SimSpeed[] = [0.5, 1, 2];

/**
 * Compact playback toolbar shared by every lab.
 * The elapsed-time badge is updated directly from the clock ref at ~10Hz,
 * so the lab wrapper never re-renders during animation.
 */
export function SimControlsBar({ sim, className }: { sim: LiveSim; className?: string }) {
  const { t } = useApp();
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      if (badgeRef.current) {
        badgeRef.current.textContent = `t = ${sim.timeRef.current.toFixed(1)} s`;
      }
    };
    update();
    const id = window.setInterval(update, 100);
    return () => window.clearInterval(id);
  }, [sim.timeRef]);

  return (
    <div
      className={cn(
        "flex w-full items-center justify-between gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-700 dark:bg-slate-900/50",
        className
      )}
      role="group"
      aria-label={t("labs.sim.speed")}
    >
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={sim.toggle}
          aria-label={sim.isPlaying ? t("labs.sim.pause") : t("labs.sim.play")}
          aria-pressed={sim.isPlaying}
          className={cn(
            "inline-flex h-9 w-9 items-center justify-center rounded-lg border transition active:scale-95",
            sim.isPlaying
              ? "border-[#F97316] bg-[#F97316] text-white shadow-sm"
              : "border-slate-200 bg-white text-navy hover:border-[#F97316] hover:text-[#F97316] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          )}
        >
          {sim.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={sim.reset}
          aria-label={t("labs.sim.reset")}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-[#F97316] hover:text-[#F97316] active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      <div className="flex min-w-0 shrink items-center gap-0.5 rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
        {SPEEDS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => sim.setSpeed(s)}
            aria-label={`${s}×`}
            aria-pressed={sim.speed === s}
            className={cn(
              "min-h-[30px] shrink-0 rounded-md px-1.5 text-[10.5px] font-black transition",
              sim.speed === s
                ? "bg-navy text-white dark:bg-orange"
                : "text-slate-500 hover:text-navy dark:text-slate-400 dark:hover:text-slate-100"
            )}
          >
            {s}×
          </button>
        ))}
      </div>

      <span
        ref={badgeRef}
        dir="ltr"
        className="min-w-0 shrink truncate rounded-lg bg-white px-1.5 py-1 text-[10px] font-black tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300"
      />
    </div>
  );
}
