"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";
import { useApp } from "@/lib/store";
import { shareFicheCard, type ShareResult } from "@/lib/shareFiche";
import { cn } from "@/lib/utils";

export default function ShareFicheButton({
  title,
  rules,
  rtl,
  className,
}: {
  title: string;
  rules: string[];
  rtl: boolean;
  className?: string;
}) {
  const { t } = useApp();
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);

  async function run() {
    setBusy(true);
    setDone(false);
    setError(false);
    const result: ShareResult = await shareFicheCard({
      title,
      rules,
      rtl,
      brand: "9raya+",
      subtitle: t("shareFiche.brand"),
      footer: t("shareFiche.footer"),
    });
    if (result === "error") setError(true);
    else setDone(true);
    setBusy(false);
    setTimeout(() => setDone(false), 2000);
  }

  const label = busy
    ? t("shareFiche.busy")
    : done
      ? t("shareFiche.done")
      : error
        ? t("shareFiche.error")
        : t("shareFiche.share");

  return (
    <button
      onClick={() => void run()}
      disabled={busy}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[10.5px] font-bold text-orange-dark transition active:scale-95 disabled:opacity-60 dark:bg-orange-950/40 dark:text-orange",
        className
      )}
    >
      <Share2 className="h-3 w-3" /> {label}
    </button>
  );
}
