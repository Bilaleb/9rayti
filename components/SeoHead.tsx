"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/store";

type Meta = { title: string; description: string };

const META: Record<string, { fr: Meta; ar: Meta }> = {
  "/": {
    fr: { title: "9raya+ — 9ray AI · Bac Maroc", description: "L'Bac fjib, Bac en poche ! 9ray AI — Ton assistant pour le Bac : cours, exercices & explications instantanées." },
    ar: { title: "9raya+ — 9ray AI · باك المغرب", description: "الباك فالجيب! 9ray AI — مساعدك للباك: شرح الدروس، التمارين، والإجابات الفورية." },
  },
  "/lessons": {
    fr: { title: "Leçons — 9raya+", description: "Leçons de 5 à 7 minutes pour le Bac marocain, avec quiz à la fin." },
    ar: { title: "الدروس — 9raya+", description: "دروس من 5 إلى 7 دقائق لامتحان الباكالوريا المغربية، مع اختبار في النهاية." },
  },
  "/chat": {
    fr: { title: "9ray AI — 9raya+", description: "9ray AI — Ton assistant pour le Bac : cours, exercices & explications instantanées." },
    ar: { title: "9ray AI — 9raya+", description: "9ray AI — مساعدك للباك: شرح الدروس، التمارين، والإجابات الفورية." },
  },
  "/report": {
    fr: { title: "Signaler un problème — 9raya+", description: "Signale une erreur dans une leçon ou un quiz." },
    ar: { title: "الإبلاغ عن مشكلة — 9raya+", description: "أبلغ عن خطأ في درس أو اختبار." },
  },
  "/more": {
    fr: { title: "Profil et réglages — 9raya+", description: "Gère ton profil, ta filière et tes réglages." },
    ar: { title: "الملف والإعدادات — 9raya+", description: "أدر ملفك ومسارك وإعداداتك." },
  },
  "/vault": {
    fr: { title: "Fiches de révision — 9raya+", description: "Fiches de synthèse et résumés pour le Bac." },
    ar: { title: "بطاقات المراجعة — 9raya+", description: "بطاقات تلخيص ومراجعة لامتحان الباك." },
  },
  "/stats": {
    fr: { title: "Statistiques — 9raya+", description: "Suis ta progression et tes scores." },
    ar: { title: "الإحصائيات — 9raya+", description: "تابع تقدمك ونتائجك." },
  },
  "/search": {
    fr: { title: "Recherche — 9raya+", description: "Recherche dans les leçons et les fiches." },
    ar: { title: "البحث — 9raya+", description: "ابحث في الدروس والبطاقات." },
  },
  "/offline": {
    fr: { title: "Hors ligne — 9raya+", description: "Télécharge le pack hors ligne." },
    ar: { title: "بدون اتصال — 9raya+", description: "نزّل حزمة العمل بدون اتصال." },
  },
  "/simulator": {
    fr: { title: "Simulateur de notes — 9raya+", description: "Simule ta moyenne du Bac." },
    ar: { title: "محاكي النقاط — 9raya+", description: "حاكِ معدل الباكالوريا." },
  },
  "/bookmarks": {
    fr: { title: "Favoris — 9raya+", description: "Tes leçons et fiches enregistrées." },
    ar: { title: "المفضلة — 9raya+", description: "دروسك وبطاقاتك المحفوظة." },
  },
  "/mistakes": {
    fr: { title: "Erreurs à retravailler — 9raya+", description: "Les questions où tu as fait des erreurs." },
    ar: { title: "الأخطاء للمراجعة — 9raya+", description: "الأسئلة التي أخطأت فيها." },
  },
  "/bac-libre": {
    fr: { title: "Bac Libre — 9raya+", description: "Parcours candidat libre pour le Bac marocain." },
    ar: { title: "الباك الحر — 9raya+", description: "مسار المرشح الحر لامتحان الباك المغربي." },
  },
};

function metaFor(pathname: string, lang: "fr" | "ar"): Meta {
  if (META[pathname]) return META[pathname][lang];
  if (pathname.startsWith("/lessons/")) {
    return lang === "ar"
      ? { title: "Leçon — 9raya+", description: "Leçon du Bac marocain." }
      : { title: "Leçon — 9raya+", description: "Leçon du Bac marocain." };
  }
  return META["/"][lang];
}

export default function SeoHead() {
  const pathname = usePathname();
  const { state } = useApp();
  const lang = state.lang === "ar" ? "ar" : "fr";
  useEffect(() => {
    const m = metaFor(pathname || "/", lang);
    document.title = m.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", m.description);
    else {
      const el = document.createElement("meta");
      el.name = "description";
      el.content = m.description;
      document.head.appendChild(el);
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [pathname, lang]);
  return null;
}
