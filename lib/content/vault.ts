import type { Level, SubjectId, Track, VaultCard } from "../types";

/**
 * Official track groups used by the vault.
 * A student only sees the cards of the tracks that study them.
 */
/** Every filière: the regional exam subjects (arabe, français, philo, histoire-géo, islamique, anglais). */
const ALL_TRACKS: Track[] = ["sm", "pc", "svt", "eco", "lettres"];
/** 1ère Bac and 2ème Bac science streams (SM, PC, SVT). */
const SCIENCE_TRACKS: Track[] = ["sm", "pc", "svt"];
/** 2ème Bac maths: SM, PC, SVT and Économie (Lettres has no maths in 2ème Bac). */
const MATH_TRACKS: Track[] = ["sm", "pc", "svt", "eco", "lettres"];
/** Économie & Gestion filière. */
const ECO_TRACKS: Track[] = ["eco"];
/** Sciences de l'Ingénieur: 1ère Bac SM and PC only. */
const SI_TRACKS: Track[] = ["sm", "pc"];

/**
 * Bilingual card: French rules in `rules`, Arabic rules in `rulesAr`.
 * The vault shows `rulesAr` when the interface is Arabic.
 */
const B = (
  id: string,
  topic: SubjectId,
  frTitle: string,
  arTitle: string,
  rules: string[],
  rulesAr: string[],
  levels?: Level[],
  tracks?: Track[]
): VaultCard => ({
  id,
  topic,
  title: { fr: frTitle, ar: arTitle },
  rules,
  rulesAr,
  levels,
  tracks,
});

/**
 * Arabic-only card: title and rules are Arabic in every interface language.
 * `levels` and `tracks` restrict the card to the programmes that study it.
 */
const A = (
  id: string,
  topic: SubjectId,
  title: string,
  rules: string[],
  levels?: Level[],
  tracks?: Track[]
): VaultCard => ({
  id,
  topic,
  title: { fr: title, ar: title },
  rules,
  levels,
  tracks,
});

export const VAULT: VaultCard[] = [
  // ------------------------------------------------------------------ Math
  B(
    "math-derivees",
    "math",
    "Dérivées usuelles",
    "المشتقات الاعتيادية",
    [
      "$(x^n)' = n x^{n-1}$",
      "$(\\sqrt{x})' = \\dfrac{1}{2\\sqrt{x}}$",
      "$(\\ln x)' = \\dfrac{1}{x}$",
      "$(e^x)' = e^x$",
      "$(uv)' = u'v + uv'$",
      "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$",
      "$(u\\circ v)' = v' \\times (u'\\circ v)$",
    ],
    [
      "$(x^n)' = n x^{n-1}$",
      "$(\\sqrt{x})' = \\dfrac{1}{2\\sqrt{x}}$",
      "$(\\ln x)' = \\dfrac{1}{x}$",
      "$(e^x)' = e^x$",
      "مشتقة الجداء: $(uv)' = u'v + uv'$",
      "مشتقة الخارج: $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$",
      "مشتقة الدالة المركبة: $(u\\circ v)' = v' \\times (u'\\circ v)$",
    ],
    ["1bac", "2bac"],
    ["sm", "pc", "svt", "eco"]
  ),
  B(
    "math-limites",
    "math",
    "Limites & équivalents",
    "النهايات والمكافئات",
    [
      "$\\lim_{x\\to 0} \\dfrac{\\sin x}{x} = 1$",
      "$\\lim_{x\\to 0} \\dfrac{\\ln(1+x)}{x} = 1$",
      "$\\lim_{x\\to +\\infty} \\dfrac{\\ln x}{x} = 0$",
      "$\\lim_{x\\to +\\infty} \\dfrac{e^x}{x^n} = +\\infty$",
      "Formes indéterminées : $\\frac{0}{0},\\ \\frac{\\infty}{\\infty},\\ \\infty-\\infty,\\ 0\\times\\infty$",
    ],
    [
      "$\\lim_{x\\to 0} \\dfrac{\\sin x}{x} = 1$",
      "$\\lim_{x\\to 0} \\dfrac{\\ln(1+x)}{x} = 1$",
      "$\\lim_{x\\to +\\infty} \\dfrac{\\ln x}{x} = 0$",
      "$\\lim_{x\\to +\\infty} \\dfrac{e^x}{x^n} = +\\infty$",
      "حالات عدم التعيين: $\\frac{0}{0},\\ \\frac{\\infty}{\\infty},\\ \\infty-\\infty,\\ 0\\times\\infty$",
    ],
    ["1bac", "2bac"],
    ["sm", "pc", "svt", "eco"]
  ),
  B(
    "math-continuite",
    "math",
    "Continuité & TVI",
    "الاستمرارية ومبرهنة القيم الوسيطية",
    [
      "$f$ continue en $a$ si $\\lim_{x\\to a} f(x) = f(a)$",
      "TVI : si $f$ continue et $f(a)f(b) < 0$, il existe $c \\in ]a,b[$ avec $f(c)=0$",
      "Toute fonction dérivable est continue",
      "La réciproque est fausse : $|x|$ est continue mais non dérivable en $0$",
    ],
    [
      "$f$ مستمرة في $a$ إذا كان $\\lim_{x\\to a} f(x) = f(a)$",
      "مبرهنة القيم الوسيطية: إذا كانت $f$ مستمرة و $f(a)f(b) < 0$، فإنه يوجد $c \\in ]a,b[$ بحيث $f(c)=0$",
      "كل دالة قابلة للاشتقاق هي دالة مستمرة",
      "العكس غير صحيح: الدالة $|x|$ مستمرة لكنها غير قابلة للاشتقاق في $0$",
    ],
    ["1bac", "2bac"],
    ["sm", "pc", "svt", "eco"]
  ),
  B(
    "math-log-exp",
    "math",
    "Logarithme & exponentielle",
    "الدالة اللوغاريتمية والدالة الأسية",
    [
      "$\\ln(ab) = \\ln a + \\ln b$",
      "$\\ln\\left(\\dfrac{a}{b}\\right) = \\ln a - \\ln b$",
      "$\\ln(a^n) = n\\ln a$",
      "$e^{a+b} = e^a e^b$",
      "$e^{\\ln x} = x$ et $\\ln(e^x) = x$",
    ],
    [
      "$\\ln(ab) = \\ln a + \\ln b$",
      "$\\ln\\left(\\dfrac{a}{b}\\right) = \\ln a - \\ln b$",
      "$\\ln(a^n) = n\\ln a$",
      "$e^{a+b} = e^a e^b$",
      "$e^{\\ln x} = x$ و $\\ln(e^x) = x$",
    ],
    ["1bac", "2bac"],
    ["sm", "pc", "svt", "eco"]
  ),
  B(
    "math-suites",
    "math",
    "Suites",
    "المتتاليات",
    [
      "Arithmétique : $u_n = u_0 + nr$",
      "Géométrique : $u_n = u_0 q^n$",
      "$\\sum_{k=0}^{n} q^k = \\dfrac{1-q^{n+1}}{1-q}$",
      "$\\sum_{k=0}^{n} k = \\dfrac{n(n+1)}{2}$",
      "$|q| < 1 \\Rightarrow q^n \\to 0$",
    ],
    [
      "المتتالية الحسابية: $u_n = u_0 + nr$",
      "المتتالية الهندسية: $u_n = u_0 q^n$",
      "$\\sum_{k=0}^{n} q^k = \\dfrac{1-q^{n+1}}{1-q}$",
      "$\\sum_{k=0}^{n} k = \\dfrac{n(n+1)}{2}$",
      "إذا كان $|q| < 1$ فإن $q^n \\to 0$",
    ],
    ["1bac", "2bac"],
    ["sm", "pc", "svt", "eco"]
  ),
  B(
    "math-complexes",
    "math",
    "Nombres complexes",
    "الأعداد العقدية",
    [
      "$z = a+ib$, $i^2=-1$",
      "$|z| = \\sqrt{a^2+b^2}$",
      "$z = r e^{i\\theta}$",
      "$z^n = r^n e^{in\\theta}$",
      "$e^{i\\pi} + 1 = 0$",
    ],
    [
      "$z = a+ib$ و $i^2=-1$",
      "$|z| = \\sqrt{a^2+b^2}$",
      "الشكل الأسي: $z = r e^{i\\theta}$",
      "$z^n = r^n e^{in\\theta}$",
      "$e^{i\\pi} + 1 = 0$",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "math-trigo",
    "math",
    "Trigonométrie",
    "حساب المثلثات",
    [
      "$\\sin^2 x + \\cos^2 x = 1$",
      "$\\cos(a+b) = \\cos a\\cos b - \\sin a\\sin b$",
      "$\\sin(a+b) = \\sin a\\cos b + \\cos a\\sin b$",
      "$\\sin(2x) = 2\\sin x\\cos x$",
      "$\\cos(2x) = \\cos^2 x - \\sin^2 x$",
    ],
    [
      "$\\sin^2 x + \\cos^2 x = 1$",
      "$\\cos(a+b) = \\cos a\\cos b - \\sin a\\sin b$",
      "$\\sin(a+b) = \\sin a\\cos b + \\cos a\\sin b$",
      "$\\sin(2x) = 2\\sin x\\cos x$",
      "$\\cos(2x) = \\cos^2 x - \\sin^2 x$",
    ],
    ["1bac", "2bac"],
    ["sm", "pc", "svt", "eco"]
  ),
  B(
    "math-proba",
    "math",
    "Probabilités",
    "الاحتمالات",
    [
      "$P(A\\cup B) = P(A) + P(B) - P(A\\cap B)$",
      "$P(\\bar A) = 1 - P(A)$",
      "$P(A|B) = \\dfrac{P(A\\cap B)}{P(B)}$",
      "$E(X) = \\sum x_i P(X=x_i)$",
      "$V(X) = E(X^2) - (E(X))^2$",
    ],
    [
      "$P(A\\cup B) = P(A) + P(B) - P(A\\cap B)$",
      "$P(\\bar A) = 1 - P(A)$",
      "الاحتمال الشرطي: $P(A|B) = \\dfrac{P(A\\cap B)}{P(B)}$",
      "الأمل الرياضي: $E(X) = \\sum x_i P(X=x_i)$",
      "التباين: $V(X) = E(X^2) - (E(X))^2$",
    ],
    ["2bac"],
    ["sm", "pc", "svt", "eco"]
  ),
  B(
    "math-integrales",
    "math",
    "Intégrales & primitives",
    "التكامل والدوال الأصلية",
    [
      "$\\int_a^b f(x)\\,dx = F(b) - F(a)$",
      "$\\int u'u^n = \\dfrac{u^{n+1}}{n+1}$",
      "$\\int \\dfrac{u'}{u} = \\ln|u|$",
      "$\\int u'e^u = e^u$",
      "Intégration par parties : $\\int_a^b u'v = [uv]_a^b - \\int_a^b uv'$",
    ],
    [
      "$\\int_a^b f(x)\\,dx = F(b) - F(a)$",
      "$\\int u'u^n = \\dfrac{u^{n+1}}{n+1}$",
      "$\\int \\dfrac{u'}{u} = \\ln|u|$",
      "$\\int u'e^u = e^u$",
      "التكامل بالتجزئة: $\\int_a^b u'v = [uv]_a^b - \\int_a^b uv'$",
    ],
    ["2bac"],
    ["sm", "pc", "svt", "eco"]
  ),
  B(
    "math-equa-diff",
    "math",
    "Équations différentielles",
    "المعادلات التفاضلية",
    [
      "$y' = ay \\Rightarrow y = Ce^{ax}$",
      "$y' = ay+b \\Rightarrow y = Ce^{ax} - \\dfrac{b}{a}$",
      "$y'' + \\omega^2 y = 0 \\Rightarrow y = A\\cos(\\omega x) + B\\sin(\\omega x)$",
      "Condition initiale : calculer $C$",
    ],
    [
      "$y' = ay \\Rightarrow y = Ce^{ax}$",
      "$y' = ay+b \\Rightarrow y = Ce^{ax} - \\dfrac{b}{a}$",
      "$y'' + \\omega^2 y = 0 \\Rightarrow y = A\\cos(\\omega x) + B\\sin(\\omega x)$",
      "الشرط الابتدائي: احسب قيمة $C$",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "math-geometrie-espace",
    "math",
    "Géométrie dans l'espace",
    "الهندسة الفضائية",
    [
      "$\\vec{u}\\cdot\\vec{v} = xx' + yy' + zz'$",
      "Plan : $ax+by+cz+d=0$",
      "Distance point-plan : $\\dfrac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$",
      "Sphère : $(x-a)^2+(y-b)^2+(z-c)^2 = R^2$",
    ],
    [
      "$\\vec{u}\\cdot\\vec{v} = xx' + yy' + zz'$",
      "معادلة المستوى: $ax+by+cz+d=0$",
      "المسافة بين نقطة ومستوى: $\\dfrac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$",
      "معادلة الكرة: $(x-a)^2+(y-b)^2+(z-c)^2 = R^2$",
    ],
    ["1bac", "2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "math-2bac-taf",
    "math",
    "Théorème des accroissements finis",
    "مبرهنة التزايدات المنتهية",
    [
      "Si $f$ continue sur $[a,b]$ et dérivable sur $]a,b[$, il existe $c \\in ]a,b[$ tel que $f(b)-f(a) = f'(c)(b-a)$",
      "Inégalité des accroissements finis : $|f(b)-f(a)| \\le M|b-a|$ si $|f'| \\le M$",
      "Si $f' = 0$ sur un intervalle, alors $f$ est constante",
      "Si $f' \\ge 0$, alors $f$ est croissante",
    ],
    [
      "إذا كانت $f$ مستمرة على $[a,b]$ وقابلة للاشتقاق على $]a,b[$، فإنه يوجد $c \\in ]a,b[$ بحيث $f(b)-f(a) = f'(c)(b-a)$",
      "متباينة التزايدات المنتهية: $|f(b)-f(a)| \\le M|b-a|$ إذا كان $|f'| \\le M$",
      "إذا كان $f' = 0$ على مجال، فالدالة $f$ ثابتة",
      "إذا كان $f' \\ge 0$ فالدالة $f$ تزايدية",
    ],
    ["2bac"],
    ["sm"]
  ),
  B(
    "math-2bac-arithmetique",
    "math",
    "Arithmétique dans Z",
    "الحساب في مجموعة الأعداد الصحيحة",
    [
      "Division euclidienne : $a = bq + r$ avec $0 \\le r < b$",
      "$a \\equiv b \\pmod n \\Leftrightarrow n \\mid (a-b)$",
      "Bézout : $\\gcd(a,b)=1 \\Leftrightarrow \\exists u,v$ tels que $au+bv=1$",
      "Gauss : si $a \\mid bc$ et $\\gcd(a,b)=1$, alors $a \\mid c$",
    ],
    [
      "القسمة الإقليدية: $a = bq + r$ مع $0 \\le r < b$",
      "$a \\equiv b \\pmod n$ يكافئ $n \\mid (a-b)$",
      "مبرهنة بيزو: $\\gcd(a,b)=1$ يكافئ وجود $u$ و $v$ بحيث $au+bv=1$",
      "مبرهنة غاوس: إذا كان $a \\mid bc$ و $\\gcd(a,b)=1$ فإن $a \\mid c$",
    ],
    ["2bac"],
    ["sm"]
  ),
  B(
    "math-2bac-structures",
    "math",
    "Structures algébriques",
    "البنيات الجبرية",
    [
      "Loi de composition interne sur $E$ : $E \\times E \\to E$",
      "Groupe : loi associative, élément neutre, symétrique",
      "Anneau : groupe additif et multiplication distributive",
      "Corps : anneau commutatif où tout élément non nul est inversible",
    ],
    [
      "القانون الداخلي على $E$: $E \\times E \\to E$",
      "الزمرة: قانون تجميعي، عنصر محايد، ومماثل لكل عنصر",
      "الحلقة: زمرة جمعية مع ضرب توزيعي",
      "الجسم: حلقة تبادلية كل عنصر غير منعدم فيها قابل للمقلوب",
    ],
    ["2bac"],
    ["sm"]
  ),
  B(
    "math-2bac-espaces-vectoriels",
    "math",
    "Espaces vectoriels",
    "الفضاءات المتجهية",
    [
      "Espace vectoriel sur $\\mathbb{R}$ : addition et multiplication par un réel",
      "Famille libre : $\\sum \\alpha_i v_i = 0 \\Rightarrow \\alpha_i = 0$",
      "Base : famille libre et génératrice",
      "Dimension : nombre de vecteurs d'une base",
    ],
    [
      "الفضاء المتجهي على $\\mathbb{R}$: جمع وضرب في عدد حقيقي",
      "الأسرة الحرة: $\\sum \\alpha_i v_i = 0$ يستلزم $\\alpha_i = 0$",
      "الأساس: أسرة حرة ومولدة",
      "البعد: عدد متجهات الأساس",
    ],
    ["2bac"],
    ["sm"]
  ),
  B(
    "math-1bac-limites",
    "math",
    "Limites & continuité (1ère Bac)",
    "النهايات والاستمرارية (الأولى باك)",
    [
      "$\\lim_{x\\to a} \\dfrac{f(x)-f(a)}{x-a}$ = nombre dérivé",
      "Asymptote verticale si la limite est infinie en $a$",
      "Asymptote horizontale si $\\lim_{x\\to\\infty} f(x) = L$",
      "Asymptote oblique si $\\lim (f(x)-(ax+b)) = 0$",
    ],
    [
      "$\\lim_{x\\to a} \\dfrac{f(x)-f(a)}{x-a}$ هو العدد المشتق",
      "مقارب عمودي إذا كانت النهاية لانهائية في $a$",
      "مقارب أفقي إذا كان $\\lim_{x\\to\\infty} f(x) = L$",
      "مقارب مائل إذا كان $\\lim (f(x)-(ax+b)) = 0$",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "math-1bac-derivation",
    "math",
    "Dérivation (1ère Bac)",
    "الاشتقاق (الأولى باك)",
    [
      "Équation de la tangente : $y = f'(a)(x-a) + f(a)$",
      "$f' > 0 \\Rightarrow f$ croissante",
      "$f' < 0 \\Rightarrow f$ décroissante",
      "Extremum local : $f'(a)=0$ et $f'$ change de signe",
    ],
    [
      "معادلة المماس: $y = f'(a)(x-a) + f(a)$",
      "إذا كان $f' > 0$ فالدالة $f$ تزايدية",
      "إذا كان $f' < 0$ فالدالة $f$ تناقصية",
      "القيمة الحدية المحلية: $f'(a)=0$ وتتغير إشارة $f'$ عند $a$",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "math-1bac-produit-scalaire",
    "math",
    "Produit scalaire (1ère Bac)",
    "الجداء السلمي (الأولى باك)",
    [
      "$\\vec{u}\\cdot\\vec{v} = \\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\cos\\theta$",
      "$\\vec{u}\\perp\\vec{v} \\Leftrightarrow \\vec{u}\\cdot\\vec{v}=0$",
      "$\\|\\vec{u}+\\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + 2\\vec{u}\\cdot\\vec{v} + \\|\\vec{v}\\|^2$",
      "Théorème d'Al-Kashi : $a^2 = b^2+c^2-2bc\\cos A$",
    ],
    [
      "$\\vec{u}\\cdot\\vec{v} = \\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\cos\\theta$",
      "$\\vec{u}\\perp\\vec{v} \\Leftrightarrow \\vec{u}\\cdot\\vec{v}=0$",
      "$\\|\\vec{u}+\\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + 2\\vec{u}\\cdot\\vec{v} + \\|\\vec{v}\\|^2$",
      "مبرهنة الكاشي: $a^2 = b^2+c^2-2bc\\cos A$",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "math-1bac-statistiques",
    "math",
    "Statistiques (1ère Bac)",
    "الإحصاء (الأولى باك)",
    [
      "Moyenne : $\\bar{x} = \\dfrac{\\sum n_i x_i}{N}$",
      "Variance : $V = \\dfrac{\\sum n_i(x_i-\\bar{x})^2}{N}$",
      "Écart-type : $\\sigma = \\sqrt{V}$",
      "Médiane : valeur qui partage la série en deux",
    ],
    [
      "المتوسط: $\\bar{x} = \\dfrac{\\sum n_i x_i}{N}$",
      "التباين: $V = \\dfrac{\\sum n_i(x_i-\\bar{x})^2}{N}$",
      "الانحراف المعياري: $\\sigma = \\sqrt{V}$",
      "الوسيط: القيمة التي تقسم السلسلة إلى قسمين",
    ],
    ["1bac"],
    ALL_TRACKS
  ),

  B(
    "math-1bac-logique",
    "math",
    "Logique & ensembles (1ère Bac)",
    "المنطق والمجموعات (الأولى باك)",
    [
      "Proposition : vraie ou fausse",
      "Implication : $P \\Rightarrow Q$",
      "Équivalence : $P \\Leftrightarrow Q$",
      "Ensemble : réunion, intersection, complémentaire",
    ],
    [
      "القضية: صادقة أو خاطئة",
      "الاستلزام: $P \\Rightarrow Q$",
      "التكافؤ: $P \\Leftrightarrow Q$",
      "المجموعة: الاتحاد، التقاطع، المتممة",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "math-1bac-barycentre",
    "math",
    "Barycentre (1ère Bac)",
    "المرجح (الأولى باك)",
    [
      "$G$ barycentre de $(A,a)$ et $(B,b)$ si $a\\vec{GA}+b\\vec{GB}=0$",
      "$\\vec{OG} = \\dfrac{a\\vec{OA}+b\\vec{OB}}{a+b}$",
      "Associativité : on peut regrouper les points",
      "Trois points alignés si l'un est barycentre des deux autres",
    ],
    [
      "$G$ مرجح $(A,a)$ و $(B,b)$ إذا كان $a\\vec{GA}+b\\vec{GB}=0$",
      "$\\vec{OG} = \\dfrac{a\\vec{OA}+b\\vec{OB}}{a+b}$",
      "التجميع: يمكن جمع النقاط في مرجح واحد",
      "تكون ثلاث نقط في استقامية إذا كان أحدها مرجحاً للآخرين",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "math-1bac-fonctions",
    "math",
    "Généralités sur les fonctions",
    "عموميات حول الدوال",
    [
      "Fonction paire : $f(-x)=f(x)$",
      "Fonction impaire : $f(-x)=-f(x)$",
      "Sens de variation : croissante ou décroissante",
      "Courbe : axe de symétrie ou centre de symétrie",
    ],
    [
      "دالة زوجية: $f(-x)=f(x)$",
      "دالة فردية: $f(-x)=-f(x)$",
      "اتجاه التغير: تزايد أو تناقص",
      "منحنى الدالة قد يتمتع بمحور تناظر أو مركز تناظر",
    ],
    ["1bac"],
    ALL_TRACKS
  ),

  B(
    "math-2bac-reciproques",
    "math",
    "Fonctions réciproques",
    "الدوال العكسية",
    [
      "Bijection : chaque $y$ a un seul antécédent",
      "$f^{-1}$ : symétrie par rapport à $y = x$",
      "$(f^{-1})'(b) = \\dfrac{1}{f'(a)}$",
      "Continuité et monotonie : conditions d'existence",
    ],
    [
      "التقابل: لكل $y$ سابقة واحدة",
      "$f^{-1}$: تناظر بالنسبة للمستقيم $y = x$",
      "$(f^{-1})'(b) = \\dfrac{1}{f'(a)}$",
      "الاتصال والرتابة: شروط الوجود",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "math-2bac-produit-vectoriel",
    "math",
    "Produit vectoriel & plans",
    "الجداء المتجهي والمستويات",
    [
      "$\\vec{u} \\wedge \\vec{v}$ est orthogonal à $\\vec{u}$ et $\\vec{v}$",
      "$\\|\\vec{u} \\wedge \\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$",
      "Aire du parallélogramme = norme du produit",
      "Plan : $ax + by + cz + d = 0$",
    ],
    [
      "$\\vec{u} \\wedge \\vec{v}$ عمودي على $\\vec{u}$ و$\\vec{v}$",
      "$\\|\\vec{u} \\wedge \\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\sin\\theta$",
      "مساحة متوازي الأضلاع = طول الجداء",
      "المستوى: $ax + by + cz + d = 0$",
    ],
    ["2bac"],
    ["sm"]
  ),
  B(
    "math-2bac-etude-fonctions",
    "math",
    "Étude de fonctions",
    "دراسة الدوال",
    [
      "Signe de $f'$ : sens de variation",
      "Asymptotes : horizontale, verticale, oblique",
      "Tableau de variation et extremums",
      "Concavité : signe de $f''$",
    ],
    [
      "إشارة $f'$: اتجاه التغير",
      "المقاربات: أفقية، عمودية، مائلة",
      "جدول التغيرات والقيم الحدية",
      "التقعر: إشارة $f''$",
    ],
    ["2bac"],
    MATH_TRACKS
  ),
  B(
    "math-2bac-integration",
    "math",
    "Calcul intégral : méthodes",
    "الحساب التكاملي: طرق",
    [
      "Intégration par parties",
      "Linéarité de l'intégrale",
      "Aire entre deux courbes",
      "Valeur moyenne : $\\dfrac{1}{b-a}\\int_a^b f$",
    ],
    [
      "التكامل بالأجزاء",
      "خطية التكامل",
      "مساحة بين منحيين",
      "القيمة المتوسطة: $\\dfrac{1}{b-a}\\int_a^b f$",
    ],
    ["2bac"],
    ["sm", "pc", "svt", "eco"]
  ),

  // -------------------------------------------------------- Physique-Chimie
  B(
    "pc-ondes",
    "pc",
    "Ondes",
    "الموجات",
    [
      "$v = \\dfrac{d}{\\Delta t}$",
      "$f = \\dfrac{1}{T}$",
      "$\\lambda = vT = \\dfrac{v}{f}$",
      "Diffraction si $a \\lesssim \\lambda$",
    ],
    [
      "$v = \\dfrac{d}{\\Delta t}$",
      "$f = \\dfrac{1}{T}$",
      "$\\lambda = vT = \\dfrac{v}{f}$",
      "الانعراج إذا كان $a \\lesssim \\lambda$",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "pc-radio",
    "pc",
    "Radioactivité",
    "التحولات النووية",
    [
      "$N(t) = N_0 e^{-\\lambda t}$",
      "$t_{1/2} = \\dfrac{\\ln 2}{\\lambda}$",
      "$E = \\Delta m\\,c^2$",
      "$1\\,\\mathrm{u} = 931{,}5\\,\\mathrm{MeV}/c^2$",
    ],
    [
      "$N(t) = N_0 e^{-\\lambda t}$",
      "$t_{1/2} = \\dfrac{\\ln 2}{\\lambda}$",
      "$E = \\Delta m\\,c^2$",
      "$1\\,\\mathrm{u} = 931{,}5\\,\\mathrm{MeV}/c^2$",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "pc-rc",
    "pc",
    "Dipôle RC",
    "ثنائي القطب RC",
    [
      "$\\tau = RC$",
      "$u_C(t) = E(1 - e^{-t/\\tau})$ (charge)",
      "$u_C(t) = E e^{-t/\\tau}$ (décharge)",
      "Énergie : $E_C = \\frac{1}{2}Cu_C^2$",
    ],
    [
      "$\\tau = RC$",
      "الشحن: $u_C(t) = E(1 - e^{-t/\\tau})$",
      "التفريغ: $u_C(t) = E e^{-t/\\tau}$",
      "الطاقة: $E_C = \\frac{1}{2}Cu_C^2$",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "pc-rl-rlc",
    "pc",
    "Dipôle RL & RLC",
    "ثنائي القطب RL و RLC",
    [
      "$\\tau = \\dfrac{L}{R}$",
      "$i(t) = I_0(1 - e^{-t/\\tau})$",
      "Résonance : $f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$",
      "$Z = \\sqrt{R^2 + (L\\omega - \\frac{1}{C\\omega})^2}$",
    ],
    [
      "$\\tau = \\dfrac{L}{R}$",
      "$i(t) = I_0(1 - e^{-t/\\tau})$",
      "الرنين: $f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$",
      "$Z = \\sqrt{R^2 + (L\\omega - \\frac{1}{C\\omega})^2}$",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "pc-mecanique",
    "pc",
    "Mécanique & lois de Newton",
    "الميكانيك وقوانين نيوتن",
    [
      "$\\sum \\vec{F} = m\\vec{a}$",
      "Chute libre : $v = gt$, $y = \\frac{1}{2}gt^2$",
      "Énergie mécanique : $E_m = E_c + E_p$",
      "Travail : $W = \\vec{F}\\cdot\\vec{d} = Fd\\cos\\alpha$",
    ],
    [
      "$\\sum \\vec{F} = m\\vec{a}$",
      "السقوط الحر: $v = gt$ و $y = \\frac{1}{2}gt^2$",
      "الطاقة الميكانيكية: $E_m = E_c + E_p$",
      "الشغل: $W = \\vec{F}\\cdot\\vec{d} = Fd\\cos\\alpha$",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "pc-chimie",
    "pc",
    "Chimie : acides & dosages",
    "الكيمياء: الأحماض والمعايرة",
    [
      "$n = \\dfrac{m}{M} = C V$",
      "$C_1 V_1 = C_2 V_2$ (dilution)",
      "$pH = -\\log[H_3O^+]$",
      "À l'équivalence : $n_{acide} = n_{base}$",
    ],
    [
      "$n = \\dfrac{m}{M} = C V$",
      "التخفيف: $C_1 V_1 = C_2 V_2$",
      "$pH = -\\log[H_3O^+]$",
      "عند التكافؤ: $n_{acide} = n_{base}$",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "pc-cinetique",
    "pc",
    "Cinétique chimique",
    "الحركية الكيميائية",
    [
      "Vitesse : $v = \\dfrac{1}{V}\\dfrac{dx}{dt}$",
      "Temps de demi-réaction : $t_{1/2}$",
      "Catalyseur : accélère sans être consommé",
      "Température ↑ ⇒ vitesse ↑",
    ],
    [
      "السرعة: $v = \\dfrac{1}{V}\\dfrac{dx}{dt}$",
      "زمن نصف التفاعل: $t_{1/2}$",
      "الحفاز: يسرّع التفاعل دون أن يُستهلك",
      "رفع درجة الحرارة يزيد سرعة التفاعل",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "pc-ondes-lumineuses",
    "pc",
    "Ondes lumineuses",
    "الموجات الضوئية",
    [
      "$v = \\dfrac{c}{n}$",
      "Loi de Snell-Descartes : $n_1\\sin i_1 = n_2\\sin i_2$",
      "Réfraction si $n_2 > n_1$, réflexion totale sinon",
      "Spectre visible : de $400\\,\\mathrm{nm}$ à $800\\,\\mathrm{nm}$",
    ],
    [
      "$v = \\dfrac{c}{n}$",
      "قانون سنل ديكارت: $n_1\\sin i_1 = n_2\\sin i_2$",
      "الانكسار عندما $n_2 > n_1$، والانعكاس الكلي في الحالة المعاكسة",
      "الطيف المرئي: من $400\\,\\mathrm{nm}$ إلى $800\\,\\mathrm{nm}$",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-equilibre-chimique",
    "pc",
    "Équilibre chimique",
    "التوازن الكيميائي",
    [
      "Réaction dans les deux sens : $\\rightleftharpoons$",
      "Taux d'avancement final : $\\tau = \\dfrac{x_f}{x_{max}}$",
      "Constante d'équilibre : $K = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$",
      "Le Chatelier : le système évolue pour réduire la perturbation",
    ],
    [
      "التفاعل في الاتجاهين: $\\rightleftharpoons$",
      "معدل التقدم النهائي: $\\tau = \\dfrac{x_f}{x_{max}}$",
      "ثابت التوازن: $K = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$",
      "مبدأ لوشاتلييه: يتطور النظام في اتجاه تقليل الإخلال",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-mouvements-plans",
    "pc",
    "Mouvements plans",
    "الحركات المستوية",
    [
      "Projectile : $x = v_0\\cos\\alpha\\,t$, $y = -\\frac{1}{2}gt^2 + v_0\\sin\\alpha\\,t$",
      "Trajectoire parabolique",
      "Particule chargée : $\\vec{F} = q\\vec{E}$",
      "Mouvement rectiligne uniformément accéléré dans un champ uniforme",
    ],
    [
      "القذيفة: $x = v_0\\cos\\alpha\\,t$ و $y = -\\frac{1}{2}gt^2 + v_0\\sin\\alpha\\,t$",
      "المسار قطع مكافئ",
      "الجسيم المشحون: $\\vec{F} = q\\vec{E}$",
      "حركة مستقيمة متسارعة بانتظام في مجال منتظم",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-evolution-spontanee",
    "pc",
    "Évolution spontanée",
    "التطور التلقائي للنظام",
    [
      "Quotient de réaction : $Q_r = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$",
      "$Q_r < K$ : sens direct",
      "$Q_r > K$ : sens inverse",
      "$Q_r = K$ : équilibre",
    ],
    [
      "حاصل التفاعل: $Q_r = \\dfrac{[C]^c[D]^d}{[A]^a[B]^b}$",
      "إذا كان $Q_r < K$ فالتفاعل في الاتجاه المباشر",
      "إذا كان $Q_r > K$ فالتفاعل في الاتجاه العكسي",
      "إذا كان $Q_r = K$ فالنظام في حالة توازن",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-piles",
    "pc",
    "Piles & énergie chimique",
    "الأعمدة والطاقة الكيميائية",
    [
      "Pile : oxydation à l'anode, réduction à la cathode",
      "Force électromotrice : $E = E_{cathode} - E_{anode}$",
      "Énergie : $W = QE = I\\Delta t\\,E$",
      "Courant extérieur : de la cathode vers l'anode",
    ],
    [
      "العمود: أكسدة عند المصعد واختزال عند المهبط",
      "القوة المحركة الكهربائية: $E = E_{cathode} - E_{anode}$",
      "الطاقة: $W = QE = I\\Delta t\\,E$",
      "اتجاه التيار خارج العمود: من المهبط إلى المصعد",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-satellites",
    "pc",
    "Satellites & planètes",
    "الأقمار الاصطناعية والكواكب",
    [
      "Gravitation : $F = G\\dfrac{mM}{r^2}$",
      "Vitesse orbitale : $v = \\sqrt{\\dfrac{GM}{r}}$",
      "Troisième loi de Kepler : $\\dfrac{T^2}{r^3} = \\dfrac{4\\pi^2}{GM}$",
      "Satellite géostationnaire : $T = 24\\,\\mathrm{h}$",
    ],
    [
      "التجاذب الكوني: $F = G\\dfrac{mM}{r^2}$",
      "السرعة المدارية: $v = \\sqrt{\\dfrac{GM}{r}}$",
      "القانون الثالث لكبلر: $\\dfrac{T^2}{r^3} = \\dfrac{4\\pi^2}{GM}$",
      "القمر الاصطناعي الجغرافي الثابت: $T = 24\\,\\mathrm{h}$",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-2bac-rotation",
    "pc",
    "Rotation d'un solide (2ème Bac)",
    "دوران جسم صلب (الثانية باك)",
    [
      "Moment d'inertie : $J_\\Delta$",
      "Couple : $M = J_\\Delta\\alpha$",
      "Énergie cinétique : $E_c = \\frac{1}{2}J_\\Delta\\omega^2$",
      "Conservation du moment cinétique si $M = 0$",
    ],
    [
      "عزم العطالة: $J_\\Delta$",
      "العزم: $M = J_\\Delta\\alpha$",
      "الطاقة الحركية: $E_c = \\frac{1}{2}J_\\Delta\\omega^2$",
      "انحفاظ العزم الحركي إذا كان $M = 0$",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-oscillateurs",
    "pc",
    "Oscillateurs mécaniques",
    "المتذبذبات الميكانيكية",
    [
      "Pendule élastique : $T = 2\\pi\\sqrt{\\dfrac{m}{k}}$",
      "Pendule simple : $T = 2\\pi\\sqrt{\\dfrac{l}{g}}$",
      "Période propre et amortissement",
      "Résonance : fréquence excitatrice = fréquence propre",
    ],
    [
      "النواس المرن: $T = 2\\pi\\sqrt{\\dfrac{m}{k}}$",
      "النواس البسيط: $T = 2\\pi\\sqrt{\\dfrac{l}{g}}$",
      "الدور الخاص والتخميد",
      "الرنين: تردد الإثارة يساوي التردد الخاص",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-energie-oscillations",
    "pc",
    "Énergie des oscillations",
    "طاقة التذبذبات",
    [
      "$E_c = \\frac{1}{2}mv^2$",
      "$E_p = \\frac{1}{2}kx^2$",
      "$E_m = E_c + E_p$",
      "Sans frottement, $E_m$ reste constante",
    ],
    [
      "$E_c = \\frac{1}{2}mv^2$",
      "$E_p = \\frac{1}{2}kx^2$",
      "$E_m = E_c + E_p$",
      "بدون احتكاك تبقى $E_m$ ثابتة",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-esterification",
    "pc",
    "Estérification & hydrolyse",
    "الأسترة والتحلل المائي",
    [
      "Acide + alcool $\\rightleftharpoons$ ester + eau",
      "Hydrolyse = réaction inverse",
      "Rendement limité par l'équilibre",
      "Catalyse par un acide",
    ],
    [
      "حمض + كحول $\\rightleftharpoons$ إستر + ماء",
      "التحلل المائي هو التفاعل العكسي",
      "المردود محدود بسبب التوازن",
      "الحفز بواسطة حمض",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-1bac-mecanique",
    "pc",
    "Mécanique (1ère Bac)",
    "الميكانيك (الأولى باك)",
    [
      "$\\vec{v} = \\dfrac{d\\vec{r}}{dt}$",
      "$\\vec{a} = \\dfrac{d\\vec{v}}{dt}$",
      "Mouvement rectiligne uniforme : $\\vec{v}$ constant, $\\vec{a}=0$",
      "Travail du poids : $W = mgh$",
    ],
    [
      "$\\vec{v} = \\dfrac{d\\vec{r}}{dt}$",
      "$\\vec{a} = \\dfrac{d\\vec{v}}{dt}$",
      "الحركة المستقيمة المنتظمة: $\\vec{v}$ ثابتة و $\\vec{a}=0$",
      "شغل الوزن: $W = mgh$",
    ],
    ["1bac"],
    SCIENCE_TRACKS
  ),
  B(
    "pc-1bac-champs",
    "pc",
    "Champs électrique & magnétique",
    "المجال الكهربائي والمغناطيسي",
    [
      "$E = \\dfrac{kQ}{r^2}$",
      "$F = qE$",
      "$B = \\dfrac{\\mu_0 I}{2\\pi r}$ (fil)",
      "Force de Laplace : $F = BIL\\sin\\alpha$",
    ],
    [
      "$E = \\dfrac{kQ}{r^2}$",
      "$F = qE$",
      "مجال سلك: $B = \\dfrac{\\mu_0 I}{2\\pi r}$",
      "قوة لابلاس: $F = BIL\\sin\\alpha$",
    ],
    ["1bac"],
    SCIENCE_TRACKS
  ),
  B(
    "pc-1bac-optique",
    "pc",
    "Optique géométrique",
    "البصريات الهندسية",
    [
      "Loi de Snell-Descartes : $n_1\\sin i_1 = n_2\\sin i_2$",
      "$\\dfrac{1}{\\overline{OA'}} - \\dfrac{1}{\\overline{OA}} = \\dfrac{1}{f'}$",
      "Grandissement : $\\gamma = \\dfrac{\\overline{OA'}}{\\overline{OA}}$",
      "Lentille convergente : $f' > 0$",
    ],
    [
      "قانون سنل ديكارت: $n_1\\sin i_1 = n_2\\sin i_2$",
      "$\\dfrac{1}{\\overline{OA'}} - \\dfrac{1}{\\overline{OA}} = \\dfrac{1}{f'}$",
      "التكبير: $\\gamma = \\dfrac{\\overline{OA'}}{\\overline{OA}}$",
      "العدسة المجمعة: $f' > 0$",
    ],
    ["1bac"],
    SCIENCE_TRACKS
  ),

  B(
    "pc-1bac-rotation",
    "pc",
    "Rotation autour d'un axe fixe",
    "الدوران حول محور ثابت",
    [
      "$v = r\\omega$",
      "$E_c = \\frac{1}{2}J_\\Delta\\omega^2$",
      "$M = J_\\Delta\\alpha$",
      "Moment d'inertie $J_\\Delta$ dépend de la masse et de la distance à l'axe",
    ],
    [
      "$v = r\\omega$",
      "$E_c = \\frac{1}{2}J_\\Delta\\omega^2$",
      "$M = J_\\Delta\\alpha$",
      "عزم العطالة $J_\\Delta$ يتعلق بالكتلة وتوزيعها حول المحور",
    ],
    ["1bac"],
    SCIENCE_TRACKS
  ),

  B(
    "pc-1bac-mesure-chimie",
    "pc",
    "Mesure en chimie",
    "القياس في الكيمياء",
    [
      "$n = \\dfrac{m}{M}$",
      "Nombre de particules : $N = n \\cdot N_A$",
      "Concentration molaire : $C = \\dfrac{n}{V}$",
      "Masse volumique : $m = \\rho V$",
    ],
    [
      "$n = \\dfrac{m}{M}$",
      "عدد الجزيئات: $N = n \\cdot N_A$",
      "التركيز المولي: $C = \\dfrac{n}{V}$",
      "الكتلة الحجمية: $m = \\rho V$",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-1bac-suivi-conductimetrie",
    "pc",
    "Suivi de transformation & conductimétrie",
    "تتبع التحول والقياس الموصلية",
    [
      "Tableau d'avancement : $n_i = n_{i0} - \\nu_i x$",
      "Avancement maximal : réactif limitant",
      "Conductance : $G = \\dfrac{1}{R}$",
      "Conductivité : $\\sigma = \\dfrac{G \\cdot L}{S}$",
    ],
    [
      "جدول التقدم: $n_i = n_{i0} - \\nu_i x$",
      "التقدم الأقصى: المتفاعل المحدد",
      "المواصلة: $G = \\dfrac{1}{R}$",
      "الموصلية: $\\sigma = \\dfrac{G \\cdot L}{S}$",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-1bac-acide-base",
    "pc",
    "Réactions acido-basiques",
    "التفاعلات الحمضية القاعدية",
    [
      "Acide : donneur de $H^+$, base : accepteur",
      "Couple $AH/A^-$",
      "$pH = -\\log[H_3O^+]$",
      "$[H_3O^+] = 10^{-pH}$",
    ],
    [
      "الحمض: مانح للبروتون، والقاعدة: مستقبلة له",
      "الثنائية $AH/A^-$",
      "$pH = -\\log[H_3O^+]$",
      "$[H_3O^+] = 10^{-pH}$",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-1bac-redox-dosage",
    "pc",
    "Oxydo-réduction & dosages",
    "الأكسدة والاختزال والمعايرة",
    [
      "Oxydation : perte d'électrons, réduction : gain",
      "Dosage : $C_A V_A = C_B V_B$ (1:1)",
      "À l'équivalence : $n_A = n_B$",
      "Indicateur coloré : changement de couleur",
    ],
    [
      "الأكسدة: فقدان الإلكترونات، والاختزال: اكتسابها",
      "المعايرة: $C_A V_A = C_B V_B$ (1:1)",
      "عند التكافؤ: $n_A = n_B$",
      "الكاشف الملون: تغير اللون",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-1bac-chimie-organique",
    "pc",
    "Chimie organique",
    "الكيمياء العضوية",
    [
      "Chaîne carbonée : alcanes, alcènes, alcynes",
      "Groupes caractéristiques : -OH, -CHO, -COOH, -CO-",
      "Formule brute et formule semi-développée",
      "Isomérie de chaîne, de position, de fonction",
    ],
    [
      "السلسلة الكربونية: الألكانات، الألكينات، الألكاينات",
      "المجموعات المميزة: هيدروكسيل، ألدهيد، حمض كربوكسيلي، كيتون",
      "الصيغة الإجمالية والصيغة نصف المفصلة",
      "التماكب: في السلسلة، في الموضع، في الوظيفة",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-1bac-circuits",
    "pc",
    "Circuits électriques",
    "الدارات الكهربائية",
    [
      "Loi d'Ohm : $U = RI$",
      "Loi des nœuds : $\\sum I = 0$",
      "Loi des mailles : $\\sum U = 0$",
      "Puissance : $P = UI = RI^2$",
    ],
    [
      "قانون أوم: $U = RI$",
      "قانون العقد: $\\sum I = 0$",
      "قانون الأعين: $\\sum U = 0$",
      "الاستطاعة: $P = UI = RI^2$",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-1bac-chaleur",
    "pc",
    "Énergie interne & transfert thermique",
    "الطاقة الداخلية والانتقال الحراري",
    [
      "$Q = mc\\Delta T$",
      "Énergie interne : $U$",
      "Transfert thermique du chaud vers le froid",
      "Travail : $W = Fd\\cos\\alpha$",
    ],
    [
      "$Q = mc\\Delta T$",
      "الطاقة الداخلية: $U$",
      "الانتقال الحراري من الجسم الساخن إلى البارد",
      "الشغل: $W = Fd\\cos\\alpha$",
    ],
    ["1bac"],
    ["sm"]
  ),
  B(
    "pc-1bac-sm-premier-principe",
    "pc",
    "Premier principe de la thermodynamique",
    "المبدأ الأول للترموديناميك",
    [
      "$\\Delta U = W + Q$",
      "Convention : énergie reçue > 0",
      "Travail des forces de pression : $W = -P\\Delta V$",
      "Transformations : isotherme, isobare, isochore",
    ],
    [
      "$\\Delta U = W + Q$",
      "اصطلاح: الطاقة الممتصة موجبة",
      "شغل القوى الضاغطة: $W = -P\\Delta V$",
      "تحولات: متساوي الحرارة، متساوي الضغط، متساوي الحجم",
    ],
    ["1bac"],
    ["sm"]
  ),
  B(
    "pc-1bac-sm-calorimetrie",
    "pc",
    "Calorimétrie & chaleur latente",
    "المسعرات والحرارة الكامنة",
    [
      "$Q = mc\\Delta T$",
      "Capacité thermique : $C = mc$",
      "Chaleur latente : $Q = mL$",
      "Calorimètre : équilibre thermique final",
    ],
    [
      "$Q = mc\\Delta T$",
      "السعة الحرارية: $C = mc$",
      "الحرارة الكامنة: $Q = mL$",
      "المسعر: توازن حراري نهائي",
    ],
    ["1bac"],
    ["sm"]
  ),
  B(
    "pc-1bac-sm-transferts",
    "pc",
    "Modes de transfert thermique",
    "أنماط الانتقال الحراري",
    [
      "Conduction : contact, sans déplacement de matière",
      "Convection : déplacement d'un fluide",
      "Rayonnement : sans support matériel",
      "Flux thermique : $\\Phi = \\dfrac{Q}{\\Delta t}$",
    ],
    [
      "التوصيل: تماس دون انتقال للمادة",
      "الحمل: انتقال سائل أو غاز",
      "الإشعاع: دون وسط مادي",
      "التدفق الحراري: $\\Phi = \\dfrac{Q}{\\Delta t}$",
    ],
    ["1bac"],
    ["sm"]
  ),
  B(
    "pc-1bac-images",
    "pc",
    "Images & miroir plan",
    "الصور والمرآة المستوية",
    [
      "Miroir plan : image virtuelle symétrique",
      "Objet réel : image virtuelle",
      "Lentille convergente : image réelle ou virtuelle",
      "Grandissement : $\\gamma = \\dfrac{\\overline{OA'}}{\\overline{OA}}$",
    ],
    [
      "المرآة المستوية: صورة تقديرية متماثلة",
      "الجسم الحقيقي: صورة تقديرية",
      "العدسة المجمعة: صورة حقيقية أو تقديرية",
      "التكبير: $\\gamma = \\dfrac{\\overline{OA'}}{\\overline{OA}}$",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),

  B(
    "pc-2bac-induction",
    "pc",
    "Induction électromagnétique",
    "التحريض الكهرومغناطيسي",
    [
      "Flux magnétique : $\\Phi = BS\\cos\\theta$",
      "Loi de Faraday : $e = -\\dfrac{d\\Phi}{dt}$",
      "Loi de Lenz : le courant s'oppose à la cause",
      "Auto-induction : $e = -L\\dfrac{di}{dt}$",
    ],
    [
      "التدفق المغناطيسي: $\\Phi = BS\\cos\\theta$",
      "قانون فاراداي: $e = -\\dfrac{d\\Phi}{dt}$",
      "قانون لينز: التيار يعارض السبب",
      "التحريض الذاتي: $e = -L\\dfrac{di}{dt}$",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-2bac-dualite",
    "pc",
    "Dualité onde-corpuscule",
    "الازدواجية موجة-جسيم",
    [
      "Photon : $E = h\\nu = \\dfrac{hc}{\\lambda}$",
      "Énergie d'extraction : $W_0$",
      "$E_c = h\\nu - W_0$",
      "Longueur d'onde : $\\lambda = \\dfrac{h}{p}$",
    ],
    [
      "الفوتون: $E = h\\nu = \\dfrac{hc}{\\lambda}$",
      "طاقة الاستخراج: $W_0$",
      "$E_c = h\\nu - W_0$",
      "طول الموجة: $\\lambda = \\dfrac{h}{p}$",
    ],
    ["2bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "pc-2bac-laplace",
    "pc",
    "Champ magnétique & force de Laplace",
    "المجال المغناطيسي وقوة لابلاس",
    [
      "$F = BIL\\sin\\alpha$",
      "Fil rectiligne : $B = \\dfrac{\\mu_0 I}{2\\pi r}$",
      "Solénoïde : $B = \\mu_0 n I$",
      "Sens : règle de la main droite",
    ],
    [
      "$F = BIL\\sin\\alpha$",
      "سلك مستقيمي: $B = \\dfrac{\\mu_0 I}{2\\pi r}$",
      "وشيعة: $B = \\mu_0 n I$",
      "الاتجاه: قاعدة اليد اليمنى",
    ],
    ["2bac"],
    ["sm", "pc"]
  ),

  // ------------------------------------------------------------------- SVT
  B(
    "svt-genetique",
    "svt",
    "Génétique",
    "الوراثة",
    [
      "Méiose : 1 cellule $2n$ → 4 cellules $n$",
      "Brassage interchromosomique : métaphase I",
      "Brassage intrachromosomique : prophase I (crossing-over)",
      "$F_2$ monohybridisme : $3:1$",
    ],
    [
      "الانقسام الاختزالي: خلية $2n$ تعطي أربع خلايا $n$",
      "التوزيع الحر: الطور الاستوائي الأول",
      "العبور: الطور التمهيدي الأول",
      "الجيل الثاني في الهجين الأحادي: $3:1$",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-immuno",
    "svt",
    "Immunologie",
    "المناعة",
    [
      "Immunité innée : rapide, non spécifique",
      "Immunité acquise : lymphocytes B (anticorps) et T (cellules)",
      "Réponse primaire lente, réponse secondaire rapide et forte",
      "Vaccin = mémoire immunitaire",
    ],
    [
      "المناعة الفطرية: سريعة وغير نوعية",
      "المناعة المكتسبة: اللمفاويات B تنتج الأجسام المضادة، واللمفاويات T تدافع عن الخلايا",
      "الاستجابة الأولى بطيئة، والثانية سريعة وقوية",
      "التلقيح = ذاكرة مناعية",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-neuro",
    "svt",
    "Neurophysiologie",
    "الجهاز العصبي",
    [
      "Potentiel de repos : $-70\\,\\mathrm{mV}$ environ",
      "Potentiel d'action : dépolarisation puis repolarisation",
      "Synapse : transmission par neurotransmetteur",
      "Réflexe myotatique : arc réflexe médullaire",
    ],
    [
      "كمون الراحة: حوالي $-70\\,\\mathrm{mV}$",
      "كمون العمل: إزالة الاستقطاب ثم إعادته",
      "المشبك: نقل السيالة بواسطة ناقل عصبي",
      "المنعكس العضلي: قوس منعكس نخاعي",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-geologie",
    "svt",
    "Géologie",
    "الجيولوجيا",
    [
      "Tectonique des plaques : dorsales, subductions, collisions",
      "Magmatisme : fusion partielle du manteau",
      "Roches magmatiques : grenue (refroidissement lent), microlitique (rapide)",
      "Métamorphisme : transformation à l'état solide",
    ],
    [
      "تكتونية الصفائح: الظهرات، الغوص، التصادم",
      "الماغماتية: انصهار جزئي للوشاح",
      "الصخور الماغماتية: حبيبية (تبريد بطيء) وميكروليتية (تبريد سريع)",
      "التحول: تغير البنية المعدنية في الحالة الصلبة",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-2bac-metabolisme",
    "svt",
    "Consommation de la matière organique",
    "استهلاك المادة العضوية وتدفق الطاقة",
    [
      "Respiration : glucose + O₂ → CO₂ + H₂O + énergie",
      "L'ATP rend l'énergie utilisable par la cellule",
      "Le muscle strié convertit l'énergie chimique en énergie mécanique",
      "Fermentation : dégradation sans oxygène",
    ],
    [
      "التنفس الخلوي يحول الغلوكوز والأكسجين إلى ثاني أكسيد الكربون وماء وطاقة",
      "جزيء ATP يجعل الطاقة قابلة للاستعمال داخل الخلية",
      "العضلة المخططة تحول الطاقة الكيميائية إلى طاقة ميكانيكية",
      "التخمر: تفكيك المادة العضوية بدون أكسجين",
    ],
    ["2bac"],
    ["svt"]
  ),
  B(
    "svt-2bac-populations",
    "svt",
    "Génétique des populations",
    "وراثة الجماعات",
    [
      "Biométrie : étude des caractères mesurables",
      "Hardy-Weinberg : $p^2 + 2pq + q^2 = 1$",
      "Fréquences stables sans mutation, migration ni sélection",
      "La dérive génétique modifie les fréquences",
    ],
    [
      "القياسات الحيوية: دراسة الصفات القابلة للقياس",
      "قانون هاردي-واينبرغ: $p^2 + 2pq + q^2 = 1$",
      "تبقى الترددات ثابتة بدون طفرة أو هجرة أو انتخاب",
      "الانحراف الوراثي يغيّر ترددات الأليلات",
    ],
    ["2bac"],
    ["svt"]
  ),
  B(
    "svt-2bac-immunite-adaptative",
    "svt",
    "Réponse immunitaire adaptative",
    "الاستجابة المناعية التكيفية",
    [
      "Antigène : molécule étrangère reconnue",
      "Réponse humorale : LB → plasmocytes → anticorps",
      "Réponse cellulaire : LT cytotoxiques détruisent les cellules infectées",
      "Mémoire immunitaire : deuxième réponse plus rapide",
    ],
    [
      "المستضد: جزيء غريب يتم التعرف عليه",
      "الاستجابة الخلطية: لمفاويات ب ← خلايا بلازمية ← أجسام مضادة",
      "الاستجابة الخلوية: لمفاويات ت قاتلة تدمر الخلايا المصابة",
      "الذاكرة المناعية: استجابة ثانية أسرع",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-2bac-vaccination",
    "svt",
    "Vaccination & sérothérapie",
    "التلقيح والعلاج بالمصل",
    [
      "Vaccin : antigène atténué, crée une mémoire",
      "Rappel : renforce la mémoire immunitaire",
      "Sérum : anticorps prêts, action immédiate",
      "Vaccination : protection individuelle et collective",
    ],
    [
      "اللقاح: مستضد موهن يخلق ذاكرة مناعية",
      "الجرعة التذكيرية: تقوي الذاكرة المناعية",
      "المصل: أجسام مضادة جاهزة، مفعول فوري",
      "التلقيح: حماية فردية وجماعية",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-2bac-immunopathologie",
    "svt",
    "Troubles du système immunitaire",
    "اضطرابات الجهاز المناعي",
    [
      "Allergie : réaction excessive à un antigène",
      "SIDA : le VIH détruit les LT4",
      "Maladie auto-immune : attaque du soi",
      "Greffe : rejet si incompatibilité HLA",
    ],
    [
      "الحساسية: رد فعل مفرط تجاه مستضد",
      "السيدا: فيروس نقص المناعة يدمر لمفاويات ت4",
      "المرض الذاتي المناعة: مهاجمة الذات",
      "زرع الأعضاء: رفض عند عدم التوافق HLA",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-2bac-genetique-humaine",
    "svt",
    "Génétique humaine",
    "الوراثة البشرية",
    [
      "Arbre généalogique : suit un caractère sur plusieurs générations",
      "Transmission autosomale dominante : un parent atteint suffit",
      "Transmission autosomale récessive : parents sains, enfant malade",
      "Transmission liée à l'X : plus fréquente chez les garçons",
      "Consanguinité : risque élevé de maladies récessives",
    ],
    [
      "شجرة النسب: تتبع صفة عبر عدة أجيال",
      "الانتقال الجسمي السائد: يكفي أحد الأبوين مصاباً",
      "الانتقال الجسمي المتنحي: أبوان سليمان وطفل مصاب",
      "الانتقال المرتبط بالصبغي X: أكثر شيوعاً عند الذكور",
      "زواج الأقارب: خطر مرتفع للأمراض المتنحية",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-2bac-genie",
    "svt",
    "Génie génétique",
    "الهندسة الوراثية",
    [
      "Enzymes de restriction : coupent l'ADN",
      "PCR : amplification de l'ADN",
      "Vecteur : transporte le gène d'intérêt",
      "OGM : organisme génétiquement modifié",
    ],
    [
      "أنزيمات القطع: تقطع الحمض النووي في مواقع محددة",
      "تقنية التضخيم تنتج نسخاً كثيرة من الحمض النووي",
      "الناقل: ينقل المورثة المرغوبة إلى الخلية",
      "الكائن المعدل وراثياً: كائن أُدخلت عليه مورثة جديدة",
    ],
    ["2bac"],
    ["svt"]
  ),
  B(
    "svt-1bac-ecologie",
    "svt",
    "Écologie (1ère Bac)",
    "البيئة (الأولى باك)",
    [
      "Écosystème = biotope + biocénose",
      "Chaîne alimentaire : producteurs → consommateurs → décomposeurs",
      "Flux de matière et d'énergie",
      "Équilibre écologique fragile",
    ],
    [
      "النظام البيئي = الوسط الحيوي + الجماعة الحيوية",
      "السلسلة الغذائية: منتجون، ثم مستهلكون، ثم مفككون",
      "تدفق المادة والطاقة",
      "التوازن البيئي هش",
    ],
    ["1bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-1bac-hormones",
    "svt",
    "Communication hormonale & nerveuse",
    "التواصل الهرموني والعصبي",
    [
      "Hormones : messages chimiques transportés par le sang",
      "Hypophyse : glande qui régule les autres glandes",
      "Message nerveux : transporté par les neurones",
      "Intégration neuro-hormonale : maintien de l'équilibre interne",
    ],
    [
      "الهرمونات: رسائل كيميائية ينقلها الدم",
      "الغدة النخامية: غدة تنظم باقي الغدد",
      "السيالة العصبية: تنقلها العصبونات",
      "التكامل العصبي الهرموني: حفظ التوازن الداخلي",
    ],
    ["1bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-1bac-production",
    "svt",
    "Production de la matière organique",
    "إنتاج المادة العضوية",
    [
      "Photosynthèse : énergie lumineuse → énergie chimique",
      "Chlorophylle : pigment qui capte la lumière",
      "Bilan : eau + dioxyde de carbone → matière organique + dioxygène",
      "Respiration cellulaire : libère l'énergie",
    ],
    [
      "التركيب الضوئي: تحويل الطاقة الضوئية إلى طاقة كيميائية",
      "اليخضور: خضاب يلتقط الضوء",
      "الحصيلة: ماء وثاني أكسيد الكربون يتحولان إلى مادة عضوية وأكسجين",
      "التنفس الخلوي: يحرر الطاقة",
    ],
    ["1bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-1bac-genetique",
    "svt",
    "Génétique (1ère Bac)",
    "الوراثة (الأولى باك)",
    [
      "ADN : double hélice, bases A-T et G-C",
      "Réplication : semi-conservative",
      "Mitose : 2 cellules identiques $2n$",
      "Méiose : 4 cellules haploïdes $n$",
    ],
    [
      "الحمض النووي: لولب مزدوج، القواعد A-T و G-C",
      "التضاعف: نصف محافظ",
      "الانقسام غير الاختزالي: خليتان متطابقتان $2n$",
      "الانقسام الاختزالي: أربع خلايا أحادية الصيغة $n$",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),

  B(
    "svt-1bac-meiose",
    "svt",
    "Reproduction sexuée & méiose",
    "التوالد الجنسي والانقسام الاختزالي",
    [
      "Méiose : deux divisions, 4 cellules haploïdes",
      "Brassage interchromosomique : anaphase I",
      "Brassage intrachromosomique : crossing-over",
      "Fécondation : rétablit la diploïdie",
    ],
    [
      "الانقسام الاختزالي: انقسامان، أربع خلايا أحادية الصيغة",
      "الخلط بين الصبغيات: الطور الانفصالي الأول",
      "الخلط داخل الصبغي: العبور الوراثي",
      "الإلقاح: يعيد الصيغة الثنائية",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),
  B(
    "svt-1bac-cycle-developpement",
    "svt",
    "Cycle de développement & fécondation",
    "دورة النمو والإلقاح",
    [
      "Cycle diplophasique : l'adulte est diploïde",
      "Fécondation externe ou interne",
      "Gestation et développement embryonnaire",
      "Alternance de phases chez les végétaux",
    ],
    [
      "دورة ثنائية الصيغة: البالغ ثنائي الصيغة",
      "إلقاح خارجي أو داخلي",
      "الحمل والنمو الجنيني",
      "تعاقب الأطوار عند النباتات",
    ],
    ["2bac"],
    SCIENCE_TRACKS
  ),

  // --------------------------------------------------------------- Économie
  B(
    "eco-offre-demande",
    "eco",
    "Offre & demande",
    "العرض والطلب",
    [
      "Offre ↑ ⇒ prix ↓",
      "Demande ↑ ⇒ prix ↑",
      "Équilibre : offre = demande",
      "Élasticité : sensibilité au prix",
    ],
    [
      "ارتفاع العرض يؤدي إلى انخفاض السعر",
      "ارتفاع الطلب يؤدي إلى ارتفاع السعر",
      "التوازن: العرض يساوي الطلب",
      "المرونة: حساسية الطلب للسعر",
    ],
    ["1bac", "2bac"],
    ECO_TRACKS
  ),
  B(
    "eco-1bac-fondements",
    "eco",
    "Fondements de la science économique",
    "أسس علم الاقتصاد",
    [
      "Besoin, bien et rareté : base de la science économique",
      "Choix économique : allocation de ressources rares",
      "Coût d'opportunité : ce à quoi on renonce",
      "Trois questions : quoi, comment, pour qui produire",
    ],
    [
      "الحاجة والسلعة والندرة: أساس علم الاقتصاد",
      "الاختيار الاقتصادي: توزيع الموارد النادرة",
      "كلفة الفرصة: ما نتخلى عنه",
      "الأسئلة الثلاثة: ماذا ننتج، كيف، ولمن",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "eco-1bac-activite",
    "eco",
    "Activité économique",
    "النشاط الاقتصادي",
    [
      "Agents : ménages, entreprises, État, institutions financières",
      "Opérations : production, répartition, consommation",
      "Circuit économique : flux réels et monétaires",
      "Marché : rencontre entre offre et demande",
    ],
    [
      "الفاعلون: الأسر، المقاولات، الدولة، المؤسسات المالية",
      "العمليات: الإنتاج، التوزيع، الاستهلاك",
      "الدورة الاقتصادية: تدفقات حقيقية ونقدية",
      "السوق: لقاء العرض والطلب",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "eco-1bac-repartition",
    "eco",
    "Répartition des revenus",
    "توزيع الدخول",
    [
      "Répartition primaire : salaires, profits, intérêts",
      "Redistribution : impôts et transferts",
      "Revenu disponible = revenu - impôts + transferts",
      "Objectif : réduire les inégalités",
    ],
    [
      "التوزيع الأولي: الأجور، الأرباح، الفوائد",
      "إعادة التوزيع: الضرائب والتحويلات",
      "الدخل المتاح = الدخل - الضرائب + التحويلات",
      "الهدف: تقليص التفاوتات",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "eco-1bac-consommation",
    "eco",
    "Consommation",
    "الاستهلاك",
    [
      "Consommation finale des ménages",
      "Propension moyenne = consommation / revenu",
      "Propension marginale = variation consommation / variation revenu",
      "Facteurs : revenu, prix, goûts, mode de vie",
    ],
    [
      "الاستهلاك النهائي للأسر",
      "الميل المتوسط للاستهلاك = الاستهلاك ÷ الدخل",
      "الميل الحدي للاستهلاك = تغير الاستهلاك ÷ تغير الدخل",
      "العوامل: الدخل، الأسعار، الأذواق، نمط الحياة",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "eco-1bac-epargne-investissement",
    "eco",
    "Épargne & investissement",
    "الادخار والاستثمار",
    [
      "Épargne = revenu - consommation",
      "Investissement : formation brute de capital fixe",
      "Financement : autofinancement, crédit, marché",
      "Investissement favorise la croissance",
    ],
    [
      "الادخار = الدخل - الاستهلاك",
      "الاستثمار: تكوين رأس مال ثابت",
      "التمويل: التمويل الذاتي، القرض، السوق",
      "الاستثمار يساهم في النمو",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "eco-1bac-statistiques",
    "eco",
    "Statistiques descriptives",
    "الإحصاء الوصفي",
    [
      "Moyenne : $\\bar{x} = \\dfrac{\\sum n_i x_i}{N}$",
      "Médiane : valeur centrale de la série",
      "Mode : valeur la plus fréquente",
      "Écart-type : dispersion des valeurs",
    ],
    [
      "المتوسط: $\\bar{x} = \\dfrac{\\sum n_i x_i}{N}$",
      "الوسيط: القيمة المركزية للسلسلة",
      "المنوال: القيمة الأكثر تكراراً",
      "الانحراف المعياري: تشتت القيم",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "eco-pib",
    "eco",
    "PIB & croissance",
    "الناتج الداخلي الخام والنمو",
    [
      "PIB = somme des valeurs ajoutées",
      "Croissance = variation du PIB",
      "PIB/habitant = PIB / population",
      "Croissance extensive ≠ intensive",
    ],
    [
      "الناتج الداخلي الخام = مجموع القيم المضافة",
      "النمو = تغير الناتج الداخلي الخام",
      "الناتج الفردي = الناتج الداخلي الخام ÷ السكان",
      "النمو الموسع (بالكم) يختلف عن النمو المكثف (بالجودة)",
    ],
    ["2bac"],
    ECO_TRACKS
  ),
  B(
    "eco-marche",
    "eco",
    "Le marché",
    "السوق",
    [
      "Marché = lieu de rencontre offre/demande",
      "Concurrence pure et parfaite : 5 conditions",
      "Monopole, oligopole, concurrence monopolistique",
      "Prix d'équilibre = offre = demande",
    ],
    [
      "السوق = لقاء العرض والطلب",
      "المنافسة التامة: خمس شروط",
      "الاحتكار، القلة، المنافسة الاحتكارية",
      "سعر التوازن: العرض يساوي الطلب",
    ],
    ["1bac"],
    ECO_TRACKS
  ),
  B(
    "eco-production",
    "eco",
    "Production & facteurs",
    "الإنتاج وعوامل الإنتاج",
    [
      "Facteurs : travail, capital, ressources naturelles",
      "Productivité = production / facteurs utilisés",
      "Valeur ajoutée = production - consommations intermédiaires",
      "Investissement ⇒ augmentation du capital",
    ],
    [
      "العوامل: العمل، رأس المال، الموارد الطبيعية",
      "المردودية = الإنتاج ÷ العوامل المستعملة",
      "القيمة المضافة = الإنتاج - الاستهلاكات الوسيطة",
      "الاستثمار يؤدي إلى زيادة رأس المال",
    ],
    ["1bac"],
    ECO_TRACKS
  ),
  B(
    "eco-monnaie",
    "eco",
    "Monnaie & financement",
    "النقود والتمويل",
    [
      "Fonctions : échange, réserve, unité de compte",
      "Masse monétaire : M1, M2, M3",
      "Inflation = perte du pouvoir d'achat",
      "Financement : interne, externe, marché financier",
    ],
    [
      "الوظائف: وسيط التبادل، حفظ القيمة، وحدة الحساب",
      "الكتلة النقدية: M1 و M2 و M3",
      "التضخم = تراجع القدرة الشرائية",
      "التمويل: داخلي، خارجي، سوق مالية",
    ],
    ["2bac"],
    ECO_TRACKS
  ),
  B(
    "eco-chomage-inflation",
    "eco",
    "Chômage & inflation",
    "البطالة والتضخم",
    [
      "Taux de chômage = chômeurs / population active",
      "Inflation = hausse générale et durable des prix",
      "Courbe de Phillips : chômage ↓ ⇒ inflation ↑",
      "Chômage structurel, conjoncturel, technique",
    ],
    [
      "معدل البطالة = العاطلون ÷ السكان النشطون",
      "التضخم = ارتفاع عام ومستمر في الأسعار",
      "منحنى فيليبس: انخفاض البطالة يقابله ارتفاع التضخم",
      "البطالة البنيوية، الظرفية، التقنية",
    ],
    ["2bac"],
    ECO_TRACKS
  ),
  B(
    "eco-politiques",
    "eco",
    "Politiques économiques",
    "السياسات الاقتصادية",
    [
      "Politique budgétaire : dépenses et recettes de l'État",
      "Politique monétaire : taux directeur, masse monétaire",
      "Relance vs rigueur",
      "Politique structurelle : long terme",
    ],
    [
      "السياسة المالية: نفقات وإيرادات الدولة",
      "السياسة النقدية: سعر الفائدة المديري والكتلة النقدية",
      "الإنعاش مقابل التقشف",
      "السياسة الهيكلية: المدى الطويل",
    ],
    ["2bac"],
    ECO_TRACKS
  ),

  B(
    "eco-2bac-circuit",
    "eco",
    "Circuit économique",
    "الدورة الاقتصادية",
    [
      "Agents : ménages, entreprises, État, extérieur",
      "Flux réels et flux monétaires opposés",
      "Épargne vers investissement via le marché financier",
      "Importations et exportations avec l'extérieur",
    ],
    [
      "الفاعلون: الأسر، المقاولات، الدولة، الخارج",
      "التدفقات الحقيقية والتدفقات النقدية في اتجاهين متعاكسين",
      "الادخار يتحول إلى استثمار عبر السوق المالية",
      "الواردات والصادرات مع العالم الخارجي",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "eco-2bac-echanges",
    "eco",
    "Échanges extérieurs",
    "المبادلات الخارجية",
    [
      "Balance commerciale = exportations - importations",
      "Solde positif = excédent, solde négatif = déficit",
      "Taux de couverture = exportations / importations × 100",
      "Compétitivité et taux de change influencent les échanges",
    ],
    [
      "الميزان التجاري = الصادرات - الواردات",
      "الرصيد الموجب = فائض، والرصيد السالب = عجز",
      "معدل التغطية = الصادرات ÷ الواردات × 100",
      "تتأثر المبادلات بالتنافسية وسعر الصرف",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "eco-2bac-developpement",
    "eco",
    "Développement",
    "التنمية",
    [
      "Développement = croissance + amélioration du niveau de vie",
      "IDH : santé, éducation, revenu",
      "Développement durable : économique, social, environnemental",
      "Inégalités Nord-Sud persistantes",
    ],
    [
      "التنمية = النمو + تحسين مستوى العيش",
      "مؤشر التنمية البشرية: الصحة، التعليم، الدخل",
      "التنمية المستدامة: اقتصادية، اجتماعية، بيئية",
      "التفاوتات بين الشمال والجنوب مستمرة",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "eco-2bac-mondialisation",
    "eco",
    "Mondialisation",
    "العولمة",
    [
      "Libéralisation des échanges et des capitaux",
      "Firmes multinationales : acteurs majeurs",
      "Délocalisation et division internationale du travail",
      "Risques : dépendance et inégalités",
    ],
    [
      "تحرير المبادلات ورؤوس الأموال",
      "الشركات المتعددة الجنسيات: فاعل أساسي",
      "نقل الأنشطة والتقسيم الدولي للعمل",
      "المخاطر: التبعية والتفاوتات",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "eco-2bac-ouverture",
    "eco",
    "Ouverture de l'économie",
    "انفتاح الاقتصاد",
    [
      "Ouverture = (exportations + importations) / PIB",
      "Avantages : marchés, technologies, financement",
      "Risques : concurrence et vulnérabilité externe",
      "Accords : OMC et libre-échange",
    ],
    [
      "الانفتاح = (الصادرات + الواردات) ÷ الناتج الداخلي الخام",
      "المزايا: أسواق، تكنولوجيا، تمويل",
      "المخاطر: المنافسة والهشاشة الخارجية",
      "الاتفاقيات: المنظمة العالمية للتجارة والتبادل الحر",
    ],
    ["2bac"],
    ["eco"]
  ),

  B(
    "eco-2bac-croissance",
    "eco",
    "Croissance économique",
    "النمو الاقتصادي",
    [
      "Croissance = hausse durable du PIB réel",
      "Taux de croissance = $(PIB_t - PIB_{t-1}) / PIB_{t-1} \\times 100$",
      "Sources : capital, travail, progrès technique",
      "Croissance extensive = plus de facteurs ; intensive = plus de productivité",
      "Limites : inégalités, pollution, épuisement des ressources",
    ],
    [
      "النمو = ارتفاع مستمر للناتج الداخلي الإجمالي الحقيقي",
      "معدل النمو = $(PIB_t - PIB_{t-1}) / PIB_{t-1} \\times 100$",
      "المصادر: الرأسمال، العمل، التقدم التقني",
      "النمو الممتد = عوامل أكثر؛ المكثف = إنتاجية أعلى",
      "الحدود: التفاوتات، التلوث، استنزاف الموارد",
    ],
    ["2bac"],
    ECO_TRACKS
  ),
  B(
    "eco-2bac-politique-budgetaire",
    "eco",
    "Politique budgétaire",
    "السياسة المالية",
    [
      "Instruments : dépenses publiques et impôts",
      "Relance : hausse des dépenses ou baisse des impôts",
      "Rigueur : baisse des dépenses ou hausse des impôts",
      "Solde budgétaire = recettes - dépenses",
      "Déficit financé par l'emprunt, donc par la dette",
    ],
    [
      "الأدوات: النفقات العمومية والضرائب",
      "الإنعاش: زيادة النفقات أو تخفيض الضرائب",
      "التقشف: تخفيض النفقات أو زيادة الضرائب",
      "الرصيد المالي = الإيرادات - النفقات",
      "العجز يُموَّل بالاقتراض، أي بالدين",
    ],
    ["2bac"],
    ECO_TRACKS
  ),
  B(
    "eco-2bac-politique-monetaire",
    "eco",
    "Politique monétaire",
    "السياسة النقدية",
    [
      "Menée par Bank Al-Maghrib",
      "Taux directeur : coût du crédit",
      "Baisse du taux : relance du crédit et de l'investissement",
      "Hausse du taux : freine l'inflation",
      "Autres outils : réserves obligatoires, open market",
    ],
    [
      "يقودها بنك المغرب",
      "سعر الفائدة المديري: كلفة الائتمان",
      "تخفيض السعر: إنعاش الائتمان والاستثمار",
      "رفع السعر: كبح التضخم",
      "أدوات أخرى: الاحتياطي الإلزامي، السوق المفتوحة",
    ],
    ["2bac"],
    ECO_TRACKS
  ),
  B(
    "eco-2bac-statistiques",
    "eco",
    "Statistiques",
    "الإحصاء",
    [
      "Moyenne : $\\bar x = \\sum n_i x_i / N$",
      "Médiane : coupe la série en deux, résiste aux valeurs extrêmes",
      "Taux de variation : $(V_1 - V_0) / V_0 \\times 100$",
      "Indice base 100 : $I_1 = V_1 / V_0 \\times 100$",
      "Deux hausses de 10 % donnent +21 %, pas +20 %",
    ],
    [
      "المتوسط: $\\bar x = \\sum n_i x_i / N$",
      "الوسيط: يقسم السلسلة إلى نصفين ويتأثر أقل بالقيم الشاذة",
      "معدل التغير: $(V_1 - V_0) / V_0 \\times 100$",
      "الرقم الاستدلالي بأساس 100: $I_1 = V_1 / V_0 \\times 100$",
      "ارتفاعان بـ 10% يساويان +21% وليس +20%",
    ],
    ["2bac"],
    ECO_TRACKS
  ),

  // --------------------------------------------------------------- Gestion
  B(
    "gestion-bilan",
    "gestion",
    "Bilan",
    "الميزانية",
    [
      "Actif = emplois",
      "Passif = ressources",
      "Actif = Passif",
      "Bilan = photo à une date donnée",
    ],
    [
      "الأصول = الاستخدامات",
      "الخصوم = الموارد",
      "الأصول تساوي الخصوم",
      "الميزانية = صورة في تاريخ محدد",
    ],
    ["1bac", "2bac"],
    ECO_TRACKS
  ),
  B(
    "gestion-resultat",
    "gestion",
    "Compte de résultat",
    "حساب النتيجة",
    [
      "Produits - Charges = Résultat",
      "Résultat > 0 = bénéfice",
      "Résultat < 0 = perte",
      "Chiffre d'affaires = ventes",
    ],
    [
      "الإيرادات - المصاريف = النتيجة",
      "نتيجة موجبة = ربح",
      "نتيجة سالبة = خسارة",
      "رقم المعاملات = المبيعات",
    ],
    ["1bac", "2bac"],
    ECO_TRACKS
  ),
  B(
    "gestion-amortissement",
    "gestion",
    "Amortissements",
    "الاهتلاك",
    [
      "Amortissement linéaire = valeur / durée",
      "Taux linéaire = 100 / durée",
      "VNC = valeur d'origine - amortissements cumulés",
      "Amortissement = charge calculée",
    ],
    [
      "الاهتلاك الخطي = القيمة الأصلية ÷ المدة",
      "المعدل الخطي = 100 ÷ المدة",
      "القيمة الصافية المحاسبية = القيمة الأصلية - الاهتلاكات المتراكمة",
      "الاهتلاك = مصروف محسوب",
    ],
    ["2bac"],
    ECO_TRACKS
  ),
  B(
    "gestion-tresorerie",
    "gestion",
    "Trésorerie",
    "الخزينة",
    [
      "Trésorerie = encaissements - décaissements",
      "Solde positif = disponible",
      "Solde négatif = besoin de financement",
      "Plan de trésorerie : mois par mois",
    ],
    [
      "الخزينة = التحصيلات - المدفوعات",
      "رصيد موجب = متوفر",
      "رصيد سالب = حاجة إلى التمويل",
      "خطة الخزينة: شهراً بشهر",
    ],
    ["2bac"],
    ECO_TRACKS
  ),
  B(
    "gestion-seuil",
    "gestion",
    "Seuil de rentabilité",
    "عتبة المردودية",
    [
      "Seuil = charges fixes / taux de marge",
      "Marge sur coût variable = CA - charges variables",
      "Point mort = seuil / CA × 12 mois",
      "Au seuil : résultat = 0",
    ],
    [
      "العتبة = التكاليف الثابتة ÷ نسبة الهامش",
      "الهامش على التكلفة المتغيرة = رقم المعاملات - التكاليف المتغيرة",
      "نقطة التعادل = العتبة ÷ رقم المعاملات × 12 شهراً",
      "عند العتبة: النتيجة تساوي صفراً",
    ],
    ["2bac"],
    ECO_TRACKS
  ),

  B(
    "gestion-regul-stocks",
    "gestion",
    "Régularisation des stocks",
    "تسوية المخزون",
    [
      "Stock final réel = stock initial + achats - ventes",
      "Écart d'inventaire = stock théorique - stock réel",
      "Régularisation : ajuster le stock au bilan",
      "Écriture : variation de stocks / marchandises",
    ],
    [
      "المخزون النهائي الحقيقي = المخزون الأولي + المشتريات - المبيعات",
      "فارق الجرد = المخزون النظري - المخزون الحقيقي",
      "التسوية: تعديل قيمة المخزون في الميزانية",
      "القيد: حساب تغير المخزون / حساب البضائع",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "gestion-provisions",
    "gestion",
    "Provisions",
    "الاحتياطات",
    [
      "Provision = perte probable et estimable",
      "Provision pour dépréciation des créances",
      "Dotation = charge de l'exercice",
      "Reprise si la perte disparaît",
    ],
    [
      "الاحتياطي: خسارة محتملة قابلة للتقدير",
      "احتياطي انخفاض قيمة الديون",
      "التكوين: مصروف السنة المالية",
      "الإلغاء عند زوال سبب الخسارة",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "gestion-analyse-bilan",
    "gestion",
    "Analyse financière",
    "التحليل المالي",
    [
      "Fonds de roulement = capitaux permanents - actif immobilisé",
      "BFR = actif circulant - passif circulant",
      "Trésorerie = fonds de roulement - BFR",
      "Ratios : liquidité, endettement, rentabilité",
    ],
    [
      "رأس المال العامل = الأموال الدائمة - الأصول الثابتة",
      "الحاجة في رأس المال العامل = الأصول المتداولة - الخصوم المتداولة",
      "الخزينة = رأس المال العامل - الحاجة في رأس المال العامل",
      "النسب: السيولة، المديونية، المردودية",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "gestion-comptabilite-analytique",
    "gestion",
    "Comptabilité analytique",
    "المحاسبة التحليلية",
    [
      "Coût d'achat = prix d'achat + charges d'approvisionnement",
      "Coût de production = coût d'achat + charges de production",
      "Coût de revient = coût de production + charges de distribution",
      "Résultat analytique = chiffre d'affaires - coût de revient",
    ],
    [
      "تكلفة الشراء = ثمن الشراء + تكاليف التموين",
      "تكلفة الإنتاج = تكلفة الشراء + تكاليف الإنتاج",
      "تكلفة الاسترجاع = تكلفة الإنتاج + تكاليف التوزيع",
      "النتيجة التحليلية = رقم المعاملات - تكلفة الاسترجاع",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "gestion-choix-investissement",
    "gestion",
    "Choix d'investissement",
    "اختيار الاستثمار",
    [
      "$VAN = \\sum \\dfrac{CF_n}{(1+i)^n} - I_0$",
      "VAN > 0 : l'investissement est rentable",
      "Délai de récupération : temps pour récupérer $I_0$",
      "TRI : taux qui annule la VAN",
    ],
    [
      "$VAN = \\sum \\dfrac{CF_n}{(1+i)^n} - I_0$",
      "إذا كانت القيمة الحالية الصافية موجبة فالاستثمار مربح",
      "مدة الاسترجاع: المدة اللازمة لاسترجاع رأس المال المستثمر",
      "معدل المردودية الداخلي: المعدل الذي يجعل القيمة الحالية الصافية منعدمة",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "gestion-marketing",
    "gestion",
    "Marketing",
    "التسويق",
    [
      "Marketing = étude des besoins et du marché",
      "Mix marketing : produit, prix, distribution, communication",
      "Segmentation, ciblage, positionnement",
      "Étude de marché : offre, demande, concurrence",
    ],
    [
      "التسويق: دراسة الحاجات والسوق",
      "المزيج التسويقي: المنتج، السعر، التوزيع، التواصل",
      "التقسيم، الاستهداف، التموقع",
      "دراسة السوق: العرض، الطلب، المنافسة",
    ],
    ["2bac"],
    ["eco"]
  ),
  B(
    "gestion-strategie",
    "gestion",
    "Stratégie d'entreprise",
    "استراتيجية المقاولة",
    [
      "Diagnostic interne et externe : forces, faiblesses, menaces, opportunités",
      "Stratégie de croissance interne ou externe",
      "Diversification, spécialisation, intégration",
      "Planification : objectifs, moyens, contrôle",
    ],
    [
      "التشخيص الداخلي والخارجي: القوة والضعف والفرص والتهديدات",
      "استراتيجية النمو: داخلي أو خارجي",
      "التنويع، التخصص، الاندماج",
      "التخطيط: الأهداف، الوسائل، المراقبة",
    ],
    ["2bac"],
    ["eco"]
  ),

  B(
    "gestion-1bac-intro",
    "gestion",
    "Introduction à la comptabilité",
    "مدخل إلى المحاسبة",
    [
      "Comptabilité = système d'information financier",
      "Elle enregistre, classe et résume les opérations",
      "Normalisation : plan comptable marocain",
      "Objectifs : information, contrôle, décision",
    ],
    [
      "المحاسبة نظام معلومات مالي",
      "تسجل العمليات وتصنفها وتلخصها",
      "التنظيم: الخطة المحاسبية المغربية",
      "الأهداف: الإعلام والمراقبة والقرار",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "gestion-1bac-flux",
    "gestion",
    "Flux et comptes",
    "التدفقات والحسابات",
    [
      "Flux réels : biens et services",
      "Flux financiers : paiements",
      "Compte : débit à gauche, crédit à droite",
      "Classes 1 à 8 du plan comptable",
    ],
    [
      "التدفقات العينية: السلع والخدمات",
      "التدفقات المالية: الأداءات",
      "الحساب: المدين يساراً والدائن يميناً",
      "أصناف الخطة المحاسبية من 1 إلى 8",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "gestion-1bac-facture",
    "gestion",
    "Facturation",
    "الفاتورة",
    [
      "Net commercial = brut - remise",
      "TVA = net commercial × taux",
      "Net à payer = net commercial + TVA",
      "Escompte : réduction pour paiement rapide",
    ],
    [
      "الخالص التجاري = الإجمالي - التخفيض",
      "الضريبة على القيمة المضافة = الخالص التجاري × النسبة",
      "المبلغ الواجب أداؤه = الخالص التجاري + الضريبة",
      "الخصم: تخفيض مقابل الأداء السريع",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "gestion-1bac-livres",
    "gestion",
    "Livres comptables",
    "الدفاتر المحاسبية",
    [
      "Journal : ordre chronologique",
      "Grand livre : classement par compte",
      "Balance : vérifie l'équilibre",
      "Total débit = total crédit",
    ],
    [
      "دفتر اليومية: الترتيب الزمني",
      "دفتر الأستاذ: التصنيف حسب الحساب",
      "ميزان المراجعة: التحقق من التوازن",
      "مجموع المدين يساوي مجموع الدائن",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "gestion-1bac-achats",
    "gestion",
    "Achats et ventes",
    "الشراء والبيع",
    [
      "Achat de marchandises : compte 6111",
      "Vente de marchandises : compte 7111",
      "TVA collectée à la vente, déductible à l'achat",
      "Facture : pièce justificative",
    ],
    [
      "شراء البضائع: الحساب 6111",
      "بيع البضائع: الحساب 7111",
      "الضريبة محصلة عند البيع وقابلة للخصم عند الشراء",
      "الفاتورة: وثيقة تثبت العملية",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "gestion-1bac-tresorerie",
    "gestion",
    "Trésorerie et banque",
    "الخزينة والبنك",
    [
      "Caisse : espèces",
      "Banque : chèque, virement, effet",
      "Compte 5141 : banque",
      "Rapprochement bancaire : justifier l'écart",
    ],
    [
      "الصندوق: النقود",
      "البنك: الشيك والتحويل والكمبيالة",
      "الحساب 5141: البنك",
      "المطابقة البنكية: تفسير الفارق",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "gestion-1bac-inventaire",
    "gestion",
    "Travaux de fin d'exercice",
    "أعمال نهاية السنة",
    [
      "Inventaire : vérifier l'actif et le passif",
      "Amortissement : perte de valeur",
      "Provision : risque probable",
      "Bilan de clôture et bilan d'ouverture",
    ],
    [
      "الجرد: التحقق من الأصول والخصوم",
      "الاهتلاك: فقدان القيمة",
      "الاحتياطي: خطر محتمل",
      "الميزانية الختامية والميزانية الافتتاحية",
    ],
    ["1bac"],
    ["eco"]
  ),
  B(
    "gestion-1bac-analyse",
    "gestion",
    "Lecture du bilan",
    "قراءة الميزانية",
    [
      "Actif immobilisé : biens durables",
      "Actif circulant : stocks et créances",
      "Capitaux propres et dettes",
      "Ratio = rapport entre deux grandeurs",
    ],
    [
      "الأصول الثابتة: الممتلكات الدائمة",
      "الأصول المتداولة: المخزون والديون",
      "الأموال الذاتية والديون",
      "النسبة: علاقة بين مقدارين",
    ],
    ["1bac"],
    ["eco"]
  ),

  B(
    "gestion-2bac-organisation",
    "gestion",
    "Organisation des entreprises",
    "تنظيم المقاولات",
    [
      "Structure fonctionnelle : par métier",
      "Structure divisionnaire : par produit, région ou client",
      "Structure matricielle : double rattachement projet + fonction",
      "Organigramme = services, niveaux et liens",
      "Unité de commandement : un seul chef par salarié",
    ],
    [
      "الهيكل الوظيفي: حسب المهنة",
      "الهيكل التقسيمي: حسب المنتج أو الجهة أو الزبون",
      "الهيكل المصفوفي: تبعية مزدوجة مشروع + وظيفة",
      "المخطط التنظيمي = المصالح والمستويات والعلاقات",
      "وحدة القيادة: رئيس واحد لكل عامل",
    ],
    ["2bac"],
    ECO_TRACKS
  ),
  B(
    "gestion-2bac-droit",
    "gestion",
    "Droit et entreprise",
    "القانون والمقاولة",
    [
      "Hiérarchie : Constitution > loi > règlement > coutume",
      "Personne morale : société, association",
      "Contrat valide : consentement, capacité, objet, cause",
      "Responsabilité civile : réparer le dommage",
      "Responsabilité pénale : sanctionner l'infraction",
    ],
    [
      "التراتبية: الدستور > القانون > التنظيم > العرف",
      "الشخص المعنوي: شركة، جمعية",
      "العقد الصحيح: الرضا، الأهلية، المحل، السبب",
      "المسؤولية المدنية: تعويض الضرر",
      "المسؤولية الجنائية: معاقبة الجريمة",
    ],
    ["2bac"],
    ECO_TRACKS
  ),

  // --------------------------------------------------------------- Français
  B(
    "fr-figures",
    "fr",
    "Figures de style",
    "الصور البلاغية",
    [
      "Comparaison : outil (comme, tel que)",
      "Métaphore : sans outil",
      "Personnification : traits humains",
      "Antithèse / oxymore : opposition",
      "Anaphore : répétition en début de phrase",
    ],
    [
      "التشبيه: أداة (مثل، كأن)",
      "الاستعارة: بدون أداة",
      "التشخيص: إعطاء صفات إنسانية",
      "الطباق: الجمع بين المعنى وضده، والمفارقة اللفظية: تضاد داخل عبارة",
      "التكرار: إعادة لفظ في بداية الجمل",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-connecteurs",
    "fr",
    "Connecteurs logiques",
    "الروابط المنطقية",
    [
      "Addition : de plus, en outre",
      "Cause : car, parce que, en effet",
      "Conséquence : donc, par conséquent",
      "Opposition : mais, cependant, en revanche",
      "Illustration : par exemple, notamment",
    ],
    [
      "الإضافة: بالإضافة إلى ذلك، كذلك",
      "السبب: لأن، بسبب، في الواقع",
      "النتيجة: إذن، بالتالي",
      "التعارض: لكن، غير أن، في المقابل",
      "التوضيح: مثلاً، على وجه الخصوص",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-argumentation",
    "fr",
    "Argumentation",
    "الحجاج",
    [
      "Thèse + arguments + exemples",
      "Connecteurs logiques obligatoires",
      "Registre polémique, didactique, ironique",
      "Concession : certes… mais",
    ],
    [
      "الأطروحة + الحجج + الأمثلة",
      "استعمال الروابط المنطقية ضروري",
      "الأنماط: الجدالي، التعليمي، الساخر",
      "التسليم: صحيح أن… لكن",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-commentaire",
    "fr",
    "Commentaire de texte",
    "تحليل النص",
    [
      "Introduction : situer, présenter, annoncer les axes",
      "Développement : 2 ou 3 axes avec citations",
      "Conclusion : bilan + ouverture",
      "Analyser le procédé, pas seulement le citer",
    ],
    [
      "المقدمة: التأطير، التقديم، الإعلان عن المحاور",
      "العرض: محوران أو ثلاثة مع الشواهد",
      "الخاتمة: حصيلة + انفتاح",
      "حلّل الأسلوب ولا تكتف بذكره",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-dissertation",
    "fr",
    "Dissertation",
    "المقالة",
    [
      "Plan dialectique : thèse, antithèse, synthèse",
      "Plan thématique : plusieurs aspects",
      "Chaque paragraphe = idée + argument + exemple",
      "Transition entre les parties",
    ],
    [
      "الخطة الجدلية: أطروحة، نقيض، تركيب",
      "الخطة الموضوعية: عدة جوانب",
      "كل فقرة = فكرة + حجة + مثال",
      "انتقال بين الأجزاء",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-resume",
    "fr",
    "Résumé de texte",
    "تلخيص النص",
    [
      "Garder les idées essentielles",
      "Reformuler avec ses propres mots",
      "Respecter l'ordre du texte",
      "Indiquer le nombre de mots",
    ],
    [
      "احتفظ بالأفكار الأساسية",
      "أعد الصياغة بأسلوبك",
      "احترم ترتيب النص",
      "أشر إلى عدد الكلمات",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-1bac-oeuvres-recap",
    "fr",
    "Œuvres 1ère Bac",
    "مؤلفات الأولى باك",
    [
      "Antigone (Anouilh) : tragédie moderne",
      "La Boîte à merveilles (Sefrioui) : roman autobiographique",
      "Le Dernier Jour d'un condamné (Hugo) : plaidoyer contre la peine de mort",
      "Personnages, thèmes, registres à retenir",
    ],
    [
      "أنتيغون (أنويه): مأساة حديثة",
      "صندوق العجائب (السفريوي): رواية سيرة ذاتية",
      "آخر يوم لمحكوم عليه بالإعدام (هوغو): دفاع ضد عقوبة الإعدام",
      "احفظ الشخصيات والموضوعات والأنماط",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "fr-2bac-oeuvres",
    "fr",
    "Œuvres 2ème Bac",
    "مؤلفات الثانية باك",
    [
      "Candide (Voltaire) : conte philosophique",
      "Le Père Goriot (Balzac) : réalisme",
      "Il était une fois un vieux couple heureux (Khaïr-Eddine) : roman marocain",
      "Thèse, procédés, contexte historique",
    ],
    [
      "كانديد (فولتير): قصة فلسفية",
      "الأب غوريو (بلزاك): الواقعية",
      "كان يا ما كان (خير الدين): رواية مغربية",
      "الأطروحة والأساليب والسياق التاريخي",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-baclibre-oeuvres",
    "fr",
    "Bac Libre : œuvres",
    "باك حر: المؤلفات",
    [
      "Candide = conte philosophique (Voltaire)",
      "Le Père Goriot = réalisme (Balzac)",
      "Il était une fois un vieux couple heureux = roman marocain (Khaïr-Eddine)",
      "Argumentation = thèse + arguments + exemples",
    ],
    [
      "كانديد = قصة فلسفية (فولتير)",
      "الأب غوريو = الواقعية (بلزاك)",
      "كان يا ما كان = رواية مغربية (خير الدين)",
      "الحجاج = أطروحة + حجج + أمثلة",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-traduction",
    "fr",
    "Traduction scientifique",
    "الترجمة العلمية",
    [
      "Dérivée = المشتقة",
      "Force = القوة",
      "Cellule = الخلية",
      "Mole = المول",
    ],
    [
      "Dérivée تعني المشتقة",
      "Force تعني القوة",
      "Cellule تعني الخلية",
      "Mole تعني المول",
    ],
    ["2bac"],
    ALL_TRACKS
  ),

  B(
    "fr-regional-comprehension",
    "fr",
    "Compréhension de texte (régional)",
    "فهم النص (الجهوي)",
    [
      "Lire le texte deux fois : sens global, puis détails",
      "Repérer l'auteur, le type de texte et la thèse",
      "Répondre avec des phrases complètes, sans recopier tout le texte",
      "Justifier chaque réponse par une citation entre guillemets",
      "Surveiller le nombre de lignes demandé pour chaque question",
    ],
    [
      "اقرأ النص مرتين: الفهم العام ثم التفاصيل",
      "تحديد الكاتب ونوع النص والأطروحة",
      "أجب بجمل تامة دون نقل النص كله",
      "برّر كل جواب بشاهد بين مزدوجتين",
      "احترم عدد الأسطر المطلوب في كل سؤال",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "fr-regional-production",
    "fr",
    "Production écrite (régional)",
    "الإنتاج الكتابي (الجهوي)",
    [
      "Introduction : sujet posé + thèse annoncée",
      "Développement : 2 ou 3 arguments, chacun avec un exemple",
      "Conclusion : bilan + ouverture",
      "Connecteurs obligatoires : d'abord, ensuite, enfin, cependant, donc",
      "Barème : fond, organisation, langue",
    ],
    [
      "المقدمة: طرح الموضوع + الإعلان عن الأطروحة",
      "العرض: حجتان أو ثلاثة، لكل واحدة مثال",
      "الخاتمة: حصيلة + انفتاح",
      "روابط إلزامية: أولا، بعد ذلك، أخيرا، غير أن، إذن",
      "سلم التنقيط: المضمون، التنظيم، اللغة",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "fr-regional-langue",
    "fr",
    "Langue (régional)",
    "اللغة (الجهوي)",
    [
      "Lexique : chercher un synonyme ou un antonyme dans le contexte",
      "Transformations : voix passive, discours indirect, nominalisation",
      "Figures : métaphore, comparaison, personnification, hyperbole",
      "Repérer la fonction grammaticale avant de répondre",
      "Relire la phrase complète après chaque transformation",
    ],
    [
      "المعجم: ابحث عن المرادف أو المضاد من السياق",
      "التحويلات: المبني للمجهول، الكلام غير المباشر، الاشتقاق الاسمي",
      "الصور البلاغية: الاستعارة، التشبيه، التشخيص، المبالغة",
      "حدد الوظيفة النحوية قبل الجواب",
      "أعد قراءة الجملة كاملة بعد كل تحويل",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "fr-oeuvre-boite-merveilles",
    "fr",
    "La Boîte à merveilles (Sefrioui)",
    "صندوق العجائب (السفريوي)",
    [
      "Ahmed Sefrioui, 1954, roman autobiographique",
      "Narrateur : Sidi Mohamed, enfant de six ans",
      "Lieux : Dar Chouafa, le msid, le bain maure",
      "Personnages : Lalla Zoubida, Sidi Abdeslam, Zineb, Lalla Aïcha, Fatma Bziouya",
      "Thèmes : enfance, pauvreté, superstition, solidarité du quartier",
      "Passages clés : le msid, la voyante, la boîte aux trésors",
    ],
    [
      "أحمد السفريوي، 1954، رواية سيرة ذاتية",
      "الراوي: سيدي محمد، طفل في السادسة",
      "الأماكن: دار الشوافة، الكتاب، الحمام",
      "الشخصيات: لالة زبيدة، سيدي عبد السلام، زينب، لالة عائشة، فاطمة بزيوة",
      "المواضيع: الطفولة، الفقر، الخرافة، تضامن الحي",
      "مقاطع أساسية: الكتاب، العرافة، صندوق العجائب",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "fr-oeuvre-antigone",
    "fr",
    "Antigone (Anouilh)",
    "أنتيغون (أنويه)",
    [
      "Jean Anouilh, 1944, tragédie moderne",
      "Antigone enterre son frère contre l'ordre de Créon",
      "Personnages : Antigone, Créon, Ismène, Hémon, la nourrice, le chœur",
      "Thèmes : révolte, pouvoir, devoir familial, fatalité",
      "Passages clés : le prologue, la confrontation Antigone-Créon, le dénouement",
      "Tragédie : les personnages connaissent leur sort dès le début",
    ],
    [
      "جان أنويه، 1944، مأساة حديثة",
      "أنتيغون تدفن أخاها خلافاً لأمر كريون",
      "الشخصيات: أنتيغون، كريون، إيسمين، هيمون، المربية، الجوقة",
      "المواضيع: التمرد، السلطة، الواجب العائلي، القدر",
      "مقاطع أساسية: الافتتاح، المواجهة بين أنتيغون وكريون، الخاتمة",
      "المأساة: الشخصيات تعرف مصيرها منذ البداية",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "fr-oeuvre-dernier-jour",
    "fr",
    "Le Dernier Jour d'un condamné (Hugo)",
    "آخر يوم لمحكوم عليه بالإعدام (هوغو)",
    [
      "Victor Hugo, 1829, roman à thèse",
      "Narrateur anonyme : un condamné à mort",
      "Plaidoyer contre la peine de mort",
      "Personnages : le condamné, Marie, l'abbé, le geôlier, les forçats",
      "Thèmes : injustice sociale, angoisse, temps qui fuit, humanité du condamné",
      "Parcours : Bicêtre, la Conciergerie, l'Hôtel de Ville, la place de Grève",
    ],
    [
      "فيكتور هوغو، 1829، رواية ذات أطروحة",
      "الراوي مجهول: محكوم عليه بالإعدام",
      "دفاع ضد عقوبة الإعدام",
      "الشخصيات: المحكوم، ماري، الأب، السجان، المسجونون",
      "المواضيع: الظلم الاجتماعي، القلق، مرور الوقت، إنسانية المحكوم",
      "المسار: بيسيتر، الكونسيرجري، دار البلدية، ساحة الغريف",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-traduction-methode",
    "fr",
    "Traduction : méthode",
    "الترجمة: المنهجية",
    [
      "Thème : français vers arabe ; version : arabe vers français",
      "Lire la phrase entière avant de traduire",
      "Traduire le sens, jamais mot à mot",
      "Respecter le temps du verbe et le registre",
      "Relire et vérifier l'accord, le genre et le nombre",
      "Faux amis : 'actuellement' = حالياً, pas 'actuellement' = actualité",
    ],
    [
      "الترجمة إلى العربية: من الفرنسية؛ وإلى الفرنسية: من العربية",
      "اقرأ الجملة كاملة قبل الترجمة",
      "ترجم المعنى ولا تترجم كلمة بكلمة",
      "احترم زمن الفعل ومستوى اللغة",
      "أعد القراءة وتحقق من المطابقة والجنس والعدد",
      "احذر الكلمات المضللة: 'actuellement' تعني حالياً",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "fr-traduction-pratique",
    "fr",
    "Traduction : entraînement",
    "الترجمة: تدريب",
    [
      "« Le texte traite de la pollution. » = يعالج النص موضوع التلوث.",
      "« Les élèves doivent lire ce roman. » = على التلاميذ قراءة هذه الرواية.",
      "« Il a été condamné à mort. » = حُكم عليه بالإعدام.",
      "« La peine de mort est injuste. » = عقوبة الإعدام ظالمة.",
      "« Malgré sa pauvreté, il garde l'espoir. » = رغم فقره، يحتفظ بالأمل.",
      "Traduire le sens, puis relire l'accord et le registre",
    ],
    [
      "« Le texte traite de la pollution. » = يعالج النص موضوع التلوث.",
      "« Les élèves doivent lire ce roman. » = على التلاميذ قراءة هذه الرواية.",
      "« Il a été condamné à mort. » = حُكم عليه بالإعدام.",
      "« La peine de mort est injuste. » = عقوبة الإعدام ظالمة.",
      "« Malgré sa pauvreté, il garde l'espoir. » = رغم فقره، يحتفظ بالأمل.",
      "ترجم المعنى ثم أعد القراءة للتحقق من المطابقة والمستوى",
    ],
    ["2bac"],
    ALL_TRACKS
  ),

  // ------------------------------------------------------------ Philosophie
  A(
    "philo-citations",
    "philo",
    "شواهد فلسفية",
    [
      "«أنا أفكر، إذن أنا موجود.» — ديكارت",
      "«الإنسان محكوم عليه بأن يكون حراً.» — سارتر",
      "«يظن الناس أنفسهم أحراراً…» — سبينوزا",
      "«اعرف نفسك.» — سقراط",
      "«للقلب أسباب لا يعرفها العقل.» — باسكال",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-notions",
    "philo",
    "المفاهيم الأساسية",
    [
      "الحرية السلبية: غياب القيد",
      "الحرية الإيجابية: القدرة الفعلية على الفعل",
      "الحتمية: لكل أثر سبب",
      "الإرادة الحرة: القدرة على الاختيار بين الممكنات",
      "المسؤولية: تحمل نتائج الأفعال",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-personne",
    "philo",
    "مجزوءة الشخص",
    [
      "الشخص: كائن عاقل، حر، مسؤول، له كرامة",
      "الوعي أساس الهوية عند لوك",
      "الذاكرة تربط الحاضر بالماضي",
      "الغير: شرط لوجود الوعي بالذات",
      "الكرامة: ما يميز الشخص عن الشيء",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-liberte",
    "philo",
    "مجزوءة الحرية",
    [
      "الحرية الخارجية: غياب الإكراه المادي",
      "الحرية الداخلية: الاستقلال عن الأهواء",
      "الحتمية الطبيعية تنفي الحرية المطلقة",
      "الحرية شرط المسؤولية الأخلاقية",
      "الاختيار الحر يقتضي الوعي بالبدائل",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-verite",
    "philo",
    "مجزوءة الحقيقة",
    [
      "الحقيقة مطابقة الواقع أو صدق القضية",
      "العقل: أداة بناء المعرفة العلمية",
      "التجربة: معيار التحقق",
      "الحقيقة نسبية في العلوم الإنسانية",
      "الخطأ والوهم يخالفان الحقيقة",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-science",
    "philo",
    "مجزوءة المعرفة",
    [
      "المعرفة العلمية: نسق تفسيري قابل للاختبار",
      "الاستقراء: من الجزئي إلى الكلي",
      "الاستنتاج: من الكل إلى الجزئي",
      "الفرضية والتجربة أساس المنهج التجريبي",
      "العلوم الإنسانية تختلف عن العلوم الطبيعية",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-morale",
    "philo",
    "مجزوءة الأخلاق",
    [
      "الأخلاق: قواعد تنظم السلوك الإنساني",
      "الواجب عند كانط: فعل بدافع احترام القانون الأخلاقي",
      "اللذة عند مذهب اللذة: غاية الخير",
      "الفضيلة عند أرسطو: سلوك معتدل",
      "القيم: خير، حق، جمال",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-art",
    "philo",
    "مجزوءة الفن",
    [
      "الفن: تعبير عن الجمال والتجربة الإنسانية",
      "المحاكاة عند أرسطو: تقليد الطبيعة",
      "الخيال والإبداع في العمل الفني",
      "الذوق الفني: ذاتي وجماعي",
      "الفن يحرر الإنسان من المألوف",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-societe",
    "philo",
    "مجزوءة السياسة",
    [
      "السلطة: الحق في إصدار القرار وفرض الطاعة",
      "العنف يختلف عن السلطة",
      "العقد الاجتماعي عند روسو",
      "العدالة توزع الحقوق والواجبات",
      "الدولة: مؤسسة في خدمة المصلحة العامة",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-wad3-bashari",
    "philo",
    "الوضع البشري",
    [
      "الوضع البشري: موقع الإنسان في العالم.",
      "الشخص: كائن واع وحر ومسؤول.",
      "الغير: حضور الآخر شرط للوعي بالذات.",
      "التاريخ: مسار تحولات الإنسان والمجتمع.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-sa3ada",
    "philo",
    "السعادة",
    [
      "السعادة: غاية أخلاقية عند أرسطو.",
      "اللذة عند مذهب اللذة: أساس السعادة.",
      "السعادة ليست مجرد لذة عابرة.",
      "الفضيلة والعقل طريقان إلى السعادة.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-tarikh",
    "philo",
    "التاريخ",
    [
      "التاريخ: علم دراسة الماضي الإنساني.",
      "الحدث التاريخي يحتاج إلى تفسير.",
      "التاريخ يخضع لرؤية المؤرخ.",
      "هل التاريخ تقدم أم دورات؟",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-dawla-adl",
    "philo",
    "الدولة والحق والعدالة",
    [
      "الدولة: مؤسسة تمتلك سلطة شرعية.",
      "الحق: ما يستحقه الفرد في المجتمع.",
      "العدالة: توزيع الحقوق والواجبات.",
      "العقد الاجتماعي: أساس شرعية السلطة.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-methode",
    "philo",
    "منهجية الفلسفة",
    [
      "المقدمة: طرح المشكل وتحديد الإشكال",
      "العرض: أطروحة ونقيض مع الحجج",
      "التركيب: تجاوز التعارض",
      "الخاتمة: حصيلة وموقف",
      "تحليل النص: الفكرة، الحجة، القيمة",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "philo-1bac",
    "philo",
    "مجزوءات الفلسفة — الثانية باك",
    [
      "مجزوءة الشخص: الوعي والهوية والغير",
      "مجزوءة الحرية: الاختيار والمسؤولية",
      "مجزوءة الحقيقة: العقل والتجربة",
      "مجزوءة القيم: الأخلاق والفن",
      "احفظ الشواهد واربطها بالمفاهيم",
    ],
    ["2bac"],
    ALL_TRACKS
  ),

  // ------------------------------------------------------------------ Arabe
  A(
    "ar-balagha",
    "ar",
    "البلاغة",
    [
      "التشبيه: مشبَّه + مشبَّه به + أداة + وجه شبه",
      "الاستعارة التصريحية: حذف المشبَّه",
      "الاستعارة المكنية: حذف المشبَّه به",
      "الكناية: لفظ يُراد به لازم معناه",
      "الطباق: الجمع بين المعنى وضده",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-3aroud",
    "ar",
    "العروض",
    [
      "البحر الطويل: فعولن مفاعيلن فعولن مفاعلن",
      "البحر الكامل: متفاعلن متفاعلن متفاعلن",
      "البحر الرمل: فاعلاتن فاعلاتن فاعلاتن",
      "القافية: آخر ساكنين مع ما قبلهما",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-nahw",
    "ar",
    "النحو والصرف",
    [
      "المبتدأ مرفوع والخبر مرفوع",
      "الفاعل مرفوع والمفعول به منصوب",
      "الجار والمجرور: حرف جر + اسم مجرور",
      "الجملة الاسمية والجملة الفعلية",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-sarf",
    "ar",
    "الصرف والتحويل",
    [
      "الميزان الصرفي: فَعَلَ",
      "الاسم المشتق: اسم الفاعل والمفعول",
      "المؤنث والمذكر، المفرد والجمع",
      "الهمزة: قطع ووصل",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-adab",
    "ar",
    "الأدب والمدارس",
    [
      "المدرسة الكلاسيكية: البناء والتقليد",
      "الرومانسية: العاطفة والخيال",
      "مدرسة تكسير البنية: التجديد",
      "مدرسة الشعر الحديث: التفعيلة",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-nass",
    "ar",
    "تحليل النصوص",
    [
      "قراءة النص: فهم المعنى الحرفي والضمني",
      "الفرضية: تصور أولي عن النص",
      "المراقبة: التحقق من الفرضية",
      "الحجة والشاهد: أساس التحليل",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-ta3bir",
    "ar",
    "التعبير والإنشاء",
    [
      "المقدمة: تأطير الموضوع وطرح الإشكال",
      "العرض: حجج وأمثلة مناسبة",
      "الخاتمة: تلخيص وموقف",
      "الروابط: بالإضافة، لكن، لذلك",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-2bac",
    "ar",
    "مراجعة الثانية باك",
    [
      "دروس النصوص: الشعر والقصة والمسرح",
      "الدروس اللغوية: النحو والبلاغة",
      "التعبير والإنشاء: المقالة والتقرير",
      "احفظ الشواهد والخصائص الفنية",
    ],
    ["2bac"],
    ALL_TRACKS
  ),

  A(
    "ar-2bac-takrar",
    "ar",
    "التكرار والتوازي",
    [
      "التكرار: إعادة لفظ أو تركيب لتوكيد المعنى.",
      "التوازي: تشابه الجمل في البنية والإيقاع.",
      "التكرار يخدم الإيقاع والتأثير النفسي.",
      "التوازي يمنح النص انسجاماً وجرساً.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-2bac-soura-shi3riya",
    "ar",
    "الصورة الشعرية والسطر الشعري",
    [
      "الصورة الشعرية: بناء لغوي ينقل الإحساس بالعالم.",
      "السطر الشعري: وحدة إيقاعية ودلالية.",
      "المقطع الشعري: مجموعة أسطر تشكل وحدة دلالية.",
      "الصورة توظف التشبيه والاستعارة والرمز.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-2bac-waqfa",
    "ar",
    "الوقفة العروضية والدلالية",
    [
      "الوقفة العروضية: نهاية الشطر الشعري.",
      "الوقفة الدلالية: اكتمال المعنى في نهاية السطر.",
      "اللغة الشعرية: تكثيف وإيحاء وتجديد.",
      "الوقفة تتحكم في الإيقاع والدلالة معاً.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-2bac-ramz",
    "ar",
    "الرمز والأسطورة",
    [
      "الرمز: لفظ يحمل معنى مباشراً ومعنى خفياً.",
      "الأسطورة: حكاية قديمة توظف للتعبير عن قضايا إنسانية.",
      "الرمز يمنح النص كثافة دلالية.",
      "توظيف الأسطورة يجدد الصورة الشعرية.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-2bac-khatata",
    "ar",
    "الخطاطة السردية والنموذج العاملي",
    [
      "الخطاطة السردية: وضع أولي، تحول، وضع نهائي.",
      "النموذج العاملي: مرسل، موضوع، مرسل إليه، فاعل، مساعد، معارض.",
      "السرد يقوم على الوظائف والعوامل.",
      "تحليل النص السردي يكشف البنية والدلالة.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-2bac-af3al",
    "ar",
    "الأفعال الكلامية",
    [
      "الفعل الكلامي: قول ينجز فعلاً.",
      "أنواعه: إخبار، طلب، التزام، تعبير، إعلان.",
      "السياق يحدد قوة الفعل الكلامي.",
      "الأفعال الكلامية تفسر مقاصد المتكلم.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-2bac-ittisaq",
    "ar",
    "الاتساق والانسجام",
    [
      "الاتساق: ترابط النص بأدوات لغوية.",
      "الانسجام: انسجام المعنى والموضوع.",
      "أدوات الاتساق: الإحالة، الوصل، التكرار، الحذف.",
      "النص المتماسك يحقق مقصدية التواصل.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "ar-2bac-hijaj",
    "ar",
    "أساليب الحجاج",
    [
      "الحجاج: تقديم أدلة لاقتناع المتلقي.",
      "من أساليبه: الاستدلال، المقارنة، الاستشهاد.",
      "الإقناع يخاطب العقل، والإمتاع يخاطب الوجدان.",
      "الروابط الحجاجية تنظم الأفكار.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),

  // -------------------------------------------------------- Histoire-Géo
  A(
    "histgeo-guerre-froide",
    "histgeo",
    "الحرب الباردة",
    [
      "عام 1947: مبدأ ترومان ومشروع مارشال.",
      "عام 1949: تأسيس حلف شمال الأطلسي.",
      "عام 1962: أزمة كوبا.",
      "عام 1989: سقوط جدار برلين.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-mondialisation",
    "histgeo",
    "العولمة",
    [
      "العولمة: تدفق السلع والخدمات ورؤوس الأموال.",
      "الشركات المتعددة الجنسيات: فاعل أساسي.",
      "المناطق الصناعية: الصين وجنوب شرق آسيا.",
      "التحديات: التفاوت والفقر والبيئة.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-decolonisation",
    "histgeo",
    "تصفية الاستعمار",
    [
      "بعد 1945 تهاوت الإمبراطوريات الاستعمارية.",
      "الحركات الوطنية طالبت بالاستقلال.",
      "الجزائر: ثورة 1954 واستقلال 1962.",
      "المغرب وتونس: استقلال 1956.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-maghreb",
    "histgeo",
    "المغرب المعاصر",
    [
      "عام 1956: استقلال المغرب.",
      "بناء الدولة الحديثة: إصلاحات وتعليم.",
      "دستور 2011: إصلاحات مؤسساتية.",
      "الجهوية الموسعة: تنمية محلية.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-geo-maroc",
    "histgeo",
    "جغرافية المغرب",
    [
      "الموقع: شمال غرب إفريقيا.",
      "التضاريس: سهول، هضاب، جبال.",
      "المناخ: متوسطي في الشمال وصحراوي في الجنوب.",
      "السكان: نمو حضري وتفاوت جهوي.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac",
    "histgeo",
    "مراجعة الأولى باك",
    [
      "القرن التاسع عشر: التحولات السياسية والاقتصادية والاجتماعية بأوروبا.",
      "الظاهرة الإمبريالية والتنافس الاستعماري ومطلع القرن العشرين.",
      "الضغوط الأوروبية على الدولة العثمانية واليقظة الفكرية بالمشرق.",
      "المغرب في القرن التاسع عشر: التغلغل الاستعماري.",
      "الجغرافيا: المغرب والعالم العربي، الموارد الطبيعية والبشرية، وإعداد التراب.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-europe19",
    "histgeo",
    "أوروبا في القرن التاسع عشر",
    [
      "الثورة الصناعية: انتقال من الصناعة التقليدية إلى الصناعة الحديثة.",
      "التحولات السياسية: صعود الدول القومية والليبرالية.",
      "التحولات الاجتماعية: بروز الطبقة العاملة والحركات النقابية.",
      "الفكر الاشتراكي: رد على التفاوت الاجتماعي.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-imperialisme",
    "histgeo",
    "الظاهرة الإمبريالية والحرب العالمية الأولى",
    [
      "التنافس الاستعماري بين القوى الأوروبية.",
      "الاستغلال الاقتصادي للمستعمرات ونهب الثروات.",
      "اندلاع الحرب العالمية الأولى سنة 1914.",
      "نتائج الحرب: خرائط جديدة وخسائر بشرية كبيرة.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-ottoman",
    "histgeo",
    "الدولة العثمانية والمشرق العربي",
    [
      "الضغوط الأوروبية على الدولة العثمانية.",
      "محاولات الإصلاح: التنظيمات.",
      "اليقظة الفكرية في المشرق العربي.",
      "مصر بين محاولة التحديث والاحتلال.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-maghreb",
    "histgeo",
    "المغرب والمغرب العربي في مواجهة الاستعمار",
    [
      "التغلغل الاستعماري في المغرب منذ 1830.",
      "الاحتلال الفرنسي للجزائر وتونس.",
      "مقاومة المغاربة للضغوط الاستعمارية.",
      "معاهدة الحماية سنة 1912.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-geo-ressources",
    "histgeo",
    "المغرب والعالم العربي: الموارد والتنمية",
    [
      "الموارد الطبيعية: الماء، الفوسفاط، الطاقة.",
      "الموارد البشرية: النمو السكاني والهجرة.",
      "التقسيمات المجالية الكبرى.",
      "سياسة إعداد التراب الوطني.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-geo-defis",
    "histgeo",
    "قضايا العالم العربي",
    [
      "مشكل الماء والتصحر.",
      "العلاقة بين المدن والأرياف والنقل الحضري.",
      "الصناعة النفطية والعمالة الأجنبية.",
      "التبادل البيني والتكتلات الإقليمية.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-amenagement",
    "histgeo",
    "التهيئة الحضرية والريفية",
    [
      "التهيئة الحضرية: تنظيم المدن ومرافقها.",
      "التهيئة الريفية: تنمية القرى والخدمات.",
      "التقسيم الجهوي: جهات وولايات.",
      "التوازن المجالي بين المدينة والريف.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-europe-1929",
    "histgeo",
    "أوروبا من نهاية الحرب إلى أزمة 1929",
    [
      "خسائر الحرب العالمية الأولى: اقتصاد مدمر وأزمات اجتماعية.",
      "معاهدات السلام وإعادة رسم خريطة أوروبا.",
      "الانتعاش الاقتصادي ثم أزمة 1929.",
      "انعكاسات الأزمة: بطالة وفقر وصعود الأنظمة الشمولية.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-guerre-mondiale-2",
    "histgeo",
    "الحرب العالمية الثانية: الأسباب والنتائج",
    [
      "الأسباب: أزمة 1929، التوسع النازي والفاشي، فشل عصبة الأمم.",
      "مراحل الحرب: 1939 اندلاعها و1945 نهايتها.",
      "المحرقة والجرائم ضد الإنسانية.",
      "النتائج: خسائر بشرية، الأمم المتحدة، القطبية الثنائية.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-himaya",
    "histgeo",
    "نظام الحماية والاستغلال الاستعماري",
    [
      "معاهدة الحماية سنة 1912 وفرض نظام الحماية.",
      "الاستغلال الفلاحي والمعدني والتجاري.",
      "سياسة التعليم والمدارس الأجنبية.",
      "المقاومة الشعبية والحركة الوطنية.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-istiqlal",
    "histgeo",
    "نضال المغرب للاستقلال والوحدة الترابية",
    [
      "وثيقة الاستقلال سنة 1944.",
      "حركة الملك والشعب ونفي الملك محمد الخامس.",
      "استقلال المغرب سنة 1956.",
      "استكمال الوحدة الترابية: الصحراء والمسيرة الخضراء.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-developpement",
    "histgeo",
    "مفهوم التنمية والتقسيمات الكبرى للعالم",
    [
      "التنمية: تحسن اقتصادي واجتماعي مستدام.",
      "مقاربات: اقتصادية، اجتماعية، بيئية.",
      "خريطة التنمية: دول غنية وأخرى في طريق النمو.",
      "مؤشرات: الناتج الداخلي الخام، أمل الحياة، التمدرس.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-1bac-echanges",
    "histgeo",
    "التبادل والشراكة في العالم العربي",
    [
      "التبادل التجاري: صادرات أولية وواردات صناعية.",
      "الشراكة بين المغرب والاتحاد الأوروبي.",
      "التكتلات الإقليمية: اتحاد المغرب العربي.",
      "رهانات: تنويع الإنتاج وتقليص التبعية.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-entre-deux-guerres",
    "histgeo",
    "ما بين الحربين",
    [
      "العالم غداة الحرب العالمية الأولى: خرائط جديدة ومؤتمرات سلام.",
      "الثورة الروسية سنة 1917 وصعود النظام الاشتراكي.",
      "أزمة 1929 الاقتصادية وانعكاساتها العالمية.",
      "أزمات الديمقراطيات الليبرالية وصعود الأنظمة الشمولية.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-guerre-mondiale",
    "histgeo",
    "الحرب العالمية الثانية",
    [
      "أسباب الحرب ومراحلها الكبرى.",
      "مساهمة المغاربة في الحرب إلى جانب الحلفاء.",
      "نتائج الحرب: خسائر بشرية وتقسيم أوروبا.",
      "تأسيس الأمم المتحدة سنة 1945.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-protectorat",
    "histgeo",
    "المغرب تحت الحماية",
    [
      "فرض الحماية الفرنسية على المغرب سنة 1912.",
      "الاستغلال الاستعماري: الفلاحة والمعادن والتجارة.",
      "مقاومة المغاربة: حركات وثورات.",
      "ظهور الحركة الوطنية والمطالبة بالإصلاح.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-mashriq",
    "histgeo",
    "المشرق العربي بعد الدولة العثمانية",
    [
      "سقوط الدولة العثمانية بعد الحرب العالمية الأولى.",
      "توغل الاستعمار البريطاني والفرنسي في المشرق.",
      "اتفاقيات سايكس بيكو ووعد بلفور.",
      "حركات التحرر في المشرق العربي.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-palestine",
    "histgeo",
    "القضية الفلسطينية",
    [
      "الجذور: وعد بلفور والهجرة الصهيونية.",
      "الانتداب البريطاني على فلسطين.",
      "قرار التقسيم سنة 1947.",
      "الصراع العربي الإسرائيلي والمقاومة الفلسطينية.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-tanger",
    "histgeo",
    "الوضع الدولي لمدينة طنجة",
    [
      "طنجة: موقع استراتيجي عند مضيق جبل طارق.",
      "نظام دولي خاص لمدينة طنجة.",
      "تنازع النفوذ بين القوى الأوروبية.",
      "عودة طنجة إلى السيادة المغربية سنة 1956.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-nouvel-ordre",
    "histgeo",
    "النظام العالمي الجديد",
    [
      "نهاية القطبية الثنائية بعد 1989.",
      "هيمنة الولايات المتحدة وبروز القطبية الواحدة.",
      "تعدد الأقطاب الاقتصادي: أوروبا والصين واليابان.",
      "تحديات النظام العالمي: الحروب والأزمات.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-revolution-scientifique",
    "histgeo",
    "الثورة العلمية والتكنولوجية",
    [
      "الثورة العلمية والتكنولوجية: المعلومات والاتصال.",
      "تأثيرها على الاقتصاد والمجتمع.",
      "التفاوت الرقمي بين الدول.",
      "رهانات الأخلاق والبيئة.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-independance-maroc",
    "histgeo",
    "استقلال المغرب والوحدة الترابية",
    [
      "كفاح المغرب من أجل الاستقلال.",
      "عودة الملك محمد الخامس سنة 1955.",
      "الاستقلال سنة 1956.",
      "استكمال الوحدة الترابية.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-independances",
    "histgeo",
    "الحركات الاستقلالية بالمغرب العربي والمشرق",
    [
      "الحركات الاستقلالية في الجزائر وتونس وليبيا.",
      "ثورة الجزائر سنة 1954 واستقلالها سنة 1962.",
      "استقلال تونس والمغرب سنة 1956.",
      "الحركات الاستقلالية في المشرق العربي.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-geo-monde",
    "histgeo",
    "تنظيم المجال العالمي",
    [
      "تنظيم المجال العالمي في إطار العولمة.",
      "تفاوت النمو بين الشمال والجنوب.",
      "العولمة والهوية الثقافية.",
      "المدن العالمية والمبادلات.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-geo-defis",
    "histgeo",
    "التحديان السكاني والبيئي",
    [
      "النمو السكاني والضغط على الموارد.",
      "التغير المناخي والتلوث.",
      "التنمية المستدامة.",
      "الهجرة والتحضر.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-geo-europe",
    "histgeo",
    "الاتحاد الأوروبي",
    [
      "الاتحاد الأوروبي: تكتل اقتصادي وسياسي.",
      "السوق المشتركة والعملة الموحدة.",
      "المؤسسات: المفوضية والبرلمان والمجلس.",
      "التحديات: التوسع والتفاوت الجهوي.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-geo-amerique-nord",
    "histgeo",
    "مجموعة أمريكا الشمالية",
    [
      "المجموعة: الولايات المتحدة وكندا والمكسيك.",
      "التبادل الحر والتعاون الاقتصادي.",
      "هيمنة الولايات المتحدة.",
      "التفاوت بين الدول الأعضاء.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-geo-asie",
    "histgeo",
    "دول جنوب شرق آسيا",
    [
      "نمو صناعي سريع في دول المنطقة.",
      "رابطة الأسيان.",
      "الصناعات الموجهة للتصدير.",
      "تحديات الأزمة المالية والتفاوت.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-geo-omc",
    "histgeo",
    "المنظمة العالمية للتجارة",
    [
      "المنظمة: تحرير المبادلات.",
      "قواعد التجارة الدولية.",
      "تسوية النزاعات التجارية.",
      "انتقادات: مصالح الدول الغنية.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-geo-puissances",
    "histgeo",
    "القوى الاقتصادية الكبرى",
    [
      "الولايات المتحدة: أول اقتصاد عالمي.",
      "فرنسا: قوة أوروبية.",
      "اليابان: قوة صناعية وتكنولوجية.",
      "خصائص مشتركة: التقدم والهيمنة الاقتصادية.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac-geo-emergents",
    "histgeo",
    "الدول الصاعدة",
    [
      "الصين: قوة صناعية وتجارية.",
      "البرازيل: قوة فلاحية وطاقية.",
      "كوريا الجنوبية: نمو بالتكنولوجيا.",
      "الهند: قوة بشرية وتكنولوجية.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "histgeo-2bac",
    "histgeo",
    "مراجعة الثانية باك",
    [
      "العالم بعد 1945: القطبية الثنائية.",
      "العلاقات الدولية: التعاون والصراع.",
      "المغرب والعالم: المبادلات والهجرة.",
      "الجغرافيا: المدن والصناعة والبيئة.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),

  // ------------------------------------------------------ Éducation islamique
  A(
    "islamique-yasin",
    "islamique",
    "سورة يس: القيم والأحكام",
    [
      "سورة يس تُسمى قلب القرآن.",
      "تثبت العقيدة: البعث والحشر والحساب.",
      "تدعو إلى التفكر في الكون وآيات الله.",
      "تُستنبط منها قيم الصبر واليقين والمسؤولية.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-youcef",
    "islamique",
    "سورة يوسف: العبر والدروس",
    [
      "سورة يوسف: أحسن القصص.",
      "تؤكد أن الله ينصر الصابرين.",
      "العفة والصبر عناصر أساسية.",
      "العفو عند المقدرة خلق رفيع.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-maqasid",
    "islamique",
    "مقاصد الشريعة",
    [
      "حفظ الدين: أول المقاصد الضرورية.",
      "حفظ النفس: حق الحياة والسلامة.",
      "حفظ العقل: منع كل ما يفسده.",
      "حفظ النسل: حماية الأسرة والنسب.",
      "حفظ المال: حماية الملكية والكسب الحلال.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-ijtihad",
    "islamique",
    "الاجتهاد والتجديد",
    [
      "الاجتهاد: بذل الجهد في استنباط الحكم.",
      "شروطه: العلم والعدالة والإخلاص.",
      "التجديد: تجديد الفهم مع الحفاظ على الثوابت.",
      "الاجتهاد الجماعي في القضايا المعاصرة.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-aqida",
    "islamique",
    "مدخل التزكية: العقيدة",
    [
      "الإيمان بالله وملائكته وكتبه ورسله.",
      "الإيمان باليوم الآخر والقدر.",
      "العقيدة أساس الطمأنينة والسلوك.",
      "تثمر المحبة والخشية والتوكل.",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-akhlaq",
    "islamique",
    "مدخل القسط: الأخلاق",
    [
      "العدل: إعطاء كل ذي حق حقه.",
      "الرحمة: رفق بالمخلوقات.",
      "الأمانة: حفظ الحقوق والمسؤوليات.",
      "الصدق: مطابقة القول للواقع.",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-iqtida",
    "islamique",
    "مدخل الاقتداء",
    [
      "الاقتداء: اتباع هدي النبي صلى الله عليه وسلم.",
      "من نماذجه: الصدق والأمانة والرحمة.",
      "الاقتداء بالصحابة في العلم والعمل.",
      "غايته: تزكية النفس وإصلاح المجتمع.",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-istijaba",
    "islamique",
    "مدخل الاستجابة",
    [
      "الاستجابة: تفاعل المؤمن مع أوامر الله.",
      "من مجالاتها: الدعاء والعمل الصالح.",
      "الاستجابة للنبي في القول والعمل.",
      "ثمراتها: الطمأنينة والبركة.",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-hikma",
    "islamique",
    "مدخل الحكمة",
    [
      "الحكمة: وضع الشيء في موضعه.",
      "من مظاهرها: الاعتدال والعدل.",
      "الحكمة في الدعوة والخطاب.",
      "ثمراتها: حسن التدبير والصلاح.",
    ],
    ["1bac", "2bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-1bac-recap",
    "islamique",
    "مراجعة الأولى باك",
    [
      "مداخل التربية الإسلامية الستة.",
      "آيات قرآنية وأحاديث نبوية للاستدلال.",
      "قيم الإيمان والعلم والأسرة.",
      "الاستدلال: آية أو حديث + شرح.",
    ],
    ["1bac"],
    ALL_TRACKS
  ),
  A(
    "islamique-2bac",
    "islamique",
    "مراجعة الثانية باك",
    [
      "المداخل: التزكية، الاقتداء، الاستجابة.",
      "القسط والحكمة: قيم المجتمع.",
      "تحليل النص الشرعي: المعنى والحكم.",
      "ربط القيم بالواقع المعاصر.",
    ],
    ["2bac"],
    ALL_TRACKS
  ),

  // ---------------------------------------------------------------- Anglais
  B(
    "en-passive",
    "en",
    "Passive voice",
    "Passive voice",
    [
      "Form: be + past participle.",
      "Present: is / are + V3.",
      "Past: was / were + V3.",
      "Use: focus on the action, not the doer.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-writing",
    "en",
    "Writing: linking words",
    "Writing: linking words",
    [
      "Addition: moreover, in addition.",
      "Contrast: however, although.",
      "Cause: because, due to.",
      "Conclusion: to sum up, in conclusion.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-tenses",
    "en",
    "Tenses",
    "Tenses",
    [
      "Present simple: habits, facts.",
      "Past simple: finished actions.",
      "Present perfect: experience or result.",
      "Future: will / be going to.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-conditionals",
    "en",
    "Conditionals",
    "Conditionals",
    [
      "Zero: present + present.",
      "First: present + will.",
      "Second: past + would.",
      "Third: had + V3 + would have + V3.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),

  B(
    "en-unit1-education",
    "en",
    "Unit 1 - Education",
    "Unit 1 - Education",
    [
      "Formal education: schools and official certificates.",
      "Informal education: everyday life and experience.",
      "Non-formal education: organized courses outside school.",
      "Key words: curriculum, literacy, training.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-unit2-youth",
    "en",
    "Unit 2 - Gifts of youth",
    "Unit 2 - Gifts of youth",
    [
      "Youth: energy, creativity and ambition.",
      "Giving opinion: I think, in my view.",
      "Describing qualities: talented, committed, open-minded.",
      "Key words: potential, initiative, responsibility.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-unit3-culture",
    "en",
    "Unit 3 - Cultural issues and values",
    "Unit 3 - Cultural issues and values",
    [
      "Culture: beliefs, customs and traditions.",
      "Values: respect, tolerance and solidarity.",
      "Cultural diversity enriches society.",
      "Key words: identity, heritage, coexistence.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-unit4-humour",
    "en",
    "Unit 4 - Humour",
    "Unit 4 - Humour",
    [
      "Humour: jokes, irony and satire.",
      "Laughing at oneself reduces stress.",
      "Humour can criticize society.",
      "Key words: wit, sarcasm, entertainment.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-unit5-science",
    "en",
    "Unit 5 - Science and technology",
    "Unit 5 - Science and technology",
    [
      "Science brings progress in health and transport.",
      "Technology has benefits and risks.",
      "Passive voice: is used, was invented.",
      "Key words: innovation, research, ethics.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-unit6-sustainability",
    "en",
    "Unit 6 - Sustainable development",
    "Unit 6 - Sustainable development",
    [
      "Sustainable development meets present needs without harming the future.",
      "Renewable energy: sun, wind, water.",
      "Reduce, reuse and recycle.",
      "Key words: environment, pollution, climate.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-unit7-women",
    "en",
    "Unit 7 - Women and power",
    "Unit 7 - Women and power",
    [
      "Gender equality: equal rights and opportunities.",
      "Women in politics, science and business.",
      "Empowerment through education.",
      "Key words: discrimination, leadership, participation.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-unit8-brain-drain",
    "en",
    "Unit 8 - Brain drain",
    "Unit 8 - Brain drain",
    [
      "Brain drain: skilled people leave their country.",
      "Causes: low wages and lack of jobs.",
      "Effects: loss of skills and investment.",
      "Key words: migration, opportunity, development.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-unit9-organizations",
    "en",
    "Unit 9 - International organizations",
    "Unit 9 - International organizations",
    [
      "UN: peace and cooperation.",
      "WHO: public health.",
      "UNICEF: children's rights.",
      "Key words: aid, agreement, humanitarian.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-unit10-citizenship",
    "en",
    "Unit 10 - Citizenship",
    "Unit 10 - Citizenship",
    [
      "Citizenship: rights and duties.",
      "Participation in public life.",
      "Respect for law and others.",
      "Key words: democracy, community, responsibility.",
    ],
    [],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit1-education",
    "en",
    "Unit 1 - Education (1ère Bac)",
    "Unit 1 - Education (1ère Bac)",
    [
      "School subjects, facilities and activities.",
      "Seeking and giving advice: you should, why don't you.",
      "Past simple and past continuous: while, when.",
      "Writing: personal profile.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit2-society",
    "en",
    "Unit 2 - Society (1ère Bac)",
    "Unit 2 - Society (1ère Bac)",
    [
      "Social problems: poverty, exclusion, family.",
      "Modal verbs: should, must, have to.",
      "Relative clauses: who, which, that.",
      "Writing: a paragraph with topic sentence.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit3-health",
    "en",
    "Unit 3 - Health and welfare (1ère Bac)",
    "Unit 3 - Health and welfare (1ère Bac)",
    [
      "Health services, habits and lifestyle.",
      "First conditional: if + present, will.",
      "Advice: had better, ought to.",
      "Vocabulary: illness, treatment, prevention.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit4-environment",
    "en",
    "Unit 4 - Environment and ecology (1ère Bac)",
    "Unit 4 - Environment and ecology (1ère Bac)",
    [
      "Environmental problems: pollution, deforestation.",
      "Passive voice: is caused, was damaged.",
      "Cause and effect: because, so, as a result.",
      "Solutions: recycling, renewable energy.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit5-entertainment",
    "en",
    "Unit 5 - Entertainment (1ère Bac)",
    "Unit 5 - Entertainment (1ère Bac)",
    [
      "Leisure activities: sport, music, cinema.",
      "Comparatives and superlatives.",
      "Preferences: prefer, would rather.",
      "Writing: film or book review.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit6-media",
    "en",
    "Unit 6 - Mass media (1ère Bac)",
    "Unit 6 - Mass media (1ère Bac)",
    [
      "Media: press, radio, television, internet.",
      "Reported speech: tense shift.",
      "Fact and opinion.",
      "Influence of media on people.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit7-celebrations",
    "en",
    "Unit 7 - Celebrations (1ère Bac)",
    "Unit 7 - Celebrations (1ère Bac)",
    [
      "Moroccan and world celebrations.",
      "Future forms: will, going to, present continuous.",
      "Inviting, accepting and congratulating.",
      "Writing: invitation card.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit8-heritage",
    "en",
    "Unit 8 - Our cultural heritage (1ère Bac)",
    "Unit 8 - Our cultural heritage (1ère Bac)",
    [
      "Heritage: monuments, crafts, music, food.",
      "Articles and determiners.",
      "Asking for and giving opinion.",
      "Preserving heritage for the future.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit9-human-rights",
    "en",
    "Unit 9 - Human rights (1ère Bac)",
    "Unit 9 - Human rights (1ère Bac)",
    [
      "Basic human rights and dignity.",
      "Present perfect: have/has + past participle.",
      "Obligation and prohibition: must, must not.",
      "Writing: argumentative paragraph.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-unit10-travel",
    "en",
    "Unit 10 - Travel and holiday (1ère Bac)",
    "Unit 10 - Travel and holiday (1ère Bac)",
    [
      "Travel: booking, transport, accommodation.",
      "Past simple: regular and irregular verbs.",
      "Plans: going to, will.",
      "Writing: postcard or email.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-past-habits",
    "en",
    "Past habits and narration",
    "Past habits and narration",
    [
      "Used to + verb: past habit.",
      "Past simple: finished actions.",
      "Past continuous: action in progress.",
      "Link: when, while, then.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-reported-speech",
    "en",
    "Reported speech",
    "Reported speech",
    [
      "Present → past: \"I am tired\" → he said he was tired.",
      "Pronouns and possessives change.",
      "Time words change: now → then, today → that day.",
      "Say + no object; tell + object.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),

  B(
    "si-analyse",
    "si",
    "Analyse fonctionnelle",
    "التحليل الوظيفي",
    [
      "Cahier des charges = besoin + contraintes",
      "Diagramme pieuvre = fonctions + liens",
      "Fonction principale = service rendu",
      "Contrainte = limite imposée au système",
    ],
    [
      "دفتر التحملات = الحاجة + القيود",
      "مخطط الأخطبوط = الوظائف + الروابط",
      "الوظيفة الرئيسية = الخدمة المقدمة",
      "القيد = حد مفروض على النظام",
    ],
    ["1bac"],
    SI_TRACKS
  ),
  B(
    "si-automatique",
    "si",
    "Automatique",
    "الأتمتة",
    [
      "Boucle ouverte : pas de retour",
      "Boucle fermée : capteur + comparaison",
      "PID = proportionnel + intégral + dérivé",
      "Consigne, erreur, correcteur",
    ],
    [
      "حلقة مفتوحة: بدون تغذية راجعة",
      "حلقة مغلقة: حساس + مقارنة",
      "منظم PID: تناسبي + تكاملي + اشتقاقي",
      "الإشارة المرجعية، الخطأ، المصحح",
    ],
    ["1bac"],
    SI_TRACKS
  ),
  B(
    "si-mecanique",
    "si",
    "Mécanique & engrenages",
    "الميكانيك والتروس",
    [
      "Rapport d'engrenage : $r = \\dfrac{Z_2}{Z_1}$",
      "$\\omega = 2\\pi N / 60$",
      "Puissance : $P = C\\omega$",
      "Rendement : $\\eta = \\dfrac{P_s}{P_e}$",
    ],
    [
      "نسبة التروس: $r = \\dfrac{Z_2}{Z_1}$",
      "$\\omega = 2\\pi N / 60$",
      "الاستطاعة: $P = C\\omega$",
      "المردودية: $\\eta = \\dfrac{P_s}{P_e}$",
    ],
    ["1bac"],
    SI_TRACKS
  ),
  B(
    "si-electronique",
    "si",
    "Électronique",
    "الإلكترونيك",
    [
      "Loi d'Ohm : $U = RI$",
      "Diviseur de tension : $U_2 = U\\dfrac{R_2}{R_1+R_2}$",
      "Diode : passante ou bloquée",
      "Amplificateur opérationnel : mode linéaire ou saturé",
    ],
    [
      "قانون أوم: $U = RI$",
      "مقسم التوتر: $U_2 = U\\dfrac{R_2}{R_1+R_2}$",
      "الثنائي: يسمح بمرور التيار أو يحجبه",
      "المضخم العملياتي: نظام خطي أو إشباع",
    ],
    ["1bac"],
    SI_TRACKS
  ),
  B(
    "si-info",
    "si",
    "Informatique & logique",
    "المعلوميات والمنطق",
    [
      "Algorithme : entrées, traitement, sorties",
      "Boucle : tant que / pour",
      "Condition : si… alors… sinon",
      "Logique : ET, OU, NON",
    ],
    [
      "الخوارزمية: مدخلات، معالجة، مخرجات",
      "الحلقة: طالما / لكل",
      "الشرط: إذا… فإن… وإلا",
      "المنطق: و، أو، ليس",
    ],
    ["1bac"],
    SI_TRACKS
  ),

  B(
    "si-1bac-chaine",
    "si",
    "Chaîne fonctionnelle",
    "السلسلة الوظيفية",
    [
      "Fonction globale : service rendu par le système",
      "Matière d'œuvre : ce qui est transformé",
      "Énergie : ce qui permet la transformation",
      "Chaîne d'énergie et chaîne d'information",
    ],
    [
      "الوظيفة الشاملة: الخدمة التي يقدمها النظام",
      "المادة الأولية: ما يتم تحويله",
      "الطاقة: ما يسمح بالتحويل",
      "سلسلة الطاقة وسلسلة الإعلام",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "si-1bac-capteurs",
    "si",
    "Capteurs",
    "الحساسات",
    [
      "Capteur : grandeur physique → signal",
      "Capteur actif ou passif",
      "Conditionnement : adapter le signal",
      "Exemples : température, position, lumière",
    ],
    [
      "الحساس: مقدار فيزيائي ← إشارة",
      "حساس نشيط أو سلبي",
      "التكييف: ملاءمة الإشارة",
      "أمثلة: الحرارة والموضع والضوء",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "si-1bac-actionneurs",
    "si",
    "Actionneurs",
    "المشغلات",
    [
      "Actionneur : convertit l'énergie en mouvement",
      "Moteur électrique, vérin, relais",
      "Préactionneur : distribue l'énergie",
      "Ordre de commande : tout ou rien",
    ],
    [
      "المشغل: يحول الطاقة إلى حركة",
      "محرك كهربائي، أسطوانة، مرحل",
      "الموزع: يوزع الطاقة",
      "أمر التحكم: تشغيل أو إيقاف",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "si-1bac-liaisons",
    "si",
    "Liaisons mécaniques",
    "الروابط الميكانيكية",
    [
      "Liaison : contact entre deux pièces",
      "Degrés de liberté : translations et rotations",
      "Liaison pivot, glissière, rotule",
      "Guidage et maintien de la position",
    ],
    [
      "الرابط: اتصال بين قطعتين",
      "درجات الحرية: الانسحاب والدوران",
      "الرابط المفصلي، الانسدادي، الكروي",
      "التوجيه والحفاظ على الموضع",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "si-1bac-schemas",
    "si",
    "Schémas électriques",
    "المخططات الكهربائية",
    [
      "Symbole normalisé pour chaque composant",
      "Circuit : générateur, récepteurs, conducteurs",
      "Série : même courant",
      "Parallèle : même tension",
    ],
    [
      "رمز موحد لكل مكون",
      "الدارة: مولد ومستقبلات ونواقل",
      "التسلسل: نفس التيار",
      "التوازي: نفس التوتر",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),
  B(
    "si-1bac-logique",
    "si",
    "Logique numérique",
    "المنطق الرقمي",
    [
      "Binaire : 0 et 1",
      "Portes : ET, OU, NON, OU exclusif",
      "Table de vérité",
      "Équation logique → schéma",
    ],
    [
      "الثنائي: 0 و 1",
      "البوابات: و، أو، ليس، أو الحصرية",
      "جدول الحقيقة",
      "المعادلة المنطقية ← المخطط",
    ],
    ["1bac"],
    ["sm", "pc", "svt"]
  ),

  B(
    "en-1bac-reading",
    "en",
    "Reading skills (1ère Bac)",
    "Reading skills (1ère Bac)",
    [
      "Skim for the main idea; scan for details.",
      "Guess the meaning from context.",
      "Find the topic sentence of each paragraph.",
      "True or false: find the exact words first.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),
  B(
    "en-1bac-listening",
    "en",
    "Listening skills (1ère Bac)",
    "Listening skills (1ère Bac)",
    [
      "Read the questions before you listen.",
      "Listen for key words and numbers.",
      "Note the speaker's opinion.",
      "Check your answers on the second listening.",
    ],
    [],
    ["1bac"],
    ALL_TRACKS
  ),

  B(
    "baclibre-programme",
    "fr",
    "Bac Libre : programme et coefficients",
    "باك حر: البرنامج والمعاملات",
    [
      "2ème Bac national : math, pc, économie, gestion, philosophie, anglais",
      "1ère Bac régional : arabe, français, islamique, histoire-géo",
      "Bac Libre = candidat libre, sans établissement scolaire",
      "Coefficients officiels : portail candidaturesbac.men.gov.ma",
      "Inscription : dossier administratif et justificatifs",
    ],
    [
      "الوطني (الثانية باك): الرياضيات، الفيزياء، الاقتصاد، التسيير، الفلسفة، الإنجليزية",
      "الجهوي (الأولى باك): العربية، الفرنسية، التربية الإسلامية، التاريخ والجغرافيا",
      "باك حر = مرشح حر، دون مؤسسة",
      "المعاملات الرسمية: بوابة candidaturesbac.men.gov.ma",
      "التسجيل: ملف إداري ووثائق",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "baclibre-planning",
    "fr",
    "Bac Libre : planning de révision",
    "باك حر: تخطيط المراجعة",
    [
      "12 semaines : 4 matières par jour, 2 heures chacune",
      "Alterner leçons, fiches et examens blancs",
      "Réviser d'abord les matières à fort coefficient",
      "Garder une journée de repos par semaine",
      "Simuler le jour de l'examen (horaires, durée)",
    ],
    [
      "12 أسبوعاً: أربع مواد يومياً، ساعتان لكل مادة",
      "التنويع بين الدروس والملخصات والامتحانات البيضاء",
      "ابدأ بالمواد ذات المعامل الأعلى",
      "احتفظ بيوم راحة كل أسبوع",
      "حاكِ يوم الامتحان (الأوقات والمدة)",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
  B(
    "baclibre-regionale-histgeo",
    "fr",
    "Bac Libre : régional Histoire-Géo",
    "باك حر: جهوي التاريخ والجغرافيا",
    [
      "1ère Bac : Europe à 1929, impérialisme, protectorat",
      "Géographie : ressources, défis, aménagement du territoire",
      "Maroc : protectorat, indépendance, développement",
      "Méthode : plan détaillé, dates et cartes",
      "Lire les documents proposés dans l'épreuve",
    ],
    [
      "الأولى باك: أوروبا حتى 1929، الإمبريالية، الحماية",
      "الجغرافيا: الموارد، التحديات، تهيئة التراب",
      "المغرب: الحماية، الاستقلال، التنمية",
      "المنهجية: خطة مفصلة، تواريخ وخرائط",
      "اقرأ الوثائق المقترحة في الامتحان",
    ],
    ["2bac"],
    ALL_TRACKS
  ),

  // --------------------------------------------------------------- Bac Libre
  B(
    "si-chaine-energie",
    "si",
    "Chaîne d'énergie",
    "سلسلة الطاقة",
    [
      "Alimenter, distribuer, convertir, transmettre",
      "Rendement global = produit des rendements",
      "Actionneur : moteur ou vérin",
      "$P = C\\omega$",
    ],
    [
      "التغذية، التوزيع، التحويل، النقل",
      "المردودية الإجمالية = جداء المردوديات",
      "المشغل: محرك أو أسطوانة",
      "$P = C\\omega$",
    ],
    ["1bac"],
    ["sm", "pc"]
  ),
  B(
    "si-chaine-information",
    "si",
    "Chaîne d'information",
    "سلسلة الإعلام",
    [
      "Acquérir, traiter, communiquer",
      "Capteur : convertit une grandeur en signal",
      "Calculateur : traite l'information",
      "Interface : transmet les données",
    ],
    [
      "الاقتناء، المعالجة، التواصل",
      "الحساس: يحول مقداراً فيزيائياً إلى إشارة",
      "الحاسب: يعالج المعلومة",
      "الواجهة: تنقل المعطيات",
    ],
    ["1bac"],
    ["sm", "pc"]
  ),
  B(
    "si-dessin-technique",
    "si",
    "Dessin technique",
    "الرسم التقني",
    [
      "Projection orthogonale : vues de face, dessus, côté",
      "Coupe et section montrent l'intérieur",
      "Correspondance des vues : dimensions alignées",
      "Filetage et taraudage : représentation normalisée",
    ],
    [
      "الإسقاط المتعامد: المنظر الأمامي، العلوي، الجانبي",
      "القطع والمقطع يبينان الجزء الداخلي",
      "تناظر المناظر: الأبعاد محاذية",
      "اللولبة والتسنين: تمثيل وفق المعايير",
    ],
    ["1bac"],
    ["sm", "pc"]
  ),
  B(
    "baclibre-methode",
    "fr",
    "Bac Libre : méthode",
    "باك حر: المنهجية",
    [
      "Lire le cadre de référence de la matière",
      "Réviser les œuvres au programme",
      "S'entraîner sur les examens régionaux et nationaux",
      "Gérer le temps : 4 matières le même jour",
    ],
    [
      "اقرأ الإطار المرجعي للمادة",
      "راجع المؤلفات المقررة",
      "تدرّب على الامتحانات الجهوية والوطنية",
      "نظّم وقتك: أربع مواد في اليوم نفسه",
    ],
    ["2bac"],
    ALL_TRACKS
  ),
];

export const VAULT_TOPICS = [
  { id: "math", emoji: "📐" },
  { id: "pc", emoji: "⚛️" },
  { id: "svt", emoji: "🧬" },
  { id: "fr", emoji: "🇫🇷" },
  { id: "philo", emoji: "🧠" },
  { id: "ar", emoji: "🕌" },
  { id: "histgeo", emoji: "🌍" },
  { id: "en", emoji: "🇬🇧" },
  { id: "eco", emoji: "📈" },
  { id: "gestion", emoji: "🧾" },
  { id: "islamique", emoji: "☪️" },
  { id: "si", emoji: "⚙️" },
] as const;
