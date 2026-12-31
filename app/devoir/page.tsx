"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, Printer, Timer } from "lucide-react";
import MathText from "@/components/MathText";
import ProgressBar from "@/components/ProgressBar";
import { useApp } from "@/lib/store";
import { fmt } from "@/lib/utils";
import { ALL_LESSONS, lessonQuiz, lessonsFor, getLocalizedLesson } from "@/lib/content";
import { EXERCISES } from "@/lib/content/exercises";
import { getSubject } from "@/lib/content/subjects";
import {
  DEVOIRS_KEY,
  buildDevoir,
  formatDevoirClock,
  type Devoir,
  type DevoirCandidate,
  type DevoirDifficulty,
} from "@/lib/flagship/devoir";
import { captureMistake } from "@/lib/flagship/vaultStore";
import { mergeByUpdatedAt, useFlagshipState } from "@/lib/flagship/storage";

const durations = [45, 60, 120];

function collectCandidates(lessonSlugs: string[]): DevoirCandidate[] {
  const out: DevoirCandidate[] = [];
  for (const slug of lessonSlugs) {
    const lesson = ALL_LESSONS.find((l) => l.slug === slug);
    if (!lesson) continue;
    for (const ex of EXERCISES.filter((e) => e.lessonSlug === slug)) {
      out.push({
        id: ex.id,
        lessonSlug: ex.lessonSlug,
        lessonTitle: lesson.title,
        subject: ex.subject,
        title: ex.title,
        statement: ex.statement,
        solution: ex.solution,
        hints: ex.hints,
        difficulty: ex.difficulty,
        sourceKind: "exercise",
      });
    }
    const fr = lessonQuiz(lesson, "fr");
    const ar = lessonQuiz(lesson, "ar");
    fr.forEach((question, index) => {
      const arabic = ar[index];
      out.push({
        id: `quiz:${slug}:${index}`,
        lessonSlug: slug,
        lessonTitle: lesson.title,
        subject: lesson.subject,
        title: { fr: `Question ${index + 1}`, ar: `السؤال ${index + 1}` },
        statement: { fr: question.q, ar: arabic?.q ?? question.q },
        solution: {
          fr: `${question.options[question.answer]} — ${question.explain}`,
          ar: arabic
            ? `${arabic.options[arabic.answer]} — ${arabic.explain}`
            : `${question.options[question.answer]} — ${question.explain}`,
        },
        hints: {
          fr: [`Relis la leçon : ${lesson.title.fr}`],
          ar: [`راجع الدرس: ${lesson.title.ar || lesson.title.fr}`],
        },
        difficulty: index % 3 === 0 ? "easy" : index % 3 === 1 ? "medium" : "hard",
        sourceKind: "quiz",
      });
    });
  }
  return out;
}

export default function DevoirPage() {
  const { state, t } = useApp();
  const lang = state.lang;
  const available = lessonsFor(state.profile);
  const lessonList = available.length ? available : ALL_LESSONS;
  const subjects = Array.from(new Set(lessonList.map((l) => l.subject)));
  const [subject, setSubject] = useState<string>(subjects[0] ?? "math");
  const [selected, setSelected] = useState<string[]>([]);
  const [duration, setDuration] = useState(60);
  const [difficulty, setDifficulty] = useState<DevoirDifficulty>("standard");
  const [devoir, setDevoir] = useState<Devoir | null>(null);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showCorrection, setShowCorrection] = useState(false);
  const [seconds, setSeconds] = useState(3600);
  const [hintsOpen, setHintsOpen] = useState<string[]>([]);
  const [missed, setMissed] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const { value: saved, setValue: setSaved } = useFlagshipState<Devoir[]>(
    DEVOIRS_KEY,
    "devoirs",
    [],
    mergeByUpdatedAt
  );
  const selectedLessons = lessonList.filter((l) => l.subject === subject);
  const localizedTitle = (lesson: (typeof lessonList)[number]) =>
    getLocalizedLesson(lesson, {
      uiLang: lang,
      arabicOption: state.profile?.arabicOption,
      track: state.profile?.track,
    }).title;

  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      setSeconds((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setStarted(false);
          setSubmitted(true);
          setShowCorrection(true);
          setNotice(t("flag.devoir.submitAuto"));
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, submitted, t]);

  const toggleLesson = (slug: string) =>
    setSelected((old) =>
      old.includes(slug) ? old.filter((x) => x !== slug) : old.length >= 3 ? old : [...old, slug]
    );

  const generate = () => {
    if (selected.length < 2 || selected.length > 3) return;
    const lessonRows = selectedLessons.filter((l) => selected.includes(l.slug));
    const candidates = collectCandidates(selected);
    const built = buildDevoir({
      subject: subject as any,
      lessonSlugs: selected,
      lessonTitles: lessonRows.map((l) => l.title),
      candidates,
      durationMin: duration,
      difficulty,
      level: state.profile?.level,
      track: state.profile?.track,
    });
    if (!built) {
      setNotice(t("flag.devoir.empty"));
      return;
    }
    setDevoir(built);
    setSeconds(duration * 60);
    setStarted(false);
    setSubmitted(false);
    setShowCorrection(false);
    setHintsOpen([]);
    setMissed([]);
    setSaved((old) => [built, ...old.filter((d) => d.id !== built.id)].slice(0, 30));
    setNotice("");
  };

  const startExam = () => {
    if (!devoir) return;
    setSeconds(devoir.durationMin * 60);
    setStarted(true);
    setSubmitted(false);
    setShowCorrection(false);
    setNotice("");
  };

  const submit = () => {
    if (!devoir) return;
    setStarted(false);
    setSubmitted(true);
    setShowCorrection(true);
  };

  const revealCorrection = () => {
    if (!devoir) return;
    setStarted(false);
    setSubmitted(true);
    setShowCorrection(true);
  };

  const submitMissed = (exerciseId: string) => {
    if (!devoir || missed.includes(exerciseId)) return;
    const exercise = devoir.exercises.find((x) => x.id === exerciseId);
    if (!exercise) return;
    captureMistake({
      questionId: `devoir:${devoir.id}:${exerciseId}`,
      subject: exercise.subject,
      lessonId: exercise.lessonSlug,
      questionText: {
        fr: `${exercise.title.fr} — ${exercise.statement.fr}`,
        ar: `${exercise.title.ar || exercise.title.fr} — ${exercise.statement.ar || exercise.statement.fr}`,
      },
      userWrongAnswer: lang === "ar" ? "لم أتحكم في هذا التمرين" : "Exercice non maîtrisé",
      correctAnswer: exercise.solution[lang] || exercise.solution.fr,
      explanation: exercise.solution,
      language: lang,
      level: state.profile?.level,
      track: state.profile?.track,
    });
    setMissed((old) => [...old, exerciseId]);
    setNotice(t("flag.devoir.missedDone"));
  };

  const loadSaved = (item: Devoir) => {
    setDevoir(item);
    setSubject(item.subject);
    setSelected(item.lessonSlugs);
    setDuration(item.durationMin);
    setDifficulty(item.difficulty);
    setSeconds(item.durationMin * 60);
    setStarted(false);
    setSubmitted(true);
    setShowCorrection(true);
    setMissed([]);
    setHintsOpen([]);
    setNotice("");
  };

  const reset = () => {
    setDevoir(null);
    setStarted(false);
    setSubmitted(false);
    setShowCorrection(false);
    setMissed([]);
    setHintsOpen([]);
    setNotice("");
  };

  return (
    <>
      <div className="lesson-screen fade-up space-y-4">
        <Link href="/exam" className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />{t("common.back")}
        </Link>
        <header>
          <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("flag.devoir.title")}</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{t("flag.devoir.cardSub")}</p>
        </header>

        {!devoir && (
          <section className="card space-y-3 p-4">
            <div className="flex flex-wrap gap-2 text-[10px] font-bold text-orange">
              <span>1. {t("flag.devoir.step1")}</span><span>→</span>
              <span>2. {t("flag.devoir.step2")}</span><span>→</span>
              <span>3. {t("flag.devoir.step3")}</span>
            </div>
            <label className="block text-xs font-bold">
              {t("flag.devoir.chooseSubject")}
              <select
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setSelected([]);
                  setDevoir(null);
                  setNotice("");
                }}
                className="input mt-1 min-h-[44px]"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>{getSubject(s as any).name[lang]}</option>
                ))}
              </select>
            </label>
            <div>
              <p className="text-xs font-bold">{t("flag.devoir.chooseLessons")}</p>
              <p className="text-[10px] text-slate-500">{t("flag.devoir.lessonsHint")} · {selected.length}/3</p>
              {!selectedLessons.length && <p className="mt-2 text-xs text-slate-500">{t("flag.devoir.noLessons")}</p>}
              <div className="mt-2 max-h-72 space-y-1 overflow-y-auto">
                {selectedLessons.map((lesson) => {
                  const active = selected.includes(lesson.slug);
                  return (
                    <button
                      key={lesson.slug}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleLesson(lesson.slug)}
                      className={`flex min-h-[44px] w-full items-start gap-2 rounded-xl border px-3 py-2 text-start text-xs ${active ? "border-orange bg-orange-soft dark:bg-orange-950/30" : "border-slate-200 dark:border-slate-700"}`}
                    >
                      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded border ${active ? "border-orange" : "border-slate-300"}`}>
                        {active && <Check className="h-4 w-4 text-orange" />}
                      </span>
                      <span className="min-w-0 flex-1">{localizedTitle(lesson)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <label className="block text-xs font-bold">
              {t("flag.devoir.duration")}
              <select value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="input mt-1 min-h-[44px]">
                {durations.map((d) => (
                  <option key={d} value={d}>{t(d === 45 ? "flag.devoir.min45" : d === 60 ? "flag.devoir.min60" : "flag.devoir.min120")}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-bold">
              {t("flag.devoir.difficulty")}
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as DevoirDifficulty)} className="input mt-1 min-h-[44px]">
                <option value="standard">{t("flag.devoir.standard")}</option>
                <option value="exigeant">{t("flag.devoir.exigeant")}</option>
              </select>
            </label>
            {selected.length < 2 && <p className="text-xs text-amber-700">{t("flag.devoir.needLessons")}</p>}
            <button
              type="button"
              disabled={selected.length < 2 || selected.length > 3}
              onClick={generate}
              className="btn-primary min-h-[48px] w-full"
            >
              {t("flag.devoir.generate")}
            </button>
          </section>
        )}

        {devoir && (
          <section className="card space-y-4 p-4" dir={lang === "ar" ? "rtl" : "ltr"}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h2 className="text-base font-extrabold text-navy dark:text-slate-100">{t("flag.devoir.examHeader")}</h2>
                <p className="mt-1 text-xs text-slate-500">
                  {getSubject(devoir.subject).name[lang]} · {devoir.lessonTitles.map((x) => x[lang] || x.fr).join(" · ")}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-orange-soft px-3 py-1 text-xs font-black text-orange-dark">
                {fmt(t("flag.devoir.total"), { n: devoir.totalPoints })}
              </span>
            </div>

            {!started && !submitted && (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={startExam} className="btn-primary min-h-[48px] flex-1">{t("flag.devoir.start")}</button>
                <button type="button" onClick={revealCorrection} className="btn-ghost min-h-[48px] flex-1 text-xs">{t("flag.devoir.showCorrection")}</button>
              </div>
            )}

            {started && !submitted && (
              <div className="sticky top-2 z-10 space-y-2 rounded-xl bg-navy p-3 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs"><Timer className="h-4 w-4 text-orange" />{t("flag.devoir.timeLeft")}</span>
                  <b className="tabular-nums" dir="ltr">{formatDevoirClock(seconds)}</b>
                </div>
                <ProgressBar value={devoir.durationMin ? ((devoir.durationMin * 60 - seconds) / (devoir.durationMin * 60)) * 100 : 0} />
              </div>
            )}

            {submitted && (
              <div className="rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200">
                <b>{t("flag.devoir.doneTitle")}</b><p>{t("flag.devoir.doneSub")}</p>
              </div>
            )}
            {!submitted && started && (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={submit} className="btn-primary min-h-[48px] flex-1">{t("flag.devoir.submit")}</button>
                <button type="button" onClick={revealCorrection} className="btn-ghost min-h-[48px] flex-1 text-xs">{t("flag.devoir.showCorrection")}</button>
              </div>
            )}

            {(started || submitted) && (
              <>
                <div className="space-y-3">
                  {devoir.exercises.map((ex, i) => {
                    const title = ex.title[lang] || ex.title.fr;
                    const statement = ex.statement[lang] || ex.statement.fr;
                    const solution = ex.solution[lang] || ex.solution.fr;
                    const hintList = ex.hints[lang] ?? ex.hints.fr;
                    const hintOpen = hintsOpen.includes(ex.id);
                    return (
                      <article key={ex.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-extrabold">{title || fmt(t("flag.devoir.exercise"), { i: i + 1 })}</h3>
                          <span className="shrink-0 rounded-full bg-orange-soft px-2 py-1 text-[10px] font-bold text-orange-dark">
                            {fmt(t("flag.devoir.points"), { n: ex.points })}
                          </span>
                        </div>
                        <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">{t("flag.devoir.statement")}</p>
                        <MathText className="text-xs">{statement}</MathText>
                        {!submitted && (
                          <div className="mt-2">
                            <button
                              type="button"
                              onClick={() => setHintsOpen((old) => old.includes(ex.id) ? old.filter((x) => x !== ex.id) : [...old, ex.id])}
                              className="btn-ghost min-h-[44px] w-full text-xs"
                            >
                              {t(hintOpen ? "flag.devoir.hideHint" : "flag.devoir.showHint")}
                            </button>
                            {hintOpen && <div className="mt-2 rounded-lg bg-amber-50 p-2 text-xs text-amber-900 dark:bg-amber-950/20 dark:text-amber-100">{hintList.map((hint, index) => <MathText key={index} className="text-inherit text-xs">{hint}</MathText>)}</div>}
                          </div>
                        )}
                        {submitted && showCorrection && (
                          <div className="mt-2 rounded-lg bg-emerald-50 p-2 dark:bg-emerald-950/20">
                            <p className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                              {t("flag.devoir.correction")} · {t("flag.devoir.bareme")} {ex.points}/{devoir.totalPoints}
                            </p>
                            <MathText className="text-xs">{solution}</MathText>
                            <button
                              type="button"
                              disabled={missed.includes(ex.id)}
                              onClick={() => submitMissed(ex.id)}
                              className="btn-ghost mt-2 min-h-[44px] w-full text-[10px]"
                            >
                              {missed.includes(ex.id) ? t("flag.devoir.missedDone") : t("flag.devoir.missed")}
                            </button>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-2">
                  {submitted && (
                    <button type="button" onClick={() => setShowCorrection((v) => !v)} className="btn-ghost min-h-[44px] flex-1 text-xs">
                      {t(showCorrection ? "flag.devoir.hideCorrection" : "flag.devoir.showCorrection")}
                    </button>
                  )}
                  <button type="button" onClick={() => window.print()} className="btn-ghost min-h-[44px] flex-1 text-xs">
                    <Printer className="h-4 w-4" />{t("flag.devoir.print")}
                  </button>
                  <button type="button" onClick={reset} className="btn-ghost min-h-[44px] flex-1 text-xs">{t("flag.devoir.new")}</button>
                </div>
              </>
            )}
          </section>
        )}

        {saved.length > 0 && (
          <section className="card space-y-2 p-4">
            <h2 className="text-xs font-extrabold">{t("flag.devoir.saved")}</h2>
            {saved.filter((x) => x.id !== devoir?.id).map((item) => (
              <button key={item.id} onClick={() => loadSaved(item)} className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-start text-xs dark:bg-slate-900">
                <span>{getSubject(item.subject).name[lang]} · {item.lessonSlugs.length} · {new Date(item.createdAt).toLocaleDateString(lang === "ar" ? "ar-MA" : "fr-FR")}</span>
                <span className="font-bold text-orange-dark">{t("flag.devoir.reopen")}</span>
              </button>
            ))}
          </section>
        )}
        {notice && <p role="status" className="text-center text-xs font-bold text-emerald-700">{notice}</p>}
      </div>

      {devoir && (
        <section className="print-sheet devoir-print" dir={lang === "ar" ? "rtl" : "ltr"}>
          <div className="print-head">
            <span>{t("flag.devoir.printHeader")}</span>
            <span>{getSubject(devoir.subject).name[lang]}</span>
          </div>
          <h1 className="print-title">{getSubject(devoir.subject).name[lang]} — {devoir.lessonTitles.map((x) => x[lang] || x.fr).join(" · ")}</h1>
          <p className="print-verified">
            {t("flag.devoir.min60") === "1h" ? "" : ""}
            {devoir.durationMin} {t("common.min")} · {fmt(t("flag.devoir.total"), { n: devoir.totalPoints })} · {devoir.difficulty === "exigeant" ? t("flag.devoir.exigeant") : t("flag.devoir.standard")}
          </p>
          <div className="print-body">
            {devoir.exercises.map((ex, i) => (
              <article key={ex.id} className="mb-4">
                <h2 className="text-sm font-extrabold">
                  {fmt(t("flag.devoir.exercise"), { i: i + 1 })} — {fmt(t("flag.devoir.points"), { n: ex.points })}
                </h2>
                <MathText>{ex.statement[lang] || ex.statement.fr}</MathText>
                {submitted && showCorrection && (
                  <div className="mt-2">
                    <p className="text-xs font-bold">{t("flag.devoir.correction")} · {t("flag.devoir.bareme")} {ex.points}/{devoir.totalPoints}</p>
                    <MathText>{ex.solution[lang] || ex.solution.fr}</MathText>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
