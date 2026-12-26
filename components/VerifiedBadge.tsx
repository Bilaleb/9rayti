import { BadgeCheck } from "lucide-react";
import type { Lang } from "@/lib/types";
import { translate } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Compact trust pill for content checked against the curriculum or an official
 * exam source. It wraps on narrow screens and never pushes the title around.
 */
export default function VerifiedBadge({
  lang,
  sourceLabel,
  className,
}: {
  lang: Lang;
  sourceLabel?: string;
  className?: string;
}) {
  const label = translate(lang, "verify.badge");
  const title = sourceLabel ? `${label} · ${sourceLabel}` : label;
  return (
    <span
      dir="auto"
      title={title}
      aria-label={title}
      className={cn(
        "inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold leading-tight text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-200",
        className
      )}
    >
      <BadgeCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span className="min-w-0 break-words">{label}</span>
    </span>
  );
}
