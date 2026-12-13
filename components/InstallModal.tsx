"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Download,
  GraduationCap,
  Home,
  MoreVertical,
  Plus,
  Share,
  X,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { INSTALL_VALUE_EVENT } from "@/lib/installTrigger";
import type { Lang } from "@/lib/types";

const DISMISS_KEY = "9rayti:installDismissed";
const LEGACY_DISMISS_KEY = "9rayti:iosInstallDismissed";
const OPEN_EVENT = "9rayti:open-install";
const PROMPT_READY_EVENT = "9rayti:install-prompt-ready";

type Platform = "ios" | "android";
type Segment = { text: string; strong?: boolean };
type Step = Segment[];

type Copy = {
  title: string;
  subtitle: Record<Platform, string>;
  tabs: Record<Platform, string>;
  step: (n: number) => string;
  steps: Record<Platform, [Step, Step, Step]>;
  tip: Record<Platform, string>;
  got: string;
  install: string;
  close: string;
};

/** English is the reference version of the modal. */
const EN: Copy = {
  title: "Install the app 9rayti",
  subtitle: {
    ios: "iPhone / iPad (Safari)",
    android: "Android (Chrome)",
  },
  tabs: { ios: "iPhone / iPad", android: "Android" },
  step: (n) => `Step ${n}`,
  steps: {
    ios: [
      [
        { text: "In Safari, tap " },
        { text: "Share", strong: true },
        { text: " (icon ↑)." },
      ],
      [
        { text: "Scroll down and choose " },
        { text: "Add to Home Screen", strong: true },
        { text: "." },
      ],
      [
        { text: 'Rename to "9rayti" if needed, then tap ' },
        { text: "Add", strong: true },
        { text: "." },
      ],
    ],
    android: [
      [
        { text: "In Chrome, tap the " },
        { text: "Menu", strong: true },
        { text: " icon (⋮) at the top right." },
      ],
      [
        { text: "Tap " },
        { text: "Add to Home screen", strong: true },
        { text: " or " },
        { text: "Install app", strong: true },
        { text: "." },
      ],
      [
        { text: "Confirm by tapping " },
        { text: "Install", strong: true },
        { text: " or " },
        { text: "Add", strong: true },
        { text: "." },
      ],
    ],
  },
  tip: {
    ios: "Tip: On iPhone, installation only works via Safari.",
    android: "Tip: On Android, installation works best via Chrome.",
  },
  got: "Got it",
  install: "Install Now",
  close: "Close",
};

const FR: Copy = {
  title: "Installer l'application 9rayti",
  subtitle: {
    ios: "iPhone / iPad (Safari)",
    android: "Android (Chrome)",
  },
  tabs: { ios: "iPhone / iPad", android: "Android" },
  step: (n) => `Étape ${n}`,
  steps: {
    ios: [
      [
        { text: "Dans Safari, touche " },
        { text: "Partager", strong: true },
        { text: " (icône ↑)." },
      ],
      [
        { text: "Fais défiler et choisis " },
        { text: "Sur l'écran d'accueil", strong: true },
        { text: "." },
      ],
      [
        { text: "Renomme en « 9rayti » si besoin, puis touche " },
        { text: "Ajouter", strong: true },
        { text: "." },
      ],
    ],
    android: [
      [
        { text: "Dans Chrome, touche l'icône " },
        { text: "Menu", strong: true },
        { text: " (⋮) en haut à droite." },
      ],
      [
        { text: "Touche " },
        { text: "Ajouter à l'écran d'accueil", strong: true },
        { text: " ou " },
        { text: "Installer l'application", strong: true },
        { text: "." },
      ],
      [
        { text: "Confirme en touchant " },
        { text: "Installer", strong: true },
        { text: " ou " },
        { text: "Ajouter", strong: true },
        { text: "." },
      ],
    ],
  },
  tip: {
    ios: "Astuce : sur iPhone, l'installation ne marche que via Safari.",
    android: "Astuce : sur Android, l'installation marche mieux avec Chrome.",
  },
  got: "Compris",
  install: "Installer maintenant",
  close: "Fermer",
};

const AR: Copy = {
  title: "ثبّت تطبيق 9rayti",
  subtitle: {
    ios: "iPhone / iPad (Safari)",
    android: "Android (Chrome)",
  },
  tabs: { ios: "iPhone / iPad", android: "Android" },
  step: (n) => `الخطوة ${n}`,
  steps: {
    ios: [
      [
        { text: "في Safari، اضغط على " },
        { text: "مشاركة", strong: true },
        { text: " (أيقونة ↑)." },
      ],
      [
        { text: "مرّر للأسفل واختر " },
        { text: "إضافة إلى الشاشة الرئيسية", strong: true },
        { text: "." },
      ],
      [
        { text: 'غيّر الاسم إلى "9rayti" عند الحاجة، ثم اضغط ' },
        { text: "إضافة", strong: true },
        { text: "." },
      ],
    ],
    android: [
      [
        { text: "في Chrome، اضغط على أيقونة " },
        { text: "القائمة", strong: true },
        { text: " (⋮) أعلى اليمين." },
      ],
      [
        { text: "اضغط على " },
        { text: "إضافة إلى الشاشة الرئيسية", strong: true },
        { text: " أو " },
        { text: "تثبيت التطبيق", strong: true },
        { text: "." },
      ],
      [
        { text: "أكّد بالضغط على " },
        { text: "تثبيت", strong: true },
        { text: " أو " },
        { text: "إضافة", strong: true },
        { text: "." },
      ],
    ],
  },
  tip: {
    ios: "نصيحة: على iPhone، التثبيت يعمل فقط عبر Safari.",
    android: "نصيحة: على Android، التثبيت يعمل بشكل أفضل عبر Chrome.",
  },
  got: "فهمت",
  install: "ثبّت الآن",
  close: "إغلاق",
};

const COPY: Record<Lang, Copy> = { fr: FR, ar: AR };

// The browser can fire this before React mounts, so capture it at module load.
type BipEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let deferredPrompt: BipEvent | null = null;
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event as BipEvent;
    window.dispatchEvent(new Event(PROMPT_READY_EVENT));
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* storage blocked */
    }
  });
}

export function openInstallModal() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function isStandalone() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone ===
      true
  );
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
  return iOS && safari;
}

function isAndroidChrome() {
  if (typeof window === "undefined") return false;
  const ua = window.navigator.userAgent;
  return (
    /Android/.test(ua) &&
    /Chrome/.test(ua) &&
    !/EdgA|OPR|SamsungBrowser|Firefox/.test(ua)
  );
}

function wasDismissed() {
  try {
    return (
      localStorage.getItem(DISMISS_KEY) === "1" ||
      localStorage.getItem(LEGACY_DISMISS_KEY) === "1"
    );
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(DISMISS_KEY, "1");
  } catch {
    /* storage blocked */
  }
}

export default function InstallModal() {
  const { state } = useApp();
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState<Platform>("ios");
  const [canInstall, setCanInstall] = useState(false);

  // Pick the right platform tab from the device.
  useEffect(() => {
    if (isAndroidChrome()) setPlatform("android");
  }, []);

  // Open after the student has felt the app's value, not on first page load.
  useEffect(() => {
    const tryOpen = () => {
      if (isStandalone() || wasDismissed()) return;
      const ios = isIOSSafari();
      const android = isAndroidChrome();
      if (!ios && !android) return;
      if (android) setPlatform("android");
      setOpen(true);
    };
    window.addEventListener(INSTALL_VALUE_EVENT, tryOpen);
    return () => window.removeEventListener(INSTALL_VALUE_EVENT, tryOpen);
  }, []);

  // The More page button reopens the modal at any time.
  useEffect(() => {
    const onOpen = () => {
      if (isAndroidChrome()) setPlatform("android");
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  // A late beforeinstallprompt enables the one-tap install button.
  useEffect(() => {
    if (deferredPrompt) setCanInstall(true);
    const onReady = () => setCanInstall(true);
    window.addEventListener(PROMPT_READY_EVENT, onReady);
    return () => window.removeEventListener(PROMPT_READY_EVENT, onReady);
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
  const steps = copy.steps[platform];
  const icons = [platform === "ios" ? Share : MoreVertical, Download, CheckCircle2];
  const showInstallButton = platform === "android" && canInstall;

  const dismiss = () => {
    rememberDismissal();
    setOpen(false);
  };

  const handlePrimary = async () => {
    if (!showInstallButton || !deferredPrompt) {
      dismiss();
      return;
    }
    const prompt = deferredPrompt;
    deferredPrompt = null;
    setCanInstall(false);
    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch {
      /* the browser refused the prompt: keep the manual steps */
    }
    dismiss();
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
        <div className="mb-3 flex items-start gap-3">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-orange shadow-[0_6px_16px_rgba(249,115,22,0.3)]">
            <GraduationCap className="h-7 w-7 text-white" />
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <h2 className="text-lg font-extrabold leading-tight text-navy dark:text-slate-100">
              {copy.title}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
              {copy.subtitle[platform]}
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

        {/* Platform tabs */}
        <div className="mb-4 flex rounded-full bg-slate-100 p-1 dark:bg-slate-700/60">
          {(["ios", "android"] as Platform[]).map((p) => (
            <button
              key={p}
              onClick={() => setPlatform(p)}
              aria-pressed={platform === p}
              className={`flex-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                platform === p
                  ? "bg-white text-navy shadow-sm dark:bg-slate-800 dark:text-slate-100"
                  : "text-slate-500 dark:text-slate-300"
              }`}
            >
              {copy.tabs[p]}
            </button>
          ))}
        </div>

        {/* Steps */}
        <div className="space-y-3">
          {steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="flex items-center gap-3 rounded-2xl bg-orange-50/70 p-3 dark:bg-orange-950/30"
              >
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-orange-200 bg-white text-orange dark:border-orange-800 dark:bg-slate-800">
                  <Icon className="h-6 w-6" />
                  {platform === "ios" && i === 1 && (
                    <Plus className="absolute bottom-2 end-2 h-3 w-3" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-navy dark:text-slate-100">
                    {copy.step(i + 1)}
                  </p>
                  <p className="mt-0.5 text-sm leading-snug text-slate-600 dark:text-slate-300">
                    {step.map((seg, j) =>
                      seg.strong ? (
                        <strong
                          key={j}
                          className="font-extrabold text-navy dark:text-slate-100"
                        >
                          {seg.text}
                        </strong>
                      ) : (
                        <span key={j}>{seg.text}</span>
                      )
                    )}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          {copy.tip[platform]}
        </p>
        <button
          onClick={handlePrimary}
          className="mt-3 w-full rounded-full bg-orange py-3.5 text-sm font-extrabold text-white shadow-[0_6px_16px_rgba(249,115,22,0.35)] transition active:scale-[0.98]"
        >
          {showInstallButton ? copy.install : copy.got}
        </button>
      </div>
    </div>
  );
}
