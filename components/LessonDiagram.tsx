"use client";

import { useEffect, useId, useState } from "react";
import { ChevronDown, GitBranch, RotateCcw } from "lucide-react";
import { useApp } from "@/lib/store";
import type { LessonDiagram as Diagram } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function LessonDiagram({ diagram }: { diagram: Diagram }) {
  const { state, t } = useApp();
  const [open, setOpen] = useState(true);
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);
  const [dark, setDark] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const reactId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const lang = state.lang;
  const code = lang === "ar" ? diagram.codeAr ?? diagram.code : diagram.code;

  // Cache the Mermaid chunk while online so the schema keeps working offline.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      import("mermaid").catch(() => {});
    }, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const update = () => setDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setFailed(false);
    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: dark ? "dark" : "default",
          fontFamily:
            lang === "ar"
              ? '"Segoe UI", "Noto Naskh Arabic", serif'
              : '"Segoe UI", system-ui, sans-serif',
        });
        const id = `mmd-${reactId}-${lang}-${dark ? "d" : "l"}-${attempt}-${Date.now()}`;
        const rendered = await mermaid.render(id, code);
        if (!cancelled) setSvg(rendered.svg);
      } catch {
        if (!cancelled) {
          setSvg("");
          setFailed(true);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, code, dark, lang, reactId, attempt]);

  return (
    <section className="card overflow-hidden">
      <button
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-start"
      >
        <span className="flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
          <GitBranch className="h-4 w-4 text-orange" />
          {t("lessons.diagramTitle")}
          <span className="hidden text-[10px] font-semibold text-slate-400 sm:inline">
            · {lang === "ar" ? diagram.title.ar : diagram.title.fr}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-slate-400 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div className="px-2 pb-3">
          {failed ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-[11px] text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <p>{t("lessons.diagramUnavailable")}</p>
              <button
                onClick={() => setAttempt((value) => value + 1)}
                className="mt-1.5 inline-flex items-center gap-1 font-bold text-orange-dark"
              >
                <RotateCcw className="h-3 w-3" /> {t("lessons.retry")}
              </button>
            </div>
          ) : svg ? (
            <div
              dir={lang === "ar" ? "rtl" : "ltr"}
              className="mermaid-box overflow-x-auto rounded-xl bg-slate-50 p-2 dark:bg-slate-900"
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          ) : (
            <div className="h-36 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
          )}
        </div>
      )}
    </section>
  );
}
