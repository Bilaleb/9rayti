import type { Lesson } from "../types";

export const LESSONS_MORE: Lesson[] = [
  {
    slug: "histgeo-maghreb",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Le Maghreb contemporain", ar: "المغرب المعاصر", dar: "Le Maghreb contemporain" },
    summary: { fr: "États, sociétés et enjeux au Maghreb.", ar: "الدول والمجتمعات والرهانات في المغرب.", dar: "États, sociétés et enjeux au Maghreb." },
    minutes: 6,
    module: "Maroc (المغرب)",
    fiche: { fr: String.raw`États, sociétés et enjeux au Maghreb.`, ar: String.raw`- Formation des États
- Enjeux économiques` },
    chunks: [
      { title: "Formation des États", body: String.raw`Après les indépendances, les États maghrébins se construisent autour de nouveaux régimes politiques.\n\n- Maroc : monarchie constitutionnelle.\n- Algérie : république.\n- Tunisie : république.\n\nLes défis : développement, éducation, emploi.`, checkpoint: { q: "Le Maroc est : ", options: ["Une république", "Une monarchie constitutionnelle", "Un empire", "Une fédération"], answer: 1, explain: "Le Maroc est une monarchie constitutionnelle." } },
      { title: "Enjeux économiques", body: String.raw`Les économies maghrébines dépendent des ressources naturelles (pétrole, phosphates) et de l'agriculture.\n\nLa coopération régionale (UMA) reste limitée.\n\n**Défis** : chômage des jeunes, diversification.`, checkpoint: { q: "L'UMA désigne : ", options: ["Union du Maghreb arabe", "Union monétaire africaine", "Organisation des Nations unies", "Union européenne"], answer: 0, explain: "L'UMA est l'Union du Maghreb arabe." } },
    ],
    extra: [{ q: "La principale ressource du Maroc est : ", options: ["Le pétrole", "Les phosphates", "Le gaz", "Le charbon"], answer: 1, explain: "Le Maroc est riche en phosphates." }],
    videos: [
      { title: { fr: "Le Maghreb contemporain", ar: "المغرب المعاصر", dar: "Le Maghreb contemporain" }, url: "https://www.youtube.com/results?search_query=maghreb+contemporain+bac" },
      { title: { fr: "Économie maghrébine", ar: "الاقتصاد المغاربي", dar: "Économie maghrébine" }, url: "https://www.youtube.com/results?search_query=economie+maghreb+bac" },
    ],
  },
  {
    slug: "histgeo-monde",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Le monde depuis 1945", ar: "العالم منذ 1945", dar: "Le monde depuis 1945" },
    summary: { fr: "Guerre froide, décolonisation et mondialisation.", ar: "الحرب الباردة، التحرر والعالمية.", dar: "Guerre froide, décolonisation et mondialisation." },
    minutes: 6,
    module: "Histoire (التاريخ)",
    fiche: { fr: String.raw`Guerre froide, décolonisation et mondialisation.`, ar: String.raw`- La guerre froide
- La décolonisation` },
    chunks: [
      { title: "La guerre froide", body: String.raw`Opposition entre les États-Unis et l'URSS de 1947 à 1991.\n\n- Blocs militaires : OTAN vs Pacte de Varsovie.\n- Crises : Berlin, Cuba.\n- Course aux armements.`, checkpoint: { q: "La guerre froide oppose : ", options: ["France et Allemagne", "USA et URSS", "Chine et Japon", "UK et Italie"], answer: 1, explain: "USA contre URSS." } },
      { title: "La décolonisation", body: String.raw`Les empires coloniaux se démantèlent après 1945.\n\n- Inde (1947), Indonésie, Algérie (1962).\n- Bandung (1955) : solidarité afro-asiatique.\n- Nouveaux États à l'ONU.`, checkpoint: { q: "La conférence de Bandung a lieu en : ", options: ["1945", "1955", "1965", "1975"], answer: 1, explain: "Bandung, 1955." } },
    ],
    extra: [{ q: "La chute du mur de Berlin a lieu en : ", options: ["1985", "1989", "1991", "1995"], answer: 1, explain: "1989." }],
    videos: [
      { title: { fr: "Guerre froide", ar: "الحرب الباردة", dar: "Guerre froide" }, url: "https://www.youtube.com/results?search_query=guerre+froide+bac" },
      { title: { fr: "Décolonisation", ar: "التحرر", dar: "Décolonisation" }, url: "https://www.youtube.com/results?search_query=decolonisation+bac" },
    ],
  },
  {
    slug: "ar-nahw",
    subject: "ar",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "النحو والصرف", ar: "النحو والصرف", dar: "النحو والصرف" },
    summary: { fr: "الإعراب والتصريف.", ar: "الإعراب والتصريف.", dar: "الإعراب والتصريف." },
    minutes: 6,
    module: "النحو والصرف",
    fiche: { fr: String.raw`الإعراب والتصريف.`, ar: String.raw`- الإعراب
- التصريف` },
    chunks: [
      { title: "الإعراب", body: String.raw`الإعراب هو تغيير أواخر الكلمات حسب موقعها في الجملة.\n\n- الرفع: فاعل، مبتدأ.\n- النصب: مفعول به.\n- الجر: بعد حرف جر.\n\n**العلامات**: ضمة، فتحة، كسرة.`, checkpoint: { q: "علامة المفعول به هي:", options: ["الضمة", "الفتحة", "الكسرة", "السكون"], answer: 1, explain: "المفعول به منصوب، علامته الفتحة." } },
      { title: "التصريف", body: String.raw`التصريف هو تغيير بنية الكلمة (الجذر والوزن).\n\nمثال: ك-ت-ب → كاتب، مكتوب، كتاب.\n\n**الأوزان** تدل على المعنى (اسم فاعل، اسم مفعول).`, checkpoint: { q: "اسم الفاعل من 'درس' هو:", options: ["مدرس", "درس", "دارس", "مدرسون"], answer: 2, explain: "اسم الفاعل: دارس." } },
    ],
    extra: [
      { q: "المبتدأ معرب ب:", options: ["النصب", "الرفع", "الجر", "الجزم"], answer: 1, explain: "المبتدأ مرفوع." },
      { q: "الفعل الماضي:", options: ["مبني", "معرب", "منصوب", "مجرور"], answer: 0, explain: "الفعل الماضي مبني لا يتغير آخره بحسب الموقع." },
      { q: "حرف الجر «في» يفيد:", options: ["الظرفية", "الاستفهام", "النفي", "التوكيد"], answer: 0, explain: "«في» للظرفية: في البيت، في الصباح." },
    ],
    videos: [
      { title: { fr: "الإعراب", ar: "الإعراب", dar: "الإعراب" }, url: "https://www.youtube.com/results?search_query=إعراب+bac" },
      { title: { fr: "التصريف", ar: "التصريف", dar: "التصريف" }, url: "https://www.youtube.com/results?search_query=تصريف+bac" },
    ],
  },
  {
    slug: "en-grammar",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "English grammar essentials", ar: "أساسيات القواعد الإنجليزية", dar: "English grammar essentials" },
    summary: { fr: "Tenses, conditionals and reported speech.", ar: "الأزمنة، الشرط والكلام المنقول.", dar: "Tenses, conditionals and reported speech." },
    minutes: 6,
    module: "Grammar",
    fiche: { fr: String.raw`- Tenses
- Conditionals`, ar: String.raw`Tenses, conditionals and reported speech.` },
    chunks: [
      { title: "Tenses", body: String.raw`**Present simple** for habits and facts: *I study every day.*\n\n**Past simple** for finished events: *I studied yesterday.*\n\n**Present perfect** for experiences: *I have studied English for 3 years.*\n\n**Future** with *will* or *going to*.`, checkpoint: { q: "Which tense is used for a finished past action?", options: ["Present simple", "Past simple", "Present perfect", "Future"], answer: 1, explain: "Past simple is for completed past events." } },
      { title: "Conditionals", body: String.raw`- **Zero**: If + present, present (facts).\n- **First**: If + present, will + base (real future).\n- **Second**: If + past, would + base (unreal present).\n- **Third**: If + past perfect, would have + past participle (unreal past).`, checkpoint: { q: "'If I were rich, I would travel' is a:", options: ["First conditional", "Second conditional", "Third conditional", "Zero conditional"], answer: 1, explain: "Unreal present → second conditional." } },
    ],
    extra: [{ q: "Choose the correct sentence:", options: ["She don't like apples.", "She doesn't likes apples.", "She doesn't like apples.", "She not like apples."], answer: 2, explain: "Third person singular takes doesn't + base verb." }],
    videos: [
      { title: { fr: "English tenses", ar: "الأزمنة الإنجليزية", dar: "English tenses" }, url: "https://www.youtube.com/results?search_query=english+tenses+bac" },
      { title: { fr: "Conditionals", ar: "الشرط", dar: "Conditionals" }, url: "https://www.youtube.com/results?search_query=english+conditionals+bac" },
    ],
  },
  {
    slug: "fr-litterature",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "La littérature française", ar: "الأدب الفرنسي", dar: "La littérature française" },
    summary: { fr: "Mouvements et auteurs du programme.", ar: "الحركات والمؤلفون.", dar: "Mouvements et auteurs." },
    minutes: 6,
    module: "Littérature",
    fiche: { fr: String.raw`- Le classicisme
- Le romantisme`, ar: String.raw`- الكلاسيكية: XVIIe: النظام، العقل، القواعد. كورني، راسين، موليير.
- الرومانسية: XIXe: العاطفة، الطبيعة، الأنا. هوغو، لامارتين، ميسيه.` },
    chunks: [
      { title: "Le classicisme", body: String.raw`XVIIe siècle : ordre, raison, règles (bienséance, vraisemblance).\n\nAuteurs : Corneille, Racine, Molière.\n\n**Thèmes** : le devoir, la passion, le pouvoir.`, checkpoint: { q: "Le classicisme privilégie : ", options: ["L'émotion brute", "La raison et l'ordre", "La nature", "Le surnaturel"], answer: 1, explain: "Raison et ordre sont au cœur du classicisme." } },
      { title: "Le romantisme", body: String.raw`XIXe siècle : émotion, nature, moi.\n\nAuteurs : Hugo, Lamartine, Musset.\n\n**Thèmes** : la liberté, le sublime, la mélancolie.`, checkpoint: { q: "Le romantisme met en avant : ", options: ["La raison", "L'émotion et la nature", "La science", "La règle"], answer: 1, explain: "Émotion et nature." } },
    ],
    extra: [{ q: "Voltaire est un auteur du : ", options: ["XVIe", "XVIIe", "XVIIIe", "XIXe"], answer: 2, explain: "XVIIIe siècle (Lumières)." }],
    videos: [
      { title: { fr: "Classicisme", ar: "الكلاسيكية", dar: "Classicisme" }, url: "https://www.youtube.com/results?search_query=classicisme+bac+francais" },
      { title: { fr: "Romantisme", ar: "الرومانسية", dar: "Romantisme" }, url: "https://www.youtube.com/results?search_query=romantisme+bac+francais" },
    ],
  },
  {
    slug: "math-suites",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Suites numériques", ar: "المتتاليات العددية", dar: "Suites numériques" },
    summary: { fr: "Suites arithmétiques et géométriques.", ar: "المتتاليات الحسابية والهندسية.", dar: "Suites arithmétiques et géométriques." },
    minutes: 5,
    module: "Analyse",
    fiche: { fr: String.raw`- Suites arithmétiques
- Suites géométriques`, ar: String.raw`Suites arithmétiques et géométriques.` },
    chunks: [
      { title: "Suites arithmétiques", body: String.raw`Une suite arithmétique a une raison $r$ constante : $u_{n+1}=u_n+r$.\n\nTerme général : $u_n = u_0 + n r$.\n\nSomme : $S_n = \\frac{(n+1)(u_0+u_n)}{2}$.`, checkpoint: { q: "Si $u_0=2$ et $r=3$, alors $u_3=$", options: ["8", "11", "14", "5"], answer: 1, explain: "$u_3=2+3\\times3=11$." } },
      { title: "Suites géométriques", body: String.raw`Suite géométrique : $u_{n+1}=q u_n$.\n\nTerme général : $u_n = u_0 q^n$.\n\nSomme (si $q\\neq1$) : $S_n = u_0\\frac{1-q^{n+1}}{1-q}$.`, checkpoint: { q: "Si $u_0=1$ et $q=2$, alors $u_4=$", options: ["8", "16", "32", "4"], answer: 1, explain: "$u_4=1\\times2^4=16$." } },
    ],
    extra: [{ q: "Une suite géométrique de raison 1 est :", options: ["Constante", "Croissante", "Décroissante", "Divergente"], answer: 0, explain: "Raison 1 → tous les termes égaux." }],
    videos: [
      { title: { fr: "Suites arithmétiques", ar: "المتتاليات الحسابية", dar: "Suites arithmétiques" }, url: "https://www.youtube.com/results?search_query=suites+arithmetiques+bac" },
      { title: { fr: "Suites géométriques", ar: "المتتاليات الهندسية", dar: "Suites géométriques" }, url: "https://www.youtube.com/results?search_query=suites+geometriques+bac" },
    ],
  },
  {
    slug: "pc-electricite",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Circuits électriques", ar: "الدوائر الكهربائية", dar: "Circuits électriques" },
    summary: { fr: "RC, RL, RLC et lois de Kirchhoff.", ar: "RC, RL, RLC وقوانين كيرخوف.", dar: "RC, RL, RLC et lois de Kirchhoff." },
    minutes: 6,
    module: "Électricité",
    fiche: { fr: String.raw`- Lois de Kirchhoff
- Circuit RC`, ar: String.raw`RC, RL, RLC et lois de Kirchhoff.` },
    chunks: [
      { title: "Lois de Kirchhoff", body: String.raw`- **Nœud** : somme des intensités = 0.\n- **Maille** : somme des tensions = 0.\n\nCes lois permettent d'analyser tout circuit.`, checkpoint: { q: "La loi des nœuds exprime : ", options: ["Conservation de l'énergie", "Conservation de la charge", "Conservation de la masse", "Conservation du moment"], answer: 1, explain: "Conservation de la charge." } },
      { title: "Circuit RC", body: String.raw`Charge d'un condensateur : $q(t)=Q_{\\max}(1-e^{-t/\\tau})$ avec $\\tau=RC$.\n\nDécharge : $q(t)=Q_{\\max}e^{-t/\\tau}$.\n\n$\tau$ est la constante de temps.`, checkpoint: { q: "La constante de temps d'un circuit RC est : ", options: ["$R+C$", "$R/C$", "$RC$", "$1/RC$"], answer: 2, explain: "$\\tau = RC$." } },
    ],
    extra: [{ q: "Après une durée $\\tau$, la charge atteint environ : ", options: ["37 %", "63 %", "50 %", "100 %"], answer: 1, explain: "1-e^{-1}≈0.63." }],
    videos: [
      { title: { fr: "Lois de Kirchhoff", ar: "قوانين كيرخوف", dar: "Lois de Kirchhoff" }, url: "https://www.youtube.com/results?search_query=kirchhoff+bac" },
      { title: { fr: "Circuit RC", ar: "دائرة RC", dar: "Circuit RC" }, url: "https://www.youtube.com/results?search_query=circuit+RC+bac" },
    ],
  },
  {
    slug: "svt-immunologie",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Immunologie", ar: "علم المناعة", dar: "Immunologie" },
    summary: { fr: "Défenses de l'organisme et vaccination.", ar: "دفاعات организм والتطعيم.", dar: "Défenses de l'organisme et vaccination." },
    minutes: 6,
    module: "Physiologie",
    fiche: { fr: String.raw`- Immunité innée
- Immunité adaptative`, ar: String.raw`Défenses de l'organisme et vaccination.` },
    chunks: [
      { title: "Immunité innée", body: String.raw`Première ligne de défense : barrières physiques, phagocytose, inflammation.\n\nNon spécifique, rapide.`, checkpoint: { q: "L'immunité innée est : ", options: ["Spécifique", "Non spécifique", "Lente", "Mémoire"], answer: 1, explain: "Non spécifique." } },
      { title: "Immunité adaptative", body: String.raw`Lymphocytes B et T, anticorps, mémoire immunitaire.\n\nVaccination : stimulation de la mémoire.`, checkpoint: { q: "Les anticorps sont produits par : ", options: ["Les lymphocytes T", "Les lymphocytes B", "Les phagocytes", "Les plaquettes"], answer: 1, explain: "Lymphocytes B." } },
    ],
    extra: [{ q: "La vaccination repose sur : ", options: ["L'immunité innée", "La mémoire immunitaire", "La phagocytose", "L'inflammation"], answer: 1, explain: "Mémoire immunitaire." }],
    videos: [
      { title: { fr: "Immunité innée", ar: "المناعة الفطرية", dar: "Immunité innée" }, url: "https://www.youtube.com/results?search_query=immunite+innee+bac" },
      { title: { fr: "Vaccination", ar: "التطعيم", dar: "Vaccination" }, url: "https://www.youtube.com/results?search_query=vaccination+bac+svt" },
    ],
  },
];
