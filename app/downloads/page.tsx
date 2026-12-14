"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  DownloadCloud,
  HardDriveDownload,
  RefreshCw,
  Trash2,
  WifiOff,
} from "lucide-react";
import { useApp } from "@/lib/store";
import {
  clearOfflinePack,
  downloadProgram,
  formatBytes,
  packPlan,
  readPackMeta,
  storageUsed,
  type PackMeta,
  type PackProgress,
} from "@/lib/offlinePack";
import { notifyInstallValue } from "@/lib/installTrigger";
import { Skeleton, SkeletonCard } from "@/components/Skeleton";

export default function DownloadsPage() {
  const { state, t, ready, isOnline } = useApp();
  const [meta, setMeta] = useState<PackMeta | null>(null);
  const [progress, setProgress] = useState<PackProgress | null>(null);
  const [used, setUsed] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const profile = state.profile;
  const plan = packPlan(profile);

  useEffect(() => {
    setMeta(readPackMeta());
    void storageUsed().then(setUsed);
  }, []);

  async function run() {
    if (!profile || busy) return;
    setBusy(true);
    setError(false);
    setProgress({ done: 0, total: plan.lessons + plan.exams + plan.vault });
    try {
      const next = await downloadProgram(profile, setProgress);
      setMeta(next);
      setUsed(await storageUsed());
      notifyInstallValue();
    } catch {
      setError(true);
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }

  async function clear() {
    setBusy(true);
    try {
      await clearOfflinePack();
      setMeta(null);
      setUsed(await storageUsed());
    } finally {
      setBusy(false);
      setConfirmClear(false);
    }
  }

  if (!ready) {
    return (
      <div className="fade-up space-y-4">
        <Skeleton className="h-3 w-20" />
        <div className="flex items-start gap-3">
          <Skeleton className="h-12 w-12 rounded-2xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-3 w-full" />
          </div>
        </div>
        <SkeletonCard lines={2} />
        <SkeletonCard lines={2} />
      </div>
    );
  }

  const pct = progress
    ? Math.round((progress.done / Math.max(1, progress.total)) * 100)
    : 0;
  const available = !!meta && meta.lessons > 0;

  const rows = meta
    ? [
        { label: t("offline.lessons"), value: meta.lessons },
        { label: t("offline.exams"), value: meta.exams },
        { label: t("offline.vault"), value: meta.vault },
      ]
    : [
        { label: t("offline.lessons"), value: plan.lessons },
        { label: t("offline.exams"), value: plan.exams },
        { label: t("offline.vault"), value: plan.vault },
      ];

  return (
    <div className="fade-up space-y-4">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("nav.home")}
      </Link>

      <header className="flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange text-white shadow-[0_6px_16px_rgba(249,115,22,0.3)]">
          <HardDriveDownload className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold leading-tight text-navy dark:text-slate-100">
            {t("offline.title")}
          </h1>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {t("offline.sub")}
          </p>
        </div>
      </header>

      {!profile && (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("offline.empty")}
        </div>
      )}

      {profile && (
        <>
          <section className="card overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 dark:border-slate-700">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  available
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {available ? t("offline.available") : t("offline.notYet")}
              </span>
              {!isOnline && (
                <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-slate-400 dark:text-slate-500">
                  <WifiOff className="h-3.5 w-3.5" /> {t("sync.offlinePending")}
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-700 rtl:divide-x-reverse">
              {rows.map((row) => (
                <div key={row.label} className="px-2 py-4 text-center">
                  <p className="text-2xl font-black text-navy dark:text-slate-100">
                    {row.value}
                  </p>
                  <p className="mt-0.5 text-[10.5px] font-semibold leading-tight text-slate-500 dark:text-slate-400">
                    {row.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-4 py-2.5 text-[10.5px] text-slate-400 dark:border-slate-700 dark:text-slate-500">
              <span>{t("offline.storage")}</span>
              <span className="font-mono font-bold">
                {used === null ? "—" : formatBytes(used)}
              </span>
            </div>

            {progress && (
              <div className="border-t border-slate-100 px-4 py-3 dark:border-slate-700">
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  <span>{t("offline.progress")}</span>
                  <span className="font-mono">
                    {progress.done}/{progress.total} · {pct}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className="h-full rounded-full bg-orange transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2 p-4">
              <button
                onClick={() => void run()}
                disabled={busy}
                className="btn-primary w-full disabled:opacity-60"
              >
                {busy ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    {t("offline.downloading")}
                  </>
                ) : available ? (
                  <>
                    <RefreshCw className="h-4 w-4" /> {t("offline.refresh")}
                  </>
                ) : (
                  <>
                    <DownloadCloud className="h-4 w-4" /> {t("offline.download")}
                  </>
                )}
              </button>
              {error && (
                <p className="text-center text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                  {t("offline.error")}
                </p>
              )}
              {!error && available && !busy && (
                <p className="text-center text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {t("offline.done")}
                </p>
              )}

              {available &&
                (!confirmClear ? (
                  <button
                    onClick={() => setConfirmClear(true)}
                    className="flex w-full items-center justify-center gap-1.5 py-1 text-[11px] font-bold text-rose-500 dark:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> {t("offline.clear")}
                  </button>
                ) : (
                  <div className="space-y-2 rounded-xl bg-rose-50 p-2.5 dark:bg-rose-950/30">
                    <p className="text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                      {t("offline.clearConfirm")}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setConfirmClear(false)}
                        className="btn-ghost flex-1 py-1.5 text-[11px]"
                      >
                        {t("offline.cancel")}
                      </button>
                      <button
                        onClick={() => void clear()}
                        className="btn flex-1 bg-rose-500 py-1.5 text-[11px] text-white"
                      >
                        {t("offline.confirm")}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>

          {profile.bacLibre && (
            <p className="rounded-xl bg-orange-soft px-3.5 py-2.5 text-[11px] font-semibold text-orange-dark dark:bg-orange-950/40 dark:text-orange">
              {t("offline.bacLibreNote")}
            </p>
          )}

          <p className="px-1 text-[11px] leading-snug text-slate-500 dark:text-slate-400">
            {t("offline.about")}
          </p>
        </>
      )}
    </div>
  );
}
