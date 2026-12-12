"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

export default function InstallPrompt() {
  const [deferred, setDeferred] = useState<any>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferred(e);
      const dismissed = localStorage.getItem("9rayti:installDismissed");
      if (!dismissed) setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  if (!visible || !deferred) return null;

  return (
    <div className="fixed inset-x-0 bottom-20 z-40 mx-auto w-full max-w-2xl px-4 lg:bottom-6 lg:max-w-md">
      <div className="flex items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-white shadow-card">
        <Download className="h-5 w-5 text-orange" />
        <div className="flex-1">
          <p className="text-xs font-bold">Installer 9rayti</p>
          <p className="text-[10.5px] text-slate-300 dark:text-slate-400">Accès rapide et hors ligne.</p>
        </div>
        <button
          onClick={async () => {
            deferred.prompt();
            await deferred.userChoice;
            setVisible(false);
          }}
          className="rounded-lg bg-orange px-3 py-1.5 text-xs font-bold text-white"
        >
          Installer
        </button>
        <button
          onClick={() => {
            localStorage.setItem("9rayti:installDismissed", "1");
            setVisible(false);
          }}
          className="grid h-7 w-7 place-items-center rounded-full text-slate-300 dark:text-slate-400"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
