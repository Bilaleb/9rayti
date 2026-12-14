"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, MessageCircle, Timer, LayoutGrid } from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function BottomNav() {
  const pathname = usePathname();
  const { t } = useApp();

  const items = [
    { href: "/", label: t("nav.home"), icon: Home },
    { href: "/chat", label: t("nav.chat"), icon: MessageCircle },
    { href: "/lessons", label: t("nav.lessons"), icon: BookOpen },
    { href: "/exam", label: t("nav.exam"), icon: Timer },
    { href: "/more", label: t("nav.more"), icon: LayoutGrid },
  ];

  return (
    <nav className="bottom-nav fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-800/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <div className="mx-auto flex w-full max-w-2xl items-stretch justify-around px-2 lg:max-w-5xl">
        {items.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold transition",
                active ? "text-orange" : "text-slate-400 dark:text-slate-500"
              )}
            >
              <Icon
                className={cn("h-5 w-5", active && "stroke-[2.4]")}
                strokeWidth={active ? 2.4 : 1.9}
              />
              <span className="max-w-full truncate">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
