"use client";

import Link from "next/link";
import { WifiOff } from "lucide-react";
import { useApp } from "@/lib/store";

export default function OfflinePage() {
  const { t } = useApp();
  return (
    <div className="fade-up mx-auto max-w-md space-y-4 pt-10 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
        <WifiOff className="h-6 w-6" />
      </span>
      <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
        {t("offline.pageTitle")}
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {t("offline.pageBody")}
      </p>
      <Link href="/" className="btn-primary inline-flex">
        {t("offline.backHome")}
      </Link>
    </div>
  );
}