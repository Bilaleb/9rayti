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
  {
    id: "fr-national-2bac",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Français · Épreuve nationale (étude de texte)",
      ar: "الفرنسية · الامتحان الوطني (دراسة نص)",
      dar: "Français · Examen national",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Compréhension (8 pts).** Lisez le texte :

« Le vieux couple habitait une maison de terre au bord de l'oued. Chaque matin, l'homme sortait avant le soleil pour travailler son champ. La femme préparait le thé et regardait l'eau passer. Ils ne possédaient presque rien, mais ils ne se plaignaient jamais. Le village entier venait chercher conseil chez eux. »

1. Relevez le champ lexical de la simplicité (2 pts).
2. Quelle est la figure de style dans « regardait l'eau passer » ? (2 pts)
3. Dégagez la thèse du texte (4 pts).`,
        points: 8,
        solution: String.raw`**Barème :** champ lexical 2 pts · figure 2 pts · thèse 4 pts.

1. « presque rien », « maison de terre », « ne se plaignaient jamais ».
2. Métaphore / image de la vie qui passe.
3. La richesse morale et la sagesse valent plus que la richesse matérielle.`,
      },
      {
        prompt: String.raw`**Langue (6 pts).**

1. Donnez la nature et la fonction de « qui » dans : « une maison qui domine l'oued » (2 pts).
2. Transformez au discours indirect : « Il déclara : “Je reviendrai demain.” » (2 pts).
3. Employez « bien que » dans une phrase au subjonctif (2 pts).`,
        points: 6,
        solution: String.raw`**Barème :** 2 pts par question.

1. Pronom relatif, sujet du verbe « domine ».
2. Il déclara qu'il reviendrait le lendemain.
3. Bien qu'il soit fatigué, il continue à travailler.`,
      },
      {
        prompt: String.raw`**Production écrite (6 pts).** « La lecture est-elle encore utile à l'heure du numérique ? » Rédigez un paragraphe argumenté d'environ 12 lignes.`,
        points: 6,
        solution: String.raw`**Barème :** thèse 1 pt · deux arguments 3 pts · exemples 1 pt · langue 1 pt.

Attendu : introduction de la thèse, deux arguments illustrés (accès au savoir, concentration, esprit critique), conclusion nuancée.`,
      },
    ],
  },
  {
    id: "ar-national-2bac",
    subject: "ar",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "اللغة العربية · الامتحان الوطني",
      ar: "اللغة العربية · الامتحان الوطني",
      dar: "العربية · الامتحان الوطني",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**النص (10 ن).** اقرأ النص التالي:

« إن اللغة ليست أداة تواصل فقط، بل هي وعاء الفكر وذاكرة الأمة. بها يحفظ الإنسان تراثه، وبها يبني مستقبله. ومن أضاع لغته فقد أضاع طرفاً من هويته، وظل يبحث عن نفسه في لغات الآخرين ».

1. استخرج الفكرة العامة للنص (3 ن).
2. حدد الحقل الدلالي للغة في النص (2 ن).
3. اشرح قول الكاتب: « بها يحفظ الإنسان تراثه » (5 ن).`,
        points: 10,
        solution: String.raw`**سلم التنقيط:** الفكرة 3 ن · الحقل 2 ن · الشرح 5 ن.

1. اللغة وعاء الفكر وذاكرة الأمة، والحفاظ عليها حفاظ على الهوية.
2. ألفاظ: التواصل، الفكر، الذاكرة، التراث، الهوية.
3. اللغة تحفظ النصوص والمعارف والأمثال، فيتوارثها الأجيال ويصل الماضي بالحاضر.`,
      },
      {
        prompt: String.raw`**اللغة (5 ن).**

1. أعرب كلمة « الفكر » في: « اللغة وعاء الفكر » (2 ن).
2. حدد نوع الصورة في: « أضاع لغته » وبيّن أثرها (3 ن).`,
        points: 5,
        solution: String.raw`**سلم التنقيط:** الإعراب 2 ن · الصورة 3 ن.

1. مضاف إليه مجرور وعلامة جره الكسرة.
2. استعارة / كناية عن فقدان الهوية؛ أثرها تقوية المعنى وتجسيده.`,
      },
      {
        prompt: String.raw`**التعبير (5 ن).** اكتب فقرة من عشرة أسطر حول: «دور اللغة العربية في بناء الهوية الوطنية».`,
        points: 5,
        solution: String.raw`**سلم التنقيط:** الأطروحة 1 ن · الحجج 2 ن · الأمثلة 1 ن · اللغة 1 ن.

ينتظر: مقدمة موجزة، حجتان مع مثالين، خاتمة تركيبية.`,
      },
    ],
  },
  {
    id: "islamique-national-2bac",
    subject: "islamique",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "التربية الإسلامية · الامتحان الوطني",
      ar: "التربية الإسلامية · الامتحان الوطني",
      dar: "التربية الإسلامية · الامتحان الوطني",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**السؤال 1 (10 ن).** قال الله تعالى: «وَلَقَدْ كَرَّمْنَا بَنِي آدَمَ» (الإسراء: 70).

1. اشرح دلالة التكريم في الآية (4 ن).
2. استخرج منها مبدأ من مبادئ الشريعة الإسلامية (3 ن).
3. بيّن كيف يحقق هذا المبدأ حق النفس وحق الغير (3 ن).`,
        points: 10,
        solution: String.raw`**سلم التنقيط:** الشرح 4 ن · المبدأ 3 ن · التحقيق 3 ن.

1. التكريم يشمل الجسد والعقل والكرامة، دون تمييز بين الناس.
2. مبدأ حفظ الكرامة / مقاصد الشريعة.
3. حق النفس: الاحترام والاعتدال؛ حق الغير: عدم الإيذاء والمساواة.`,
      },
      {
        prompt: String.raw`**السؤال 2 (10 ن).** «الاجتهاد والتجديد ضرورة لمواكبة قضايا العصر.»

1. عرّف الاجتهاد (3 ن).
2. اذكر شرطين من شروطه (3 ن).
3. أعط مثالاً لقضية معاصرة تحتاج إلى اجتهاد، مع تبرير (4 ن).`,
        points: 10,
        solution: String.raw`**سلم التنقيط:** التعريف 3 ن · الشرطان 3 ن · المثال 4 ن.

1. بذل الجهد في استنباط الحكم الشرعي من أدلته.
2. العلم بالقرآن والسنة، معرفة اللغة وأصول الفقه.
3. مثال: المداواة والتلقيح أو المعاملات الرقمية؛ لتغير الوقائع وظهور مستجدات.`,
      },
    ],
  },
  {
    id: "en-national-2bac",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "English · National exam",
      ar: "English · National exam",
      dar: "English · National exam",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Reading comprehension (10 pts).** Read the text:

“Many students today learn online. They can watch lessons at their own pace and repeat them as often as they need. However, online learning requires discipline: without a teacher nearby, some students delay their work. The best results come when digital tools support, rather than replace, the classroom.”

1. What are two advantages of online learning? (3 pts)
2. Why does online learning require discipline? (3 pts)
3. What is the author's conclusion? (4 pts)`,
        points: 10,
        solution: String.raw`**Marking:** 3 + 3 + 4.

1. Students can watch lessons at their own pace and repeat them.
2. There is no teacher nearby to keep them on track, so some delay their work.
3. Digital tools should support the classroom, not replace it.`,
      },
      {
        prompt: String.raw`**Language (5 pts).**

1. Put the verb in the correct form: “If she (study) harder, she would pass.” (2 pts)
2. Rewrite in the passive voice: “The teacher explains the lesson.” (2 pts)
3. Complete with the right linking word: “He was tired, ___ he finished the work.” (1 pt)`,
        points: 5,
        solution: String.raw`**Marking:** 2 + 2 + 1.

1. studied (second conditional).
2. The lesson is explained by the teacher.
3. yet / but.`,
      },
      {
        prompt: String.raw`**Writing (5 pts).** Write a short paragraph (about 10 lines) about the advantages and disadvantages of online learning.`,
        points: 5,
        solution: String.raw`**Marking:** content 2 pts · organisation 1 pt · vocabulary 1 pt · grammar 1 pt.

Expected: a clear topic sentence, two advantages, one disadvantage, and a conclusion.`,
      },
    ],
  },
  {
    id: "eco-national-2bac",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: {
      fr: "Économie & Gestion · Épreuve nationale",
      ar: "الاقتصاد والتسيير · الامتحان الوطني",
      dar: "Économie · Examen national",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Étude de cas (10 pts).** Une entreprise fabrique 2 000 unités par mois. Coût fixe : 40 000 DH. Coût variable unitaire : 30 DH. Prix de vente : 55 DH.

1. Calculez le coût total mensuel (3 pts).
2. Calculez le résultat mensuel (3 pts).
3. Déterminez le seuil de rentabilité en quantité (4 pts).`,
        points: 10,
        solution: String.raw`**Barème :** 3 + 3 + 4.

1. $CT = 40\,000 + 30\times2\,000 = 100\,000$ DH.
2. $R = 55\times2\,000 - 100\,000 = 10\,000$ DH.
3. Marge unitaire $=55-30=25$ DH ; seuil $=40\,000/25=1\,600$ unités.`,
      },
      {
        prompt: String.raw`**Question de cours (6 pts).** Expliquez la différence entre croissance et développement, et donnez deux indicateurs du développement.`,
        points: 6,
        solution: String.raw`**Barème :** distinction 3 pts · deux indicateurs 3 pts.

La croissance est l'augmentation durable de la production (PIB). Le développement est un ensemble de transformations qualitatives (santé, éducation, niveau de vie). Indicateurs : IDH, espérance de vie, taux de scolarisation.`,
      },
      {
        prompt: String.raw`**Analyse (4 pts).** Le PIB d'un pays augmente de 4 % mais le chômage augmente aussi. Comment expliquer cette situation ?`,
        points: 4,
        solution: String.raw`**Barème :** cause 2 pts · exemple 2 pts.

La croissance peut être capitalistique (machines) et ne pas créer d'emplois ; la population active peut augmenter plus vite que les emplois ; le secteur informel peut absorber la main-d'œuvre.`,
      },
    ],
  },
  {
    id: "fr-regional-1bac",
    subject: "fr",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Français · Régional 1ère Bac",
      ar: "الفرنسية · الجهوي الأولى باك",
      dar: "Français · Régional 1ère Bac",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Compréhension (10 pts).** Lisez le texte :

« La ville moderne grandit vite. Les immeubles remplacent les jardins, et les voitures occupent les rues. Pourtant, les habitants cherchent encore un coin de nature pour respirer. Un parc n'est pas un luxe : c'est un besoin. »

1. Relevez le champ lexical de la ville (3 pts).
2. Quelle opposition structure le texte ? (3 pts)
3. Dégagez l'idée principale (4 pts).`,
        points: 10,
        solution: String.raw`**Barème :** 3 + 3 + 4.

1. immeubles, rues, voitures, ville.
2. Ville / nature.
3. La nature en ville est une nécessité, pas un luxe.`,
      },
      {
        prompt: String.raw`**Langue (5 pts).**

1. Donnez la fonction de « qui » dans : « un parc qui respire » (2 pts).
2. Mettez au pluriel : « un immeuble remplace un jardin » (2 pts).
3. Donnez un synonyme de « luxe » (1 pt).`,
        points: 5,
        solution: String.raw`**Barème :** 2 + 2 + 1.

1. Sujet du verbe « respire ».
2. Des immeubles remplacent des jardins.
3. Superflu, richesse inutile.`,
      },
      {
        prompt: String.raw`**Production écrite (5 pts).** «Faut-il préserver la nature en ville ?» Répondez en une dizaine de lignes.`,
        points: 5,
        solution: String.raw`**Barème :** thèse 1 pt · arguments 2 pts · exemple 1 pt · langue 1 pt.`,
      },
    ],
  },
  {
    id: "pc-regional-1bac",
    subject: "pc",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Physique-Chimie · Régional 1ère Bac",
      ar: "الفيزياء والكيمياء · الجهوي الأولى باك",
      dar: "Physique-Chimie · Régional 1ère Bac",
    },
    durationMin: 90,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (7 pts).** Une voiture démarre du repos avec une accélération constante a = 2 m/s².

1. Calculer sa vitesse au bout de 5 s.
2. Calculer la distance parcourue pendant ces 5 s.
3. Elle freine ensuite avec une décélération de 4 m/s² à partir de v = 10 m/s. Calculer la distance d'arrêt.`,
        points: 7,
        solution: String.raw`**Barème :** vitesse 2 pts · distance 2 pts · arrêt 3 pts.

1. v = a t = 2 × 5 = 10 m/s.
2. x = ½ a t² = ½ × 2 × 25 = 25 m.
3. v² = 2 a' d ⇒ d = v²/(2×4) = 100/8 = 12,5 m.

> Convertir les unités avant de calculer.`,
      },
      {
        prompt: String.raw`**Exercice 2 (7 pts).** Un générateur de f.é.m. E = 12 V et de résistance interne r = 2 Ω alimente un résistor R = 10 Ω.

1. Calculer l'intensité du courant.
2. Calculer la tension aux bornes de R.
3. Calculer l'énergie dissipée dans R pendant 5 min.`,
        points: 7,
        solution: String.raw`**Barème :** intensité 2 pts · tension 2 pts · énergie 3 pts.

1. I = E/(R+r) = 12/12 = 1 A.
2. U_R = R I = 10 × 1 = 10 V.
3. P = R I² = 10 W ; E = P t = 10 × 300 = 3000 J.

> Ne pas oublier de convertir les minutes en secondes.`,
      },
      {
        prompt: String.raw`**Exercice 3 (6 pts).** On dissout m = 5,85 g de NaCl (M = 58,5 g/mol) dans 500 mL d'eau.

1. Calculer la quantité de matière de NaCl.
2. Calculer la concentration molaire.
3. Calculer la concentration massique.`,
        points: 6,
        solution: String.raw`**Barème :** n 2 pts · C 2 pts · C_m 2 pts.

1. n = m/M = 5,85/58,5 = 0,1 mol.
2. C = n/V = 0,1/0,5 = 0,2 mol/L.
3. C_m = m/V = 5,85/0,5 = 11,7 g/L.

> Convertir les mL en L avant de diviser.`,
      },
    ],
  },
  {
    id: "svt-regional-1bac",
    subject: "svt",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "SVT · Régional 1ère Bac",
      ar: "علوم الحياة والأرض · الجهوي الأولى باك",
      dar: "SVT · Régional 1ère Bac",
    },
    durationMin: 75,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Biologie cellulaire (8 pts).** Décrivez la structure d'une cellule eucaryote animale et le rôle de ses principaux organites (noyau, mitochondries, réticulum endoplasmique, appareil de Golgi).`,
        points: 8,
        solution: String.raw`**Barème :** membrane 1 pt · noyau 2 pts · mitochondries 2 pts · RE 2 pts · Golgi 1 pt.

- Membrane plasmique : protection et échanges.
- Noyau : contient l'ADN, contrôle les activités.
- Mitochondries : respiration cellulaire, production d'ATP.
- Réticulum endoplasmique : synthèse des protéines (rugueux) et des lipides (lisse).
- Appareil de Golgi : modification, tri et export des protéines.

> Citer la fonction énergétique des mitochondries est indispensable.`,
      },
      {
        prompt: String.raw`**Génétique (6 pts).** Un caractère récessif (albinisme) est étudié chez l'homme. Deux parents non albinos ont un enfant albinos.

1. Quels sont les génotypes des parents ? Justifier.
2. Quelle est la probabilité d'avoir un deuxième enfant albinos ?
3. Réaliser l'échiquier de croisement.`,
        points: 6,
        solution: String.raw`**Barème :** génotypes 2 pts · probabilité 2 pts · échiquier 2 pts.

1. Les deux parents sont hétérozygotes Aa (porteurs sains).
2. Probabilité d'un enfant aa = 1/4 = 25 %.
3. Échiquier : Aa × Aa ⇒ 1/4 AA, 1/2 Aa, 1/4 aa.

> Un enfant albinos de parents non albinos prouve que le caractère est récessif.`,
      },
      {
        prompt: String.raw`**Écologie (6 pts).** Définissez la chaîne alimentaire et la pyramide des biomasses. Expliquez pourquoi la pyramide est toujours décroissante du producteur au super-prédateur.`,
        points: 6,
        solution: String.raw`**Barème :** définitions 2 pts · explication 4 pts.

- Chaîne alimentaire : succession d'êtres vivants où chacun se nourrit du précédent.
- Pyramide des biomasses : représentation de la biomasse à chaque niveau trophique.
- Décroissance : à chaque transfert, ~90 % de l'énergie est perdue (respiration, chaleur), donc la biomasse diminue.

> Le rendement énergétique d'environ 10 % explique la forme de la pyramide.`,
      },
    ],
  },
  {
    id: "ar-regional-1bac",
    subject: "ar",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "اللغة العربية · الجهوي الأولى باك",
      ar: "اللغة العربية · الجهوي الأولى باك",
      dar: "اللغة العربية · الجهوي الأولى باك",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**النص (10 ن).** اقرأ النص:

«العلم نور يضيء دروب الحياة، ومن تعلّم عرف قدر نفسه وقدر الآخرين. إن طالب العلم لا ييأس من الصعوبات، بل يجعل منها سلماً للارتقاء.»

1. استخرج الفكرة العامة (3 ن).
2. حدد الحقل الدلالي للعلم (2 ن).
3. اشرح قول الكاتب: « يجعل منها سلماً للارتقاء » (5 ن).`,
        points: 10,
        solution: String.raw`**سلم التنقيط:** الفكرة 3 ن · الحقل 2 ن · الشرح 5 ن.

1. العلم نور يضيء الحياة، وطالب العلم يرتقي بالصعوبات.
2. ألفاظ: علم، تعلّم، طالب العلم، الارتقاء.
3. الصعوبات ليست عائقاً بل وسيلة للتقدم والنمو، بفضل المثابرة والعزيمة.`,
      },
      {
        prompt: String.raw`**اللغة (5 ن).**

1. أعرب « نور » في: « العلم نور » (2 ن).
2. حدد نوع الصورة في: « سلماً للارتقاء » (3 ن).`,
        points: 5,
        solution: String.raw`**سلم التنقيط:** الإعراب 2 ن · الصورة 3 ن.

1. خبر مرفوع وعلامة رفعه الضمة.
2. استعارة / تشبيه مكثف : الصعوبات تشبيهها بسلم، أثرها تقوية المعنى.`,
      },
      {
        prompt: String.raw`**التعبير (5 ن).** اكتب فقرة من عشرة أسطر حول: « دور العلم في بناء شخصية الطالب ».`,
        points: 5,
        solution: String.raw`**سلم التنقيط:** الأطروحة 1 ن · الحجج 2 ن · الأمثلة 1 ن · اللغة 1 ن.

ينتظر: مقدمة، حجتان مع مثالين، خاتمة تركيبية.`,
      },
    ],
  },
  {
    id: "islamique-regional-1bac",
    subject: "islamique",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "التربية الإسلامية · الجهوي الأولى باك",
      ar: "التربية الإسلامية · الجهوي الأولى باك",
      dar: "التربية الإسلامية · الجهوي الأولى باك",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**السؤال 1 (10 ن).** قال الله تعالى: «وَقُل رَّبِّ زِدْنِي عِلْماً» (طه: 114).

1. اشرح دلالة الآية (4 ن).
2. استخرج منها مبدأ تربوياً (3 ن).
3. بيّن كيف يُطبق هذا المبدأ في حياة الطالب (3 ن).`,
        points: 10,
        solution: String.raw`**سلم التنقيط:** الشرح 4 ن · المبدأ 3 ن · التطبيق 3 ن.

1. الدعاء بزيادة العلم، والاعتراف بأن العلم هبة من الله.
2. مبدأ التعلم المستمر والتساؤل (طلب العلم).
3. المثابرة، التواضع، الاستفادة من كل فرصة للتعلم.`,
      },
      {
        prompt: String.raw`**السؤال 2 (10 ن).** «العمل والجد هما مفتاح النجاح.» 

1. عرّف مفهوم «الجد» (3 ن).
2. اذكر حديثاً أو آية تؤيد الفكرة (3 ن).
3. أعط مثالاً من حياة صحابي أو عالم مسلم يجسد الجد (4 ن).`,
        points: 10,
        solution: String.raw`**سلم التنقيط:** التعريف 3 ن · النص 3 ن · المثال 4 ن.

1. الجد = بذل الجهد والمثابرة في العمل.
2. مثال: «إن الله يحب إذا عمل أحدكم عملاً أن يتقنه» أو «ما أكل أحد طعاماً قط خيراً من أن يأكل من عمل يده».
3. مثال: عمر بن الخطاب في إدارته، أو ابن سينا في دراسته.`,
      },
    ],
  },
  {
    id: "histgeo-regional-1bac",
    subject: "histgeo",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "التاريخ والجغرافيا · الجهوي الأولى باك",
      ar: "التاريخ والجغرافيا · الجهوي الأولى باك",
      dar: "التاريخ والجغرافيا · الجهوي الأولى باك",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**السؤال 1 (12 ن).** «المغرب في عهد الحماية (1912-1956) شهد تحولات عميقة.» ناقش هذه الفكرة في مقال منظم، مستنداً إلى التحولات الإدارية والاقتصادية والاجتماعية.`,
        points: 12,
        solution: String.raw`**سلم تنقيط إرشادي:** طرح 2 ن · تحليل 7 ن · تركيب 3 ن.

**المقدمة**
- طرح: 1912-1956 فترة حماية.
- إشكال: أي تحولات؟
- تصميم.

**1. التحولات الإدارية**
- إدخال الإدارة الحديثة، التقسيم الترابي.

**2. التحولات الاقتصادية**
- استخراج المعادن، فوسفاط، فلاحة استعمارية.

**3. التحولات الاجتماعية**
- تحضر، تعليم، مقاومة.

**الخاتمة**
الحماية أحدثت تحولات ولكن خلّفت تفاوتات.

> تُكسب النقط في إبراز الإشكال ودقة المراجع.`,
      },
      {
        prompt: String.raw`**السؤال 2 (8 ن).** عرّف مفهوم «التنمية الترابية» وحلل أسباب التفاوتات الترابية في المغرب، مع إعطاء مثال لسياسة ترابية.`,
        points: 8,
        solution: String.raw`**سلم تنقيط إرشادي:** تعريف 2 ن · تحليل 4 ن · مثال 2 ن.

**التعريف**
- التنمية الترابية = توازن مكاني.

**الأسباب**
- تركيز الاستثمارات في بعض جهات.
- عوامل تاريخية وجغرافية.

**مثال**
- مخطط تهيئة التراب أو المبادرة الوطنية للتنمية البشرية.

> الكلمات المتوقعة: تهيئة، تفاوتات، جهوية.`,
      },
    ],
  },
  {
    id: "gestion-national-compta",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: {
      fr: "Comptabilité · Épreuve nationale",
      ar: "المحاسبة · الامتحان الوطني",
      dar: "Compta · Examen national",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (6 pts).** Le 1er avril N, l'entreprise achète un matériel pour 120 000 DH (HT). Durée d'utilité : 5 ans. Amortissement linéaire.

1. Calculer le taux d'amortissement.
2. Calculer la dotation de l'exercice N.
3. Calculer la valeur nette d'amortissement au 31/12/N.`,
        points: 6,
        solution: String.raw`**Barème :** taux 1 pt · dotation 3 pts · VNA 2 pts.

1. Taux = $100 / 5 = 20\%$ par an.
2. Mise en service le 01/04 : 9 mois.
$$dotation_N = 120\,000 \times 20\% \times \frac{9}{12} = 18\,000\ \text{DH}$$
3. Cumul des amortissements = 18 000 DH.
$$VNA = 120\,000 - 18\,000 = 102\,000\ \text{DH}$$

**Écriture :** 6193 DEA 18 000 · 2833 Amortissement du matériel 18 000.`,
      },
      {
        prompt: String.raw`**Exercice 2 (6 pts).** Une créance client de 40 000 DH est jugée douteuse. On estime la perte probable à 30 %.

1. Calculer la provision nécessaire.
2. Passer l'écriture au 31/12/N.
3. Indiquer l'incidence sur le résultat.`,
        points: 6,
        solution: String.raw`**Barème :** calcul 2 pts · écriture 3 pts · incidence 1 pt.

1. Provision = $40\,000 \times 30\% = 12\,000$ DH.
2. 6594 Dotations aux provisions pour créances douteuses 12 000 · 3942 Provisions pour créances douteuses 12 000.
3. Le résultat de l'exercice baisse de 12 000 DH. La créance figure au bilan pour sa valeur nette : $40\,000 - 12\,000 = 28\,000$ DH.`,
      },
      {
        prompt: String.raw`**Exercice 3 (4 pts).** La facture d'électricité de décembre N (4 800 DH) arrive en janvier N+1. Elle concerne la consommation de N.

1. Quel est le principe comptable appliqué ?
2. Passer l'écriture de régularisation.`,
        points: 4,
        solution: String.raw`**Barème :** principe 1 pt · écriture 3 pts.

1. **Principe de spécialisation des exercices** (rattachement des charges à l'exercice).
2. 6121 Charges d'électricité 4 800 · 4441 Charges à payer 4 800.

À la réception de la facture en N+1 : 4441 4 800 / 6121 4 800 (ou 34552 TVA récupérable).`,
      },
      {
        prompt: String.raw`**Exercice 4 (4 pts).** Charges fixes : 90 000 DH. Taux de marge sur coût variable : 30 %.

1. Calculer le seuil de rentabilité.
2. Calculer le point mort si le chiffre d'affaires annuel est de 450 000 DH.`,
        points: 4,
        solution: String.raw`**Barème :** seuil 2 pts · point mort 2 pts.

1. $SR = \dfrac{90\,000}{0{,}30} = 300\,000$ DH de chiffre d'affaires.
2. $\text{Point mort} = \dfrac{300\,000}{450\,000} \times 12 = 8$ mois, soit fin août.

Au-delà de 300 000 DH de ventes, l'entreprise dégage un résultat positif.`,
      },
    ],
  },
  {
    id: "gestion-national-organisation",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: {
      fr: "Organisation des entreprises · Épreuve nationale",
      ar: "تنظيم المقاولات · الامتحان الوطني",
      dar: "Organisation · Examen national",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Dossier 1 (6 pts).** Une entreprise fabrique trois produits dans deux usines. Chaque usine a son directeur, son service commercial et son atelier.

1. Identifier la structure actuelle.
2. Citer deux avantages et deux inconvénients.
3. Proposer un organigramme simplifié.`,
        points: 6,
        solution: String.raw`**Barème :** identification 1,5 pt · avantages 1,5 pt · inconvénients 1,5 pt · organigramme 1,5 pt.

1. **Structure divisionnaire** (par produit et par site).
2. Avantages : réactivité, responsabilité claire par produit. Inconvénients : coûts de structure, risque de doublons entre divisions.
3. Direction générale → deux divisions (usine 1, usine 2) ; chaque division : direction, production, commercial.`,
      },
      {
        prompt: String.raw`**Dossier 2 (5 pts).** Le directeur veut créer une fonction ressources humaines.

1. Citer trois missions de cette fonction.
2. Dire si elle est opérationnelle ou de support. Justifier.`,
        points: 5,
        solution: String.raw`**Barème :** missions 3 pts · nature 1 pt · justification 1 pt.

1. Recrutement, formation, gestion des carrières et des paies.
2. Fonction de **support** : elle ne transforme pas directement le produit mais aide les fonctions opérationnelles.`,
      },
      {
        prompt: String.raw`**Dossier 3 (5 pts).** Les salariés se plaignent : ordres contradictoires, réunions inutiles, retards de livraison.

1. Nommer deux dysfonctionnements.
2. Proposer deux actions correctives.`,
        points: 5,
        solution: String.raw`**Barème :** dysfonctionnements 2 pts · actions 3 pts.

1. Absence d'unité de commandement ; mauvaise circulation de l'information.
2. Clarifier les fiches de poste et la ligne hiérarchique ; instaurer un tableau de bord et des réunions courtes de coordination.`,
      },
      {
        prompt: String.raw`**Dossier 4 (4 pts).** Une entreprise signe un contrat de vente avec un client de 25 000 DH.

1. Citer les quatre conditions de validité du contrat.
2. Préciser la responsabilité en cas d'inexécution.`,
        points: 4,
        solution: String.raw`**Barème :** conditions 3 pts · responsabilité 1 pt.

1. Consentement libre, capacité des parties, objet certain et licite, cause licite.
2. **Responsabilité contractuelle** : le débiteur doit réparer le dommage par des dommages-intérêts.`,
      },
    ],
  },
  {
    id: "si-regional-1bac",
    subject: "si",
    levels: ["1bac"],
    tracks: ["sm", "pc"],
    title: {
      fr: "Sciences de l'ingénieur · Épreuve de 1ère Bac",
      ar: "علوم المهندس · امتحان الأولى باك",
      dar: "SI · Examen 1ère Bac",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (6 pts).** Un système automatisé comporte : alimentation (rendement 0,90), distribution (0,80), conversion par moteur (0,95).

1. Nommer les quatre fonctions de la chaîne d'énergie.
2. Calculer le rendement global.
3. En déduire la puissance utile si la puissance absorbée est de 2 kW.`,
        points: 6,
        solution: String.raw`**Barème :** fonctions 2 pts · rendement 2 pts · puissance 2 pts.

1. Alimenter, distribuer, convertir, transmettre.
2. $\eta = 0,90 \times 0,80 \times 0,95 = 0,684$, soit 68,4 %.
3. $P_u = \eta \times P_a = 0,684 \times 2\,000 = 1\,368$ W.`,
      },
      {
        prompt: String.raw`**Exercice 2 (6 pts).** Un convoyeur détecte la présence d'une pièce par un capteur, la compte avec un automate, puis affiche le total.

1. Nommer les trois fonctions de la chaîne d'information.
2. Classer le capteur, l'automate et l'afficheur dans ces fonctions.
3. Dire si la boucle est ouverte ou fermée. Justifier.`,
        points: 6,
        solution: String.raw`**Barème :** fonctions 2 pts · classement 2 pts · boucle 2 pts.

1. Acquérir, traiter, communiquer.
2. Capteur → acquérir ; automate → traiter ; afficheur → communiquer.
3. Boucle **ouverte** : le système ne corrige pas son action à partir de la mesure.`,
      },
      {
        prompt: String.raw`**Exercice 3 (4 pts).** Soit $S = a \cdot b + \bar a \cdot \bar b$.

1. Dresser la table de vérité.
2. Donner le nom de cette fonction logique.`,
        points: 4,
        solution: String.raw`**Barème :** table 3 pts · nom 1 pt.

| a | b | S |
|---|---|---|
| 0 | 0 | 1 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

$S = 1$ quand $a = b$ : c'est la fonction **XNOR** (équivalence).`,
      },
      {
        prompt: String.raw`**Exercice 4 (4 pts).** Une pièce est représentée en projection orthogonale.

1. Nommer les trois vues principales.
2. Expliquer la règle de correspondance des vues.
3. Indiquer le rôle d'une coupe.`,
        points: 4,
        solution: String.raw`**Barème :** vues 1,5 pt · correspondance 1,5 pt · coupe 1 pt.

1. Vue de face, vue de dessus, vue de gauche (ou de côté).
2. Les dimensions se correspondent : la longueur est commune à la face et au dessus, la hauteur à la face et au côté.
3. La coupe montre l'intérieur de la pièce et remplace les traits cachés par des hachures.`,
      },
    ],
  },
  {
    id: "eco-national-2",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: {
      fr: "Économie générale · Épreuve nationale n° 2",
      ar: "الاقتصاد العام · الامتحان الوطني رقم 2",
      dar: "Économie · Examen national 2",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (7 pts).** PIB nominal : 1 000 milliards en N, 1 080 en N+1. Inflation : 3 %.

1. Calculer le taux de croissance nominal.
2. Calculer le PIB réel de N+1 (base N).
3. Calculer le taux de croissance réel.
4. Nommer deux sources de la croissance.`,
        points: 7,
        solution: String.raw`**Barème :** 1,5 + 2 + 2 + 1,5 pt.

1. $t = \dfrac{1\,080 - 1\,000}{1\,000} \times 100 = 8\%$.
2. $PIB_{réel} = \dfrac{1\,080}{1{,}03} \approx 1\,048{,}5$ milliards.
3. $t_{réel} = \dfrac{1\,048{,}5 - 1\,000}{1\,000} \times 100 \approx 4{,}85\%$.
4. Capital, travail, progrès technique (productivité globale des facteurs).`,
      },
      {
        prompt: String.raw`**Exercice 2 (6 pts).** Salaires mensuels (en milliers de DH) : 2, 3, 3, 4, 8.

1. Calculer la moyenne.
2. Déterminer la médiane.
3. Expliquer l'écart entre les deux résultats.
4. Calculer l'indice du salaire 8 base 100 sur le salaire 4.`,
        points: 6,
        solution: String.raw`**Barème :** moyenne 1,5 · médiane 1,5 · explication 1,5 · indice 1,5.

1. $\bar x = \dfrac{2+3+3+4+8}{5} = 4$ milliers de DH.
2. Médiane = 3 (3e valeur de la série ordonnée).
3. La moyenne est tirée vers le haut par le salaire 8. La médiane résiste aux valeurs extrêmes : la moitié des salariés gagne 3 ou moins.
4. $I = \dfrac{8}{4} \times 100 = 200$.`,
      },
      {
        prompt: String.raw`**Exercice 3 (4 pts).** L'État augmente ses dépenses et la banque centrale baisse son taux directeur.

1. Nommer les deux politiques utilisées.
2. Expliquer leur effet attendu sur la demande.
3. Citer une limite de chaque politique.`,
        points: 4,
        solution: String.raw`**Barème :** identification 1 pt · effet 1,5 pt · limites 1,5 pt.

1. Politique budgétaire de relance et politique monétaire expansionniste.
2. Plus de dépenses publiques et un crédit moins cher soutiennent consommation et investissement : la demande augmente.
3. Budgétaire : déficit et dette. Monétaire : risque d'inflation et piège de la liquidité.`,
      },
      {
        prompt: String.raw`**Exercice 4 (3 pts).** Le PIB augmente mais les inégalités se creusent et la pollution monte.

1. Distinguer croissance et développement.
2. Citer un indicateur qui complète le PIB.`,
        points: 3,
        solution: String.raw`**Barème :** distinction 2 pts · indicateur 1 pt.

1. La croissance est une hausse quantitative du PIB réel. Le développement ajoute la répartition, la santé et l'éducation.
2. L'IDH (indice de développement humain), ou un indicateur d'inégalité comme le coefficient de Gini.`,
      },
    ],
  },
  {
    id: "eco-national-3",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: {
      fr: "Économie générale · Épreuve nationale n° 3",
      ar: "الاقتصاد العام · الامتحان الوطني رقم 3",
      dar: "Économie · Examen national 3",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (8 pts).** Répartition des salariés d'une entreprise :

| Salaire (DH) | Effectif |
|---|---|
| 3 000 | 10 |
| 4 000 | 20 |
| 5 000 | 15 |
| 6 000 | 5 |

1. Calculer l'effectif total.
2. Calculer le salaire moyen.
3. Calculer les fréquences.
4. Interpréter la dispersion des salaires.`,
        points: 8,
        solution: String.raw`**Barème :** effectif 1 pt · moyenne 3 pts · fréquences 2 pts · interprétation 2 pts.

1. $N = 10 + 20 + 15 + 5 = 50$.
2. $\bar x = \dfrac{3\,000 \times 10 + 4\,000 \times 20 + 5\,000 \times 15 + 6\,000 \times 5}{50} = \dfrac{215\,000}{50} = 4\,300$ DH.
3. Fréquences : 0,20 ; 0,40 ; 0,30 ; 0,10.
4. La moitié des salariés gagne 4 000 DH ou moins. Le salaire moyen (4 300) dépasse le salaire médian (4 000) : la distribution est tirée vers le haut.`,
      },
      {
        prompt: String.raw`**Exercice 2 (6 pts).** Bank Al-Maghrib baisse son taux directeur de 3 % à 2,5 %.

1. Nommer la politique menée et son sens.
2. Décrire la transmission à l'économie réelle.
3. Citer un risque de cette politique.`,
        points: 6,
        solution: String.raw`**Barème :** politique 2 pts · transmission 2,5 pts · risque 1,5 pt.

1. Politique monétaire **expansionniste**.
2. Le coût du crédit baisse, les banques prêtent davantage, les entreprises investissent et les ménages consomment : la demande augmente.
3. Risque d'inflation et de bulle de crédit si la demande dépasse l'offre.`,
      },
      {
        prompt: String.raw`**Exercice 3 (6 pts).** La production passe de 500 à 530 unités avec le même nombre d'heures travaillées (1 000 heures).

1. Calculer la productivité horaire avant et après.
2. Calculer le taux de variation de la productivité.
3. Expliquer le lien entre productivité et croissance.`,
        points: 6,
        solution: String.raw`**Barème :** productivités 2 pts · taux 2 pts · explication 2 pts.

1. Avant : $500 / 1\,000 = 0,5$ unité par heure. Après : $530 / 1\,000 = 0,53$.
2. $t = \dfrac{0,53 - 0,50}{0,50} \times 100 = 6\%$.
3. Une productivité plus élevée produit plus avec les mêmes moyens : c'est la source principale de la croissance intensive et de la hausse du niveau de vie.`,
      },
    ],
  },
  {
    id: "pc-past-exam-electricite-chimie",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Physique-Chimie · Sujet type (électricité & chimie)", ar: "الفيزياء والكيمياء · موضوع نموذجي", dar: "PC · Sujet type" },
    durationMin: 90,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (7 pts).** Un condensateur de capacité C = 10 μF est chargé sous 6 V, puis déchargé dans un résistor R = 100 kΩ.
1. Calculer la constante de temps τ.
2. Calculer la tension u_C après 1 s.
3. Calculer l'énergie dissipée pendant la décharge complète.`,
        points: 7,
        solution: String.raw`**Barème :** τ 2 pts · u_C 3 pts · énergie 2 pts.
1. τ = R C = 100000 × 10e-6 = 1 s.
2. u_C(1) = 6 e^{-1} ≈ 2,21 V.
3. E = ½ C U² = ½ × 10e-6 × 36 = 1,8e-4 J.`,
      },
      {
        prompt: String.raw`**Exercice 2 (7 pts).** Un circuit RLC série a L = 0,1 H, C = 10 μF, R = 20 Ω.
1. Calculer ω_0 et T_0.
2. Le régime est-il pseudo-périodique ? Justifier.
3. Calculer l'énergie magnétique à I = 0,2 A.`,
        points: 7,
        solution: String.raw`**Barème :** ω_0 2 pts · régime 3 pts · énergie 2 pts.
1. ω_0 = 1/√(LC) = 1/√(0,1×10e-6) ≈ 3162 rad/s ; T_0 ≈ 1,99 ms.
2. 2√(L/C) = 2√(0,1/10e-6) ≈ 200 Ω > R = 20 Ω ⇒ pseudo-périodique.
3. E_m = ½ L I² = ½ × 0,1 × 0,04 = 2e-3 J.`,
      },
      {
        prompt: String.raw`**Exercice 3 (6 pts).** On suit la décomposition d'un réactif A : [A] passe de 0,8 à 0,5 mol/L en 20 s.
1. Calculer la vitesse moyenne.
2. Donner deux facteurs cinétiques.
3. Quel est l'effet d'un catalyseur ?`,
        points: 6,
        solution: String.raw`**Barème :** vitesse 2 pts · facteurs 2 pts · catalyseur 2 pts.
1. v = −Δ[A]/Δt = (0,8−0,5)/20 = 0,015 mol·L⁻¹·s⁻¹.
2. Température et concentration (ou catalyseur).
3. Augmente la vitesse sans être consommé (abaisse E_a).`,
      },
    ],
  },
  {
    id: "math-past-exam-log-integral",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Maths · Sujet type (log & intégral)", ar: "الرياضيات · موضوع نموذجي", dar: "Maths · Sujet type" },
    durationMin: 90,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (7 pts).** Résoudre dans ℝ : ln(x+1) + ln(x-1) = ln(3).
1. Déterminer le domaine.
2. Résoudre l'équation.
3. Vérifier la solution.`,
        points: 7,
        solution: String.raw`**Barème :** domaine 2 pts · résolution 3 pts · vérification 2 pts.
1. D = ]1, +∞[.
2. ln[(x+1)(x-1)] = ln 3 ⇒ x² − 1 = 3 ⇒ x = 2 (x>1).
3. Vérification : ln3 + ln1 = ln3. OK.`,
      },
      {
        prompt: String.raw`**Exercice 2 (7 pts).** Calculer I = ∫_1^e (ln x)/x dx.
1. Trouver une primitive.
2. Calculer I.
3. Interpréter comme une aire.`,
        points: 7,
        solution: String.raw`**Barème :** primitive 3 pts · calcul 2 pts · aire 2 pts.
1. Primitive : (ln x)²/2.
2. I = [(ln x)²/2]_1^e = (1−0)/2 = 1/2.
3. Aire sous la courbe y = (ln x)/x sur [1,e].`,
      },
      {
        prompt: String.raw`**Exercice 3 (6 pts).** Soit f(x) = (2x-1)/(x+1).
1. Domaine et asymptotes.
2. Dérivée et variations.
3. Tableau de variations.`,
        points: 6,
        solution: String.raw`**Barème :** domaine/asymptotes 2 pts · dérivée 2 pts · tableau 2 pts.
1. D = ℝ\{-1}; asymptote verticale x=-1, horizontale y=2.
2. f'(x) = 3/(x+1)² > 0 sur D.
3. f croissante sur ]-∞,-1[ et ]-1,+∞[.`,
      },
    ],
  },
  {
    id: "fr-past-exam-oeuvres-langue",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Français · Sujet type (œuvres & langue)", ar: "الفرنسية · موضوع نموذجي", dar: "Français · Sujet type" },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Compréhension (8 pts).** Texte : « Candide, après avoir vu tant de malheurs, conclut qu'il faut cultiver son jardin. Voltaire montre que le travail donne sens à la vie. »
1. Relevez le champ lexical du travail (2 pts).
2. Quelle est la thèse du texte ? (3 pts)
3. Quelle figure de style dans « cultiver son jardin » ? (3 pts)`,
        points: 8,
        solution: String.raw`**Barème :** 2 + 3 + 3.
1. cultiver, jardin, travail.
2. Le travail donne sens à la vie ; il faut agir plutôt que philosopher.
3. Métaphore de la vie active / du travail manuel.`,
      },
      {
        prompt: String.raw`**Langue (6 pts).**
1. Nature et fonction de « qui » dans : « un homme qui travaille » (2 pts).
2. Transformez au discours indirect : « Il dit : “Je pars demain.” » (2 pts).
3. Employez « bien que » + subjonctif (2 pts).`,
        points: 6,
        solution: String.raw`**Barème :** 2 + 2 + 2.
1. Pronom relatif, sujet.
2. Il dit qu'il partirait le lendemain.
3. Bien qu'il soit fatigué, il travaille.`,
      },
      {
        prompt: String.raw`**Production écrite (6 pts).** « Le travail est-il la clé du bonheur ? » Rédigez un paragraphe argumenté (≈12 lignes).`,
        points: 6,
        solution: String.raw`**Barème :** thèse 1 pt · arguments 3 pts · exemple 1 pt · langue 1 pt.
Attendu : introduction, deux arguments illustrés, conclusion nuancée.`,
      },
    ],
  },
];
