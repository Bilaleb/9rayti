import type { VaultCard } from "../types";

const L = (fr: string, ar: string, dar?: string) => ({ fr, ar, dar: dar ?? fr });

export const VAULT: VaultCard[] = [
  {
    id: "math-derivees",
    topic: "math",
    title: L("Dérivées usuelles", "المشتقات الاعتيادية", "Dérivées usuelles"),
    rules: [
      "$(x^n)' = n x^{n-1}$",
      "$(\\sqrt{x})' = \\dfrac{1}{2\\sqrt{x}}$",
      "$(\\ln x)' = \\dfrac{1}{x}$",
      "$(e^x)' = e^x$",
      "$(uv)' = u'v + uv'$",
      "$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$",
    ],
  },
  {
    id: "math-limites",
    topic: "math",
    title: L("Limites & équivalents", "النهايات والمكافئات", "Limites & équivalents"),
    rules: [
      "$\\lim_{x\\to 0} \\dfrac{\\sin x}{x} = 1$",
      "$\\lim_{x\\to 0} \\dfrac{\\ln(1+x)}{x} = 1$",
      "$\\lim_{x\\to +\\infty} \\dfrac{\\ln x}{x} = 0$",
      "$\\lim_{x\\to +\\infty} \\dfrac{e^x}{x^n} = +\\infty$",
      "Formes indéterminées : $\\frac{0}{0},\\ \\frac{\\infty}{\\infty},\\ \\infty-\\infty,\\ 0\\times\\infty$",
    ],
  },
  {
    id: "math-suites",
    topic: "math",
    title: L("Suites", "المتتاليات", "Les suites"),
    rules: [
      "Arithmétique : $u_n = u_0 + nr$",
      "Géométrique : $u_n = u_0 q^n$",
      "$\\sum_{k=0}^{n} q^k = \\dfrac{1-q^{n+1}}{1-q}$",
      "$|q| < 1 \\Rightarrow q^n \\to 0$",
    ],
  },
  {
    id: "math-complexes",
    topic: "math",
    title: L("Nombres complexes", "الأعداد العقدية", "Nombres complexes"),
    rules: [
      "$z = a+ib$, $i^2=-1$",
      "$|z| = \\sqrt{a^2+b^2}$",
      "$z = r e^{i\\theta}$",
      "$z^n = r^n e^{in\\theta}$",
      "$e^{i\\pi} + 1 = 0$",
    ],
  },
  {
    id: "math-trigo",
    topic: "math",
    title: L("Trigonométrie", "حساب المثلثات", "Trigonométrie"),
    rules: [
      "$\\sin^2 x + \\cos^2 x = 1$",
      "$\\cos(a+b) = \\cos a\\cos b - \\sin a\\sin b$",
      "$\\sin(2x) = 2\\sin x\\cos x$",
      "$\\cos(2x) = \\cos^2 x - \\sin^2 x$",
    ],
  },
  {
    id: "math-proba",
    topic: "math",
    title: L("Probabilités", "الاحتمالات", "Probabilités"),
    rules: [
      "$P(A\\cup B) = P(A) + P(B) - P(A\\cap B)$",
      "$P(\\bar A) = 1 - P(A)$",
      "$P(A|B) = \\dfrac{P(A\\cap B)}{P(B)}$",
      "$E(X) = \\sum x_i P(X=x_i)$",
    ],
  },
  {
    id: "pc-ondes",
    topic: "pc",
    title: L("Ondes", "الموجات", "Les ondes"),
    rules: [
      "$v = \\dfrac{d}{\\Delta t}$",
      "$f = \\dfrac{1}{T}$",
      "$\\lambda = vT = \\dfrac{v}{f}$",
      "Diffraction si $a \\lesssim \\lambda$",
    ],
  },
  {
    id: "pc-radio",
    topic: "pc",
    title: L("Radioactivité", "الإشعاع", "Radioactivité"),
    rules: [
      "$N(t) = N_0 e^{-\\lambda t}$",
      "$t_{1/2} = \\dfrac{\\ln 2}{\\lambda}$",
      "$E = \\Delta m\\,c^2$",
      "$1\\,\\mathrm{u} = 931{,}5\\,\\mathrm{MeV}/c^2$",
    ],
  },
  {
    id: "pc-rc",
    topic: "pc",
    title: L("Dipôle RC / RL", "ثنائي القطب RC", "Dipôle RC"),
    rules: [
      "$\\tau = RC$",
      "$u_C(t) = E(1 - e^{-t/\\tau})$",
      "$\\tau = \\dfrac{L}{R}$",
      "$i(t) = I_0(1 - e^{-t/\\tau})$",
    ],
  },
  {
    id: "pc-chimie",
    topic: "pc",
    title: L("Chimie : acides & dosages", "الكيمياء: الأحماض والمعايرة", "Chimie"),
    rules: [
      "$n = \\dfrac{m}{M} = C V$",
      "$C_1 V_1 = C_2 V_2$ (dilution)",
      "$pH = -\\log[H_3O^+]$",
      "À l'équivalence : $n_{acide} = n_{base}$",
    ],
  },
  {
    id: "svt-genetique",
    topic: "svt",
    title: L("Génétique", "الوراثة", "Génétique"),
    rules: [
      "Méiose : 1 cellule $2n$ → 4 cellules $n$",
      "Brassage interchromosomique : métaphase I",
      "Brassage intrachromosomique : prophase I (crossing-over)",
      "$F_2$ monohybridisme : $3:1$",
    ],
  },
  {
    id: "svt-immuno",
    topic: "svt",
    title: L("Immunologie", "المناعة", "Immunologie"),
    rules: [
      "Immunité innée : rapide, non spécifique",
      "Immunité acquise : lymphocytes B (anticorps) et T (cellules)",
      "Réponse primaire lente, réponse secondaire rapide et forte",
      "Vaccin = mémoire immunitaire",
    ],
  },
  {
    id: "svt-neuro",
    topic: "svt",
    title: L("Neurophysiologie", "الجهاز العصبي", "Neurophysiologie"),
    rules: [
      "Potentiel de repos : $-70\\,\\text{mV}$ environ",
      "Potentiel d'action : dépolarisation puis repolarisation",
      "Synapse : transmission par neurotransmetteur",
      "Réflexe myotatique : arc réflexe médullaire",
    ],
  },
  {
    id: "fr-figures",
    topic: "fr",
    title: L("Figures de style", "الصور البلاغية", "Figures de style"),
    rules: [
      "Comparaison : outil (comme, tel que)",
      "Métaphore : sans outil",
      "Personnification : traits humains",
      "Antithèse / oxymore : opposition",
      "Anaphore : répétition en début de phrase",
    ],
  },
  {
    id: "fr-connecteurs",
    topic: "fr",
    title: L("Connecteurs logiques", "الروابط المنطقية", "Connecteurs logiques"),
    rules: [
      "Addition : de plus, en outre",
      "Cause : car, parce que, en effet",
      "Conséquence : donc, par conséquent",
      "Opposition : mais, cependant, en revanche",
      "Illustration : par exemple, notamment",
    ],
  },
  {
    id: "philo-citations",
    topic: "philo",
    title: L("Citations utiles", "شواهد فلسفية", "Citations utiles"),
    rules: [
      "« Je pense, donc je suis. » — Descartes",
      "« L'homme est condamné à être libre. » — Sartre",
      "« Les hommes se croient libres… » — Spinoza",
      "« Connais-toi toi-même. » — Socrate",
      "« Le cœur a ses raisons que la raison ne connaît point. » — Pascal",
    ],
  },
  {
    id: "philo-notions",
    topic: "philo",
    title: L("Notions clés", "المفاهيم الأساسية", "Notions clés"),
    rules: [
      "Liberté négative : absence de contrainte",
      "Liberté positive : capacité réelle d'agir",
      "Déterminisme : tout effet a une cause",
      "Libre arbitre : pouvoir de choisir entre des possibles",
      "Responsabilité : répondre de ses actes",
    ],
  },
  {
    id: "ar-balagha",
    topic: "ar",
    title: L("البلاغة", "البلاغة", "Balagha"),
    rules: [
      "التشبيه: مشبَّه + مشبَّه به + أداة + وجه شبه",
      "الاستعارة التصريحية: حذف المشبَّه",
      "الاستعارة المكنية: حذف المشبَّه به",
      "الكناية: لفظ يُراد به لازم معناه",
      "الطباق: الجمع بين المعنى وضده",
    ],
  },
  {
    id: "ar-3aroud",
    topic: "ar",
    title: L("العروض", "العروض", "3aroud"),
    rules: [
      "البحر الطويل: فعولن مفاعيلن فعولن مفاعلن",
      "البحر الكامل: متفاعلن متفاعلن متفاعلن",
      "البحر الرمل: فاعلاتن فاعلاتن فاعلاتن",
      "القافية: آخر ساكنين مع ما قبلهما",
    ],
  },
];

export const VAULT_TOPICS = [
  { id: "math", emoji: "📐" },
  { id: "pc", emoji: "⚛️" },
  { id: "svt", emoji: "🧬" },
  { id: "fr", emoji: "🇫🇷" },
  { id: "philo", emoji: "🧠" },
  { id: "ar", emoji: "🕌" },
] as const;
