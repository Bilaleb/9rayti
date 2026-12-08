import type { MockExam } from "../types";

export const EXAMS: MockExam[] = [
  {
    id: "math-national-pc",
    subject: "math",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "Maths · Épreuve nationale (Sciences)",
      ar: "الرياضيات · الامتحان الوطني (علمي)",
      dar: "Maths · Examen national (scientifique)",
    },
    durationMin: 90,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (7 pts).** Soit $f(x) = \dfrac{2x-3}{x+1}$.

1. Déterminer le domaine de définition.
2. Calculer $\lim_{x\to-1^+} f(x)$ et $\lim_{x\to-1^-} f(x)$.
3. Dresser le tableau de variations de $f$.`,
        points: 7,
        solution: String.raw`**Barème :** domaine 1 pt · limites 3 pts (1,5 + 1,5) · dérivée et variations 3 pts.

1. $D_f = \mathbb{R}\setminus\{-1\}$.
2. Numérateur en $-1$ : $-5 < 0$.
   - $x\to-1^+$ : dénominateur $\to 0^+$ ⇒ $f \to -\infty$.
   - $x\to-1^-$ : dénominateur $\to 0^-$ ⇒ $f \to +\infty$.
3. $f'(x) = \dfrac{2(x+1)-(2x-3)}{(x+1)^2} = \dfrac{5}{(x+1)^2} > 0$. Donc $f$ est **strictement croissante** sur $]-\infty,-1[$ et sur $]-1,+\infty[$.

> On perd des points si l'on oublie de préciser « sur chaque intervalle » : la fonction n'est pas croissante sur $D_f$ entier.`,
      },
      {
        prompt: String.raw`**Exercice 2 (7 pts).** Soit $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = \dfrac{1}{2}u_n + 1$.

1. Montrer par récurrence que $0 < u_n \le 2$.
2. Montrer que $(u_n)$ est croissante.
3. En déduire qu'elle converge et calculer sa limite.`,
        points: 7,
        solution: String.raw`**Barème :** récurrence 3 pts · monotonie 2 pts · convergence et limite 2 pts.

1. Initialisation : $0<2\le2$. Hérédité : si $0<u_n\le2$ alors $0<\frac12u_n+1\le2$ car $\frac12u_n \in ]0,1]$. Donc $0<u_{n+1}\le2$.
2. $u_{n+1}-u_n = 1-\frac12u_n \ge 0$ car $u_n\le2$. La suite est croissante.
3. Croissante et majorée par 2 ⇒ elle converge vers $\ell$. Par continuité : $\ell = \frac12\ell+1$ donc $\ell=2$.

> La limite se justifie **après** avoir prouvé la convergence : c'est le point le plus souvent oublié.`,
      },
      {
        prompt: String.raw`**Exercice 3 (6 pts).** Dans le plan complexe, on pose $z_1 = 1+i$ et $z_2 = \sqrt{3}+i$.

1. Écrire $z_1$ et $z_2$ sous forme exponentielle.
2. En déduire la forme exponentielle de $z_1 z_2$.
3. Calculer $|z_1 z_2|$ et un argument.`,
        points: 6,
        solution: String.raw`**Barème :** formes exponentielles 2 pts · produit 2 pts · module et argument 2 pts.

1. $|z_1|=\sqrt2$, $\arg z_1=\frac{\pi}{4}$ ⇒ $z_1=\sqrt2 e^{i\pi/4}$.
   $|z_2|=2$, $\arg z_2=\frac{\pi}{6}$ ⇒ $z_2=2e^{i\pi/6}$.
2. $z_1z_2 = 2\sqrt2\, e^{i(\pi/4+\pi/6)} = 2\sqrt2\, e^{i5\pi/12}$.
3. $|z_1z_2| = 2\sqrt2$ et $\arg(z_1z_2) = \frac{5\pi}{12}$.

> Vérifie toujours $|z|$ par le calcul direct $\sqrt{a^2+b^2}$ : c'est un point gratuit.`,
      },
    ],
  },
  {
    id: "pc-national",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Physique-Chimie · Épreuve nationale",
      ar: "الفيزياء والكيمياء · الامتحان الوطني",
      dar: "Physique-Chimie · Examen national",
    },
    durationMin: 90,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Chimie (7 pts).** On dose une solution d'acide éthanoïque $CH_3COOH$ de concentration $C_a$ et de volume $V_a = 20\,\text{mL}$ par une solution de soude $NaOH$ à $C_b = 0{,}1\,\text{mol/L}$. L'équivalence est atteinte pour $V_b = 12\,\text{mL}$.

1. Écrire l'équation de la réaction.
2. Calculer $C_a$.
3. Que vaut le pH à l'équivalence ? Justifier.`,
        points: 7,
        solution: String.raw`**Barème :** équation 2 pts · calcul 3 pts · pH 2 pts.

1. $CH_3COOH + OH^- \rightarrow CH_3COO^- + H_2O$.
2. À l'équivalence : $C_aV_a = C_bV_b$ donc $C_a = \dfrac{0{,}1\times12}{20} = 0{,}06\,\text{mol/L}$.
3. À l'équivalence, la solution contient de l'éthanoate de sodium, base faible : $pH > 7$ (milieu basique).

> Erreur classique : écrire $pH=7$ à l'équivalence. Ce n'est vrai que pour un acide fort + base forte.`,
      },
      {
        prompt: String.raw`**Physique (7 pts).** Un noyau de radium $^{226}_{88}\mathrm{Ra}$ se désintègre par radioactivité $\alpha$ de demi-vie $1600$ ans.

1. Écrire l'équation de désintégration.
2. Calculer la constante radioactive $\lambda$.
3. Combien reste-t-il de noyaux après 3200 ans pour $N_0 = 10^{20}$ noyaux ?`,
        points: 7,
        solution: String.raw`**Barème :** équation 2 pts · $\lambda$ 2 pts · calcul 3 pts.

1. $^{226}_{88}\mathrm{Ra} \rightarrow ^{222}_{86}\mathrm{Rn} + ^{4}_{2}\mathrm{He}$.
2. $\lambda = \dfrac{\ln 2}{t_{1/2}} = \dfrac{0{,}693}{1600} \approx 4{,}33\times10^{-4}\,\text{an}^{-1}$.
3. $3200 = 2\,t_{1/2}$, donc $N = N_0/4 = 2{,}5\times10^{19}$ noyaux.

> Le réflexe « nombre de demi-vies » évite un calcul exponentiel inutile.`,
      },
      {
        prompt: String.raw`**Physique (6 pts).** Une onde sonore de fréquence $f = 850\,\text{Hz}$ se propage dans l'air à $v = 340\,\text{m/s}$.

1. Calculer la longueur d'onde.
2. La source émet pendant $2\,\text{s}$ : combien d'oscillations sont émises ?
3. L'onde rencontre une fente de $20\,\text{cm}$ : y a-t-il diffraction marquée ?`,
        points: 6,
        solution: String.raw`**Barème :** $\lambda$ 2 pts · nombre d'oscillations 2 pts · diffraction 2 pts.

1. $\lambda = v/f = 340/850 = 0{,}4\,\text{m}$.
2. $N = f \times \Delta t = 850 \times 2 = 1700$ oscillations.
3. Oui, la diffraction est marquée : la largeur de la fente ($a = 0{,}2\,\text{m}$) est inférieure à la longueur d'onde ($\lambda = 0{,}4\,\text{m}$), donc l'onde s'étale fortement derrière la fente.

> Retiens : plus l'ouverture est petite devant $\lambda$, plus la diffraction est forte.`,
      },
    ],
  },
  {
    id: "svt-national",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "SVT · Épreuve nationale",
      ar: "علوم الحياة والأرض · الامتحان الوطني",
      dar: "SVT · Examen national",
    },
    durationMin: 75,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Génétique (8 pts).** Chez la drosophile, le croisement de deux individus à ailes longues donne 3/4 d'individus à ailes longues et 1/4 à ailes vestigiales.

1. Quel allèle est dominant ? Justifier.
2. Donner les génotypes des parents.
3. Réaliser l'échiquier de croisement.`,
        points: 8,
        solution: String.raw`**Barème :** dominance 2 pts · génotypes 2 pts · échiquier 4 pts.

1. L'allèle « ailes longues » est dominant : il apparaît chez 3/4 de la descendance de parents qui le portent.
2. Parents hétérozygotes : $L//v \times L//v$.
3. Échiquier : $L$ et $v$ pour chaque parent ⇒ $1/4\,LL$, $1/2\,Lv$, $1/4\,vv$, soit $3/4$ longues et $1/4$ vestigiales.

> Pense à nommer les allèles avant l'échiquier : le correcteur attribue des points à la notation claire.`,
      },
      {
        prompt: String.raw`**Immunologie (6 pts).** Expliquez pourquoi la réponse immunitaire secondaire est plus rapide et plus intense que la réponse primaire.`,
        points: 6,
        solution: String.raw`**Barème :** cellules mémoire 2 pts · mécanisme 2 pts · schéma/lexique 2 pts.

Lors du premier contact, les lymphocytes B et T spécifiques de l'antigène se multiplient et se différencient en cellules effectrices **et** en cellules mémoire. Lors d'un second contact, ces cellules mémoire reconnaissent immédiatement l'antigène : la production d'anticorps est plus rapide, plus abondante et plus durable. C'est le principe du vaccin.

> Les mots attendus : lymphocytes mémoire, spécificité, production d'anticorps, mémoire immunitaire.`,
      },
      {
        prompt: String.raw`**Neurophysiologie (6 pts).** Décrivez le trajet du message nerveux lors du réflexe myotatique.`,
        points: 6,
        solution: String.raw`**Barème :** récepteur 1 pt · voie sensitive 2 pts · centre 1 pt · voie motrice 1 pt · effecteur 1 pt.

Le stimulus étire le muscle → activation du fuseau neuromusculaire (récepteur) → message nerveux sensitif par le neurone sensitif → ganglion rachidien → corne postérieure de la moelle épinière → synapse avec un motoneurone → message moteur → plaque motrice → contraction du muscle.

> Ne confonds pas réflexe myotatique (moelle épinière) et réflexe conditionné (cerveau).`,
      },
    ],
  },
  {
    id: "philo-national",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "الفلسفة · موضوع وطني",
      ar: "الفلسفة · موضوع وطني",
      dar: "الفلسفة · موضوع وطني",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt:
          "**السؤال (20 ن).** «هل أن تكون حراً يعني أن تفعل ما تريد؟» اكتب مقالة فلسفية منظمة.",
        points: 20,
        solution: String.raw`**سلم تنقيط إرشادي:** المقدمة 3 ن · العرض 12 ن · الخاتمة 3 ن · اللغة والمراجع 2 ن.

**المقدمة**
- طرح الموضوع: الحرية تُعاش أول الأمر كغياب للعائق.
- الإشكال: إذا كانت الرغبة ليست اختياراً، فهل فعل ما نريد كافٍ لنكون أحراراً؟
- الإعلان عن التصميم.

**1. الحرية كغياب للقيد**
- تعريف سلبي: ألا يُمنع المرء.
- مثال: حرية التنقل وحرية التعبير.
- الحد: هذا التصور يتجاهل الحتميات الداخلية.

**2. الحتميات التي تتحكم في رغباتنا**
- سبينوزا: نجهل أسباب رغباتنا.
- الحتمية الاجتماعية والنفسية.
- النتيجة: اتباع الرغبات قد يكون شكلاً من أشكال العبودية.

**3. حرية تُبنى**
- سارتر: الحرية والمسؤولية، «الإنسان محكوم عليه بأن يكون حراً».
- الحرية الإيجابية: القدرة الفعلية على الفعل، بما في ذلك عبر التربية والوعي.
- التركيب: أن تكون حراً لا يعني طاعة كل الرغبات، بل فهمها واختيارها.

**الخاتمة**
الحرية ليست غياب كل حد، بل القدرة على تحديد الذات عن وعي ودراية.

> تُكسب النقط في **إبراز الإشكال** و**دقة المراجع**، لا في الطول.`,
      },
    ],
  },
  {
    id: "math-regional-1bac",
    subject: "math",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: {
      fr: "Maths · Régional 1ère Bac",
      ar: "الرياضيات · الجهوي الأولى باك",
      dar: "Maths · Régional 1ère Bac",
    },
    durationMin: 60,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (7 pts).** $(u_n)$ est arithmétique, $u_2 = 7$ et $u_6 = 19$.

1. Calculer la raison $r$ et le premier terme $u_0$.
2. Calculer $u_{20}$.
3. Calculer la somme $S = u_0 + u_1 + \cdots + u_{20}$.`,
        points: 7,
        solution: String.raw`**Barème :** raison 2 pts · $u_0$ 1 pt · $u_{20}$ 2 pts · somme 2 pts.

1. $u_6-u_2 = 4r = 12$ donc $r=3$. $u_0 = u_2-2r = 7-6=1$.
2. $u_{20} = 1 + 20\times3 = 61$.
3. $S = \dfrac{(1+61)\times21}{2} = 651$.

> Attention au nombre de termes : de $u_0$ à $u_{20}$ il y a **21** termes, pas 20.`,
      },
      {
        prompt: String.raw`**Exercice 2 (7 pts).** $(v_n)$ est géométrique de raison $q=2$ et $v_0 = 3$.

1. Écrire $v_n$ en fonction de $n$.
2. Calculer $v_5$.
3. Calculer $T = v_0+v_1+\cdots+v_5$.`,
        points: 7,
        solution: String.raw`**Barème :** terme général 2 pts · $v_5$ 2 pts · somme 3 pts.

1. $v_n = 3\times2^n$.
2. $v_5 = 3\times32 = 96$.
3. $T = 3\times\dfrac{1-2^6}{1-2} = 3\times63 = 189$.

> La formule de somme exige $q\ne1$ ; ici $q=2$, tout va bien.`,
      },
      {
        prompt: String.raw`**Exercice 3 (6 pts).** Calculer la quantité de matière de $4{,}4\,\text{g}$ de $CO_2$ ($M = 44\,\text{g/mol}$), puis la concentration si ce gaz est dissous dans $500\,\text{mL}$ d'eau.`,
        points: 6,
        solution: String.raw`**Barème :** $n$ 3 pts · concentration 3 pts.

1. $n = m/M = 4{,}4/44 = 0{,}1\,\text{mol}$.
2. $C = n/V = 0{,}1/0{,}5 = 0{,}2\,\text{mol/L}$.

> Convertir les mL en L **avant** de diviser.`,
      },
    ],
  },
  {
    id: "histgeo-national",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "التاريخ والجغرافيا · موضوع وطني",
      ar: "التاريخ والجغرافيا · موضوع وطني",
      dar: "التاريخ والجغرافيا · موضوع وطني",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**السؤال 1 (12 ن).** «الاستقلال (1956) لم يضع حداً لتحديات التحديث في المغرب.» ناقش هذه الفكرة في مقال منظم، مستنداً إلى تحول (إصلاحات مؤسساتية، تخطيط، تحول socio-اقتصادي).`,
        points: 12,
        solution: String.raw`**سلم تنقيط إرشادي:** طرح 2 ن · تحليل 7 ن · تركيب 3 ن.

**المقدمة**
- طرح: 1956 محطة تاريخية، لكن التحديات ظلت.
- إشكال: لماذا بقي التحديث غير مكتمل؟
- تصميم.

**1. الإصلاحات المؤسساتية**
- دستور، تعددية، تأسيس مؤسسات.
- حدود: استمرار التفاوتات.

**2. التخطيط والتنمية**
- مخططات خماسية، استثمارات.
- نتائج: نمو مع تفاوتات ترابية.

**3. التحولات socio-اقتصادية**
- تحضر، تعليم، دور الدولة.
- خلاصة: الاستقلال بداية لا نهاية.

**الخاتمة**
الاستقلال نقطة انطلاق، والتحديث عملية مستمرة.

> تُكسب النقط في **إبراز الإشكال** و**دقة المراجع**، لا في الطول.`,
      },
      {
        prompt: String.raw`**السؤال 2 (8 ن).** عرّف مفهوم «التنمية الترابية» وحلل أسباب التفاوتات الترابية في المغرب، مع إعطاء مثال لسياسة ترابية (مخطط تهيئة، مبادرة 2005، إلخ).`,
        points: 8,
        solution: String.raw`**سلم تنقيط إرشادي:** تعريف 2 ن · تحليل 4 ن · مثال 2 ن.

**التعريف**
- التنمية الترابية = توازن مكاني، تقليل التفاوتات.

**الأسباب**
- تركيز الاستثمارات في بعض جهات.
- عوامل تاريخية وجغرافية.
- ضعف البنية التحتية.

**مثال**
- مخطط تهيئة التراب (أو المبادرة الوطنية للتنمية البشرية 2005).
- آثار: تحسن الخدمات الأساسية.

> الكلمات المتوقعة: تهيئة، تفاوتات، جهوية، توازن.`,
      },
    ],
  },
];
