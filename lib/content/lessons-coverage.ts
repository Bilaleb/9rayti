import type { Lesson } from "../types";

export const LESSONS_COVERAGE: Lesson[] = [
  {
    slug: "philo-connaissance-2bac",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "المعرفة", ar: "المعرفة", dar: "المعرفة" },
    summary: { fr: "الحس، العقل، الحقيقة.", ar: "الحس، العقل، الحقيقة.", dar: "الحس، العقل، الحقيقة." },
    minutes: 6,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`الحس، العقل، الحقيقة.`, ar: String.raw`- مصادر المعرفة
- الحقيقة
- الشك` },
    chunks: [
      { title: "مصادر المعرفة", body: String.raw`**التجريبية** (Locke، Hume): كل شيء يأتي من الخبرة الحسية.

**العقلانية** (Descartes، Leibniz): العقل مصدر الحقيقة.

**Kant**: تركيب — الحساسية + الفهم.`, checkpoint: { q: "التجريبية تؤكد:", options: ["العقل فقط", "الخبرة", "الحدس", "الإيمان"], answer: 1, explain: "الخبرة الحسية." } },
      { title: "الحقيقة", body: String.raw`**المراسلة**:   إذا تطابقت مع الواقع.

**الاتساق**:   إذا اتسقت مع النظام.

**العملية (البراغماتية)**:   إذا كانت مفيدة.` , checkpoint: { q: "الحقيقة بالمراسلة:", options: ["ال", "الاتساق", "التوافق مع الواقع", "الإجماع"], answer: 2, explain: "التوافق مع الواقع." } },
      { title: "الشك", body: String.raw`Descartes: الشك في كل شيء للعثور على اليقين (« أفكر، إذن أنا موجود »).

الشك المنهجي أداة للوصول إلى اليقين.`, checkpoint: { q: "Cogito هو:", options: ["شك", "يقين", "فرضية", "رأي"], answer: 1, explain: "يقين أساسي." } },
    ],
    extra: [{ q: "Kant يجمع بين:", options: ["التجريبية والعقلانية", "الإيمان والعقل", "الفن والعلم", "الجسد والروح"], answer: 0, explain: "الحساسية + الفهم." }],
    videos: [
      { title: { fr: "المعرفة", ar: "المعرفة", dar: "المعرفة" }, url: "https://www.youtube.com/results?search_query=connaissance+bac+philo" },
      { title: { fr: "الحقيقة", ar: "الحقيقة", dar: "الحقيقة" }, url: "https://www.youtube.com/results?search_query=verite+bac+philo" },
      { title: { fr: "الشك", ar: "الشك", dar: "الشك" }, url: "https://www.youtube.com/results?search_query=doute+cartesien+bac" },
    ],
  },
  {
    slug: "philo-politique-2bac",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "السياسة", ar: "السياسة", dar: "ال" },
    summary: { fr: "الدولة، العدالة، الحرية.", ar: "الدولة، العدالة، الحرية.", dar: "الدولة، العدالة، الحرية." },
    minutes: 6,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`الدولة، العدالة، الحرية.`, ar: String.raw`- الدولة
- العدالة
- الحرية والسلطة` },
    chunks: [
      { title: "الدولة", body: String.raw`Hobbes: الدولة تحمي من حرب الجميع ضد الجميع (Léviathan).

Locke: الدولة تحمي الحقوق الطبيعية (الحياة، الحرية، الملكية).

Rousseau: العقد الاجتماعي يؤسس سيادة الشعب.`, checkpoint: { q: "Rousseau يؤسس الدولة على:", options: ["القوة", "العقد الاجتماعي", "الدين", "الاقتصاد"], answer: 1, explain: "العقد الاجتماعي." } },
      { title: "العدالة", body: String.raw`Rawls: العدالة كإنصاف — حجاب الجهل.

Aristote: العدالة التوزيعية والتصحيحية.

> العدالة ليست المساواة المطلقة، بل الإنصاف.`, checkpoint: { q: "Rawls يقترح:", options: ["النفعية", "العدالة كإنصاف", "اللاسلطوية", "الشمولية"], answer: 1, explain: "العدالة كإنصاف." } },
      { title: "الحرية والسلطة", body: String.raw`الحرية الإيجابية (Berlin): التحقق.

الحرية السلبية: غياب العوائق.

التوتر: الحرية الفردية مقابل سلطة الدولة.`, checkpoint: { q: "الحرية السلبية هي:", options: ["التحقق", "غياب العوائق", "السلطة", "القانون"], answer: 1, explain: "غياب العوائق." } },
    ],
    extra: [{ q: "Hobbes يبرر الدولة بـ:", options: ["الحقوق الطبيعية", "الحماية من الفوضى", "الدين", "الاقتصاد"], answer: 1, explain: "الحماية من الفوضى." }],
    videos: [
      { title: { fr: "ال", ar: "ال", dar: "ال" }, url: "https://www.youtube.com/results?search_query=politique+bac+philo" },
    ],
  },

  {
    slug: "histgeo-mondialisation-2bac",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "La mondialisation", ar: "العولمة", dar: "La mondialisation" },
    summary: { fr: "Flux, acteurs, inégalités.", ar: "التدفقات، الفاعلون، التفاوتات.", dar: "Flux, acteurs, inégalités." },
    minutes: 6,
    module: "Géographie (الجغرافيا)",
    fiche: { fr: String.raw`Flux, acteurs, inégalités.`, ar: String.raw`- Les flux
- Les acteurs
- Inégalités` },
    chunks: [
      { title: "Les flux", body: String.raw`La mondialisation = intensification des échanges (biens, capitaux, personnes, informations).

Flux de capitaux: IDE, bourses.

Flux de personnes: migrations, tourisme.

Flux d'information: internet, médias.`, checkpoint: { q: "IDE signifie:", options: ["investissement direct étranger", "indice de développement", "importation directe", "économie digitale"], answer: 0, explain: "Investissement direct étranger." } },
      { title: "Les acteurs", body: String.raw`Acteurs: États, firmes transnationales (FTN), OI (OMC, FMI, BM), ONG.

Les FTN contrôlent une grande part du commerce mondial.

Les OI régulent (ou non) les flux.`, checkpoint: { q: "Les FTN sont:", options: ["des États", "des firmes transnationales", "des ONG", "des banques"], answer: 1, explain: "Firmes transnationales." } },
      { title: "Inégalités", body: String.raw`La mondialisation creuse les inégalités (Nord/Sud, gagnants/perdants).

Fracture numérique, dumping social et environnemental.

> Mondialisation heureuse vs inégale.`, checkpoint: { q: "La fracture numérique concerne:", options: ["les riches", "l'accès à internet", "les transports", "l'énergie"], answer: 1, explain: "Accès à internet." } },
    ],
    extra: [{ q: "L'OMC régule:", options: ["la finance", "le commerce", "la santé", "l'éducation"], answer: 1, explain: "Commerce mondial." }],
    videos: [
      { title: { fr: "Mondialisation", ar: "العولمة", dar: "Mondialisation" }, url: "https://www.youtube.com/results?search_query=mondialisation+bac+histgeo" },
      { title: { fr: "Flux et acteurs", ar: "التدفقات والفاعلون", dar: "Flux et acteurs" }, url: "https://www.youtube.com/results?search_query=flux+acteurs+mondialisation+bac" },
      { title: { fr: "Inégalités", ar: "التفاوتات", dar: "Inégalités" }, url: "https://www.youtube.com/results?search_query=inegalites+mondialisation+bac" },
    ],
  },
  {
    slug: "histgeo-guerre-froide-2bac",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "La guerre froide", ar: "الحرب الباردة", dar: "La guerre froide" },
    summary: { fr: "Bipolarisation, crises, détente.", ar: "القطبية، الأزمات، الانفراج.", dar: "Bipolarisation, crises, détente." },
    minutes: 6,
    module: "Histoire (التاريخ)",
    fiche: { fr: String.raw`Bipolarisation, crises, détente.`, ar: String.raw`- Bipolarisation
- Les crises
- La détente` },
    chunks: [
      { title: "Bipolarisation", body: String.raw`Après 1945, deux superpuissances: USA et URSS.

OTAN (1949) vs Pacte de Varsovie (1955).

Plan Marshall vs CAEM.

> Le monde se divise en deux blocs.`, checkpoint: { q: "L'OTAN est fondée en:", options: ["1945", "1949", "1955", "1961"], answer: 1, explain: "1949." } },
      { title: "Les crises", body: String.raw`Crise de Berlin (1948-49, 1961), crise de Cuba (1962).

Dissuasion nucléaire: équilibre de la terreur.

Course aux armements.`, checkpoint: { q: "La crise de Cuba a eu lieu en:", options: ["1948", "1956", "1962", "1973"], answer: 2, explain: "1962." } },
      { title: "La détente", body: String.raw`Détente (1970s): Helsinki (1975), SALT.

Fin de la guerre froide: chute du mur de Berlin (1989), dissolution de l'URSS (1991).`, checkpoint: { q: "Le mur de Berlin tombe en:", options: ["1985", "1989", "1991", "1975"], answer: 1, explain: "1989." } },
    ],
    extra: [{ q: "La guerre froide se termine en:", options: ["1989", "1991", "1975", "1945"], answer: 1, explain: "Dissolution URSS 1991." }],
    videos: [
      { title: { fr: "Guerre froide", ar: "الحرب الباردة", dar: "Guerre froide" }, url: "https://www.youtube.com/results?search_query=guerre+froide+bac+histgeo" },
      { title: { fr: "Bipolarisation", ar: "القطبية", dar: "Bipolarisation" }, url: "https://www.youtube.com/results?search_query=bipolarisation+bac" },
      { title: { fr: "Crise de Cuba", ar: "أزمة كوبا", dar: "Crise de Cuba" }, url: "https://www.youtube.com/results?search_query=crise+cuba+bac" },
    ],
  },
  {
    slug: "svt-immunologie-2bac",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Immunologie", ar: "علم المناعة", dar: "Immunologie" },
    summary: { fr: "Réponse immunitaire, vaccins.", ar: "الاستجابة المناعية، اللقاحات.", dar: "Réponse immunitaire, vaccins." },
    minutes: 6,
    module: "Physiologie",
    fiche: { fr: String.raw`- La réponse immunitaire
- Antigène et anticorps
- Vaccination`, ar: String.raw`Réponse immunitaire, vaccins.` },
    chunks: [
      { title: "La réponse immunitaire", body: String.raw`**Innée**: barrières, phagocytose, inflammation (rapide, non spécifique).

**Adaptative**: lymphocytes B (anticorps) et T (cytotoxiques), spécifique, mémoire.

> La mémoire immunitaire = protection durable.`, checkpoint: { q: "Les lymphocytes B produisent:", options: ["des cytokines", "des anticorps", "du mucus", "de l'histamine"], answer: 1, explain: "Anticorps." } },
      { title: "Antigène et anticorps", body: String.raw`Un **antigène** déclenche la réponse.

Un **anticorps** se fixe sur l'antigène (spécificité).

Complexe immun: antigène-anticorps → neutralisation/élimination.`, checkpoint: { q: "La spécificité est:", options: ["aléatoire", "antigène-anticorps", "génétique", "nutritionnelle"], answer: 1, explain: "Antigène-anticorps." } },
      { title: "Vaccination", body: String.raw`Un vaccin présente un antigène (atténué/inactivé/recombinant) sans maladie.

Stimule la mémoire immunitaire → protection rapide lors de l'infection réelle.

> Vaccin = prévention, pas traitement.`, checkpoint: { q: "Un vaccin:", options: ["traite la maladie", "prépare la mémoire immunitaire", "tue les virus", "remplace les anticorps"], answer: 1, explain: "Mémoire immunitaire." } },
    ],
    extra: [{ q: "La réponse innée est:", options: ["spécifique", "rapide et non spécifique", "lente", "avec mémoire"], answer: 1, explain: "Rapide, non spécifique." }],
    videos: [
      { title: { fr: "Immunologie", ar: "علم المناعة", dar: "Immunologie" }, url: "https://www.youtube.com/results?search_query=immunologie+bac+svt" },
      { title: { fr: "Antigène/anticorps", ar: "المستضد/الضد", dar: "Antigène/anticorps" }, url: "https://www.youtube.com/results?search_query=antigene+anticorps+bac" },
      { title: { fr: "Vaccination", ar: "التطعيم", dar: "Vaccination" }, url: "https://www.youtube.com/results?search_query=vaccination+bac+svt" },
    ],
  },
  {
    slug: "pc-chimie-organique-2bac",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Chimie organique: familles fonctionnelles", ar: "الكيمياء العضوية: المجموعات الوظيفية", dar: "Chimie organique: familles fonctionnelles" },
    summary: { fr: "Alcools, acides, esters.", ar: "الكحولات، الأحماض، الإسترات.", dar: "Alcools, acides, esters." },
    minutes: 5,
    module: "Chimie",
    fiche: { fr: String.raw`- Les familles
- Nomenclature
- Réactions clés`, ar: String.raw`Alcools, acides, esters.` },
    chunks: [
      { title: "Les familles", body: String.raw`**Alcool**: R-OH (groupe hydroxyle).

**Acide carboxylique**: R-COOH.

**Ester**: R-COOR' (produit de l'estérification).

**Amine**: R-NH2.`, checkpoint: { q: "Le groupe -OH caractérise:", options: ["un acide", "un alcool", "un ester", "une amine"], answer: 1, explain: "Alcool." } },
      { title: "Nomenclature", body: String.raw`Suffixes: -ol (alcool), -oïque (acide), -oate (ester), -amine.

Préfixes: hydroxy-, carboxy-.

Numéroter la chaîne pour donner le plus petit indice au groupe fonctionnel.`, checkpoint: { q: "Suffixe d'un acide carboxylique:", options: ["-ol", "-oïque", "-oate", "-amine"], answer: 1, explain: "-oïque." } },
      { title: "Réactions clés", body: String.raw`**Estérification**: acide + alcool ⇌ ester + eau (catalyseur H2SO4).

**Hydrolyse**: ester + eau → acide + alcool.

**Oxydation** des alcools primaires → aldéhydes → acides.`, checkpoint: { q: "L'estérification produit:", options: ["un sel", "un ester et de l'eau", "un gaz", "un précipité"], answer: 1, explain: "Ester + eau." } },
    ],
    extra: [{ q: "L'hydrolyse d'un ester donne:", options: ["un alcool seulement", "acide + alcool", "un sel", "un gaz"], answer: 1, explain: "Acide + alcool." }],
    videos: [
      { title: { fr: "Chimie organique", ar: "الكيمياء العضوية", dar: "Chimie organique" }, url: "https://www.youtube.com/results?search_query=chimie+organique+bac+pc" },
      { title: { fr: "Familles fonctionnelles", ar: "المجموعات الوظيفية", dar: "Familles fonctionnelles" }, url: "https://www.youtube.com/results?search_query=familles+fonctionnelles+bac" },
      { title: { fr: "Estérification", ar: "الاسترة", dar: "Estérification" }, url: "https://www.youtube.com/results?search_query=esterification+bac" },
    ],
  },
  {
    slug: "math-trigonometrie-2bac",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Trigonométrie", ar: "ال三角يات", dar: "Trigonométrie" },
    summary: { fr: "Cercle trigonométrique, formules.", ar: "الدائرة المثلثية، الصيغ.", dar: "Cercle trigonométrique, formules." },
    minutes: 5,
    module: "Géométrie",
    fiche: { fr: String.raw`- Cercle trigonométrique
- Formules d'addition
- Équations trigonométriques`, ar: String.raw`Cercle trigonométrique, formules.` },
    chunks: [
      { title: "Cercle trigonométrique", body: String.raw`Pour un angle $x$, $\cos x$ et $\sin x$ sont les coordonnées du point sur le cercle unité.

$\cos^2 x + \sin^2 x = 1$.

$\tan x = \sin x / \cos x$.`, checkpoint: { q: "$\\cos^2 x + \\sin^2 x$ =", options: ["$0$", "$1$", "$2$", "$x$"], answer: 1, explain: "Identité fondamentale." } },
      { title: "Formules d'addition", body: String.raw`$\cos(a+b) = \\cos a \\cos b - \\sin a \\sin b$.

$\\sin(a+b) = \\sin a \\cos b + \\cos a \\sin b$.

$\\tan(a+b) = \\frac{\\tan a + \\tan b}{1 - \\tan a \\tan b}$.`, checkpoint: { q: "$\\cos(a+b)$ =", options: ["$\\cos a\\cos b + \\sin a\\sin b$", "$\\cos a\\cos b - \\sin a\\sin b$", "$\\sin a\\cos b + \\cos a\\sin b$", "$\\sin a\\sin b$"], answer: 1, explain: "Moins." } },
      { title: "Équations trigonométriques", body: String.raw`$\\cos x = \\cos a \\iff x = \\pm a + 2k\\pi$.

$\\sin x = \\sin a \\iff x = a + 2k\\pi$ ou $x = \\pi - a + 2k\\pi$.

Résoudre sur l'intervalle demandé.`, checkpoint: { q: "$\\cos x = \\cos a$:", options: ["$x = a + 2k\\pi$", "$x = \\pm a + 2k\\pi$", "$x = \\pi - a$", "$x = a$"], answer: 1, explain: "$\\pm a + 2k\\pi$." } },
    ],
    extra: [{ q: "$\\tan(\\pi/4)$ =", options: ["$0$", "$1$", "$\\sqrt{2}$", "$\\infty$"], answer: 1, explain: "$\\tan(\\pi/4)=1$." }],
    videos: [
      { title: { fr: "Trigonométrie", ar: "ال三角يات", dar: "Trigonométrie" }, url: "https://www.youtube.com/results?search_query=trigonometrie+bac+math" },
      { title: { fr: "Formules", ar: "الصيغ", dar: "Formules" }, url: "https://www.youtube.com/results?search_query=formules+trigonometriques+bac" },
      { title: { fr: "Équations trig", ar: "المعادلات", dar: "Équations trig" }, url: "https://www.youtube.com/results?search_query=equations+trigonometriques+bac" },
    ],
  },
  {
    slug: "fr-argumentation-2bac",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "L'argumentation", ar: "الحجاج", dar: "L'argumentation" },
    summary: { fr: "Thèse, arguments, figures.", ar: "الThese، الحجج، الصور.", dar: "Thèse, arguments, figures." },
    minutes: 5,
    module: "Littérature",
    fiche: { fr: String.raw`- Thèse et arguments
- Les connecteurs
- Figures de l'argumentation`, ar: String.raw`Thèse, arguments, figures.` },
    chunks: [
      { title: "Thèse et arguments", body: String.raw`Une **thèse** = idée à défendre.

Un **argument** = raison qui soutient la thèse.

Une **preuve** = exemple, citation, statistique.

> Thèse → arguments → preuves.`, checkpoint: { q: "La thèse est:", options: ["une preuve", "l'idée à défendre", "un exemple", "une conclusion"], answer: 1, explain: "Idée à défendre." } },
      { title: "Les connecteurs", body: String.raw`Addition: de plus, en outre.

Opposition: cependant, néanmoins, pourtant.

Cause: car, puisque, en effet.

Conséquence: donc, ainsi, par conséquent.`, checkpoint: { q: "« Cependant » marque:", options: ["l'addition", "l'opposition", "la cause", "la conséquence"], answer: 1, explain: "Opposition." } },
      { title: "Figures de l'argumentation", body: String.raw`**Gradation**: idées en crescendo.

**Antithèse**: opposition de deux idées.

**Concession**: admettre un point adverse puis le réfuter.

**Ironie**: dire le contraire de ce qu'on pense.`, checkpoint: { q: "La concession consiste à:", options: ["nier", "admettre puis réfuter", "exagérer", "comparer"], answer: 1, explain: "Admettre puis réfuter." } },
    ],
    extra: [{ q: "Un argument est:", options: ["une thèse", "une raison", "une conclusion", "un titre"], answer: 1, explain: "Raison." }],
    videos: [
      { title: { fr: "Argumentation", ar: "الحجاج", dar: "Argumentation" }, url: "https://www.youtube.com/results?search_query=argumentation+bac+francais" },
      { title: { fr: "Thèse et arguments", ar: "الThese والحجج", dar: "Thèse et arguments" }, url: "https://www.youtube.com/results?search_query=these+arguments+bac" },
      { title: { fr: "Figures", ar: "الصور", dar: "Figures" }, url: "https://www.youtube.com/results?search_query=figures+argumentation+bac" },
    ],
  },
  {
    slug: "ar-nahw-2bac",
    subject: "ar",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "النحو: الإعراب", ar: "النحو: الإعراب", dar: "النحو: الإعراب" },
    summary: { fr: "الحالات النحوية.", ar: "الحالات النحوية.", dar: "Les cas grammaticaux." },
    minutes: 5,
    module: "النحو والصرف",
    fiche: { fr: String.raw`الحالات النحوية.`, ar: String.raw`- الحالات
- الأسماء المبنية
- الأفعال` },
    chunks: [
      { title: "الحالات", body: String.raw`**الرفع**: فاعل، مبتدأ، خبر.

**النصب**: مفعول به، حال، تمييز.

**الجر**: بعد حرف جر، إضافة.

> علامات: ضمة (رفع)، فتحة (نصب)، كسرة (جر).`, checkpoint: { q: "المفعول به منصوب:", options: ["مرفوع", "منصوب", "مجرور", "مبني"], answer: 1, explain: "منصوب." } },
      { title: "الأسماء المبنية", body: String.raw`المبنية لا تتغير حركتها: الضمائر، أسماء الإشارة، أسماء الموصول، أسماء الاستفهام.

> « هذا، ذلك، من، ما، هو » مبنية.`, checkpoint: { q: "« هذا »:", options: ["معرب", "مبني", "منصوب", "مجرور"], answer: 1, explain: "مبني." } },
      { title: "الأفعال", body: String.raw`**الماضي**: مبني (فتح/كسر/ضم).

**المضارع**: معرب (رفع/نصب/جزم).

**الأمر**: مجزوم.`, checkpoint: { q: "الفعل المضارع:", options: ["مبني", "معرب", "مجزوم دائماً", "منصوب دائماً"], answer: 1, explain: "معرب." } },
    ],
    extra: [
      { q: "الفاعل:", options: ["منصوب", "مرفوع", "مجرور", "مبني"], answer: 1, explain: "الفاعل مرفوع." },
      { q: "الحال:", options: ["منصوب", "مرفوع", "مجرور", "مبني"], answer: 0, explain: "الحال منصوب." },
    ],
    videos: [
      { title: { fr: "الإعراب", ar: "الإعراب", dar: "الإعراب" }, url: "https://www.youtube.com/results?search_query=اعراب+bac+arabe" },
      { title: { fr: "الحالات", ar: "الحالات", dar: "الحالات" }, url: "https://www.youtube.com/results?search_query=حالات+نحو+bac" },
      { title: { fr: "الأفعال", ar: "الأفعال", dar: "الأفعال" }, url: "https://www.youtube.com/results?search_query=افعال+bac+arabe" },
    ],
  },
  {
    slug: "en-reading-2bac",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Reading Comprehension", ar: "Reading Comprehension", dar: "Reading Comprehension" },
    summary: { fr: "Strategies and question types.", ar: "Strategies and question types.", dar: "Strategies and question types." },
    minutes: 5,
    module: "Reading",
    fiche: { fr: String.raw`- Skimming and scanning
- Question types
- Answering tips`, ar: String.raw`Strategies and question types.` },
    chunks: [
      { title: "Skimming and scanning", body: String.raw`**Skimming**: read quickly to get the gist (title, first/last sentences).

**Scanning**: look for specific info (dates, names, numbers).

> Match the strategy to the question.`, checkpoint: { q: "Scanning is for:", options: ["gist", "specific info", "opinion", "summary"], answer: 1, explain: "Specific info." } },
      { title: "Question types", body: String.raw`- True/False/Not Given.
- Multiple choice.
- Short answer.
- Matching headings.
- Summary completion.

> Watch for distractors (similar words, wrong scope).`, checkpoint: { q: "T/F/NG: 'Not Given' means:", options: ["false", "not in text", "true", "opinion"], answer: 1, explain: "Not in text." } },
      { title: "Answering tips", body: String.raw`- Underline keywords in the question.
- Find synonyms in the text.
- Answer in your own words (no copying).
- Check word limit.`, checkpoint: { q: "Best practice:", options: ["copy text", "use synonyms", "guess", "skip"], answer: 1, explain: "Use synonyms." } },
    ],
    extra: [{ q: "Skimming gives:", options: ["details", "gist", "numbers", "names"], answer: 1, explain: "Gist." }],
    videos: [
      { title: { fr: "Reading comprehension", ar: "Reading comprehension", dar: "Reading comprehension" }, url: "https://www.youtube.com/results?search_query=reading+comprehension+bac+english+maroc" },
      { title: { fr: "Skimming scanning", ar: "Skimming scanning", dar: "Skimming scanning" }, url: "https://www.youtube.com/results?search_query=skimming+scanning+bac" },
      { title: { fr: "Question types", ar: "Question types", dar: "Question types" }, url: "https://www.youtube.com/results?search_query=reading+question+types+bac+english" },
    ],
  },
];