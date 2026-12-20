"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, Target, TrendingUp } from "lucide-react";
import { useApp } from "@/lib/store";
import { TRACKS, trackForLevel, tracksForLevel } from "@/lib/i18n";
import {
  coefficientsForTrack,
  type CoeffRow,
} from "@/lib/content/curriculum";
import type { Track } from "@/lib/types";
import {
  averageOf,
  filledCount,
  initialSimLevel,
  leverageFor,
  mentionFor,
  projectedAverage,
  requiredForTarget,
  rowKey,
  weightsFor,
  type Scores,
  type SimLevel,
} from "@/lib/simulator";
import { cn } from "@/lib/utils";

const LEVELS: { id: SimLevel; label: { fr: string; ar: string } }[] = [
  { id: "2bac", label: { fr: "2ème Bac (Scolarisé)", ar: "الثانية باك (متمدرس)" } },
  { id: "baclibre", label: { fr: "Bac Libre", ar: "الباك الحر" } },
];

const TARGETS = [10, 12, 14, 16];

function labelFor(row: CoeffRow, lang: "fr" | "ar") {
  return row.label[lang] ?? row.label.fr;
}

function ScoreRow({
  row,
  value,
  onChange,
  lang,
  placeholder,
  coefficientLabel,
}: {
  row: CoeffRow;
  value: string;
  onChange: (value: string) => void;
  lang: "fr" | "ar";
  placeholder: string;
  coefficientLabel: string;
}) {
  return (
    <div className="grid grid-cols-[1fr_auto_5.5rem] items-center gap-2 border-b border-slate-100 py-2 last:border-0 dark:border-slate-700">
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold text-navy dark:text-slate-100">
          {labelFor(row, lang)}
        </p>
        <p className="text-[10px] text-slate-400 dark:text-slate-500">
          {coefficientLabel} {row.coeff}
          {row.note ? ` · ${row.note}` : ""}
        </p>
      </div>
      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
        ×{row.coeff}
      </span>
      <input
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={labelFor(row, lang)}
        className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-center text-sm font-bold text-navy outline-none focus:border-orange dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      />
    </div>
  );
}

export default function SimulatorPage() {
  const { state, t, ready } = useApp();
  const [level, setLevel] = useState<SimLevel>(() =>
    initialSimLevel(state.profile)
  );
  const [track, setTrack] = useState<Track>(state.profile?.track ?? "pc");
  const [cc, setCc] = useState("10");
  const [regional, setRegional] = useState<Scores>({});
  const [national, setNational] = useState<Scores>({});

  useEffect(() => {
    setRegional({});
    setNational({});
    setTrack((cur) => trackForLevel(level, cur));
  }, [level, track]);

  const leverage = useMemo(() => leverageFor(level, track), [level, track]);

  if (!ready) return null;

  const tc = coefficientsForTrack(track);
  const weights = weightsFor(level);
  const regionalAvg = tc ? averageOf(tc.regional, regional) : null;
  const nationalAvg = tc ? averageOf(tc.national, national) : null;
  const regionalFilled = tc ? filledCount(tc.regional, regional) : 0;
  const nationalFilled = tc ? filledCount(tc.national, national) : 0;
  const projected = projectedAverage(level, track, cc, regional, national);
  const mention = mentionFor(projected);

  const mentionLabel =
    mention === "tres"
      ? t("sim.tres")
      : mention === "bien"
        ? t("sim.bien")
        : mention === "assez"
          ? t("sim.assez")
          : mention === "pass"
            ? t("sim.pass")
            : t("sim.none");

  const targetRows = TARGETS.map((target) => ({
    target,
    result: requiredForTarget(level, track, target, cc, regional, national),
  }));

  return (
    <div className="fade-up space-y-4">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("common.back")}
      </Link>

      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <Calculator className="h-5 w-5 text-orange" /> {t("sim.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("sim.sub")}</p>
      </header>

      <section className="card space-y-3 p-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("sim.level")}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {LEVELS.map((item) => (
              <button
                key={item.id}
                onClick={() => setLevel(item.id)}
                className={cn(
                  "rounded-xl border px-2 py-2 text-xs font-bold transition",
                  level === item.id
                    ? "border-orange bg-orange-soft text-orange-dark dark:bg-orange-950/40"
                    : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                )}
              >
                {item.label[state.lang]}
              </button>
            ))}
          </div>
          {level === "2bac" && (
            <p className="mt-2 text-[10px] leading-snug text-slate-400 dark:text-slate-500">
              {t("sim.regionalNote")}
            </p>
          )}
        </div>

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {t("sim.track")}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {tracksForLevel(level).map((item) => (
              <button
                key={item.id}
                onClick={() => setTrack(item.id)}
                className={cn(
                  "rounded-full border px-2.5 py-1.5 text-[11px] font-semibold transition",
                  track === item.id
                    ? "border-navy bg-navy text-white"
                    : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                )}
              >
                {item.emoji} {item.label[state.lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-50 px-3 py-2 text-[10.5px] font-semibold text-slate-500 dark:bg-slate-900 dark:text-slate-400">
          {level === "baclibre" ? (
            <span>{t("sim.directBacLibre")}</span>
          ) : (
            <>
              <span>{t("sim.weights")}:</span>
              {weights.cc > 0 && (
                <span className="rounded-full bg-white px-2 py-0.5 dark:bg-slate-800">
                  {t("sim.cc")} {Math.round(weights.cc * 100)}%
                </span>
              )}
              {weights.regional > 0 && (
                <span className="rounded-full bg-white px-2 py-0.5 dark:bg-slate-800">
                  {t("sim.regional")} {Math.round(weights.regional * 100)}%
                </span>
              )}
              {weights.national > 0 && (
                <span className="rounded-full bg-white px-2 py-0.5 dark:bg-slate-800">
                  {t("sim.national")} {Math.round(weights.national * 100)}%
                </span>
              )}
            </>
          )}
        </div>
      </section>

      <div className="grid gap-3 md:grid-cols-2">
        <section className="card p-4">
          <h2 className="section-title mb-2">{t("sim.scores")}</h2>

          {weights.cc > 0 && (
            <div className="mb-3 rounded-xl border border-orange/20 bg-orange-soft/60 p-3 dark:bg-orange-950/20">
              <label className="flex items-center justify-between gap-2 text-xs font-bold text-navy dark:text-slate-100">
                {t("sim.cc")}
                <input
                  inputMode="decimal"
                  value={cc}
                  onChange={(e) => setCc(e.target.value)}
                  className="w-20 rounded-lg border border-orange/30 bg-white px-2 py-1.5 text-center text-sm font-black text-orange-dark outline-none dark:bg-slate-800"
                />
              </label>
              <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                {t("sim.ccHint")}
              </p>
            </div>
          )}

          {tc && (level === "baclibre" || weights.regional > 0) && (
            <div className="mb-3">
              <p className="mb-1 flex items-center justify-between text-xs font-bold text-navy dark:text-slate-100">
                {t("sim.regional")}
                <span className="text-[10px] text-slate-400">
                  {regionalAvg === null || regionalFilled === 0
                    ? "—"
                    : `${regionalAvg.toFixed(2)}/20`}
                </span>
              </p>
              {tc.regional.map((row, index) => (
                <ScoreRow
                  key={`r-${rowKey(row, index)}`}
                  row={row}
                  value={regional[rowKey(row, index)] ?? ""}
                  onChange={(value) =>
                    setRegional((current) => ({
                      ...current,
                      [rowKey(row, index)]: value,
                    }))
                  }
                  lang={state.lang}
                  placeholder="—"
                  coefficientLabel={t("sim.coeff")}
                />
              ))}
            </div>
          )}

          {tc && (level === "baclibre" || weights.national > 0) && (
            <div>
              <p className="mb-1 flex items-center justify-between text-xs font-bold text-navy dark:text-slate-100">
                {t("sim.national")}
                <span className="text-[10px] text-slate-400">
                  {nationalAvg === null || nationalFilled === 0
                    ? "—"
                    : `${nationalAvg.toFixed(2)}/20`}
                </span>
              </p>
              {tc.national.map((row, index) => (
                <ScoreRow
                  key={`n-${rowKey(row, index)}`}
                  row={row}
                  value={national[rowKey(row, index)] ?? ""}
                  onChange={(value) =>
                    setNational((current) => ({
                      ...current,
                      [rowKey(row, index)]: value,
                    }))
                  }
                  lang={state.lang}
                  placeholder="—"
                  coefficientLabel={t("sim.coeff")}
                />
              ))}
            </div>
          )}
        </section>

        <div className="space-y-3">
          <section className="card overflow-hidden">
            <div className="bg-navy p-4 text-white">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-300">
                {t("sim.projected")}
              </p>
              <p className="mt-1 text-4xl font-black">
                {projected.toFixed(2)}
                <span className="text-lg text-slate-300">/20</span>
              </p>
              <p className="mt-1 inline-flex rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-orange">
                {mentionLabel}
              </p>
            </div>
            <div
              className={cn(
                "grid gap-1 p-3 text-center text-[10px] font-semibold text-slate-500 dark:text-slate-400",
                weights.cc > 0 ? "grid-cols-3" : "grid-cols-2"
              )}
            >
              {weights.cc > 0 && (
                <div>
                  <p className="text-sm font-black text-navy dark:text-slate-100">
                    {cc ? Number(cc).toFixed(1) : "—"}
                  </p>
                  CC
                </div>
              )}
              <div>
                <p className="text-sm font-black text-navy dark:text-slate-100">
                  {regionalAvg === null || regionalFilled === 0
                    ? "—"
                    : regionalAvg.toFixed(2)}
                </p>
                {t("sim.regional")}
              </div>
              <div>
                <p className="text-sm font-black text-navy dark:text-slate-100">
                  {nationalAvg === null || nationalFilled === 0
                    ? "—"
                    : nationalAvg.toFixed(2)}
                </p>
                {t("sim.national")}
              </div>
            </div>
          </section>

          <section className="card p-4">
            <h2 className="mb-2 flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
              <Target className="h-4 w-4 text-orange" /> {t("sim.targets")}
            </h2>
            <div className="space-y-2">
              {targetRows.map(({ target, result }) => (
                <div
                  key={target}
                  className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-900"
                >
                  <span className="text-xs font-bold text-navy dark:text-slate-100">
                    {target}/20
                  </span>
                  <span
                    className={cn(
                      "text-[11px] font-bold",
                      result.reached
                        ? "text-emerald-600 dark:text-emerald-400"
                        : result.impossible
                          ? "text-rose-500"
                          : "text-orange-dark"
                    )}
                  >
                    {result.reached
                      ? t("sim.reached")
                      : result.impossible
                        ? t("sim.impossible")
                        : result.required === null
                          ? "—"
                          : `${t("sim.required")} ${Math.max(0, result.required).toFixed(2)}/20`}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-2 text-[10px] leading-snug text-slate-400 dark:text-slate-500">
              {t("sim.requiredHint")}
            </p>
          </section>
        </div>
      </div>

      <section className="card p-4">
        <h2 className="mb-2 flex items-center gap-1.5 text-sm font-extrabold text-navy dark:text-slate-100">
          <TrendingUp className="h-4 w-4 text-orange" /> {t("sim.leverage")}
        </h2>
        <div className="space-y-2">
          {leverage.map((item) => (
            <div key={item.key}>
              <div className="mb-1 flex items-center justify-between gap-2 text-[11px] font-semibold text-navy dark:text-slate-100">
                <span className="truncate">{labelFor(item.row, state.lang)}</span>
                <span className="shrink-0 text-slate-400">
                  ×{item.row.coeff} · {Math.round(item.share * 100)}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                <div
                  className="h-full rounded-full bg-orange"
                  style={{ width: `${Math.min(100, item.share * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="pb-2 text-center text-[10px] leading-snug text-slate-400 dark:text-slate-500">
        {t("sim.noteInfo")}
      </p>
    </div>
  );
}
