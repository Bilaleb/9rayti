"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ChevronRight, Clock } from "lucide-react";
import { useApp } from "@/lib/store";
import { SUBJECTS, contentLangFor, getLocalizedLesson, lessonsFor, pickFor } from "@/lib/content";
import { LEVEL_CHOICES, TRACKS, trackForLevel } from "@/lib/i18n";
import { coefficientForSubject, coefficientsForTrack, EXAM_SPLIT, moduleLabel } from "@/lib/content/curriculum";
import { cn, fmt } from "@/lib/utils";
import ProgressBar from "@/components/ProgressBar";
import { lessonTrapCount } from "@/lib/flagship/traps";

function LessonsContent() {
  const { state, t, ready } = useApp();
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState<string>(searchParams?.get("subject") || "all");
  useEffect(() => {
    const s = searchParams?.get("subject");
    if (s) setFilter(s);
  }, [searchParams]);

  if (!ready) return null;

  const all = lessonsFor(state.profile);
  const withLessons = SUBJECTS.filter((s) => all.some((l) => l.subject === s.id));
  const lessons = all.filter((l) => filter === "all" || l.subject === filter);

  const profile = state.profile;
  const level = profile?.level ?? "2bac";
  const track = profile?.track ?? "pc";
  const examType = level === "1bac" ? "regional" : "national";
  const isLibre = !!profile?.bacLibre;
  const langKey = state.lang === "ar" ? "ar" : "fr";
  const selectedSubject = filter !== "all" ? (filter as any) : null;
  const coeff = selectedSubject
    ? coefficientForSubject(track, selectedSubject, level)
    : undefined;
  // خيار عربي: PC/SVT titles and summaries show Arabic even in a French UI.
  const contentLang =
    state.lang === "ar" || (!!profile?.arabicOption && (track === "pc" || track === "svt"))
      ? "ar"
      : "fr";

  return (
    <div className="fade-up space-y-4">
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("lessons.title")}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{t("lessons.sub")}</p>
      </header>

      <div className="card flex flex-wrap items-center gap-2 p-3 text-xs font-bold text-navy dark:text-slate-100">
        <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1">
          {isLibre
            ? LEVEL_CHOICES.find((l) => l.id === "baclibre")?.label[state.lang]
            : level === "1bac"
              ? t("lessons.regional")
              : t("lessons.national")}
        </span>
        <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1">
          {TRACKS.find((tr) => tr.id === trackForLevel(profile?.bacLibre ? "baclibre" : profile?.level, track))?.label[state.lang] ?? track}
        </span>
        {selectedSubject && coeff !== undefined && (
          <span className="rounded-full bg-orange-soft dark:bg-orange-950/40 px-2.5 py-1 text-orange-dark">
            {t("lessons.coeff")} {coeff}
          </span>
        )}
        <span className="text-[10.5px] font-normal text-slate-500 dark:text-slate-400">
          {isLibre
            ? `${EXAM_SPLIT.regional[langKey]} · ${EXAM_SPLIT.national[langKey]}`
            : examType === "regional"
              ? EXAM_SPLIT.regional[langKey]
              : EXAM_SPLIT.national[langKey]}
        </span>
      </div>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition",
            filter === "all"
              ? "border-navy bg-navy text-white"
              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
          )}
        >
          {t("lessons.all")}
        </button>
        {withLessons.map((s) => (
          <button
            key={s.id}
            onClick={() => setFilter(s.id)}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-bold transition",
              filter === s.id
                ? "border-navy bg-navy text-white"
                : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            )}
          >
            {s.emoji} {pickFor(s.id, s.name, contentLangFor(state.lang, state.profile), state.profile?.track)}
          </button>
        ))}
      </div>

      {lessons.length === 0 && (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          {t("lessons.empty")}
        </div>
      )}

      <div className="space-y-4">
        {(() => {
          const groups = new Map<string, typeof lessons>();
          if (filter === "all") {
            for (const l of lessons) {
              const subject = SUBJECTS.find((s) => s.id === l.subject)!;
              const key = pickFor(l.subject, subject.name, contentLangFor(state.lang, state.profile), state.profile?.track);
              if (!groups.has(key)) groups.set(key, [] as any);
              groups.get(key)!.push(l);
            }
          } else {
            for (const l of lessons) {
              const key = l.module
                ? moduleLabel(l.module, state.lang)
                : t("lessons.module");
              if (!groups.has(key)) groups.set(key, [] as any);
              groups.get(key)!.push(l);
            }
          }
          return Array.from(groups.entries()).map(([mod, grp]) => {
            const grpDone = grp.filter((l) => state.completed.includes(l.slug)).length;
            const grpPct = grp.length ? Math.round((grpDone / grp.length) * 100) : 0;
            return (
            <section key={mod} className="space-y-2.5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-black uppercase tracking-wide text-orange">
                    {filter === "all" ? mod : `${t("lessons.module")} · ${mod}`}
                  </p>
                  <span className="shrink-0 text-[10.5px] font-bold text-slate-500 dark:text-slate-400">
                    {fmt(
                      filter === "all" ? t("lessons.progressSubject") : t("lessons.progressModule"),
                      { pct: grpPct }
                    )}
                  </span>
                </div>
                <ProgressBar value={grpPct} className="mt-1.5" />
              </div>
              {grp.map((lesson) => {
                const subject = SUBJECTS.find((s) => s.id === lesson.subject)!;
                const done = state.completed.includes(lesson.slug);
                const score = state.quiz[lesson.slug];
                const traps = lessonTrapCount(lesson.slug);
                const loc = getLocalizedLesson(lesson, {
                  uiLang: state.lang,
                  arabicOption: profile?.arabicOption,
                  track,
                });
                return (
                  <Link
                    key={lesson.slug}
                    href={`/lessons/${lesson.slug}`}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3.5 shadow-card"
                  >
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-lg"
                      style={{ background: subject.bg }}
                    >
                      {subject.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-sm font-bold leading-snug text-navy dark:text-slate-100">
                          {loc.title}
                        </h2>
                        {done && (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-slate-500 dark:text-slate-400">
                        {loc.summary}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 text-[10.5px] font-semibold text-slate-400 dark:text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {lesson.minutes}{" "}
                          {t("lessons.minutes")}
                        </span>
                        {lesson.examTag && (
                          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                            {lesson.examTag}
                          </span>
                        )}
                        {traps > 0 && (
                          <span className="rounded-full bg-orange-soft dark:bg-orange-950/40 px-1.5 py-0.5 text-[10px] font-bold text-orange-dark dark:text-orange">
                            {fmt(t("flag.radar.lessonCount"), { n: traps })}
                          </span>
                        )}
                        {score && (
                          <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 text-emerald-700 dark:text-emerald-300">
                            {t("lessons.score")} {score.score}/{score.total}
                          </span>
                        )}
                        {done && (
                          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5">
                            {t("lessons.done")}
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="mt-3 h-4 w-4 shrink-0 text-slate-300 dark:text-slate-400 rtl:rotate-180" />
                  </Link>
                );
              })}
            </section>
            );
          });
        })()}
      </div>
    </div>
  );
}

export default function LessonsPage() {
  return (
    <Suspense fallback={null}>
      <LessonsContent />
    </Suspense>
  );
}
