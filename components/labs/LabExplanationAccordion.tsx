"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useApp } from "@/lib/store";
import { LAB_EXPLANATIONS } from "@/lib/labExplanations";
import { cn } from "@/lib/utils";

/**
 * Collapsible "what happens" explanation for a lab.
 * Collapsed by default; the button is a 44px tap target.
 */
export function LabExplanationAccordion({ id }: { id: string }) {
  const { t, state } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const explanation = LAB_EXPLANATIONS[id];
  if (!explanation) return null;
  const isArabic = state.lang === "ar";
  const bullets = isArabic ? explanation.ar : explanation.fr;

  return (
    <div className="card p-3.5">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={`lab-explanation-${id}`}
        className="flex min-h-[44px] w-full items-center justify-between gap-2 text-start"
      >
        <span className="text-[11.5px] font-bold text-navy dark:text-slate-100">
          {t("labs.explain.title")}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-slate-500 transition-transform dark:text-slate-400",
            isOpen && "rotate-180"
          )}
        />
      </button>
      {isOpen && (
        <ul className="mt-2 space-y-1.5">
          {bullets.map((bullet, i) => (
            <li
              key={i}
              className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400"
            >
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
