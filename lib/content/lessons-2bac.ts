import type { Lesson } from "../types";

export const LESSONS_2BAC: Lesson[] = [
  {
    slug: "math-limites",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: {
      fr: "Limites et continuité",
      ar: "النهايات والاتصال",
      dar: "Les limites w continuité",
    },
    summary: {
      fr: "Calculer une limite, lever une indétermination et utiliser le théorème des valeurs intermédiaires.",
      ar: "حساب النهاية، رفع حالة عدم التعيين واستعمال مبرهنة القيم الوسيطية.",
      dar: "7seb limite, 7ayed l'indétermination w sta3mel TVI.",
    },
    minutes: 5,
    chunks: [
      {
        title: "Comprendre la limite",
        body: String.raw`Une limite décrit le comportement d'une fonction quand $x$ s'approche d'une valeur. On écrit :

$$\lim_{x \to a} f(x) = L$$

**Méthode n°1 — la substitution.** Si $f$ est définie en $a$, on remplace :

$$\lim_{x \to 2} (3x^2 - 1) = 3(2)^2 - 1 = 11$$

**Les 4 formes indéterminées** à reconnaître immédiatement :

- $\dfrac{0}{0}$
- $\dfrac{\infty}{\infty}$
- $\infty - \infty$
- $0 \times \infty$

Dès que tu vois l'une d'elles, il faut **transformer** l'expression (factoriser, conjugué, simplifier) avant de calculer.`,
        checkpoint: {
          q: String.raw`$\lim_{x \to 1} \dfrac{x^2-1}{x-1}$ vaut :`,
          options: ["$0$", "$1$", "$2$", "$+\infty$"],
          answer: 2,
          explain: String.raw`On factorise : $\dfrac{x^2-1}{x-1} = \dfrac{(x-1)(x+1)}{x-1} = x+1$, donc la limite vaut $1+1 = 2$. C'était une forme $\frac{0}{0}$.`,
        },
      },
      {
        title: "Continuité d'une fonction",
        body: String.raw`$f$ est **continue en $a$** si :

$$\lim_{x \to a} f(x) = f(a)$$

Autrement dit : on peut tracer la courbe sans lever le crayon.

**Théorème des valeurs intermédiaires (TVI).** Si $f$ est continue sur $[a,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet **au moins une solution** dans $[a,b]$.

> Astuce examen : le TVI sert surtout à justifier l'existence d'une solution, puis on ajoute la stricte monotonie pour l'**unicité**.`,
        checkpoint: {
          q: "Le TVI permet d'affirmer que $f(x)=0$ admet une solution dans $[a,b]$ lorsque :",
          options: [
            "$f$ est continue et $f(a)$ et $f(b)$ sont de signes contraires",
            "$f$ est dérivable sur $[a,b]$",
            "$f(a)=f(b)$",
            "$f$ est croissante seulement",
          ],
          answer: 0,
          explain:
            "Continuité + changement de signe donnent une racine. La dérivabilité seule ou la croissance seule ne suffisent pas.",
        },
      },
      {
        title: "Lever une indétermination",
        body: String.raw`Trois réflexes selon la forme :

1. **Polynômes** : factoriser par le terme de plus haut degré.
2. **Racines carrées** : multiplier par l'expression conjuguée.
3. **Quotients rationnels** : factoriser numérateur et dénominateur.

Exemple avec conjugué :

$$\lim_{x \to 0} \frac{\sqrt{x+1}-1}{x} = \lim_{x \to 0} \frac{x}{x(\sqrt{x+1}+1)} = \frac{1}{2}$$

Exemple en $+\infty$ :

$$\lim_{x \to +\infty} \frac{2x^2+3}{x^2-x} = \lim_{x \to +\infty} \frac{2 + \frac{3}{x^2}}{1 - \frac{1}{x}} = 2$$`,
        checkpoint: {
          q: String.raw`$\lim_{x \to +\infty} \dfrac{5x^3 - x}{2x^3 + 7}$ vaut :`,
          options: ["$0$", "$\dfrac{5}{2}$", "$+\infty$", "$\dfrac{2}{5}$"],
          answer: 1,
          explain:
            "On factorise par $x^3$ en haut et en bas : les termes en $1/x$ tendent vers 0 et il reste $5/2$.",
        },
      },
    ],
    extra: [
      {
        q: String.raw`$\lim_{x \to +\infty} \dfrac{1}{x}$ vaut :`,
        options: ["$1$", "$0$", "$+\infty$", "$-\infty$"],
        answer: 1,
        explain: "Quand $x$ devient très grand, $1/x$ devient très petit : la limite est 0.",
      },
      {
        q: "Une fonction continue sur $[0,2]$ avec $f(0)=-1$ et $f(2)=3$ :",
        options: [
          "admet au moins une solution à $f(x)=0$",
          "n'admet aucune solution à $f(x)=0$",
          "est forcément croissante",
          "n'est pas définie en 1",
        ],
        answer: 0,
        explain: "0 est entre $-1$ et $3$, et $f$ est continue : le TVI garantit une solution.",
      },
    ],
  },
  {
    slug: "math-derivation",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: {
      fr: "Dérivation et variations",
      ar: "الاشتقاق وتغيرات الدالة",
      dar: "Dérivation w les variations",
    },
    summary: {
      fr: "Nombre dérivé, tangente, dérivées usuelles et tableau de variations.",
      ar: "العدد المشتق، المماس، المشتقات الاعتيادية وجدول التغيرات.",
      dar: "Nombre dérivé, tangente, dérivées w tableau de variation.",
    },
    minutes: 5,
    chunks: [
      {
        title: "Le nombre dérivé",
        body: String.raw`Le nombre dérivé $f'(a)$ est la **pente de la tangente** à la courbe au point d'abscisse $a$ :

$$f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}$$

La tangente au point $(a, f(a))$ a pour équation :

$$y = f'(a)(x-a) + f(a)$$

Exemple : $f(x)=x^2$, donc $f'(x)=2x$ et $f'(3)=6$.`,
        checkpoint: {
          q: "$f(x)=x^2$. La pente de la tangente en $x=3$ vaut :",
          options: ["$3$", "$6$", "$9$", "$2$"],
          answer: 1,
          explain: "$f'(x)=2x$, donc $f'(3)=2\\times 3=6$.",
        },
      },
      {
        title: "Les dérivées à connaître",
        body: String.raw`**Formules de base**

$$(x^n)' = n x^{n-1} \qquad (\sqrt{x})' = \frac{1}{2\sqrt{x}} \qquad \left(\frac{1}{x}\right)' = -\frac{1}{x^2}$$

$$(\ln x)' = \frac{1}{x} \qquad (e^x)' = e^x$$

**Opérations**

$$(uv)' = u'v + uv' \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$$

$$(u\circ v)' = v' \times u'(v)$$

> Erreur classique : $(uv)' \neq u'v'$. C'est la formule du produit, pas une simple multiplication.`,
        checkpoint: {
          q: "$f(x)=x^3 - 3x$. Quelle est $f'(x)$ ?",
          options: ["$3x^2-3$", "$3x^2-3x$", "$x^2-3$", "$3x-3$"],
          answer: 0,
          explain: "$(x^3)'=3x^2$ et $(-3x)'=-3$, donc $f'(x)=3x^2-3$.",
        },
      },
      {
        title: "Variations et extremum",
        body: String.raw`Le signe de $f'$ donne le sens de variation :

- $f' > 0$ sur un intervalle $\Rightarrow f$ **croissante**
- $f' < 0$ sur un intervalle $\Rightarrow f$ **décroissante**
- $f' = 0$ en changeant de signe $\Rightarrow$ **extremum local**

Pour un extremum en $a$ : si $f'$ passe de $+$ à $-$, c'est un **maximum** ; de $-$ à $+$, un **minimum**.

**Méthode** : calculer $f'$, étudier son signe dans un tableau, puis conclure sur les variations et les extremums.`,
        checkpoint: {
          q: "Si $f'$ passe de négative à positive en $a$, alors $f(a)$ est :",
          options: ["un maximum local", "un minimum local", "un point d'inflexion", "une asymptote"],
          answer: 1,
          explain:
            "La fonction descend puis remonte : $f(a)$ est le point le plus bas, donc un minimum local.",
        },
      },
    ],
    extra: [
      {
        q: "$f(x)=e^x \\cos x$. Quelle est $f'(x)$ ?",
        options: [
          "$e^x(\\cos x - \\sin x)$",
          "$-e^x \\sin x$",
          "$e^x(\\cos x + \\sin x)$",
          "$e^x \\sin x$",
        ],
        answer: 0,
        explain: "Produit : $(uv)'=u'v+uv' = e^x\\cos x + e^x(-\\sin x) = e^x(\\cos x-\\sin x)$.",
      },
      {
        q: "Sur un intervalle où $f'(x)<0$, la fonction $f$ est :",
        options: ["croissante", "décroissante", "constante", "non dérivable"],
        answer: 1,
        explain: "Une dérivée négative signifie que la fonction descend : elle est décroissante.",
      },
    ],
  },
  {
    slug: "math-complexes",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Nombres complexes",
      ar: "الأعداد العقدية",
      dar: "Les nombres complexes",
    },
    summary: {
      fr: "Forme algébrique, module, argument et forme exponentielle.",
      ar: "الشكل الجبري، المعيار، العمدة والشكل الأسي.",
      dar: "Forme algébrique, module, argument w forme exponentielle.",
    },
    minutes: 5,
    chunks: [
      {
        title: "La forme algébrique",
        body: String.raw`Un nombre complexe s'écrit $z = a + ib$ avec $i^2 = -1$.

- $a = \operatorname{Re}(z)$ (partie réelle)
- $b = \operatorname{Im}(z)$ (partie imaginaire)
- $\bar{z} = a - ib$ (conjugué)

**Calculs** : on additionne partie réelle avec partie réelle, et on utilise $i^2=-1$ pour simplifier.

$$(2+3i)(1-i) = 2 - 2i + 3i - 3i^2 = 5 + i$$`,
        checkpoint: {
          q: "$(1+i)^2$ vaut :",
          options: ["$2$", "$2i$", "$1+2i$", "$0$"],
          answer: 1,
          explain: "$(1+i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i$.",
        },
      },
      {
        title: "Module et argument",
        body: String.raw`Le module est la distance à l'origine :

$$|z| = \sqrt{a^2+b^2}$$

L'argument $\theta$ est l'angle avec l'axe des réels, défini par :

$$\cos\theta = \frac{a}{|z|}, \qquad \sin\theta = \frac{b}{|z|}$$

Propriétés utiles : $|z_1 z_2| = |z_1||z_2|$ et $\arg(z_1 z_2) = \arg z_1 + \arg z_2$.

Exemple : $|3+4i| = \sqrt{9+16} = 5$.`,
        checkpoint: {
          q: "$|3+4i|$ vaut :",
          options: ["$7$", "$5$", "$25$", "$1$"],
          answer: 1,
          explain: "$\\sqrt{3^2+4^2}=\\sqrt{25}=5$. C'est le triplet pythagoricien 3-4-5.",
        },
      },
      {
        title: "Forme exponentielle",
        body: String.raw`Avec $r = |z|$ et $\theta = \arg(z)$ :

$$z = r(\cos\theta + i\sin\theta) = r e^{i\theta}$$

Cette forme simplifie les produits, les puissances et les racines :

$$z_1 z_2 = r_1 r_2 e^{i(\theta_1+\theta_2)} \qquad z^n = r^n e^{in\theta}$$

**Formule d'Euler** : $e^{i\pi} = -1$ et $e^{i\pi/2} = i$.

> Pense à toujours ramener l'argument dans $]-\pi, \pi]$ pour comparer deux écritures.`,
        checkpoint: {
          q: "La forme exponentielle de $z = 1+i$ est :",
          options: [
            "$\\sqrt{2}\\,e^{i\\pi/4}$",
            "$2e^{i\\pi/4}$",
            "$e^{i\\pi/2}$",
            "$\\sqrt{2}\\,e^{i\\pi/2}$",
          ],
          answer: 0,
          explain: "$|1+i|=\\sqrt2$ et $\\arg(1+i)=\\pi/4$, donc $z=\\sqrt2\\,e^{i\\pi/4}$.",
        },
      },
    ],
    extra: [
      {
        q: "$i^{4}$ vaut :",
        options: ["$1$", "$-1$", "$i$", "$-i$"],
        answer: 0,
        explain: "$i^2=-1$ donc $i^4=(i^2)^2=(-1)^2=1$.",
      },
      {
        q: "Le conjugué de $z = 2 - 5i$ est :",
        options: ["$-2+5i$", "$2+5i$", "$-2-5i$", "$5-2i$"],
        answer: 1,
        explain: "On change le signe de la partie imaginaire : $\\bar z = 2+5i$.",
      },
    ],
  },
  {
    slug: "pc-ondes",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Ondes mécaniques et lumineuses",
      ar: "الموجات الميكانيكية والضوئية",
      dar: "Les ondes mécaniques w lumineuses",
    },
    summary: {
      fr: "Célérité, période, longueur d'onde et diffraction.",
      ar: "سرعة الانتشار، الدور، طول الموجة والانعراج.",
      dar: "Célérité, période, longueur d'onde w diffraction.",
    },
    minutes: 5,
    chunks: [
      {
        title: "Célérité d'une onde",
        body: String.raw`Une onde transporte de l'**énergie** sans transporter de matière.

La célérité $v$ est la distance parcourue par seconde :

$$v = \frac{d}{\Delta t}$$

Exemple : une onde parcourt $12\,\text{m}$ en $0{,}04\,\text{s}$, donc $v = 300\,\text{m/s}$.

**À retenir** : la célérité dépend du milieu, pas de l'amplitude de l'onde.`,
        checkpoint: {
          q: "Une onde parcourt 6 m en 0,02 s. Sa célérité est :",
          options: ["$120\\,\\text{m/s}$", "$300\\,\\text{m/s}$", "$0{,}12\\,\\text{m/s}$", "$30\\,\\text{m/s}$"],
          answer: 1,
          explain: "$v = d/\\Delta t = 6/0{,}02 = 300\\,\\text{m/s}$.",
        },
      },
      {
        title: "Période, fréquence et longueur d'onde",
        body: String.raw`Pour une onde périodique :

$$f = \frac{1}{T} \qquad \lambda = vT = \frac{v}{f}$$

- $T$ : période en secondes (s)
- $f$ : fréquence en hertz (Hz)
- $\lambda$ : longueur d'onde en mètres (m)

**Onde progressive** : la perturbation se répète identique à elle-même après une durée $T$ et une distance $\lambda$.

Exemple : $f = 50\,\text{Hz}$, $v = 340\,\text{m/s}$ donne $\lambda = 340/50 = 6{,}8\,\text{m}$.`,
        checkpoint: {
          q: "$v = 340\\,\\text{m/s}$ et $f = 170\\,\\text{Hz}$. La longueur d'onde vaut :",
          options: ["$2\\,\\text{m}$", "$0{,}5\\,\\text{m}$", "$170\\,\\text{m}$", "$5\\,\\text{m}$"],
          answer: 0,
          explain: "$\\lambda = v/f = 340/170 = 2\\,\\text{m}$.",
        },
      },
      {
        title: "Diffraction",
        body: String.raw`La **diffraction** se produit quand une onde rencontre un obstacle ou une fente dont la dimension $a$ est **comparable à la longueur d'onde** $\lambda$ ($a \lesssim \lambda$).

Conséquence : l'onde s'étale derrière l'obstacle. Plus $a$ est petit, plus l'étalement est important.

> C'est pour cela qu'on entend la musique derrière un mur (grandes longueurs d'onde) mais qu'on ne voit pas à travers (longueurs d'onde très petites).

Application : la diffraction des ondes lumineuses permet de mesurer $\lambda$ avec un réseau.`,
        checkpoint: {
          q: "La diffraction est nettement visible quand :",
          options: [
            "la fente est très grande devant la longueur d'onde",
            "la fente est du même ordre que la longueur d'onde",
            "la lumière est monochromatique uniquement",
            "l'onde ne change jamais de milieu",
          ],
          answer: 1,
          explain:
            "Il faut une dimension d'ouverture comparable à $\\lambda$ pour que l'onde s'étale visiblement.",
        },
      },
    ],
    extra: [
      {
        q: "Une onde de période $T = 0{,}01\\,\\text{s}$ a une fréquence de :",
        options: ["$10\\,\\text{Hz}$", "$100\\,\\text{Hz}$", "$0{,}01\\,\\text{Hz}$", "$1000\\,\\text{Hz}$"],
        answer: 1,
        explain: "$f = 1/T = 1/0{,}01 = 100\\,\\text{Hz}$.",
      },
      {
        q: "La célérité d'une onde dépend principalement :",
        options: ["de son amplitude", "du milieu de propagation", "de sa fréquence uniquement", "de la taille de la source"],
        answer: 1,
        explain: "Changer de milieu change la célérité (par exemple air → eau).",
      },
    ],
  },
  {
    slug: "pc-radioactivite",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Décroissance radioactive",
      ar: "التناقص الإشعاعي",
      dar: "La décroissance radioactive",
    },
    summary: {
      fr: "Loi de décroissance, demi-vie et énergie de liaison.",
      ar: "قانون التناقص، نصف العمر وطاقة الربط.",
      dar: "Loi de décroissance, demi-vie w énergie de liaison.",
    },
    minutes: 5,
    chunks: [
      {
        title: "Noyau et notation",
        body: String.raw`Un noyau est noté :

$$^{A}_{Z}\mathrm{X}$$

- $Z$ : numéro atomique (nombre de protons)
- $A$ : nombre de masse (protons + neutrons)
- neutrons : $N = A - Z$

**Isotopes** : même $Z$, mais des $A$ différents. Exemple : $^{235}_{92}\mathrm{U}$ et $^{238}_{92}\mathrm{U}$.

Les radioactivités $\alpha$, $\beta^-$ et $\beta^+$ transforment le noyau en respectant les lois de conservation (charge et nombre de masse).`,
        checkpoint: {
          q: "Combien de neutrons contient $^{235}_{92}\\mathrm{U}$ ?",
          options: ["$92$", "$143$", "$235$", "$327$"],
          answer: 1,
          explain: "$N = A - Z = 235 - 92 = 143$ neutrons.",
        },
      },
      {
        title: "Loi de décroissance",
        body: String.raw`Le nombre de noyaux radioactifs suit :

$$N(t) = N_0\, e^{-\lambda t}$$

avec $\lambda$ la constante radioactive.

La **demi-vie** $t_{1/2}$ est la durée au bout de laquelle la moitié des noyaux a disparu :

$$t_{1/2} = \frac{\ln 2}{\lambda}$$

Propriété pratique : après $n$ demi-vies, il reste $N_0/2^n$.

Exemple : après $3$ demi-vies, il reste $N_0/8$.`,
        checkpoint: {
          q: "Après 2 demi-vies, la fraction de noyaux restants est :",
          options: ["$1/2$", "$1/4$", "$1/8$", "$1$"],
          answer: 1,
          explain: "Chaque demi-vie divise par 2 : après 2 demi-vies il reste $\\frac{1}{2}\\times\\frac{1}{2}=\\frac14$.",
        },
      },
      {
        title: "Énergie de liaison",
        body: String.raw`La masse d'un noyau est **inférieure** à la somme des masses de ses nucléons : c'est le **défaut de masse** $\Delta m$.

$$E_{\text{liaison}} = \Delta m \cdot c^2$$

Conversion utile : $1\,\mathrm{u} = 931{,}5\,\text{MeV}/c^2$.

L'énergie de liaison par nucléon $E/A$ mesure la **stabilité** du noyau : plus elle est grande, plus le noyau est stable.`,
        checkpoint: {
          q: "L'énergie de liaison d'un noyau vient du fait que :",
          options: [
            "la masse du noyau est supérieure à celle de ses nucléons séparés",
            "la masse du noyau est inférieure à celle de ses nucléons séparés",
            "les protons n'ont pas de masse",
            "les neutrons sont radioactifs",
          ],
          answer: 1,
          explain: "Le défaut de masse correspond à l'énergie libérée lors de la formation du noyau.",
        },
      },
    ],
    extra: [
      {
        q: "La constante radioactive $\\lambda$ s'exprime en :",
        options: ["mètre", "seconde", "s$^{-1}$", "joule"],
        answer: 2,
        explain: "$\\lambda$ est l'inverse d'un temps, son unité est $\\text{s}^{-1}$.",
      },
      {
        q: "Une activité radioactive diminue :",
        options: ["linéairement", "exponentiellement", "elle reste constante", "elle augmente"],
        answer: 1,
        explain: "La loi $N(t)=N_0e^{-\\lambda t}$ est une décroissance exponentielle.",
      },
    ],
  },
  {
    slug: "svt-genetique",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Génétique et brassage",
      ar: "الوراثة والتخليط الصبغي",
      dar: "La génétique w brassage",
    },
    summary: {
      fr: "Méiose, brassages chromosomiques et transmission des caractères.",
      ar: "الانقسام المنصف، التخليط الصبغي وانتقال الصفات.",
      dar: "Méiose, brassage chromosomique w transmission.",
    },
    minutes: 6,
    chunks: [
      {
        title: "La méiose en bref",
        body: String.raw`La **méiose** produit 4 cellules haploïdes ($n$ chromosomes) à partir d'une cellule diploïde ($2n$).

Deux divisions successives :

1. **Réductionnelle** : séparation des chromosomes homologues → $n$ chromosomes doubles.
2. **Équationnelle** : séparation des chromatides sœurs → $n$ chromosomes simples.

**Brassage interchromosomique** : orientation aléatoire des paires d'homologues en métaphase I.
**Brassage intrachromosomique** : crossing-over en prophase I, qui échange des segments entre chromatides homologues.`,
        checkpoint: {
          q: "Le crossing-over a lieu pendant :",
          options: ["la prophase I", "la métaphase II", "l'anaphase II", "la télophase II"],
          answer: 0,
          explain:
            "Le brassage intrachromosomique se produit en prophase I, quand les chromosomes homologues sont appariés.",
        },
      },
      {
        title: "Monohybridisme",
        body: String.raw`Un **monohybridisme** étudie un seul caractère.

Croisement de deux homozygotes : $F_1$ est 100 % hybride. Puis $F_1 \times F_1$ donne en $F_2$ :

$$3/4 \text{ dominant} : 1/4 \text{ récessif}$$

soit un rapport phénotypique $3:1$.

**Test-cross** : croiser un individu de phénotype dominant avec un homozygote récessif. Si toute la descendance est homogène, l'individu testé était homozygote ; si 50/50, il était hétérozygote.`,
        checkpoint: {
          q: "Le croisement $F_1 \\times F_1$ de deux hétérozygotes donne en $F_2$ :",
          options: ["$1:1$", "$3:1$", "$9:3:3:1$", "$1:2:1$ en phénotypes"],
          answer: 1,
          explain: "Pour la dominance simple, on obtient 3/4 dominants et 1/4 récessifs, soit 3:1.",
        },
      },
      {
        title: "Transmission humaine",
        body: String.raw`Un **arbre généalogique** se lit en observant :

- la transmission **autosomale** ou liée au sexe ;
- le caractère **dominant** (apparaît à chaque génération) ou **récessif** (saute des générations) ;
- les parents d'un enfant atteint.

Exemple : la myopathie de Duchenne est **récessive liée à l'X** : les garçons sont beaucoup plus touchés, car ils n'ont qu'un X.

> Astuce : commence toujours par te demander « est-ce que le caractère est lié au sexe ? » — les fréquences chez les garçons et les filles orientent la réponse.`,
        checkpoint: {
          q: "Un caractère qui touche surtout les garçons est probablement :",
          options: [
            "autosomal dominant",
            "lié à l'X récessif",
            "autosomal récessif",
            "d'origine environnementale",
          ],
          answer: 1,
          explain:
            "Les garçons n'ont qu'un chromosome X : une mutation récessive sur cet X s'exprime directement.",
        },
      },
    ],
    extra: [
      {
        q: "La méiose produit :",
        options: [
          "2 cellules diploïdes",
          "4 cellules haploïdes",
          "4 cellules diploïdes",
          "2 cellules haploïdes",
        ],
        answer: 1,
        explain: "Deux divisions successives donnent 4 cellules haploïdes.",
      },
      {
        q: "Un individu hétérozygote Aa produit combien de types de gamètes ?",
        options: ["1", "2", "3", "4"],
        answer: 1,
        explain: "Deux types : A et a, à parts égales (50 % / 50 %).",
      },
    ],
  },
  {
    slug: "philo-liberte",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "La liberté",
      ar: "الحرية",
      dar: "La liberté",
    },
    summary: {
      fr: "Sommes-nous vraiment libres ? Déterminisme, libre arbitre et responsabilité.",
      ar: "هل نحن أحرار حقاً؟ الحتمية، الإرادة الحرة والمسؤولية.",
      dar: "Wach 7na 7rar? Déterminisme, libre arbitre w responsabilité.",
    },
    minutes: 6,
    chunks: [
      {
        title: "Être libre, c'est faire ce qu'on veut ?",
        body: String.raw`La liberté semble d'abord l'absence de contrainte : pouvoir faire ce que l'on désire.

Mais désirer n'est pas choisir. **Spinoza** montre que nous sommes déterminés par des causes (désirs, habitudes, milieu) que nous ignorons souvent. Croire que l'on est libre parce qu'on suit ses désirs est donc une **illusion** : « les hommes se croient libres parce qu'ils sont conscients de leurs désirs et ignorants des causes qui les déterminent. »

**Problème** : si tout est déterminé, la liberté n'est-elle qu'un mot ?`,
        checkpoint: {
          q: "Pour Spinoza, l'illusion de la liberté vient de :",
          options: [
            "la conscience des causes qui nous déterminent",
            "l'ignorance des causes qui nous déterminent",
            "l'absence totale de désirs",
            "la toute-puissance de la volonté",
          ],
          answer: 1,
          explain:
            "Les hommes ignorent les causes qui les déterminent, et prennent cette ignorance pour de la liberté.",
        },
      },
      {
        title: "Le libre arbitre",
        body: String.raw`Le **libre arbitre** est la capacité de choisir entre plusieurs possibles, indépendamment des causes extérieures.

**Descartes** : la volonté est infinie et peut suspendre le jugement ; c'est en elle que réside la liberté.

**Sartre** : « l'homme est condamné à être libre ». Il n'y a pas de nature humaine qui nous précéderait : nous nous faisons par nos choix. La liberté est totale mais **angoissante**, car elle implique la responsabilité de ce que nous devenons.

> Attention : chez Sartre, la liberté n'est pas faire n'importe quoi ; c'est devoir **choisir** et **assumer**.`,
        checkpoint: {
          q: "« L'homme est condamné à être libre » est une idée de :",
          options: ["Descartes", "Sartre", "Spinoza", "Kant"],
          answer: 1,
          explain: "C'est la thèse existentialiste de Sartre : nous sommes responsables de nos choix.",
        },
      },
      {
        title: "Liberté et responsabilité",
        body: String.raw`La liberté implique la **responsabilité** : celui qui choisit doit répondre de ses actes devant les autres.

Mais la responsabilité est limitée par des facteurs extérieurs : éducation, conditions sociales, contraintes matérielles. D'où la distinction entre :

- **liberté négative** : absence de contrainte ;
- **liberté positive** : capacité réelle de réaliser ses choix.

**Méthode de dissertation** :
1. Thèse : la liberté comme absence de contrainte.
2. Antithèse : le déterminisme (Spinoza) et les limites sociales.
3. Synthèse : une liberté située, qui se construit par la conscience et l'action.`,
        checkpoint: {
          q: "Quelle formulation correspond à la liberté positive ?",
          options: [
            "Personne ne m'empêche de faire ce que je veux",
            "J'ai les moyens réels de réaliser mes choix",
            "Je ne subis aucune contrainte extérieure",
            "Je peux agir sans aucune règle",
          ],
          answer: 1,
          explain:
            "La liberté positive désigne la capacité effective d'agir, pas seulement l'absence d'obstacle.",
        },
      },
    ],
    extra: [
      {
        q: "Le déterminisme affirme que :",
        options: [
          "tout événement a une cause",
          "l'homme est totalement libre",
          "rien ne peut être expliqué",
          "la liberté est une illusion morale",
        ],
        answer: 0,
        explain: "Le déterminisme est l'idée que tout effet a une cause, y compris nos choix.",
      },
      {
        q: "Pour Sartre, choisir engage :",
        options: [
          "seulement soi-même",
          "une responsabilité envers toute l'humanité",
          "uniquement le passé",
          "aucune responsabilité",
        ],
        answer: 1,
        explain: "En choisissant, on choisit une image de l'homme : la responsabilité est collective.",
      },
    ],
  },
  {
    slug: "fr-figures",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Les figures de style",
      ar: "الصور البلاغية",
      dar: "Les figures de style",
    },
    summary: {
      fr: "Analogie, insistance et opposition : les figures à reconnaître dans un texte.",
      ar: "التشبيه، التوكيد والتضاد: الصور التي يجب معرفتها.",
      dar: "Analogie, insistance w opposition: les figures li tkhass.",
    },
    minutes: 5,
    chunks: [
      {
        title: "Figures d'analogie",
        body: String.raw`**La comparaison** rapproche deux réalités avec un outil de comparaison (comme, tel que, ressembler à).

> « Ses yeux sont **comme** deux étoiles. »

**La métaphore** rapproche sans outil ; c'est une comparaison condensée.

> « Cet homme est **un lion**. »

**La personnification** attribue des traits humains à une chose ou un animal.

> « La lune **sourit** dans le ciel. »

Astuce : si tu peux ajouter « comme », c'est une comparaison ; sinon, c'est une métaphore.`,
        checkpoint: {
          q: "« La ville dort » est une :",
          options: ["comparaison", "personnification", "antithèse", "hyperbole"],
          answer: 1,
          explain: "On attribue à la ville une action humaine (dormir) : c'est une personnification.",
        },
      },
      {
        title: "Figures d'insistance",
        body: String.raw`**L'anaphore** répète un mot en début de phrase ou de vers.

> « **Paris**, c'est la ville. **Paris**, c'est mon pays. »

**L'hyperbole** exagère pour frapper les esprits.

> « Je te l'ai dit **mille fois**. »

**La gradation** ordonne des termes d'intensité croissante ou décroissante.

> « Il a peur, il tremble, il **s'effondre**. »

Ces figures créent un effet d'**insistance** ou de **force émotionnelle**.`,
        checkpoint: {
          q: "« Je meurs de faim » est une :",
          options: ["hyperbole", "anaphore", "métaphore", "antithèse"],
          answer: 0,
          explain: "L'expression exagère la réalité : on parle d'hyperbole.",
        },
      },
      {
        title: "Figures d'opposition",
        body: String.raw`**L'antithèse** oppose deux termes ou deux idées.

> « Le silence **et** le bruit se disputent la ville. »

**L'oxymore** réunit deux termes contradictoires dans une même expression. C'est une antithèse **condensée**.

> « Cette obscure **clarté**… » (Corneille)

**Le chiasme** dispose des éléments en miroir ($ABBA$).

> « Il faut manger pour vivre et non pas vivre pour manger. »

Ces figures soulignent un **conflit**, une **tension** ou une **complexité**.`,
        checkpoint: {
          q: "« Une douce violence » est un :",
          options: ["oxymore", "chiasme", "anaphore", "gradation"],
          answer: 0,
          explain:
            "Deux mots contradictoires (douce / violence) sont réunis dans une même expression : c'est un oxymore.",
        },
      },
    ],
    extra: [
      {
        q: "« Tes cheveux sont comme de l'or » est une :",
        options: ["métaphore", "comparaison", "personnification", "hyperbole"],
        answer: 1,
        explain: "L'outil de comparaison « comme » est présent : c'est une comparaison.",
      },
      {
        q: "Dans « Je suis seul, je suis triste, je suis perdu », on reconnaît :",
        options: ["une anaphore", "un oxymore", "un chiasme", "une personnification"],
        answer: 0,
        explain: "Le mot « je suis » est répété en début de proposition : c'est une anaphore.",
      },
    ],
  },
  {
    slug: "ar-balagha",
    subject: "ar",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Rhétorique arabe (Balagha)",
      ar: "الصور البلاغية في اللغة العربية",
      dar: "Balagha (3arbiya)",
    },
    summary: {
      fr: "التشبيه، الاستعارة والكناية : أركانها وطرق التمييز بينها.",
      ar: "التشبيه، الاستعارة والكناية: أركانها وطرق التمييز بينها.",
      dar: "Tachbih, isti3ara w kinaya: les bases.",
    },
    minutes: 6,
    chunks: [
      {
        title: "أركان التشبيه",
        body: String.raw`التشبيه هو عقد مقارنة بين شيئين يجمعهما وجه شبه، باستعمال أداة من أدوات التشبيه (الكاف، كأن، مثل، شبه).

**مثال** : «العلمُ **كالنورِ** في الهداية».

أركان التشبيه أربعة :

1. **المشبَّه** : العلم.
2. **المشبَّه به** : النور.
3. **أداة التشبيه** : الكاف.
4. **وجه الشبه** : الهداية.

إذا حُذفت الأداة ووجه الشبه، صار التشبيه **بليغاً**، ويقترب من الاستعارة.`,
        checkpoint: {
          q: String.raw`في قولنا: «البطلُ كالأسدِ في الشجاعة»، أداة التشبيه هي:`,
          options: ["البطل", "الأسد", "الكاف", "الشجاعة"],
          answer: 2,
          explain: "الكاف هي أداة التشبيه، أما البطل فهو المشبَّه والأسد هو المشبَّه به.",
        },
      },
      {
        title: "الاستعارة",
        body: String.raw`الاستعارة تشبيه **حُذف أحد طرفيه** (المشبَّه أو المشبَّه به).

- **استعارة تصريحية** : يُحذف المشبَّه ويُذكر المشبَّه به.
  > «ثارَ **الأسدُ** في المعركة» أي البطل.
- **استعارة مكنية** : يُحذف المشبَّه به ويُبقى أحد لوازمه.
  > «**يبتسمُ** الصباحُ» (شبّه الصباح بإنسان يبتسم).

**الفرق** : في التصريحية نرى المشبَّه به صراحة، وفي المكنية نخفي المشبَّه به ونترك قرينة تدل عليه.`,
        checkpoint: {
          q: String.raw`«طار الخبرُ في المدينة» استعارة:`,
          options: ["تصريحية", "مكنية", "كناية", "تشبيه بليغ"],
          answer: 1,
          explain:
            "حُذف المشبَّه به (الطائر) وبقيت قرينة الطيران، فالكلام استعارة مكنية.",
        },
      },
      {
        title: "الكناية",
        body: String.raw`الكناية لفظ يُطلق ويُراد به لازمُ معناه، مع إمكان إرادة المعنى الحقيقي.

- **كناية عن صفة** : «فلانٌ **كثيرُ الرمادِ**» ← كناية عن الكرم.
- **كناية عن موصوف** : «**ابنُ السبيل**» ← كناية عن المسافر.
- **كناية عن نسبة** : «العلمُ في يده» ← كناية عن التمكّن.

> الفرق بينها وبين الاستعارة: الاستعارة تعتمد على **التشبيه**، والكناية تعتمد على **اللزوم** بين اللفظ والمعنى.`,
        checkpoint: {
          q: String.raw`«فلانٌ طويلُ اليد» كناية عن:`,
          options: ["الطول", "السخاء أو السرقة حسب السياق", "القوة البدنية", "الحكمة"],
          answer: 1,
          explain:
            "المعنى الحرفي غير مقصود، بل لازمه: السخاء أو الأخذ، ويحدده السياق.",
        },
      },
    ],
    extra: [
      {
        q: String.raw`أي العبارات التالية استعارة تصريحية؟`,
        options: [
          "العلمُ كالنور",
          "العلمُ نورٌ يهدي",
          "فلانٌ كثيرُ الرماد",
          "البطلُ كالأسد",
        ],
        answer: 1,
        explain: "في «العلمُ نور» حُذف المشبَّه به (المصباح مثلاً) وذُكر المشبَّه به صريحاً، فهي تصريحية.",
      },
      {
        q: String.raw`التشبيه البليغ هو ما حُذف منه:`,
        options: ["المشبَّه فقط", "الأداة ووجه الشبه", "المشبَّه به فقط", "كل الأركان"],
        answer: 1,
        explain: "يحذف الأداة ووجه الشبه، فيبقى المشبَّه والمشبَّه به فقط.",
      },
    ],
  },
  {
    slug: "en-essay",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Écrire un essai en anglais",
      ar: "كتابة مقال بالإنجليزية",
      dar: "Write an essay b l'anglais",
    },
    summary: {
      fr: "Structure, connecteurs logiques et erreurs fréquentes à l'examen.",
      ar: "البنية، أدوات الربط والأخطاء الشائعة.",
      dar: "Structure, linking words w les erreurs li kayt3awdo.",
    },
    minutes: 5,
    chunks: [
      {
        title: "Structure: intro, body, conclusion",
        body: String.raw`Every Bac essay needs three parts.

**1. Introduction** — one or two sentences that restate the topic and announce your plan.

> *Technology has changed the way students learn. In this essay, I will discuss its benefits and its limits.*

**2. Body** — one idea per paragraph. Start each paragraph with a clear topic sentence, then give an example.

**3. Conclusion** — summarise without adding new ideas, and give your personal opinion.

> **Rule of thumb:** 1 paragraph = 1 idea.`,
        checkpoint: {
          q: "What should a body paragraph start with?",
          options: [
            "A personal anecdote",
            "A clear topic sentence",
            "A quotation always",
            "The conclusion",
          ],
          answer: 1,
          explain: "A topic sentence announces the single idea developed in that paragraph.",
        },
      },
      {
        title: "Linking words",
        body: String.raw`Linking words make your writing smooth and earn marks.

| Function | Words |
|---|---|
| Addition | *moreover, in addition, furthermore* |
| Contrast | *however, nevertheless, on the other hand* |
| Cause | *because, since, due to* |
| Consequence | *therefore, as a result, consequently* |
| Example | *for instance, such as* |
| Conclusion | *in short, to sum up, all in all* |

> Don't start every sentence with *Also*. Vary your connectors — examiners notice.`,
        checkpoint: {
          q: "Which connector introduces a contrast?",
          options: ["Moreover", "However", "Therefore", "For instance"],
          answer: 1,
          explain: "*However* introduces an opposing idea; the others add, conclude or illustrate.",
        },
      },
      {
        title: "Common mistakes to avoid",
        body: String.raw`**1. Mother-tongue transfer.** Don't translate word by word from Arabic or French.

**2. Missing subject.** English always needs one: *~~Is important~~* → **It is important**.

**3. Wrong tense sequence.** Use present simple for facts, past simple for finished events.

**4. Repetition.** Replace *good* with *beneficial, effective, valuable*; replace *bad* with *harmful, damaging*.

**5. No paragraphing.** A wall of text loses marks even when the English is correct.

> **Exam tip:** keep 5 minutes at the end to check subject–verb agreement and plural **-s**.`,
        checkpoint: {
          q: "Choose the correct sentence:",
          options: [
            "Is important to study every day.",
            "It is important to study every day.",
            "Important is to study every day.",
            "To study is important it.",
          ],
          answer: 1,
          explain: "English needs an explicit subject: *It is important…*.",
        },
      },
    ],
    extra: [
      {
        q: "Which word best replaces *very good* in an essay?",
        options: ["beneficial", "nice", "okay", "cool"],
        answer: 0,
        explain: "*Beneficial* is precise and academic; the others are too informal.",
      },
      {
        q: "The conclusion should:",
        options: [
          "introduce a brand-new argument",
          "summarise the main ideas and give an opinion",
          "repeat the introduction word for word",
          "be longer than the body",
        ],
        answer: 1,
        explain: "A conclusion restates the main points and may give a personal standpoint.",
      },
    ],
  },
];
