import type { Lesson } from "../types";

export const LESSONS_EXTRA_2BAC: Lesson[] = [
  {
    slug: "math-integrales",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: {
      fr: "Intégrales et primitives",
      ar: "التكامل والدوال الأصلية",
      dar: "Les intégrales w primitives",
    },
    summary: {
      fr: "Calculer une primitive, une intégrale définie et l'aire sous une courbe.",
      ar: "حساب دالة أصلية، تكامل محدد والمساحة تحت المنحنى.",
      dar: "7seb primitive, intégrale w l'aire ta7t l'moun7ana.",
    },
    minutes: 6,
    module: "Analyse",
    fiche: { fr: "- Qu'est-ce qu'une primitive ? : $F$ est une **primitive** de $f$ sur un intervalle si $F' = f$ sur cet intervalle.\n- Intégrale définie et aire : Si $F$ est une primitive de $f$, alors :\n- Valeur moyenne et intégration par parties : La **valeur moyenne** de $f$ sur $[a,b]$ est :", ar: "7seb primitive, intégrale w l'aire ta7t l'moun7ana." },
    chunks: [
      {
        title: "Qu'est-ce qu'une primitive ?",
        body: String.raw`$F$ est une **primitive** de $f$ sur un intervalle si $F' = f$ sur cet intervalle.

Toute fonction continue sur un intervalle admet des primitives, et deux primitives diffèrent d'une **constante**.

Les primitives à connaître :

| $f(x)$ | $F(x)$ |
| --- | --- |
| $x^n$ | $\dfrac{x^{n+1}}{n+1}$ |
| $\dfrac{1}{x}$ | $\ln|x|$ |
| $e^x$ | $e^x$ |
| $\cos x$ | $\sin x$ |

> Réflexe : dérive ta réponse. Si tu retrouves $f$, la primitive est juste.`,
        checkpoint: {
          q: "Une primitive de $f(x) = 3x^2$ est :",
          options: ["$6x$", "$x^3$", "$x^3 + 5$", "$3x^3$"],
          answer: 1,
          explain:
            "La dérivée de $x^3$ est $3x^2$. $x^3+5$ est aussi une primitive, mais la question demande une primitive : $x^3$ suffit.",
        },
      },
      {
        title: "Intégrale définie et aire",
        body: String.raw`Si $F$ est une primitive de $f$, alors :

$$\int_a^b f(x)\,dx = F(b) - F(a)$$

Cette intégrale mesure l'**aire algébrique** entre la courbe et l'axe des abscisses : positive au-dessus de l'axe, négative en dessous.

Exemple :

$$\int_0^2 x\,dx = \left[\frac{x^2}{2}\right]_0^2 = 2$$

**Propriétés utiles** : linéarité, relation de Chasles $\int_a^b = \int_a^c + \int_c^b$, et positivité si $f \ge 0$.`,
        checkpoint: {
          q: "$\int_1^3 2x\,dx$ vaut :",
          options: ["$4$", "$8$", "$9$", "$6$"],
          answer: 1,
          explain:
            "Une primitive de $2x$ est $x^2$, donc $\int_1^3 2x\,dx = 3^2 - 1^2 = 8$.",
        },
      },
      {
        title: "Valeur moyenne et intégration par parties",
        body: String.raw`La **valeur moyenne** de $f$ sur $[a,b]$ est :

$$\bar f = \frac{1}{b-a}\int_a^b f(x)\,dx$$

**Intégration par parties** :

$$\int_a^b u'v = [uv]_a^b - \int_a^b uv'$$

On la choisit quand le produit mélange deux familles : $x e^x$, $x \ln x$, $x \cos x$.

> Astuce examen : choisis $u'$ parmi ce que tu sais primitiver facilement ($e^x$, $\cos x$, $1$).`,
        checkpoint: {
          q: "Pour calculer $\int x e^x\,dx$, on pose plutôt :",
          options: [
            "$u' = x$ et $v = e^x$",
            "$u' = e^x$ et $v = x$",
            "$u' = xe^x$ et $v = 1$",
            "aucune intégration par parties",
          ],
          answer: 1,
          explain:
            "On primitive $e^x$ en $u'$ et on dérive $x$ en $v'$ : le $x$ disparaît dans la seconde intégrale.",
        },
      },
    ],
    extra: [
      {
        q: "Deux primitives d'une même fonction diffèrent :",
        options: ["d'un facteur", "d'une constante", "d'un signe", "jamais"],
        answer: 1,
        explain: "Elles ont la même dérivée, donc elles diffèrent d'une constante.",
      },
      {
        q: "Si $f \ge 0$ sur $[a,b]$, alors $\int_a^b f$ est :",
        options: ["négative", "nulle", "positive", "indéfinie"],
        answer: 2,
        explain: "L'aire sous une courbe positive est positive.",
      },
    ],
  },
  {
    slug: "math-probabilites",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Probabilités conditionnelles",
      ar: "الاحتمالات الشرطية",
      dar: "Les probabilités conditionnelles",
    },
    summary: {
      fr: "Probabilité conditionnelle, arbre pondéré, indépendance et espérance.",
      ar: "الاحتمال الشرطي، الشجرة الموزونة، الاستقلال والأمل الرياضي.",
      dar: "Probabilité conditionnelle, arbre, indépendance w l'espérance.",
    },
    minutes: 6,
    module: "Probabilités & Statistiques",
    fiche: { fr: "- Probabilité conditionnelle : $P(A|B)$ est la probabilité de $A$ **sachant** que $B$ est réalisé :\n- Indépendance : Deux événements $A$ et $B$ sont **indépendants** si :\n- Variable aléatoire et espérance : Une **variable aléatoire** $X$ associe un nombre à chaque issue.", ar: "Probabilité conditionnelle, arbre, indépendance w l'espérance." },
    chunks: [
      {
        title: "Probabilité conditionnelle",
        body: String.raw`$P(A|B)$ est la probabilité de $A$ **sachant** que $B$ est réalisé :

$$P(A|B) = \frac{P(A \cap B)}{P(B)} \quad (P(B) \neq 0)$$

On en déduit la formule du produit :

$$P(A \cap B) = P(B) \times P(A|B)$$

**Arbre pondéré** : chaque branche porte une probabilité conditionnelle, et la probabilité d'un chemin est le **produit** des probabilités rencontrées.`,
        checkpoint: {
          q: "$P(B) = 0{,}5$ et $P(A \cap B) = 0{,}2$. Alors $P(A|B)$ vaut :",
          options: ["$0{,}1$", "$0{,}4$", "$0{,}7$", "$0{,}25$"],
          answer: 1,
          explain: "$P(A|B) = \\frac{0{,}2}{0{,}5} = 0{,}4$.",
        },
      },
      {
        title: "Indépendance",
        body: String.raw`Deux événements $A$ et $B$ sont **indépendants** si :

$$P(A \cap B) = P(A) \times P(B)$$

Autrement dit $P(A|B) = P(A)$ : savoir que $B$ est réalisé ne change rien pour $A$.

> Attention : « incompatibles » ($A \cap B = \emptyset$) et « indépendants » sont deux choses différentes. Deux événements incompatibles de probabilités non nulles ne sont jamais indépendants.`,
        checkpoint: {
          q: "$A$ et $B$ sont indépendants avec $P(A)=0{,}3$ et $P(B)=0{,}4$. $P(A\cap B)$ vaut :",
          options: ["$0{,}7$", "$0{,}12$", "$0{,}1$", "$0$"],
          answer: 1,
          explain: "Indépendance : $P(A\\cap B) = 0{,}3 \\times 0{,}4 = 0{,}12$.",
        },
      },
      {
        title: "Variable aléatoire et espérance",
        body: String.raw`Une **variable aléatoire** $X$ associe un nombre à chaque issue.

- **Espérance** : $E(X) = \sum x_i P(X = x_i)$ — c'est le gain moyen sur un grand nombre d'essais.
- **Variance** : $V(X) = E(X^2) - (E(X))^2$.

Un jeu est **équitable** si $E(X) = 0$ : en moyenne, on ne gagne ni ne perd rien.

> En examen, commence toujours par écrire la loi de probabilité sous forme de tableau.`,
        checkpoint: {
          q: "$X$ prend $0$ et $10$ avec $P(X=0)=0{,}8$ et $P(X=10)=0{,}2$. $E(X)$ vaut :",
          options: ["$5$", "$2$", "$8$", "$10$"],
          answer: 1,
          explain: "$E(X) = 0 \\times 0{,}8 + 10 \\times 0{,}2 = 2$.",
        },
      },
    ],
    extra: [
      {
        q: "Si $A$ et $B$ sont incompatibles, alors :",
        options: [
          "$P(A\\cap B) = P(A)P(B)$",
          "$P(A\\cap B) = 0$",
          "$P(A\\cup B) = 0$",
          "$A$ et $B$ sont indépendants",
        ],
        answer: 1,
        explain: "Incompatibles signifie qu'ils ne peuvent pas se réaliser ensemble.",
      },
      {
        q: "Un jeu est équitable lorsque :",
        options: ["$E(X) = 1$", "$E(X) = 0$", "$V(X) = 0$", "$P(X=0) = 0$"],
        answer: 1,
        explain: "L'espérance nulle signifie ni gain ni perte en moyenne.",
      },
    ],
  },
  {
    slug: "pc-dipole-rc",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Dipôle RC et constante de temps",
      ar: "ثنائي القطب RC والمدة الزمنية",
      dar: "Dipôle RC w constante de temps",
    },
    summary: {
      fr: "Charge et décharge d'un condensateur, constante de temps et énergie.",
      ar: "شحن وتفريغ المكثف، المدة الزمنية المميزة والطاقة.",
      dar: "Charge w décharge dyal condensateur, tau w l'énergie.",
    },
    minutes: 5,
    module: "Électricité",
    fiche: { fr: "- Le condensateur : Un condensateur stocke de la charge :\n- Réponse à un échelon : Lors de la charge sous une tension $E$, la tension suit :\n- Énergie emmagasinée : L'énergie stockée dans un condensateur est :", ar: "Charge w décharge dyal condensateur, tau w l'énergie." },
    chunks: [
      {
        title: "Le condensateur",
        body: String.raw`Un condensateur stocke de la charge :

$$q = C \times u_C$$

où $C$ est la capacité (farad, F) et $u_C$ la tension à ses bornes.

L'intensité du courant qui le traverse vaut :

$$i = \frac{dq}{dt} = C\frac{du_C}{dt}$$

**À retenir** : un condensateur s'oppose aux variations brusques de tension ; sa tension ne peut pas sauter instantanément.`,
        checkpoint: {
          q: "La charge d'un condensateur de $2\\,\\mu F$ sous $5\\,V$ est :",
          options: ["$10\\,\\mu C$", "$2{,}5\\,\\mu C$", "$0{,}4\\,\\mu C$", "$10\\,mC$"],
          answer: 0,
          explain: "$q = C u = 2\\times10^{-6} \\times 5 = 10\\,\\mu C$.",
        },
      },
      {
        title: "Réponse à un échelon",
        body: String.raw`Lors de la charge sous une tension $E$, la tension suit :

$$u_C(t) = E\left(1 - e^{-t/\tau}\right) \quad \text{avec} \quad \tau = RC$$

Lors de la décharge :

$$u_C(t) = E\,e^{-t/\tau}$$

**La constante de temps** $\tau = RC$ (en secondes) mesure la rapidité du phénomène : au bout de $\tau$, la charge a atteint environ 63 % de sa valeur finale ; au bout de $5\tau$, le régime permanent est atteint.`,
        checkpoint: {
          q: "Avec $R = 1\\,k\\Omega$ et $C = 1\\,\\mu F$, $\\tau$ vaut :",
          options: ["$1\\,ms$", "$1\\,s$", "$10\\,ms$", "$0{,}1\\,s$"],
          answer: 0,
          explain: "$\\tau = RC = 10^3 \\times 10^{-6} = 10^{-3}\\,s = 1\\,ms$.",
        },
      },
      {
        title: "Énergie emmagasinée",
        body: String.raw`L'énergie stockée dans un condensateur est :

$$E_C = \frac{1}{2} C u_C^2 = \frac{q^2}{2C}$$

Elle est restituée lors de la décharge : c'est le principe du flash d'appareil photo, du défibrillateur ou du filtrage d'alimentation.

> Piège classique : l'énergie dépend du **carré** de la tension. Doubler la tension quadruple l'énergie.`,
        checkpoint: {
          q: "Si on double la tension aux bornes d'un condensateur, son énergie :",
          options: ["double", "quadruple", "reste identique", "est divisée par 2"],
          answer: 1,
          explain: "$E_C$ est proportionnelle à $u_C^2$, donc elle est multipliée par 4.",
        },
      },
    ],
    extra: [
      {
        q: "Au bout de $\\tau$, la tension de charge atteint environ :",
        options: ["50 % de E", "63 % de E", "99 % de E", "100 % de E"],
        answer: 1,
        explain: "$1 - e^{-1} \\approx 0{,}63$, soit 63 % de la valeur finale.",
      },
      {
        q: "La tension aux bornes d'un condensateur :",
        options: [
          "peut varier instantanément",
          "ne peut pas varier instantanément",
          "est toujours nulle",
          "est toujours égale à E",
        ],
        answer: 1,
        explain: "La continuité de $u_C$ est une propriété fondamentale du condensateur.",
      },
    ],
  },
  {
    slug: "pc-acide-base",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Acides, bases et dosage",
      ar: "الأحماض والقواعد والمعايرة",
      dar: "Acides, bases w l'dosage",
    },
    summary: {
      fr: "pH, couples acide/base, réaction acido-basique et équivalence d'un dosage.",
      ar: "pH، الثنائيات حمض/قاعدة، التفاعل الحمضي القاعدي وتكافؤ المعايرة.",
      dar: "pH, couples acide/base w l'équivalence dyal dosage.",
    },
    minutes: 5,
    module: "Chimie",
    fiche: { fr: "- pH et couples acide/base : Le pH mesure l'acidité d'une solution :\n- Dosage et équivalence : Un **dosage** fait réagir une solution titrante de concentration connue avec la solution à doser.\n- Acide fort, acide faible : Un **acide fort** est totalement dissocié dans l'eau : $[H_3O^+] = C$, donc $pH = -\\log C$.", ar: "pH, couples acide/base w l'équivalence dyal dosage." },
    chunks: [
      {
        title: "pH et couples acide/base",
        body: String.raw`Le pH mesure l'acidité d'une solution :

$$pH = -\log\left[H_3O^+\right] \quad \text{et} \quad \left[H_3O^+\right] = 10^{-pH}$$

Un **acide** cède un proton $H^+$, une **base** le capte. Un couple s'écrit $AH/A^-$.

**Réaction acido-basique** : l'acide d'un couple réagit avec la base d'un autre couple.

> Une solution est acide si $pH < 7$, basique si $pH > 7$ (à 25 °C).`,
        checkpoint: {
          q: "Une solution de $pH = 3$ contient :",
          options: [
            "$10^{-3}\\,mol/L$ de $H_3O^+$",
            "$3\\,mol/L$ de $H_3O^+$",
            "$10^{3}\\,mol/L$ de $H_3O^+$",
            "aucun ion $H_3O^+$",
          ],
          answer: 0,
          explain: "$[H_3O^+] = 10^{-pH} = 10^{-3}\\,mol/L$.",
        },
      },
      {
        title: "Dosage et équivalence",
        body: String.raw`Un **dosage** fait réagir une solution titrante de concentration connue avec la solution à doser.

À l'**équivalence**, les quantités de matière sont dans les proportions stoechiométriques. Pour un acide fort et une base forte :

$$C_A V_A = C_B V_B$$

Le saut de pH à l'équivalence permet de repérer le volume équivalent sur la courbe $pH = f(V)$.`,
        checkpoint: {
          q: "$C_A = 0{,}1\\,mol/L$, $V_A = 20\\,mL$, $C_B = 0{,}2\\,mol/L$. $V_B$ à l'équivalence vaut :",
          options: ["$20\\,mL$", "$10\\,mL$", "$40\\,mL$", "$5\\,mL$"],
          answer: 1,
          explain: "$V_B = \\frac{C_A V_A}{C_B} = \\frac{0{,}1\\times20}{0{,}2} = 10\\,mL$.",
        },
      },
      {
        title: "Acide fort, acide faible",
        body: String.raw`Un **acide fort** est totalement dissocié dans l'eau : $[H_3O^+] = C$, donc $pH = -\log C$.

Un **acide faible** ne l'est que partiellement : le pH est plus élevé que $-\log C$, et une partie de l'acide reste sous forme $AH$.

**Indicateur coloré** : il change de couleur autour de sa zone de virage, choisie proche du pH à l'équivalence.

> Piège : pour un acide faible, écrire $pH = -\log C$ est faux. C'est l'erreur la plus fréquente au Bac.`,
        checkpoint: {
          q: "Pour une solution d'acide fort de concentration $C = 10^{-2}\\,mol/L$ :",
          options: ["$pH = 2$", "$pH = 12$", "$pH = 7$", "$pH = 10^{-2}$"],
          answer: 0,
          explain: "Acide fort : $pH = -\\log(10^{-2}) = 2$.",
        },
      },
    ],
    extra: [
      {
        q: "À l'équivalence d'un dosage :",
        options: [
          "le pH vaut toujours 7",
          "les réactifs sont dans les proportions stoechiométriques",
          "la solution devient basique",
          "la réaction s'arrête avant l'équivalence",
        ],
        answer: 1,
        explain:
          "L'équivalence est définie par les proportions stoechiométriques, pas par un pH fixé.",
      },
      {
        q: "Un acide de Brønsted est une espèce qui :",
        options: ["capte un proton", "cède un proton", "cède un électron", "capte un électron"],
        answer: 1,
        explain: "Acide = donneur de proton $H^+$.",
      },
    ],
  },
  {
    slug: "svt-immunologie",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Immunologie : soi et non-soi",
      ar: "المناعة: الذات واللاذات",
      dar: "L'immunologie: soi w non-soi",
    },
    summary: {
      fr: "Réponse immunitaire humorale et cellulaire, mémoire et VIH.",
      ar: "الاستجابة المناعية الخلطية والخلوية، الذاكرة المناعية وفيروس VIH.",
      dar: "Réponse humorale w cellulaire, mémoire immunitaire w VIH.",
    },
    minutes: 6,
    module: "Physiologie",
    fiche: { fr: "- Reconnaître le non-soi : L'organisme distingue le **soi** (ses propres molécules) du **non-soi** (agents pathogènes, greffons).\n- Réponse humorale et réponse cellulaire : **Réponse humorale** : les lymphocytes B se différencient en plasmocytes qui produisent des **anticorps** circulants. Elle neutralise les antigènes libres (t…\n- Le VIH et le SIDA : Le **VIH** infecte les lymphocytes T4, véritables chefs d'orchestre de la réponse immunitaire.", ar: "Réponse humorale w cellulaire, mémoire immunitaire w VIH." },
    chunks: [
      {
        title: "Reconnaître le non-soi",
        body: String.raw`L'organisme distingue le **soi** (ses propres molécules) du **non-soi** (agents pathogènes, greffons).

Cette reconnaissance repose sur des marqueurs de surface et sur les **antigènes**, molécules étrangères déclenchant une réponse immunitaire.

**Soi / non-soi** est la base de la tolérance de soi : quand elle est défaillante, des maladies auto-immunes apparaissent ; quand elle est contournée par un virus, l'infection s'installe.`,
        checkpoint: {
          q: "Un antigène est :",
          options: [
            "une molécule du soi",
            "une molécule étrangère reconnue par le système immunitaire",
            "un anticorps",
            "un globule rouge",
          ],
          answer: 1,
          explain: "L'antigène est la molécule du non-soi reconnue par les lymphocytes.",
        },
      },
      {
        title: "Réponse humorale et réponse cellulaire",
        body: String.raw`**Réponse humorale** : les lymphocytes B se différencient en plasmocytes qui produisent des **anticorps** circulants. Elle neutralise les antigènes libres (toxines, bactéries).

**Réponse cellulaire** : les lymphocytes T cytotoxiques détruisent les cellules infectées. Elle agit contre les virus et les cellules tumorales.

Les deux réponses sont coordonnées par les lymphocytes T auxiliaires, et laissent des **cellules mémoire** : c'est pourquoi une seconde rencontre avec le même antigène provoque une réponse plus rapide et plus forte (principe de la vaccination).`,
        checkpoint: {
          q: "Les anticorps sont produits par :",
          options: ["les lymphocytes T", "les plasmocytes", "les macrophages", "les globules rouges"],
          answer: 1,
          explain: "Les lymphocytes B activés se différencient en plasmocytes sécréteurs d'anticorps.",
        },
      },
      {
        title: "Le VIH et le SIDA",
        body: String.raw`Le **VIH** infecte les lymphocytes T4, véritables chefs d'orchestre de la réponse immunitaire.

En les détruisant, le virus affaiblit progressivement les défenses : c'est l'**immunodéficience**, qui conduit au SIDA et aux infections opportunistes.

> Le VIH se transmet par le sang, les rapports sexuels non protégés et de la mère à l'enfant. Il ne se transmet pas par la salive, ni par une piqûre de moustique.`,
        checkpoint: {
          q: "Le VIH attaque principalement :",
          options: [
            "les globules rouges",
            "les lymphocytes T4",
            "les plaques motrices",
            "les neurones",
          ],
          answer: 1,
          explain: "La destruction des lymphocytes T4 désorganise toute la réponse immunitaire.",
        },
      },
    ],
    extra: [
      {
        q: "La vaccination repose sur :",
        options: [
          "l'injection d'antibiotiques",
          "la mémoire immunitaire",
          "la destruction des lymphocytes",
          "la suppression des antigènes",
        ],
        answer: 1,
        explain: "Le vaccin crée des cellules mémoire : la réponse secondaire est immédiate.",
      },
      {
        q: "Une personne immunodéficiente :",
        options: [
          "résiste mieux aux infections",
          "présente des défenses affaiblies",
          "ne possède pas d'anticorps",
          "est toujours vaccinée",
        ],
        answer: 1,
        explain: "L'immunodéficience est un affaiblissement du système immunitaire.",
      },
    ],
  },
  {
    slug: "svt-ecologie",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["svt"],
    title: {
      fr: "Écosystèmes et flux d'énergie",
      ar: "الأنظمة البيئية وتدفق الطاقة",
      dar: "Les écosystèmes w le flux d'énergie",
    },
    summary: {
      fr: "Chaînes alimentaires, pyramides écologiques et cycles de la matière.",
      ar: "السلاسل الغذائية، الأهرامات البيئية ودورات المادة.",
      dar: "Chaînes alimentaires, pyramides w les cycles de la matière.",
    },
    minutes: 5,
    module: "Écologie",
    fiche: { fr: "- Biotope, biocénose, écosystème : Un **écosystème** est l'ensemble formé par le **biotope** (milieu physique : sol, eau, climat) et la **biocénose** (êtres vivants qui l'habitent).\n- Le flux d'énergie : L'énergie pénètre dans l'écosystème par la **photosynthèse**, puis se propage de maillon en maillon.\n- Cycles de la matière et équilibres : Contrairement à l'énergie, la matière **se recycle** : les cycles du carbone, de l'azote et de l'eau font circuler les éléments entre le vivant et le milieu.", ar: "Chaînes alimentaires, pyramides w les cycles de la matière." },
    chunks: [
      {
        title: "Biotope, biocénose, écosystème",
        body: String.raw`Un **écosystème** est l'ensemble formé par le **biotope** (milieu physique : sol, eau, climat) et la **biocénose** (êtres vivants qui l'habitent).

Toutes les espèces sont reliées par des relations alimentaires : producteurs (végétaux chlorophylliens), consommateurs primaires (herbivores), secondaires (carnivores), puis décomposeurs.`,
        checkpoint: {
          q: "La biocénose désigne :",
          options: [
            "le milieu physique",
            "l'ensemble des êtres vivants d'un écosystème",
            "le sol seul",
            "les conditions climatiques",
          ],
          answer: 1,
          explain: "Biotope = milieu ; biocénose = peuplement vivant.",
        },
      },
      {
        title: "Le flux d'énergie",
        body: String.raw`L'énergie pénètre dans l'écosystème par la **photosynthèse**, puis se propage de maillon en maillon.

À chaque niveau trophique, une grande partie de l'énergie est perdue sous forme de chaleur et de matière non assimilée : le rendement est d'environ **10 %**.

D'où la **pyramide des biomasses** : les niveaux supérieurs sont bien plus petits.

> Conséquence : une alimentation plus végétale demande beaucoup moins de ressources qu'une alimentation carnée.`,
        checkpoint: {
          q: "Le rendement énergétique entre deux niveaux trophiques est d'environ :",
          options: ["1 %", "10 %", "50 %", "90 %"],
          answer: 1,
          explain: "Environ 10 % de l'énergie est transférée au niveau suivant.",
        },
      },
      {
        title: "Cycles de la matière et équilibres",
        body: String.raw`Contrairement à l'énergie, la matière **se recycle** : les cycles du carbone, de l'azote et de l'eau font circuler les éléments entre le vivant et le milieu.

Les perturbations humaines (déforestation, pollution, réchauffement) modifient ces équilibres et peuvent réduire la **biodiversité**.

Un écosystème est **stable** quand il retrouve son équilibre après une perturbation ; au-delà d'un seuil, il bascule durablement.`,
        checkpoint: {
          q: "Le carbone retourne au milieu grâce notamment :",
          options: [
            "à la photosynthèse seule",
            "à la respiration et à la décomposition",
            "à la photosynthèse et aux décomposeurs uniquement",
            "à l'évaporation",
          ],
          answer: 1,
          explain: "Respiration et décomposition libèrent du $CO_2$ ; la photosynthèse le fixe.",
        },
      },
    ],
    extra: [
      {
        q: "Les producteurs primaires sont :",
        options: ["les herbivores", "les végétaux chlorophylliens", "les décomposeurs", "les carnivores"],
        answer: 1,
        explain: "Ils fabriquent la matière organique à partir de la lumière.",
      },
      {
        q: "Une pyramide des biomasses est :",
        options: ["toujours inversée", "large à la base", "constante", "sans rapport avec l'énergie"],
        answer: 1,
        explain: "La biomasse diminue à mesure qu'on monte dans les niveaux trophiques.",
      },
    ],
  },
  {
    slug: "fr-dissertation",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "La dissertation littéraire",
      ar: "منهجية الإنشاء الأدبي",
      dar: "La dissertation littéraire",
    },
    summary: {
      fr: "Analyser le sujet, bâtir un plan et rédiger introduction, développement et conclusion.",
      ar: "تحليل الموضوع، بناء التصميم وكتابة المقدمة والعرض والخاتمة.",
      dar: "Analyse sujet, plan w rédaction dyal intro/dev/conclu.",
    },
    minutes: 6,
    module: "Littérature",
    fiche: { fr: "- Comprendre le sujet : Avant d'écrire, repère dans le sujet :\n- L'introduction et le plan : L'introduction compte trois mouvements :\n- Développer et conclure : Chaque paragraphe suit le schéma **argument → exemple littéraire → explication → lien avec la question**.", ar: "Analyse sujet, plan w rédaction dyal intro/dev/conclu." },
    chunks: [
      {
        title: "Comprendre le sujet",
        body: String.raw`Avant d'écrire, repère dans le sujet :

- le **thème** (de quoi parle-t-on ?) ;
- la **thèse à discuter** (quelle affirmation doit-on examiner ?) ;
- les **mots-clés** et leur portée (toujours, jamais, doit-on…).

Transforme ensuite le sujet en **problématique** : une question précise à laquelle ton plan va répondre.

> Un hors-sujet coûte plus cher qu'une maladresse de style : relis le sujet après chaque paragraphe.`,
        checkpoint: {
          q: "La problématique d'une dissertation est :",
          options: [
            "le résumé du texte étudié",
            "la question que le plan va traiter",
            "l'opinion de l'auteur",
            "le titre du devoir",
          ],
          answer: 1,
          explain: "Elle reformule le sujet en question directrice.",
        },
      },
      {
        title: "L'introduction et le plan",
        body: String.raw`L'introduction compte trois mouvements :

1. **Amorce** : un contexte littéraire ou une observation.
2. **Présentation du sujet et problématique**.
3. **Annonce du plan**.

Le plan dialectique (**thèse / antithèse / synthèse**) convient aux sujets qui invitent à discuter un jugement. Le plan thématique convient aux sujets qui demandent d'explorer plusieurs aspects.`,
        checkpoint: {
          q: "L'introduction d'une dissertation ne contient pas :",
          options: ["l'amorce", "la problématique", "le développement détaillé", "l'annonce du plan"],
          answer: 2,
          explain: "Le développement occupe le corps du devoir.",
        },
      },
      {
        title: "Développer et conclure",
        body: String.raw`Chaque paragraphe suit le schéma **argument → exemple littéraire → explication → lien avec la question**.

Les exemples doivent venir des œuvres étudiées, avec précision (auteur, œuvre, situation).

La **conclusion** fait le bilan des réponses, ne propose pas d'idée nouvelle, et peut ouvrir sur une question voisine.

> Range tes arguments du plus simple au plus fort : le correcteur lit dans l'ordre.`,
        checkpoint: {
          q: "Dans un paragraphe, l'exemple sert à :",
          options: [
            "remplacer l'argument",
            "illustrer et prouver l'argument",
            "allonger le devoir",
            "annoncer le plan",
          ],
          answer: 1,
          explain: "Il ancre l'argument dans une œuvre concrète.",
        },
      },
    ],
    extra: [
      {
        q: "La conclusion d'une dissertation :",
        options: [
          "ajoute un nouvel argument",
          "récapitule et peut ouvrir",
          "reprend l'introduction mot pour mot",
          "est facultative",
        ],
        answer: 1,
        explain: "Elle dresse le bilan et peut proposer une ouverture.",
      },
      {
        q: "Un plan dialectique est :",
        options: [
          "thèse / antithèse / synthèse",
          "cause / conséquence",
          "chronologique seulement",
          "sans problématique",
        ],
        answer: 0,
        explain: "C'est le plan de la discussion argumentée.",
      },
    ],
  },
  {
    slug: "en-tenses",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "English tenses for the exam",
      ar: "أزمنة الأفعال في الإنجليزية",
      dar: "Les temps en anglais",
    },
    summary: {
      fr: "Present perfect, past simple et futur : choisir le bon temps.",
      ar: "المضارع التام، الماضي البسيط والمستقبل: اختيار الزمن الصحيح.",
      dar: "Present perfect, past simple w futur: khtar l'temps s7i7.",
    },
    minutes: 5,
    module: "Grammar",
    fiche: { fr: "- Past simple vs present perfect : **Past simple** = action terminée, moment passé précisé :\n- Future forms : - **will** : décision spontanée, prédiction, promesse.\n- Common exam mistakes : 1. **Third person -s** : *she **works***, not *she work*.", ar: "Present perfect, past simple w futur: khtar l'temps s7i7." },
    chunks: [
      {
        title: "Past simple vs present perfect",
        body: String.raw`**Past simple** = action terminée, moment passé précisé :

> *I visited Marrakech in 2019.*

**Present perfect** = lien avec le présent, moment non précisé, ou expérience :

> *I have visited Marrakech three times.*

Signal words : **yesterday, last week, in 2010** → past simple. **already, ever, never, since, for, just** → present perfect.

> Erreur classique : *I have seen him yesterday* est faux.`,
        checkpoint: {
          q: "Choose the correct sentence:",
          options: [
            "She has finished her homework two hours ago.",
            "She finished her homework two hours ago.",
            "She finishes her homework two hours ago.",
            "She is finishing her homework two hours ago.",
          ],
          answer: 1,
          explain: "A finished past time expression (\"two hours ago\") requires the past simple.",
        },
      },
      {
        title: "Future forms",
        body: String.raw`- **will** : décision spontanée, prédiction, promesse.
  > *I'll help you.*
- **be going to** : intention déjà décidée, indice visible.
  > *Look at those clouds — it's going to rain.*
- **present continuous** : arrangement fixé.
  > *I'm meeting the teacher tomorrow at 9.*

> For a planned arrangement with a time and a place, the present continuous sounds the most natural.`,
        checkpoint: {
          q: "*Look at the sky! It ___ rain.*",
          options: ["will", "is going to", "rains", "has"],
          answer: 1,
          explain: "A visible clue points to *be going to*.",
        },
      },
      {
        title: "Common exam mistakes",
        body: String.raw`1. **Third person -s** : *she **works***, not *she work*.
2. **Since / for** : *since 2019* (point de départ), *for three years* (durée).
3. **Irregular verbs** : *go → went → gone*, *write → wrote → written*.
4. **After a modal**, use the base form: *he can **go***, not *he can goes*.

> In the writing task, keep your tenses consistent: choose a time frame and stay in it.`,
        checkpoint: {
          q: "*I have lived here ___ 2018.*",
          options: ["for", "since", "from", "during"],
          answer: 1,
          explain: "*Since* introduces a starting point; *for* introduces a duration.",
        },
      },
    ],
    extra: [
      {
        q: "*He ___ to school every day.*",
        options: ["go", "goes", "going", "gone"],
        answer: 1,
        explain: "Third person singular in the present simple takes -s.",
      },
      {
        q: "Which word signals the present perfect?",
        options: ["yesterday", "last year", "already", "in 1999"],
        answer: 2,
        explain: "*Already* is typical of the present perfect.",
      },
    ],
  },
  {
    slug: "ar-nass",
    subject: "ar",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "تحليل النص الأدبي",
      ar: "تحليل النص الأدبي",
      dar: "تحليل النص الأدبي",
    },
    summary: {
      fr: "الفكرة العامة، الأفكار الأساسية، الحقول الدلالية والأسلوب.",
      ar: "الفكرة العامة، الأفكار الأساسية، الحقول الدلالية والأسلوب.",
      dar: "الفكرة العامة، الأفكار الأساسية والأسلوب.",
    },
    minutes: 6,
    module: "الأدب",
    fiche: { fr: "الفكرة العامة، الأفكار الأساسية، الحقول الدلالية والأسلوب.", ar: "- الفكرة العامة والأفكار الأساسية : **الفكرة العامة** هي المعنى الكلي للنص، تُصاغ في جملة واحدة اسمية، دون تفاصيل ودون سرد.\n- الحقول الدلالية : **الحقل الدلالي** مجموعة ألفاظ تتصل بمعنى واحد مشترك (حقل الحرب، حقل الطبيعة، حقل العلم...).\n- الأسلوب والخصائص الفنية : لتحليل الأسلوب نتحدث عن:" },
    chunks: [
      {
        title: "الفكرة العامة والأفكار الأساسية",
        body: String.raw`**الفكرة العامة** هي المعنى الكلي للنص، تُصاغ في جملة واحدة اسمية، دون تفاصيل ودون سرد.

**الأفكار الأساسية** هي المعاني الجزئية التي تُبنى منها الفكرة العامة، وتُستخرج وحدةً وحدة حسب مقاطع النص.

**منهجية**:
1. اقرأ النص قراءتين: الأولى للفهم العام، والثانية للتحديد.
2. قسّم النص إلى وحدات دلالية (مقاطع).
3. صُغ لكل وحدة فكرة أساسية، ثم اجمعها في فكرة عامة.

> خطأ شائع: نقل جملة من النص كما هي بدل صياغة الفكرة بأسلوبك.`,
        checkpoint: {
          q: "الفكرة العامة للنص تُصاغ :",
          options: [
            "بجملة واحدة شاملة",
            "بسرد كل تفاصيل النص",
            "باقتباس أول جملة",
            "بتعداد الكلمات الصعبة",
          ],
          answer: 0,
          explain: "الفكرة العامة جامعة وموجزة، تصاغ في جملة واحدة.",
        },
      },
      {
        title: "الحقول الدلالية",
        body: String.raw`**الحقل الدلالي** مجموعة ألفاظ تتصل بمعنى واحد مشترك (حقل الحرب، حقل الطبيعة، حقل العلم...).

يُستخرج بتجميع الألفاظ المتقاربة، ثم يُفسَّر دوره: تعميق المعنى، إبراز الإحساس، خدمة الفكرة.

**مثال**: «السيوف، الرماح، الخيل، الدم» ← حقل الحرب، ويدل على العنف والصراع.

> لا تكتفِ بسرد الألفاظ: لا بد من **تأويل** الحقل وربطه بدلالة النص.`,
        checkpoint: {
          q: "الحقل الدلالي يُستخرج من :",
          options: [
            "الألفاظ المتقاربة المعنى",
            "عنوان النص فقط",
            "اسم الشاعر",
            "عدد الأسطر",
          ],
          answer: 0,
          explain: "الحقل الدلالي تجميع لألفاظ تشترك في معنى واحد.",
        },
      },
      {
        title: "الأسلوب والخصائص الفنية",
        body: String.raw`لتحليل الأسلوب نتحدث عن:

- **الأسلوب**: خبري (تقرير) أو إنشائي (أمر، استفهام، تعجب، نداء).
- **الصور البلاغية**: تشبيه، استعارة، كناية.
- **الأساليب الصوتية**: التكرار، الجناس، السجع.
- **الضمائر**: المتكلم (ذاتية)، المخاطب (إقناع)، الغائب (موضوعية).

**الخطوة الأخيرة**: اربط كل خاصية بدلالتها، فالأسلوب ليس زينة بل وسيلة لنقل المعنى.`,
        checkpoint: {
          q: "استعمال ضمير المتكلم في النص يدل غالباً على :",
          options: ["الموضوعية", "الذاتية والتجربة الشخصية", "الحياد العلمي", "الإقناع الجماعي"],
          answer: 1,
          explain: "ضمير المتكلم يكشف عن حضور الذات وتجربتها.",
        },
      },
    ],
    extra: [
      {
        q: "الأسلوب الإنشائي يشمل :",
        options: ["الإخبار والتقرير", "الأمر والاستفهام", "التعريف فقط", "السرد فقط"],
        answer: 1,
        explain: "الأمر والاستفهام والنداء والتعجب أساليب إنشائية.",
      },
      {
        q: "تأويل الحقل الدلالي يعني :",
        options: [
          "عدّ ألفاظه",
          "بيان دوره في المعنى",
          "ترجمته",
          "حذفه",
        ],
        answer: 1,
        explain: "لا يكفي رصد الألفاظ، بل يُبيَّن ما تضيفه من دلالة.",
      },
    ],
  },
  {
    slug: "philo-connaissance",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "الوعي والمعرفة",
      ar: "الوعي والمعرفة",
      dar: "الوعي والمعرفة",
    },
    summary: {
      fr: "هل المعرفة انعكاس للواقع أم بناء للعقل؟ إشكال الحقيقة والتجربة والحدس.",
      ar: "هل المعرفة انعكاس للواقع أم بناء للعقل؟ إشكال الحقيقة والتجربة والحدس.",
      dar: "المعرفة بين الحس والعقل، والحقيقة.",
    },
    minutes: 6,
    module: "Notions (المفاهيم)",
    fiche: { fr: "هل المعرفة انعكاس للواقع أم بناء للعقل؟ إشكال الحقيقة والتجربة والحدس.", ar: "- الوعي: بين الذات والموضوع : **الوعي** هو حضور الذات أمام نفسها وأمام العالم؛ وهو شرط أولي لكل معرفة.\n- المعرفة: حس أم عقل؟ : **الاتجاه التجريبي** (لوك، هيوم): كل معرفة أصلها **الحس والتجربة**؛ العقل صفحة بيضاء تنقش عليها الحواس.\n- الحقيقة ومعاييرها : **الحقيقة** مطابقة الفكر للواقع. لكن كيف نتحقق من هذه المطابقة؟" },
    chunks: [
      {
        title: "الوعي: بين الذات والموضوع",
        body: String.raw`**الوعي** هو حضور الذات أمام نفسها وأمام العالم؛ وهو شرط أولي لكل معرفة.

يميّز ديكارت بين **الكوجيطو** («أنا أفكر إذن أنا موجود») وبين اليقين الحسي المتزلزل.

أما **فرويد** فيكشف أن الوعي ليس سيّد بيته: **اللاوعي** يوجّه كثيراً من سلوكنا، فتكون معرفتنا بأنفسنا ناقصة.

**إشكال**: إذا كان اللاوعي يفعل بنا، فهل يمكن أن نعرف ذواتنا معرفة تامة؟`,
        checkpoint: {
          q: "من قال «أنا أفكر إذن أنا موجود»؟",
          options: ["فرويد", "ديكارت", "كانط", "سبينوزا"],
          answer: 1,
          explain: "الكوجيطو أطروحة ديكارتية: التفكير دليل اليقين بالوجود.",
        },
      },
      {
        title: "المعرفة: حس أم عقل؟",
        body: String.raw`**الاتجاه التجريبي** (لوك، هيوم): كل معرفة أصلها **الحس والتجربة**؛ العقل صفحة بيضاء تنقش عليها الحواس.

**الاتجاه العقلاني** (ديكارت، كانط): الحواس وحدها لا تكفي؛ العقل يضيف **الضرورة والشمولية**.

**كانط** يوفّق بينهما: التجربة تمدّنا بالمادة، والعقل يمنحها الصورة (الزمان، المكان، السببية).

> مثال: قانون «كل حادثة لها سبب» لا نراه بالعين، بل يفرضه العقل على التجربة.`,
        checkpoint: {
          q: "أي اتجاه يرى أن مصدر المعرفة هو التجربة الحسية؟",
          options: ["العقلاني", "التجريبي", "الحدسي", "المثالي"],
          answer: 1,
          explain: "التجريبيون يردّون المعرفة إلى الحس والتجربة.",
        },
      },
      {
        title: "الحقيقة ومعاييرها",
        body: String.raw`**الحقيقة** مطابقة الفكر للواقع. لكن كيف نتحقق من هذه المطابقة؟

- **معيار الانسجام**: صدق القضية في اتساقها مع بقية المعرفة (رياضيات).
- **معيار المطابقة**: اختبار الوقائع والتجربة.
- **الحقيقة كوضوح وبداهة**: ما لا يمكن الشك فيه.

**منهج المقال**: اطرح الأطروحة، ثم ناقشها بنقيضها، ثم اصنع تركيباً يبيّن أن المعرفة **بناء** لا مجرد انعكاس.

> الخلاصة المطلوبة: المعرفة ليست نسخة من الواقع، بل قراءة له بوسائل الحس والعقل معاً.`,
        checkpoint: {
          q: "معيار الانسجام يعني :",
          options: [
            "مطابقة القول للواقع",
            "اتساق القضية مع بقية المعرفة",
            "تكرار القول",
            "الإجماع الشعبي",
          ],
          answer: 1,
          explain: "الانسجام هو الاتساق الداخلي بين القضايا، خاصة في الرياضيات.",
        },
      },
    ],
    extra: [
      {
        q: "اللاوعي عند فرويد :",
        options: [
          "جزء من الوعي",
          "قوة نفسية تؤثر دون أن نشعر",
          "وهم لا وجود له",
          "مرادف للذكاء",
        ],
        answer: 1,
        explain: "اللاوعي يوجّه السلوك دون حضور في الوعي.",
      },
      {
        q: "كانط يرى أن العقل :",
        options: [
          "يخلق التجربة من العدم",
          "ينظّم معطيات التجربة",
          "عديم الفائدة",
          "مطابق للحس",
        ],
        answer: 1,
        explain: "العقل يضفي الصورة على مادة الحس.",
      },
    ],
  },
  {
    slug: "histgeo-guerre-froide",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "العالم بعد الحرب العالمية الثانية",
      ar: "العالم بعد الحرب العالمية الثانية",
      dar: "العالم من بعد الحرب العالمية الثانية",
    },
    summary: {
      fr: "الحرب الباردة، القطبية الثنائية، حركة عدم الانحياز وتفكك الاتحاد السوفياتي.",
      ar: "الحرب الباردة، القطبية الثنائية، حركة عدم الانحياز وتفكك الاتحاد السوفياتي.",
      dar: "الحرب الباردة والقطبية الثنائية.",
    },
    minutes: 6,
    module: "Histoire (التاريخ)",
    fiche: { fr: "الحرب الباردة، القطبية الثنائية، حركة عدم الانحياز وتفكك الاتحاد السوفياتي.", ar: "- من التحالف إلى القطبية الثنائية : خرج العالم من الحرب العالمية الثانية بموازين قوى جديدة: **الولايات المتحدة** و**الاتحاد السوفياتي** قوتان عظميان، وأوروبا منهارة اقتصادياً.\n- أزمات الحرب الباردة : تعددت الأزمات التي كادت تشعل حرباً عالمية:\n- الاستقلالات وتفكك القطب الشرقي : استفادت شعوب المستعمرات من ضعف الاستعمار بعد الحرب، فانتشرت **حركات التحرر** في آسيا وإفريقيا، ومنها **المغرب** الذي نال استقلاله سنة 1956." },
    chunks: [
      {
        title: "من التحالف إلى القطبية الثنائية",
        body: String.raw`خرج العالم من الحرب العالمية الثانية بموازين قوى جديدة: **الولايات المتحدة** و**الاتحاد السوفياتي** قوتان عظميان، وأوروبا منهارة اقتصادياً.

تأسست الأمم المتحدة (1945) لصيانة السلم، لكن **الحرب الباردة** قسّمت العالم إلى معسكرين:

- **المعسكر الرأسمالي** بقيادة الولايات المتحدة (مشروع مارشال، حلف شمال الأطلسي 1949).
- **المعسكر الاشتراكي** بقيادة الاتحاد السوفياتي (الكوميكون، حلف وارسو 1955).

**سميت «باردة»** لأن المواجهة كانت سياسية واقتصادية وإعلامية، دون صدام عسكري مباشر بين القوتين.`,
        checkpoint: {
          q: "حلف وارسو تأسس سنة :",
          options: ["1945", "1949", "1955", "1961"],
          answer: 2,
          explain: "حلف وارسو (1955) هو الرد الاشتراكي على حلف شمال الأطلسي (1949).",
        },
      },
      {
        title: "أزمات الحرب الباردة",
        body: String.raw`تعددت الأزمات التي كادت تشعل حرباً عالمية:

- **حصار برلين** (1948-1949) ثم **بناء جدار برلين** (1961).
- **أزمة كوبا** (1962): أخطر مواجهة بسبب الصواريخ، وانتهت بالتراجع المتبادل.
- **الحرب الكورية** (1950-1953) و**حرب فيتنام**.

في المقابل ظهر **التعايش السلمي**، ثم **الانفراج** الذي خفف التوتر بين المعسكرين.

> درس أساسي: الردع النووي منع الحرب المباشرة لكنه جعل العالم رهينة التوازن.`,
        checkpoint: {
          q: "أخطر أزمة في الحرب الباردة كانت :",
          options: ["حصار برلين", "أزمة كوبا", "حرب فيتنام", "حرب كوريا"],
          answer: 1,
          explain: "أزمة الصواريخ في كوبا (1962) هي الأقرب إلى حرب نووية.",
        },
      },
      {
        title: "الاستقلالات وتفكك القطب الشرقي",
        body: String.raw`استفادت شعوب المستعمرات من ضعف الاستعمار بعد الحرب، فانتشرت **حركات التحرر** في آسيا وإفريقيا، ومنها **المغرب** الذي نال استقلاله سنة 1956.

ظهرت **حركة عدم الانحياز** (باندونغ 1955، بلغراد 1961) كطريق ثالث بين المعسكرين.

بين 1989 و1991 انهار المعسكر الاشتراكي: سقوط جدار برلين، ثم **تفكك الاتحاد السوفياتي**، فانتقل العالم إلى قطبية أحادية تهيمن عليها الولايات المتحدة.`,
        checkpoint: {
          q: "حركة عدم الانحياز ظهرت أولاً في مؤتمر :",
          options: ["بلغراد 1961", "باندونغ 1955", "يالطا 1945", "بوتسدام 1945"],
          answer: 1,
          explain: "مؤتمر باندونغ (1955) كان البداية، ثم بلغراد (1961) المؤسسة.",
        },
      },
    ],
    extra: [
      {
        q: "مشروع مارشال كان موجهاً إلى :",
        options: [
          "إعادة بناء أوروبا الغربية",
          "دعم الاتحاد السوفياتي",
          "تسليح إفريقيا",
          "إنشاء الأمم المتحدة",
        ],
        answer: 0,
        explain: "المساعدة الاقتصادية الأمريكية لأوروبا الغربية = مشروع مارشال.",
      },
      {
        q: "سقوط جدار برلين كان سنة :",
        options: ["1985", "1989", "1991", "1993"],
        answer: 1,
        explain: "نوفمبر 1989، ثم تفكك الاتحاد السوفياتي في 1991.",
      },
    ],
  },
  {
    slug: "histgeo-mondialisation",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "العولمة والتنمية",
      ar: "العولمة والتنمية",
      dar: "العولمة والتنمية",
    },
    summary: {
      fr: "المبادلات العالمية، الفوارق بين الشمال والجنوب، ومؤشرات التنمية.",
      ar: "المبادلات العالمية، الفوارق بين الشمال والجنوب، ومؤشرات التنمية.",
      dar: "المبادلات العالمية والتنمية.",
    },
    minutes: 6,
    module: "Maroc (المغرب)",
    fiche: { fr: "المبادلات العالمية، الفوارق بين الشمال والجنوب، ومؤشرات التنمية.", ar: "- العولمة: تعريف وعوامل : **العولمة** هي توسع المبادلات (بضائع، رؤوس أموال، معلومات، أشخاص) على المستوى العالمي، وترابط الاقتصادات.\n- الفوارق بين الشمال والجنوب : تعكس الخريطة الاقتصادية للعالم **ثلاثة أقطاب** أساسية: الولايات المتحدة، أوروبا الغربية، اليابان، مع صعود الصين والهند والبرازيل.\n- المغرب في مواجهة العولمة : انخرط المغرب في العولمة عبر **اتفاقيات التبادل الحر**، وتطوير البنيات (الميناء، الطرق السيارة، الطاقة)، وجذب الاستثمار." },
    chunks: [
      {
        title: "العولمة: تعريف وعوامل",
        body: String.raw`**العولمة** هي توسع المبادلات (بضائع، رؤوس أموال، معلومات، أشخاص) على المستوى العالمي، وترابط الاقتصادات.

عواملها:

- **ثورة النقل والاتصال**: الحاويات، الطائرات، الإنترنت.
- **تحرير المبادلات**: تخفيض الرسوم الجمركية، منظمة التجارة العالمية.
- **الشركات المتعددة الجنسيات**: تنظيم الإنتاج على المستوى العالمي.

**النتيجة**: عالم مجالي منقسم بين مراكز مهيمنة وأطراف تابعة.`,
        checkpoint: {
          q: "من أهم عوامل العولمة :",
          options: [
            "إغلاق الحدود",
            "ثورة الاتصال وتحسين النقل",
            "رفع الرسوم الجمركية",
            "توقف المبادلات",
          ],
          answer: 1,
          explain: "النقل والاتصال وسّعا المبادلات بشكل غير مسبوق.",
        },
      },
      {
        title: "الفوارق بين الشمال والجنوب",
        body: String.raw`تعكس الخريطة الاقتصادية للعالم **ثلاثة أقطاب** أساسية: الولايات المتحدة، أوروبا الغربية، اليابان، مع صعود الصين والهند والبرازيل.

لكن **الفوارق** تبقى كبيرة: أغلب الثروة في الشمال، وأغلب السكان في الجنوب.

تُقاس التنمية بمؤشرات:

- **الناتج الداخلي الخام** للفرد.
- **مؤشر التنمية البشرية** (الصحة، التعليم، الدخل).
- مؤشرات الفقر والتغذية.

> ملاحظة: النمو الاقتصادي لا يعني بالضرورة تنمية بشرية.`,
        checkpoint: {
          q: "مؤشر التنمية البشرية يقيس :",
          options: [
            "حجم الجيش",
            "الصحة والتعليم والدخل",
            "المساحة الجغرافية",
            "عدد المدن فقط",
          ],
          answer: 1,
          explain: "IDH = أمل الحياة + سنوات الدراسة + متوسط الدخل.",
        },
      },
      {
        title: "المغرب في مواجهة العولمة",
        body: String.raw`انخرط المغرب في العولمة عبر **اتفاقيات التبادل الحر**، وتطوير البنيات (الميناء، الطرق السيارة، الطاقة)، وجذب الاستثمار.

لكنه يواجه تحديات: البطالة، الفوارق المجالية بين الساحل والداخل، وتنافسية المقاولات الصغرى.

**استراتيجيات الجواب**: التخصص في قطاعات ذات قيمة مضافة (السيارات، الطيران، الطاقات المتجددة، الرقمنة)، وتقوية الرأسمال البشري.

> في الامتحان: اربط دائماً بين ظاهرة عامة (عولمة) ومثال محلي (المغرب) لتحصل على نقاط التركيب.`,
        checkpoint: {
          q: "أي قطاع يعتبر من القطاعات الصاعدة في المغرب؟",
          options: [
            "صناعة السيارات",
            "استخراج الفحم فقط",
            "الزراعة المعاشية فقط",
            "لا شيء مما سبق",
          ],
          answer: 0,
          explain: "المغرب أصبح قطباً إقليمياً في صناعة السيارات والطيران.",
        },
      },
    ],
    extra: [
      {
        q: "العولمة تعني :",
        options: [
          "انغلاق الاقتصادات",
          "ترابط الاقتصادات والمبادلات عالمياً",
          "توقف الهجرة",
          "إلغاء الشركات الكبرى",
        ],
        answer: 1,
        explain: "الجوهر هو الترابط والتوسع العالمي للمبادلات.",
      },
      {
        q: "الفوارق بين الشمال والجنوب تعني :",
        options: [
          "تساوي الثروة",
          "اختلافاً في الثروة والتنمية",
          "اختلافاً في المناخ فقط",
          "فروقاً لغوية فقط",
        ],
        answer: 1,
        explain: "الفوارق تشمل الالاقتصاد والتنمية البشرية.",
      },
    ],
  },
];
