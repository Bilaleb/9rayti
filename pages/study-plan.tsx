import type { ReactElement } from "react";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { markSimulationCompleted } from "@/src/labsProgress";
import { getSupabase, isAuthAvailable } from "@/lib/supabase";
import { useLegacyI18n } from "@/src/useLegacyI18n";
import {
  SUBJECT_SIM_MAP,
  buildStudyPlanItem,
  emptyCompletedCounts,
  type SimId,
  type StudySubject,
} from "@/src/studyPlanPage";

// Count completed simulations per subject from the cloud when available.
async function fetchCompletedCounts(): Promise<Record<StudySubject, number>> {
  const counts = emptyCompletedCounts();
  if (!isAuthAvailable()) return counts;
  const supa = getSupabase();
  if (!supa) return counts;
  try {
    const { data, error } = await supa
      .from("user_sim_progress")
      .select("sim_id")
      .eq("completed", true);
    if (error) throw error;
    const simToSubject: Partial<Record<SimId, StudySubject[]>> = {};
    (Object.entries(SUBJECT_SIM_MAP) as [StudySubject, SimId[]][]).forEach(([subject, sims]) => {
      sims.forEach((simId) => {
        simToSubject[simId] = [...(simToSubject[simId] ?? []), subject];
      });
    });
    (data as { sim_id?: string }[]).forEach((row) => {
      const subjects = simToSubject[row.sim_id as SimId] ?? [];
      subjects.forEach((subject) => {
        counts[subject] = (counts[subject] || 0) + 1;
      });
    });
  } catch (error) {
    console.error("Failed to fetch completed counts", error);
  }
  return counts;
}

export default function StudyPlanPage(): ReactElement {
  const { lang, t } = useLegacyI18n();
  const [completedCounts, setCompletedCounts] = useState<Record<StudySubject, number>>(
    emptyCompletedCounts
  );

  useEffect(() => {
    let alive = true;
    (async () => {
      const counts = await fetchCompletedCounts();
      if (alive) setCompletedCounts(counts);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const item = useMemo(() => buildStudyPlanItem(completedCounts), [completedCounts]);
  const subjectName = t(`sp.subject.${item.subject}`);

  async function handleMarkCompleted(id: SimId | undefined) {
    // Guard: never send an empty / undefined simulation id.
    if (!id) return;
    await markSimulationCompleted(id);
    const next = await fetchCompletedCounts();
    setCompletedCounts(next);
  }

  const reason = (
    item.simId
      ? t("sp.reasonSim").replace("{subject}", subjectName).replace("{sim}", item.simId)
      : t("sp.reason").replace("{subject}", subjectName)
  );

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="mx-auto min-h-dvh max-w-2xl space-y-4 p-4 sm:p-6"
    >
      <header>
        <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">{t("sp.title")}</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t("sp.sub")}</p>
      </header>

      <section className="card space-y-3 p-4 sm:p-6">
        <p className="text-sm text-slate-700 dark:text-slate-200">
          {t("sp.workToday")}{" "}
          <strong className="text-navy dark:text-slate-100">{subjectName}</strong>
        </p>

        <div className="flex flex-wrap gap-2">
          {item.simId && item.simHref && (
            <Link
              href={item.simHref}
              className="btn-navy min-h-[44px] flex-1 px-3 text-xs"
              dir="auto"
            >
              {t("sp.launchSim").replace("{sim}", item.simId)}
            </Link>
          )}
          <Link
            href={item.lessonHref}
            className="btn-ghost min-h-[44px] flex-1 px-3 text-xs"
            dir="auto"
          >
            {t("sp.viewLesson").replace("{subject}", subjectName)}
          </Link>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">{reason}</p>

        {item.simId && (
          <button
            type="button"
            onClick={() => handleMarkCompleted(item.simId)}
            className="btn-primary min-h-[44px] w-full text-xs"
          >
            {t("sp.markDone")}
          </button>
        )}
      </section>

      <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
        <Link href="/" className="inline-flex min-h-[44px] items-center justify-center underline">
          9raya+
        </Link>
      </p>
    </main>
  );
}
