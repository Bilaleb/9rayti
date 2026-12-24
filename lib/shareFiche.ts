export type ShareResult = "shared" | "downloaded" | "error";

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [text];
}

/**
 * Draw a branded 9raya+ "fiche" card and share it (or download it as a PNG
 * when the browser cannot share files). Returns the outcome.
 */
export async function shareFicheCard(opts: {
  title: string;
  rules: string[];
  rtl: boolean;
  brand?: string;
  footer?: string;
  subtitle?: string;
}): Promise<ShareResult> {
  if (typeof document === "undefined") return "error";
  const rtl = opts.rtl;
  const font = rtl
    ? "'Tahoma', 'Segoe UI', sans-serif"
    : "system-ui, -apple-system, sans-serif";

  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "error";

  ctx.direction = rtl ? "rtl" : "ltr";
  ctx.textAlign = rtl ? "right" : "left";

  // Background
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Header band
  ctx.fillStyle = "#F97316";
  ctx.fillRect(0, 0, canvas.width, 240);

  // Brand
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `bold 72px ${font}`;
  const pad = 64;
  const brandX = rtl ? canvas.width - pad : pad;
  ctx.fillText(opts.brand ?? "9raya+", brandX, 110);

  ctx.font = `500 34px ${font}`;
  const defaultSubtitle = rtl ? "ملخص الباك" : "Ma fiche Bac";
  ctx.fillText(opts.subtitle ?? defaultSubtitle, brandX, 160);

  // Title
  ctx.fillStyle = "#1E293B";
  ctx.font = `bold 52px ${font}`;
  const titleX = brandX;
  const titleLines = wrapLines(ctx, opts.title, canvas.width - pad * 2);
  let y = 320;
  for (const line of titleLines) {
    ctx.fillText(line, titleX, y);
    y += 64;
  }

  // Divider
  ctx.fillStyle = "#F97316";
  ctx.fillRect(pad, y + 8, canvas.width - pad * 2, 6);
  y += 40;

  // Rules
  ctx.font = `400 34px ${font}`;
  ctx.fillStyle = "#334155";
  const bullet = rtl ? "•" : "•";
  for (const rule of opts.rules.slice(0, 8)) {
    const lines = wrapLines(ctx, `${bullet}  ${rule}`, canvas.width - pad * 2 - 20);
    for (const line of lines) {
      ctx.fillText(line, titleX, y);
      y += 46;
    }
    y += 6;
    if (y > canvas.height - 160) break;
  }

  // Footer band
  ctx.fillStyle = "#F1F5F9";
  ctx.fillRect(0, canvas.height - 110, canvas.width, 110);
  ctx.fillStyle = "#64748B";
  ctx.font = `600 30px ${font}`;
  ctx.textAlign = "center";
  ctx.fillText(opts.footer ?? "9raya+ · 9ray AI", canvas.width / 2, canvas.height - 46);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png")
  );
  if (!blob) return "error";

  const file = new File([blob], "9rayaplus-fiche.png", { type: "image/png" });
  if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: opts.title, text: "9raya+" });
      return "shared";
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return "downloaded";
      return "error";
    }
  }

  // Fallback: download the PNG.
  try {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "9rayaplus-fiche.png";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    return "downloaded";
  } catch {
    return "error";
  }
}
