"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Archive,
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
  Flag,
  Gauge,
  GraduationCap,
  HardDriveDownload,
  Layers,
  Lightbulb,
  LineChart,
  RotateCcw,
  Settings,
  Sparkles,
  Target,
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

  const sections: { title: string; items: Item[] }[] = [
    {
      title: t("tools.revision"),
      items: [
        { href: "/plan", icon: CalendarDays, label: t("plan.dayTitle") },
        { href: "/vault", icon: BookMarked, label: t("menu.vault") },
        { href: "/flashcards", icon: Layers, label: t("search.flashcards") },
        { href: "/checkpoint", icon: Check, label: t("menu.checkpoint") },
        { href: "/review", icon: RotateCcw, label: t("nav.review") },
        { href: "/recall", icon: Brain, label: t("recall.title") },
        { href: "/weak-training", icon: Target, label: t("weak.title") },
        { href: "/readiness", icon: Gauge, label: t("readiness.title") },
        { href: "/mistakes", icon: Trash2, label: t("menu.mistakes") },
        { href: "/#express", icon: Timer, label: t("express.title") },
        { href: "/bookmarks", icon: Bookmark, label: t("menu.bookmarks") },
        { href: "/stats", icon: BarChart3, label: t("menu.stats") },
      ],
    },
    {
      title: t("tools.examTools"),
      items: [
        { href: "/exam-archive", icon: Archive, label: t("archive.title") },
        { href: "/timed-exam", icon: Timer, label: t("timedExam.title") },
        { href: "/weekly-test", icon: ClipboardCheck, label: t("weekly.title") },
        { href: "/explain-back", icon: Lightbulb, label: t("explain.title") },
        { href: "/progress-report", icon: FileText, label: t("reportWeekly.title") },
        { href: "/simulator", icon: Calculator, label: t("menu.simulator") },
        { href: "/tools", icon: LineChart, label: t("menu.tools") },
        { href: "/essay", icon: Sparkles, label: t("menu.essay") },
        { href: "/bac-libre", icon: GraduationCap, label: t("menu.baclibre") },
      ],
    },
    {
      title: t("tools.accountApp"),
      items: [
        {
          href: "/downloads",
          icon: HardDriveDownload,
          label: t("offline.cardTitle"),
        },
        {
          icon: Download,
          label: t("more.installApp"),
          onClick: openInstallModal,
        },
        {
          href: "/report?from=more",
          icon: Flag,
          label: t("report.moreTitle"),
        },
        ...(showSettings
          ? [{ href: "/more", icon: Settings, label: t("tools.settings") }]
          : []),
      ],
    },
  ];

  return (
    <div className={compact ? "space-y-2" : "space-y-4"}>
      {sections.map((section) => (
        <section key={section.title}>
          <p
            className={
              compact
                ? "px-3 pb-1 pt-1.5 text-[9px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500"
                : "mb-1.5 px-1 text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500"
            }
          >
            {section.title}
          </p>
          <div
            className={
              compact
                ? "space-y-0.5"
                : "grid gap-1.5 sm:grid-cols-2"
            }
          >
            {section.items.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-orange-soft text-orange-dark dark:bg-orange-950/40 dark:text-orange">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0 flex-1 text-start text-[12px] font-bold text-navy dark:text-slate-100">
                    {item.label}
                  </span>
                </>
              );

              if (item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onNavigate}
                    className={`flex min-h-[44px] items-center gap-2 rounded-xl transition hover:bg-slate-50 active:scale-[0.99] dark:hover:bg-slate-700/60 ${
                      compact ? "px-2.5 py-1" : "border border-slate-200/80 bg-white px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                    }`}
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
                  className={`flex min-h-[44px] items-center gap-2 rounded-xl transition hover:bg-slate-50 active:scale-[0.99] dark:hover:bg-slate-700/60 ${
                    compact ? "w-full px-2.5 py-1" : "w-full border border-slate-200/80 bg-white px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                  }`}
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
