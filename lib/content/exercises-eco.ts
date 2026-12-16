import type { ExerciseFiliere, ExerciseItem } from "../types";
import { M, buildExercises, type LessonExerciseSpec } from "./exercise-kit";

const ECO: ExerciseFiliere[] = ["se", "sgc"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "eco-agregats-comptabilite-nationale",
    subject: "eco",
    level: "2bac",
    filieres: ECO,
    easy: {
      title: M("Calcul de la valeur ajoutée et du PIB"),
      statement: M(
String.raw`On donne, pour une économie nationale (en milliards de DH) : valeur ajoutée du secteur primaire $120$, du secteur secondaire $280$, du secteur tertiaire $600$ ; impôts sur les produits $60$ ; droits de douane $10$ ; subventions sur les produits $20$.
1. Définir la valeur ajoutée et le PIB.
2. Calculer la valeur ajoutée totale.
3. Calculer le PIB aux prix du marché.
4. Expliquer pourquoi le PIB par habitant est un indicateur plus pertinent que le PIB global pour comparer deux pays.`
      ),
      hints: [
        M("$PIB = \\sum VA + \\text{impôts sur les produits} - \\text{subventions}$."),
      ],
      solution: M(
String.raw`1. La valeur ajoutée est la richesse créée par une unité de production : $VA = \\text{production} - \\text{consommations intermédiaires}$. Le PIB mesure la production finale de biens et services réalisée dans un pays pendant une année.
2. $\\sum VA = 120 + 280 + 600 = 1\\,000$ milliards de DH.
3. $PIB = 1\\,000 + 60 + 10 - 20 = 1\\,050$ milliards de DH.
4. Le PIB par habitant rapporte la richesse au nombre d'habitants : il permet de comparer le niveau de vie ou la productivité moyenne de pays de tailles différentes, alors que le PIB global favorise les pays très peuplés.`
      ),
    },
    medium: {
      title: M("Du PIB au revenu national brut disponible"),
      statement: M(
String.raw`Pour une économie, on donne : $PIB = 1\\,050$ milliards de DH ; revenus primaires reçus de l'étranger $40$ ; revenus primaires versés à l'étranger $70$ ; transferts courants reçus $15$ ; transferts courants versés $5$. La population est de $30$ millions d'habitants.
1. Calculer le PNB et le solde des revenus primaires avec l'étranger.
2. Calculer le revenu national brut disponible (RNBD).
3. Calculer le RNBD par habitant (en DH).
4. Expliquer la différence entre PIB et RNBD.`
      ),
      hints: [
        M("$PNB = PIB + \\text{revenus primaires reçus} - \\text{revenus primaires versés}$ ; $RNBD = PNB + \\text{solde des transferts courants}$."),
      ],
      solution: M(
String.raw`1. Solde des revenus primaires $= 40 - 70 = -30$ milliards. $PNB = PIB + (-30) = 1\\,050 - 30 = 1\\,020$ milliards de DH.
2. Solde des transferts courants $= 15 - 5 = +10$ milliards. $RNBD = PNB + 10 = 1\\,030$ milliards de DH.
3. $RNBD$ par habitant $= \\dfrac{1\\,030 \\times 10^9}{30 \\times 10^6} \\approx 34\\,333$ DH/habitant.
4. Le PIB mesure la richesse produite sur le territoire national, même par des étrangers ; le RNBD mesure le revenu effectivement disponible pour les résidents après les revenus primaires et les transferts avec le reste du monde.`
      ),
    },
    hard: {
      title: M("Croissance, inflation, pouvoir d'achat et chômage"),
      statement: M(
String.raw`Un pays avait un PIB nominal de $1\\,000$ milliards en N-1 et de $1\\,050$ milliards en N. La population a augmenté de $1{,}2\\%$ et les prix de $2{,}5\\%$. La population active est de $12$ millions de personnes, dont $10{,}2$ millions occupées.
1. Calculer le taux de croissance nominal du PIB.
2. Calculer le taux de croissance réel du PIB.
3. Calculer le taux de croissance réel du PIB par habitant.
4. Calculer le taux de chômage et interpréter.
5. Que se passe-t-il pour le pouvoir d'achat si les salaires nominaux augmentent de $2\\%$ ?`
      ),
      hints: [
        M("Croissance réelle : $\\dfrac{1+\\text{croissance nominale}}{1+\\text{inflation}}-1$."),
        M("Taux de chômage $=\\dfrac{\\text{chômeurs}}{\\text{population active}} \\times 100$."),
      ],
      solution: M(
String.raw`1. Taux de croissance nominal $= \\dfrac{1\\,050 - 1\\,000}{1\\,000} \\times 100 = 5\\%$.
2. Croissance réelle $= \\dfrac{1{,}05}{1{,}025} - 1 \\approx 0{,}0244 = 2{,}44\\%$.
3. Croissance réelle par habitant $= \\dfrac{1{,}0244}{1{,}012} - 1 \\approx 0{,}0123 = 1{,}23\\%$.
4. Chômeurs $= 12 - 10{,}2 = 1{,}8$ million. Taux de chômage $= \\dfrac{1{,}8}{12} \\times 100 = 15\\%$ : environ un actif sur sept est sans emploi.
5. Les salaires progressent de $2\\%$ alors que les prix augmentent de $2{,}5\\%$ : le pouvoir d'achat baisse d'environ $0{,}5\\%$ (pouvoir d'achat $= \\frac{1{,}02}{1{,}025} - 1 \\approx -0{,}49\\%$).`
      ),
    },
  },
  {
    slug: "eco-regulation-marche",
    subject: "eco",
    level: "2bac",
    filieres: ECO,
    easy: {
      title: M("Équilibre du marché par les prix"),
      statement: M(
String.raw`Sur un marché, l'offre et la demande sont données par $Q_d = 100 - 2P$ et $Q_o = -20 + 3P$ ($P$ en DH, $Q$ en milliers d'unités).
1. Définir le marché et le prix d'équilibre.
2. Calculer le prix et la quantité d'équilibre.
3. Pour $P = 30$, calculer la demande et l'offre ; que constate-t-on ?
4. Pour un prix plafond fixé à $P = 20$, quelle est la situation du marché ?`
      ),
      hints: [
        M("À l'équilibre, $Q_d = Q_o$."),
      ],
      solution: M(
String.raw`1. Le marché est le lieu de rencontre de l'offre et de la demande ; le prix d'équilibre est le prix pour lequel les quantités offertes et demandées sont égales.
2. $100 - 2P = -20 + 3P \\Rightarrow 5P = 120 \\Rightarrow P^* = 24$ DH et $Q^* = 100 - 2(24) = 52$ milliers d'unités.
3. Pour $P = 30$ : $Q_d = 40$ et $Q_o = 70$. L'offre dépasse la demande de $30$ : il y a excédent (offre excédentaire), ce qui pousse le prix à baisser.
4. À $P = 20$ : $Q_d = 60$ et $Q_o = 40$. La demande dépasse l'offre de $20$ : il apparaît une pénurie (demande excédentaire) et un marché parallèle possible.`
      ),
    },
    medium: {
      title: M("Élasticité-prix de la demande et recette"),
      statement: M(
String.raw`Le prix d'un bien passe de $50$ à $55$ DH ; la quantité demandée passe de $100$ à $85$ unités.
1. Calculer l'élasticité-prix de la demande (méthode des variations en pourcentage).
2. Interpréter la valeur obtenue et qualifier la demande.
3. Calculer la recette totale avant et après la hausse du prix.
4. Quels types de biens ont une demande peu élastique ?`
      ),
      hints: [
        M("$e = \\dfrac{\\%\\Delta Q}{\\%\\Delta P}$."),
      ],
      solution: M(
String.raw`1. $\\%\\Delta Q = \\dfrac{85-100}{100} = -15\\%$ ; $\\%\\Delta P = \\dfrac{55-50}{50} = +10\\%$. Donc $e = \\dfrac{-15\\%}{10\\%} = -1{,}5$.
2. $|e| = 1{,}5 > 1$ : la demande est élastique, la quantité réagit plus que proportionnellement au prix.
3. Recette initiale $= 50 \\times 100 = 5\\,000$ DH ; recette finale $= 55 \\times 85 = 4\\,675$ DH. La recette baisse de $325$ DH car la hausse du prix fait perdre plus de ventes qu'elle ne rapporte.
4. Les biens de première nécessité (pain, médicaments vitaux, eau) et les biens sans substitut proche ont une demande peu élastique (inélastique).`
      ),
    },
    hard: {
      title: M("Taxe sur le marché et partage de la charge fiscale"),
      statement: M(
String.raw`On reprend $Q_d = 100 - 2P$ et $Q_o = -20 + 3P$ (prix en DH). L'État instaure une taxe de $4$ DH par unité versée par les producteurs.
1. Écrire la nouvelle fonction d'offre et calculer le nouveau prix d'équilibre et la quantité échangée.
2. Calculer le prix effectivement reçu par les producteurs.
3. Calculer la part de la taxe supportée par les consommateurs et celle supportée par les producteurs.
4. Calculer la recette fiscale de l'État et expliquer pourquoi la charge ne se répartit pas toujours de façon égale.`
      ),
      hints: [
        M("Le producteur reçoit $P - 4$ : la nouvelle offre est $Q_o' = -20 + 3(P - 4)$."),
      ],
      solution: M(
String.raw`1. $Q_o' = -20 + 3(P - 4) = -32 + 3P$. Équilibre : $100 - 2P = -32 + 3P \\Rightarrow 5P = 132 \\Rightarrow P' = 26{,}4$ DH ; $Q' = 100 - 52{,}8 = 47{,}2$ milliers d'unités.
2. Prix reçu par le producteur $= P' - 4 = 22{,}4$ DH.
3. Le consommateur paie $26{,}4 - 24 = 2{,}4$ DH de plus, soit $2{,}4/4 = 60\\%$ de la taxe. Le producteur reçoit $24 - 22{,}4 = 1{,}6$ DH de moins, soit $40\\%$ de la taxe.
4. Recette fiscale $= 4 \\times 47{,}2 = 188{,}8$ milliers de DH. La répartition dépend des élasticités : le côté du marché le plus inélastique supporte la plus grande part de la taxe.`
      ),
    },
  },
  {
    slug: "eco-monnaie-politique-monetaire",
    subject: "eco",
    level: "2bac",
    filieres: ECO,
    easy: {
      title: M("Les agrégats monétaires M1, M2, M3"),
      statement: M(
String.raw`On donne (en milliards de DH) : pièces et billets en circulation $100$ ; dépôts à vue $400$ ; dépôts à terme $200$ ; titres de créance négociables $150$.
1. Citer les fonctions de la monnaie.
2. Calculer les agrégats $M1$, $M2$ et $M3$.
3. Quel est le rôle de la banque centrale dans la création monétaire ?
4. Citer deux instruments de la politique monétaire.`
      ),
      hints: [
        M("$M1 = \\text{pièces et billets} + \\text{dépôts à vue}$."),
      ],
      solution: M(
String.raw`1. La monnaie sert d'unité de compte, d'intermédiaire des échanges et de réserve de valeur.
2. $M1 = 100 + 400 = 500$ milliards ; $M2 = M1 + 200 = 700$ milliards ; $M3 = M2 + 150 = 850$ milliards de DH.
3. La banque centrale émet la monnaie fiduciaire (billets), régule la liquidité bancaire et fixe le taux directeur ; elle est la banque des banques.
4. Instruments : taux directeur, réserves obligatoires, opérations d'open market (achat/vente de titres), refinancement des banques.`
      ),
    },
    medium: {
      title: M("Multiplicateur de crédit et création monétaire"),
      statement: M(
String.raw`Une banque reçoit un dépôt initial de $1\\,000$ DH. Le taux de réserves obligatoires est de $10\\%$.
1. Expliquer le mécanisme de création monétaire par le crédit.
2. Calculer le montant des réserves obligatoires et celui des crédits accordés par la première banque.
3. Calculer le multiplicateur de crédit et la création totale de dépôts dans le système bancaire.
4. Que devient la création totale de dépôts si le taux de réserves passe à $20\\%$ ?`
      ),
      hints: [
        M("Multiplicateur $= 1/r$ avec $r$ le taux de réserves obligatoires."),
      ],
      solution: M(
String.raw`1. Une banque reçoit un dépôt, garde une fraction en réserves et prête le reste ; les crédits créent de nouveaux dépôts chez d'autres banques, qui prêtent à leur tour : le processus se répète.
2. Réserves $= 10\\% \\times 1\\,000 = 100$ DH ; crédits accordés $= 900$ DH.
3. Multiplicateur $= \\dfrac{1}{0{,}10} = 10$. Création totale de dépôts $= 1\\,000 \\times 10 = 10\\,000$ DH ; création monétaire nette $= 10\\,000 - 1\\,000 = 9\\,000$ DH.
4. Avec $r = 20\\%$ : multiplicateur $= 5$, dépôts totaux $= 5\\,000$ DH et création nette $= 4\\,000$ DH.`
      ),
    },
    hard: {
      title: M("Politique monétaire expansionniste et inflation"),
      statement: M(
String.raw`Pour relancer l'économie, la banque centrale achète pour $500$ milliards de titres sur le marché monétaire. Le taux de réserves obligatoires est de $10\\%$. Par ailleurs, la masse monétaire augmente de $8\\%$, la vitesse de circulation de la monnaie est constante et la production réelle augmente de $3\\%$.
1. Expliquer l'effet d'un achat de titres sur la liquidité des banques.
2. Calculer la création monétaire potentielle maximale induite par cet achat.
3. À l'aide de l'équation des échanges $MV = PY$, calculer le taux d'inflation.
4. Quelle croissance de la masse monétaire la banque centrale doit-elle viser pour une inflation de $2\\%$ avec une croissance réelle de $4\\%$ ?`
      ),
      hints: [
        M("Achat de titres $\\Rightarrow$ injection de liquidités $\\Rightarrow$ crédits $\\Rightarrow$ dépôts."),
        M("$\\%\\Delta M + \\%\\Delta V \\approx \\%\\Delta P + \\%\\Delta Y$."),
      ],
      solution: M(
String.raw`1. En achetant des titres, la banque centrale verse de la monnaie aux banques : leurs réserves augmentent, elles peuvent accorder plus de crédits et la masse monétaire s'accroît (politique expansionniste).
2. Multiplicateur $= 1/0{,}10 = 10$ ; création potentielle $= 500 \\times 10 = 5\\,000$ milliards de DH.
3. Avec $V$ constant : $\\%\\Delta M = \\%\\Delta P + \\%\\Delta Y \\Rightarrow \\%\\Delta P = 8\\% - 3\\% = 5\\%$.
4. $\\%\\Delta M = \\%\\Delta P + \\%\\Delta Y = 2\\% + 4\\% = 6\\%$ : la banque centrale doit viser une croissance monétaire d'environ $6\\%$.`
      ),
    },
  },
  {
    slug: "eco-politique-budgetaire",
    subject: "eco",
    level: "2bac",
    filieres: ECO,
    easy: {
      title: M("Solde budgétaire et déficit public"),
      statement: M(
String.raw`Le budget de l'État pour l'année N est le suivant (en milliards de DH) : recettes fiscales $420$ ; recettes non fiscales $100$ ; dépenses de fonctionnement $360$ ; dépenses d'investissement $200$ ; intérêts de la dette $40$.
1. Définir la politique budgétaire.
2. Calculer le total des recettes et des dépenses ; en déduire le solde budgétaire.
3. Calculer le déficit en pourcentage du PIB si le PIB vaut $1\\,000$ milliards de DH.
4. Calculer le solde primaire et interpréter.`
      ),
      hints: [
        M("Solde budgétaire $=$ recettes $-$ dépenses ; solde primaire $=$ solde budgétaire $+$ intérêts de la dette."),
      ],
      solution: M(
String.raw`1. La politique budgétaire regroupe les décisions de l'État sur ses dépenses et ses recettes afin d'agir sur l'activité économique, la répartition et la stabilisation.
2. Recettes $= 420 + 100 = 520$ ; dépenses $= 360 + 200 + 40 = 600$. Solde $= 520 - 600 = -80$ milliards de DH : déficit budgétaire de $80$ milliards.
3. Déficit/PIB $= \\dfrac{80}{1\\,000} \\times 100 = 8\\%$ du PIB.
4. Solde primaire $= -80 + 40 = -40$ milliards. Même sans payer les intérêts, l'État dépense $40$ milliards de plus qu'il ne perçoit.`
      ),
    },
    medium: {
      title: M("Multiplicateurs budgétaires : dépenses publiques ou baisse des impôts ?"),
      statement: M(
String.raw`Un gouvernement hésite entre deux mesures : (A) augmenter les dépenses publiques de $20$ milliards (multiplicateur $1{,}5$) ; (B) baisser les impôts de $20$ milliards (multiplicateur $1{,}2$).
1. Calculer l'effet sur le PIB de chaque mesure.
2. Quelle mesure a le plus d'impact sur la croissance à court terme ?
3. Calculer l'effet de chaque mesure sur le solde budgétaire si le PIB reste constant par ailleurs.
4. Quelles limites peut-on citer à ces multiplicateurs ?`
      ),
      hints: [
        M("$\\Delta Y = k \\times \\Delta G$ ou $k \\times \\Delta T$."),
      ],
      solution: M(
String.raw`1. Mesure A : $\\Delta Y = 1{,}5 \\times 20 = 30$ milliards. Mesure B : $\\Delta Y = 1{,}2 \\times 20 = 24$ milliards.
2. La hausse des dépenses publiques a un effet plus fort ($30 > 24$) car elle injecte directement de la demande, alors qu'une baisse d'impôts est en partie épargnée.
3. Les deux mesures creusent le déficit de $20$ milliards avant prise en compte des recettes supplémentaires liées à la croissance.
4. Limites : délais de mise en œuvre, éviction de l'investissement privé par la hausse des taux, hausse des importations qui réduit l'effet interne, anticipations des ménages, contraintes de dette.`
      ),
    },
    hard: {
      title: M("Dette publique et soutenabilité"),
      statement: M(
String.raw`La dette publique d'un pays est de $800$ milliards de DH pour un PIB de $1\\,000$ milliards. Le taux d'intérêt apparent est de $5\\%$, la croissance nominale du PIB de $4\\%$.
1. Calculer le taux d'endettement public.
2. Expliquer pourquoi le ratio d'endettement augmente même si le solde primaire est nul.
3. Calculer le solde primaire nécessaire pour stabiliser le taux d'endettement.
4. Que se passe-t-il si la croissance nominale atteint $6\\%$ avec le même taux d'intérêt ?`
      ),
      hints: [
        M("Variation de la dette : $\\Delta D = iD - SP - gD$ où $SP$ est le solde primaire et $g$ la croissance nominale."),
      ],
      solution: M(
String.raw`1. Taux d'endettement $= \\dfrac{800}{1\\,000} \\times 100 = 80\\%$ du PIB.
2. Avec un solde primaire nul, l'État doit emprunter pour payer les intérêts ($5\\%$ de $800 = 40$). Comme la croissance nominale ($4\\%$) est plus faible que le taux d'intérêt ($5\\%$), la dette progresse plus vite que le PIB : effet boule de neige.
3. Stabilisation : $SP = (i - g)D = (0{,}05 - 0{,}04) \\times 800 = 8$ milliards de DH de solde primaire positif (excédent primaire).
4. Si $g = 6\\% > i = 5\\%$, la croissance réduit le ratio de dette même avec un solde primaire nul : $(i-g)D = (0{,}05-0{,}06)\\times800 = -8$ milliards.`
      ),
    },
  },
  {
    slug: "eco-commerce-exterieur-developpement",
    subject: "eco",
    level: "2bac",
    filieres: ECO,
    easy: {
      title: M("Balance commerciale et taux de couverture"),
      statement: M(
String.raw`Pour l'année N, un pays enregistre (en milliards de DH) : exportations de marchandises $320$ ; importations de marchandises $480$ ; solde des services $+80$ ; solde des revenus $-20$ ; solde des transferts courants $+40$.
1. Définir la balance commerciale.
2. Calculer le solde commercial et le taux de couverture.
3. Calculer le solde du compte courant.
4. Interpréter les résultats.`
      ),
      hints: [
        M("Solde commercial $=$ X $-$ M ; taux de couverture $= X/M \\times 100$."),
      ],
      solution: M(
String.raw`1. La balance commerciale est la différence entre les exportations et les importations de marchandises.
2. Solde commercial $= 320 - 480 = -160$ milliards (déficit). Taux de couverture $= \\dfrac{320}{480} \\times 100 \\approx 66{,}7\\%$ : les exportations ne couvrent que deux tiers des importations.
3. Solde courant $= -160 + 80 - 20 + 40 = -60$ milliards de DH.
4. L'économie est déficitaire sur les marchandises, mais les services et les transferts (dont les transferts des MRE) atténuent le déficit courant. Le pays doit financer le solde par des entrées de capitaux ou des emprunts.`
      ),
    },
    medium: {
      title: M("Avantages comparatifs et gains de l'échange"),
      statement: M(
String.raw`Deux pays A et B produisent du blé et du textile avec une unité de travail :
- Pays A : $10$ unités de blé ou $5$ unités de textile.
- Pays B : $6$ unités de blé ou $6$ unités de textile.
1. Calculer le coût d'opportunité du blé en textile dans chaque pays.
2. Déterminer l'avantage comparatif de chaque pays.
3. Expliquer les gains de l'échange lorsque chaque pays se spécialise.
4. Citer deux limites à la théorie des avantages comparatifs.`
      ),
      hints: [
        M("Coût d'opportunité du blé $=$ textile abandonné / blé produit."),
      ],
      solution: M(
String.raw`1. Pays A : $5/10 = 0{,}5$ unité de textile par unité de blé. Pays B : $6/6 = 1$ unité de textile par unité de blé.
2. A a un coût plus faible pour le blé ($0{,}5 < 1$) : avantage comparatif dans le blé. B a un coût plus faible pour le textile ($1 < 2$) : avantage comparatif dans le textile.
3. A se spécialise dans le blé et B dans le textile : la production mondiale augmente et chaque pays obtient plus de biens qu'en autarcie en échangeant aux prix internationaux compris entre les deux coûts d'opportunité.
4. Limites : hypothèses irréalistes (mobilité des facteurs, concurrence pure), coûts de transport et droits de douane, dépendance aux matières premières et effets sur les termes de l'échange.`
      ),
    },
    hard: {
      title: M("PIB par habitant et termes de l'échange"),
      statement: M(
String.raw`Un pays a un PIB de $1\\,200$ milliards de DH et une population de $40$ millions d'habitants. Ses prix à l'exportation augmentent de $6\\%$ et ses prix à l'importation de $8\\%$.
1. Calculer le PIB par habitant.
2. Calculer l'indice des termes de l'échange (base 100) et interpréter.
3. Expliquer pourquoi un pays dépendant des exportations de matières premières est vulnérable à la détérioration des termes de l'échange.
4. Proposer deux politiques pour améliorer la compétitivité extérieure.`
      ),
      hints: [
        M("Indice des termes de l'échange $= 100 \\times \\dfrac{\\text{indice des prix à l'exportation}}{\\text{indice des prix à l'importation}}$."),
      ],
      solution: M(
String.raw`1. PIB par habitant $= \\dfrac{1\\,200 \\times 10^9}{40 \\times 10^6} = 30\\,000$ DH/habitant.
2. Indice $= 100 \\times \\dfrac{106}{108} \\approx 98{,}1$. L'indice est inférieur à 100 : les termes de l'échange se détériorent de $1{,}9\\%$. Pour importer la même quantité de biens, le pays doit exporter davantage.
3. Si les exportations sont peu diversifiées et portent sur des produits de base à prix volatils, une baisse des cours mondiaux réduit fortement les recettes en devises, dégrade la balance commerciale et le pouvoir d'achat, et fragilise la croissance (malédiction des matières premières).
4. Politiques : diversifier les exportations et monter en gamme (produits manufacturés, services), améliorer l'infrastructure et la formation, maîtriser les coûts, favoriser l'innovation et la qualité, négocier des accords commerciaux.`
      ),
    },
  },
  {
    slug: "eco-1bac-generale",
    subject: "eco",
    level: "1bac",
    filieres: ECO,
    easy: {
      title: M("Les agents économiques et le circuit économique"),
      statement: M(
String.raw`Dans une économie simplifiée : les ménages reçoivent $100$ milliards de revenus (salaires), paient $15$ d'impôts, consomment $65$ et épargnent $20$ ; les entreprises produisent $100$ de biens et services.
1. Définir un agent économique et citer ses principales catégories.
2. Identifier les fonctions économiques des ménages, des entreprises, des banques et de l'État.
3. Vérifier l'égalité du circuit économique : $Y = C + S + T$.
4. Expliquer le rôle des banques dans ce circuit.`
      ),
      hints: [
        M("Revenu $=$ consommation $+$ épargne $+$ impôts."),
      ],
      solution: M(
String.raw`1. Un agent économique est une personne ou un ensemble de personnes qui prennent des décisions économiques. Catégories : ménages, entreprises, banques (sociétés financières), administrations publiques, reste du monde.
2. Ménages : consommer et épargner ; entreprises : produire et investir ; banques : financer et intermédier l'épargne ; État : produire des services collectifs, prélever des impôts et redistribuer.
3. $C + S + T = 65 + 20 + 15 = 100 = Y$ : l'égalité est vérifiée.
4. Les banques collectent l'épargne des ménages ($20$) et la prêtent aux entreprises pour investir : elles assurent la transformation de l'épargne en financement.`
      ),
    },
    medium: {
      title: M("Valeur ajoutée et PIB : éviter les doubles comptes"),
      statement: M(
String.raw`Trois entreprises participent à la production du pain : l'agriculteur produit du blé pour $100$ DH ; le meunier achète le blé et vend de la farine pour $180$ DH ; le boulanger achète la farine et vend du pain pour $300$ DH.
1. Définir la valeur ajoutée et les consommations intermédiaires.
2. Calculer la valeur ajoutée de chaque entreprise.
3. Calculer la valeur ajoutée totale et le PIB.
4. Pourquoi ne doit-on pas additionner les chiffres d'affaires ($100 + 180 + 300$) ?`
      ),
      hints: [
        M("$VA = \\text{production} - \\text{consommations intermédiaires}$."),
      ],
      solution: M(
String.raw`1. Les consommations intermédiaires sont les biens et services détruits ou intégrés dans la production. La valeur ajoutée est la richesse créée : production moins consommations intermédiaires.
2. Agriculteur : $100 - 0 = 100$ DH. Meunier : $180 - 100 = 80$ DH. Boulanger : $300 - 180 = 120$ DH.
3. $VA$ totale $= 100 + 80 + 120 = 300$ DH, égale à la valeur de la production finale (le pain à $300$ DH) : c'est le PIB.
4. Additionner les chiffres d'affaires revient à compter plusieurs fois le blé et la farine (doubles comptes) : le PIB compte seulement la valeur ajoutée à chaque étape.`
      ),
    },
    hard: {
      title: M("PIB nominal, PIB réel et limites du PIB"),
      statement: M(
String.raw`Une économie produit un PIB nominal de $600$ milliards de DH. Les prix ont augmenté de $3\\%$ et la population est de $20$ millions d'habitants.
1. Calculer le PIB nominal par habitant.
2. Calculer le PIB réel par habitant (en DH de l'année de base).
3. Le PIB réel par habitant mesure-t-il le bien-être ? Expliquer.
4. Citer trois limites du PIB comme indicateur de développement.`
      ),
      hints: [
        M("PIB réel $=$ PIB nominal / (1 + taux d'inflation)."),
      ],
      solution: M(
String.raw`1. PIB nominal par habitant $= \\dfrac{600 \\times 10^9}{20 \\times 10^6} = 30\\,000$ DH.
2. PIB réel $= \\dfrac{600}{1{,}03} \\approx 582{,}5$ milliards ; PIB réel par habitant $\\approx \\dfrac{582{,}5 \\times 10^9}{20 \\times 10^6} \\approx 29\\,126$ DH. La hausse de $3\\%$ des prix réduit le pouvoir d'achat du revenu.
3. Non : le PIB réel par habitant est une moyenne qui ignore la répartition des revenus, la santé, l'éducation, l'environnement et le travail non rémunéré.
4. Limites : ne mesure pas les inégalités, ignore l'économie informelle et le bénévolat, ne tient pas compte de la dégradation de l'environnement ni de l'épuisement des ressources, et confond croissance et développement.`
      ),
    },
  },
  {
    slug: "gestion-amortissements-provisions",
    subject: "gestion",
    level: "2bac",
    filieres: ECO,
    easy: {
      title: M("Amortissement linéaire et valeur nette comptable"),
      statement: M(
String.raw`Une entreprise acquiert une machine le 1er janvier N pour $120\,000$ DH HT. Sa durée d'utilisation est de $5$ ans et sa valeur résiduelle est nulle.
1. Définir l'amortissement et le principe de linearité.
2. Calculer le taux d'amortissement et l'annuité constante.
3. Calculer l'amortissement cumulé et la VNC à la fin de l'année N+2.
4. Passer l'écriture comptable de l'amortissement de l'année N (compte 6811 dotations, 2815 amortissements).`
      ),
      hints: [
        M("Taux $= 100/\text{durée}$ ; annuité $=$ valeur d'origine $\times$ taux."),
      ],
      solution: M(
String.raw`1. L'amortissement est la constatation comptable de la dépréciation irréversible d'une immobilisation. En linéaire, la charge est répartie également sur la durée d'utilisation.
2. Taux $= 100/5 = 20\%$. Annuité $= 120\,000 \times 20\% = 24\,000$ DH.
3. Cumul après 3 ans (N, N+1, N+2) $= 3 \times 24\,000 = 72\,000$ DH. VNC $= 120\,000 - 72\,000 = 48\,000$ DH.
4. Écriture au 31/12/N :
- Débit 6811 Dotations aux amortissements : $24\,000$
- Crédit 2815 Amortissements des immobilisations corporelles : $24\,000$`
      ),
    },
    medium: {
      title: M("Amortissement dégressif"),
      statement: M(
String.raw`Une machine acquise le 1er janvier N pour $100\,000$ DH HT est amortie de façon dégressive sur $5$ ans. Le coefficient dégressif est de $2$.
1. Calculer le taux dégressif.
2. Calculer les annuités des années N, N+1 et N+2.
3. Calculer la VNC à la fin de N+2.
4. Expliquer pourquoi l'amortissement dégressif est plus favorable fiscalement au début.`
      ),
      hints: [
        M("Taux dégressif $=$ taux linéaire $\times$ coefficient ; l'annuité se calcule sur la VNC de début d'année."),
      ],
      solution: M(
String.raw`1. Taux linéaire $= 100/5 = 20\%$ ; taux dégressif $= 20\% \times 2 = 40\%$.
2. Année N : $100\,000 \times 40\% = 40\,000$ DH. VNC fin N $= 60\,000$.
Année N+1 : $60\,000 \times 40\% = 24\,000$ DH. VNC fin N+1 $= 36\,000$.
Année N+2 : $36\,000 \times 40\% = 14\,400$ DH (supérieure à la linéaire sur la durée restante $36\,000/3 = 12\,000$).
3. VNC fin N+2 $= 36\,000 - 14\,400 = 21\,600$ DH.
4. Les annuités dégressives sont plus élevées les premières années : la charge fiscale est réduite tôt, ce qui améliore la trésorerie au démarrage et compense le risque de dépréciation rapide.`
      ),
    },
    hard: {
      title: M("Provisions pour créances douteuses et stocks"),
      statement: M(
String.raw`À la clôture de l'exercice N, une entreprise dispose de deux informations :
- un client doit $60\,000$ DH TTC, dont le recouvrement est incertain ; une provision de $40\%$ est estimée nécessaire ;
- un stock de marchandises de $80\,000$ DH a une valeur probable de réalisation de $60\,000$ DH.
1. Définir la provision et expliquer la différence entre dépréciation certaine et probable.
2. Calculer la provision pour dépréciation du client et celle du stock.
3. Passer les écritures de dotation aux provisions au 31/12/N (comptes 6594 et 3942/3911).
4. Indiquer l'effet de ces provisions sur le résultat de l'exercice N et sur le bilan.`
      ),
      hints: [
        M("Provision client $= 60\,000 \times 40\%$ ; provision stock $= 80\,000 - 60\,000$."),
      ],
      solution: M(
String.raw`1. Une provision constate une dépréciation ou une perte probable à la clôture. L'amortissement concerne une dépréciation certaine et irréversible liée à l'utilisation du temps, tandis que la provision couvre un risque ou une perte éventuelle mais probable.
2. Provision client $= 60\,000 \times 40\% = 24\,000$ DH. Provision stock $= 80\,000 - 60\,000 = 20\,000$ DH.
3. Écritures au 31/12/N :
- Débit 6594 Dotations aux provisions pour dépréciation des créances : $24\,000$ ; Crédit 3942 Provisions pour dépréciation des clients : $24\,000$.
- Débit 6594 Dotations aux provisions pour dépréciation des stocks : $20\,000$ ; Crédit 3911 Provisions pour dépréciation des marchandises : $20\,000$.
4. Les dotations sont des charges : elles diminuent le résultat de N de $44\,000$ DH. Au bilan, l'actif est présenté en valeur nette (créances et stocks diminués) et les provisions figurent au passif ou en déduction de l'actif.`
      ),
    },
  },
  {
    slug: "gestion-regularisation-analyse-financiere",
    subject: "gestion",
    level: "2bac",
    filieres: ECO,
    easy: {
      title: M("Régularisation des charges et produits"),
      statement: M(
String.raw`Le 1er septembre N, une entreprise paie une prime d'assurance de $24\,000$ DH pour $12$ mois. L'exercice comptable se clôture le 31 décembre N.
1. Définir la régularisation et le principe d'indépendance des exercices.
2. Calculer la charge d'assurance de l'exercice N et la charge à report sur N+1.
3. Passer l'écriture de régularisation au 31/12/N (compte 3491 charges à reporter).
4. Expliquer l'effet de cette régularisation sur le résultat de N.`
      ),
      hints: [
        M("Charge N $= 24\,000 \times 4/12$."),
      ],
      solution: M(
String.raw`1. La régularisation consiste à rattacher à chaque exercice les charges et produits qui le concernent réellement, en respectant le principe d'indépendance des exercices.
2. Charge de l'exercice N (septembre à décembre = 4 mois) $= 24\,000 \times 4/12 = 8\,000$ DH. Charge à reporter sur N+1 $= 24\,000 - 8\,000 = 16\,000$ DH.
3. Écriture au 31/12/N :
- Débit 3491 Charges à reporter : $16\,000$
- Crédit 6142 Charges d'assurance : $16\,000$
4. La prime payée en N est de $24\,000$ DH ; en neutralisant $16\,000$, le résultat de N ne supporte que $8\,000$ DH : le résultat n'est pas sous-évalué.`
      ),
    },
    medium: {
      title: M("Fonds de roulement, BFR et trésorerie nette"),
      statement: M(
String.raw`Le bilan d'une entreprise au 31/12/N donne : capitaux propres $500$ ; dettes financières stables $300$ ; immobilisations nettes $550$ ; stocks $250$ ; créances clients $300$ ; disponibilités $50$ ; dettes fournisseurs $250$ ; dettes à court terme $150$.
1. Calculer le fonds de roulement financier (FR), le besoin en fonds de roulement d'exploitation (BFR) et la trésorerie nette (TN).
2. Vérifier la relation $TN = FR - BFR$.
3. Calculer le ratio de liquidité générale (actif circulant / dettes à court terme) et interpréter.
4. Proposer une interprétation de la situation financière de l'entreprise.`
      ),
      hints: [
        M("FR $=$ ressources stables $-$ emplois stables ; BFR $=$ stocks $+$ clients $-$ fournisseurs."),
      ],
      solution: M(
String.raw`1. Ressources stables $= 500 + 300 = 800$ ; FR $= 800 - 550 = 250$ DH. BFR $= 250 + 300 - 250 = 300$ DH. TN $=$ disponibilités $-$ dettes financières à court terme $= 50 - 150 = -100$ DH.
2. On vérifie : $FR - BFR = 250 - 300 = -50$ DH. En effet, la trésorerie nette vaut aussi : disponibilités $-$ dettes financières à court terme $= 50 - (150 - 50) = -50$ DH.
3. Ratio de liquidité générale $= \dfrac{600}{400} = 1{,}5 > 1$ : l'actif circulant couvre les dettes à court terme, mais une part importante est constituée de stocks.
4. Le FR positif ($250$) finance une partie du BFR, mais le BFR ($300$) est supérieur au FR : la trésorerie est négative ($-50$) et l'entreprise dépend de découverts bancaires. Il faut réduire les stocks et les délais clients, ou augmenter les ressources stables.`
      ),
    },
    hard: {
      title: M("Seuil de rentabilité et levier opérationnel"),
      statement: M(
String.raw`Une entreprise réalise un chiffre d'affaires de $2\,000\,000$ DH. Ses charges variables représentent $60\%$ du chiffre d'affaires et ses charges fixes s'élèvent à $600\,000$ DH.
1. Calculer la marge sur coût variable et le taux de marge sur coût variable.
2. Calculer le résultat d'exploitation et le seuil de rentabilité.
3. Calculer la marge de sécurité et le levier opérationnel.
4. Si le chiffre d'affaires baisse de $10\%$, quel sera le nouveau résultat ? Commenter.`
      ),
      hints: [
        M("Seuil $=$ charges fixes / taux de marge sur coût variable ; levier $=$ marge / résultat."),
      ],
      solution: M(
String.raw`1. Charges variables $= 60\% \times 2\,000\,000 = 1\,200\,000$. Marge sur coût variable $= 2\,000\,000 - 1\,200\,000 = 800\,000$ DH ; taux $= 800\,000/2\,000\,000 = 40\%$.
2. Résultat $= 800\,000 - 600\,000 = 200\,000$ DH. Seuil de rentabilité $= 600\,000/0{,}40 = 1\,500\,000$ DH.
3. Marge de sécurité $= 2\,000\,000 - 1\,500\,000 = 500\,000$ DH (soit $25\%$ du CA). Levier opérationnel $= 800\,000/200\,000 = 4$.
4. Baisse de $10\%$ du CA $\Rightarrow$ baisse de $10\% \times 4 = 40\%$ du résultat : nouveau résultat $= 200\,000 \times 0{,}60 = 120\,000$ DH. Le levier de 4 amplifie fortement la variation du résultat : l'entreprise est vulnérable à une baisse d'activité.`
      ),
    },
  },
  {
    slug: "eoae-strategie-ressources-humaines",
    subject: "gestion",
    level: "2bac",
    filieres: ECO,
    easy: {
      title: M("Stratégie de l'entreprise et taux de rotation du personnel"),
      statement: M(
String.raw`L'entreprise Alpha a $200$ salariés au 1er janvier N. Pendant l'année, $20$ salariés ont quitté l'entreprise et $10$ ont été recrutés.
1. Définir la stratégie de l'entreprise et citer ses composantes.
2. Calculer le taux de rotation (turnover) du personnel.
3. Distinguer croissance interne et croissance externe.
4. Expliquer pourquoi un taux de rotation élevé est coûteux pour l'entreprise.`
      ),
      hints: [
        M("Taux de rotation $=$ départs / effectif moyen $\times 100$."),
      ],
      solution: M(
String.raw`1. La stratégie est l'ensemble des choix à long terme qui orientent l'entreprise : définition des activités (domaines d'activité), avantage concurrentiel (coût, différenciation, focalisation), mode de croissance et allocation des ressources.
2. Effectif moyen $\approx (200 + 190)/2 = 195$. Taux de rotation $= \dfrac{20}{195} \times 100 \approx 10{,}3\%$ (ou $20/200 = 10\%$).
3. La croissance interne se fait par l'investissement propre (nouvelles machines, nouveaux produits) ; la croissance externe se fait par l'acquisition d'autres entreprises (fusion, absorption).
4. Un turnover élevé entraîne des coûts de recrutement et de formation, une perte de compétences et de mémoire de l'entreprise, et baisse la productivité et le climat social.`
      ),
    },
    medium: {
      title: M("Coût du travail et gestion de la paie"),
      statement: M(
String.raw`Un salarié perçoit un salaire de base de $8\,000$ DH et une prime de rendement de $1\,000$ DH. Les cotisations salariales sont estimées à $6\%$ du salaire brut et les cotisations patronales à $18\%$ du salaire brut. L'impôt sur le revenu retenu est de $450$ DH.
1. Calculer le salaire brut.
2. Calculer les cotisations salariales et le salaire net.
3. Calculer le coût total du travail pour l'employeur.
4. Expliquer pourquoi l'entreprise distingue coût du travail et salaire net versé.`
      ),
      hints: [
        M("Salaire net $=$ brut $-$ cotisations salariales $-$ IR."),
      ],
      solution: M(
String.raw`1. Salaire brut $= 8\,000 + 1\,000 = 9\,000$ DH.
2. Cotisations salariales $= 6\% \times 9\,000 = 540$ DH. Salaire net $= 9\,000 - 540 - 450 = 8\,010$ DH.
3. Cotisations patronales $= 18\% \times 9\,000 = 1\,620$ DH. Coût total $= 9\,000 + 1\,620 = 10\,620$ DH.
4. Le salaire net est ce que perçoit le salarié ; le coût du travail est ce que supporte l'entreprise (brut + charges patronales). L'écart (cotisations sociales) finance la protection sociale.`
      ),
    },
    hard: {
      title: M("Diagnostic RH et plan d'action"),
      statement: M(
String.raw`Chez Beta (effectif $300$), le taux d'absentéisme est de $5\%$, le turnover de $12\%$ et le budget de formation de $150\,000$ DH. Le taux de rotation moyen du secteur est de $7\%$.
1. Calculer le coût de la formation par salarié.
2. Analyser les indicateurs sociaux par rapport au secteur et identifier les risques.
3. Proposer un plan d'action RH avec au moins trois mesures.
4. Expliquer comment évaluer l'impact de ce plan.`
      ),
      hints: [
        M("Comparez le turnover de l'entreprise au taux du secteur, puis reliez absentéisme et turnover."),
      ],
      solution: M(
String.raw`1. Budget formation par salarié $= 150\,000/300 = 500$ DH/salarié.
2. Le turnover ($12\%$) est supérieur de $5$ points au secteur ($7\%$) et l'absentéisme ($5\%$) est élevé : cela peut indiquer un climat social dégradé, une rémunération ou des conditions de travail peu compétitives, un déficit de formation et un risque de perte de savoir-faire et de surcoûts de recrutement.
3. Plan d'action : (a) mener des entretiens de départ et un diagnostic des causes ; (b) améliorer la rémunération et les conditions de travail, développer les perspectives de carrière ; (c) renforcer la formation et l'intégration des nouvelles recrues ; (d) développer le télétravail, la reconnaissance et le dialogue social ; (e) suivre les indicateurs chaque trimestre.
4. Évaluation : suivre l'évolution du turnover, de l'absentéisme, des coûts de recrutement, de la productivité et de la satisfaction (enquête), avec comparaison avant/après sur 12 à 24 mois.`
      ),
    },
  },
  {
    slug: "gestion-1bac-comptabilite",
    subject: "gestion",
    level: "1bac",
    filieres: ECO,
    easy: {
      title: M("Le bilan : actif, passif et équilibre comptable"),
      statement: M(
String.raw`Une entreprise présente au 31/12/N : un local de $200\,000$ DH, un stock de marchandises de $50\,000$ DH, une banque de $70\,000$ DH, un capital de $180\,000$ DH, un emprunt bancaire de $100\,000$ DH et une dette fournisseur de $40\,000$ DH.
1. Définir le bilan et citer ses deux grandes parties.
2. Classer ces éléments en actif et passif.
3. Calculer le total de l'actif et du passif ; vérifier l'équilibre.
4. Énoncer l'équation comptable fondamentale.`
      ),
      hints: [
        M("Actif $=$ ce que l'entreprise possède ; passif $=$ ce qu'elle doit (capitaux propres et dettes)."),
      ],
      solution: M(
String.raw`1. Le bilan est un tableau qui décrit à une date donnée le patrimoine de l'entreprise : les emplois (actif) et les ressources (passif).
2. Actif : local $200\,000$, stock $50\,000$, banque $70\,000$. Passif : capital $180\,000$, emprunt $100\,000$, fournisseur $40\,000$.
3. Total actif $= 200\,000 + 50\,000 + 70\,000 = 320\,000$ DH. Total passif $= 180\,000 + 100\,000 + 40\,000 = 320\,000$ DH. Le bilan est équilibré.
4. $\text{Actif} = \text{Passif}$ (capitaux propres $+$ dettes) $=$ emplois $=$ ressources.`
      ),
    },
    medium: {
      title: M("Compte de résultat et formation du bénéfice"),
      statement: M(
String.raw`Une entreprise réalise un chiffre d'affaires de $400\,000$ DH. Ses achats de marchandises consommés s'élèvent à $180\,000$ DH, ses autres charges à $80\,000$ DH et ses produits financiers à $10\,000$ DH.
1. Définir les charges et les produits.
2. Calculer le résultat d'exploitation et le résultat net avant impôt.
3. Calculer le taux de marge nette (résultat net / chiffre d'affaires).
4. Expliquer comment le résultat modifie le bilan.`
      ),
      hints: [
        M("Résultat $=$ produits $-$ charges."),
      ],
      solution: M(
String.raw`1. Les charges diminuent le résultat (consommations, services, amortissements) ; les produits l'augmentent (ventes, produits financiers, subventions).
2. Résultat d'exploitation $= 400\,000 - 180\,000 - 80\,000 = 140\,000$ DH. Résultat net avant impôt $= 140\,000 + 10\,000 = 150\,000$ DH.
3. Taux de marge nette $= \dfrac{150\,000}{400\,000} \times 100 = 37{,}5\%$.
4. Un résultat bénéficiaire augmente les capitaux propres au passif du bilan (bénéfice non distribué) et/ou la trésorerie à l'actif ; une perte réduit les capitaux propres.`
      ),
    },
    hard: {
      title: M("Écritures comptables et TVA"),
      statement: M(
String.raw`Une entreprise soumise à une TVA de $20\%$ effectue les opérations suivantes en N :
- achat de marchandises pour $20\,000$ DH HT à crédit ;
- vente de marchandises pour $30\,000$ DH HT à crédit.
1. Calculer les montants TTC de l'achat et de la vente.
2. Passer les écritures au journal (comptes 611 achats, 3456 TVA récupérable, 441 fournisseurs ; 3421 clients, 711 ventes, 4455 TVA facturée).
3. Calculer la TVA due à l'État.
4. Calculer le résultat de l'exercice et expliquer pourquoi la TVA n'est pas une charge pour l'entreprise.`
      ),
      hints: [
        M("TVA $=$ HT $\times 20\%$ ; TVA due $=$ TVA facturée $-$ TVA récupérable."),
      ],
      solution: M(
String.raw`1. Achat TTC $= 20\,000 \times 1{,}20 = 24\,000$ DH ; vente TTC $= 30\,000 \times 1{,}20 = 36\,000$ DH.
2. Journal :
- Achat : Débit 611 Achats de marchandises $20\,000$ ; Débit 3456 TVA récupérable $4\,000$ ; Crédit 441 Fournisseurs $24\,000$.
- Vente : Débit 3421 Clients $36\,000$ ; Crédit 711 Ventes de marchandises $30\,000$ ; Crédit 4455 TVA facturée $6\,000$.
3. TVA due $= 6\,000 - 4\,000 = 2\,000$ DH.
4. Résultat $= 30\,000 - 20\,000 = 10\,000$ DH (bénéfice). La TVA est collectée pour l'État puis récupérée sur les achats : elle est neutre pour l'entreprise et ne constitue pas un produit ni une charge.`
      ),
    },
  },
];

export const EXERCISES_ECO: ExerciseItem[] = specs.flatMap(buildExercises);
