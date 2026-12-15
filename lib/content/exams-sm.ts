import type { MockExam } from "../types";

// Sciences Mathématiques (SM-A / SM-B) — épreuves nationales 2022-2024.
// Mathématiques SM et Physique-Chimie SM, en français uniquement.
// Chaque grille fait 20 points et suit la structure officielle de l'épreuve.
export const SM_NATIONAL_EXAMS: MockExam[] = [
  {
    id: "math-sm-national-2022",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Mathématiques SM · National 2022", ar: "الرياضيات · الوطني 2022 (علوم رياضية)", dar: "Maths SM · National 2022" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 7. Une seule question par barème ; aucun document autorisé. Répondre en français.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Exercice 1 (7 pts) — Algèbre.** On considère dans $\mathbb{Z}$ l'équation $15x+10y=1$ d'inconnues $x,y\in\mathbb{Z}$.

1. Montrer que $15$ et $10$ ne sont pas premiers entre eux.
2. En déduire que l'équation n'a aucune solution.
3. Résoudre dans $\mathbb{Z}$ l'équation $15x+10y=5$.`,
        solution: String.raw`**Barème :** pgcd 2 pts · impossibilité 2 pts · résolution 3 pts.

1. $\text{pgcd}(15,10)=5\neq1$ : ils ne sont pas premiers entre eux.
2. $15x+10y=5(3x+2y)$ est toujours un multiple de $5$, donc ne peut pas valoir $1$. Aucune solution.
3. L'équation équivaut à $3x+2y=1$. Une solution particulière : $x_0=1,\ y_0=-1$ (car $3-2=1$). Toutes les solutions : $x=1+2k,\ y=-1-3k,\ k\in\mathbb{Z}$.

> Réflexe : toujours diviser par le pgcd avant Bézout.`,
      },
      {
        points: 7,
        prompt: String.raw`**Exercice 2 (7 pts) — Analyse.** Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x)=e^x-x-1$.

1. Calculer $f'(x)$ et dresser le tableau de variations de $f$.
2. En déduire le signe de $f$ sur en justifiant par l'étude.
3. Montrer que l'équation $f(x)=0$ admet une unique solution.`,
        solution: String.raw`**Barème :** dérivée et variations 3 pts · signe 2 pts · unicité 2 pts.

1. $f'(x)=e^x-1$, nulle en $x=0$, négative avant, positive après. $f$ décroît sur $]-\infty,0]$ puis croît sur $[0,+\infty[$.
2. Minimum $f(0)=1-0-1=0$, donc $f(x)\ge0$ pour tout $x$, avec égalité seulement en $x=0$.
3. L'unique zéro est $x=0$ : $f$ positive strictement ailleurs.

> $e^x\ge1+x$ sur tout $\mathbb{R}$ : inégalité classique à retenir.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 3 (6 pts) — Espaces vectoriels.** Dans $\mathbb{R}^3$ muni de sa base canonique, on pose $u=(1,2,1)$, $v=(2,1,0)$ et $w=(3,3,1)$.

1. Montrer que $w=u+v$.
2. La famille $(u,v)$ est-elle libre ? génératrice de $\mathbb{R}^3$ ? Justifier.
3. Le vecteur $(1,0,2)$ appartient-il au plan engendré par $u$ et $v$ ?`,
        solution: String.raw`**Barème :** relation 2 pts · liberté/génération 2 pts · appartenance 2 pts.

1. $u+v=(3,3,1)=w$.
2. $u$ et $v$ ne sont pas proportionnels ⇒ famille libre. Deux vecteurs ne peuvent engendrer $\mathbb{R}^3$ (dimension 3) ⇒ non génératrice.
3. $a u+b v=(1,0,2)$ donne $a+2b=1,\ 2a+b=0,\ a=2$. De la 3e $a=2$, puis $b=-4$ par la 2e, mais alors $a+2b=-6\neq1$ : système incompatible, $(1,0,2)\notin\text{Vect}(u,v)$.

> Dimension : k vecteurs libres engendrent un espace de dimension k.`,
      },
    ],
  },
  {
    id: "math-sm-national-2023",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Mathématiques SM · National 2023", ar: "الرياضيات · الوطني 2023 (علوم رياضية)", dar: "Maths SM · National 2023" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 7. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Exercice 1 (7 pts) — Probabilités.** Une urne contient 3 boules rouges et 2 noires indiscernables. On tire successivement sans remise 2 boules. Soit $X$ le nombre de boules rouges tirées.

1. Déterminer la loi de $X$.
2. Calculer $E(X)$ et $V(X)$.`,
        solution: String.raw`**Barème :** loi 4 pts · espérance et variance 3 pts.

1. $P(X=0)=\dfrac{\binom{2}{2}}{\binom{5}{2}}=\dfrac1{10}$ ; $P(X=1)=\dfrac{\binom31\binom21}{10}=\dfrac6{10}$ ; $P(X=2)=\dfrac{\binom32}{10}=\dfrac3{10}$.
2. $E(X)=0\cdot0{,}1+1\cdot0{,}6+2\cdot0{,}3=1{,}2$. $E(X^2)=0{,}6+4\cdot0{,}3=1{,}8$, donc $V(X)=1{,}8-1{,}44=0{,}36$.

> Hypergéométrique sans remise : coefficients binomiaux au numérateur et dénominateur.`,
      },
      {
        points: 7,
        prompt: String.raw`**Exercice 2 (7 pts) — Structures.** Soit $(E,*)$ le groupe multiplicatif $(\mathbb{Q}^*,\times)$.

1. Vérifier que tout rationnel non nul admet un symétrique.
2. Montrer que $H=\{2^n\; ;\; n\in\mathbb{Z}\}$ est un sous-groupe de $(E,*)$ en utilisant le critère.
3. $H$ est-il un sous-groupe de $(\mathbb{Q},+)$ ? Justifier.`,
        solution: String.raw`**Barème :** groupe 2 pts · sous-groupe 3 pts · cas additif 2 pts.

1. Pour $a=p/q\neq0$, le symétrique est $q/p$ et $a\cdot(q/p)=1$.
2. $H$ contient $1=2^0$, est stable : $2^n\cdot2^m=2^{n+m}\in H$, et stable par inverse : $(2^n)^{-1}=2^{-n}\in H$.
3. Non : pour $+$, $1/2\in\mathbb{Q}$ n'est dans aucune classe $2^n$ entière... en fait $2^n+2^m$ n'est pas une puissance de 2 en général ($1+2=3\notin H$).

> Le critère de sous-groupe évite de revérifier associativité et neutre.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 3 (6 pts) — Arithmétique.** Résoudre dans $\mathbb{Z}$ le système de congruences :
$$\begin{cases} x\equiv2\pmod 3 \\ x\equiv3\pmod 5 \end{cases}$$`,
        solution: String.raw`**Barème :** recherche 3 pts · forme générale 3 pts.

Les nombres $\equiv2\pmod3$ : $2,5,8,11,14,17,\dots$ Parmi eux, ceux $\equiv3\pmod5$ : $8$ ($8=5+3$). Donc $x\equiv8\pmod{15}$ par le théorème chinois ($3$ et $5$ premiers entre eux) : $x=8+15k,\ k\in\mathbb{Z}$.

> Deux modules premiers entre eux : solution unique modulo le produit.`,
      },
    ],
  },
  {
    id: "math-sm-national-2024",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Mathématiques SM · National 2024", ar: "الرياضيات · الوطني 2024 (علوم رياضية)", dar: "Maths SM · National 2024" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 7. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Exercice 1 (7 pts) — Analyse.** Soit $f(x)=\ln(1+x)$ pour $x>-1$.

1. Calculer $f'(x)$ et $\lim_{x\to0^+}$ de $\dfrac{f(x)}{x}$.
2. Montrer que pour $x>0$, $x-\dfrac{x^2}{2}<\ln(1+x)<x$.
3. En déduire $\lim_{x\to0}\dfrac{\ln(1+x)-x}{x^2}$.`,
        solution: String.raw`**Barème :** dérivée et limite 3 pts · encadrement 2 pts · limite 2 pts.

1. $f'(x)=\dfrac1{1+x}$ ; $f'(0)=1$ donc la limite vaut $1$ (taux d'accroissement).
2. $g(x)=\ln(1+x)-x+\dfrac{x^2}{2}$ a $g'(x)=\dfrac{x^2}{1+x}\ge0$ et $g(0)=0$ ⇒ $g\ge0$ d'où la minoration ; la majoration vient de $h(x)=x-\ln(1+x)$, $h'(x)=\dfrac{x}{1+x}\ge0$.
3. Encadrer $\dfrac{\ln(1+x)-x}{x^2}$ entre $-1/2$ et $0$ puis passer à la limite… en fait par développement $\ln(1+x)=x-x^2/2+o(x^2)$, la limite vaut $-1/2$.

> Développements limités : $\ln(1+x)$, $e^x$, $\sin x$ sont des classiques SM.`,
      },
      {
        points: 7,
        prompt: String.raw`**Exercice 2 (7 pts) — Probabilités conditionnelles.** Un test médical détecte une maladie présente chez $2\%$ de la population. Le test est positif dans $95\%$ des cas malades et dans $3\%$ des cas sains.

Calculer la probabilité qu'une personne testée positive soit réellement malade.`,
        solution: String.raw`**Barème :** arbre/formule 4 pts · calcul 3 pts.

Soit $M$ « malade », $T^+$ « test positif ». $P(M)=0{,}02$, $P_{M}(T^+)=0{,}95$, $P_{\bar M}(T^+)=0{,}03$.

$$P_M(T^+)=\frac{0{,}02\times0{,}95}{0{,}02\times0{,}95+0{,}98\times0{,}03}=\frac{0{,}019}{0{,}019+0{,}0294}=\frac{0{,}019}{0{,}0484}\approx0{,}39.$$

Soit environ $39\%$ : le taux de base faible explique le résultat.

> Bayes : toujours écrire la formule avant les nombres.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 3 (6 pts) — Espaces vectoriels.** Dans $\mathbb{R}^2$, soit $F=\{(x,y)\in\mathbb{R}^2\; ;\; 2x-y=0\}$.

1. Montrer que $F$ est un sous-espace vectoriel.
2. Déterminer une base de $F$ et sa dimension.
3. Le vecteur $(3,6)$ appartient-il à $F$ ?`,
        solution: String.raw`**Barème :** sous-espace 3 pts · base 2 pts · appartenance 1 pt.

1. $(0,0)\in F$ ; si $2x-y=0$ et $2x'-y'=0$, alors $2(x+x')-(y+y')=0$ et $2(\lambda x)-\lambda y=0$ : stabilité par somme et produit scalaire.
2. $y=2x$ donc $F=\text{Vect}((1,2))$ : base $((1,2))$, dimension $1$.
3. $2\times3-6=0$ : oui, $(3,6)=3(1,2)\in F$.

> Une équation homogène définit toujours un sous-espace.`,
      },
    ],
  },
  {
    id: "pc-sm-national-2022",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Physique-Chimie SM · National 2022", ar: "الفيزياء والكيمياء · الوطني 2022 (علوم رياضية)", dar: "PC SM · National 2022" },
    durationMin: 120,
    totalPoints: 20,
    instructionsFr: "Durée : 2 heures — Coefficient : 7. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Chimie (7 pts).** On dose $V_a=20\ \text{mL}$ d'acide éthanoïque par de la soude $C_b=0{,}10\ \text{mol/L}$ ; équivalence $V_b=15\ \text{mL}$.

1. Écrire l'équation.
2. Calculer $C_a$.
3. pH à l'équivalence : inférieur, égal ou supérieur à 7 ? Justifier.`,
        solution: String.raw`**Barème :** équation 2 pts · calcul 3 pts · pH 2 pts.

1. $CH_3COOH+OH^-\to CH_3COO^-+H_2O$.
2. $C_aV_a=C_bV_b\Rightarrow C_a=\dfrac{0{,}10\times15}{20}=0{,}075\ \text{mol/L}$.
3. À l'équivalence, l'éthanoate $CH_3COO^-$ est une base faible : $pH>7$.

> Acide faible + base forte ⇒ équivalence basique.`,
      },
      {
        points: 7,
        prompt: String.raw`**Physique — Mécanique (7 pts).** Un solide de masse $m=2\ \text{kg}$ glisse sans frottement sur un plan incliné d'angle $\alpha=30°$. Partant du repos, il parcourt $L=10\ \text{m}$ le long du plan ($g=10\ \text{m/s}^2$).

1. Calculer son accélération.
2. Calculer sa vitesse en bas du plan (deux méthodes si possible).`,
        solution: String.raw`**Barème :** accélération 3 pts · vitesse 4 pts.

1. $a=g\sin\alpha=10\times0{,}5=5\ \text{m/s}^2$.
2. Énergie cinétique : $v^2=2aL=2\times5\times10=100$ ⇒ $v=10\ \text{m/s}$. Vérification énergétique : $mgL\sin\alpha=\frac12mv^2\Rightarrow v=\sqrt{2gL\sin\alpha}=10\ \text{m/s}$.

> Sans frottement, PFD et conservation d'énergie donnent le même résultat.`,
      },
      {
        points: 6,
        prompt: String.raw`**Physique — Électricité (6 pts).** Un générateur de force électromotrice $E=12\ \text{V}$ et de résistance interne $r=2\ \Omega$ débite dans une résistance $R=4\ \Omega$.

1. Calculer l'intensité dans le circuit.
2. Calculer la tension aux bornes de $R$ et la puissance dissipée dans $r$.`,
        solution: String.raw`**Barème :** intensité 2 pts · tension 2 pts · puissance 2 pts.

1. $I=\dfrac{E}{R+r}=\dfrac{12}{6}=2\ \text{A}$.
2. $U_R=RI=8\ \text{V}$ ; $P_r=rI^2=2\times4=8\ \text{W}$.

> $E=U_R+rI$ : la f.é.m. se partage entre charge et pertes internes.`,
      },
    ],
  },
  {
    id: "pc-sm-national-2023",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Physique-Chimie SM · National 2023", ar: "الفيزياء والكيمياء · الوطني 2023 (علوم رياضية)", dar: "PC SM · National 2023" },
    durationMin: 120,
    totalPoints: 20,
    instructionsFr: "Durée : 2 heures — Coefficient : 7. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Chimie organique (7 pts).** L'éthanol $CH_3CH_2OH$ est oxydé ménagée par le dichromate en milieu acide.

1. Nommer le produit obtenu en oxydation ménagée, et l'écrire.
2. Quelle difficulté rencontre-on en oxydation pour obtenir l'aldéhyde pur ?`,
        solution: String.raw`**Barème :** produit 4 pts · difficulté 3 pts.

1. L'éthanal $CH_3CHO$ + $H_2O$ : $3\,CH_3CH_2OH+Cr_2O_7^{2-}+8H^+\to3\,CH_3CHO+2Cr^{3+}+7H_2O$.
2. L'aldéhyde est plus oxydable que l'alcool : il faut distiller l'éthanal au fur et à mesure pour éviter sa sur-oxydation en acide éthanoïque.

> Oxydation ménagée : alcool primaire → aldéhyde, avec distillation.`,
      },
      {
        points: 7,
        prompt: String.raw`**Physique — Ondes (7 pts).** Une onde sinusoïdale de période $T=2{,}0\ \text{ms}$ se propage à la célérité $c=340\ \text{m/s}$.

1. Calculer sa fréquence et sa longueur d'onde.
2. Un obstacle de $0{,}20\ \text{m}$ est-il atteint par diffraction notable ? Justifier.`,
        solution: String.raw`**Barème :** fréquence et λ 4 pts · diffraction 3 pts.

1. $f=1/T=500\ \text{Hz}$ ; $\lambda=c/f=340/500=0{,}68\ \text{m}$.
2. $\lambda=0{,}68\ \text{m} > 0{,}20\ \text{m}$ : la diffraction est marquée, l'onde contourne nettement l'obstacle.

> Diffraction notable si l'ouverture/obstacle est de l'ordre de λ ou plus petit.`,
      },
      {
        points: 6,
        prompt: String.raw`**Chimie — Dosage (6 pts).** Titrage d'une solution de $HCl$ ($C_a$ inconnue, $V_a=10\ \text{mL}$) par $NaOH$ à $0{,}20\ \text{mol/L}$, équivalence $V_b=8{,}0\ \text{mL}$.

Calculer $C_a$ et le pH initial (avant ajout de base) si $C_a$ est la concentration trouvée.`,
        solution: String.raw`**Barème :** concentration 3 pts · pH 3 pts.

$C_a=\dfrac{0{,}20\times8{,}0}{10}=0{,}16\ \text{mol/L}$. Acide fort : $[H_3O^+]=C_a=0{,}16$, d'où $pH=-\log_{10}(0{,}16)\approx0{,}80$.

> Acide fort : dissociation totale, $[H_3O^+]=C_a$.`,
      },
    ],
  },
  {
    id: "pc-sm-national-2024",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Physique-Chimie SM · National 2024", ar: "الفيزياء والكيمياء · الوطني 2024 (علوم رياضية)", dar: "PC SM · National 2024" },
    durationMin: 120,
    totalPoints: 20,
    instructionsFr: "Durée : 2 heures — Coefficient : 7. Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Chimie (7 pts).** Suivi d'une réaction $A+B\to$ par conductimétrie : le tableau donne $\sigma$ en fonction de $t$.

1. Rappeler pourquoi $\sigma$ est proportionnelle à l'avancement.
2. À $t=0$, $\sigma_0=12\ \text{mS}$ ; à la fin, $\sigma_\infty=4\ \text{mS}$. Calculer l'avancement relatif à $t$ où $\sigma=8\ \text{mS}$.`,
        solution: String.raw`**Barème :** justification 3 pts · calcul 4 pts.

1. Les ions mobiles disparaissant/apparaissant modifient la conductivité proportionnellement à leurs concentrations, donc à l'avancement.
2. Taux d'avancement $\tau=\dfrac{\sigma_0-\sigma}{\sigma_0-\sigma_\infty}=\dfrac{12-8}{12-4}=\dfrac12$ : réaction à moitié accomplie.

> Conductimétrie : lecture directe de l'avancement par interpolation.`,
      },
      {
        points: 7,
        prompt: String.raw`**Physique — Mécanique (7 pts).** Un projectile est lancé à $v_0=20\ \text{m/s}$ sous un angle de $30°$ ($g=10\ \text{m/s}^2$, départ au sol).

1. Écrire les équations horaires $x(t)$, $y(t)$.
2. Calculer la portée.`,
        solution: String.raw`**Barème :** équations 4 pts · portée 3 pts.

1. $v_{0x}=v_0\cos30°=10\sqrt3$, $v_{0y}=10$. $x=10\sqrt3\,t$ ; $y=10t-5t^2$.
2. $y=0\Rightarrow t=2\ \text{s}$ (hors départ). Portée $x(2)=20\sqrt3\approx34{,}6\ \text{m}$.

> Portée $=\dfrac{v_0^2\sin(2\alpha)}{g}$ : ici $400\times\sin60°/10$.`,
      },
      {
        points: 6,
        prompt: String.raw`**Physique — Radioactivité (6 pts).** Un échantillon contient $N_0=8{,}0\times10^{20}$ noyaux, de demi-vie $T=12\ \text{h}$.

Combien de noyaux reste-t-il après $36\ \text{h}$ ? Quelle fraction s'est désintégrée ?`,
        solution: String.raw`**Barème :** calcul 4 pts · fraction 2 pts.

$36\ \text{h}=3T$ : $N=N_0/2^3=1{,}0\times10^{20}$ noyaux. Fraction désintégrée : $1-\dfrac18=\dfrac78=87{,}5\%$.

> Après n demi-vies, il reste $N_0/2^n$.`,
      },
    ],
  },
  {
    id: "si-smb-national-2022",
    subject: "si",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Sciences de l'Ingénieur SM-B · National 2022", ar: "علوم المهندس · الوطني 2022 (SM-B)", dar: "SI SM-B · National 2022" },
    durationMin: 120,
    totalPoints: 20,
    instructionsFr: "Durée : 2 heures — Coefficient : 7 (SM-B). Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Analyse fonctionnelle (7 pts).** Pour un vélo cargo électrique :

1. Établir la bête à cornes (à qui, sur quoi, dans quel but).
2. Citer deux fonctions de service principales ou contraintes liées au milieu extérieur.`,
        solution: String.raw`**Barème :** bête à cornes 4 pts · fonctions 3 pts.

1. À qui : l'utilisateur (cycliste/artisan) ; sur qui/quoi : le cycliste et la charge à transporter ; dans quel but : déplacer des personnes/charges en milieu urbain avec assistance.
2. FP : transporter une charge utile ; FC : résister aux intempéries, respecter le code de la route, s'adapter au gabarit urbain.

> La bête à cornes précède tout choix de solution technique.`,
      },
      {
        points: 7,
        prompt: String.raw`**Chaîne d'énergie (7 pts).** Un moteur reçoit $P_{abs}=600\ \text{W}$ et fournit $P_{ut}=450\ \text{W}$ sur un pignon $Z_1=18$ dents entraînant $Z_2=54$ dents.

1. Calculer le rendement et les pertes.
2. Calculer le rapport de réduction et l'effet sur la vitesse et le couple.`,
        solution: String.raw`**Barème :** rendement 4 pts · rapport 3 pts.

1. $\eta=450/600=0{,}75$ ; pertes $=150\ \text{W}$ (chaleur, bruit).
2. $r=Z_1/Z_2=1/3$ : vitesse divisée par 3, couple multiplié par 3 (hors pertes).

> Réduction : moins vite, plus fort.`,
      },
      {
        points: 6,
        prompt: String.raw`**Chaîne d'information (6 pts).** Un système automatisé lit un capteur de position TOR, décide par automate et actionne un moteur.

Identifier les blocs Acquérir / Traiter / Communiquer et expliquer la boucle fermée si un capteur de retour est ajouté.`,
        solution: String.raw`**Barème :** blocs 3 pts · boucle 3 pts.

Acquérir : capteur TOR ; Traiter : automate (programme) ; Communiquer/ Agir : commande moteur, signalisation IHM. Avec capteur de retour, la mesure réelle est comparée à la consigne : la partie commande corrige (boucle fermée / asservissement).

> Sans retour d'information, le système est en boucle ouverte.`,
      },
    ],
  },
  {
    id: "si-smb-national-2023",
    subject: "si",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Sciences de l'Ingénieur SM-B · National 2023", ar: "علوم المهندس · الوطني 2023 (SM-B)", dar: "SI SM-B · National 2023" },
    durationMin: 120,
    totalPoints: 20,
    instructionsFr: "Durée : 2 heures — Coefficient : 7 (SM-B). Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Chaîne d'énergie (7 pts).** Une batterie alimente un actionneur : $P_{abs}=800\ \text{W}$, rendement global de la chaîne $\eta=0{,}65$.

1. Calculer la puissance utile à la sortie.
2. Où se situent les pertes les plus probables ?`,
        solution: String.raw`**Barème :** calcul 3 pts · pertes 4 pts.

1. $P_{ut}=0{,}65\times800=520\ \text{W}$ (pertes $280\ \text{W}$).
2. Conversion électromécanique (moteur), transmission (frottements) et distribution (effet Joule).

> $\eta_{global}$ est le produit des rendements de chaque bloc.`,
      },
      {
        points: 7,
        prompt: String.raw`**Chaîne d'information (7 pts).** Différence entre capteur TOR et capteur analogique : donner un exemple de chacun et le rôle du CAN.`,
        solution: String.raw`**Barème :** TOR 2 pts · analogique 3 pts · CAN 2 pts.

TOR (tout ou rien) : capteur de fin de course, interrupteur — deux états. Analogique : capteur de température/force, valeur continue proportionnelle. Le CAN numérise ce signal pour l'automate.

> TOR = 0/1 ; analogique = valeur mesurée en continu.`,
      },
      {
        points: 6,
        prompt: String.raw`**Analyse fonctionnelle (6 pts).** Qu'est-ce qu'un critère et un niveau dans le cahier des charges fonctionnel ? Illustrer par la fonction « transporter une charge ».`,
        solution: String.raw`**Barème :** définitions 3 pts · illustration 3 pts.

Critère : grandeur mesurable pour vérifier la fonction (masse transportée en kg). Niveau : valeur exigée (ex. charge ≥ 80 kg). Le couple critère+niveau rend l'exigence vérifiable au banc d'essai.

> Sans niveau chiffré, le CDCF n'est pas un contrat.`,
      },
    ],
  },
  {
    id: "si-smb-national-2024",
    subject: "si",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Sciences de l'Ingénieur SM-B · National 2024", ar: "علوم المهندس · الوطني 2024 (SM-B)", dar: "SI SM-B · National 2024" },
    durationMin: 120,
    totalPoints: 20,
    instructionsFr: "Durée : 2 heures — Coefficient : 7 (SM-B). Répondre en français uniquement.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Analyse fonctionnelle (7 pts).** Pour une trottinette électrique pliable, établir le diagramme des interacteurs : milieu extérieur et éléments qui y sont liés.`,
        solution: String.raw`**Barème :** milieu extérieur 4 pts · interacteurs 3 pts.

Milieu extérieur : utilisateur, route/chaussée, environnement (pluie, vent), réseau électrique (recharge), réglementation. Interacteurs liés : utilisateur (conduire, plier), chaussée (rouler), secteur (alimenter), autorité (circuler).

> Le diagramme des interacteurs = produit au centre de son milieu extérieur.`,
      },
      {
        points: 7,
        prompt: String.raw`**Chaîne d'énergie (7 pts).** Pignon moteur $Z_1=12$ dents à $N_e=3000\ \text{tr/min}$ menant $Z_2=60$ dents.

Calculer la vitesse de sortie $N_s$.`,
        solution: String.raw`**Barème :** formule 3 pts · calcul 4 pts.

$N_s=N_e\times\dfrac{Z_1}{Z_2}=3000\times\dfrac{12}{60}=600\ \text{tr/min}$.

> $N_s Z_s = N_e Z_e$ : produit constant le long de la chaîne.`,
      },
      {
        points: 6,
        prompt: String.raw`**Chaîne d'information (6 pts).** Rôle de l'IHM et de la communication dans un système automatisé moderne : citer deux exemples.`,
        solution: String.raw`**Barème :** IHM 3 pts · communication 3 pts.

IHM : écran tactile opérateur, boutons, voyants (dialogue local). Communication : supervision réseau, journalisation, maintenance à distance — le système informe et reçoit des consignes.

> Acquérir → Traiter → Communiquer : l'IHM est le visage de la partie commande.`,
      },
    ],
  },
];
