"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, GraduationCap, Home, Plus, Share, X } from "lucide-react";
import { useApp } from "@/lib/store";
import type { Lang } from "@/lib/types";

const DISMISS_KEY = "9rayti:iosInstallDismissed";
const OPEN_EVENT = "9rayti:open-ios-install";

type Step = { pre: string; strong: string; post: string };

type Copy = {
  title: string;
  subtitle: string;
  step: (n: number) => string;
  steps: [Step, Step, Step];
  tip: string;
  got: string;
  close: string;
};

const COPY: Record<Lang, Copy> = {
  fr: {
    title: "Installer l'application 9rayti",
    subtitle: "iPhone / iPad (Safari)",
    step: (n) => `Étape ${n}`,
    steps: [
      { pre: "Dans Safari, touche ", strong: "Partager", post: " (icône ↑)." },
      { pre: "Fais défiler et choisis ", strong: "Sur l'écran d'accueil", post: "." },
      { pre: "Renomme en « 9rayti » si besoin, puis touche ", strong: "Ajouter", post: "." },
    ],
    tip: "Astuce : sur iPhone, l'installation ne marche que via Safari.",
    got: "Compris",
    close: "Fermer",
  },
  ar: {
    title: "ثبّت تطبيق 9rayti",
    subtitle: "iPhone / iPad (Safari)",
    step: (n) => `الخطوة ${n}`,
    steps: [
      { pre: "في Safari، اضغط على ", strong: "مشاركة", post: " (أيقونة ↑)." },
      { pre: "مرّر للأسفل واختر ", strong: "إضافة إلى الشاشة الرئيسية", post: "." },
      { pre: "غيّر الاسم إلى \"9rayti\" عند الحاجة، ثم اضغط ", strong: "إضافة", post: "." },
    ],
    tip: "نصيحة: على iPhone، التثبيت يعمل فقط عبر Safari.",
    got: "فهمت",
    close: "إغلاق",
  },
};

/** English strings kept as the reference version of the modal. */
const EN: Copy = {
  title: "Install the app 9rayti",
  subtitle: "iPhone / iPad (Safari)",
  step: (n) => `Step ${n}`,
  steps: [
    { pre: "In Safari, tap ", strong: "Share", post: " (icon ↑)." },
    { pre: "Scroll down and choose ", strong: "Add to Home Screen", post: "." },
    { pre: "Rename to \"9rayti\" if needed, then tap ", strong: "Add", post: "." },
  ],
  tip: "Tip: On iPhone, installation only works via Safari.",
  got: "Got it",
  close: "Close",
};

export function openIOSInstallPrompt() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function isIOSSafari() {
  if (typeof window === "undefined") return false;
  const ua = window.navigator.userAgent;
  const iOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (window.navigator.platform === "MacIntel" &&
      window.navigator.maxTouchPoints > 1);
  const safari =
    /Safari/.test(ua) &&
    !/CriOS|FxiOS|EdgiOS|OPiOS|Chrome|Android|Firefox/.test(ua);
  const standalone =
    (window.navigator as Navigator & { standalone?: boolean }).standalone ===
      true || window.matchMedia("(display-mode: standalone)").matches;
  return iOS && safari && !standalone;
}

function wasDismissed() {
  try {
    return localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export default function IOSInstallPrompt() {
  const { state } = useApp();
  const [open, setOpen] = useState(false);

  // Auto-open once for iOS Safari users who have not dismissed it yet.
  useEffect(() => {
    if (!isIOSSafari() || wasDismissed()) return;
    const timer = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  // The More page trigger reopens the modal at any time.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  // Do not let the page scroll behind the dimmed backdrop.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (!open) return null;

  const copy = COPY[state.lang] ?? EN;
  const icons = [Share, Home, CheckCircle2];

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* storage blocked */
    }
    setOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      onClick={dismiss}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={copy.title}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92dvh] w-full max-w-sm overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl dark:bg-slate-800"
      >
        {/* Header */}
        <div className="mb-4 flex items-start gap-3">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-orange shadow-[0_6px_16px_rgba(249,115,22,0.3)]">
            <GraduationCap className="h-7 w-7 text-white" />
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <h2 className="text-lg font-extrabold leading-tight text-navy dark:text-slate-100">
              {copy.title}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              {copy.subtitle}
            </p>
          </div>
          <button
            onClick={dismiss}
            aria-label={copy.close}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {copy.steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl bg-orange-50/70 p-3 dark:bg-orange-950/30"
              >
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-orange-200 bg-white text-orange dark:border-orange-800 dark:bg-slate-800">
                  <Icon className="h-6 w-6" />
                  {i === 1 && (
                    <Plus className="absolute bottom-2 end-2 h-3 w-3" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-navy dark:text-slate-100">
                    {copy.step(i + 1)}
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-slate-600 dark:text-slate-300">
                    {step.pre}
                    <strong className="font-extrabold text-navy dark:text-slate-100">
                      {step.strong}
                    </strong>
                    {step.post}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          {copy.tip}
        </p>
        <button
          onClick={dismiss}
          className="mt-3 w-full rounded-full bg-orange py-3.5 text-sm font-extrabold text-white shadow-[0_6px_16px_rgba(249,115,22,0.35)] transition active:scale-[0.98]"
        >
          {copy.got}
        </button>
      </div>
    </div>
  );
}
