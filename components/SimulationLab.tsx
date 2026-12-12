"use client";

import { useState } from "react";
import {
  ChevronDown,
  ExternalLink,
  FlaskConical,
  WifiOff,
} from "lucide-react";
import { useApp } from "@/lib/store";
import type { Localized } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function SimulationLab({
  simulationUrl,
}: {
  simulationUrl?: Localized;
}) {
  const { state, t, isOnline } = useApp();
  const [open, setOpen] = useState(false);

  if (!simulationUrl) return null;
  const url = state.lang === "ar" ? simulationUrl.ar : simulationUrl.fr;

  return (
    <section className="card overflow-hidden">
      <button
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-start"
      >
        <span className="flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
          <FlaskConical className="h-4 w-4 text-orange" />
          {t("lessons.simulationTitle")}
          <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
            PhET
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-slate-400 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div className="px-3 pb-3">
          {!isOnline ? (
            <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[11.5px] leading-snug text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <WifiOff className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{t("lessons.simulationOffline")}</span>
            </div>
          ) : (
            <>
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-950 dark:border-slate-700">
                <iframe
                  src={url}
                  title={t("lessons.simulationTitle")}
                  loading="lazy"
                  allow="fullscreen; autoplay; clipboard-write"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[4/3] w-full"
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
                <p className="text-[10px] text-slate-400 dark:text-slate-500">
                  {t("lessons.simulationHint")}
                </p>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-orange-dark"
                >
                  <ExternalLink className="h-3 w-3" />
                  {t("lessons.simulationOpen")}
                </a>
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
