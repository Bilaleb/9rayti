"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BookmarkPlus,
  Camera,
  CirclePlus,
  ImagePlus,
  Lightbulb,
  Loader2,
  Mic,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { SkeletonLines } from "@/components/Skeleton";
import { SUBJECTS, contentLangFor, pickFor, findLesson, lessonAllowedForProfile } from "@/lib/content";
import { weakSubjects } from "@/lib/weakTopics";
import type { SubjectId } from "@/lib/types";
import MathText from "@/components/MathText";
import { compressImage, cn } from "@/lib/utils";
import { getNote, setNote } from "@/lib/bookmarks";
import { addMistakes } from "@/lib/mistakes";
import { addAiNote } from "@/lib/aiNotes";
import { findGroundingSources, type GroundingSource } from "@/lib/grounding";

type Msg = {
  role: "user" | "assistant";
  content: string;
  image?: string;
  hintFirst?: boolean;
  sources?: GroundingSource[];
};

type SendOpts = {
  imageOverride?: string;
  hintFirstOverride?: boolean;
  hideImage?: boolean;
};

function ChatContent() {
  const { state, t, isOnline, ready } = useApp();
  const searchParams = useSearchParams();
  const [subject, setSubject] = useState<SubjectId | null>(null);
  const [contextText, setContextText] = useState<string | null>(null);
  const [paramsReady, setParamsReady] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [lessonSlug, setLessonSlug] = useState<string | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [saved, setSaved] = useState<Record<number, "notes" | "mistakes">>({});
  const [hintFirst, setHintFirst] = useState(true);
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);
  const lastPhotoRef = useRef<string | null>(null);
  const lastSourcesRef = useRef<GroundingSource[]>([]);
  const autoSentKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!searchParams) return;
    const s = searchParams.get("subject");
    if (s && SUBJECTS.some((x) => x.id === s)) setSubject(s as SubjectId);
    setLessonSlug(searchParams.get("lesson"));
    setContextText(searchParams.get("context"));
    const question = searchParams.get("q");
    if (question) setInput(question);
    setParamsReady(true);
  }, [searchParams]);

  // Derive the title on every render so it follows the loaded profile:
  // in خيار عربي PC/SVT lessons keep their Arabic title even when an
  // old URL carries a French ?title=.
  const lessonForTitleRaw = lessonSlug ? findLesson(lessonSlug) : undefined;
  const lessonForTitle =
    lessonForTitleRaw && lessonAllowedForProfile(lessonForTitleRaw, state.profile)
      ? lessonForTitleRaw
      : undefined;
  const titleParam = searchParams?.get("title") ?? null;
  const lessonTitle = lessonForTitle
    ? pickFor(
        lessonForTitle.subject,
        lessonForTitle.title,
        contentLangFor(state.lang, state.profile),
        state.profile?.track
      )
    : titleParam;
  const [busy, setBusy] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const lastAttemptRef = useRef<{
    text: string;
    opts?: SendOpts;
    added: boolean;
  } | null>(null);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, busy]);

  useEffect(() => {
    return () => recognitionRef.current?.stop();
  }, []);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError(null);
    setCompressing(true);
    try {
      const { dataUrl } = await compressImage(file);
      lastPhotoRef.current = null;
      setImage(dataUrl);
    } catch {
      setError(t("chat.photoError"));
    } finally {
      setCompressing(false);
    }
  }

  async function send(text: string, opts?: SendOpts, baseMessages?: Msg[]) {
    const clean = text.trim();
    const outgoing = opts?.imageOverride !== undefined ? opts.imageOverride : image;
    if ((!clean && !outgoing) || busy) return;
    lastAttemptRef.current = { text, opts, added: false };
    if (!isOnline) {
      setError(t("chat.offline"));
      return;
    }

    const useHintFirst = (opts?.hintFirstOverride ?? hintFirst) && !!outgoing;
    const content = outgoing && useHintFirst
      ? clean
        ? `${clean}\n\n${t("chat.hintRequest")}`
        : t("chat.hintRequest")
      : clean || t("chat.photoPrompt");
    const userMsg: Msg = {
      role: "user",
      content,
      image: outgoing && !opts?.hideImage ? outgoing : undefined,
      hintFirst: useHintFirst,
    };
    const next = [...(baseMessages ?? messages), userMsg];
    const sourceQuery = clean || contextText || "";
    const sources = opts?.imageOverride
      ? lastSourcesRef.current
      : sourceQuery
        ? findGroundingSources(sourceQuery, state.profile, state.lang, subject)
        : [];
    if (!opts?.imageOverride) lastSourcesRef.current = sources;
    const attachedSources = outgoing && !useHintFirst && sources.length === 0 ? undefined : sources;
    if (outgoing) lastPhotoRef.current = outgoing;
    setMessages(next);
    setInput("");
    setError(null);
    setBusy(true);
    setStreaming(true);
    lastAttemptRef.current = { text, opts, added: true };

    const controller = new AbortController();
    abortRef.current = controller;
    let received = "";

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: next.slice(-10).map(({ role, content: c }) => ({
            role,
            content: c.slice(0, 2500),
          })),
          lang: state.lang,
          subject,
          profile: state.profile,
          lessonTitle,
          context: contextText?.slice(0, 1200),
          weakTopics: weakSubjects(state, state.profile).slice(0, 3),
          image: outgoing ?? undefined,
          hintFirst: useHintFirst,
          sources: sources.map(({ title, snippet }) => ({ title, snippet })),
        }),
      });

      if (!res.ok) {
        let data: { error?: string } = {};
        try {
          data = await res.json();
        } catch {
          /* ignore */
        }
        setError(
          data.error === "unconfigured"
              ? t("chat.setup")
              : t("chat.error")
        );
        return;
      }

      const type = res.headers.get("content-type") ?? "";
      if (type.includes("application/json")) {
        const data = (await res.json()) as { text?: string };
        setMessages([...next, { role: "assistant", content: data.text ?? "", sources: attachedSources }]);
        if (!data.text) setError(t("chat.error"));
        setImage(null);
        return;
      }

      if (!res.body) {
        setError(t("chat.error"));
        return;
      }

      // Show the assistant bubble immediately so the text appears as it
      // arrives, token by token.
      setMessages([...next, { role: "assistant", content: "", sources: attachedSources }]);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      const paint = (value: string) => {
        const clean = value.replace(/\u0000ERROR/g, "");
        received = clean;
        setMessages([...next, { role: "assistant", content: clean, sources: attachedSources }]);
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        if (buffer.includes("\u0000ERROR")) {
          setError(t("chat.error"));
          buffer = buffer.replace(/\u0000ERROR/g, "");
        }
        paint(buffer);
      }
      buffer += decoder.decode();
      paint(buffer);
      if (!received.trim()) setError(t("chat.error"));
      else setImage(null);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        if (!received.trim()) setError(t("chat.stopped"));
      } else {
        setError(
          typeof navigator !== "undefined" && !navigator.onLine
            ? t("chat.retryOffline")
            : t("chat.networkError")
        );
      }
    } finally {
      setBusy(false);
      setStreaming(false);
      abortRef.current = null;
    }
  }

  // Handoffs from tools (for example Calcul de fonction) can ask for the first
  // answer to be sent automatically once the profile, subject and context from
  // the query are all applied to this render.
  useEffect(() => {
    if (!ready || !paramsReady || !searchParams) return;
    if (searchParams.get("auto") !== "1") return;
    const question = searchParams.get("q");
    if (!question) return;
    const key = searchParams.toString();
    if (autoSentKeyRef.current === key) return;
    autoSentKeyRef.current = key;
    void send(question);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, paramsReady, searchParams]);

  function requestFullSolution() {
    const photo = lastPhotoRef.current;
    if (!photo || busy) return;
    void send(t("chat.fullSolutionRequest"), {
      imageOverride: photo,
      hintFirstOverride: false,
      hideImage: true,
    });
  }

  function retry() {
    if (busy) return;
    const attempt = lastAttemptRef.current;
    if (!attempt) return;
    let base = messages;
    if (attempt.added) {
      let lastUser = -1;
      for (let i = base.length - 1; i >= 0; i--) {
        if (base[i].role === "user") {
          lastUser = i;
          break;
        }
      }
      base = lastUser >= 0 ? base.slice(0, lastUser) : base;
    }
    setMessages(base);
    setError(null);
    void send(attempt.text, attempt.opts, base);
  }

  function saveToNotes(index: number, text: string) {
    if (lessonSlug) {
      const previous = getNote(lessonSlug);
      setNote(lessonSlug, `${previous}\n\n${text}`.trim());
    } else {
      addAiNote({
        text,
        subject: subject ?? undefined,
        question: messages[index - 1]?.content,
      });
    }
    setSaved((current) => ({ ...current, [index]: "notes" }));
  }

  function saveToMistakes(index: number, text: string) {
    addMistakes([
      {
        examId: `ai-${Date.now()}`,
        subject: subject ?? "general",
        questionIndex: 0,
        prompt: messages[index - 1]?.content ?? t("chat.photoPrompt"),
        solution: text,
        date: new Date().toISOString().slice(0, 10),
      },
    ]);
    setSaved((current) => ({ ...current, [index]: "mistakes" }));
  }

  function startVoice() {
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) {
      setError(t("chat.voiceUnsupported"));
      return;
    }
    const rec = new SR();
    rec.lang = state.lang === "fr" ? "fr-FR" : "ar-MA";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (event: SpeechEventLike) => {
      const text = event.results[0][0].transcript;
      setInput((prev) => (prev ? `${prev} ${text}` : text));
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    rec.start();
    setListening(true);
    setError(null);
  }

  function stopVoice() {
    recognitionRef.current?.stop();
    setListening(false);
  }

  return (
    <div className="fade-up flex h-[calc(100dvh-11rem)] flex-col">
      <div className="flex items-center justify-between pb-3">
        <div>
          <h1 className="flex items-center gap-1.5 text-lg font-extrabold text-navy dark:text-slate-100">
            <Sparkles className="h-4 w-4 text-orange" /> {t("chat.title")}
          </h1>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">{t("chat.sub")}</p>
        </div>
        {messages.length > 0 && (
          <button
            onClick={() => {
              abortRef.current?.abort();
              setMessages([]);
              setError(null);
            }}
            className="flex items-center gap-1 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-[10.5px] font-bold text-slate-500 dark:text-slate-400"
          >
            <RotateCcw className="h-3 w-3" /> {t("chat.clear")}
          </button>
        )}
      </div>

      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {contextText && (
        <div className="mb-2 flex items-start gap-1.5 rounded-xl border border-orange/25 bg-orange-soft px-3 py-2 text-[11px] leading-snug text-orange-dark dark:bg-orange-950/40 dark:text-orange">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span className="min-w-0 flex-1">
            <strong>{t("ai.context")} :</strong> {contextText}
          </span>
        </div>
      )}

      <div className="no-scrollbar -mx-1 mb-2 flex gap-1.5 overflow-x-auto px-1 pb-1">
        <button
          type="button"
          onClick={() => setSubject(null)}
          className={cn(
            "shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold transition",
            subject === null
              ? "border-navy bg-navy text-white"
              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
          )}
        >
          {t("lessons.all")}
        </button>
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSubject(s.id)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1 text-[11px] font-bold transition",
              subject === s.id
                ? "border-navy bg-navy text-white"
                : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            )}
          >
            {s.emoji} {pickFor(s.id, s.name, contentLangFor(state.lang, state.profile), state.profile?.track)}
          </button>
        ))}
      </div>

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow-card"
      >
        {messages.length === 0 && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-orange text-[11px] font-black text-white">
                K
              </span>
              <div className="rounded-2xl rounded-tl-sm bg-slate-100 dark:bg-slate-800 px-3 py-2.5 text-[13px] leading-relaxed text-slate-700 dark:text-slate-200">
                {t("chat.welcome")}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 ps-9">
              {[t("chat.suggestion1"), t("chat.suggestion2"), t("chat.suggestion3")].map(
                (s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-orange/30 bg-orange-soft dark:bg-orange-950/40 px-3 py-1.5 text-[11px] font-semibold text-orange-dark dark:text-orange"
                  >
                    {s}
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-navy px-3.5 py-2.5 text-[13px] leading-relaxed text-white">
                {m.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.image}
                    alt={t("chat.photoAlt")}
                    className="mb-2 max-h-44 w-full rounded-xl object-contain"
                  />
                )}
                {m.content}
              </div>
            </div>
          ) : (
            <div key={i} className="flex gap-2">
              <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-orange text-[11px] font-black text-white">
                K
              </span>
              <div className="min-w-0 max-w-[88%] rounded-2xl rounded-tl-sm bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5">
                {m.content ? (
                  <MathText className="text-[13.5px]">{m.content}</MathText>
                ) : (
                  <div className="w-48 py-0.5">
                    <SkeletonLines count={3} />
                  </div>
                )}
                <div className={m.content ? "mt-2 flex flex-wrap gap-1.5 border-t border-slate-200 pt-2 dark:border-slate-700" : "hidden"}>
                  <button
                    onClick={() => saveToNotes(i, m.content)}
                    className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-navy shadow-sm dark:bg-slate-800 dark:text-slate-200"
                  >
                    <BookmarkPlus className="h-3 w-3 text-orange" />
                    {saved[i] === "notes" ? t("chat.saved") : t("chat.saveNotes")}
                  </button>
                  <button
                    onClick={() => saveToMistakes(i, m.content)}
                    className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-navy shadow-sm dark:bg-slate-800 dark:text-slate-200"
                  >
                    <CirclePlus className="h-3 w-3 text-orange" />
                    {saved[i] === "mistakes" ? t("chat.saved") : t("chat.saveMistakes")}
                  </button>
                </div>
                {m.content && m.sources && (
                  <div className="mt-2 border-t border-slate-200 pt-2 dark:border-slate-700">
                    {m.sources.length > 0 ? (
                      <>
                        <p className="text-[9.5px] font-black uppercase tracking-wide text-slate-400 dark:text-slate-500">
                          {t("chat.sources")}
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {m.sources.map((src) => (
                            <Link
                              key={src.lessonSlug}
                              href={`/lessons/${encodeURIComponent(src.lessonSlug)}`}
                              className="inline-flex items-center gap-1 rounded-full border border-orange/30 bg-orange-soft px-2.5 py-1 text-[10px] font-bold text-orange-dark dark:bg-orange-950/40 dark:text-orange"
                            >
                              {src.title}
                            </Link>
                          ))}
                        </div>
                      </>
                    ) : (
                      <p className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                        ℹ️ {t("chat.notGrounded")}
                      </p>
                    )}
                  </div>
                )}
                {m.content &&
                  !busy &&
                  i === messages.length - 1 &&
                  messages[i - 1]?.role === "user" &&
                  messages[i - 1]?.hintFirst &&
                  !!lastPhotoRef.current && (
                    <button
                      type="button"
                      onClick={requestFullSolution}
                      className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-orange px-3 text-[11.5px] font-bold text-white active:scale-[0.98]"
                    >
                      <Lightbulb className="h-4 w-4" /> {t("chat.seeFullSolution")}
                    </button>
                  )}
              </div>
            </div>
          )
        )}

        {busy &&
          messages[messages.length - 1]?.role !== "assistant" && (
            <div className="flex items-center gap-2 ps-1 text-xs text-slate-400 dark:text-slate-500">
              <span className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange [animation-delay:-0.2s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange [animation-delay:-0.1s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-orange" />
              </span>
              {t("chat.thinking")}
            </div>
          )}
      </div>

      {streaming && (
        <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-orange/25 bg-orange-soft px-3 py-2 dark:bg-orange-950/40">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-orange-dark dark:text-orange">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            {t("chat.streaming")}
          </span>
          <button
            type="button"
            onClick={() => abortRef.current?.abort()}
            className="flex items-center gap-1 rounded-full bg-rose-500 px-2.5 py-1 text-[10.5px] font-bold text-white"
          >
            <Square className="h-3 w-3" /> {t("chat.stopGenerating")}
          </button>
        </div>
      )}

      {error && (
        <div className="mt-2 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11.5px] leading-snug text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <span className="min-w-0 flex-1">{error}</span>
          {lastAttemptRef.current && (
            <button
              type="button"
              onClick={retry}
              disabled={busy}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full bg-white px-3 text-[10.5px] font-bold text-amber-900 shadow-sm active:scale-95 disabled:opacity-50 dark:bg-slate-800 dark:text-amber-200"
            >
              <RefreshCw className="h-3 w-3" /> {t("chat.retry")}
            </button>
          )}
        </div>
      )}

      <div className="mt-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 shadow-card">
        {image && (
          <div className="mb-2 flex items-center gap-2 rounded-xl border border-orange/25 bg-orange-soft p-2 dark:bg-orange-950/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image}
              alt={t("chat.photoAlt")}
              className="h-14 w-14 rounded-lg object-cover"
            />
            <p className="min-w-0 flex-1 text-[10.5px] font-semibold text-orange-dark dark:text-orange">
              {t("chat.photoReady")}
            </p>
            <button
              onClick={() => setImage(null)}
              aria-label={t("chat.removePhoto")}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-slate-500 dark:bg-slate-800 dark:text-slate-300"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
        <div className="flex items-center gap-1 px-1 pb-1.5">
          <button
            type="button"
            onClick={() => cameraRef.current?.click()}
            disabled={compressing}
            aria-label={t("chat.camera")}
            className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            {compressing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Camera className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => galleryRef.current?.click()}
            disabled={compressing}
            aria-label={t("chat.upload")}
            className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            <ImagePlus className="h-4 w-4" />
          </button>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">
            {t("chat.photoHint")}
          </span>
        </div>
        <div className="mb-1.5 flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={() => setHintFirst((v) => !v)}
            aria-pressed={hintFirst}
            className={cn(
              "inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-full border px-2.5 text-[10.5px] font-bold",
              hintFirst
                ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
                : "border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            )}
          >
            <Lightbulb className="h-3.5 w-3.5" />
            {hintFirst ? t("chat.hintFirstOn") : t("chat.hintFirstOff")}
          </button>
          <span className="min-w-0 flex-1 text-end text-[10px] leading-snug text-slate-400 dark:text-slate-500">
            {hintFirst ? t("chat.photoHintFirst") : t("chat.photoHint")}
          </span>
        </div>
        <div className="flex items-end gap-1.5">
          <textarea
            value={input}
            dir="auto"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            placeholder={t("chat.placeholder")}
            className="max-h-24 min-h-[42px] flex-1 resize-none rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2.5 text-sm text-navy dark:text-slate-100 outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
          <button
            type="button"
            onClick={listening ? stopVoice : startVoice}
            aria-label={t("chat.voice")}
            className={cn(
              "grid h-10 w-10 shrink-0 place-items-center rounded-xl transition",
              listening
                ? "bg-rose-500 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 active:scale-95"
            )}
          >
            {listening ? (
              <Square className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => send(input)}
            disabled={busy || (!input.trim() && !image)}
            aria-label={t("chat.send")}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange text-white disabled:opacity-40"
          >
            <Send className="h-4 w-4 rtl:rotate-180" />
          </button>
        </div>
        {listening && (
          <p className="px-2 pt-1 text-[10.5px] font-semibold text-rose-500 dark:text-rose-400">
            🎙️ {t("chat.listening")}
          </p>
        )}
      </div>
    </div>
  );
}

type SpeechEventLike = {
  results: { [index: number]: { [index: number]: { transcript: string } } };
};

type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export default function ChatPage() {
  return (
    <Suspense fallback={null}>
      <ChatContent />
    </Suspense>
  );
}
