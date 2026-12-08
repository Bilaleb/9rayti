import type { Lesson } from "../types";

export const LESSONS_COVERAGE: Lesson[] = [
  {
    slug: "philo-connaissance-2bac",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "La connaissance", ar: "المعرفة", dar: "La connaissance" },
    summary: { fr: "Sens, raison, vérité.", ar: "الحس، العقل، الحقيقة.", dar: "Sens, raison, vérité." },
    minutes: 6,
    chunks: [
      { title: "Les sources de la connaissance", body: String.raw`**Empirisme** (Locke, Hume): tout vient de l'expérience sensible.

**Rationalisme** (Descartes, Leibniz): la raison est source de vérité.

**Kant**: synthèse — sensibilité + entendement.`, checkpoint: { q: "L'empirisme affirme:", options: ["la raison seule", "l'expérience", "l'intuition", "la foi"], answer: 1, explain: "Expérience sensible." } },
      { title: "La vérité", body: String.raw`Correspondance: une proposition est vraie si elle correspond à la réalité.

Cohérence: vraie si elle s'accorde avec un système.

Pragmatique: vraie si elle est utile.`, checkpoint: { q: "La vérité par correspondance:", options: ["utilité", "cohérence", "accord avec la réalité", "consensus"], answer: 2, explain: "Accord avec la réalité." } },
      { title: "Le doute", body: String.raw`Descartes: douter de tout pour trouver le certain (« Je pense, donc je suis »).

Le doute méthodique n'est pas le scepticisme, mais un outil.`, checkpoint: { q: "Le cogito est:", options: ["un doute", "une certitude", "une hypothèse", "une opinion"], answer: 1, explain: "Certitude fondamentale." } },
    ],
    extra: [{ q: "Kant synthétise:", options: ["empirisme et rationalisme", "foi et raison", "art et science", "corps et âme"], answer: 0, explain: "Sensibilité + entendement." }],
    videos: [
      { title: { fr: "La connaissance", ar: "المعرفة", dar: "La connaissance" }, url: "https://www.youtube.com/results?search_query=connaissance+bac+philo" },
      { title: { fr: "Vérité", ar: "الحقيقة", dar: "Vérité" }, url: "https://www.youtube.com/results?search_query=verite+bac+philo" },
      { title: { fr: "Doute cartésien", ar: "الشك笛卡尔", dar: "Doute cartésien" }, url: "https://www.youtube.com/results?search_query=doute+cartesien+bac" },
    ],
  },
  {
    slug: "philo-politique-2bac",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "La politique", ar: "السياسة", dar: "La politique" },
    summary: { fr: "État, justice, liberté.", ar: "الدولة، العدالة، الحرية.", dar: "État, justice, liberté." },
    minutes: 6,
    chunks: [
      { title: "L'État", body: String.raw`Hobbes: l'État protège de la guerre de tous contre tous (Léviathan).

Locke: l'État protège les droits naturels (vie, liberté, propriété).

Rousseau: le contrat social fonde la souveraineté populaire.`, checkpoint: { q: "Rousseau fonde l'État sur:", options: ["la force", "le contrat social", "la religion", "l'économie"], answer: 1, explain: "Contrat social." } },
      { title: "Justice", body: String.raw`Rawls: la justice comme équité — voile d'ignorance.

Aristote: justice distributive et corrective.

> La justice n'est pas l'égalité absolue, mais l'équité.`, checkpoint: { q: "Rawls propose:", options: ["l'utilitarisme", "la justice comme équité", "l'anarchie", "le totalitarisme"], answer: 1, explain: "Justice comme équité." } },
      { title: "Liberté et autorité", body: String.raw`Liberté positive (Berlin): se réaliser.

Liberté négative: absence d'obstacles.

Tension: liberté individuelle vs autorité de l'État.`, checkpoint: { q: "La liberté négative est:", options: ["se réaliser", "absence d'obstacles", "le pouvoir", "la loi"], answer: 1, explain: "Absence d'obstacles." } },
    ],
    extra: [{ q: "Hobbes justifie l'État par:", options: ["les droits naturels", "la protection contre le chaos", "la religion", "l'économie"], answer: 1, explain: "Protection contre le chaos." }],
    videos: [
      { title: { fr: "La politique", ar: "السياسة", dar: "La politique" }, url: "https://www.youtube.com/results?search_query=politique+bac+philo" },
      { title: { fr: "État et contrat social", ar: "الدولة والعقد", dar: "État et contrat social" }, url: "https://www.youtube.com/results?search_query=etat+contrat+social+bac" },
      { title: { fr: "Justice Rawls", ar: "العدالة رولز", dar: "Justice Rawls" }, url: "https://www.youtube.com/results?search_query=justice+rawls+bac" },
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
    summary: { fr: "Les cas grammaticaux.", ar: "الحالات النحوية.", dar: "Les cas grammaticaux." },
    minutes: 5,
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
    extra: [{ q: "الفاعل:", options: ["منصوب", "مرفوع", "مجرور", "مبني"], answer: 1, explain: "مرفوع." }],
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