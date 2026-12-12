"use client";

import { useMemo } from "react";
import { Coordinates, Mafs, Plot, Theme } from "mafs";
import { Move, ZoomIn } from "lucide-react";
import { useApp } from "@/lib/store";
import type { GraphExpression, LessonGraph } from "@/lib/types";

type Compiled = GraphExpression & { evaluate: (x: number) => number };

function compile(source: string): (x: number) => number {
  const fn = new Function("x", `"use strict"; return (${source});`) as (
    x: number
  ) => number;
  return (x) => {
    try {
      const y = fn(x);
      return Number.isFinite(y) ? y : NaN;
    } catch {
      return NaN;
    }
  };
}

function GraphCard({ graph }: { graph: LessonGraph }) {
  const { state, t } = useApp();
  const result = useMemo(() => {
    try {
      return {
        items: graph.expressions.map((expression) => ({
          ...expression,
          evaluate: compile(expression.fn),
        })) as Compiled[],
        error: false,
      };
    } catch {
      return { items: [] as Compiled[], error: true };
    }
  }, [graph]);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-start justify-between gap-2 px-3 py-2">
        <div>
          <p className="text-[11.5px] font-bold text-navy dark:text-slate-100">
            {state.lang === "ar" ? graph.title.ar : graph.title.fr}
          </p>
          <p className="mt-0.5 flex items-center gap-2 text-[9.5px] text-slate-400 dark:text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Move className="h-3 w-3" /> {t("lessons.graphPan")}
            </span>
            <span className="inline-flex items-center gap-1">
              <ZoomIn className="h-3 w-3" /> {t("lessons.graphZoom")}
            </span>
          </p>
        </div>
      </div>

      {result.error ? (
        <p className="px-3 pb-3 text-[11px] text-rose-500">
          {t("lessons.graphUnavailable")}
        </p>
      ) : (
        <>
          <div className="graph-canvas">
            <Mafs
              height={236}
              width="auto"
              pan
              zoom={{ min: 0.5, max: 8 }}
              viewBox={{ x: graph.x, y: graph.y }}
              preserveAspectRatio="contain"
            >
              <Coordinates.Cartesian subdivisions={2} />
              {result.items.map((item, index) => (
                <Plot.OfX
                  key={`${item.fn}-${index}`}
                  y={item.evaluate}
                  color={Theme[item.color ?? "blue"]}
                  svgPathProps={{
                    strokeDasharray: item.dashed ? "5 4" : undefined,
                  }}
                />
              ))}
            </Mafs>
          </div>

          <div className="flex flex-wrap gap-x-3 gap-y-1 px-3 py-2">
            {result.items.map((item, index) => (
              <span
                key={`${item.label.fr}-${index}`}
                className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: Theme[item.color ?? "blue"] }}
                />
                {state.lang === "ar" ? item.label.ar : item.label.fr}
              </span>
            ))}
          </div>

          {graph.note && (
            <p className="border-t border-slate-100 px-3 py-2 text-[10px] leading-snug text-slate-500 dark:border-slate-700 dark:text-slate-400">
              {state.lang === "ar" ? graph.note.ar : graph.note.fr}
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default function LessonGraphs({ graphs }: { graphs: LessonGraph[] }) {
  const { t } = useApp();
  if (graphs.length === 0) return null;
  return (
    <section className="card p-3">
      <h2 className="mb-2 flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
        <span className="text-orange">∿</span> {t("lessons.graphTitle")}
      </h2>
      <div className="space-y-2">
        {graphs.map((graph, index) => (
          <GraphCard key={`${graph.title.fr}-${index}`} graph={graph} />
        ))}
      </div>
    </section>
  );
}
