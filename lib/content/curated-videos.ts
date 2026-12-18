import type { ExerciseVideoItem, LessonVideo } from "../types";

/**
 * Curated videos from trusted Moroccan Baccalaureate teacher channels.
 * Every youtubeId was verified with YouTube oEmbed.
 */
export const CURATED_LESSON_MEDIA: Record<string, LessonVideo[]> = {
  "math-limites": [
    {
      "title": "إتصال دالة على مجال || Live 14 : Limites et continuité || #bac2027 Continuité sur un intervalle",
      "titleAr": "إتصال دالة على مجال || Live 14 : Limites et continuité || #bac2027 Continuité sur un intervalle",
      "channel": "Mustapha Aderdour",
      "youtubeId": "KhFsKup7tUk",
      "lang": "ar",
      "duration": "1:20:53",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Limites et continuité » avec une explication claire et des exemples.",
        "ar": "فهم درس « النهايات والاتصال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "إتصال دالة في نقطة || Live 13 : Limites et continuité || #bac2027 Continuité en un point",
      "titleAr": "إتصال دالة في نقطة || Live 13 : Limites et continuité || #bac2027 Continuité en un point",
      "channel": "Mustapha Aderdour",
      "youtubeId": "B9ySnZ7RUjY",
      "lang": "ar",
      "duration": "56:45",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Limites et continuité » avec une explication claire et des exemples.",
        "ar": "فهم درس « النهايات والاتصال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "تصحيح نموذج فرض محروس |  Live 24 : Limites et continuité |  Exercice copmlet",
      "titleAr": "تصحيح نموذج فرض محروس |  Live 24 : Limites et continuité |  Exercice copmlet",
      "channel": "Mustapha Aderdour",
      "youtubeId": "pm1HAj68aFI",
      "lang": "ar",
      "duration": "1:31:23",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Limites et continuité » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « النهايات والاتصال » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-derivation": [
    {
      "title": "Analyse math S1  دروس الجامعة:  fonctions à deux variables - 1er dérivées partielles",
      "titleAr": "Analyse math S1  دروس الجامعة:  fonctions à deux variables - 1er dérivées partielles",
      "channel": "Mustapha Aderdour",
      "youtubeId": "rxlhANNl7Ec",
      "lang": "ar",
      "duration": "22:47",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Dérivation et étude des fonctions » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاشتقاق ودراسة الدوال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Analyse math S1  دروس الجامعة:  fonctions à deux variables - Domaine de définition",
      "titleAr": "Analyse math S1  دروس الجامعة:  fonctions à deux variables - Domaine de définition",
      "channel": "Mustapha Aderdour",
      "youtubeId": "vzVl4TqAs3c",
      "lang": "ar",
      "duration": "36:05",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Dérivation et étude des fonctions » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاشتقاق ودراسة الدوال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Etude de fonction . 2 bac . resume .",
      "titleAr": "Etude de fonction . 2 bac . resume .",
      "channel": "Mouad Tahiri",
      "youtubeId": "mpITl5dHMeE",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
        "ar": "ملخص الدرس بالعربية: العدد المشتق، المماس، الاشتقاق، التغيرات والفروع اللانهائية."
      }
    }
  ],
  "math-suites": [
    {
      "title": "Les suites numériques. séance 5. 2Bac sciences. 5 المتتاليات العددية. الحصة",
      "titleAr": "Les suites numériques. séance 5. 2Bac sciences. 5 المتتاليات العددية. الحصة",
      "channel": "Math Varié",
      "youtubeId": "wXGsw_meVIM",
      "lang": "ar",
      "duration": "29:24",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Suites numériques » avec une explication claire et des exemples.",
        "ar": "فهم درس « المتتاليات العددية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Les suites numériques. séance 9. 2Bac sciences. 9 المتتاليات العددية. الحصة",
      "titleAr": "Les suites numériques. séance 9. 2Bac sciences. 9 المتتاليات العددية. الحصة",
      "channel": "Math Varié",
      "youtubeId": "k83tbKfQ_9E",
      "lang": "ar",
      "duration": "29:43",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Suites numériques » avec une explication claire et des exemples.",
        "ar": "فهم درس « المتتاليات العددية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Les suites numériques. Résumé du cours. 1 bac et 2 Bac sciences",
      "channel": "maths variés",
      "youtubeId": "arUvUcG9UuA",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Suites arithmétiques, géométriques, convergence et suites récurrentes.",
        "ar": "ملخص الدرس بالعربية: المتتاليات الحسابية والهندسية، التقارب والمتتاليات التراجعية."
      },
      "titleAr": "Les suites numériques. Résumé du cours. 1 bac et 2 Bac sciences"
    }
  ],
  "math-fonctions-logarithmiques": [
    {
      "title": "لايف 45 : الدوال اللوغاريتمية - الجزء 3 Fonctions logarithmes - Les limites",
      "titleAr": "لايف 45 : الدوال اللوغاريتمية - الجزء 3 Fonctions logarithmes - Les limites",
      "channel": "Mustapha Aderdour",
      "youtubeId": "_nluOKjxyxM",
      "lang": "ar",
      "duration": "47:26",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Fonctions logarithmiques » avec une explication claire et des exemples.",
        "ar": "فهم درس « الدوال اللوغاريتمية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "لايف 43 : الدوال اللوغاريتمية - الجزء 1 Fonctions logarithmes - Les régles",
      "titleAr": "لايف 43 : الدوال اللوغاريتمية - الجزء 1 Fonctions logarithmes - Les régles",
      "channel": "Mustapha Aderdour",
      "youtubeId": "R6H9FoP5L6I",
      "lang": "ar",
      "duration": "1:01:00",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Fonctions logarithmiques » avec une explication claire et des exemples.",
        "ar": "فهم درس « الدوال اللوغاريتمية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Fonctions logarithmes et exponentielles — Cours, méthodes et exercices",
      "channel": "محبي الرياضيات",
      "youtubeId": "twRTnj8f_jw",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Fonction ln, propriétés, limites et dérivée.",
        "ar": "ملخص الدرس بالعربية: دالة ln، خصائصها، النهايات والمشتقة."
      },
      "titleAr": "Fonctions logarithmes et exponentielles — Cours, méthodes et exercices"
    }
  ],
  "math-logarithme-2bac": [
    {
      "title": "Les fonctions exponentielles. séance 2. 2 Bac sciences. Equations et inéquations",
      "titleAr": "Les fonctions exponentielles. séance 2. 2 Bac sciences. Equations et inéquations",
      "channel": "Math Varié",
      "youtubeId": "L3bkzE6KHqE",
      "lang": "fr",
      "duration": "33:26",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Fonctions exponentielles » avec une explication claire et des exemples.",
        "ar": "فهم درس « الدوال الأسية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Les fonctions exponentielles. séance 4. 2 Bac sciences. La dérivée",
      "titleAr": "Les fonctions exponentielles. séance 4. 2 Bac sciences. La dérivée",
      "channel": "Math Varié",
      "youtubeId": "3u0mevlfavY",
      "lang": "fr",
      "duration": "26:06",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Fonctions exponentielles » avec une explication claire et des exemples.",
        "ar": "فهم درس « الدوال الأسية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Fonctions logarithmes — 2ème Bac",
      "titleAr": "الدوال اللوغاريتمية — الثانية باك",
      "channel": "Rabie Ghazouani",
      "youtubeId": "IWUcMDj0XhM",
      "lang": "ar",
      "takeaway": {
        "fr": "En arabe : Fonctions exponentielles — explications, exemples et méthode de révision.",
        "ar": "شرح بالعربية: الدوال الأسية مع أمثلة وتمارين تطبيقية."
      }
    }
  ],
  "math-calcul-integral": [
    {
      "title": "لايف 66 : حساب التكامل || حساب المساحة Calcul d'intégrale || Calcul d'aire et volumes",
      "titleAr": "لايف 66 : حساب التكامل || حساب المساحة Calcul d'intégrale || Calcul d'aire et volumes",
      "channel": "Mustapha Aderdour",
      "youtubeId": "8oBzZY97ktY",
      "lang": "ar",
      "duration": "56:10",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Calcul intégral » avec une explication claire et des exemples.",
        "ar": "فهم درس « الحساب التكاملي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Calcul d'integrale 2# : Méthodes de calcul des intégrales partie 1",
      "titleAr": "Calcul d'integrale 2# : Méthodes de calcul des intégrales partie 1",
      "channel": "Mustapha Aderdour",
      "youtubeId": "4xtBsCQdvGg",
      "lang": "fr",
      "duration": "20:59",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Calcul intégral » avec une explication claire et des exemples.",
        "ar": "فهم درس « الحساب التكاملي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Correction || Examen national 2022 || Calcul d'intégrale",
      "titleAr": "Correction || Examen national 2022 || Calcul d'intégrale",
      "channel": "Mustapha Aderdour",
      "youtubeId": "150pKE7w0EE",
      "lang": "fr",
      "duration": "15:08",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Calcul intégral » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الحساب التكاملي » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-equations-differentielles-2bac": [
    {
      "title": "لايف 68 : المعادلات التفاضلية || معادلات من الدرجة الأولى Equations différentielles || Propriètès",
      "titleAr": "لايف 68 : المعادلات التفاضلية || معادلات من الدرجة الأولى Equations différentielles || Propriètès",
      "channel": "Mustapha Aderdour",
      "youtubeId": "L39UOS4Gcjw",
      "lang": "ar",
      "duration": "57:19",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Équations différentielles » avec une explication claire et des exemples.",
        "ar": "فهم درس « المعادلات التفاضلية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "لايف 69 : المعادلات التفاضلية || معادلات من الدرجة الثانية Equations différentielles || Propriètès",
      "titleAr": "لايف 69 : المعادلات التفاضلية || معادلات من الدرجة الثانية Equations différentielles || Propriètès",
      "channel": "Mustapha Aderdour",
      "youtubeId": "JHCBqvj3_Eg",
      "lang": "ar",
      "duration": "50:34",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Équations différentielles » avec une explication claire et des exemples.",
        "ar": "فهم درس « المعادلات التفاضلية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Les équations différentielles. Séance 3. 2 Bac. Série d'exercices N1",
      "titleAr": "Les équations différentielles. Séance 3. 2 Bac. Série d'exercices N1",
      "channel": "Math Varié",
      "youtubeId": "Vmuh3Pqw2hI",
      "lang": "fr",
      "duration": "33:51",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Équations différentielles » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « المعادلات التفاضلية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-complexes": [
    {
      "title": "لايف  52  : الأعداد العقدية الشكل المثلثي   Nombres complexes Forme trigonométrique",
      "titleAr": "لايف  52  : الأعداد العقدية الشكل المثلثي   Nombres complexes Forme trigonométrique",
      "channel": "Mustapha Aderdour",
      "youtubeId": "KLfVi2oHd3k",
      "lang": "ar",
      "duration": "57:55",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Nombres complexes » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأعداد العقدية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Les nombres complexes 2# : Forme algébrique prt1",
      "titleAr": "Les nombres complexes 2# : Forme algébrique prt1",
      "channel": "Mustapha Aderdour",
      "youtubeId": "xct9bPy_Z8U",
      "lang": "fr",
      "duration": "16:07",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Nombres complexes » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأعداد العقدية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Correction || Examen national 2025 || Nombres complexes",
      "titleAr": "Correction || Examen national 2025 || Nombres complexes",
      "channel": "Mustapha Aderdour",
      "youtubeId": "BjRYEbu24qo",
      "lang": "fr",
      "duration": "33:46",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Nombres complexes » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الأعداد العقدية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-geometrie-1bac": [
    {
      "title": "لايف 71 : الهندسة الفضائية || Géométrie dans l'espace  || Propriètès + Exemples",
      "titleAr": "لايف 71 : الهندسة الفضائية || Géométrie dans l'espace  || Propriètès + Exemples",
      "channel": "Mustapha Aderdour",
      "youtubeId": "RTdlk4u6aBU",
      "lang": "ar",
      "duration": "59:37",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Géométrie dans l'espace » avec une explication claire et des exemples.",
        "ar": "فهم درس « الهندسة الفضائية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "تلخيص الهندسة الفضائية Géométrie dans l'espace : اللي استفذ احط التقاشر فالكومونتير 😍❤️🧦🧦🧦🧦🧦🧦🧦",
      "titleAr": "تلخيص الهندسة الفضائية Géométrie dans l'espace : اللي استفذ احط التقاشر فالكومونتير 😍❤️🧦🧦🧦🧦🧦🧦🧦",
      "channel": "Mustapha Aderdour",
      "youtubeId": "u-f9NTDL5uA",
      "lang": "ar",
      "duration": "1:25:42",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Géométrie dans l'espace » avec une explication claire et des exemples.",
        "ar": "فهم درس « الهندسة الفضائية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Le produit scalaire. séance 10. 1 Bac. Correction modèle contrôle N3",
      "titleAr": "الجداء السلمي. الحصة 10. 1 باك. تصحيح نموذج فرض N3",
      "channel": "maths variés",
      "youtubeId": "98rGHZCuvks",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Produit scalaire et vectoriel, équation cartésienne du plan et sphère.",
        "ar": "ملخص الدرس بالعربية: الجداء السلمي والمتّجهي، معادلة المستوى الديكارتية والكرة."
      }
    }
  ],
  "math-probabilites": [
    {
      "title": "لايف 79 : الإحتمالات Variable aléatoire  || Probabilités  ||  المتغير العشوائي",
      "titleAr": "لايف 79 : الإحتمالات Variable aléatoire  || Probabilités  ||  المتغير العشوائي",
      "channel": "Mustapha Aderdour",
      "youtubeId": "sp18Sixfun0",
      "lang": "ar",
      "duration": "1:07:47",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Calcul des probabilités » avec une explication claire et des exemples.",
        "ar": "فهم درس « حساب الاحتمالات » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "لايف 85 : الإحتمالات Arbre de probabilité || Probabilités  ||  شجرة الإحتمال",
      "titleAr": "لايف 85 : الإحتمالات Arbre de probabilité || Probabilités  ||  شجرة الإحتمال",
      "channel": "Mustapha Aderdour",
      "youtubeId": "OFgLdhy9MhU",
      "lang": "ar",
      "duration": "1:02:19",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Calcul des probabilités » avec une explication claire et des exemples.",
        "ar": "فهم درس « حساب الاحتمالات » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Probabilités 2BAC — Exercice corrigé examen national",
      "channel": "Timath",
      "youtubeId": "iiGe1M9_tr0",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Dénombrement, probabilité conditionnelle, indépendance et loi binomiale.",
        "ar": "ملخص الدرس بالعربية: العد، الاحتمال الشرطي، الاستقلال والقانون ذي الحدين."
      },
      "titleAr": "Probabilités 2BAC — Exercice corrigé examen national"
    }
  ],
  "pc-ondes": [
    {
      "title": "2BAC Biof | Les Ondes Lumineuses : Rappel du Cours + question de Synthèse  - avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Les Ondes Lumineuses : Rappel du Cours + question de Synthèse  - avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "NQOpn0KEvM8",
      "lang": "fr",
      "duration": "30:16",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Ondes mécaniques et lumineuses » avec une explication claire et des exemples.",
        "ar": "فهم درس « الموجات الميكانيكية والضوئية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Les Ondes Lumineuses : Cours Complet  + Astuces, Bonus - avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Les Ondes Lumineuses : Cours Complet  + Astuces, Bonus - avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "ysA1ntlPkZ8",
      "lang": "fr",
      "duration": "41:54",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Ondes mécaniques et lumineuses » avec une explication claire et des exemples.",
        "ar": "فهم درس « الموجات الميكانيكية والضوئية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Les Ondes Lumineuses : Exercice Global , Astuces, Bonus - avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Les Ondes Lumineuses : Exercice Global , Astuces, Bonus - avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "OlGPC3RmIN0",
      "lang": "fr",
      "duration": "51:21",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Ondes mécaniques et lumineuses » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الموجات الميكانيكية والضوئية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-radioactivite": [
    {
      "title": "2BAC Biof | Nucléaire - Décroissance Radioactive : Cours Complet + Astuces  avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Nucléaire - Décroissance Radioactive : Cours Complet + Astuces  avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "Y4E8hmh5lJ8",
      "lang": "fr",
      "duration": "1:19:43",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Décroissance radioactive » avec une explication claire et des exemples.",
        "ar": "فهم درس « الانحلال المشع » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Décroissance Radioactive: Cours + Astuces - Prof Noureddine | 2 BAC Biof",
      "titleAr": "Décroissance Radioactive: Cours + Astuces - Prof Noureddine | 2 BAC Biof",
      "channel": "Prof noureddine Physique",
      "youtubeId": "19802wryS34",
      "lang": "fr",
      "duration": "49:44",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Décroissance radioactive » avec une explication claire et des exemples.",
        "ar": "فهم درس « الانحلال المشع » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Nucléaire - La décroissance radioactive : Exercice + Correction - avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Nucléaire - La décroissance radioactive : Exercice + Correction - avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "0FieI6XSYLg",
      "lang": "fr",
      "duration": "24:39",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Décroissance radioactive » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الانحلال المشع » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-noyaux-energie-2bac": [
    {
      "title": "Nucléaire - Noyaux: Masse, Enérgie  - Prof Noureddine | 2 BAC Biof",
      "titleAr": "Nucléaire - Noyaux: Masse, Enérgie  - Prof Noureddine | 2 BAC Biof",
      "channel": "Prof noureddine Physique",
      "youtubeId": "F3zMlBg7xDg",
      "lang": "fr",
      "duration": "46:25",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Noyaux, masse et énergie » avec une explication claire et des exemples.",
        "ar": "فهم درس « النوى والكتلة والطاقة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2 BAC Biof - Noyaux, masse et énergie: Le Cours Complet",
      "titleAr": "2 BAC Biof - Noyaux, masse et énergie: Le Cours Complet",
      "channel": "Prof noureddine Physique",
      "youtubeId": "TJBhiTxMyPs",
      "lang": "fr",
      "duration": "29:23",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Noyaux, masse et énergie » avec une explication claire et des exemples.",
        "ar": "فهم درس « النوى والكتلة والطاقة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "pc-dipole-rc": [
    {
      "title": "2BAC Biof | Dipôle RC - Résumé & Astuces & Cas - avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Dipôle RC - Résumé & Astuces & Cas - avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "uj0WLvvE7EM",
      "lang": "fr",
      "duration": "1:08:46",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Dipôle RC » avec une explication claire et des exemples.",
        "ar": "فهم درس « ثنائي القطب RC » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Dipôle RC: National SM 2017 Normal + Correction - avec Prof. Noureddine",
      "titleAr": "2BAC Biof | Dipôle RC: National SM 2017 Normal + Correction - avec Prof. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "ftu-Sn7fDE8",
      "lang": "fr",
      "duration": "27:56",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Dipôle RC » avec une explication claire et des exemples.",
        "ar": "فهم درس « ثنائي القطب RC » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Dipôle RC en Charge + Dipôle RLC: Exercice + Correction, avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Dipôle RC en Charge + Dipôle RLC: Exercice + Correction, avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "A94oaKLB5u4",
      "lang": "fr",
      "duration": "30:57",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Dipôle RC » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « ثنائي القطب RC » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-dipole-rl": [
    {
      "title": "2BAC Biof | Dipôle RL : Cours + Astuces - avec Prof. Noureddine",
      "titleAr": "2BAC Biof | Dipôle RL : Cours + Astuces - avec Prof. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "toQhGoMQdE8",
      "lang": "fr",
      "duration": "39:26",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Dipôle RL » avec une explication claire et des exemples.",
        "ar": "فهم درس « ثنائي القطب RL » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof - Electricité: Dipôle RL \"Cours Complet\" - Prof Noureddine",
      "titleAr": "2BAC Biof - Electricité: Dipôle RL \"Cours Complet\" - Prof Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "h2Dn_Q3GC9k",
      "lang": "fr",
      "duration": "29:56",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Dipôle RL » avec une explication claire et des exemples.",
        "ar": "فهم درس « ثنائي القطب RL » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC BIOF | Électricité - Dipôle RL : Cours + Exercices + Astuces  - avec Prof. Noureddine",
      "titleAr": "2BAC BIOF | Électricité - Dipôle RL : Cours + Exercices + Astuces  - avec Prof. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "l5bvGwp32WM",
      "lang": "fr",
      "duration": "58:16",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Dipôle RL » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « ثنائي القطب RL » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-oscillations-libres-dans-un-circuit-rlc-serie": [
    {
      "title": "Dipôle RLC Libre - Circuit RLC (avec resistances): Cours + Astuces - Prof Noureddine | 2 BAC Biof",
      "titleAr": "Dipôle RLC Libre - Circuit RLC (avec resistances): Cours + Astuces - Prof Noureddine | 2 BAC Biof",
      "channel": "Prof noureddine Physique",
      "youtubeId": "dLdMfaCgRQ4",
      "lang": "fr",
      "duration": "42:41",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Oscillations libres d'un circuit RLC série » avec une explication claire et des exemples.",
        "ar": "فهم درس « التذبذبات الحرة لدارة RLC على التوالي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Dipôle RLC Libre - Circuit LC: Cours + Astuces - Prof Noureddine | 2 BAC Biof",
      "titleAr": "Dipôle RLC Libre - Circuit LC: Cours + Astuces - Prof Noureddine | 2 BAC Biof",
      "channel": "Prof noureddine Physique",
      "youtubeId": "8ch_YKt_-j0",
      "lang": "fr",
      "duration": "1:00:37",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Oscillations libres d'un circuit RLC série » avec une explication claire et des exemples.",
        "ar": "فهم درس « التذبذبات الحرة لدارة RLC على التوالي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Dipôle RLC + Entretien du Circuit: Exercice + Correction, avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Dipôle RLC + Entretien du Circuit: Exercice + Correction, avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "LNulB0Kx6_8",
      "lang": "fr",
      "duration": "38:54",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Oscillations libres d'un circuit RLC série » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « التذبذبات الحرة لدارة RLC على التوالي » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-2bac-mecanique": [
    {
      "title": "2BAC BIOF | Les lois de NEWTON - Mécanique à Zéro avec Prof. Noureddine",
      "titleAr": "2BAC BIOF | Les lois de NEWTON - Mécanique à Zéro avec Prof. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "agA_DAvm3dM",
      "lang": "fr",
      "duration": "1:13:59",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Lois de Newton et mouvements plans » avec une explication claire et des exemples.",
        "ar": "فهم درس « قوانين نيوتن والحركات المستوية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Mécanique -Les Lois de Newton+Projectile: Problème Complet, avec Pr. Noureddine Physique",
      "titleAr": "2BAC Biof | Mécanique -Les Lois de Newton+Projectile: Problème Complet, avec Pr. Noureddine Physique",
      "channel": "Prof noureddine Physique",
      "youtubeId": "5MBoM4MzYno",
      "lang": "fr",
      "duration": "1:00:44",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Lois de Newton et mouvements plans » avec une explication claire et des exemples.",
        "ar": "فهم درس « قوانين نيوتن والحركات المستوية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Mécanique - Les Lois de NEWTON: Exercice + Correction, avec Pr. Noureddine Physique",
      "titleAr": "2BAC Biof | Mécanique - Les Lois de NEWTON: Exercice + Correction, avec Pr. Noureddine Physique",
      "channel": "Prof noureddine Physique",
      "youtubeId": "-qwU8bZYUi8",
      "lang": "fr",
      "duration": "46:31",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Lois de Newton et mouvements plans » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « قوانين نيوتن والحركات المستوية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-cinetique-chimique-et-suivi-temporel": [
    {
      "title": "2BAC Biof | Suivi Temporel-Vitesse Volumique : Cours Complet  + Astuces, Bonus - avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Suivi Temporel-Vitesse Volumique : Cours Complet  + Astuces, Bonus - avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "xuarH2zH8FA",
      "lang": "fr",
      "duration": "1:03:06",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Cinétique chimique et suivi temporel » avec une explication claire et des exemples.",
        "ar": "فهم درس « الحركية الكيميائية والتتبع الزمني » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Suivi Temporel-Vitesse Volumique en utilisant un tableau des résultats(exo+correction)",
      "titleAr": "2BAC Biof | Suivi Temporel-Vitesse Volumique en utilisant un tableau des résultats(exo+correction)",
      "channel": "Prof noureddine Physique",
      "youtubeId": "ksnhwBczABw",
      "lang": "fr",
      "duration": "14:42",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Cinétique chimique et suivi temporel » avec une explication claire et des exemples.",
        "ar": "فهم درس « الحركية الكيميائية والتتبع الزمني » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Suivi Temporel par CONDUCTANCE -Vitesse Volumique : Exercice + Correction",
      "titleAr": "2BAC Biof | Suivi Temporel par CONDUCTANCE -Vitesse Volumique : Exercice + Correction",
      "channel": "Prof noureddine Physique",
      "youtubeId": "3v-wRjb_aFU",
      "lang": "fr",
      "duration": "41:36",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Cinétique chimique et suivi temporel » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الحركية الكيميائية والتتبع الزمني » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-equilibre-chimique-et-reactions-acido-basiques": [
    {
      "title": "2BAC Biof | Les Réactions Acido-Basique : Résumé Global  avec Pr. Noureddine Physique",
      "titleAr": "2BAC Biof | Les Réactions Acido-Basique : Résumé Global  avec Pr. Noureddine Physique",
      "channel": "Prof noureddine Physique",
      "youtubeId": "onSjMIpiJO8",
      "lang": "fr",
      "duration": "1:07:23",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Équilibre chimique et réactions acido-basiques » avec une explication claire et des exemples.",
        "ar": "فهم درس « التوازن الكيميائي والتفاعلات الحمضية القاعدية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Acido-Basique: Résumé + Astuces - avec Prof. Noureddine | شرح شامل و مفصل",
      "titleAr": "Acido-Basique: Résumé + Astuces - avec Prof. Noureddine | شرح شامل و مفصل",
      "channel": "Prof noureddine Physique",
      "youtubeId": "quCHySViDJo",
      "lang": "ar",
      "duration": "30:20",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Équilibre chimique et réactions acido-basiques » avec une explication claire et des exemples.",
        "ar": "فهم درس « التوازن الكيميائي والتفاعلات الحمضية القاعدية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Transformations liées à des réactions acide-base: Exercice Complet avec Prof. Noureddine",
      "titleAr": "2BAC Biof | Transformations liées à des réactions acide-base: Exercice Complet avec Prof. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "bZq3bzW3aGg",
      "lang": "fr",
      "duration": "47:17",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Équilibre chimique et réactions acido-basiques » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « التوازن الكيميائي والتفاعلات الحمضية القاعدية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-piles-et-electrolyse": [
    {
      "title": "2BAC Biof | Transformations spontanées dans les piles et production d'énergie - avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Transformations spontanées dans les piles et production d'énergie - avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "8u0nv8OenVY",
      "lang": "fr",
      "duration": "49:04",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Piles et électrolyse » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأعمدة والتحليل الكهربائي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2 BAC Biof - Les Piles (Cours Complet) - Prof Noureddine",
      "titleAr": "2 BAC Biof - Les Piles (Cours Complet) - Prof Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "rfAeGeMYhQc",
      "lang": "fr",
      "duration": "46:40",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Piles et électrolyse » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأعمدة والتحليل الكهربائي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Chimie - Electrolyse : Exercice Corrigé - Prof Noureddine | 2 BAC Biof",
      "titleAr": "Chimie - Electrolyse : Exercice Corrigé - Prof Noureddine | 2 BAC Biof",
      "channel": "Prof noureddine Physique",
      "youtubeId": "WGBUIW48keI",
      "lang": "fr",
      "duration": "17:52",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Piles et électrolyse » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الأعمدة والتحليل الكهربائي » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-chimie-organique-2bac": [
    {
      "title": "2BAC Biof | Chimie Organique: Estérification - Hydrolyse, avec Prof Noureddine",
      "titleAr": "2BAC Biof | Chimie Organique: Estérification - Hydrolyse, avec Prof Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "Lb4ZBD_zEho",
      "lang": "fr",
      "duration": "13:46",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Chimie organique : estérification et hydrolyse » avec une explication claire et des exemples.",
        "ar": "فهم درس « الكيمياء العضوية: الأسترة والحلمأة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof - Chimie Organique (Rappel + Estérification) - Prof Noureddine",
      "titleAr": "2BAC Biof - Chimie Organique (Rappel + Estérification) - Prof Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "86eQdyqiSqY",
      "lang": "fr",
      "duration": "58:08",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Chimie organique : estérification et hydrolyse » avec une explication claire et des exemples.",
        "ar": "فهم درس « الكيمياء العضوية: الأسترة والحلمأة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Chimie Organique - Estérification: Exercice corrigé - avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Chimie Organique - Estérification: Exercice corrigé - avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "WAoQgOyK0ko",
      "lang": "fr",
      "duration": "36:38",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Chimie organique : estérification et hydrolyse » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الكيمياء العضوية: الأسترة والحلمأة » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-modulation-amplitude": [
    {
      "title": "2BAC Biof - La modulation d'amplitude (Partie 1: Modulation) - Prof Noureddine",
      "titleAr": "2BAC Biof - La modulation d'amplitude (Partie 1: Modulation) - Prof Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "BwdjjTcwJSQ",
      "lang": "fr",
      "duration": "30:39",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Modulation d'amplitude » avec une explication claire et des exemples.",
        "ar": "فهم درس « تضمين الوسع » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | La modulation d'amplitude: Cours + Astuces - Prof Noureddine",
      "titleAr": "2BAC Biof | La modulation d'amplitude: Cours + Astuces - Prof Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "_Fv0AZ6jPcQ",
      "lang": "fr",
      "duration": "45:52",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Modulation d'amplitude » avec une explication claire et des exemples.",
        "ar": "فهم درس « تضمين الوسع » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof - La modulation d'amplitude (Partie 2: Démodulation) - Prof Noureddine",
      "titleAr": "2BAC Biof - La modulation d'amplitude (Partie 2: Démodulation) - Prof Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "2u5sGb7IE88",
      "lang": "fr",
      "duration": "16:25",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Modulation d'amplitude » avec une explication claire et des exemples.",
        "ar": "فهم درس « تضمين الوسع » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "pc-chute-frottements-champs": [
    {
      "title": "2BAC Biof | Chute Verticale (Chute Libre + Chute dans un fluide )- cours complet-avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Chute Verticale (Chute Libre + Chute dans un fluide )- cours complet-avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "IwvIHKf8OeI",
      "lang": "fr",
      "duration": "42:06",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Chute verticale avec frottements et mouvements dans un champ électrique/magnétique » avec une explication claire et des exemples.",
        "ar": "فهم درس « السقوط الرأسي باحتكاك وحركة جسيم مشحون في مجال كهربائي ومغناطيسي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Mouvement d'Une Particule Chargée Dans Un Champ Magnétique-exercice -avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Mouvement d'Une Particule Chargée Dans Un Champ Magnétique-exercice -avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "aQKnXzKSSkI",
      "lang": "fr",
      "duration": "15:40",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Chute verticale avec frottements et mouvements dans un champ électrique/magnétique » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « السقوط الرأسي باحتكاك وحركة جسيم مشحون في مجال كهربائي ومغناطيسي » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "Chute verticale avec frottement — Exercice corrigé",
      "channel": "Prof Ayoub PC",
      "youtubeId": "G8goS6Nw4Vo",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Frottements fluides et vitesse limite ; mouvement d'une charge dans un champ électrique uniforme et dans un champ magnétique.",
        "ar": "ملخص الدرس بالعربية: الاحتكاكات المائعة والسرعة الحدية؛ حركة شحنة في مجال كهربائي منتظم وفي مجال مغناطيسي."
      },
      "titleAr": "Chute verticale avec frottement — Exercice corrigé"
    }
  ],
  "svt-nature-et-expression-de-l-information-genetique": [
    {
      "title": "Traduction -l’information génétique",
      "titleAr": "Traduction -l’information génétique",
      "channel": "Prof El Boukhari",
      "youtubeId": "jVt00K8iRdo",
      "lang": "fr",
      "duration": "14:43",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Nature et expression de l'information génétique » avec une explication claire et des exemples.",
        "ar": "فهم درس « طبيعة المعلومة الوراثية والتعبير عنها » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "منهجية الإجابة على أي وطني في الخبر الوراثي Methodologie l’information génétique",
      "titleAr": "منهجية الإجابة على أي وطني في الخبر الوراثي Methodologie l’information génétique",
      "channel": "Prof El Boukhari",
      "youtubeId": "wFNjTvbQNC8",
      "lang": "ar",
      "duration": "45:59",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Nature et expression de l'information génétique » avec une explication claire et des exemples.",
        "ar": "فهم درس « طبيعة المعلومة الوراثية والتعبير عنها » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
      "titleAr": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
      "channel": "Prof El Boukhari",
      "youtubeId": "PcWqKeTMIn8",
      "lang": "ar",
      "duration": "11:47",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Nature et expression de l'information génétique » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « طبيعة المعلومة الوراثية والتعبير عنها » مع الحل خطوة بخطوة."
      }
    }
  ],
  "svt-transmission-de-l-information-genetique-et-genie-genetique": [
    {
      "title": "الجزء 1 : الهندسة الوراثية Le génie génétique  Biof /Ar 🔥",
      "titleAr": "الجزء 1 : الهندسة الوراثية Le génie génétique  Biof /Ar 🔥",
      "channel": "Prof El Boukhari",
      "youtubeId": "TJzENDPxFEg",
      "lang": "ar",
      "duration": "9:35",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Transmission de l'information génétique et génie génétique » avec une explication claire et des exemples.",
        "ar": "فهم درس « نقل المعلومة الوراثية والهندسة الوراثية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Traduction -l’information génétique",
      "titleAr": "Traduction -l’information génétique",
      "channel": "Prof El Boukhari",
      "youtubeId": "jVt00K8iRdo",
      "lang": "fr",
      "duration": "14:43",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Transmission de l'information génétique et génie génétique » avec une explication claire et des exemples.",
        "ar": "فهم درس « نقل المعلومة الوراثية والهندسة الوراثية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
      "titleAr": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
      "channel": "Prof El Boukhari",
      "youtubeId": "PcWqKeTMIn8",
      "lang": "ar",
      "duration": "11:47",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Transmission de l'information génétique et génie génétique » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « نقل المعلومة الوراثية والهندسة الوراثية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "svt-genetique-pop": [
    {
      "title": "Génétique humaine et de population : correction national 2019",
      "titleAr": "Génétique humaine et de population : correction national 2019",
      "channel": "Prof El Boukhari",
      "youtubeId": "ODd3XAAFQ6w",
      "lang": "fr",
      "duration": "9:38",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Génétique humaine et génétique des populations » avec une explication claire et des exemples.",
        "ar": "فهم درس « الوراثة البشرية ووراثة الساكنات » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "✅الجزء الأول : وراثة الساكنة واخا تكون زرك والله😍🎓Génétique de population",
      "titleAr": "✅الجزء الأول : وراثة الساكنة واخا تكون زرك والله😍🎓Génétique de population",
      "channel": "Prof El Boukhari",
      "youtubeId": "03L9OtX8phA",
      "lang": "ar",
      "duration": "42:49",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Génétique humaine et génétique des populations » avec une explication claire et des exemples.",
        "ar": "فهم درس « الوراثة البشرية ووراثة الساكنات » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "كيفاش تجاوب على أي وطني في الوراثة البشرية Biof et Arabe",
      "titleAr": "كيفاش تجاوب على أي وطني في الوراثة البشرية Biof et Arabe",
      "channel": "Prof El Boukhari",
      "youtubeId": "ieH1Iq23aIA",
      "lang": "ar",
      "duration": "1:01:36",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Génétique humaine et génétique des populations » avec une explication claire et des exemples.",
        "ar": "فهم درس « الوراثة البشرية ووراثة الساكنات » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "svt-immunologie": [
    {
      "title": "المناعة 70% Immunité%",
      "titleAr": "المناعة 70% Immunité%",
      "channel": "Prof El Boukhari",
      "youtubeId": "lr5X2rKg6QI",
      "lang": "ar",
      "duration": "1:11:30",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Immunologie » avec une explication claire et des exemples.",
        "ar": "فهم درس « علم المناعة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Immunité المناعة مسلك SVT BIOF ET ARABE NON SPÉCIFIQUE غير نوعية",
      "titleAr": "Immunité المناعة مسلك SVT BIOF ET ARABE NON SPÉCIFIQUE غير نوعية",
      "channel": "Prof El Boukhari",
      "youtubeId": "TrWgMhbrJqM",
      "lang": "ar",
      "duration": "27:35",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Immunologie » avec une explication claire et des exemples.",
        "ar": "فهم درس « علم المناعة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Immunologie — Réponse non spécifique et spécifique",
      "channel": "Prof Faress",
      "youtubeId": "zacsHwhC2RQ",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Soi et non-soi, immunité innée et adaptative, vaccination et dysfonctionnements.",
        "ar": "ملخص الدرس بالعربية: الذاتي وغير الذاتي والمناعة الفطرية والتكيفية والتلقيح واضطرابات المناعة."
      },
      "titleAr": "Immunologie — Réponse non spécifique et spécifique"
    }
  ],
  "svt-pollution-matieres-radioactives": [
    {
      "title": "Pollution : chapitre 1 les techniques de valorisation les déchets ménagers ",
      "titleAr": "Pollution : chapitre 1 les techniques de valorisation les déchets ménagers ",
      "channel": "Prof El Boukhari",
      "youtubeId": "a_FKbaKQwzU",
      "lang": "fr",
      "duration": "29:50",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Utilisation des matières organiques et inorganiques (Pollution & matières radioactives) » avec une explication claire et des exemples.",
        "ar": "فهم درس « استعمال المواد العضوية وغير العضوية (التلوث والمواد المشعة) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Pollution : Chapitre 2 : Pollution de l'air ",
      "titleAr": "Pollution : Chapitre 2 : Pollution de l'air ",
      "channel": "Prof El Boukhari",
      "youtubeId": "B5UGHcm98x8",
      "lang": "fr",
      "duration": "19:58",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Utilisation des matières organiques et inorganiques (Pollution & matières radioactives) » avec une explication claire et des exemples.",
        "ar": "فهم درس « استعمال المواد العضوية وغير العضوية (التلوث والمواد المشعة) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Pollution : Contrôle de qualité et salubrité les milieux Naturels ",
      "titleAr": "Pollution : Contrôle de qualité et salubrité les milieux Naturels ",
      "channel": "Prof El Boukhari",
      "youtubeId": "LqiDWC9wKQU",
      "lang": "fr",
      "duration": "13:54",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Utilisation des matières organiques et inorganiques (Pollution & matières radioactives) » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « استعمال المواد العضوية وغير العضوية (التلوث والمواد المشعة) » مع الحل خطوة بخطوة."
      }
    }
  ],
  "philo-1bac-personne": [
    {
      "title": "الشخص بين الضرورة والحرية | الوضع البشري | مفهوم الشخص  |  الثانية بكالوريا | امثلة من الواقع ❤✔",
      "titleAr": "الشخص بين الضرورة والحرية | الوضع البشري | مفهوم الشخص  |  الثانية بكالوريا | امثلة من الواقع ❤✔",
      "channel": "Mol El Falsafa",
      "youtubeId": "BwgkLE4NgE0",
      "lang": "ar",
      "duration": "8:47",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الوضع البشري : الشخص » avec une explication claire et des exemples.",
        "ar": "فهم درس « الوضع البشري : الشخص » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الشخص والهوية | مجزوءة الوضع البشري | مادة الفلسفة الثانية بكالوريا | الفلسفة سهلة مع مول الفلسفة ❤✔",
      "titleAr": "الشخص والهوية | مجزوءة الوضع البشري | مادة الفلسفة الثانية بكالوريا | الفلسفة سهلة مع مول الفلسفة ❤✔",
      "channel": "Mol El Falsafa",
      "youtubeId": "n2Ia6EwwdCY",
      "lang": "ar",
      "duration": "10:09",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الوضع البشري : الشخص » avec une explication claire et des exemples.",
        "ar": "فهم درس « الوضع البشري : الشخص » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "درس الشخص والهوية بطريقة سهلة ومبسطة | مجزوءة الوضع البشري | فلسفة 2BAC.",
      "titleAr": "درس الشخص والهوية بطريقة سهلة ومبسطة | مجزوءة الوضع البشري | فلسفة 2BAC.",
      "channel": "Mol El Falsafa",
      "youtubeId": "wNTtnLunQ64",
      "lang": "ar",
      "duration": "25:41",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الوضع البشري : الشخص » avec une explication claire et des exemples.",
        "ar": "فهم درس « الوضع البشري : الشخص » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "philo-1bac-autrui": [
    {
      "title": "مجزوءة الوضع البشري / درس الغير / وجود الغير / معرفة الغير / العلاقة مع الغير شرح بالامثلة من الواقع",
      "titleAr": "مجزوءة الوضع البشري / درس الغير / وجود الغير / معرفة الغير / العلاقة مع الغير شرح بالامثلة من الواقع",
      "channel": "Mol El Falsafa",
      "youtubeId": "37cRu4Zuyes",
      "lang": "ar",
      "duration": "23:10",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الوضع البشري : الغير » avec une explication claire et des exemples.",
        "ar": "فهم درس « الوضع البشري : الغير » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الغير  ملخص درس الغير في الفلسفة ثانية باك 💡 مجزوءة الوضع البشري بطريقة مبسطة",
      "titleAr": "الغير  ملخص درس الغير في الفلسفة ثانية باك 💡 مجزوءة الوضع البشري بطريقة مبسطة",
      "channel": "Mol El Falsafa",
      "youtubeId": "5A7StesWiQY",
      "lang": "ar",
      "duration": "23:10",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الوضع البشري : الغير » avec une explication claire et des exemples.",
        "ar": "فهم درس « الوضع البشري : الغير » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "وجود الغير | درس الغير | مجزوءة الوضع البشري | الفلسفة الثانية بكالوريا | امثلة من الواقع ✅",
      "titleAr": "وجود الغير | درس الغير | مجزوءة الوضع البشري | الفلسفة الثانية بكالوريا | امثلة من الواقع ✅",
      "channel": "Mol El Falsafa",
      "youtubeId": "PesnPTZNXiQ",
      "lang": "ar",
      "duration": "9:24",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الوضع البشري : الغير » avec une explication claire et des exemples.",
        "ar": "فهم درس « الوضع البشري : الغير » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "philo-2bac-theorie-experience": [
    {
      "title": "مواقف مجزوءة المعرفة | النظرية والتجربة | الحقيقة | العلمية في العلوم الانسانية |الفلسفة الثانية باك",
      "titleAr": "مواقف مجزوءة المعرفة | النظرية والتجربة | الحقيقة | العلمية في العلوم الانسانية |الفلسفة الثانية باك",
      "channel": "Mol El Falsafa",
      "youtubeId": "d72zyW_tXI8",
      "lang": "ar",
      "duration": "5:51",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المعرفة : النظرية والتجربة » avec une explication claire et des exemples.",
        "ar": "فهم درس « المعرفة : النظرية والتجربة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "فروض متوقعة في النظرية والتجربة مجزوءة المعرفة",
      "titleAr": "فروض متوقعة في النظرية والتجربة مجزوءة المعرفة",
      "channel": "Mol El Falsafa",
      "youtubeId": "zIbsgLnCd8E",
      "lang": "ar",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المعرفة : النظرية والتجربة » avec une explication claire et des exemples.",
        "ar": "فهم درس « المعرفة : النظرية والتجربة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "اسهل طريقة لفهم مجزوءة المعرفة وضمان نقطتك في الامتحان الوطني | فلسفة 2 باك",
      "titleAr": "اسهل طريقة لفهم مجزوءة المعرفة وضمان نقطتك في الامتحان الوطني | فلسفة 2 باك",
      "channel": "Mol El Falsafa",
      "youtubeId": "s8woTTGbEmA",
      "lang": "ar",
      "duration": "5:51",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « المعرفة : النظرية والتجربة » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « المعرفة : النظرية والتجربة » مع الحل خطوة بخطوة."
      }
    }
  ],
  "philo-lesson-4": [
    {
      "title": "مجزوءة المعرفة - مفهوم الحقيقة محور الحقيقة بوصفها قيمة",
      "titleAr": "مجزوءة المعرفة - مفهوم الحقيقة محور الحقيقة بوصفها قيمة",
      "channel": "Mol El Falsafa",
      "youtubeId": "cITlO208z1g",
      "lang": "ar",
      "duration": "9:17",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المعرفة : الحقيقة » avec une explication claire et des exemples.",
        "ar": "فهم درس « المعرفة : الحقيقة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مجزوءة المعرفة - مفهوم الحقيقة محور معايير الحقيقة",
      "titleAr": "مجزوءة المعرفة - مفهوم الحقيقة محور معايير الحقيقة",
      "channel": "Mol El Falsafa",
      "youtubeId": "jYis6yK6DXM",
      "lang": "ar",
      "duration": "11:49",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المعرفة : الحقيقة » avec une explication claire et des exemples.",
        "ar": "فهم درس « المعرفة : الحقيقة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مفهوم الحقيقة محور الرأي والحقيقة مجزوءة المعرفة",
      "titleAr": "مفهوم الحقيقة محور الرأي والحقيقة مجزوءة المعرفة",
      "channel": "Mol El Falsafa",
      "youtubeId": "INJk_QV0vh8",
      "lang": "ar",
      "duration": "10:31",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المعرفة : الحقيقة » avec une explication claire et des exemples.",
        "ar": "فهم درس « المعرفة : الحقيقة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "philo-lesson-5": [
    {
      "title": "مجزوءة السياسة - درس الدولة - مشروعية الدولة وغاياتها - طبيعة السلطة السياسية الدولة بين الحق والعنف",
      "titleAr": "مجزوءة السياسة - درس الدولة - مشروعية الدولة وغاياتها - طبيعة السلطة السياسية الدولة بين الحق والعنف",
      "channel": "Mol El Falsafa",
      "youtubeId": "SwBUInrKGpg",
      "lang": "ar",
      "duration": "43:45",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « السياسة : الدولة » avec une explication claire et des exemples.",
        "ar": "فهم درس « السياسة : الدولة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الدولة السياسة / مشروعية الدولة وغاياتها / طبيعة السلطة السياسية / الدولة بين الحق والعنف / الامثلة",
      "titleAr": "الدولة السياسة / مشروعية الدولة وغاياتها / طبيعة السلطة السياسية / الدولة بين الحق والعنف / الامثلة",
      "channel": "Mol El Falsafa",
      "youtubeId": "bz9uovnEGeQ",
      "lang": "ar",
      "duration": "44:09",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « السياسة : الدولة » avec une explication claire et des exemples.",
        "ar": "فهم درس « السياسة : الدولة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مفهوم الدولة - مفهوم الدولة طبيعة السلطة السياسية / مجزوءة السياسة / الشرح بالامثلة 100%",
      "titleAr": "مفهوم الدولة - مفهوم الدولة طبيعة السلطة السياسية / مجزوءة السياسة / الشرح بالامثلة 100%",
      "channel": "Mol El Falsafa",
      "youtubeId": "_hzKfL1VVNo",
      "lang": "ar",
      "duration": "10:04",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « السياسة : الدولة » avec une explication claire et des exemples.",
        "ar": "فهم درس « السياسة : الدولة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "philo-2bac-droit-justice": [
    {
      "title": "ملخص الحق والعدالة | الحق بين الطبيعي و الوضعي | العدالة كاساس للحق | العدالة بين الانصاف والمساواة",
      "titleAr": "ملخص الحق والعدالة | الحق بين الطبيعي و الوضعي | العدالة كاساس للحق | العدالة بين الانصاف والمساواة",
      "channel": "Mol El Falsafa",
      "youtubeId": "B8nmd5b1FK4",
      "lang": "ar",
      "duration": "7:57",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « السياسة : الحق والعدالة » avec une explication claire et des exemples.",
        "ar": "فهم درس « السياسة : الحق والعدالة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مجزوءة السياسة الحق والعدالة - محور الحق بين الطبيعي و الوضعي",
      "titleAr": "مجزوءة السياسة الحق والعدالة - محور الحق بين الطبيعي و الوضعي",
      "channel": "Mol El Falsafa",
      "youtubeId": "yyT2HK10CQA",
      "lang": "ar",
      "duration": "12:45",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « السياسة : الحق والعدالة » avec une explication claire et des exemples.",
        "ar": "فهم درس « السياسة : الحق والعدالة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مجزوءة السياسة الحق والعدالة - محور العدالة بين الانصاف والمساواة",
      "titleAr": "مجزوءة السياسة الحق والعدالة - محور العدالة بين الانصاف والمساواة",
      "channel": "Mol El Falsafa",
      "youtubeId": "_zDm2nnUfp8",
      "lang": "ar",
      "duration": "11:12",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « السياسة : الحق والعدالة » avec une explication claire et des exemples.",
        "ar": "فهم درس « السياسة : الحق والعدالة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "philo-lesson-7": [
    {
      "title": "مجزوءة الاخلاق مفهوم الواجب /  افهم باش توجد للفرض",
      "titleAr": "مجزوءة الاخلاق مفهوم الواجب /  افهم باش توجد للفرض",
      "channel": "Mol El Falsafa",
      "youtubeId": "OdYFXhq5QzI",
      "lang": "ar",
      "duration": "30:20",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « الأخلاق : الواجب » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الأخلاق : الواجب » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "مراجعة شاملة لمجزوءة الأخلاق — الواجب، الحرية، السعادة",
      "channel": "فيلوصوفيا النجاح",
      "youtubeId": "5xFkVPbJo28",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الأخلاق : الواجب. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الأخلاق : الواجب. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مراجعة شاملة لمجزوءة الأخلاق — الواجب، الحرية، السعادة"
    }
  ],
  "en-2bac-unit1-youth": [
    {
      "title": "Comprehensive Review of Unit 1: The Gifts of Youth",
      "titleAr": "Comprehensive Review of Unit 1: The Gifts of Youth",
      "channel": "Sara English",
      "youtubeId": "QCOek4dj--0",
      "lang": "en",
      "duration": "34:10",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 1: Youth — Potential and Challenges » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 1: Youth — Potential and Challenges » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Unit1: the gifts of youth مراجعة شاملة",
      "titleAr": "Unit1: the gifts of youth مراجعة شاملة",
      "channel": "Sara English",
      "youtubeId": "0vbXPcwEXZY",
      "lang": "en",
      "duration": "59:35",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 1: Youth — Potential and Challenges » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 1: Youth — Potential and Challenges » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Correction of Unit 1 Practice Test: The Gifts of Youth - 2nd Bac",
      "titleAr": "Correction of Unit 1 Practice Test: The Gifts of Youth - 2nd Bac",
      "channel": "Sara English",
      "youtubeId": "NWnMQ_amHPM",
      "lang": "en",
      "duration": "17:49",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 1: Youth — Potential and Challenges » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 1: Youth — Potential and Challenges » مع الحل خطوة بخطوة."
      }
    }
  ],
  "en-2bac-unit2-humour": [
    {
      "title": "unit 2( humour) مراجعة شاملة و ملخصة",
      "titleAr": "unit 2( humour) مراجعة شاملة و ملخصة",
      "channel": "Sara English",
      "youtubeId": "RMRcvYDUgMQ",
      "lang": "en",
      "duration": "17:30",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 2: Humour » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 2: Humour » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Humour:  vocabulary مراجعة للوطني وفق الاطار المرجعي",
      "titleAr": "Humour:  vocabulary مراجعة للوطني وفق الاطار المرجعي",
      "channel": "Sara English",
      "youtubeId": "YWkM9i-itos",
      "lang": "en",
      "duration": "11:52",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 2: Humour » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 2: Humour » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "vocabulary 2- humour الدرس الثاني : مراجعة مع تمارين مكثفة",
      "titleAr": "vocabulary 2- humour الدرس الثاني : مراجعة مع تمارين مكثفة",
      "channel": "Sara English",
      "youtubeId": "b54DenXxIos",
      "lang": "en",
      "duration": "14:13",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 2: Humour » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 2: Humour » مع الحل خطوة بخطوة."
      }
    }
  ],
  "en-2bac-unit3-education": [
    {
      "title": "unit 3( formal-non-formal - informal education) مراجعة شاملة و ملخصة",
      "titleAr": "unit 3( formal-non-formal - informal education) مراجعة شاملة و ملخصة",
      "channel": "Sara English",
      "youtubeId": "fmpkDegH-qc",
      "lang": "en",
      "duration": "14:05",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 3: Education » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 3: Education » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Comprehensive Review of Unit 1: The Gifts of Youth",
      "titleAr": "Comprehensive Review of Unit 1: The Gifts of Youth",
      "channel": "Sara English",
      "youtubeId": "QCOek4dj--0",
      "lang": "en",
      "duration": "34:10",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 3: Education » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 3: Education » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "ticket 2 english 2 bac unit 3 page 38-39 تصحيح تمارين صفحة مع الشرح",
      "titleAr": "ticket 2 english 2 bac unit 3 page 38-39 تصحيح تمارين صفحة مع الشرح",
      "channel": "Sara English",
      "youtubeId": "YBxNTCD_ioU",
      "lang": "en",
      "duration": "19:27",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 3: Education » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 3: Education » مع الحل خطوة بخطوة."
      }
    }
  ],
  "en-2bac-unit4-sustainable": [
    {
      "title": "Sustainable Development 2 Bac 🌍 Unit 4 | شرح شامل للوحدة كاملة",
      "titleAr": "Sustainable Development 2 Bac 🌍 Unit 4 | شرح شامل للوحدة كاملة",
      "channel": "Sara English",
      "youtubeId": "FSzaD8ztpYU",
      "lang": "en",
      "duration": "38:09",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 4: Sustainable Development » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 4: Sustainable Development » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "unit 4 (sustainable development) مراجعة شاملة و ملخصة",
      "titleAr": "unit 4 (sustainable development) مراجعة شاملة و ملخصة",
      "channel": "Sara English",
      "youtubeId": "WJOG9lKqWrE",
      "lang": "en",
      "duration": "13:36",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 4: Sustainable Development » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 4: Sustainable Development » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "ticket 2english 2bac unit 4 ( sustainable development)(vocabulary) page 52-53 تصحيح تمارين صفحة",
      "titleAr": "ticket 2english 2bac unit 4 ( sustainable development)(vocabulary) page 52-53 تصحيح تمارين صفحة",
      "channel": "Sara English",
      "youtubeId": "_E4mFct0RV0",
      "lang": "en",
      "duration": "16:10",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 4: Sustainable Development » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 4: Sustainable Development » مع الحل خطوة بخطوة."
      }
    }
  ],
  "en-2bac-unit5-women": [
    {
      "title": "unit  5 (women and power) مراجعة شاملة و ملخصة",
      "titleAr": "unit  5 (women and power) مراجعة شاملة و ملخصة",
      "channel": "Sara English",
      "youtubeId": "azFybgKEINM",
      "lang": "en",
      "duration": "15:18",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 5: Women and Power » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 5: Women and Power » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "women and powerمراجعة للوطني وفق الاطار المرجعي",
      "titleAr": "women and powerمراجعة للوطني وفق الاطار المرجعي",
      "channel": "Sara English",
      "youtubeId": "CLPEqJwQr5U",
      "lang": "en",
      "duration": "11:58",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 5: Women and Power » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 5: Women and Power » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "quiz 5 ( unit 5) امتحان  اللغة الانجليزية رقم 5 لجميع الشعب",
      "titleAr": "quiz 5 ( unit 5) امتحان  اللغة الانجليزية رقم 5 لجميع الشعب",
      "channel": "Sara English",
      "youtubeId": "DdDndXKQT80",
      "lang": "en",
      "duration": "7:53",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 5: Women and Power » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 5: Women and Power » مع الحل خطوة بخطوة."
      }
    }
  ],
  "en-2bac-unit6-culture": [
    {
      "title": "Unit 6 Cultural values and issues مراجعة شاملة",
      "titleAr": "Unit 6 Cultural values and issues مراجعة شاملة",
      "channel": "Sara English",
      "youtubeId": "QamUTeXkVqk",
      "lang": "en",
      "duration": "58:34",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 6: Culture » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 6: Culture » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Unit 6: Mass Media - 1st Year Baccalaureate Comprehensive Review",
      "titleAr": "Unit 6: Mass Media - 1st Year Baccalaureate Comprehensive Review",
      "channel": "Sara English",
      "youtubeId": "xcV2-3FKBjQ",
      "lang": "en",
      "duration": "11:24",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 6: Culture » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 6: Culture » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "quiz 6  (unit 6 cultural values) ticket 2 english 2bac امتحان رقم 6",
      "titleAr": "quiz 6  (unit 6 cultural values) ticket 2 english 2bac امتحان رقم 6",
      "channel": "Sara English",
      "youtubeId": "gWHyIYr_wis",
      "lang": "en",
      "duration": "8:49",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 6: Culture » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 6: Culture » مع الحل خطوة بخطوة."
      }
    }
  ],
  "en-2bac-unit7-citizenship": [
    {
      "title": "Citizenship :vocabulary مراجعة للوطني وفق الاطار المرجعي",
      "titleAr": "Citizenship :vocabulary مراجعة للوطني وفق الاطار المرجعي",
      "channel": "Sara English",
      "youtubeId": "JOEVv71KBYI",
      "lang": "en",
      "duration": "9:43",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 7: Citizenship » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 7: Citizenship » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Unit 6 Cultural values and issues مراجعة شاملة",
      "titleAr": "Unit 6 Cultural values and issues مراجعة شاملة",
      "channel": "Sara English",
      "youtubeId": "QamUTeXkVqk",
      "lang": "en",
      "duration": "58:34",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 7: Citizenship » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 7: Citizenship » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "ticket 2 English 2bac unit 1 page 8_9 تصحيح تمارين مع الشرح",
      "titleAr": "ticket 2 English 2bac unit 1 page 8_9 تصحيح تمارين مع الشرح",
      "channel": "Sara English",
      "youtubeId": "b3DD1G3dgRk",
      "lang": "en",
      "duration": "12:49",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 7: Citizenship » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 7: Citizenship » مع الحل خطوة بخطوة."
      }
    }
  ],
  "en-2bac-unit8-organizations": [
    {
      "title": "Unit8 international organizations  مراجعة شاملة",
      "titleAr": "Unit8 international organizations  مراجعة شاملة",
      "channel": "Sara English",
      "youtubeId": "0Gnuw0Vnpb4",
      "lang": "en",
      "duration": "1:00:02",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 8: International Organizations » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 8: International Organizations » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "unit 9(advances in science and technology) مراجعة شاملة و ملخصة",
      "titleAr": "unit 9(advances in science and technology) مراجعة شاملة و ملخصة",
      "channel": "Sara English",
      "youtubeId": "BSRcmemJaIM",
      "lang": "en",
      "duration": "18:52",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 8: International Organizations » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 8: International Organizations » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "quiz 6  (unit 6 cultural values) ticket 2 english 2bac امتحان رقم 6",
      "titleAr": "quiz 6  (unit 6 cultural values) ticket 2 english 2bac امتحان رقم 6",
      "channel": "Sara English",
      "youtubeId": "gWHyIYr_wis",
      "lang": "en",
      "duration": "8:49",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 8: International Organizations » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 8: International Organizations » مع الحل خطوة بخطوة."
      }
    }
  ],
  "en-2bac-unit9-science": [
    {
      "title": "unit 9(advances in science and technology) مراجعة شاملة و ملخصة",
      "titleAr": "unit 9(advances in science and technology) مراجعة شاملة و ملخصة",
      "channel": "Sara English",
      "youtubeId": "BSRcmemJaIM",
      "lang": "en",
      "duration": "18:52",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 9: Science and Technology » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 9: Science and Technology » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "unit  5 (women and power) مراجعة شاملة و ملخصة",
      "titleAr": "unit  5 (women and power) مراجعة شاملة و ملخصة",
      "channel": "Sara English",
      "youtubeId": "azFybgKEINM",
      "lang": "en",
      "duration": "15:18",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 9: Science and Technology » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 9: Science and Technology » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "ticket to English ( unit 9 vocabulary page 128-129) تصحيح تمارين صفحة",
      "titleAr": "ticket to English ( unit 9 vocabulary page 128-129) تصحيح تمارين صفحة",
      "channel": "Sara English",
      "youtubeId": "rW-1wJEPQEc",
      "lang": "en",
      "duration": "9:04",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 9: Science and Technology » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 9: Science and Technology » مع الحل خطوة بخطوة."
      }
    }
  ],
  "en-2bac-unit10-braindrain": [
    {
      "title": "Unit 4  Sustainable development  مراجعة شاملة",
      "titleAr": "Unit 4  Sustainable development  مراجعة شاملة",
      "channel": "Sara English",
      "youtubeId": "mRsyRQVmb6A",
      "lang": "en",
      "duration": "59:12",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 10: Brain Drain » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 10: Brain Drain » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "unit 10 (Brain Drain) مراجعة شاملة و ملخصة",
      "titleAr": "unit 10 (Brain Drain) مراجعة شاملة و ملخصة",
      "channel": "Sara English",
      "youtubeId": "MF4skBEr4hI",
      "lang": "en",
      "duration": "12:07",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Unit 10: Brain Drain » avec une explication claire et des exemples.",
        "ar": "فهم درس « Unit 10: Brain Drain » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "ticlet 2 English ( unit 10 ''Brain Drain'' vocabulary page 142-143) تصحيح تمارين صفحة",
      "titleAr": "ticlet 2 English ( unit 10 ''Brain Drain'' vocabulary page 142-143) تصحيح تمارين صفحة",
      "channel": "Sara English",
      "youtubeId": "yPrfoTM4i7c",
      "lang": "en",
      "duration": "17:58",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Unit 10: Brain Drain » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Unit 10: Brain Drain » مع الحل خطوة بخطوة."
      }
    }
  ],
  "fr-uvre-1-candide-voltaire": [
    {
      "title": "Candide ou L'Optimisme #le schéma narratif de Candide #2bac et bac libre# كنديد#Voltaire#",
      "titleAr": "Candide ou L'Optimisme #le schéma narratif de Candide #2bac et bac libre# كنديد#Voltaire#",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "tTO2MrcKGlc",
      "lang": "fr",
      "duration": "10:27",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Œuvre 1 : Candide (Voltaire) » avec une explication claire et des exemples.",
        "ar": "فهم درس « Œuvre 1 : Candide (Voltaire) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Candide ou L'Optimisme #les thèmes principaux de Candide#2bac et bac libre#  كنديد#Voltaire#",
      "titleAr": "Candide ou L'Optimisme #les thèmes principaux de Candide#2bac et bac libre#  كنديد#Voltaire#",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "bXcqSn19Ohw",
      "lang": "fr",
      "duration": "5:40",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Œuvre 1 : Candide (Voltaire) » avec une explication claire et des exemples.",
        "ar": "فهم درس « Œuvre 1 : Candide (Voltaire) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Candide ou L'Optimisme#أسئلة وأجوبة# 2bac et bac libre# كنديد#Voltaire#question réponse chapitre 1#",
      "titleAr": "Candide ou L'Optimisme#أسئلة وأجوبة# 2bac et bac libre# كنديد#Voltaire#question réponse chapitre 1#",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "CrkGD83Xe0c",
      "lang": "fr",
      "duration": "10:42",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Œuvre 1 : Candide (Voltaire) » avec une explication claire et des exemples.",
        "ar": "فهم درس « Œuvre 1 : Candide (Voltaire) » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux": [
    {
      "title": "Résumé des chapitres 1, 2 et 3 – Il était une fois un vieux couple heureux | 2 Bac & Bac Libre",
      "titleAr": "Résumé des chapitres 1, 2 et 3 – Il était une fois un vieux couple heureux | 2 Bac & Bac Libre",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "ctUlYWot8v8",
      "lang": "fr",
      "duration": "10:45",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Œuvre 2 : Il était une fois un vieux couple heureux » avec une explication claire et des exemples.",
        "ar": "فهم درس « Œuvre 2 : Il était une fois un vieux couple heureux » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "il était une fois un vieux couple heureux#Khair_Eddine#Présentation des personnages#2bac- bac libre#",
      "titleAr": "il était une fois un vieux couple heureux#Khair_Eddine#Présentation des personnages#2bac- bac libre#",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "35BfSMM8mUA",
      "lang": "fr",
      "duration": "11:42",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Œuvre 2 : Il était une fois un vieux couple heureux » avec une explication claire et des exemples.",
        "ar": "فهم درس « Œuvre 2 : Il était une fois un vieux couple heureux » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Résumé des chapitres 4, 5 et 6 – Il était une fois un vieux couple heureux | 2 Bac & Bac Libre",
      "titleAr": "Résumé des chapitres 4, 5 et 6 – Il était une fois un vieux couple heureux | 2 Bac & Bac Libre",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "l_upFps7FQU",
      "lang": "fr",
      "duration": "16:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Œuvre 2 : Il était une fois un vieux couple heureux » avec une explication claire et des exemples.",
        "ar": "فهم درس « Œuvre 2 : Il était une fois un vieux couple heureux » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "fr-uvre-3-le-pere-goriot-balzac": [
    {
      "title": "بالعربية و الدارجة Le Père Goriot شرح رواية#le Père Goriot #fiche​ de lecture#Balzac#الثانية باك",
      "titleAr": "بالعربية و الدارجة Le Père Goriot شرح رواية#le Père Goriot #fiche​ de lecture#Balzac#الثانية باك",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "wPVpNxTLZ9I",
      "lang": "fr",
      "duration": "4:37",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Œuvre 3 : Le Père Goriot (Balzac) » avec une explication claire et des exemples.",
        "ar": "فهم درس « Œuvre 3 : Le Père Goriot (Balzac) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "les thèmes principaux#le Père Goriot#2bac#Bac  libre#شرح بالعربية#production#Balzac# باك احرار",
      "titleAr": "les thèmes principaux#le Père Goriot#2bac#Bac  libre#شرح بالعربية#production#Balzac# باك احرار",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "Xof65_zUhIQ",
      "lang": "fr",
      "duration": "2:07",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Œuvre 3 : Le Père Goriot (Balzac) » avec une explication claire et des exemples.",
        "ar": "فهم درس « Œuvre 3 : Le Père Goriot (Balzac) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "#les principales figures de style dans le père Goriot#exercice#شرح #باك حر#2bac et bac libre#partie1",
      "titleAr": "#les principales figures de style dans le père Goriot#exercice#شرح #باك حر#2bac et bac libre#partie1",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "5zjW3ntVcbw",
      "lang": "fr",
      "duration": "5:21",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Œuvre 3 : Le Père Goriot (Balzac) » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Œuvre 3 : Le Père Goriot (Balzac) » مع الحل خطوة بخطوة."
      }
    }
  ],
  "fr-figures": [
    {
      "title": "révision les figures de style",
      "titleAr": "révision les figures de style",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "AsQcJi0TD3Q",
      "lang": "fr",
      "duration": "16:59",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Les figures de style » avec une explication claire et des exemples.",
        "ar": "فهم درس « Les figures de style » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "les figures de style#les figures d'amplification ou d'insistance#les figures de substitutionشرح#",
      "titleAr": "les figures de style#les figures d'amplification ou d'insistance#les figures de substitutionشرح#",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "rPSPeJXa8cg",
      "lang": "fr",
      "duration": "14:13",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Les figures de style » avec une explication claire et des exemples.",
        "ar": "فهم درس « Les figures de style » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "🔥 Les Figures de Style de A à Z | مراجعة  شاملة استعداداً للإمتحان+ Exercices Corrigés 📚 | تمارين   ",
      "titleAr": "🔥 Les Figures de Style de A à Z | مراجعة  شاملة استعداداً للإمتحان+ Exercices Corrigés 📚 | تمارين   ",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "bIkUJ1eKR_Y",
      "lang": "fr",
      "duration": "26:46",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Les figures de style » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Les figures de style » مع الحل خطوة بخطوة."
      }
    }
  ],
  "fr-langue-grammaire-temps-et-discours": [
    {
      "title": "activités de langue#Révision#les figures de style#Tonalités#discours direct et indirect#مراجعة",
      "titleAr": "activités de langue#Révision#les figures de style#Tonalités#discours direct et indirect#مراجعة",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "BqcVz-HAD3o",
      "lang": "fr",
      "duration": "11:01",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Langue : grammaire, temps et discours » avec une explication claire et des exemples.",
        "ar": "فهم درس « Langue : grammaire, temps et discours » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "les temps du récit#les valeurs de l'imparfait et du passé simple#شرح بالعربية#شرح لأزمنة القصة",
      "titleAr": "les temps du récit#les valeurs de l'imparfait et du passé simple#شرح بالعربية#شرح لأزمنة القصة",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "-s3bErW0Jqw",
      "lang": "fr",
      "duration": "8:04",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Langue : grammaire, temps et discours » avec une explication claire et des exemples.",
        "ar": "فهم درس « Langue : grammaire, temps et discours » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "exercices-correction#le discours direct et indirect#تمارين مع التصحيح #langue# التذكير بجميع القواعد",
      "titleAr": "exercices-correction#le discours direct et indirect#تمارين مع التصحيح #langue# التذكير بجميع القواعد",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "dzztxu0Rp78",
      "lang": "fr",
      "duration": "21:58",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Langue : grammaire, temps et discours » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Langue : grammaire, temps et discours » مع الحل خطوة بخطوة."
      }
    }
  ],
  "fr-argumentatif": [
    {
      "title": "production écrite#certains parents décident à la place de leursenfants#موضوع جاهز#texte argumentatif",
      "titleAr": "production écrite#certains parents décident à la place de leursenfants#موضوع جاهز#texte argumentatif",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "kVrGFoDnYU8",
      "lang": "fr",
      "duration": "9:45",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Production écrite : texte argumentatif » avec une explication claire et des exemples.",
        "ar": "فهم درس « Production écrite : texte argumentatif » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Production écrite : L’adoption d’un animal de compagnie 🐱 | Texte argumentatif  | موضوع جاهز | ",
      "titleAr": "Production écrite : L’adoption d’un animal de compagnie 🐱 | Texte argumentatif  | موضوع جاهز | ",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "u8wxX9Ae64U",
      "lang": "fr",
      "duration": "10:09",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Production écrite : texte argumentatif » avec une explication claire et des exemples.",
        "ar": "فهم درس « Production écrite : texte argumentatif » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Production écrite #Le recours aux voyantes et sorciers|Texte argumentatif corrigé {موضوع جاهز}",
      "titleAr": "Production écrite #Le recours aux voyantes et sorciers|Texte argumentatif corrigé {موضوع جاهز}",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "D_BJsc6COic",
      "lang": "fr",
      "duration": "11:44",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Production écrite : texte argumentatif » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « Production écrite : texte argumentatif » مع الحل خطوة بخطوة."
      }
    }
  ],
  "histgeo-lesson-1": [
    {
      "title": "التحولات الاقتصادية والمالية والاجتماعية والفكرية في العالم في القرن 19م - أولى باك علوم",
      "titleAr": "التحولات الاقتصادية والمالية والاجتماعية والفكرية في العالم في القرن 19م - أولى باك علوم",
      "channel": "Prof Mouad ED",
      "youtubeId": "4MXXSKqmQ5k",
      "lang": "ar",
      "duration": "11:50",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التحولات الاقتصادية والمالية والاجتماعية والفكرية » avec une explication claire et des exemples.",
        "ar": "فهم درس « التحولات الاقتصادية والمالية والاجتماعية والفكرية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "التحولات الإقتصادية والمالية والإجتماعية والفكرية (القرن 19م) ⚙️💰🌍",
      "titleAr": "التحولات الإقتصادية والمالية والإجتماعية والفكرية (القرن 19م) ⚙️💰🌍",
      "channel": "Prof Mouad ED",
      "youtubeId": "4Ezh3hkGwBA",
      "lang": "ar",
      "duration": "15:23",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التحولات الاقتصادية والمالية والاجتماعية والفكرية » avec une explication claire et des exemples.",
        "ar": "فهم درس « التحولات الاقتصادية والمالية والاجتماعية والفكرية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "التحولات الإقتصادية والمالية والإجتماعية والفكرية القرن 19م | جهوي 2027",
      "titleAr": "التحولات الإقتصادية والمالية والإجتماعية والفكرية القرن 19م | جهوي 2027",
      "channel": "Prof Mouad ED",
      "youtubeId": "NbN1OBcFtYE",
      "lang": "ar",
      "duration": "15:24",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التحولات الاقتصادية والمالية والاجتماعية والفكرية » avec une explication claire et des exemples.",
        "ar": "فهم درس « التحولات الاقتصادية والمالية والاجتماعية والفكرية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "histgeo-lesson-2": [
    {
      "title": "درس التنافس الإمبريالي واندلاع الحرب العالمية الأولى | ملخص شامل | أولى باك",
      "titleAr": "درس التنافس الإمبريالي واندلاع الحرب العالمية الأولى | ملخص شامل | أولى باك",
      "channel": "Prof Mouad ED",
      "youtubeId": "bSjwE08pcX8",
      "lang": "ar",
      "duration": "10:26",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » avec une explication claire et des exemples.",
        "ar": "فهم درس « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "التنافس الإمبريالي واندلاع الحرب العالمية الأولى | الاجتماعيات | الأولى باك | باك حر علمي 2027",
      "titleAr": "التنافس الإمبريالي واندلاع الحرب العالمية الأولى | الاجتماعيات | الأولى باك | باك حر علمي 2027",
      "channel": "Prof Mouad ED",
      "youtubeId": "05X_9cMEVew",
      "lang": "ar",
      "duration": "10:47",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » avec une explication claire et des exemples.",
        "ar": "فهم درس « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "التنافس الإمبريالي واندلاع الحرب العالمية الأولى ⚔️🌍💥 أولى باك جهوي 2027",
      "titleAr": "التنافس الإمبريالي واندلاع الحرب العالمية الأولى ⚔️🌍💥 أولى باك جهوي 2027",
      "channel": "Prof Mouad ED",
      "youtubeId": "3AbtH9iICM8",
      "lang": "ar",
      "duration": "10:53",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » avec une explication claire et des exemples.",
        "ar": "فهم درس « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "histgeo-1bac-monde": [
    {
      "title": "🔻الأولى باك مادة الإجتماعيات : 🔻أوربا من نهاية الحرب إلى أزمة 1929",
      "titleAr": "🔻الأولى باك مادة الإجتماعيات : 🔻أوربا من نهاية الحرب إلى أزمة 1929",
      "channel": "Prof Mouad ED",
      "youtubeId": "wY-2A9xnnrM",
      "lang": "ar",
      "duration": "15:27",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « العالم من 1914 إلى 1945 » avec une explication claire et des exemples.",
        "ar": "فهم درس « العالم من 1914 إلى 1945 » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "برنامج نجاح : مادة الاجتماعيات : الدروس من 1914 الى 1945 . باك حر أداب",
      "titleAr": "برنامج نجاح : مادة الاجتماعيات : الدروس من 1914 الى 1945 . باك حر أداب",
      "channel": "Prof Mouad ED",
      "youtubeId": "-jbSVznfois",
      "lang": "ar",
      "duration": "1:22:47",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « العالم من 1914 إلى 1945 » avec une explication claire et des exemples.",
        "ar": "فهم درس « العالم من 1914 إلى 1945 » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "أوروبا من نهاية الحرب العالمية الأولى إلى أزمة 1929",
      "channel": "الاجتماعيات ببساطة",
      "youtubeId": "ozIJz48vjFo",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: العالم من 1914 إلى 1945. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: العالم من 1914 إلى 1945. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "أوروبا من نهاية الحرب العالمية الأولى إلى أزمة 1929"
    }
  ],
  "histgeo-lesson-4": [
    {
      "title": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح في القرن 19 🇲🇦⚔️🛡️",
      "titleAr": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح في القرن 19 🇲🇦⚔️🛡️",
      "channel": "Prof Mouad ED",
      "youtubeId": "LsX-cZB8-xk",
      "lang": "ar",
      "duration": "6:51",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح » avec une explication claire et des exemples.",
        "ar": "فهم درس « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "نضال المغرب من أجل الاستقلال واستكمال الوحدة الترابية 🇲🇦✊✨",
      "titleAr": "نضال المغرب من أجل الاستقلال واستكمال الوحدة الترابية 🇲🇦✊✨",
      "channel": "Prof Mouad ED",
      "youtubeId": "kD77-dJ8Wcc",
      "lang": "ar",
      "duration": "8:05",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح » avec une explication claire et des exemples.",
        "ar": "فهم درس « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
      "channel": "الاجتماعيات ببساطة",
      "youtubeId": "A7PFIJ1xKJU",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الضغوط الاستعمارية على المغرب ومحاولات الإصلاح. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الضغوط الاستعمارية على المغرب ومحاولات الإصلاح. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح"
    }
  ],
  "histgeo-lesson-5": [
    {
      "title": "نظام الحماية بالمغرب والاستغلال الاستعماري 📜🧱🛂",
      "titleAr": "نظام الحماية بالمغرب والاستغلال الاستعماري 📜🧱🛂",
      "channel": "Prof Mouad ED",
      "youtubeId": "Xx8ANQrbTjo",
      "lang": "ar",
      "duration": "8:01",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « نظام الحماية بالمغرب والاستغلال الاستعماري » avec une explication claire et des exemples.",
        "ar": "فهم درس « نظام الحماية بالمغرب والاستغلال الاستعماري » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "نظام الحماية بالمغرب والاستغلال الاستعماري",
      "channel": "الاجتماعيات ببساطة",
      "youtubeId": "2P0bAHk4ijs",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: نظام الحماية بالمغرب والاستغلال الاستعماري. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: نظام الحماية بالمغرب والاستغلال الاستعماري. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "نظام الحماية بالمغرب والاستغلال الاستعماري"
    }
  ],
  "histgeo-lesson-6": [
    {
      "title": "نضال المغرب من أجل الاستقلال واستكمال الوحدة الترابية 🇲🇦✊✨",
      "titleAr": "نضال المغرب من أجل الاستقلال واستكمال الوحدة الترابية 🇲🇦✊✨",
      "channel": "Prof Mouad ED",
      "youtubeId": "kD77-dJ8Wcc",
      "lang": "ar",
      "duration": "8:05",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية » avec une explication claire et des exemples.",
        "ar": "فهم درس « نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح في القرن 19 🇲🇦⚔️🛡️",
      "titleAr": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح في القرن 19 🇲🇦⚔️🛡️",
      "channel": "Prof Mouad ED",
      "youtubeId": "LsX-cZB8-xk",
      "lang": "ar",
      "duration": "6:51",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية » avec une explication claire et des exemples.",
        "ar": "فهم درس « نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
      "channel": "Rabii Hajoui",
      "youtubeId": "MqtUdqPS1nA",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية"
    }
  ],
  "histgeo-lesson-7": [
    {
      "title": "درس كامل : مفهوم التنمية تعدد المقاربات التقسيمات الكبرى للعالم | الاجتماعيات | الأولى باك .",
      "titleAr": "درس كامل : مفهوم التنمية تعدد المقاربات التقسيمات الكبرى للعالم | الاجتماعيات | الأولى باك .",
      "channel": "Prof Mouad ED",
      "youtubeId": "hs62OWTyFzM",
      "lang": "ar",
      "duration": "9:54",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مفهوم التنمية والمجال المغربي » avec une explication claire et des exemples.",
        "ar": "فهم درس « مفهوم التنمية والمجال المغربي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مفهوم التنمية تعدد المقاربات التقسيمات الكبرى للعالم | الاجتماعيات | الأولى باك | أجي تنجح 📈👨🏻‍🎓",
      "titleAr": "مفهوم التنمية تعدد المقاربات التقسيمات الكبرى للعالم | الاجتماعيات | الأولى باك | أجي تنجح 📈👨🏻‍🎓",
      "channel": "Prof Mouad ED",
      "youtubeId": "mEbvr8G-ruY",
      "lang": "ar",
      "duration": "10:27",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مفهوم التنمية والمجال المغربي » avec une explication claire et des exemples.",
        "ar": "فهم درس « مفهوم التنمية والمجال المغربي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "حصة من العرض في درس مفهوم التنمية تعدد المقاربات التقسيمات الكبرى للعالم | الاجتماعيات الأولى باك .",
      "titleAr": "حصة من العرض في درس مفهوم التنمية تعدد المقاربات التقسيمات الكبرى للعالم | الاجتماعيات الأولى باك .",
      "channel": "Prof Mouad ED",
      "youtubeId": "T2eHw7nSik4",
      "lang": "ar",
      "duration": "1:22:33",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مفهوم التنمية والمجال المغربي » avec une explication claire et des exemples.",
        "ar": "فهم درس « مفهوم التنمية والمجال المغربي » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "histgeo-lesson-8": [
    {
      "title": "جغرافيا ¦ الاختيارات الكبرى لسياسة إعداد التراب الوطني .",
      "titleAr": "جغرافيا ¦ الاختيارات الكبرى لسياسة إعداد التراب الوطني .",
      "channel": "Prof Mouad ED",
      "youtubeId": "--tpHzgYpxA",
      "lang": "ar",
      "duration": "9:43",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الاختيارات الكبرى لسياسة إعداد التراب الوطني » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاختيارات الكبرى لسياسة إعداد التراب الوطني » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "جغرافيا ¦ الاختيارات الكبرى لسياسة إعداد التراب الوطني | سيزيلم جهوي 2023",
      "titleAr": "جغرافيا ¦ الاختيارات الكبرى لسياسة إعداد التراب الوطني | سيزيلم جهوي 2023",
      "channel": "Prof Mouad ED",
      "youtubeId": "A1LDtY4k1XU",
      "lang": "ar",
      "duration": "10:43",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الاختيارات الكبرى لسياسة إعداد التراب الوطني » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاختيارات الكبرى لسياسة إعداد التراب الوطني » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "درس كامل : مفهوم التنمية تعدد المقاربات التقسيمات الكبرى للعالم | الاجتماعيات | الأولى باك .",
      "titleAr": "درس كامل : مفهوم التنمية تعدد المقاربات التقسيمات الكبرى للعالم | الاجتماعيات | الأولى باك .",
      "channel": "Prof Mouad ED",
      "youtubeId": "hs62OWTyFzM",
      "lang": "ar",
      "duration": "9:54",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الاختيارات الكبرى لسياسة إعداد التراب الوطني » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاختيارات الكبرى لسياسة إعداد التراب الوطني » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "histgeo-lesson-9": [
    {
      "title": "الجغرافيا - مشكل الماء و ظاهرة التصحر في العالم العربي",
      "titleAr": "الجغرافيا - مشكل الماء و ظاهرة التصحر في العالم العربي",
      "channel": "Prof Mouad ED",
      "youtubeId": "mBIsDUaca3w",
      "lang": "ar",
      "duration": "8:16",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « العالم العربي : مشكل الماء وظاهرة التصحر » avec une explication claire et des exemples.",
        "ar": "فهم درس « العالم العربي : مشكل الماء وظاهرة التصحر » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "🔻الأولى باك مادة الإجتماعيات : 🔻 اليقضة الفكرية بالمشرق العربي خلال القرن 19 م",
      "titleAr": "🔻الأولى باك مادة الإجتماعيات : 🔻 اليقضة الفكرية بالمشرق العربي خلال القرن 19 م",
      "channel": "Prof Mouad ED",
      "youtubeId": "ssVRy7qhPV8",
      "lang": "ar",
      "duration": "10:02",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « العالم العربي : مشكل الماء وظاهرة التصحر » avec une explication claire et des exemples.",
        "ar": "فهم درس « العالم العربي : مشكل الماء وظاهرة التصحر » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "العالم العربي — ظاهرة التصحر",
      "channel": "Madrassa",
      "youtubeId": "wGkLznaeI9U",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: العالم العربي : مشكل الماء وظاهرة التصحر. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: العالم العربي : مشكل الماء وظاهرة التصحر. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "العالم العربي — ظاهرة التصحر"
    }
  ],
  "islamique-2bac-yassine-1": [
    {
      "title": "المقطع الأول من سورة يس حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥",
      "titleAr": "المقطع الأول من سورة يس حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "8Rn6a3ei4uI",
      "lang": "ar",
      "duration": "20:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء الأول (الآيات 1 – 11) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء الأول (الآيات 1 – 11) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "كل مضامين وعبر سورة يوسف (المقطع 1) ... أجي تنجح ✊🌹",
      "titleAr": "كل مضامين وعبر سورة يوسف (المقطع 1) ... أجي تنجح ✊🌹",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "v7G9O98obiM",
      "lang": "ar",
      "duration": "16:43",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء الأول (الآيات 1 – 11) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء الأول (الآيات 1 – 11) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "المقطع الأول من سورة يس — الآية 1 إلى الآية 11",
      "channel": "الحسين بيهي",
      "youtubeId": "meONbsuKttU",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: سورة يس : الجزء الأول (الآيات 1 – 11). ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: سورة يس : الجزء الأول (الآيات 1 – 11). ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "المقطع الأول من سورة يس — الآية 1 إلى الآية 11"
    }
  ],
  "islamique-2bac-yassine-2": [
    {
      "title": "كل مضامين وعبر سورة يوسف (المقطع 1) ... أجي تنجح ✊🌹",
      "titleAr": "كل مضامين وعبر سورة يوسف (المقطع 1) ... أجي تنجح ✊🌹",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "v7G9O98obiM",
      "lang": "ar",
      "duration": "16:43",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء الثاني (الآيات 12 – 28) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء الثاني (الآيات 12 – 28) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الشطر الثاني من سورة يس",
      "channel": "الحسين بيهي",
      "youtubeId": "b8rtPUpPkxY",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: سورة يس : الجزء الثاني (الآيات 12 – 28). ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: سورة يس : الجزء الثاني (الآيات 12 – 28). ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الشطر الثاني من سورة يس"
    }
  ],
  "islamique-2bac-yassine-3": [
    {
      "title": "كل مضامين وعبر سورة يوسف (المقطع 1) ... أجي تنجح ✊🌹",
      "titleAr": "كل مضامين وعبر سورة يوسف (المقطع 1) ... أجي تنجح ✊🌹",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "v7G9O98obiM",
      "lang": "ar",
      "duration": "16:43",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء الثالث (الآيات 29 – 43) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء الثالث (الآيات 29 – 43) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الشطر الثالث من سورة يس",
      "channel": "الحسين بيهي",
      "youtubeId": "c73o5GxLGFo",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: سورة يس : الجزء الثالث (الآيات 29 – 43). ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: سورة يس : الجزء الثالث (الآيات 29 – 43). ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الشطر الثالث من سورة يس"
    }
  ],
  "islamique-2bac-aqida-tawhid": [
    {
      "title": "درس التوحيد والحرية حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "titleAr": "درس التوحيد والحرية حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "UjjjhHuQexo",
      "lang": "ar",
      "duration": "11:14",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التوحيد والحرية » avec une explication claire et des exemples.",
        "ar": "فهم درس « التوحيد والحرية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "التوحيد والحرية",
      "channel": "تعليم وتزكية",
      "youtubeId": "FdVH3NZt1mY",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: التوحيد والحرية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: التوحيد والحرية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "التوحيد والحرية"
    }
  ],
  "islamique-2bac-iqtida-ikmal": [
    {
      "title": "درس إكمال الدين ووفاة الرسول حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "titleAr": "درس إكمال الدين ووفاة الرسول حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "H8rGrEdnbGg",
      "lang": "ar",
      "duration": "7:02",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « إكمال الدين ووفاة الرسول ﷺ » avec une explication claire et des exemples.",
        "ar": "فهم درس « إكمال الدين ووفاة الرسول ﷺ » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "إكمال الدين ووفاة الرسول",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "f6k3uMJzPwA",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: إكمال الدين ووفاة الرسول ﷺ. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: إكمال الدين ووفاة الرسول ﷺ. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "إكمال الدين ووفاة الرسول"
    }
  ],
  "islamique-2bac-iqtida-kamal": [
    {
      "title": "درس إكمال الدين ووفاة الرسول حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "titleAr": "درس إكمال الدين ووفاة الرسول حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "H8rGrEdnbGg",
      "lang": "ar",
      "duration": "7:02",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الرسول ﷺ نموذج الكمال البشري » avec une explication claire et des exemples.",
        "ar": "فهم درس « الرسول ﷺ نموذج الكمال البشري » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "السيرة النبوية (8): هل ضربت قريش رسول الله ☹😡 حيل للقضاء على الإسلام 🚨",
      "titleAr": "السيرة النبوية (8): هل ضربت قريش رسول الله ☹😡 حيل للقضاء على الإسلام 🚨",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "oX9UR8RtbBU",
      "lang": "ar",
      "duration": "9:48",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الرسول ﷺ نموذج الكمال البشري » avec une explication claire et des exemples.",
        "ar": "فهم درس « الرسول ﷺ نموذج الكمال البشري » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الرسول نموذج الكمال البشري",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "27pjpOxg7UU",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الرسول ﷺ نموذج الكمال البشري. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الرسول ﷺ نموذج الكمال البشري. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الرسول نموذج الكمال البشري"
    }
  ],
  "islamique-2bac-iqtida-ali": [
    {
      "title": "ملخص درس نماذج للتأسي: عثمان وقوة البذل والحياء حسب الإطار المرجعي .. أجي تنجح 👨‍🎓🎁",
      "titleAr": "ملخص درس نماذج للتأسي: عثمان وقوة البذل والحياء حسب الإطار المرجعي .. أجي تنجح 👨‍🎓🎁",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "sfbioV0N8xo",
      "lang": "ar",
      "duration": "8:07",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « نماذج للتأسي : علي بن أبي طالب » avec une explication claire et des exemples.",
        "ar": "فهم درس « نماذج للتأسي : علي بن أبي طالب » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "نماذج للتأسي: علي بن أبي طالب",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "kAqzaYBKCmA",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: نماذج للتأسي : علي بن أبي طالب. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: نماذج للتأسي : علي بن أبي طالب. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "نماذج للتأسي: علي بن أبي طالب"
    }
  ],
  "islamique-2bac-iqtida-wajib": [
    {
      "title": "درس إكمال الدين ووفاة الرسول حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "titleAr": "درس إكمال الدين ووفاة الرسول حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "H8rGrEdnbGg",
      "lang": "ar",
      "duration": "7:02",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « واجبنا نحو الرسول ﷺ » avec une explication claire et des exemples.",
        "ar": "فهم درس « واجبنا نحو الرسول ﷺ » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "واجبنا نحو الرسول",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "ysR0IhAkod8",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: واجبنا نحو الرسول ﷺ. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: واجبنا نحو الرسول ﷺ. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "واجبنا نحو الرسول"
    }
  ],
  "islamique-2bac-istijaba-khasais": [
    {
      "title": "الخصائص العامة للشريعة الإسلامية حسب الإطار المرجعي | التربية الإسلامية باك أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "titleAr": "الخصائص العامة للشريعة الإسلامية حسب الإطار المرجعي | التربية الإسلامية باك أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "NjUwXQXqFkw",
      "lang": "ar",
      "duration": "15:01",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الخصائص العامة للشريعة الإسلامية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الخصائص العامة للشريعة الإسلامية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "المقطع الأول من سورة يس حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥",
      "titleAr": "المقطع الأول من سورة يس حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "8Rn6a3ei4uI",
      "lang": "ar",
      "duration": "20:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الخصائص العامة للشريعة الإسلامية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الخصائص العامة للشريعة الإسلامية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "طريقة استخراج القضية وبناء الموقف وصيغة أسئلة التربية الإسلامية في الامتحان الجهوي | أجي تنجح 🤩",
      "titleAr": "طريقة استخراج القضية وبناء الموقف وصيغة أسئلة التربية الإسلامية في الامتحان الجهوي | أجي تنجح 🤩",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "aoWb_QYqUJc",
      "lang": "ar",
      "duration": "46:16",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « الخصائص العامة للشريعة الإسلامية » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الخصائص العامة للشريعة الإسلامية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "islamique-2bac-istijaba-maqasid": [
    {
      "title": "الخصائص العامة للشريعة الإسلامية حسب الإطار المرجعي | التربية الإسلامية باك أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "titleAr": "الخصائص العامة للشريعة الإسلامية حسب الإطار المرجعي | التربية الإسلامية باك أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "NjUwXQXqFkw",
      "lang": "ar",
      "duration": "15:01",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مقاصد الشريعة الإسلامية » avec une explication claire et des exemples.",
        "ar": "فهم درس « مقاصد الشريعة الإسلامية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "درس الزواج في دقائق ⏰ التربية الإسلامية أولى بكالوريا | أجي تنجح 📈",
      "titleAr": "درس الزواج في دقائق ⏰ التربية الإسلامية أولى بكالوريا | أجي تنجح 📈",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "0DCQt4pily4",
      "lang": "ar",
      "duration": "3:50",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مقاصد الشريعة الإسلامية » avec une explication claire et des exemples.",
        "ar": "فهم درس « مقاصد الشريعة الإسلامية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مدخل الاستجابة: مقاصد الشريعة الإسلامية",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "BVErPyHXBJQ",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مقاصد الشريعة الإسلامية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مقاصد الشريعة الإسلامية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل الاستجابة: مقاصد الشريعة الإسلامية"
    }
  ],
  "islamique-2bac-qist-allah": [
    {
      "title": "درس الاعتزاز بالإسلام حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "titleAr": "درس الاعتزاز بالإسلام حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "QunfJgmsc1o",
      "lang": "ar",
      "duration": "11:14",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « حق الله : الاعتزاز بالإسلام » avec une explication claire et des exemples.",
        "ar": "فهم درس « حق الله : الاعتزاز بالإسلام » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مدخل القسط: حق الله — الاعتزاز بالإسلام",
      "channel": "الحسين بيهي",
      "youtubeId": "id4-3s9pzZA",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: حق الله : الاعتزاز بالإسلام. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: حق الله : الاعتزاز بالإسلام. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل القسط: حق الله — الاعتزاز بالإسلام"
    }
  ],
  "islamique-2bac-qist-nafs": [
    {
      "title": "التوسط والاعتدال في استغلال البيئة 🌍 حسب الإطار المرجعي أولى بكالوريا | أجي تنجح",
      "titleAr": "التوسط والاعتدال في استغلال البيئة 🌍 حسب الإطار المرجعي أولى بكالوريا | أجي تنجح",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "NtTCBnx6jKs",
      "lang": "ar",
      "duration": "12:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « حق النفس : التوسط والاعتدال » avec une explication claire et des exemples.",
        "ar": "فهم درس « حق النفس : التوسط والاعتدال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مدخل القسط: حق النفس — التوسط والاعتدال",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "iY5wrvjZrYM",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: حق النفس : التوسط والاعتدال. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: حق النفس : التوسط والاعتدال. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل القسط: حق النفس — التوسط والاعتدال"
    }
  ],
  "islamique-lesson-22": [
    {
      "title": "التوسط والاعتدال في استغلال البيئة 🌍 حسب الإطار المرجعي أولى بكالوريا | أجي تنجح",
      "titleAr": "التوسط والاعتدال في استغلال البيئة 🌍 حسب الإطار المرجعي أولى بكالوريا | أجي تنجح",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "NtTCBnx6jKs",
      "lang": "ar",
      "duration": "12:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « حق البيئة : التوسط والاعتدال في استغلال البيئة » avec une explication claire et des exemples.",
        "ar": "فهم درس « حق البيئة : التوسط والاعتدال في استغلال البيئة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مدخل القسط: حق البيئة — إن الله جميل يحب الجمال",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "6dJxFfDIVsE",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: حق البيئة : التوسط والاعتدال في استغلال البيئة. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: حق البيئة : التوسط والاعتدال في استغلال البيئة. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل القسط: حق البيئة — إن الله جميل يحب الجمال"
    }
  ],
  "sm-arithmetique-z": [
    {
      "title": "Arithmétique dans IN.tronc com.séance6.correction d'exercices4,5, 6,7.الحسابيات في IN. تصحيح تمارين",
      "titleAr": "Arithmétique dans IN.tronc com.séance6.correction d'exercices4,5, 6,7.الحسابيات في IN. تصحيح تمارين",
      "channel": "Math Varié",
      "youtubeId": "8QWGWiZWDpQ",
      "lang": "ar",
      "duration": "58:53",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Arithmétique dans Z » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الحسابيات في ℤ » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "Arithmétique dans Z — PGCD",
      "channel": "Math & Phys",
      "youtubeId": "kHyLLo4GOXY",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Divisibilité, pgcd, ppcm, théorème de Bézout, nombres premiers et congruences.",
        "ar": "ملخص الدرس بالعربية: القابلية للقسمة، القاسم المشترك الأكبر، نظرية بيزو والأعداد الأولية."
      },
      "titleAr": "Arithmétique dans Z — PGCD"
    }
  ],
  "sm-probabilites-avance": [
    {
      "title": "les probabilités. séance 1. 2Bac sciences. tirage simultané",
      "titleAr": "les probabilités. séance 1. 2Bac sciences. tirage simultané",
      "channel": "Math Varié",
      "youtubeId": "GwN3AmBZhw0",
      "lang": "fr",
      "duration": "32:18",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Probabilités avancées (SM) » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاحتمالات المتقدمة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Les probabilités. séance 14. résumé.  2 Bac sciences",
      "titleAr": "Les probabilités. séance 14. résumé.  2 Bac sciences",
      "channel": "Math Varié",
      "youtubeId": "IIq6GDze2EE",
      "lang": "fr",
      "duration": "32:25",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Probabilités avancées (SM) » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاحتمالات المتقدمة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "les probabilités. séance 7. 2Bac sciences. la variable aléatoire (examen rattrapage 2013)",
      "titleAr": "les probabilités. séance 7. 2Bac sciences. la variable aléatoire (examen rattrapage 2013)",
      "channel": "Math Varié",
      "youtubeId": "WTwBDBjhEGw",
      "lang": "fr",
      "duration": "19:33",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Probabilités avancées (SM) » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الاحتمالات المتقدمة » مع الحل خطوة بخطوة."
      }
    }
  ],
  "lsh-adab-ihya-namudaj": [
    {
      "title": "شرح تجربة إحياء النمودج : مادة اللغة العربية اداب",
      "titleAr": "شرح تجربة إحياء النمودج : مادة اللغة العربية اداب",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "aHiFSJuLRkw",
      "lang": "ar",
      "duration": "8:36",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الأدب العربي: إحياء النموذج » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأدب العربي: إحياء النموذج » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "⚡أسهل شرح لدرس إحياء النموذج: الخصائص، العوامل، والرواد 📚2bac (ثانية باك آداب وعلوم إنسانية)",
      "titleAr": "⚡أسهل شرح لدرس إحياء النموذج: الخصائص، العوامل، والرواد 📚2bac (ثانية باك آداب وعلوم إنسانية)",
      "channel": "Saradeeb Arabia",
      "youtubeId": "LIrNczEas3Y",
      "lang": "ar",
      "duration": "5:43",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « الأدب العربي: إحياء النموذج » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الأدب العربي: إحياء النموذج » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "إحياء النموذج — شرح الدرس والمنهجية",
      "channel": "الأستاذ ياسين بوشفرة",
      "youtubeId": "gnLlTcqTAq0",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الأدب العربي: إحياء النموذج. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الأدب العربي: إحياء النموذج. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "إحياء النموذج — شرح الدرس والمنهجية"
    }
  ],
  "lsh-adab-sual-dhat-taksir": [
    {
      "title": "شرح حركة سؤال الذات مادة اللغة العربية اداب",
      "titleAr": "شرح حركة سؤال الذات مادة اللغة العربية اداب",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "gM6yj4yqU3c",
      "lang": "ar",
      "duration": "5:57",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الأدب العربي: سؤال الذات وتكسير البنية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأدب العربي: سؤال الذات وتكسير البنية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الاشتغال على استخراج مضامين القصيدة تكسير البنية",
      "titleAr": "الاشتغال على استخراج مضامين القصيدة تكسير البنية",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "fx0tx_AcWg0",
      "lang": "ar",
      "duration": "6:20",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الأدب العربي: سؤال الذات وتكسير البنية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأدب العربي: سؤال الذات وتكسير البنية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مراجعة للنص التطبيقي (تكسير البنية وتجديد الرؤيا) بالاشتغال على امتحان وطني",
      "titleAr": "مراجعة للنص التطبيقي (تكسير البنية وتجديد الرؤيا) بالاشتغال على امتحان وطني",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "nBF1D-peebQ",
      "lang": "ar",
      "duration": "1:01:47",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « الأدب العربي: سؤال الذات وتكسير البنية » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الأدب العربي: سؤال الذات وتكسير البنية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "lsh-adab-qissa-masrah-manhaj": [
    {
      "title": "شرح خصائص القصة القصيرة (مادة اللغة العربية ثانية باك أداب وعلوم انسانية)",
      "titleAr": "شرح خصائص القصة القصيرة (مادة اللغة العربية ثانية باك أداب وعلوم انسانية)",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "GuRM2YJP0Kg",
      "lang": "ar",
      "duration": "47:35",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الأدب العربي: القصة والمسرحية والمناهج » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأدب العربي: القصة والمسرحية والمناهج » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "خصائص القصة القصيرة ثانية باك اداب",
      "titleAr": "خصائص القصة القصيرة ثانية باك اداب",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "zQgMtMnMXKI",
      "lang": "ar",
      "duration": "28:54",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الأدب العربي: القصة والمسرحية والمناهج » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأدب العربي: القصة والمسرحية والمناهج » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "المسرحية بكل بساطة: تعريفها وعناصرها وعوامل ظهورها وروادها",
      "channel": "عالم اللغة العربية",
      "youtubeId": "hZbEf-9sVrQ",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الأدب العربي: القصة والمسرحية والمناهج. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الأدب العربي: القصة والمسرحية والمناهج. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "المسرحية بكل بساطة: تعريفها وعناصرها وعوامل ظهورها وروادها"
    }
  ],
  "lsh-hg-ola-harb": [
    {
      "title": "العالم غداة الحرب العالمية الأولى | شرح مبسط وملخص شامل للثانية باكالوريا آداب وعلوم إنسانية",
      "titleAr": "العالم غداة الحرب العالمية الأولى | شرح مبسط وملخص شامل للثانية باكالوريا آداب وعلوم إنسانية",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "72SaZV5DDs8",
      "lang": "ar",
      "duration": "5:21",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التاريخ: العالم غداة الحرب العالمية الأولى » avec une explication claire et des exemples.",
        "ar": "فهم درس « التاريخ: العالم غداة الحرب العالمية الأولى » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الحرب العالمية الأولى (الأسباب والنتائج)",
      "titleAr": "الحرب العالمية الأولى (الأسباب والنتائج)",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "3ePrhnR7wAw",
      "lang": "ar",
      "duration": "8:36",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التاريخ: العالم غداة الحرب العالمية الأولى » avec une explication claire et des exemples.",
        "ar": "فهم درس « التاريخ: العالم غداة الحرب العالمية الأولى » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "أوروبا من نهاية الحرب العالمية الأولى إلى أزمة 1929 (الشرح بالرسوم المتحركة)",
      "titleAr": "أوروبا من نهاية الحرب العالمية الأولى إلى أزمة 1929 (الشرح بالرسوم المتحركة)",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "WOcjzdMIwcw",
      "lang": "ar",
      "duration": "7:21",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التاريخ: العالم غداة الحرب العالمية الأولى » avec une explication claire et des exemples.",
        "ar": "فهم درس « التاريخ: العالم غداة الحرب العالمية الأولى » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "lsh-hg-harba-barda-tasfiyya": [
    {
      "title": "2 باك : درس نظام القطبية الثنائية والحرب الباردة(اسهل شرح)",
      "titleAr": "2 باك : درس نظام القطبية الثنائية والحرب الباردة(اسهل شرح)",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "8PuyTItcNW8",
      "lang": "ar",
      "duration": "14:51",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الحرب العالمية الثانية والقطبية الثنائية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الحرب العالمية الثانية والقطبية الثنائية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "درس نظام القطبية الثنائية والحرب الباردة",
      "titleAr": "درس نظام القطبية الثنائية والحرب الباردة",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "w9INdhYFopo",
      "lang": "ar",
      "duration": "7:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الحرب العالمية الثانية والقطبية الثنائية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الحرب العالمية الثانية والقطبية الثنائية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الحرب العالمية الثانية 1939-1945: الأسباب والمراحل والنتائج",
      "channel": "الاجتماعيات ببساطة",
      "youtubeId": "Nr8hjcdckL4",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الحرب العالمية الثانية والقطبية الثنائية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الحرب العالمية الثانية والقطبية الثنائية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الحرب العالمية الثانية 1939-1945: الأسباب والمراحل والنتائج"
    }
  ],
  "lsh-hg-awlama-takattulat": [
    {
      "title": "درس العولمة: المفهوم، الآليات والفاعلون | شرح مبسط وتلخيص شامل للسنة الثانية باكالوريا",
      "titleAr": "درس العولمة: المفهوم، الآليات والفاعلون | شرح مبسط وتلخيص شامل للسنة الثانية باكالوريا",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "tXvJeDQqZ_M",
      "lang": "ar",
      "duration": "7:39",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى » avec une explication claire et des exemples.",
        "ar": "فهم درس « الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "درس: العولمة المفهوم الاليات والفاعلون (اسهل تعريف للعولمة)",
      "titleAr": "درس: العولمة المفهوم الاليات والفاعلون (اسهل تعريف للعولمة)",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "TYScUODr_Uw",
      "lang": "ar",
      "duration": "11:10",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى » avec une explication claire et des exemples.",
        "ar": "فهم درس « الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "تنضيم المجال العالمي في اطار العولمة (ملخص شامل 2022)",
      "titleAr": "تنضيم المجال العالمي في اطار العولمة (ملخص شامل 2022)",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "KqjF8Y6qesc",
      "lang": "ar",
      "duration": "5:22",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى » avec une explication claire et des exemples.",
        "ar": "فهم درس « الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "lsh-philo-olum-insaniyya": [
    {
      "title": "مواقف مجزوءة المعرفة | النظرية والتجربة | الحقيقة | العلمية في العلوم الانسانية |الفلسفة الثانية باك",
      "titleAr": "مواقف مجزوءة المعرفة | النظرية والتجربة | الحقيقة | العلمية في العلوم الانسانية |الفلسفة الثانية باك",
      "channel": "Mol El Falsafa",
      "youtubeId": "d72zyW_tXI8",
      "lang": "ar",
      "duration": "5:51",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الفلسفة: مسألة العلمية في العلوم الإنسانية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الفلسفة: مسألة العلمية في العلوم الإنسانية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "العلمية في العلوم الإنسانية — الحصة 1",
      "channel": "bacfacile",
      "youtubeId": "owLWIyaJjX4",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الفلسفة: مسألة العلمية في العلوم الإنسانية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الفلسفة: مسألة العلمية في العلوم الإنسانية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "العلمية في العلوم الإنسانية — الحصة 1"
    }
  ],
  "lsh-adab-muallafat": [
    {
      "title": "شرح الفصل الاول من ظاهرة الشعر الحديث (مستحيل متفهمش)",
      "titleAr": "شرح الفصل الاول من ظاهرة الشعر الحديث (مستحيل متفهمش)",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "5yCKoYDSHsE",
      "lang": "ar",
      "duration": "17:59",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مؤلف ظاهرة الشعر الحديث : شرح الفصل الاول (مستحييل ماتفهمش)",
      "titleAr": "مؤلف ظاهرة الشعر الحديث : شرح الفصل الاول (مستحييل ماتفهمش)",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "pJw_ZLmgjjg",
      "lang": "ar",
      "duration": "12:54",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "منهجية مؤلف ظاهرة الشعر الحديث : تصحيح إمتحان وطني .",
      "titleAr": "منهجية مؤلف ظاهرة الشعر الحديث : تصحيح إمتحان وطني .",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "uR4KI212wD8",
      "lang": "ar",
      "duration": "7:20",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-suites-1bac": [
    {
      "title": "الجزء 5 : المتتاليات العددية - قواعد متتالية هندسية و متتالية حسابية",
      "titleAr": "الجزء 5 : المتتاليات العددية - قواعد متتالية هندسية و متتالية حسابية",
      "channel": "Mustapha Aderdour",
      "youtubeId": "NsHR2XHrnVQ",
      "lang": "ar",
      "duration": "23:32",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Les suites numériques » avec une explication claire et des exemples.",
        "ar": "فهم درس « المتتاليات العددية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Les suites numériques 1# : Limite d'une suite géométrique partie 1",
      "titleAr": "Les suites numériques 1# : Limite d'une suite géométrique partie 1",
      "channel": "Mustapha Aderdour",
      "youtubeId": "xYpPWvGWGQw",
      "lang": "fr",
      "duration": "17:28",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Les suites numériques » avec une explication claire et des exemples.",
        "ar": "فهم درس « المتتاليات العددية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Live 42 : Suites numériques | Exercice complet I La suite avec fonction المتتالية المرتبطة بالدالة",
      "titleAr": "Live 42 : Suites numériques | Exercice complet I La suite avec fonction المتتالية المرتبطة بالدالة",
      "channel": "Mustapha Aderdour",
      "youtubeId": "5gSKa3SEgi4",
      "lang": "ar",
      "duration": "1:03:35",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Les suites numériques » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « المتتاليات العددية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "fr-argumentatif-1bac": [
    {
      "title": "Écrire un bon texte argumentatif : maîtriser les temps verbaux | كتابة نص حجاجي جيد : إتقان الأزمنة",
      "titleAr": "Écrire un bon texte argumentatif : maîtriser les temps verbaux | كتابة نص حجاجي جيد : إتقان الأزمنة",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "linPk0tGw8Y",
      "lang": "fr",
      "duration": "8:17",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Le texte argumentatif » avec une explication claire et des exemples.",
        "ar": "فهم درس « النص الحجاجي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Production écrite : La Génération Z | Texte argumentatif |موضوع إنشائي حجاجي جاهز حول الجيل Z",
      "titleAr": "Production écrite : La Génération Z | Texte argumentatif |موضوع إنشائي حجاجي جاهز حول الجيل Z",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "hHPktqKKcx0",
      "lang": "fr",
      "duration": "8:02",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Le texte argumentatif » avec une explication claire et des exemples.",
        "ar": "فهم درس « النص الحجاجي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Production écrite #Le recours aux voyantes et sorciers|Texte argumentatif corrigé {موضوع جاهز}",
      "titleAr": "Production écrite #Le recours aux voyantes et sorciers|Texte argumentatif corrigé {موضوع جاهز}",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "D_BJsc6COic",
      "lang": "fr",
      "duration": "11:44",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Le texte argumentatif » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « النص الحجاجي » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-trigo": [
    {
      "title": "calcul trigonométrique. formules trigonométrique.الحساب المثلثي. العلاقات المثلثية لجميع المستويات",
      "titleAr": "calcul trigonométrique. formules trigonométrique.الحساب المثلثي. العلاقات المثلثية لجميع المستويات",
      "channel": "Math Varié",
      "youtubeId": "IU9Z0Xd2vR8",
      "lang": "ar",
      "duration": "24:13",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Trigonométrie : cercle et formules » avec une explication claire et des exemples.",
        "ar": "فهم درس « حساب المثلثات: الدائرة والصيغ » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Calcul trigonométrique. correction modèle contrôleN1. séance 6.1Bac. Exercice 1. الحساب المثلثي",
      "titleAr": "Calcul trigonométrique. correction modèle contrôleN1. séance 6.1Bac. Exercice 1. الحساب المثلثي",
      "channel": "Math Varié",
      "youtubeId": "vBejMBBLw4I",
      "lang": "ar",
      "duration": "34:15",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Trigonométrie : cercle et formules » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « حساب المثلثات: الدائرة والصيغ » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "Calcul trigonométrique : exercice corrigé",
      "channel": "Beztam Maths",
      "youtubeId": "I7NGIQJwmfQ",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Cercle trigonométrique, équations et formules d'addition.",
        "ar": "ملخص الدرس بالعربية: الدائرة المثلثية، المعادلات وصيغ الجمع."
      },
      "titleAr": "Calcul trigonométrique : exercice corrigé"
    }
  ],
  "math-statistiques": [
    {
      "title": "statistiques. séance 7. 3Apic. mode, médiane, moyenne. Modèle examen N2",
      "titleAr": "statistiques. séance 7. 3Apic. mode, médiane, moyenne. Modèle examen N2",
      "channel": "Math Varié",
      "youtubeId": "vQBFKm4yy2c",
      "lang": "fr",
      "duration": "10:24",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Statistiques descriptives » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الإحصاء الوصفي » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "Statistiques : 1BAC شرح بالدارجة",
      "channel": "Prof Youssef",
      "youtubeId": "si9Kl_gxG_M",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Moyenne, médiane, quartiles, écart-type et lecture d'un diagramme.",
        "ar": "ملخص الدرس بالعربية: المتوسط، الوسيط، الربيعيات، الانحراف المعياري وقراءة المبيان."
      },
      "titleAr": "Statistiques : 1BAC شرح بالدارجة"
    }
  ],
  "philo-intro": [
    {
      "title": "ما الفلسفة ؟ وطريقة استيعابها - الثانية بكالوريا",
      "titleAr": "ما الفلسفة ؟ وطريقة استيعابها - الثانية بكالوريا",
      "channel": "Mol El Falsafa",
      "youtubeId": "W3nJP6I-UtQ",
      "lang": "ar",
      "duration": "10:05",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « ما هي الفلسفة؟ » avec une explication claire et des exemples.",
        "ar": "فهم درس « ما هي الفلسفة؟ » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "نشأة الفلسفة",
      "channel": "عمر الشمة",
      "youtubeId": "4PpxA4F-1hQ",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: ما هي الفلسفة؟. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: ما هي الفلسفة؟. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "نشأة الفلسفة"
    }
  ],
  "histgeo-1bac-maroc-bina": [
    {
      "title": "درس : المغرب تحت نظام الحماية (نتحداك متفهمش)",
      "titleAr": "درس : المغرب تحت نظام الحماية (نتحداك متفهمش)",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "g3rqO_Rjm7E",
      "lang": "ar",
      "duration": "13:31",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المغرب وبناء الدولة بعد الاستقلال » avec une explication claire et des exemples.",
        "ar": "فهم درس « المغرب وبناء الدولة بعد الاستقلال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "1باك : المجال المغربي الموارد الطبيعية و البشرية (شرح سهل و مبسط )",
      "titleAr": "1باك : المجال المغربي الموارد الطبيعية و البشرية (شرح سهل و مبسط )",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "qrKmd4Sykqw",
      "lang": "ar",
      "duration": "8:55",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المغرب وبناء الدولة بعد الاستقلال » avec une explication claire et des exemples.",
        "ar": "فهم درس « المغرب وبناء الدولة بعد الاستقلال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "1 باك : الضغوط الاستعمارية على المغرب ومحاولات الاصلاح",
      "titleAr": "1 باك : الضغوط الاستعمارية على المغرب ومحاولات الاصلاح",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "W2h8RlaQRDw",
      "lang": "ar",
      "duration": "6:08",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المغرب وبناء الدولة بعد الاستقلال » avec une explication claire et des exemples.",
        "ar": "فهم درس « المغرب وبناء الدولة بعد الاستقلال » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "histgeo-1bac-monde-froide": [
    {
      "title": "2 باك : درس نظام القطبية الثنائية والحرب الباردة(اسهل شرح)",
      "titleAr": "2 باك : درس نظام القطبية الثنائية والحرب الباردة(اسهل شرح)",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "8PuyTItcNW8",
      "lang": "ar",
      "duration": "14:51",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « العالم بعد 1945: الحرب الباردة » avec une explication claire et des exemples.",
        "ar": "فهم درس « العالم بعد 1945: الحرب الباردة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "درس نظام القطبية الثنائية والحرب الباردة",
      "titleAr": "درس نظام القطبية الثنائية والحرب الباردة",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "w9INdhYFopo",
      "lang": "ar",
      "duration": "7:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « العالم بعد 1945: الحرب الباردة » avec une explication claire et des exemples.",
        "ar": "فهم درس « العالم بعد 1945: الحرب الباردة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "درس الحرب العالمية الثانية 1939-1945",
      "titleAr": "درس الحرب العالمية الثانية 1939-1945",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "TVCTfgx2wlA",
      "lang": "ar",
      "duration": "10:04",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « العالم بعد 1945: الحرب الباردة » avec une explication claire et des exemples.",
        "ar": "فهم درس « العالم بعد 1945: الحرب الباردة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "histgeo-1bac-maroc-geo": [
    {
      "title": "درس : المغرب تحت نظام الحماية (نتحداك متفهمش)",
      "titleAr": "درس : المغرب تحت نظام الحماية (نتحداك متفهمش)",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "g3rqO_Rjm7E",
      "lang": "ar",
      "duration": "13:31",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « جغرافية المغرب » avec une explication claire et des exemples.",
        "ar": "فهم درس « جغرافية المغرب » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "المغرب تحت نظام الحماية (الشرح بالدارجة)",
      "titleAr": "المغرب تحت نظام الحماية (الشرح بالدارجة)",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "vonJMbRwQMw",
      "lang": "ar",
      "duration": "9:24",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « جغرافية المغرب » avec une explication claire et des exemples.",
        "ar": "فهم درس « جغرافية المغرب » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "المجال المغربي الموارد الطبيعية والبشرية",
      "channel": "prof fouad اجتماعيات",
      "youtubeId": "TXzXMc8dZaQ",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: جغرافية المغرب. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: جغرافية المغرب. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "المجال المغربي الموارد الطبيعية والبشرية"
    }
  ],
  "histgeo-1bac-usa": [
    {
      "title": "الجغرافيا - الولايات المتحدة الامريكية قوة إقتصادية عالمية",
      "titleAr": "الجغرافيا - الولايات المتحدة الامريكية قوة إقتصادية عالمية",
      "channel": "Prof Mouad ED",
      "youtubeId": "1z5c8ShIov4",
      "lang": "ar",
      "duration": "20:11",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الولايات المتحدة الأمريكية : قوة اقتصادية عظمى » avec une explication claire et des exemples.",
        "ar": "فهم درس « الولايات المتحدة الأمريكية : قوة اقتصادية عظمى » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الجغرافيا   الولايات المتحدة الامريكية قوة إقتصادية عالمية | جهوي 2023",
      "titleAr": "الجغرافيا   الولايات المتحدة الامريكية قوة إقتصادية عالمية | جهوي 2023",
      "channel": "Prof Mouad ED",
      "youtubeId": "ZuAM2prhZ78",
      "lang": "ar",
      "duration": "20:50",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الولايات المتحدة الأمريكية : قوة اقتصادية عظمى » avec une explication claire et des exemples.",
        "ar": "فهم درس « الولايات المتحدة الأمريكية : قوة اقتصادية عظمى » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الجغرافيا : الصين قوة اقتصادية صاعدة | جهوي 2023 | باك حرعلمي",
      "titleAr": "الجغرافيا : الصين قوة اقتصادية صاعدة | جهوي 2023 | باك حرعلمي",
      "channel": "Prof Mouad ED",
      "youtubeId": "vjOmh6VYraQ",
      "lang": "ar",
      "duration": "13:59",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الولايات المتحدة الأمريكية : قوة اقتصادية عظمى » avec une explication claire et des exemples.",
        "ar": "فهم درس « الولايات المتحدة الأمريكية : قوة اقتصادية عظمى » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "histgeo-1bac-eu": [
    {
      "title": "الإتحاد الأوروبي 🇪🇺⁩ : نحو الإندماج الشامل .",
      "titleAr": "الإتحاد الأوروبي 🇪🇺⁩ : نحو الإندماج الشامل .",
      "channel": "Prof Mouad ED",
      "youtubeId": "1Y6r1ktCGiA",
      "lang": "ar",
      "duration": "15:10",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الاتحاد الأوروبي : نحو اندماج شامل » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاتحاد الأوروبي : نحو اندماج شامل » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الإتحاد الأوروبي نحو إنذماج شامل | جهوي 2023 | باك حر علمي",
      "titleAr": "الإتحاد الأوروبي نحو إنذماج شامل | جهوي 2023 | باك حر علمي",
      "channel": "Prof Mouad ED",
      "youtubeId": "MRN8YkFclTg",
      "lang": "ar",
      "duration": "14:35",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الاتحاد الأوروبي : نحو اندماج شامل » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاتحاد الأوروبي : نحو اندماج شامل » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الاتحاد الأوروبي نحو اندماج شامل: مراجعة ونقط مضمونة",
      "channel": "محمد جاد Med Jad",
      "youtubeId": "K9YLexXp25M",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الاتحاد الأوروبي : نحو اندماج شامل. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الاتحاد الأوروبي : نحو اندماج شامل. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الاتحاد الأوروبي نحو اندماج شامل: مراجعة ونقط مضمونة"
    }
  ],
  "histgeo-1bac-china": [
    {
      "title": "الجغرافيا : الصين قوة اقتصادية صاعدة | جهوي 2023 | باك حرعلمي",
      "titleAr": "الجغرافيا : الصين قوة اقتصادية صاعدة | جهوي 2023 | باك حرعلمي",
      "channel": "Prof Mouad ED",
      "youtubeId": "vjOmh6VYraQ",
      "lang": "ar",
      "duration": "13:59",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الصين : قوة اقتصادية صاعدة » avec une explication claire et des exemples.",
        "ar": "فهم درس « الصين : قوة اقتصادية صاعدة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الجغرافيا - الصين قوة اقتصادية صاعدة - أولى باك الإستعداد للجهوي",
      "titleAr": "الجغرافيا - الصين قوة اقتصادية صاعدة - أولى باك الإستعداد للجهوي",
      "channel": "Prof Mouad ED",
      "youtubeId": "zT86V-5WTdc",
      "lang": "ar",
      "duration": "13:16",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الصين : قوة اقتصادية صاعدة » avec une explication claire et des exemples.",
        "ar": "فهم درس « الصين : قوة اقتصادية صاعدة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الجغرافيا   الولايات المتحدة الامريكية قوة إقتصادية عالمية | جهوي 2023",
      "titleAr": "الجغرافيا   الولايات المتحدة الامريكية قوة إقتصادية عالمية | جهوي 2023",
      "channel": "Prof Mouad ED",
      "youtubeId": "ZuAM2prhZ78",
      "lang": "ar",
      "duration": "20:50",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الصين : قوة اقتصادية صاعدة » avec une explication claire et des exemples.",
        "ar": "فهم درس « الصين : قوة اقتصادية صاعدة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-1bac-yassine": [
    {
      "title": "كل مضامين وعبر سورة يوسف (المقطع 1) ... أجي تنجح ✊🌹",
      "titleAr": "كل مضامين وعبر سورة يوسف (المقطع 1) ... أجي تنجح ✊🌹",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "v7G9O98obiM",
      "lang": "ar",
      "duration": "16:43",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يوسف : المضامين والقيم والأحكام » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يوسف : المضامين والقيم والأحكام » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "كل مضامين وعبر سورة يوسف (المقطع 2) ... أجي تنجح 👨‍🎓🔥",
      "titleAr": "كل مضامين وعبر سورة يوسف (المقطع 2) ... أجي تنجح 👨‍🎓🔥",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "9xTS8nlaZd0",
      "lang": "ar",
      "duration": "14:25",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يوسف : المضامين والقيم والأحكام » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يوسف : المضامين والقيم والأحكام » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
      "titleAr": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "uReuYdhgujE",
      "lang": "ar",
      "duration": "19:00",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « سورة يوسف : المضامين والقيم والأحكام » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « سورة يوسف : المضامين والقيم والأحكام » مع الحل خطوة بخطوة."
      }
    }
  ],
  "islamique-1bac-tazkiya": [
    {
      "title": "ملخص درس الإيمان والفلسفة حسب الإطار المرجعي .. أجي تنجح 👨‍🎓🌹",
      "titleAr": "ملخص درس الإيمان والفلسفة حسب الإطار المرجعي .. أجي تنجح 👨‍🎓🌹",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "cOUcgJw7sFc",
      "lang": "ar",
      "duration": "8:43",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض » avec une explication claire et des exemples.",
        "ar": "فهم درس « مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مراجعة سريعة وتطبيقات في دروس مدخل التزكية - التربية الإسلامية 🎁 أولى بكالوريا | أجي تنجح",
      "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل التزكية - التربية الإسلامية 🎁 أولى بكالوريا | أجي تنجح",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "JzoZcPgea8I",
      "lang": "ar",
      "duration": "43:50",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "الإيمان والغيب: مراجعة وتطبيقات من الامتحانات الجهوية",
      "channel": "قناة سلم النجاح التعليمية (Sullam El najah channel)",
      "youtubeId": "CpOkoqvq9cQ",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الإيمان والغيب: مراجعة وتطبيقات من الامتحانات الجهوية"
    }
  ],
  "islamique-1bac-iqtida": [
    {
      "title": "مدخل الاقتداء: تصحيح تمارين",
      "channel": "Sohaib Lmouleh صهيب لمولح",
      "youtubeId": "T0hKWyMtRW4",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل الاقتداء: تصحيح تمارين"
    },
    {
      "title": "صلح الحديبية وفتح مكة: دروس وعبر مع أسئلة تطبيقية",
      "channel": "قناة سلم النجاح التعليمية (Sullam El najah channel)",
      "youtubeId": "mCtVUY3v7h4",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "صلح الحديبية وفتح مكة: دروس وعبر مع أسئلة تطبيقية"
    },
    {
      "title": "عثمان بن عفان: قوة البذل والحياء مع أسئلة تطبيقية",
      "channel": "قناة سلم النجاح التعليمية (Sullam El najah channel)",
      "youtubeId": "29AFAddnCjk",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "عثمان بن عفان: قوة البذل والحياء مع أسئلة تطبيقية"
    }
  ],
  "islamique-1bac-istijaba": [
    {
      "title": "الأسرة نواة المجتمع 😇 حسب الإطار المرجعي أولى باك | أجي تنجح",
      "titleAr": "الأسرة نواة المجتمع 😇 حسب الإطار المرجعي أولى باك | أجي تنجح",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "tEvhpDuMg14",
      "lang": "ar",
      "duration": "14:01",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مدخل الاستجابة : فقه الأسرة » avec une explication claire et des exemples.",
        "ar": "فهم درس « مدخل الاستجابة : فقه الأسرة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "فقه الأسرة: وضعيات الزواج والطلاق",
      "channel": "salah eddine Bannouri صلاح الدين بنوري",
      "youtubeId": "VnQrnVPb6dI",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "فقه الأسرة: وضعيات الزواج والطلاق"
    },
    {
      "title": "مدخل الاستجابة: مراجعة سريعة وتطبيقات",
      "channel": "Sohaib Lmouleh صهيب لمولح",
      "youtubeId": "Q2LMa9fGfuM",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل الاستجابة : فقه الأسرة. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل الاستجابة: مراجعة سريعة وتطبيقات"
    }
  ],
  "islamique-1bac-qist": [
    {
      "title": "حق النفس: الصبر واليقين مع أسئلة تطبيقية",
      "channel": "قناة سلم النجاح التعليمية (Sullam El najah channel)",
      "youtubeId": "cd4JFqLZoGo",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "حق النفس: الصبر واليقين مع أسئلة تطبيقية"
    },
    {
      "title": "حق الغير: العفة والحياء مع أسئلة تطبيقية",
      "channel": "قناة سلم النجاح التعليمية (Sullam El najah channel)",
      "youtubeId": "Fehfxy467Bo",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "حق الغير: العفة والحياء مع أسئلة تطبيقية"
    },
    {
      "title": "مدخل القسط: مراجعة سريعة وتطبيقات",
      "channel": "Sohaib Lmouleh صهيب لمولح",
      "youtubeId": "_Cu0lr-9C10",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل القسط : الحقوق الأربع. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل القسط: مراجعة سريعة وتطبيقات"
    }
  ],
  "islamique-1bac-hikma": [
    {
      "title": "الكفاءة والاستحقاق أساس التكليف: مراجعة وأسئلة",
      "channel": "قناة سلم النجاح التعليمية (Sullam El najah channel)",
      "youtubeId": "K3Y7b7q0sKk",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الكفاءة والاستحقاق أساس التكليف: مراجعة وأسئلة"
    },
    {
      "title": "العفو والتسامح: مراجعة وأسئلة تطبيقية",
      "channel": "قناة سلم النجاح التعليمية (Sullam El najah channel)",
      "youtubeId": "B1bvRaVz88Q",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "العفو والتسامح: مراجعة وأسئلة تطبيقية"
    },
    {
      "title": "مدخل الحكمة: مراجعة سريعة وتطبيقات",
      "channel": "Sohaib Lmouleh صهيب لمولح",
      "youtubeId": "pGPa0q0MOcE",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مدخل الحكمة : القيم الأخلاقية والاجتماعية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل الحكمة: مراجعة سريعة وتطبيقات"
    }
  ],
  "fr-1bac-boite-a-merveilles": [
    {
      "title": "chapitre1#شرح الفصل 1 بالعربية# # la Boîte à Merveilles#رواية علبة العجائب #1BAC regional#résumé",
      "titleAr": "chapitre1#شرح الفصل 1 بالعربية# # la Boîte à Merveilles#رواية علبة العجائب #1BAC regional#résumé",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "3hUk5FmcRzg",
      "lang": "fr",
      "duration": "10:35",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « La Boîte à Merveilles — Ahmed Sefrioui » avec une explication claire et des exemples.",
        "ar": "فهم درس « علبة العجائب — أحمد السفريوي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "la boîte à merveilles#Résumé de l'oeuvre#أقوى تلخيص لرواية علبة العجائب#مراجعة جميع أحداث القصة#",
      "titleAr": "la boîte à merveilles#Résumé de l'oeuvre#أقوى تلخيص لرواية علبة العجائب#مراجعة جميع أحداث القصة#",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "BWyZwHiv-0o",
      "lang": "fr",
      "duration": "23:30",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « La Boîte à Merveilles — Ahmed Sefrioui » avec une explication claire et des exemples.",
        "ar": "فهم درس « علبة العجائب — أحمد السفريوي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "شرح رواية علبة العجائبquestion réponse chapitre 3#la boîte à Merveilles# personnages#استعد للامتحان",
      "titleAr": "شرح رواية علبة العجائبquestion réponse chapitre 3#la boîte à Merveilles# personnages#استعد للامتحان",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "vR7mOQuoLfY",
      "lang": "fr",
      "duration": "11:52",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « La Boîte à Merveilles — Ahmed Sefrioui » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « علبة العجائب — أحمد السفريوي » مع الحل خطوة بخطوة."
      }
    }
  ],
  "fr-1bac-antigone": [
    {
      "title": "Antigone #Jean Anouilh#régional français 1 bac#استعد للإمتحان #les Thèmes principaux dans Antigone#",
      "titleAr": "Antigone #Jean Anouilh#régional français 1 bac#استعد للإمتحان #les Thèmes principaux dans Antigone#",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "iYV7kI_RjBw",
      "lang": "fr",
      "duration": "3:01",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Antigone — Jean Anouilh » avec une explication claire et des exemples.",
        "ar": "فهم درس « أنتيغون — جان أنويه » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مسرحية أنتيجون Antigone#شرح جميع مشاهد Antigone#Scène 13#Antigone Ismène et Créon#استعد للامتحان",
      "titleAr": "مسرحية أنتيجون Antigone#شرح جميع مشاهد Antigone#Scène 13#Antigone Ismène et Créon#استعد للامتحان",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "d1FyAtyndRs",
      "lang": "fr",
      "duration": "10:33",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Antigone — Jean Anouilh » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « أنتيغون — جان أنويه » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "مسرحية أنتيجون Antigone#شرح جميع مشاهد Antigone#Scène 12#Antigone et Créon#استعد للامتحان جهوي#part1",
      "titleAr": "مسرحية أنتيجون Antigone#شرح جميع مشاهد Antigone#Scène 12#Antigone et Créon#استعد للامتحان جهوي#part1",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "WOOotXPpQeQ",
      "lang": "fr",
      "duration": "17:53",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Antigone — Jean Anouilh » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « أنتيغون — جان أنويه » مع الحل خطوة بخطوة."
      }
    }
  ],
  "fr-1bac-dernier-jour": [
    {
      "title": "#Le Dernier Jour d'un Condamné#Résumé et Analyse du chapitre1 #الفصل 1#ملخص#مذكرات محكوم بالإعدام#",
      "titleAr": "#Le Dernier Jour d'un Condamné#Résumé et Analyse du chapitre1 #الفصل 1#ملخص#مذكرات محكوم بالإعدام#",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "Kn-ywyoefpg",
      "lang": "fr",
      "duration": "4:55",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Le Dernier Jour d'un Condamné — Victor Hugo » avec une explication claire et des exemples.",
        "ar": "فهم درس « آخر يوم لمحكوم عليه بالإعدام — فيكتور هوغو » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Le Dernier Jour d'un Condamné بالعربية#Fiche de lecture#ملخص#شرح رواية مذكرات محكوم بالإعدام#partie",
      "titleAr": "Le Dernier Jour d'un Condamné بالعربية#Fiche de lecture#ملخص#شرح رواية مذكرات محكوم بالإعدام#partie",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "60suMzsDtMk",
      "lang": "fr",
      "duration": "11:46",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Le Dernier Jour d'un Condamné — Victor Hugo » avec une explication claire et des exemples.",
        "ar": "فهم درس « آخر يوم لمحكوم عليه بالإعدام — فيكتور هوغو » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Exercice corrigé – Les registres littéraires dans Le Dernier Jour d'un Condamné  de VICTOR HUGO",
      "titleAr": "Exercice corrigé – Les registres littéraires dans Le Dernier Jour d'un Condamné  de VICTOR HUGO",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "igAkGhO3zUc",
      "lang": "fr",
      "duration": "5:52",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Le Dernier Jour d'un Condamné — Victor Hugo » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « آخر يوم لمحكوم عليه بالإعدام — فيكتور هوغو » مع الحل خطوة بخطوة."
      }
    }
  ],
  "fr-1bac-langue": [
    {
      "title": "Révision  des activités de langue: registres littéraires/ de langue, figures de style, discours 1Bac",
      "titleAr": "Révision  des activités de langue: registres littéraires/ de langue, figures de style, discours 1Bac",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "_ZbAj2Fu3tY",
      "lang": "fr",
      "duration": "26:20",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Langue : figures de style, registres, discours rapporté et focalisation » avec une explication claire et des exemples.",
        "ar": "فهم درس « اللغة: الصور البيانية، الأساليب، الكلام المنقول ووجهة النظر » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "activités de langue#Révision#les figures de style#Tonalités#discours direct et indirect#مراجعة",
      "titleAr": "activités de langue#Révision#les figures de style#Tonalités#discours direct et indirect#مراجعة",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "BqcVz-HAD3o",
      "lang": "fr",
      "duration": "11:01",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Langue : figures de style, registres, discours rapporté et focalisation » avec une explication claire et des exemples.",
        "ar": "فهم درس « اللغة: الصور البيانية، الأساليب، الكلام المنقول ووجهة النظر » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "révision#exercice + correction#registres littéraires#registres de langue#figures de style#discours#",
      "titleAr": "révision#exercice + correction#registres littéraires#registres de langue#figures de style#discours#",
      "channel": "At-Tafawouk bi Imtiaz",
      "youtubeId": "bI3smUY0taM",
      "lang": "fr",
      "duration": "13:59",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Langue : figures de style, registres, discours rapporté et focalisation » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « اللغة: الصور البيانية، الأساليب، الكلام المنقول ووجهة النظر » مع الحل خطوة بخطوة."
      }
    }
  ],
  "ar-1bac-khitab": [
    {
      "title": "شرح غير مسبوق لمجزوءة أنواع الخطاب أولى بكالوريا الشعب العلمية والتقنية استعدادا للفرض الأول والجهوي",
      "titleAr": "شرح غير مسبوق لمجزوءة أنواع الخطاب أولى بكالوريا الشعب العلمية والتقنية استعدادا للفرض الأول والجهوي",
      "channel": "Saradeeb Arabia",
      "youtubeId": "cA-OeSKGA0g",
      "lang": "ar",
      "duration": "28:05",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « مجزوءة أنواع الخطاب » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « مجزوءة أنواع الخطاب » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "🚀 الخطاب الإشهاري: تحليل تطبيقي لنصي مراكش ونظريات الإشهار استعداداً للفرض 1 والجهوي 1bac",
      "titleAr": "🚀 الخطاب الإشهاري: تحليل تطبيقي لنصي مراكش ونظريات الإشهار استعداداً للفرض 1 والجهوي 1bac",
      "channel": "Saradeeb Arabia",
      "youtubeId": "pZZpfk_FITQ",
      "lang": "ar",
      "duration": "22:00",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « مجزوءة أنواع الخطاب » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « مجزوءة أنواع الخطاب » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "الخطاب الإشهاري: تصحيح نموذج امتحان جهوي",
      "channel": "Tafassil 24 TV",
      "youtubeId": "6QZplx_GvVI",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مجزوءة أنواع الخطاب. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مجزوءة أنواع الخطاب. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الخطاب الإشهاري: تصحيح نموذج امتحان جهوي"
    }
  ],
  "ar-1bac-qadaya": [
    {
      "title": "الاستعداد للجهوي: 📋 ملخص شامل لمجزوءة قضايا معاصرة (التنمية، التكنولوجيا، الهجرة) 1bac",
      "titleAr": "الاستعداد للجهوي: 📋 ملخص شامل لمجزوءة قضايا معاصرة (التنمية، التكنولوجيا، الهجرة) 1bac",
      "channel": "Saradeeb Arabia",
      "youtubeId": "JGpkHeJ3caE",
      "lang": "ar",
      "duration": "20:35",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مجزوءة قضايا معاصرة » avec une explication claire et des exemples.",
        "ar": "فهم درس « مجزوءة قضايا معاصرة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "الإنسان والتنمية: تمارين مع التصحيح",
      "channel": "موقع الدعم المدرسي",
      "youtubeId": "G1IJf6WGpmo",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الإنسان والتنمية: تمارين مع التصحيح"
    },
    {
      "title": "الإنسان والتكنولوجيا: تمارين مع التصحيح",
      "channel": "موقع الدعم المدرسي",
      "youtubeId": "ATNygX_LWeU",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: مجزوءة قضايا معاصرة. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الإنسان والتكنولوجيا: تمارين مع التصحيح"
    }
  ],
  "ar-1bac-mafahim": [
    {
      "title": "مجزوءة المعرفة مفهوم النظرية والتجربة (مستحيل متفهمش)",
      "titleAr": "مجزوءة المعرفة مفهوم النظرية والتجربة (مستحيل متفهمش)",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "Wx7BErpd9RA",
      "lang": "ar",
      "duration": "21:48",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مجزوءة مفاهيم » avec une explication claire et des exemples.",
        "ar": "فهم درس « مجزوءة مفاهيم » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مجزوءة السياسة مفهوم الدولة محور مشروعية الدولة وغايتها",
      "titleAr": "مجزوءة السياسة مفهوم الدولة محور مشروعية الدولة وغايتها",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "hwdgd5ZsNbM",
      "lang": "ar",
      "duration": "40:29",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مجزوءة مفاهيم » avec une explication claire et des exemples.",
        "ar": "فهم درس « مجزوءة مفاهيم » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مفهوم الحقيقة مجزوءة المعرفة (كتفهم بكل سهولة)",
      "titleAr": "مفهوم الحقيقة مجزوءة المعرفة (كتفهم بكل سهولة)",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "YwrQHcmXIuE",
      "lang": "ar",
      "duration": "16:16",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مجزوءة مفاهيم » avec une explication claire et des exemples.",
        "ar": "فهم درس « مجزوءة مفاهيم » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "ar-1bac-qiyam-shiir": [
    {
      "title": "شرح تطور الشعر (احياء النمودج،سؤال الذات،تكسير البنية،تجديد الرؤيا)",
      "titleAr": "شرح تطور الشعر (احياء النمودج،سؤال الذات،تكسير البنية،تجديد الرؤيا)",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "BEmY74vwlmE",
      "lang": "ar",
      "duration": "8:53",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مجزوءة القيم الإنسانية في الشعر العربي » avec une explication claire et des exemples.",
        "ar": "فهم درس « مجزوءة القيم الإنسانية في الشعر العربي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "شرح الفصل الاول من ظاهرة الشعر الحديث (مستحيل متفهمش)",
      "titleAr": "شرح الفصل الاول من ظاهرة الشعر الحديث (مستحيل متفهمش)",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "5yCKoYDSHsE",
      "lang": "ar",
      "duration": "17:59",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مجزوءة القيم الإنسانية في الشعر العربي » avec une explication claire et des exemples.",
        "ar": "فهم درس « مجزوءة القيم الإنسانية في الشعر العربي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "شرح مجزوءة المعرفة في حصة واحدة",
      "titleAr": "شرح مجزوءة المعرفة في حصة واحدة",
      "channel": "Prof Adil Jarraoui",
      "youtubeId": "C3xHNvdc3A0",
      "lang": "ar",
      "duration": "42:00",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « مجزوءة القيم الإنسانية في الشعر العربي » avec une explication claire et des exemples.",
        "ar": "فهم درس « مجزوءة القيم الإنسانية في الشعر العربي » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "ar-1bac-ulum-lugha": [
    {
      "title": "🛑 الدرس اللغوي أولى باك علوم أسلوب الأمر والنهي  الدلالات الاستلزامية بالتفصيل الحزء الأول",
      "titleAr": "🛑 الدرس اللغوي أولى باك علوم أسلوب الأمر والنهي  الدلالات الاستلزامية بالتفصيل الحزء الأول",
      "channel": "Saradeeb Arabia",
      "youtubeId": "Pj8tOll4oVk",
      "lang": "ar",
      "duration": "20:08",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « علوم اللغة (الأولى باك) » avec une explication claire et des exemples.",
        "ar": "فهم درس « علوم اللغة (الأولى باك) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "أخيرا !! 👍أروع شرح لأسلوب النهي ودلالاته الاستلزامية الأولى باكالوريا الشعب العلمية والتقنية",
      "titleAr": "أخيرا !! 👍أروع شرح لأسلوب النهي ودلالاته الاستلزامية الأولى باكالوريا الشعب العلمية والتقنية",
      "channel": "Saradeeb Arabia",
      "youtubeId": "Me-gcgiS_lY",
      "lang": "ar",
      "duration": "19:06",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « علوم اللغة (الأولى باك) » avec une explication claire et des exemples.",
        "ar": "فهم درس « علوم اللغة (الأولى باك) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "لن تخطئ في العدد والمعدود بعد اليوم! تطبيقات الامتحان الجهوي – الأولى باك",
      "titleAr": "لن تخطئ في العدد والمعدود بعد اليوم! تطبيقات الامتحان الجهوي – الأولى باك",
      "channel": "Saradeeb Arabia",
      "youtubeId": "xYzKyQbPsGc",
      "lang": "ar",
      "duration": "14:31",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « علوم اللغة (الأولى باك) » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « علوم اللغة (الأولى باك) » مع الحل خطوة بخطوة."
      }
    }
  ],
  "ar-1bac-taabir": [
    {
      "title": "ستتساقط عليك الأفكار كالمطر بعد مشاهدة الفيديو مهارة توسيع فكرة أولى باك جميع الشعب العلمية والتقنية",
      "titleAr": "ستتساقط عليك الأفكار كالمطر بعد مشاهدة الفيديو مهارة توسيع فكرة أولى باك جميع الشعب العلمية والتقنية",
      "channel": "Saradeeb Arabia",
      "youtubeId": "mumHPyYqGvo",
      "lang": "ar",
      "duration": "23:01",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التعبير والإنشاء (الأولى باك) » avec une explication claire et des exemples.",
        "ar": "فهم درس « التعبير والإنشاء (الأولى باك) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "😲 لن يكون لديك مشكل في مهارة تحليل صورة بعد الآن، أولى باك الشعب العلمية والتقنية استعدادا للجهوي ✨🎈",
      "titleAr": "😲 لن يكون لديك مشكل في مهارة تحليل صورة بعد الآن، أولى باك الشعب العلمية والتقنية استعدادا للجهوي ✨🎈",
      "channel": "Saradeeb Arabia",
      "youtubeId": "KGIPz-8uP10",
      "lang": "ar",
      "duration": "23:42",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التعبير والإنشاء (الأولى باك) » avec une explication claire et des exemples.",
        "ar": "فهم درس « التعبير والإنشاء (الأولى باك) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "لن تخطئ في العدد والمعدود بعد اليوم! تطبيقات الامتحان الجهوي – الأولى باك",
      "titleAr": "لن تخطئ في العدد والمعدود بعد اليوم! تطبيقات الامتحان الجهوي – الأولى باك",
      "channel": "Saradeeb Arabia",
      "youtubeId": "xYzKyQbPsGc",
      "lang": "ar",
      "duration": "14:31",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « التعبير والإنشاء (الأولى باك) » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « التعبير والإنشاء (الأولى باك) » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-cc-logique": [
    {
      "title": "la logique. séance 2 . 1bac sciences ex/ SM. raisonnement par contraposée. مبادىء في المنطق. الحصة ٣",
      "titleAr": "la logique. séance 2 . 1bac sciences ex/ SM. raisonnement par contraposée. مبادىء في المنطق. الحصة ٣",
      "channel": "Math Varié",
      "youtubeId": "iaV7o03Hzsk",
      "lang": "ar",
      "duration": "23:39",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Logique mathématique » avec une explication claire et des exemples.",
        "ar": "فهم درس « المنطق الرياضي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "la logique. séance 3.1bac sciences Ex et SM. raisonnement par équivalence المنطق. الاستدلال بالتكافؤ",
      "titleAr": "la logique. séance 3.1bac sciences Ex et SM. raisonnement par équivalence المنطق. الاستدلال بالتكافؤ",
      "channel": "Math Varié",
      "youtubeId": "bsXoelrNbQw",
      "lang": "ar",
      "duration": "25:39",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Logique mathématique » avec une explication claire et des exemples.",
        "ar": "فهم درس « المنطق الرياضي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Notions de logique ( Modèle contrôle N1).séance 8. 1 Bac sciences ex et sc Math",
      "titleAr": "Notions de logique ( Modèle contrôle N1).séance 8. 1 Bac sciences ex et sc Math",
      "channel": "Math Varié",
      "youtubeId": "FeotJSq-fts",
      "lang": "fr",
      "duration": "32:46",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Logique mathématique » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « المنطق الرياضي » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-cc-fonctions": [
    {
      "title": "Analyse math S1  دروس الجامعة:  fonctions à deux variables - Domaine de définition",
      "titleAr": "Analyse math S1  دروس الجامعة:  fonctions à deux variables - Domaine de définition",
      "channel": "Mustapha Aderdour",
      "youtubeId": "vzVl4TqAs3c",
      "lang": "ar",
      "duration": "36:05",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Généralités sur les fonctions » avec une explication claire et des exemples.",
        "ar": "فهم درس « عموميات حول الدوال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "لايف 82 : دراسة الدوال A zéro  || Etude de fonctions  ||  اعادة الدرس من الأول",
      "titleAr": "لايف 82 : دراسة الدوال A zéro  || Etude de fonctions  ||  اعادة الدرس من الأول",
      "channel": "Mustapha Aderdour",
      "youtubeId": "xqPQ6ytekMg",
      "lang": "ar",
      "duration": "57:25",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Généralités sur les fonctions » avec une explication claire et des exemples.",
        "ar": "فهم درس « عموميات حول الدوال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Live 37 : Etude de fonctions | Exercice complet I Traçage de Cf et Cf-1",
      "titleAr": "Live 37 : Etude de fonctions | Exercice complet I Traçage de Cf et Cf-1",
      "channel": "Mustapha Aderdour",
      "youtubeId": "EScxaYIn8Vk",
      "lang": "fr",
      "duration": "1:12:38",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Généralités sur les fonctions » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « عموميات حول الدوال » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-cc-barycentre-scalaire": [
    {
      "title": "Le barycentre dans le plan. séance 1. 1Bac sciences. barycentre des points et Homogénéité et figure",
      "titleAr": "Le barycentre dans le plan. séance 1. 1Bac sciences. barycentre des points et Homogénéité et figure",
      "channel": "Math Varié",
      "youtubeId": "4mX2Dc8LBLI",
      "lang": "fr",
      "duration": "40:52",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Barycentre et produit scalaire » avec une explication claire et des exemples.",
        "ar": "فهم درس « مركز الثقل والجداء السعلمي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Le barycentre dans le plan. séance 5. 1Bac sciences. Ensemble des points du plan",
      "titleAr": "Le barycentre dans le plan. séance 5. 1Bac sciences. Ensemble des points du plan",
      "channel": "Math Varié",
      "youtubeId": "mlzeisdtPmg",
      "lang": "fr",
      "duration": "32:06",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Barycentre et produit scalaire » avec une explication claire et des exemples.",
        "ar": "فهم درس « مركز الثقل والجداء السعلمي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Le produit scalaire. séance 10. 1 Bac. Correction modèle contrôle N3",
      "titleAr": "Le produit scalaire. séance 10. 1 Bac. Correction modèle contrôle N3",
      "channel": "Math Varié",
      "youtubeId": "98rGHZCuvks",
      "lang": "fr",
      "duration": "44:24",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Barycentre et produit scalaire » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « مركز الثقل والجداء السعلمي » مع الحل خطوة بخطوة."
      }
    }
  ],
  "math-cc-limites-derivation": [
    {
      "title": "لايف  59  : الدالة الأسية حساب النهايات + المعادلات  Fonctions exponentielles Calcul de limites",
      "titleAr": "لايف  59  : الدالة الأسية حساب النهايات + المعادلات  Fonctions exponentielles Calcul de limites",
      "channel": "Mustapha Aderdour",
      "youtubeId": "6vdXxGrZsOY",
      "lang": "ar",
      "duration": "1:06:10",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Limites, dérivation et étude de fonctions » avec une explication claire et des exemples.",
        "ar": "فهم درس « النهايات، الاشتقاق ودراسة الدوال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "لايف 45 : الدوال اللوغاريتمية - الجزء 3 Fonctions logarithmes - Les limites",
      "titleAr": "لايف 45 : الدوال اللوغاريتمية - الجزء 3 Fonctions logarithmes - Les limites",
      "channel": "Mustapha Aderdour",
      "youtubeId": "_nluOKjxyxM",
      "lang": "ar",
      "duration": "47:26",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Limites, dérivation et étude de fonctions » avec une explication claire et des exemples.",
        "ar": "فهم درس « النهايات، الاشتقاق ودراسة الدوال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "La Dérivation.1 Bac. séance 1. dérivation en un point",
      "titleAr": "الاشتقاق. الأولى باك. الحصة 1. الاشتقاق في نقطة",
      "channel": "maths variés",
      "youtubeId": "C5rKHG386I8",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Limites en un point et à l'infini, nombre dérivé, équation de la tangente.",
        "ar": "ملخص الدرس بالعربية: النهايات عند نقطة وعند اللانهاية، العدد المشتق، معادلة المماس."
      }
    }
  ],
  "math-cc-denombrement": [
    {
      "title": "Live 86 : Probabilités II Dénombrement التعداد",
      "titleAr": "Live 86 : Probabilités II Dénombrement التعداد",
      "channel": "Mustapha Aderdour",
      "youtubeId": "MC-PUQvs6sQ",
      "lang": "ar",
      "duration": "53:39",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Dénombrement (SM) » avec une explication claire et des exemples.",
        "ar": "فهم درس « العد والترتيب (SM) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Le dénombrement — Math de 1BAC SM",
      "channel": "biadmostafa",
      "youtubeId": "yODTn0TfAak",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Cardinal d'un ensemble, arrangements, combinaisons et principe multiplicatif.",
        "ar": "ملخص الدرس بالعربية: عدد عناصر مجموعة، ترتيبات، توفيقات ومبدأ الضرب."
      },
      "titleAr": "Le dénombrement — Math de 1BAC SM"
    }
  ],
  "pc-cc-rotation-travail": [
    {
      "title": "travail et puissance d'une force 1 bac partie 1",
      "titleAr": "travail et puissance d'une force 1 bac partie 1",
      "channel": "Top Physique Chimie",
      "youtubeId": "j-G086IsAMQ",
      "lang": "fr",
      "duration": "16:01",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Rotation d'un solide et travail d'une force » avec une explication claire et des exemples.",
        "ar": "فهم درس « دوران جسم صلب وشغل قوة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "mouvement de rotation d'un corps solide autour d'un axe fixe 1 bac",
      "titleAr": "mouvement de rotation d'un corps solide autour d'un axe fixe 1 bac",
      "channel": "Top Physique Chimie",
      "youtubeId": "4zOoz46h5A4",
      "lang": "fr",
      "duration": "20:46",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Rotation d'un solide et travail d'une force » avec une explication claire et des exemples.",
        "ar": "فهم درس « دوران جسم صلب وشغل قوة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "mouvement de rotation d'un corps solide autour d'un axe fixe : 1 bac : partie 2",
      "titleAr": "mouvement de rotation d'un corps solide autour d'un axe fixe : 1 bac : partie 2",
      "channel": "Top Physique Chimie",
      "youtubeId": "uQQYR4IOBko",
      "lang": "fr",
      "duration": "19:38",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Rotation d'un solide et travail d'une force » avec une explication claire et des exemples.",
        "ar": "فهم درس « دوران جسم صلب وشغل قوة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "pc-cc-energie": [
    {
      "title": "énergie  potentielle de pesanteur - énergie mécanique 1 bac partie 2",
      "titleAr": "énergie  potentielle de pesanteur - énergie mécanique 1 bac partie 2",
      "channel": "Top Physique Chimie",
      "youtubeId": "Q0Na-ePUgyU",
      "lang": "fr",
      "duration": "16:37",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Travail et énergies cinétique, potentielle, mécanique » avec une explication claire et des exemples.",
        "ar": "فهم درس « الشغل والطاقات: الحركية، الكامنة والميكانيكية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "travail et énergie potentielle de pesanteur 1 bac partie 1",
      "titleAr": "travail et énergie potentielle de pesanteur 1 bac partie 1",
      "channel": "Top Physique Chimie",
      "youtubeId": "wbUjK29xy3Q",
      "lang": "fr",
      "duration": "17:38",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Travail et énergies cinétique, potentielle, mécanique » avec une explication claire et des exemples.",
        "ar": "فهم درس « الشغل والطاقات: الحركية، الكامنة والميكانيكية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "exercices énergie potentielle énergie mécanique 1 bac série 1",
      "titleAr": "exercices énergie potentielle énergie mécanique 1 bac série 1",
      "channel": "Top Physique Chimie",
      "youtubeId": "JqLXPEMzI-Q",
      "lang": "fr",
      "duration": "20:05",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Travail et énergies cinétique, potentielle, mécanique » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الشغل والطاقات: الحركية، الكامنة والميكانيكية » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-cc-champ-electrostatique": [
    {
      "title": "La champ electrostatique 1BAC sciences maths partie 1",
      "titleAr": "La champ electrostatique 1BAC sciences maths partie 1",
      "channel": "Top Physique Chimie",
      "youtubeId": "XeYLQGV6Iz4",
      "lang": "fr",
      "duration": "18:30",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Champ électrostatique » avec une explication claire et des exemples.",
        "ar": "فهم درس « المجال الكهربائي السكوني (الكهرساكن) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "champ magnétique créé par un courant électrique : 1 bac ",
      "titleAr": "champ magnétique créé par un courant électrique : 1 bac ",
      "channel": "Top Physique Chimie",
      "youtubeId": "ncb0rSgenr8",
      "lang": "fr",
      "duration": "25:54",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Champ électrostatique » avec une explication claire et des exemples.",
        "ar": "فهم درس « المجال الكهربائي السكوني (الكهرساكن) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Champ électrostatique — série d'exercices 1 (arabe)",
      "titleAr": "المجال الكهرساكن — سلسلة تمارين 1",
      "channel": "AdrarPhysic",
      "youtubeId": "WpNFjZa0iSA",
      "lang": "ar",
      "takeaway": {
        "fr": "En arabe : Champ électrostatique — explications, exemples et méthode de révision.",
        "ar": "شرح بالعربية: المجال الكهربائي السكوني (الكهرساكن) مع أمثلة وتمارين تطبيقية."
      }
    }
  ],
  "pc-cc-champ-magnetique": [
    {
      "title": "champ magnétique créé par un courant électrique : 1 bac ",
      "titleAr": "champ magnétique créé par un courant électrique : 1 bac ",
      "channel": "Top Physique Chimie",
      "youtubeId": "ncb0rSgenr8",
      "lang": "fr",
      "duration": "25:54",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Champ magnétique » avec une explication claire et des exemples.",
        "ar": "فهم درس « المجال المغناطيسي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Champ magnétique 1 bac",
      "titleAr": "Champ magnétique 1 bac",
      "channel": "Top Physique Chimie",
      "youtubeId": "jgpgnwYzOF8",
      "lang": "fr",
      "duration": "29:58",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Champ magnétique » avec une explication claire et des exemples.",
        "ar": "فهم درس « المجال المغناطيسي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Champ magnétique créé par un courant — correction d'exercice",
      "titleAr": "المجال المغناطيسي المحدث من طرف تيار كهربائي — تصحيح تمرين",
      "channel": "PC au lycée",
      "youtubeId": "MNcM8aBGBxw",
      "lang": "ar",
      "takeaway": {
        "fr": "En arabe : Champ magnétique — explications, exemples et méthode de révision.",
        "ar": "شرح بالعربية: المجال المغناطيسي مع أمثلة وتمارين تطبيقية."
      }
    }
  ],
  "pc-cc-avancement": [
    {
      "title": "suivi d'une transformation chimique 1 bac",
      "titleAr": "suivi d'une transformation chimique 1 bac",
      "channel": "Top Physique Chimie",
      "youtubeId": "aGy-ny5Vu1M",
      "lang": "fr",
      "duration": "29:01",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Tableau d'avancement et suivi d'une transformation chimique » avec une explication claire et des exemples.",
        "ar": "فهم درس « جدول التقدم وتتبع تحول كيميائي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "exercices suivi d'une transformation chimique 1 bac série 1",
      "titleAr": "exercices suivi d'une transformation chimique 1 bac série 1",
      "channel": "Top Physique Chimie",
      "youtubeId": "BpxIdvwQiXc",
      "lang": "fr",
      "duration": "15:06",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Tableau d'avancement et suivi d'une transformation chimique » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « جدول التقدم وتتبع تحول كيميائي » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "Tableau d'avancement — série d'exercices 1ère Bac",
      "titleAr": "جدول التقدم — سلسلة تمارين الأولى باك",
      "channel": "AdrarPhysic",
      "youtubeId": "1KuXNmNhCq8",
      "lang": "ar",
      "takeaway": {
        "fr": "En arabe : Tableau d'avancement et suivi d'une transformation chimique — explications, exemples et méthode de révision.",
        "ar": "شرح بالعربية: جدول التقدم وتتبع تحول كيميائي مع أمثلة وتمارين تطبيقية."
      }
    }
  ],
  "pc-cc-solutions": [
    {
      "title": "exercices : concentration et solutions électrolytiques 1 bac série 1",
      "titleAr": "exercices : concentration et solutions électrolytiques 1 bac série 1",
      "channel": "Top Physique Chimie",
      "youtubeId": "0q2uK5Bv360",
      "lang": "fr",
      "duration": "16:15",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Solutions électrolytiques et conductimétrie » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « المحاليل الكهرلية والقياس الموصلاتي » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "concentration et solutions électrolytiques 1 bac partie 1",
      "titleAr": "concentration et solutions électrolytiques 1 bac partie 1",
      "channel": "Top Physique Chimie",
      "youtubeId": "faDFAM1AibA",
      "lang": "fr",
      "duration": "22:39",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Solutions électrolytiques et conductimétrie » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « المحاليل الكهرلية والقياس الموصلاتي » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "concentration et solutions électrolytiques 1 bac partie 2",
      "titleAr": "concentration et solutions électrolytiques 1 bac partie 2",
      "channel": "Top Physique Chimie",
      "youtubeId": "NTikqiZEXJY",
      "lang": "fr",
      "duration": "23:03",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Solutions électrolytiques et conductimétrie » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « المحاليل الكهرلية والقياس الموصلاتي » مع الحل خطوة بخطوة."
      }
    }
  ],
  "pc-cc-reactions": [
    {
      "title": "réactions acido basiques 1 bac",
      "titleAr": "réactions acido basiques 1 bac",
      "channel": "Top Physique Chimie",
      "youtubeId": "I2zTQcnlavY",
      "lang": "fr",
      "duration": "17:16",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Réactions acido-basiques et oxydo-réduction » avec une explication claire et des exemples.",
        "ar": "فهم درس « تفاعلات حمض-قاعدة وأكسدة-اختزال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Réactions oxydoréduction 1 bac",
      "titleAr": "Réactions oxydoréduction 1 bac",
      "channel": "Top Physique Chimie",
      "youtubeId": "oRX2L9zDtq4",
      "lang": "fr",
      "duration": "27:31",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Réactions acido-basiques et oxydo-réduction » avec une explication claire et des exemples.",
        "ar": "فهم درس « تفاعلات حمض-قاعدة وأكسدة-اختزال » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "exercices réactions acido-basiques 1bac série 1",
      "titleAr": "exercices réactions acido-basiques 1bac série 1",
      "channel": "Top Physique Chimie",
      "youtubeId": "y27aN-pbS3I",
      "lang": "fr",
      "duration": "19:58",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Réactions acido-basiques et oxydo-réduction » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « تفاعلات حمض-قاعدة وأكسدة-اختزال » مع الحل خطوة بخطوة."
      }
    }
  ],
  "svt-cc-hormonale": [
    {
      "title": "Régulation de la glycémie — exercice corrigé",
      "titleAr": "تنظيم نسبة السكر في الدم — تمرين مصحح",
      "channel": "نور المعرفة SVT",
      "youtubeId": "DhpPAc51IA4",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Glycémie, îlots de Langerhans, insuline, glucagon, foie, muscles et rétrocontrôle.",
        "ar": "ملخص الدرس بالعربية: نسبة السكر في الدم، جزر لانجرهانز، الأنسولين، الغلوكاغون، الكبد، العضلات والتغذية الراجعة."
      }
    },
    {
      "title": "Communication hormonale — série d'exercices 1ère Bac",
      "titleAr": "التواصل الهرموني — سلسلة تمارين الأولى باك",
      "channel": "abdelilah dannoun svt",
      "youtubeId": "Ge1gNJE_0VU",
      "lang": "ar",
      "takeaway": {
        "fr": "En arabe : Communication hormonale : régulation de la glycémie — explications, exemples et méthode de révision.",
        "ar": "شرح بالعربية: التواصل الهرموني: تنظيم نسبة السكر في الدم مع أمثلة وتمارين تطبيقية."
      }
    },
    {
      "title": "Communication hormonale — exercices corrigés 1ère Bac",
      "titleAr": "التواصل الهرموني — تمارين محلولة الأولى باك",
      "channel": "abdltif Salim",
      "youtubeId": "DbfwBnoNhO4",
      "lang": "ar",
      "takeaway": {
        "fr": "En arabe : Communication hormonale : régulation de la glycémie — explications, exemples et méthode de révision.",
        "ar": "شرح بالعربية: التواصل الهرموني: تنظيم نسبة السكر في الدم مع أمثلة وتمارين تطبيقية."
      }
    }
  ],
  "svt-cc-nerveuse": [
    {
      "title": "Communication nerveuse — exercices d'application",
      "titleAr": "التواصل العصبي — تمارين تطبيقية",
      "channel": "svt internationale ozte",
      "youtubeId": "U-VAB7aB0oQ",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Excitabilité, conductibilité, potentiel de repos et d'action, propagation et transmission synaptique.",
        "ar": "ملخص الدرس بالعربية: الاستثارة، التوصيل، كمون الراحة وكمون العمل، الانتشار والانتقال المشبكي."
      }
    },
    {
      "title": "Potentiel d'action — correction détaillée",
      "titleAr": "كمون العمل — تصحيح مفصل",
      "channel": "ÉCOLE DU FUTUR",
      "youtubeId": "9xhUns17-8w",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Excitabilité, conductibilité, potentiel de repos et d'action, propagation et transmission synaptique.",
        "ar": "ملخص الدرس بالعربية: الاستثارة، التوصيل، كمون الراحة وكمون العمل، الانتشار والانتقال المشبكي."
      }
    },
    {
      "title": "Communication nerveuse — série d'exercices, exercice 1",
      "titleAr": "التواصل العصبي — سلسلة تمارين، تمرين 1",
      "channel": "DALAA للعلوم",
      "youtubeId": "9fS-sICoEzI",
      "lang": "ar",
      "takeaway": {
        "fr": "En arabe : Communication nerveuse : neurone, potentiel d'action et synapse — explications, exemples et méthode de révision.",
        "ar": "شرح بالعربية: التواصل العصبي: العصبون، كمون العمل والمشبك مع أمثلة وتمارين تطبيقية."
      }
    }
  ],
  "eco-1bac-generale": [
    {
      "title": "L’activité économique: Les notions de base",
      "channel": "Tout sur l'économie",
      "youtubeId": "xCTEL4Mpbno",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Familles, entreprises, État, reste du monde : mesurer et comprendre l'activité.",
        "ar": "ملخص الدرس بالعربية: الأسر والمقاولات والدولة وباقي العالم: قياس وفهم النشاط الاقتصادي."
      },
      "titleAr": "L’activité économique: Les notions de base"
    },
    {
      "title": "L’activité économique: Les agents et les opérations économique",
      "channel": "Tout sur l'économie",
      "youtubeId": "ScHwpt5lJJw",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Familles, entreprises, État, reste du monde : mesurer et comprendre l'activité.",
        "ar": "ملخص الدرس بالعربية: الأسر والمقاولات والدولة وباقي العالم: قياس وفهم النشاط الاقتصادي."
      },
      "titleAr": "L’activité économique: Les agents et les opérations économique"
    }
  ],
  "pc-oscillateurs-mecaniques-2bac": [
    {
      "title": "Ondes mécaniques progressives — 2ème Bac",
      "titleAr": "الموجات الميكانيكية التقدمية — الثانية باك",
      "channel": "Pr. BEN ALLA Abdelali",
      "youtubeId": "muMU5CXbghM",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Pendule élastique, pendule pesant, période propre et énergie mécanique.",
        "ar": "ملخص الدرس بالعربية: النواس المرن والنواس الثقلي والدور الخاص والطاقة الميكانيكية."
      }
    },
    {
      "title": "2BAC Biof | Ondes mécaniques : Représenter Aspect & Représenter Elongation - avec Pr. Noureddine",
      "titleAr": "2BAC Biof | Ondes mécaniques : Représenter Aspect & Représenter Elongation - avec Pr. Noureddine",
      "channel": "Prof noureddine Physique",
      "youtubeId": "uJAsjnQLHTU",
      "lang": "fr",
      "duration": "16:29",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Oscillateurs mécaniques » avec une explication claire et des exemples.",
        "ar": "فهم درس « المذبذبات الميكانيكية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2BAC Biof | Mécanique - Pendule Pesant & Pendule Simple , avec Pr. Noureddine Physique",
      "titleAr": "2BAC Biof | Mécanique - Pendule Pesant & Pendule Simple , avec Pr. Noureddine Physique",
      "channel": "Prof noureddine Physique",
      "youtubeId": "VBF5kONW6Dk",
      "lang": "fr",
      "duration": "36:17",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Oscillateurs mécaniques » avec une explication claire et des exemples.",
        "ar": "فهم درس « المذبذبات الميكانيكية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "svt-utilisation-matieres-2bac": [
    {
      "title": "Consommation de la matière organique et flux d'énergie",
      "channel": "SVT Mousstaid",
      "youtubeId": "GHqTV8wXvp8",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Respiration cellulaire, fermentation, ATP et contraction musculaire.",
        "ar": "ملخص الدرس بالعربية: التنفس الخلوي والتخمر والطاقة (ATP) وتقلص العضلة."
      },
      "titleAr": "Consommation de la matière organique et flux d'énergie"
    },
    {
      "title": "Pollution : les matières Radioactive et l'energie Nucléaire ",
      "titleAr": "Pollution : les matières Radioactive et l'energie Nucléaire ",
      "channel": "Prof El Boukhari",
      "youtubeId": "pn7w1G84pEQ",
      "lang": "fr",
      "duration": "15:26",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Consommation de la matière organique et flux d'énergie » avec une explication claire et des exemples.",
        "ar": "فهم درس « استهلاك المادة العضوية وتدفق الطاقة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Pollution :Les énergies renouvelables ",
      "titleAr": "Pollution :Les énergies renouvelables ",
      "channel": "Prof El Boukhari",
      "youtubeId": "2TnUvMm4WEY",
      "lang": "fr",
      "duration": "19:51",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Consommation de la matière organique et flux d'énergie » avec une explication claire et des exemples.",
        "ar": "فهم درس « استهلاك المادة العضوية وتدفق الطاقة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "svt-phenomenes-geologiques-internes": [
    {
      "title": "Géologie interne — Subduction, obduction, collision",
      "channel": "Prof Faress",
      "youtubeId": "p2HNqrKvaD4",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Tectonique des plaques, chaînes de montagnes, métamorphisme et granitisation.",
        "ar": "ملخص الدرس بالعربية: تكتونيك الصفائح وسلاسل الجبال والتحول والتغرانيت."
      },
      "titleAr": "Géologie interne — Subduction, obduction, collision"
    },
    {
      "title": "phénomene subduction ظاهرة الطمر",
      "titleAr": "phénomene subduction ظاهرة الطمر",
      "channel": "Prof El Boukhari",
      "youtubeId": "pEJFwRvAesU",
      "lang": "ar",
      "duration": "30:16",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Phénomènes géologiques internes » avec une explication claire et des exemples.",
        "ar": "فهم درس « الظواهر الجيولوجية الداخلية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": " Géologie : Tectonique des plaques تكتونية الصفائح  الجزء 1",
      "titleAr": " Géologie : Tectonique des plaques تكتونية الصفائح  الجزء 1",
      "channel": "Prof El Boukhari",
      "youtubeId": "Ie4oGrrNvGo",
      "lang": "ar",
      "duration": "27:41",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Phénomènes géologiques internes » avec une explication claire et des exemples.",
        "ar": "فهم درس « الظواهر الجيولوجية الداخلية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "philo-lesson-8": [
    {
      "title": "مفهوم الحرية",
      "channel": "عبد العزيز اشهبون",
      "youtubeId": "MHSRGuRSE6M",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الأخلاق : الحرية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الأخلاق : الحرية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مفهوم الحرية"
    },
    {
      "title": "الفلسفة الدقيقة 90 مول الفلسفة  -  مجزوءة الوضع البشري السياسة  الأخلاق منهجية النص القولة  السؤال",
      "titleAr": "الفلسفة الدقيقة 90 مول الفلسفة  -  مجزوءة الوضع البشري السياسة  الأخلاق منهجية النص القولة  السؤال",
      "channel": "Mol El Falsafa",
      "youtubeId": "pXwKYbnNspY",
      "lang": "ar",
      "duration": "2:45:03",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الأخلاق : الحرية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الأخلاق : الحرية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-2bac-yassine-4": [
    {
      "title": "الشطر الرابع من سورة يس",
      "channel": "الحسين بيهي",
      "youtubeId": "pw9qjoD8ajQ",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: سورة يس : الجزء الرابع (الآيات 44 – 53). ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: سورة يس : الجزء الرابع (الآيات 44 – 53). ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الشطر الرابع من سورة يس"
    },
    {
      "title": "سورة يوسف كاملة | شرح مبسط وجميل🔥 الأحداث وعلاقتها بالدروس للأولى بكالوريا",
      "titleAr": "سورة يوسف كاملة | شرح مبسط وجميل🔥 الأحداث وعلاقتها بالدروس للأولى بكالوريا",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "T_LGayWLOJU",
      "lang": "ar",
      "duration": "1:07:38",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء الرابع (الآيات 44 – 53) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء الرابع (الآيات 44 – 53) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "تأملات عميقة في سورة العاديات 🔔 لماذا يُنكر الإنسان الجميل؟",
      "titleAr": "تأملات عميقة في سورة العاديات 🔔 لماذا يُنكر الإنسان الجميل؟",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "gtZQr3_PLqU",
      "lang": "ar",
      "duration": "4:41",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء الرابع (الآيات 44 – 53) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء الرابع (الآيات 44 – 53) » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-2bac-yassine-5": [
    {
      "title": "الشطر الخامس من سورة يس",
      "channel": "الحسين بيهي",
      "youtubeId": "1mt4NRtQ6zk",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: سورة يس : الجزء الخامس (الآيات 54 – 67). ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: سورة يس : الجزء الخامس (الآيات 54 – 67). ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الشطر الخامس من سورة يس"
    },
    {
      "title": "سورة يوسف كاملة | شرح مبسط وجميل🔥 الأحداث وعلاقتها بالدروس للأولى بكالوريا",
      "titleAr": "سورة يوسف كاملة | شرح مبسط وجميل🔥 الأحداث وعلاقتها بالدروس للأولى بكالوريا",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "T_LGayWLOJU",
      "lang": "ar",
      "duration": "1:07:38",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء الخامس (الآيات 54 – 67) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء الخامس (الآيات 54 – 67) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "تأملات عميقة في سورة العاديات 🔔 لماذا يُنكر الإنسان الجميل؟",
      "titleAr": "تأملات عميقة في سورة العاديات 🔔 لماذا يُنكر الإنسان الجميل؟",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "gtZQr3_PLqU",
      "lang": "ar",
      "duration": "4:41",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء الخامس (الآيات 54 – 67) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء الخامس (الآيات 54 – 67) » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-2bac-yassine-6": [
    {
      "title": "الشطر السادس من سورة يس",
      "channel": "الحسين بيهي",
      "youtubeId": "Vu7UFF9Je8w",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: سورة يس : الجزء السادس (الآيات 68 – 82). ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: سورة يس : الجزء السادس (الآيات 68 – 82). ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الشطر السادس من سورة يس"
    },
    {
      "title": "سورة يوسف كاملة | شرح مبسط وجميل🔥 الأحداث وعلاقتها بالدروس للأولى بكالوريا",
      "titleAr": "سورة يوسف كاملة | شرح مبسط وجميل🔥 الأحداث وعلاقتها بالدروس للأولى بكالوريا",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "T_LGayWLOJU",
      "lang": "ar",
      "duration": "1:07:38",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء السادس (الآيات 68 – 82) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء السادس (الآيات 68 – 82) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "تأملات عميقة في سورة العاديات 🔔 لماذا يُنكر الإنسان الجميل؟",
      "titleAr": "تأملات عميقة في سورة العاديات 🔔 لماذا يُنكر الإنسان الجميل؟",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "gtZQr3_PLqU",
      "lang": "ar",
      "duration": "4:41",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « سورة يس : الجزء السادس (الآيات 68 – 82) » avec une explication claire et des exemples.",
        "ar": "فهم درس « سورة يس : الجزء السادس (الآيات 68 – 82) » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-2bac-aqida-ilhad": [
    {
      "title": "الإلحاد بين الوهم والحقيقة",
      "channel": "الأستاذ عبد الله كميدي",
      "youtubeId": "1zQ8_eA4IuI",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الإلحاد بين الوهم والحقيقة. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الإلحاد بين الوهم والحقيقة. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الإلحاد بين الوهم والحقيقة"
    },
    {
      "title": "الترفيه بين المتعة والإدمان.. كيف نستمتع دون أن نفقد أنفسنا؟",
      "titleAr": "الترفيه بين المتعة والإدمان.. كيف نستمتع دون أن نفقد أنفسنا؟",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "w7EhQqDjSY0",
      "lang": "ar",
      "duration": "1:33:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الإلحاد بين الوهم والحقيقة » avec une explication claire et des exemples.",
        "ar": "فهم درس « الإلحاد بين الوهم والحقيقة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "كيف جمع عثمان بن عفان بين شدة الحياء وعظمة العطاء؟ 💰",
      "titleAr": "كيف جمع عثمان بن عفان بين شدة الحياء وعظمة العطاء؟ 💰",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "Y6qFZTPIn4w",
      "lang": "ar",
      "duration": "5:09",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الإلحاد بين الوهم والحقيقة » avec une explication claire et des exemples.",
        "ar": "فهم درس « الإلحاد بين الوهم والحقيقة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-2bac-aqida-nazar": [
    {
      "title": "النظر والتفكر سبيل العلم والإيمان",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "IaXvd2SU2co",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: النظر والتفكر سبيل العلم والإيمان. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: النظر والتفكر سبيل العلم والإيمان. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "النظر والتفكر سبيل العلم والإيمان"
    },
    {
      "title": "الترفيه بين المتعة والإدمان.. كيف نستمتع دون أن نفقد أنفسنا؟",
      "titleAr": "الترفيه بين المتعة والإدمان.. كيف نستمتع دون أن نفقد أنفسنا؟",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "w7EhQqDjSY0",
      "lang": "ar",
      "duration": "1:33:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « النظر والتفكر سبيل العلم والإيمان » avec une explication claire et des exemples.",
        "ar": "فهم درس « النظر والتفكر سبيل العلم والإيمان » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "لماذا تفقد الرغبة في الدراسة 🤔 30 دقيقة في علم النفس ستغيّر فهمك للكسل والتسويف",
      "titleAr": "لماذا تفقد الرغبة في الدراسة 🤔 30 دقيقة في علم النفس ستغيّر فهمك للكسل والتسويف",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "VmQwEUiSb1c",
      "lang": "ar",
      "duration": "31:58",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « النظر والتفكر سبيل العلم والإيمان » avec une explication claire et des exemples.",
        "ar": "فهم درس « النظر والتفكر سبيل العلم والإيمان » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-2bac-aqida-quran": [
    {
      "title": "القرآن الكريم منهج حياة",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "1GqsQObAFYs",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: القرآن الكريم منهج حياة. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: القرآن الكريم منهج حياة. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "القرآن الكريم منهج حياة"
    },
    {
      "title": "صناعة الوعي المسلم وتجاوز تحديات العصر | رحلة في أسرار القرآن",
      "titleAr": "صناعة الوعي المسلم وتجاوز تحديات العصر | رحلة في أسرار القرآن",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "WtjU-TkRi5g",
      "lang": "ar",
      "duration": "1:27:23",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « القرآن الكريم منهج حياة » avec une explication claire et des exemples.",
        "ar": "فهم درس « القرآن الكريم منهج حياة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "لا تَعِش حياة اختارها لك الآخرون | كيف تستقل بقرارك 📶",
      "titleAr": "لا تَعِش حياة اختارها لك الآخرون | كيف تستقل بقرارك 📶",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "-AvJkzfCclY",
      "lang": "ar",
      "duration": "9:53",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « القرآن الكريم منهج حياة » avec une explication claire et des exemples.",
        "ar": "فهم درس « القرآن الكريم منهج حياة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-2bac-istijaba-ijtihad": [
    {
      "title": "مدخل الاستجابة: الاجتهاد والتجديد",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "WLtRqYjN9l4",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الاجتهاد والتجديد. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الاجتهاد والتجديد. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل الاستجابة: الاجتهاد والتجديد"
    },
    {
      "title": "معايير علمية النظريات | النظرية والتجربة | مجزوءة المعرفة | الفلسفة الثانية باك | أجي تنجح 👨🏻‍🎓💉",
      "titleAr": "معايير علمية النظريات | النظرية والتجربة | مجزوءة المعرفة | الفلسفة الثانية باك | أجي تنجح 👨🏻‍🎓💉",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "weFRawWtlS8",
      "lang": "ar",
      "duration": "13:47",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الاجتهاد والتجديد » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاجتهاد والتجديد » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "العقلانية العلمية | النظرية والتجربة | مجزوءة المعرفة| الفلسفة الثانية باك | أجي تنجح 👨🏻‍🎓🧠",
      "titleAr": "العقلانية العلمية | النظرية والتجربة | مجزوءة المعرفة| الفلسفة الثانية باك | أجي تنجح 👨🏻‍🎓🧠",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "mPodCydrtiA",
      "lang": "ar",
      "duration": "11:14",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الاجتهاد والتجديد » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاجتهاد والتجديد » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-2bac-istijaba-nass": [
    {
      "title": "ضوابط فهم النص الشرعي: القرآن والسنة",
      "channel": "الكتاب والثقافة الإنسانية",
      "youtubeId": "zlcPVTaBox8",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: ضوابط فهم النص الشرعي. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: ضوابط فهم النص الشرعي. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "ضوابط فهم النص الشرعي: القرآن والسنة"
    },
    {
      "title": "الرياء والنصيحة.. كيف تحقق الإخلاص وتكون ناصحًا ناجحًا 🤩",
      "titleAr": "الرياء والنصيحة.. كيف تحقق الإخلاص وتكون ناصحًا ناجحًا 🤩",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "BMGr-L_gxlU",
      "lang": "ar",
      "duration": "10:13",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « ضوابط فهم النص الشرعي » avec une explication claire et des exemples.",
        "ar": "فهم درس « ضوابط فهم النص الشرعي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "منهجية كتابة نص فلسفي 🔥 النص والسؤال والقولة في فيديو واحد | الثانية بكالوريا | أجي تنجح 👨🏻‍🎓✔",
      "titleAr": "منهجية كتابة نص فلسفي 🔥 النص والسؤال والقولة في فيديو واحد | الثانية بكالوريا | أجي تنجح 👨🏻‍🎓✔",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "XojZXTIctPE",
      "lang": "ar",
      "duration": "51:08",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « ضوابط فهم النص الشرعي » avec une explication claire et des exemples.",
        "ar": "فهم درس « ضوابط فهم النص الشرعي » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "islamique-2bac-hikma-rahma": [
    {
      "title": "مدخل الحكمة: الرحمة والرفق",
      "channel": "الأستاذ أحمد نادي",
      "youtubeId": "t8tUlk1FQl4",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: التصوف : الرحمة والرفق. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: التصوف : الرحمة والرفق. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مدخل الحكمة: الرحمة والرفق"
    },
    {
      "title": "قصة وفاة جدتي رحمها الله | الحدث الذي غيّر حياتي للأبد 🍁",
      "titleAr": "قصة وفاة جدتي رحمها الله | الحدث الذي غيّر حياتي للأبد 🍁",
      "channel": "Prof Souhaib Moullah",
      "youtubeId": "hpZOHCayx9o",
      "lang": "ar",
      "duration": "8:25",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التصوف : الرحمة والرفق » avec une explication claire et des exemples.",
        "ar": "فهم درس « التصوف : الرحمة والرفق » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "sm-structures-algebriques": [
    {
      "title": "Structures algébriques — Groupes, anneaux et corps",
      "channel": "Math & Phys",
      "youtubeId": "xSYuuxsBf4c",
      "lang": "fr",
      "duration": "42:13",
      "takeaway": {
        "fr": "À retenir : Lois de composition, groupe, sous-groupe, anneau, corps et exemples concrets.",
        "ar": "ملخص الدرس بالعربية: قوانين التركيب والزمرة والزمرة الجزئية والحلقة والحقل مع أمثلة."
      },
      "timestamps": [
        {
          "time": "0:00",
          "label": {
            "fr": "Introduction",
            "ar": "مقدمة"
          }
        },
        {
          "time": "13:55",
          "label": {
            "fr": "Point clé",
            "ar": "الفكرة الأساسية"
          }
        },
        {
          "time": "27:50",
          "label": {
            "fr": "Exemple et méthode",
            "ar": "مثال ومنهجية"
          }
        }
      ],
      "titleAr": "Structures algébriques — Groupes, anneaux et corps"
    },
    {
      "title": "لايف 50 : الأعداد العقدية الشكل الجبري  Forme algébrique Nombres complexes",
      "titleAr": "لايف 50 : الأعداد العقدية الشكل الجبري  Forme algébrique Nombres complexes",
      "channel": "Mustapha Aderdour",
      "youtubeId": "0xO5H3j9MN8",
      "lang": "ar",
      "duration": "48:00",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Structures algébriques : groupes, anneaux, corps » avec une explication claire et des exemples.",
        "ar": "فهم درس « البنى الجبرية: الزمر والحلقات والحقول » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Les nombres complexes 3# : Forme algébrique partie 2",
      "titleAr": "Les nombres complexes 3# : Forme algébrique partie 2",
      "channel": "Mustapha Aderdour",
      "youtubeId": "YFW3Vmz-ry4",
      "lang": "fr",
      "duration": "13:42",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Structures algébriques : groupes, anneaux, corps » avec une explication claire et des exemples.",
        "ar": "فهم درس « البنى الجبرية: الزمر والحلقات والحقول » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "sm-espaces-vectoriels": [
    {
      "title": "Espaces vectoriels — Cours",
      "channel": "Math & Phys",
      "youtubeId": "g8sug8_fMgU",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Sous-espace, famille libre/liée, base, dimension et coordonnées.",
        "ar": "ملخص الدرس بالعربية: فضاء جزئي، عائلة حرة ومقيدة، أساس وبعد وإحداثيات."
      },
      "titleAr": "Espaces vectoriels — Cours"
    },
    {
      "title": "Live 104 : Bac2026 I Géométrie dans l'espace إستعد للإستدراكية",
      "titleAr": "Live 104 : Bac2026 I Géométrie dans l'espace إستعد للإستدراكية",
      "channel": "Mustapha Aderdour",
      "youtubeId": "bfWm-L7PEwo",
      "lang": "ar",
      "duration": "55:02",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Espaces vectoriels » avec une explication claire et des exemples.",
        "ar": "فهم درس « الفضاءات المتجهة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Live 101 : Bac2026 I Géométrie dans l'espace  نفس منهجية الإمتحان الوطني",
      "titleAr": "Live 101 : Bac2026 I Géométrie dans l'espace  نفس منهجية الإمتحان الوطني",
      "channel": "Mustapha Aderdour",
      "youtubeId": "AhUqo9rgUMA",
      "lang": "ar",
      "duration": "57:44",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Espaces vectoriels » avec une explication claire et des exemples.",
        "ar": "فهم درس « الفضاءات المتجهة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "lsh-philo-ilm-ijtimai": [
    {
      "title": "إميل دوركايم — موضعة الظاهرة الإنسانية والتفسير والفهم",
      "channel": "Bac Libre Ma",
      "youtubeId": "_WgeDCO5its",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "إميل دوركايم — موضعة الظاهرة الإنسانية والتفسير والفهم"
    },
    {
      "title": "ملخص مفهوم التاريخ 🔥 | مجزوءة الوضع البشري | الفلسفة ثانية باك",
      "titleAr": "ملخص مفهوم التاريخ 🔥 | مجزوءة الوضع البشري | الفلسفة ثانية باك",
      "channel": "Mol El Falsafa",
      "youtubeId": "NQkl5mgGqcM",
      "lang": "ar",
      "duration": "33:20",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "ملخص الغير  وجود الغير ومعرفته والعلاقة معه في 9 دقائق – فلسفة الثانية باكالوريا",
      "titleAr": "ملخص الغير  وجود الغير ومعرفته والعلاقة معه في 9 دقائق – فلسفة الثانية باكالوريا",
      "channel": "Mol El Falsafa",
      "youtubeId": "yPEQn_cJEIU",
      "lang": "ar",
      "duration": "8:54",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » avec une explication claire et des exemples.",
        "ar": "فهم درس « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "pc-mole": [
    {
      "title": "Quantité de matière et mole — 1ère Bac",
      "titleAr": "كمية المادة والمول — الأولى باك",
      "channel": "1BAC CHIMIE",
      "youtubeId": "dLQaMqfnjUg",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Quantité de matière, concentration et dilution.",
        "ar": "ملخص الدرس بالعربية: كمية المادة، التركيز والتخفيف."
      }
    },
    {
      "title": "exercices : concentration et solutions électrolytiques 1 bac série 1",
      "titleAr": "exercices : concentration et solutions électrolytiques 1 bac série 1",
      "channel": "Top Physique Chimie",
      "youtubeId": "0q2uK5Bv360",
      "lang": "fr",
      "duration": "16:15",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « La mole et les concentrations » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « المول والتراكيز » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "concentration et solutions électrolytiques 1 bac partie 2",
      "titleAr": "concentration et solutions électrolytiques 1 bac partie 2",
      "channel": "Top Physique Chimie",
      "youtubeId": "NTikqiZEXJY",
      "lang": "fr",
      "duration": "23:03",
      "level": "1bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « La mole et les concentrations » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « المول والتراكيز » مع الحل خطوة بخطوة."
      }
    }
  ],
  "histgeo-1bac-decolonisation": [
    {
      "title": "درس انهيار الإمبراطورية العثمانية والتدخل الاستعماري في المشرق العربي | ملخص شامل",
      "titleAr": "درس انهيار الإمبراطورية العثمانية والتدخل الاستعماري في المشرق العربي | ملخص شامل",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "frXWQiQ4O14",
      "lang": "ar",
      "duration": "6:05",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التحرر من الاستعمار » avec une explication claire et des exemples.",
        "ar": "فهم درس « التحرر من الاستعمار » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2 باك : درس  تصفية الاستعمار وبروز العالم الثالث (أسهل شرح ممكن )",
      "titleAr": "2 باك : درس  تصفية الاستعمار وبروز العالم الثالث (أسهل شرح ممكن )",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "DNF90JJ3e3Y",
      "lang": "ar",
      "duration": "10:02",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التحرر من الاستعمار » avec une explication claire et des exemples.",
        "ar": "فهم درس « التحرر من الاستعمار » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "2 : درس سقوط الامبرطورية العثمانية وتوغل الاستعمار بالمشرق العربي",
      "titleAr": "2 : درس سقوط الامبرطورية العثمانية وتوغل الاستعمار بالمشرق العربي",
      "channel": "Prof Adil Mouquiti",
      "youtubeId": "LAhIs58GO6k",
      "lang": "ar",
      "duration": "10:02",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « التحرر من الاستعمار » avec une explication claire et des exemples.",
        "ar": "فهم درس « التحرر من الاستعمار » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "pc-cc-organique": [
    {
      "title": "La chimie organique — Cours complet + applications",
      "channel": "Prof Mouhibi",
      "youtubeId": "Aob3B8l7SJI",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Formules brutes et développées, combustion, isomères et alcools.",
        "ar": "ملخص الدرس بالعربية: الصيغ المجملة والمطورة، الاحتراق، المتماكبات والكحولات."
      },
      "titleAr": "La chimie organique — Cours complet + applications"
    },
    {
      "title": "réaction de quelques matériaux avec l'air partie 2 combustions des matériaux organiques 3AC",
      "titleAr": "réaction de quelques matériaux avec l'air partie 2 combustions des matériaux organiques 3AC",
      "channel": "Top Physique Chimie",
      "youtubeId": "aXDpqZZHWYg",
      "lang": "fr",
      "duration": "13:00",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Chimie organique : alcanes, alcènes, alcools » avec une explication claire et des exemples.",
        "ar": "فهم درس « الكيمياء العضوية: ألكانات، ألكينات وكحولات » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "svt-cc-geologie-externe": [
    {
      "title": "La carte paléogéographique — Cours complet",
      "channel": "Ouissamsvt",
      "youtubeId": "7_fx_VJ8RIE",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Carte paléogéographique, principes stratigraphiques, reconstitution de l'histoire d'une région sédimentaire.",
        "ar": "ملخص الدرس بالعربية: البطاقة الجغرافية القديمة، مبادئ علم الطبقات، إعادة بناء تاريخ منطقة رسوبية."
      },
      "titleAr": "La carte paléogéographique — Cours complet"
    },
    {
      "title": "phénomene subduction ظاهرة الطمر",
      "titleAr": "phénomene subduction ظاهرة الطمر",
      "channel": "Prof El Boukhari",
      "youtubeId": "pEJFwRvAesU",
      "lang": "ar",
      "duration": "30:16",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Phénomènes géologiques externes : paléogéographie et stratigraphie » avec une explication claire et des exemples.",
        "ar": "فهم درس « الظواهر الجيولوجية الخارجية: الجغرافيا القديمة وعلم الطبقات » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": " Géologie : Tectonique des plaques تكتونية الصفائح  الجزء 1",
      "titleAr": " Géologie : Tectonique des plaques تكتونية الصفائح  الجزء 1",
      "channel": "Prof El Boukhari",
      "youtubeId": "Ie4oGrrNvGo",
      "lang": "ar",
      "duration": "27:41",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Phénomènes géologiques externes : paléogéographie et stratigraphie » avec une explication claire et des exemples.",
        "ar": "فهم درس « الظواهر الجيولوجية الخارجية: الجغرافيا القديمة وعلم الطبقات » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "svt-cc-matiere-organique": [
    {
      "title": "Production de la matière organique — Unité 2",
      "channel": "Pr AYYOUB LAMSAF",
      "youtubeId": "huUAB7-tRoc",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Échanges plante-sol, absorption de l'eau, photosynthèse et bilan énergétique.",
        "ar": "ملخص الدرس بالعربية: تبادلات النبات والتربة، امتصاص الماء، التركيب الضوئي والحصيلة الطاقية."
      },
      "titleAr": "Production de la matière organique — Unité 2"
    },
    {
      "title": "Pollution : les matières Radioactive et l'energie Nucléaire ",
      "titleAr": "Pollution : les matières Radioactive et l'energie Nucléaire ",
      "channel": "Prof El Boukhari",
      "youtubeId": "pn7w1G84pEQ",
      "lang": "fr",
      "duration": "15:26",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Production de la matière organique et flux d'énergie » avec une explication claire et des exemples.",
        "ar": "فهم درس « إنتاج المادة العضوية وتدفق الطاقة » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Pollution :Les énergies renouvelables ",
      "titleAr": "Pollution :Les énergies renouvelables ",
      "channel": "Prof El Boukhari",
      "youtubeId": "2TnUvMm4WEY",
      "lang": "fr",
      "duration": "19:51",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Production de la matière organique et flux d'énergie » avec une explication claire et des exemples.",
        "ar": "فهم درس « إنتاج المادة العضوية وتدفق الطاقة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "si-analyse-fonctionnelle": [
    {
      "title": "Analyse fonctionnelle 2BAC SM-B : FAST et SADT",
      "titleAr": "التحليل الوظيفي الثانية باك علوم رياضية: FAST و SADT",
      "channel": "math-aero",
      "youtubeId": "9_FmkF5sYFs",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Bête à cornes, diagramme FAST, fonctions de service et cahier des charges (SM-B).",
        "ar": "ملخص الدرس بالعربية: تحليل وظيفي وبنية وظيفية ونظامة وظيفية ودفتر التحملات."
      }
    },
    {
      "title": "Analyse Fonctionnelle : Introduction",
      "titleAr": "Analyse Fonctionnelle : Introduction",
      "channel": "Sciences de l'Ingénieur",
      "youtubeId": "MEW57lLy_pg",
      "lang": "fr",
      "duration": "8:19",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « SI — Analyse fonctionnelle » avec une explication claire et des exemples.",
        "ar": "فهم درس « علوم المهندس: التحليل الوظيفي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Analyse fonctionnelle cours sciences de l'ingénieur SM-B (partie 1)",
      "titleAr": "Analyse fonctionnelle cours sciences de l'ingénieur SM-B (partie 1)",
      "channel": "Sciences de l’ingénieur",
      "youtubeId": "1wD-1cp2zQM",
      "lang": "fr",
      "duration": "1:42:50",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « SI — Analyse fonctionnelle » avec une explication claire et des exemples.",
        "ar": "فهم درس « علوم المهندس: التحليل الوظيفي » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "si-chaine-energie": [
    {
      "title": "Fonction alimenter — Chaîne d'énergie SM-B",
      "channel": "Sciences de l'ingénieur",
      "youtubeId": "qN-nC9kndPg",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Alimenter, distribuer, convertir, transmettre, agir : bilan de puissance (SM-B).",
        "ar": "ملخص الدرس بالعربية: تغذية وتوزيع وتحويل ونقل طاقة وفعل وحصيلة قدرة."
      },
      "titleAr": "Fonction alimenter — Chaîne d'énergie SM-B"
    },
    {
      "title": "Chaîne Energie | Alimenter : Cours et Exercices d'application",
      "titleAr": "Chaîne Energie | Alimenter : Cours et Exercices d'application",
      "channel": "Sciences de l'Ingénieur",
      "youtubeId": "DIAUcE2t8eE",
      "lang": "fr",
      "duration": "41:28",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « SI — Chaîne d'énergie » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « علوم المهندس: سلسلة الطاقة » مع الحل خطوة بخطوة."
      }
    },
    {
      "title": "Chaîne d'énergie | Distribuer : Cours Complet",
      "titleAr": "Chaîne d'énergie | Distribuer : Cours Complet",
      "channel": "Sciences de l'Ingénieur",
      "youtubeId": "aB_YHbV3xAs",
      "lang": "fr",
      "duration": "30:01",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « SI — Chaîne d'énergie » avec une explication claire et des exemples.",
        "ar": "فهم درس « علوم المهندس: سلسلة الطاقة » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "si-chaine-information": [
    {
      "title": "Acquérir l'information — Les capteurs",
      "channel": "Sciences de l'Ingénieur",
      "youtubeId": "CJd5V1gNT08",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Acquérir, traiter, communiquer : capteurs, automate et retour d'information (SM-B).",
        "ar": "ملخص الدرس بالعربية: اقتناء ومعالجة وإرسال وإرجاع المعلومة وحلقة مغلقة."
      },
      "titleAr": "Acquérir l'information — Les capteurs"
    },
    {
      "title": "Cours SI 2 Bac - Analyse fonctionnelle - Chaîne d'information et d'énergie - STM - STE - SMB",
      "titleAr": "Cours SI 2 Bac - Analyse fonctionnelle - Chaîne d'information et d'énergie - STM - STE - SMB",
      "channel": "عطيه اللاصق",
      "youtubeId": "xKiOWO5B4Sk",
      "lang": "fr",
      "duration": "43:36",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « SI — Chaîne d'information » avec une explication claire et des exemples.",
        "ar": "فهم درس « علوم المهندس: سلسلة الإخبار » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "eco-agregats-comptabilite-nationale": [
    {
      "title": "Les agrégats de la comptabilité nationale",
      "channel": "Ecobac",
      "youtubeId": "7S0oiTbcyWU",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : PIB, PNB, revenu national, valeur ajoutée : mesurer la richesse produite au Maroc.",
        "ar": "ملخص الدرس بالعربية: الناتج الداخلي الخام والدخل الوطني والقيمة المضافة."
      },
      "titleAr": "Les agrégats de la comptabilité nationale"
    },
    {
      "title": "LES AGRÉGATS (Comptabilité Nationale) — COURS COMPLET BAC 2026 | Formules, Lectures, Examens Nationaux",
      "titleAr": "LES AGRÉGATS (Comptabilité Nationale) — COURS COMPLET BAC 2026 | Formules, Lectures, Examens Nationaux",
      "channel": "Hamdis | 16+ Bac Éco",
      "youtubeId": "2OVUpU8Ml_k",
      "lang": "fr",
      "duration": "2:23:24",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Agrégats de la comptabilité nationale » avec une explication claire et des exemples.",
        "ar": "فهم درس « مجاميع المحاسبة الوطنية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "eco-regulation-marche": [
    {
      "title": "Le marché — Cours (Partie 1)",
      "channel": "AlloSchool Maroc",
      "youtubeId": "0iLKbL0l75U",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Offre, demande, équilibre, élasticités et défaillances du marché.",
        "ar": "ملخص الدرس بالعربية: العرض والطلب والتوازن والمرونة وإخفاقات السوق."
      },
      "titleAr": "Le marché — Cours (Partie 1)"
    },
    {
      "title": "La régulation par le marché + Correction de l'examen national 2025 session normale + Application",
      "titleAr": "La régulation par le marché + Correction de l'examen national 2025 session normale + Application",
      "channel": "Ecobac",
      "youtubeId": "JsnE9SuDfHk",
      "lang": "fr",
      "duration": "20:36",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Régulation par le marché » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الضبط عبر السوق » مع الحل خطوة بخطوة."
      }
    }
  ],
  "eco-monnaie-politique-monetaire": [
    {
      "title": "Économie générale 2BAC : les politiques économiques budgétaire et monétaire",
      "titleAr": "الاقتصاد العام الثانية باك: السياستان الاقتصادية والنقدية",
      "channel": "Prof Youssef",
      "youtubeId": "vRIE-evFT_M",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Fonctions de la monnaie, masse monétaire et instruments de Bank Al-Maghrib.",
        "ar": "ملخص الدرس بالعربية: وظائف النقود والكتلة النقدية وأدوات بنك المغرب."
      }
    },
    {
      "title": "Economie générale 2BAC : La politique monétaire شرح بسيط",
      "titleAr": "Economie générale 2BAC : La politique monétaire شرح بسيط",
      "channel": "Prof Youssef",
      "youtubeId": "-qPizfXbWZk",
      "lang": "fr",
      "duration": "9:14",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Monnaie et politique monétaire » avec une explication claire et des exemples.",
        "ar": "فهم درس « النقود والسياسة النقدية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "eco-politique-budgetaire": [
    {
      "title": "Politique budgétaire (Partie 1)",
      "channel": "Café éco",
      "youtubeId": "o1D18off3Cg",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Solde budgétaire, déficit, dette publique et effets de la relance.",
        "ar": "ملخص الدرس بالعربية: التوازن الميزاناتي والعجز والدين العمومي وآثار الإنعاش."
      },
      "titleAr": "Politique budgétaire (Partie 1)"
    },
    {
      "title": "La Politique Budgétaire : Cours Complet (2 BAC Économie) | Révision National 2026",
      "titleAr": "La Politique Budgétaire : Cours Complet (2 BAC Économie) | Révision National 2026",
      "channel": "Ecobac",
      "youtubeId": "I9MC6m60uu8",
      "lang": "fr",
      "duration": "1:02:45",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Politique budgétaire » avec une explication claire et des exemples.",
        "ar": "فهم درس « السياسة الميزانية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "eco-commerce-exterieur-developpement": [
    {
      "title": "Les échanges extérieurs : mesures et analyse 2BAC",
      "titleAr": "التبادل الخارجي: القياس والتحليل الثانية باك",
      "channel": "Plaisir de l'économie",
      "youtubeId": "PHvk0K9oQQY",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Balance commerciale, taux de couverture, compétitivité et stratégies de développement.",
        "ar": "ملخص الدرس بالعربية: الميزان التجاري ونسبة التغطية والتنافسية واستراتيجيات التنمية."
      }
    },
    {
      "title": "Commerce extérieur — 2BAC Economie générale : Les échanges extérieures (part 1)",
      "titleAr": "Commerce extérieur — 2BAC Economie générale : Les échanges extérieures (part 1)",
      "channel": "Prof Youssef",
      "youtubeId": "fPXjnf3F7A0",
      "lang": "fr",
      "duration": "11:21",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Commerce extérieur et développement » avec une explication claire et des exemples.",
        "ar": "فهم درس « التجارة الخارجية والتنمية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "gestion-amortissements-provisions": [
    {
      "title": "Comptabilité bac Maroc — Cours complet",
      "channel": "Hamdis",
      "youtubeId": "Cz81Y2R72hM",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Plan d'amortissement linéaire et dégressif, provisions pour risques et charges.",
        "ar": "ملخص الدرس بالعربية: جدول الإهتلاك الخطي والمتناقص ومؤونات المخاطر والأعباء."
      },
      "titleAr": "Comptabilité bac Maroc — Cours complet"
    },
    {
      "title": "Les amortissements : Cours complet",
      "titleAr": "Les amortissements : Cours complet",
      "channel": "Pr. Nabil TAROUS",
      "youtubeId": "F8evDn8icyw",
      "lang": "fr",
      "duration": "56:53",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Amortissements et provisions » avec une explication claire et des exemples.",
        "ar": "فهم درس « الإهتلاكات والمؤونات » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Comprendre les Amortissements : 9 Exercices pour S'améliorer",
      "titleAr": "Comprendre les Amortissements : 9 Exercices pour S'améliorer",
      "channel": "Pr. Nabil TAROUS",
      "youtubeId": "mqr_AuVAi0Q",
      "lang": "fr",
      "duration": "2:41:34",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Amortissements et provisions » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « الإهتلاكات والمؤونات » مع الحل خطوة بخطوة."
      }
    }
  ],
  "gestion-regularisation-analyse-financiere": [
    {
      "title": "Comptabilité bac Maroc — Cours complet",
      "channel": "Hamdis",
      "youtubeId": "Cz81Y2R72hM",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Charges et produits constatés d'avance, à payer/recevoir, puis ratios de structure et de rentabilité.",
        "ar": "ملخص الدرس بالعربية: أعباء ومنتوجات مسجلة مسبقا ومستحقة ثم نسب البنية والمردودية."
      },
      "titleAr": "Comptabilité bac Maroc — Cours complet"
    },
    {
      "title": "Régularisation des Charges et des Produits : Travaux d’inventaire",
      "titleAr": "Régularisation des Charges et des Produits : Travaux d’inventaire",
      "channel": "Amine Li taalim",
      "youtubeId": "PVHMnU_u6VE",
      "lang": "fr",
      "duration": "26:52",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Régularisation des charges et produits · Analyse financière » avec une explication claire et des exemples.",
        "ar": "فهم درس « تسوية الأعباء والمنتوجات والتحليل المالي » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "Régularisation des Charges et Produits – Cours et correction d'Examen National Comptabilité Bac Maroc",
      "titleAr": "Régularisation des Charges et Produits – Cours et correction d'Examen National Comptabilité Bac Maroc",
      "channel": "Hamdis | 16+ Bac Éco",
      "youtubeId": "l7PiLxrcisE",
      "lang": "fr",
      "duration": "28:33",
      "level": "2bac",
      "focus": "Exercices corrigés",
      "focusAr": "تمارين وحلول",
      "takeaway": {
        "fr": "S'entraîner sur « Régularisation des charges et produits · Analyse financière » avec un corrigé expliqué pas à pas.",
        "ar": "تمارين محلولة حول « تسوية الأعباء والمنتوجات والتحليل المالي » مع الحل خطوة بخطوة."
      }
    }
  ],
  "eoae-strategie-ressources-humaines": [
    {
      "title": "Grh ( La gestion des ressources humaines ): الدارجة   partie 1",
      "channel": "Amina Learning",
      "youtubeId": "_GGhFVc4_dc",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Diagnostic SWOT, stratégies de croissance et gestion des ressources humaines.",
        "ar": "ملخص الدرس بالعربية: التشخيص الاستراتيجي وخيارات النمو وتدبير الموارد البشرية."
      },
      "titleAr": "Grh ( La gestion des ressources humaines ): الدارجة   partie 1"
    },
    {
      "title": "Résumé #Stratégie et Croissance en 30 min chrono",
      "titleAr": "Résumé #Stratégie et Croissance en 30 min chrono",
      "channel": "Orga Facile",
      "youtubeId": "sdjitIY7S-0",
      "lang": "fr",
      "duration": "29:24",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « EOAE — Stratégie, croissance et GRH » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاقتصاد والتنظيم الإداري للمقاولات: الاستراتيجية وتدبير الموارد البشرية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "(E.O.A.E) 2eme année bac : La croissance de l'entreprise (Darija)",
      "titleAr": "(E.O.A.E) 2eme année bac : La croissance de l'entreprise (Darija)",
      "channel": "eco bac with Amal Mouhni",
      "youtubeId": "a7atm2EUyOE",
      "lang": "fr",
      "duration": "7:40",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « EOAE — Stratégie, croissance et GRH » avec une explication claire et des exemples.",
        "ar": "فهم درس « الاقتصاد والتنظيم الإداري للمقاولات: الاستراتيجية وتدبير الموارد البشرية » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "gestion-1bac-comptabilite": [
    {
      "title": "Comptabilité 1BAC : le bilan — Séance 1",
      "channel": "AlloSchool Maroc",
      "youtubeId": "QALut_PmEUY",
      "lang": "fr",
      "takeaway": {
        "fr": "À retenir : Actif/passif, emplois/ressources, produits/charges et résultat.",
        "ar": "ملخص الدرس بالعربية: الأصول والخصوم، الاستخدامات والموارد، المداخيل والأعباء والنتيجة."
      },
      "titleAr": "Comptabilité 1BAC : le bilan — Séance 1"
    },
    {
      "title": "Comptabilité générale S1 (séance 2.1) : LE BILAN",
      "titleAr": "Comptabilité générale S1 (séance 2.1) : LE BILAN",
      "channel": "MAZI EL",
      "youtubeId": "XwK_EbDQj0g",
      "lang": "fr",
      "duration": "12:28",
      "level": "1bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « Comptabilité : bilan et compte de résultat » avec une explication claire et des exemples.",
        "ar": "فهم درس « المحاسبة: الميزانية وجدول النتائج » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "traduction-math-pc-svt": [
    {
      "title": "مصطلحات علمية خاصة بمادة الفيزياء لمادة الترجمة",
      "channel": "Math et Info",
      "youtubeId": "XW1ZzC7pq7c",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة). ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة). ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "مصطلحات علمية خاصة بمادة الفيزياء لمادة الترجمة"
    },
    {
      "title": "فيديو 1 : المصطلحات الخاصة بمادة الترجمة (باك حر)",
      "titleAr": "فيديو 1 : المصطلحات الخاصة بمادة الترجمة (باك حر)",
      "channel": "Math et Info",
      "youtubeId": "S6ex56zRMUk",
      "lang": "ar",
      "duration": "9:36",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) » avec une explication claire et des exemples.",
        "ar": "فهم درس « المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "مصطلحات علمية خاصة بمادة علوم الحياة والأرض مادة الترجمة باك حر الجزء الثاني",
      "titleAr": "مصطلحات علمية خاصة بمادة علوم الحياة والأرض مادة الترجمة باك حر الجزء الثاني",
      "channel": "Math et Info",
      "youtubeId": "4CCVqZEszxQ",
      "lang": "ar",
      "duration": "34:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) » avec une explication claire et des exemples.",
        "ar": "فهم درس « المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "traduction-lesson-2": [
    {
      "title": "الترجمة: ترجمة أدوات الربط المنطقية",
      "channel": "Edu BAC",
      "youtubeId": "j4F6NjWP0vk",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: بنية الجملة العلمية وأدوات الربط. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: بنية الجملة العلمية وأدوات الربط. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "الترجمة: ترجمة أدوات الربط المنطقية"
    },
    {
      "title": "الترجمة باك حر",
      "titleAr": "الترجمة باك حر",
      "channel": "Math et Info",
      "youtubeId": "5hWA5mjiq6k",
      "lang": "ar",
      "duration": "9:34",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « بنية الجملة العلمية وأدوات الربط » avec une explication claire et des exemples.",
        "ar": "فهم درس « بنية الجملة العلمية وأدوات الربط » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "ترجمة نص مادة الترجمة باك حر",
      "titleAr": "ترجمة نص مادة الترجمة باك حر",
      "channel": "Math et Info",
      "youtubeId": "ni1TmEb-nTI",
      "lang": "ar",
      "duration": "20:11",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « بنية الجملة العلمية وأدوات الربط » avec une explication claire et des exemples.",
        "ar": "فهم درس « بنية الجملة العلمية وأدوات الربط » من خلال شرح واضح وأمثلة."
      }
    }
  ],
  "traduction-lesson-3": [
    {
      "title": "كيفية التعامل مع امتحان مادة الترجمة لباك حر",
      "channel": "S.R.I.M.Y SCHOOL",
      "youtubeId": "VogBqcLQtOs",
      "lang": "ar",
      "takeaway": {
        "fr": "أهم أفكار الدرس: ترجمة نصوص علمية تطبيقية. ركّز على الأمثلة والتمارين في الفيديو.",
        "ar": "أهم أفكار الدرس: ترجمة نصوص علمية تطبيقية. ركّز على الأمثلة والتمارين في الفيديو."
      },
      "titleAr": "كيفية التعامل مع امتحان مادة الترجمة لباك حر"
    },
    {
      "title": "ترجمة نص مادة الترجمة باك حر الجزء الثالث",
      "titleAr": "ترجمة نص مادة الترجمة باك حر الجزء الثالث",
      "channel": "Math et Info",
      "youtubeId": "bXnWxAObw20",
      "lang": "ar",
      "duration": "15:39",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « ترجمة نصوص علمية تطبيقية » avec une explication claire et des exemples.",
        "ar": "فهم درس « ترجمة نصوص علمية تطبيقية » من خلال شرح واضح وأمثلة."
      }
    },
    {
      "title": "باك حر 2023 : الترجمة الجزء 1",
      "titleAr": "باك حر 2023 : الترجمة الجزء 1",
      "channel": "Math et Info",
      "youtubeId": "pmiBK4O6kVE",
      "lang": "ar",
      "duration": "8:51",
      "level": "2bac",
      "focus": "Cours",
      "focusAr": "درس",
      "takeaway": {
        "fr": "Comprendre « ترجمة نصوص علمية تطبيقية » avec une explication claire et des exemples.",
        "ar": "فهم درس « ترجمة نصوص علمية تطبيقية » من خلال شرح واضح وأمثلة."
      }
    }
  ]
};

export const CURATED_EXERCISE_VIDEOS: ExerciseVideoItem[] = [
  {
    "id": "vid-math-limites-1",
    "lessonSlug": "math-limites",
    "youtubeId": "PFlwcQK6aJE",
    "title": "Limites et continuité . Fonction réciproque ( Résumé + exercices ). Live 3. 2Bac sciences",
    "channel": "Math Varié",
    "duration": "2:00:57",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Limites et continuité » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النهايات والاتصال » مع الحل خطوة بخطوة."
    },
    "titleAr": "Limites et continuité . Fonction réciproque ( Résumé + exercices ). Live 3. 2Bac sciences",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-limites-2",
    "lessonSlug": "math-limites",
    "youtubeId": "J7NQbZJkjIE",
    "title": "limites et continuité. Continuité en un point (Résumé + exercices). live 2. 2Bac sciences.",
    "channel": "Math Varié",
    "duration": "1:03:41",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Limites et continuité » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النهايات والاتصال » مع الحل خطوة بخطوة."
    },
    "titleAr": "limites et continuité. Continuité en un point (Résumé + exercices). live 2. 2Bac sciences.",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-limites-3",
    "lessonSlug": "math-limites",
    "youtubeId": "pm1HAj68aFI",
    "title": "تصحيح نموذج فرض محروس |  Live 24 : Limites et continuité |  Exercice copmlet",
    "channel": "Mustapha Aderdour",
    "duration": "1:31:23",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Limites et continuité » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النهايات والاتصال » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح نموذج فرض محروس |  Live 24 : Limites et continuité |  Exercice copmlet",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-limites-4",
    "lessonSlug": "math-limites",
    "youtubeId": "IJLorwoLlJE",
    "title": "حصة مباشرة رقم 1 : الاشتغال على تمارين النهايات Les limites",
    "channel": "Mustapha Aderdour",
    "duration": "1:09:57",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Limites et continuité » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النهايات والاتصال » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة رقم 1 : الاشتغال على تمارين النهايات Les limites",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-derivation-1",
    "lessonSlug": "math-derivation",
    "youtubeId": "EScxaYIn8Vk",
    "title": "Live 37 : Etude de fonctions | Exercice complet I Traçage de Cf et Cf-1",
    "channel": "Mustapha Aderdour",
    "duration": "1:12:38",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dérivation et étude des fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الاشتقاق ودراسة الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "Live 37 : Etude de fonctions | Exercice complet I Traçage de Cf et Cf-1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-derivation-2",
    "lessonSlug": "math-derivation",
    "youtubeId": "pYw2WR511wc",
    "title": "Correction || Examen national 2020 || Etude de fonctions",
    "channel": "Mustapha Aderdour",
    "duration": "59:30",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dérivation et étude des fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الاشتقاق ودراسة الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2020 || Etude de fonctions",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-derivation-3",
    "lessonSlug": "math-derivation",
    "youtubeId": "671TwzHgq6s",
    "title": "حصة مباشرة استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "channel": "Mustapha Aderdour",
    "duration": "1:36:30",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dérivation et étude des fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الاشتقاق ودراسة الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-derivation-4",
    "lessonSlug": "math-derivation",
    "youtubeId": "223B40KfvqA",
    "title": "حصة مباشرة 2 استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "channel": "Mustapha Aderdour",
    "duration": "1:44:01",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dérivation et étude des fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الاشتقاق ودراسة الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة 2 استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-suites-1",
    "lessonSlug": "math-suites",
    "youtubeId": "a9NkDaXNGYM",
    "title": "Correction || Examen national 2020 || Les suites numériques",
    "channel": "Mustapha Aderdour",
    "duration": "27:08",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Suites numériques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المتتاليات العددية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2020 || Les suites numériques",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-suites-2",
    "lessonSlug": "math-suites",
    "youtubeId": "rfaIwsYlTo4",
    "title": "Correction || Examen national 2026 || Les suites numériques",
    "channel": "Mustapha Aderdour",
    "duration": "21:06",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Suites numériques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المتتاليات العددية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2026 || Les suites numériques",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-suites-3",
    "lessonSlug": "math-suites",
    "youtubeId": "jvAwK463Lgk",
    "title": "لايف: تصحيح تمرين مهم في المتتاليات العددية  Suites numériques",
    "channel": "Mustapha Aderdour",
    "duration": "1:29:25",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Suites numériques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المتتاليات العددية » مع الحل خطوة بخطوة."
    },
    "titleAr": "لايف: تصحيح تمرين مهم في المتتاليات العددية  Suites numériques",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-suites-4",
    "lessonSlug": "math-suites",
    "youtubeId": "pLGhLg27vrM",
    "title": "لايف : شرح مفصل لتمرين المتتاليات العددية  Suites numériques",
    "channel": "Mustapha Aderdour",
    "duration": "1:16:01",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Suites numériques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المتتاليات العددية » مع الحل خطوة بخطوة."
    },
    "titleAr": "لايف : شرح مفصل لتمرين المتتاليات العددية  Suites numériques",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-fonctions-logarithmiques-1",
    "lessonSlug": "math-fonctions-logarithmiques",
    "youtubeId": "pYw2WR511wc",
    "title": "Correction || Examen national 2020 || Etude de fonctions",
    "channel": "Mustapha Aderdour",
    "duration": "59:30",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Fonctions logarithmiques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الدوال اللوغاريتمية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2020 || Etude de fonctions",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-fonctions-logarithmiques-2",
    "lessonSlug": "math-fonctions-logarithmiques",
    "youtubeId": "g5cUF5uPwJA",
    "title": "Etude des fonctions. problème 2. examen national Normal 2021. 2 Bac sciences",
    "channel": "Math Varié",
    "duration": "1:10:47",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Fonctions logarithmiques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الدوال اللوغاريتمية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Etude des fonctions. problème 2. examen national Normal 2021. 2 Bac sciences",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-fonctions-logarithmiques-3",
    "lessonSlug": "math-fonctions-logarithmiques",
    "youtubeId": "t4SLdQ2sjfE",
    "title": "لايف 47 : الدوال اللوغاريتمية -تمرين 2023 مع المنحنى  Fonctions logarithmes",
    "channel": "Mustapha Aderdour",
    "duration": "1:27:18",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Fonctions logarithmiques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الدوال اللوغاريتمية » مع الحل خطوة بخطوة."
    },
    "titleAr": "لايف 47 : الدوال اللوغاريتمية -تمرين 2023 مع المنحنى  Fonctions logarithmes",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-fonctions-logarithmiques-4",
    "lessonSlug": "math-fonctions-logarithmiques",
    "youtubeId": "K1UcfA6moI0",
    "title": "حصة مباشرة في دراسة الدوال اللوغاريتمية تصحيح وطني 2014",
    "channel": "Mustapha Aderdour",
    "duration": "1:05:58",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Fonctions logarithmiques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الدوال اللوغاريتمية » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة في دراسة الدوال اللوغاريتمية تصحيح وطني 2014",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-logarithme-2bac-1",
    "lessonSlug": "math-logarithme-2bac",
    "youtubeId": "mKkNXE983NA",
    "title": "Les fonctions exponentielles. séance 5. 2 Bac sciences. Examen 2021 ( équation, inéquation, T.V.I )",
    "channel": "Math Varié",
    "duration": "24:23",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Fonctions exponentielles » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الدوال الأسية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Les fonctions exponentielles. séance 5. 2 Bac sciences. Examen 2021 ( équation, inéquation, T.V.I )",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-logarithme-2bac-2",
    "lessonSlug": "math-logarithme-2bac",
    "youtubeId": "stBubaXx6D0",
    "title": "Les fonctions exponentielles. séance 7. 2 Bac sciences. Exercice 3",
    "channel": "Math Varié",
    "duration": "36:40",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Fonctions exponentielles » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الدوال الأسية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Les fonctions exponentielles. séance 7. 2 Bac sciences. Exercice 3",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-logarithme-2bac-3",
    "lessonSlug": "math-logarithme-2bac",
    "youtubeId": "ZgdYmVIHEKw",
    "title": "الدالة الأسية 11 ـــ شرح تصحيح تمرين رقم 2 في دراسة الدالة الأسية",
    "channel": "Mustapha Aderdour",
    "duration": "1:05:09",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Fonctions exponentielles » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الدوال الأسية » مع الحل خطوة بخطوة."
    },
    "titleAr": "الدالة الأسية 11 ـــ شرح تصحيح تمرين رقم 2 في دراسة الدالة الأسية",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-logarithme-2bac-4",
    "lessonSlug": "math-logarithme-2bac",
    "youtubeId": "671TwzHgq6s",
    "title": "حصة مباشرة استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "channel": "Mustapha Aderdour",
    "duration": "1:36:30",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Fonctions exponentielles » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الدوال الأسية » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-calcul-integral-1",
    "lessonSlug": "math-calcul-integral",
    "youtubeId": "150pKE7w0EE",
    "title": "Correction || Examen national 2022 || Calcul d'intégrale",
    "channel": "Mustapha Aderdour",
    "duration": "15:08",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Calcul intégral » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الحساب التكاملي » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2022 || Calcul d'intégrale",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-calcul-integral-2",
    "lessonSlug": "math-calcul-integral",
    "youtubeId": "i0-ypojNCHs",
    "title": "calcul des intégrales. séance 7. 2Bac. calcul de l'aire. correction d'examen rattrapage 2019",
    "channel": "Math Varié",
    "duration": "26:13",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Calcul intégral » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الحساب التكاملي » مع الحل خطوة بخطوة."
    },
    "titleAr": "calcul des intégrales. séance 7. 2Bac. calcul de l'aire. correction d'examen rattrapage 2019",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-calcul-integral-3",
    "lessonSlug": "math-calcul-integral",
    "youtubeId": "_EiTTubWmgs",
    "title": "لايف 67 : حساب التكامل || تمرين شامل Calcul d'intégrale || Etude de fct avec la surface",
    "channel": "Mustapha Aderdour",
    "duration": "1:13:15",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Calcul intégral » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الحساب التكاملي » مع الحل خطوة بخطوة."
    },
    "titleAr": "لايف 67 : حساب التكامل || تمرين شامل Calcul d'intégrale || Etude de fct avec la surface",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-calcul-integral-4",
    "lessonSlug": "math-calcul-integral",
    "youtubeId": "9Xu-UJelsRY",
    "title": "حصة مباشرة #78 :  ُExercice etude de  Fonction complet  | تمرين شامل تمرين نيفو طالع مع التكامل",
    "channel": "Mustapha Aderdour",
    "duration": "1:51:54",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Calcul intégral » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الحساب التكاملي » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة #78 :  ُExercice etude de  Fonction complet  | تمرين شامل تمرين نيفو طالع مع التكامل",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-equations-differentielles-2bac-1",
    "lessonSlug": "math-equations-differentielles-2bac",
    "youtubeId": "Vmuh3Pqw2hI",
    "title": "Les équations différentielles. Séance 3. 2 Bac. Série d'exercices N1",
    "channel": "Math Varié",
    "duration": "33:51",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Équations différentielles » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المعادلات التفاضلية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Les équations différentielles. Séance 3. 2 Bac. Série d'exercices N1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-equations-differentielles-2bac-2",
    "lessonSlug": "math-equations-differentielles-2bac",
    "youtubeId": "-_egyL-gxL8",
    "title": "Les équations différentielles. Séance 4. 2 Bac. Série d'exercices N2",
    "channel": "Math Varié",
    "duration": "34:43",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Équations différentielles » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المعادلات التفاضلية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Les équations différentielles. Séance 4. 2 Bac. Série d'exercices N2",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-equations-differentielles-2bac-3",
    "lessonSlug": "math-equations-differentielles-2bac",
    "youtubeId": "eBts6fbhJX4",
    "title": "الإمتحان الوطني 2022 || التمرين الرابع || التكامل و المعادلة التفاضلية",
    "channel": "Mustapha Aderdour",
    "duration": "13:53",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Équations différentielles » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المعادلات التفاضلية » مع الحل خطوة بخطوة."
    },
    "titleAr": "الإمتحان الوطني 2022 || التمرين الرابع || التكامل و المعادلة التفاضلية",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-equations-differentielles-2bac-4",
    "lessonSlug": "math-equations-differentielles-2bac",
    "youtubeId": "DwRJqorq5a8",
    "title": "استعد للإستدراكية 9 : المعادلات التفاضلية || Equations déffirentielles  || Exercice complet",
    "channel": "Mustapha Aderdour",
    "duration": "56:31",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Équations différentielles » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المعادلات التفاضلية » مع الحل خطوة بخطوة."
    },
    "titleAr": "استعد للإستدراكية 9 : المعادلات التفاضلية || Equations déffirentielles  || Exercice complet",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-complexes-1",
    "lessonSlug": "math-complexes",
    "youtubeId": "BjRYEbu24qo",
    "title": "Correction || Examen national 2025 || Nombres complexes",
    "channel": "Mustapha Aderdour",
    "duration": "33:46",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Nombres complexes » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأعداد العقدية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2025 || Nombres complexes",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-complexes-2",
    "lessonSlug": "math-complexes",
    "youtubeId": "KZIT45Th4oY",
    "title": "Correction || Examen national 2021 || Les nombres complexes",
    "channel": "Mustapha Aderdour",
    "duration": "33:44",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Nombres complexes » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأعداد العقدية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2021 || Les nombres complexes",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-complexes-3",
    "lessonSlug": "math-complexes",
    "youtubeId": "SsjL_9ZLxfw",
    "title": "Live 95 : Bac2026 II  Nombres complexes \"Exercice complet\" تصحيح تمرين رائع",
    "channel": "Mustapha Aderdour",
    "duration": "59:40",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Nombres complexes » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأعداد العقدية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Live 95 : Bac2026 II  Nombres complexes \"Exercice complet\" تصحيح تمرين رائع",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-complexes-4",
    "lessonSlug": "math-complexes",
    "youtubeId": "zjfjCkSH814",
    "title": "Live 99تتمة  : Bac2026 I Nombres complexes \"Examen blanc\" نفس منهجية الإمتحان الوطني",
    "channel": "Mustapha Aderdour",
    "duration": "37:51",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Nombres complexes » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأعداد العقدية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Live 99تتمة  : Bac2026 I Nombres complexes \"Examen blanc\" نفس منهجية الإمتحان الوطني",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-geometrie-1bac-1",
    "lessonSlug": "math-geometrie-1bac",
    "youtubeId": "pRJ9yJlfbSA",
    "title": "Correction || Examen national 2026 || Géométrie dans l'espace",
    "channel": "Mustapha Aderdour",
    "duration": "29:09",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Géométrie dans l'espace » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الهندسة الفضائية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2026 || Géométrie dans l'espace",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-geometrie-1bac-2",
    "lessonSlug": "math-geometrie-1bac",
    "youtubeId": "xDvRGSOuZTs",
    "title": "Correction || Examen national 2025 || Géométrie dans l'espace",
    "channel": "Mustapha Aderdour",
    "duration": "32:53",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Géométrie dans l'espace » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الهندسة الفضائية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2025 || Géométrie dans l'espace",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-geometrie-1bac-3",
    "lessonSlug": "math-geometrie-1bac",
    "youtubeId": "JuvoOyGyV6I",
    "title": "لايف 76 : الهندسة الفضائية || Géométrie dans l'espace  ||  تمرين شامل يحتوي على جميع الأسئلة",
    "channel": "Mustapha Aderdour",
    "duration": "1:15:23",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Géométrie dans l'espace » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الهندسة الفضائية » مع الحل خطوة بخطوة."
    },
    "titleAr": "لايف 76 : الهندسة الفضائية || Géométrie dans l'espace  ||  تمرين شامل يحتوي على جميع الأسئلة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-geometrie-1bac-4",
    "lessonSlug": "math-geometrie-1bac",
    "youtubeId": "WpNOEx9NajM",
    "title": "حصة مباشرة #77 : Géométrie dans l'espace - Exercice complet | تمرين رائع و شامل درس الهندسة الفضائية",
    "channel": "Mustapha Aderdour",
    "duration": "1:15:54",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Géométrie dans l'espace » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الهندسة الفضائية » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة #77 : Géométrie dans l'espace - Exercice complet | تمرين رائع و شامل درس الهندسة الفضائية",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-probabilites-1",
    "lessonSlug": "math-probabilites",
    "youtubeId": "pYE5pzPMU_4",
    "title": "Correction || Examen national 2025 || Probabilités",
    "channel": "Mustapha Aderdour",
    "duration": "21:00",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Calcul des probabilités » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « حساب الاحتمالات » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2025 || Probabilités",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-probabilites-2",
    "lessonSlug": "math-probabilites",
    "youtubeId": "WTwBDBjhEGw",
    "title": "les probabilités. séance 7. 2Bac sciences. la variable aléatoire (examen rattrapage 2013)",
    "channel": "Math Varié",
    "duration": "19:33",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Calcul des probabilités » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « حساب الاحتمالات » مع الحل خطوة بخطوة."
    },
    "titleAr": "les probabilités. séance 7. 2Bac sciences. la variable aléatoire (examen rattrapage 2013)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-probabilites-3",
    "lessonSlug": "math-probabilites",
    "youtubeId": "binVG9h4gQ8",
    "title": "حصة مباشرة #92 :  Les probabilités exercice complet |الإحتمالات استعد للإمتحان الوطني",
    "channel": "Mustapha Aderdour",
    "duration": "58:29",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Calcul des probabilités » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « حساب الاحتمالات » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة #92 :  Les probabilités exercice complet |الإحتمالات استعد للإمتحان الوطني",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-probabilites-4",
    "lessonSlug": "math-probabilites",
    "youtubeId": "kz4zBis-K7M",
    "title": "لايف 78 : الإحتمالات Exercice complet  || Probabilités  ||  أنواع السحب",
    "channel": "Mustapha Aderdour",
    "duration": "1:08:47",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Calcul des probabilités » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « حساب الاحتمالات » مع الحل خطوة بخطوة."
    },
    "titleAr": "لايف 78 : الإحتمالات Exercice complet  || Probabilités  ||  أنواع السحب",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-ondes-1",
    "lessonSlug": "pc-ondes",
    "youtubeId": "OlGPC3RmIN0",
    "title": "2BAC Biof | Les Ondes Lumineuses : Exercice Global , Astuces, Bonus - avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "51:21",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Ondes mécaniques et lumineuses » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الموجات الميكانيكية والضوئية » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Les Ondes Lumineuses : Exercice Global , Astuces, Bonus - avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-ondes-2",
    "lessonSlug": "pc-ondes",
    "youtubeId": "ntMtTydy0oU",
    "title": "2BAC Biof | Ondes Lumineuses - Diffraction de la lumière: Exercice + Correction, avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "17:16",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Ondes mécaniques et lumineuses » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الموجات الميكانيكية والضوئية » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Ondes Lumineuses - Diffraction de la lumière: Exercice + Correction, avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-ondes-3",
    "lessonSlug": "pc-ondes",
    "youtubeId": "1IipzI23nJ0",
    "title": "الثانية باك : سلسلة تمارين رقم 1 الموجات الميكانيكية المتوالية",
    "channel": "AdrarPhysic",
    "duration": "26:06",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Ondes mécaniques et lumineuses.",
      "ar": "تمارين محلولة بالعربية حول: الموجات الميكانيكية والضوئية."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "8:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "17:15",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-ondes-4",
    "lessonSlug": "pc-ondes",
    "youtubeId": "DnhaXPMc9Fk",
    "title": "تمارين الفيزياء 2 باك : تمارين الموجات الميكانيكية المتوالية",
    "channel": "EduC Ameg",
    "duration": "19:51",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Ondes mécaniques et lumineuses.",
      "ar": "تمارين محلولة بالعربية حول: الموجات الميكانيكية والضوئية."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-radioactivite-1",
    "lessonSlug": "pc-radioactivite",
    "youtubeId": "0FieI6XSYLg",
    "title": "2BAC Biof | Nucléaire - La décroissance radioactive : Exercice + Correction - avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "24:39",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Décroissance radioactive » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الانحلال المشع » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Nucléaire - La décroissance radioactive : Exercice + Correction - avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-radioactivite-2",
    "lessonSlug": "pc-radioactivite",
    "youtubeId": "_CIggOjEd80",
    "title": "2BAC Biof | Décroissance Radioactive : Exercice 1 + Correction - avec Prof. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "13:47",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Décroissance radioactive » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الانحلال المشع » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Décroissance Radioactive : Exercice 1 + Correction - avec Prof. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-radioactivite-3",
    "lessonSlug": "pc-radioactivite",
    "youtubeId": "1lBkcuYz0ZI",
    "title": "التناقص الاشعاعي الثانية باك علوم فيزيائية و علوم الحياة و الأرض : التمرين 1",
    "channel": "Pc@Math",
    "duration": "17:45",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Décroissance radioactive.",
      "ar": "تمارين محلولة بالعربية حول: الانحلال المشع."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "11:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-radioactivite-4",
    "lessonSlug": "pc-radioactivite",
    "youtubeId": "JR4UNcpv5yY",
    "title": "تصحيح تمارين حول التناقص الإشعاعي La décroissance radioactive 2BAC",
    "channel": "Pc Methode",
    "duration": "29:02",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Décroissance radioactive.",
      "ar": "تمارين محلولة بالعربية حول: الانحلال المشع."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "9:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "19:10",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-noyaux-energie-2bac-1",
    "lessonSlug": "pc-noyaux-energie-2bac",
    "youtubeId": "CIWtv2PFiJA",
    "title": "Exercice 01 - Noyaux, Masse et énergie ☢️Le Fluor et la médecine - 2 BAC PC / SM - Prof Mouslim",
    "channel": "Cours du Soir PC",
    "duration": "9:51",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Noyaux, masse et énergie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « النوى والكتلة والطاقة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-noyaux-energie-2bac-2",
    "lessonSlug": "pc-noyaux-energie-2bac",
    "youtubeId": "WGU3ky4IkMs",
    "title": "exercices noyau - masse - énergie 2bac série 1",
    "channel": "Top Physique Chimie",
    "duration": "23:51",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Noyaux, masse et énergie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « النوى والكتلة والطاقة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "7:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "15:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-noyaux-energie-2bac-3",
    "lessonSlug": "pc-noyaux-energie-2bac",
    "youtubeId": "C6EKtaBYZMQ",
    "title": "تمارين النواة والكتلة والطاقة | Exercice noyau, énergie et masse | 2BAC SM & SX",
    "channel": "Pc Methode",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Noyaux, masse et énergie.",
      "ar": "تمارين محلولة بالعربية حول: النوى والكتلة والطاقة."
    }
  },
  {
    "id": "vid-pc-noyaux-energie-2bac-4",
    "lessonSlug": "pc-noyaux-energie-2bac",
    "youtubeId": "3TDjNXYg9AI",
    "title": "ملخص درس النوى ، الكتلة والطاقة + تمارين من الامتحانات الوطنية",
    "channel": "PCM facile",
    "duration": "31:56",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Noyaux, masse et énergie.",
      "ar": "تمارين محلولة بالعربية حول: النوى والكتلة والطاقة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "10:30",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "21:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-dipole-rc-1",
    "lessonSlug": "pc-dipole-rc",
    "youtubeId": "A94oaKLB5u4",
    "title": "2BAC Biof | Dipôle RC en Charge + Dipôle RLC: Exercice + Correction, avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "30:57",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dipôle RC » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « ثنائي القطب RC » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Dipôle RC en Charge + Dipôle RLC: Exercice + Correction, avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-dipole-rc-2",
    "lessonSlug": "pc-dipole-rc",
    "youtubeId": "CUAU0nVWW8g",
    "title": "2BAC Biof | Dipôle RC: Exercice corrigé (charge ) - avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "31:32",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dipôle RC » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « ثنائي القطب RC » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Dipôle RC: Exercice corrigé (charge ) - avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-dipole-rc-3",
    "lessonSlug": "pc-dipole-rc",
    "youtubeId": "9ItgzF2DyN4",
    "title": "الثانية باك علوم فيزيائية | ثنائي القطب RC تمرين تطبيقي من الامتحان الوطني 2015",
    "channel": "Kezakoo",
    "duration": "14:21",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Dipôle RC.",
      "ar": "تمارين محلولة بالعربية حول: ثنائي القطب RC."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-dipole-rc-4",
    "lessonSlug": "pc-dipole-rc",
    "youtubeId": "TEEyYn_iNIE",
    "title": "التمرين 1 - ثنائي القطب RC مرحلة الشحن",
    "channel": "Zakaria TAOUSSE - زكرياء الطوس",
    "duration": "25:58",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Dipôle RC.",
      "ar": "تمارين محلولة بالعربية حول: ثنائي القطب RC."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "8:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "17:10",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-dipole-rl-1",
    "lessonSlug": "pc-dipole-rl",
    "youtubeId": "l5bvGwp32WM",
    "title": "2BAC BIOF | Électricité - Dipôle RL : Cours + Exercices + Astuces  - avec Prof. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "58:16",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dipôle RL » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « ثنائي القطب RL » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC BIOF | Électricité - Dipôle RL : Cours + Exercices + Astuces  - avec Prof. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-dipole-rl-2",
    "lessonSlug": "pc-dipole-rl",
    "youtubeId": "Ln4kiszgpTI",
    "title": "2BAC Biof | Dipôle RL: Exercice corrigé (Etablissement du courant ) - avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "22:05",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dipôle RL » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « ثنائي القطب RL » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Dipôle RL: Exercice corrigé (Etablissement du courant ) - avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-dipole-rl-3",
    "lessonSlug": "pc-dipole-rl",
    "youtubeId": "oRe2Eql8bGA",
    "title": "Exercice N°3: Dipôle RL التمرين الثالث ثنائي القطب RL",
    "channel": "Moncif Maths et PC",
    "duration": "8:00",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Dipôle RL.",
      "ar": "تمارين محلولة بالعربية حول: ثنائي القطب RL."
    },
    "titleAr": "Exercice N°3: Dipôle RL التمرين الثالث ثنائي القطب RL",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-dipole-rl-4",
    "lessonSlug": "pc-dipole-rl",
    "youtubeId": "mfQuZADOHsI",
    "title": "التمرين 1 - ثنائي القطب RL",
    "channel": "Zakaria TAOUSSE - زكرياء الطوس",
    "duration": "29:35",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Dipôle RL.",
      "ar": "تمارين محلولة بالعربية حول: ثنائي القطب RL."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "9:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "19:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-oscillations-libres-dans-un-circuit-rlc-serie-1",
    "lessonSlug": "pc-oscillations-libres-dans-un-circuit-rlc-serie",
    "youtubeId": "LNulB0Kx6_8",
    "title": "2BAC Biof | Dipôle RLC + Entretien du Circuit: Exercice + Correction, avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "38:54",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Oscillations libres d'un circuit RLC série » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التذبذبات الحرة لدارة RLC على التوالي » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Dipôle RLC + Entretien du Circuit: Exercice + Correction, avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-oscillations-libres-dans-un-circuit-rlc-serie-2",
    "lessonSlug": "pc-oscillations-libres-dans-un-circuit-rlc-serie",
    "youtubeId": "pYICcnveaLo",
    "title": "2BAC Biof - Electricité: Dipôle RLC \"Exercice 1 Corrigé\" - Prof Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "12:21",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Oscillations libres d'un circuit RLC série » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التذبذبات الحرة لدارة RLC على التوالي » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof - Electricité: Dipôle RLC \"Exercice 1 Corrigé\" - Prof Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-oscillations-libres-dans-un-circuit-rlc-serie-3",
    "lessonSlug": "pc-oscillations-libres-dans-un-circuit-rlc-serie",
    "youtubeId": "EGjxCU64yQE",
    "title": "التمرين 1 من ‘‘التذبذبات الحرة في الدارة المتوالية RLC‘‘ مع الأستاذ مرضي أيوب",
    "channel": "Prof MARDI Ayoub",
    "duration": "59:31",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Oscillations libres d'un circuit RLC série.",
      "ar": "تمارين محلولة بالعربية حول: التذبذبات الحرة لدارة RLC على التوالي."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "19:40",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "39:15",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-oscillations-libres-dans-un-circuit-rlc-serie-4",
    "lessonSlug": "pc-oscillations-libres-dans-un-circuit-rlc-serie",
    "youtubeId": "YLkL6ygOM0w",
    "title": "الحصة 17 : الاستعداد الوطني 🚨 تصحيح و طنيات الذبذبات الحرة في دارة متوالية RLC 🔥 Bac 2024",
    "channel": "Bac Maroc",
    "duration": "1:05:34",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Oscillations libres d'un circuit RLC série.",
      "ar": "تمارين محلولة بالعربية حول: التذبذبات الحرة لدارة RLC على التوالي."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "21:40",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "43:15",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-2bac-mecanique-1",
    "lessonSlug": "pc-2bac-mecanique",
    "youtubeId": "-qwU8bZYUi8",
    "title": "2BAC Biof | Mécanique - Les Lois de NEWTON: Exercice + Correction, avec Pr. Noureddine Physique",
    "channel": "Prof noureddine Physique",
    "duration": "46:31",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Lois de Newton et mouvements plans » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « قوانين نيوتن والحركات المستوية » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Mécanique - Les Lois de NEWTON: Exercice + Correction, avec Pr. Noureddine Physique",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-2bac-mecanique-2",
    "lessonSlug": "pc-2bac-mecanique",
    "youtubeId": "_8LSIwsmykc",
    "title": "2BAC Biof | Mécanique - Les Lois de NEWTON: Exercice + Correction, avec Pr. Noureddine Physique",
    "channel": "Prof noureddine Physique",
    "duration": "23:51",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Lois de Newton et mouvements plans » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « قوانين نيوتن والحركات المستوية » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Mécanique - Les Lois de NEWTON: Exercice + Correction, avec Pr. Noureddine Physique",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-2bac-mecanique-3",
    "lessonSlug": "pc-2bac-mecanique",
    "youtubeId": "2k8Bwa5Ayiw",
    "title": "قوانين نيوتن بسهولة 🔥 كيف تحل أي تمرين ميكانيك في 2BAC؟",
    "channel": "Marwane Chargui",
    "duration": "4:18",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Lois de Newton et mouvements plans.",
      "ar": "تمارين محلولة بالعربية حول: قوانين نيوتن والحركات المستوية."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "1:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "2:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-2bac-mecanique-4",
    "lessonSlug": "pc-2bac-mecanique",
    "youtubeId": "dpP8EDJlK60",
    "title": "الثانية باكالوريا:تمرين شامل 1 مع الحل في قوانين نيوتن",
    "channel": "Hicham Schooling",
    "duration": "14:15",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Lois de Newton et mouvements plans.",
      "ar": "تمارين محلولة بالعربية حول: قوانين نيوتن والحركات المستوية."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:40",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:25",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-oscillateurs-mecaniques-2bac-1",
    "lessonSlug": "pc-oscillateurs-mecaniques-2bac",
    "youtubeId": "RIMjjyN9ryk",
    "title": "2BAC Biof | Les Ondes Mécaniques : Exercice + Correction - avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "36:01",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Oscillateurs mécaniques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المذبذبات الميكانيكية » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Les Ondes Mécaniques : Exercice + Correction - avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-oscillateurs-mecaniques-2bac-2",
    "lessonSlug": "pc-oscillateurs-mecaniques-2bac",
    "youtubeId": "i-srxHxC9OQ",
    "title": "2BAC Biof | Mécanique - Pendule Simple ( Exercice Complet ), avec Pr. Noureddine Physique",
    "channel": "Prof noureddine Physique",
    "duration": "18:51",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Oscillateurs mécaniques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المذبذبات الميكانيكية » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Mécanique - Pendule Simple ( Exercice Complet ), avec Pr. Noureddine Physique",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-oscillateurs-mecaniques-2bac-3",
    "lessonSlug": "pc-oscillateurs-mecaniques-2bac",
    "youtubeId": "GL_b_0JziOM",
    "title": "تصحيح التمرين 1 و 2 من سلسلة تمارين درس المتذبذبات الميكانيكية",
    "channel": "ikbane physique",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Oscillateurs mécaniques.",
      "ar": "تمارين محلولة بالعربية حول: المذبذبات الميكانيكية."
    }
  },
  {
    "id": "vid-pc-oscillateurs-mecaniques-2bac-4",
    "lessonSlug": "pc-oscillateurs-mecaniques-2bac",
    "youtubeId": "DRKimdJUBZM",
    "title": "Les oscillateurs mécaniques Ex 1 - المتذبذبات الميكانيكية تمرين 1",
    "channel": "Chicha Physique",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Oscillateurs mécaniques.",
      "ar": "تمارين محلولة بالعربية حول: المذبذبات الميكانيكية."
    }
  },
  {
    "id": "vid-pc-cinetique-chimique-et-suivi-temporel-1",
    "lessonSlug": "pc-cinetique-chimique-et-suivi-temporel",
    "youtubeId": "3v-wRjb_aFU",
    "title": "2BAC Biof | Suivi Temporel par CONDUCTANCE -Vitesse Volumique : Exercice + Correction",
    "channel": "Prof noureddine Physique",
    "duration": "41:36",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Cinétique chimique et suivi temporel » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الحركية الكيميائية والتتبع الزمني » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Suivi Temporel par CONDUCTANCE -Vitesse Volumique : Exercice + Correction",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cinetique-chimique-et-suivi-temporel-2",
    "lessonSlug": "pc-cinetique-chimique-et-suivi-temporel",
    "youtubeId": "p9xWoJl0pp0",
    "title": "2BAC Biof | Suivi Temporel par CONDUCTANCE -Vitesse Volumique : Exercice + Correction",
    "channel": "Prof noureddine Physique",
    "duration": "30:35",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Cinétique chimique et suivi temporel » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الحركية الكيميائية والتتبع الزمني » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Suivi Temporel par CONDUCTANCE -Vitesse Volumique : Exercice + Correction",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cinetique-chimique-et-suivi-temporel-3",
    "lessonSlug": "pc-cinetique-chimique-et-suivi-temporel",
    "youtubeId": "1e0rIP3ABu8",
    "title": "الثانية باك : سلسلة تمارين رقم 1 التتبع الزمني لتحول كيميائي - سرعة التفاعل",
    "channel": "AdrarPhysic",
    "duration": "31:58",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Cinétique chimique et suivi temporel.",
      "ar": "تمارين محلولة بالعربية حول: الحركية الكيميائية والتتبع الزمني."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "10:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "21:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cinetique-chimique-et-suivi-temporel-4",
    "lessonSlug": "pc-cinetique-chimique-et-suivi-temporel",
    "youtubeId": "NdLpnhwwwXY",
    "title": "التمرين 1 - التتبع الزمني - منحنى x(t) - باك 2023 - مع الأستاذ مرضي أيوب",
    "channel": "Prof MARDI Ayoub",
    "duration": "44:42",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Cinétique chimique et suivi temporel.",
      "ar": "تمارين محلولة بالعربية حول: الحركية الكيميائية والتتبع الزمني."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "14:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "29:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-equilibre-chimique-et-reactions-acido-basiques-1",
    "lessonSlug": "pc-equilibre-chimique-et-reactions-acido-basiques",
    "youtubeId": "bZq3bzW3aGg",
    "title": "2BAC Biof | Transformations liées à des réactions acide-base: Exercice Complet avec Prof. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "47:17",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Équilibre chimique et réactions acido-basiques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التوازن الكيميائي والتفاعلات الحمضية القاعدية » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Transformations liées à des réactions acide-base: Exercice Complet avec Prof. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-equilibre-chimique-et-reactions-acido-basiques-2",
    "lessonSlug": "pc-equilibre-chimique-et-reactions-acido-basiques",
    "youtubeId": "kj2bKSpM9LI",
    "title": "2BAC Biof | Acido-Basique: Exercice Global + Correction, avec Pr. Noureddine Physique",
    "channel": "Prof noureddine Physique",
    "duration": "44:10",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Équilibre chimique et réactions acido-basiques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التوازن الكيميائي والتفاعلات الحمضية القاعدية » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Acido-Basique: Exercice Global + Correction, avec Pr. Noureddine Physique",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-equilibre-chimique-et-reactions-acido-basiques-3",
    "lessonSlug": "pc-equilibre-chimique-et-reactions-acido-basiques",
    "youtubeId": "7V-pOJ2JjiA",
    "title": "Acido-Basique: Exercice + Correction - avec Prof. Noureddine | تمرين خطير",
    "channel": "Prof noureddine Physique",
    "duration": "42:56",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Équilibre chimique et réactions acido-basiques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التوازن الكيميائي والتفاعلات الحمضية القاعدية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Acido-Basique: Exercice + Correction - avec Prof. Noureddine | تمرين خطير",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-equilibre-chimique-et-reactions-acido-basiques-4",
    "lessonSlug": "pc-equilibre-chimique-et-reactions-acido-basiques",
    "youtubeId": "i_tMu2HCgog",
    "title": "Transformation chimique en deux sens + etat d’équilibre.تمرين شمل  ديال 20/20 للفرض التانيτ, pH, Qᵣ",
    "channel": "prof Oualid physique",
    "duration": "1:08:12",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Équilibre chimique et réactions acido-basiques.",
      "ar": "تمارين محلولة بالعربية حول: التوازن الكيميائي والتفاعلات الحمضية القاعدية."
    }
  },
  {
    "id": "vid-pc-piles-et-electrolyse-1",
    "lessonSlug": "pc-piles-et-electrolyse",
    "youtubeId": "WGBUIW48keI",
    "title": "Chimie - Electrolyse : Exercice Corrigé - Prof Noureddine | 2 BAC Biof",
    "channel": "Prof noureddine Physique",
    "duration": "17:52",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Piles et électrolyse » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأعمدة والتحليل الكهربائي » مع الحل خطوة بخطوة."
    },
    "titleAr": "Chimie - Electrolyse : Exercice Corrigé - Prof Noureddine | 2 BAC Biof",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-piles-et-electrolyse-2",
    "lessonSlug": "pc-piles-et-electrolyse",
    "youtubeId": "LAYnBqKswKY",
    "title": "2BAC Biof | Les Piles : Exercice + Correction - avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "19:14",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Piles et électrolyse » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأعمدة والتحليل الكهربائي » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Les Piles : Exercice + Correction - avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-piles-et-electrolyse-3",
    "lessonSlug": "pc-piles-et-electrolyse",
    "youtubeId": "zKRQsAg5wTY",
    "title": "الأعمدة  ( التمرين 1) Les Piles 《باك 2020 》",
    "channel": "AMINE LAAOUANI «أمين العواني »",
    "duration": "17:00",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Piles et électrolyse.",
      "ar": "تمارين محلولة بالعربية حول: الأعمدة والتحليل الكهربائي."
    }
  },
  {
    "id": "vid-pc-piles-et-electrolyse-4",
    "lessonSlug": "pc-piles-et-electrolyse",
    "youtubeId": "AQU_4F_aRJs",
    "title": "تصحيح سلسلة التمارين لدرس  التحولات القسرية  التحليل الكهربائي 2 BAC PC  SM التانية باك",
    "channel": "Cours du Soir PC",
    "duration": "1:27:16",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Piles et électrolyse.",
      "ar": "تمارين محلولة بالعربية حول: الأعمدة والتحليل الكهربائي."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "28:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "57:35",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-chimie-organique-2bac-1",
    "lessonSlug": "pc-chimie-organique-2bac",
    "youtubeId": "WAoQgOyK0ko",
    "title": "2BAC Biof | Chimie Organique - Estérification: Exercice corrigé - avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "36:38",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Chimie organique : estérification et hydrolyse » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الكيمياء العضوية: الأسترة والحلمأة » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Chimie Organique - Estérification: Exercice corrigé - avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-chimie-organique-2bac-2",
    "lessonSlug": "pc-chimie-organique-2bac",
    "youtubeId": "uDE0bfsIn3o",
    "title": "2BAC Biof | Chimie Organique (National PC 2016 Ratt: Exercice + Correction) - avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "24:46",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Chimie organique : estérification et hydrolyse » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الكيمياء العضوية: الأسترة والحلمأة » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Chimie Organique (National PC 2016 Ratt: Exercice + Correction) - avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-chimie-organique-2bac-3",
    "lessonSlug": "pc-chimie-organique-2bac",
    "youtubeId": "kHh_WmwnPhI",
    "title": "Exercice 1: Estérification et hydrolyse (BAC) تمرين 1: الأسترة والحلمأة",
    "channel": "Abihafs physique chimie",
    "duration": "9:02",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Chimie organique : estérification et hydrolyse.",
      "ar": "تمارين محلولة بالعربية حول: الكيمياء العضوية: الأسترة والحلمأة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:00",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:00",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-chimie-organique-2bac-4",
    "lessonSlug": "pc-chimie-organique-2bac",
    "youtubeId": "kOWFCgZBj6c",
    "title": "التمرين1: تفاعلات الأسترة و الحلمأة (بالدااارجة )",
    "channel": "AMINE LAAOUANI «أمين العواني »",
    "duration": "23:25",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Chimie organique : estérification et hydrolyse.",
      "ar": "تمارين محلولة بالعربية حول: الكيمياء العضوية: الأسترة والحلمأة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "7:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "15:25",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-modulation-amplitude-1",
    "lessonSlug": "pc-modulation-amplitude",
    "youtubeId": "6PwiuLYBQQ0",
    "title": "exercices : modulation d'amplitude 2bac : série 1",
    "channel": "Top Physique Chimie",
    "duration": "26:28",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Modulation d'amplitude » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « تضمين الوسع » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "8:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "17:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-modulation-amplitude-2",
    "lessonSlug": "pc-modulation-amplitude",
    "youtubeId": "DLENvxKYMpk",
    "title": "2BAC Biof modulation d'amplitude exercice 1 examen Pr Khezar Yacine",
    "channel": "Yacine Physique Bac",
    "duration": "1:39:38",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Modulation d'amplitude » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « تضمين الوسع » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "32:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "1:05:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-modulation-amplitude-3",
    "lessonSlug": "pc-modulation-amplitude",
    "youtubeId": "fba64b6zcbY",
    "title": "تضمين الوسع -2BAC PC SM- سلسلة تمارين كاملةف",
    "channel": "Marwane Chargui",
    "duration": "32:56",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Modulation d'amplitude.",
      "ar": "تمارين محلولة بالعربية حول: تضمين الوسع."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "10:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "21:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-modulation-amplitude-4",
    "lessonSlug": "pc-modulation-amplitude",
    "youtubeId": "RYCspNPjMXI",
    "title": "تضمين الوسع بكل سهولة لن تجد اي صعوبة في التمارين",
    "channel": "Etudes facile | Prof Moussaoui Chafik",
    "duration": "17:08",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Modulation d'amplitude.",
      "ar": "تمارين محلولة بالعربية حول: تضمين الوسع."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:40",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "11:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-chute-frottements-champs-1",
    "lessonSlug": "pc-chute-frottements-champs",
    "youtubeId": "aQKnXzKSSkI",
    "title": "2BAC Biof | Mouvement d'Une Particule Chargée Dans Un Champ Magnétique-exercice -avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "15:40",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Chute verticale avec frottements et mouvements dans un champ électrique/magnétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « السقوط الرأسي باحتكاك وحركة جسيم مشحون في مجال كهربائي ومغناطيسي » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Mouvement d'Une Particule Chargée Dans Un Champ Magnétique-exercice -avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-chute-frottements-champs-2",
    "lessonSlug": "pc-chute-frottements-champs",
    "youtubeId": "OIl7dTT7ziI",
    "title": "2BAC Biof | Chute Verticale (Chute Libre + Chute dans un fluide )- exercice -avec Pr. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "27:58",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Chute verticale avec frottements et mouvements dans un champ électrique/magnétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « السقوط الرأسي باحتكاك وحركة جسيم مشحون في مجال كهربائي ومغناطيسي » مع الحل خطوة بخطوة."
    },
    "titleAr": "2BAC Biof | Chute Verticale (Chute Libre + Chute dans un fluide )- exercice -avec Pr. Noureddine",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-chute-frottements-champs-3",
    "lessonSlug": "pc-chute-frottements-champs",
    "youtubeId": "Z5oMPlhgY5k",
    "title": "2 bac - Chute verticale avec frottement ( exercice résolu ) - تمرين في حركة السقوط الرأسي باحتكاك",
    "channel": "Prof.Elbousfouri Mustapha",
    "duration": "18:02",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Chute verticale avec frottements et mouvements dans un champ électrique/magnétique.",
      "ar": "تمارين محلولة بالعربية حول: السقوط الرأسي باحتكاك وحركة جسيم مشحون في مجال كهربائي ومغناطيسي."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "11:55",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-chute-frottements-champs-4",
    "lessonSlug": "pc-chute-frottements-champs",
    "youtubeId": "z0z3m8PCq78",
    "title": "الثانية باك علوم فيزيائية ورياضية | سقوط الرأسي بالاحتكاك لجسم صلب تطبيقات قوانين نيوتن",
    "channel": "Kezakoo",
    "duration": "14:23",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Chute verticale avec frottements et mouvements dans un champ électrique/magnétique.",
      "ar": "تمارين محلولة بالعربية حول: السقوط الرأسي باحتكاك وحركة جسيم مشحون في مجال كهربائي ومغناطيسي."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-utilisation-matieres-2bac-1",
    "lessonSlug": "svt-utilisation-matieres-2bac",
    "youtubeId": "mM2LDvC6xB0",
    "title": "consommation de la matière organique et flux d'énergie 2 bac pc 🔥 Exercices Partie 1",
    "channel": "3ISSI TV",
    "duration": "10:27",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Consommation de la matière organique et flux d'énergie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « استهلاك المادة العضوية وتدفق الطاقة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:55",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-utilisation-matieres-2bac-2",
    "lessonSlug": "svt-utilisation-matieres-2bac",
    "youtubeId": "tjd7it6mldU",
    "title": "contrôle consommation de la matière organique et flux d'énergie 2 bac PC/SVT (شرح بالداريجة)",
    "channel": "Pr AYYOUB LAMSAF",
    "duration": "31:21",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Consommation de la matière organique et flux d'énergie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « استهلاك المادة العضوية وتدفق الطاقة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "10:20",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "20:40",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-utilisation-matieres-2bac-3",
    "lessonSlug": "svt-utilisation-matieres-2bac",
    "youtubeId": "Fl8s-PwaY-k",
    "title": "تمارين استرداد المعارف في وحدة استهلاك المادة العضوية وتدفق الطاقة - الثانية باك SVT - PC",
    "channel": "SVT PlatForm",
    "duration": "9:01",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Consommation de la matière organique et flux d'énergie.",
      "ar": "تمارين محلولة بالعربية حول: استهلاك المادة العضوية وتدفق الطاقة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:00",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:55",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-utilisation-matieres-2bac-4",
    "lessonSlug": "svt-utilisation-matieres-2bac",
    "youtubeId": "_rFPjQZAAzA",
    "title": "تصحيح 1:استهلاك المادة العضوية وتدفق الطاقة",
    "channel": "SVTfabour",
    "duration": "22:28",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Consommation de la matière organique et flux d'énergie.",
      "ar": "تمارين محلولة بالعربية حول: استهلاك المادة العضوية وتدفق الطاقة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "7:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "14:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-nature-et-expression-de-l-information-genetique-1",
    "lessonSlug": "svt-nature-et-expression-de-l-information-genetique",
    "youtubeId": "kGhejQFguTs",
    "title": "Correction contrôle l’information génétique biof",
    "channel": "Prof El Boukhari",
    "duration": "28:10",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Nature et expression de l'information génétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « طبيعة المعلومة الوراثية والتعبير عنها » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction contrôle l’information génétique biof",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-svt-nature-et-expression-de-l-information-genetique-2",
    "lessonSlug": "svt-nature-et-expression-de-l-information-genetique",
    "youtubeId": "mMyUqJ-O6bc",
    "title": "🔥 الفرض الثاني SVT 2BAC في 30 دقيقة | Nature & Expression de l’Information Génétique",
    "channel": "PROF ABDELLAOUI | SVT & CONCOURS SANTÉ",
    "duration": "30:28",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Nature et expression de l'information génétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « طبيعة المعلومة الوراثية والتعبير عنها » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "10:05",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "20:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-nature-et-expression-de-l-information-genetique-3",
    "lessonSlug": "svt-nature-et-expression-de-l-information-genetique",
    "youtubeId": "PcWqKeTMIn8",
    "title": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
    "channel": "Prof El Boukhari",
    "duration": "11:47",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Nature et expression de l'information génétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « طبيعة المعلومة الوراثية والتعبير عنها » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-svt-nature-et-expression-de-l-information-genetique-4",
    "lessonSlug": "svt-nature-et-expression-de-l-information-genetique",
    "youtubeId": "aXWAYB7IXck",
    "title": "تمرين مقترح حول النشاط 02 استنساخ المعلومة الوراثية",
    "channel": "قناة DNA التعليمية",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Nature et expression de l'information génétique.",
      "ar": "تمارين محلولة بالعربية حول: طبيعة المعلومة الوراثية والتعبير عنها."
    }
  },
  {
    "id": "vid-svt-transmission-de-l-information-genetique-et-genie-genetique-1",
    "lessonSlug": "svt-transmission-de-l-information-genetique-et-genie-genetique",
    "youtubeId": "kGhejQFguTs",
    "title": "Correction contrôle l’information génétique biof",
    "channel": "Prof El Boukhari",
    "duration": "28:10",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Transmission de l'information génétique et génie génétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « نقل المعلومة الوراثية والهندسة الوراثية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction contrôle l’information génétique biof",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-svt-transmission-de-l-information-genetique-et-genie-genetique-2",
    "lessonSlug": "svt-transmission-de-l-information-genetique-et-genie-genetique",
    "youtubeId": "9DeCtVL396E",
    "title": "2BAC - 1BAC : Expression de l'information génétique | Exercice extrait d'examen national🔥",
    "channel": "Ouissamsvt",
    "duration": "46:36",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Transmission de l'information génétique et génie génétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « نقل المعلومة الوراثية والهندسة الوراثية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "15:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "30:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-transmission-de-l-information-genetique-et-genie-genetique-3",
    "lessonSlug": "svt-transmission-de-l-information-genetique-et-genie-genetique",
    "youtubeId": "PcWqKeTMIn8",
    "title": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
    "channel": "Prof El Boukhari",
    "duration": "11:47",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Transmission de l'information génétique et génie génétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « نقل المعلومة الوراثية والهندسة الوراثية » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-svt-transmission-de-l-information-genetique-et-genie-genetique-4",
    "lessonSlug": "svt-transmission-de-l-information-genetique-et-genie-genetique",
    "youtubeId": "X1GP2PVYxQ4",
    "title": "تمارين الهندسة الوراثية 1 (svt)",
    "channel": "Issam El arache",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Transmission de l'information génétique et génie génétique.",
      "ar": "تمارين محلولة بالعربية حول: نقل المعلومة الوراثية والهندسة الوراثية."
    }
  },
  {
    "id": "vid-svt-genetique-pop-1",
    "lessonSlug": "svt-genetique-pop",
    "youtubeId": "kGhejQFguTs",
    "title": "Correction contrôle l’information génétique biof",
    "channel": "Prof El Boukhari",
    "duration": "28:10",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Génétique humaine et génétique des populations » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الوراثة البشرية ووراثة الساكنات » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction contrôle l’information génétique biof",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-svt-genetique-pop-2",
    "lessonSlug": "svt-genetique-pop",
    "youtubeId": "1l9t8WMsfwg",
    "title": "Génétique Humaine: Corrigé du Devoir de Contrôle n°2 Bac 2024/2025",
    "channel": "Smart SVT Academy",
    "duration": "12:33",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Génétique humaine et génétique des populations » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الوراثة البشرية ووراثة الساكنات » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "8:15",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-genetique-pop-3",
    "lessonSlug": "svt-genetique-pop",
    "youtubeId": "DBsh0aWA0n8",
    "title": "الوراثة البشرية و الساكنة: تصحيح وطني 2019",
    "channel": "Prof El Boukhari",
    "duration": "9:50",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Génétique humaine et génétique des populations » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الوراثة البشرية ووراثة الساكنات » مع الحل خطوة بخطوة."
    },
    "titleAr": "الوراثة البشرية و الساكنة: تصحيح وطني 2019",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-svt-genetique-pop-4",
    "lessonSlug": "svt-genetique-pop",
    "youtubeId": "PcWqKeTMIn8",
    "title": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
    "channel": "Prof El Boukhari",
    "duration": "11:47",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Génétique humaine et génétique des populations » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الوراثة البشرية ووراثة الساكنات » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح سلسلة الخبر الوراثي correction série l'information génétique",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-svt-immunologie-1",
    "lessonSlug": "svt-immunologie",
    "youtubeId": "Hpaln-0oorA",
    "title": "Exercice 3 d'immunologie (2BAC-SVT)",
    "channel": "SVT SAFAE",
    "duration": "11:15",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Immunologie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علم المناعة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:25",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-immunologie-2",
    "lessonSlug": "svt-immunologie",
    "youtubeId": "hFZiXUSKb4g",
    "title": "exercice corrige immunologie 2 bac svt examen 2022 session normal",
    "channel": "solo svt",
    "duration": "32:19",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Immunologie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علم المناعة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "10:40",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "21:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-immunologie-3",
    "lessonSlug": "svt-immunologie",
    "youtubeId": "uMCCnWD2WAo",
    "title": "تمرين المناعة قسم الثانية باكالوريا علوم الحياة والارض",
    "channel": "الثانوية التأهيلية محمد السقاط-الإمام الغزالي",
    "duration": "10:16",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Immunologie.",
      "ar": "تمارين محلولة بالعربية حول: علم المناعة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-immunologie-4",
    "lessonSlug": "svt-immunologie",
    "youtubeId": "0Emf-FS482c",
    "title": "سلسلة تمارين المناعة التمرين 2 السؤال 1",
    "channel": "DALAA للعلوم",
    "duration": "2:48",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Immunologie.",
      "ar": "تمارين محلولة بالعربية حول: علم المناعة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "0:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "1:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-phenomenes-geologiques-internes-1",
    "lessonSlug": "svt-phenomenes-geologiques-internes",
    "youtubeId": "poQxj4KvoOA",
    "title": "2BAC BIOF-Unité 4 Les phénomènes géologiques internes-Correction des séries d'exercics",
    "channel": "مجموعة النسيم للدعم المدرسي",
    "duration": "33:51",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Phénomènes géologiques internes » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الظواهر الجيولوجية الداخلية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "11:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "22:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-phenomenes-geologiques-internes-2",
    "lessonSlug": "svt-phenomenes-geologiques-internes",
    "youtubeId": "-YA-IiG04aA",
    "title": "contrôle les phénomènes géologiques accompagnant la formation des chaines de montagnes 2BAC PC",
    "channel": "Pr AYYOUB LAMSAF",
    "duration": "28:57",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Phénomènes géologiques internes » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الظواهر الجيولوجية الداخلية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "9:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "19:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-phenomenes-geologiques-internes-3",
    "lessonSlug": "svt-phenomenes-geologiques-internes",
    "youtubeId": "Qb4jvxIOo38",
    "title": "الظواهر الجيولوجية المصاحبة لنشوء السالسل الجبلية | تمارين",
    "channel": "Allas",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Phénomènes géologiques internes.",
      "ar": "تمارين محلولة بالعربية حول: الظواهر الجيولوجية الداخلية."
    }
  },
  {
    "id": "vid-svt-phenomenes-geologiques-internes-4",
    "lessonSlug": "svt-phenomenes-geologiques-internes",
    "youtubeId": "9i-PQPsJcj8",
    "title": "تمرين داعم حول الظواهر الجيولوجية المصاحبة لنشوء سلاسل الإصطدام",
    "channel": "chakib mouhoub",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Phénomènes géologiques internes.",
      "ar": "تمارين محلولة بالعربية حول: الظواهر الجيولوجية الداخلية."
    }
  },
  {
    "id": "vid-svt-pollution-matieres-radioactives-1",
    "lessonSlug": "svt-pollution-matieres-radioactives",
    "youtubeId": "LqiDWC9wKQU",
    "title": "Pollution : Contrôle de qualité et salubrité les milieux Naturels ",
    "channel": "Prof El Boukhari",
    "duration": "13:54",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Utilisation des matières organiques et inorganiques (Pollution & matières radioactives) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « استعمال المواد العضوية وغير العضوية (التلوث والمواد المشعة) » مع الحل خطوة بخطوة."
    },
    "titleAr": "Pollution : Contrôle de qualité et salubrité les milieux Naturels ",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-svt-pollution-matieres-radioactives-2",
    "lessonSlug": "svt-pollution-matieres-radioactives",
    "youtubeId": "Fltp_ZTJ3pU",
    "title": "3 Pollution : controle de la qualite et de salubrite des milieux naturels",
    "channel": "Prof El Boukhari",
    "duration": "8:59",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Utilisation des matières organiques et inorganiques (Pollution & matières radioactives) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « استعمال المواد العضوية وغير العضوية (التلوث والمواد المشعة) » مع الحل خطوة بخطوة."
    },
    "titleAr": "3 Pollution : controle de la qualite et de salubrite des milieux naturels",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-svt-pollution-matieres-radioactives-3",
    "lessonSlug": "svt-pollution-matieres-radioactives",
    "youtubeId": "7VI8KtSQxh0",
    "title": "المواد المشعة و الطاقة النووية | المواد الاشعاعية النشاط #1",
    "channel": "SVT Plus 1",
    "duration": "20:24",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Utilisation des matières organiques et inorganiques (Pollution & matières radioactives).",
      "ar": "تمارين محلولة بالعربية حول: استعمال المواد العضوية وغير العضوية (التلوث والمواد المشعة)."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-pollution-matieres-radioactives-4",
    "lessonSlug": "svt-pollution-matieres-radioactives",
    "youtubeId": "ZO6zwM8DOrU",
    "title": "Les matières radioactives et l'énergie nucléaire المواد المشعة والطاقة النووية [شرح مبسط للدرس كامل]",
    "channel": "Rim SVT (lycée)",
    "duration": "7:21",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Utilisation des matières organiques et inorganiques (Pollution & matières radioactives).",
      "ar": "تمارين محلولة بالعربية حول: استعمال المواد العضوية وغير العضوية (التلوث والمواد المشعة)."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "4:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-philo-1bac-personne-1",
    "lessonSlug": "philo-1bac-personne",
    "youtubeId": "aTs2W02qilE",
    "title": "وجد للفرض الاول ف 5 دقائق / درس الشخص / مجزوءة الوضع البشري ✅ الشرح بالدرجة ✔️",
    "channel": "Mol El Falsafa",
    "duration": "8:16",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الوضع البشري : الشخص » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الوضع البشري : الشخص » مع الحل خطوة بخطوة."
    },
    "titleAr": "وجد للفرض الاول ف 5 دقائق / درس الشخص / مجزوءة الوضع البشري ✅ الشرح بالدرجة ✔️",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-philo-1bac-personne-2",
    "lessonSlug": "philo-1bac-personne",
    "youtubeId": "ZHNRAM-9FjA",
    "title": "تصحيح امتحان وطني في مادة الفلسفة محور الشخص والهوية",
    "channel": "فيلوصوفيا الإبداع والتميز",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الوضع البشري : الشخص — تمارين وحلول.",
      "ar": "تصحيح تمارين: الوضع البشري : الشخص — تمارين وحلول."
    }
  },
  {
    "id": "vid-philo-1bac-personne-3",
    "lessonSlug": "philo-1bac-personne",
    "youtubeId": "FDs-vH3WRTI",
    "title": "تحليل ومناقشة نص فلسفي ( نموذج تطبيقي ) على مفهوم الشخص من إنجاز الأستاذ عبد السلام البجيري",
    "channel": "فيلوصوفيا النجاح",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الوضع البشري : الشخص — تمارين وحلول.",
      "ar": "تصحيح تمارين: الوضع البشري : الشخص — تمارين وحلول."
    }
  },
  {
    "id": "vid-philo-1bac-autrui-1",
    "lessonSlug": "philo-1bac-autrui",
    "youtubeId": "aTs2W02qilE",
    "title": "وجد للفرض الاول ف 5 دقائق / درس الشخص / مجزوءة الوضع البشري ✅ الشرح بالدرجة ✔️",
    "channel": "Mol El Falsafa",
    "duration": "8:16",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الوضع البشري : الغير » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الوضع البشري : الغير » مع الحل خطوة بخطوة."
    },
    "titleAr": "وجد للفرض الاول ف 5 دقائق / درس الشخص / مجزوءة الوضع البشري ✅ الشرح بالدرجة ✔️",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-philo-1bac-autrui-2",
    "lessonSlug": "philo-1bac-autrui",
    "youtubeId": "msCo_80m4dk",
    "title": "وجود الغير|مجزوءة الوضع البشري| الفلسفة الثانية بكالوريا|موقف هيدغر|برنامج أجي تنجح| الامتحان الوطني",
    "channel": "Prof: Taib El Fahly",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الوضع البشري : الغير — تمارين وحلول.",
      "ar": "تصحيح تمارين: الوضع البشري : الغير — تمارين وحلول."
    }
  },
  {
    "id": "vid-philo-1bac-autrui-3",
    "lessonSlug": "philo-1bac-autrui",
    "youtubeId": "DKet77_lgj8",
    "title": "تصحيح امتحان وطني سابق في القولة المرفقة بسؤال إشكالية وجود الغير",
    "channel": "فيلوصوفيا الإبداع والتميز",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الوضع البشري : الغير — تمارين وحلول.",
      "ar": "تصحيح تمارين: الوضع البشري : الغير — تمارين وحلول."
    }
  },
  {
    "id": "vid-philo-2bac-theorie-experience-1",
    "lessonSlug": "philo-2bac-theorie-experience",
    "youtubeId": "s8woTTGbEmA",
    "title": "اسهل طريقة لفهم مجزوءة المعرفة وضمان نقطتك في الامتحان الوطني | فلسفة 2 باك",
    "channel": "Mol El Falsafa",
    "duration": "5:51",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « المعرفة : النظرية والتجربة » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المعرفة : النظرية والتجربة » مع الحل خطوة بخطوة."
    },
    "titleAr": "اسهل طريقة لفهم مجزوءة المعرفة وضمان نقطتك في الامتحان الوطني | فلسفة 2 باك",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-philo-2bac-theorie-experience-2",
    "lessonSlug": "philo-2bac-theorie-experience",
    "youtubeId": "dU_Tcq9ExMk",
    "title": "🔴 تصحيح الامتحان الوطني في الفلسفة | مجزوءة المعرفة: النظرية والتجربة بطريقة سهلة ومضمونة 💯 ذ؛ بدان",
    "channel": "قِطاف يسون",
    "duration": "1:06:25",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: المعرفة : النظرية والتجربة — تمارين وحلول.",
      "ar": "تصحيح تمارين: المعرفة : النظرية والتجربة — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "21:55",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "43:50",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-philo-2bac-theorie-experience-3",
    "lessonSlug": "philo-2bac-theorie-experience",
    "youtubeId": "ooJ8thNgnGA",
    "title": "مقدمة جاهزة لمفهوم النظرية والتجربة | سهلة الحفظ والتطبيق في امتحان البكالوريا | الثانية بكالوريا",
    "channel": "Philorami",
    "duration": "8:40",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: المعرفة : النظرية والتجربة — تمارين وحلول.",
      "ar": "تصحيح تمارين: المعرفة : النظرية والتجربة — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:50",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:45",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-philo-lesson-4-1",
    "lessonSlug": "philo-lesson-4",
    "youtubeId": "s8woTTGbEmA",
    "title": "اسهل طريقة لفهم مجزوءة المعرفة وضمان نقطتك في الامتحان الوطني | فلسفة 2 باك",
    "channel": "Mol El Falsafa",
    "duration": "5:51",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « المعرفة : الحقيقة » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المعرفة : الحقيقة » مع الحل خطوة بخطوة."
    },
    "titleAr": "اسهل طريقة لفهم مجزوءة المعرفة وضمان نقطتك في الامتحان الوطني | فلسفة 2 باك",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-philo-lesson-4-2",
    "lessonSlug": "philo-lesson-4",
    "youtubeId": "vS5bYfVx0Rg",
    "title": "مراجعة شاملة لمجزوءة المعرفة قبل الامتحان الوطني 🎁 مادة الفلسفة ثانية بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "51:09",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: المعرفة : الحقيقة — تمارين وحلول.",
      "ar": "تصحيح تمارين: المعرفة : الحقيقة — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "16:55",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "33:45",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-philo-lesson-5-1",
    "lessonSlug": "philo-lesson-5",
    "youtubeId": "9Z14e3z0DGM",
    "title": "ضبط وتحفيظ مجزوءة السياسة مفهوم الدولة يوم قبل الامتحان",
    "channel": "Prof Adil Jarraoui",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: السياسة : الدولة — تمارين وحلول.",
      "ar": "تصحيح تمارين: السياسة : الدولة — تمارين وحلول."
    }
  },
  {
    "id": "vid-philo-lesson-5-2",
    "lessonSlug": "philo-lesson-5",
    "youtubeId": "rOAEXhS2AGo",
    "title": "تصحيح فرض محروس في القولة « إن غاية الدولة في الحقيقة هي الحرية ».",
    "channel": "Lotfi philo",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: السياسة : الدولة — تمارين وحلول.",
      "ar": "تصحيح تمارين: السياسة : الدولة — تمارين وحلول."
    }
  },
  {
    "id": "vid-philo-lesson-5-3",
    "lessonSlug": "philo-lesson-5",
    "youtubeId": "5fs9tCMHRU0",
    "title": "@تصحيح امتحان وطني في القولة@موضوع مشروعية الدولة وغاياتها",
    "channel": "فيلوصوفيا الإبداع والتميز",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: السياسة : الدولة — تمارين وحلول.",
      "ar": "تصحيح تمارين: السياسة : الدولة — تمارين وحلول."
    }
  },
  {
    "id": "vid-philo-2bac-droit-justice-1",
    "lessonSlug": "philo-2bac-droit-justice",
    "youtubeId": "9NC8CKED__s",
    "title": "الامتحان الوطني باك مادة الفلسفة مجزوءة السياسة مفهوم الحق والعدالة العدالة كأساس للحق #الفلسفة",
    "channel": "Bac Libre Ma",
    "duration": "15:04",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: السياسة : الحق والعدالة — تمارين وحلول.",
      "ar": "تصحيح تمارين: السياسة : الحق والعدالة — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:00",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:55",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-philo-2bac-droit-justice-2",
    "lessonSlug": "philo-2bac-droit-justice",
    "youtubeId": "YcdhARxhHuw",
    "title": "مفهوم الحق والعدالة | تمهيد جاهز وسهل الحفظ للامتحان الوطني | الثانية بكالوريا",
    "channel": "Philorami",
    "duration": "11:23",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: السياسة : الحق والعدالة — تمارين وحلول.",
      "ar": "تصحيح تمارين: السياسة : الحق والعدالة — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:45",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:30",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-philo-lesson-7-1",
    "lessonSlug": "philo-lesson-7",
    "youtubeId": "OdYFXhq5QzI",
    "title": "مجزوءة الاخلاق مفهوم الواجب /  افهم باش توجد للفرض",
    "channel": "Mol El Falsafa",
    "duration": "30:20",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأخلاق : الواجب » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأخلاق : الواجب » مع الحل خطوة بخطوة."
    },
    "titleAr": "مجزوءة الاخلاق مفهوم الواجب /  افهم باش توجد للفرض",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-philo-lesson-7-2",
    "lessonSlug": "philo-lesson-7",
    "youtubeId": "tPKJfBmbWLg",
    "title": "الامتحان الوطني للبكالوريا مادة الفلسفة مجزوءة الأخلاق مفهوم الواجب الوعي الأخلاقي #الفلسفة #باك",
    "channel": "Bac Libre Ma",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الأخلاق : الواجب — تمارين وحلول.",
      "ar": "تصحيح تمارين: الأخلاق : الواجب — تمارين وحلول."
    }
  },
  {
    "id": "vid-philo-lesson-7-3",
    "lessonSlug": "philo-lesson-7",
    "youtubeId": "uutMxXQAPwU",
    "title": "الامتحان الوطني للبكالوريا مادة الفلسفة مجزوءة الأخلاق مفهوم الواجب الواجب والإكراه #الفلسفة #باك",
    "channel": "Bac Libre Ma",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الأخلاق : الواجب — تمارين وحلول.",
      "ar": "تصحيح تمارين: الأخلاق : الواجب — تمارين وحلول."
    }
  },
  {
    "id": "vid-philo-lesson-8-1",
    "lessonSlug": "philo-lesson-8",
    "youtubeId": "uXiG_PzycZM",
    "title": "مادة الفلسفة باك حر جميع الشعب والمسالك مجزوءة الأخلاق مفهوم الحرية تمرين حول محور الحرية والقانون",
    "channel": "Bac Libre Ma",
    "duration": "8:56",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الأخلاق : الحرية — تمارين وحلول.",
      "ar": "تصحيح تمارين: الأخلاق : الحرية — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:55",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:55",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-philo-lesson-8-2",
    "lessonSlug": "philo-lesson-8",
    "youtubeId": "iRF5KWVgBdw",
    "title": "مفهوم الحرية | تقديم جاهز وسهل الحفظ للامتحان الوطني | الثانية بكالوريا",
    "channel": "Philorami",
    "duration": "10:08",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الأخلاق : الحرية — تمارين وحلول.",
      "ar": "تصحيح تمارين: الأخلاق : الحرية — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:20",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:40",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit1-youth-1",
    "lessonSlug": "en-2bac-unit1-youth",
    "youtubeId": "NWnMQ_amHPM",
    "title": "Correction of Unit 1 Practice Test: The Gifts of Youth - 2nd Bac",
    "channel": "Sara English",
    "duration": "17:49",
    "lang": "en",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 1: Youth — Potential and Challenges » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Unit 1: Youth — Potential and Challenges » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction of Unit 1 Practice Test: The Gifts of Youth - 2nd Bac",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-en-2bac-unit1-youth-2",
    "lessonSlug": "en-2bac-unit1-youth",
    "youtubeId": "OPzUQbjvh1s",
    "title": "Day11 ''lesson11: Practice reading N 1'' 30 Day English Challenge",
    "channel": "Sara English",
    "duration": "6:23",
    "lang": "en",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 1: Youth — Potential and Challenges » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Unit 1: Youth — Potential and Challenges » مع الحل خطوة بخطوة."
    },
    "titleAr": "Day11 ''lesson11: Practice reading N 1'' 30 Day English Challenge",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-en-2bac-unit1-youth-3",
    "lessonSlug": "en-2bac-unit1-youth",
    "youtubeId": "I7ARiK0MVXY",
    "title": "gifts of youths 3- grammar (gerund/infinitve) مراجعة مع تمارين مكثفة",
    "channel": "Sara English",
    "duration": "20:46",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 1: Youth — Potential and Challenges » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 1: Youth — Potential and Challenges » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:40",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit2-humour-1",
    "lessonSlug": "en-2bac-unit2-humour",
    "youtubeId": "qMIC-mSjDos",
    "title": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "channel": "Sara English",
    "duration": "12:55",
    "lang": "en",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 2: Humour » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Unit 2: Humour » مع الحل خطوة بخطوة."
    },
    "titleAr": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-en-2bac-unit2-humour-2",
    "lessonSlug": "en-2bac-unit2-humour",
    "youtubeId": "mrEs1dHzurw",
    "title": "Unit2: Humour مراجعة شاملة",
    "channel": "Sara English",
    "duration": "14:56",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 2: Humour » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 2: Humour » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit2-humour-3",
    "lessonSlug": "en-2bac-unit2-humour",
    "youtubeId": "TubnXQjtzrU",
    "title": "2 Bac - Unit 2 Humour - Vocabulary | الثانية باك - اللغة الإنجليزية",
    "channel": "English with Hamza",
    "duration": "27:56",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 2: Humour » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 2: Humour » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "9:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "18:25",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit3-education-1",
    "lessonSlug": "en-2bac-unit3-education",
    "youtubeId": "7YsGE_UkUB8",
    "title": "Vocabulary unit3 education + تمرين 34",
    "channel": "Sara English",
    "duration": "15:43",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 3: Education » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 3: Education » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "10:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit3-education-2",
    "lessonSlug": "en-2bac-unit3-education",
    "youtubeId": "YBxNTCD_ioU",
    "title": "Ticket 2 English 2 Bac Unit 3 Pages 38-39: Exercise Solutions and Explanation",
    "channel": "Sara English",
    "duration": "19:27",
    "lang": "en",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 3: Education » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Unit 3: Education » مع الحل خطوة بخطوة."
    },
    "titleAr": "Ticket 2 English 2 Bac Unit 3 Pages 38-39: Exercise Solutions and Explanation",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-en-2bac-unit3-education-3",
    "lessonSlug": "en-2bac-unit3-education",
    "youtubeId": "YBxNTCD_ioU",
    "title": "ticket 2 english 2 bac unit 3 page 38-39 تصحيح تمارين صفحة مع الشرح",
    "channel": "Sara English",
    "duration": "19:27",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 3: Education » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 3: Education » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "12:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit4-sustainable-1",
    "lessonSlug": "en-2bac-unit4-sustainable",
    "youtubeId": "WJOG9lKqWrE",
    "title": "Unit 4 (Sustainable Development) Comprehensive and Concise Review",
    "channel": "Sara English",
    "duration": "16:10",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 4: Sustainable Development » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 4: Sustainable Development » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:20",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "10:40",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit4-sustainable-2",
    "lessonSlug": "en-2bac-unit4-sustainable",
    "youtubeId": "qMIC-mSjDos",
    "title": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "channel": "Sara English",
    "duration": "12:55",
    "lang": "en",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 4: Sustainable Development » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Unit 4: Sustainable Development » مع الحل خطوة بخطوة."
    },
    "titleAr": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-en-2bac-unit4-sustainable-3",
    "lessonSlug": "en-2bac-unit4-sustainable",
    "youtubeId": "VYq8T-Z72Zk",
    "title": "Sustainable Development التنمية المستدامة درس الثانية باكالوريا",
    "channel": "English With Simo",
    "duration": "10:44",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 4: Sustainable Development » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 4: Sustainable Development » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit5-women-1",
    "lessonSlug": "en-2bac-unit5-women",
    "youtubeId": "igKuW0b3HwU",
    "title": "تصحيح تمارين Unit 5 Women and Power ✅ Ticket to English 2 BAC (ص 68 و 69)",
    "channel": "Sara English",
    "duration": "20:46",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 5: Women and Power » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 5: Women and Power » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:40",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit5-women-2",
    "lessonSlug": "en-2bac-unit5-women",
    "youtubeId": "PRRCMlYK1no",
    "title": "unit5 (women and power)ticket2 english 2bac page 68-69 تصحيح تمارين صفحة",
    "channel": "Sara English",
    "duration": "14:23",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 5: Women and Power » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 5: Women and Power » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit5-women-3",
    "lessonSlug": "en-2bac-unit5-women",
    "youtubeId": "qMIC-mSjDos",
    "title": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "channel": "Sara English",
    "duration": "12:55",
    "lang": "en",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 5: Women and Power » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Unit 5: Women and Power » مع الحل خطوة بخطوة."
    },
    "titleAr": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-en-2bac-unit6-culture-1",
    "lessonSlug": "en-2bac-unit6-culture",
    "youtubeId": "qMIC-mSjDos",
    "title": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "channel": "Sara English",
    "duration": "12:55",
    "lang": "en",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 6: Culture » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Unit 6: Culture » مع الحل خطوة بخطوة."
    },
    "titleAr": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-en-2bac-unit6-culture-2",
    "lessonSlug": "en-2bac-unit6-culture",
    "youtubeId": "qMIC-mSjDos",
    "title": "ticket 2english 2bac unit 6 (define your concepts+ I do apologise) page 85 تصحيح تمارين ثفحة",
    "channel": "Sara English",
    "duration": "12:55",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 6: Culture » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 6: Culture » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "8:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit6-culture-3",
    "lessonSlug": "en-2bac-unit6-culture",
    "youtubeId": "hpL8fY7vD_c",
    "title": "unit6 ( Cultural values) ticket 2 english 2bac vocabulary page 82-83 تصحيح تمارين صفحة",
    "channel": "Sara English",
    "duration": "19:33",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 6: Culture » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 6: Culture » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "12:55",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit7-citizenship-1",
    "lessonSlug": "en-2bac-unit7-citizenship",
    "youtubeId": "P-8I1N2h4DE",
    "title": "unit 7 (citizenship) ticket 2 english 2 bac page تصحيح تمارين صفحة 98-99",
    "channel": "Sara English",
    "duration": "8:33",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 7: Citizenship » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 7: Citizenship » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:40",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit7-citizenship-2",
    "lessonSlug": "en-2bac-unit7-citizenship",
    "youtubeId": "Y4tLP0rEyzY",
    "title": "quiz 7 (unit 6 citizenship) ticket 2 english 2bac امتحان رقم 7",
    "channel": "Sara English",
    "duration": "8:45",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 7: Citizenship » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 7: Citizenship » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit7-citizenship-3",
    "lessonSlug": "en-2bac-unit7-citizenship",
    "youtubeId": "OmljlS0f3Dc",
    "title": "unit7 (citizenship) reading(active citizenship)page 102-103 تصحيح تمارين صفحة",
    "channel": "Sara English",
    "duration": "12:59",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 7: Citizenship » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 7: Citizenship » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "8:35",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit8-organizations-1",
    "lessonSlug": "en-2bac-unit8-organizations",
    "youtubeId": "qMIC-mSjDos",
    "title": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "channel": "Sara English",
    "duration": "12:55",
    "lang": "en",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 8: International Organizations » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Unit 8: International Organizations » مع الحل خطوة بخطوة."
    },
    "titleAr": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-en-2bac-unit8-organizations-2",
    "lessonSlug": "en-2bac-unit8-organizations",
    "youtubeId": "zuYwBrxz4PA",
    "title": "quiz8 (unit 8) ticket 2 english 2bac امتحان 8",
    "channel": "Sara English",
    "duration": "7:34",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 8: International Organizations » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 8: International Organizations » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:30",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:00",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit8-organizations-3",
    "lessonSlug": "en-2bac-unit8-organizations",
    "youtubeId": "eCzzzoi21vM",
    "title": "ticket to english (unit 8 vocabulary page 112/113) تصحيح تمارين صفحة",
    "channel": "Sara English",
    "duration": "16:03",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 8: International Organizations » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 8: International Organizations » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:20",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "10:35",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit9-science-1",
    "lessonSlug": "en-2bac-unit9-science",
    "youtubeId": "rW-1wJEPQEc",
    "title": "ticket to English ( unit 9 vocabulary page 128-129) تصحيح تمارين صفحة",
    "channel": "Sara English",
    "duration": "9:04",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 9: Science and Technology » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 9: Science and Technology » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:00",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:00",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit9-science-2",
    "lessonSlug": "en-2bac-unit9-science",
    "youtubeId": "b3DD1G3dgRk",
    "title": "ticket 2 English 2bac unit 1 page 8_9 تصحيح تمارين مع الشرح",
    "channel": "Sara English",
    "duration": "12:49",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 9: Science and Technology » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 9: Science and Technology » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "8:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit9-science-3",
    "lessonSlug": "en-2bac-unit9-science",
    "youtubeId": "9yUOtFFHrHw",
    "title": "quiz9(unit 9) ticket 2 english 2bac امتحان 9",
    "channel": "Sara English",
    "duration": "10:17",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 9: Science and Technology » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 9: Science and Technology » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit10-braindrain-1",
    "lessonSlug": "en-2bac-unit10-braindrain",
    "youtubeId": "yPrfoTM4i7c",
    "title": "ticlet 2 English ( unit 10 ''Brain Drain'' vocabulary page 142-143) تصحيح تمارين صفحة",
    "channel": "Sara English",
    "duration": "17:58",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 10: Brain Drain » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 10: Brain Drain » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "11:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit10-braindrain-2",
    "lessonSlug": "en-2bac-unit10-braindrain",
    "youtubeId": "-VGMYMi3hbA",
    "title": "ticket 2 English (unit10''Brain Drain'' writing page 150-151) تصحيح تمارين",
    "channel": "Sara English",
    "duration": "15:49",
    "lang": "en",
    "level": "2bac",
    "focus": "Solved exercises",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 10: Brain Drain » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Unit 10: Brain Drain » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "10:25",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-en-2bac-unit10-braindrain-3",
    "lessonSlug": "en-2bac-unit10-braindrain",
    "youtubeId": "qMIC-mSjDos",
    "title": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "channel": "Sara English",
    "duration": "12:55",
    "lang": "en",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Unit 10: Brain Drain » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Unit 10: Brain Drain » مع الحل خطوة بخطوة."
    },
    "titleAr": "Ticket 2 English 2Bac Unit 6 (Defining Concepts + How to Apologize) Page 85 Exercise Solutions",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-uvre-1-candide-voltaire-1",
    "lessonSlug": "fr-uvre-1-candide-voltaire",
    "youtubeId": "-TREIQxR34c",
    "title": "Voltaire#تصحيح الفرض 1 الدورة 1#candide#نموذج# examen régional bac libre_الثانية باك احرار و رسميين",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "19:52",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Œuvre 1 : Candide (Voltaire) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Œuvre 1 : Candide (Voltaire) » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-fr-uvre-1-candide-voltaire-2",
    "lessonSlug": "fr-uvre-1-candide-voltaire",
    "youtubeId": "skANQt-D4OA",
    "title": "Exercices corrigés sur les figures de style et les registres littéraires–Candide#2bac et bac libre#",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "8:33",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Œuvre 1 : Candide (Voltaire) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Œuvre 1 : Candide (Voltaire) » مع الحل خطوة بخطوة."
    },
    "titleAr": "Exercices corrigés sur les figures de style et les registres littéraires–Candide#2bac et bac libre#",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-uvre-1-candide-voltaire-3",
    "lessonSlug": "fr-uvre-1-candide-voltaire",
    "youtubeId": "GC-CZceD5jY",
    "title": "#examen régional #2bac libre #évaluation1 #Candide ou l'optimisme نموذج #امتحان تجريبي #ثانية باك حر",
    "channel": "Chef Ma39ouda / الشاف معقودة",
    "duration": "5:58",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Œuvre 1 : Candide (Voltaire) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Œuvre 1 : Candide (Voltaire) » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:00",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "3:55",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux-1",
    "lessonSlug": "fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux",
    "youtubeId": "Ew0eAJm1O0Q",
    "title": "devoir#chapitre 1 et 2#il était une fois un vieux couple heureux#2bac#bac libreإمتحن نفسك#correction",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "9:19",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Œuvre 2 : Il était une fois un vieux couple heureux » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Œuvre 2 : Il était une fois un vieux couple heureux » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:05",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:10",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux-2",
    "lessonSlug": "fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux",
    "youtubeId": "9r9gwh0bsUQ",
    "title": "Il était une fois un vieux couple heureux–Exercices corrigés|Figure de style & registres littéraires",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "8:01",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Œuvre 2 : Il était une fois un vieux couple heureux » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Œuvre 2 : Il était une fois un vieux couple heureux » مع الحل خطوة بخطوة."
    },
    "titleAr": "Il était une fois un vieux couple heureux–Exercices corrigés|Figure de style & registres littéraires",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux-3",
    "lessonSlug": "fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux",
    "youtubeId": "ndzkoW95L2o",
    "title": "2bac il était une fois un vieux couple heureux contrôle N1 semestre 2 الفرض الأول الدورة التانية",
    "channel": "قناة المعرفة والعلم",
    "duration": "13:46",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Œuvre 2 : Il était une fois un vieux couple heureux » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Œuvre 2 : Il était une fois un vieux couple heureux » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-fr-uvre-3-le-pere-goriot-balzac-1",
    "lessonSlug": "fr-uvre-3-le-pere-goriot-balzac",
    "youtubeId": "s68Dg3IOymY",
    "title": "Le Père Goriot – Figures de style et registres littéraires | Exercices corrigés | 2ᵉ Bac & Bac Libre",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "8:35",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Œuvre 3 : Le Père Goriot (Balzac) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Œuvre 3 : Le Père Goriot (Balzac) » مع الحل خطوة بخطوة."
    },
    "titleAr": "Le Père Goriot – Figures de style et registres littéraires | Exercices corrigés | 2ᵉ Bac & Bac Libre",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-uvre-3-le-pere-goriot-balzac-2",
    "lessonSlug": "fr-uvre-3-le-pere-goriot-balzac",
    "youtubeId": "z-wDSrkRh1o",
    "title": "QUIZ – اختبار Le Père Goriot | 2ème Bac & باك ح",
    "channel": "Prof Rachid",
    "duration": "19:38",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Œuvre 3 : Le Père Goriot (Balzac) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Œuvre 3 : Le Père Goriot (Balzac) » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:30",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "12:55",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-fr-uvre-3-le-pere-goriot-balzac-3",
    "lessonSlug": "fr-uvre-3-le-pere-goriot-balzac",
    "youtubeId": "wOZ4aWX1A_8",
    "title": "Le père Goriot : correction d'examen #2_bac et bac_libre_2022",
    "channel": "Prof Youssef Talbi",
    "duration": "20:44",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Œuvre 3 : Le Père Goriot (Balzac) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Œuvre 3 : Le Père Goriot (Balzac) » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:40",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-fr-figures-1",
    "lessonSlug": "fr-figures",
    "youtubeId": "bcu0NimmQH0",
    "title": "Les figures de style exercice corrigé ",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "10:41",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Les figures de style » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Les figures de style » مع الحل خطوة بخطوة."
    },
    "titleAr": "Les figures de style exercice corrigé ",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-figures-2",
    "lessonSlug": "fr-figures",
    "youtubeId": "skANQt-D4OA",
    "title": "Exercices corrigés sur les figures de style et les registres littéraires–Candide#2bac et bac libre#",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "8:33",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Les figures de style » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Les figures de style » مع الحل خطوة بخطوة."
    },
    "titleAr": "Exercices corrigés sur les figures de style et les registres littéraires–Candide#2bac et bac libre#",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-figures-3",
    "lessonSlug": "fr-figures",
    "youtubeId": "bcu0NimmQH0",
    "title": "Les figures de style exercice corrigé",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "10:41",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Les figures de style » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Les figures de style » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:30",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-fr-langue-grammaire-temps-et-discours-1",
    "lessonSlug": "fr-langue-grammaire-temps-et-discours",
    "youtubeId": "bI3smUY0taM",
    "title": "révision#exercice + correction#registres littéraires#registres de langue#figures de style#discours#",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "13:59",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Langue : grammaire, temps et discours » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Langue : grammaire, temps et discours » مع الحل خطوة بخطوة."
    },
    "titleAr": "révision#exercice + correction#registres littéraires#registres de langue#figures de style#discours#",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-langue-grammaire-temps-et-discours-2",
    "lessonSlug": "fr-langue-grammaire-temps-et-discours",
    "youtubeId": "WuofP4UCt8k",
    "title": "🔥 L'Examen Régional#la Boîte à Merveilles#révision#cours de langue#figures de style#discours D et IN",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "9:36",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Langue : grammaire, temps et discours » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Langue : grammaire, temps et discours » مع الحل خطوة بخطوة."
    },
    "titleAr": "🔥 L'Examen Régional#la Boîte à Merveilles#révision#cours de langue#figures de style#discours D et IN",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-langue-grammaire-temps-et-discours-3",
    "lessonSlug": "fr-langue-grammaire-temps-et-discours",
    "youtubeId": "vAP-RzFGotY",
    "title": "Discours direct et indirect",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "11:23",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Langue : grammaire, temps et discours » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Langue : grammaire, temps et discours » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-fr-argumentatif-1",
    "lessonSlug": "fr-argumentatif",
    "youtubeId": "wZqqLK7VHHQ",
    "title": "🔥 Production Écrite : Quel Plan Choisir le Jour de l’Examen ? (Dialectique, Thématique, Concessif…)",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "4:51",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Production écrite : texte argumentatif » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Production écrite : texte argumentatif » مع الحل خطوة بخطوة."
    },
    "titleAr": "🔥 Production Écrite : Quel Plan Choisir le Jour de l’Examen ? (Dialectique, Thématique, Concessif…)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-argumentatif-2",
    "lessonSlug": "fr-argumentatif",
    "youtubeId": "h7nyp77g2n4",
    "title": "🎯 Région Fès-Meknès 2025 : Arguments puissants + exemples prêts à utiliser⚡ corrigé étape par étape",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "10:49",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Production écrite : texte argumentatif » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « Production écrite : texte argumentatif » مع الحل خطوة بخطوة."
    },
    "titleAr": "🎯 Région Fès-Meknès 2025 : Arguments puissants + exemples prêts à utiliser⚡ corrigé étape par étape",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-argumentatif-3",
    "lessonSlug": "fr-argumentatif",
    "youtubeId": "1gvz9A-lSNY",
    "title": "Le texte argumentatif : 2- comment rédiger le développement",
    "channel": "Bac-up français",
    "duration": "11:44",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Production écrite : texte argumentatif » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « Production écrite : texte argumentatif » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-histgeo-lesson-1-1",
    "lessonSlug": "histgeo-lesson-1",
    "youtubeId": "HBzLdqegMDQ",
    "title": "تمرين تطبيقي ( درس التحولات الاقتصادية و المالية...) السنة الأولى بكالوريا",
    "channel": "أستاذة مادة الاجتماعيات",
    "duration": "31:20",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: التحولات الاقتصادية والمالية والاجتماعية والفكرية — تمارين وحلول.",
      "ar": "تصحيح تمارين: التحولات الاقتصادية والمالية والاجتماعية والفكرية — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "10:20",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "20:40",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-histgeo-lesson-1-2",
    "lessonSlug": "histgeo-lesson-1",
    "youtubeId": "1r71ROc-CMs",
    "title": "موضوع مقالي لدرس التطورات الاقتصادية والمالية والاجتماعية و الفكرية الاستعداد للامتحان الجهوي 20/20",
    "channel": "Tanawi histoire",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: التحولات الاقتصادية والمالية والاجتماعية والفكرية — تمارين وحلول.",
      "ar": "تصحيح تمارين: التحولات الاقتصادية والمالية والاجتماعية والفكرية — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-1-3",
    "lessonSlug": "histgeo-lesson-1",
    "youtubeId": "FX65aEGK2ow",
    "title": "مقال حول التحولات الاقتصادية و التنافس الإمبريالي و الحرب العالمية الأولى، الامتحان الجهوي 2022",
    "channel": "said abouaanan",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: التحولات الاقتصادية والمالية والاجتماعية والفكرية — تمارين وحلول.",
      "ar": "تصحيح تمارين: التحولات الاقتصادية والمالية والاجتماعية والفكرية — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-2-1",
    "lessonSlug": "histgeo-lesson-2",
    "youtubeId": "d3vTeJbLuvo",
    "title": "الفرض 2 الدورة 1 نموذج 1 الاجتماعيات أولى باك جميع الشعب العلمية 2027",
    "channel": "Prof Mouad ED",
    "duration": "31:18",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » مع الحل خطوة بخطوة."
    },
    "titleAr": "الفرض 2 الدورة 1 نموذج 1 الاجتماعيات أولى باك جميع الشعب العلمية 2027",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-histgeo-lesson-2-2",
    "lessonSlug": "histgeo-lesson-2",
    "youtubeId": "xquOQr150D4",
    "title": "ماجبتيش مزيان فالفرض الأول؟ دير هادشي قبل الفرض الجاي (أولى باك)",
    "channel": "Prof Mouad ED",
    "duration": "3:25",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » مع الحل خطوة بخطوة."
    },
    "titleAr": "ماجبتيش مزيان فالفرض الأول؟ دير هادشي قبل الفرض الجاي (أولى باك)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-histgeo-lesson-2-3",
    "lessonSlug": "histgeo-lesson-2",
    "youtubeId": "a54dC58NyBk",
    "title": "الفرض 1 الدورة 1 التربية الإسلامية أولى باك جميع الشعب العلمية 2027 نموذج 2",
    "channel": "Prof Mouad ED",
    "duration": "58:53",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التنافس الإمبريالي واندلاع الحرب العالمية الأولى » مع الحل خطوة بخطوة."
    },
    "titleAr": "الفرض 1 الدورة 1 التربية الإسلامية أولى باك جميع الشعب العلمية 2027 نموذج 2",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-histgeo-1bac-monde-1",
    "lessonSlug": "histgeo-1bac-monde",
    "youtubeId": "NUxfDGmAxkM",
    "title": "الاجتماعيات أولى باك - التاريخ 6 : الحرب العالمية الثانية (الأسباب والنتائج) (التمارين)",
    "channel": "AlloSchool Maroc",
    "duration": "3:09:50",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: العالم من 1914 إلى 1945 — تمارين وحلول.",
      "ar": "تصحيح تمارين: العالم من 1914 إلى 1945 — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "1:02:40",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "2:05:15",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-histgeo-1bac-monde-2",
    "lessonSlug": "histgeo-1bac-monde",
    "youtubeId": "JOIknFfAC84",
    "title": "التحولات الاقتصادية والمالية والاجتماعية والفكرية في القرن 19",
    "channel": "قناة تفوق",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: العالم من 1914 إلى 1945 — تمارين وحلول.",
      "ar": "تصحيح تمارين: العالم من 1914 إلى 1945 — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-4-1",
    "lessonSlug": "histgeo-lesson-4",
    "youtubeId": "okT4qYVWoZg",
    "title": "حصة 65 تصحيح جهوي الإجتماعيات الجزء 1  الإشتغال على المبيان",
    "channel": "Prof Mouad ED",
    "duration": "1:12:29",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة 65 تصحيح جهوي الإجتماعيات الجزء 1  الإشتغال على المبيان",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-histgeo-lesson-4-2",
    "lessonSlug": "histgeo-lesson-4",
    "youtubeId": "1VklqJ6rM5w",
    "title": "واش تبدا الخدمة لــــ الجهوي 2026 من دابا ؟ ولا تركز على الفرض الثاني أولى باك",
    "channel": "Prof Mouad ED",
    "duration": "4:20",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح » مع الحل خطوة بخطوة."
    },
    "titleAr": "واش تبدا الخدمة لــــ الجهوي 2026 من دابا ؟ ولا تركز على الفرض الثاني أولى باك",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-histgeo-lesson-5-1",
    "lessonSlug": "histgeo-lesson-5",
    "youtubeId": "ge4JyaRyIL8",
    "title": "11. التاريخ: نظام الحماية بالمغرب والاستغلال الاستعماري (ج1): فرض الحماية والمقاومة المسلحة-أولى باك",
    "channel": "Madrassa",
    "duration": "8:49",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: نظام الحماية بالمغرب والاستغلال الاستعماري — تمارين وحلول.",
      "ar": "تصحيح تمارين: نظام الحماية بالمغرب والاستغلال الاستعماري — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:55",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:50",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-histgeo-lesson-5-2",
    "lessonSlug": "histgeo-lesson-5",
    "youtubeId": "ymKCvJ9Znkk",
    "title": "ملخص درس ( فرض الحماية على المغرب و الاستغلال الاستعماري) اولى باك علوم",
    "channel": "Amine louali",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: نظام الحماية بالمغرب والاستغلال الاستعماري — تمارين وحلول.",
      "ar": "تصحيح تمارين: نظام الحماية بالمغرب والاستغلال الاستعماري — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-5-3",
    "lessonSlug": "histgeo-lesson-5",
    "youtubeId": "mAtHHmV-sd4",
    "title": "تصحيح موضوع مقالي مركب بين درس الضغوط الاستعمارية على المغرب ونظام الحماية",
    "channel": "بوابة الاجتماعيات",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: نظام الحماية بالمغرب والاستغلال الاستعماري — تمارين وحلول.",
      "ar": "تصحيح تمارين: نظام الحماية بالمغرب والاستغلال الاستعماري — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-6-1",
    "lessonSlug": "histgeo-lesson-6",
    "youtubeId": "KX24RwE14WQ",
    "title": "المغرب : الكفاح من اجل الاستقلال واستكمال الوحدة الترابية - تمارين تطبيقية",
    "channel": "مدونة مادة الاجتماعيات الاستاذ فيصل الفيلاوي",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية — تمارين وحلول.",
      "ar": "تصحيح تمارين: نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-6-2",
    "lessonSlug": "histgeo-lesson-6",
    "youtubeId": "63UMZg5nJx0",
    "title": "نضال المغرب من أجل استكمال وحدته الترابية/ مقاربة قانونية وحقوقية/ صالح النشاط",
    "channel": "د. صالح النشاط ennachat salah",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية — تمارين وحلول.",
      "ar": "تصحيح تمارين: نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-7-1",
    "lessonSlug": "histgeo-lesson-7",
    "youtubeId": "hDZXGg4YAJw",
    "title": "تصحيح مقال حول مقاربات التنمية و التنمية البشرية بالمغرب، الاستعداد للامتحان الجهوي 2022",
    "channel": "said abouaanan",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: مفهوم التنمية والمجال المغربي — تمارين وحلول.",
      "ar": "تصحيح تمارين: مفهوم التنمية والمجال المغربي — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-7-2",
    "lessonSlug": "histgeo-lesson-7",
    "youtubeId": "FhelvmbNWQ8",
    "title": "تصحيح مقال حول التنمية و الموارد الطبيعية و البشرية بالمغرب، الاستعداد للامتحان الجهوي 2022",
    "channel": "said abouaanan",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: مفهوم التنمية والمجال المغربي — تمارين وحلول.",
      "ar": "تصحيح تمارين: مفهوم التنمية والمجال المغربي — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-8-1",
    "lessonSlug": "histgeo-lesson-8",
    "youtubeId": "1YlqtMWtpjQ",
    "title": "تصحيح موضوع مقالي مركب: سياسة إعداد التراب الوطني-التهيئة، الاستعداد للامتحان الجهوي، د 2021",
    "channel": "said abouaanan",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الاختيارات الكبرى لسياسة إعداد التراب الوطني — تمارين وحلول.",
      "ar": "تصحيح تمارين: الاختيارات الكبرى لسياسة إعداد التراب الوطني — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-8-2",
    "lessonSlug": "histgeo-lesson-8",
    "youtubeId": "uQNKbnyXN_g",
    "title": "2017اولى باكالوريا | الاختيارات الكبرى لسياسة اعداد التراب الوطني مع تصحيح امتحان",
    "channel": "9rayti book",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الاختيارات الكبرى لسياسة إعداد التراب الوطني — تمارين وحلول.",
      "ar": "تصحيح تمارين: الاختيارات الكبرى لسياسة إعداد التراب الوطني — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-9-1",
    "lessonSlug": "histgeo-lesson-9",
    "youtubeId": "QqTS2yOHo1w",
    "title": "تصحيح مقال حول مشكل الماء و ظاهرة التصحر في العالم العربي، الامتحان الجهوي 2022",
    "channel": "said abouaanan",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: العالم العربي : مشكل الماء وظاهرة التصحر — تمارين وحلول.",
      "ar": "تصحيح تمارين: العالم العربي : مشكل الماء وظاهرة التصحر — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-lesson-9-2",
    "lessonSlug": "histgeo-lesson-9",
    "youtubeId": "eBP-ewWD52Y",
    "title": "تصحيح موضوع مقالي عن التصحر بالعالم العربي، الاستعداد للامتحان الجهوي، د 2021",
    "channel": "said abouaanan",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: العالم العربي : مشكل الماء وظاهرة التصحر — تمارين وحلول.",
      "ar": "تصحيح تمارين: العالم العربي : مشكل الماء وظاهرة التصحر — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-yassine-1-1",
    "lessonSlug": "islamique-2bac-yassine-1",
    "youtubeId": "pGPa0q0MOcE",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "20:11",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الأول (الآيات 1 – 11) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الأول (الآيات 1 – 11) » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-1-2",
    "lessonSlug": "islamique-2bac-yassine-1",
    "youtubeId": "_Cu0lr-9C10",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل القسط - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "27:57",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الأول (الآيات 1 – 11) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الأول (الآيات 1 – 11) » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل القسط - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-2-1",
    "lessonSlug": "islamique-2bac-yassine-2",
    "youtubeId": "3dsZIhvZ7hY",
    "title": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "channel": "Prof Souhaib Moullah",
    "duration": "2:26",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الثاني (الآيات 12 – 28) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الثاني (الآيات 12 – 28) » مع الحل خطوة بخطوة."
    },
    "titleAr": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-2-2",
    "lessonSlug": "islamique-2bac-yassine-2",
    "youtubeId": "uReuYdhgujE",
    "title": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "channel": "Prof Souhaib Moullah",
    "duration": "19:00",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الثاني (الآيات 12 – 28) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الثاني (الآيات 12 – 28) » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-3-1",
    "lessonSlug": "islamique-2bac-yassine-3",
    "youtubeId": "Ohd7vtbFLJs",
    "title": "وضعيات في الزواج والطلاق 👪 المستوى الثالث 🔥 الاستعداد للامتحان الجهوي | أجي تنجح 👨🏻‍🎓",
    "channel": "Prof Souhaib Moullah",
    "duration": "11:19",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الثالث (الآيات 29 – 43) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الثالث (الآيات 29 – 43) » مع الحل خطوة بخطوة."
    },
    "titleAr": "وضعيات في الزواج والطلاق 👪 المستوى الثالث 🔥 الاستعداد للامتحان الجهوي | أجي تنجح 👨🏻‍🎓",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-3-2",
    "lessonSlug": "islamique-2bac-yassine-3",
    "youtubeId": "3dsZIhvZ7hY",
    "title": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "channel": "Prof Souhaib Moullah",
    "duration": "2:26",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الثالث (الآيات 29 – 43) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الثالث (الآيات 29 – 43) » مع الحل خطوة بخطوة."
    },
    "titleAr": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-4-1",
    "lessonSlug": "islamique-2bac-yassine-4",
    "youtubeId": "3dsZIhvZ7hY",
    "title": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "channel": "Prof Souhaib Moullah",
    "duration": "2:26",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الرابع (الآيات 44 – 53) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الرابع (الآيات 44 – 53) » مع الحل خطوة بخطوة."
    },
    "titleAr": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-4-2",
    "lessonSlug": "islamique-2bac-yassine-4",
    "youtubeId": "uReuYdhgujE",
    "title": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "channel": "Prof Souhaib Moullah",
    "duration": "19:00",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الرابع (الآيات 44 – 53) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الرابع (الآيات 44 – 53) » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-5-1",
    "lessonSlug": "islamique-2bac-yassine-5",
    "youtubeId": "3dsZIhvZ7hY",
    "title": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "channel": "Prof Souhaib Moullah",
    "duration": "2:26",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الخامس (الآيات 54 – 67) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الخامس (الآيات 54 – 67) » مع الحل خطوة بخطوة."
    },
    "titleAr": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-5-2",
    "lessonSlug": "islamique-2bac-yassine-5",
    "youtubeId": "uReuYdhgujE",
    "title": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "channel": "Prof Souhaib Moullah",
    "duration": "19:00",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء الخامس (الآيات 54 – 67) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء الخامس (الآيات 54 – 67) » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-6-1",
    "lessonSlug": "islamique-2bac-yassine-6",
    "youtubeId": "3dsZIhvZ7hY",
    "title": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "channel": "Prof Souhaib Moullah",
    "duration": "2:26",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء السادس (الآيات 68 – 82) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء السادس (الآيات 68 – 82) » مع الحل خطوة بخطوة."
    },
    "titleAr": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-yassine-6-2",
    "lessonSlug": "islamique-2bac-yassine-6",
    "youtubeId": "uReuYdhgujE",
    "title": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "channel": "Prof Souhaib Moullah",
    "duration": "19:00",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يس : الجزء السادس (الآيات 68 – 82) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يس : الجزء السادس (الآيات 68 – 82) » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-aqida-tawhid-1",
    "lessonSlug": "islamique-2bac-aqida-tawhid",
    "youtubeId": "g-hwde0kJBw",
    "title": "مستوى الثانية باكالوريا / مدخل التزكية / درس التوحيد والحرية",
    "channel": "قناة الأستاذ لحبيب رتباني",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: التوحيد والحرية — تمارين وحلول.",
      "ar": "تصحيح تمارين: التوحيد والحرية — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-aqida-tawhid-2",
    "lessonSlug": "islamique-2bac-aqida-tawhid",
    "youtubeId": "p58vpfMnpf8",
    "title": "درس التوحيد والحرية حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أفضل ملخص | باك 2025",
    "channel": "منصة النجاح للدعم المدرسي | Ennajah Education",
    "duration": "15:29",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: التوحيد والحرية — تمارين وحلول.",
      "ar": "تصحيح تمارين: التوحيد والحرية — تمارين وحلول."
    },
    "titleAr": "درس التوحيد والحرية حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أفضل ملخص | باك 2025",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-aqida-ilhad-1",
    "lessonSlug": "islamique-2bac-aqida-ilhad",
    "youtubeId": "1zQ8_eA4IuI",
    "title": "مدخل التزكية (2) | الإلحاد بين الوهم والحقيقة | الثانية باك | وفق الإطار المرجعي",
    "channel": "الأستاذ عبدالله كميدي",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الإلحاد بين الوهم والحقيقة — تمارين وحلول.",
      "ar": "تصحيح تمارين: الإلحاد بين الوهم والحقيقة — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-aqida-ilhad-2",
    "lessonSlug": "islamique-2bac-aqida-ilhad",
    "youtubeId": "37xMTYlJ42k",
    "title": "درس الإلحاد بين الوهم و الحقيقة حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار| أفضل ملخص |",
    "channel": "منصة النجاح للدعم المدرسي | Ennajah Education",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الإلحاد بين الوهم والحقيقة — تمارين وحلول.",
      "ar": "تصحيح تمارين: الإلحاد بين الوهم والحقيقة — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-aqida-nazar-1",
    "lessonSlug": "islamique-2bac-aqida-nazar",
    "youtubeId": "fuI5lYAql-0",
    "title": "مدخل التزكية: النظر والتفكير سبيل العلم والايمان (2باك أحرار)",
    "channel": "الأستاذ أحمد نادي prof ahmed nadi",
    "duration": "22:33",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: النظر والتفكر سبيل العلم والإيمان — تمارين وحلول.",
      "ar": "تصحيح تمارين: النظر والتفكر سبيل العلم والإيمان — تمارين وحلول."
    },
    "titleAr": "مدخل التزكية: النظر والتفكير سبيل العلم والايمان (2باك أحرار)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-aqida-nazar-2",
    "lessonSlug": "islamique-2bac-aqida-nazar",
    "youtubeId": "rr1ESrtNOKI",
    "title": "النظر والتفكر سبيل العلم والإيمان | حسب الإطار المرجعي | التربية الإسلامية بكالوريا | أفضل ملخص",
    "channel": "منصة النجاح للدعم المدرسي | Ennajah Education",
    "duration": "13:37",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: النظر والتفكر سبيل العلم والإيمان — تمارين وحلول.",
      "ar": "تصحيح تمارين: النظر والتفكر سبيل العلم والإيمان — تمارين وحلول."
    },
    "titleAr": "النظر والتفكر سبيل العلم والإيمان | حسب الإطار المرجعي | التربية الإسلامية بكالوريا | أفضل ملخص",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-aqida-quran-1",
    "lessonSlug": "islamique-2bac-aqida-quran",
    "youtubeId": "3dsZIhvZ7hY",
    "title": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "channel": "Prof Souhaib Moullah",
    "duration": "2:26",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « القرآن الكريم منهج حياة » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « القرآن الكريم منهج حياة » مع الحل خطوة بخطوة."
    },
    "titleAr": "تشويقة سلسلة قناديل القرآن 🌙 آيات وهدايات 🌙",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-aqida-quran-2",
    "lessonSlug": "islamique-2bac-aqida-quran",
    "youtubeId": "uReuYdhgujE",
    "title": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "channel": "Prof Souhaib Moullah",
    "duration": "19:00",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « القرآن الكريم منهج حياة » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « القرآن الكريم منهج حياة » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-iqtida-ikmal-1",
    "lessonSlug": "islamique-2bac-iqtida-ikmal",
    "youtubeId": "H8rGrEdnbGg",
    "title": "درس إكمال الدين ووفاة الرسول حسب الإطار المرجعي | التربية الإسلامية بكالوريا أحرار | أجي تنجح 🔥👨🏻‍🎓",
    "channel": "Prof Souhaib Moullah",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: إكمال الدين ووفاة الرسول ﷺ — تمارين وحلول.",
      "ar": "تصحيح تمارين: إكمال الدين ووفاة الرسول ﷺ — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-iqtida-ikmal-2",
    "lessonSlug": "islamique-2bac-iqtida-ikmal",
    "youtubeId": "K0X2XzZYQEQ",
    "title": "ملخص الدرس 2: إكمال الدين ووفاة الرسول ﷺ | للسنة الثانية بكالوريا",
    "channel": "همسات أم جويرية",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: إكمال الدين ووفاة الرسول ﷺ — تمارين وحلول.",
      "ar": "تصحيح تمارين: إكمال الدين ووفاة الرسول ﷺ — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-iqtida-kamal-1",
    "lessonSlug": "islamique-2bac-iqtida-kamal",
    "youtubeId": "yPioBz3bi1c",
    "title": "مراجعة شاملة لمجزوءة الوضع البشري قبل الامتحان الوطني 🎁 مادة الفلسفة ثانية بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "42:15",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الرسول ﷺ نموذج الكمال البشري » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الرسول ﷺ نموذج الكمال البشري » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة شاملة لمجزوءة الوضع البشري قبل الامتحان الوطني 🎁 مادة الفلسفة ثانية بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-iqtida-kamal-2",
    "lessonSlug": "islamique-2bac-iqtida-kamal",
    "youtubeId": "12MvLtRcjzs",
    "title": "الرسول صلى الله عليه و سلم نموذج الكمال البشري /حسب الإطار المرجعي /جميع الشعب / بكالوريا أحرار 2025",
    "channel": "منصة النجاح للدعم المدرسي | Ennajah Education",
    "duration": "7:57",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الرسول ﷺ نموذج الكمال البشري — تمارين وحلول.",
      "ar": "تصحيح تمارين: الرسول ﷺ نموذج الكمال البشري — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:35",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:15",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-islamique-2bac-iqtida-ali-1",
    "lessonSlug": "islamique-2bac-iqtida-ali",
    "youtubeId": "d5QKDF3jqUo",
    "title": "تدرَّب على طريقة الإجابة 🏆 تصحيح امتحان جهوي مع في مادة التربية الإسلامية🎁 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "47:21",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « نماذج للتأسي : علي بن أبي طالب » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « نماذج للتأسي : علي بن أبي طالب » مع الحل خطوة بخطوة."
    },
    "titleAr": "تدرَّب على طريقة الإجابة 🏆 تصحيح امتحان جهوي مع في مادة التربية الإسلامية🎁 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-iqtida-ali-2",
    "lessonSlug": "islamique-2bac-iqtida-ali",
    "youtubeId": "grIenao1TSs",
    "title": "نماذج للتأسي: علي كرم الله وجهه وزينة القوة والعلم / مدخل الاقتداء / دروس التربية الإسلامية باك 2025",
    "channel": "منصة النجاح للدعم المدرسي | Ennajah Education",
    "duration": "12:06",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: نماذج للتأسي : علي بن أبي طالب — تمارين وحلول.",
      "ar": "تصحيح تمارين: نماذج للتأسي : علي بن أبي طالب — تمارين وحلول."
    },
    "titleAr": "نماذج للتأسي: علي كرم الله وجهه وزينة القوة والعلم / مدخل الاقتداء / دروس التربية الإسلامية باك 2025",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-iqtida-wajib-1",
    "lessonSlug": "islamique-2bac-iqtida-wajib",
    "youtubeId": "zP3vQaHNUP4",
    "title": "واجبنا نحو الرسول صلى الله عليه وسلم حسب الإطار المرجعي | التربية الإسلامية باك أحرار | جميع الشعب",
    "channel": "منصة النجاح للدعم المدرسي | Ennajah Education",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: واجبنا نحو الرسول ﷺ — تمارين وحلول.",
      "ar": "تصحيح تمارين: واجبنا نحو الرسول ﷺ — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-iqtida-wajib-2",
    "lessonSlug": "islamique-2bac-iqtida-wajib",
    "youtubeId": "L5U0rgQ2xoo",
    "title": "واجبنا نحو الرسول صلى الله عليه وسلم الثانية باك",
    "channel": "الأستاذ أحمد نادي prof ahmed nadi",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: واجبنا نحو الرسول ﷺ — تمارين وحلول.",
      "ar": "تصحيح تمارين: واجبنا نحو الرسول ﷺ — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-istijaba-khasais-1",
    "lessonSlug": "islamique-2bac-istijaba-khasais",
    "youtubeId": "aoWb_QYqUJc",
    "title": "طريقة استخراج القضية وبناء الموقف وصيغة أسئلة التربية الإسلامية في الامتحان الجهوي | أجي تنجح 🤩",
    "channel": "Prof Souhaib Moullah",
    "duration": "46:16",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الخصائص العامة للشريعة الإسلامية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الخصائص العامة للشريعة الإسلامية » مع الحل خطوة بخطوة."
    },
    "titleAr": "طريقة استخراج القضية وبناء الموقف وصيغة أسئلة التربية الإسلامية في الامتحان الجهوي | أجي تنجح 🤩",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-istijaba-khasais-2",
    "lessonSlug": "islamique-2bac-istijaba-khasais",
    "youtubeId": "3EFCa7Oavrk",
    "title": "نصائح لابد تسمعها قبل الامتحان الجهوي في مادة التربية الإسلامية ⏰️✅️",
    "channel": "Prof Souhaib Moullah",
    "duration": "32:41",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الخصائص العامة للشريعة الإسلامية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الخصائص العامة للشريعة الإسلامية » مع الحل خطوة بخطوة."
    },
    "titleAr": "نصائح لابد تسمعها قبل الامتحان الجهوي في مادة التربية الإسلامية ⏰️✅️",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-istijaba-maqasid-1",
    "lessonSlug": "islamique-2bac-istijaba-maqasid",
    "youtubeId": "Q2LMa9fGfuM",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل الاستجابة - التربية الإسلامية ⬆️ أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "37:38",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مقاصد الشريعة الإسلامية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مقاصد الشريعة الإسلامية » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل الاستجابة - التربية الإسلامية ⬆️ أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-istijaba-maqasid-2",
    "lessonSlug": "islamique-2bac-istijaba-maqasid",
    "youtubeId": "-IyPvhJ3mFk",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل الاقتداء - التربية الإسلامية ⬆️ أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "35:15",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مقاصد الشريعة الإسلامية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مقاصد الشريعة الإسلامية » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل الاقتداء - التربية الإسلامية ⬆️ أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-istijaba-ijtihad-1",
    "lessonSlug": "islamique-2bac-istijaba-ijtihad",
    "youtubeId": "gYVdmROO-ew",
    "title": "الاجتهاد والتجديد وفق الإطار المرجعي | التربية الإسلامية باك أحرار | جميع الشعب/ الثانية بكالوريا",
    "channel": "منصة النجاح للدعم المدرسي | Ennajah Education",
    "duration": "16:51",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: الاجتهاد والتجديد — تمارين وحلول.",
      "ar": "تصحيح تمارين: الاجتهاد والتجديد — تمارين وحلول."
    },
    "titleAr": "الاجتهاد والتجديد وفق الإطار المرجعي | التربية الإسلامية باك أحرار | جميع الشعب/ الثانية بكالوريا",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-istijaba-ijtihad-2",
    "lessonSlug": "islamique-2bac-istijaba-ijtihad",
    "youtubeId": "YsaHTZWY-oA",
    "title": "الدرس 3: الاجتهاد والتجديد (مدخل الاستجابة)",
    "channel": "الأستاذ ياسين بوشفرة",
    "duration": "5:43",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: الاجتهاد والتجديد — تمارين وحلول.",
      "ar": "تصحيح تمارين: الاجتهاد والتجديد — تمارين وحلول."
    },
    "titleAr": "الدرس 3: الاجتهاد والتجديد (مدخل الاستجابة)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-2bac-istijaba-nass-1",
    "lessonSlug": "islamique-2bac-istijaba-nass",
    "youtubeId": "kNNeBXDjGi0",
    "title": "سلسلة ملخصات التربية الإسلامية (2bac) : ضوابط فهم النص الشرعي (القران و السنة )",
    "channel": "منعم العزوزي",
    "duration": "10:44",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: ضوابط فهم النص الشرعي — تمارين وحلول.",
      "ar": "تصحيح تمارين: ضوابط فهم النص الشرعي — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:35",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:05",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-islamique-2bac-istijaba-nass-2",
    "lessonSlug": "islamique-2bac-istijaba-nass",
    "youtubeId": "Q0DnHvYDqCI",
    "title": "ضوابط فهم النص الشرعي القرآن الكريم و السنة النبوية حسب الإطار المرجعي / التربية الإسلامية بكالوريا",
    "channel": "منصة النجاح للدعم المدرسي | Ennajah Education",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: ضوابط فهم النص الشرعي — تمارين وحلول.",
      "ar": "تصحيح تمارين: ضوابط فهم النص الشرعي — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-qist-allah-1",
    "lessonSlug": "islamique-2bac-qist-allah",
    "youtubeId": "xswx6DLDaGU",
    "title": "سلسلة ملخصات التربية الإسلامية (2bac) : حق الله / الاعتزاز بالاسلام",
    "channel": "منعم العزوزي",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: حق الله : الاعتزاز بالإسلام — تمارين وحلول.",
      "ar": "تصحيح تمارين: حق الله : الاعتزاز بالإسلام — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-qist-allah-2",
    "lessonSlug": "islamique-2bac-qist-allah",
    "youtubeId": "RmoCHF4rI6Y",
    "title": "تصحيح عبارات شنيعة في حق الله جل وعلا الشيخ محمد بن صالح العثيمين",
    "channel": "يوسف فارس",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: حق الله : الاعتزاز بالإسلام — تمارين وحلول.",
      "ar": "تصحيح تمارين: حق الله : الاعتزاز بالإسلام — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-qist-nafs-1",
    "lessonSlug": "islamique-2bac-qist-nafs",
    "youtubeId": "JXIXujhQPXM",
    "title": "سلسلة ملخصات التربية الإسلامية (2bac) : حق النفس / التوسط و الاعتدال",
    "channel": "منعم العزوزي",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: حق النفس : التوسط والاعتدال — تمارين وحلول.",
      "ar": "تصحيح تمارين: حق النفس : التوسط والاعتدال — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-qist-nafs-2",
    "lessonSlug": "islamique-2bac-qist-nafs",
    "youtubeId": "iY5wrvjZrYM",
    "title": "مدخل القسط: 2. حق النفس: التوسط والاعتدال 2باك أحرار",
    "channel": "الأستاذ أحمد نادي prof ahmed nadi",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: حق النفس : التوسط والاعتدال — تمارين وحلول.",
      "ar": "تصحيح تمارين: حق النفس : التوسط والاعتدال — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-lesson-22-1",
    "lessonSlug": "islamique-lesson-22",
    "youtubeId": "sefK-ZznOXE",
    "title": "ملخص درس حق البيئة: التوسط والاعتدال في استغلال البيئة حسب الإطار المرجعي",
    "channel": "مجتهد - Mujtahid",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: حق البيئة : التوسط والاعتدال في استغلال البيئة — تمارين وحلول.",
      "ar": "تصحيح تمارين: حق البيئة : التوسط والاعتدال في استغلال البيئة — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-lesson-22-2",
    "lessonSlug": "islamique-lesson-22",
    "youtubeId": "dBJK1E_FGDA",
    "title": "التربية الاسلامية، مدخل القسط: حق البيئة: التوسط والاعتدال في استغلال البيئة",
    "channel": "MEJLI TUBE Formation & consulting",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: حق البيئة : التوسط والاعتدال في استغلال البيئة — تمارين وحلول.",
      "ar": "تصحيح تمارين: حق البيئة : التوسط والاعتدال في استغلال البيئة — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-2bac-hikma-rahma-1",
    "lessonSlug": "islamique-2bac-hikma-rahma",
    "youtubeId": "ZBmU31kPUJU",
    "title": "🔴مادة التربية الإسلامية|| الرحمة والرفق- تصحيح التمرين 02 / السيرة النبوية(وفق الإطار المرجعي)",
    "channel": "قِطاف يسون",
    "duration": "1:05:39",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: التصوف : الرحمة والرفق — تمارين وحلول.",
      "ar": "تصحيح تمارين: التصوف : الرحمة والرفق — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "21:40",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "43:20",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-islamique-2bac-hikma-rahma-2",
    "lessonSlug": "islamique-2bac-hikma-rahma",
    "youtubeId": "t8tUlk1FQl4",
    "title": "مدخل الحكمة: 2. الرحمة والرفق (2باك أحرار)",
    "channel": "الأستاذ أحمد نادي prof ahmed nadi",
    "duration": "9:56",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: التصوف : الرحمة والرفق — تمارين وحلول.",
      "ar": "تصحيح تمارين: التصوف : الرحمة والرفق — تمارين وحلول."
    },
    "titleAr": "مدخل الحكمة: 2. الرحمة والرفق (2باك أحرار)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-traduction-math-pc-svt-1",
    "lessonSlug": "traduction-math-pc-svt",
    "youtubeId": "S6ex56zRMUk",
    "title": "المصطلحات العلمية — تمارين المصطلحات الخاصة بمادة الترجمة (باك حر)",
    "channel": "Math et Info",
    "duration": "9:36",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) — تمارين وحلول.",
      "ar": "تصحيح تمارين: المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) — تمارين وحلول."
    },
    "titleAr": "المصطلحات العلمية — تمارين المصطلحات الخاصة بمادة الترجمة (باك حر)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-traduction-math-pc-svt-2",
    "lessonSlug": "traduction-math-pc-svt",
    "youtubeId": "4CCVqZEszxQ",
    "title": "المصطلحات العلمية — تمارين مصطلحات علوم الحياة والأرض مادة الترجمة باك حر الجزء الثاني",
    "channel": "Math et Info",
    "duration": "34:11",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) — تمارين وحلول.",
      "ar": "تصحيح تمارين: المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) — تمارين وحلول."
    },
    "titleAr": "المصطلحات العلمية — تمارين مصطلحات علوم الحياة والأرض مادة الترجمة باك حر الجزء الثاني",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-traduction-lesson-2-1",
    "lessonSlug": "traduction-lesson-2",
    "youtubeId": "5hWA5mjiq6k",
    "title": "بنية الجملة العلمية وأدوات الربط — تمارين الترجمة باك حر",
    "channel": "Math et Info",
    "duration": "9:34",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: بنية الجملة العلمية وأدوات الربط — تمارين وحلول.",
      "ar": "تصحيح تمارين: بنية الجملة العلمية وأدوات الربط — تمارين وحلول."
    },
    "titleAr": "بنية الجملة العلمية وأدوات الربط — تمارين الترجمة باك حر",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-traduction-lesson-2-2",
    "lessonSlug": "traduction-lesson-2",
    "youtubeId": "PBFQ6rOG0ig",
    "title": "بنية الجملة العلمية وأدوات الربط — تمارين ترجمة نص مادة الترجمة باك حر الجزء الثاني",
    "channel": "Math et Info",
    "duration": "14:46",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: بنية الجملة العلمية وأدوات الربط — تمارين وحلول.",
      "ar": "تصحيح تمارين: بنية الجملة العلمية وأدوات الربط — تمارين وحلول."
    },
    "titleAr": "بنية الجملة العلمية وأدوات الربط — تمارين ترجمة نص مادة الترجمة باك حر الجزء الثاني",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-traduction-lesson-3-1",
    "lessonSlug": "traduction-lesson-3",
    "youtubeId": "a1oMJY60C4c",
    "title": "ترجمة نصوص علمية تطبيقية — باك حر 2022 : تمارين من امتحانات مادة الترجمة الجزء 1",
    "channel": "Math et Info",
    "duration": "2:26",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: ترجمة نصوص علمية تطبيقية — تمارين وحلول.",
      "ar": "تصحيح تمارين: ترجمة نصوص علمية تطبيقية — تمارين وحلول."
    },
    "titleAr": "ترجمة نصوص علمية تطبيقية — باك حر 2022 : تمارين من امتحانات مادة الترجمة الجزء 1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-traduction-lesson-3-2",
    "lessonSlug": "traduction-lesson-3",
    "youtubeId": "d1lzLVZWsAA",
    "title": "ترجمة نصوص علمية تطبيقية — باك حر 2022 : تمارين من امتحانات مادة الترجمة الجزء 2",
    "channel": "Math et Info",
    "duration": "3:15",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: ترجمة نصوص علمية تطبيقية — تمارين وحلول.",
      "ar": "تصحيح تمارين: ترجمة نصوص علمية تطبيقية — تمارين وحلول."
    },
    "titleAr": "ترجمة نصوص علمية تطبيقية — باك حر 2022 : تمارين من امتحانات مادة الترجمة الجزء 2",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-sm-structures-algebriques-1",
    "lessonSlug": "sm-structures-algebriques",
    "youtubeId": "s3AD_cYHhb8",
    "title": "Structures Algébriques - Groupes Anneau et Corps - 2 Bac SM - [Exercice 9]",
    "channel": "Math & Phys",
    "duration": "19:23",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Structures algébriques : groupes, anneaux, corps » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « البنى الجبرية: الزمر والحلقات والحقول » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "12:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-sm-structures-algebriques-2",
    "lessonSlug": "sm-structures-algebriques",
    "youtubeId": "xSYuuxsBf4c",
    "title": "Structures Algébriques - Groupes Anneau et Corps - 2 Bac SM - [Exercice 10]",
    "channel": "Math & Phys",
    "duration": "42:13",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Structures algébriques : groupes, anneaux, corps » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « البنى الجبرية: الزمر والحلقات والحقول » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "13:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "27:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-sm-arithmetique-z-1",
    "lessonSlug": "sm-arithmetique-z",
    "youtubeId": "lgjqXDyzbxc",
    "title": "Examen National 2023 SM - Arithmétique dans Z - Petit Théorème de Fermat - 2 Bac SM",
    "channel": "Math & Phys",
    "duration": "31:23",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Arithmétique dans Z » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الحسابيات في ℤ » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "10:20",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "20:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-sm-arithmetique-z-2",
    "lessonSlug": "sm-arithmetique-z",
    "youtubeId": "m1aS_rcPhDM",
    "title": "Arithmétique dans Z - Les Nombres Premiers - Théorème de Wilson - 2 Bac SM - [Exercice 39]",
    "channel": "Math & Phys",
    "duration": "36:48",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Arithmétique dans Z » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الحسابيات في ℤ » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "12:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "24:15",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-sm-espaces-vectoriels-1",
    "lessonSlug": "sm-espaces-vectoriels",
    "youtubeId": "3OkjW27tzmU",
    "title": "Correction || Examen national 2024 || Géométrie dans l'espace",
    "channel": "Mustapha Aderdour",
    "duration": "30:43",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Espaces vectoriels » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الفضاءات المتجهة » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2024 || Géométrie dans l'espace",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-sm-espaces-vectoriels-2",
    "lessonSlug": "sm-espaces-vectoriels",
    "youtubeId": "Gm7NIeoLHHA",
    "title": "Correction || Examen national 2023 || La géométrie dans l'espace",
    "channel": "Mustapha Aderdour",
    "duration": "47:46",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Espaces vectoriels » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الفضاءات المتجهة » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2023 || La géométrie dans l'espace",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-sm-probabilites-avance-1",
    "lessonSlug": "sm-probabilites-avance",
    "youtubeId": "WTwBDBjhEGw",
    "title": "les probabilités. séance 7. 2Bac sciences. la variable aléatoire (examen rattrapage 2013)",
    "channel": "Math Varié",
    "duration": "19:33",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Probabilités avancées (SM) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الاحتمالات المتقدمة » مع الحل خطوة بخطوة."
    },
    "titleAr": "les probabilités. séance 7. 2Bac sciences. la variable aléatoire (examen rattrapage 2013)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-sm-probabilites-avance-2",
    "lessonSlug": "sm-probabilites-avance",
    "youtubeId": "XkOIKiVKDyI",
    "title": "les probabilités. séance 10. 2Bac sciences. Examen rattrapage 2016",
    "channel": "Math Varié",
    "duration": "15:00",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Probabilités avancées (SM) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الاحتمالات المتقدمة » مع الحل خطوة بخطوة."
    },
    "titleAr": "les probabilités. séance 10. 2Bac sciences. Examen rattrapage 2016",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-si-analyse-fonctionnelle-1",
    "lessonSlug": "si-analyse-fonctionnelle",
    "youtubeId": "7ibgzRmKz5A",
    "title": "Analyse fonctionnelle exercices corrigés si",
    "channel": "math-aero",
    "duration": "46:09",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « SI — Analyse fonctionnelle » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علوم المهندس: التحليل الوظيفي » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "15:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "30:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-si-analyse-fonctionnelle-2",
    "lessonSlug": "si-analyse-fonctionnelle",
    "youtubeId": "OuvWSPuSYQY",
    "title": "Exercices corrigés — Correction Exam 2017 RATT Part 2 Analyse fonctionnelle",
    "channel": "قسم التميز / Class of Excellence",
    "duration": "13:27",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « SI — Analyse fonctionnelle » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علوم المهندس: التحليل الوظيفي » مع الحل خطوة بخطوة."
    },
    "titleAr": "Exercices corrigés — Correction Exam 2017 RATT Part 2 Analyse fonctionnelle",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-si-analyse-fonctionnelle-3",
    "lessonSlug": "si-analyse-fonctionnelle",
    "youtubeId": "rdVxhRr_Aoc",
    "title": "Corrigé examen national 2026 2SMB - Analyse Fonctionnelle - bête a cornes - pieuvre - FAST",
    "channel": "Sciences de l'Ingénieur",
    "duration": "19:40",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « SI — Analyse fonctionnelle » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علوم المهندس: التحليل الوظيفي » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:30",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:00",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-si-chaine-energie-1",
    "lessonSlug": "si-chaine-energie",
    "youtubeId": "DIAUcE2t8eE",
    "title": "Chaine Energie | Alimenter : Cours et Exercices d'application",
    "channel": "Sciences de l'Ingénieur",
    "duration": "9:33",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « SI — Chaîne d'énergie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علوم المهندس: سلسلة الطاقة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-si-chaine-energie-2",
    "lessonSlug": "si-chaine-energie",
    "youtubeId": "9p3BgON0jjE",
    "title": "Chaine Energie : La fonction Transmettre, partie 1/2",
    "channel": "SI Faciles",
    "duration": "41:28",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « SI — Chaîne d'énergie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علوم المهندس: سلسلة الطاقة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "13:40",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "27:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-si-chaine-energie-3",
    "lessonSlug": "si-chaine-energie",
    "youtubeId": "qN-nC9kndPg",
    "title": "Fonction Alimenter cours sciences de l'ingénieur SM-B (partie 1)",
    "channel": "Sciences de l'ingénieur (@SI_2bac)",
    "duration": "8:43",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « SI — Chaîne d'énergie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علوم المهندس: سلسلة الطاقة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-si-chaine-information-1",
    "lessonSlug": "si-chaine-information",
    "youtubeId": "CJd5V1gNT08",
    "title": "Acquérir | Capteurs : Cours + Exercices d'application",
    "channel": "Sciences de l'Ingénieur",
    "duration": "",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « SI — Chaîne d'information » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علوم المهندس: سلسلة الإخبار » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-si-chaine-information-2",
    "lessonSlug": "si-chaine-information",
    "youtubeId": "_iITLeERqNA",
    "title": "chaine d'information et d'énergie exercice Fonction traiter SM SI",
    "channel": "math-aero",
    "duration": "36:49",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « SI — Chaîne d'information » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علوم المهندس: سلسلة الإخبار » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-eco-agregats-comptabilite-nationale-1",
    "lessonSlug": "eco-agregats-comptabilite-nationale",
    "youtubeId": "hDrvYE1AApw",
    "title": "Exercice 1 – Les agrégats de la comptabilité nationale | 2e BAC SE SGC",
    "channel": "Prof MJID - Bac Eco",
    "duration": "11:20",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Agrégats de la comptabilité nationale » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « مجاميع المحاسبة الوطنية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-agregats-comptabilite-nationale-2",
    "lessonSlug": "eco-agregats-comptabilite-nationale",
    "youtubeId": "mVAt8x-GEXE",
    "title": "exercices corrigés sur les agrégats de la comptabilité nationale",
    "channel": "LAF ECO",
    "duration": "10:42",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Agrégats de la comptabilité nationale » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « مجاميع المحاسبة الوطنية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:30",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-agregats-comptabilite-nationale-3",
    "lessonSlug": "eco-agregats-comptabilite-nationale",
    "youtubeId": "EMeUs6eeF1U",
    "title": "Exercice 1 – Les agrégats de la comptabilité nationale | 2e BAC SE SGC",
    "channel": "Prof MJID - Bac Eco",
    "duration": "6:31",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Agrégats de la comptabilité nationale » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « مجاميع المحاسبة الوطنية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "4:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-regulation-marche-1",
    "lessonSlug": "eco-regulation-marche",
    "youtubeId": "JsnE9SuDfHk",
    "title": "La régulation par le marché + Correction de l'examen national 2025 session normale + Application",
    "channel": "Ecobac",
    "duration": "20:36",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Régulation par le marché » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الضبط عبر السوق » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:35",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-regulation-marche-2",
    "lessonSlug": "eco-regulation-marche",
    "youtubeId": "39h6r1lJUrw",
    "title": "3 exercices corrigés : examen 2013 : marché, régulation par le marché,examen 2017 R.par le marché",
    "channel": "Amine Nasrallah",
    "duration": "52:15",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Régulation par le marché » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الضبط عبر السوق » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "17:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "34:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-regulation-marche-3",
    "lessonSlug": "eco-regulation-marche",
    "youtubeId": "5NiiQnkOnx0",
    "title": "2BAC Économie générale : Les régimes du marché ( Exercice corrigé )",
    "channel": "Prof Youssef",
    "duration": "7:14",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Régulation par le marché » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الضبط عبر السوق » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "4:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-monnaie-politique-monetaire-1",
    "lessonSlug": "eco-monnaie-politique-monetaire",
    "youtubeId": "NGc1wSqMNi8",
    "title": "2BAC Economie générale : Exercice corrigé sur la politique monétaire",
    "channel": "Prof Youssef",
    "duration": "11:18",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Monnaie et politique monétaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « النقود والسياسة النقدية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:25",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-monnaie-politique-monetaire-2",
    "lessonSlug": "eco-monnaie-politique-monetaire",
    "youtubeId": "3JIBrpVLSuw",
    "title": "2BAC Économie générale : politique monétaire ( Examen national 2021)",
    "channel": "Prof Youssef",
    "duration": "8:45",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Monnaie et politique monétaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « النقود والسياسة النقدية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-monnaie-politique-monetaire-3",
    "lessonSlug": "eco-monnaie-politique-monetaire",
    "youtubeId": "9RbCN7pWVLY",
    "title": "Partie 2 Chapitre 5 La politique monétaire Exercice 4",
    "channel": "Prof Abderrahim éco",
    "duration": "22:22",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Monnaie et politique monétaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « النقود والسياسة النقدية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "7:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "14:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-politique-budgetaire-1",
    "lessonSlug": "eco-politique-budgetaire",
    "youtubeId": "juGZoYsf-a4",
    "title": "2BAC Économie générale : Exercice corrigé ( La politique budgétaire )",
    "channel": "Prof Youssef",
    "duration": "7:23",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Politique budgétaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « السياسة الميزانية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "4:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-politique-budgetaire-2",
    "lessonSlug": "eco-politique-budgetaire",
    "youtubeId": "Waje2HofKSU",
    "title": "2BAC Économie générale : Exercice corrigé sur la politique budgétaire",
    "channel": "Prof Youssef",
    "duration": "8:19",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Politique budgétaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « السياسة الميزانية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-politique-budgetaire-3",
    "lessonSlug": "eco-politique-budgetaire",
    "youtubeId": "EpIHNaR_0fI",
    "title": "2BAC Économie générale : Exercice sur la politique budgétaire ( le budget de l'Etat )",
    "channel": "Prof Youssef",
    "duration": "8:56",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Politique budgétaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « السياسة الميزانية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:55",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-commerce-exterieur-developpement-1",
    "lessonSlug": "eco-commerce-exterieur-developpement",
    "youtubeId": "O5YSD1EL3_4",
    "title": "Exercices corrigés — Commerce extérieur : Échanges Extérieurs 2 BAC Sciences Économiques",
    "channel": "Prof MJID - Bac Eco",
    "duration": "13:55",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Commerce extérieur et développement » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « التجارة الخارجية والتنمية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Exercices corrigés — Commerce extérieur : Échanges Extérieurs 2 BAC Sciences Économiques",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-eco-commerce-exterieur-developpement-2",
    "lessonSlug": "eco-commerce-exterieur-developpement",
    "youtubeId": "BYk3RaDN3fY",
    "title": "Commerce extérieur — 2BAC Exercice corrigé # Les échanges extérieurs",
    "channel": "Prof Youssef",
    "duration": "4:48",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Commerce extérieur et développement » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « التجارة الخارجية والتنمية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Cours et exercices — Les indicateurs du commerce extérieur | Économie Générale 2BAC SE / SGC",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-eco-commerce-exterieur-developpement-3",
    "lessonSlug": "eco-commerce-exterieur-developpement",
    "youtubeId": "BZ2f4Ek3lgQ",
    "title": "Commerce extérieur — exercices corrigés sur les échanges extérieurs",
    "channel": "LAF ECO",
    "duration": "11:19",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Commerce extérieur et développement » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « التجارة الخارجية والتنمية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Cours et exercices — Le libre-échange | Économie Générale 2BAC SE",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-gestion-amortissements-provisions-1",
    "lessonSlug": "gestion-amortissements-provisions",
    "youtubeId": "mHCf8t8JOhk",
    "title": "préparation Examens 2ème BAC Eco.SGC (Les provisions)",
    "channel": "AZIZ BBD",
    "duration": "2:05:12",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Amortissements et provisions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الإهتلاكات والمؤونات » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "41:20",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "1:22:40",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-gestion-amortissements-provisions-2",
    "lessonSlug": "gestion-amortissements-provisions",
    "youtubeId": "nmnsp_xBfrk",
    "title": "2BAC Exercice 2 Les amortissements",
    "channel": "Prof Youssef",
    "duration": "10:42",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Amortissements et provisions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الإهتلاكات والمؤونات » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:30",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-gestion-amortissements-provisions-3",
    "lessonSlug": "gestion-amortissements-provisions",
    "youtubeId": "7dt-p5tdjtM",
    "title": "Les Amortissements ( Exercice + corrigé ) calculs de A à Z - cumule + Dotation + journal",
    "channel": "Zak.Eco.",
    "duration": "33:43",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Amortissements et provisions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الإهتلاكات والمؤونات » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "11:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "22:15",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-gestion-regularisation-analyse-financiere-1",
    "lessonSlug": "gestion-regularisation-analyse-financiere",
    "youtubeId": "iWfMDZXO510",
    "title": "📈 Régularisation des Charges et Produits – Résumé + Exercices Corrigés 🧮",
    "channel": "Pr. Nabil TAROUS",
    "duration": "1:16:21",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Régularisation des charges et produits · Analyse financière » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « تسوية الأعباء والمنتوجات والتحليل المالي » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-gestion-regularisation-analyse-financiere-2",
    "lessonSlug": "gestion-regularisation-analyse-financiere",
    "youtubeId": "KqHZcUNu9Jo",
    "title": "Comprendre La Régularisation \" Charges et Produits \": 🧾 5 Exercices pour S'améliorer 🔥🔥",
    "channel": "Pr. Nabil TAROUS",
    "duration": "56:40",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Régularisation des charges et produits · Analyse financière » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « تسوية الأعباء والمنتوجات والتحليل المالي » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-gestion-regularisation-analyse-financiere-3",
    "lessonSlug": "gestion-regularisation-analyse-financiere",
    "youtubeId": "XdTM8iewojw",
    "title": "Analyse du Bilan – EXAMEN NATIONAL 2ème Bac | Les 3 points GARANTIS",
    "channel": "Hamdis | 16+ Bac Éco",
    "duration": "29:53",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Régularisation des charges et produits · Analyse financière » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « تسوية الأعباء والمنتوجات والتحليل المالي » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "9:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "19:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eoae-strategie-ressources-humaines-1",
    "lessonSlug": "eoae-strategie-ressources-humaines",
    "youtubeId": "bniCc24WXU0",
    "title": "📌2Bac SGC 📢 Correction Examen National 2021👉Stratégie et Croissance (1ère partie ▶ Les Annexes)",
    "channel": "Orga Facile",
    "duration": "28:33",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « EOAE — Stratégie, croissance et GRH » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الاقتصاد والتنظيم الإداري للمقاولات: الاستراتيجية وتدبير الموارد البشرية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "9:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "18:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eoae-strategie-ressources-humaines-2",
    "lessonSlug": "eoae-strategie-ressources-humaines",
    "youtubeId": "QkqSQ0JuXeY",
    "title": "📌#Correction Examen National 2023 - Session Normale+Nouveautés 🧐 Dossier #Stratégie et Croissance💯",
    "channel": "Orga Facile",
    "duration": "46:04",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « EOAE — Stratégie, croissance et GRH » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الاقتصاد والتنظيم الإداري للمقاولات: الاستراتيجية وتدبير الموارد البشرية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "15:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "30:25",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eoae-strategie-ressources-humaines-3",
    "lessonSlug": "eoae-strategie-ressources-humaines",
    "youtubeId": "6k1ifAxGav0",
    "title": "📌EOAE 2ème Bac Sc Eco : Correction Examen 2020 Sc (1)👉\"Stratégie et Croissance\" + Révision💯",
    "channel": "Orga Facile",
    "duration": "39:52",
    "lang": "fr",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « EOAE — Stratégie, croissance et GRH » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الاقتصاد والتنظيم الإداري للمقاولات: الاستراتيجية وتدبير الموارد البشرية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "13:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "26:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-lsh-adab-ihya-namudaj-1",
    "lessonSlug": "lsh-adab-ihya-namudaj",
    "youtubeId": "LIrNczEas3Y",
    "title": "⚡أسهل شرح لدرس إحياء النموذج: الخصائص، العوامل، والرواد 📚2bac (ثانية باك آداب وعلوم إنسانية)",
    "channel": "Saradeeb Arabia",
    "duration": "5:43",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: إحياء النموذج » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: إحياء النموذج » مع الحل خطوة بخطوة."
    },
    "titleAr": "⚡أسهل شرح لدرس إحياء النموذج: الخصائص، العوامل، والرواد 📚2bac (ثانية باك آداب وعلوم إنسانية)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-ihya-namudaj-2",
    "lessonSlug": "lsh-adab-ihya-namudaj",
    "youtubeId": "8gJFzlQwDXE",
    "title": "الجزء الخامس مراجعة ليلة الامتحان الجهوي اللغة العربية سؤال الأساليب أولى بكالوريا الشعب العلمية",
    "channel": "Saradeeb Arabia",
    "duration": "32:01",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: إحياء النموذج » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: إحياء النموذج » مع الحل خطوة بخطوة."
    },
    "titleAr": "الجزء الخامس مراجعة ليلة الامتحان الجهوي اللغة العربية سؤال الأساليب أولى بكالوريا الشعب العلمية",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-ihya-namudaj-3",
    "lessonSlug": "lsh-adab-ihya-namudaj",
    "youtubeId": "52qGUzD6j2w",
    "title": "🛑 أحوال المبتدأ والخبر تطبيقات وشرح ونماذج إعرابية المفيد في اللغة العربية صفحة 174 و175 والمختار..",
    "channel": "Saradeeb Arabia",
    "duration": "28:29",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: إحياء النموذج » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: إحياء النموذج » مع الحل خطوة بخطوة."
    },
    "titleAr": "🛑 أحوال المبتدأ والخبر تطبيقات وشرح ونماذج إعرابية المفيد في اللغة العربية صفحة 174 و175 والمختار..",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-sual-dhat-taksir-1",
    "lessonSlug": "lsh-adab-sual-dhat-taksir",
    "youtubeId": "nBF1D-peebQ",
    "title": "مراجعة للنص التطبيقي (تكسير البنية وتجديد الرؤيا) بالاشتغال على امتحان وطني",
    "channel": "Prof Adil Jarraoui",
    "duration": "1:01:47",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: سؤال الذات وتكسير البنية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: سؤال الذات وتكسير البنية » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة للنص التطبيقي (تكسير البنية وتجديد الرؤيا) بالاشتغال على امتحان وطني",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-sual-dhat-taksir-2",
    "lessonSlug": "lsh-adab-sual-dhat-taksir",
    "youtubeId": "cw7-4IGVu2k",
    "title": "منهجية السؤال مع التطبيق يول قبل الامتحان",
    "channel": "Prof Adil Jarraoui",
    "duration": "19:42",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: سؤال الذات وتكسير البنية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: سؤال الذات وتكسير البنية » مع الحل خطوة بخطوة."
    },
    "titleAr": "منهجية السؤال مع التطبيق يول قبل الامتحان",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-sual-dhat-taksir-3",
    "lessonSlug": "lsh-adab-sual-dhat-taksir",
    "youtubeId": "Oaj4hkwy0lg",
    "title": "تصحيح سؤال في مفهوم الحقيقة",
    "channel": "Prof Adil Jarraoui",
    "duration": "25:28",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: سؤال الذات وتكسير البنية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: سؤال الذات وتكسير البنية » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح سؤال في مفهوم الحقيقة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-qissa-masrah-manhaj-1",
    "lessonSlug": "lsh-adab-qissa-masrah-manhaj",
    "youtubeId": "8gJFzlQwDXE",
    "title": "الجزء الخامس مراجعة ليلة الامتحان الجهوي اللغة العربية سؤال الأساليب أولى بكالوريا الشعب العلمية",
    "channel": "Saradeeb Arabia",
    "duration": "32:01",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: القصة والمسرحية والمناهج » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: القصة والمسرحية والمناهج » مع الحل خطوة بخطوة."
    },
    "titleAr": "الجزء الخامس مراجعة ليلة الامتحان الجهوي اللغة العربية سؤال الأساليب أولى بكالوريا الشعب العلمية",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-qissa-masrah-manhaj-2",
    "lessonSlug": "lsh-adab-qissa-masrah-manhaj",
    "youtubeId": "52qGUzD6j2w",
    "title": "🛑 أحوال المبتدأ والخبر تطبيقات وشرح ونماذج إعرابية المفيد في اللغة العربية صفحة 174 و175 والمختار..",
    "channel": "Saradeeb Arabia",
    "duration": "28:29",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: القصة والمسرحية والمناهج » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: القصة والمسرحية والمناهج » مع الحل خطوة بخطوة."
    },
    "titleAr": "🛑 أحوال المبتدأ والخبر تطبيقات وشرح ونماذج إعرابية المفيد في اللغة العربية صفحة 174 و175 والمختار..",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-qissa-masrah-manhaj-3",
    "lessonSlug": "lsh-adab-qissa-masrah-manhaj",
    "youtubeId": "YqK1h5pZ9yo",
    "title": "تصحيح نص نظري حول المسرحية",
    "channel": "Prof Adil Jarraoui",
    "duration": "1:11:16",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الأدب العربي: القصة والمسرحية والمناهج — تمارين وحلول.",
      "ar": "تصحيح تمارين: الأدب العربي: القصة والمسرحية والمناهج — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "23:30",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "47:00",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-lsh-hg-ola-harb-1",
    "lessonSlug": "lsh-hg-ola-harb",
    "youtubeId": "WOnXoCCyJV8",
    "title": "الأخطاء اللي ضيعو عليك النقط فالفرض الأول ديال الاجتماعيات: كيفاش تستغل الورقة ديالك",
    "channel": "Prof Adil Mouquiti",
    "duration": "4:18",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « التاريخ: العالم غداة الحرب العالمية الأولى » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التاريخ: العالم غداة الحرب العالمية الأولى » مع الحل خطوة بخطوة."
    },
    "titleAr": "الأخطاء اللي ضيعو عليك النقط فالفرض الأول ديال الاجتماعيات: كيفاش تستغل الورقة ديالك",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-hg-ola-harb-2",
    "lessonSlug": "lsh-hg-ola-harb",
    "youtubeId": "4I_GuGpm5O8",
    "title": "ضبط ثلاث دروس في درس واحد (الحرب العالمية الاولى، الازمة الاقتصادية، الحرب ع. الثانية)",
    "channel": "Prof Adil Jarraoui",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: التاريخ: العالم غداة الحرب العالمية الأولى — تمارين وحلول.",
      "ar": "تصحيح تمارين: التاريخ: العالم غداة الحرب العالمية الأولى — تمارين وحلول."
    }
  },
  {
    "id": "vid-lsh-hg-harba-barda-tasfiyya-1",
    "lessonSlug": "lsh-hg-harba-barda-tasfiyya",
    "youtubeId": "4osQ42-n0BY",
    "title": "كل الأسئلة الاستنتاجية لدروس الحرب الباردة مع الإجابات النموذجية - بكالوريا (جميع الشعب)",
    "channel": "د. نعيمة تاريخ وجغرافيا باك",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الحرب العالمية الثانية والقطبية الثنائية — تمارين وحلول.",
      "ar": "تصحيح تمارين: الحرب العالمية الثانية والقطبية الثنائية — تمارين وحلول."
    }
  },
  {
    "id": "vid-lsh-hg-harba-barda-tasfiyya-2",
    "lessonSlug": "lsh-hg-harba-barda-tasfiyya",
    "youtubeId": "8PuyTItcNW8",
    "title": "2 باك : درس نظام القطبية الثنائية والحرب الباردة (أسهل شرح)",
    "channel": "Prof Adil Mouquiti",
    "duration": "14:51",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: الحرب العالمية الثانية والقطبية الثنائية — تمارين وحلول.",
      "ar": "تصحيح تمارين: الحرب العالمية الثانية والقطبية الثنائية — تمارين وحلول."
    },
    "titleAr": "2 باك : درس نظام القطبية الثنائية والحرب الباردة (أسهل شرح)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-hg-awlama-takattulat-1",
    "lessonSlug": "lsh-hg-awlama-takattulat",
    "youtubeId": "TYScUODr_Uw",
    "title": "درس: العولمة المفهوم الآليات والفاعلون (أسهل تعريف للعولمة)",
    "channel": "Prof Adil Mouquiti",
    "duration": "11:10",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى — تمارين وحلول.",
      "ar": "تصحيح تمارين: الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى — تمارين وحلول."
    },
    "titleAr": "درس: العولمة المفهوم الآليات والفاعلون (أسهل تعريف للعولمة)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-hg-awlama-takattulat-2",
    "lessonSlug": "lsh-hg-awlama-takattulat",
    "youtubeId": "n-5hKF9QVHw",
    "title": "تصحيح الامتحان الوطني 2025 - التاريخ و الجغرافيا - الثانية بكالوريا - الاداب والعلوم الانسانية",
    "channel": "الاجتماعيات ببساطة",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى — تمارين وحلول.",
      "ar": "تصحيح تمارين: الجغرافيا: العولمة والتكتلات الاقتصادية الكبرى — تمارين وحلول."
    }
  },
  {
    "id": "vid-lsh-philo-olum-insaniyya-1",
    "lessonSlug": "lsh-philo-olum-insaniyya",
    "youtubeId": "moBELKnikPM",
    "title": "الفرض الأول في الفلسفة ثانية باك 2026 - 2027 🔥 منهجية النص وفروض متوقعة نحو 19/20",
    "channel": "Mol El Falsafa",
    "duration": "1:10",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الفلسفة: مسألة العلمية في العلوم الإنسانية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الفلسفة: مسألة العلمية في العلوم الإنسانية » مع الحل خطوة بخطوة."
    },
    "titleAr": "الفرض الأول في الفلسفة ثانية باك 2026 - 2027 🔥 منهجية النص وفروض متوقعة نحو 19/20",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-philo-olum-insaniyya-2",
    "lessonSlug": "lsh-philo-olum-insaniyya",
    "youtubeId": "77MNZjkRXwA",
    "title": "منهجية النص في الفلسفة 2 باك 🔥 مقدمة تضمن لك نقطة الفرض الأول؟  الثانية باكالوريا",
    "channel": "Mol El Falsafa",
    "duration": "6:39",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الفلسفة: مسألة العلمية في العلوم الإنسانية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الفلسفة: مسألة العلمية في العلوم الإنسانية » مع الحل خطوة بخطوة."
    },
    "titleAr": "منهجية النص في الفلسفة 2 باك 🔥 مقدمة تضمن لك نقطة الفرض الأول؟  الثانية باكالوريا",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-philo-olum-insaniyya-3",
    "lessonSlug": "lsh-philo-olum-insaniyya",
    "youtubeId": "glxjqo5TCm0",
    "title": "بعد التصحيح نقط مشرفة في مادة الفلسفة - نتائج البكالوريا 2026",
    "channel": "Mol El Falsafa",
    "duration": "3:13",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الفلسفة: مسألة العلمية في العلوم الإنسانية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الفلسفة: مسألة العلمية في العلوم الإنسانية » مع الحل خطوة بخطوة."
    },
    "titleAr": "بعد التصحيح نقط مشرفة في مادة الفلسفة - نتائج البكالوريا 2026",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-philo-ilm-ijtimai-1",
    "lessonSlug": "lsh-philo-ilm-ijtimai",
    "youtubeId": "nN5LlBwjrxQ",
    "title": "تصحيح الامتحان الوطني الفلسفة 2026",
    "channel": "Mol El Falsafa",
    "duration": "6:50",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح الامتحان الوطني الفلسفة 2026",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-philo-ilm-ijtimai-2",
    "lessonSlug": "lsh-philo-ilm-ijtimai",
    "youtubeId": "Q-A9hCrtufQ",
    "title": "نموذج الفرض الأول في مادة الفلسفة ثانية بكالوريا",
    "channel": "Mol El Falsafa",
    "duration": "5:42",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » مع الحل خطوة بخطوة."
    },
    "titleAr": "نموذج الفرض الأول في مادة الفلسفة ثانية بكالوريا",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-philo-ilm-ijtimai-3",
    "lessonSlug": "lsh-philo-ilm-ijtimai",
    "youtubeId": "N0B4wRF--EI",
    "title": "كيفاش توجد للفرض الاول المحروس في مادة الفلسفة ثانية باك ✅",
    "channel": "Mol El Falsafa",
    "duration": "8:03",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الفلسفة: نموذج علم الاجتماع والنظريات والأنظمة السياسية » مع الحل خطوة بخطوة."
    },
    "titleAr": "كيفاش توجد للفرض الاول المحروس في مادة الفلسفة ثانية باك ✅",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-muallafat-1",
    "lessonSlug": "lsh-adab-muallafat",
    "youtubeId": "uR4KI212wD8",
    "title": "منهجية مؤلف ظاهرة الشعر الحديث : تصحيح إمتحان وطني .",
    "channel": "Prof Adil Jarraoui",
    "duration": "7:20",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » مع الحل خطوة بخطوة."
    },
    "titleAr": "منهجية مؤلف ظاهرة الشعر الحديث : تصحيح إمتحان وطني .",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-muallafat-2",
    "lessonSlug": "lsh-adab-muallafat",
    "youtubeId": "gjoUJLFrO0k",
    "title": "تصحيح إمتحان وطني لمؤلف ظاهرة الشعر الحديث .",
    "channel": "Prof Adil Jarraoui",
    "duration": "4:01",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح إمتحان وطني لمؤلف ظاهرة الشعر الحديث .",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-lsh-adab-muallafat-3",
    "lessonSlug": "lsh-adab-muallafat",
    "youtubeId": "gjoUJLFrO0k",
    "title": "تصحيح إمتحان وطني لمؤلف ظاهرة الشعر الحديث .",
    "channel": "Prof Adil Jarraoui",
    "duration": "4:01",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب — تمارين وحلول.",
      "ar": "تصحيح تمارين: الأدب العربي: مؤلفا ظاهرة الشعر الحديث واللص والكلاب — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "1:20",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "2:40",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-math-suites-1bac-1",
    "lessonSlug": "math-suites-1bac",
    "youtubeId": "__ETRf8kJzA",
    "title": "Correction ||  Examen national 2021 || Les suites numériques",
    "channel": "Mustapha Aderdour",
    "duration": "33:21",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Les suites numériques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المتتاليات العددية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction ||  Examen national 2021 || Les suites numériques",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-suites-1bac-2",
    "lessonSlug": "math-suites-1bac",
    "youtubeId": "5gSKa3SEgi4",
    "title": "Live 42 : Suites numériques | Exercice complet I La suite avec fonction المتتالية المرتبطة بالدالة",
    "channel": "Mustapha Aderdour",
    "duration": "1:03:35",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Les suites numériques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المتتاليات العددية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Live 42 : Suites numériques | Exercice complet I La suite avec fonction المتتالية المرتبطة بالدالة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-suites-1bac-3",
    "lessonSlug": "math-suites-1bac",
    "youtubeId": "Ns4Vz32cz_o",
    "title": "les suites numériques. 1 bac sciences. séance 7. exercice 4 (série d'exercices)",
    "channel": "Math Varié",
    "duration": "19:00",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Les suites numériques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « المتتاليات العددية » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "12:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-math-suites-1bac-4",
    "lessonSlug": "math-suites-1bac",
    "youtubeId": "jvAwK463Lgk",
    "title": "لايف: تصحيح تمرين مهم في المتتاليات العددية  Suites numériques",
    "channel": "Mustapha Aderdour",
    "duration": "1:29:25",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Les suites numériques » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المتتاليات العددية » مع الحل خطوة بخطوة."
    },
    "titleAr": "لايف: تصحيح تمرين مهم في المتتاليات العددية  Suites numériques",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-mole-1",
    "lessonSlug": "pc-mole",
    "youtubeId": "0q2uK5Bv360",
    "title": "exercices : concentration et solutions électrolytiques 1 bac série 1",
    "channel": "Top Physique Chimie",
    "duration": "16:15",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « La mole et les concentrations » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المول والتراكيز » مع الحل خطوة بخطوة."
    },
    "titleAr": "exercices : concentration et solutions électrolytiques 1 bac série 1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-mole-2",
    "lessonSlug": "pc-mole",
    "youtubeId": "NTikqiZEXJY",
    "title": "concentration et solutions électrolytiques 1 bac partie 2",
    "channel": "Top Physique Chimie",
    "duration": "23:03",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « La mole et les concentrations » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المول والتراكيز » مع الحل خطوة بخطوة."
    },
    "titleAr": "concentration et solutions électrolytiques 1 bac partie 2",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-mole-3",
    "lessonSlug": "pc-mole",
    "youtubeId": "3FhGK9Dt_h0",
    "title": "1BAC: Concentration et solutions électrolytiques Partie 1",
    "channel": "Prof Mouad",
    "duration": "13:57",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur La mole et les concentrations.",
      "ar": "تمارين محلولة بالعربية حول: المول والتراكيز."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:10",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-mole-4",
    "lessonSlug": "pc-mole",
    "youtubeId": "q_Dn70JfCq0",
    "title": "أولى باك - التركيز و المحاليل الإلكتروليتية - تصحيح سلسلة التمارين - 1 BAC",
    "channel": "Cours du Soir PC",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur La mole et les concentrations.",
      "ar": "تمارين محلولة بالعربية حول: المول والتراكيز."
    }
  },
  {
    "id": "vid-fr-argumentatif-1bac-1",
    "lessonSlug": "fr-argumentatif-1bac",
    "youtubeId": "oKyZq8kLN_0",
    "title": "📢Contrôle 1 semestre 1# la Boîte à merveilles # étude de texte# production écrite #1BAC #📢regional#",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "17:56",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Le texte argumentatif » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النص الحجاجي » مع الحل خطوة بخطوة."
    },
    "titleAr": "📢Contrôle 1 semestre 1# la Boîte à merveilles # étude de texte# production écrite #1BAC #📢regional#",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-argumentatif-1bac-2",
    "lessonSlug": "fr-argumentatif-1bac",
    "youtubeId": "h7nyp77g2n4",
    "title": "🎯 Région Fès-Meknès 2025 : Arguments puissants + exemples prêts à utiliser⚡ corrigé étape par étape",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "10:49",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Le texte argumentatif » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النص الحجاجي » مع الحل خطوة بخطوة."
    },
    "titleAr": "🎯 Région Fès-Meknès 2025 : Arguments puissants + exemples prêts à utiliser⚡ corrigé étape par étape",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-argumentatif-1bac-3",
    "lessonSlug": "fr-argumentatif-1bac",
    "youtubeId": "xxDNsj7op5w",
    "title": "جدع مشترك, 1bac et 2bac rédiger un texte argumentatif le plan simple أحسن منهجية",
    "channel": "قناة المعرفة والعلم",
    "duration": "22:08",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Le texte argumentatif » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « النص الحجاجي » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "7:20",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "14:35",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-math-trigo-1",
    "lessonSlug": "math-trigo",
    "youtubeId": "4aiZ2H0g2bs",
    "title": "calcul trigonométrique. devoir N2. séance 12",
    "channel": "Math Varié",
    "duration": "33:32",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Trigonométrie : cercle et formules » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « حساب المثلثات: الدائرة والصيغ » مع الحل خطوة بخطوة."
    },
    "titleAr": "calcul trigonométrique. devoir N2. séance 12",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-trigo-2",
    "lessonSlug": "math-trigo",
    "youtubeId": "3G0dwnE9rB8",
    "title": "trigonométrie : exercice 1  corrigé , tronc commun ; partie 8",
    "channel": "Beztam Maths",
    "duration": "33:35",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Trigonométrie : cercle et formules » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « حساب المثلثات: الدائرة والصيغ » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-math-trigo-3",
    "lessonSlug": "math-trigo",
    "youtubeId": "vBejMBBLw4I",
    "title": "Calcul trigonométrique. correction modèle contrôleN1. séance 6.1Bac. Exercice 1. الحساب المثلثي",
    "channel": "Math Varié",
    "duration": "34:15",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Trigonométrie : cercle et formules » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « حساب المثلثات: الدائرة والصيغ » مع الحل خطوة بخطوة."
    },
    "titleAr": "Calcul trigonométrique. correction modèle contrôleN1. séance 6.1Bac. Exercice 1. الحساب المثلثي",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-trigo-4",
    "lessonSlug": "math-trigo",
    "youtubeId": "12xuE7gfW0g",
    "title": "Calcul trigonométrique. séance 3. 1Bac. Exercice 4. الحساب المثلثي",
    "channel": "Math Varié",
    "duration": "33:10",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Trigonométrie : cercle et formules » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « حساب المثلثات: الدائرة والصيغ » مع الحل خطوة بخطوة."
    },
    "titleAr": "Calcul trigonométrique. séance 3. 1Bac. Exercice 4. الحساب المثلثي",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-statistiques-1",
    "lessonSlug": "math-statistiques",
    "youtubeId": "Q-_8-W-Bdz8",
    "title": "Statistiques 1BAC : exercices corrigés",
    "channel": "Prof Youssef",
    "duration": "5:12",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Statistiques descriptives » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الإحصاء الوصفي » مع الحل خطوة بخطوة."
    },
    "titleAr": "Statistiques 1BAC : exercices corrigés",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-statistiques-2",
    "lessonSlug": "math-statistiques",
    "youtubeId": "fGUVXzJnLhQ",
    "title": "1BAC STATISTIQUES : La médiane",
    "channel": "Prof Youssef",
    "duration": "13:59",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Statistiques descriptives » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الإحصاء الوصفي » مع الحل خطوة بخطوة."
    },
    "titleAr": "1BAC STATISTIQUES : La médiane",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-statistiques-3",
    "lessonSlug": "math-statistiques",
    "youtubeId": "si9Kl_gxG_M",
    "title": "statistiques : 1BAC شرح بالدارجة",
    "channel": "Prof Youssef",
    "duration": "9:17",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Statistiques descriptives.",
      "ar": "تمارين محلولة بالعربية حول: الإحصاء الوصفي."
    },
    "titleAr": "statistiques : 1BAC شرح بالدارجة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-statistiques-4",
    "lessonSlug": "math-statistiques",
    "youtubeId": "CS1pZnAl-44",
    "title": "Statistiques : 1bac les effectifs et les fréquences شرح بالدارجة",
    "channel": "Prof Youssef",
    "duration": "7:58",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Statistiques descriptives.",
      "ar": "تمارين محلولة بالعربية حول: الإحصاء الوصفي."
    },
    "titleAr": "Statistiques : 1bac les effectifs et les fréquences شرح بالدارجة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-philo-intro-1",
    "lessonSlug": "philo-intro",
    "youtubeId": "0p1BuA_5puI",
    "title": "أسهل طريقة لتحديد موضوع النص الفلسفي في 30 ثانية وتجنب نقطة 0 في الفرض / الثانية باك ",
    "channel": "Mol El Falsafa",
    "duration": "6:13",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « ما هي الفلسفة؟ » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « ما هي الفلسفة؟ » مع الحل خطوة بخطوة."
    },
    "titleAr": "أسهل طريقة لتحديد موضوع النص الفلسفي في 30 ثانية وتجنب نقطة 0 في الفرض / الثانية باك ",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-philo-intro-2",
    "lessonSlug": "philo-intro",
    "youtubeId": "GB5zOIIHs-M",
    "title": "تصحيح الامتحان الوطني في مادة الفلسفة 2025 / القولة",
    "channel": "Mol El Falsafa",
    "duration": "4:46",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « ما هي الفلسفة؟ » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « ما هي الفلسفة؟ » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح الامتحان الوطني في مادة الفلسفة 2025 / القولة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-histgeo-1bac-maroc-bina-1",
    "lessonSlug": "histgeo-1bac-maroc-bina",
    "youtubeId": "dMyauxpJIkQ",
    "title": "الاستعداد للامتحان الجهوي: المغرب الكفاح من أجل الاستقلال ، المراحل الكبرى لبناء الدولة المغربية",
    "channel": "يوسف المتوكل",
    "duration": "7:30",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: المغرب وبناء الدولة بعد الاستقلال — تمارين وحلول.",
      "ar": "تصحيح تمارين: المغرب وبناء الدولة بعد الاستقلال — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:30",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "4:55",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-histgeo-1bac-maroc-bina-2",
    "lessonSlug": "histgeo-1bac-maroc-bina",
    "youtubeId": "8ST_liKwQKA",
    "title": "نموذج موضوع مقالي في درس المراحل الكبرى لبناء الدولة المغربية الحديثة | مادة التاريخ|الإجتماعيات",
    "channel": "بيت🇲🇦الحكمة",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: المغرب وبناء الدولة بعد الاستقلال — تمارين وحلول.",
      "ar": "تصحيح تمارين: المغرب وبناء الدولة بعد الاستقلال — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-1bac-monde-froide-1",
    "lessonSlug": "histgeo-1bac-monde-froide",
    "youtubeId": "q1DQzKIHclg",
    "title": "تصحيح امتحان وطني : الاشتغال على الوثائق في التاريخ(من حصص الدعم عن بعد)",
    "channel": "Prof Adil Jarraoui",
    "duration": "",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: العالم بعد 1945: الحرب الباردة — تمارين وحلول.",
      "ar": "تصحيح تمارين: العالم بعد 1945: الحرب الباردة — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-1bac-monde-froide-2",
    "lessonSlug": "histgeo-1bac-monde-froide",
    "youtubeId": "w9INdhYFopo",
    "title": "درس نظام القطبية الثنائية والحرب الباردة",
    "channel": "Prof Adil Mouquiti",
    "duration": "7:11",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: العالم بعد 1945: الحرب الباردة — تمارين وحلول.",
      "ar": "تصحيح تمارين: العالم بعد 1945: الحرب الباردة — تمارين وحلول."
    },
    "titleAr": "درس نظام القطبية الثنائية والحرب الباردة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-histgeo-1bac-decolonisation-1",
    "lessonSlug": "histgeo-1bac-decolonisation",
    "youtubeId": "fSLxfSgTF3E",
    "title": "درس تصفية الاستعمار وبروز العالم الثالث",
    "channel": "Prof Adil Mouquiti",
    "duration": "5:49",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: التحرر من الاستعمار — تمارين وحلول.",
      "ar": "تصحيح تمارين: التحرر من الاستعمار — تمارين وحلول."
    },
    "titleAr": "درس تصفية الاستعمار وبروز العالم الثالث",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-histgeo-1bac-decolonisation-2",
    "lessonSlug": "histgeo-1bac-decolonisation",
    "youtubeId": "DNF90JJ3e3Y",
    "title": "2 باك : درس تصفية الاستعمار وبروز العالم الثالث (أسهل شرح ممكن)",
    "channel": "Prof Adil Mouquiti",
    "duration": "10:02",
    "lang": "ar",
    "level": "2bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "تصحيح تمارين: التحرر من الاستعمار — تمارين وحلول.",
      "ar": "تصحيح تمارين: التحرر من الاستعمار — تمارين وحلول."
    },
    "titleAr": "2 باك : درس تصفية الاستعمار وبروز العالم الثالث (أسهل شرح ممكن)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-histgeo-1bac-maroc-geo-1",
    "lessonSlug": "histgeo-1bac-maroc-geo",
    "youtubeId": "VAJpFaj6N-s",
    "title": "مراجعة 22: تصحيح مقال جغرافي مركب حول جغرافية المغرب-الامتحان الجهوي الموحد-أولى باك-د 2023",
    "channel": "said abouaanan",
    "duration": "8:18",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: جغرافية المغرب — تمارين وحلول.",
      "ar": "تصحيح تمارين: جغرافية المغرب — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:45",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:30",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-histgeo-1bac-maroc-geo-2",
    "lessonSlug": "histgeo-1bac-maroc-geo",
    "youtubeId": "RqqiwmNz8NM",
    "title": "مراجعة 23: تصحيح مقال مركب حول جغرافية المغرب و العالم العربي-الامتحان الجهوي-أولى باك-د 2023",
    "channel": "said abouaanan",
    "duration": "7:59",
    "lang": "ar",
    "level": "2bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: جغرافية المغرب — تمارين وحلول.",
      "ar": "تصحيح تمارين: جغرافية المغرب — تمارين وحلول."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "مقدمة",
          "ar": "مقدمة"
        }
      },
      {
        "time": "2:40",
        "label": {
          "fr": "نص التمرين والمنهجية",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "5:15",
        "label": {
          "fr": "التصحيح خطوة بخطوة",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-histgeo-1bac-usa-1",
    "lessonSlug": "histgeo-1bac-usa",
    "youtubeId": "Dft0dFDDxRk",
    "title": "تصحيح موضوع مقالي حول الولايات المتحدة الأمريكية، الاستعداد للامتحان الجهوي، د 2021",
    "channel": "said abouaanan",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الولايات المتحدة الأمريكية : قوة اقتصادية عظمى — تمارين وحلول.",
      "ar": "تصحيح تمارين: الولايات المتحدة الأمريكية : قوة اقتصادية عظمى — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-1bac-usa-2",
    "lessonSlug": "histgeo-1bac-usa",
    "youtubeId": "KfeUgaX1Luo",
    "title": "تصحيح تمرين الجغرافيا : درس الولايات المتحدة الأمريكية",
    "channel": "الإعداد في الاجتماعيات",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الولايات المتحدة الأمريكية : قوة اقتصادية عظمى — تمارين وحلول.",
      "ar": "تصحيح تمارين: الولايات المتحدة الأمريكية : قوة اقتصادية عظمى — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-1bac-eu-1",
    "lessonSlug": "histgeo-1bac-eu",
    "youtubeId": "K9YLexXp25M",
    "title": "الاتحاد الاوربي نحو اندماج شامل + نقطة ديالك مضمونة في الامتحان",
    "channel": " محمد جاد Med Jad",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الاتحاد الأوروبي : نحو اندماج شامل — تمارين وحلول.",
      "ar": "تصحيح تمارين: الاتحاد الأوروبي : نحو اندماج شامل — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-1bac-eu-2",
    "lessonSlug": "histgeo-1bac-eu",
    "youtubeId": "WTRo0Ejs5NE",
    "title": "درس الاتحاد الاوروبي نحو اندماج شامل للامتحان الجهوي",
    "channel": "حنان موكادور hanane mogador",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الاتحاد الأوروبي : نحو اندماج شامل — تمارين وحلول.",
      "ar": "تصحيح تمارين: الاتحاد الأوروبي : نحو اندماج شامل — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-1bac-china-1",
    "lessonSlug": "histgeo-1bac-china",
    "youtubeId": "6S5T-hC-2Qk",
    "title": "الاجتماعيات أولى باك - الجغرافيا 7 : الصين قوة اقتصادية صاعدة (التمارين)",
    "channel": "AlloSchool Maroc",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الصين : قوة اقتصادية صاعدة — تمارين وحلول.",
      "ar": "تصحيح تمارين: الصين : قوة اقتصادية صاعدة — تمارين وحلول."
    }
  },
  {
    "id": "vid-histgeo-1bac-china-2",
    "lessonSlug": "histgeo-1bac-china",
    "youtubeId": "M2ulHhafQI4",
    "title": "الصين قوة اقتصادية صاعدة --- جغرافيا الأولى بكالوريا",
    "channel": "رشيد احمايمي",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: الصين : قوة اقتصادية صاعدة — تمارين وحلول.",
      "ar": "تصحيح تمارين: الصين : قوة اقتصادية صاعدة — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-1bac-yassine-1",
    "lessonSlug": "islamique-1bac-yassine",
    "youtubeId": "uReuYdhgujE",
    "title": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "channel": "Prof Souhaib Moullah",
    "duration": "19:00",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يوسف : المضامين والقيم والأحكام » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يوسف : المضامين والقيم والأحكام » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح تمارين سورة يوسف ومدخل التزكية مع منهجية الأجوبة .. أجي تنجح 🌟👨‍🎓",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-yassine-2",
    "lessonSlug": "islamique-1bac-yassine",
    "youtubeId": "62u7j0JS2Ac",
    "title": "الاستعداد للامتحان الجهوي 2024 | التربية الإسلامية | المتمدرسون والأحرار | أجي تنجح 🔥",
    "channel": "Prof Souhaib Moullah",
    "duration": "6:04",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « سورة يوسف : المضامين والقيم والأحكام » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « سورة يوسف : المضامين والقيم والأحكام » مع الحل خطوة بخطوة."
    },
    "titleAr": "الاستعداد للامتحان الجهوي 2024 | التربية الإسلامية | المتمدرسون والأحرار | أجي تنجح 🔥",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-yassine-3",
    "lessonSlug": "islamique-1bac-yassine",
    "youtubeId": "3z9_NJT44EY",
    "title": "الامتحان الجهوي للتربية الإسلامية 2026. كيف تستخرج الأحكام والقيم من سورة يوسف؟",
    "channel": "قناة المغرب بين يديك",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: سورة يوسف : المضامين والقيم والأحكام — تمارين وحلول.",
      "ar": "تصحيح تمارين: سورة يوسف : المضامين والقيم والأحكام — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-1bac-tazkiya-1",
    "lessonSlug": "islamique-1bac-tazkiya",
    "youtubeId": "JzoZcPgea8I",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل التزكية - التربية الإسلامية 🎁 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "43:50",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل التزكية - التربية الإسلامية 🎁 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-tazkiya-2",
    "lessonSlug": "islamique-1bac-tazkiya",
    "youtubeId": "JzoZcPgea8I",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل التزكية - التربية الإسلامية 🎁 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض — تمارين وحلول.",
      "ar": "تصحيح تمارين: مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-1bac-tazkiya-3",
    "lessonSlug": "islamique-1bac-tazkiya",
    "youtubeId": "T0hKWyMtRW4",
    "title": "تصحيح تمارين في دروس مدخل الاقتداء .. أجي تنجح 🤔❤",
    "channel": "Prof Souhaib Moullah",
    "duration": "12:55",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل التزكية : الإيمان والغيب، العلم، الفلسفة، وعمارة الأرض » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح تمارين في دروس مدخل الاقتداء .. أجي تنجح 🤔❤",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-iqtida-1",
    "lessonSlug": "islamique-1bac-iqtida",
    "youtubeId": "T0hKWyMtRW4",
    "title": "تصحيح تمارين في دروس مدخل الاقتداء .. أجي تنجح 🤔❤",
    "channel": "Prof Souhaib Moullah",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي — تمارين وحلول.",
      "ar": "تصحيح تمارين: مدخل الاقتداء : السيرة النبوية والنماذج للتأسي — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-1bac-iqtida-2",
    "lessonSlug": "islamique-1bac-iqtida",
    "youtubeId": "pGPa0q0MOcE",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "20:11",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل الاقتداء : السيرة النبوية والنماذج للتأسي » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل الاقتداء : السيرة النبوية والنماذج للتأسي » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-iqtida-3",
    "lessonSlug": "islamique-1bac-iqtida",
    "youtubeId": "_Cu0lr-9C10",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل القسط - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "27:57",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل الاقتداء : السيرة النبوية والنماذج للتأسي » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل الاقتداء : السيرة النبوية والنماذج للتأسي » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل القسط - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-istijaba-1",
    "lessonSlug": "islamique-1bac-istijaba",
    "youtubeId": "34ZF2kIK_DQ",
    "title": "تريد النجاح في امتحاناتك والتفوق فيها ... لا تفوت هذه الأسرار والنصائح 👏🌷",
    "channel": "Prof Souhaib Moullah",
    "duration": "8:14",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل الاستجابة : فقه الأسرة » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل الاستجابة : فقه الأسرة » مع الحل خطوة بخطوة."
    },
    "titleAr": "تريد النجاح في امتحاناتك والتفوق فيها ... لا تفوت هذه الأسرار والنصائح 👏🌷",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-istijaba-2",
    "lessonSlug": "islamique-1bac-istijaba",
    "youtubeId": "Q2LMa9fGfuM",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل الاستجابة - التربية الإسلامية ⬆️ أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: مدخل الاستجابة : فقه الأسرة — تمارين وحلول.",
      "ar": "تصحيح تمارين: مدخل الاستجابة : فقه الأسرة — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-1bac-istijaba-3",
    "lessonSlug": "islamique-1bac-istijaba",
    "youtubeId": "pGPa0q0MOcE",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "20:11",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل الاستجابة : فقه الأسرة » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل الاستجابة : فقه الأسرة » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-qist-1",
    "lessonSlug": "islamique-1bac-qist",
    "youtubeId": "pGPa0q0MOcE",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "20:11",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل القسط : الحقوق الأربع » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل القسط : الحقوق الأربع » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-qist-2",
    "lessonSlug": "islamique-1bac-qist",
    "youtubeId": "_Cu0lr-9C10",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل القسط - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "27:57",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل القسط : الحقوق الأربع » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل القسط : الحقوق الأربع » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل القسط - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-qist-3",
    "lessonSlug": "islamique-1bac-qist",
    "youtubeId": "_Cu0lr-9C10",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل القسط - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: مدخل القسط : الحقوق الأربع — تمارين وحلول.",
      "ar": "تصحيح تمارين: مدخل القسط : الحقوق الأربع — تمارين وحلول."
    }
  },
  {
    "id": "vid-islamique-1bac-hikma-1",
    "lessonSlug": "islamique-1bac-hikma",
    "youtubeId": "pGPa0q0MOcE",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "20:11",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل الحكمة : القيم الأخلاقية والاجتماعية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل الحكمة : القيم الأخلاقية والاجتماعية » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-hikma-2",
    "lessonSlug": "islamique-1bac-hikma",
    "youtubeId": "_Cu0lr-9C10",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل القسط - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "27:57",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مدخل الحكمة : القيم الأخلاقية والاجتماعية » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مدخل الحكمة : القيم الأخلاقية والاجتماعية » مع الحل خطوة بخطوة."
    },
    "titleAr": "مراجعة سريعة وتطبيقات في دروس مدخل القسط - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-islamique-1bac-hikma-3",
    "lessonSlug": "islamique-1bac-hikma",
    "youtubeId": "pGPa0q0MOcE",
    "title": "مراجعة سريعة وتطبيقات في دروس مدخل الحكمة - التربية الإسلامية 📜 أولى بكالوريا | أجي تنجح",
    "channel": "Prof Souhaib Moullah",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "تصحيح تمارين: مدخل الحكمة : القيم الأخلاقية والاجتماعية — تمارين وحلول.",
      "ar": "تصحيح تمارين: مدخل الحكمة : القيم الأخلاقية والاجتماعية — تمارين وحلول."
    }
  },
  {
    "id": "vid-fr-1bac-boite-a-merveilles-1",
    "lessonSlug": "fr-1bac-boite-a-merveilles",
    "youtubeId": "Dn66NGP8yZc",
    "title": "🔥 La Boîte à Merveilles | Figures de Style & Effets recherchés 📚 Exercices corrigés pour le Régional",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "10:16",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « La Boîte à Merveilles — Ahmed Sefrioui » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « علبة العجائب — أحمد السفريوي » مع الحل خطوة بخطوة."
    },
    "titleAr": "🔥 La Boîte à Merveilles | Figures de Style & Effets recherchés 📚 Exercices corrigés pour le Régional",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-1bac-boite-a-merveilles-2",
    "lessonSlug": "fr-1bac-boite-a-merveilles",
    "youtubeId": "1mmlLBQsMsU",
    "title": "La Boîte à Merveilles (Chapitre 3) : 20 Questions avec Réponses | Test  de révision | 1BAC",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "16:04",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « La Boîte à Merveilles — Ahmed Sefrioui » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « علبة العجائب — أحمد السفريوي » مع الحل خطوة بخطوة."
    },
    "titleAr": "La Boîte à Merveilles (Chapitre 3) : 20 Questions avec Réponses | Test  de révision | 1BAC",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-1bac-boite-a-merveilles-3",
    "lessonSlug": "fr-1bac-boite-a-merveilles",
    "youtubeId": "Z7-EvvzFPDc",
    "title": "La Boîte à Merveilles (Chapitre 1) : 20 Questions avec Réponses | Test  de révision | 1BAC",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « La Boîte à Merveilles — Ahmed Sefrioui » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « علبة العجائب — أحمد السفريوي » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-fr-1bac-antigone-2",
    "lessonSlug": "fr-1bac-antigone",
    "youtubeId": "Cpda4d-7Mno",
    "title": "#Antigone#régional français 1 bac#Antigone et Créon#Résumé de la scène 12#contrôle de lecture#",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "14:18",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Antigone — Jean Anouilh » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « أنتيغون — جان أنويه » مع الحل خطوة بخطوة."
    },
    "titleAr": "#Antigone#régional français 1 bac#Antigone et Créon#Résumé de la scène 12#contrôle de lecture#",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-1bac-antigone-3",
    "lessonSlug": "fr-1bac-antigone",
    "youtubeId": "RqXS1wrnPQs",
    "title": "Exercice corrigé – Les registres littéraires dans Antigone de Jean Anouilh + Exercice corrigé",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "8:05",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Antigone — Jean Anouilh » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « أنتيغون — جان أنويه » مع الحل خطوة بخطوة."
    },
    "titleAr": "Exercice corrigé – Les registres littéraires dans Antigone de Jean Anouilh + Exercice corrigé",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-1bac-dernier-jour-2",
    "lessonSlug": "fr-1bac-dernier-jour",
    "youtubeId": "igAkGhO3zUc",
    "title": "Exercice corrigé – Les registres littéraires dans Le Dernier Jour d'un Condamné  de VICTOR HUGO",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "5:52",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Le Dernier Jour d'un Condamné — Victor Hugo » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « آخر يوم لمحكوم عليه بالإعدام — فيكتور هوغو » مع الحل خطوة بخطوة."
    },
    "titleAr": "Exercice corrigé – Les registres littéraires dans Le Dernier Jour d'un Condamné  de VICTOR HUGO",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-1bac-dernier-jour-3",
    "lessonSlug": "fr-1bac-dernier-jour",
    "youtubeId": "JYVC2CnrAxI",
    "title": "🔥 Le Dernier Jour d’un Condamné | Chapitre 13 expliqué (Pages 36-37) | Examen Casa 2025",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "16:07",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Le Dernier Jour d'un Condamné — Victor Hugo » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « آخر يوم لمحكوم عليه بالإعدام — فيكتور هوغو » مع الحل خطوة بخطوة."
    },
    "titleAr": "🔥 Le Dernier Jour d’un Condamné | Chapitre 13 expliqué (Pages 36-37) | Examen Casa 2025",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-1bac-langue-1",
    "lessonSlug": "fr-1bac-langue",
    "youtubeId": "bI3smUY0taM",
    "title": "révision#exercice + correction#registres littéraires#registres de langue#figures de style#discours#",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "13:59",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Langue : figures de style, registres, discours rapporté et focalisation » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « اللغة: الصور البيانية، الأساليب، الكلام المنقول ووجهة النظر » مع الحل خطوة بخطوة."
    },
    "titleAr": "révision#exercice + correction#registres littéraires#registres de langue#figures de style#discours#",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-1bac-langue-2",
    "lessonSlug": "fr-1bac-langue",
    "youtubeId": "bcu0NimmQH0",
    "title": "Les figures de style exercice corrigé ",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "10:41",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Langue : figures de style, registres, discours rapporté et focalisation » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « اللغة: الصور البيانية، الأساليب، الكلام المنقول ووجهة النظر » مع الحل خطوة بخطوة."
    },
    "titleAr": "Les figures de style exercice corrigé ",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-fr-1bac-langue-3",
    "lessonSlug": "fr-1bac-langue",
    "youtubeId": "mrkbbVxPSB8",
    "title": "révision langue partie 2#exercice#registres littéraires#niveaux de langue#figures de style#discours#",
    "channel": "At-Tafawouk bi Imtiaz",
    "duration": "13:03",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Langue : figures de style, registres, discours rapporté et focalisation » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « اللغة: الصور البيانية، الأساليب، الكلام المنقول ووجهة النظر » مع الحل خطوة بخطوة."
    },
    "titleAr": "révision langue partie 2#exercice#registres littéraires#niveaux de langue#figures de style#discours#",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-khitab-1",
    "lessonSlug": "ar-1bac-khitab",
    "youtubeId": "cA-OeSKGA0g",
    "title": "شرح غير مسبوق لمجزوءة أنواع الخطاب أولى بكالوريا الشعب العلمية والتقنية استعدادا للفرض الأول والجهوي",
    "channel": "Saradeeb Arabia",
    "duration": "28:05",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة أنواع الخطاب » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة أنواع الخطاب » مع الحل خطوة بخطوة."
    },
    "titleAr": "شرح غير مسبوق لمجزوءة أنواع الخطاب أولى بكالوريا الشعب العلمية والتقنية استعدادا للفرض الأول والجهوي",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-khitab-2",
    "lessonSlug": "ar-1bac-khitab",
    "youtubeId": "pZZpfk_FITQ",
    "title": "🚀 الخطاب الإشهاري: تحليل تطبيقي لنصي مراكش ونظريات الإشهار استعداداً للفرض 1 والجهوي 1bac",
    "channel": "Saradeeb Arabia",
    "duration": "22:00",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة أنواع الخطاب » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة أنواع الخطاب » مع الحل خطوة بخطوة."
    },
    "titleAr": "🚀 الخطاب الإشهاري: تحليل تطبيقي لنصي مراكش ونظريات الإشهار استعداداً للفرض 1 والجهوي 1bac",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-khitab-3",
    "lessonSlug": "ar-1bac-khitab",
    "youtubeId": "OubS2KyFGoA",
    "title": "الملخص المنتظر 🔥 مجزوءة قيم في الشعر العربي (التسامح/التضامن) + منهجية الامتحان أولى باك",
    "channel": "Saradeeb Arabia",
    "duration": "29:53",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة أنواع الخطاب » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة أنواع الخطاب » مع الحل خطوة بخطوة."
    },
    "titleAr": "الملخص المنتظر 🔥 مجزوءة قيم في الشعر العربي (التسامح/التضامن) + منهجية الامتحان أولى باك",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-qadaya-1",
    "lessonSlug": "ar-1bac-qadaya",
    "youtubeId": "McpqR-nC4Cs",
    "title": "مفهوم الإبداع  مجزوءة مفاهيم: الاستعداد الشامل للامتحان الجهوي | أولى باك 🎓",
    "channel": "Saradeeb Arabia",
    "duration": "9:33",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة قضايا معاصرة » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة قضايا معاصرة » مع الحل خطوة بخطوة."
    },
    "titleAr": "مفهوم الإبداع  مجزوءة مفاهيم: الاستعداد الشامل للامتحان الجهوي | أولى باك 🎓",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-qadaya-2",
    "lessonSlug": "ar-1bac-qadaya",
    "youtubeId": "G2sTZBveTbs",
    "title": "تصحيح نص في مجزوءة السياسة (منهجية النص)",
    "channel": "Prof Adil Jarraoui",
    "duration": "47:23",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة قضايا معاصرة » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة قضايا معاصرة » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح نص في مجزوءة السياسة (منهجية النص)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-qadaya-3",
    "lessonSlug": "ar-1bac-qadaya",
    "youtubeId": "usNO47bs_rU",
    "title": "تصحيح سؤال في مجزوءة المعرفة",
    "channel": "Prof Adil Jarraoui",
    "duration": "26:34",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة قضايا معاصرة » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة قضايا معاصرة » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح سؤال في مجزوءة المعرفة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-mafahim-1",
    "lessonSlug": "ar-1bac-mafahim",
    "youtubeId": "OubS2KyFGoA",
    "title": "الملخص المنتظر 🔥 مجزوءة قيم في الشعر العربي (التسامح/التضامن) + منهجية الامتحان أولى باك",
    "channel": "Saradeeb Arabia",
    "duration": "29:53",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة مفاهيم » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة مفاهيم » مع الحل خطوة بخطوة."
    },
    "titleAr": "الملخص المنتظر 🔥 مجزوءة قيم في الشعر العربي (التسامح/التضامن) + منهجية الامتحان أولى باك",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-mafahim-2",
    "lessonSlug": "ar-1bac-mafahim",
    "youtubeId": "McpqR-nC4Cs",
    "title": "مفهوم الإبداع  مجزوءة مفاهيم: الاستعداد الشامل للامتحان الجهوي | أولى باك 🎓",
    "channel": "Saradeeb Arabia",
    "duration": "9:33",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة مفاهيم » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة مفاهيم » مع الحل خطوة بخطوة."
    },
    "titleAr": "مفهوم الإبداع  مجزوءة مفاهيم: الاستعداد الشامل للامتحان الجهوي | أولى باك 🎓",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-mafahim-3",
    "lessonSlug": "ar-1bac-mafahim",
    "youtubeId": "G2sTZBveTbs",
    "title": "تصحيح نص في مجزوءة السياسة (منهجية النص)",
    "channel": "Prof Adil Jarraoui",
    "duration": "47:23",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة مفاهيم » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة مفاهيم » مع الحل خطوة بخطوة."
    },
    "titleAr": "تصحيح نص في مجزوءة السياسة (منهجية النص)",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-qiyam-shiir-1",
    "lessonSlug": "ar-1bac-qiyam-shiir",
    "youtubeId": "VNEJCdMGaGE",
    "title": "😍قنوات مفيدة تساعدك على الاستعداد الجيد للامتحان الجهوي للغة العربية أولى باك الشعب العلمية والتقنية",
    "channel": "Saradeeb Arabia",
    "duration": "4:26",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة القيم الإنسانية في الشعر العربي » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة القيم الإنسانية في الشعر العربي » مع الحل خطوة بخطوة."
    },
    "titleAr": "😍قنوات مفيدة تساعدك على الاستعداد الجيد للامتحان الجهوي للغة العربية أولى باك الشعب العلمية والتقنية",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-qiyam-shiir-2",
    "lessonSlug": "ar-1bac-qiyam-shiir",
    "youtubeId": "84QX1NTqcEc",
    "title": "🛑 منهجية التعامل مع أسئلة الامتحان الجهوي وطريقة الإجابة على مكون النصوص اللغة العربية أولى باك علوم",
    "channel": "Saradeeb Arabia",
    "duration": "22:46",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة القيم الإنسانية في الشعر العربي » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة القيم الإنسانية في الشعر العربي » مع الحل خطوة بخطوة."
    },
    "titleAr": "🛑 منهجية التعامل مع أسئلة الامتحان الجهوي وطريقة الإجابة على مكون النصوص اللغة العربية أولى باك علوم",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-qiyam-shiir-3",
    "lessonSlug": "ar-1bac-qiyam-shiir",
    "youtubeId": "yRHOxNgcE4Y",
    "title": "التدابير الاحترازية التي تقوم بها كلية الآداب والعلوم الإنسانية بن مسيك لإنجاح الامتحانات المؤجلة",
    "channel": "Saradeeb Arabia",
    "duration": "3:31",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « مجزوءة القيم الإنسانية في الشعر العربي » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مجزوءة القيم الإنسانية في الشعر العربي » مع الحل خطوة بخطوة."
    },
    "titleAr": "التدابير الاحترازية التي تقوم بها كلية الآداب والعلوم الإنسانية بن مسيك لإنجاح الامتحانات المؤجلة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-ulum-lugha-1",
    "lessonSlug": "ar-1bac-ulum-lugha",
    "youtubeId": "xYzKyQbPsGc",
    "title": "لن تخطئ في العدد والمعدود بعد اليوم! تطبيقات الامتحان الجهوي – الأولى باك",
    "channel": "Saradeeb Arabia",
    "duration": "14:31",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « علوم اللغة (الأولى باك) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « علوم اللغة (الأولى باك) » مع الحل خطوة بخطوة."
    },
    "titleAr": "لن تخطئ في العدد والمعدود بعد اليوم! تطبيقات الامتحان الجهوي – الأولى باك",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-ulum-lugha-2",
    "lessonSlug": "ar-1bac-ulum-lugha",
    "youtubeId": "84QX1NTqcEc",
    "title": "🛑 منهجية التعامل مع أسئلة الامتحان الجهوي وطريقة الإجابة على مكون النصوص اللغة العربية أولى باك علوم",
    "channel": "Saradeeb Arabia",
    "duration": "22:46",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « علوم اللغة (الأولى باك) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « علوم اللغة (الأولى باك) » مع الحل خطوة بخطوة."
    },
    "titleAr": "🛑 منهجية التعامل مع أسئلة الامتحان الجهوي وطريقة الإجابة على مكون النصوص اللغة العربية أولى باك علوم",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-ulum-lugha-3",
    "lessonSlug": "ar-1bac-ulum-lugha",
    "youtubeId": "cV5SUWE1ciY",
    "title": "نقط مضمونة في أسلوب الاستفهام استعدادا للامتحان الجهوي للغة العربية أولى باك الشعب العلمية والتقنية",
    "channel": "Saradeeb Arabia",
    "duration": "17:26",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « علوم اللغة (الأولى باك) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « علوم اللغة (الأولى باك) » مع الحل خطوة بخطوة."
    },
    "titleAr": "نقط مضمونة في أسلوب الاستفهام استعدادا للامتحان الجهوي للغة العربية أولى باك الشعب العلمية والتقنية",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-taabir-1",
    "lessonSlug": "ar-1bac-taabir",
    "youtubeId": "xYzKyQbPsGc",
    "title": "لن تخطئ في العدد والمعدود بعد اليوم! تطبيقات الامتحان الجهوي – الأولى باك",
    "channel": "Saradeeb Arabia",
    "duration": "14:31",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « التعبير والإنشاء (الأولى باك) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التعبير والإنشاء (الأولى باك) » مع الحل خطوة بخطوة."
    },
    "titleAr": "لن تخطئ في العدد والمعدود بعد اليوم! تطبيقات الامتحان الجهوي – الأولى باك",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-ar-1bac-taabir-2",
    "lessonSlug": "ar-1bac-taabir",
    "youtubeId": "cDDIoWJnOOg",
    "title": "🛑 أفضل شرح لدرس العدد والمعدود أولى باك استعدادا للامتحان الجهوي",
    "channel": "Saradeeb Arabia",
    "duration": "16:10",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « التعبير والإنشاء (الأولى باك) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « التعبير والإنشاء (الأولى باك) » مع الحل خطوة بخطوة."
    },
    "titleAr": "🛑 أفضل شرح لدرس العدد والمعدود أولى باك استعدادا للامتحان الجهوي",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-logique-1",
    "lessonSlug": "math-cc-logique",
    "youtubeId": "FeotJSq-fts",
    "title": "Notions de logique ( Modèle contrôle N1).séance 8. 1 Bac sciences ex et sc Math",
    "channel": "Math Varié",
    "duration": "32:46",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Logique mathématique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المنطق الرياضي » مع الحل خطوة بخطوة."
    },
    "titleAr": "Notions de logique ( Modèle contrôle N1).séance 8. 1 Bac sciences ex et sc Math",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-logique-2",
    "lessonSlug": "math-cc-logique",
    "youtubeId": "7DnDsyKTWvU",
    "title": "La  logique. séance 10. (correction modèle contrôle N3). 1 Bac sciences ex et sc Math",
    "channel": "Math Varié",
    "duration": "39:33",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Logique mathématique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المنطق الرياضي » مع الحل خطوة بخطوة."
    },
    "titleAr": "La  logique. séance 10. (correction modèle contrôle N3). 1 Bac sciences ex et sc Math",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-logique-3",
    "lessonSlug": "math-cc-logique",
    "youtubeId": "3iSav6CkYxo",
    "title": "la logique. séance 8. 1bac sciences ex et SM.serie N1سلسلة رقم    8الحصة",
    "channel": "Math Varié",
    "duration": "30:15",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Logique mathématique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المنطق الرياضي » مع الحل خطوة بخطوة."
    },
    "titleAr": "la logique. séance 8. 1bac sciences ex et SM.serie N1سلسلة رقم    8الحصة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-logique-4",
    "lessonSlug": "math-cc-logique",
    "youtubeId": "N8LjBRPgxVA",
    "title": "تلميذ أخر من تلامذتي حاصل على 19.75/20 في الرياضيات الامتحان الوطني 2020 عهد كورونا",
    "channel": "Mustapha Aderdour",
    "duration": "2:29",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Logique mathématique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المنطق الرياضي » مع الحل خطوة بخطوة."
    },
    "titleAr": "تلميذ أخر من تلامذتي حاصل على 19.75/20 في الرياضيات الامتحان الوطني 2020 عهد كورونا",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-fonctions-1",
    "lessonSlug": "math-cc-fonctions",
    "youtubeId": "EScxaYIn8Vk",
    "title": "Live 37 : Etude de fonctions | Exercice complet I Traçage de Cf et Cf-1",
    "channel": "Mustapha Aderdour",
    "duration": "1:12:38",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Généralités sur les fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « عموميات حول الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "Live 37 : Etude de fonctions | Exercice complet I Traçage de Cf et Cf-1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-fonctions-2",
    "lessonSlug": "math-cc-fonctions",
    "youtubeId": "I7ElmYug0Nc",
    "title": "Correction || Examen national 2023 || Etude de fonction prt2",
    "channel": "Mustapha Aderdour",
    "duration": "31:04",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Généralités sur les fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « عموميات حول الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "Correction || Examen national 2023 || Etude de fonction prt2",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-fonctions-3",
    "lessonSlug": "math-cc-fonctions",
    "youtubeId": "223B40KfvqA",
    "title": "حصة مباشرة 2 استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "channel": "Mustapha Aderdour",
    "duration": "1:44:01",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Généralités sur les fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « عموميات حول الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة 2 استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-fonctions-4",
    "lessonSlug": "math-cc-fonctions",
    "youtubeId": "V1gWFGgv-Ug",
    "title": "Live 38 : Etude de fonctions | Exercice complet I Traçage de Cf تمرين ناضي",
    "channel": "Mustapha Aderdour",
    "duration": "1:23:01",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Généralités sur les fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « عموميات حول الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "Live 38 : Etude de fonctions | Exercice complet I Traçage de Cf تمرين ناضي",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-barycentre-scalaire-1",
    "lessonSlug": "math-cc-barycentre-scalaire",
    "youtubeId": "98rGHZCuvks",
    "title": "Le produit scalaire. séance 10. 1 Bac. Correction modèle contrôle N3",
    "channel": "Math Varié",
    "duration": "44:24",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Barycentre et produit scalaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مركز الثقل والجداء السعلمي » مع الحل خطوة بخطوة."
    },
    "titleAr": "Le produit scalaire. séance 10. 1 Bac. Correction modèle contrôle N3",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-barycentre-scalaire-2",
    "lessonSlug": "math-cc-barycentre-scalaire",
    "youtubeId": "UNxDXN8KWdU",
    "title": "Le barycentre dans le plan. séance 10. 1Bac sciences. correction modèle contrôle N2",
    "channel": "Math Varié",
    "duration": "21:43",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Barycentre et produit scalaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مركز الثقل والجداء السعلمي » مع الحل خطوة بخطوة."
    },
    "titleAr": "Le barycentre dans le plan. séance 10. 1Bac sciences. correction modèle contrôle N2",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-barycentre-scalaire-3",
    "lessonSlug": "math-cc-barycentre-scalaire",
    "youtubeId": "943qas4_M30",
    "title": "Le produit scalaire. séance 7. 1 Bac. 7الجذاء السلمي. الحصة. série d'exercices.  سلسلة التمارين",
    "channel": "Math Varié",
    "duration": "37:32",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Barycentre et produit scalaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مركز الثقل والجداء السعلمي » مع الحل خطوة بخطوة."
    },
    "titleAr": "Le produit scalaire. séance 7. 1 Bac. 7الجذاء السلمي. الحصة. série d'exercices.  سلسلة التمارين",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-barycentre-scalaire-4",
    "lessonSlug": "math-cc-barycentre-scalaire",
    "youtubeId": "fWI4odkcM9Y",
    "title": "Le produit scalaire. séance 6. 1 Bac. 6الجذاء السلمي. الحصة. série d'exercices.  سلسلة التمارين",
    "channel": "Math Varié",
    "duration": "42:45",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Barycentre et produit scalaire » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « مركز الثقل والجداء السعلمي » مع الحل خطوة بخطوة."
    },
    "titleAr": "Le produit scalaire. séance 6. 1 Bac. 6الجذاء السلمي. الحصة. série d'exercices.  سلسلة التمارين",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-limites-derivation-1",
    "lessonSlug": "math-cc-limites-derivation",
    "youtubeId": "EScxaYIn8Vk",
    "title": "Live 37 : Etude de fonctions | Exercice complet I Traçage de Cf et Cf-1",
    "channel": "Mustapha Aderdour",
    "duration": "1:12:38",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Limites, dérivation et étude de fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النهايات، الاشتقاق ودراسة الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "Live 37 : Etude de fonctions | Exercice complet I Traçage de Cf et Cf-1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-limites-derivation-2",
    "lessonSlug": "math-cc-limites-derivation",
    "youtubeId": "VzrAKtO8XSI",
    "title": "Etude de fonction. 1 bac sciences. séance 3. correction modèle contrôle N1",
    "channel": "Math Varié",
    "duration": "51:44",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Limites, dérivation et étude de fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النهايات، الاشتقاق ودراسة الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "Etude de fonction. 1 bac sciences. séance 3. correction modèle contrôle N1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-limites-derivation-3",
    "lessonSlug": "math-cc-limites-derivation",
    "youtubeId": "671TwzHgq6s",
    "title": "حصة مباشرة استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "channel": "Mustapha Aderdour",
    "duration": "1:36:30",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Limites, dérivation et étude de fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النهايات، الاشتقاق ودراسة الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة استعد للفرض المحروس الثاني :دراسة الدالة Étude des fonctions تصحيح تمرين",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-limites-derivation-4",
    "lessonSlug": "math-cc-limites-derivation",
    "youtubeId": "IJLorwoLlJE",
    "title": "حصة مباشرة رقم 1 : الاشتغال على تمارين النهايات Les limites",
    "channel": "Mustapha Aderdour",
    "duration": "1:09:57",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Limites, dérivation et étude de fonctions » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « النهايات، الاشتقاق ودراسة الدوال » مع الحل خطوة بخطوة."
    },
    "titleAr": "حصة مباشرة رقم 1 : الاشتغال على تمارين النهايات Les limites",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-math-cc-denombrement-1",
    "lessonSlug": "math-cc-denombrement",
    "youtubeId": "yEbdt9xkOtA",
    "title": "EXERCICE sur LE DENOMBREMENT niveau 1BAC SM 2 BAC SPC et SVT et 1BAC lettre",
    "channel": "u math",
    "duration": "30:45",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dénombrement (SM) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « العد والترتيب (SM) » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "10:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "20:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-math-cc-denombrement-2",
    "lessonSlug": "math-cc-denombrement",
    "youtubeId": "xxUQLxo7Na4",
    "title": "le denombrement..........math de 1bac sm....preparer ton devoir",
    "channel": "biadmostafa",
    "duration": "20:51",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Dénombrement (SM) » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « العد والترتيب (SM) » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-rotation-travail-1",
    "lessonSlug": "pc-cc-rotation-travail",
    "youtubeId": "tUryfFvgSKY",
    "title": "exercices équilibre d'un solide soumis à deux forces ",
    "channel": "Top Physique Chimie",
    "duration": "15:27",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Rotation d'un solide et travail d'une force » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « دوران جسم صلب وشغل قوة » مع الحل خطوة بخطوة."
    },
    "titleAr": "exercices équilibre d'un solide soumis à deux forces ",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-rotation-travail-2",
    "lessonSlug": "pc-cc-rotation-travail",
    "youtubeId": "MY8UMkQ7kHQ",
    "title": "1BAC Biof | Travail d'une force: Exercice + Correction - avec Prof. Noureddine",
    "channel": "Prof noureddine Physique",
    "duration": "20:36",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Rotation d'un solide et travail d'une force » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « دوران جسم صلب وشغل قوة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:50",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:35",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-rotation-travail-3",
    "lessonSlug": "pc-cc-rotation-travail",
    "youtubeId": "w2kgNk8id0g",
    "title": "أولى باك : سلسلة تمارين رقم 1 - حركة دوران جسم صلب حول محور ثابت",
    "channel": "AdrarPhysic",
    "duration": "16:14",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Rotation d'un solide et travail d'une force.",
      "ar": "تمارين محلولة بالعربية حول: دوران جسم صلب وشغل قوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:20",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "10:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-rotation-travail-4",
    "lessonSlug": "pc-cc-rotation-travail",
    "youtubeId": "6PfUMXSNpxU",
    "title": "أولى باك : سلسلة تمارين رقم 1 - شغل وقدرة قوة",
    "channel": "AdrarPhysic",
    "duration": "27:07",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Rotation d'un solide et travail d'une force.",
      "ar": "تمارين محلولة بالعربية حول: دوران جسم صلب وشغل قوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "8:55",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "17:55",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-energie-1",
    "lessonSlug": "pc-cc-energie",
    "youtubeId": "JqLXPEMzI-Q",
    "title": "exercices énergie potentielle énergie mécanique 1 bac série 1",
    "channel": "Top Physique Chimie",
    "duration": "20:05",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Travail et énergies cinétique, potentielle, mécanique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الشغل والطاقات: الحركية، الكامنة والميكانيكية » مع الحل خطوة بخطوة."
    },
    "titleAr": "exercices énergie potentielle énergie mécanique 1 bac série 1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-energie-2",
    "lessonSlug": "pc-cc-energie",
    "youtubeId": "cubo3kPOSoQ",
    "title": "Exercices travail et énergie cinétique 1 bac série 1 ",
    "channel": "Top Physique Chimie",
    "duration": "31:14",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Travail et énergies cinétique, potentielle, mécanique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « الشغل والطاقات: الحركية، الكامنة والميكانيكية » مع الحل خطوة بخطوة."
    },
    "titleAr": "Exercices travail et énergie cinétique 1 bac série 1 ",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-energie-3",
    "lessonSlug": "pc-cc-energie",
    "youtubeId": "AewPGWMzSa8",
    "title": "أولى باك : سلسلة تمارين رقم 1 - الشغل والطاقة الميكانيكية",
    "channel": "AdrarPhysic",
    "duration": "22:00",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Travail et énergies cinétique, potentielle, mécanique.",
      "ar": "تمارين محلولة بالعربية حول: الشغل والطاقات: الحركية، الكامنة والميكانيكية."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "7:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "14:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-energie-4",
    "lessonSlug": "pc-cc-energie",
    "youtubeId": "sBZeqtLWq4U",
    "title": "تمرين شامل في الطاقة الميكانيكية موجه للاولى باك .جد مهم 😊📽👨‍🏫",
    "channel": "Said Elalouani",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Travail et énergies cinétique, potentielle, mécanique.",
      "ar": "تمارين محلولة بالعربية حول: الشغل والطاقات: الحركية، الكامنة والميكانيكية."
    }
  },
  {
    "id": "vid-pc-cc-champ-electrostatique-1",
    "lessonSlug": "pc-cc-champ-electrostatique",
    "youtubeId": "2d1P5DOsxMk",
    "title": "exercices champ magnétique 1bac  série 1 ",
    "channel": "Top Physique Chimie",
    "duration": "24:49",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Champ électrostatique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المجال الكهربائي السكوني (الكهرساكن) » مع الحل خطوة بخطوة."
    },
    "titleAr": "exercices champ magnétique 1bac  série 1 ",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-champ-electrostatique-2",
    "lessonSlug": "pc-cc-champ-electrostatique",
    "youtubeId": "9YM7xT_6b9o",
    "title": "exercices : comportement global d'un circuit électrique : 1bac ",
    "channel": "Top Physique Chimie",
    "duration": "15:07",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Champ électrostatique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المجال الكهربائي السكوني (الكهرساكن) » مع الحل خطوة بخطوة."
    },
    "titleAr": "exercices : comportement global d'un circuit électrique : 1bac ",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-champ-electrostatique-3",
    "lessonSlug": "pc-cc-champ-electrostatique",
    "youtubeId": "WpNFjZa0iSA",
    "title": "أولى باك :  سلسلة تمارين رقم 1 المجال الكهرساكن",
    "channel": "AdrarPhysic",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Champ électrostatique.",
      "ar": "تمارين محلولة بالعربية حول: المجال الكهربائي السكوني (الكهرساكن)."
    }
  },
  {
    "id": "vid-pc-cc-champ-electrostatique-4",
    "lessonSlug": "pc-cc-champ-electrostatique",
    "youtubeId": "DKYQUnCPEj8",
    "title": "أولى باك :  سلسلة تمارين رقم 2 المجال الكهرساكن",
    "channel": "AdrarPhysic",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Champ électrostatique.",
      "ar": "تمارين محلولة بالعربية حول: المجال الكهربائي السكوني (الكهرساكن)."
    }
  },
  {
    "id": "vid-pc-cc-champ-magnetique-1",
    "lessonSlug": "pc-cc-champ-magnetique",
    "youtubeId": "2d1P5DOsxMk",
    "title": "exercices champ magnétique 1bac  série 1 ",
    "channel": "Top Physique Chimie",
    "duration": "24:49",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Champ magnétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المجال المغناطيسي » مع الحل خطوة بخطوة."
    },
    "titleAr": "exercices champ magnétique 1bac  série 1 ",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-champ-magnetique-2",
    "lessonSlug": "pc-cc-champ-magnetique",
    "youtubeId": "YSsYbvYVaxA",
    "title": "Exercice 3 + correction (loi de Laplace) - 1bac BIOF",
    "channel": "pc with Yacine",
    "duration": "",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Champ magnétique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « المجال المغناطيسي » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-pc-cc-champ-magnetique-3",
    "lessonSlug": "pc-cc-champ-magnetique",
    "youtubeId": "MNcM8aBGBxw",
    "title": "تصحيح النموذج 2للفرض:المجال المغناطيسي المحدث من طرف تيار كهربائي+المعايرة+أولى باك",
    "channel": "PC au lycée",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Champ magnétique.",
      "ar": "تمارين محلولة بالعربية حول: المجال المغناطيسي."
    }
  },
  {
    "id": "vid-pc-cc-champ-magnetique-4",
    "lessonSlug": "pc-cc-champ-magnetique",
    "youtubeId": "jCY99P9kSII",
    "title": "تمارين درس المجال المغناطيسي المحدث من طرف تيار كهربائي أولى بكالوريا علوم تجريبية و علوم رياضية",
    "channel": "PC au lycée",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Champ magnétique.",
      "ar": "تمارين محلولة بالعربية حول: المجال المغناطيسي."
    }
  },
  {
    "id": "vid-pc-cc-avancement-1",
    "lessonSlug": "pc-cc-avancement",
    "youtubeId": "BpxIdvwQiXc",
    "title": "exercices suivi d'une transformation chimique 1 bac série 1",
    "channel": "Top Physique Chimie",
    "duration": "15:06",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Tableau d'avancement et suivi d'une transformation chimique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « جدول التقدم وتتبع تحول كيميائي » مع الحل خطوة بخطوة."
    },
    "titleAr": "exercices suivi d'une transformation chimique 1 bac série 1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-avancement-2",
    "lessonSlug": "pc-cc-avancement",
    "youtubeId": "5RxgnhbMZYI",
    "title": "suivi d'une transformation chimique : exercice 1: 1bac الأولى بكالوريا",
    "channel": "Comprendre la physique-maria-",
    "duration": "",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Tableau d'avancement et suivi d'une transformation chimique » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « جدول التقدم وتتبع تحول كيميائي » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-pc-cc-avancement-3",
    "lessonSlug": "pc-cc-avancement",
    "youtubeId": "1KuXNmNhCq8",
    "title": "أولى باك :  سلسلة تمارين رقم 1 تتبع تحول كيميائي",
    "channel": "AdrarPhysic",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Tableau d'avancement et suivi d'une transformation chimique.",
      "ar": "تمارين محلولة بالعربية حول: جدول التقدم وتتبع تحول كيميائي."
    }
  },
  {
    "id": "vid-pc-cc-avancement-4",
    "lessonSlug": "pc-cc-avancement",
    "youtubeId": "Hh7kWAHYdKc",
    "title": "تصحيح تمرين في تتبع تحول كيميائي#أولى باك علوم تجريبية و علوم رياضية",
    "channel": "PC au lycée",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Tableau d'avancement et suivi d'une transformation chimique.",
      "ar": "تمارين محلولة بالعربية حول: جدول التقدم وتتبع تحول كيميائي."
    }
  },
  {
    "id": "vid-pc-cc-solutions-1",
    "lessonSlug": "pc-cc-solutions",
    "youtubeId": "0q2uK5Bv360",
    "title": "exercices : concentration et solutions électrolytiques 1 bac série 1",
    "channel": "Top Physique Chimie",
    "duration": "16:15",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Solutions électrolytiques et conductimétrie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المحاليل الكهرلية والقياس الموصلاتي » مع الحل خطوة بخطوة."
    },
    "titleAr": "exercices : concentration et solutions électrolytiques 1 bac série 1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-solutions-2",
    "lessonSlug": "pc-cc-solutions",
    "youtubeId": "faDFAM1AibA",
    "title": "concentration et solutions électrolytiques 1 bac partie 1",
    "channel": "Top Physique Chimie",
    "duration": "22:39",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Solutions électrolytiques et conductimétrie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « المحاليل الكهرلية والقياس الموصلاتي » مع الحل خطوة بخطوة."
    },
    "titleAr": "concentration et solutions électrolytiques 1 bac partie 1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-solutions-3",
    "lessonSlug": "pc-cc-solutions",
    "youtubeId": "Jzgvrjr4Uxs",
    "title": "أولى باك : سلسلة تمارين رقم 1 التركيز والمحاليل الإلكتروليتية",
    "channel": "AdrarPhysic",
    "duration": "28:31",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Solutions électrolytiques et conductimétrie.",
      "ar": "تمارين محلولة بالعربية حول: المحاليل الكهرلية والقياس الموصلاتي."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "9:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "18:50",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-solutions-4",
    "lessonSlug": "pc-cc-solutions",
    "youtubeId": "LqExEyXC2wM",
    "title": "#تمرين شامل في درس #المحاليل الإلكتروليتية و #التراكيز أولى باك علوم تجريبية و رياضية الجزء1",
    "channel": "PC au lycée",
    "duration": "13:49",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Solutions électrolytiques et conductimétrie.",
      "ar": "تمارين محلولة بالعربية حول: المحاليل الكهرلية والقياس الموصلاتي."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-reactions-1",
    "lessonSlug": "pc-cc-reactions",
    "youtubeId": "y27aN-pbS3I",
    "title": "exercices réactions acido-basiques 1bac série 1",
    "channel": "Top Physique Chimie",
    "duration": "19:58",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Réactions acido-basiques et oxydo-réduction » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين محلولة حول « تفاعلات حمض-قاعدة وأكسدة-اختزال » مع الحل خطوة بخطوة."
    },
    "titleAr": "exercices réactions acido-basiques 1bac série 1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-pc-cc-reactions-2",
    "lessonSlug": "pc-cc-reactions",
    "youtubeId": "loWR2alH-Hg",
    "title": "serie d'exercices acido-basique",
    "channel": "Prof Ridouan",
    "duration": "14:00",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Réactions acido-basiques et oxydo-réduction » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « تفاعلات حمض-قاعدة وأكسدة-اختزال » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:15",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-reactions-3",
    "lessonSlug": "pc-cc-reactions",
    "youtubeId": "AOZCmALPG3M",
    "title": "تمرين اكسدة اختزال وحمض قاعدة اولى باك علوم",
    "channel": "adil el ajouri pc-chimie",
    "duration": "22:23",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Réactions acido-basiques et oxydo-réduction.",
      "ar": "تمارين محلولة بالعربية حول: تفاعلات حمض-قاعدة وأكسدة-اختزال."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "7:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "14:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-reactions-4",
    "lessonSlug": "pc-cc-reactions",
    "youtubeId": "TQLzX0edk-U",
    "title": "أولى باك : سلسلة تمارين رقم 1 التفاعلات حمض - قاعدة",
    "channel": "AdrarPhysic",
    "duration": "19:50",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Réactions acido-basiques et oxydo-réduction.",
      "ar": "تمارين محلولة بالعربية حول: تفاعلات حمض-قاعدة وأكسدة-اختزال."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:35",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-organique-1",
    "lessonSlug": "pc-cc-organique",
    "youtubeId": "uYnVQLqpLJw",
    "title": "Correction Exercice 2 | Molécules organiques | Exemple de devoir 1BAC | Alcanes, Alcènes,",
    "channel": "Prof Mouhibi 2",
    "duration": "21:19",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Chimie organique : alcanes, alcènes, alcools » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الكيمياء العضوية: ألكانات، ألكينات وكحولات » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "7:00",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "14:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-organique-2",
    "lessonSlug": "pc-cc-organique",
    "youtubeId": "1Ci13PRvKAM",
    "title": "Alcanes, alcènes: exercice corrigé 1ère CD",
    "channel": "Physique Chimie à Domicile",
    "duration": "16:13",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Chimie organique : alcanes, alcènes, alcools » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الكيمياء العضوية: ألكانات، ألكينات وكحولات » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:20",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "10:40",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-organique-3",
    "lessonSlug": "pc-cc-organique",
    "youtubeId": "SsGDElml254",
    "title": "الكيمياء العضوية:التمرين 3+تسمية الألكانات و الألكينات+أولى باك علوم تجريبية و رياضية",
    "channel": "PC au lycée",
    "duration": "45:38",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Chimie organique : alcanes, alcènes, alcools.",
      "ar": "تمارين محلولة بالعربية حول: الكيمياء العضوية: ألكانات، ألكينات وكحولات."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "15:05",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "30:05",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-pc-cc-organique-4",
    "lessonSlug": "pc-cc-organique",
    "youtubeId": "z9uOi9CF6FI",
    "title": "حل تمرين شامل في مجال الكيمياء العضوية",
    "channel": "هندسة الطرائق الأستاذ رهواني سفيان",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Chimie organique : alcanes, alcènes, alcools.",
      "ar": "تمارين محلولة بالعربية حول: الكيمياء العضوية: ألكانات، ألكينات وكحولات."
    }
  },
  {
    "id": "vid-svt-cc-geologie-externe-1",
    "lessonSlug": "svt-cc-geologie-externe",
    "youtubeId": "o0hszyUs1Zs",
    "title": "correction de l'exercice 2 phénomènes géologiques externes 1bac",
    "channel": "PROF GOULMA SVT TV",
    "duration": "24:58",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Phénomènes géologiques externes : paléogéographie et stratigraphie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الظواهر الجيولوجية الخارجية: الجغرافيا القديمة وعلم الطبقات » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "8:15",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "16:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-cc-geologie-externe-2",
    "lessonSlug": "svt-cc-geologie-externe",
    "youtubeId": "GT3vNudIJOk",
    "title": "contrôle 1 bac sc ex option français la stratigraphie et les subdivisions du temps géologique",
    "channel": "Pr AYYOUB LAMSAF",
    "duration": "14:06",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Phénomènes géologiques externes : paléogéographie et stratigraphie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الظواهر الجيولوجية الخارجية: الجغرافيا القديمة وعلم الطبقات » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:40",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-cc-geologie-externe-3",
    "lessonSlug": "svt-cc-geologie-externe",
    "youtubeId": "nw58wTXyL4I",
    "title": "أولى باك | الفصل 3: الخريطة الجيولوجية | حصيلة تركيبية للدراسات الإستراتيغرافية + تمرين تطبيقي",
    "channel": "1BAC | Cfacile",
    "duration": "27:46",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Phénomènes géologiques externes : paléogéographie et stratigraphie.",
      "ar": "تمارين محلولة بالعربية حول: الظواهر الجيولوجية الخارجية: الجغرافيا القديمة وعلم الطبقات."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "9:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "18:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-cc-geologie-externe-4",
    "lessonSlug": "svt-cc-geologie-externe",
    "youtubeId": "SSodLAYTMZc",
    "title": "تصحيح تمارين علم الطبقات",
    "channel": "Labo SVT",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Phénomènes géologiques externes : paléogéographie et stratigraphie.",
      "ar": "تمارين محلولة بالعربية حول: الظواهر الجيولوجية الخارجية: الجغرافيا القديمة وعلم الطبقات."
    }
  },
  {
    "id": "vid-svt-cc-matiere-organique-1",
    "lessonSlug": "svt-cc-matiere-organique",
    "youtubeId": "_-Z0lk3kYdc",
    "title": "Contrôle svt 1bac production de la matière organique (شرح بالداريجة)",
    "channel": "Pr AYYOUB LAMSAF",
    "duration": "14:27",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Production de la matière organique et flux d'énergie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « إنتاج المادة العضوية وتدفق الطاقة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "4:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "9:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-cc-matiere-organique-2",
    "lessonSlug": "svt-cc-matiere-organique",
    "youtubeId": "cF0F3vLRCgU",
    "title": "تصحيح السلسلة الأولى La consommation de la matière organique et la prodution de l’énergie 🔥🔥",
    "channel": "Seddik SVT",
    "duration": "17:24",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Production de la matière organique et flux d'énergie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « إنتاج المادة العضوية وتدفق الطاقة » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "11:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-cc-matiere-organique-3",
    "lessonSlug": "svt-cc-matiere-organique",
    "youtubeId": "2DZMwm6Lww8",
    "title": "انتاج المادة العضوية وتدفق الطاقة (تصحيح الفرض)",
    "channel": "مونى بيوتي",
    "duration": "19:43",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Production de la matière organique et flux d'énergie.",
      "ar": "تمارين محلولة بالعربية حول: إنتاج المادة العضوية وتدفق الطاقة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "6:30",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "13:00",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-cc-matiere-organique-4",
    "lessonSlug": "svt-cc-matiere-organique",
    "youtubeId": "SrFx8hMfaps",
    "title": "تصحيح الفرض رقم 3 الدورة الأولى (انتاج المادة العضوية وتدفق الطاقة)",
    "channel": "مونى بيوتي",
    "duration": "16:21",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Production de la matière organique et flux d'énergie.",
      "ar": "تمارين محلولة بالعربية حول: إنتاج المادة العضوية وتدفق الطاقة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "5:25",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "10:45",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-svt-cc-hormonale-1",
    "lessonSlug": "svt-cc-hormonale",
    "youtubeId": "lVWhvVmjTPA",
    "title": "Exercices la régulation de la glycémie 1ère BAC (exercices et contrôle communication hormonale)",
    "channel": "Parcours International ",
    "duration": "",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Communication hormonale : régulation de la glycémie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « التواصل الهرموني: تنظيم نسبة السكر في الدم » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-svt-cc-hormonale-2",
    "lessonSlug": "svt-cc-hormonale",
    "youtubeId": "DhpPAc51IA4",
    "title": "Exercice corrigé régulation de la glycémie 1èr année bac biof science expérimental",
    "channel": "نور المعرفة SVT",
    "duration": "",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Communication hormonale : régulation de la glycémie » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « التواصل الهرموني: تنظيم نسبة السكر في الدم » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-svt-cc-hormonale-3",
    "lessonSlug": "svt-cc-hormonale",
    "youtubeId": "Ge1gNJE_0VU",
    "title": "تصحيح سلسلة تمارين التواصل الهرموني / الأولى باك .ع.ت",
    "channel": "abdelilah dannoun svt",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Communication hormonale : régulation de la glycémie.",
      "ar": "تمارين محلولة بالعربية حول: التواصل الهرموني: تنظيم نسبة السكر في الدم."
    }
  },
  {
    "id": "vid-svt-cc-hormonale-4",
    "lessonSlug": "svt-cc-hormonale",
    "youtubeId": "DbfwBnoNhO4",
    "title": "تمارين مع الحلول في مادة علوم الحياة والأرض التواصل الهرموني اولى باك",
    "channel": "abdltif Salim",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Communication hormonale : régulation de la glycémie.",
      "ar": "تمارين محلولة بالعربية حول: التواصل الهرموني: تنظيم نسبة السكر في الدم."
    }
  },
  {
    "id": "vid-svt-cc-nerveuse-1",
    "lessonSlug": "svt-cc-nerveuse",
    "youtubeId": "U-VAB7aB0oQ",
    "title": "Séquence d'évaluation(Exercices d'applications) : La Communication nerveuse",
    "channel": "svt internationale ozte",
    "duration": "",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Communication nerveuse : neurone, potentiel d'action et synapse » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « التواصل العصبي: العصبون، كمون العمل والمشبك » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-svt-cc-nerveuse-2",
    "lessonSlug": "svt-cc-nerveuse",
    "youtubeId": "9xhUns17-8w",
    "title": "Correction Détaillée sur le POTENTIEL d'ACTION",
    "channel": "ÉCOLE DU FUTUR",
    "duration": "",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Communication nerveuse : neurone, potentiel d'action et synapse » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « التواصل العصبي: العصبون، كمون العمل والمشبك » مع الحل خطوة بخطوة."
    }
  },
  {
    "id": "vid-svt-cc-nerveuse-3",
    "lessonSlug": "svt-cc-nerveuse",
    "youtubeId": "9fS-sICoEzI",
    "title": "سلسلة تمارين التواصل العصبي تمرين 1 سؤال 1",
    "channel": "DALAA للعلوم",
    "duration": "",
    "lang": "ar",
    "level": "1bac",
    "focus": "تمارين وحلول",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Communication nerveuse : neurone, potentiel d'action et synapse.",
      "ar": "تمارين محلولة بالعربية حول: التواصل العصبي: العصبون، كمون العمل والمشبك."
    }
  },
  {
    "id": "vid-svt-cc-nerveuse-4",
    "lessonSlug": "svt-cc-nerveuse",
    "youtubeId": "JGa8vK3k97U",
    "title": "La communication nerveuse 1ère bac Partie 1 شرح بالدارجة",
    "channel": "Parcours International",
    "duration": "28:49",
    "lang": "ar",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "En arabe : exercices corrigés sur Communication nerveuse : neurone, potentiel d'action et synapse.",
      "ar": "تمارين محلولة بالعربية حول: التواصل العصبي: العصبون، كمون العمل والمشبك."
    },
    "titleAr": "La communication nerveuse 1ère bac Partie 1 شرح بالدارجة",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-eco-1bac-generale-1",
    "lessonSlug": "eco-1bac-generale",
    "youtubeId": "QbKnNp6UnXw",
    "title": "1BAC Économie générale : Contrôle N° 1 semestre 1 avec correction",
    "channel": "Prof Youssef",
    "duration": "11:04",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Économie générale : activité économique et agents » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الاقتصاد العام: النشاط الاقتصادي والفاعلون » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:40",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:20",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-eco-1bac-generale-2",
    "lessonSlug": "eco-1bac-generale",
    "youtubeId": "5k-6NsM_4FI",
    "title": "1BAC Économie générale : Correction du Contrôle N° 1 Semestre 1",
    "channel": "Prof Youssef",
    "duration": "12:29",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Économie générale : activité économique et agents » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الاقتصاد العام: النشاط الاقتصادي والفاعلون » مع الحل خطوة بخطوة."
    },
    "titleAr": "1BAC Économie générale : Correction du Contrôle N° 1 Semestre 1",
    "focusAr": "تمارين وحلول"
  },
  {
    "id": "vid-eco-1bac-generale-3",
    "lessonSlug": "eco-1bac-generale",
    "youtubeId": "t1C8pDHUV4U",
    "title": "Exercice corrigé - Le circuit economique",
    "channel": "TAHA ECO",
    "duration": "11:11",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Économie générale : activité économique et agents » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « الاقتصاد العام: النشاط الاقتصادي والفاعلون » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:40",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:25",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-gestion-1bac-comptabilite-1",
    "lessonSlug": "gestion-1bac-comptabilite",
    "youtubeId": "pro1EIBCwjA",
    "title": "Exercice corrigé : CPC + Bilan en darija | 1ère Bac SEG",
    "channel": "Majda Eco",
    "duration": "11:25",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Comptabilité : bilan et compte de résultat » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « المحاسبة: الميزانية وجدول النتائج » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "7:30",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-gestion-1bac-comptabilite-2",
    "lessonSlug": "gestion-1bac-comptabilite",
    "youtubeId": "WXtaUN0YdfY",
    "title": "1BAC Comptabilité générale : la notion de l'entreprise الحصة الأولى",
    "channel": "Prof Youssef",
    "duration": "5:25",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Comptabilité : bilan et compte de résultat » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « المحاسبة: الميزانية وجدول النتائج » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "1:45",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "3:35",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  },
  {
    "id": "vid-gestion-1bac-comptabilite-3",
    "lessonSlug": "gestion-1bac-comptabilite",
    "youtubeId": "snWb37f-b5s",
    "title": "Comptabilité et MF 1èr BAC \"SEG\" - Chapitre 1: Introduction à la comptabilité générale \"Partie 1\"",
    "channel": "FATHI ECO",
    "duration": "9:41",
    "lang": "fr",
    "level": "1bac",
    "focus": "Exercices corrigés",
    "takeaway": {
      "fr": "S'entraîner sur « Comptabilité : bilan et compte de résultat » avec un corrigé expliqué pas à pas.",
      "ar": "تمارين حول « المحاسبة: الميزانية وجدول النتائج » مع الحل خطوة بخطوة."
    },
    "timestamps": [
      {
        "time": "0:00",
        "label": {
          "fr": "Introduction",
          "ar": "مقدمة"
        }
      },
      {
        "time": "3:10",
        "label": {
          "fr": "Énoncé et méthode",
          "ar": "نص التمرين والمنهجية"
        }
      },
      {
        "time": "6:25",
        "label": {
          "fr": "Correction pas à pas",
          "ar": "التصحيح خطوة بخطوة"
        }
      }
    ]
  }
];
