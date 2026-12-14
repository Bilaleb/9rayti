"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/store";

type Meta = { title: string; description: string };

const META: Record<string, { fr: Meta; ar: Meta }> = {
  "/": {
    fr: { title: "9rayti — 9ray AI · Bac Maroc", description: "Réviser le Bac marocain gratuitement : prof AI en darija, arabe et français, leçons, quiz et examens chronométrés." },
    ar: { title: "9rayti — 9ray AI · باك المغرب", description: "المراجعة المجانية لامتحان الباكالوريا المغربية: أستاذ AI بالدارجة واللغة العربية والفرنسية، دروس، اختبارات وامتحانات مؤقتة." },
  },
  "/lessons": {
    fr: { title: "Leçons — 9rayti", description: "Leçons de 5 à 7 minutes pour le Bac marocain, avec quiz à la fin." },
    ar: { title: "الدروس — 9rayti", description: "دروس من 5 إلى 7 دقائق لامتحان الباكالوريا المغربية، مع اختبار في النهاية." },
  },
  "/chat": {
    fr: { title: "9ray AI — 9rayti", description: "Pose tes questions au prof AI en darija, arabe ou français." },
    ar: { title: "9ray AI — 9rayti", description: "اطرح أسئلتك على الأستاذ AI بالدارجة أو العربية أو الفرنسية." },
  },
  "/report": {
    fr: { title: "Signaler un problème — 9rayti", description: "Signale une erreur dans une leçon ou un quiz." },
    ar: { title: "الإبلاغ عن مشكلة — 9rayti", description: "أبلغ عن خطأ في درس أو اختبار." },
  },
  "/more": {
    fr: { title: "Profil et réglages — 9rayti", description: "Gère ton profil, ta filière et tes réglages." },
    ar: { title: "الملف والإعدادات — 9rayti", description: "أدر ملفك ومسارك وإعداداتك." },
  },
  "/vault": {
    fr: { title: "Fiches de révision — 9rayti", description: "Fiches de synthèse et résumés pour le Bac." },
    ar: { title: "بطاقات المراجعة — 9rayti", description: "بطاقات تلخيص ومراجعة لامتحان الباك." },
  },
  "/stats": {
    fr: { title: "Statistiques — 9rayti", description: "Suis ta progression et tes scores." },
    ar: { title: "الإحصائيات — 9rayti", description: "تابع تقدمك ونتائجك." },
  },
  "/search": {
    fr: { title: "Recherche — 9rayti", description: "Recherche dans les leçons et les fiches." },
    ar: { title: "البحث — 9rayti", description: "ابحث في الدروس والبطاقات." },
  },
  "/offline": {
    fr: { title: "Hors ligne — 9rayti", description: "Télécharge le pack hors ligne." },
    ar: { title: "بدون اتصال — 9rayti", description: "نزّل حزمة العمل بدون اتصال." },
  },
  "/simulator": {
    fr: { title: "Simulateur de notes — 9rayti", description: "Simule ta moyenne du Bac." },
    ar: { title: "محاكي النقاط — 9rayti", description: "حاكِ معدل الباكالوريا." },
  },
  "/bookmarks": {
    fr: { title: "Favoris — 9rayti", description: "Tes leçons et fiches enregistrées." },
    ar: { title: "المفضلة — 9rayti", description: "دروسك وبطاقاتك المحفوظة." },
  },
  "/mistakes": {
    fr: { title: "Erreurs à retravailler — 9rayti", description: "Les questions où tu as fait des erreurs." },
    ar: { title: "الأخطاء للمراجعة — 9rayti", description: "الأسئلة التي أخطأت فيها." },
  },
  "/bac-libre": {
    fr: { title: "Bac Libre — 9rayti", description: "Parcours candidat libre pour le Bac marocain." },
    ar: { title: "الباك الحر — 9rayti", description: "مسار المرشح الحر لامتحان الباك المغربي." },
  },
};

function metaFor(pathname: string, lang: "fr" | "ar"): Meta {
  if (META[pathname]) return META[pathname][lang];
  if (pathname.startsWith("/lessons/")) {
    return lang === "ar"
      ? { title: "Leçon — 9rayti", description: "Leçon du Bac marocain." }
      : { title: "Leçon — 9rayti", description: "Leçon du Bac marocain." };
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
