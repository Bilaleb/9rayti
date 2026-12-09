import Link from "next/link";
import { WifiOff } from "lucide-react";

export default function OfflinePage() {
  return (
    <div className="fade-up mx-auto max-w-md space-y-4 pt-10 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
        <WifiOff className="h-6 w-6" />
      </span>
      <h1 className="text-xl font-extrabold text-navy dark:text-slate-100">
        Pas de connexion
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Cette page n'est pas encore enregistrée sur ton téléphone. Tes leçons et
        fiches déjà ouvertes restent disponibles hors ligne.
      </p>
      <Link href="/" className="btn-primary inline-flex">
        Retour à l'accueil
      </Link>
    </div>
  );
}
