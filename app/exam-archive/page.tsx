"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Archive,
  ArrowLeft,
  Check,
  FileCheck2,
  FileText,
  Info,
  RotateCcw,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  ARCHIVE_EVENT,
  DEFAULT_ARCHIVE_FILTERS,
  EXAM_ARCHIVE,
  archiveSubjects,
  archiveYears,
  filterArchiveEntries,
  loadArchiveDone,
  sortArchiveEntries,
  toggleArchiveDone,
  type ArchiveFiliere,
  type ArchiveFilters,
  type ArchiveLevel,
  type ArchiveSession,
  type ArchiveSubject,
} from "@/lib/exam-archive";

const SUBJECT_EMOJI: Record<ArchiveSubject, string> = {
  math: "📐",
  pc: "⚛️",
  svt: "🧬",
  philo: "💭",
  fr: "🇫🇷",
  ar: "📖",
  en: "🇬🇧",
  histgeo: "🗺️",
  eco: "📊",
  gestion: "📈",
  islamique: "🕌",
};

const LEVELS: ArchiveLevel[] = ["regional", "national", "baclibre"];
const FILIERES: ArchiveFiliere[] = ["sm", "pc", "svt", "se", "lettres"];
const SESSIONS: ArchiveSession[] = ["normale", "rattrapage"];

function FilterSelect({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={id} className="block min-w-0">
      <span className="mb-1 block text-[10px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">
        {label}
      </span>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="input min-h-[44px] w-full px-2 text-xs font-bold"
      >
        {children}
      </select>
    </label>
  );
}

export default function ExamArchivePage() {
  const { state, t, ready } = useApp();
  const [filters, setFilters] = useState<ArchiveFilters>(DEFAULT_ARCHIVE_FILTERS);
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    setDone(loadArchiveDone());
    const refresh = () => setDone(loadArchiveDone());
    window.addEventListener(ARCHIVE_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(ARCHIVE_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const years = useMemo(() => archiveYears(EXAM_ARCHIVE), []);
  const subjects = useMemo(() => archiveSubjects(EXAM_ARCHIVE), []);
  const filtered = useMemo(
    () => sortArchiveEntries(filterArchiveEntries(EXAM_ARCHIVE, filters)),
    [filters]
  );

  if (!ready) return null;

  const activeFilters = (Object.keys(DEFAULT_ARCHIVE_FILTERS) as (keyof ArchiveFilters)[]).some(
    (key) => filters[key] !== DEFAULT_ARCHIVE_FILTERS[key]
  );
  const total = filtered.length;
  const doneCount = filtered.filter((entry) => done.includes(entry.id)).length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const hasPendingCorrige = filtered.some((entry) => !entry.corrigeUrl);

  function levelLabel(level: ArchiveLevel): string {
    if (level === "regional") return t("archive.levelRegional");
    if (level === "national") return t("archive.levelNational");
    return t("archive.levelBacLibre");
  }

  function filiereLabel(filiere: ArchiveFiliere): string {
    if (filiere === "se") return t("archive.filiereSE");
    if (filiere === "lettres") return t("archive.filiereLettres");
    return filiere.toUpperCase();
  }

  function sessionLabel(session: ArchiveSession): string {
    return session === "normale" ? t("archive.sessionNormale") : t("archive.sessionRattrapage");
  }

  function setFilter<K extends keyof ArchiveFilters>(key: K, value: ArchiveFilters[K]) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
      <Link
        href="/exam"
        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("archive.backExam")}
      </Link>

      <header>
        <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
          <Archive className="h-5 w-5 text-orange" /> {t("archive.title")}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("archive.sub")}</p>
      </header>

      <section className="card p-4">
        <div className="grid grid-cols-2 gap-2.5">
          <FilterSelect
            id="archive-niveau"
            label={t("archive.niveau")}
            value={filters.level}
            onChange={(value) => setFilter("level", value as ArchiveLevel | "all")}
          >
            <option value="all">{t("archive.all")}</option>
            {LEVELS.map((level) => (
              <option key={level} value={level}>
                {levelLabel(level)}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            id="archive-filiere"
            label={t("archive.filiere")}
            value={filters.filiere}
            onChange={(value) => setFilter("filiere", value as ArchiveFiliere | "all")}
          >
            <option value="all">{t("archive.all")}</option>
            {FILIERES.map((filiere) => (
              <option key={filiere} value={filiere}>
                {filiereLabel(filiere)}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            id="archive-matiere"
            label={t("archive.matiere")}
            value={filters.subject}
            onChange={(value) => setFilter("subject", value as ArchiveSubject | "all")}
          >
            <option value="all">{t("archive.all")}</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {t(`archive.subj.${subject}`)}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            id="archive-annee"
            label={t("archive.annee")}
            value={String(filters.year)}
            onChange={(value) => setFilter("year", value === "all" ? "all" : Number(value))}
          >
            <option value="all">{t("archive.all")}</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </FilterSelect>

          <FilterSelect
            id="archive-session"
            label={t("archive.session")}
            value={filters.session}
            onChange={(value) => setFilter("session", value as ArchiveSession | "all")}
          >
            <option value="all">{t("archive.all")}</option>
            {SESSIONS.map((session) => (
              <option key={session} value={session}>
                {sessionLabel(session)}
              </option>
            ))}
          </FilterSelect>
        </div>

        {activeFilters && (
          <button
            type="button"
            onClick={() => setFilters(DEFAULT_ARCHIVE_FILTERS)}
            className="btn-ghost mt-3 min-h-[44px] w-full text-[11px]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t("archive.reset")}
          </button>
        )}
      </section>

      {hasPendingCorrige && (
        <p className="flex items-start gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-[10.5px] font-semibold leading-snug text-sky-800 dark:border-sky-900 dark:bg-sky-950/30 dark:text-sky-200">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{t("archive.note")}</span>
        </p>
      )}

      <div className="space-y-2 px-1">
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
          <span>{t("archive.results").replace("{n}", String(total))}</span>
          <span className="text-emerald-600 dark:text-emerald-400">
            {t("archive.progress")
              .replace("{done}", String(doneCount))
              .replace("{total}", String(total))}
          </span>
        </div>
        {total > 0 && (
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        )}
      </div>

      {total === 0 ? (
        <div className="card p-6 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            <Archive className="h-5 w-5" />
          </span>
          <p className="mt-3 text-sm font-extrabold text-navy dark:text-slate-100">
            {t("archive.empty")}
          </p>
          <p className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">
            {t("archive.emptySub")}
          </p>
          <button
            type="button"
            onClick={() => setFilters(DEFAULT_ARCHIVE_FILTERS)}
            className="btn-navy mt-4 min-h-[44px] w-full text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t("archive.reset")}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((entry) => {
            const isDone = done.includes(entry.id);
            return (
              <article
                key={entry.id}
                className={cn(
                  "card p-4 transition",
                  isDone &&
                    "border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/20"
                )}
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-lg dark:bg-slate-800">
                    {SUBJECT_EMOJI[entry.subject]}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-extrabold leading-snug text-navy dark:text-slate-100">
                      {t(`archive.subj.${entry.subject}`)}
                    </h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                      <span className="rounded-full bg-navy px-2 py-0.5 text-white dark:bg-slate-200 dark:text-navy">
                        {entry.year}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5",
                          entry.session === "normale"
                            ? "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300"
                            : "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300"
                        )}
                      >
                        {sessionLabel(entry.session)}
                      </span>
                      {entry.levels.includes("regional") && (
                        <span className="rounded-full bg-orange-soft px-2 py-0.5 text-orange-dark dark:bg-orange-950/40 dark:text-orange">
                          {t("archive.levelRegional")}
                        </span>
                      )}
                      {entry.levels.includes("national") && (
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {t("archive.levelNational")}
                        </span>
                      )}
                      {entry.filieres.map((filiere) => (
                        <span
                          key={filiere}
                          className="rounded-full border border-slate-200 px-2 py-0.5 text-slate-500 dark:border-slate-700 dark:text-slate-400"
                        >
                          {filiereLabel(filiere)}
                        </span>
                      ))}
                      {entry.region && (
                        <span className="rounded-full border border-slate-200 px-2 py-0.5 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                          {entry.region[state.lang]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a
                    href={entry.sujetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-navy px-2.5 text-center text-[11px] font-bold text-white active:scale-[0.98] dark:bg-slate-100 dark:text-navy"
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0" /> {t("archive.sujet")}
                  </a>
                  {entry.corrigeUrl ? (
                    <a
                      href={entry.corrigeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-orange px-2.5 text-center text-[11px] font-bold text-white active:scale-[0.98]"
                    >
                      <FileCheck2 className="h-3.5 w-3.5 shrink-0" /> {t("archive.corrige")}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-dashed border-slate-300 px-2.5 py-1 text-center text-[10.5px] font-bold leading-tight text-slate-400 dark:border-slate-700 dark:text-slate-500">
                      {t("archive.noCorrige")}
                    </span>
                  )}
                </div>

                <label
                  className={cn(
                    "mt-2 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-[11.5px] font-bold transition",
                    isDone
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300"
                      : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => setDone(toggleArchiveDone(entry.id))}
                    className="h-4 w-4 shrink-0 accent-emerald-600"
                  />
                  <span className="min-w-0 flex-1">{t("archive.markDone")}</span>
                  {isDone && <Check className="h-4 w-4 shrink-0" />}
                </label>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
