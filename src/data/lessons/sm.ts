import type { Lesson } from "../../../lib/types";

// Sciences Mathématiques (SM-A / SM-B) — enseignement en français uniquement.
// Contenu volontairement en français, sans version arabe (خيار عربي).
const SM = ["sm"] as Lesson["tracks"];

export const SM_LESSONS: Lesson[] = [
  {
    slug: "sm-structures-algebriques",
    subject: "math",
    levels: ["2bac"],
    tracks: SM,
    title: { fr: "Structures algébriques : groupes, anneaux, corps", ar: "البنى الجبرية: الزمر والحلقات والحقول", dar: "Structures algébriques" },
    summary: { fr: "Lois de composition, groupe, sous-groupe, anneau, corps et exemples concrets.", ar: "قوانين التركيب والزمرة والزمرة الجزئية والحلقة والحقل مع أمثلة.", dar: "Groupes, anneaux, corps" },
    minutes: 25,
    module: "Algèbre — SM",
    examTag: "National",
    chunks: [
      { title: "Loi de composition interne", body: String.raw`Une loi de composition interne sur un ensemble $E$ est une application $E\times E\to E$. Elle est **associative** si $a*(b*c)=(a*b)*c$ pour tous $a,b,c\in E$. L'élément neutre $e$ vérifie $a*e=e*a=a$. Un symétrique de $a$ est $a'$ tel que $a*a'=a'*a=e$.`, checkpoint: { q: "L'élément neutre e vérifie :", options: ["a*e=e*a=a pour tout a", "a*e=0", "a*e=a' ", "e n'existe jamais"], answer: 0, explain: "Par définition, e est neutre si a*e=e*a=a." } },
      { title: "Groupe et sous-groupe", body: String.raw`$(E,*)$ est un **groupe** si $*$ est associative, possède un neutre et chaque élément admet un symétrique. Exemples : $(\mathbb{Z},+)$, $(\mathbb{R}^*,\times)$, $(\mathbb{Z}/n\mathbb{Z},+)$. Pour vérifier qu'un sous-ensemble $H$ est un sous-groupe, on utilise le critère : $H$ non vide, stable par $*$ et par le symétrique.`, checkpoint: { q: "Pour montrer que H est un sous-groupe, il suffit (critère) de vérifier :", options: ["H non vide, stable par * et par le symétrique", "H contient 0", "H est infini", "H est un intervalle"], answer: 0, explain: "C'est le critère usuel de sous-groupe." } },
      { title: "Anneaux et corps", body: String.raw`Un **anneau** $(A,+,\times)$ a deux lois : $+$ groupe commutatif, $\times$ associative, distributivité. Un **corps** est un anneau commutatif où tout élément non nul a un inverse pour $\times$ : exemples $\mathbb{Q},\mathbb{R},\mathbb{C}$. $\mathbb{Z}$ est un anneau mais **pas** un corps.`, checkpoint: { q: "Lequel est un corps ?", options: ["ℚ", "ℤ", "ℕ", "2ℤ"], answer: 0, explain: "Dans ℚ, tout rationnel non nul a un inverse rationnel." } },
      { title: "Ordre d'un élément, exemples (Z/nZ)", body: String.raw`Dans $\mathbb{Z}/5\mathbb{Z}$, les classes de $2$ : $2^1=2,\ 2^2=4,\ 2^3=3,\ 2^4=1$. L'**ordre** de $2$ pour la multiplication est $4$, car $2^4=1$ et aucun exposant plus petit ne donne $1$. Calculer les puissances modulo $n$ est un réflexe d'examen SM.`, checkpoint: { q: "Dans ℤ/5ℤ, l'ordre de 2 (multiplication) est :", options: ["4", "2", "5", "3"], answer: 0, explain: "2^4=16≡1 (mod 5), et 2^1,2^2,2^3 ≠ 1." } },
    ],
    extra: [
      { q: "Un groupe abélien est un groupe dont la loi est :", options: ["Commutative", "Associative seulement", "Sans neutre", "Idempotente"], answer: 0, explain: "Abélien = commutatif." },
      { q: "Dans (ℝ*,×), le symétrique de a est :", options: ["1/a", "-a", "0", "a²"], answer: 0, explain: "a × (1/a) = 1, le neutre de ×." },
    ],
  },
  {
    slug: "sm-arithmetique-z",
    subject: "math",
    levels: ["2bac"],
    tracks: SM,
    title: { fr: "Arithmétique dans Z", ar: "الحسابيات في ℤ", dar: "Arithmétique dans Z" },
    summary: { fr: "Divisibilité, pgcd, ppcm, théorème de Bézout, nombres premiers et congruences.", ar: "القابلية للقسمة، القاسم المشترك الأكبر، نظرية بيزو والأعداد الأولية.", dar: "Divisibilité, Bézout, pgcd" },
    minutes: 25,
    module: "Algèbre — SM",
    examTag: "National",
    chunks: [
      { title: "Divisibilité et division euclidienne", body: String.raw`$a$ divise $b$ ($a\mid b$) s'il existe $k\in\mathbb{Z}$ avec $b=ak$. Division euclidienne : pour $a\in\mathbb{Z}, b\neq0$, il existe **uniques** $q,r$ tels que $a=bq+r$ avec $0\le r<|b|$. Le reste oriente tout l'exercice.`, checkpoint: { q: "Dans la division de 37 par 6, le reste est :", options: ["1, car 37 = 6×6 + 1", "6", "0", "12"], answer: 0, explain: "37 = 36 + 1, et 0 ≤ 1 < 6." } },
      { title: "PGCD, PPCM et Bézout", body: String.raw`Le **pgcd** est le plus grand diviseur commun ; le **ppcm** le plus petit multiple commun non nul. Relation : $\text{pgcd}(a,b)\times\text{ppcm}(a,b)=|ab|$. **Bézout** : $\text{pgcd}(a,b)=1$ si et seulement s'il existe $u,v\in\mathbb{Z}$ avec $au+bv=1$. L'algorithme d'Euclide calcule le pgcd par divisions successives.`, checkpoint: { q: "pgcd(12,18) × ppcm(12,18) vaut :", options: ["216", "72", "36", "6"], answer: 0, explain: "pgcd=6, ppcm=36, produit = 216 = 12×18." } },
      { title: "Nombres premiers", body: String.raw`Un entier $p>1$ est **premier** si ses seuls diviseurs positifs sont $1$ et $p$. Deux entiers de pgcd $1$ sont **premiers entre eux** : alors $a\mid bc$ implique $a\mid b$ ou $a\mid c$ (lemme de Gauss), socle des congruences et des équations.`, checkpoint: { q: "Lequel est premier ?", options: ["17", "21", "27", "33"], answer: 0, explain: "17 n'a que les diviseurs 1 et 17." } },
      { title: "Congruences — réflexe d'examen", body: String.raw`$a\equiv b\pmod{n}$ signifie que $n$ divise $a-b$. On peut additionner et multiplier des deux côtés. Exemple : $2^{10}\pmod 5$. Comme $2^4=16\equiv1$, $2^{10}=2^8\cdot2^2\equiv1\cdot4\equiv4\pmod5$. Réduire les exposants via Fermat ($a^{p-1}\equiv1$ si $p$ premier ne divise pas $a$) termine l'exercice.`, checkpoint: { q: "2^10 modulo 5 vaut :", options: ["4", "2", "0", "1"], answer: 0, explain: "2^4≡1 (mod 5), donc 2^10 = 2^8·2^2 ≡ 4." } },
    ],
    extra: [
      { q: "Deux entiers a, b sont premiers entre eux si :", options: ["pgcd(a,b)=1", "a=b", "a+b est premier", "l'un divise l'autre"], answer: 0, explain: "Définition : pgcd = 1." },
      { q: "L'identité de Bézout sert à :", options: ["Résoudre au+bv=1", "Factoriser un polynôme", "Calculer une limite", "Dessiner une courbe"], answer: 0, explain: "C'est l'outil des équations linéaires dans ℤ." },
    ],
  },
  {
    slug: "sm-espaces-vectoriels",
    subject: "math",
    levels: ["2bac"],
    tracks: SM,
    title: { fr: "Espaces vectoriels", ar: "الفضاءات المتجهة", dar: "Espaces vectoriels" },
    summary: { fr: "Sous-espace, famille libre/liée, base, dimension et coordonnées.", ar: "فضاء جزئي، عائلة حرة ومقيدة، أساس وبعد وإحداثيات.", dar: "Bases, dimension, familles" },
    minutes: 25,
    module: "Algèbre — SM",
    examTag: "National",
    chunks: [
      { title: "Sous-espace vectoriel", body: String.raw`Un sous-ensemble $F$ de $E$ est un **sous-espace vectoriel** si pour tous $u,v\in F$ et $\lambda\in\mathbb{R}$ : $u+v\in F$ et $\lambda u\in F$. Critère pratique : vérifier ces deux stabilités. Une droite par l'origine dans $\mathbb{R}^2$ est un sous-espace ; une droite ne passant pas par l'origine ne l'est **pas**.`, checkpoint: { q: "Lequel est un sous-espace de ℝ² ?", options: ["{(x,y) : y=2x}", "{(x,y) : y=2x+1}", "{(x,y) : x²+y²=1}", "{(x,y) : x>0}"], answer: 0, explain: "y=2x passe par l'origine et est stable par combinaisons linéaires." } },
      { title: "Famille libre, liée, génératrice", body: String.raw`Une famille $(u_1,\dots,u_n)$ est **libre** si $\sum\lambda_i u_i=0$ implique tous les $\lambda_i=0$ ; sinon elle est **liée**. Elle est **génératrice** si tout vecteur est combinaison linéaire des $u_i$. Dans $\mathbb{R}^2$, deux vecteurs non proportionnels forment une base.`, checkpoint: { q: "((1,0),(0,1)) dans ℝ² est :", options: ["Une base (libre et génératrice)", "Liée", "Ni libre ni génératrice", "Vide"], answer: 0, explain: "Base canonique de ℝ²." } },
      { title: "Base et dimension", body: String.raw`Une **base** est une famille libre et génératrice. La **dimension** de $E$ est le nombre de vecteurs de toute base : $\dim\mathbb{R}^n=n$. Si $\dim F=k$, il faut exactement $k$ vecteurs libres pour engendrer $F$. Compter les paramètres libres donne souvent la dimension.`, checkpoint: { q: "La dimension de ℝ³ est :", options: ["3", "2", "0", "9"], answer: 0, explain: "dim ℝⁿ = n." } },
      { title: "Coordonnées dans une base", body: String.raw`Si $\mathcal{B}=(e_1,\dots,e_n)$ est une base, tout $u$ s'écrit de façon **unique** $u=x_1e_1+\cdots+x_ne_n$ : les $x_i$ sont ses **coordonnées**. Exemple : $u=(3,1)$ dans la base $((1,1),(1,-1))$ : $u=a(1,1)+b(1,-1)$ donne $a+b=3,\ a-b=1$, donc $a=2,\ b=1$.`, checkpoint: { q: "Dans la base ((1,1),(1,-1)), (3,1) a pour coordonnées :", options: ["(2,1)", "(1,1)", "(3,1)", "(1,2)"], answer: 0, explain: "2(1,1)+1(1,-1)=(3,1)." } },
    ],
    extra: [
      { q: "Une famille de 3 vecteurs dans ℝ² est toujours :", options: ["Liée", "Libre", "Une base", "Génératrice"], answer: 0, explain: "Plus de vecteurs que la dimension ⇒ liée." },
      { q: "L'ensemble nul {0} est :", options: ["Un sous-espace vectoriel", "Jamais un espace", "De dimension 1", "Une base de ℝ"], answer: 0, explain: "Il est stable par addition et multiplication scalaire." },
    ],
  },
  {
    slug: "sm-probabilites-avance",
    subject: "math",
    levels: ["2bac"],
    tracks: SM,
    title: { fr: "Probabilités avancées (SM)", ar: "الاحتمالات المتقدمة", dar: "Probabilités avancées" },
    summary: { fr: "Variables aléatoires, espérance, variance, loi binomiale et conditionnement.", ar: "المتغيرات العشوائية، الأمل والتجاين والتوزيع الثنائي والاحتمال الشرطي.", dar: "Espérance, variance, binomiale" },
    minutes: 25,
    module: "Probabilités — SM",
    examTag: "National",
    chunks: [
      { title: "Variable aléatoire discrète", body: String.raw`Une **variable aléatoire** $X$ prend des valeurs $x_i$ avec des probabilités $p_i=P(X=x_i)$, $\sum p_i=1$. **Espérance** : $E(X)=\sum x_ip_i$. **Variance** : $V(X)=E\big((X-E(X))^2\big)=E(X^2)-E(X)^2$, et l'écart-type est $\sigma=\sqrt{V(X)}$.`, checkpoint: { q: "Si X vaut 0 avec proba 1/2 et 4 avec proba 1/2, E(X) vaut :", options: ["2", "4", "0", "16"], answer: 0, explain: "E(X)=0×1/2+4×1/2=2." } },
      { title: "Loi binomiale", body: String.raw`Répéter $n$ fois une épreuve de probabilité $p$ de succès, indépendante : $X\sim\mathcal{B}(n,p)$, $P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$. Alors $E(X)=np$ et $V(X)=np(1-p)$. Exemple : $n=5,\ p=0{,}2$ ⇒ $E(X)=1$.`, checkpoint: { q: "Pour X ~ B(10 ; 0,3), E(X) vaut :", options: ["3", "0,3", "10", "7"], answer: 0, explain: "E(X)=np=10×0,3=3." } },
      { title: "Probabilité conditionnelle", body: String.raw`$P_A(B)=\dfrac{P(A\cap B)}{P(A)}$ si $P(A)>0$ : probabilité de $B$ **sachant** $A$. Formule des probabilités totales : $P(B)=\sum_i P(A_i)P_{A_i}(B)$ quand les $A_i$ forment une partition. Bayes met à jour une probabilité après observation.`, checkpoint: { q: "P(A∩B)=0,1 et P(A)=0,25. P_A(B) vaut :", options: ["0,4", "0,025", "2,5", "0,35"], answer: 0, explain: "0,1 / 0,25 = 0,4." } },
      { title: "Indépendance et inégalités", body: String.raw`$A$ et $B$ sont **indépendantes** si $P(A\cap B)=P(A)P(B)$. Pour une variable quelconque, l'inégalité de Bienaymé–Tchebychev borne les écarts : $P(|X-E(X)|\ge k\sigma)\le 1/k^2$. Ces outils suffisent pour les questions SM de probabilités avancées.`, checkpoint: { q: "A et B indépendantes, P(A)=0,5, P(B)=0,4. P(A∩B) vaut :", options: ["0,2", "0,9", "0,5", "0"], answer: 0, explain: "Produit des probabilités : 0,5×0,4=0,2." } },
    ],
    extra: [
      { q: "La variance de X ~ B(n,p) vaut :", options: ["np(1-p)", "np", "p(1-p)", "n²p"], answer: 0, explain: "Formule de la loi binomiale." },
      { q: "E(aX+b) vaut :", options: ["aE(X)+b", "abE(X)", "E(X)+a+b", "a+b"], answer: 0, explain: "Linéarité de l'espérance." },
    ],
  },
];

export const SI_SMB_LESSONS: Lesson[] = [
  {
    slug: "si-analyse-fonctionnelle",
    subject: "si",
    levels: ["2bac"],
    tracks: SM,
    title: { fr: "SI — Analyse fonctionnelle", ar: "علوم المهندس: التحليل الوظيفي", dar: "SI — Analyse fonctionnelle" },
    summary: { fr: "Bête à cornes, diagramme FAST, fonctions de service et cahier des charges (SM-B).", ar: "تحليل وظيفي وبنية وظيفية ونظامة وظيفية ودفتر التحملات.", dar: "Fonctions de service, FAST" },
    minutes: 20,
    module: "SI — SM-B",
    examTag: "National",
    chunks: [
      { title: "Bête à cornes", body: String.raw`La **bête à cornes** répond à trois questions : **À qui** le produit rend-il service ? **Sur qui / quoi** agit-il ? **Dans quel but** ? Exemple (vélo) : à l'usager, sur le cycliste et la route, pour se déplacer. Elle borne le produit avant tout choix technique.`, checkpoint: { q: "La bête à cornes sert à :", options: ["Préciser à qui, sur quoi, dans quel but", "Calculer un effort", "Choisir un matériau", "Programmer un automate"], answer: 0, explain: "Elle définit le service rendu avant la solution." } },
      { title: "Fonctions de service et FAST", body: String.raw`Une **fonction de service** (FP1, FC1…) exprime un service attendu, sans forme imposée. Le diagramme **FAST** décompose chaque fonction en sous-fonctions (« comment ? ») jusqu'aux solutions techniques. Il relie besoin → fonctions → solutions.`, checkpoint: { q: "Dans FAST, « comment ? » mène aux :", options: ["Solutions techniques", "Prix de vente", "Couleurs", "Normes uniquement"], answer: 0, explain: "On descend de la fonction vers la solution." } },
      { title: "Cahier des charges fonctionnel", body: String.raw`Le **CDCF** liste les fonctions de service avec leurs **critères** (avec quoi mesurer) et leurs **niveaux** (valeurs, ex. : masse ≤ 12 kg). C'est le contrat vérifiable entre le demandeur et le concepteur.`, checkpoint: { q: "Un niveau dans le CDCF est :", options: ["Une valeur mesurable attendue", "Un logo sur le produit", "Un nom de fournisseur", "Une couleur libre"], answer: 0, explain: "Critère + niveau = exigence vérifiable." } },
    ],
    extra: [
      { q: "Une fonction de service principale (FP) :", options: ["Traduit le service rendu à l'utilisateur", "Décrit un composant précis", "Est un prix", "Est une norme"], answer: 0, explain: "FP = raison d'être du produit." },
      { q: "Le diagramme des interacteurs montre :", options: ["Milieu extérieur et fonctions de service", "Le circuit électrique", "La géométrie des pièces", "Le code programme"], answer: 0, explain: "Il place le produit face à son milieu extérieur." },
    ],
  },
  {
    slug: "si-chaine-energie",
    subject: "si",
    levels: ["2bac"],
    tracks: SM,
    title: { fr: "SI — Chaîne d'énergie", ar: "علوم المهندس: سلسلة الطاقة", dar: "SI — Chaîne d'énergie" },
    summary: { fr: "Alimenter, distribuer, convertir, transmettre, agir : bilan de puissance (SM-B).", ar: "تغذية وتوزيع وتحويل ونقل طاقة وفعل وحصيلة قدرة.", dar: "Alimenter, convertir, transmettre" },
    minutes: 20,
    module: "SI — SM-B",
    examTag: "National",
    chunks: [
      { title: "Les cinq blocs", body: String.raw`La **chaîne d'énergie** : **Alimenter** (source, batterie) → **Distribuer** (interrupteur, variateur) → **Convertir** (moteur : électrique → mécanique) → **Transmettre** (engrenages, courroie) → **Agir** (déplacer, chauffer…). Chaque bloc transforme ou transporte l'énergie.`, checkpoint: { q: "Un moteur appartient au bloc :", options: ["Convertir", "Alimenter", "Distribuer", "Agir"], answer: 0, explain: "Il convertit l'énergie électrique en mécanique." } },
      { title: "Bilan de puissance et rendement", body: String.raw`Le **rendement** $\eta=\dfrac{P_{utile}}{P_{absorbée}}\le1$. Exemple : moteur recevant $1000\ \text{W}$ et fournissant $800\ \text{W}$ ⇒ $\eta=0{,}8$ et $200\ \text{W}$ sont perdus (chaleur). Additionner les puissances des blocs repère où l'énergie se perd.`, checkpoint: { q: "P absorbée 500 W, P utile 400 W. Le rendement vaut :", options: ["0,8", "1,25", "0,2", "900"], answer: 0, explain: "η = 400/500 = 0,8." } },
      { title: "Transmettre : rapport de réduction", body: String.raw`Pour deux pignons de nombres de dents $Z_1$ (moteur) et $Z_2$ (récepteur), le rapport de réduction est $r=\dfrac{Z_1}{Z_2}$ : la vitesse de sortie vaut $N_s=r\,N_e$. Avec $Z_1=20,\ Z_2=60$, $r=1/3$ : le récepteur tourne trois fois moins vite, avec un couple trois fois plus grand.`, checkpoint: { q: "Z1=15, Z2=45. Le rapport vaut :", options: ["1/3", "3", "60", "30"], answer: 0, explain: "r = 15/45 = 1/3." } },
    ],
    extra: [
      { q: "La batterie d'un système relève du bloc :", options: ["Alimenter", "Transmettre", "Convertir", "Agir sur le milieu"], answer: 0, explain: "Elle fournit l'énergie." },
      { q: "Un rendement supérieur à 1 est :", options: ["Impossible physiquement", "Normal", "Une erreur de mesure tolérée", "Le signe d'un corps parfait"], answer: 0, explain: "P_utile ≤ P_absorbée : η ≤ 1." },
    ],
  },
  {
    slug: "si-chaine-information",
    subject: "si",
    levels: ["2bac"],
    tracks: SM,
    title: { fr: "SI — Chaîne d'information", ar: "علوم المهندس: سلسلة الإخبار", dar: "SI — Chaîne d'information" },
    summary: { fr: "Acquérir, traiter, communiquer : capteurs, automate et retour d'information (SM-B).", ar: "اقتناء ومعالجة وإرسال وإرجاع المعلومة وحلقة مغلقة.", dar: "Capteurs, automate, communication" },
    minutes: 20,
    module: "SI — SM-B",
    examTag: "National",
    chunks: [
      { title: "Acquérir : les capteurs", body: String.raw`**Acquérir** : un **capteur** mesure une grandeur (température, position, force) et la convertit en signal électrique exploitable. Un capteur **TOR** donne un état tout-ou-rien ; un capteur **analogique** donne une valeur continue, lue via un CAN.`, checkpoint: { q: "Un capteur TOR donne :", options: ["Un état 0 ou 1", "Une tension proportionnelle continue", "Un texte", "Une image"], answer: 0, explain: "TOR = tout ou rien (deux états)." } },
      { title: "Traiter : partie commande", body: String.raw`**Traiter** : l'**automate** (ou microcontrôleur) lit les entrées, exécute le programme (algorigramme) et commande les actionneurs. L'organigramme décrit les étapes : lire → décider → agir → communiquer.`, checkpoint: { q: "La partie commande est un :", options: ["Automate programmable", "Moteur", "Pignon", "Batterie"], answer: 0, explain: "Elle traite l'information et décide." } },
      { title: "Communiquer et boucle fermée", body: String.raw`**Communiquer** : afficher (IHM), transmettre à un réseau (bus), journaliser. Le **retour d'information** ramène la mesure vers la partie commande : c'est la **boucle fermée** (asservissement), qui corrige l'écart entre consigne et valeur réelle.`, checkpoint: { q: "La boucle fermée sert à :", options: ["Corriger l'écart consigne/mesure", "Supprimer les capteurs", "Alimenter le moteur", "Choisir les engrenages"], answer: 0, explain: "Régulation : mesurer, comparer, corriger." } },
    ],
    extra: [
      { q: "L'IHM sert à :", options: ["Dialoguer avec l'opérateur (clavier, écran)", "Convertir l'énergie", "Transmettre un couple", "Stocker la pièce"], answer: 0, explain: "Interface Homme-Machine." },
      { q: "Un CAN (convertisseur analogique-numérique) :", options: ["Transforme un signal analogique en nombre", "Commande un moteur", "Mesure une température", "Affiche un message"], answer: 0, explain: "Il numérise la mesure du capteur." },
    ],
  },
];
