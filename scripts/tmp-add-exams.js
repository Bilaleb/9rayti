const fs = require("fs");
const path = "lib/content/exams.ts";
let src = fs.readFileSync(path, "utf8");

const block = String.raw`  {
    id: "gestion-national-compta",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: {
      fr: "Comptabilité · Épreuve nationale",
      ar: "المحاسبة · الامتحان الوطني",
      dar: "Compta · Examen national",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw\`**Exercice 1 (6 pts).** Le 1er avril N, l'entreprise achète un matériel pour 120 000 DH (HT). Durée d'utilité : 5 ans. Amortissement linéaire.

1. Calculer le taux d'amortissement.
2. Calculer la dotation de l'exercice N.
3. Calculer la valeur nette d'amortissement au 31/12/N.\`,
        points: 6,
        solution: String.raw\`**Barème :** taux 1 pt · dotation 3 pts (prorata 1,5 + calcul 1,5) · VNA 2 pts.

1. Taux = $100 / 5 = 20\\,\\%$ par an.
2. Mise en service le 01/04 : 9 mois.
$$dotation_N = 120\\,000 \\times 20\\,\\% \\times \\frac{9}{12} = 18\\,000\\ \\text{DH}$$
3. Cumul des amortissements = 18 000 DH.
$$VNA = 120\\,000 - 18\\,000 = 102\\,000\\ \\text{DH}$$

**Écriture :** 6193 DEA 18 000 · 2833 Amortissement du matériel 18 000.\`,
      },
      {
        prompt: String.raw\`**Exercice 2 (6 pts).** Une créance client de 40 000 DH est jugée douteuse. On estime la perte probable à 30 %.

1. Calculer la provision nécessaire.
2. Passer l'écriture au 31/12/N.
3. Indiquer l'incidence sur le résultat.\`,
        points: 6,
        solution: String.raw\`**Barème :** calcul 2 pts · écriture 3 pts · incidence 1 pt.

1. Provision = $40\\,000 \\times 30\\,\\% = 12\\,000$ DH.
2. 6594 Dotations aux provisions pour créances douteuses 12 000 · 3942 Provisions pour créances douteuses 12 000.
3. Le résultat de l'exercice baisse de 12 000 DH. La créance figure au bilan pour sa valeur nette : $40\\,000 - 12\\,000 = 28\\,000$ DH.\`,
      },
      {
        prompt: String.raw\`**Exercice 3 (4 pts).** La facture d'électricité de décembre N (4 800 DH) arrive en janvier N+1. Elle concerne la consommation de N.

1. Quel est le principe comptable appliqué ?
2. Passer l'écriture de régularisation.`,
        points: 4,
        solution: String.raw\`**Barème :** principe 1 pt · écriture 3 pts.

1. **Principe de spécialisation des exercices** (rattachement des charges à l'exercice).
2. 6121 Charges d'électricité 4 800 · 4441 Charges à payer 4 800.

À la réception de la facture en N+1 : 4441 4 800 / 6121 4 800 (ou 34552 TVA récupérable).\`,
      },
      {
        prompt: String.raw\`**Exercice 4 (4 pts).** Charges fixes : 90 000 DH. Taux de marge sur coût variable : 30 %.

1. Calculer le seuil de rentabilité.
2. Calculer le point mort si le chiffre d'affaires annuel est de 450 000 DH.\`,
        points: 4,
        solution: String.raw\`**Barème :** seuil 2 pts · point mort 2 pts.

1. $SR = \\dfrac{90\\,000}{0{,}30} = 300\\,000$ DH de chiffre d'affaires.
2. $\\text{Point mort} = \\dfrac{300\\,000}{450\\,000} \\times 12 = 8$ mois, soit fin août.

Au-delà de 300 000 DH de ventes, l'entreprise dégage un résultat positif.\`,
      },
    ],
  },
  {
    id: "gestion-national-organisation",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: {
      fr: "Organisation des entreprises · Épreuve nationale",
      ar: "تنظيم المقاولات · الامتحان الوطني",
      dar: "Organisation · Examen national",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw\`**Dossier 1 (6 pts).** Une entreprise fabrique trois produits dans deux usines. Chaque usine a son directeur, son service commercial et son atelier.

1. Identifier la structure actuelle.
2. Citer deux avantages et deux inconvénients.
3. Proposer un organigramme simplifié.\`,
        points: 6,
        solution: String.raw\`**Barème :** identification 1,5 pt · avantages 1,5 pt · inconvénients 1,5 pt · organigramme 1,5 pt.

1. **Structure divisionnaire** (par produit et par site).
2. Avantages : réactivité, responsabilité claire par produit. Inconvénients : coûts de structure, risque de doublons entre divisions.
3. Direction générale → deux divisions (usine 1, usine 2) ; chaque division : direction, production, commercial.\`,
      },
      {
        prompt: String.raw\`**Dossier 2 (5 pts).** Le directeur veut créer une fonction ressources humaines.

1. Citer trois missions de cette fonction.
2. Dire si elle est opérationnelle ou de support. Justifier.\`,
        points: 5,
        solution: String.raw\`**Barème :** missions 3 pts (1 pt chacune) · nature 1 pt · justification 1 pt.

1. Recrutement, formation, gestion des carrières et des paies.
2. Fonction de **support** : elle ne transforme pas directement le produit mais aide les fonctions opérationnelles.\`,
      },
      {
        prompt: String.raw\`**Dossier 3 (5 pts).** Les salariés se plaignent : ordres contradictoires, réunions inutiles, retards de livraison.

1. Nommer deux dysfonctionnements.
2. Proposer deux actions correctives.\`,
        points: 5,
        solution: String.raw\`**Barème :** dysfonctionnements 2 pts · actions 3 pts.

1. Absence d'unité de commandement ; mauvaise circulation de l'information.
2. Clarifier les fiches de poste et la ligne hiérarchique ; instaurer un tableau de bord et des réunions courtes de coordination.\`,
      },
      {
        prompt: String.raw\`**Dossier 4 (4 pts).** Une entreprise signe un contrat de vente avec un client de 25 000 DH.

1. Citer les quatre conditions de validité du contrat.
2. Préciser la responsabilité en cas d'inexécution.\`,
        points: 4,
        solution: String.raw\`**Barème :** conditions 3 pts · responsabilité 1 pt.

1. Consentement libre, capacité des parties, objet certain et licite, cause licite.
2. **Responsabilité contractuelle** : le débiteur doit réparer le dommage par des dommages-intérêts.\`,
      },
    ],
  },
  {
    id: "si-regional-1bac",
    subject: "si",
    levels: ["1bac"],
    tracks: ["sm", "pc"],
    title: {
      fr: "Sciences de l'ingénieur · Épreuve de 1ère Bac",
      ar: "علوم المهندس · امتحان الأولى باك",
      dar: "SI · Examen 1ère Bac",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw\`**Exercice 1 (6 pts).** Un système automatisé comporte : alimentation (rendement 0,90), distribution (0,80), conversion par moteur (0,95).

1. Nommer les quatre fonctions de la chaîne d'énergie.
2. Calculer le rendement global.
3. En déduire la puissance utile si la puissance absorbée est de 2 kW.\`,
        points: 6,
        solution: String.raw\`**Barème :** fonctions 2 pts · rendement 2 pts · puissance 2 pts.

1. Alimenter, distribuer, convertir, transmettre.
2. $\\eta = 0{,}90 \\times 0{,}80 \\times 0{,}95 = 0{,}684$, soit 68,4 %.
3. $P_u = \\eta \\times P_a = 0{,}684 \\times 2\\,000 = 1\\,368$ W.\`,
      },
      {
        prompt: String.raw\`**Exercice 2 (6 pts).** Un convoyeur détecte la présence d'une pièce par un capteur, la compte avec un automate, puis affiche le total.

1. Nommer les trois fonctions de la chaîne d'information.
2. Classer le capteur, l'automate et l'afficheur dans ces fonctions.
3. Dire si la boucle est ouverte ou fermée. Justifier.\`,
        points: 6,
        solution: String.raw\`**Barème :** fonctions 2 pts · classement 2 pts · boucle 2 pts.

1. Acquérir, traiter, communiquer.
2. Capteur → acquérir ; automate → traiter ; afficheur → communiquer.
3. Boucle **ouverte** : le système ne corrige pas son action à partir de la mesure.\`,
      },
      {
        prompt: String.raw\`**Exercice 3 (4 pts).** Soit $S = a\\cdot b + \\bar a \\cdot \\bar b$.

1. Dresser la table de vérité.
2. Donner le nom de cette fonction logique.\`,
        points: 4,
        solution: String.raw\`**Barème :** table 3 pts · nom 1 pt.

| a | b | S |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

$S = 1$ quand $a = b$ : c'est la fonction **XNOR** (équivalence).\`,
      },
      {
        prompt: String.raw\`**Exercice 4 (4 pts).** Une pièce est représentée en projection orthogonale.

1. Nommer les trois vues principales.
2. Expliquer la règle de correspondance des vues.
3. Indiquer le rôle d'une coupe.\`,
        points: 4,
        solution: String.raw\`**Barème :** vues 1,5 pt · correspondance 1,5 pt · coupe 1 pt.

1. Vue de face, vue de dessus, vue de gauche (ou de côté).
2. Les dimensions se correspondent : la longueur est commune à la face et au dessus, la hauteur à la face et au côté.
3. La coupe montre l'intérieur de la pièce et remplace les traits cachés par des hachures.\`,
      },
    ],
  },
  {
    id: "eco-national-2",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: {
      fr: "Économie générale · Épreuve nationale n° 2",
      ar: "الاقتصاد العام · الامتحان الوطني رقم 2",
      dar: "Économie · Examen national 2",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw\`**Exercice 1 (7 pts).** PIB nominal : 1 000 milliards en N, 1 080 en N+1. Inflation : 3 %.

1. Calculer le taux de croissance nominal.
2. Calculer le PIB réel de N+1 (base N).
3. Calculer le taux de croissance réel.
4. Nommer deux sources de la croissance.\`,
        points: 7,
        solution: String.raw\`**Barème :** 1,5 + 2 + 2 + 1,5 pt.

1. $t = \\dfrac{1\\,080 - 1\\,000}{1\\,000} \\times 100 = 8\\,\\%$.
2. $PIB_{réel} = \\dfrac{1\\,080}{1{,}03} \\approx 1\\,048{,}5$ milliards.
3. $t_{réel} = \\dfrac{1\\,048{,}5 - 1\\,000}{1\\,000} \\times 100 \\approx 4{,}85\\,\\%$.
4. Capital, travail, progrès technique (productivité globale des facteurs).\`,
      },
      {
        prompt: String.raw\`**Exercice 2 (6 pts).** Salaires mensuels (en milliers de DH) : 2, 3, 3, 4, 8.

1. Calculer la moyenne.
2. Déterminer la médiane.
3. Expliquer l'écart entre les deux résultats.
4. Calculer l'indice du salaire 8 base 100 sur le salaire 4.\`,
        points: 6,
        solution: String.raw\`**Barème :** moyenne 1,5 · médiane 1,5 · explication 1,5 · indice 1,5.

1. $\\bar x = \\dfrac{2+3+3+4+8}{5} = 4$ milliers de DH.
2. Médiane = 3 (3e valeur de la série ordonnée).
3. La moyenne est tirée vers le haut par le salaire 8. La médiane résiste aux valeurs extrêmes : la moitié des salariés gagne 3 ou moins.
4. $I = \\dfrac{8}{4} \\times 100 = 200$.\`,
      },
      {
        prompt: String.raw\`**Exercice 3 (4 pts).** L'État augmente ses dépenses et la banque centrale baisse son taux directeur.

1. Nommer les deux politiques utilisées.
2. Expliquer leur effet attendu sur la demande.
3. Citer une limite de chaque politique.\`,
        points: 4,
        solution: String.raw\`**Barème :** identification 1 pt · effet 1,5 pt · limites 1,5 pt.

1. Politique budgétaire de relance et politique monétaire expansionniste.
2. Plus de dépenses publiques et un crédit moins cher soutiennent consommation et investissement : la demande augmente.
3. Budgétaire : déficit et dette. Monétaire : risque d'inflation et piège de la liquidité.\`,
      },
      {
        prompt: String.raw\`**Exercice 4 (3 pts).** Le PIB augmente mais les inégalités se creusent et la pollution monte.

1. Distinguer croissance et développement.
2. Citer un indicateur qui complète le PIB.\`,
        points: 3,
        solution: String.raw\`**Barème :** distinction 2 pts · indicateur 1 pt.

1. La croissance est une hausse quantitative du PIB réel. Le développement ajoute la répartition, la santé et l'éducation.
2. L'IDH (indice de développement humain), ou un indicateur d'inégalité comme le coefficient de Gini.\`,
      },
    ],
  },
  {
    id: "eco-national-3",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: {
      fr: "Économie générale · Épreuve nationale n° 3",
      ar: "الاقتصاد العام · الامتحان الوطني رقم 3",
      dar: "Économie · Examen national 3",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw\`**Exercice 1 (8 pts).** Répartition des salariés d'une entreprise :

| Salaire (DH) | Effectif |
|---|---|
| 3 000 | 10 |
| 4 000 | 20 |
| 5 000 | 15 |
| 6 000 | 5 |

1. Calculer l'effectif total.
2. Calculer le salaire moyen.
3. Calculer les fréquences.
4. Interpréter la dispersion des salaires.\`,
        points: 8,
        solution: String.raw\`**Barème :** effectif 1 pt · moyenne 3 pts · fréquences 2 pts · interprétation 2 pts.

1. $N = 10 + 20 + 15 + 5 = 50$.
2. $\\bar x = \\dfrac{3\\,000 \\times 10 + 4\\,000 \\times 20 + 5\\,000 \\times 15 + 6\\,000 \\times 5}{50} = \\dfrac{215\\,000}{50} = 4\\,300$ DH.
3. Fréquences : 0,20 ; 0,40 ; 0,30 ; 0,10.
4. La moitié des salariés gagne 4 000 DH ou moins. Le salaire moyen (4 300) dépasse le salaire médian (4 000) : la distribution est tirée vers le haut.\`,
      },
      {
        prompt: String.raw\`**Exercice 2 (6 pts).** Bank Al-Maghrib baisse son taux directeur de 3 % à 2,5 %.

1. Nommer la politique menée et son sens.
2. Décrire la transmission à l'économie réelle.
3. Citer un risque de cette politique.\`,
        points: 6,
        solution: String.raw\`**Barème :** politique 2 pts · transmission 2,5 pts · risque 1,5 pt.

1. Politique monétaire **expansionniste**.
2. Le coût du crédit baisse, les banques prêtent davantage, les entreprises investissent et les ménages consomment : la demande augmente.
3. Risque d'inflation et de bulle de crédit si la demande dépasse l'offre.\`,
      },
      {
        prompt: String.raw\`**Exercice 3 (6 pts).** La production passe de 500 à 530 unités avec le même nombre d'heures travaillées (1 000 heures).

1. Calculer la productivité horaire avant et après.
2. Calculer le taux de variation de la productivité.
3. Expliquer le lien entre productivité et croissance.\`,
        points: 6,
        solution: String.raw\`**Barème :** productivités 2 pts · taux 2 pts · explication 2 pts.

1. Avant : $500 / 1\\,000 = 0{,}5$ unité par heure. Après : $530 / 1\\,000 = 0{,}53$.
2. $t = \\dfrac{0{,}53 - 0{,}50}{0{,}50} \\times 100 = 6\\,\\%$.
3. Une productivité plus élevée produit plus avec les mêmes moyens : c'est la source principale de la croissance intensive et de la hausse du niveau de vie.\`,
      },
    ],
  },
`;

const idx = src.lastIndexOf("];");
if (idx === -1) throw new Error("no closing bracket");
src = src.slice(0, idx) + block + src.slice(idx);
fs.writeFileSync(path, src);
console.log("exams appended");
