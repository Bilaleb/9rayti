"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Archive,
  ArrowRight,
  BarChart3,
  BookMarked,
  Bookmark,
  Brain,
  Calculator,
  CalendarDays,
  Check,
  ClipboardCheck,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  HardDriveDownload,
  Layers,
  LineChart,
  RotateCcw,
  Settings,
  Sparkles,
  Timer,
  Trash2,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { openInstallModal } from "./InstallModal";

type Item = {
  label: string;
  icon: LucideIcon;
  href?: string;
  onClick?: () => void;
};

export default function ToolsDirectory({
  compact = false,
  onNavigate,
  showSettings = true,
}: {
  compact?: boolean;
  onNavigate?: () => void;
  showSettings?: boolean;
}) {
  const { t } = useApp();

  if (compact) {
    const drawerItems: Item[] = [
      { href: "/focus", icon: Timer, label: t("flag.focus.title") },
      { href: "/radar", icon: Brain, label: t("flag.radar.title") },
      { href: "/error-vault", icon: ClipboardCheck, label: t("flag.vault.nav") },
      { href: "/rescue", icon: CalendarDays, label: t("flag.rescue.title") },
      { href: "/devoir", icon: FileText, label: t("flag.devoir.title") },
      { href: "/plan", icon: CalendarDays, label: t("plan.dayTitle") },
      { href: "/flashcards", icon: Layers, label: t("search.flashcards") },
      { href: "/checkpoint", icon: Check, label: t("menu.checkpoints") },
      { href: "/review", icon: RotateCcw, label: t("nav.review") },
      { href: "/labs", icon: FlaskConical, label: t("labs.navTitle") },
      { href: "/exam-archive", icon: Archive, label: t("archive.title") },
    ];
    return (
      <nav aria-label={t("tools.revision")} className="space-y-0.5">
        <p className="px-3 pb-1 pt-1.5 text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {t("tools.revision")}
        </p>
        {drawerItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href!}
              onClick={onNavigate}
              className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-3 py-2 transition hover:bg-slate-50 active:scale-[0.99] dark:hover:bg-slate-700/60"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 flex-1 text-start text-[12px] font-bold text-navy dark:text-slate-100">
                {item.label}
              </span>
            </Link>
          );
        })}
        <div className="my-1.5 border-t border-slate-200 dark:border-slate-700" />
        <Link
          href="/more"
          onClick={onNavigate}
          className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-[12px] font-bold text-orange-dark transition hover:bg-orange-soft/60 dark:text-orange dark:hover:bg-orange-950/40"
        >
          <span className="min-w-0 flex-1 text-start">{t("more.seeAll")}</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 rtl:rotate-180" />
        </Link>
      </nav>
    );
  }

  const sections: { title: string; items: Item[] }[] = [
    {
      title: t("tools.revision"),
      items: [
        { href: "/vault", icon: BookMarked, label: t("menu.vault") },
        { href: "/flashcards", icon: Layers, label: t("search.flashcards") },
        { href: "/checkpoint", icon: Check, label: t("menu.checkpoints") },
        { href: "/recall", icon: Brain, label: t("recall.title") },
        { href: "/mistakes", icon: Trash2, label: t("menu.mistakes") },
        { href: "/error-vault", icon: ClipboardCheck, label: t("flag.vault.nav") },
        { href: "/radar", icon: Brain, label: t("flag.radar.title") },
        { href: "/rescue", icon: CalendarDays, label: t("flag.rescue.title") },
        { href: "/formulas", icon: Calculator, label: t("flag.formulas.nav") },
        { href: "/focus", icon: Timer, label: t("flag.focus.title") },
        { href: "/#express", icon: Timer, label: t("express.title") },
        { href: "/bookmarks", icon: Bookmark, label: t("menu.bookmarks") },
        { href: "/stats", icon: BarChart3, label: t("menu.stats") },
      ],
    },
    {
      title: t("tools.examTools"),
      items: [
        { href: "/devoir", icon: FileText, label: t("flag.devoir.nav") },
        { href: "/timed-exam", icon: Timer, label: t("timedExam.title") },
        { href: "/tools", icon: LineChart, label: t("menu.tools") },
        { href: "/essay", icon: Sparkles, label: t("menu.essay") },
        { href: "/bac-libre", icon: GraduationCap, label: t("menu.baclibre") },
      ],
    },
    {
      title: t("tools.accountApp"),
      items: [
        { href: "/downloads", icon: HardDriveDownload, label: t("offline.cardTitle") },
        { icon: Download, label: t("more.installApp"), onClick: openInstallModal },
        ...(showSettings
          ? [{ href: "/more", icon: Settings, label: t("tools.settings") }]
          : []),
      ],
    },
  ];

  return (
    <div className="space-y-4">
      {sections.map((section) => (
        <section key={section.title}>
          <p className="mb-1.5 px-1 text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {section.title}
          </p>
          <div className="grid grid-cols-2 gap-3">
            {section.items.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 text-start text-[11.5px] font-bold leading-tight text-navy dark:text-slate-100">
                    {item.label}
                  </span>
                </>
              );

              const cls =
                "card flex min-h-[68px] items-center gap-2.5 p-3 transition active:scale-[0.99]";

              if (item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onNavigate}
                    className={cls}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.onClick?.();
                    onNavigate?.();
                  }}
                  className={cls}
                >
                  {content}
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
