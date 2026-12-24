"use client";

import { BadgeCheck, RotateCcw, Target } from "lucide-react";
import type { ReactNode } from "react";

export function LabSlider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between gap-2 text-[11.5px] font-bold text-navy dark:text-slate-100">
        <span>{label}</span>
        <span
          dir="ltr"
          className="shrink-0 rounded-full bg-orange-soft px-2 py-0.5 text-[11px] font-black text-orange-dark dark:bg-orange-950/40 dark:text-orange"
        >
          {display}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        dir="ltr"
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-1 h-11 w-full cursor-pointer accent-orange"
      />
    </label>
  );
}

export function LabPills<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label?: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={
            value === o.id
              ? "min-h-[44px] shrink-0 rounded-full border border-navy bg-navy px-3 py-1.5 text-xs font-bold text-white transition dark:border-orange dark:bg-orange"
              : "min-h-[44px] shrink-0 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 transition dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          }
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function LabReadout({
  label,
  value,
  accent,
}: {
  label: string;
  value: ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={
        accent
          ? "rounded-xl border border-orange/30 bg-orange-soft/70 p-2.5 text-center dark:bg-orange-950/30"
          : "rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-center dark:border-slate-700 dark:bg-slate-900/50"
      }
    >
      <p className="text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p
        dir="ltr"
        className="mt-0.5 text-sm font-extrabold text-navy dark:text-slate-100"
      >
        {value}
      </p>
    </div>
  );
}

export function ChallengeCard({
  title,
  text,
  validated,
  validatedLabel,
  doneText,
  onReset,
  resetLabel,
}: {
  title: string;
  text: string;
  validated: boolean;
  validatedLabel: string;
  doneText: string;
  onReset: () => void;
  resetLabel: string;
}) {
  return (
    <div
      className={
        validated
          ? "rounded-2xl border border-emerald-300 bg-emerald-50 p-3.5 dark:border-emerald-800 dark:bg-emerald-950/30"
          : "rounded-2xl border border-orange/30 bg-orange-soft/60 p-3.5 dark:bg-orange-950/25"
      }
    >
      <div className="flex items-start justify-between gap-2">
        <p className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wide text-orange-dark dark:text-orange">
          <Target className="h-3.5 w-3.5" /> {title}
        </p>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 text-[10.5px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          <RotateCcw className="h-3 w-3" /> {resetLabel}
        </button>
      </div>
      <p className="mt-1.5 text-[12.5px] font-semibold leading-snug text-navy dark:text-slate-100">
        {text}
      </p>
      {validated && (
        <div className="mt-2.5 animate-pop space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 text-[11.5px] font-black text-white shadow-sm">
            <BadgeCheck className="h-4 w-4" /> {validatedLabel}
          </span>
          <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
            {doneText}
          </p>
        </div>
      )}
    </div>
  );
}

export function ValidatedBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
      <BadgeCheck className="h-3 w-3" /> {label}
    </span>
  );
}
