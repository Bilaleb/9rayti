import type { Lesson, Profile, SubjectId, VaultCard } from "./types";
import { VAULT, lessonsFor } from "./content";

type Rule = { keys: string[]; card: string };

/**
 * Keyword rules that connect a lesson chapter to the best matching
 * "Résumés & Lois" card. The first matching rule wins.
 */
const RULES: Partial<Record<SubjectId, Rule[]>> = {
  math: [
    { keys: ["produit vectoriel"], card: "math-2bac-produit-vectoriel" },
    { keys: ["etude de fonction", "tableau de variation", "concavite"], card: "math-2bac-etude-fonctions" },
    { keys: ["derive", "derivation", "tangente"], card: "math-derivees" },
    { keys: ["limite", "asymptote"], card: "math-limites" },
    { keys: ["continuite", "tvi", "valeur intermediaire"], card: "math-continuite" },
    { keys: ["logarithme", "ln", "exponentielle", "exp"], card: "math-log-exp" },
    { keys: ["suite", "arithmetique", "geometrique"], card: "math-suites" },
    { keys: ["complexe"], card: "math-complexes" },
    { keys: ["trigonometrie", "sin", "cos"], card: "math-trigo" },
    { keys: ["probabilite", "proba", "variable aleatoire"], card: "math-proba" },
    { keys: ["integrale", "primitive", "integration"], card: "math-integrales" },
    { keys: ["differentielle"], card: "math-equa-diff" },
    { keys: ["espace", "plan", "sphere"], card: "math-geometrie-espace" },
    { keys: ["accroissement", "taf"], card: "math-2bac-taf" },
    { keys: ["arithmetique dans z", "divisibilite", "congruence"], card: "math-2bac-arithmetique" },
    { keys: ["structure algebrique", "groupe", "anneau", "corps"], card: "math-2bac-structures" },
    { keys: ["espace vectoriel", "dimension", "base"], card: "math-2bac-espaces-vectoriels" },
    { keys: ["statistique", "variance", "ecart-type"], card: "math-1bac-statistiques" },
    { keys: ["logique", "ensemble"], card: "math-1bac-logique" },
    { keys: ["barycentre"], card: "math-1bac-barycentre" },
    { keys: ["reciproque", "bijection"], card: "math-2bac-reciproques" },
    { keys: ["produit scalaire", "al-kashi"], card: "math-1bac-produit-scalaire" },
    { keys: ["fonction", "parite", "monotonie"], card: "math-1bac-fonctions" },
  ],
  pc: [
    { keys: ["onde lumineuse", "lumiere", "snell", "refraction"], card: "pc-ondes-lumineuses" },
    { keys: ["radioactivite", "nucleaire", "desintegration"], card: "pc-radio" },
    { keys: ["dipole rc", "condensateur", "charge", "decharge"], card: "pc-rc" },
    { keys: ["dipole rl", "rlc", "bobine", "resonance"], card: "pc-rl-rlc" },
    { keys: ["mecanique", "newton", "chute libre", "travail", "energie"], card: "pc-mecanique" },
    { keys: ["chimie", "acide", "base", "dosage", "ph", "titrage"], card: "pc-chimie" },
    { keys: ["cinetique", "vitesse de reaction", "catalyseur"], card: "pc-cinetique" },
    { keys: ["onde", "diffraction", "frequence", "longueur d'onde"], card: "pc-ondes" },
    { keys: ["equilibre chimique", "avancement", "quotient"], card: "pc-equilibre-chimique" },
    { keys: ["mouvement plan", "projectile", "rotation"], card: "pc-mouvements-plans" },
    { keys: ["evolution spontanee", "pile", "oxydoreduction"], card: "pc-evolution-spontanee" },
    { keys: ["pile", "electrode", "force electromotrice"], card: "pc-piles" },
    { keys: ["satellite", "kepler", "gravitation"], card: "pc-satellites" },
    { keys: ["oscillateur", "ressort", "pendule"], card: "pc-oscillateurs" },
    { keys: ["esterification", "ester", "saponification"], card: "pc-esterification" },
    { keys: ["induction", "faraday", "lenz"], card: "pc-2bac-induction" },
    { keys: ["dualite", "onde-corpuscule", "photon"], card: "pc-2bac-dualite" },
    { keys: ["laplace", "transformee"], card: "pc-2bac-laplace" },
    { keys: ["champ", "electrique", "magnetique"], card: "pc-1bac-champs" },
    { keys: ["optique", "lentille", "image"], card: "pc-1bac-optique" },
    { keys: ["conductimetrie", "conductance"], card: "pc-1bac-suivi-conductimetrie" },
    { keys: ["redox", "oxydant", "reducteur"], card: "pc-1bac-redox-dosage" },
    { keys: ["chimie organique", "alcane", "alcene"], card: "pc-1bac-chimie-organique" },
    { keys: ["circuit", "intensite", "tension"], card: "pc-1bac-circuits" },
    { keys: ["chaleur", "calorimetrie", "transfert thermique"], card: "pc-1bac-chaleur" },
    { keys: ["premier principe", "thermodynamique"], card: "pc-1bac-sm-premier-principe" },
  ],
  svt: [
    { keys: ["genetique humaine", "heredite", "arbre genealogique"], card: "svt-2bac-genetique-humaine" },
    { keys: ["genetique", "adn", "gene", "chromosome", "mutation"], card: "svt-genetique" },
    { keys: ["immunopathologie", "allergie", "vih", "sida"], card: "svt-2bac-immunopathologie" },
    { keys: ["vaccination", "vaccin"], card: "svt-2bac-vaccination" },
    { keys: ["immunite", "anticorps", "lymphocyte"], card: "svt-immuno" },
    { keys: ["neuro", "neurone", "reflexe", "synapse"], card: "svt-neuro" },
    { keys: ["geologie", "roche", "tectonique", "seisme"], card: "svt-geologie" },
    { keys: ["metabolisme", "respiration", "photosynthese"], card: "svt-2bac-metabolisme" },
    { keys: ["population", "ecosysteme", "biocenose"], card: "svt-2bac-populations" },
    { keys: ["genie genetique", "transgenese", "clonage"], card: "svt-2bac-genie" },
    { keys: ["ecologie", "biodiversite", "milieu"], card: "svt-1bac-ecologie" },
    { keys: ["hormone", "regulation", "glycemie"], card: "svt-1bac-hormones" },
    { keys: ["production", "reproduction", "fecondation"], card: "svt-1bac-production" },
    { keys: ["meiose", "gamete", "brassage"], card: "svt-1bac-meiose" },
    { keys: ["cycle de developpement", "developpement", "embryon"], card: "svt-1bac-cycle-developpement" },
  ],
  eco: [
    { keys: ["offre", "demande", "prix d'equilibre"], card: "eco-offre-demande" },
    { keys: ["pib", "produit interieur brut", "croissance"], card: "eco-pib" },
    { keys: ["marche", "concurrence", "monopole"], card: "eco-marche" },
    { keys: ["production", "facteur de production", "productivite"], card: "eco-production" },
    { keys: ["monnaie", "banque", "credit"], card: "eco-monnaie" },
    { keys: ["chomage", "inflation", "prix"], card: "eco-chomage-inflation" },
    { keys: ["politique budgetaire", "budget", "impot"], card: "eco-2bac-politique-budgetaire" },
    { keys: ["politique monetaire", "taux directeur"], card: "eco-2bac-politique-monetaire" },
    { keys: ["mondialisation", "globalisation"], card: "eco-2bac-mondialisation" },
    { keys: ["echange", "commerce international", "exportation"], card: "eco-2bac-echanges" },
    { keys: ["developpement", "developpement durable"], card: "eco-2bac-developpement" },
    { keys: ["ouverture", "balance commerciale"], card: "eco-2bac-ouverture" },
    { keys: ["circuit economique", "agent economique"], card: "eco-2bac-circuit" },
    { keys: ["consommation", "menage"], card: "eco-1bac-consommation" },
    { keys: ["epargne", "investissement"], card: "eco-1bac-epargne-investissement" },
    { keys: ["repartition", "revenu"], card: "eco-1bac-repartition" },
    { keys: ["activite economique", "secteur"], card: "eco-1bac-activite" },
    { keys: ["fondement", "besoin", "bien"], card: "eco-1bac-fondements" },
    { keys: ["statistique", "indice"], card: "eco-2bac-statistiques" },
  ],
  gestion: [
    { keys: ["bilan", "actif", "passif"], card: "gestion-bilan" },
    { keys: ["resultat", "charge", "produit"], card: "gestion-resultat" },
    { keys: ["amortissement", "immobilisation"], card: "gestion-amortissement" },
    { keys: ["tresorerie", "flux de tresorerie"], card: "gestion-tresorerie" },
    { keys: ["seuil de rentabilite", "point mort"], card: "gestion-seuil" },
    { keys: ["stock", "approvisionnement"], card: "gestion-regul-stocks" },
    { keys: ["provision", "depreciation"], card: "gestion-provisions" },
    { keys: ["analyse financiere", "ratio", "rentabilite"], card: "gestion-analyse-bilan" },
    { keys: ["comptabilite analytique", "cout"], card: "gestion-comptabilite-analytique" },
    { keys: ["choix d'investissement", "van", "tri"], card: "gestion-choix-investissement" },
    { keys: ["marketing", "marche", "client"], card: "gestion-marketing" },
    { keys: ["strategie", "entreprise"], card: "gestion-strategie" },
    { keys: ["facture", "tva"], card: "gestion-1bac-facture" },
    { keys: ["livre", "journal", "grand livre"], card: "gestion-1bac-livres" },
    { keys: ["achat", "vente"], card: "gestion-1bac-achats" },
    { keys: ["inventaire", "stock"], card: "gestion-1bac-inventaire" },
    { keys: ["organisation", "management"], card: "gestion-2bac-organisation" },
    { keys: ["droit", "contrat", "obligation"], card: "gestion-2bac-droit" },
  ],
  fr: [
    { keys: ["figure", "stylistique", "metaphore"], card: "fr-figures" },
    { keys: ["connecteur", "logique"], card: "fr-connecteurs" },
    { keys: ["argumentation", "these"], card: "fr-argumentation" },
    { keys: ["commentaire", "methode"], card: "fr-commentaire" },
    { keys: ["dissertation", "plan"], card: "fr-dissertation" },
    { keys: ["resume", "synthese"], card: "fr-resume" },
    { keys: ["boite a merveilles", "boite"], card: "fr-oeuvre-boite-merveilles" },
    { keys: ["antigone"], card: "fr-oeuvre-antigone" },
    { keys: ["dernier jour", "dernier jour d'un condamne"], card: "fr-oeuvre-dernier-jour" },
    { keys: ["traduction", "translation"], card: "fr-traduction" },
    { keys: ["comprehension", "texte"], card: "fr-regional-comprehension" },
    { keys: ["production ecrite", "redaction"], card: "fr-regional-production" },
    { keys: ["langue", "grammaire", "conjugaison"], card: "fr-regional-langue" },
  ],
  philo: [
    { keys: ["citation", "auteur"], card: "philo-citations" },
    { keys: ["notion", "concept"], card: "philo-notions" },
    { keys: ["personne", "identite"], card: "philo-personne" },
    { keys: ["liberte", "determinisme"], card: "philo-liberte" },
    { keys: ["verite", "connaissance"], card: "philo-verite" },
    { keys: ["science", "epistemologie"], card: "philo-science" },
    { keys: ["morale", "ethique", "devoir"], card: "philo-morale" },
    { keys: ["art", "beaute"], card: "philo-art" },
    { keys: ["societe", "etat", "justice"], card: "philo-societe" },
    { keys: ["methode", "dissertation", "commentaire"], card: "philo-methode" },
    { keys: ["الوضع البشري", "الشخص", "الغير"], card: "philo-wad3-bashari" },
    { keys: ["السعادة", "الرغبة"], card: "philo-sa3ada" },
    { keys: ["التاريخ", "المعرفة التاريخية"], card: "philo-tarikh" },
    { keys: ["الدولة", "العدالة", "الحق"], card: "philo-dawla-adl" },
  ],
  ar: [
    { keys: ["بلاغة", "تشبيه", "استعارة", "balagha"], card: "ar-balagha" },
    { keys: ["عروض", "عروض", "3aroud"], card: "ar-3aroud" },
    { keys: ["نحو", "إعراب", "nahw"], card: "ar-nahw" },
    { keys: ["صرف", "تحويل", "sarf"], card: "ar-sarf" },
    { keys: ["أدب", "شعر", "نثر", "adab"], card: "ar-adab" },
    { keys: ["نص", "قراءة", "nass"], card: "ar-nass" },
    { keys: ["تعبير", "إنشاء", "ta3bir"], card: "ar-ta3bir" },
    { keys: ["صورة شعرية", "الصورة الشعرية"], card: "ar-2bac-soura-shi3riya" },
    { keys: ["وقفة", "التعليق"], card: "ar-2bac-waqfa" },
    { keys: ["رمز", "الرمز"], card: "ar-2bac-ramz" },
    { keys: ["خطاطة", "تلخيص"], card: "ar-2bac-khatata" },
    { keys: ["أفعال", "الأفعال"], card: "ar-2bac-af3al" },
    { keys: ["اتساق", "انسجام"], card: "ar-2bac-ittisaq" },
    { keys: ["حجاج", "الحجاج"], card: "ar-2bac-hijaj" },
    { keys: ["تكرار", "التكرار"], card: "ar-2bac-takrar" },
  ],
  histgeo: [
    { keys: ["guerre froide", "bloc", "urss"], card: "histgeo-guerre-froide" },
    { keys: ["mondialisation", "globalisation"], card: "histgeo-mondialisation" },
    { keys: ["decolonisation", "independance"], card: "histgeo-decolonisation" },
    { keys: ["maghreb", "maroc", "tunisie", "algerie"], card: "histgeo-maghreb" },
    { keys: ["geographie du maroc", "geo maroc", "maroc"], card: "histgeo-geo-maroc" },
    { keys: ["europe 19", "europe du 19"], card: "histgeo-1bac-europe19" },
    { keys: ["imperialisme", "colonisation"], card: "histgeo-1bac-imperialisme" },
    { keys: ["ottoman", "empire ottoman"], card: "histgeo-1bac-ottoman" },
    { keys: ["ressources", "eau", "agriculture"], card: "histgeo-1bac-geo-ressources" },
    { keys: ["defis", "environnement"], card: "histgeo-1bac-geo-defis" },
    { keys: ["amenagement", "territoire"], card: "histgeo-1bac-amenagement" },
    { keys: ["1929", "crise de 1929"], card: "histgeo-1bac-europe-1929" },
    { keys: ["guerre mondiale", "seconde guerre"], card: "histgeo-1bac-guerre-mondiale-2" },
    { keys: ["himaya", "protectorat", "الحماية"], card: "histgeo-1bac-himaya" },
    { keys: ["istiqlal", "استقلال"], card: "histgeo-1bac-istiqlal" },
    { keys: ["entre-deux-guerres", "entre deux guerres"], card: "histgeo-2bac-entre-deux-guerres" },
    { keys: ["palestine", "mashriq", "الشرق"], card: "histgeo-2bac-palestine" },
    { keys: ["tanger", "international"], card: "histgeo-2bac-tanger" },
    { keys: ["nouvel ordre", "ordre mondial"], card: "histgeo-2bac-nouvel-ordre" },
    { keys: ["revolution scientifique", "science"], card: "histgeo-2bac-revolution-scientifique" },
    { keys: ["independance du maroc", "استقلال المغرب"], card: "histgeo-2bac-independance-maroc" },
    { keys: ["geo monde", "geographie mondiale"], card: "histgeo-2bac-geo-monde" },
    { keys: ["europe", "union europeenne"], card: "histgeo-2bac-geo-europe" },
    { keys: ["amerique du nord", "etats-unis"], card: "histgeo-2bac-geo-amerique-nord" },
    { keys: ["asie", "chine", "japon"], card: "histgeo-2bac-geo-asie" },
    { keys: ["omc", "organisation mondiale du commerce"], card: "histgeo-2bac-geo-omc" },
    { keys: ["puissance", "puissances"], card: "histgeo-2bac-geo-puissances" },
    { keys: ["pays emergents", "emergents"], card: "histgeo-2bac-geo-emergents" },
  ],
  islamique: [
    { keys: ["يس", "yasin"], card: "islamique-yasin" },
    { keys: ["يوسف", "youcef"], card: "islamique-youcef" },
    { keys: ["مقاصد", "الضروريات", "maqasid"], card: "islamique-maqasid" },
    { keys: ["اجتهاد", "ijtihad"], card: "islamique-ijtihad" },
    { keys: ["عقيدة", "التوحيد", "aqida"], card: "islamique-aqida" },
    { keys: ["أخلاق", "akhlaq"], card: "islamique-akhlaq" },
    { keys: ["اقتداء", "iqtida"], card: "islamique-iqtida" },
    { keys: ["استجابة", "istijaba"], card: "islamique-istijaba" },
    { keys: ["حكمة", "hikma"], card: "islamique-hikma" },
  ],
  en: [
    { keys: ["passive voice", "passive"], card: "en-passive" },
    { keys: ["writing", "essay"], card: "en-writing" },
    { keys: ["tense", "present perfect", "past simple"], card: "en-tenses" },
    { keys: ["conditional", "if clause"], card: "en-conditionals" },
    { keys: ["reported speech", "indirect speech"], card: "en-1bac-reported-speech" },
    { keys: ["past habits", "used to"], card: "en-1bac-past-habits" },
    { keys: ["reading", "comprehension"], card: "en-1bac-reading" },
    { keys: ["listening"], card: "en-1bac-listening" },
    { keys: ["education"], card: "en-unit1-education" },
    { keys: ["youth"], card: "en-unit2-youth" },
    { keys: ["culture"], card: "en-unit3-culture" },
    { keys: ["humour"], card: "en-unit4-humour" },
    { keys: ["science", "technology"], card: "en-unit5-science" },
    { keys: ["sustainability", "environment"], card: "en-unit6-sustainability" },
    { keys: ["women", "gender"], card: "en-unit7-women" },
    { keys: ["brain drain"], card: "en-unit8-brain-drain" },
    { keys: ["organization", "organisations"], card: "en-unit9-organizations" },
    { keys: ["citizenship"], card: "en-unit10-citizenship" },
  ],
  si: [
    { keys: ["analyse", "pieuvre", "bete a cornes"], card: "si-analyse" },
    { keys: ["automatique", "pid", "asservissement"], card: "si-automatique" },
    { keys: ["mecanique", "engrenage", "transmission"], card: "si-mecanique" },
    { keys: ["electronique", "capteur", "actionneur"], card: "si-electronique" },
    { keys: ["informatique", "algorithme", "programmation"], card: "si-info" },
    { keys: ["chaine d'energie", "energie"], card: "si-chaine-energie" },
    { keys: ["chaine d'information", "information"], card: "si-chaine-information" },
    { keys: ["capteur"], card: "si-1bac-capteurs" },
    { keys: ["actionneur"], card: "si-1bac-actionneurs" },
    { keys: ["liaison"], card: "si-1bac-liaisons" },
    { keys: ["schema", "schemas"], card: "si-1bac-schemas" },
    { keys: ["logique", "logigramme"], card: "si-1bac-logique" },
    { keys: ["dessin technique", "plan"], card: "si-dessin-technique" },
  ],
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function lessonText(lesson: Lesson): string {
  return normalize(
    [
      lesson.title.fr,
      lesson.title.ar,
      lesson.summary.fr,
      lesson.summary.ar,
      lesson.module ?? "",
    ].join(" ")
  );
}

function cardFitsLesson(card: VaultCard, lesson: Lesson): boolean {
  if (!card.levels) return true;
  return card.levels.some((level) => lesson.levels.includes(level));
}

export function vaultCardsForLesson(lesson: Lesson): VaultCard[] {
  const rules = RULES[lesson.subject] ?? [];
  const text = lessonText(lesson);
  const ids = rules
    .filter((rule) => rule.keys.some((key) => text.includes(normalize(key))))
    .map((rule) => rule.card);

  const found: VaultCard[] = [];
  for (const id of ids) {
    const card = VAULT.find((c) => c.id === id);
    if (card && !found.some((f) => f.id === card.id)) found.push(card);
  }

  if (found.length > 0) return found.slice(0, 2);

  const fallback =
    VAULT.find(
      (c) => c.topic === lesson.subject && cardFitsLesson(c, lesson)
    ) ?? VAULT.find((c) => c.topic === lesson.subject);
  return fallback ? [fallback] : [];
}

export function lessonForVault(
  card: VaultCard,
  profile: Profile | null
): Lesson | undefined {
  const candidates = lessonsFor(profile).filter((l) => l.subject === card.topic);
  // Prefer the chapter whose first card is this one, so a trigo card opens
  // the trigo lesson even if another chapter also mentions sin/cos.
  const exact = candidates.find(
    (l) => vaultCardsForLesson(l)[0]?.id === card.id
  );
  if (exact) return exact;
  const match = candidates.find((l) =>
    vaultCardsForLesson(l).some((c) => c.id === card.id)
  );
  return match ?? candidates[0];
}

export function lessonForSubject(
  subject: SubjectId,
  profile: Profile | null
): Lesson | undefined {
  return lessonsFor(profile).find((l) => l.subject === subject);
}

export function findLessonByText(
  subject: SubjectId,
  text: string,
  profile: Profile | null
): Lesson | undefined {
  const candidates = lessonsFor(profile).filter((l) => l.subject === subject);
  if (candidates.length === 0) return undefined;
  const target = normalize(text);
  const rules = RULES[subject] ?? [];

  for (const lesson of candidates) {
    if (target.includes(normalize(lesson.title.fr))) return lesson;
    const matched = rules.some(
      (rule) =>
        rule.keys.some((key) => target.includes(normalize(key))) &&
        vaultCardsForLesson(lesson).some((c) => c.id === rule.card)
    );
    if (matched) return lesson;
  }
  return candidates[0];
}

export function lessonQuizHref(slug: string): string {
  return `/lessons/${encodeURIComponent(slug)}?quiz=1`;
}

export function vaultHref(id: string): string {
  return `/vault?card=${encodeURIComponent(id)}`;
}

export function flashcardsHref(lessonSlug?: string): string {
  return lessonSlug
    ? `/flashcards?lesson=${encodeURIComponent(lessonSlug)}`
    : "/flashcards";
}

export function chatHref(args: {
  subject?: SubjectId;
  lessonSlug?: string;
  lessonTitle?: string;
  context?: string;
  question?: string;
  autoSend?: boolean;
}): string {
  const params = new URLSearchParams();
  if (args.subject) params.set("subject", args.subject);
  if (args.lessonSlug) params.set("lesson", args.lessonSlug);
  if (args.lessonTitle) params.set("title", args.lessonTitle);
  if (args.context) params.set("context", args.context.slice(0, 1200));
  if (args.question) params.set("q", args.question.slice(0, 600));
  if (args.autoSend) params.set("auto", "1");
  const qs = params.toString();
  return qs ? `/chat?${qs}` : "/chat";
}
