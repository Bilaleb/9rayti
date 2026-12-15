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
    id: "pc-national-2025",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "Physique-Chimie · Examen national 2025 (session normale)",
      ar: "الفيزياء والكيمياء · الامتحان الوطني 2025 (الدورة العادية)",
      dar: "PC · National 2025",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 : Chimie (7 points).**

**Partie 1 : Dosage d'une solution aqueuse d'hydrogénosulfite de sodium.**
L'hydrogénosulfite de sodium NaHSO₃ est utilisé pour le blanchiment de la pâte à papier. L'étiquette d'un flacon contenant une solution commerciale (S₀) de Na⁺(aq) + HSO₃⁻(aq) porte l'indication : 500 g·L⁻¹. La concentration molaire de (S₀) est C₀.
Données : à 25 °C ; Kᵢ = 10⁻¹⁴ ; M(NaHSO₃) = 104 g·mol⁻¹ ; couple HSO₃⁻/SO₃²⁻ ; pK_A = 7,2.
On dilue 100 fois (S₀) pour obtenir (S_A). On prélève V_A = 20,0 mL de (S_A) que l'on dose par une solution de soude de concentration C_B = 0,10 mol·L⁻¹. Le volume versé à l'équivalence est V_BE = 9,6 mL.

1-1. Écrire l'équation chimique modélisant la réaction de dosage. (0,5 pt)
1-2. Déterminer la valeur de C_A. (0,75 pt)
1-3. Déduire que C₀ = 4,80 mol·L⁻¹. (0,25 pt)
1-4. Justifier si l'indication inscrite sur l'étiquette est vérifiée. (0,75 pt)
1-5. Déterminer la valeur de la constante d'équilibre K associée à l'équation de dosage. (0,75 pt)
1-6. En se basant sur le tableau d'avancement à l'équivalence, trouver la concentration molaire C_eq de la solution de sulfite de sodium obtenue. (0,75 pt)

**Partie 2 : Suivi cinétique d'une réaction d'estérification.**
On étudie la réaction entre l'acide éthanoïque CH₃COOH et le propan-1-ol C₂H₅CH₂OH.
Expérience (1) : 0,200 mol d'acide + 0,200 mol de propan-1-ol à θ₁.
Expérience (2) : mêmes quantités à θ₂ > θ₁.
Expérience (3) : mêmes quantités à θ₂ avec quelques gouttes d'acide sulfurique concentré.
Les courbes (a), (b), (c) donnent l'avancement x(t) ; à t = 50 min : x_a = 74,1 mmol, x_b = 37,6 mmol, x_c = 18,8 mmol ; à t = 200 min : x_a = 80,6 mmol, x_b = 55,0 mmol, x_c = 38,0 mmol.

2-1. Écrire, avec les formules semi-développées, l'équation de l'estérification. Donner le nom de l'ester (E) formé. (0,75 pt)
2-2. Indiquer, en justifiant, la courbe correspondant à l'expérience (3). (0,5 pt)
2-3. Répondre par vrai ou faux, en justifiant : « La valeur de l'avancement final x_f sera la même pour les trois conditions expérimentales. » (0,75 pt)
2-4. Déterminer graphiquement t₁/₂ pour l'expérience (2). (0,75 pt)
2-5. Calculer le rendement de la réaction pour l'expérience (3). (0,5 pt)`,
        points: 7,
        solution: String.raw`**Corrigé officiel (barème).**

1-1. HSO₃⁻(aq) + HO⁻(aq) → SO₃²⁻(aq) + H₂O(l). (0,5)
1-2. À l'équivalence : C_A·V_A = C_B·V_BE, donc C_A = (0,10 × 9,6)/20,0 = **4,8 × 10⁻² mol·L⁻¹**. (0,75)
1-3. C₀ = 100 × C_A = **4,80 mol·L⁻¹**. (0,25)
1-4. C₀·M = 4,80 × 104 = 499,2 g·L⁻¹ ≈ 500 g·L⁻¹ : l'indication est **vérifiée**. (0,75)
1-5. K = K_A(HSO₃⁻/SO₃²⁻)/Kᵢ = 10⁻⁷·²/10⁻¹⁴ = **10⁶·⁸ ≈ 6,3 × 10⁶**. (0,75)
1-6. n(SO₃²⁻) = C_A·V_A = 9,6 × 10⁻⁴ mol ; V_total = 29,6 mL ; C_eq = 9,6 × 10⁻⁴/29,6 × 10⁻³ = **3,2 × 10⁻² mol·L⁻¹**. (0,75)

2-1. CH₃COOH + C₂H₅CH₂OH ⇌ CH₃COOC₃H₇ + H₂O ; ester : **éthanoate de propyle**. (0,75)
2-2. L'acide sulfurique est un catalyseur : la réaction est plus rapide, donc x atteint sa limite plus tôt. La courbe (a) monte le plus vite : **courbe (a)**. (0,5)
2-3. **Faux** : la température modifie la constante d'équilibre K, donc x_f change. Seul le catalyseur ne change pas x_f. (0,75)
2-4. Pour (b), x_f = 55,0 mmol ; x_f/2 = 27,5 mmol atteint à **t₁/₂ ≈ 50 min**. (0,75)
2-5. x_max = 0,200 mol = 200 mmol ; r = x_f/x_max = 38,0/200 = **0,19 = 19 %**. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 2 : Désintégration du cadmium 107 (2,5 points).**
Le cadmium ¹⁰⁷₄₈Cd donne, en se désintégrant, le noyau d'argent ¹⁰⁷₄₇Ag et une particule ᴬ_Z e avec émission γ.
Données : m(¹⁰⁷₄₈Cd) = 106,88045 u ; m(¹⁰⁷₄₇Ag) = 106,87947 u ; m(e) = 5,486 × 10⁻⁴ u ; t₁/₂ = 6,93 h ; 1 u = 931,49 MeV·c⁻².

1. Choisir l'affirmation juste : (0,5 pt)
A. Dans le noyau ¹⁰⁷₄₈Cd il y a 59 protons.
B. La désintégration est d'autant plus rapide que λ est plus petite.
C. Dans le diagramme (N, Z) de Segré, les isotopes sont sur une ligne perpendiculaire à l'axe des Z.
D. La cohésion du noyau est d'autant plus forte que l'énergie de liaison par nucléon est petite.

2. Écrire l'équation de désintégration du ¹⁰⁷₄₈Cd en précisant le type de désintégration. (0,5 pt)
3. Un laboratoire reçoit à t = 0 un échantillon d'activité a₀ = 1,25 × 10¹² Bq. À t₁ = 2t₁/₂ l'activité est a₁, à t₂ = 3t₁/₂ elle est a₂.
3-1. Établir que a₂ = a₁/2. (0,5 pt)
3-2. Montrer que N_d = a₀·t₁/₂/(8 ln 2). (0,5 pt)
3-3. Déterminer l'énergie libérée E entre t₁ et t₂, en MeV. (0,5 pt)`,
        points: 2.5,
        solution: String.raw`**Corrigé officiel.**

1. Réponse **C** : les isotopes ont le même Z et un N différent, donc une même verticale dans le diagramme (N, Z). (0,5)
2. ¹⁰⁷₄₈Cd → ¹⁰⁷₄₇Ag + ⁰₊₁e + ν + γ : désintégration **β⁺** (émission de positon). (0,5)
3-1. a(t) = a₀·2^(−t/t₁/₂). a₁ = a₀/4, a₂ = a₀/8 = a₁/2. (0,5)
3-2. N_d = (a₁ − a₂)/λ ; a₁ − a₂ = a₀/8 ; λ = ln2/t₁/₂ ⇒ N_d = a₀·t₁/₂/(8 ln 2). (0,5)
3-3. Δm = 106,88045 − 106,87947 − 5,486 × 10⁻⁴ = 4,314 × 10⁻⁴ u ⇒ E_par_désintégration = 4,314 × 10⁻⁴ × 931,49 ≈ **0,402 MeV**.
N_d = 1,25 × 10¹² × 24 948/(8 × 0,693) ≈ 5,63 × 10¹⁵ noyaux ⇒ E ≈ **2,3 × 10¹⁵ MeV**. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 3 : Électricité (5 points).**

**1. Charge d'un condensateur par une source de courant.**
Un générateur de courant débite I₀ = 1 μA dans un condensateur de capacité C₀ initialement déchargé. La tension u_C croît linéairement : u_C = 1 V à t = 1 s, 2 V à t = 2 s, … 10 V à t = 10 s.
1-1. Exprimer u_C(t) en fonction de I₀, C₀ et t. (0,5 pt)
1-2. Vérifier que C₀ = 1 μF. (0,5 pt)

**2. Décharge du condensateur dans un dipôle RL.**
À u_C = U₀ = 10 V, on bascule K en position (2) à t = 0. La courbe u_C(t) donne : u_C = 9,5 V à t = 0 ; 0 V à 3,55 × 10⁻⁵ s ; −6,5 V à 7,1 × 10⁻⁵ s ; 0 V à 14,2 × 10⁻⁵ s ; 6,5 V à 17,75 × 10⁻⁵ s ; 0 V à 24,85 × 10⁻⁵ s.
2-1. Établir l'équation différentielle vérifiée par u_C(t). (0,5 pt)
2-2. Déterminer la pseudopériode des oscillations. (0,5 pt)
2-3. Donner le signe de l'intensité i entre t_A et t_B. (0,5 pt)
2-4. Montrer que dE_T/dt = −r·i². (0,5 pt)
2-5. Calculer |E_th|, l'énergie dissipée par effet Joule entre t = 0 et t = t_A. (0,5 pt)

**3. Sélection et démodulation d'une onde modulée en amplitude.**
On utilise une diode idéale, une bobine L = 2 mH et le condensateur C₀. La porteuse a pour fréquence f_p = 162 kHz (on prend π² = 10).
3-1. Quel est le rôle de l'étage 2 ? (0,25 pt)
3-2. Trouver la valeur C₁ de la capacité pour capter f_p = 162 kHz. (0,75 pt)
3-3. Le signal modulant a f_s = 5 kHz. Si R = R₀ = 1,5 kΩ, la démodulation est-elle de bonne qualité ? Justifier. (0,5 pt)`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

1-1. I₀ = C₀·du_C/dt ⇒ **u_C(t) = (I₀/C₀)·t**. (0,5)
1-2. La pente vaut 1 V·s⁻¹ : C₀ = I₀/pente = 10⁻⁶/1 = **1 μF**. (0,5)

2-1. Loi des mailles : u_C + L·di/dt + r·i = 0 avec i = C·du_C/dt ⇒ **LC·d²u_C/dt² + rC·du_C/dt + u_C = 0**. (0,5)
2-2. Deux passages consécutifs par zéro dans le même sens : T ≈ 35,5 − 7,1 = 28,4 × 10⁻⁵ s ⇒ **T ≈ 2,8 × 10⁻⁴ s**. (0,5)
2-3. u_C diminue : i = C·du_C/dt < 0 ⇒ **i < 0**. (0,5)
2-4. E_T = ½C·u_C² + ½L·i² ; dE_T/dt = u_C·i + L·i·di/dt = i(u_C + L·di/dt) = −r·i². (0,5)
2-5. À t_A, u_C ≈ 0 : |E_th| = ½C(U₀² − 0) = ½ × 10⁻⁶ × 100 ≈ **5 × 10⁻⁵ J**. (0,5)

3-1. L'étage 2 est le **détecteur d'enveloppe** (diode + RC) : il extrait le signal modulant. (0,25)
3-2. f_p = 1/(2π√(LC₁)) ⇒ C₁ = 1/(L(2πf_p)²). Avec π² = 10 : (2πf_p)² = 40 × (162 × 10³)² ≈ 1,05 × 10¹² ; C₁ ≈ 1/(2 × 10⁻³ × 1,05 × 10¹²) ≈ **4,8 × 10⁻¹⁰ F ≈ 480 pF**. (0,75)
3-3. T_p = 1/f_p ≈ 6,2 μs ; RC₀ = 1,5 × 10³ × 4,8 × 10⁻¹⁰ ≈ 0,72 μs. RC₀ < T_p : le condensateur se décharge trop vite, la détection n'est pas bonne ⇒ **non**. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 4 : Mécanique (5,5 points).**

**Partie 1 : Mouvement d'un satellite artificiel.**
Un satellite (S) de masse m_s décrit une orbite circulaire de période T autour de la Terre (centre O, rayon R_T, masse m_T), à l'altitude h. On se place dans le référentiel géocentrique galiléen.
Données : G = 6,67 × 10⁻¹¹ kg⁻¹·m³·s⁻² ; R_T = 6 380 km ; T = 1 h 52 min ; h = 1 336 km.

1. Écrire l'expression vectorielle de la force gravitationnelle exercée par la Terre sur (S) dans la base (u, n). (0,5 pt)
2. En appliquant la deuxième loi de Newton :
2-1. Montrer que le mouvement circulaire est uniforme. (0,5 pt)
2-2. Déterminer v_S en fonction de G, m_T, R_T et h. (0,75 pt)
2-3. Déduire T²/(R_T + h)³ = k, puis calculer m_T. (0,75 pt + 0,5 pt)

**Partie 2 : Mouvement d'un oscillateur.**
Un solide de masse m = 250 g est lié à un ressort horizontal de raideur K, sans frottement. On l'écarte de X_m et on le lâche à t = 0. La courbe v_x(t) donne : v_x = 0 à t = 0 ; −12,5 × 10⁻² m·s⁻¹ à t = 0,25 s ; 0 à t = 0,5 s ; +12,5 × 10⁻² m·s⁻¹ à t = 0,75 s ; 0 à t = 1 s.
1. Établir l'équation différentielle vérifiée par x(t). (0,5 pt)
2. Déterminer T₀, X_m et φ. (0,75 pt)
3. Déduire K (on prend π² = 10). (0,5 pt)
4. Déterminer la variation de l'énergie potentielle élastique entre t = 1 s et t = 2,5 s. (0,75 pt)`,
        points: 5.5,
        solution: String.raw`**Corrigé officiel.**

1. **F = −G·m_T·m_s/(R_T + h)² · u** (u dirigée de la Terre vers le satellite). (0,5)
2-1. La force est centrale : l'accélération est radiale, donc la vitesse (tangente) garde une norme constante ⇒ mouvement circulaire **uniforme**. (0,5)
2-2. G·m_T/(R_T + h)² = v²/(R_T + h) ⇒ **v_S = √(G·m_T/(R_T + h))**. (0,75)
2-3. T = 2π(R_T + h)/v ⇒ T²/(R_T + h)³ = **4π²/(G·m_T)** = k. (0,75)
m_T = 4π²(R_T + h)³/(G·T²) ; R_T + h = 7,716 × 10⁶ m ; T = 6 720 s ⇒ **m_T ≈ 6,0 × 10²⁴ kg**. (0,5)

Partie 2
1. −K·x = m·d²x/dt² ⇒ **d²x/dt² + (K/m)x = 0**. (0,5)
2. T₀ = 1,0 s ; v_max = X_m·2π/T₀ ⇒ X_m = 0,125/(2π) ≈ **2,0 × 10⁻² m** ; à t = 0, v = 0 et x = +X_m ⇒ **φ = 0**. (0,75)
3. K = m(2π/T₀)² = 0,250 × 4π² ≈ **10 N·m⁻¹**. (0,5)
4. x(1) = X_m et x(2,5) = X_m·cos(5π) = −X_m ⇒ ΔE_pe = ½K(X_m² − X_m²) = **0**. (0,75)`,
      },
    ],
  },
  {
    id: "math-national-2025",
    subject: "math",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm", "eco"],
    title: {
      fr: "Mathématiques · Examen national 2025 (session normale)",
      ar: "الرياضيات · الامتحان الوطني 2025 (الدورة العادية)",
      dar: "Maths · National 2025",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 : Géométrie dans l'espace (3 points).**
Dans l'espace muni d'un repère orthonormé direct (O; i, j, k), on considère A(0, 0, 2), B(2, 0, 0) et la sphère (S) de centre O et de rayon R = 2.
1) a) Déterminer l'équation cartésienne de (S). b) Vérifier que A et B appartiennent à (S).
2) Soit I le milieu de [AB]. a) Déterminer l'intersection du plan (OAB) avec (S). b) Vérifier que OI·AB = 0, puis montrer que d(O, (AB)) = √2.
3) Soit M(0, m, 0), m ∈ ℝ. a) Vérifier que AB ∧ AM = 2m i + 4 j + 2m k. b) Déduire que mx + 2y + mz − 2m = 0 est une équation de (ABM). c) Montrer que d(O, (ABM)) = 2|m|/√(4 + 2m²).
4) Le plan (ABM) coupe (S) suivant un cercle (Γ_m) de rayon r. Montrer que r = √(2 + 4/(2 + m²)), puis que √2 < r ≤ 2.`,
        points: 3,
        solution: String.raw`**Corrigé.**

1) a) (S) : x² + y² + z² = 4, soit x² + y² + z² − 4 = 0.
b) A : 0 + 0 + 4 − 4 = 0 ✔ ; B : 4 + 0 + 0 − 4 = 0 ✔.
2) a) A et B sont sur (S) et O est le centre : l'intersection est le cercle de centre O, de rayon 2, passant par A et B.
b) I(1, 0, 1) ; OI = (1, 0, 1) ; AB = (2, 0, −2) ; OI·AB = 2 − 2 = 0. Donc d(O, (AB)) = OI = √2.
3) a) AM = (0, m, −2) ; AB ∧ AM = (2m, 4, 2m).
b) n = ½(AB ∧ AM) = (m, 2, m) est normal à (ABM). L'équation est mx + 2y + mz + c = 0 ; A(0, 0, 2) donne 2m + c = 0, donc c = −2m.
c) d(O, (ABM)) = |−2m|/√(m² + 4 + m²) = 2|m|/√(4 + 2m²).
4) r² = R² − d² = 4 − 4m²/(4 + 2m²) = (16 + 8m² − 4m²)/(4 + 2m²) = (16 + 4m²)/(4 + 2m²) = 2 + 4/(2 + m²). Donc r = √(2 + 4/(2 + m²)). Comme 4/(2 + m²) ∈ ]0, 2], on a 2 < r² ≤ 4, donc √2 < r ≤ 2.`,
      },
      {
        prompt: String.raw`**Exercice 2 : Nombres complexes (3,5 points).**
Dans le plan complexe muni d'un repère orthonormé direct (O; u, v), on considère A, B, C, D et Ω d'affixes a = 1 + 2i, b = ā, c = 3(3 + i)/2, d = 3(1 + i)/2, ω = 5/2.
1) a) Vérifier que a + b = 2 et déduire que l'affixe de P, milieu de [AB], est p = 1. b) Montrer que a et b sont solutions de z² − 2z + 5 = 0.
2) a) Vérifier que |ω − a| = |ω − b| = |ω − c|. b) Déduire que Ω est le centre du cercle circonscrit au triangle ABC.
3) a) Vérifier que (d − c)/(a − b) = (3/4)i. b) Montrer que d − b = (c − a)e^{iπ/2}, puis déduire que (DB) ⊥ (AC).
4) Soit h l'homothétie de centre C et de rapport 2/3, qui transforme M(z) en M′(z′). On pose h(P) = G.
a) Vérifier que z′ = (2/3)z + 3/2 + (1/2)i. b) Montrer que g = 13/6 + (1/2)i.
5) Montrer que Ω, G et D sont alignés.`,
        points: 3.5,
        solution: String.raw`**Corrigé.**

1) a) a + b = (1 + 2i) + (1 − 2i) = 2 ; p = (a + b)/2 = 1.
b) z² − 2z + 5 = 0 : Δ = 4 − 20 = −16 = (4i)² ; z = (2 ± 4i)/2 = 1 ± 2i = a, b.
2) a) |ω − a| = |5/2 − 1 − 2i| = |3/2 − 2i| = √(9/4 + 4) = 5/2. De même |ω − b| = 5/2 ; c = 9/2 + (3/2)i ; ω − c = −2 − (3/2)i ; |ω − c| = √(4 + 9/4) = 5/2.
b) Ω est équidistant de A, B, C : c'est le centre du cercle circonscrit.
3) a) d − c = −3 + 0i ; a − b = 4i ; (d − c)/(a − b) = −3/(4i) = (3/4)i.
b) d − b = 1/2 + 7/2 i ; c − a = 7/2 − 1/2 i ; (c − a)e^{iπ/2} = i(7/2 − 1/2 i) = 1/2 + 7/2 i. Or i(c − a) = i(3,5 − 0,5i) = 0,5 + 3,5i = d − b. Donc d − b = (c − a)e^{iπ/2} : le quotient est imaginaire pur, d'où (DB) ⊥ (AC).
4) a) z′ − c = (2/3)(z − c) ⇒ z′ = (2/3)z + (1/3)c = (2/3)z + 3/2 + (1/2)i.
b) g = (2/3)(1) + 3/2 + (1/2)i = 13/6 + (1/2)i.
5) Ω(5/2, 0), G(13/6, 1/2), D(3/2, 3/2). (G − Ω) = (−1/3, 1/2) ; (D − Ω) = (−1, 3/2) = 3(G − Ω). Les vecteurs sont colinéaires : Ω, G, D alignés.`,
      },
      {
        prompt: String.raw`**Exercice 3 : Probabilités (2,5 points).**
Une urne contient six boules indiscernables au toucher : quatre blanches numérotées 0 ; 1 ; 1 ; 1 et deux noires numérotées 0 ; 1. On tire au hasard et simultanément deux boules.
A : « les deux boules tirées portent le numéro 1 ».
B : « les deux boules tirées sont de même couleur ».
1) Montrer que p(A) = 2/5. 2) Montrer que p(B) = 7/15. 3) A et B sont-ils indépendants ? Justifier.
4) On répète l'expérience trois fois. Soit X le nombre de réalisations de A.
a) Recopier et compléter la loi de X (p(X = 0) = 27/125). b) Calculer E(X).`,
        points: 2.5,
        solution: String.raw`**Corrigé.**

Nombre de tirages : C(6,2) = 15.
1) Boules numéro 1 : 4 (trois blanches + une noire) ⇒ p(A) = C(4,2)/15 = 6/15 = 2/5.
2) Même couleur : C(4,2) + C(2,2) = 6 + 1 = 7 ⇒ p(B) = 7/15.
3) A ∩ B : deux boules blanches numéro 1 ⇒ C(3,2) = 3 ⇒ p(A ∩ B) = 3/15 = 1/5. p(A)p(B) = (2/5)(7/15) = 14/75 ≠ 1/5. **Non indépendants.**
4) a) X ~ B(3, 2/5) : p(0) = 27/125 ; p(1) = 54/125 ; p(2) = 36/125 ; p(3) = 8/125.
b) E(X) = 3 × 2/5 = **6/5 = 1,2**.`,
      },
      {
        prompt: String.raw`**Problème (11 points).** Soit h(x) = 2 ln x − (ln x)² sur ]0, +∞[ et g(x) = x².
**Partie I.** 1) a) Justifier graphiquement que g(x) − h(x) > 0 sur ]0, +∞[. b) Déduire que (2 ln x − (ln x)²)/x² < 1.
2) a) Calculer ∫₁^{e²} (ln x)² dx à l'aide d'une intégration par parties ; on admet que cette intégrale vaut 2e² − 2. b) En déduire l'aire de la partie limitée par (C_h), l'axe des abscisses et x = 1, x = e².
**Partie II.** f(x) = x − (ln x)²/x sur ]0, +∞[.
1) a) Vérifier que lim_{x→0⁺} f(x) = −∞ et interpréter. b) Montrer que lim_{x→+∞} (ln x)²/x = 0 (poser t = √x), puis calculer lim_{x→+∞} f(x). c) Déduire que y = x est asymptote oblique en +∞.
2) a) Montrer que f′(x) = 1 − (2 ln x − (ln x)²)/x². b) Montrer que f est strictement croissante sur ]0, +∞[.
3) a) Montrer que f(x) = 0 admet une unique solution α dans ]0, +∞[. b) Vérifier que e⁻¹ < α < 1.
4) Soit φ la restriction de f à ]0, 1]. a) Montrer que φ admet une réciproque φ⁻¹ définie sur un intervalle J à déterminer. b) Montrer que φ⁻¹ est dérivable en 0 et que (φ⁻¹)′(0) = α/(2 + 2α).
**Partie III.** u₀ = e et u_{n+1} = f(u_n).
1) Montrer par récurrence que 1 < u_n ≤ e pour tout n. 2) a) Montrer que (u_n) est décroissante. b) En déduire qu'elle converge et déterminer sa limite.`,
        points: 11,
        solution: String.raw`**Corrigé (éléments clés).**

Partie I
1) a) La courbe de g est au-dessus de celle de h sur ]0, +∞[, donc g(x) − h(x) > 0.
b) En divisant par x² > 0 : (2 ln x − (ln x)²)/x² < 1.
2) a) Intégration par parties avec u = (ln x)², dv = dx : ∫(ln x)² dx = x(ln x)² − 2x ln x + 2x. Entre 1 et e² : (e²·4 − 4e² + 2e²) − (0 − 0 + 2) = 2e² − 2.
b) L'aire vaut ∫₁^{e²} h(x) dx = [x(ln x)² − 2x ln x + 2x]₁^{e²} = 2e² − 2 (en unités d'aire).

Partie II
1) a) (ln x)²/x → +∞ quand x → 0⁺, donc f(x) → −∞ : asymptote verticale x = 0.
b) Avec t = √x, (ln x)²/x = 4(ln t)²/t² → 0. Donc f(x) − x → 0.
c) f(x) − x → 0 : la droite y = x est asymptote oblique en +∞.
2) a) f′(x) = 1 − [2(ln x)/x · x − (ln x)²]/x² = 1 − (2 ln x − (ln x)²)/x².
b) D'après I-1-b, le crochet est < 1, donc f′(x) > 0 : f strictement croissante.
3) a) f est continue strictement croissante de ]0, +∞[ vers ℝ ; f(x) = 0 a une unique solution α.
b) f(e⁻¹) = e⁻¹ − 1/e < 0 et f(1) = 1 > 0. f est continue strictement croissante : d'après le TVI, e⁻¹ < α < 1.
4) a) φ est continue strictement croissante de ]0, 1] vers ]−∞, 1] ; φ⁻¹ est définie sur J = ]−∞, 1].
b) φ(α) = 0 et φ′(α) = 1 + ... ⇒ (φ⁻¹)′(0) = 1/φ′(α) = α/(2 + 2α).

Partie III
1) Initialisation : 1 < e ≤ e. Hérédité : f croissante et f(]1, e]) ⊂ ]1, e].
2) a) u_{n+1} = f(u_n) ≤ f(e) = e − 1/e < e = u₀, puis décroissance par récurrence.
b) Décroissante et minorée par 1 : elle converge. La limite ℓ vérifie f(ℓ) = ℓ, donc (ln ℓ)²/ℓ = 0 ⇒ ℓ = 1.`,
      },
    ],
  },
  {
    id: "svt-national-2024",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "SVT · Examen national 2024 (session normale)",
      ar: "علوم الحياة والأرض · الامتحان الوطني 2024 (الدورة العادية)",
      dar: "SVT · National 2024",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Première partie : Restitution des connaissances (5 points).**

**I.** Recopier le numéro de chaque définition et donner le terme correspondant. (1 pt)
1. Décomposition biologique des déchets organiques en aérobiose pour produire des fertilisants du sol.
2. Technique qui consiste à séparer les ordures ménagères selon leur nature dans le but de les valoriser.
3. Décomposition biologique des déchets organiques en anaérobiose pour produire du biogaz.
4. Phénomène naturel qui résulte de la rétention d'une partie des rayons infrarouges par certains gaz de l'atmosphère.

**II.** Pour chaque proposition (1 à 4), recopier le couple (numéro, lettre) de la suggestion correcte. (2 pts)
1. La dégradation du glucose dans le hyaloplasme libère du CO₂ lors de la transformation : a. du pyruvate en éthanol ; b. de l'éthanol en pyruvate ; c. du pyruvate en acide lactique ; d. de l'acide lactique en pyruvate.
2. La glycolyse produit à partir d'une molécule de glucose : a. 2 pyruvates, 2 ATP et 2 NADH,H⁺ ; b. 2 pyruvates, 2 ATP et 2 NAD⁺ ; c. 2 pyruvates, 6 ATP et 2 NADH,H⁺ ; d. 2 pyruvates, 6 ATP et 2 NAD⁺.
3. Les réactions de fermentation dans le sarcoplasme sont des réactions : a. aérobies produisant lactate et CO₂ ; b. anaérobies produisant éthanol et CO₂ ; c. anaérobies produisant lactate et ATP ; d. aérobies produisant éthanol et ATP.
4. Lors de la contraction musculaire, on a un raccourcissement : a. de la bande claire et de la zone H ; b. de la bande sombre et de la bande claire ; c. des bandes sombre et claire et de la zone H ; d. de la bande sombre et de la zone H.

**III.** Répondre par « Vrai » ou « Faux ». (1 pt)
a. À la fin d'une méiose, on obtient 4 cellules filles génétiquement identiques à la cellule mère.
b. La réplication de l'ADN se déroule lors de la phase S de l'interphase.
c. La division équationnelle est précédée par une réplication de l'ADN.
d. L'ARN polymérase est une enzyme qui intervient dans la traduction de l'ARNm.

**IV.** Associer chaque élément de A à la lettre correspondante de B. (1 pt)
A : 1. ADN polymérase ; 2. Centromère ; 3. Nucléosome ; 4. Ribosome.
B : a. Complexe histones–ADN ; b. Complexe participant à la synthèse des protéines ; c. Complexe protéique assurant la synthèse de l'ARNm ; d. Structure reliant les deux chromatides ; e. Enzyme de la réplication de l'ADN.`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

I. 1. Compostage. 2. Tri sélectif. 3. Méthanisation. 4. Effet de serre.
II. 1-a ; 2-a ; 3-c ; 4-a.
III. a. Faux (4 cellules haploïdes différentes) ; b. Vrai ; c. Faux (précédée d'aucune réplication) ; d. Faux (transcription).
IV. 1-e ; 2-d ; 3-a ; 4-b.`,
      },
      {
        prompt: String.raw`**Exercice 1 (5 points) : Obésité et métabolisme énergétique.**
Des souris WT saines et des souris Cox6A (maladie mitochondriale) reçoivent un régime riche en graisses (HFD) dès 6 semaines.
**Document 1** (poids corporel, g) : à 6 semaines WT 25,5 / Cox6A 20,8 ; à 10 semaines 32,5 / 22,6 ; à 16 semaines 44,5 / 24,7.
**Document 2** (activité enzymatique des complexes respiratoires, UA) : CI 0,3 / 0,3 ; CII 0,93 / 0,95 ; CIII 0,42 / 0,43 ; CIV 4,02 / 0,5.
**Document 3** : température corporelle après 8 semaines de HFD : WT 37 °C, Cox6A 38 °C ; quantité de protéine UCP (UA) : WT 2,0, Cox6A 6,1. L'UCP est un canal de la membrane interne mitochondriale qui augmente la perméabilité aux protons H⁺.
**Document 4** : schéma de la chaîne respiratoire et du rôle de l'UCP ; le trajet des H⁺ accompagné de la synthèse d'ATP, ou accompagné de la libération de chaleur.

1. À partir des documents 1 et 2, comparer les résultats des deux souches puis proposer une hypothèse expliquant la protection contre l'obésité chez Cox6A. (1,5 pt)
2. En exploitant le document 3, dégager les différences entre les deux souches puis déduire l'effet de l'UCP sur la chaleur libérée. (1 pt)
3. En exploitant le document 4 et les données précédentes, expliquer la relation entre l'activité de l'UCP, la chaîne respiratoire et la protection contre l'obésité chez Cox6A. Vérifier l'hypothèse. (2 pts)
4. Proposer une solution contre l'obésité autre que le sport et le régime. (0,5 pt)`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

1. Les souris WT grossissent fortement (25,5 → 44,5 g) alors que les Cox6A restent stables (20,8 → 24,7 g). L'activité des complexes CI, CII et CIII est identique, mais celle de CIV est fortement réduite chez Cox6A (0,5 contre 4,02). **Hypothèse** : la baisse d'activité de CIV protégerait de l'obésité en augmentant la dépense énergétique.
2. Chez Cox6A, la température corporelle est plus élevée (38 vs 37 °C) et la quantité d'UCP est plus grande (6,1 vs 2,0 UA). L'UCP augmente la libération de chaleur : la chaleur produite est plus importante.
3. La baisse d'activité de CIV réduit le gradient de H⁺ utilisé par l'ATP synthase. L'UCP, plus abondante, laisse rentrer les H⁺ sans synthèse d'ATP : l'énergie est dissipée sous forme de chaleur. La dépense énergétique augmente, les lipides sont moins stockés : protection contre l'obésité. **Hypothèse vérifiée.**
4. Activer pharmacologiquement l'UCP ou augmenter la thermogenèse (exposition au froid modéré).`,
      },
      {
        prompt: String.raw`**Exercice 2 (6 points) : Expression génétique et transmission de caractères.**

**I. Amélogénèse imparfaite.**
L'amélogénine, sécrétée par les améloblastes, assure la minéralisation de l'émail. Une mutation du gène AMELX provoque une amélogénèse imparfaite.
**Document 2** (fragment du brin non transcrit) :
Allèle normal : … AAT CAT CCC CGT GCT …
Allèle muté : … AAT CAT CTC CGT GCT …
**Document 3** : code génétique (à utiliser).

1. En se basant sur le document 1, montrer la relation protéine–caractère. (1 pt)
2. En se basant sur les documents 2 et 3, déterminer la séquence de l'ARNm et celle des acides aminés pour chaque allèle, puis expliquer l'origine génétique de la maladie. (2 pts)

**II. Drosophile.**
**Premier croisement** : femelles de race pure corps gris, ailes à nervures transversales × mâles de race pure corps jaune, ailes sans nervures. F1 : corps gris, ailes à nervures transversales.
**Deuxième croisement** : femelles de race pure corps jaune, ailes sans nervures × mâles de race pure corps gris, ailes à nervures transversales. F1 : femelles corps gris/nervures transversales, mâles corps jaune/sans nervures.
3. Déterminer, en justifiant, le mode de transmission des deux caractères. (1,5 pt)
4. La distance entre les deux gènes est 13,4 cM. Donner les résultats attendus du croisement des individus F1 issus du premier croisement, à l'aide d'un échiquier. (1,5 pt)
(Utiliser G/g pour la couleur et N/n pour les nervures.)`,
        points: 6,
        solution: String.raw`**Corrigé officiel.**

1. L'amélogénine normale permet la fixation du calcium et du phosphore et une minéralisation correcte de l'émail. L'amélogénine anormale donne une minéralisation faible et un émail anormal : la protéine détermine le caractère.
2. Brin non transcrit → ARNm complémentaire (T→A, A→U, C→G, G→C).
Normal : ARNm … UUA GUA GGG GCA CGA … → Leu–Val–Gly–Ala–Arg.
Muté : ARNm … UUA GUA GAG GCA CGA … → Leu–Val–**Glu**–Ala–Arg.
La substitution C→T dans l'ADN change le codon CCC en CTC, donc l'ARNm GGG en GAG : l'acide aminé Gly est remplacé par Glu. La protéine est anormale : c'est une **mutation de substitution** (faux-sens).
3. Premier croisement : F1 uniforme → caractères dominants (gris G, nervures N). Deuxième croisement : les mâles F1 ressemblent à la mère, les femelles au père → transmission **liée au sexe** (gènes portés par X). Les deux gènes sont sur X : hérédité liée au sexe, avec crossing-over.
4. F1 : femelles G N / g n (trans) × mâles G N / Y. Distance 13,4 cM → 6,7 % de chaque recombinant.
Gamètes femelles : GN 46,6 % ; gn 46,6 % ; Gn 6,7 % ; gN 6,7 %. Gamètes mâles : GN 50 %, Y 50 %.
Résultats : femelles GN 50 %, femelles Gn 3,35 %, femelles gN 3,35 %, femelles gn 46,6 % ; mâles GN 46,6 %, Gn 6,7 %, gN 6,7 %, gn 46,6 % (proportions à ajuster sur 100 %).`,
      },
      {
        prompt: String.raw`**Exercice 3 (4 points) : Océans, CO₂ et réchauffement climatique.**
Le 6ᵉ rapport du GIEC indique une hausse de 1,1 °C depuis 1900. Les océans stockent 34 % du CO₂ libéré.
**Document 1** (Gt/an) : 1995 émissions 25, absorption 15,5 ; 2000 : 31 / 16,5 ; 2005 : 36 / 17,5 ; 2010 : 41 / 18,5 ; 2015 : 44,5 / 19,5.
**Document 2** : réservoirs de carbone (Gt) : lithosphère 50 000 000 ; hydrosphère 39 000 ; atmosphère 760 ; biosphère 610.
**Document 3** : variation de la température de l'eau océanique : 1995 0,21 °C ; 2000 0,35 ; 2005 0,47 ; 2010 0,41 ; 2015 0,81. CO₂ dissous (mol/L) selon la température : 0 °C 1,2 ; 10 °C 0,8 ; 20 °C 0,5 ; 30 °C 0,2 ; 40 °C 0.
**Document 4** : variation de température en 2100 : scénario 1 (mesures fortes) 1,5 °C ; scénario 2 (mesures moyennes) 2,5 °C ; scénario 3 (sans mesures) 4,4 °C. Le captage et stockage du CO₂ peut atteindre 2 000 Gt dans les sédiments profonds.

1. Calculer la différence émissions − absorption en 1995 et en 2015, puis formuler un problème scientifique. (0,75 pt)
2. En exploitant le document 2, déduire le lieu final de stockage du CO₂. (1 pt)
3. En exploitant le document 3 et les données précédentes, expliquer la variation de cette différence entre 1995 et 2015. (1 pt)
4. En utilisant le document 4, calculer la différence de variation de température de chaque scénario entre 2000 et 2100, puis justifier le recours au captage et stockage artificiel du CO₂. (1,25 pt)`,
        points: 4,
        solution: String.raw`**Corrigé officiel.**

1. 1995 : 25 − 15,5 = 9,5 Gt ; 2015 : 44,5 − 19,5 = 25 Gt. Problème : pourquoi la quantité de CO₂ non absorbée par les océans augmente-t-elle entre 1995 et 2015 ?
2. Le CO₂ dissous est transformé en matière organique et en calcaire, puis déposé dans les sédiments. La lithosphère est le réservoir le plus important (50 000 000 Gt) : le stockage final se fait dans les **sédiments**.
3. La température de l'eau augmente (0,21 → 0,81 °C). Or la solubilité du CO₂ diminue quand la température augmente (1,2 → 0 mol/L de 0 à 40 °C). Les océans absorbent donc moins de CO₂, alors que les émissions augmentent : la différence émissions − absorption croît.
4. Scénario 1 : 1,5 °C ; scénario 2 : 2,5 °C ; scénario 3 : 4,4 °C. Le scénario 3 a le plus grand impact. Le captage et le stockage de 2 000 Gt réduiraient les rejets et permettraient de se rapprocher du scénario 1 : cette technique est donc justifiée.`,
      },
    ],
  },
  {
    id: "fr-regional-2023",
    subject: "fr",
    levels: ["1bac", "2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Français · Examen régional (structure officielle)",
      ar: "الفرنسية · الامتحان الجهوي (البنية الرسمية)",
      dar: "Français · Régional",
    },
    durationMin: 120,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Compréhension (8 pts).**
Texte : « Eugène de Rastignac monta lentement l'escalier de la pension Vauquer. La salle à manger sentait le renfermé ; les meubles éculés, la nappe grasse, tout y disait la misère. Autour de la table, les pensionnaires se taisaient. Le père Goriot, lui, regardait la porte, comme s'il attendait une visite qui ne venait jamais. Ses yeux éteints, ses joues creuses et sa mise négligée faisaient de lui un vieillard abandonné. »
1. Identifier le type du texte et justifier la réponse. (2 pts)
2. Relever deux indices de la misère de la pension. (2 pts)
3. Quelle est la fonction de la description dans cet extrait ? (2 pts)
4. Relever une figure de style et expliquer son effet. (2 pts)`,
        points: 8,
        solution: String.raw`**Corrigé (barème).**

1. Texte **narratif et descriptif** : verbes au passé simple (« monta »), présent de description, personnages et lieu réels.
2. « meubles éculés », « nappe grasse », « sentait le renfermé », « misère ».
3. La description **réaliste** peint le cadre social et prépare le portrait du père Goriot : elle montre la déchéance et la solitude.
4. Exemple : « les meubles éculés » (adjectif péjoratif) ou « ses yeux éteints » (métaphore) : l'effet est de rendre la misère visible et pathétique.`,
      },
      {
        prompt: String.raw`**Langue (6 pts).**
1. Donner la nature et la fonction de « qui » dans : « une visite qui ne venait jamais ». (2 pts)
2. Transformer au discours indirect : « Il dit : “Je pars demain.” » (2 pts)
3. Compléter avec le mode qui convient : « Bien qu'il ___ (être) fatigué, il travaille. » (2 pts)`,
        points: 6,
        solution: String.raw`**Corrigé.**

1. « qui » : pronom relatif, sujet du verbe « venait ».
2. Il dit qu'il partirait le lendemain.
3. « Bien qu'il **soit** fatigué » : subjonctif après « bien que ».`,
      },
      {
        prompt: String.raw`**Production écrite (6 pts).** « La description d'un lieu suffit-elle à faire comprendre la misère d'un personnage ? » Rédigez un paragraphe argumenté d'environ 12 lignes, en vous appuyant sur Le Père Goriot.`,
        points: 6,
        solution: String.raw`**Corrigé (barème).** Thèse 1 pt · deux arguments illustrés 3 pts · exemple du roman 1 pt · langue 1 pt.
Attendu : la description réaliste rend la misère visible (meubles, odeurs, vêtements), mais elle doit être liée au personnage (regard, silence, attente) pour produire l'émotion.`,
      },
    ],
  },
];
