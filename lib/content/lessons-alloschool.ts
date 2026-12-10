import type { Lesson } from "../types";

// Lessons added to match the AlloSchool 2ème Bac chapter breakdown that was
// missing from the app (Math SM/PC/SVT, PC oscillations & nuclear energy,
// SVT use of organic matter & genetic engineering).
export const LESSONS_ALLOSCHOOL: Lesson[] = [
  // ------------------------------------------------------------------ MATH
  {
    slug: "math-taf-2bac",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Théorème des accroissements finis", ar: "مبرهنة التزايدات المنتهية" },
    summary: {
      fr: "Relier la dérivée à la variation globale d'une fonction et l'utiliser pour encadrer.",
      ar: "ربط المشتقة بتغير الدالة على مجال واستعمال المبرهنة للتأطير.",
    },
    minutes: 5,
    module: "Analyse",
    chunks: [
      {
        title: "Énoncé et interprétation",
        body: String.raw`**Théorème (TAF).** Si $f$ est continue sur $[a,b]$ et dérivable sur $]a,b[$, alors il existe $c \in ]a,b[$ tel que :

$$f'(c) = \dfrac{f(b)-f(a)}{b-a}$$

Le membre de droite est le **taux d'accroissement moyen** : la tangente en $c$ est parallèle à la corde $AB$.

> Les deux hypothèses sont nécessaires : continuité sur le segment fermé **et** dérivabilité à l'intérieur.`,
        ar: {
          title: "النص والتفسير",
          body: String.raw`**مبرهنة (TAF).** إذا كانت $f$ متصلة على $[a,b]$ وقابلة للاشتقاق على $]a,b[$، فإنه يوجد $c \in ]a,b[$ بحيث:

$$f'(c) = \dfrac{f(b)-f(a)}{b-a}$$

الطرف الأيمن هو **معدل التغير المتوسط**: المماس في $c$ يوازي الوتر $AB$.

> الشرطان ضروريان: الاتصال على القطعة المغلقة **و** الاشتقاق في الداخل.`,
          checkpoint: {
            q: "في مبرهنة التزايدات المنتهية، أين توجد $c$؟",
            options: ["في $[a,b]$", "في $]a,b[$", "في $a$ فقط", "خارج $[a,b]$"],
            answer: 1,
            explain: "المبرهنة تضمن وجود $c$ داخل المجال المفتوح $]a,b[$.",
          } as never,
        },
        checkpoint: {
          q: "Dans le TAF, où se trouve $c$ ?",
          options: ["Dans $[a,b]$", "Dans $]a,b[$", "En $a$ seulement", "Hors de $[a,b]$"],
          answer: 1,
          explain: "Le théorème garantit $c$ à l'intérieur de l'intervalle ouvert $]a,b[$.",
        },
      },
      {
        title: "Applications",
        body: String.raw`**Sens de variation.** Si $f' \ge 0$ sur $]a,b[$, alors $f$ est croissante : pour $x<y$, $f(y)-f(x) = f'(c)(y-x) \ge 0$.

**Inégalités.** Pour encadrer $f(b)-f(a)$, on majore $|f'(c)|$ sur $]a,b[$ :

$$|f(b)-f(a)| \le M\,|b-a| \quad \text{avec } M=\sup|f'|$$

**Fonction constante.** Si $f'=0$ sur un intervalle, alors $f$ est constante sur cet intervalle.`,
        ar: {
          title: "تطبيقات",
          body: String.raw`**اتجاه التغير.** إذا كان $f' \ge 0$ على $]a,b[$ فإن $f$ تزايدية: من أجل $x<y$، $f(y)-f(x) = f'(c)(y-x) \ge 0$.

**المتراجحات.** لتأطير $f(b)-f(a)$ نحد $|f'(c)|$ على $]a,b[$:

$$|f(b)-f(a)| \le M\,|b-a| \quad \text{مع } M=\sup|f'|$$

**الدالة الثابتة.** إذا كان $f'=0$ على مجال فإن $f$ ثابتة على ذلك المجال.`,
          checkpoint: {
            q: "إذا كان $f'=0$ على مجال، فإن $f$:",
            options: ["تزايدية", "تناقصية", "ثابتة", "غير معرفة"],
            answer: 2,
            explain: "مشتقة منعدمة على مجال تعني أن الدالة ثابتة عليه.",
          } as never,
        },
        checkpoint: {
          q: "Si $f'=0$ sur un intervalle, alors $f$ est :",
          options: ["croissante", "décroissante", "constante", "non définie"],
          answer: 2,
          explain: "Une dérivée nulle sur un intervalle implique une fonction constante sur cet intervalle.",
        },
      },
    ],
    extra: [
      {
        q: "Le TAF exige que $f$ soit dérivable :",
        options: ["sur $[a,b]$", "sur $]a,b[$", "en $a$ seulement", "en $b$ seulement"],
        answer: 1,
        explain: "La dérivabilité est demandée à l'intérieur de l'intervalle ouvert.",
      },
    ],
    extraAr: [
      {
        q: "تشترط مبرهنة TAF أن تكون $f$ قابلة للاشتقاق:",
        options: ["على $[a,b]$", "على $]a,b[$", "في $a$ فقط", "في $b$ فقط"],
        answer: 1,
        explain: "يُشترط الاشتقاق داخل المجال المفتوح.",
      },
    ],
  },
  {
    slug: "math-equations-differentielles-2bac",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Équations différentielles", ar: "المعادلات التفاضلية" },
    summary: {
      fr: "Résoudre $y'=ay$, $y'+ay=b$ et $y''+\omega^2 y=0$ avec les conditions initiales.",
      ar: "حل $y'=ay$ و $y'+ay=b$ و $y''+\omega^2 y=0$ مع الشروط الابتدائية.",
    },
    minutes: 5,
    module: "Analyse",
    chunks: [
      {
        title: "Équations du premier ordre",
        body: String.raw`**Équation homogène** $y'=ay$ : les solutions sont

$$y(x) = C e^{ax}, \quad C \in \mathbb{R}$$

**Avec second membre constant** $y'=ay+b$ : la solution particulière constante est $y_p=-\dfrac{b}{a}$ (si $a\ne0$). La solution générale est

$$y(x) = C e^{ax} - \dfrac{b}{a}$$

La constante $C$ se fixe avec la condition initiale $y(x_0)=y_0$.`,
        ar: {
          title: "معادلات من الدرجة الأولى",
          body: String.raw`**المعادلة المتجانسة** $y'=ay$: حلولها

$$y(x) = C e^{ax}, \quad C \in \mathbb{R}$$

**مع طرف ثانٍ ثابت** $y'=ay+b$: الحل الخاص الثابت هو $y_p=-\dfrac{b}{a}$ (إذا $a\ne0$). الحل العام هو

$$y(x) = C e^{ax} - \dfrac{b}{a}$$

يُحدد الثابت $C$ بالشرط الابتدائي $y(x_0)=y_0$.`,
          checkpoint: {
            q: "حلول $y'=ay$ هي:",
            options: ["$C e^{ax}$", "$C e^{-ax}$", "$C+ax$", "$C\\ln x$"],
            answer: 0,
            explain: "الحل العام للمعادلة المتجانسة هو $y=Ce^{ax}$.",
          } as never,
        },
        checkpoint: {
          q: "Les solutions de $y'=ay$ sont :",
          options: ["$C e^{ax}$", "$C e^{-ax}$", "$C+ax$", "$C\\ln x$"],
          answer: 0,
          explain: "La solution générale de l'équation homogène est $y=Ce^{ax}$.",
        },
      },
      {
        title: "Équation du second ordre",
        body: String.raw`Pour $y''+\omega^2 y=0$ ($\omega>0$), les solutions sont

$$y(x)=A\cos(\omega x)+B\sin(\omega x)$$

ou, sous forme amplitude-phase,

$$y(x)=A_m\cos(\omega x+\varphi)$$

$A$ et $B$ (ou $A_m$ et $\varphi$) se déterminent avec $y(0)$ et $y'(0)$. C'est l'équation d'un oscillateur harmonique (ressort, pendule, circuit LC).`,
        ar: {
          title: "المعادلة من الدرجة الثانية",
          body: String.raw`من أجل $y''+\omega^2 y=0$ ($\omega>0$)، الحلول هي

$$y(x)=A\cos(\omega x)+B\sin(\omega x)$$

أو بصيغة السعة والطور:

$$y(x)=A_m\cos(\omega x+\varphi)$$

يُحدد $A$ و $B$ (أو $A_m$ و $\varphi$) بواسطة $y(0)$ و $y'(0)$. إنها معادلة مذبذب توافقي (نابض، نواس، دارة LC).`,
          checkpoint: {
            q: "حلول $y''+\\omega^2 y=0$ تحتوي:",
            options: ["أسية فقط", "جيب وجيب تمام", "كثير حدود", "لوغاريتم"],
            answer: 1,
            explain: "الحل يجمع $\\cos(\\omega x)$ و $\\sin(\\omega x)$.",
          } as never,
        },
        checkpoint: {
          q: "Les solutions de $y''+\\omega^2 y=0$ font intervenir :",
          options: ["une exponentielle seule", "cosinus et sinus", "un polynôme", "un logarithme"],
          answer: 1,
          explain: "La solution combine $\\cos(\\omega x)$ et $\\sin(\\omega x)$.",
        },
      },
    ],
    extra: [
      {
        q: "Pour $y'=ay+b$ avec $a\\ne0$, une solution particulière est :",
        options: ["$y_p=b$", "$y_p=-b/a$", "$y_p=0$", "$y_p=ax$"],
        answer: 1,
        explain: "La constante $y_p=-b/a$ annule $ay+b$.",
      },
    ],
    extraAr: [
      {
        q: "من أجل $y'=ay+b$ مع $a\\ne0$، حل خاص هو:",
        options: ["$y_p=b$", "$y_p=-b/a$", "$y_p=0$", "$y_p=ax$"],
        answer: 1,
        explain: "الثابت $y_p=-b/a$ يجعل $ay+b$ منعدماً.",
      },
    ],
  },
  {
    slug: "math-geometrie-espace-2bac",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Géométrie dans l'espace", ar: "الهندسة في الفضاء" },
    summary: {
      fr: "Produit scalaire et vectoriel, équation cartésienne du plan et distances.",
      ar: "الجداء السلمي والمتجهي، معادلة المستوي والمسافات.",
    },
    minutes: 5,
    module: "Géométrie",
    chunks: [
      {
        title: "Produit scalaire et vectoriel",
        body: String.raw`**Produit scalaire.** Pour $\vec u(x,y,z)$ et $\vec v(x',y',z')$ :

$$\vec u\cdot\vec v = xx'+yy'+zz' = \|\vec u\|\,\|\vec v\|\cos\theta$$

$\vec u\perp\vec v \iff \vec u\cdot\vec v=0$.

**Produit vectoriel.** $\vec u\wedge\vec v$ est orthogonal à $\vec u$ et à $\vec v$, de norme $\|\vec u\|\,\|\vec v\|\sin\theta$. Il est nul si les vecteurs sont colinéaires.

> Le produit vectoriel sert à trouver un vecteur normal à un plan.`,
        ar: {
          title: "الجداء السلمي والمتجهي",
          body: String.raw`**الجداء السلمي.** من أجل $\vec u(x,y,z)$ و $\vec v(x',y',z')$:

$$\vec u\cdot\vec v = xx'+yy'+zz' = \|\vec u\|\,\|\vec v\|\cos\theta$$

$\vec u\perp\vec v \iff \vec u\cdot\vec v=0$.

**الجداء المتجهي.** $\vec u\wedge\vec v$ عمودي على $\vec u$ و $\vec v$، ومعياره $\|\vec u\|\,\|\vec v\|\sin\theta$. ينعدم إذا كان المتجهان مستقيميين.

> يُستعمل الجداء المتجهي لإيجاد متجهة ناظمية لمستوٍ.`,
          checkpoint: {
            q: "المتجهتان متعامدتان إذا كان جداؤهما السلمي:",
            options: ["موجباً", "سالياً", "منعدماً", "يساوي 1"],
            answer: 2,
            explain: "التعامد يكافئ انعدام الجداء السلمي.",
          } as never,
        },
        checkpoint: {
          q: "Deux vecteurs sont orthogonaux si leur produit scalaire est :",
          options: ["positif", "négatif", "nul", "égal à 1"],
          answer: 2,
          explain: "L'orthogonalité équivaut à un produit scalaire nul.",
        },
      },
      {
        title: "Plan et distances",
        body: String.raw`Un plan a une équation cartésienne

$$ax+by+cz+d=0$$

où $\vec n(a,b,c)$ est un vecteur normal.

**Distance d'un point à un plan.**

$$d(M,\mathcal P)=\dfrac{|ax_M+by_M+cz_M+d|}{\sqrt{a^2+b^2+c^2}}$$

**Distance d'un point à une droite** : on projette $M$ sur la droite, ou on utilise le produit vectoriel.

> Pour trouver $d$, il suffit d'un point du plan et d'un vecteur normal.`,
        ar: {
          title: "المستوي والمسافات",
          body: String.raw`معادلة مستوٍ ديكارتية هي

$$ax+by+cz+d=0$$

حيث $\vec n(a,b,c)$ متجهة ناظمية.

**المسافة من نقطة إلى مستوٍ.**

$$d(M,\mathcal P)=\dfrac{|ax_M+by_M+cz_M+d|}{\sqrt{a^2+b^2+c^2}}$$

**المسافة من نقطة إلى مستقيم**: نسقط $M$ على المستقيم أو نستعمل الجداء المتجهي.

> لإيجاد $d$ يكفي نقطة من المستوي ومتجهة ناظمية.`,
          checkpoint: {
            q: "في $ax+by+cz+d=0$، المتجهة $(a,b,c)$ هي:",
            options: ["موجهة للمستوي", "ناظمية للمستوي", "نقطة من المستوي", "مسافة"],
            answer: 1,
            explain: "$(a,b,c)$ متجهة ناظمية للمستوي.",
          } as never,
        },
        checkpoint: {
          q: "Dans $ax+by+cz+d=0$, le vecteur $(a,b,c)$ est :",
          options: ["directeur du plan", "normal au plan", "un point du plan", "une distance"],
          answer: 1,
          explain: "$(a,b,c)$ est un vecteur normal au plan.",
        },
      },
    ],
    extra: [
      {
        q: "La distance d'un point à un plan utilise :",
        options: ["le produit vectoriel seul", "un vecteur normal", "la somme des coordonnées", "le déterminant seul"],
        answer: 1,
        explain: "La formule de distance repose sur un vecteur normal au plan.",
      },
    ],
    extraAr: [
      {
        q: "تستعمل المسافة من نقطة إلى مستوٍ:",
        options: ["الجداء المتجهي فقط", "متجهة ناظمية", "مجموع الإحداثيات", "المحدد فقط"],
        answer: 1,
        explain: "صيغة المسافة تعتمد على متجهة ناظمية للمستوي.",
      },
    ],
  },
  {
    slug: "math-arithmetique-2bac",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Arithmétique dans Z", ar: "الحساب في Z" },
    summary: {
      fr: "Divisibilité, division euclidienne, PGCD, Bézout, Gauss et congruences.",
      ar: "القابلية للقسمة، القسمة الإقليدية، PGCD، بيزو، غاوس والتطابقات.",
    },
    minutes: 5,
    module: "Algèbre",
    chunks: [
      {
        title: "Division euclidienne et PGCD",
        body: String.raw`**Division euclidienne.** Pour $a\in\mathbb Z$ et $b\in\mathbb N^*$, il existe un unique couple $(q,r)$ tel que

$$a=bq+r, \quad 0\le r<b$$

**PGCD.** $d=\gcd(a,b)$ divise $a$ et $b$, et tout diviseur commun divise $d$. On le calcule par l'**algorithme d'Euclide** : $\gcd(a,b)=\gcd(b,r)$.

**Théorème de Bézout.** $\gcd(a,b)=1$ si et seulement s'il existe $u,v\in\mathbb Z$ tels que $au+bv=1$.`,
        ar: {
          title: "القسمة الإقليدية و PGCD",
          body: String.raw`**القسمة الإقليدية.** من أجل $a\in\mathbb Z$ و $b\in\mathbb N^*$، يوجد زوج وحيد $(q,r)$ بحيث

$$a=bq+r, \quad 0\le r<b$$

**PGCD.** $d=\gcd(a,b)$ يقسم $a$ و $b$، وكل قاسم مشترك يقسم $d$. نحسبه بـ**خوارزمية إقليدس**: $\gcd(a,b)=\gcd(b,r)$.

**مبرهنة بيزو.** $\gcd(a,b)=1$ إذا وفقط إذا وُجد $u,v\in\mathbb Z$ بحيث $au+bv=1$.`,
          checkpoint: {
            q: "في القسمة الإقليدية، الباقي $r$ يحقق:",
            options: ["$0<r<b$", "$0\\le r<b$", "$r>b$", "$r<0$"],
            answer: 1,
            explain: "الباقي محصور بين 0 و $b-1$.",
          } as never,
        },
        checkpoint: {
          q: "Dans la division euclidienne, le reste $r$ vérifie :",
          options: ["$0<r<b$", "$0\\le r<b$", "$r>b$", "$r<0$"],
          answer: 1,
          explain: "Le reste est compris entre 0 et $b-1$.",
        },
      },
      {
        title: "Congruences",
        body: String.raw`**Définition.** $a\equiv b \pmod n$ signifie que $n$ divise $a-b$.

Les congruences s'additionnent et se multiplient :

$$a\equiv b \pmod n,\ c\equiv d \pmod n \implies a+c\equiv b+d,\ ac\equiv bd \pmod n$$

**Application.** Calculer $3^{100}\pmod 7$ : on cherche le cycle des restes, ici $3^6\equiv1$, donc $3^{100}=3^{4}\equiv4\pmod7$.

> On simplifie toujours l'exposant modulo l'ordre du cycle, pas modulo $n$.`,
        ar: {
          title: "التطابقات",
          body: String.raw`**التعريف.** $a\equiv b \pmod n$ تعني أن $n$ يقسم $a-b$.

التطابقات تُجمع وتُضرب:

$$a\equiv b \pmod n,\ c\equiv d \pmod n \implies a+c\equiv b+d,\ ac\equiv bd \pmod n$$

**تطبيق.** لحساب $3^{100}\pmod 7$: نبحث عن دورة البواقي، هنا $3^6\equiv1$، إذن $3^{100}=3^{4}\equiv4\pmod7$.

> نبسط الأس دائماً بترديد دورة البواقي، لا بـ $n$.`,
          checkpoint: {
            q: "$a\\equiv b \\pmod n$ تعني أن:",
            options: ["$a+b$ يقبل القسمة على $n$", "$a-b$ يقبل القسمة على $n$", "$ab$ يقبل القسمة على $n$", "$a<b$"],
            answer: 1,
            explain: "التطابق يعني أن $n$ يقسم الفرق $a-b$.",
          } as never,
        },
        checkpoint: {
          q: "$a\\equiv b \\pmod n$ signifie que :",
          options: ["$a+b$ est divisible par $n$", "$a-b$ est divisible par $n$", "$ab$ est divisible par $n$", "$a<b$"],
          answer: 1,
          explain: "La congruence signifie que $n$ divise la différence $a-b$.",
        },
      },
    ],
    extra: [
      {
        q: "$\\gcd(12,18)$ vaut :",
        options: ["2", "3", "6", "36"],
        answer: 2,
        explain: "Les diviseurs communs sont 1, 2, 3, 6 ; le plus grand est 6.",
      },
    ],
    extraAr: [
      {
        q: "$\\gcd(12,18)$ يساوي:",
        options: ["2", "3", "6", "36"],
        answer: 2,
        explain: "القواسم المشتركة هي 1، 2، 3، 6؛ الأكبر هو 6.",
      },
    ],
  },
  {
    slug: "math-structures-algebriques-2bac",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Structures algébriques", ar: "البنيات الجبرية" },
    summary: {
      fr: "Reconnaître un groupe, un anneau et un corps, et étudier Z/nZ.",
      ar: "التعرف على الزمرة والحلقة والحقل ودراسة Z/nZ.",
    },
    minutes: 5,
    module: "Algèbre",
    chunks: [
      {
        title: "Groupe, anneau, corps",
        body: String.raw`**Groupe.** Un ensemble $G$ muni d'une loi $*$ est un groupe si :

- $*$ est associative ;
- il existe un élément neutre $e$ ;
- tout élément a un symétrique.

Si de plus $*$ est commutative, le groupe est **abélien**.

**Anneau.** Groupe abélien pour $+$, avec une multiplication associative et distributive sur $+$.

**Corps.** Anneau commutatif où tout élément non nul est inversible.`,
        ar: {
          title: "الزمرة والحلقة والحقل",
          body: String.raw`**الزمرة.** مجموعة $G$ مزودة بقانون $*$ تكون زمرة إذا:

- كان $*$ تجميعياً؛
- وُجد عنصر محايد $e$؛
- لكل عنصر مقلوب.

إذا كان $*$ تبديلياً أيضاً فالزمرة **إبدالية**.

**الحلقة.** زمرة إبدالية بالنسبة لـ $+$، مع ضرب تجميعي وتوزيعي على $+$.

**الحقل.** حلقة تبديلية كل عنصر غير منعدم فيها قابل للمقلوب.`,
          checkpoint: {
            q: "الزمرة تحتاج عنصراً:",
            options: ["ماصاً", "محايداً", "أولياً", "ناظمياً"],
            answer: 1,
            explain: "من شروط الزمرة وجود العنصر المحايد.",
          } as never,
        },
        checkpoint: {
          q: "Un groupe nécessite un élément :",
          options: ["absorbant", "neutre", "premier", "normal"],
          answer: 1,
          explain: "L'existence d'un élément neutre fait partie de la définition d'un groupe.",
        },
      },
      {
        title: "L'anneau Z/nZ",
        body: String.raw`L'ensemble $\mathbb Z/n\mathbb Z$ des classes modulo $n$ est un anneau commutatif pour l'addition et la multiplication des classes.

**Inversibles.** La classe $\bar a$ est inversible dans $\mathbb Z/n\mathbb Z$ si et seulement si $\gcd(a,n)=1$.

**Corps.** $\mathbb Z/n\mathbb Z$ est un corps si et seulement si $n$ est premier.

> Exemple : dans $\mathbb Z/7\mathbb Z$, $\bar 3$ est inversible car $\gcd(3,7)=1$.`,
        ar: {
          title: "الحلقة Z/nZ",
          body: String.raw`مجموعة أصناف التطابق $\mathbb Z/n\mathbb Z$ حلقة تبديلية بالنسبة لجمع وضرب الأصناف.

**المقلوبات.** الصنف $\bar a$ قابل للمقلوب في $\mathbb Z/n\mathbb Z$ إذا وفقط إذا كان $\gcd(a,n)=1$.

**الحقل.** $\mathbb Z/n\mathbb Z$ حقل إذا وفقط إذا كان $n$ أولياً.

> مثال: في $\mathbb Z/7\mathbb Z$، الصنف $\bar 3$ قابل للمقلوب لأن $\gcd(3,7)=1$.`,
          checkpoint: {
            q: "$\\mathbb Z/n\\mathbb Z$ حقل إذا وفقط إذا كان $n$:",
            options: ["زوجياً", "أولياً", "مربعاً", "منعدماً"],
            answer: 1,
            explain: "الحقل يتحقق عندما يكون $n$ عدداً أولياً.",
          } as never,
        },
        checkpoint: {
          q: "$\\mathbb Z/n\\mathbb Z$ est un corps si et seulement si $n$ est :",
          options: ["pair", "premier", "carré", "nul"],
          answer: 1,
          explain: "Le corps est obtenu lorsque $n$ est un nombre premier.",
        },
      },
    ],
    extra: [
      {
        q: "Un groupe commutatif est dit :",
        options: ["cyclique", "abélien", "fini", "ordonné"],
        answer: 1,
        explain: "La commutativité définit un groupe abélien.",
      },
    ],
    extraAr: [
      {
        q: "الزمرة التبديلية تسمى:",
        options: ["دورية", "إبدالية", "منتهية", "مرتبة"],
        answer: 1,
        explain: "التبديلية تعرّف الزمرة الإبدالية.",
      },
    ],
  },
  {
    slug: "math-espaces-vectoriels-2bac",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm"],
    title: { fr: "Espaces vectoriels", ar: "الفضاءات المتجهية" },
    summary: {
      fr: "Sous-espace vectoriel, famille libre, base et dimension.",
      ar: "الفضاء الجزئي المتجهي، العائلة الحرة، الأساس والبعد.",
    },
    minutes: 5,
    module: "Algèbre",
    chunks: [
      {
        title: "Sous-espace vectoriel",
        body: String.raw`Un **espace vectoriel** sur $\mathbb R$ est un ensemble muni de l'addition et de la multiplication par un réel, avec les axiomes usuels.

Une partie $F$ est un **sous-espace vectoriel** si :

- $F$ contient le vecteur nul ;
- $F$ est stable par addition ;
- $F$ est stable par multiplication par un réel.

> Pour montrer que $F$ est un s.e.v., on montre que $\vec 0\in F$ et que pour $u,v\in F$ et $\lambda\in\mathbb R$, $\lambda u+v\in F$.`,
        ar: {
          title: "الفضاء الجزئي المتجهي",
          body: String.raw`**الفضاء المتجهي** على $\mathbb R$ مجموعة مزودة بالجمع والضرب في عدد حقيقي، مع المسلّمات المعتادة.

تكون مجموعة $F$ **فضاءً جزئياً متجهياً** إذا:

- احتوت على المتجهة الصفرية؛
- كانت مستقرة بالجمع؛
- كانت مستقرة بالضرب في عدد حقيقي.

> لإثبات أن $F$ فضاء جزئي متجهي، نثبت أن $\vec 0\in F$ وأنه من أجل $u,v\in F$ و $\lambda\in\mathbb R$، $\lambda u+v\in F$.`,
          checkpoint: {
            q: "من شروط الفضاء الجزئي المتجهي:",
            options: ["احتواء المتجهة الصفرية", "أن يكون منتهياً", "أن يكون لانهائياً", "أن يحتوي كل المتجهات"],
            answer: 0,
            explain: "يجب أن يحتوي الفضاء الجزئي على المتجهة الصفرية.",
          } as never,
        },
        checkpoint: {
          q: "Un s.e.v. doit contenir :",
          options: ["le vecteur nul", "tous les vecteurs", "une base infinie", "un seul vecteur"],
          answer: 0,
          explain: "Le vecteur nul appartient toujours à un sous-espace vectoriel.",
        },
      },
      {
        title: "Base et dimension",
        body: String.raw`Une famille est **libre** si la seule combinaison linéaire nulle est celle à coefficients tous nuls.

Une famille est **génératrice** de $F$ si tout vecteur de $F$ s'écrit comme combinaison linéaire de ses vecteurs.

Une **base** est une famille à la fois libre et génératrice. Le nombre de vecteurs d'une base est la **dimension** de $F$.

> Dans $\mathbb R^n$, la base canonique a $n$ vecteurs : $\dim\mathbb R^n=n$.`,
        ar: {
          title: "الأساس والبعد",
          body: String.raw`تكون عائلة **حرة** إذا كانت كل تركيبة خطية منعدمة منها تكون بمعاملات منعدمة جميعها.

تكون عائلة **مولدة** لـ $F$ إذا كتبت كل متجهة من $F$ كتركيبة خطية من متجهاتها.

**الأساس** عائلة حرة ومولدة في آن واحد. عدد متجهات الأساس هو **بعد** $F$.

> في $\mathbb R^n$، الأساس القانوني فيه $n$ متجهة: $\dim\mathbb R^n=n$.`,
          checkpoint: {
            q: "الأساس عائلة:",
            options: ["حرة فقط", "مولدة فقط", "حرة ومولدة", "منتهية فقط"],
            answer: 2,
            explain: "الأساس يجب أن يكون حراً ومولداً.",
          } as never,
        },
        checkpoint: {
          q: "Une base est une famille :",
          options: ["libre seulement", "génératrice seulement", "libre et génératrice", "finie seulement"],
          answer: 2,
          explain: "Une base doit être à la fois libre et génératrice.",
        },
      },
    ],
    extra: [
      {
        q: "$\\dim\\mathbb R^3$ vaut :",
        options: ["1", "2", "3", "infini"],
        answer: 2,
        explain: "La base canonique de $\\mathbb R^3$ a 3 vecteurs.",
      },
    ],
    extraAr: [
      {
        q: "$\\dim\\mathbb R^3$ يساوي:",
        options: ["1", "2", "3", "لانهاية"],
        answer: 2,
        explain: "الأساس القانوني لـ $\\mathbb R^3$ فيه 3 متجهات.",
      },
    ],
  },

  // -------------------------------------------------------------------- PC
  {
    slug: "pc-oscillateurs-mecaniques-2bac",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Oscillateurs mécaniques", ar: "المذبذبات الميكانيكية" },
    summary: {
      fr: "Équation du pendule élastique et du pendule pesant, période propre et énergie.",
      ar: "معادلة النوابض والنواس، الدور الخاص والطاقة.",
    },
    minutes: 5,
    module: "Mécanique",
    chunks: [
      {
        title: "Pendule élastique",
        body: String.raw`Un solide de masse $m$ accroché à un ressort de raideur $k$ subit la force de rappel

$$\vec F = -k\,\vec x$$

D'après la deuxième loi de Newton :

$$m\ddot x + kx = 0 \iff \ddot x + \omega_0^2 x = 0, \quad \omega_0=\sqrt{\frac{k}{m}}$$

La période propre est

$$T_0 = 2\pi\sqrt{\frac{m}{k}}$$

> $T_0$ ne dépend ni de l'amplitude (petites oscillations) ni de $g$.`,
        ar: {
          title: "النابض المرن",
          body: String.raw`جسم كتلته $m$ معلق بنابض صلابته $k$ يخضع لقوة الإرجاع

$$\vec F = -k\,\vec x$$

حسب قانون نيوتن الثاني:

$$m\ddot x + kx = 0 \iff \ddot x + \omega_0^2 x = 0, \quad \omega_0=\sqrt{\frac{k}{m}}$$

الدور الخاص هو

$$T_0 = 2\pi\sqrt{\frac{m}{k}}$$

> $T_0$ لا يعتمد على السعة (الاهتزازات الصغيرة) ولا على $g$.`,
          checkpoint: {
            q: "الدور الخاص لنابض هو:",
            options: ["$2\\pi\\sqrt{k/m}$", "$2\\pi\\sqrt{m/k}$", "$2\\pi\\sqrt{l/g}$", "$2\\pi\\sqrt{g/l}$"],
            answer: 1,
            explain: "$T_0=2\\pi\\sqrt{m/k}$.",
          } as never,
        },
        checkpoint: {
          q: "La période propre d'un ressort est :",
          options: ["$2\\pi\\sqrt{k/m}$", "$2\\pi\\sqrt{m/k}$", "$2\\pi\\sqrt{l/g}$", "$2\\pi\\sqrt{g/l}$"],
          answer: 1,
          explain: "$T_0=2\\pi\\sqrt{m/k}$.",
        },
      },
      {
        title: "Pendule pesant et énergie",
        body: String.raw`Pour un pendule simple de longueur $l$, aux petites oscillations :

$$\ddot\theta + \frac{g}{l}\theta = 0 \implies T_0 = 2\pi\sqrt{\frac{l}{g}}$$

**Énergie.** L'énergie mécanique se conserve (frottements négligés) :

$$E_m = E_c + E_p = \text{constante}$$

Pour le ressort : $E_m = \frac12 m\dot x^2 + \frac12 kx^2$.

> Avec frottements, $E_m$ diminue : le régime devient pseudo-périodique puis apériodique.`,
        ar: {
          title: "النواس والطاقة",
          body: String.raw`من أجل نواس بسيط طوله $l$، في الاهتزازات الصغيرة:

$$\ddot\theta + \frac{g}{l}\theta = 0 \implies T_0 = 2\pi\sqrt{\frac{l}{g}}$$

**الطاقة.** الطاقة الميكانيكية تنحفظ (بإهمال الاحتكاك):

$$E_m = E_c + E_p = \text{ثابتة}$$

من أجل النابض: $E_m = \frac12 m\dot x^2 + \frac12 kx^2$.

> مع الاحتكاك تنقص $E_m$: يصبح النظام شبه دوري ثم غير دوري.`,
          checkpoint: {
            q: "دور نواس بسيط طوله $l$ هو:",
            options: ["$2\\pi\\sqrt{l/g}$", "$2\\pi\\sqrt{g/l}$", "$2\\pi\\sqrt{m/k}$", "$2\\pi\\sqrt{k/m}$"],
            answer: 0,
            explain: "$T_0=2\\pi\\sqrt{l/g}$.",
          } as never,
        },
        checkpoint: {
          q: "La période d'un pendule simple de longueur $l$ est :",
          options: ["$2\\pi\\sqrt{l/g}$", "$2\\pi\\sqrt{g/l}$", "$2\\pi\\sqrt{m/k}$", "$2\\pi\\sqrt{k/m}$"],
          answer: 0,
          explain: "$T_0=2\\pi\\sqrt{l/g}$.",
        },
      },
    ],
    extra: [
      {
        q: "Sans frottement, l'énergie mécanique d'un oscillateur :",
        options: ["augmente", "diminue", "se conserve", "s'annule"],
        answer: 2,
        explain: "Les forces conservatives conservent l'énergie mécanique.",
      },
    ],
    extraAr: [
      {
        q: "بدون احتكاك، الطاقة الميكانيكية للمذبذب:",
        options: ["تزداد", "تنقص", "تنحفظ", "تنعدم"],
        answer: 2,
        explain: "القوى المحافظة تحفظ الطاقة الميكانيكية.",
      },
    ],
  },
  {
    slug: "pc-noyaux-energie-2bac",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Noyaux, masse et énergie", ar: "النوى والكتلة والطاقة" },
    summary: {
      fr: "Défaut de masse, énergie de liaison, fission et fusion nucléaires.",
      ar: "عجز الكتلة، طاقة الربط، الانشطار والاندماج النووي.",
    },
    minutes: 5,
    module: "Nucléaire",
    chunks: [
      {
        title: "Défaut de masse et énergie de liaison",
        body: String.raw`La masse d'un noyau est inférieure à la somme des masses de ses nucléons : c'est le **défaut de masse**

$$\Delta m = Z m_p + (A-Z)m_n - m_{\text{noyau}}$$

L'énergie de liaison est l'énergie libérée lors de sa formation :

$$E_l = \Delta m\,c^2$$

On l'exprime souvent en MeV : $1\,\text{u}\approx931{,}5\,\text{MeV}/c^2$.

L'**énergie par nucléon** $E_l/A$ mesure la stabilité : plus elle est grande, plus le noyau est stable.`,
        ar: {
          title: "عجز الكتلة وطاقة الربط",
          body: String.raw`كتلة النواة أصغر من مجموع كتل نوياتها: هذا هو **عجز الكتلة**

$$\Delta m = Z m_p + (A-Z)m_n - m_{\text{النواة}}$$

طاقة الربط هي الطاقة المحررة عند تشكلها:

$$E_l = \Delta m\,c^2$$

نعبر عنها غالباً بـ MeV: $1\,\text{u}\approx931{,}5\,\text{MeV}/c^2$.

**الطاقة لكل نوية** $E_l/A$ تقيس الاستقرار: كلما كانت أكبر كان النواة أكثر استقراراً.`,
          checkpoint: {
            q: "طاقة الربط تحسب بـ:",
            options: ["$E_l=\\Delta m/c^2$", "$E_l=\\Delta m\\,c^2$", "$E_l=mc$", "$E_l=\\Delta m\\,c$"],
            answer: 1,
            explain: "علاقة أينشتاين: $E_l=\\Delta m\\,c^2$.",
          } as never,
        },
        checkpoint: {
          q: "L'énergie de liaison se calcule par :",
          options: ["$E_l=\\Delta m/c^2$", "$E_l=\\Delta m\\,c^2$", "$E_l=mc$", "$E_l=\\Delta m\\,c$"],
          answer: 1,
          explain: "Relation d'Einstein : $E_l=\\Delta m\\,c^2$.",
        },
      },
      {
        title: "Fission et fusion",
        body: String.raw`**Fission.** Un noyau lourd se casse en deux noyaux plus légers, avec libération de neutrons et d'énergie.

**Fusion.** Deux noyaux légers s'unissent pour former un noyau plus lourd : c'est la source d'énergie des étoiles.

Dans les deux cas, la masse finale est inférieure à la masse initiale : l'énergie libérée vaut $E=\Delta m\,c^2$.

> La courbe d'Aston montre que la fusion est favorisée pour les noyaux légers et la fission pour les noyaux lourds.`,
        ar: {
          title: "الانشطار والاندماج",
          body: String.raw`**الانشطار.** نواة ثقيلة تنقسم إلى نواتين أخف، مع تحرير نيوترونات وطاقة.

**الاندماج.** نواتان خفيفتان تتحدان لتكوين نواة أثقل: إنه مصدر طاقة النجوم.

في الحالتين، الكتلة النهائية أصغر من الكتلة الابتدائية: الطاقة المحررة $E=\Delta m\,c^2$.

> منحنى أستون يبين أن الاندماج مفضل للنوى الخفيفة والانشطار للنوى الثقيلة.`,
          checkpoint: {
            q: "الاندماج النووي يخص النوى:",
            options: ["الثقيلة", "الخفيفة", "المشعة فقط", "المتعادلة فقط"],
            answer: 1,
            explain: "الاندماج يخص النوى الخفيفة (مثل الهيدروجين).",
          } as never,
        },
        checkpoint: {
          q: "La fusion nucléaire concerne les noyaux :",
          options: ["lourds", "légers", "radioactifs seulement", "neutres seulement"],
          answer: 1,
          explain: "La fusion concerne les noyaux légers (comme l'hydrogène).",
        },
      },
    ],
    extra: [
      {
        q: "$1\,\\text{u}$ correspond environ à :",
        options: ["9,31 MeV", "93,1 MeV", "931,5 MeV", "9315 MeV"],
        answer: 2,
        explain: "$1\\,\\text{u}\\approx931{,}5\\,\\text{MeV}/c^2$.",
      },
    ],
    extraAr: [
      {
        q: "$1\\,\\text{u}$ يوافق تقريباً:",
        options: ["9,31 MeV", "93,1 MeV", "931,5 MeV", "9315 MeV"],
        answer: 2,
        explain: "$1\\,\\text{u}\\approx931{,}5\\,\\text{MeV}/c^2$.",
      },
    ],
  },

  // ------------------------------------------------------------------- SVT
  {
    slug: "svt-utilisation-matieres-2bac",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["pc", "svt"],
    title: { fr: "Utilisation des matières organiques et inorganiques", ar: "استعمال المواد العضوية وغير العضوية" },
    summary: {
      fr: "Respiration cellulaire, fermentations et utilisation de la matière minérale.",
      ar: "التنفس الخلوي والتخمرات واستعمال المادة المعدنية.",
    },
    minutes: 5,
    module: "Physiologie",
    chunks: [
      {
        title: "Respiration cellulaire",
        body: String.raw`La respiration cellulaire dégrade le glucose en présence de dioxygène :

$$C_6H_{12}O_6 + 6O_2 \rightarrow 6CO_2 + 6H_2O + \text{énergie}$$

Elle se déroule en trois étapes : glycolyse (cytosol), cycle de Krebs (mitochondrie), chaîne respiratoire (membrane interne).

L'énergie libérée est stockée sous forme d'**ATP**, la « monnaie énergétique » de la cellule.

> La respiration est un processus **aérobie** : sans $O_2$, elle s'arrête.`,
        ar: {
          title: "التنفس الخلوي",
          body: String.raw`التنفس الخلوي يفكك الغلوكوز في وجود ثنائي الأوكسجين:

$$C_6H_{12}O_6 + 6O_2 \rightarrow 6CO_2 + 6H_2O + \text{طاقة}$$

يمر بثلاث مراحل: تحلل السكر (العصارة الخلوية)، دورة كريبس (الميتوكوندري)، السلسلة التنفسية (الغشاء الداخلي).

الطاقة المحررة تُخزن على شكل **ATP**، «عملة الطاقة» في الخلية.

> التنفس عملية **هوائية**: بدون $O_2$ يتوقف.`,
          checkpoint: {
            q: "أين تحدث دورة كريبس؟",
            options: ["في النواة", "في الميتوكوندري", "في الغشاء البلازمي", "في الريبوزوم"],
            answer: 1,
            explain: "دورة كريبس تحدث داخل الميتوكوندري.",
          } as never,
        },
        checkpoint: {
          q: "Où se déroule le cycle de Krebs ?",
          options: ["Dans le noyau", "Dans la mitochondrie", "Dans la membrane plasmique", "Dans le ribosome"],
          answer: 1,
          explain: "Le cycle de Krebs se déroule dans la mitochondrie.",
        },
      },
      {
        title: "Fermentations et matière minérale",
        body: String.raw`Sans dioxygène, certaines cellules réalisent une **fermentation** :

- fermentation alcoolique : glucose → éthanol + $CO_2$ (levures) ;
- fermentation lactique : glucose → acide lactique (muscle, bactéries).

Le rendement énergétique est plus faible que la respiration.

Les végétaux chlorophylliens utilisent la **matière minérale** ($CO_2$, $H_2O$, sels minéraux) et l'énergie lumineuse pour produire de la matière organique : c'est la photosynthèse.

> Respiration et photosynthèse sont complémentaires dans le cycle du carbone.`,
        ar: {
          title: "التخمرات والمادة المعدنية",
          body: String.raw`بدون ثنائي الأوكسجين، تقوم بعض الخلايا بـ**التخمر**:

- التخمر الكحولي: غلوكوز → إيثانول + $CO_2$ (الخمائر)؛
- التخمر اللبني: غلوكوز → حمض لبني (العضلة، البكتيريا).

المردود الطاقي أقل من التنفس.

النباتات الخضراء تستعمل **المادة المعدنية** ($CO_2$، $H_2O$، الأملاح المعدنية) والطاقة الضوئية لإنتاج المادة العضوية: إنه التركيب الضوئي.

> التنفس والتركيب الضوئي متكاملان في دورة الكربون.`,
          checkpoint: {
            q: "التخمر الكحولي ينتج:",
            options: ["حمضاً لبناً فقط", "إيثانول و $CO_2$", "$O_2$", "ATP فقط"],
            answer: 1,
            explain: "التخمر الكحولي ينتج الإيثانول وثنائي أوكسيد الكربون.",
          } as never,
        },
        checkpoint: {
          q: "La fermentation alcoolique produit :",
          options: ["de l'acide lactique seul", "de l'éthanol et du $CO_2$", "du $O_2$", "de l'ATP seul"],
          answer: 1,
          explain: "La fermentation alcoolique produit de l'éthanol et du dioxyde de carbone.",
        },
      },
    ],
    extra: [
      {
        q: "La photosynthèse utilise :",
        options: ["l'énergie lumineuse", "l'ATP du muscle", "l'éthanol", "l'acide lactique"],
        answer: 0,
        explain: "Les végétaux chlorophylliens utilisent la lumière pour fixer le $CO_2$.",
      },
    ],
    extraAr: [
      {
        q: "التركيب الضوئي يستعمل:",
        options: ["الطاقة الضوئية", "ATP العضلة", "الإيثانول", "الحمض اللبني"],
        answer: 0,
        explain: "النباتات الخضراء تستعمل الضوء لتثبيت $CO_2$.",
      },
    ],
  },
  {
    slug: "svt-genie-genetique-2bac",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["svt"],
    title: { fr: "Génie génétique", ar: "الهندسة الوراثية" },
    summary: {
      fr: "Enzymes de restriction, clonage, PCR, OGM et applications médicales.",
      ar: "إنزيمات القطع، الاستنساخ، PCR، الكائنات المعدلة وراثياً والتطبيقات الطبية.",
    },
    minutes: 5,
    module: "Génétique",
    chunks: [
      {
        title: "Outils du génie génétique",
        body: String.raw`Le génie génétique modifie le patrimoine génétique d'un organisme.

**Enzymes de restriction** : coupent l'ADN en des sites précis (séquences palindromiques).

**ADN ligase** : recolle les fragments d'ADN.

**Vecteur** (plasmide, virus) : transporte le gène d'intérêt dans une cellule hôte.

> Le couple enzyme de restriction + ligase permet de construire un ADN recombinant.`,
        ar: {
          title: "أدوات الهندسة الوراثية",
          body: String.raw`الهندسة الوراثية تعدل الموروث الوراثي لكائن حي.

**إنزيمات القطع**: تقطع ADN في مواقع دقيقة (تسلسلات متناظرة).

**ليغاز ADN**: يعيد لحم قطع ADN.

**الناقل** (بلازميد، فيروس): ينقل الجين المرغوب إلى خلية مضيفة.

> زوج إنزيم القطع + الليغاز يسمح ببناء ADN مؤتلف.`,
          checkpoint: {
            q: "إنزيمات القطع تقطع:",
            options: ["البروتينات", "ADN في مواقع دقيقة", "الدهون", "السكريات"],
            answer: 1,
            explain: "إنزيمات القطع تقطع ADN في مواقع نوعية.",
          } as never,
        },
        checkpoint: {
          q: "Les enzymes de restriction coupent :",
          options: ["les protéines", "l'ADN en des sites précis", "les lipides", "les glucides"],
          answer: 1,
          explain: "Les enzymes de restriction coupent l'ADN en des sites spécifiques.",
        },
      },
      {
        title: "PCR et applications",
        body: String.raw`La **PCR** amplifie un fragment d'ADN : dénaturation, hybridation des amorces, élongation, répétés en cycles.

**OGM** : organisme dont le génome a été modifié par génie génétique (résistance, rendement, qualité nutritionnelle).

**Applications médicales** : production d'insuline humaine par des bactéries, vaccins, diagnostic génétique.

> La PCR permet d'obtenir des millions de copies à partir d'une trace d'ADN.`,
        ar: {
          title: "PCR والتطبيقات",
          body: String.raw`**PCR** تضاعف قطعة ADN: فصل السلسلتين، ارتباط البوادئ، الاستطالة، وتُكرر في دورات.

**الكائنات المعدلة وراثياً (OGM)**: كائن عُدل جينومه بالهندسة الوراثية (مقاومة، مردود، جودة غذائية).

**تطبيقات طبية**: إنتاج الأنسولين البشري بواسطة البكتيريا، اللقاحات، التشخيص الوراثي.

> PCR تسمح بالحصول على ملايين النسخ من أثر ضئيل من ADN.`,
          checkpoint: {
            q: "PCR تُستعمل لـ:",
            options: ["تضاعف ADN", "تقطيع البروتين", "تخليق الدهون", "قياس الضغط"],
            answer: 0,
            explain: "PCR تضاعف قطعة ADN.",
          } as never,
        },
        checkpoint: {
          q: "La PCR sert à :",
          options: ["amplifier l'ADN", "couper les protéines", "synthétiser les lipides", "mesurer la pression"],
          answer: 0,
          explain: "La PCR amplifie un fragment d'ADN.",
        },
      },
    ],
    extra: [
      {
        q: "Un OGM est un organisme :",
        options: ["sans ADN", "au génome modifié", "toujours stérile", "toxique"],
        answer: 1,
        explain: "OGM = organisme génétiquement modifié.",
      },
    ],
    extraAr: [
      {
        q: "الكائن المعدل وراثياً هو كائن:",
        options: ["بدون ADN", "عُدل جينومه", "معقيم دائماً", "سام"],
        answer: 1,
        explain: "OGM = كائن معدل وراثياً.",
      },
    ],
  },
];
