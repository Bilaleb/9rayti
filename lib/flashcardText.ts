export type TextDir = "ltr" | "rtl";
export type TextLang = "ar" | "fr" | "en";

/**
 * Pick a text direction from the card content, never from the app UI language.
 * Scientific formulas are wrapped separately in dir="ltr" by the renderer.
 */
export function getTextDir(text: string, lang?: TextLang): TextDir {
  if (lang === "ar") return "rtl";
  if (lang === "fr" || lang === "en") return "ltr";
  const value = text || "";
  const arabic = (value.match(/[\u0600-\u06FF]/g) || []).length;
  const latin = (value.match(/[A-Za-z]/g) || []).length;
  return arabic > 0 && arabic >= latin ? "rtl" : "ltr";
}

export function textAlignClass(dir: TextDir): string {
  return dir === "rtl" ? "text-right" : "text-left";
}
