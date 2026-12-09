import type { Lesson } from "../types";

export const LESSONS_EXTRA_1BAC: Lesson[] = [
  {
    slug: "math-trigo",
    subject: "math",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: {
      fr: "Trigonométrie : cercle et formules",
      ar: "حساب المثلثات: الدائرة والصيغ",
      dar: "La trigonométrie: cercle w formules",
    },
    summary: {
      fr: "Cercle trigonométrique, équations et formules d'addition.",
      ar: "الدائرة المثلثية، المعادلات وصيغ الجمع.",
      dar: "Cercle trigonométrique, équations w formules d'addition.",
    },
    minutes: 5,
    module: "Géométrie",
    fiche: { fr: "- Le cercle trigonométrique : Sur le cercle trigonométrique (rayon 1), un angle $x$ repère un point de coordonnées :\n- Équations trigonométriques : $$\\cos x = \\cos \\alpha \\iff x = \\alpha + 2k\\pi \\ \\text{ou} \\ x = -\\alpha + 2k\\pi$$\n- Formules d'addition et de duplication : $$\\cos(a+b) = \\cos a\\cos b - \\sin a\\sin b$$", ar: "Cercle trigonométrique, équations w formules d'addition." },
    chunks: [
      {
        title: "Le cercle trigonométrique",
        body: String.raw`Sur le cercle trigonométrique (rayon 1), un angle $x$ repère un point de coordonnées :

$$(\cos x,\ \sin x)$$

**Relation fondamentale** :

$$\cos^2 x + \sin^2 x = 1$$

Valeurs à connaître : $0$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$.

> Astuce : place d'abord l'angle sur le cercle, puis lis le cosinus sur l'axe horizontal et le sinus sur l'axe vertical.`,
        checkpoint: {
          q: "$\\cos\\dfrac{\\pi}{3}$ vaut :",
          options: ["$\\dfrac{1}{2}$", "$\\dfrac{\\sqrt{3}}{2}$", "$\\dfrac{\\sqrt{2}}{2}$", "$1$"],
          answer: 0,
          explain: "$\\cos\\frac{\\pi}{3} = \\frac{1}{2}$ et $\\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$.",
        },
      },
      {
        title: "Équations trigonométriques",
        body: String.raw`$$\cos x = \cos \alpha \iff x = \alpha + 2k\pi \ \text{ou} \ x = -\alpha + 2k\pi$$

$$\sin x = \sin \alpha \iff x = \alpha + 2k\pi \ \text{ou} \ x = \pi - \alpha + 2k\pi$$

On résout d'abord dans $[0, 2\pi[$ en s'aidant du cercle, puis on ajoute la période $2k\pi$.

> Ne jamais oublier la deuxième solution : c'est la source d'erreur la plus fréquente.`,
        checkpoint: {
          q: "Dans $[0,2\\pi[$, $\\sin x = \\dfrac{1}{2}$ a pour solutions :",
          options: ["$\\frac{\\pi}{6}$ seulement", "$\\frac{\\pi}{6}$ et $\\frac{5\\pi}{6}$", "$\\frac{\\pi}{3}$ et $\\frac{2\\pi}{3}$", "$\\frac{\\pi}{2}$"],
          answer: 1,
          explain: "Le sinus vaut $\\frac12$ en $\\frac{\\pi}{6}$ et en $\\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$.",
        },
      },
      {
        title: "Formules d'addition et de duplication",
        body: String.raw`$$\cos(a+b) = \cos a\cos b - \sin a\sin b$$

$$\sin(a+b) = \sin a\cos b + \cos a\sin b$$

En posant $a = b = x$ :

$$\cos 2x = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x$$

$$\sin 2x = 2\sin x\cos x$$

> Ces formules servent surtout à **linéariser** une expression avant de calculer une primitive ou une limite.`,
        checkpoint: {
          q: "$\\sin 2x$ est égal à :",
          options: ["$2\\sin x$", "$2\\sin x\\cos x$", "$\\sin^2 x$", "$\\cos^2 x - \\sin^2 x$"],
          answer: 1,
          explain: "$\\sin 2x = 2\\sin x\\cos x$.",
        },
      },
    ],
    extra: [
      {
        q: "$\\sin^2 x + \\cos^2 x$ vaut :",
        options: ["$0$", "$1$", "$2$", "cela dépend de $x$"],
        answer: 1,
        explain: "C'est la relation fondamentale, vraie pour tout $x$.",
      },
      {
        q: "$\\cos(\\pi - x)$ vaut :",
        options: ["$\\cos x$", "$-\\cos x$", "$\\sin x$", "$-\\sin x$"],
        answer: 1,
        explain: "Le cosinus change de signe en $\\pi - x$.",
      },
    ],
  },
  {
    slug: "math-statistiques",
    subject: "math",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Statistiques descriptives",
      ar: "الإحصاء الوصفي",
      dar: "Les statistiques descriptives",
    },
    summary: {
      fr: "Moyenne, médiane, quartiles, écart-type et lecture d'un diagramme.",
      ar: "المتوسط، الوسيط، الربيعيات، الانحراف المعياري وقراءة المبيان.",
      dar: "Moyenne, médiane, quartiles w l'écart-type.",
    },
    minutes: 5,
    module: "Probabilités & Statistiques",
    fiche: { fr: "- Moyenne et médiane : La **moyenne** d'une série de valeurs $x_i$ d'effectifs $n_i$ :\n- Quartiles et écart interquartile : Le **premier quartile** $Q_1$ laisse 25 % des valeurs en dessous ; le **troisième** $Q_3$ en laisse 75 % en dessous.\n- Écart-type : La **variance** est la moyenne des carrés des écarts à la moyenne :", ar: "Moyenne, médiane, quartiles w l'écart-type." },
    chunks: [
      {
        title: "Moyenne et médiane",
        body: String.raw`La **moyenne** d'une série de valeurs $x_i$ d'effectifs $n_i$ :

$$\bar x = \frac{\sum n_i x_i}{\sum n_i}$$

La **médiane** partage la série en deux moitiés : autant de valeurs en dessous qu'au-dessus.

Contrairement à la moyenne, la médiane est **peu sensible aux valeurs extrêmes** : c'est un indicateur robuste.

> Compare toujours les deux : un écart important signale des valeurs aberrantes ou une série dissymétrique.`,
        checkpoint: {
          q: "La médiane d'une série est la valeur qui :",
          options: [
            "est la plus fréquente",
            "partage la série en deux moitiés",
            "est la plus grande",
            "est la moyenne des extrêmes",
          ],
          answer: 1,
          explain: "La médiane sépare 50 % des valeurs de part et d'autre.",
        },
      },
      {
        title: "Quartiles et écart interquartile",
        body: String.raw`Le **premier quartile** $Q_1$ laisse 25 % des valeurs en dessous ; le **troisième** $Q_3$ en laisse 75 % en dessous.

L'**écart interquartile** $Q_3 - Q_1$ mesure la dispersion de la moitié centrale de la série : il sert à tracer les **boîtes à moustaches**.

Un point situé au-delà de $Q_3 + 1{,}5(Q_3-Q_1)$ est souvent considéré comme **valeur aberrante**.`,
        checkpoint: {
          q: "L'écart interquartile vaut :",
          options: ["$Q_3 - Q_1$", "$Q_1 + Q_3$", "$Q_3/2$", "$\\bar x - Q_1$"],
          answer: 0,
          explain: "$Q_3 - Q_1$ contient la moitié centrale des données.",
        },
      },
      {
        title: "Écart-type",
        body: String.raw`La **variance** est la moyenne des carrés des écarts à la moyenne :

$$V = \frac{1}{n}\sum x_i^2 - \bar x^2$$

L'**écart-type** est sa racine carrée : $\sigma = \sqrt{V}$.

Il s'exprime dans la même unité que les données, ce qui le rend facile à interpréter : plus il est grand, plus la série est dispersée.

> Deux promotions peuvent avoir la même moyenne et des écarts-types très différents : regarde les deux indicateurs ensemble.`,
        checkpoint: {
          q: "Un écart-type élevé signifie que la série est :",
          options: ["très concentrée", "très dispersée", "fausse", "constante"],
          answer: 1,
          explain: "L'écart-type mesure la dispersion autour de la moyenne.",
        },
      },
    ],
    extra: [
      {
        q: "La moyenne est sensible :",
        options: ["aux valeurs extrêmes", "à la médiane", "à l'effectif total seulement", "à rien"],
        answer: 0,
        explain: "Une valeur aberrante peut déplacer fortement la moyenne.",
      },
      {
        q: "La boîte d'une boîte à moustaches a pour bornes :",
        options: ["$Q_1$ et $Q_3$", "min et max", "moyenne et médiane", "0 et 1"],
        answer: 0,
        explain: "La boîte va de $Q_1$ à $Q_3$.",
      },
    ],
  },
  {
    slug: "pc-force-equilibre",
    subject: "pc",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Forces et équilibre",
      ar: "القوى والتوازن",
      dar: "Les forces w l'équilibre",
    },
    summary: {
      fr: "Représenter une force, appliquer la deuxième loi de Newton et l'équilibre.",
      ar: "تمثيل القوة، تطبيق القانون الثاني لنيوتن وشروط التوازن.",
      dar: "Les forces, loi de Newton w l'équilibre.",
    },
    minutes: 5,
    module: "Chimie",
    fiche: { fr: "- Décrire une force : Une **force** est modélisée par un vecteur : point d'application, direction, sens et valeur (en newtons).\n- Deuxième loi de Newton : $$\\sum \\vec{F} = m\\,\\vec{a}$$\n- Équilibre d'un solide : Un solide est en **équilibre** si :", ar: "Les forces, loi de Newton w l'équilibre." },
    chunks: [
      {
        title: "Décrire une force",
        body: String.raw`Une **force** est modélisée par un vecteur : point d'application, direction, sens et valeur (en newtons).

Il faut distinguer :

- les forces **à distance** (poids $P = mg$) ;
- les forces de **contact** (réaction normale, tension d'un fil, frottement).

Le **bilan des forces** consiste à lister toutes les forces qui agissent sur le système, puis à les représenter.`,
        checkpoint: {
          q: "Le poids d'un corps de masse $2\\,kg$ vaut (g = 10 N/kg) :",
          options: ["$2\\,N$", "$10\\,N$", "$20\\,N$", "$0{,}2\\,N$"],
          answer: 2,
          explain: "$P = mg = 2 \\times 10 = 20\\,N$.",
        },
      },
      {
        title: "Deuxième loi de Newton",
        body: String.raw`$$\sum \vec{F} = m\,\vec{a}$$

La somme vectorielle des forces est égale au produit de la masse par l'accélération (dans un référentiel galiléen).

On projette ensuite sur deux axes, par exemple $(Ox)$ horizontal et $(Oy)$ vertical, pour obtenir deux équations scalaires.

> Méthode : bilan des forces → schéma → projection → équations → calcul. Sans le schéma, la projection est fausse.`,
        checkpoint: {
          q: "Pour un mouvement rectiligne uniforme, l'accélération est :",
          options: ["nulle", "maximale", "$g$", "constante non nulle"],
          answer: 0,
          explain: "Vitesse constante en droite ⇒ accélération nulle, donc $\\sum \\vec F = \\vec 0$.",
        },
      },
      {
        title: "Équilibre d'un solide",
        body: String.raw`Un solide est en **équilibre** si :

$$\sum \vec{F} = \vec{0}$$

Cela donne deux conditions : la **somme des forces** est nulle, et la **somme des moments** par rapport à un point est nulle (pas de rotation).

Exemple : un solide posé sur un plan incliné d'angle $\alpha$ reste immobile si $mg\sin\alpha \le f\,R_N$, où $f$ est le coefficient de frottement.`,
        checkpoint: {
          q: "Un solide en équilibre :",
          options: [
            "possède une accélération constante",
            "vérifie $\\sum \\vec F = \\vec 0$",
            "n'est soumis à aucune force",
            "se déplace toujours",
          ],
          answer: 1,
          explain: "Il peut subir des forces, mais leur résultante est nulle.",
        },
      },
    ],
    extra: [
      {
        q: "L'unité de la force est :",
        options: ["le joule", "le newton", "le watt", "le pascal"],
        answer: 1,
        explain: "La force se mesure en newtons (N).",
      },
      {
        q: "Le bilan des forces se fait sur :",
        options: ["l'ensemble de l'univers", "le système étudié", "le référentiel", "les axes seulement"],
        answer: 1,
        explain: "On ne considère que les forces exercées sur le système.",
      },
    ],
  },
  {
    slug: "svt-reproduction",
    subject: "svt",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Reproduction sexuée et méiose",
      ar: "التكاثر الجنسي والانقسام المنصف",
      dar: "La reproduction sexuée w la méiose",
    },
    summary: {
      fr: "Méiose, fécondation et maintien du nombre de chromosomes.",
      ar: "الانقسام المنصف، الإلقاح والحفاظ على عدد الصبغيات.",
      dar: "Méiose, fécondation w 3adad l'chromosomes.",
    },
    minutes: 5,
    module: "Génétique",
    fiche: { fr: "- La méiose : La **méiose** est une division qui produit **4 cellules haploïdes** ($n$ chromosomes) à partir d'une cellule diploïde ($2n$).\n- Brassage génétique : Deux mécanismes créent la diversité :\n- Fécondation et cycle de développement : La **fécondation** rétablit la diploïdie : $n + n = 2n$.", ar: "Méiose, fécondation w 3adad l'chromosomes." },
    chunks: [
      {
        title: "La méiose",
        body: String.raw`La **méiose** est une division qui produit **4 cellules haploïdes** ($n$ chromosomes) à partir d'une cellule diploïde ($2n$).

Deux divisions successives :

1. **Réductionnelle** : séparation des chromosomes homologues.
2. **Équationnelle** : séparation des chromatides sœurs.

Résultat : des **gamètes** génétiquement variés.`,
        checkpoint: {
          q: "À la fin de la méiose, on obtient :",
          options: [
            "2 cellules diploïdes",
            "4 cellules haploïdes",
            "4 cellules diploïdes",
            "1 cellule haploïde",
          ],
          answer: 1,
          explain: "Quatre cellules à $n$ chromosomes, donc haploïdes.",
        },
      },
      {
        title: "Brassage génétique",
        body: String.raw`Deux mécanismes créent la diversité :

- **Brassage interchromosomique** : répartition aléatoire des chromosomes homologues en anaphase I.
- **Brassage intrachromosomique** : crossing-over en prophase I, qui échange des segments entre chromatides homologues.

Chaque gamète est donc **unique**, sauf vrais jumeaux.

> Conséquence : la fécondation ne produit pas deux individus identiques, ce qui est un avantage adaptatif pour l'espèce.`,
        checkpoint: {
          q: "Le crossing-over a lieu :",
          options: ["en prophase I", "en anaphase II", "à la fécondation", "en mitose"],
          answer: 0,
          explain: "Les échanges de segments se produisent en prophase de première division.",
        },
      },
      {
        title: "Fécondation et cycle de développement",
        body: String.raw`La **fécondation** rétablit la diploïdie : $n + n = 2n$.

Le cycle de développement alterne ainsi **méiose** (réduction) et **fécondation** (restauration), ce qui maintient constant le nombre de chromosomes d'une génération à l'autre.

Chez l'humain : $2n = 46$, donc $n = 23$ dans les gamètes.

> Piège : une anomalie de non-disjonction en anaphase I donne des gamètes avec un chromosome en plus ou en moins (trisomie, monosomie).`,
        checkpoint: {
          q: "Chez l'humain, un gamète contient :",
          options: ["46 chromosomes", "23 chromosomes", "92 chromosomes", "23 paires"],
          answer: 1,
          explain: "Les gamètes sont haploïdes : 23 chromosomes.",
        },
      },
    ],
    extra: [
      {
        q: "La fécondation rétablit :",
        options: ["l'haploïdie", "la diploïdie", "la méiose", "le crossing-over"],
        answer: 1,
        explain: "$n + n = 2n$ : retour à l'état diploïde.",
      },
      {
        q: "Le brassage interchromosomique se fait :",
        options: ["en anaphase I", "en prophase II", "en télophase", "avant la méiose"],
        answer: 0,
        explain: "La répartition aléatoire des homologues a lieu en anaphase I.",
      },
    ],
  },
  {
    slug: "philo-intro",
    subject: "philo",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "ما هي الفلسفة؟",
      ar: "ما هي الفلسفة؟",
      dar: "ما هي الفلسفة؟",
    },
    summary: {
      fr: "الدهشة، الشك المنهجي، والسؤال الفلسفي مقابل الرأي الجاهز.",
      ar: "الدهشة، الشك المنهجي، والسؤال الفلسفي مقابل الرأي الجاهز.",
      dar: "الدهشة، الشك والسؤال الفلسفي.",
    },
    minutes: 5,
    module: "Notions (المفاهيم)",
    fiche: { fr: "الدهشة، الشك المنهجي، والسؤال الفلسفي مقابل الرأي الجاهز.", ar: "- من الدهشة إلى السؤال : بدأت الفلسفة بال**دهشة**: إحساس بأن ما نراه مألوفاً ليس واضحاً كما يبدو.\n- الرأي مقابل المعرفة : **الرأي** حكم سريع مبني على العادة والتربية، بلا حجة.\n- منهج المقال الفلسفي : المقال الفلسفي ثلاث مراحل:" },
    chunks: [
      {
        title: "من الدهشة إلى السؤال",
        body: String.raw`بدأت الفلسفة بال**دهشة**: إحساس بأن ما نراه مألوفاً ليس واضحاً كما يبدو.

السؤال الفلسفي يختلف عن السؤال العلمي: العلم يسأل «كيف يحدث؟»، والفلسفة تسأل «ما معنى أن يحدث؟».

**خصائص السؤال الفلسفي**: كلي، عقلي، لا يقبل جواباً نهائياً جاهزاً.

> كل فلسفة تبدأ حين نتوقف عن تكرار ما يقول الناس، ونبدأ بالسؤال: لماذا؟`,
        checkpoint: {
          q: "الفلسفة تبدأ بـ :",
          options: ["اليقين الجاهز", "الدهشة والشك", "التجربة المخبرية", "الإحصاء"],
          answer: 1,
          explain: "الدهشة هي الأصل التاريخي والنفسي للتفلسف.",
        },
      },
      {
        title: "الرأي مقابل المعرفة",
        body: String.raw`**الرأي** حكم سريع مبني على العادة والتربية، بلا حجة.

**المعرفة الفلسفية** تطلب **الحجة**: كل قول يجب أن يُبرَّر ويثبت أمام النقد.

لهذا يبدأ التفلسف بالسؤال ثم يُنظّم في **إشكال**، ويتقدم بالحجج لا بالخطابة.

> في إنشاء فلسفي، لا تكتب «أنا أرى» بلا حجة: الحجة هي ما يمنح القول قيمته.`,
        checkpoint: {
          q: "الفكر الفلسفي يتميز بـ :",
          options: ["قبول الرأي السائد", "تقديم الحجج والبرهنة", "السرد القصصي", "التجربة الذاتية فقط"],
          answer: 1,
          explain: "الحجة والبرهنة هما معيار القول الفلسفي.",
        },
      },
      {
        title: "منهج المقال الفلسفي",
        body: String.raw`المقال الفلسفي ثلاث مراحل:

1. **المقدمة**: طرح الإشكال وبيان حدوده، والإعلان عن التصميم.
2. **العرض**: أطروحة، ثم نقيضها، ثم تركيب — مع الحجج والأمثلة.
3. **الخاتمة**: حصيلة تركيبية، لا تكرار للمقدمة.

**أدوات النجاح**: مصطلحات دقيقة، أمثلة فلسفية صحيحة، وانتقالات منطقية بين الفقرات.

> الخطأ الأكبر: تحويل المقال إلى سرد لآراء الفلاسفة دون معالجة الإشكال المطروح.`,
        checkpoint: {
          q: "المقدمة في المقال الفلسفي يجب أن تتضمن :",
          options: [
            "سرد تاريخ الفلسفة",
            "طرح الإشكال والإعلان عن التصميم",
            "الخاتمة",
            "أمثلة كثيرة فقط",
          ],
          answer: 1,
          explain: "المقدمة تُطرح فيها المشكلة ويُعلن المسار.",
        },
      },
    ],
    extra: [
      {
        q: "الرأي هو حكم :",
        options: ["مبرهن", "مبني على العادة", "نقدي", "علمي"],
        answer: 1,
        explain: "الرأي يُبنى على العادة والتربية بلا برهنة.",
      },
      {
        q: "المقال الفلسفي يقوم على :",
        options: ["الحجج", "الخطابة فقط", "التكرار", "التجربة المخبرية"],
        answer: 0,
        explain: "الحجة هي أداة المقال، بها يُبنى الإشكال ويُعالج.",
      },
    ],
  },
  {
    slug: "histgeo-1bac-monde",
    subject: "histgeo",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "العالم من 1914 إلى 1945",
      ar: "العالم من 1914 إلى 1945",
      dar: "العالم من 1914 إلى 1945",
    },
    summary: {
      fr: "الحرب العالمية الأولى، أزمة 1929 وصعود الأنظمة الشمولية ثم الحرب العالمية الثانية.",
      ar: "الحرب العالمية الأولى، أزمة 1929 وصعود الأنظمة الشمولية ثم الحرب العالمية الثانية.",
      dar: "الحرب الأولى وأزمة 1929 والحرب الثانية.",
    },
    minutes: 6,
    module: "Histoire (التاريخ)",
    fiche: { fr: "الحرب العالمية الأولى، أزمة 1929 وصعود الأنظمة الشمولية ثم الحرب العالمية الثانية.", ar: "- الحرب العالمية الأولى : دارت **الحرب العالمية الأولى** (1914-1918) بين التحالف الثلاثي و**الوفاق الثلاثي** (فرنسا، بريطانيا، روسيا) بعد اغتيال ولي عهد النمسا.\n- أزمة 1929 والأنظمة الشمولية : انهيار بورصة نيويورك (**أكتوبر 1929**) أطلق أخطر أزمة اقتصادية في التاريخ: بطالة جماعية، انهيار الأسعار، وانكماش التجارة.\n- الحرب العالمية الثانية : بدأت الحرب العالمية الثانية (**1939-1945**) بغزو ألمانيا لبولندا، وانتهت بهزيمة المحور بعد معارك حاسمة: ستالينغراد، العلمين، نورماندي." },
    chunks: [
      {
        title: "الحرب العالمية الأولى",
        body: String.raw`دارت **الحرب العالمية الأولى** (1914-1918) بين التحالف الثلاثي و**الوفاق الثلاثي** (فرنسا، بريطانيا، روسيا) بعد اغتيال ولي عهد النمسا.

ميزاتها: حرب **الخنادق**، استعمال أسلحة جديدة، وتوسعها إلى المستعمرات التي قدّمت الجنود والمواد الأولية.

**عقودها**: معاهدات السلام (فرساي 1919)، إعادة رسم خريطة أوروبا، وهزيمة ألمانيا النمسا-هنغاريا.`,
        checkpoint: {
          q: "معاهدة فرساي أُبرمت سنة :",
          options: ["1918", "1919", "1920", "1929"],
          answer: 1,
          explain: "فرساي (1919) هي أشهر معاهدات ما بعد الحرب الأولى.",
        },
      },
      {
        title: "أزمة 1929 والأنظمة الشمولية",
        body: String.raw`انهيار بورصة نيويورك (**أكتوبر 1929**) أطلق أخطر أزمة اقتصادية في التاريخ: بطالة جماعية، انهيار الأسعار، وانكماش التجارة.

النتيجة السياسية: صعود **الأنظمة الشمولية** — الفاشية في إيطاليا (موسوليني)، النازية في ألمانيا (هتلر)، التي تعتمد على الأيديولوجيا الواحدة والتعبئة الجماهيرية والزعيم.

> الخرائط المطلوبة: أوروبا 1914، أوروبا 1919، توسع الأنظمة الشمولية 1929-1939.`,
        checkpoint: {
          q: "الأزمة الاقتصادية 1929 بدأت بـ :",
          options: [
            "انهيار بورصة نيويورك",
            "اندلاع حرب",
            "معاهدة فرساي",
            "ثورة في روسيا",
          ],
          answer: 0,
          explain: "انهيار بورصة وول ستريت في أكتوبر 1929 هو البداية.",
        },
      },
      {
        title: "الحرب العالمية الثانية",
        body: String.raw`بدأت الحرب العالمية الثانية (**1939-1945**) بغزو ألمانيا لبولندا، وانتهت بهزيمة المحور بعد معارك حاسمة: ستالينغراد، العلمين، نورماندي.

عقودها: **تقسيم ألمانيا**، تأسيس **الأمم المتحدة** (1945)، ظهور القطبية الثنائية، وتسارع حركات التحرر في المستعمرات.

> مقارنة مطلوبة في الامتحان: احتلال فرنسا مقابل المقاومة، ودور المستعمرات في المجهود الحربي.`,
        checkpoint: {
          q: "بدأت الحرب العالمية الثانية بغزو :",
          options: ["فرنسا", "بولندا", "مصر", "الاتحاد السوفياتي"],
          answer: 1,
          explain: "غزو بولندا في سبتمبر 1939 أشعل الحرب.",
        },
      },
    ],
    extra: [
      {
        q: "الأمم المتحدة تأسست سنة :",
        options: ["1919", "1929", "1945", "1955"],
        answer: 2,
        explain: "تأسست في 1945 بعد نهاية الحرب.",
      },
      {
        q: "النازية نظام :",
        options: ["ديمقراطي", "شمولي", "ملكي دستوري", "جمهوري ليبرالي"],
        answer: 1,
        explain: "النازية نموذج للأنظمة الشمولية.",
      },
    ],
  },
];
