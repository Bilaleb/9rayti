import { cn } from "@/lib/utils";

/**
 * 9raya+ wordmark: orange rounded badge, white "9raya" and a deep navy
 * superscript "+". Rendered as crisp text so it stays sharp on retina screens
 * and keeps the same look in light and dark mode.
 */
export default function BrandLogo({ className }: { className?: string }) {
  return (
    <span
      dir="ltr"
      role="img"
      aria-label="9raya+"
      className={cn(
        "inline-flex items-baseline gap-[1px] rounded-xl bg-orange px-2.5 pb-1.5 pt-1 text-[17px] font-extrabold leading-none tracking-tight text-white shadow-[0_4px_12px_rgba(249,115,22,0.35)]",
        className
      )}
    >
      <span aria-hidden>9raya</span>
      <span aria-hidden className="-translate-y-[1px] text-[13px] font-black text-navy">
        +
      </span>
    </span>
  );
}
