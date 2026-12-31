"use client";

import Link from "next/link";
import { useMemo } from "react";
import { AlertTriangle, ArrowRight, Brain, LifeBuoy } from "lucide-react";
import { useApp } from "@/lib/store";
import { fmt } from "@/lib/utils";
import { useErrorVault } from "@/lib/flagship/vaultStore";
import { dueVaultItems } from "@/lib/flagship/vault";

export function RescueBanner() {
  const { t } = useApp();
  return (
    <Link href="/rescue" className="relative flex min-h-[92px] items-center gap-3 overflow-hidden rounded-2xl border border-orange/30 bg-gradient-to-br from-orange-soft to-white p-4 shadow-card dark:from-orange-950/40 dark:to-slate-800">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange text-white"><LifeBuoy className="h-5 w-5"/></span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-extrabold leading-tight text-navy dark:text-slate-100">{t("flag.rescue.bannerTitle")}</span>
        <span className="mt-0.5 block text-[11px] leading-snug text-slate-600 dark:text-slate-300">{t("flag.rescue.bannerSub")}</span>
        <span className="mt-1 inline-block text-[11px] font-bold text-orange-dark dark:text-orange">{t("flag.rescue.cta")} →</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-orange rtl:rotate-180"/>
    </Link>
  );
}

export function ErrorVaultHomeCard() {
  const { t } = useApp();
  const { items } = useErrorVault();
  const due = useMemo(() => dueVaultItems(items), [items]);
  return (
    <Link href="/error-vault" className="flex min-h-[72px] items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-card dark:border-slate-700 dark:bg-slate-800">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy text-orange">
        <Brain className="h-5 w-5"/>
        {due.length > 0 && <span className="absolute -end-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-orange px-1 text-[10px] font-black text-white">{due.length}</span>}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-extrabold text-navy dark:text-slate-100">{t("flag.vault.title")}</span>
        <span className="mt-0.5 block text-[11px] leading-snug text-slate-500 dark:text-slate-400">{due.length > 0 ? fmt(t("flag.vault.homeCount"), { n: due.length }) : t("flag.vault.homeNone")}</span>
        <span className="mt-0.5 block text-[10px] text-slate-400">{t("flag.vault.homeSub")}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-orange rtl:rotate-180"/>
    </Link>
  );
}
