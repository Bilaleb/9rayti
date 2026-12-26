"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Archive,
  ArrowLeft,
  Check,
  ExternalLink,
  FileCheck2,
  FileText,
  Info,
  Pause,
  Play,
  RotateCcw,
  Timer,
  X,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/utils";
import VerifiedBadge from "@/components/VerifiedBadge";
import {
  ARCHIVE_EVENT,
  DEFAULT_ARCHIVE_FILTERS,
  EXAM_ARCHIVE,
  archiveCorrigeUrl,
  archiveDurationMin,
  archiveLang,
  archiveMirrorName,
  archiveSourceKind,
  archiveVerified,
  archiveSubjects,
  archiveYears,
  examTimerPhase,
  filterArchiveEntries,
  formatExamClock,
  formatExamDuration,
  loadArchiveDone,
  sortArchiveEntries,
  toggleArchiveDone,
  type ArchiveFiliere,
  type ArchiveFilters,
  type ArchiveLang,
  type ArchiveLevel,
  type ArchiveSession,
  type ArchiveSubject,
  type ExamArchiveEntry,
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
const LANGS: ArchiveLang[] = ["fr", "ar"];

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-3.5 text-[11px] font-bold transition active:scale-[0.97]",
        active
          ? "border-navy bg-navy text-white dark:border-slate-100 dark:bg-slate-100 dark:text-navy"
          : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
      )}
    >
      {children}
    </button>
  );
}

function PillRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <div className="-mx-1 flex min-w-0 gap-2 overflow-x-auto px-1 pb-1">{children}</div>
    </div>
  );
}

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
      <span className="mb-1 block text-[10px] font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">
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

function ReaderView({
  entry,
  onClose,
}: {
  entry: ExamArchiveEntry;
  onClose: () => void;
}) {
  const { state, t } = useApp();
  const totalSeconds = archiveDurationMin(entry) * 60;
  const corrigeUrl = archiveCorrigeUrl(entry);
  const [timerOn, setTimerOn] = useState(false);
  const [remaining, setRemaining] = useState(totalSeconds);
  const [running, setRunning] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!running || !timerOn) return;
    const id = setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, timerOn]);

  const phase = examTimerPhase(remaining);

  function toggleTimerMode() {
    setTimerOn((on) => {
      const next = !on;
      setRunning(false);
      setRemaining(totalSeconds);
      return next;
    });
  }

  function toggleRun() {
    if (remaining <= 0) {
      setRemaining(totalSeconds);
      setRunning(true);
      return;
    }
    setRunning((value) => !value);
  }

  function resetTimer() {
    setRunning(false);
    setRemaining(totalSeconds);
  }

  function openCorrige() {
    if (!corrigeUrl) return;
    if (timerOn && remaining > 0) {
      setConfirmOpen(true);
      return;
    }
    window.open(corrigeUrl, "_blank", "noopener,noreferrer");
  }

  function openCorrigeNow() {
    setConfirmOpen(false);
    if (corrigeUrl) {
      window.open(corrigeUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div
      dir={state.lang === "ar" ? "rtl" : "ltr"}
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-50 dark:bg-slate-900"
      role="dialog"
      aria-modal="true"
      aria-label={t("archive.readerTitle")}
    >
      {/* Opaque sticky header so the timer stays legible while scrolling. */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto max-w-3xl space-y-2 px-3 py-2.5">
          <div className="flex items-start gap-2">
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="btn-ghost min-h-[44px] shrink-0 px-3 text-[11px]"
            >
              <X className="h-4 w-4" /> {t("archive.readerBack")}
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-extrabold text-navy dark:text-slate-100">
                {t(`archive.subj.${entry.subject}`)} · {entry.year} ·{" "}
                {entry.session === "normale"
                  ? t("archive.sessionNormale")
                  : t("archive.sessionRattrapage")}
              </p>
              <p className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
                {t("archive.officialDuration").replace(
                  "{d}",
                  formatExamDuration(archiveDurationMin(entry))
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              role="switch"
              aria-checked={timerOn}
              onClick={toggleTimerMode}
              className={cn(
                "min-h-[44px] rounded-xl border px-3 text-[11px] font-bold transition",
                timerOn
                  ? "border-orange bg-orange-soft text-navy dark:bg-orange-950/50 dark:text-orange"
                  : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              <Timer className="me-1 inline h-3.5 w-3.5" /> {t("archive.timerMode")}
            </button>

            {timerOn && (
              <div className="flex min-w-0 flex-wrap items-center gap-1.5">
                <span
                  dir="ltr"
                  aria-live="polite"
                  className={cn(
                    "inline-flex min-h-[44px] items-center rounded-xl px-3 font-mono text-base font-black tabular-nums",
                    phase === "done"
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200"
                      : phase === "warning"
                        ? "bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200"
                        : "bg-navy text-white dark:bg-slate-800 dark:text-slate-100"
                  )}
                >
                  {formatExamClock(remaining)}
                </span>
                <button
                  type="button"
                  onClick={toggleRun}
                  aria-label={
                    running
                      ? t("archive.timerPause")
                      : phase === "done"
                        ? t("archive.timerReset")
                        : t("archive.timerStart")
                  }
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl bg-orange px-3 text-[11px] font-bold text-navy dark:bg-orange"
                >
                  {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {running ? t("archive.timerPause") : t("archive.timerStart")}
                </button>
                <button
                  type="button"
                  onClick={resetTimer}
                  aria-label={t("archive.timerReset")}
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-200 px-3 text-[11px] font-bold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> {t("archive.timerReset")}
                </button>
              </div>
            )}
          </div>

          {timerOn && phase === "warning" && (
            <p
              role="status"
              className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
            >
              ⚠ {t("archive.timerWarn")} · {formatExamClock(remaining)}
            </p>
          )}
          {timerOn && phase === "done" && (
            <p
              role="status"
              className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
            >
              ✓ {t("archive.timerUp")}
            </p>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-3 px-3 py-4">
        <div className="flex flex-wrap items-center gap-2">
          {archiveVerified(entry) ? (
            <VerifiedBadge lang={state.lang} sourceLabel={t("archive.verifiedSource")} />
          ) : (
            <span className="inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200">
              {t("archive.mirror")} · {archiveMirrorName(entry)}
            </span>
          )}
          <a
            href={entry.sujetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost min-h-[44px] flex-1 px-3 text-[11px]"
          >
            <ExternalLink className="h-3.5 w-3.5" /> {t("archive.openPdf")}
          </a>
          {corrigeUrl ? (
            <button
              type="button"
              onClick={openCorrige}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-orange px-3 text-[11px] font-bold text-navy active:scale-[0.98]"
            >
              <FileCheck2 className="h-3.5 w-3.5" /> {t("archive.corrige")}
            </button>
          ) : (
            <span className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl border border-dashed border-slate-300 px-3 text-[10.5px] font-bold text-slate-500 dark:border-slate-700 dark:text-slate-400">
              {t("archive.noCorrige")}
            </span>
          )}
        </div>

        <div className="card overflow-hidden">
          <iframe
            src={entry.sujetUrl}
            title={`${t("archive.readerTitle")} · ${t(`archive.subj.${entry.subject}`)} ${entry.year}`}
            className="h-[65vh] w-full bg-white"
          />
        </div>
      </main>

      {confirmOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="corrige-warn-title"
        >
          <div className="card w-full max-w-sm p-5">
            <p
              id="corrige-warn-title"
              className="text-sm font-extrabold text-navy dark:text-slate-100"
            >
              {t("archive.corrigeWarnTitle")}
            </p>
            <p className="mt-1.5 text-xs leading-snug text-slate-600 dark:text-slate-300">
              {t("archive.corrigeWarnBody")}
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="btn-ghost min-h-[44px] flex-1 text-xs"
              >
                {t("archive.corrigeWarnNo")}
              </button>
              <button
                type="button"
                onClick={openCorrigeNow}
                className="btn-primary min-h-[44px] flex-1 text-xs"
              >
                {t("archive.corrigeWarnYes")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ExamArchivePage() {
  const { state, t, ready } = useApp();
  const [filters, setFilters] = useState<ArchiveFilters>(DEFAULT_ARCHIVE_FILTERS);
  const [done, setDone] = useState<string[]>([]);
  const [reader, setReader] = useState<ExamArchiveEntry | null>(null);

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

  if (!ready) return null;

  const years = archiveYears(EXAM_ARCHIVE);
  const subjects = archiveSubjects(EXAM_ARCHIVE);
  const filtered = sortArchiveEntries(filterArchiveEntries(EXAM_ARCHIVE, filters));

  const activeFilters = (Object.keys(DEFAULT_ARCHIVE_FILTERS) as (keyof ArchiveFilters)[]).some(
    (key) => filters[key] !== DEFAULT_ARCHIVE_FILTERS[key]
  );
  const total = filtered.length;
  const doneCount = filtered.filter((entry) => done.includes(entry.id)).length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  const hasPendingCorrige = filtered.some((entry) => !archiveCorrigeUrl(entry));

  function levelLabel(level: ArchiveLevel): string {
    if (level === "regional") return t("archive.levelRegional");
    if (level === "national") return t("archive.levelNational");
    return t("archive.levelBacLibre");
  }

  function filiereLabel(filiere: ArchiveFiliere): string {
    if (filiere === "sm") return t("archive.filiereSM");
    if (filiere === "pc") return t("archive.filierePC");
    if (filiere === "svt") return t("archive.filiereSVT");
    if (filiere === "se") return t("archive.filiereSE");
    return t("archive.filiereLettres");
  }

  function sessionLabel(session: ArchiveSession): string {
    return session === "normale" ? t("archive.sessionNormale") : t("archive.sessionRattrapage");
  }

  function setFilter<K extends keyof ArchiveFilters>(key: K, value: ArchiveFilters[K]) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function resetFilters() {
    setFilters(DEFAULT_ARCHIVE_FILTERS);
  }

  return (
    <div className="fade-up space-y-4" dir={state.lang === "ar" ? "rtl" : "ltr"}>
      <Link
        href="/exam"
        className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-400"
      >
        <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" /> {t("archive.backExam")}
      </Link>

      <header className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h1 className="flex items-center gap-2 text-xl font-extrabold text-navy dark:text-slate-100">
            <Archive className="h-5 w-5 shrink-0 text-orange" /> {t("archive.title")}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t("archive.sub")}</p>
        </div>
        <span className="inline-flex min-h-[32px] shrink-0 items-center rounded-full bg-orange-soft px-3 text-[11px] font-extrabold text-navy dark:bg-orange-950/50 dark:text-orange">
          {t("archive.results").replace("{n}", String(total))}
        </span>
      </header>

      <section className="card space-y-3 p-4">
        <PillRow label={t("archive.filiere")}>
          <Pill active={filters.filiere === "all"} onClick={() => setFilter("filiere", "all")}>
            {t("archive.all")}
          </Pill>
          {FILIERES.map((filiere) => (
            <Pill
              key={filiere}
              active={filters.filiere === filiere}
              onClick={() => setFilter("filiere", filiere)}
            >
              {filiereLabel(filiere)}
            </Pill>
          ))}
        </PillRow>

        <PillRow label={t("archive.annee")}>
          <Pill active={filters.year === "all"} onClick={() => setFilter("year", "all")}>
            {t("archive.all")}
          </Pill>
          {years.map((year) => (
            <Pill
              key={year}
              active={filters.year === year}
              onClick={() => setFilter("year", year)}
            >
              {year}
            </Pill>
          ))}
        </PillRow>

        <PillRow label={t("archive.session")}>
          <Pill active={filters.session === "all"} onClick={() => setFilter("session", "all")}>
            {t("archive.all")}
          </Pill>
          {SESSIONS.map((session) => (
            <Pill
              key={session}
              active={filters.session === session}
              onClick={() => setFilter("session", session)}
            >
              {sessionLabel(session)}
            </Pill>
          ))}
        </PillRow>

        <PillRow label={t("archive.lang")}>
          <Pill active={filters.lang === "all"} onClick={() => setFilter("lang", "all")}>
            {t("archive.all")}
          </Pill>
          {LANGS.map((lang) => (
            <Pill
              key={lang}
              active={filters.lang === lang}
              onClick={() => setFilter("lang", lang)}
            >
              {lang === "fr" ? "FR" : "AR"}
            </Pill>
          ))}
        </PillRow>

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
        </div>

        {(activeFilters || total === 0) && (
          <button
            type="button"
            onClick={resetFilters}
            className="btn-ghost min-h-[44px] w-full text-[11px]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t("archive.reset")}
          </button>
        )}
      </section>

      {hasPendingCorrige && total > 0 && (
        <p className="flex items-start gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-[10.5px] font-semibold leading-snug text-sky-800 dark:border-sky-900 dark:bg-sky-950/30 dark:text-sky-200">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{t("archive.note")}</span>
        </p>
      )}

      <div className="space-y-2 px-1">
        <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
          <span>{t("archive.count").replace("{n}", String(total))}</span>
          <span className="text-emerald-700 dark:text-emerald-300">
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
            onClick={resetFilters}
            className="btn-navy mt-4 min-h-[44px] w-full text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {t("archive.reset")}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((entry) => {
            const isDone = done.includes(entry.id);
            const corrigeUrl = archiveCorrigeUrl(entry);
            const sourceKind = archiveSourceKind(entry);
            const isVerified = archiveVerified(entry);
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
                            ? "bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300"
                            : "bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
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
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {t("archive.levelNational")}
                        </span>
                      )}
                      {entry.filieres.map((filiere) => (
                        <span
                          key={filiere}
                          className="rounded-full border border-slate-200 px-2 py-0.5 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                        >
                          {filiereLabel(filiere)}
                        </span>
                      ))}
                      <span className="rounded-full border border-slate-200 px-2 py-0.5 text-slate-600 dark:border-slate-700 dark:text-slate-300">
                        {archiveLang(entry).toUpperCase()}
                      </span>
                      {entry.region && (
                        <span className="rounded-full border border-slate-200 px-2 py-0.5 text-slate-600 dark:border-slate-700 dark:text-slate-300">
                          {entry.region[state.lang]}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {isVerified ? (
                        <VerifiedBadge
                          lang={state.lang}
                          sourceLabel={t("archive.verifiedSource")}
                        />
                      ) : (
                        <span className="inline-flex max-w-full flex-wrap items-center rounded-full border border-slate-300 bg-slate-100 px-2 py-0.5 text-[10px] font-bold leading-tight text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200">
                          {sourceKind === "official"
                            ? t("archive.verifiedSource")
                            : `${t("archive.mirror")} · ${archiveMirrorName(entry)}`}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setReader(entry)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-navy px-2.5 text-center text-[11px] font-bold text-white active:scale-[0.98] dark:bg-slate-100 dark:text-navy"
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0" /> {t("archive.sujet")}
                  </button>
                  {corrigeUrl ? (
                    <a
                      href={corrigeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-orange px-2.5 text-center text-[11px] font-bold text-navy active:scale-[0.98]"
                    >
                      <FileCheck2 className="h-3.5 w-3.5 shrink-0" /> {t("archive.corrige")}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-dashed border-slate-300 px-2.5 py-1 text-center text-[10.5px] font-bold leading-tight text-slate-500 dark:border-slate-700 dark:text-slate-400">
                      {t("archive.noCorrige")}
                    </span>
                  )}
                </div>

                <label
                  className={cn(
                    "mt-2 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-[11.5px] font-bold transition",
                    isDone
                      ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200"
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

      {reader && <ReaderView entry={reader} onClose={() => setReader(null)} />}
    </div>
  );
}
