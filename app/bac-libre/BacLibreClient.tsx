"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, Landmark, Timer } from "lucide-react";
import { ALL_LESSONS, pickFor, SUBJECTS } from "@/lib/content";
import { useApp } from "@/lib/store";

function LessonList({
  subject,
  levels,
  signedIn,
  limit = 3,
}: {
  subject: string;
  levels: string[];
  signedIn: boolean;
  limit?: number;
}) {
  const { state } = useApp();
  const all = ALL_LESSONS.filter(
    (l) => l.subject === subject && l.levels.some((lv) => levels.includes(lv))
  );
  const lessons = all.slice(0, limit);
  if (lessons.length === 0) return null;
  return (
    <div className="space-y-2">
      {lessons.map((l) => {
        const s = SUBJECTS.find((x) => x.id === l.subject)!;
        return (
          <Link
            key={l.slug}
            href={signedIn ? `/lessons/${l.slug}` : "/login"}
            className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 shadow-card"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-base" style={{ background: s.bg }}>
              {s.emoji}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-navy dark:text-slate-100">
                {pickFor(l.subject, l.title, state.lang)}
              </p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                {pickFor(l.subject, l.summary, state.lang)}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 rtl:rotate-180" />
          </Link>
        );
      })}
      {all.length > lessons.length && (
        <Link
          href={signedIn ? `/lessons?subject=${subject}` : "/login"}
          className="block text-end text-[11px] font-bold text-orange"
        >
          Voir les {all.length} leçons
        </Link>
      )}
    </div>
  );
}

export default function BacLibreClient() {
  const { state, saveProfile } = useApp();
  const profile = state.profile;
  const signedIn = Boolean(profile);

  const toggleBacLibre = () => {
    if (!profile) return;
    saveProfile({ ...profile, level: "2bac", bacLibre: !profile.bacLibre });
  };

  return (
    <div className="fade-up space-y-5">
      <section className="relative overflow-hidden rounded-2xl bg-navy p-5 text-white shadow-card">
        <div className="absolute -end-10 -top-10 h-36 w-36 rounded-full bg-orange/20 blur-2xl" />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold">
          <GraduationCap className="h-3.5 w-3.5 text-orange" /> Bac Libre · باك حر
        </span>
        <h1 className="mt-3 text-2xl font-extrabold leading-tight">
          Réussis ton Bac Libre scientifique
        </h1>
        <p className="mt-1 text-sm text-slate-300">
          Parcours PC, SVT et Sciences Maths. Régional en 2ème Bac, sauf
          Histoire-Géographie en 1ère Bac. National en 2ème Bac.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {profile ? (
            <>
              <Link href="/lessons" className="inline-flex items-center gap-2 rounded-xl bg-orange px-4 py-2.5 text-sm font-bold text-white">
                Continuer mes révisions <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                onClick={toggleBacLibre}
                className={`rounded-xl px-4 py-2.5 text-sm font-bold ${
                  profile.bacLibre ? "bg-emerald-500 text-white" : "bg-white/10 text-white"
                }`}
              >
                {profile.bacLibre ? "Mode Bac Libre actif ✓" : "Activer le mode Bac Libre"}
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="inline-flex items-center gap-2 rounded-xl bg-orange px-4 py-2.5 text-sm font-bold text-white">
                Créer un compte gratuit <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/login" className="rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white">
                Se connecter
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-orange-dark">
            <Landmark className="h-4 w-4" /> Examen Régional
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Matières de 2ème Bac + Histoire-Géographie de 1ère Bac.
          </p>
          <ul className="mt-2 space-y-1.5 text-[12px] text-navy dark:text-slate-100">
            <li>• Français (2ème Bac)</li>
            <li>• Éducation Islamique (2ème Bac)</li>
            <li>• Arabe (2ème Bac)</li>
            <li>• Histoire-Géographie (1ère Bac)</li>
            <li>• Traduction scientifique</li>
          </ul>
        </div>
        <div className="card p-4">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-orange-dark">
            <Timer className="h-4 w-4" /> Examen National
          </p>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
            Toutes les matières de 2ème Bac.
          </p>
          <ul className="mt-2 space-y-1.5 text-[12px] text-navy dark:text-slate-100">
            <li>• Mathématiques</li>
            <li>• Physique-Chimie</li>
            <li>• SVT ou Sciences de l'Ingénieur (SM-B)</li>
            <li>• Philosophie</li>
            <li>• Anglais</li>
          </ul>
        </div>
      </section>

      <section className="card p-4">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          <BookOpen className="h-4 w-4 text-orange" /> Aperçu gratuit
        </p>
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
          Quelques leçons pour voir le contenu. Crée un compte pour tout lire.
        </p>
        <div className="mt-3 space-y-4">
          <div>
            <p className="mb-1.5 text-[11px] font-bold text-orange-dark">Français · 2ème Bac</p>
            <LessonList subject="fr" levels={["2bac"]} signedIn={signedIn} />
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-bold text-orange-dark">التربية الإسلامية · 2ème Bac</p>
            <LessonList subject="islamique" levels={["2bac"]} signedIn={signedIn} />
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-bold text-orange-dark">العربية · 2ème Bac</p>
            <LessonList subject="ar" levels={["2bac"]} signedIn={signedIn} />
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-bold text-orange-dark">التاريخ والجغرافيا · 1ère Bac</p>
            <LessonList subject="histgeo" levels={["1bac"]} signedIn={signedIn} />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/40">
        <p className="flex items-center gap-1.5 text-sm font-bold text-emerald-900 dark:text-emerald-200">
          <CheckCircle2 className="h-4 w-4" /> Inclus dans le mode Bac Libre
        </p>
        <p className="mt-1 text-xs text-emerald-800 dark:text-emerald-300">
          Leçons, quiz, flashcards, fiches de révision et statistiques adaptés à
          ton parcours. Active le mode depuis cette page ou depuis ton profil.
        </p>
      </section>
    </div>
  );
}
