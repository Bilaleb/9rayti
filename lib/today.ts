/**
 * "Today" next-best-action selector. Pure function: it only reads counts and
 * candidate items, so the /more focus card stays predictable and testable.
 *
 * Priority:
 * 1. due recall cards / flashcards → quick review session
 * 2. logged mistakes or weak topics → Weak Training
 * 3. weekly test not done this week → Weekly Test
 * 4. fallback → next incomplete lesson, else a lab, else the lesson list
 */

export type TodayActionKind = "recall" | "weak" | "weekly" | "lesson" | "lab" | "start";

export type TodayInput = {
  dueRecalls: number;
  mistakes: number;
  weakCount: number;
  weeklyDone: boolean;
  nextLesson?: { slug: string; title: string } | null;
  nextLab?: { href: string } | null;
};

export type TodayAction = {
  kind: TodayActionKind;
  href: string;
  titleKey: string;
  descKey: string;
  /** Values for {placeholders} inside the title key. */
  params?: Record<string, string>;
};

export function pickTodayAction(input: TodayInput): TodayAction {
  const dueRecalls = Math.max(0, Math.floor(input.dueRecalls || 0));
  if (dueRecalls > 0) {
    return {
      kind: "recall",
      href: "/recall",
      titleKey: "today.recall.title",
      descKey: "today.recall.desc",
      params: { n: String(dueRecalls) },
    };
  }

  if ((input.mistakes || 0) > 0 || (input.weakCount || 0) > 0) {
    return {
      kind: "weak",
      href: "/weak-training",
      titleKey: "today.weak.title",
      descKey: "today.weak.desc",
    };
  }

  if (!input.weeklyDone) {
    return {
      kind: "weekly",
      href: "/weekly-test",
      titleKey: "today.weekly.title",
      descKey: "today.weekly.desc",
    };
  }

  if (input.nextLesson && input.nextLesson.slug) {
    return {
      kind: "lesson",
      href: `/lessons/${input.nextLesson.slug}`,
      titleKey: "today.lesson.title",
      descKey: "today.lesson.desc",
      params: { title: input.nextLesson.title },
    };
  }

  if (input.nextLab && input.nextLab.href) {
    return {
      kind: "lab",
      href: input.nextLab.href,
      titleKey: "today.lab.title",
      descKey: "today.lab.desc",
    };
  }

  return {
    kind: "start",
    href: "/lessons",
    titleKey: "today.start.title",
    descKey: "today.start.desc",
  };
}

/** Replace {name} placeholders in a translated string. */
export function fillParams(text: string, params?: Record<string, string>): string {
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (match, key: string) => params[key] ?? match);
}
