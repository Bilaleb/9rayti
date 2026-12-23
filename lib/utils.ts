export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Replace {name} placeholders in a translated string. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    vars[key] !== undefined ? String(vars[key]) : match
  );
}

function nextAnnualDate(month: number, day: number): Date {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const exam = new Date(now.getFullYear(), month, day);
  return exam < today ? new Date(now.getFullYear() + 1, month, day) : exam;
}

/** Next regional exam session: late May. */
export function regionalBacDate(): Date {
  return nextAnnualDate(4, 28);
}

/** Next national exam session: early June (3 June 2027). */
export function nationalBacDate(): Date {
  return nextAnnualDate(5, 3);
}

/** Backward-compatible alias for the national exam date. */
export function bacDate(): Date {
  return nationalBacDate();
}

export function daysUntil(date: Date): number {
  const diff = date.getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86_400_000));
}

export function localDayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function todayLabel(): string {
  return new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

/** Resize + compress an image file in the browser before upload. */
export async function compressImage(
  file: File,
  maxSize = 1280,
  quality = 0.78
): Promise<{ dataUrl: string; mime: string }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas indisponible");
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();

  const dataUrl = canvas.toDataURL("image/jpeg", quality);
  return { dataUrl, mime: "image/jpeg" };
}

export function dataUrlParts(dataUrl: string): { mime: string; data: string } {
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
  if (!match) return { mime: "image/jpeg", data: dataUrl };
  return { mime: match[1], data: match[2] };
}
