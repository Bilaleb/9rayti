import { useEffect, useState } from "react";
import type { Lang } from "@/lib/types";
import { translate } from "@/lib/i18n";

const STATE_KEY = "9rayti:state:v1";

function readStoredLang(): Lang {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { lang?: unknown };
      if (parsed.lang === "ar" || parsed.lang === "fr") return parsed.lang;
    }
    return localStorage.getItem("lang") === "ar" ? "ar" : "fr";
  } catch {
    return "fr";
  }
}

/** Language + translator for Pages Router screens (reads the app store lang). */
export function useLegacyI18n(): { lang: Lang; t: (key: string) => string } {
  const [lang, setLang] = useState<Lang>("fr");

  useEffect(() => {
    const sync = () => setLang(readStoredLang());
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  return { lang, t: (key: string) => translate(lang, key) };
}
