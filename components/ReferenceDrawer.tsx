"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  BookOpen,
  Languages,
  Search,
  Sigma,
  Table2,
  X,
} from "lucide-react";
import { useApp } from "@/lib/store";
import {
  CONSTANTS,
  DERIVATIVES,
  ELEMENTS,
  GLOSSARY,
  TRIG,
  categoryOf,
  positionOf,
  type ElementCategory,
} from "@/lib/reference";
import { cn } from "@/lib/utils";

type Tab = "table" | "constants" | "formulas" | "glossary";

const COLORS: Record<ElementCategory, string> = {
  alkali: "bg-rose-100 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300",
  alkaline: "bg-orange-100 text-orange-800 dark:bg-orange-950/50 dark:text-orange-300",
  transition: "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300",
  post: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
  metalloid: "bg-teal-100 text-teal-800 dark:bg-teal-950/50 dark:text-teal-300",
  nonmetal: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300",
  halogen: "bg-cyan-100 text-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-300",
  noble: "bg-violet-100 text-violet-800 dark:bg-violet-950/50 dark:text-violet-300",
  lanthanide: "bg-pink-100 text-pink-800 dark:bg-pink-950/50 dark:text-pink-300",
  actinide: "bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-950/50 dark:text-fuchsia-300",
};

const TABS: { id: Tab; icon: typeof Table2; key: string }[] = [
  { id: "table", icon: Table2, key: "ref.table" },
  { id: "constants", icon: Sigma, key: "ref.constants" },
  { id: "formulas", icon: BookOpen, key: "ref.formulas" },
  { id: "glossary", icon: Languages, key: "ref.glossary" },
];

export default function ReferenceDrawer() {
  const { state, t } = useApp();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("table");
  const [elementQuery, setElementQuery] = useState("");
  const [glossaryQuery, setGlossaryQuery] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const filteredElements = useMemo(() => {
    const q = elementQuery.trim().toLowerCase();
    if (!q) return ELEMENTS;
    return ELEMENTS.filter(
      (el) =>
        el.sym.toLowerCase().includes(q) ||
        el.fr.toLowerCase().includes(q) ||
        String(el.z) === q
    );
  }, [elementQuery]);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY;
    return GLOSSARY.filter(
      (item) =>
        item.fr.toLowerCase().includes(q) || item.ar.includes(glossaryQuery.trim())
    );
  }, [glossaryQuery]);

  const selectedElement =
    selected !== null ? ELEMENTS.find((el) => el.z === selected) : null;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label={t("ref.open")}
        className="fixed bottom-24 end-4 z-40 flex items-center gap-1.5 rounded-full bg-navy px-3 py-2.5 text-[11px] font-bold text-white shadow-lg shadow-navy/25 active:scale-95 md:bottom-6"
      >
        <Table2 className="h-4 w-4" />
        <span className="hidden sm:inline">{t("ref.open")}</span>
      </button>

      {open && mounted && createPortal(
        <div className="fixed inset-0 z-[60] flex justify-end">
          <button
            onClick={() => setOpen(false)}
            aria-label={t("ref.close")}
            className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px]"
          />
          <aside className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-700">
              <div>
                <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
                  {t("ref.title")}
                </h2>
                <p className="text-[10px] text-slate-400 dark:text-slate-500">
                  {t("ref.sub")}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label={t("ref.close")}
                className="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-slate-200 px-2 py-1.5 dark:border-slate-700">
              {TABS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={cn(
                      "flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 text-[10.5px] font-bold transition",
                      tab === item.id
                        ? "bg-navy text-white"
                        : "text-slate-500 dark:text-slate-400"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" /> {t(item.key)}
                  </button>
                );
              })}
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-3">
              {tab === "table" && (
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      value={elementQuery}
                      onChange={(e) => setElementQuery(e.target.value)}
                      placeholder={t("ref.searchElement")}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pe-3 ps-8 text-xs text-navy outline-none focus:border-orange dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>

                  {elementQuery.trim() ? (
                    <div className="flex flex-wrap gap-1.5">
                      {filteredElements.map((el) => (
                        <button
                          key={el.z}
                          onClick={() => setSelected(el.z)}
                          className={cn(
                            "rounded-lg px-2 py-1.5 text-[11px] font-bold",
                            COLORS[categoryOf(el.z)]
                          )}
                        >
                          {el.z} · {el.sym} · {el.fr}
                        </button>
                      ))}
                      {filteredElements.length === 0 && (
                        <p className="py-6 text-center text-xs text-slate-400">
                          {t("ref.noResult")}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div dir="ltr" className="overflow-x-auto pb-1">
                      <div
                        className="grid min-w-[380px] gap-[2px]"
                        style={{
                          gridTemplateColumns: "repeat(18, minmax(0, 1fr))",
                          gridTemplateRows: "repeat(9, 26px)",
                        }}
                      >
                        {ELEMENTS.map((el) => {
                          const pos = positionOf(el.z);
                          return (
                            <button
                              key={el.z}
                              onClick={() => setSelected(el.z)}
                              title={`${el.fr} (Z=${el.z})`}
                              style={{ gridColumn: pos.x, gridRow: pos.y }}
                              className={cn(
                                "flex flex-col items-center justify-center rounded-[3px] leading-none transition hover:scale-110 hover:z-10",
                                COLORS[categoryOf(el.z)],
                                selected === el.z && "ring-2 ring-orange"
                              )}
                            >
                              <span className="text-[7px] opacity-70">{el.z}</span>
                              <span className="text-[9.5px] font-black">{el.sym}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {selectedElement ? (
                    <div className="rounded-xl border border-orange/25 bg-orange-soft px-3 py-2 dark:bg-orange-950/30">
                      <p className="text-sm font-black text-navy dark:text-slate-100">
                        {selectedElement.sym}{" "}
                        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          · {selectedElement.fr} · Z = {selectedElement.z}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold text-orange-dark">
                        {t(`ref.cat.${categoryOf(selectedElement.z)}`)}
                      </p>
                    </div>
                  ) : (
                    <p className="text-center text-[10px] text-slate-400 dark:text-slate-500">
                      {t("ref.periodicHint")}
                    </p>
                  )}
                </div>
              )}

              {tab === "constants" && (
                <div className="space-y-1.5">
                  {CONSTANTS.map((item, index) => (
                    <div
                      key={`${item.sym}-${index}`}
                      className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 dark:border-slate-700 dark:bg-slate-800"
                    >
                      <span
                        dir="ltr"
                        className="grid h-8 w-10 shrink-0 place-items-center rounded-lg bg-slate-100 font-mono text-xs font-black text-navy dark:bg-slate-900 dark:text-slate-100"
                      >
                        {item.sym}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] font-bold text-navy dark:text-slate-100">
                          {state.lang === "ar" ? item.ar : item.fr}
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500">
                          {state.lang === "ar" ? item.fr : item.ar}
                        </p>
                      </div>
                      <p
                        dir="ltr"
                        className="shrink-0 text-end font-mono text-[10.5px] font-bold text-orange-dark"
                      >
                        {item.value}
                        {item.unit ? ` ${item.unit}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {tab === "formulas" && (
                <div className="space-y-3">
                  <section>
                    <h3 className="mb-1.5 text-[11px] font-black uppercase tracking-wide text-orange">
                      {t("ref.derivatives")}
                    </h3>
                    <div className="space-y-1">
                      {DERIVATIVES.map((row) => (
                        <div
                          key={row.name}
                          dir="ltr"
                          className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-2.5 py-1.5 text-left dark:bg-slate-800"
                        >
                          <span className="font-mono text-[11px] font-bold text-navy dark:text-slate-100">
                            {row.name}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {row.formula}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="mb-1.5 text-[11px] font-black uppercase tracking-wide text-orange">
                      {t("ref.trig")}
                    </h3>
                    <div className="space-y-1">
                      {TRIG.map((row) => (
                        <div
                          key={row.name}
                          dir="ltr"
                          className="flex flex-col gap-0.5 rounded-lg bg-slate-50 px-2.5 py-1.5 text-left dark:bg-slate-800"
                        >
                          <span className="font-mono text-[10.5px] font-bold text-navy dark:text-slate-100">
                            {row.name}
                          </span>
                          <span className="font-mono text-[10.5px] text-slate-500 dark:text-slate-400">
                            = {row.formula}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {tab === "glossary" && (
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      value={glossaryQuery}
                      onChange={(e) => setGlossaryQuery(e.target.value)}
                      placeholder={t("ref.searchTerm")}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pe-3 ps-8 text-xs text-navy outline-none focus:border-orange dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500">
                    {t("ref.glossaryHint")}
                  </p>
                  <div className="space-y-1">
                    {filteredGlossary.map((item) => (
                      <div
                        key={item.fr}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-white px-2.5 py-1.5 dark:border-slate-700 dark:bg-slate-800"
                      >
                        <span
                          dir="auto"
                          className={cn(
                            "min-w-0 flex-1 text-[11px]",
                            state.lang === "ar"
                              ? "font-bold text-navy dark:text-slate-100"
                              : "text-slate-500 dark:text-slate-400"
                          )}
                        >
                          {item.ar}
                        </span>
                        <span
                          dir="ltr"
                          className={cn(
                            "min-w-0 flex-1 text-end text-[11px]",
                            state.lang === "ar"
                              ? "text-slate-500 dark:text-slate-400"
                              : "font-bold text-navy dark:text-slate-100"
                          )}
                        >
                          {item.fr}
                        </span>
                      </div>
                    ))}
                    {filteredGlossary.length === 0 && (
                      <p className="py-6 text-center text-xs text-slate-400">
                        {t("ref.noResult")}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>,
        document.body
      )}
    </>
  );
}
