import type { Lesson } from "../types";

export const LESSONS_1BAC: Lesson[] = [
  {
    slug: "math-suites",
    subject: "math",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: {
      fr: "Les suites numériques",
      ar: "المتتاليات العددية",
      dar: "Les suites numériques",
    },
    summary: {
      fr: "Suites arithmétiques, géométriques et sommes des termes.",
      ar: "المتتاليات الحسابية والهندسية ومجموع الحدود.",
      dar: "Suites arithmétiques, géométriques w les sommes.",
    },
    minutes: 5,
    module: "Analyse",
    fiche: { fr: String.raw`- Suite arithmétique : Une suite $(u_n)$ est **arithmétique** de raison $r$ si :
- Suite géométrique : Une suite $(u_n)$ est **géométrique** de raison $q$ ($q \neq 0$) si :
- Monotonie et convergence : 1. Calculer $u_{n+1} - u_n$ : si c'est positif, la suite est…`, ar: String.raw`- المتتالية الحسابية: $u_{n+1}=u_n+r$ والحد العام $u_n=u_0+nr$.
- المتتالية الهندسية: $u_{n+1}=q\,u_n$ والحد العام $u_n=u_0 q^n$.
- الرتابة والتقارب: التزايدية والمحدودة من الأعلى تتقارب.` },
    chunks: [
      {
        title: "Suite arithmétique",
        body: String.raw`Une suite $(u_n)$ est **arithmétique** de raison $r$ si :

$$u_{n+1} = u_n + r$$

Terme général :

$$u_n = u_0 + n r \qquad \text{ou} \qquad u_n = u_p + (n-p)r$$

Somme des $n$ premiers termes :

$$S = \frac{(\text{premier} + \text{dernier}) \times \text{nombre de termes}}{2}$$

Exemple : $u_0 = 3$, $r = 2$, donc $u_{10} = 3 + 10 \times 2 = 23$.`,
        ar: {
          title: "المتتالية الحسابية",
          body: String.raw`تكون المتتالية $(u_n)$ **حسابية** أساسها $r$ إذا:

$$u_{n+1} = u_n + r$$

الحد العام:

$$u_n = u_0 + n r \qquad \text{أو} \qquad u_n = u_p + (n-p)r$$

مجموع الحدود $n$ الأولى:

$$S = \frac{(\text{الأول} + \text{الأخير}) \times \text{عدد الحدود}}{2}$$

مثال: $u_0 = 3$، $r = 2$، إذن $u_{10} = 3 + 10 \times 2 = 23$.`,
        },
        checkpoint: {
          q: "$u_0 = 5$ et $r = 3$. Que vaut $u_4$ ?",
          options: ["$12$", "$17$", "$20$", "$15$"],
          answer: 1,
          explain: "$u_4 = u_0 + 4r = 5 + 4\\times 3 = 17$.",
        },
      },
      {
        title: "Suite géométrique",
        body: String.raw`Une suite $(u_n)$ est **géométrique** de raison $q$ ($q \neq 0$) si :

$$u_{n+1} = q \times u_n$$

Terme général :

$$u_n = u_0 \times q^n$$

Somme (pour $q \neq 1$) :

$$S = u_0 \times \frac{1 - q^{n+1}}{1 - q}$$

**Convergence** : si $|q| < 1$, alors $q^n \to 0$ et la suite converge vers 0.`,
        ar: {
          title: "المتتالية الهندسية",
          body: String.raw`تكون المتتالية $(u_n)$ **هندسية** أساسها $q$ ($q \neq 0$) إذا:

$$u_{n+1} = q \times u_n$$

الحد العام:

$$u_n = u_0 \times q^n$$

المجموع (من أجل $q \neq 1$):

$$S = u_0 \times \frac{1 - q^{n+1}}{1 - q}$$

**التقارب**: إذا كان $|q| < 1$، فإن $q^n \to 0$ والمتتالية تتقارب نحو 0.`,
        },
        checkpoint: {
          q: "$u_0 = 2$ et $q = 3$. Que vaut $u_3$ ?",
          options: ["$18$", "$54$", "$24$", "$81$"],
          answer: 1,
          explain: "$u_3 = u_0 \\times q^3 = 2 \\times 27 = 54$.",
        },
      },
      {
        title: "Monotonie et convergence",
        body: String.raw`Pour étudier une suite :

1. Calculer $u_{n+1} - u_n$ : si c'est positif, la suite est **croissante**.
2. Ou comparer $\dfrac{u_{n+1}}{u_n}$ à 1 (termes positifs).
3. Une suite **croissante et majorée** converge (théorème de convergence monotone).

Exemple : $u_n = 1 - \dfrac{1}{n}$ est croissante et majorée par 1, donc elle converge vers 1.`,
        ar: {
          title: "الرتابة والتقارب",
          body: String.raw`لدراسة متتالية:

1. احسب $u_{n+1} - u_n$: إذا كان موجباً فالمتتالية **تزايدية**.
2. أو قارن $\dfrac{u_{n+1}}{u_n}$ مع 1 (الحدود موجبة).
3. المتتالية **التزايدية والمحدودة من الأعلى** تتقارب (مبرهنة التقارب الرتيب).

مثال: $u_n = 1 - \dfrac{1}{n}$ تزايدية ومحدودة من الأعلى بـ 1، إذن تتقارب نحو 1.`,
        },
        checkpoint: {
          q: "Une suite croissante et majorée :",
          options: ["diverge", "converge", "est constante", "est géométrique"],
          answer: 1,
          explain: "C'est le théorème de convergence monotone : croissante + majorée ⇒ convergente.",
        },
      },
    ],
    extra: [
      {
        q: "La raison d'une suite arithmétique se calcule par :",
        options: ["$u_n - u_0$", "$u_{n+1} - u_n$", "$u_{n+1}/u_n$", "$u_n + u_{n+1}$"],
        answer: 1,
        explain: "La raison est la différence constante entre deux termes consécutifs.",
      },
      {
        q: "Si $|q| < 1$, alors $q^n$ tend vers :",
        options: ["$1$", "$0$", "$+\\infty$", "$q$"],
        answer: 1,
        explain: "Une puissance d'un nombre entre $-1$ et $1$ tend vers 0.",
      },
    ],
  },
  {
    slug: "pc-mole",
    subject: "pc",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "La mole et les concentrations",
      ar: "المول والتراكيز",
      dar: "La mole w les concentrations",
    },
    summary: {
      fr: "Quantité de matière, concentration et dilution.",
      ar: "كمية المادة، التركيز والتخفيف.",
      dar: "Quantité de matière, concentration w dilution.",
    },
    minutes: 5,
    module: "Mécanique",
    fiche: { fr: String.raw`- Quantité de matière : La quantité de matière $n$ se mesure en **moles** (mol).
- Concentration : La concentration molaire d'une solution :
- Dilution : Diluer une solution, c'est ajouter du solvant : la quantité de matière de soluté **ne…`, ar: String.raw`- كمية المادة: $n=m/M$ وبالنسبة للغاز $n=V/V_m$.
- التركيز: $C=n/V$ و $C_m=m/V$.
- التخفيف: $C_1V_1=C_2V_2$ وكمية المادة ثابتة.` },
    chunks: [
      {
        title: "Quantité de matière",
        body: String.raw`La quantité de matière $n$ se mesure en **moles** (mol).

$$n = \frac{m}{M}$$

avec $m$ la masse en grammes et $M$ la masse molaire en g/mol.

Pour un gaz, dans les conditions normales :

$$n = \frac{V}{V_m} \qquad V_m = 24\,\text{L/mol}$$

Exemple : $18\,\text{g}$ d'eau, $M = 18\,\text{g/mol}$ ⇒ $n = 1\,\text{mol}$.`,
        ar: {
          title: "كمية المادة",
          body: String.raw`تُقاس كمية المادة $n$ بـ **المول** (mol).

$$n = \frac{m}{M}$$

حيث $m$ الكتلة بالغرام و $M$ الكتلة المولية بـ g/mol.

بالنسبة للغاز، في الشروط النظامية:

$$n = \frac{V}{V_m} \qquad V_m = 24\,\text{L/mol}$$

مثال: $18\,\text{g}$ من الماء، $M = 18\,\text{g/mol}$ ⇒ $n = 1\,\text{mol}$.`,
        },
        checkpoint: {
          q: "Combien de moles dans 36 g d'eau ($M = 18\\,\\text{g/mol}$) ?",
          options: ["$0{,}5$", "$1$", "$2$", "$18$"],
          answer: 2,
          explain: "$n = m/M = 36/18 = 2\\,\\text{mol}$.",
        },
      },
      {
        title: "Concentration",
        body: String.raw`La concentration molaire d'une solution :

$$C = \frac{n}{V}$$

avec $n$ en mol et $V$ en litres. Elle s'exprime en mol/L.

La concentration massique :

$$C_m = \frac{m}{V} = C \times M$$

Exemple : $0{,}5\,\text{mol}$ de sel dans $2\,\text{L}$ d'eau ⇒ $C = 0{,}25\,\text{mol/L}$.`,
        ar: {
          title: "التركيز",
          body: String.raw`التركيز المولي لمحلول:

$$C = \frac{n}{V}$$

حيث $n$ بالمول و $V$ باللتر. يُعبَّر عنه بـ mol/L.

التركيز الكتلي:

$$C_m = \frac{m}{V} = C \times M$$

مثال: $0{,}5\,\text{mol}$ من الملح في $2\,\text{L}$ من الماء ⇒ $C = 0{,}25\,\text{mol/L}$.`,
        },
        checkpoint: {
          q: "$0{,}2\\,\\text{mol}$ dans $500\\,\\text{mL}$ de solution : $C$ vaut :",
          options: ["$0{,}1\\,\\text{mol/L}$", "$0{,}4\\,\\text{mol/L}$", "$0{,}2\\,\\text{mol/L}$", "$2\\,\\text{mol/L}$"],
          answer: 1,
          explain: "$V = 0{,}5\\,\\text{L}$ et $C = n/V = 0{,}2/0{,}5 = 0{,}4\\,\\text{mol/L}$.",
        },
      },
      {
        title: "Dilution",
        body: String.raw`Diluer une solution, c'est ajouter du solvant : la quantité de matière de soluté **ne change pas**.

$$C_1 V_1 = C_2 V_2$$

(où 1 = solution mère, 2 = solution fille)

Exemple : préparer $100\,\text{mL}$ de solution à $0{,}1\,\text{mol/L}$ à partir d'une solution à $1\,\text{mol/L}$ :

$$V_1 = \frac{C_2 V_2}{C_1} = \frac{0{,}1 \times 0{,}1}{1} = 0{,}01\,\text{L} = 10\,\text{mL}$$`,
        ar: {
          title: "التخفيف",
          body: String.raw`تخفيف محلول يعني إضافة مذيب: كمية مادة المذاب **لا تتغير**.

$$C_1 V_1 = C_2 V_2$$

(حيث 1 = المحلول الأم، 2 = المحلول الابن)

مثال: تحضير $100\,\text{mL}$ من محلول بـ $0{,}1\,\text{mol/L}$ انطلاقاً من محلول بـ $1\,\text{mol/L}$:

$$V_1 = \frac{C_2 V_2}{C_1} = \frac{0{,}1 \times 0{,}1}{1} = 0{,}01\,\text{L} = 10\,\text{mL}$$`,
        },
        checkpoint: {
          q: "Lors d'une dilution, quelle grandeur reste constante ?",
          options: [
            "la concentration",
            "la quantité de matière de soluté",
            "le volume de solution",
            "la masse de solvant",
          ],
          answer: 1,
          explain: "On ajoute du solvant, mais on ne retire pas de soluté : $n$ est constant.",
        },
      },
    ],
    extra: [
      {
        q: "La masse molaire de l'eau $H_2O$ est :",
        options: ["$16\\,\\text{g/mol}$", "$18\\,\\text{g/mol}$", "$20\\,\\text{g/mol}$", "$2\\,\\text{g/mol}$"],
        answer: 1,
        explain: "$2\\times 1 + 16 = 18\\,\\text{g/mol}$.",
      },
      {
        q: "La concentration molaire s'exprime en :",
        options: ["g/L", "mol/L", "mol", "g/mol"],
        answer: 1,
        explain: "$C = n/V$ avec $n$ en mol et $V$ en L, donc mol/L.",
      },
    ],
  },
  {
    slug: "svt-cellule",
    subject: "svt",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "La cellule, unité du vivant",
      ar: "الخلية، وحدة الكائن الحي",
      dar: "La cellule, unité du vivant",
    },
    summary: {
      fr: "Membrane, organites et mitose.",
      ar: "الغشاء، العضيات والانقسام الخيطي.",
      dar: "Membrane, organites w mitose.",
    },
    minutes: 5,
    module: "Génétique",
    fiche: { fr: String.raw`- La membrane plasmique : La membrane plasmique est une **bicouche lipidique** qui entoure la…
- Les organites : Principaux organites de la cellule eucaryote :
- La mitose : La mitose est la division **conforme** : une cellule mère donne deux cellules filles…`, ar: String.raw`- الغشاء البلازمي: طبقة دهنية مزدوجة نفاذة انتقائياً.
- العضيات: النواة، الميتوكوندري، الشبكة الإندوبلازمية، غولجي، البلاستيدة.
- الانقسام الخيطي: انقسام مطابق يضمن النمو والتجديد.` },
    chunks: [
      {
        title: "La membrane plasmique",
        body: String.raw`La membrane plasmique est une **bicouche lipidique** qui entoure la cellule.

Elle est **sélectivement perméable** : elle laisse passer certaines molécules (eau, gaz) et en bloque d'autres.

Deux types de transports :

- **passif** : sans énergie, dans le sens du gradient (diffusion) ;
- **actif** : avec consommation d'énergie (ATP), contre le gradient.

> La membrane est aussi le siège de la reconnaissance cellulaire grâce aux protéines de surface.`,
        ar: {
          title: "الغشاء البلازمي",
          body: String.raw`الغشاء البلازمي **طبقة دهنية مزدوجة** تحيط بالخلية.

وهو **نفاذ انتقائي**: يسمح بمرور بعض الجزيئات (الماء، الغازات) ويمنع أخرى.

نوعان من النقل:

- **سلبي**: دون طاقة، في اتجاه التدرج (الانتشار)؛
- **نشط**: باستهلاك الطاقة (ATP)، عكس التدرج.

> الغشاء أيضاً مقر التعرف الخلوي بفضل بروتينات السطح.`,
        },
        checkpoint: {
          q: "Le transport actif se distingue du transport passif par :",
          options: [
            "l'absence de protéines",
            "la consommation d'énergie",
            "le sens du gradient uniquement",
            "la taille des molécules",
          ],
          answer: 1,
          explain: "Le transport actif consomme de l'ATP et peut aller contre le gradient.",
        },
      },
      {
        title: "Les organites",
        body: String.raw`Principaux organites de la cellule eucaryote :

- **Noyau** : contient l'ADN, dirige l'activité cellulaire.
- **Mitochondrie** : production d'énergie (ATP) par respiration.
- **Réticulum endoplasmique** : synthèse des protéines et des lipides.
- **Appareil de Golgi** : maturation et transport des protéines.
- **Chloroplaste** (végétaux) : photosynthèse.

La cellule végétale possède en plus une **paroi** et des chloroplastes.`,
        ar: {
          title: "العضيات",
          body: String.raw`العضيات الرئيسية للخلية حقيقية النواة:

- **النواة**: تحتوي على الـ ADN وتوجه نشاط الخلية.
- **الميتوكوندري**: إنتاج الطاقة (ATP) بالتنفس.
- **الشبكة الإندوبلازمية**: تركيب البروتينات والدهون.
- **جهاز غولجي**: نضج البروتينات ونقلها.
- **البلاستيدة الخضراء** (النباتات): التركيب الضوئي.

تمتلك الخلية النباتية إضافة إلى ذلك **جداراً** وبلاستيدات خضراء.`,
        },
        checkpoint: {
          q: "Quel organite produit l'ATP par respiration ?",
          options: ["le noyau", "la mitochondrie", "le Golgi", "le ribosome"],
          answer: 1,
          explain: "La mitochondrie est la centrale énergétique de la cellule.",
        },
      },
      {
        title: "La mitose",
        body: String.raw`La mitose est la division **conforme** : une cellule mère donne deux cellules filles génétiquement identiques.

Quatre phases :

1. **Prophase** : condensation des chromosomes.
2. **Métaphase** : alignement sur la plaque équatoriale.
3. **Anaphase** : séparation des chromatides vers les pôles.
4. **Télophase** : formation de deux noyaux, puis cytodiérèse.

La mitose assure la **croissance** et le **renouvellement** des cellules.`,
        ar: {
          title: "الانقسام الخيطي",
          body: String.raw`الانقسام الخيطي انقسام **مطابق**: خلية أم تعطي خليتين بنتين متطابقتين وراثياً.

أربع مراحل:

1. **الطور التمهيدي**: تكثف الصبغيات.
2. **الطور الاستوائي**: اصطفاف على الصفيحة الاستوائية.
3. **الطور الانفصالي**: انفصال الصبغيات نحو القطبين.
4. **الطور النهائي**: تشكل نواتين ثم انقسام السيتوبلازم.

يضمن الانقسام الخيطي **النمو** و**تجديد** الخلايا.`,
        },
        checkpoint: {
          q: "Les chromosomes s'alignent sur la plaque équatoriale pendant :",
          options: ["la prophase", "la métaphase", "l'anaphase", "la télophase"],
          answer: 1,
          explain: "C'est la métaphase : les chromosomes sont au centre de la cellule.",
        },
      },
    ],
    extra: [
      {
        q: "La mitose donne :",
        options: [
          "deux cellules identiques",
          "quatre cellules haploïdes",
          "deux cellules différentes",
          "une seule cellule géante",
        ],
        answer: 0,
        explain: "La mitose est une division conforme : deux cellules filles identiques à la cellule mère.",
      },
      {
        q: "La paroi cellulosique se trouve chez :",
        options: ["les cellules animales", "les cellules végétales", "les virus", "les bactéries uniquement"],
        answer: 1,
        explain: "La paroi rigide est caractéristique de la cellule végétale.",
      },
    ],
  },
  {
    slug: "fr-argumentatif",
    subject: "fr",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Le texte argumentatif",
      ar: "النص الحجاجي",
      dar: "Le texte argumentatif",
    },
    summary: {
      fr: "Thèse, arguments, exemples et connecteurs logiques.",
      ar: "الأطروحة، الحجج، الأمثلة والروابط المنطقية.",
      dar: "Thèse, arguments, exemples w connecteurs logiques.",
    },
    minutes: 5,
    module: "Littérature",
    fiche: { fr: String.raw`- Thèse et arguments : Un texte argumentatif défend une **thèse** (l'idée que l'auteur veut faire…
- Les connecteurs logiques : Les connecteurs organisent le raisonnement :
- Construire un plan : **Plan dialectique** (thèse / antithèse / synthèse) : pour défendre une…`, ar: String.raw`Thèse, arguments, exemples w connecteurs logiques.` },
    chunks: [
      {
        title: "Thèse et arguments",
        body: String.raw`Un texte argumentatif défend une **thèse** (l'idée que l'auteur veut faire admettre) à l'aide d'**arguments** illustrés par des **exemples**.

La structure de base :

1. **Introduction** : amener le sujet, poser la problématique, annoncer la thèse.
2. **Développement** : un paragraphe par argument, avec un exemple concret.
3. **Conclusion** : bilan et prise de position.

> Un argument sans exemple est une affirmation ; un exemple sans argument est une anecdote. Il faut les deux.`,
        checkpoint: {
          q: "La thèse d'un texte argumentatif est :",
          options: [
            "l'exemple donné par l'auteur",
            "l'idée que l'auteur défend",
            "le sujet du texte",
            "la conclusion du texte",
          ],
          answer: 1,
          explain: "La thèse est l'opinion que l'auteur cherche à faire admettre au lecteur.",
        },
      },
      {
        title: "Les connecteurs logiques",
        body: String.raw`Les connecteurs organisent le raisonnement :

- **Addition** : de plus, en outre, par ailleurs.
- **Cause** : car, parce que, en effet.
- **Conséquence** : donc, par conséquent, ainsi.
- **Opposition** : mais, cependant, en revanche.
- **Illustration** : par exemple, notamment, ainsi.

**Erreur à éviter** : « donc » n'introduit pas une cause. On dit « il pleut, **donc** je prends un parapluie » (conséquence), et non « il pleut donc il y a des nuages » (cause).`,
        checkpoint: {
          q: "Quel connecteur exprime une opposition ?",
          options: ["de plus", "cependant", "donc", "par exemple"],
          answer: 1,
          explain: "« Cependant » marque une opposition, comme « mais » ou « en revanche ».",
        },
      },
      {
        title: "Construire un plan",
        body: String.raw`Deux plans classiques :

**Plan dialectique** (thèse / antithèse / synthèse) : pour défendre une position nuancée.

**Plan thématique** : organiser les arguments par thèmes (économique, social, écologique).

**Méthode** :
1. Reformuler la question en problème.
2. Chercher des arguments dans les deux sens.
3. Choisir un plan qui répond vraiment à la question posée.

> Avant d'écrire, note tes arguments au brouillon : 5 minutes de plan valent mieux qu'une page hors sujet.`,
        checkpoint: {
          q: "Le plan dialectique suit l'ordre :",
          options: [
            "introduction / exemples / conclusion",
            "thèse / antithèse / synthèse",
            "cause / conséquence",
            "arguments pour uniquement",
          ],
          answer: 1,
          explain: "Le plan dialectique confronte une thèse et son antithèse avant une synthèse.",
        },
      },
    ],
    extra: [
      {
        q: "« Il pleut, donc je prends un parapluie » : « donc » exprime :",
        options: ["une cause", "une conséquence", "une opposition", "une illustration"],
        answer: 1,
        explain: "La pluie est la cause, le parapluie est la conséquence introduite par « donc ».",
      },
      {
        q: "Un exemple sert à :",
        options: [
          "remplacer l'argument",
          "illustrer concrètement un argument",
          "allonger le texte",
          "exprimer une opinion personnelle",
        ],
        answer: 1,
        explain: "L'exemple rend l'argument concret et convaincant.",
      },
    ],
  },
];
