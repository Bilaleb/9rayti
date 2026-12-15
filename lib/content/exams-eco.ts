import type { MockExam } from "../types";

// SE & SGC — épreuves nationales 2022-2024 en français uniquement.
// Économie Générale (SE), Comptabilité (SGC) et EOAE, corrigés en français.
const ECO_TRACKS = ["eco"] as MockExam["tracks"];

export const ECO_NATIONAL_EXAMS: MockExam[] = [
  {
    id: "eco-generale-national-2022",
    subject: "eco",
    levels: ["2bac"],
    tracks: ECO_TRACKS,
    title: { fr: "Économie Générale · National 2022 (SE/SGC)", ar: "الاقتصاد العام · الوطني 2022", dar: "Éco Générale · National 2022" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 6. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Comptabilité nationale.** Une économie produit pour $900$ (consommations intermédiaires $400$). Les revenus nets de facteurs versés à l'étranger sont $30$. La population est de $10$ millions.

1. Calculer la valeur ajoutée totale puis le PIB (hors impôts nets sur produits).
2. Calculer le PNB et le PIB par habitant.`,
        solution: String.raw`**Barème :** VA et PIB 4 pts · PNB et PIB/hab 3 pts.

1. $VA=900-400=500$ ; $\text{PIB}=500$ (hors impôts nets ajoutés aux produits).
2. $\text{PNB}=\text{PIB}-30=470$. PIB/habitant $=500/10=50$ (en unités monétaires par habitant).

> PIB (territoire) → PNB (ressortissants) : déduire les revenus versés à l'étranger.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — Marché.** Demande : $Q_d=100-2P$ ; offre : $Q_o=20+2P$.

1. Déterminer le prix et la quantité d'équilibre.
2. Si le prix est fixé à $10$, y a-t-il pénurie ou excédent ? De combien ?`,
        solution: String.raw`**Barème :** équilibre 4 pts · prix plafond 3 pts.

1. $100-2P=20+2P\Rightarrow P=20$, $Q=60$.
2. À $P=10$ : $Q_d=80$, $Q_o=40$ ⇒ pénurie de $40$ (demande excédentaire).

> $P<P^*$ ⇒ pénurie ; $P>P^*$ ⇒ excédent.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — Monnaie.** Expliquer comment une hausse du taux directeur de Bank Al-Maghrib freine l'inflation, en trois étapes.`,
        solution: String.raw`**Barème :** mécanisme en 3 étapes 6 pts (2 par étape).

1. Taux directeur ↑ ⇒ refinancement bancaire plus cher ⇒ taux d'intérêt des crédits ↑.
2. Crédit plus cher ⇒ consommation et investissement des agents ↓, donc demande globale ↓.
3. Demande ↓ face à offre inchangée ⇒ pressions inflationnistes ↓, retour progressif vers la stabilité des prix.

> Politique monétaire restrictive : chérir l'argent pour refroidir la demande.`,
      },
    ],
  },
  {
    id: "eco-generale-national-2023",
    subject: "eco",
    levels: ["2bac"],
    tracks: ECO_TRACKS,
    title: { fr: "Économie Générale · National 2023 (SE/SGC)", ar: "الاقتصاد العام · الوطني 2023", dar: "Éco Générale · National 2023" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 6. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Budget.** Recettes fiscales $300$, autres recettes $20$, dépenses de fonctionnement $260$, dépenses d'investissement $90$ (milliards).

1. Calculer le solde budgétaire.
2. Le gouvernement veut relancer l'activité : deux mesures budgétaires possibles ?`,
        solution: String.raw`**Barème :** solde 3 pts · relance 4 pts.

1. Recettes $=320$ ; dépenses $=350$ ; solde $=-30$ (déficit de $30$ milliards).
2. Baisser les impôts (revenu disponible ↑) ou augmenter les dépenses publiques (demande publique ↑) : politique budgétaire expansionniste.

> Déficit en récession ≠ imprudence : c'est la relance keynésienne.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — Commerce extérieur.** Exportations $180$, importations $240$.

1. Calculer le taux de couverture et le solde commercial.
2. Citer deux causes possibles du déficit et un moyen d'y répondre hors protectionnisme.`,
        solution: String.raw`**Barème :** calculs 4 pts · analyse 3 pts.

1. Taux de couverture $=180/240=75\%$ ; solde $=-60$ (déficit).
2. Causes : importations d'énergie/équipements, perte de compétitivité-prix. Réponse : monter en compétitivité hors prix (qualité, innovation), diversifier les exportations.

> Un déficit d'équipement peut préparer les exportations futures.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — Élasticité.** Le prix d'un bien passe de $10$ à $11$ (+10 %), la quantité demandée chute de $15\%$.

Calculer l'élasticité-prix et qualifier la demande.`,
        solution: String.raw`**Barème :** calcul 3 pts · qualification 3 pts.

$E_p=\dfrac{-15\%}{+10\%}=-1{,}5$ : demande **élastique** ($|E_p|>1$), bien substituable. Une hausse de prix réduit la recette totale.

> $|E|>1$ élastique, $|E|<1$ inélastique.`,
      },
    ],
  },
  {
    id: "eco-generale-national-2024",
    subject: "eco",
    levels: ["2bac"],
    tracks: ECO_TRACKS,
    title: { fr: "Économie Générale · National 2024 (SE/SGC)", ar: "الاقتصاد العام · الوطني 2024", dar: "Éco Générale · National 2024" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 6. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Politique monétaire.** La banque centrale relève son taux directeur alors que l'inflation atteint $6\%$.

Expliquer l'effet attendu sur le crédit, la demande et les prix.`,
        solution: String.raw`**Barème :** crédit 2 pts · demande 2 pts · prix 3 pts.

Crédit plus cher et plus rare → dépenses des ménages/entreprises ralenties → demande globale en baisse → tensions sur les prix desserrées → inflation redescend vers la cible de stabilité.

> Chaîne de transmission de la politique monétaire restrictive.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — Comptabilité nationale.** PIB nominal $1\,200$ → $1\,260$ (+5 %) ; indice des prix +8 %.

Calculer la croissance du PIB en volume et interpréter.`,
        solution: String.raw`**Barème :** calcul 4 pts · interprétation 3 pts.

Croissance en volume $\approx 5\%-8\%=-3\%$ (exactement $1{,}05/1{,}08-1\approx-2{,}8\%$) : le PIB **réel recule** malgré la hausse nominale, entièrement absorbée par l'inflation.

> Toujours déflater le nominal pour juger des quantités.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — Marché.** Citer et définir deux défaillances du marché que l'État corrige, avec l'instrument utilisé pour chacune.`,
        solution: String.raw`**Barème :** 3 pts par défaillance.

1. Externalité négative (pollution) : taxe pigouvienne / norme, pour internaliser le coût dans le prix.
2. Bien public (défense, justice) : production/financement public, car le marché sous-produit (passager clandestin).

> L'État corrige sans forcément produire : taxes, subventions, règles.`,
      },
    ],
  },
  {
    id: "compta-national-2022",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ECO_TRACKS,
    title: { fr: "Comptabilité · National 2022 (SGC)", ar: "المحاسبة · الوطني 2022", dar: "Compta · National 2022" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 6. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Amortissement.** Machine : VO $=150\,000\ \text{DH}$, durée $5$ ans, valeur résiduelle $10\,000\ \text{DH}$, mode linéaire.

1. Calculer l'annuité constante.
2. VNA après 3 ans ?`,
        solution: String.raw`**Barème :** annuité 4 pts · VNA 3 pts.

1. Annuité $=\dfrac{150\,000-10\,000}{5}=28\,000\ \text{DH}$.
2. Amortissements cumulés $=3\times28\,000=84\,000$ ; VNA $=150\,000-84\,000=66\,000\ \text{DH}$.

> Linéaire : annuité = (VO − résiduelle)/durée.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — Régularisations.** Au 31/12 : (a) assurance payée d'avance pour 3 mois de l'an prochain $6\,000$ ; (b) électricité de décembre $2\,500$ non facturée ; (c) loyer reçu d'avance pour janvier $4\,000$.

Pour chaque cas : nature de la régularisation et compte/ rubrique concernée.`,
        solution: String.raw`**Barème :** 2 pts par cas + principe 1 pt.

(a) Charge constatée d'avance (actif) : sortir $6\,000$ des charges de l'exercice. (b) Charge à payer (passif 4491) : constater $2\,500$ de charges. (c) Produit constaté d'avance (passif) : reporter $4\,000$ hors produits de l'exercice. Principe d'indépendance des exercices.

> Régulariser = rattacher chaque charge/produit au bon exercice.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — Analyse financière.** Résultat net $120\,000$, capitaux propres $600\,000$, actif circulant $500\,000$, passif circulant $400\,000$.

Calculer le ROE et la liquidité générale, puis interpréter en une phrase chacun.`,
        solution: String.raw`**Barème :** calculs 4 pts · interprétations 2 pts.

ROE $=120\,000/600\,000=20\%$ : rentabilité des capitaux propres satisfaisante. Liquidité générale $=500\,000/400\,000=1{,}25>1$ : l'actif circulant couvre le court terme avec marge.

> ROE élevé + liquidité > 1 : image financière saine.`,
      },
    ],
  },
  {
    id: "compta-national-2023",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ECO_TRACKS,
    title: { fr: "Comptabilité · National 2023 (SGC)", ar: "المحاسبة · الوطني 2023", dar: "Compta · National 2023" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 6. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Amortissement dégressif.** VO $=200\,000$, durée $5$ ans, coefficient dégressif $1{,}5$, mise en service au début de l'exercice 1.

Calculer les annuités des exercices 1 et 2 (taux appliqué à la VNA de début d'année).`,
        solution: String.raw`**Barème :** taux 2 pts · annuité 1 : 2 pts · annuité 2 : 3 pts.

Taux linéaire $=1/5=20\%$ ; taux dégressif $=20\%\times1{,}5=30\%$. Année 1 : $200\,000\times30\%=60\,000$. VNA début année 2 $=140\,000$ ; annuité 2 $=140\,000\times30\%=42\,000$.

> Dégressif : taux constant, base = VNA décroissante.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — Provisions.** L'entreprise fait face à un litige prud'homal : probabilité de perte estimée à $60\,000\ \text{DH}$.

Faut-il comptabiliser une provision ? Justifier par les conditions (probable, chiffrable).`,
        solution: String.raw`**Barème :** décision 3 pts · justification 4 pts.

Oui : risque **probable** (instance engagée) et **chiffrable** ($60\,000$ estimés) ⇒ dotation aux provisions de $60\,000$ (charge). Si le litige est perdu, la provision se solde par le paiement ; s'il est gagné, reprise.

> Provision : probable + chiffrable ; sinon information, pas provision.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — Régularisation.** Expliquer la différence entre charge constatée d'avance et charge à payer, avec un exemple pour chacune.`,
        solution: String.raw`**Barème :** CCA 3 pts · CAP 3 pts.

CCA : charge **payée** (enregistrée) mais qui concerne l'exercice suivant — on la neutralise à la clôture (ex. prime d'assurance payée en décembre pour l'an prochain). CAP : charge **de l'exercice** non encore facturée/payée — on la constate (ex. électricité de décembre facturée en janvier).

> CCA : payée, pas due. CAP : due, pas payée.`,
      },
    ],
  },
  {
    id: "compta-national-2024",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ECO_TRACKS,
    title: { fr: "Comptabilité · National 2024 (SGC)", ar: "المحاسبة · الوطني 2024", dar: "Compta · National 2024" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 6. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Amortissement linéaire.** Matériel VO $=90\,000$, durée $3$ ans, résidu $0$, acquis le 1er avril (prorata première année à compter les mois d'utilisation : 9 mois).

Calculer l'annuité complète et la dotation de la première année.`,
        solution: String.raw`**Barème :** annuité 3 pts · prorata 4 pts.

Annuité complète $=90\,000/3=30\,000$. Première année (avril→décembre = 9/12) : $30\,000\times9/12=22\,500\ \text{DH}$.

> Acquisition en cours d'exercice : prorata temporis dès la 1re année.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — Analyse financière.** Dettes totales $450\,000$, capitaux propres $300\,000$, actif circulant $600\,000$, passif circulant $500\,000$.

Calculer le ratio d'endettement et la liquidité générale ; interpréter le risque.`,
        solution: String.raw`**Barème :** ratios 4 pts · interprétation 3 pts.

Endettement $=450\,000/300\,000=1{,}5$ : l'entreprise doit 1,5 fois ses fonds propres, leverage élevé. Liquidité $=600\,000/500\,000=1{,}2$ : couverture du court terme correcte mais tendue.

> Endettement > 1 : vigilance sur la structure financière.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — Produits à recevoir.** Marchandises livrées le 28/12 pour $15\,000$, facture émise le 3/01.

Quelle régularisation au 31/12 et pourquoi ?`,
        solution: String.raw`**Barème :** régularisation 4 pts · justification 2 pts.

Produit à recevoir : constater $15\,000$ de produits (et créance client) dans l'exercice de livraison, bien que la facture soit émise en janvier. Principe d'indépendance des exercices : le produit est né en décembre.

> Livraison ≠ facturation : c'est la première qui fait naître le produit.`,
      },
    ],
  },
  {
    id: "eoae-national-2022",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ECO_TRACKS,
    title: { fr: "EOAE · National 2022 (SE/SGC)", ar: "التنظيم الإداري للمقاولات · الوطني 2022", dar: "EOAE · National 2022" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 3. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Stratégie.** Une PME marocaine de denrées alimentaires envisage de doubler sa capacité.

Présenter deux modes de croissance possibles avec un avantage et un inconvénient de chacun.`,
        solution: String.raw`**Barème :** 3,5 pts par mode.

Croissance **interne** : investir dans une nouvelle ligne — avantage : maîtrise et coût d'acquisition nul ; inconvénient : lenteur, besoin de financement. Croissance **externe** : racheter un concurrent — avantage : rapidité, parts de marché immédiates ; inconvénient : coût élevé, risque d'intégration.

> Interne = grandir seul ; externe = grandir par rachat.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — Diagnostic (SWOT).** Classer dans la matrice : (a) marque reconnue, (b) hausse du coût des matières, (c) équipe vieillissante peu formée, (d) nouveau marché d'exportation ouvert.

Préciser interne/externe pour chaque élément.`,
        solution: String.raw`**Barème :** classement 4 pts · interne/externe 3 pts.

Forces (interne +) : (a) marque reconnue. Faiblesses (interne −) : (c) équipe peu formée. Opportunités (externe +) : (d) nouveau marché. Menaces (externe −) : (b) coût des matières en hausse.

> SWOT = interne/externe × favorable/défavorable.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — GRH.** L'entreprise constate un turnover de $25\%$.

Définir le turnover et proposer deux actions RH pour le réduire.`,
        solution: String.raw`**Barème :** définition 2 pts · actions 4 pts.

Turnover : rotation du personnel (départs rapportés à l'effectif). Actions : améliorer rémunération/conditions, formation et perspectives d'évolution, reconnaissance — leviers de motivation et de fidélisation.

> Un turnover élevé coûte (recrutement, formation) et use le savoir-faire.`,
      },
    ],
  },
  {
    id: "eoae-national-2023",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ECO_TRACKS,
    title: { fr: "EOAE · National 2023 (SE/SGC)", ar: "التنظيم الإداري للمقاولات · الوطني 2023", dar: "EOAE · National 2023" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 3. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Stratégie générique.** Expliquer en quoi la différenciation se distingue de la domination par les coûts comme avantages concurrentiels.`,
        solution: String.raw`**Barème :** coûts 3 pts · différenciation 4 pts.

Domination par les coûts : prix inférieur aux concurrents grâce à des coûts maîtrisés (volume, productivité) — l'entreprise gagne par le prix. Différenciation : offrir une valeur perçue supérieure (qualité, innovation, image) permettant un prix supérieur. Les deux peuvent se cumuler sur des segments distincts.

> Porter : deux voies génériques de l'avantage concurrentiel... (coûts / différenciation, plus la focalisation).`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — GRH.** Décrire le cycle recrutement → intégration → évaluation → formation en deux lignes par étape.`,
        solution: String.raw`**Barème :** 1,75 pt par étape environ.

Recrutement : définir le poste et profiler le candidat, sélectionner. Intégration : accueil, tutorat, objectifs de période d'essai. Évaluation : mesurer la performance au regard d'objectifs. Formation : combler les écarts et préparer l'évolution.

> La GRH est un cycle continu, pas un acte isolé à l'embauche.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — Croissance.** Distinguer croissance interne et croissance externe par leur source de financement type.`,
        solution: String.raw`**Barème :** interne 3 pts · externe 3 pts.

Interne : autofinancement et emprunt pour investir dans l'outil existant. Externe : acquisition payée par trésorerie, emprunt ou échange d'actions.

> Interne = capacité nouvelle ; externe = capacité achetée.`,
      },
    ],
  },
  {
    id: "eoae-national-2024",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ECO_TRACKS,
    title: { fr: "EOAE · National 2024 (SE/SGC)", ar: "التنظيم الإداري للمقاولات · الوطني 2024", dar: "EOAE · National 2024" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 3. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Motivation.** Citer deux leviers de motivation au travail autres que le salaire, en expliquant leur effet.`,
        solution: String.raw`**Barème :** 3,5 pts par levier.

Reconnaissance (retour, félicitations, responsabilités) : valorise l'effort et fidélise. Formation et perspectives d'évolution : sécurise l'avenir du salarié et développe ses compétences. Le salaire compte, mais ces leviers agissent sur l'engagement durable.

> Hygiène (paie, conditions) nécessaire, motivation (reconnaissance, projet) décisive.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — Stratégie.** Une entreprise hésite entre pénétration de marché et diversification.

Définir ces deux options de la matrice d'Ansoff et leur niveau de risque.`,
        solution: String.raw`**Barème :** définitions 4 pts · risques 3 pts.

Pénétration : même produit, même marché, vendre davantage (risque faible). Diversification : nouveau produit sur nouveau marché (risque élevé, le plus risqué de la matrice).

> Ansoff : plus on s'éloigne du connu, plus le risque monte.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — Diagnostic.** Pourquoi le diagnostic externe doit-il distinguer opportunités et menaces avant de choisir une stratégie ?`,
        solution: String.raw`**Barème :** rôle 4 pts · exemple 2 pts.

Parce que la stratégie efficace exploite les opportunités avec ses forces et se protège des menaces avec ses faiblesses corrigées (croisement SWOT). Ex. : nouveau marché (opportunité) + marque forte (force) ⇒ stratégie d'expansion d'expansion défendable.

> On ne choisit pas une stratégie dans le vide : le croisement SWOT la fonde.`,
      },
    ],
  },
];
