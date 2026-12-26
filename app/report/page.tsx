"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Flag,
  ImagePlus,
  Loader2,
  Mail,
  Send,
  Trash2,
  WifiOff,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { SUBJECTS, contentLangFor, pickFor } from "@/lib/content";
import { TRACKS, translate } from "@/lib/i18n";
import { getSupabase } from "@/lib/supabase";
import { compressImage } from "@/lib/utils";
import {
  REPORT_CATEGORIES,
  buildReportMailto,
  flushReportQueue,
  queueReport,
  readReportQueue,
  sendReportDirect,
  type ReportCategory,
  type ReportPayload,
  type ReportScreenshot,
} from "@/lib/report";
import type { Lang, SubjectId } from "@/lib/types";

type FormLang = Lang | "en";
type Status = "idle" | "sending" | "sent" | "queued" | "fallback" | "error";

const EN: Record<string, string> = {
  "report.title": "Report a problem",
  "report.sub": "A bug, a missing lesson or a content error? Write to us.",
  "report.category": "Category",
  "report.cat.bug": "Bug / Technical problem",
  "report.cat.missing": "Missing lesson or chapter",
  "report.cat.content": "Content or translation error",
  "report.cat.suggestion": "Suggestion / Feature request",
  "report.cat.other": "Other",
  "report.subject": "Subject / topic",
  "report.subjectOptional": "Subject / topic (optional)",
  "report.message": "Describe the problem",
  "report.messagePlaceholder": "Explain what is wrong, where, and what you expected…",
  "report.screenshot": "Screenshot (optional)",
  "report.chooseImage": "Add a screenshot",
  "report.removeImage": "Remove screenshot",
  "report.name": "Your name (optional)",
  "report.email": "Your email (optional)",
  "report.contactHint": "Leave an email if you want a reply.",
  "report.send": "Send report",
  "report.sending": "Sending…",
  "report.sent": "Thank you! Your report was sent.",
  "report.queued": "No internet. Your report is saved and will be sent when the connection returns.",
  "report.queuedShort": "Report saved offline",
  "report.error": "Could not send. Try again or use your email app.",
  "report.fallback": "Direct email is not configured yet. Open your email app: the message is ready.",
  "report.openMail": "Open my email app",
  "report.context": "Automatically attached context",
  "report.back": "Back",
  "report.lessonLink": "Report an error",
  "report.quizLink": "Report an error in this quiz",
  "report.vaultLink": "Report an error in this card",
  "report.privacy": "The report goes directly to the 9raya+ team. Nothing is published.",
  "report.required": "Write at least one sentence about the problem.",
  "report.autoSubject": "Detected subject",
};

function ReportForm() {
  const { state } = useApp();
  const searchParams = useSearchParams();
  const [formLang, setFormLang] = useState<FormLang>(state.lang);
  const [category, setCategory] = useState<ReportCategory>("bug");
  const [subject, setSubject] = useState<SubjectId | "">(
    (searchParams?.get("subject") as SubjectId) || ""
  );
  const [message, setMessage] = useState("");
  const [name, setName] = useState(state.profile?.name ?? "");
  const [email, setEmail] = useState("");
  const [screenshot, setScreenshot] = useState<ReportScreenshot | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [mailto, setMailto] = useState("");
  const [queueCount, setQueueCount] = useState(0);
  const [url, setUrl] = useState("");
  const [sourceTitle, setSourceTitle] = useState(searchParams?.get("title") ?? "");
  const [pwa, setPwa] = useState(false);

  const from = searchParams?.get("from") ?? "more";

  const c = (key: string) =>
    formLang === "en" ? EN[key] ?? translate("fr", key) : translate(formLang, key);

  useEffect(() => {
    setUrl(searchParams?.get("url") || window.location.href);
    setPwa(
      window.matchMedia("(display-mode: standalone)").matches ||
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
    );
    setQueueCount(readReportQueue().length);
    const client = getSupabase();
    if (client) {
      void client.auth.getSession().then(({ data }) => {
        const user = data.session?.user;
        if (!user) return;
        setEmail((current) => current || user.email || "");
        setName(
          (current) =>
            current ||
            (typeof user.user_metadata?.username === "string"
              ? user.user_metadata.username
              : "")
        );
      });
    }
  }, [searchParams]);

  useEffect(() => {
    const flush = () => {
      void flushReportQueue().then(() => setQueueCount(readReportQueue().length));
    };
    flush();
    window.addEventListener("online", flush);
    return () => window.removeEventListener("online", flush);
  }, []);

  const track = TRACKS.find((item) => item.id === state.profile?.track);
  const metadata = useMemo(
    () => ({
      "Filière / الشعبة": state.profile
        ? `${state.profile.track} · ${state.profile.level}${
            state.profile.bacLibre ? " · Bac Libre" : ""
          }`
        : "profil non créé",
      "Langue app / لغة التطبيق": state.lang,
      "Langue formulaire": formLang,
      "Page / الصفحة": from,
      "Titre / العنوان": sourceTitle || "—",
      "URL": url || "—",
      "PWA / standalone": pwa ? "oui" : "non",
      "Appareil / الجهاز":
        typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 240) : "—",
      "Écran": typeof window !== "undefined" ? `${window.innerWidth}×${window.innerHeight}` : "—",
    }),
    [state.profile, state.lang, formLang, from, sourceTitle, url, pwa]
  );

  async function onFile(file: File | undefined) {
    if (!file) return;
    setCompressing(true);
    setFormError(null);
    try {
      const { dataUrl } = await compressImage(file);
      setScreenshot({ name: file.name || "capture.jpg", type: "image/jpeg", data: dataUrl });
    } catch {
      setFormError(c("report.error"));
    } finally {
      setCompressing(false);
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (message.trim().length < 5) {
      setFormError(c("report.required"));
      return;
    }
    setFormError(null);
    const payload: ReportPayload = {
      category,
      subject: subject || undefined,
      message: message.trim(),
      name: name.trim() || undefined,
      email: email.trim() || undefined,
      page: from,
      title: sourceTitle || undefined,
      url,
      screenshot: screenshot ?? undefined,
      metadata,
    };

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      queueReport(payload);
      setQueueCount(readReportQueue().length);
      setStatus("queued");
      return;
    }

    setStatus("sending");
    if (await sendReportDirect(payload)) {
      setStatus("sent");
      setMessage("");
      setScreenshot(null);
      setQueueCount(readReportQueue().length);
      return;
    }
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        fallback?: boolean;
        mailto?: string;
      };
      if (res.ok && data.ok) {
        setStatus("sent");
        setMessage("");
        setScreenshot(null);
        setQueueCount(readReportQueue().length);
      } else if (data.fallback) {
        setMailto(data.mailto || buildReportMailto(payload));
        setStatus("fallback");
      } else {
        setStatus("error");
      }
    } catch {
      queueReport(payload);
      setQueueCount(readReportQueue().length);
      setStatus("queued");
    }
  }

  return (
    <div className="fade-up space-y-4" dir={formLang === "ar" ? "rtl" : "ltr"}>
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/more"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {c("report.back")}
        </Link>
        <div className="flex rounded-full bg-slate-100 p-0.5 dark:bg-slate-800">
          {(["fr", "ar", "en"] as FormLang[]).map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setFormLang(lang)}
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                formLang === lang
                  ? "bg-orange text-white"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <header className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-orange text-white">
          <Flag className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
            {c("report.title")}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{c("report.sub")}</p>
        </div>
      </header>

      {queueCount > 0 && (
        <p className="flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          <WifiOff className="h-3.5 w-3.5 shrink-0" />
          {queueCount} · {c("report.queuedShort")}
        </p>
      )}

      <form onSubmit={submit} className="card space-y-3 p-4">
        <div>
          <p className="mb-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {c("report.category")}
          </p>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {REPORT_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-xl border px-3 py-2 text-start text-[11.5px] font-semibold transition ${
                  category === item
                    ? "border-orange bg-orange-soft text-orange-dark dark:bg-orange-950/40"
                    : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                {c(`report.cat.${item}`)}
              </button>
            ))}
          </div>
        </div>

        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
          {c("report.subjectOptional")}
          <select
            value={subject}
            onChange={(event) => setSubject(event.target.value as SubjectId | "")}
            className="input mt-1 w-full"
          >
            <option value="">—</option>
            {SUBJECTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.emoji} {pickFor(item.id, item.name, contentLangFor(state.lang, state.profile), state.profile?.track)}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
          {c("report.message")}
          <textarea
            required
            minLength={5}
            maxLength={4000}
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder={c("report.messagePlaceholder")}
            className="input mt-1 w-full resize-y"
          />
        </label>

        <div>
          <p className="mb-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {c("report.screenshot")}
          </p>
          {screenshot ? (
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 p-2 dark:border-slate-700">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={screenshot.data}
                alt={screenshot.name}
                className="h-14 w-14 rounded-lg object-cover"
              />
              <p className="min-w-0 flex-1 truncate text-[11px] text-slate-600 dark:text-slate-300">
                {screenshot.name}
              </p>
              <button
                type="button"
                onClick={() => setScreenshot(null)}
                aria-label={c("report.removeImage")}
                className="grid h-7 w-7 place-items-center rounded-full bg-rose-50 text-rose-500 dark:bg-rose-950/40"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 px-3 py-3 text-[11px] font-bold text-slate-500 dark:border-slate-600 dark:text-slate-400">
              {compressing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ImagePlus className="h-4 w-4 text-orange" />
              )}
              {c("report.chooseImage")}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={compressing}
                onChange={(event) => void onFile(event.target.files?.[0])}
              />
            </label>
          )}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {c("report.name")}
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={80}
              className="input mt-1 w-full"
              autoComplete="name"
            />
          </label>
          <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400">
            {c("report.email")}
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              maxLength={160}
              className="input mt-1 w-full"
              autoComplete="email"
            />
          </label>
        </div>
        <p className="text-[10.5px] text-slate-400 dark:text-slate-500">
          {c("report.contactHint")}
        </p>

        <details className="rounded-xl bg-slate-50 p-3 text-[10.5px] text-slate-500 dark:bg-slate-900 dark:text-slate-400">
          <summary className="cursor-pointer font-bold">{c("report.context")}</summary>
          <ul className="mt-1.5 space-y-0.5">
            {Object.entries(metadata).map(([key, value]) => (
              <li key={key} className="break-words">
                <strong>{key}:</strong> {value}
              </li>
            ))}
            {screenshot && (
              <li>
                <strong>Capture:</strong> {screenshot.name}
              </li>
            )}
          </ul>
        </details>

        {formError && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-[11px] text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
            {formError}
          </p>
        )}

        {status === "sent" && (
          <p className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {c("report.sent")}
          </p>
        )}
        {status === "queued" && (
          <p className="flex items-start gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            <WifiOff className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {c("report.queued")}
          </p>
        )}
        {status === "fallback" && (
          <div className="space-y-2 rounded-lg bg-amber-50 px-3 py-2 dark:bg-amber-950/40">
            <p className="text-[11px] text-amber-800 dark:text-amber-200">
              {c("report.fallback")}
            </p>
            <a href={mailto} className="btn-navy w-full text-xs">
              <Mail className="h-4 w-4" /> {c("report.openMail")}
            </a>
          </div>
        )}
        {status === "error" && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-[11px] text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
            {c("report.error")}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending" || compressing}
          className="btn-primary w-full disabled:opacity-60"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> {c("report.sending")}
            </>
          ) : (
            <>
              <Send className="h-4 w-4" /> {c("report.send")}
            </>
          )}
        </button>
        <p className="text-center text-[10px] leading-snug text-slate-400 dark:text-slate-500">
          {c("report.privacy")}
        </p>
      </form>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={null}>
      <ReportForm />
    </Suspense>
  );
}
