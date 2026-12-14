export const REPORT_TO = "bilalelaouab16@gmail.com";
const QUEUE_KEY = "9rayti:report-queue:v1";

export const REPORT_CATEGORIES = [
  "bug",
  "missing",
  "content",
  "suggestion",
  "other",
] as const;

export type ReportCategory = (typeof REPORT_CATEGORIES)[number];

export type ReportScreenshot = {
  name: string;
  type: string;
  data: string;
};

export type ReportPayload = {
  category: ReportCategory;
  subject?: string;
  message: string;
  name?: string;
  email?: string;
  page?: string;
  title?: string;
  url?: string;
  screenshot?: ReportScreenshot;
  metadata?: Record<string, string>;
};

export type QueuedReport = {
  id: string;
  createdAt: string;
  payload: ReportPayload;
};

export function isReportCategory(value: unknown): value is ReportCategory {
  return (
    typeof value === "string" &&
    (REPORT_CATEGORIES as readonly string[]).includes(value)
  );
}

export function readReportQueue(): QueuedReport[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeReportQueue(items: QueuedReport[]) {
  try {
    localStorage.setItem(QUEUE_KEY, JSON.stringify(items.slice(0, 20)));
  } catch {
    /* storage full or blocked */
  }
}

export function queueReport(payload: ReportPayload): QueuedReport {
  const item: QueuedReport = {
    id: `r-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
    payload,
  };
  writeReportQueue([item, ...readReportQueue()]);
  return item;
}

export function removeQueuedReport(id: string) {
  writeReportQueue(readReportQueue().filter((item) => item.id !== id));
}

export function reportMetadata(payload: ReportPayload): string {
  const rows = [
    `Catégorie / التصنيف: ${payload.category}`,
    payload.subject ? `Matière / المادة: ${payload.subject}` : "",
    payload.page ? `Page: ${payload.page}` : "",
    payload.title ? `Titre / العنوان: ${payload.title}` : "",
    payload.url ? `URL: ${payload.url}` : "",
    payload.name ? `Nom / الاسم: ${payload.name}` : "",
    payload.email ? `Email: ${payload.email}` : "",
    ...Object.entries(payload.metadata ?? {}).map(([key, value]) => `${key}: ${value}`),
  ];
  return rows.filter(Boolean).join("\n");
}

export function reportHref(args: {
  from: string;
  title?: string;
  subject?: string;
  url?: string;
}): string {
  const params = new URLSearchParams();
  params.set("from", args.from);
  if (args.title) params.set("title", args.title.slice(0, 180));
  if (args.subject) params.set("subject", args.subject);
  if (args.url) params.set("url", args.url);
  return `/report?${params.toString()}`;
}

export function reportSubject(payload: ReportPayload): string {
  return `[9rayti report] ${payload.category}${payload.subject ? ` · ${payload.subject}` : ""}`;
}

export function buildReportMailto(payload: ReportPayload): string {
  const subject = `[9rayti] ${payload.category}${payload.subject ? ` · ${payload.subject}` : ""}`;
  const body = [
    payload.message,
    "",
    "---",
    reportMetadata(payload),
  ]
    .join("\n")
    .slice(0, 1800);
  return `mailto:${REPORT_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Public Web3Forms key. The free plan only accepts submissions sent from the
 * browser, so the report form posts to Web3Forms directly when this is set.
 */
export function web3FormsKey(): string {
  return (process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "").trim();
}

function dataUrlToBlob(dataUrl: string): Blob | null {
  const match = /^data:([^;,]+)?(;base64)?,(.*)$/s.exec(dataUrl);
  if (!match) return null;
  try {
    const type = match[1] || "image/jpeg";
    const raw = match[2] ? atob(match[3]) : decodeURIComponent(match[3]);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    return new Blob([bytes], { type });
  } catch {
    return null;
  }
}

/**
 * Send a report straight from the browser to Web3Forms. Returns false when the
 * key is missing, the browser is offline or Web3Forms rejects the request, so
 * the caller can fall back to the server route or the mail app.
 */
export async function sendReportDirect(
  payload: ReportPayload,
  key: string = web3FormsKey()
): Promise<boolean> {
  if (!key || typeof window === "undefined") return false;

  const form = new FormData();
  form.append("access_key", key);
  form.append("subject", reportSubject(payload));
  form.append("from_name", payload.name || "9rayti");
  if (payload.email) form.append("email", payload.email);
  form.append(
    "message",
    [
      payload.message,
      "",
      "---",
      reportMetadata(payload),
      payload.screenshot ? `Capture: ${payload.screenshot.name}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );
  form.append("botcheck", "");

  const blob = payload.screenshot ? dataUrlToBlob(payload.screenshot.data) : null;

  try {
    // Screenshots are a Web3Forms Pro feature. Send the file first, and keep
    // the report itself if the free plan rejects it.
    if (blob) {
      const withFile = new FormData();
      for (const [name, value] of form.entries()) withFile.append(name, value);
      withFile.append("attachment", blob, payload.screenshot?.name || "capture.jpg");
      const first = await postReport(withFile);
      if (first) return true;
    }
    return await postReport(form);
  } catch {
    return false;
  }
}

async function postReport(form: FormData): Promise<boolean> {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: form,
  });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return res.ok && data.success === true;
}

/**
 * Send every report saved while the device was offline. Returns the number
 * of reports accepted by the API. Stops at the first provider fallback so the
 * reports stay in the queue until an email key is configured.
 */
export async function flushReportQueue(): Promise<number> {
  if (typeof window === "undefined") return 0;
  if (!navigator.onLine) return 0;
  const queue = readReportQueue();
  if (queue.length === 0) return 0;

  let sent = 0;
  for (const item of queue) {
    try {
      if (await sendReportDirect(item.payload)) {
        removeQueuedReport(item.id);
        sent++;
        continue;
      }
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item.payload),
      });
      const data = (await res.json()) as { ok?: boolean; fallback?: boolean };
      if (res.ok && data.ok) {
        removeQueuedReport(item.id);
        sent++;
      } else if (data.fallback) {
        break;
      }
    } catch {
      break;
    }
  }
  return sent;
}
