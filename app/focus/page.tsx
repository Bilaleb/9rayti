"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Pause, Play, X } from "lucide-react";
import { useApp } from "@/lib/store";
import { getLocalizedLesson, lessonsFor } from "@/lib/content";
import {
  FOCUS_LOGS_KEY,
  FOCUS_PRESETS,
  focusMinutesInLastDays,
  formatClock,
  type FocusAmbient,
  type FocusLinkedKind,
  type FocusLog,
  type FocusPresetId,
} from "@/lib/flagship/focus";
import { captureMistake } from "@/lib/flagship/vaultStore";
import { mergeByUpdatedAt, useFlagshipState } from "@/lib/flagship/storage";
import { selectQuickQuiz, type QuickQuizItem } from "@/lib/quick-quiz";
import MathText from "@/components/MathText";
import { fmt } from "@/lib/utils";

type Phase = "setup" | "running" | "paused" | "quiz" | "done";

export default function FocusPage() {
  const { state, t, saveQuiz, markStudyDone } = useApp();
  const lessons = lessonsFor(state.profile);
  const [phase, setPhase] = useState<Phase>("setup");
  const phaseRef = useRef<Phase>(phase);
  phaseRef.current = phase;
  const [presetId, setPresetId] = useState<FocusPresetId>("classic");
  const [kind, setKind] = useState<FocusLinkedKind>("free");
  const [lessonSlug, setLessonSlug] = useState("");
  const [ambient, setAmbient] = useState<FocusAmbient>("silence");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [quizItems, setQuizItems] = useState<QuickQuizItem[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const [finishedMinutes, setFinishedMinutes] = useState(0);
  const [finishedScore, setFinishedScore] = useState<{ score: number; total: number } | null>(null);
  const [soundNotice, setSoundNotice] = useState("");
  const tRef = useRef(t);
  tRef.current = t;
  const finishingRef = useRef(false);
  const quizLessonRef = useRef<{ slug: string; subject: any; title: string } | null>(null);
  const audioRef = useRef<{ ctx: AudioContext; source: AudioBufferSourceNode; gain: GainNode; mode: FocusAmbient } | null>(null);
  const wakeLockRef = useRef<{ released?: boolean; release?: () => Promise<void>; addEventListener?: (type: string, listener: () => void) => void } | null>(null);
  const { value: logs, setValue: setLogs } = useFlagshipState<FocusLog[]>(FOCUS_LOGS_KEY, "focusLogs", [], mergeByUpdatedAt);
  const preset = FOCUS_PRESETS.find((p) => p.id === presetId) ?? FOCUS_PRESETS[0];
  const contentLang = state.lang === "ar" ? "ar" : "fr";
  const linkedLesson = lessons.find((l) => l.slug === lessonSlug);
  const topicTitle = linkedLesson
    ? getLocalizedLesson(linkedLesson, {
        uiLang: state.lang,
        arabicOption: state.profile?.arabicOption,
        track: state.profile?.track,
      }).title
    : t(`flag.focus.${kind}`);
  const focusMinutes = focusMinutesInLastDays(logs);
  const q = quizItems[quizIndex];
  const elapsedMin = Math.max(0, Math.floor((preset.focusMin * 60 - secondsLeft) / 60));
  const ringProgress = preset.focusMin > 0 ? 1 - secondsLeft / (preset.focusMin * 60) : 0;

  // Pre-select a lesson when the student arrives from a lesson view.
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const lesson = params.get("lesson");
      const mode = params.get("kind");
      if (lesson && lessons.some((l) => l.slug === lesson)) {
        setLessonSlug(lesson);
        setKind(mode === "exercise" ? "exercise" : "lesson");
      } else if (mode === "bacblanc") setKind("bacblanc");
    } catch {
      /* ignore */
    }
    // Read the URL once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopAmbient = useCallback(() => {
    try {
      audioRef.current?.source.stop();
    } catch {
      /* ignore */
    }
    try {
      void audioRef.current?.ctx.close();
    } catch {
      /* ignore */
    }
    audioRef.current = null;
  }, []);

  const startAmbient = useCallback((mode: FocusAmbient) => {
    stopAmbient();
    if (mode === "silence") return;
    try {
      const Ctor = window.AudioContext || (window as any).webkitAudioContext;
      if (!Ctor) {
        setSoundNotice(tRef.current("flag.focus.soundUnsupported"));
        return;
      }
      const ctx = new Ctor() as AudioContext;
      const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        // Rain is brownish noise (softer); white noise stays flat.
        last = mode === "rain" ? (last + 0.02 * white) / 1.02 : white;
        data[i] = last * (mode === "rain" ? 3.2 : 0.35);
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      const gain = ctx.createGain();
      gain.gain.value = mode === "rain" ? 0.18 : 0.08;
      if (mode === "rain") {
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 900;
        source.connect(filter);
        filter.connect(gain);
      } else source.connect(gain);
      gain.connect(ctx.destination);
      source.start();
      // iOS Safari can start the context suspended. Resume it inside the
      // click path that called startAmbient, and also after a tab returns.
      if (ctx.state === "suspended") void ctx.resume().catch(() => {});
      audioRef.current = { ctx, source, gain, mode };
      setSoundNotice("");
    } catch {
      setSoundNotice(tRef.current("flag.focus.soundUnsupported"));
    }
  }, [stopAmbient]);

  // Ambient sound plays only while the timer is running. Starting sound in
  // the Start/Resume click handlers keeps iOS audio unlocked; this effect
  // handles phase changes and stops playback on pause, quiz, finish or exit.
  useEffect(() => {
    if (phase === "running" && ambient !== "silence") {
      if (!audioRef.current || audioRef.current.mode !== ambient) {
        startAmbient(ambient);
      }
    } else {
      stopAmbient();
    }
    return () => {
      if (phaseRef.current !== "running") stopAmbient();
    };
  }, [ambient, phase, startAmbient, stopAmbient]);

  // Screen Wake Lock while focusing (falls back silently if unavailable).
  useEffect(() => {
    if (phase !== "running") return;
    let cancelled = false;
    let requestInFlight = false;
    let reacquire = false;
    const request = async () => {
      if (cancelled || wakeLockRef.current) return;
      if (requestInFlight) {
        reacquire = true;
        return;
      }
      const wakeLock = (navigator as any).wakeLock;
      if (!wakeLock?.request) return;
      requestInFlight = true;
      try {
        const lock = await wakeLock.request("screen");
        if (cancelled) {
          void Promise.resolve(lock?.release?.()).catch(() => {});
          return;
        }
        if (wakeLockRef.current) {
          void Promise.resolve(lock?.release?.()).catch(() => {});
          return;
        }
        wakeLockRef.current = lock;
        lock?.addEventListener?.("release", () => {
          if (wakeLockRef.current === lock) wakeLockRef.current = null;
        });
      } catch {
        /* browser does not support Wake Lock or denied the request */
      } finally {
        requestInFlight = false;
        if (reacquire && !cancelled) {
          reacquire = false;
          void request();
        }
      }
    };
    void request();
    const onVisibility = () => {
      if (document.visibilityState !== "visible") return;
      if (phaseRef.current !== "running") return;
      const audio = audioRef.current;
      if (audio && audio.ctx.state === "suspended") {
        void audio.ctx.resume().catch(() => {});
      }
      void request();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibility);
      const lock = wakeLockRef.current;
      wakeLockRef.current = null;
      if (lock) {
        try {
          void Promise.resolve(lock.release?.()).catch(() => {});
        } catch {
          /* ignore release errors */
        }
      }
    };
  }, [phase]);

  useEffect(() => {
    document.body.classList.toggle("focus-active", phase !== "setup");
    return () => document.body.classList.remove("focus-active");
  }, [phase]);

  useEffect(() => () => stopAmbient(), [stopAmbient]);

  const logCompleted = useCallback((score?: number, total?: number) => {
    const now = new Date();
    const mins = preset.focusMin;
    setFinishedMinutes(mins);
    const entry: FocusLog = {
      id: `focus-${now.getTime()}`,
      date: now.toISOString().slice(0, 10),
      minutes: mins,
      targetMinutes: preset.focusMin,
      presetId,
      linkedKind: kind,
      lessonSlug: quizLessonRef.current?.slug,
      topicLabel: quizLessonRef.current?.title ?? topicTitle,
      quizScore: total ? score ?? 0 : undefined,
      quizTotal: total || undefined,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };
    setLogs((old) => [entry, ...old].slice(0, 500));
    markStudyDone();
    if (quizLessonRef.current && total) {
      saveQuiz(quizLessonRef.current.slug, score ?? 0, total);
    }
  }, [preset.focusMin, presetId, kind, topicTitle, setLogs, markStudyDone, saveQuiz]);

  const finishFocus = useCallback(() => {
    if (finishingRef.current) return;
    finishingRef.current = true;
    stopAmbient();
    setPhase("done");
    // Pick the linked lesson, or the first profile lesson that has a quiz.
    const fallback = lessons.find((l) => selectQuickQuiz(l, contentLang, 3).length > 0);
    const lesson = kind === "lesson" || kind === "exercise" ? linkedLesson ?? fallback : fallback;
    const items = lesson ? selectQuickQuiz(lesson, contentLang, 3) : [];
    if (lesson) {
      const title = getLocalizedLesson(lesson, {
        uiLang: state.lang,
        arabicOption: state.profile?.arabicOption,
        track: state.profile?.track,
      }).title;
      quizLessonRef.current = { slug: lesson.slug, subject: lesson.subject, title };
    } else quizLessonRef.current = null;

    if (items.length > 0) {
      setQuizItems(items);
      setQuizIndex(0);
      setQuizScore(0);
      setSelected(null);
      setFinishedScore(null);
      setPhase("quiz");
    } else {
      logCompleted();
      setFinishedScore(null);
      setPhase("done");
    }
  }, [stopAmbient, lessons, contentLang, kind, linkedLesson, state.lang, state.profile, logCompleted]);

  // Countdown + auto-finish at 00:00.
  useEffect(() => {
    if (phase !== "running") return;
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "running" && secondsLeft <= 0) finishFocus();
  }, [phase, secondsLeft, finishFocus]);

  const start = () => {
    finishingRef.current = false;
    setSecondsLeft(preset.focusMin * 60);
    setQuizItems([]);
    setQuizScore(0);
    setFinishedScore(null);
    setFinishedMinutes(0);
    setConfirmQuit(false);
    // Call inside the click so mobile browsers unlock audio playback.
    if (ambient !== "silence") startAmbient(ambient);
    setPhase("running");
  };

  const togglePause = () => {
    if (phase === "paused") {
      if (ambient !== "silence") startAmbient(ambient);
      setPhase("running");
    } else if (phase === "running") {
      setPhase("paused");
    }
  };

  const confirmQuitNow = () => {
    setConfirmQuit(false);
    stopAmbient();
    setPhase("setup");
    setSecondsLeft(preset.focusMin * 60);
    finishingRef.current = false;
  };

  const choose = (i: number) => {
    if (!q || selected !== null) return;
    setSelected(i);
    if (i === q.answer) {
      setQuizScore((old) => old + 1);
    } else if (state.profile) {
      captureMistake({
        questionId: `focus:${q.id}`,
        subject: q.subject,
        lessonId: q.lessonSlug,
        questionText: q.q,
        userWrongAnswer: q.options[i],
        correctAnswer: q.options[q.answer],
        explanation: q.explain,
        options: q.options,
        language: contentLang,
        level: state.profile.level,
        track: state.profile.track,
      });
    }
  };

  const nextQuiz = () => {
    if (quizIndex + 1 >= quizItems.length) {
      const total = quizItems.length;
      const score = quizScore;
      logCompleted(score, total);
      setFinishedScore({ score, total });
      setPhase("done");
    } else {
      setQuizIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const content = (
    <div className="mx-auto w-full max-w-xl space-y-4">
      {phase === "setup" && (
        <>
          <Link href="/more" className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-slate-500">
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />{t("common.back")}
          </Link>
          <header>
            <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("flag.focus.title")}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">{t("flag.focus.sub")}</p>
          </header>
          <section className="card space-y-3 p-4">
            <h2 className="text-xs font-extrabold">{t("flag.focus.preset")}</h2>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {FOCUS_PRESETS.map((p) => (
                <button key={p.id} onClick={() => setPresetId(p.id)} aria-pressed={presetId === p.id} className={`min-h-[48px] rounded-xl border px-2 text-xs font-bold ${presetId === p.id ? "border-orange bg-orange-soft text-orange-dark dark:bg-orange-950/30" : "border-slate-200 dark:border-slate-700"}`}>
                  {t(p.labelKey)}
                </button>
              ))}
            </div>
            <label className="block text-xs font-bold">
              {t("flag.focus.link")}
              <select value={kind} onChange={(e) => setKind(e.target.value as FocusLinkedKind)} className="input mt-1 min-h-[44px]">
                {(["free", "lesson", "exercise", "bacblanc"] as FocusLinkedKind[]).map((k) => (
                  <option key={k} value={k}>{t(`flag.focus.${k}`)}</option>
                ))}
              </select>
            </label>
            {(kind === "lesson" || kind === "exercise") && (
              <label className="block text-xs font-bold">
                {t("flag.focus.chooseLesson")}
                <select value={lessonSlug} onChange={(e) => setLessonSlug(e.target.value)} className="input mt-1 min-h-[44px]">
                  <option value="">—</option>
                  {lessons.map((l) => (
                    <option key={l.slug} value={l.slug}>{getLocalizedLesson(l, { uiLang: state.lang, arabicOption: state.profile?.arabicOption, track: state.profile?.track }).title}</option>
                  ))}
                </select>
              </label>
            )}
            <label className="block text-xs font-bold">
              {t("flag.focus.ambient")}
              <select value={ambient} onChange={(e) => setAmbient(e.target.value as FocusAmbient)} className="input mt-1 min-h-[44px]">
                {(["silence", "rain", "white"] as FocusAmbient[]).map((a) => (
                  <option key={a} value={a}>{t(`flag.focus.${a}`)}</option>
                ))}
              </select>
            </label>
            {soundNotice && <p role="status" className="text-[11px] font-semibold text-amber-700">{soundNotice}</p>}
            <button onClick={start} disabled={(kind === "lesson" || kind === "exercise") && !lessonSlug} className="btn-primary min-h-[48px] w-full">
              <Play className="h-4 w-4" />{t("flag.focus.start")}
            </button>
            <p className="text-center text-[10px] text-slate-500">{t("flag.focus.fullscreenHint")}</p>
          </section>
          <section className="card p-4">
            <p className="text-xs font-bold">{t("flag.focus.logTitle")}</p>
            <p className="mt-1 text-2xl font-black text-orange">{focusMinutes} min</p>
            <p className="text-xs text-slate-500">{fmt(t("flag.focus.logCount"), { n: logs.length })}</p>
          </section>
        </>
      )}

      {(phase === "running" || phase === "paused") && (
        <section className="flex min-h-[76dvh] flex-col items-center justify-center gap-5 rounded-3xl bg-navy p-5 text-center text-white shadow-card">
          <p className="text-[10px] font-bold uppercase tracking-wider text-orange">{t("flag.focus.fullscreenHint")}</p>
          <p className="max-w-full break-words text-sm font-bold text-slate-200">{topicTitle}</p>
          <div
            className="relative grid h-64 w-64 place-items-center rounded-full"
            style={{ background: `conic-gradient(#f97316 ${Math.max(0, Math.min(1, ringProgress)) * 360}deg, #334155 0deg)` }}
          >
            <div className="grid h-[14.2rem] w-[14.2rem] place-items-center rounded-full bg-navy">
              <span className="text-5xl font-black tabular-nums text-white" dir="ltr">{formatClock(secondsLeft)}</span>
            </div>
          </div>
          <p className="text-xs text-slate-300">{t(preset.labelKey)} · {phase === "paused" ? t("flag.focus.pause") : t("flag.focus.retentionBadge")}</p>
          {soundNotice && <p role="status" className="max-w-xs text-[11px] font-semibold text-amber-300">{soundNotice}</p>}
          <div className="flex w-full gap-2">
            <button onClick={togglePause} className="btn min-h-[48px] flex-1 bg-white text-navy">
              {phase === "paused" ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              {t(phase === "paused" ? "flag.focus.resume" : "flag.focus.pause")}
            </button>
            <button onClick={() => setConfirmQuit(true)} className="btn min-h-[48px] flex-1 bg-rose-600 text-white">
              <X className="h-4 w-4" />{t("flag.focus.quit")}
            </button>
          </div>
        </section>
      )}

      {phase === "quiz" && q && (
        <section className="card space-y-3 p-4">
          <p className="text-xs font-black uppercase tracking-wide text-orange">{t("flag.focus.quizTitle")} · {quizIndex + 1}/{quizItems.length}</p>
          <p className="text-[11px] text-slate-500">{t("flag.focus.quizSub")}</p>
          <MathText className="text-sm font-bold">{q.q}</MathText>
          <div className="space-y-2">
            {q.options.map((option, i) => {
              const revealed = selected !== null;
              const style = !revealed
                ? "border-slate-200 dark:border-slate-700"
                : i === q.answer
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30"
                  : i === selected
                    ? "border-rose-500 bg-rose-50 dark:bg-rose-950/30"
                    : "border-slate-200 dark:border-slate-700";
              return (
                <button key={i} onClick={() => choose(i)} disabled={revealed} className={`min-h-[44px] w-full rounded-xl border p-2.5 text-start text-xs ${style}`}>
                  <MathText className="text-inherit text-xs">{option}</MathText>
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <>
              <div dir={contentLang === "ar" ? "rtl" : "ltr"} className="rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-900">
                <MathText className="text-xs">{q.explain}</MathText>
              </div>
              <button onClick={nextQuiz} className="btn-primary min-h-[44px] w-full">
                {quizIndex + 1 >= quizItems.length ? t("flag.focus.finishSession") : t("lessons.next")}
              </button>
            </>
          )}
        </section>
      )}

      {phase === "done" && (
        <section className="card space-y-3 p-5 text-center">
          <h2 className="text-lg font-extrabold text-navy dark:text-slate-100">{t("flag.focus.quizDone")}</h2>
          {finishedScore && <p className="text-3xl font-black text-orange">{fmt(t("flag.focus.quizScore"), { x: finishedScore.score, n: finishedScore.total })}</p>}
          <p className="text-xs text-slate-500">{fmt(t("flag.focus.logged"), { min: finishedMinutes })}</p>
          <button onClick={() => { setPhase("setup"); setSecondsLeft(preset.focusMin * 60); setFinishedScore(null); }} className="btn-primary min-h-[44px] w-full">
            {t("flag.focus.newSession")}
          </button>
        </section>
      )}

      {confirmQuit && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[110] grid place-items-center bg-black/50 p-4">
          <div className="card w-full max-w-sm space-y-3 p-4">
            <h2 className="font-extrabold">{t("flag.focus.quitTitle")}</h2>
            <p className="text-sm">{fmt(t("flag.focus.quitBody"), { min: elapsedMin, obj: preset.focusMin })}</p>
            <div className="flex gap-2">
              <button onClick={() => setConfirmQuit(false)} className="btn-ghost min-h-[44px] flex-1 text-xs">{t("flag.focus.quitCancel")}</button>
              <button onClick={confirmQuitNow} className="btn min-h-[44px] flex-1 bg-rose-600 text-xs text-white">{t("flag.focus.quitConfirm")}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return phase === "setup" ? content : <div className="focus-overlay fixed inset-0 z-[90] overflow-y-auto bg-slate-50 p-4 pt-6 dark:bg-[#0f172a]">{content}</div>;
}
