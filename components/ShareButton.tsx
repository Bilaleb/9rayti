"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { useApp } from "@/lib/store";

export default function ShareButton({ className }: { className?: string }) {
  const { t } = useApp();
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = typeof window !== "undefined" ? window.location.origin : "https://9rayaplus.app";
    const text = `${t("more.shareText")} ${url}`;

    try {
      if (navigator.share) {
        await navigator.share({ title: "9raya+", text: t("more.shareText"), url });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* user cancelled the share sheet */
    }
  }

  return (
    <div>
      <button type="button" onClick={share} className={className ?? "btn-navy w-full"}>
        {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
        {copied ? t("share.copied") : t("more.share")}
      </button>
    </div>
  );
}
