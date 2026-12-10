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
    module: "Analyse",
    fiche: { fr: String.raw`- Comprendre la limite : Une limite décrit le comportement d'une fonction quand $x$ s'approche…
- Continuité d'une fonction : $f$ est **continue en $a$** si :
- Lever une indétermination : Trois réflexes selon la forme :`, ar: String.raw`- النهاية: التعويض المباشر ورفع حالات عدم التعيين.
- الاتصال: $\lim_{x\to a}f(x)=f(a)$.
- TVI: وجود حل عند تغير الإشارة مع الاتصال.` },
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
        ar: {
          title: "فهم النهاية",
          body: String.raw`تصف النهاية سلوك دالة عندما يقترب $x$ من قيمة ما. نكتب:

$$\lim_{x \to a} f(x) = L$$

**الطريقة الأولى — التعويض المباشر.** إذا كانت $f$ معرفة في $a$، نعوض:

$$\lim_{x \to 2} (3x^2 - 1) = 3(2)^2 - 1 = 11$$

**حالات عدم التعيين الأربع** التي يجب التعرف عليها فوراً:

- $\dfrac{0}{0}$
- $\dfrac{\infty}{\infty}$
- $\infty - \infty$
- $0 \times \infty$

بمجرد رؤية إحداها، يجب **تحويل** العبارة (التحليل، المرافق، التبسيط) قبل الحساب.`,
        },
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
        ar: {
          title: "اتصال دالة",
          body: String.raw`تكون $f$ **متصلة في $a$** إذا:

$$\lim_{x \to a} f(x) = f(a)$$

بعبارة أخرى: يمكن رسم المنحنى دون رفع القلم.

**مبرهنة القيم الوسيطية (TVI).** إذا كانت $f$ متصلة على $[a,b]$ وكان $k$ محصوراً بين $f(a)$ و $f(b)$، فإن المعادلة $f(x)=k$ تقبل **حلاً واحداً على الأقل** في $[a,b]$.

> نصيحة الامتحان: تُستعمل TVI خصوصاً لإثبات وجود حل، ثم نضيف الرتابة الصارمة من أجل **الوحدانية**.`,
        },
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
        ar: {
          title: "رفع حالة عدم التعيين",
          body: String.raw`ثلاث ردود فعل حسب الشكل:

1. **كثيرات الحدود**: التحليل بالحد ذي الدرجة الأعلى.
2. **الجذور المربعة**: الضرب في العبارة المرافقة.
3. **خوارج نسبية**: تحليل البسط والمقام.

مثال بالمرافق:

$$\lim_{x \to 0} \frac{\sqrt{x+1}-1}{x} = \lim_{x \to 0} \frac{x}{x(\sqrt{x+1}+1)} = \frac{1}{2}$$

مثال عند $+\infty$:

$$\lim_{x \to +\infty} \frac{2x^2+3}{x^2-x} = \lim_{x \to +\infty} \frac{2 + \frac{3}{x^2}}{1 - \frac{1}{x}} = 2$$`,
        },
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
    module: "Analyse",
    fiche: { fr: String.raw`- Le nombre dérivé : Le nombre dérivé $f'(a)$ est la **pente de la tangente** à la courbe au point…
- Les dérivées à connaître : $$(x^n)' = n x^{n-1} \qquad (\sqrt{x})' = \frac{1}{2\sqrt{x}} \qquad…
- Variations et extremum : Le signe de $f'$ donne le sens de variation :`, ar: String.raw`- العدد المشتق: $f'(a)$ ميل المماس.
- المشتقات: $(x^n)'=nx^{n-1}$، $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$، $(e^x)'=e^x$، $(\ln x)'=\frac{1}{x}$.
- التغيرات: إشارة $f'$ تعطي الرتابة والقيم الحدية.` },
    chunks: [
      {
        title: "Le nombre dérivé",
        body: String.raw`Le nombre dérivé $f'(a)$ est la **pente de la tangente** à la courbe au point d'abscisse $a$ :

$$f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}$$

La tangente au point $(a, f(a))$ a pour équation :

$$y = f'(a)(x-a) + f(a)$$

Exemple : $f(x)=x^2$, donc $f'(x)=2x$ et $f'(3)=6$.`,
        ar: {
          title: "العدد المشتق",
          body: String.raw`العدد المشتق $f'(a)$ هو **ميل المماس** للمنحنى عند النقطة ذات الأفصول $a$:

$$f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}$$

المماس عند النقطة $(a, f(a))$ معادلته:

$$y = f'(a)(x-a) + f(a)$$

مثال: $f(x)=x^2$، إذن $f'(x)=2x$ و $f'(3)=6$.`,
        },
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
        ar: {
          title: "المشتقات الواجب معرفتها",
          body: String.raw`**الصيغ الأساسية**

$$(x^n)' = n x^{n-1} \qquad (\sqrt{x})' = \frac{1}{2\sqrt{x}} \qquad \left(\frac{1}{x}\right)' = -\frac{1}{x^2}$$

$$(\ln x)' = \frac{1}{x} \qquad (e^x)' = e^x$$

**العمليات**

$$(uv)' = u'v + uv' \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$$

$$(u\circ v)' = v' \times u'(v)$$

> خطأ شائع: $(uv)' \neq u'v'$. إنها صيغة الجداء وليست ضرباً بسيطاً.`,
        },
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
        ar: {
          title: "التغيرات والقيم الحدية",
          body: String.raw`إشارة $f'$ تعطي اتجاه التغير:

- $f' > 0$ على مجال $\Rightarrow f$ **تزايدية**
- $f' < 0$ على مجال $\Rightarrow f$ **تناقصية**
- $f' = 0$ مع تغير الإشارة $\Rightarrow$ **قيمة حدية محلية**

من أجل قيمة حدية في $a$: إذا انتقلت $f'$ من $+$ إلى $-$ فهي **قيمة عظمى**؛ ومن $-$ إلى $+$ فهي **قيمة صغرى**.

**الطريقة**: احسب $f'$، ادرس إشارتها في جدول، ثم استنتج التغيرات والقيم الحدية.`,
        },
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
    module: "Algèbre",
    fiche: { fr: String.raw`- La forme algébrique : Un nombre complexe s'écrit $z = a + ib$ avec $i^2 = -1$.
- Module et argument : Le module est la distance à l'origine :
- Forme exponentielle : Avec $r = |z|$ et $\theta = \arg(z)$ :`, ar: String.raw`- الشكل الجبري: $z=a+ib$ مع $i^2=-1$.
- المعيار: $|z|=\sqrt{a^2+b^2}$ والعمدة $\theta$.
- الشكل الأسي: $z=re^{i\theta}$.` },
    chunks: [
      {
        title: "La forme algébrique",
        body: String.raw`Un nombre complexe s'écrit $z = a + ib$ avec $i^2 = -1$.

- $a = \operatorname{Re}(z)$ (partie réelle)
- $b = \operatorname{Im}(z)$ (partie imaginaire)
- $\bar{z} = a - ib$ (conjugué)

**Calculs** : on additionne partie réelle avec partie réelle, et on utilise $i^2=-1$ pour simplifier.

$$(2+3i)(1-i) = 2 - 2i + 3i - 3i^2 = 5 + i$$`,
        ar: {
          title: "الشكل الجبري",
          body: String.raw`يُكتب العدد العقدي $z = a + ib$ حيث $i^2 = -1$.

- $a = \operatorname{Re}(z)$ (الجزء الحقيقي)
- $b = \operatorname{Im}(z)$ (الجزء التخيلي)
- $\bar{z} = a - ib$ (المرافق)

**الحساب**: نجمع الجزء الحقيقي مع الحقيقي، ونستعمل $i^2=-1$ للتبسيط.

$$(2+3i)(1-i) = 2 - 2i + 3i - 3i^2 = 5 + i$$`,
        },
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
        ar: {
          title: "المعيار والعمدة",
          body: String.raw`المعيار هو المسافة إلى المبدأ:

$$|z| = \sqrt{a^2+b^2}$$

العمدة $\theta$ هي الزاوية مع محور الأعداد الحقيقية، وتُعرَّف بـ:

$$\cos\theta = \frac{a}{|z|}, \qquad \sin\theta = \frac{b}{|z|}$$

خصائص مفيدة: $|z_1 z_2| = |z_1||z_2|$ و $\arg(z_1 z_2) = \arg z_1 + \arg z_2$.

مثال: $|3+4i| = \sqrt{9+16} = 5$.`,
        },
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
        ar: {
          title: "الشكل الأسي",
          body: String.raw`مع $r = |z|$ و $\theta = \arg(z)$:

$$z = r(\cos\theta + i\sin\theta) = r e^{i\theta}$$

هذا الشكل يبسط الجداءات والقوى والجذور:

$$z_1 z_2 = r_1 r_2 e^{i(\theta_1+\theta_2)} \qquad z^n = r^n e^{in\theta}$$

**صيغة أويلر**: $e^{i\pi} = -1$ و $e^{i\pi/2} = i$.

> تذكر دائماً إرجاع العمدة إلى $]-\pi, \pi]$ لمقارنة كتابتين.`,
        },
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
    module: "Optique",
    fiche: { fr: String.raw`- Célérité d'une onde : Une onde transporte de l'**énergie** sans transporter de matière.
- Période, fréquence et longueur d'onde : Pour une onde périodique :
- Diffraction : La **diffraction** se produit quand une onde rencontre un obstacle ou une fente…`, ar: String.raw`- السرعة: $v=d/\Delta t$.
- الدور والتردد وطول الموجة: $f=1/T$ و $\lambda=v/f$.
- الانعراج: عندما يكون بعد الفتحة قريباً من $\lambda$.` },
    chunks: [
      {
        title: "Célérité d'une onde",
        body: String.raw`Une onde transporte de l'**énergie** sans transporter de matière.

La célérité $v$ est la distance parcourue par seconde :

$$v = \frac{d}{\Delta t}$$

Exemple : une onde parcourt $12\,\text{m}$ en $0{,}04\,\text{s}$, donc $v = 300\,\text{m/s}$.

**À retenir** : la célérité dépend du milieu, pas de l'amplitude de l'onde.`,
        ar: {
          title: "سرعة انتشار موجة",
          body: String.raw`تنقل الموجة **الطاقة** دون نقل المادة.

السرعة $v$ هي المسافة المقطوعة في الثانية:

$$v = \frac{d}{\Delta t}$$

مثال: موجة تقطع $12\,\text{m}$ في $0{,}04\,\text{s}$، إذن $v = 300\,\text{m/s}$.

**للحفظ**: تعتمد السرعة على الوسط لا على سعة الموجة.`,
        },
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
        ar: {
          title: "الدور والتردد وطول الموجة",
          body: String.raw`بالنسبة لموجة دورية:

$$f = \frac{1}{T} \qquad \lambda = vT = \frac{v}{f}$$

- $T$: الدور بالثواني (s)
- $f$: التردد بالهرتز (Hz)
- $\lambda$: طول الموجة بالمتر (m)

**الموجة التقدمية**: يتكرر الاضطراب مطابقاً لنفسه بعد مدة $T$ ومسافة $\lambda$.

مثال: $f = 50\,\text{Hz}$، $v = 340\,\text{m/s}$ يعطي $\lambda = 340/50 = 6{,}8\,\text{m}$.`,
        },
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
        ar: {
          title: "الانعراج",
          body: String.raw`يحدث **الانعراج** عندما تصادف موجة حاجزاً أو شقاً بُعده $a$ **قريب من طول الموجة** $\lambda$ ($a \lesssim \lambda$).

النتيجة: تنتشر الموجة خلف الحاجز. كلما صغر $a$ زاد الانتشار.

> لذلك نسمع الموسيقى خلف جدار (أطوال موجية كبيرة) لكننا لا نرى عبره (أطوال موجية صغيرة جداً).

تطبيق: انعراج الموجات الضوئية يسمح بقياس $\lambda$ بواسطة شبكة.`,
        },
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
    module: "Nucléaire",
    fiche: { fr: String.raw`- Noyau et notation : - $Z$ : numéro atomique (nombre de protons)
- Loi de décroissance : Le nombre de noyaux radioactifs suit :
- Énergie de liaison : La masse d'un noyau est **inférieure** à la somme des masses de ses nucléons…`, ar: String.raw`- النواة: $^{A}_{Z}X$ و $N=A-Z$.
- قانون التناقص: $N(t)=N_0e^{-\lambda t}$ و $t_{1/2}=\frac{\ln 2}{\lambda}$.
- طاقة الربط: $E=\Delta m\,c^2$.` },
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
        ar: {
          title: "النواة والترميز",
          body: String.raw`تُرمز للنواة بـ:

$$^{A}_{Z}\mathrm{X}$$

- $Z$: العدد الذري (عدد البروتونات)
- $A$: عدد الكتلة (البروتونات + النيوترونات)
- النيوترونات: $N = A - Z$

**النظائر**: نفس $Z$ ولكن $A$ مختلفة. مثال: $^{235}_{92}\mathrm{U}$ و $^{238}_{92}\mathrm{U}$.

النشاطات الإشعاعية $\alpha$ و $\beta^-$ و $\beta^+$ تحول النواة مع احترام قوانين الحفظ (الشحنة وعدد الكتلة).`,
        },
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
        ar: {
          title: "قانون التناقص",
          body: String.raw`يتبع عدد النوى المشعة:

$$N(t) = N_0\, e^{-\lambda t}$$

حيث $\lambda$ الثابت الإشعاعي.

**نصف العمر** $t_{1/2}$ هو المدة التي يختفي بعدها نصف النوى:

$$t_{1/2} = \frac{\ln 2}{\lambda}$$

خاصية عملية: بعد $n$ أنصاف عمر يبقى $N_0/2^n$.

مثال: بعد $3$ أنصاف عمر يبقى $N_0/8$.`,
        },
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
        ar: {
          title: "طاقة الربط",
          body: String.raw`كتلة النواة **أقل** من مجموع كتل مكوناتها: هذا هو **نقص الكتلة** $\Delta m$.

$$E_{\text{liaison}} = \Delta m \cdot c^2$$

تحويل مفيد: $1\,\mathrm{u} = 931{,}5\,\text{MeV}/c^2$.

طاقة الربط لكل نوية $E/A$ تقيس **استقرار** النواة: كلما كانت أكبر كانت النواة أكثر استقراراً.`,
        },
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
    module: "Génétique",
    fiche: { fr: String.raw`- La méiose en bref : La **méiose** produit 4 cellules haploïdes ($n$ chromosomes) à partir d'une…
- Monohybridisme : Un **monohybridisme** étudie un seul caractère.
- Transmission humaine : Un **arbre généalogique** se lit en observant :`, ar: String.raw`- الانقسام المنصف: 4 خلايا أحادية الصيغة.
- التخليط: بين الصبغيات وداخلها (العبور).
- الانتقال: الهجينة الأحادية والنسب 3:1 وقراءة شجرة النسب.` },
    chunks: [
      {
        title: "La méiose en bref",
        body: String.raw`La **méiose** produit 4 cellules haploïdes ($n$ chromosomes) à partir d'une cellule diploïde ($2n$).

Deux divisions successives :

1. **Réductionnelle** : séparation des chromosomes homologues → $n$ chromosomes doubles.
2. **Équationnelle** : séparation des chromatides sœurs → $n$ chromosomes simples.

**Brassage interchromosomique** : orientation aléatoire des paires d'homologues en métaphase I.
**Brassage intrachromosomique** : crossing-over en prophase I, qui échange des segments entre chromatides homologues.`,
        ar: {
          title: "الانقسام المنصف باختصار",
          body: String.raw`الـ **انقسام المنصف** ينتج 4 خلايا أحادية الصيغة الصبغية ($n$ صبغي) انطلاقاً من خلية ثنائية الصيغة ($2n$).

انقسامان متتاليان:

1. **اختزالي**: انفصال الصبغيات المتماثلة → $n$ صبغيات مضاعفة.
2. **متساوٍ**: انفصال الصبغيات الشقيقة → $n$ صبغيات بسيطة.

**التخليط بين الصبغيات**: توزيع عشوائي لأزواج المتماثلات في الطور الاستوائي I.
**التخليط داخل الصبغي**: العبور في الطور التمهيدي I، الذي يتبادل قطعاً بين الصبغيات المتماثلة.`,
        },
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
        ar: {
          title: "الهجينة الأحادية",
          body: String.raw`**الهجينة الأحادية** تدرس صفة واحدة.

تزويج فردين متماثلين: $F_1$ 100% هجين. ثم $F_1 \times F_1$ يعطي في $F_2$:

$$3/4 \text{ سائد} : 1/4 \text{ متنحي}$$

أي نسبة ظاهرية $3:1$.

**الاختبار التبادلي (Test-cross)**: تزويج فرد ذي نمط ظاهري سائد مع متماثل متنحٍ. إذا كانت الذرية كلها متجانسة فالفرد المختبر متماثل؛ وإذا كانت 50/50 فهو هجين.`,
        },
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
        ar: {
          title: "الانتقال البشري",
          body: String.raw`تُقرأ **شجرة النسب** بملاحظة:

- الانتقال **جسدي** أو مرتبط بالجنس؛
- الصفة **السائدة** (تظهر في كل جيل) أو **المتنحية** (تقفز أجيالاً)؛
- آباء الطفل المصاب.

مثال: الحثل العضلي لديوشين **متنحٍ مرتبط بالـ X**: يصيب الذكور أكثر بكثير لأن لديهم X واحداً فقط.

> نصيحة: ابدأ دائماً بالسؤال «هل الصفة مرتبطة بالجنس؟» — التكرارات عند الذكور والإناث توجه الجواب.`,
        },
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
    module: "Littérature",
    fiche: { fr: String.raw`- Figures d'analogie : **La comparaison** rapproche deux réalités avec un outil de comparaison…
- Figures d'insistance : **L'anaphore** répète un mot en début de phrase ou de vers.
- Figures d'opposition : **L'antithèse** oppose deux termes ou deux idées.`, ar: String.raw`Analogie, insistance w opposition: les figures li tkhass.` },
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
      fr: "الصور البلاغية في اللغة العربية",
      ar: "الصور البلاغية في اللغة العربية",
      dar: "الصور البلاغية في اللغة العربية",
    },
    summary: {
      fr: "التشبيه، الاستعارة والكناية: أركانها وطرق التمييز بينها.",
      ar: "التشبيه، الاستعارة والكناية: أركانها وطرق التمييز بينها.",
      dar: "التشبيه والاستعارة والكناية: أركانها وطرق التمييز بينها.",
    },
    minutes: 6,
    module: "البلاغة",
    fiche: { fr: String.raw`التشبيه، الاستعارة والكناية: أركانها وطرق التمييز بينها.`, ar: String.raw`- أركان التشبيه : التشبيه هو عقد مقارنة بين شيئين يجمعهما وجه شبه، باستعمال أداة من أدوات التشبيه…
- الاستعارة : الاستعارة تشبيه **حُذف أحد طرفيه** (المشبَّه أو المشبَّه به).
- الكناية : الكناية لفظ يُطلق ويُراد به لازمُ معناه، مع إمكان إرادة المعنى الحقيقي.` },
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
      fr: "Writing an essay in English",
      ar: "كتابة مقال بالإنجليزية",
      dar: "Writing an essay in English",
    },
    summary: {
      fr: "Structure, linking words and common mistakes at the exam.",
      ar: "البنية، أدوات الربط والأخطاء الشائعة.",
      dar: "Structure, linking words and common mistakes at the exam.",
    },
    minutes: 5,
    module: "Writing",
    fiche: { fr: String.raw`- Structure: intro, body, conclusion : Every Bac essay needs three parts.
- Linking words : Linking words make your writing smooth and earn marks.
- Common mistakes to avoid : **1. Mother-tongue transfer.** Don't translate word by word from…`, ar: String.raw`Structure, linking words and common mistakes at the exam.` },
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
