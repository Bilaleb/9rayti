"use client";

import { useRef, useState } from "react";
import {
  Camera,
  ImagePlus,
  Loader2,
  RefreshCw,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { compressImage } from "@/lib/utils";
import MathText from "@/components/MathText";

export default function CorrectPage() {
  const { state, t, isOnline } = useApp();
  const [image, setImage] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [compressing, setCompressing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError(null);
    setCompressing(true);
    setResult(null);
    try {
      const { dataUrl } = await compressImage(file);
      setImage(dataUrl);
    } catch {
      setError(t("correct.error"));
    } finally {
      setCompressing(false);
    }
  }

  async function analyze() {
    if (!image) return;
    if (!isOnline) {
      setError(t("correct.offline"));
      return;
    }
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/correct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image,
          note,
          lang: state.lang,
          profile: state.profile,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          data.error === "unconfigured" ? t("correct.setup") : t("correct.error")
        );
        return;
      }
      setResult(data.text as string);
    } catch {
      setError(t("correct.error"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fade-up space-y-4">
      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <ScanLine className="h-5 w-5 text-orange" /> {t("correct.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("correct.sub")}</p>
      </header>

      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {!image ? (
        <div className="card p-4">
          <div className="grid place-items-center rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-4 py-10 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white dark:bg-slate-800 text-orange shadow-card">
              <Camera className="h-6 w-6" />
            </span>
            <p className="mt-3 text-sm font-bold text-navy dark:text-slate-100">{t("correct.hint")}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button
                onClick={() => cameraRef.current?.click()}
                className="btn-primary"
              >
                <Camera className="h-4 w-4" /> {t("correct.camera")}
              </button>
              <button
                onClick={() => galleryRef.current?.click()}
                className="btn-ghost"
              >
                <ImagePlus className="h-4 w-4" /> {t("correct.upload")}
              </button>
            </div>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[10.5px] text-slate-400 dark:text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5" /> {t("correct.privacy")}
          </p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="relative bg-slate-900/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt="Exercice photographié"
              className="mx-auto max-h-72 w-full object-contain"
            />
            {compressing && (
              <div className="absolute inset-0 grid place-items-center bg-white/70 dark:bg-slate-800/70">
                <Loader2 className="h-6 w-6 animate-spin text-orange" />
              </div>
            )}
          </div>
          <div className="space-y-3 p-4">
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t("correct.notePh")}
              maxLength={300}
              className="input"
            />
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setImage(null);
                  setResult(null);
                  setError(null);
                }}
                className="btn-ghost px-3"
              >
                <RefreshCw className="h-4 w-4" /> {t("correct.retake")}
              </button>
              <button
                onClick={analyze}
                disabled={busy}
                className="btn-primary flex-1"
              >
                {busy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />{" "}
                    {t("correct.analyzing")}
                  </>
                ) : (
                  <>
                    <ScanLine className="h-4 w-4" /> {t("correct.analyze")}
                  </>
                )}
              </button>
            </div>
            <p className="text-center text-[10px] text-slate-400 dark:text-slate-500">
              {t("correct.note")}
            </p>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-950/40 px-3.5 py-2.5 text-[12px] leading-snug text-amber-900 dark:text-amber-200">
          {error}
        </div>
      )}

      {result && (
        <article className="card fade-up p-4">
          <p className="mb-2 text-[11px] font-black uppercase tracking-wide text-orange">
            9rayti · 9ray AI
          </p>
          <MathText>{result}</MathText>
        </article>
      )}
    </div>
  );
}
