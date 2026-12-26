"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useApp } from "@/lib/store";
import { LAB_EXPLANATIONS } from "@/lib/labExplanations";
import { LAB_GUIDES } from "@/lib/labGuides";
import { cn } from "@/lib/utils";

type GuideTab = "guide" | "explain";

/**
 * Collapsible lab help panel with two tabs: the step-by-step experiment guide
 * and the "what happens" concept bullets. Collapsed by default; the header and
 * the tab buttons are 44px tap targets.
 */
export function LabExplanationAccordion({ id }: { id: string }) {
  const { t, state } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<GuideTab>("guide");
  const explanation = LAB_EXPLANATIONS[id];
  const guide = LAB_GUIDES[id as keyof typeof LAB_GUIDES];
  if (!explanation && !guide) return null;
  const lang = state.lang === "ar" ? "ar" : "fr";
  const bullets = explanation ? explanation[lang] : [];
  const steps = guide ? guide[lang] : [];
  const panelId = `lab-explanation-${id}`;

  return (
    <div className="card p-3.5">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex min-h-[44px] w-full items-center justify-between gap-2 text-start"
      >
        <span className="text-[11.5px] font-bold text-navy dark:text-slate-100">
          {t("labs.guide.header")}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-slate-500 transition-transform dark:text-slate-400",
            isOpen && "rotate-180"
          )}
        />
      </button>
      {isOpen && (
        <div id={panelId} className="mt-2">
          <div
            role="tablist"
            aria-label={t("labs.guide.header")}
            className="grid grid-cols-2 gap-1.5"
          >
            {(
              [
                { key: "guide" as const, label: t("labs.guide.tab") },
                { key: "explain" as const, label: t("labs.explain.title") },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                id={`${panelId}-tab-${item.key}`}
                aria-selected={tab === item.key}
                aria-controls={`${panelId}-panel-${item.key}`}
                onClick={() => setTab(item.key)}
                className={cn(
                  "flex min-h-[44px] items-center justify-center rounded-xl border px-2 py-1.5 text-center text-[11px] font-bold leading-tight transition",
                  tab === item.key
                    ? "border-orange bg-orange-soft text-navy dark:border-orange dark:bg-orange-950/40 dark:text-slate-100"
                    : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                <bdi>{item.label}</bdi>
              </button>
            ))}
          </div>

          {tab === "guide" ? (
            <ol
              id={`${panelId}-panel-guide`}
              role="tabpanel"
              aria-labelledby={`${panelId}-tab-guide`}
              className="mt-3"
            >
              {steps.map((s, index) => (
                <li key={s.step} className="flex gap-2.5">
                  <div className="flex flex-col items-center">
                    <span
                      data-step-number={s.step}
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy text-[10px] font-black text-white dark:bg-orange dark:text-slate-950"
                    >
                      {s.step}
                    </span>
                    {index < steps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mt-1 w-px min-h-[8px] flex-1 bg-slate-200 dark:bg-slate-700"
                      />
                    )}
                  </div>
                  <div className={cn("min-w-0 flex-1", index < steps.length - 1 && "pb-3")}>
                    <p className="text-[11.5px] font-bold leading-snug text-navy dark:text-slate-100">
                      <bdi>{s.title}</bdi>
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      <bdi>{s.instruction}</bdi>
                    </p>
                    <p className="mt-0.5 text-[10.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                      <span className="font-bold">{t("labs.guide.observe")}</span>{" "}
                      <bdi>{s.observe}</bdi>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <ul
              id={`${panelId}-panel-explain`}
              role="tabpanel"
              aria-labelledby={`${panelId}-tab-explain`}
              className="mt-3 space-y-1.5"
            >
              {bullets.map((bullet, i) => (
                <li
                  key={i}
                  className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400"
                >
                  <bdi>{bullet}</bdi>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
