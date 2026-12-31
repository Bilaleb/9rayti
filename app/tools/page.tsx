"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Calculator, LineChart, RotateCcw, Sparkles, Trash2, ZoomIn, ZoomOut } from "lucide-react";
import { useApp } from "@/lib/store";
import { chatHref } from "@/lib/linking";
import { buildFunctionAiHandoff } from "@/lib/math/aiHandoff";
import type { Lang } from "@/lib/types";
import {
  compileExpression,
  formatNumber,
  type AngleMode,
} from "@/lib/math/evaluator";
import {
  analyzeFunction,
  formatInterval,
  formatLimit,
  type FunctionAnalysis,
} from "@/lib/math/analyze";
import {
  formatVariationInterval,
  type DerivativeSignTable,
  type VariationSummary,
} from "@/lib/math/variations";

type HistoryItem = { expr: string; result: string };
const HISTORY_KEY = "9rayti:calc-history:v1";
const VIEW = 320;
const HEIGHT = 260;

function loadHistory(): HistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    return Array.isArray(value) ? value.slice(0, 30) : [];
  } catch {
    return [];
  }
}

function saveHistory(items: HistoryItem[]) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, 30)));
  } catch {
    /* ignore */
  }
}

export default function ToolsPage() {
  const { t, state, isOnline } = useApp();
  const [tab, setTab] = useState<"calc" | "graph">("calc");
  const [angle, setAngle] = useState<AngleMode>("deg");
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  function push(value: string) {
    setExpr((current) => `${current}${value}`);
    setError(null);
  }

  function calculate() {
    if (!expr.trim()) return;
    try {
      const value = compileExpression(expr, angle).evaluate(0);
      if (!Number.isFinite(value)) throw new Error("NaN");
      const text = formatNumber(value, 6);
      setResult(text);
      setError(null);
      const next = [{ expr, result: text }, ...history].slice(0, 30);
      setHistory(next);
      saveHistory(next);
    } catch {
      setResult(null);
      setError(t("tools.invalid"));
    }
  }

  return (
    <div className="fade-up space-y-4">
      <div className="flex items-center justify-between">
        <Link
          href="/more"
          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
        </Link>
        <div className="flex rounded-full bg-slate-100 p-1 dark:bg-slate-800">
          <button
            onClick={() => setTab("calc")}
            className={`rounded-full px-3 py-1 text-[11px] font-bold ${
              tab === "calc" ? "bg-white text-navy shadow-sm dark:bg-slate-700 dark:text-white" : "text-slate-500"
            }`}
          >
            <Calculator className="mr-1 inline h-3 w-3" /> {t("tools.calculator")}
          </button>
          <button
            onClick={() => setTab("graph")}
            className={`rounded-full px-3 py-1 text-[11px] font-bold ${
              tab === "graph" ? "bg-white text-navy shadow-sm dark:bg-slate-700 dark:text-white" : "text-slate-500"
            }`}
          >
            <LineChart className="mr-1 inline h-3 w-3" /> {t("tools.graph")}
          </button>
        </div>
      </div>

      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
          {t("tools.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("tools.sub")}</p>
      </header>

      {tab === "calc" ? (
        <CalculatorPanel
          angle={angle}
          setAngle={setAngle}
          expr={expr}
          setExpr={setExpr}
          result={result}
          error={error}
          history={history}
          onPush={push}
          onCalculate={calculate}
          onClear={() => {
            setExpr("");
            setResult(null);
            setError(null);
          }}
          onDelete={() => setExpr((value) => value.slice(0, -1))}
          onClearHistory={() => {
            setHistory([]);
            saveHistory([]);
          }}
          t={t}
        />
      ) : (
        <GraphPanel t={t} angle={angle} setAngle={setAngle} lang={state.lang} isOnline={isOnline} />
      )}
    </div>
  );
}

function CalculatorPanel({
  angle,
  setAngle,
  expr,
  setExpr,
  result,
  error,
  history,
  onPush,
  onCalculate,
  onClear,
  onDelete,
  onClearHistory,
  t,
}: {
  angle: AngleMode;
  setAngle: (mode: AngleMode) => void;
  expr: string;
  setExpr: (value: string) => void;
  result: string | null;
  error: string | null;
  history: HistoryItem[];
  onPush: (value: string) => void;
  onCalculate: () => void;
  onClear: () => void;
  onDelete: () => void;
  onClearHistory: () => void;
  t: (key: string) => string;
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="card space-y-2 p-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
            {angle === "deg" ? t("tools.deg") : t("tools.rad")}
          </span>
          <div className="flex rounded-full bg-slate-100 p-0.5 dark:bg-slate-800">
            {(["deg", "rad"] as AngleMode[]).map((mode) => (
              <button
                key={mode}
                onClick={() => setAngle(mode)}
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  angle === mode
                    ? "bg-orange text-white"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                {mode === "deg" ? t("tools.deg") : t("tools.rad")}
              </button>
            ))}
          </div>
        </div>

        <input
          value={expr}
          onChange={(event) => setExpr(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onCalculate();
          }}
          placeholder="sin(30) + 2^3"
          className="input w-full text-end font-mono text-base"
        />
        <div className="min-h-8 rounded-xl bg-slate-50 px-3 py-2 text-end text-lg font-extrabold text-navy dark:bg-slate-900 dark:text-slate-100">
          {error ? (
            <span className="text-[11px] font-semibold text-rose-500">{error}</span>
          ) : result ? (
            `= ${result}`
          ) : (
            <span className="text-xs font-normal text-slate-400">—</span>
          )}
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {[
            { label: "sin", value: "sin(" },
            { label: "cos", value: "cos(" },
            { label: "tan", value: "tan(" },
            { label: "ln", value: "ln(" },
            { label: "log", value: "log(" },
            { label: "√", value: "sqrt(" },
            { label: "^", value: "^" },
            { label: "!", value: "!" },
            { label: "π", value: "pi" },
            { label: "e", value: "e" },
            { label: "(", value: "(" },
            { label: ")", value: ")" },
            { label: "7", value: "7" },
            { label: "8", value: "8" },
            { label: "9", value: "9" },
            { label: "÷", value: "/" },
            { label: "4", value: "4" },
            { label: "5", value: "5" },
            { label: "6", value: "6" },
            { label: "×", value: "*" },
            { label: "1", value: "1" },
            { label: "2", value: "2" },
            { label: "3", value: "3" },
            { label: "−", value: "-" },
            { label: "0", value: "0" },
            { label: ".", value: "." },
            { label: "DEL", value: "DEL" },
            { label: "+", value: "+" },
          ].map((button) => (
            <button
              key={button.label}
              onClick={() =>
                button.value === "DEL" ? onDelete() : onPush(button.value)
              }
              className={`rounded-lg border border-slate-200 bg-white py-2 text-xs font-bold text-navy active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 ${
                ["sin", "cos", "tan", "ln", "log", "√"].includes(button.label)
                  ? "bg-orange-soft text-orange-dark dark:bg-orange-950/40"
                  : ""
              }`}
            >
              {button.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button onClick={onClear} className="btn-ghost text-xs">
            AC
          </button>
          <button onClick={onCalculate} className="btn-primary text-sm">
            =
          </button>
        </div>
      </div>

      <div className="card p-3">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
            {t("tools.history")}
          </h2>
          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="text-[10.5px] font-bold text-rose-500 dark:text-rose-400"
            >
              <Trash2 className="inline h-3 w-3" /> {t("tools.clearHistory")}
            </button>
          )}
        </div>
        {history.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-400">—</p>
        ) : (
          <ul className="max-h-[420px] space-y-1.5 overflow-y-auto">
            {history.map((item, index) => (
              <li key={`${item.expr}-${index}`}>
                <button
                  onClick={() => {
                    setExpr(item.expr);
                    // Result is shown again by pressing "=".
                  }}
                  className="w-full rounded-xl bg-slate-50 px-3 py-2 text-start dark:bg-slate-900"
                >
                  <span className="block break-all font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {item.expr}
                  </span>
                  <span className="block font-mono text-[12.5px] font-bold text-navy dark:text-slate-100">
                    = {item.result}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const EXAMPLES = [
  "x^2 - 4*x + 3",
  "ln(x)/x",
  "exp(-x)*sin(x)",
  "1/(x-2)",
  "sqrt(x+3)",
];

function GraphPanel({
  t,
  angle,
  setAngle,
  lang,
  isOnline,
}: {
  t: (key: string) => string;
  angle: AngleMode;
  setAngle: (mode: AngleMode) => void;
  lang: Lang;
  isOnline: boolean;
}) {
  const router = useRouter();
  const [input, setInput] = useState(EXAMPLES[0]);
  const [expression, setExpression] = useState(EXAMPLES[0]);
  const [view, setView] = useState({ xMin: -10, xMax: 10, yMin: -10, yMax: 10 });
  const [offlineNotice, setOfflineNotice] = useState(false);
  const drag = useRef<{ x: number; y: number } | null>(null);

  const compiled = useMemo(() => {
    try {
      return { fn: compileExpression(expression, angle), error: false };
    } catch {
      return { fn: null, error: true };
    }
  }, [expression, angle]);

  const analysis = useMemo<FunctionAnalysis | null>(() => {
    if (!compiled.fn) return null;
    try {
      return analyzeFunction(expression, angle);
    } catch {
      return null;
    }
  }, [compiled, expression, angle]);

  const inputCompiled = useMemo(() => {
    if (!input.trim()) return { error: true };
    try {
      compileExpression(input, angle);
      return { error: false };
    } catch {
      return { error: true };
    }
  }, [input, angle]);
  const inputError = inputCompiled.error;
  const needsPlot = !inputError && input.trim() !== expression.trim();
  const handoff = useMemo(
    () => buildFunctionAiHandoff(expression, analysis, lang),
    [expression, analysis, lang]
  );
  const canExplain = !inputError && !needsPlot && handoff.ok;

  useEffect(() => {
    if (isOnline) setOfflineNotice(false);
  }, [isOnline]);

  function askAi(autoSend: boolean) {
    if (!isOnline) {
      setOfflineNotice(true);
      return;
    }
    if (!handoff.ok) return;
    router.push(
      chatHref({
        subject: "math",
        context: handoff.context,
        question: handoff.question,
        autoSend,
      })
    );
  }

  const path = useMemo(() => {
    if (!compiled.fn) return "";
    const { xMin, xMax, yMin, yMax } = view;
    const steps = 420;
    const xToPixel = (x: number) => ((x - xMin) / (xMax - xMin)) * VIEW;
    const yToPixel = (y: number) => HEIGHT - ((y - yMin) / (yMax - yMin)) * HEIGHT;
    const clampY = (y: number) => Math.max(HEIGHT * 0.06, Math.min(HEIGHT * 0.94, y));
    let out = "";
    let drawing = false;
    let previousY = 0;
    for (let i = 0; i <= steps; i++) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const y = compiled.fn.evaluate(x);
      if (!Number.isFinite(y)) {
        drawing = false;
        continue;
      }
      const py = yToPixel(y);
      const jump = Math.abs(py - previousY);
      previousY = py;
      if (!drawing || jump > HEIGHT * 1.6) {
        out += `${drawing ? "" : "M"}${xToPixel(x).toFixed(1)},${clampY(py).toFixed(1)} `;
        drawing = true;
      } else {
        out += `L${xToPixel(x).toFixed(1)},${clampY(py).toFixed(1)} `;
      }
    }
    return out;
  }, [compiled, view]);

  const ticks = useMemo(() => {
    const span = Math.max(view.xMax - view.xMin, view.yMax - view.yMin);
    const raw = span / 8;
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const step = Math.max(pow, Math.round(raw / pow) * pow);
    const xs: number[] = [];
    const ys: number[] = [];
    for (let x = Math.ceil(view.xMin / step) * step; x <= view.xMax; x += step) xs.push(x);
    for (let y = Math.ceil(view.yMin / step) * step; y <= view.yMax; y += step) ys.push(y);
    return { xs, ys, step };
  }, [view]);

  const scale = (factor: number) => {
    setView((current) => {
      const cx = (current.xMin + current.xMax) / 2;
      const cy = (current.yMin + current.yMax) / 2;
      const halfX = ((current.xMax - current.xMin) / 2) * factor;
      const halfY = ((current.yMax - current.yMin) / 2) * factor;
      return {
        xMin: cx - halfX,
        xMax: cx + halfX,
        yMin: cy - halfY,
        yMax: cy + halfY,
      };
    });
  };

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <div className="min-w-0 space-y-2">
        <div className="card space-y-2 p-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="graph-expression"
              className="text-[11px] font-bold text-slate-500 dark:text-slate-400"
            >
              {t("tools.expression")}
            </label>
            <div
              role="group"
              aria-label={`${t("tools.deg")} / ${t("tools.rad")}`}
              className="flex rounded-full bg-slate-100 p-0.5 dark:bg-slate-800"
            >
              {(["deg", "rad"] as AngleMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={angle === mode}
                  onClick={() => setAngle(mode)}
                  className={`min-h-[44px] rounded-full px-3 text-[11px] font-bold ${
                    angle === mode
                      ? "bg-orange text-white"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {mode === "deg" ? t("tools.deg") : t("tools.rad")}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-1.5">
            <input
              id="graph-expression"
              value={input}
              dir="ltr"
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") setExpression(input);
              }}
              placeholder="x^2 - 4*x + 3"
              className="input min-w-0 flex-1 font-mono"
            />
            <button onClick={() => setExpression(input)} className="btn-primary text-xs">
              {t("tools.plot")}
            </button>
          </div>
          <div className="flex flex-wrap gap-1">
            {EXAMPLES.map((example) => (
              <button
                key={example}
                dir="ltr"
                onClick={() => {
                  setInput(example);
                  setExpression(example);
                }}
                className="rounded-full border border-slate-200 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                {example}
              </button>
            ))}
          </div>
          {compiled.error && (
            <p className="rounded-lg bg-rose-50 px-2 py-1.5 text-[11px] text-rose-600 dark:bg-rose-950/40">
              {t("tools.invalid")}
            </p>
          )}
        </div>

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => askAi(true)}
            disabled={!canExplain}
            className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-orange px-3 py-2 text-xs font-bold text-white shadow-sm transition active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            <span className="min-w-0">{t("tools.askAi")}</span>
          </button>
          {inputError ? (
            <p className="text-[10.5px] leading-snug text-slate-500 dark:text-slate-400">
              {t("tools.askAiHintInvalid")}
            </p>
          ) : needsPlot ? (
            <p className="text-[10.5px] leading-snug text-slate-500 dark:text-slate-400">
              {t("tools.askAiNeedPlot")}
            </p>
          ) : null}
          {(!isOnline || offlineNotice) && (
            <p
              role="status"
              dir="auto"
              className="rounded-lg border border-amber-200 bg-amber-50 px-2 py-1.5 text-[10.5px] leading-snug text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
            >
              {t("tools.askAiOffline")}
            </p>
          )}
        </div>

        <div className="card overflow-hidden p-2">
          <svg
            viewBox={`0 0 ${VIEW} ${HEIGHT}`}
            className="w-full touch-none rounded-lg bg-white dark:bg-slate-900"
            onPointerDown={(event) => {
              drag.current = { x: event.clientX, y: event.clientY };
              (event.target as Element).setPointerCapture?.(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (!drag.current) return;
              const rect = event.currentTarget.getBoundingClientRect();
              const dx = ((event.clientX - drag.current.x) / rect.width) * (view.xMax - view.xMin);
              const dy = ((event.clientY - drag.current.y) / rect.height) * (view.yMax - view.yMin);
              drag.current = { x: event.clientX, y: event.clientY };
              setView((current) => ({
                xMin: current.xMin - dx,
                xMax: current.xMax - dx,
                yMin: current.yMin + dy,
                yMax: current.yMax + dy,
              }));
            }}
            onPointerUp={() => {
              drag.current = null;
            }}
            onPointerLeave={() => {
              drag.current = null;
            }}
            onWheel={(event) => {
              event.preventDefault();
              scale(event.deltaY > 0 ? 1.12 : 0.89);
            }}
          >
            {ticks.xs.map((x) => {
              const px = ((x - view.xMin) / (view.xMax - view.xMin)) * VIEW;
              return (
                <line
                  key={`x-${x}`}
                  x1={px}
                  x2={px}
                  y1={0}
                  y2={HEIGHT}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-700"
                  strokeWidth={0.7}
                />
              );
            })}
            {ticks.ys.map((y) => {
              const py = HEIGHT - ((y - view.yMin) / (view.yMax - view.yMin)) * HEIGHT;
              return (
                <line
                  key={`y-${y}`}
                  x1={0}
                  x2={VIEW}
                  y1={py}
                  y2={py}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-700"
                  strokeWidth={0.7}
                />
              );
            })}
            {view.yMin <= 0 && view.yMax >= 0 && (
              <line
                x1={0}
                x2={VIEW}
                y1={HEIGHT - ((0 - view.yMin) / (view.yMax - view.yMin)) * HEIGHT}
                y2={HEIGHT - ((0 - view.yMin) / (view.yMax - view.yMin)) * HEIGHT}
                stroke="currentColor"
                className="text-slate-400 dark:text-slate-500"
                strokeWidth={1}
              />
            )}
            {view.xMin <= 0 && view.xMax >= 0 && (
              <line
                x1={((0 - view.xMin) / (view.xMax - view.xMin)) * VIEW}
                x2={((0 - view.xMin) / (view.xMax - view.xMin)) * VIEW}
                y1={0}
                y2={HEIGHT}
                stroke="currentColor"
                className="text-slate-400 dark:text-slate-500"
                strokeWidth={1}
              />
            )}
            <path d={path} fill="none" stroke="#F97316" strokeWidth={2.2} strokeLinecap="round" />
          </svg>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5">
            <p className="text-[10px] text-slate-400 dark:text-slate-500">
              {t("tools.zoomHint")}
            </p>
            <div className="flex gap-1">
              <button onClick={() => scale(0.8)} className="rounded-lg bg-slate-100 p-1.5 dark:bg-slate-800" aria-label={t("tools.zoomIn")}>
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button onClick={() => scale(1.25)} className="rounded-lg bg-slate-100 p-1.5 dark:bg-slate-800" aria-label={t("tools.zoomOut")}>
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setView({ xMin: -10, xMax: 10, yMin: -10, yMax: 10 })}
                className="rounded-lg bg-slate-100 p-1.5 dark:bg-slate-800"
                aria-label={t("tools.resetView")}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="card min-w-0 space-y-2 p-3">
        <h2 className="text-sm font-extrabold text-navy dark:text-slate-100">
          {t("tools.analysis")}
        </h2>
        {!analysis ? (
          <p className="text-[11px] text-slate-400">{t("tools.invalid")}</p>
        ) : (
          <div className="space-y-2 text-[11.5px]">
            <Row label={t("tools.family")} value={t(`tools.family.${analysis.family}`)} />
            {analysis.degree !== null && (
              <Row
                label={t("tools.degree")}
                value={<span dir="ltr">{String(analysis.degree)}</span>}
              />
            )}
            <Row
              label={t("tools.domain")}
              value={
                <span dir="ltr">
                  {analysis.domain.map(formatInterval).join(" ∪ ") || "∅"}
                </span>
              }
            />
            <Row
              label={t("tools.derivative")}
              value={
                analysis.derivative ? (
                  <span dir="ltr">{analysis.derivative}</span>
                ) : (
                  t("tools.derivativeUnavailable")
                )
              }
            />
            {analysis.signTable && analysis.variationSummary && (
              <VariationPanel
                t={t}
                signTable={analysis.signTable}
                variationSummary={analysis.variationSummary}
              />
            )}
            <Row
              label={t("tools.parity")}
              value={
                analysis.parity === "even"
                  ? t("tools.even")
                  : analysis.parity === "odd"
                    ? t("tools.odd")
                    : t("tools.neither")
              }
            />
            <Row
              label={t("tools.roots")}
              value={
                analysis.roots.length ? (
                  <span dir="ltr">
                    {analysis.roots.map((root) => `x = ${formatNumber(root)}`).join(" · ")}
                  </span>
                ) : (
                  t("tools.noRoots")
                )
              }
            />
            <Row
              label={t("tools.yIntercept")}
              value={
                analysis.yIntercept === null ? (
                  t("tools.none")
                ) : (
                  <span dir="ltr">{`(0 ; ${formatNumber(analysis.yIntercept)})`}</span>
                )
              }
            />
            <Row
              label={t("tools.extrema")}
              value={
                analysis.extrema.length ? (
                  <span className="inline-flex flex-wrap items-center gap-x-1 gap-y-0.5">
                    {analysis.extrema.map((item, index) => (
                      <span
                        key={`${item.x}-${index}`}
                        className="inline-flex items-center gap-1"
                      >
                        {index > 0 && <span aria-hidden="true">·</span>}
                        <span>{item.kind === "max" ? t("tools.max") : t("tools.min")}</span>
                        <span dir="ltr">
                          ({formatNumber(item.x)} ; {formatNumber(item.y)})
                        </span>
                      </span>
                    ))}
                  </span>
                ) : (
                  t("tools.none")
                )
              }
            />
            <Row
              label={t("tools.asymptotes")}
              value={
                analysis.asymptotes.vertical.length ||
                analysis.asymptotes.horizontal.length ? (
                  <span className="inline-flex flex-wrap items-center gap-x-1 gap-y-0.5">
                    {analysis.asymptotes.vertical.map((x, index) => (
                      <span
                        key={`v-${x}-${index}`}
                        className="inline-flex items-center gap-1"
                      >
                        {index > 0 && <span aria-hidden="true">·</span>}
                        <span>{t("tools.vertical")}</span>
                        <span dir="ltr">x = {formatNumber(x)}</span>
                      </span>
                    ))}
                    {analysis.asymptotes.horizontal.map((y, index) => (
                      <span
                        key={`h-${y}-${index}`}
                        className="inline-flex items-center gap-1"
                      >
                        {(analysis.asymptotes.vertical.length > 0 || index > 0) && (
                          <span aria-hidden="true">·</span>
                        )}
                        <span>{t("tools.horizontal")}</span>
                        <span dir="ltr">y = {formatNumber(y)}</span>
                      </span>
                    ))}
                  </span>
                ) : (
                  t("tools.none")
                )
              }
            />
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-bold text-slate-500 dark:text-slate-400">{t("tools.limits")}</p>
                <button
                  type="button"
                  onClick={() => askAi(false)}
                  disabled={!canExplain}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-orange/30 bg-orange-soft px-3 text-[11px] font-bold text-orange-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-orange-950/40 dark:text-orange"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {t("tools.askAiStep")}
                </button>
              </div>
              <div className="mt-1 flex flex-wrap gap-1">
                {analysis.limits.map((limit, index) => (
                  <span
                    key={`${limit.at}-${index}`}
                    dir="ltr"
                    className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[10.5px] text-navy dark:bg-slate-800 dark:text-slate-200"
                  >
                    lim {limit.at} = {formatLimit(limit.value)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex gap-2 border-b border-slate-100 pb-1.5 last:border-0 dark:border-slate-700">
      <span className="w-28 shrink-0 font-bold text-slate-500 dark:text-slate-400">{label}</span>
      <span className="min-w-0 break-words text-navy dark:text-slate-100">{value}</span>
    </div>
  );
}

type VariationNode = {
  kind: "infinity" | "boundary" | "zero" | "pole";
  x: number;
  label: string;
};

function closeValue(a: number, b: number): boolean {
  return a === b || Math.abs(a - b) < 1e-4;
}

function buildVariationNodes(table: DerivativeSignTable): VariationNode[] {
  const points: number[] = [];
  for (const segment of table.segments) {
    if (Number.isFinite(segment.from)) points.push(segment.from);
    if (Number.isFinite(segment.to)) points.push(segment.to);
  }
  for (const zero of table.zeros) points.push(zero);
  for (const pole of table.poles) points.push(pole);

  const sorted: number[] = [];
  for (const x of points.sort((a, b) => a - b)) {
    if (sorted.length === 0 || !closeValue(sorted[sorted.length - 1], x)) {
      sorted.push(x);
    }
  }

  const nodes: VariationNode[] = [];
  const first = table.segments[0];
  const last = table.segments[table.segments.length - 1];
  if (first && first.from === -Infinity) {
    nodes.push({ kind: "infinity", x: -Infinity, label: "-∞" });
  }
  for (const x of sorted) {
    const kind = table.poles.some((pole) => closeValue(pole, x))
      ? "pole"
      : table.zeros.some((zero) => closeValue(zero, x))
        ? "zero"
        : "boundary";
    nodes.push({ kind, x, label: formatNumber(x, 3) });
  }
  if (last && last.to === Infinity) {
    nodes.push({ kind: "infinity", x: Infinity, label: "+∞" });
  }
  return nodes;
}

function VariationPanel({
  t,
  signTable,
  variationSummary,
}: {
  t: (key: string) => string;
  signTable: DerivativeSignTable;
  variationSummary: VariationSummary;
}) {
  const nodes = buildVariationNodes(signTable);
  const columns = nodes.map((node, index) => {
    const next = nodes[index + 1];
    return {
      node,
      signSegment: next
        ? signTable.segments.find(
            (segment) =>
              closeValue(segment.from, node.x) && closeValue(segment.to, next.x)
          )
        : undefined,
      variationSegment: next
        ? variationSummary.segments.find(
            (segment) =>
              closeValue(segment.from, node.x) && closeValue(segment.to, next.x)
          )
        : undefined,
      extremum:
        node.kind === "zero"
          ? variationSummary.extrema.find((item) => closeValue(item.x, node.x))
          : undefined,
    };
  });

  const directionLabel = (direction: VariationSummary["segments"][number]["direction"]) =>
    direction === "increasing"
      ? t("tools.increasing")
      : direction === "decreasing"
        ? t("tools.decreasing")
        : t("tools.constant");

  return (
    <div className="space-y-2 border-t border-slate-100 pt-2 dark:border-slate-700">
      <div className="space-y-1">
        <h3 className="font-bold text-slate-500 dark:text-slate-400">
          {t("tools.signTable")}
        </h3>
        {signTable.truncated || variationSummary.truncated ? (
          <p className="text-slate-500 dark:text-slate-400">
            {t("tools.variationsTruncated")}
          </p>
        ) : (
          <div className="w-full max-w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
            <table className="w-full border-collapse text-center text-[11px]">
              <tbody>
                <tr>
                  <th
                    scope="row"
                    className="sticky start-0 z-10 bg-white px-2 py-1.5 text-start font-bold text-slate-500 dark:bg-slate-900 dark:text-slate-400"
                  >
                    <span dir="ltr">x</span>
                  </th>
                  {columns.map(({ node }, index) => (
                    <Fragment key={`x-${node.label}-${index}`}>
                      <td className="px-2 py-1.5 font-mono font-bold text-navy dark:text-slate-100">
                        <span dir="ltr">{node.label}</span>
                      </td>
                      {index < columns.length - 1 && <td className="w-8 px-1 py-1.5" />}
                    </Fragment>
                  ))}
                </tr>
                <tr className="border-t border-slate-200 dark:border-slate-700">
                  <th
                    scope="row"
                    className="sticky start-0 z-10 bg-white px-2 py-1.5 text-start font-bold text-slate-500 dark:bg-slate-900 dark:text-slate-400"
                  >
                    <span dir="ltr">f'(x)</span>
                  </th>
                  {columns.map(({ node, signSegment }, index) => (
                    <Fragment key={`sign-${node.label}-${index}`}>
                      <td className="px-2 py-1.5 font-mono font-bold text-navy dark:text-slate-100">
                        <span dir="ltr">
                          {node.kind === "zero"
                            ? "0"
                            : node.kind === "pole" || node.kind === "boundary"
                              ? "||"
                              : ""}
                        </span>
                      </td>
                      {index < columns.length - 1 && (
                        <td className="px-1.5 py-1.5 font-mono text-sm font-extrabold text-orange-dark dark:text-orange">
                          <span dir="ltr">{signSegment ? signSegment.sign : ""}</span>
                        </td>
                      )}
                    </Fragment>
                  ))}
                </tr>
                <tr className="border-t border-slate-200 dark:border-slate-700">
                  <th
                    scope="row"
                    className="sticky start-0 z-10 bg-white px-2 py-1.5 text-start font-bold text-slate-500 dark:bg-slate-900 dark:text-slate-400"
                  >
                    <span dir="ltr">f</span>
                  </th>
                  {columns.map(({ node, variationSegment, extremum }, index) => (
                    <Fragment key={`var-${node.label}-${index}`}>
                      <td className="px-2 py-1.5 font-mono font-bold text-navy dark:text-slate-100">
                        {node.kind === "pole" ? (
                          <span dir="ltr">||</span>
                        ) : extremum ? (
                          <span dir="ltr">{formatNumber(extremum.y, 3)}</span>
                        ) : (
                          ""
                        )}
                      </td>
                      {index < columns.length - 1 && (
                        <td className="px-1.5 py-1.5 text-base font-extrabold text-navy dark:text-slate-100">
                          <span dir="ltr">
                            {variationSegment
                              ? variationSegment.direction === "increasing"
                                ? "↗"
                                : variationSegment.direction === "decreasing"
                                  ? "↘"
                                  : "→"
                              : ""}
                          </span>
                        </td>
                      )}
                    </Fragment>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
      {!signTable.truncated && !variationSummary.truncated && (
        <div className="space-y-1.5">
          <h3 className="font-bold text-slate-500 dark:text-slate-400">
            {t("tools.variations")}
          </h3>
          <ul className="flex flex-wrap gap-1.5">
            {variationSummary.segments.map((segment, index) => (
              <li
                key={`segment-${segment.from}-${index}`}
                className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10.5px] dark:bg-slate-800"
              >
                <span>{directionLabel(segment.direction)}</span>
                <span dir="ltr" className="font-mono text-navy dark:text-slate-200">
                  {formatVariationInterval(segment.from, segment.to, signTable.zeros)}
                </span>
              </li>
            ))}
          </ul>
          {variationSummary.extrema.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {variationSummary.extrema.map((extremum, index) => (
                <li
                  key={`extremum-${extremum.x}-${index}`}
                  className="inline-flex items-center gap-1 rounded-full bg-orange-soft px-2 py-0.5 text-[10.5px] font-bold text-orange-dark dark:bg-orange-950/40 dark:text-orange"
                >
                  <span>
                    {extremum.kind === "max" ? t("tools.max") : t("tools.min")}
                  </span>
                  <span dir="ltr" className="font-mono">
                    x = {formatNumber(extremum.x, 3)} ; f(x) = {formatNumber(extremum.y, 3)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
