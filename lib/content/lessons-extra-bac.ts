import type { Lesson } from "../types";

export const LESSONS_EXTRA_BAC: Lesson[] = [
  {
    slug: "math-integrales",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Intégration", ar: "التكامل", dar: "Intégration" },
    summary: { fr: "Primitives et calcul d'aires.", ar: "الأوليات وحساب المساحات.", dar: "Primitives et calcul d'aires." },
    minutes: 6,
    module: "Analyse",
    fiche: { fr: String.raw`- Primitives
- Aire sous la courbe`, ar: String.raw`Primitives et calcul d'aires.` },
    chunks: [
      { title: "Primitives", body: String.raw`Une primitive de $f$ est $F$ telle que $F'=f$.\n\nPrimitives usuelles :\n- $\\int x^n dx = \\frac{x^{n+1}}{n+1}$\n- $\\int \\frac{1}{x} dx = \\ln|x|$\n- $\\int e^x dx = e^x$`, checkpoint: { q: "Une primitive de $2x$ est :", options: ["$x^2$", "$2x^2$", "$x^2+5$", "$x$"], answer: 2, explain: "Dérivée de $x^2+5$ est $2x$." } },
      { title: "Aire sous la courbe", body: String.raw`L'aire entre $a$ et $b$ :\n\n$$\\int_a^b f(x)\\,dx = F(b)-F(a)$$\n\nSi $f\\ge0$, c'est l'aire géométrique.`, checkpoint: { q: "$\\int_0^1 x\\,dx$ vaut :", options: ["$0$", "$1/2$", "$1$", "$2$"], answer: 1, explain: "$[x^2/2]_0^1=1/2$." } },
    ],
    extra: [{ q: "L'intégrale est l'inverse de :", options: ["La dérivation", "La multiplication", "L'addition", "La division"], answer: 0, explain: "Intégration ↔ dérivation." }],
    videos: [
      { title: { fr: "Primitives", ar: "الأوليات", dar: "Primitives" }, url: "https://www.youtube.com/results?search_query=primitives+bac+math" },
      { title: { fr: "Calcul d'aire", ar: "حساب المساحة", dar: "Calcul d'aire" }, url: "https://www.youtube.com/results?search_query=integration+aire+bac" },
    ],
  },
  {
    slug: "math-probabilites",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Probabilités", ar: "الاحتمالات", dar: "Probabilités" },
    summary: { fr: "Lois de probabilité et variables aléatoires.", ar: "قوانين الاحتمال والمتغيرات العشوائية.", dar: "Probabilités et variables aléatoires." },
    minutes: 6,
    module: "Probabilités & Statistiques",
    fiche: { fr: String.raw`- Probabilité conditionnelle
- Variable aléatoire`, ar: String.raw`Probabilités et variables aléatoires.` },
    chunks: [
      { title: "Probabilité conditionnelle", body: String.raw`$P(A|B)=\\frac{P(A\\cap B)}{P(B)}$.\n\nDeux événements indépendants : $P(A\\cap B)=P(A)P(B)$.`, checkpoint: { q: "Si $P(A)=0.5$, $P(B)=0.4$, indépendants, $P(A\\cap B)=$", options: ["0.9", "0.2", "0.1", "0.5"], answer: 1, explain: "$0.5\\times0.4=0.2$." } },
      { title: "Variable aléatoire", body: String.raw`Espérance $E(X)=\\sum x_i p_i$.\n\nVariance $V(X)=E(X^2)-E(X)^2$.`, checkpoint: { q: "Pour $X\\in\\{0,1\\}$ avec $P(X=1)=0.3$, $E(X)=$", options: ["0.3", "0.7", "1", "0"], answer: 0, explain: "$0\\times0.7+1\\times0.3=0.3$." } },
    ],
    extra: [{ q: "La probabilité totale d'un événement est :", options: ["≤1", "≥1", "=2", "négative"], answer: 0, explain: "Une probabilité est entre 0 et 1." }],
    videos: [
      { title: { fr: "Probabilités conditionnelles", ar: "الاحتمال الشرطي", dar: "Probabilités conditionnelles" }, url: "https://www.youtube.com/results?search_query=probabilites+conditionnelles+bac" },
      { title: { fr: "Variables aléatoires", ar: "المتغيرات العشوائية", dar: "Variables aléatoires" }, url: "https://www.youtube.com/results?search_query=variable+aleatoire+bac" },
    ],
  },
  {
    slug: "pc-mecanique",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Mécanique newtonienne", ar: "الميكانيكا النيوتونية", dar: "Mécanique newtonienne" },
    summary: { fr: "Lois de Newton et mouvements.", ar: "قوانين نيوتن والحركة.", dar: "Lois de Newton et mouvements." },
    minutes: 6,
    module: "Mécanique",
    fiche: { fr: String.raw`- Les 3 lois de Newton
- Mouvement rectiligne`, ar: String.raw`Lois de Newton et mouvements.` },
    chunks: [
      { title: "Les 3 lois de Newton", body: String.raw`1. **Inertie** : un corps conserve son état.\n2. **PFD** : $\\sum \\vec F = m\\vec a$.\n3. **Action-réaction** : forces opposées.`, checkpoint: { q: "Le principe fondamental de la dynamique est :", options: ["$\\sum F=ma$", "$E=mc^2$", "$F=ma/2$", "$a=F/m^2$"], answer: 0, explain: "$\\sum \\vec F=m\\vec a$." } },
      { title: "Mouvement rectiligne", body: String.raw`Accélération constante : $x(t)=x_0+v_0 t+\\frac12 a t^2$.\n\nVitesse : $v(t)=v_0+a t$.`, checkpoint: { q: "Si $a=0$, le mouvement est :", options: ["Uniformément accéléré", "Uniforme", "Circular", "Oscillant"], answer: 1, explain: "Accélération nulle → vitesse constante." } },
    ],
    extra: [{ q: "L'unité de force est :", options: ["Joule", "Newton", "Watt", "Pascal"], answer: 1, explain: "Le newton (N)." }],
    videos: [
      { title: { fr: "Lois de Newton", ar: "قوانين نيوتن", dar: "Lois de Newton" }, url: "https://www.youtube.com/results?search_query=lois+newton+bac+pc" },
      { title: { fr: "Mouvement rectiligne", ar: "الحركة المستقيمة", dar: "Mouvement rectiligne" }, url: "https://www.youtube.com/results?search_query=mouvement+rectiligne+bac" },
    ],
  },
  {
    slug: "pc-chimie-acides",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Acides et bases", ar: "الأحماض والقواعد", dar: "Acides et bases" },
    summary: { fr: "pH, titrage et équilibre.", ar: "pH، المعايرة والتوازن.", dar: "pH, titrage et équilibre." },
    minutes: 6,
    module: "Chimie",
    fiche: { fr: String.raw`- Le pH
- Titrage`, ar: String.raw`pH, titrage et équilibre.` },
    chunks: [
      { title: "Le pH", body: String.raw`$\\mathrm{pH} = -\\log[\\mathrm{H_3O^+}]$.\n\n- pH < 7 : acide\n- pH = 7 : neutre\n- pH > 7 : basique`, checkpoint: { q: "Un pH de 3 correspond à :", options: ["Une base", "Un acide", "Neutre", "Impossible"], answer: 1, explain: "pH < 7 → acide." } },
      { title: "Titrage", body: String.raw`À l'équivalence : $n_{\\text{acide}} = n_{\\text{base}}$.\n\nPoint d'équivalence : changement brusque de pH.`, checkpoint: { q: "À l'équivalence d'un titrage acide-base :", options: ["pH=0", "pH=7 toujours", "Les quantités sont équivalentes", "La réaction s'arrête"], answer: 2, explain: "Quantités chimiquement équivalentes." } },
    ],
    extra: [{ q: "La constante d'eau $K_e$ à 25°C vaut :", options: ["$10^{-7}$", "$10^{-14}$", "$10^{-1}$", "$1$"], answer: 1, explain: "$10^{-14}$." }],
    videos: [
      { title: { fr: "Le pH", ar: "pH", dar: "Le pH" }, url: "https://www.youtube.com/results?search_query=pH+bac+pc" },
      { title: { fr: "Titrage", ar: "المعايرة", dar: "Titrage" }, url: "https://www.youtube.com/results?search_query=titrage+bac+pc" },
    ],
  },
  {
    slug: "svt-genetique-pop",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Génétique des populations", ar: "وراثة السكان", dar: "Génétique des populations" },
    summary: { fr: "Fréquences alléliques et équilibre de Hardy-Weinberg.", ar: "تواتر الأليلات وتوازن هاردي-وينبرغ.", dar: "Fréquences alléliques et Hardy-Weinberg." },
    minutes: 6,
    module: "Génétique",
    fiche: { fr: String.raw`- Fréquences alléliques
- Hardy-Weinberg`, ar: String.raw`Fréquences alléliques et Hardy-Weinberg.` },
    chunks: [
      { title: "Fréquences alléliques", body: String.raw`Pour un gène à 2 allèles A et a :\n\n$p+q=1$ où $p=f(A)$, $q=f(a)$.\n\nGénotypes : $p^2 + 2pq + q^2 = 1$.`, checkpoint: { q: "Si $p=0.6$, alors $q=$", options: ["0.4", "0.6", "1.2", "0.36"], answer: 0, explain: "$q=1-p=0.4$." } },
      { title: "Hardy-Weinberg", body: String.raw`À l'équilibre, les fréquences restent constantes si :\n- pas de sélection\n- pas de mutation\n- pas de migration\n- population grande\n- accouplements aléatoires`, checkpoint: { q: "L'équilibre de Hardy-Weinberg suppose :", options: ["Sélection naturelle", "Population petite", "Absence de sélection", "Mutation fréquente"], answer: 2, explain: "Pas de sélection." } },
    ],
    extra: [{ q: "La fréquence des homozygotes AA est :", options: ["$p$", "$q$", "$p^2$", "$2pq$"], answer: 2, explain: "$p^2$." }],
    videos: [
      { title: { fr: "Hardy-Weinberg", ar: "هاردي-وينبرغ", dar: "Hardy-Weinberg" }, url: "https://www.youtube.com/results?search_query=hardy+weinberg+bac+svt" },
      { title: { fr: "Fréquences alléliques", ar: "تواتر الأليلات", dar: "Fréquences alléliques" }, url: "https://www.youtube.com/results?search_query=frequences+allelques+bac" },
    ],
  },
  {
    slug: "philo-politique",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "السياسة", ar: "السياسة", dar: "السياسة" },
    summary: { fr: "الدولة، العدالة والسلطة.", ar: "الدولة، العدالة والسلطة.", dar: "الدولة، العدالة والسلطة." },
    minutes: 6,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`الدولة، العدالة والسلطة.`, ar: String.raw`- الدولة
- العدالة` },
    chunks: [
      { title: "الدولة", body: String.raw`**الدولة** تملك احتكار **العنف (القوة) المشروع** (Weber).

**وظائفها**: الأمن، العدالة، الخدمات العمومية.

**العقد الاجتماعي**: Hobbes، Locke، Rousseau.`, checkpoint: { q: "حسب Weber، الدولة تملك:", options: ["احتكار الثروة", "احتكار القوة (العنف) المشروع", "احتكار التعليم", "احتكار الدين"], answer: 1, explain: "العنف (القوة) المشروع." } },
      { title: "العدالة", body: String.raw`Rawls: **العدالة كإنصاف**.

**حجاب الجهل**: اختيار القواعد دون معرفة موقع المرء.

**المساواة** مقابل **الاستحقاق**.`, checkpoint: { q: "حجاب الجهل اقترحه:", options: ["Kant", "Rawls", "Marx", "Hobbes"], answer: 1, explain: "Rawls." } },
    ],
    extra: [{ q: "العقد الاجتماعي حسب Rousseau يرتكز على:", options: ["القوة", "الإرادة العامة", "المصلحة الفردية", "التقاليد"], answer: 1, explain: "الإرادة العامة." }],
    videos: [
      { title: { fr: "الدولة", ar: "الدولة", dar: "الدولة" }, url: "https://www.youtube.com/results?search_query=etat+philosophie+bac" },
      { title: { fr: "العدالة", ar: "العدالة", dar: "العدالة" }, url: "https://www.youtube.com/results?search_query=justice+rawls+bac" },
    ],
  },
  {
    slug: "ar-lugha",
    subject: "ar",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "اللغة العربية وآدابها", ar: "اللغة العربية وآدابها", dar: "اللغة العربية وآدابها" },
    summary: { fr: "النحو، الصرف والبلاغة.", ar: "النحو، الصرف والبلاغة.", dar: "النحو، الصرف والبلاغة." },
    minutes: 6,
    module: "البلاغة",
    fiche: { fr: String.raw`النحو، الصرف والبلاغة.`, ar: String.raw`- البلاغة
- النقد الأدبي` },
    chunks: [
      { title: "البلاغة", body: String.raw`البلاغة هي إفهام المعنى على أكمل وجه.\n\nأركانها: المعنى، اللفظ، الموافقة.\n\n**الصور**: تشبيه، استعارة، كناية.`, checkpoint: { q: "البلاغة تعني:", options: ["الإعراب", "الإفهام على أكمل وجه", "التصريف", "الصرف"], answer: 1, explain: "إفهام المعنى على أكمل وجه." } },
      { title: "النقد الأدبي", body: String.raw`النقد: تقويم النص وتحليله.\n\n- مدرسة تقليدية\n- مدرسة حديثة\n\n**المقاييس**: الفكرة، الشكل، الأسلوب.`, checkpoint: { q: "النقد الأدبي يهتم ب:", options: ["الإملاء", "تقويم النص وتحليله", "الخط", "الصرف"], answer: 1, explain: "تقويم النص وتحليله." } },
    ],
    extra: [
      { q: "الاستعارة هي:", options: ["تشبيه حذف أحد طرفيه", "إفهام المعنى", "إعراب الكلمة", "تصريف الفعل"], answer: 0, explain: "الاستعارة تشبيه حُذف أحد طرفيه." },
      { q: "أركان التشبيه هي:", options: ["المشبه والمشبه به والأداة ووجه الشبه", "الفعل والفاعل والمفعول", "المبتدأ والخبر", "الجذر والوزن"], answer: 0, explain: "التشبيه يقوم على أربعة أركان." },
      { q: "الكناية:", options: ["لفظ يراد به لازم معناه", "تشبيه صريح", "إعراب الكلمة", "وزن صرفي"], answer: 0, explain: "الكناية لفظ يراد به لازم معناه مع جواز إرادة الحقيقة." },
    ],
    videos: [
      { title: { fr: "البلاغة", ar: "البلاغة", dar: "البلاغة" }, url: "https://www.youtube.com/results?search_query=balagha+bac" },
      { title: { fr: "النقد الأدبي", ar: "النقد الأدبي", dar: "النقد الأدبي" }, url: "https://www.youtube.com/results?search_query=nقد+أدبي+bac" },
    ],
  },
  {
    slug: "en-vocabulary",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Vocabulary for the exam", ar: "مفردات الامتحان", dar: "Vocabulary for the exam" },
    summary: { fr: "Thèmes fréquents et expressions utiles.", ar: "المواضيع الشائعة والتعبيرات.", dar: "Thèmes fréquents et expressions utiles." },
    minutes: 5,
    module: "Reading",
    fiche: { fr: String.raw`- Education
- Environment`, ar: String.raw`Thèmes fréquents et expressions utiles.` },
    chunks: [
      { title: "Education", body: String.raw`**Key words**: compulsory, curriculum, literacy, dropout, scholarship.\n\n**Expressions**: *to pursue higher education*, *to bridge the gap*.`, checkpoint: { q: "A student who leaves school early is a:", options: ["graduate", "dropout", "scholar", "teacher"], answer: 1, explain: "dropout." } },
      { title: "Environment", body: String.raw`**Key words**: pollution, sustainable, renewable, biodiversity, carbon footprint.\n\n**Expressions**: *to tackle climate change*, *to raise awareness*.`, checkpoint: { q: "Energy from the sun is:", options: ["fossil", "renewable", "nuclear", "thermal"], answer: 1, explain: "renewable." } },
    ],
    extra: [{ q: "Which word means 'to protect'?", options: ["damage", "preserve", "pollute", "waste"], answer: 1, explain: "preserve." }],
    videos: [
      { title: { fr: "Vocabulary education", ar: "مفردات التعليم", dar: "Vocabulary education" }, url: "https://www.youtube.com/results?search_query=english+vocabulary+bac+education" },
      { title: { fr: "Vocabulary environment", ar: "مفردات البيئة", dar: "Vocabulary environment" }, url: "https://www.youtube.com/results?search_query=english+vocabulary+bac+environment" },
    ],
  },
  {
    slug: "fr-grammaire",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Grammaire et orthographe", ar: "النحو والإملاء", dar: "Grammaire et orthographe" },
    summary: { fr: "Accords, temps et règles d'orthographe.", ar: "التوافق، الأزمنة وقواعد الإملاء.", dar: "Accords, temps et règles d'orthographe." },
    minutes: 6,
    module: "Grammaire",
    fiche: { fr: String.raw`- Les accords
- Les temps`, ar: String.raw`Accords, temps et règles d'orthographe.` },
    chunks: [
      { title: "Les accords", body: String.raw`- Accord du participe passé avec l'auxiliaire avoir : COD placé avant.\n- Accord du sujet avec le verbe.\n\nExemple : *Les fleurs que j'ai cueillies*.`, checkpoint: { q: "« Les lettres que j'ai écrites » : accord ?", options: ["écrit", "écrite", "écrites", "écris"], answer: 2, explain: "COD 'lettres' placé avant → écrites." } },
      { title: "Les temps", body: String.raw`- Passé composé : action achevée.\n- Imparfait : description, habitude.\n- Plus-que-parfait : antériorité.\n\n**Concordance des temps** dans le discours indirect.`, checkpoint: { q: "Pour une description au passé, on utilise :", options: ["Le passé composé", "L'imparfait", "Le futur", "Le présent"], answer: 1, explain: "L'imparfait." } },
    ],
    extra: [{ q: "L'accord de 'nous sommes allés' est correct car :", options: ["Auxiliaire être", "COD avant", "Accord avec sujet", "Règle générale"], answer: 0, explain: "Avec être, accord avec le sujet." }],
    videos: [
      { title: { fr: "Accords", ar: "التوافق", dar: "Accords" }, url: "https://www.youtube.com/results?search_query=accords+francais+bac" },
      { title: { fr: "Temps du passé", ar: "أزمنة الماضي", dar: "Temps du passé" }, url: "https://www.youtube.com/results?search_query=temps+passe+francais+bac" },
    ],
  },
  {
    slug: "histgeo-geo",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Géographie du Maroc", ar: "جغرافية المغرب", dar: "Géographie du Maroc" },
    summary: { fr: "Territoire, population et développement.", ar: "التراب، السكان والتنمية.", dar: "Territoire, population et développement." },
    minutes: 6,
    module: "Maroc (المغرب)",
    fiche: { fr: String.raw`Territoire, population et développement.`, ar: String.raw`- Le territoire
- Population et développement` },
    chunks: [
      { title: "Le territoire", body: String.raw`Le Maroc : carrefour entre Méditerranée, Atlantique et Sahara.\n\n- Chaînes de montagnes : Atlas, Rif.\n- Climats variés.\n- Ressources : phosphates, agriculture.`, checkpoint: { q: "La chaîne de montagnes principale du Maroc est :", options: ["Les Alpes", "L'Atlas", "Les Pyrénées", "Le Rif seul"], answer: 1, explain: "L'Atlas." } },
      { title: "Population et développement", body: String.raw`Urbanisation croissante, métropolisation (Casablanca).\n\nDéfis : emploi, logement, inégalités régionales.\n\n**Politiques** : développement régional, infrastructures.`, checkpoint: { q: "La plus grande métropole du Maroc est :", options: ["Rabat", "Fès", "Casablanca", "Marrakech"], answer: 2, explain: "Casablanca." } },
    ],
    extra: [{ q: "Le Maroc borde :", options: ["La Méditerranée et l'Atlantique", "La mer Noire", "L'océan Indien", "La mer Rouge"], answer: 0, explain: "Méditerranée et Atlantique." }],
    videos: [
      { title: { fr: "Géographie du Maroc", ar: "جغرافية المغرب", dar: "Géographie du Maroc" }, url: "https://www.youtube.com/results?search_query=geographie+maroc+bac" },
      { title: { fr: "Urbanisation", ar: "التحضر", dar: "Urbanisation" }, url: "https://www.youtube.com/results?search_query=urbanisation+maroc+bac" },
    ],
  },
];
