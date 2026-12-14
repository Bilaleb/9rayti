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
