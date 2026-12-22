"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookMarked,
  Calculator,
  Check,
  Layers,
  Search,
  X,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { contentLangFor, getLocalizedLesson, lessonsFor, pickFor, vaultCardsFor } from "@/lib/content";
import type { Lang } from "@/lib/types";

type Kind = "lesson" | "vault" | "deck" | "tool";

type Result = {
  id: string;
  kind: Kind;
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
};

const norm = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const KIND_META: Record<
  Kind,
  { icon: typeof BookMarked; tone: string }
> = {
  lesson: { icon: BookMarked, tone: "bg-orange-soft text-orange-dark dark:bg-orange-950/40" },
  vault: { icon: BookMarked, tone: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300" },
  deck: { icon: Layers, tone: "bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300" },
  tool: { icon: Calculator, tone: "bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300" },
};

export default function QuickJump() {
  const router = useRouter();
  const { state, t } = useApp();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const openModal = () => setOpen(true);
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("9rayti:open-search", openModal);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("9rayti:open-search", openModal);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const lessons = useMemo(
    () => lessonsFor(state.profile),
    [state.profile]
  );

  const results = useMemo<Result[]>(() => {
    const lang = contentLangFor(state.lang, state.profile);
    const track = state.profile?.track;
    const lessonResults: Result[] = lessons.map((lesson) => {
      const loc = getLocalizedLesson(lesson, { uiLang: state.lang, arabicOption: state.profile?.arabicOption, track });
      const title = loc.title;
      const summary = loc.summary;
      return {
        id: `lesson:${lesson.slug}`,
        kind: "lesson",
        title,
        subtitle: `${lesson.subject} · ${t("search.lessons")}`,
        href: `/lessons/${lesson.slug}`,
        keywords: `${title} ${summary} ${lesson.subject} ${lesson.module ?? ""}`,
      };
    });

    const decks: Result[] = lessons.map((lesson) => {
      const title = getLocalizedLesson(lesson, { uiLang: state.lang, arabicOption: state.profile?.arabicOption, track }).title;
      return {
        id: `deck:${lesson.slug}`,
        kind: "deck",
        title: `${t("search.flashcards")} · ${title}`,
        subtitle: t("flashcards.title"),
        href: `/flashcards?lesson=${encodeURIComponent(lesson.slug)}`,
        keywords: `${title} ${lesson.subject} flashcards cartes memoire ${t("search.flashcards")}`,
      };
    });

    const vault: Result[] = vaultCardsFor(state.profile).map((card) => {
      const title = pickFor(card.topic, card.title, lang, track);
      return {
        id: `vault:${card.id}`,
        kind: "vault",
        title,
        subtitle: `${card.topic} · ${t("search.vault")}`,
        href: `/vault?card=${encodeURIComponent(card.id)}`,
        keywords: `${title} ${(card.rulesAr ?? card.rules).join(" ")} ${card.topic}`,
      };
    });

    const tools: Result[] = [
      {
        id: "tool:calculator",
        kind: "tool",
        title: t("tools.title"),
        subtitle: t("search.tools"),
        href: "/tools",
        keywords:
          "calculatrice calcul curves courbes fonction graphique graphe tools calculator",
      },
      {
        id: "tool:simulator",
        kind: "tool",
        title: t("menu.simulator"),
        subtitle: t("search.tools"),
        href: "/simulator",
        keywords: "simulateur moyenne note bac simulator average",
      },
      {
        id: "tool:mistakes",
        kind: "tool",
        title: t("menu.mistakes"),
        subtitle: t("search.tools"),
        href: "/mistakes",
        keywords: "carnet erreurs mistakes error log carnet",
      },
      {
        id: "tool:checkpoint",
        kind: "tool",
        title: t("menu.checkpoint"),
        subtitle: t("search.tools"),
        href: "/checkpoint",
        keywords: "checkpoint controle quiz maitrise mastery",
      },
      {
        id: "tool:flashcards",
        kind: "tool",
        title: t("menu.flashcards"),
        subtitle: t("search.tools"),
        href: "/flashcards",
        keywords: "flashcards cartes memoire revision",
      },
      {
        id: "tool:vault",
        kind: "tool",
        title: t("menu.vault"),
        subtitle: t("search.tools"),
        href: "/vault",
        keywords: "resumes lois fiches formules vault",
      },
      {
        id: "tool:planner",
        kind: "tool",
        title: t("plan.title"),
        subtitle: t("search.tools"),
        href: "/plan",
        keywords: "planning revision plan planning",
      },
      {
        id: "tool:express",
        kind: "tool",
        title: t("express.title"),
        subtitle: t("search.tools"),
        href: "/#express",
        keywords: "revision express express mode urgence",
      },
      {
        id: "tool:downloads",
        kind: "tool",
        title: t("offline.cardTitle"),
        subtitle: t("search.tools"),
        href: "/downloads",
        keywords: "telecharger hors ligne offline downloads",
      },
      {
        id: "tool:report",
        kind: "tool",
        title: t("report.moreTitle"),
        subtitle: t("search.tools"),
        href: "/report?from=more",
        keywords: "signaler probleme bug report feedback",
      },
      {
        id: "tool:exam",
        kind: "tool",
        title: t("nav.exam"),
        subtitle: t("search.tools"),
        href: "/exam",
        keywords: "bac blanc examen exam entraînement",
      },
      {
        id: "tool:exam-archive",
        kind: "tool",
        title: t("archive.title"),
        subtitle: t("search.tools"),
        href: "/exam-archive",
        keywords: "archives examens annales regional national bac libre pdf sujet corrige",
      },
      {
        id: "tool:chat",
        kind: "tool",
        title: t("nav.chat"),
        subtitle: t("search.tools"),
        href: "/chat",
        keywords: "9ray ai chat prof assistant",
      },
    ];

    const all = [...lessonResults, ...decks, ...vault, ...tools];
    const needle = norm(query.trim());
    if (!needle) {
      return [
        ...lessonResults.slice(0, 4),
        ...tools.slice(0, 4),
      ];
    }

    return all
      .map((item) => {
        const title = norm(item.title);
        const text = norm(item.keywords);
        let score = 0;
        if (title === needle) score = 100;
        else if (title.startsWith(needle)) score = 80;
        else if (title.includes(needle)) score = 60;
        else if (norm(item.subtitle).includes(needle)) score = 40;
        else if (text.includes(needle)) score = 20;
        return { item, score };
      })
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
      .slice(0, 18)
      .map((row) => row.item);
  }, [lessons, state.profile, state.lang, query, t]);

  const flat = results;

  function go(item: Result) {
    setOpen(false);
    router.push(item.href);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-navy/45 px-3 pt-[10vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
      role="dialog"
      aria-modal="true"
      aria-label={t("search.title")}
    >
      <div className="fade-up w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-800">
        <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2.5 dark:border-slate-700">
          <Search className="h-4 w-4 shrink-0 text-orange" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActive((value) => (flat.length ? (value + 1) % flat.length : 0));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActive((value) =>
                  flat.length ? (value - 1 + flat.length) % flat.length : 0
                );
              } else if (event.key === "Enter") {
                event.preventDefault();
                if (flat[active]) go(flat[active]);
              }
            }}
            placeholder={t("search.placeholder")}
            className="min-w-0 flex-1 bg-transparent py-1 text-sm font-semibold text-navy outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t("common.close")}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 active:scale-95 dark:bg-slate-700 dark:text-slate-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-1.5">
          {flat.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-slate-400 dark:text-slate-500">
              {t("search.noResults")}
            </p>
          ) : (
            flat.map((item, index) => {
              const meta = KIND_META[item.kind];
              const Icon = meta.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onClick={() => go(item)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-start transition ${
                    index === active
                      ? "bg-orange-soft dark:bg-orange-950/40"
                      : "hover:bg-slate-50 dark:hover:bg-slate-700/60"
                  }`}
                >
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${meta.tone}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-bold text-navy dark:text-slate-100">
                      {item.title}
                    </span>
                    <span className="block truncate text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                      {item.subtitle}
                    </span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-300 rtl:rotate-180 dark:text-slate-600" />
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 px-3 py-1.5 text-[9.5px] font-semibold text-slate-400 dark:border-slate-700 dark:text-slate-500">
          <span className="flex items-center gap-1">
            <Check className="h-3 w-3" /> ↑ ↓ Enter
          </span>
          <span>{t("search.hint")}</span>
        </div>
      </div>
    </div>
  );
}
