import type { Level, Localized, Profile, SubjectId, Track } from "../types";

export type TrapTrack = "1bac" | "2bac" | "libre";
export type TrapFiliere = "SM" | "PC" | "SVT" | "SE/SGC" | "Lettres";

export type ExamTrap = {
  id: string;
  track: TrapTrack[];
  filiere: TrapFiliere[];
  subject: SubjectId;
  lessonId: string;
  examSource: string;
  severity: "high" | "medium";
  title: Localized;
  wrongExample: Localized;
  rightExample: Localized;
  whyPointsLost: Localized;
  quickRule: Localized;
};

export const TRAPS_KEY = "9rayti_trap_mastery_v1";

export const EXAM_TRAPS: ExamTrap[] = [
  {
    id: "math-integral-sign",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT", "SE/SGC"],
    subject: "math",
    lessonId: "math-calcul-integral",
    examSource: "National 2023 • Normale",
    severity: "high",
    title: { fr: "Signe d'une intégrale sous la courbe", ar: "إشارة التكامل تحت المنحنى" },
    wrongExample: {
      fr: "Si $f(x)\\le 0$ sur $[a,b]$, alors $\\int_a^b f(x)\\,dx \\ge 0$.",
      ar: "إذا كان $f(x)\\le 0$ على $[a,b]$ فإن $\\int_a^b f(x)\\,dx \\ge 0$.",
    },
    rightExample: {
      fr: "Si $f\\le 0$, l'aire est comptée négativement : $\\int_0^1 (-x^2)\\,dx = -\\frac13$.",
      ar: "إذا كان $f\\le 0$ فالمساحة تُحسب سالبة: $\\int_0^1 (-x^2)\\,dx = -\\frac13$.",
    },
    whyPointsLost: {
      fr: "Oublier le signe annule le calcul : −1 pt sur la question d'intégrale.",
      ar: "نسيان الإشارة يلغي الحساب: −1 ن على سؤال التكامل.",
    },
    quickRule: {
      fr: "Sous l'axe des abscisses = intégrale négative.",
      ar: "تحت محور الأفاصيل = تكامل سالب.",
    },
  },
  {
    id: "math-domain",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT", "SE/SGC"],
    subject: "math",
    lessonId: "math-limites",
    examSource: "National 2022 • Rattrapage",
    severity: "high",
    title: { fr: "Domaine de définition avant l'étude", ar: "مجال التعريف قبل الدراسة" },
    wrongExample: {
      fr: "Étudier $f(x)=\\ln(x^2-1)$ sur $\\mathbb R$ sans retirer les valeurs interdites.",
      ar: "دراسة $f(x)=\\ln(x^2-1)$ على $\\mathbb R$ دون استبعاد القيم الممنوعة.",
    },
    rightExample: {
      fr: "$D_f=|x|>1$, donc $]-\\infty,-1[\\cup]1,+\\infty[$.",
      ar: "$D_f=|x|>1$، إذن $]-\\infty,-1[\\cup]1,+\\infty[$.",
    },
    whyPointsLost: {
      fr: "Un domaine faux rend la limite et la dérivée fausses : −1,5 pt.",
      ar: "مجال خاطئ يجعل النهاية والمشتقة خاطئتين: −1.5 ن.",
    },
    quickRule: {
      fr: "D'abord le domaine, ensuite tout le reste.",
      ar: "أولاً مجال التعريف، ثم كل شيء آخر.",
    },
  },
  {
    id: "math-one-sided-limit",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT", "SE/SGC"],
    subject: "math",
    lessonId: "math-limites",
    examSource: "National 2024 • Normale",
    severity: "high",
    title: { fr: "Limite à gauche différente de la limite à droite", ar: "النهاية من اليسار تختلف عن النهاية من اليمين" },
    wrongExample: {
      fr: "Écrire $\\lim_{x\\to 0}\\frac1x=+\\infty$ sans préciser le côté.",
      ar: "كتابة $\\lim_{x\\to 0}\\frac1x=+\\infty$ دون تحديد الجهة.",
    },
    rightExample: {
      fr: "$\\lim_{x\\to 0^+}\\frac1x=+\\infty$ et $\\lim_{x\\to 0^-}\\frac1x=-\\infty$ : pas de limite en $0$.",
      ar: "$\\lim_{x\\to 0^+}\\frac1x=+\\infty$ و $\\lim_{x\\to 0^-}\\frac1x=-\\infty$: لا توجد نهاية عند $0$.",
    },
    whyPointsLost: {
      fr: "La conclusion sur la continuité est fausse : −1 pt.",
      ar: "الاستنتاج حول الاتصال خاطئ: −1 ن.",
    },
    quickRule: {
      fr: "Si les deux côtés diffèrent, la limite n'existe pas.",
      ar: "إذا اختلف الجانبان فلا وجود للنهاية.",
    },
  },
  {
    id: "math-composite-derivative",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT", "SE/SGC"],
    subject: "math",
    lessonId: "math-derivation",
    examSource: "Régional 2023 • Normale",
    severity: "high",
    title: { fr: "Dérivée d'une fonction composée", ar: "مشتقة دالة مركبة" },
    wrongExample: {
      fr: "$(\\ln(u))'=\\frac{1}{u}$ en oubliant $u'$.",
      ar: "$(\\ln(u))'=\\frac{1}{u}$ مع نسيان $u'$.",
    },
    rightExample: {
      fr: "$(\\ln(u))'=\\frac{u'}{u}$, par exemple $(\\ln(x^2+1))'=\\frac{2x}{x^2+1}$.",
      ar: "$(\\ln(u))'=\\frac{u'}{u}$، مثلاً $(\\ln(x^2+1))'=\\frac{2x}{x^2+1}$.",
    },
    whyPointsLost: {
      fr: "Toute la suite du tableau de variations est fausse : −1 à −2 pts.",
      ar: "يخطئ كل جدول التغيرات: من −1 إلى −2 ن.",
    },
    quickRule: {
      fr: "Fonction composée = dérivée de l'extérieur × dérivée de l'intérieur.",
      ar: "دالة مركبة = مشتقة الخارج × مشتقة الداخل.",
    },
  },
  {
    id: "math-arithmetic-term",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT", "SE/SGC"],
    subject: "math",
    lessonId: "math-suites",
    examSource: "National 2022 • Normale",
    severity: "medium",
    title: { fr: "Indice d'une suite arithmétique", ar: "رتبة حد المتتالية الحسابية" },
    wrongExample: {
      fr: "Écrire $u_n=u_0+nr$ pour $u_1$ quand le premier terme est $u_0$.",
      ar: "كتابة $u_n=u_0+nr$ من أجل $u_1$ بينما الحد الأول هو $u_0$.",
    },
    rightExample: {
      fr: "$u_n=u_0+nr$ et pour deux termes : $u_n=u_p+(n-p)r$.",
      ar: "$u_n=u_0+nr$ وبين حدين: $u_n=u_p+(n-p)r$.",
    },
    whyPointsLost: {
      fr: "Décalage d'un rang sur toute la question : −0,5 à −1 pt.",
      ar: "خطأ رتبة واحدة في السؤال كله: −0.5 إلى −1 ن.",
    },
    quickRule: {
      fr: "Premier terme $u_0$ → $n$ pas ; premier terme $u_1$ → $n-1$ pas.",
      ar: "الحد الأول $u_0$ → $n$ خطوة؛ الحد الأول $u_1$ → $n-1$ خطوة.",
    },
  },
  {
    id: "math-log-domain",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT", "SE/SGC"],
    subject: "math",
    lessonId: "math-logarithme-2bac",
    examSource: "National 2025 • Normale",
    severity: "medium",
    title: { fr: "Domaine du logarithme", ar: "مجال اللوغاريتم" },
    wrongExample: {
      fr: "Résoudre $\\ln x=-1$ en acceptant $x=-1/e$.",
      ar: "حل $\\ln x=-1$ وقبول $x=-1/e$.",
    },
    rightExample: {
      fr: "$\\ln$ n'est défini que sur $]0,+\\infty[$, donc $x=e^{-1}>0$.",
      ar: "$\\ln$ معرف فقط على $]0,+\\infty[$، إذن $x=e^{-1}>0$.",
    },
    whyPointsLost: {
      fr: "Une solution hors domaine coûte −0,5 pt et fausse l'ensemble des solutions.",
      ar: "حل خارج المجال يكلف −0.5 ن ويفسد مجموعة الحلول.",
    },
    quickRule: {
      fr: "Toujours écrire $x>0$ avant de résoudre avec $\\ln$.",
      ar: "اكتب دائماً $x>0$ قبل الحل بـ $\\ln$.",
    },
  },
  {
    id: "math-complex-modulus",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT", "SE/SGC"],
    subject: "math",
    lessonId: "math-complexes",
    examSource: "National 2024 • Rattrapage",
    severity: "medium",
    title: { fr: "Module et argument dans le bon quadrant", ar: "المعيار والعمدة في الربع الصحيح" },
    wrongExample: {
      fr: "Pour $z=-1+i$, écrire $\\arg z=\\frac\\pi4$ sans regarder le quadrant.",
      ar: "من أجل $z=-1+i$، كتابة $\\arg z=\\frac\\pi4$ دون النظر إلى الربع.",
    },
    rightExample: {
      fr: "$|z|=\\sqrt2$ et $\\arg z=\\frac{3\\pi}{4}$ car $\\operatorname{Re}(z)<0$.",
      ar: "$|z|=\\sqrt2$ و $\\arg z=\\frac{3\\pi}{4}$ لأن $\\operatorname{Re}(z)<0$.",
    },
    whyPointsLost: {
      fr: "Un argument faux fausse la forme trigonométrique : −0,5 à −1 pt.",
      ar: "عمدة خاطئة تخطئ الصيغة المثلثية: −0.5 إلى −1 ن.",
    },
    quickRule: {
      fr: "Place le point dans le repère avant de calculer l'argument.",
      ar: "ضع النقطة في المعلم قبل حساب العمدة.",
    },
  },
  {
    id: "math-prob-condition",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT", "SE/SGC"],
    subject: "math",
    lessonId: "math-probabilites",
    examSource: "National 2023 • Rattrapage",
    severity: "medium",
    title: { fr: "Confondre $P(A\\cap B)$ et $P_A(B)$", ar: "الخلط بين $P(A\\cap B)$ و $P_A(B)$" },
    wrongExample: {
      fr: "Calculer $P_A(B)=P(A\\cap B)$ sans diviser par $P(A)$.",
      ar: "حساب $P_A(B)=P(A\\cap B)$ دون القسمة على $P(A)$.",
    },
    rightExample: {
      fr: "$P_A(B)=\\frac{P(A\\cap B)}{P(A)}$ avec $P(A)\\ne0$.",
      ar: "$P_A(B)=\\frac{P(A\\cap B)}{P(A)}$ مع $P(A)\\ne0$.",
    },
    whyPointsLost: {
      fr: "La probabilité conditionnelle est fausse : −1 pt.",
      ar: "الاحتمال الشرطي خاطئ: −1 ن.",
    },
    quickRule: {
      fr: "Conditionnel = intersection divisée par la condition.",
      ar: "الشرطي = التقاطع مقسوماً على الشرط.",
    },
  },
  {
    id: "math-1bac-derivative",
    track: ["1bac"],
    filiere: ["SM", "PC", "SVT", "SE/SGC"],
    subject: "math",
    lessonId: "math-cc-limites-derivation",
    examSource: "Régional 2023 • Normale",
    severity: "medium",
    title: { fr: "Tangente : pente = nombre dérivé", ar: "المماس: الميل = العدد المشتق" },
    wrongExample: {
      fr: "Écrire $y=f(x_0)(x-x_0)+f'(x_0)$.",
      ar: "كتابة $y=f(x_0)(x-x_0)+f'(x_0)$.",
    },
    rightExample: {
      fr: "$y=f'(x_0)(x-x_0)+f(x_0)$.",
      ar: "$y=f'(x_0)(x-x_0)+f(x_0)$.",
    },
    whyPointsLost: {
      fr: "Équation de tangente fausse : −0,75 à −1 pt.",
      ar: "معادلة المماس خاطئة: −0.75 إلى −1 ن.",
    },
    quickRule: {
      fr: "La pente est $f'(x_0)$, pas $f(x_0)$.",
      ar: "الميل هو $f'(x_0)$ وليس $f(x_0)$.",
    },
  },
  {
    id: "math-1bac-trigo",
    track: ["1bac"],
    filiere: ["SM", "PC", "SVT", "SE/SGC", "Lettres"],
    subject: "math",
    lessonId: "math-trigo",
    examSource: "Régional 2022 • Normale",
    severity: "medium",
    title: { fr: "Valeurs exactes de $\\cos$ et $\\sin$", ar: "القيم الدقيقة لـ $\\cos$ و $\\sin$" },
    wrongExample: {
      fr: "Écrire $\\cos\\frac\\pi3=\\frac12$ et $\\sin\\frac\\pi3=\\frac12$.",
      ar: "كتابة $\\cos\\frac\\pi3=\\frac12$ و $\\sin\\frac\\pi3=\\frac12$.",
    },
    rightExample: {
      fr: "$\\cos\\frac\\pi3=\\frac12$ et $\\sin\\frac\\pi3=\\frac{\\sqrt3}{2}$.",
      ar: "$\\cos\\frac\\pi3=\\frac12$ و $\\sin\\frac\\pi3=\\frac{\\sqrt3}{2}$.",
    },
    whyPointsLost: {
      fr: "Une valeur exacte fausse fait tomber tout le calcul : −0,5 pt.",
      ar: "قيمة دقيقة خاطئة تُسقط الحساب كله: −0.5 ن.",
    },
    quickRule: {
      fr: "Retiens le cercle trigonométrique : $\\sin$ monte, $\\cos$ descend.",
      ar: "احفظ الدائرة المثلثية: $\\sin$ يصعد و $\\cos$ ينزل.",
    },
  },
  {
    id: "pc-si-units",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT"],
    subject: "pc",
    lessonId: "pc-2bac-mecanique",
    examSource: "National 2024 • Normale",
    severity: "high",
    title: { fr: "Unités SI avant tout calcul", ar: "وحدات النظام الدولي قبل أي حساب" },
    wrongExample: {
      fr: "Utiliser $v=72\\,km/h$ directement dans $E_c=\\frac12mv^2$.",
      ar: "استعمال $v=72\\,km/h$ مباشرة في $E_c=\\frac12mv^2$.",
    },
    rightExample: {
      fr: "Convertir : $72\\,km/h=20\\,m/s$, puis $E_c=\\frac12\\times1000\\times20^2=2{,}0\\times10^5\\,J$.",
      ar: "التحويل: $72\\,km/h=20\\,m/s$، ثم $E_c=\\frac12\\times1000\\times20^2=2{,}0\\times10^5\\,J$.",
    },
    whyPointsLost: {
      fr: "Résultat hors unité SI : −1 pt, même avec la bonne formule.",
      ar: "نتيجة خارج وحدات SI: −1 ن حتى مع الصيغة الصحيحة.",
    },
    quickRule: {
      fr: "Mètres, kilogrammes, secondes : toujours convertir d'abord.",
      ar: "متر، كيلوغرام، ثانية: حوّل دائماً أولاً.",
    },
  },
  {
    id: "pc-current-direction",
    track: ["2bac", "libre", "1bac"],
    filiere: ["SM", "PC", "SVT"],
    subject: "pc",
    lessonId: "pc-dipole-rc",
    examSource: "National 2023 • Normale",
    severity: "high",
    title: { fr: "Sens du courant et orientation du dipôle RC", ar: "جهة التيار وتوجيه ثنائي القطب RC" },
    wrongExample: {
      fr: "Prendre $i<0$ pendant la charge d'un condensateur avec la convention récepteur.",
      ar: "أخذ $i<0$ أثناء شحن المكثف مع الاصطلاح المستقبل.",
    },
    rightExample: {
      fr: "En convention récepteur, $i=C\\frac{du_C}{dt}$ et $u_C$ augmente pendant la charge.",
      ar: "في الاصطلاح المستقبل $i=C\\frac{du_C}{dt}$ و $u_C$ يرتفع أثناء الشحن.",
    },
    whyPointsLost: {
      fr: "L'équation différentielle est fausse : −1 pt.",
      ar: "المعادلة التفاضلية خاطئة: −1 ن.",
    },
    quickRule: {
      fr: "Vérifie la flèche de tension et le sens de $i$ sur le schéma.",
      ar: "تحقق من سهم التوتر وجهة $i$ في الرسم.",
    },
  },
  {
    id: "pc-ph-equivalence",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT"],
    subject: "pc",
    lessonId: "pc-equilibre-chimique-et-reactions-acido-basiques",
    examSource: "National 2025 • Normale",
    severity: "high",
    title: { fr: "pH et point d'équivalence", ar: "pH ونقطة التكافؤ" },
    wrongExample: {
      fr: "Écrire que le pH à l'équivalence vaut toujours $7$.",
      ar: "كتابة أن pH عند التكافؤ يساوي دائماً $7$.",
    },
    rightExample: {
      fr: "À l'équivalence, le pH dépend des espèces : $7$ pour acide fort/base forte, $>7$ pour acide faible/base forte.",
      ar: "عند التكافؤ يعتمد pH على الأنواع: $7$ لقوي/قوي، $>7$ لضعيف/قوي.",
    },
    whyPointsLost: {
      fr: "Confondre équivalence et neutralité : −1 pt sur le dosage.",
      ar: "الخلط بين التكافؤ والتعادل: −1 ن في المعايرة.",
    },
    quickRule: {
      fr: "Équivalence = quantités stoechiométriques, pas pH neutre.",
      ar: "التكافؤ = كميات ستوكيومترية وليس pH متعادلاً.",
    },
  },
  {
    id: "pc-1bac-mole",
    track: ["1bac"],
    filiere: ["SM", "PC", "SVT"],
    subject: "pc",
    lessonId: "pc-mole",
    examSource: "Régional 2024 • Normale",
    severity: "high",
    title: { fr: "Masse molaire et quantité de matière", ar: "الكتلة المولية وكمية المادة" },
    wrongExample: {
      fr: "Calculer $n=\\frac{M}{m}$ au lieu de $n=\\frac{m}{M}$.",
      ar: "حساب $n=\\frac{M}{m}$ بدلاً من $n=\\frac{m}{M}$.",
    },
    rightExample: {
      fr: "$n=\\frac{m}{M}$ avec $m$ en g et $M$ en g/mol.",
      ar: "$n=\\frac{m}{M}$ مع $m$ بالغرام و $M$ بغرام/مول.",
    },
    whyPointsLost: {
      fr: "Toute la suite du calcul est fausse : −1 pt.",
      ar: "كل الحساب الموالي خاطئ: −1 ن.",
    },
    quickRule: {
      fr: "Masse divisée par masse molaire donne des moles.",
      ar: "الكتلة تقسيم الكتلة المولية تعطي المولات.",
    },
  },
  {
    id: "pc-1bac-concentration",
    track: ["1bac"],
    filiere: ["SM", "PC", "SVT"],
    subject: "pc",
    lessonId: "pc-cc-solutions",
    examSource: "Régional 2023 • Rattrapage",
    severity: "medium",
    title: { fr: "Volume en litres dans $C=n/V$", ar: "الحجم باللتر في $C=n/V$" },
    wrongExample: {
      fr: "Utiliser $V=250\\,mL$ sans convertir dans $C=\\frac{n}{V}$.",
      ar: "استعمال $V=250\\,mL$ دون تحويل في $C=\\frac{n}{V}$.",
    },
    rightExample: {
      fr: "$V=0{,}250\\,L$, donc $C=\\frac{0{,}05}{0{,}250}=0{,}20\\,mol/L$.",
      ar: "$V=0{,}250\\,L$، إذن $C=\\frac{0{,}05}{0{,}250}=0{,}20\\,mol/L$.",
    },
    whyPointsLost: {
      fr: "Concentration 1000 fois trop grande : −0,5 à −1 pt.",
      ar: "تركيز أكبر 1000 مرة: −0.5 إلى −1 ن.",
    },
    quickRule: {
      fr: "Le volume dans $C=n/V$ est toujours en litres.",
      ar: "الحجم في $C=n/V$ دائماً باللتر.",
    },
  },
  {
    id: "pc-wavelength",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT"],
    subject: "pc",
    lessonId: "pc-ondes",
    examSource: "National 2022 • Normale",
    severity: "medium",
    title: { fr: "Longueur d'onde et fréquence", ar: "طول الموجة والتواتر" },
    wrongExample: {
      fr: "Écrire $\\lambda=v\\cdot f$ au lieu de $\\lambda=v\\cdot T$.",
      ar: "كتابة $\\lambda=v\\cdot f$ بدلاً من $\\lambda=v\\cdot T$.",
    },
    rightExample: {
      fr: "$\\lambda=v\\cdot T=\\frac{v}{f}$, avec $T$ en secondes.",
      ar: "$\\lambda=v\\cdot T=\\frac{v}{f}$ مع $T$ بالثواني.",
    },
    whyPointsLost: {
      fr: "La longueur d'onde est fausse : −0,5 pt.",
      ar: "طول الموجة خاطئ: −0.5 ن.",
    },
    quickRule: {
      fr: "Période en haut, fréquence en bas : $\\lambda=v/f$.",
      ar: "الدور في البسط والتواتر في المقام: $\\lambda=v/f$.",
    },
  },
  {
    id: "pc-pile-electrodes",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT"],
    subject: "pc",
    lessonId: "pc-piles-et-electrolyse",
    examSource: "National 2024 • Normale",
    severity: "medium",
    title: { fr: "Pôle positif, anode et oxydation", ar: "القطب الموجب والمصعد والأكسدة" },
    wrongExample: {
      fr: "Dire que l'oxydation a lieu à la cathode et que la cathode est le pôle positif de la pile.",
      ar: "قول إن الأكسدة تحدث عند المهبط وأن المهبط هو القطب الموجب للعمود.",
    },
    rightExample: {
      fr: "À l'anode (pôle −) : oxydation ; à la cathode (pôle +) : réduction.",
      ar: "عند المصعد (القطب −): أكسدة؛ وعند المهبط (القطب +): إرجاع.",
    },
    whyPointsLost: {
      fr: "Les demi-équations sont inversées : −1 pt.",
      ar: "نصف المعادلتين معكوسان: −1 ن.",
    },
    quickRule: {
      fr: "Anode = oxydation ; cathode = réduction.",
      ar: "المصعد = أكسدة؛ المهبط = إرجاع.",
    },
  },
  {
    id: "svt-atp-glycolysis",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT"],
    subject: "svt",
    lessonId: "svt-utilisation-matieres-2bac",
    examSource: "National 2023 • Normale",
    severity: "high",
    title: { fr: "ATP et glycolyse : bilan exact", ar: "ATP والتحلل السكري: الحصيلة الدقيقة" },
    wrongExample: {
      fr: "Écrire que la glycolyse produit 38 ATP directement.",
      ar: "كتابة أن التحلل السكري ينتج 38 ATP مباشرة.",
    },
    rightExample: {
      fr: "Glycolyse : 2 ATP nets + 2 NADH ; le rendement total dépend de la voie anaérobie/aérobie.",
      ar: "التحلل السكري: 2 ATP صافية + 2 NADH؛ المردود الكلي يعتمد على المسار اللاهوائي/الهوائي.",
    },
    whyPointsLost: {
      fr: "Bilan énergétique faux : −1 à −1,5 pt.",
      ar: "الحصيلة الطاقية خاطئة: −1 إلى −1.5 ن.",
    },
    quickRule: {
      fr: "Sépare glycolyse, cycle de Krebs et chaîne respiratoire.",
      ar: "افصل التحلل السكري وحلقة كريبس والسلسلة التنفسية.",
    },
  },
  {
    id: "svt-mitosis-meiosis",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT"],
    subject: "svt",
    lessonId: "svt-transmission-de-l-information-genetique-et-genie-genetique",
    examSource: "National 2024 • Normale",
    severity: "high",
    title: { fr: "Mitose vs méiose : nombre de chromosomes", ar: "الانقسام الخيطي مقابل الاختزالي: عدد الصبغيات" },
    wrongExample: {
      fr: "Dire que la mitose produit 4 cellules haploïdes.",
      ar: "قول إن الانقسام الخيطي ينتج 4 خلايا أحادية الصيغة.",
    },
    rightExample: {
      fr: "Mitose : 2 cellules diploïdes identiques ; méiose : 4 cellules haploïdes différentes.",
      ar: "الانقسام الخيطي: خليتان ثنائيتا الصيغة متماثلتان؛ الاختزالي: 4 خلايا أحادية مختلفة.",
    },
    whyPointsLost: {
      fr: "Schema et conclusion faux : −1 pt.",
      ar: "المخطط والاستنتاج خاطئان: −1 ن.",
    },
    quickRule: {
      fr: "Mitose = 2 × 2n identiques ; méiose = 4 × n différentes.",
      ar: "خيطي = 2 × 2n متماثلة؛ اختزالي = 4 × n مختلفة.",
    },
  },
  {
    id: "svt-crossing-over",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT"],
    subject: "svt",
    lessonId: "svt-transmission-de-l-information-genetique-et-genie-genetique",
    examSource: "National 2022 • Rattrapage",
    severity: "medium",
    title: { fr: "Brassage intra et inter-chromosomique", ar: "التخليط داخل وخارج الصبغيات" },
    wrongExample: {
      fr: "Attribuer le crossing-over (brassage intra) à la métaphase I.",
      ar: "نسبة العبور (التخليط الداخلي) إلى الطور الاستوائي الأول.",
    },
    rightExample: {
      fr: "Brassage intra-chromosomique : prophase I (crossing-over) ; inter : métaphase I / anaphase I.",
      ar: "التخليط داخل الصبغي: الطور التمهيدي الأول (العبور)؛ الخارجي: الاستوائي الأول / الانفصالي الأول.",
    },
    whyPointsLost: {
      fr: "Confusion des phases : −0,5 à −1 pt.",
      ar: "الخلط بين الأطوار: −0.5 إلى −1 ن.",
    },
    quickRule: {
      fr: "Intra = prophase I ; inter = répartition des chromosomes en métaphase I.",
      ar: "داخلي = تمهيدي أول؛ خارجي = توزيع الصبغيات في استوائي أول.",
    },
  },
  {
    id: "svt-genotype-frequency",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT"],
    subject: "svt",
    lessonId: "svt-genetique-pop",
    examSource: "National 2025 • Normale",
    severity: "medium",
    title: { fr: "Fréquence génotypique et fréquence allélique", ar: "تواتر النمط الوراثي وتواتر الحليل" },
    wrongExample: {
      fr: "Calculer la fréquence de l'allèle $A$ avec $f(A)=n_{AA}/N$.",
      ar: "حساب تواتر الحليل $A$ بـ $f(A)=n_{AA}/N$.",
    },
    rightExample: {
      fr: "$f(A)=\\frac{2n_{AA}+n_{Aa}}{2N}$ et $p+q=1$.",
      ar: "$f(A)=\\frac{2n_{AA}+n_{Aa}}{2N}$ و $p+q=1$.",
    },
    whyPointsLost: {
      fr: "Fréquence allélique fausse : −0,5 pt.",
      ar: "تواتر الحليل خاطئ: −0.5 ن.",
    },
    quickRule: {
      fr: "Un homozygote compte double dans le calcul allélique.",
      ar: "المتماثل يُحسب مرتين في حساب الحليلات.",
    },
  },
  {
    id: "svt-immunity",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT"],
    subject: "svt",
    lessonId: "svt-immunologie",
    examSource: "National 2023 • Rattrapage",
    severity: "medium",
    title: { fr: "Réponse immunitaire primaire vs secondaire", ar: "الاستجابة المناعية الأولية مقابل الثانوية" },
    wrongExample: {
      fr: "Dire que la réponse secondaire produit surtout des IgM, plus lentement.",
      ar: "قول إن الاستجابة الثانوية تنتج أساساً IgM وببطء أكبر.",
    },
    rightExample: {
      fr: "La réponse secondaire est plus rapide, plus intense et produit surtout des IgG.",
      ar: "الاستجابة الثانوية أسرع وأقوى وتنتج أساساً IgG.",
    },
    whyPointsLost: {
      fr: "Le graphique et l'explication sont faux : −1 pt.",
      ar: "المنحنى والتفسير خاطئان: −1 ن.",
    },
    quickRule: {
      fr: "Secondaire = plus vite, plus fort, surtout IgG.",
      ar: "الثانوية = أسرع وأقوى وأغلبها IgG.",
    },
  },
  {
    id: "svt-1bac-reproduction",
    track: ["1bac"],
    filiere: ["SM", "PC", "SVT"],
    subject: "svt",
    lessonId: "svt-reproduction",
    examSource: "Régional 2024 • Normale",
    severity: "medium",
    title: { fr: "Chromosomes homologues et séparation", ar: "الصبغيات المتماثلة وانفصالها" },
    wrongExample: {
      fr: "Dire que les chromatides sœurs se séparent à l'anaphase I.",
      ar: "قول إن الكروماتيدات الشقيقة تنفصل في الطور الانفصالي الأول.",
    },
    rightExample: {
      fr: "Anaphase I : séparation des chromosomes homologues ; anaphase II : séparation des chromatides.",
      ar: "انفصالي أول: انفصال الصبغيات المتماثلة؛ انفصالي ثان: انفصال الكروماتيدات.",
    },
    whyPointsLost: {
      fr: "Schéma de méiose faux : −0,75 pt.",
      ar: "مخطط الانقسام الاختزالي خاطئ: −0.75 ن.",
    },
    quickRule: {
      fr: "Méiose I sépare les paires, méiose II sépare les chromatides.",
      ar: "الاختزالي الأول يفصل الأزواج والثاني يفصل الكروماتيدات.",
    },
  },
  {
    id: "fr-narrative-tenses",
    track: ["2bac", "libre", "1bac"],
    filiere: ["SM", "PC", "SVT", "SE/SGC", "Lettres"],
    subject: "fr",
    lessonId: "fr-langue-grammaire-temps-et-discours",
    examSource: "Régional 2023 • Normale",
    severity: "high",
    title: { fr: "Temps du récit : passé simple ou imparfait ?", ar: "أزمنة السرد: الماضي البسيط أم الناقص؟" },
    wrongExample: {
      fr: "Employer le passé simple pour décrire un décor ou une habitude.",
      ar: "استعمال الماضي البسيط لوصف ديكور أو عادة.",
    },
    rightExample: {
      fr: "Imparfait pour le décor et les habitudes ; passé simple pour les actions ponctuelles qui font avancer le récit.",
      ar: "الماضي الناقص للديكور والعادات؛ الماضي البسيط للأحداث المحددة التي تُحرّك السرد.",
    },
    whyPointsLost: {
      fr: "Confusion des valeurs des temps : −0,5 à −1 pt.",
      ar: "الخلط في قيم الأزمنة: −0.5 إلى −1 ن.",
    },
    quickRule: {
      fr: "Imparfait = décor ; passé simple = action.",
      ar: "الناقص = خلفية؛ البسيط = حدث.",
    },
  },
  {
    id: "fr-figures-style",
    track: ["2bac", "libre", "1bac"],
    filiere: ["SM", "PC", "SVT", "SE/SGC", "Lettres"],
    subject: "fr",
    lessonId: "fr-figures",
    examSource: "National 2024 • Normale",
    severity: "high",
    title: { fr: "Comparaison, métaphore ou personnification ?", ar: "التشبيه أم الاستعارة أم التشخيص؟" },
    wrongExample: {
      fr: "Appeler « métaphore » une figure qui contient « comme ».",
      ar: "تسمية التشبيه الذي يحتوي « comme » استعارة.",
    },
    rightExample: {
      fr: "Avec « comme », c'est une comparaison (deux éléments + outil) ; sans outil, c'est une métaphore.",
      ar: "مع « comme » إنه تشبيه (عنصران + أداة)؛ بدون أداة إنه استعارة.",
    },
    whyPointsLost: {
      fr: "Figure mal nommée, même si l'effet est compris : −0,5 pt.",
      ar: "تسمية خاطئة للصورة البلاغية حتى لو فُهم الأثر: −0.5 ن.",
    },
    quickRule: {
      fr: "Cherche l'outil de comparaison : « comme », « tel », « tel que ».",
      ar: "ابحث عن أداة التشبيه: « comme »، « tel »، « tel que ».",
    },
  },
  {
    id: "fr-tonalities",
    track: ["2bac", "libre"],
    filiere: ["SM", "PC", "SVT", "SE/SGC", "Lettres"],
    subject: "fr",
    lessonId: "fr-uvre-1-candide-voltaire",
    examSource: "National 2023 • Normale",
    severity: "medium",
    title: { fr: "Tonalité ironique ou pathétique ?", ar: "النبرة الساخرة أم المؤثرة؟" },
    wrongExample: {
      fr: "Dire qu'un texte ironique cherche toujours à faire rire sans critique.",
      ar: "قول إن النص الساخر يهدف فقط إلى الإضحاك دون نقد.",
    },
    rightExample: {
      fr: "L'ironie dit le contraire de ce qu'elle pense pour critiquer ; le pathétique suscite la pitié.",
      ar: "السخرية تقول عكس ما تقصده للنقد؛ المؤثر يثير الشفقة.",
    },
    whyPointsLost: {
      fr: "Tonalité identifiée sans indice : −0,5 à −1 pt.",
      ar: "تحديد النبرة دون مؤشر: −0.5 إلى −1 ن.",
    },
    quickRule: {
      fr: "Toujours citer un indice du texte pour justifier la tonalité.",
      ar: "اذكر دائماً مؤشراً من النص لتبرير النبرة.",
    },
  },
  {
    id: "fr-argumentative-figure",
    track: ["2bac", "libre", "1bac"],
    filiere: ["SM", "PC", "SVT", "SE/SGC", "Lettres"],
    subject: "fr",
    lessonId: "fr-argumentatif",
    examSource: "Régional 2022 • Rattrapage",
    severity: "medium",
    title: { fr: "Thèse, argument, exemple", ar: "الأطروحة والحجة والمثال" },
    wrongExample: {
      fr: "Présenter un exemple comme une thèse et une thèse comme un argument.",
      ar: "تقديم المثال كأطروحة والأطروحة كحجة.",
    },
    rightExample: {
      fr: "Thèse = idée défendue ; argument = raison ; exemple = cas concret qui illustre.",
      ar: "الأطروحة = الفكرة المدافعة؛ الحجة = السبب؛ المثال = حالة ملموسة توضّح.",
    },
    whyPointsLost: {
      fr: "Plan du texte argumentatif faux : −1 pt.",
      ar: "تصميم النص الحجاجي خاطئ: −1 ن.",
    },
    quickRule: {
      fr: "Idée → raison → exemple.",
      ar: "فكرة → سبب → مثال.",
    },
  },
];

export type TrapFilterOptions = {
  level?: TrapTrack;
  filieres?: TrapFiliere[] | null;
  subject?: string;
  lessonId?: string;
  severity?: "high" | "medium";
  search?: string;
};

export function levelKeyForProfile(profile: Profile | null | undefined): TrapTrack | undefined {
  if (!profile) return undefined;
  return profile.bacLibre ? "libre" : profile.level;
}

export function filieresForProfile(profile: Profile | null | undefined): TrapFiliere[] | null {
  if (!profile?.track) return null;
  return filieresForTrack(profile.track);
}

export function filieresForTrack(track: Track): TrapFiliere[] {
  switch (track) {
    case "sm":
      return ["SM"];
    case "pc":
      return ["PC"];
    case "svt":
      return ["SVT"];
    case "sciExp":
      return ["PC", "SVT"];
    case "eco":
      return ["SE/SGC"];
    case "lettres":
      return ["Lettres"];
    default:
      return [];
  }
}

export function filterTraps(list: ExamTrap[], opts: TrapFilterOptions = {}): ExamTrap[] {
  const query = (opts.search ?? "").trim().toLowerCase();
  return list.filter((trap) => {
    if (opts.level && !trap.track.includes(opts.level)) return false;
    if (
      opts.filieres &&
      opts.filieres.length > 0 &&
      !trap.filiere.some((f) => opts.filieres!.includes(f))
    ) {
      return false;
    }
    if (opts.subject && trap.subject !== opts.subject) return false;
    if (opts.lessonId && trap.lessonId !== opts.lessonId) return false;
    if (opts.severity && trap.severity !== opts.severity) return false;
    if (query) {
      const haystack = [
        trap.title.fr,
        trap.title.ar,
        trap.examSource,
        trap.quickRule.fr,
        trap.quickRule.ar,
        trap.lessonId,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export function filterTrapsForProfile(
  list: ExamTrap[],
  profile: Profile | null | undefined,
  opts: Omit<TrapFilterOptions, "level" | "filieres"> = {}
): ExamTrap[] {
  return filterTraps(list, {
    ...opts,
    level: levelKeyForProfile(profile),
    filieres: filieresForProfile(profile),
  });
}

/** Traps attached to a lesson, with the same level/track filter when a profile exists. */
export function trapsForLesson(
  lessonId: string,
  profile: Profile | null | undefined,
  list: ExamTrap[] = EXAM_TRAPS
): ExamTrap[] {
  const byLesson = list.filter((t) => t.lessonId === lessonId);
  if (byLesson.length === 0 || !profile) return byLesson;
  const filtered = filterTrapsForProfile(byLesson, profile);
  // Never hide a lesson trap because of an unusual track combination: the
  // lesson card should still warn the student about its own traps.
  return filtered.length > 0 ? filtered : byLesson;
}

export function lessonTrapCount(lessonId: string, list: ExamTrap[] = EXAM_TRAPS): number {
  return list.filter((t) => t.lessonId === lessonId).length;
}
