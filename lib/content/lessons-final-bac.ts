import type { Lesson } from "../types";

export const LESSONS_FINAL_BAC: Lesson[] = [
  {
    slug: "philo-morale-2bac",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "الأخلاق", ar: "الأخلاق", dar: "الأخلاق" },
    summary: { fr: "الواجب، السعادة والفضيلة.", ar: "الواجب، السعادة والفضيلة.", dar: "الواجب، السعادة والفضيلة." },
    minutes: 6,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`الواجب، السعادة والفضيلة.`, ar: String.raw`- الواجب الأخلاقي : كانت: الواجب هو الفعل المُنجز **احترامًا للقانون الأخلاقي**، بمعزل عن الميول.
- السعادة والفضيلة : بالنسبة إلى أرسطو، السعادة (eudaimonia) هي نشاط النفس وفق الفضيلة.
- النفعية : بنتام/ميل: الفعل صالح إذا عظّم **سعادة أكبر عدد**.` },
    chunks: [
      {
        title: "الواجب الأخلاقي",
        body: String.raw`كانت: الواجب هو الفعل المُنجز **احترامًا للقانون الأخلاقي**، بمعزل عن الميول.

الإمبراطيف القاطع: «تصرف وفق مبدأ يمكن أن يصبح قانونًا كونيًا.»

> الفعل الصالح بدافع الواجب يفوق قيمة الفعل الصالح بدافع الميل.`,
        checkpoint: {
          q: "الإمبراطيف القاطع هو:",
          options: ["شرطي", "كوني ولا شرطي", "شخصي", "نسبي"],
          answer: 1,
          explain: "يُفرض على كل كائن عاقل، دون شرط.",
        },
      },
      {
        title: "السعادة والفضيلة",
        body: String.raw`بالنسبة إلى أرسطو، السعادة (eudaimonia) هي نشاط النفس وفق الفضيلة.

الفضيلة **وسط عادل** بين إفراطين (الشجاعة بين التهور والجبن).

> السعادة ليست لذة، بل إنجاز الذات.`,
        checkpoint: {
          q: "الفضيلة الأرسطية هي:",
          options: ["إفراط", "وسط عادل", "شور", "عادة سيئة"],
          answer: 1,
          explain: "وسط عادل بين رذيلتين.",
        },
      },
      {
        title: "النفعية",
        body: String.raw`بنتام/ميل: الفعل صالح إذا عظّم **سعادة أكبر عدد**.

انتقادات: قد تبرر الظلم بحق少数؛ صعوبة قياس السعادة.

> النفعية تحكم على العواقب، لا على النوايا.`,
        checkpoint: {
          q: "النفعية تُقيّم:",
          options: ["النية", "العواقب", "الواجب", "الفضيلة"],
          answer: 1,
          explain: "تعظيم السعادة الجماعية.",
        },
      },
    ],
    extra: [
      {
        q: "يميز كانت بين:",
        options: ["السعادة والواجب", "العلم والفن", "الجسد والنفس", "الطبيعة والثقافة"],
        answer: 0,
        explain: "الواجب مقابل الميل/السعادة.",
      },
      {
        q: "eudaimonia هي:",
        options: ["اللذة", "إنجاز الذات", "الثروة", "السلطة"],
        answer: 1,
        explain: "إنجاز وفق الفضيلة.",
      },
    ],
    videos: [
      { title: { fr: "الواجب الأخلاقي", ar: "الواجب الأخلاقي", dar: "الواجب الأخلاقي" }, url: "https://www.youtube.com/results?search_query=devoir+moral+kant+bac+philo" },
      { title: { fr: "الفضيلة والسعادة", ar: "الفضيلة والسعادة", dar: "الفضيلة والسعادة" }, url: "https://www.youtube.com/results?search_query=vertu+bonheur+aristote+bac" },
      { title: { fr: "النفعية", ar: "النفعية", dar: "النفعية" }, url: "https://www.youtube.com/results?search_query=utilitarisme+bac+philo" },
    ],
  },
  {
    slug: "histgeo-decolonisation-2bac",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "La décolonisation", ar: "إنهاء الاستعمار", dar: "La décolonisation" },
    summary: { fr: "Indépendances, guerres de libération et Tiers-Monde.", ar: "الاستقلال، حروب التحرير والعالم الثالث.", dar: "Indépendances, guerres de libération et Tiers-Monde." },
    minutes: 6,
    module: "Histoire (التاريخ)",
    fiche: { fr: String.raw`Indépendances, guerres de libération et Tiers-Monde.`, ar: String.raw`- Les chemins de l'indépendance : Après 1945, les empires coloniaux s'effondrent.
- Le Tiers-Monde : Le **Tiers-Monde** = pays nouvellement indépendants, non alignés, en…
- Néocolonialisme : Le **néocolonialisme**: domination économique et culturelle sans occupation…` },
    chunks: [
      {
        title: "Les chemins de l'indépendance",
        body: String.raw`Après 1945, les empires coloniaux s'effondrent.

Deux voies: négociation pacifique (Inde 1947, Maroc 1956) ou guerre de libération (Algérie 1954-1962, Vietnam).

> La décolonisation redessine la carte du monde et crée le Tiers-Monde.`,
        checkpoint: {
          q: "L'Algérie a obtenu l'indépendance en:",
          options: ["1954", "1956", "1962", "1947"],
          answer: 2,
          explain: "1962 (accords d'Évian).",
        },
      },
      {
        title: "Le Tiers-Monde",
        body: String.raw`Le **Tiers-Monde** = pays nouvellement indépendants, non alignés, en développement.

Bandung (1955): conférence des pays afro-asiatiques.

Défis: pauvreté, analphabétisme, dépendance économique (néocolonialisme).`,
        checkpoint: {
          q: "La conférence de Bandung a eu lieu en:",
          options: ["1945", "1955", "1965", "1975"],
          answer: 1,
          explain: "1955.",
        },
      },
      {
        title: "Néocolonialisme",
        body: String.raw`Le **néocolonialisme**: domination économique et culturelle sans occupation militaire (multinationales, dette, aide conditionnée).

> L'indépendance politique ne suffit pas sans indépendance économique.`,
        checkpoint: {
          q: "Le néocolonialisme est:",
          options: ["une occupation militaire", "une domination économique", "une alliance", "une guerre"],
          answer: 1,
          explain: "Domination économique/culturelle.",
        },
      },
    ],
    extra: [
      {
        q: "Bandung est une conférence:",
        options: ["européenne", "afro-asiatique", "américaine", "arabe"],
        answer: 1,
        explain: "Pays afro-asiatiques.",
      },
      {
        q: "La décolonisation commence après:",
        options: ["1914", "1939", "1945", "1918"],
        answer: 2,
        explain: "Après la Seconde Guerre mondiale.",
      },
    ],
    videos: [
      { title: { fr: "Décolonisation", ar: "إنهاء الاستعمار", dar: "Décolonisation" }, url: "https://www.youtube.com/results?search_query=decolonisation+bac+histgeo" },
      { title: { fr: "Tiers-Monde", ar: "العالم الثالث", dar: "Tiers-Monde" }, url: "https://www.youtube.com/results?search_query=tiers+monde+bac" },
      { title: { fr: "Néocolonialisme", ar: "الاستعمار الجديد", dar: "Néocolonialisme" }, url: "https://www.youtube.com/results?search_query=neocolonialisme+bac" },
    ],
  },
  {
    slug: "ar-adab-2bac",
    subject: "ar",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "الأدب العربي: النص والمعنى", ar: "الأدب العربي: النص والمعنى", dar: "الأدب العربي: النص والمعنى" },
    summary: { fr: "تحليل نص أدبي عربي.", ar: "تحليل نص أدبي عربي.", dar: "Analyse d'un texte littéraire arabe." },
    minutes: 5,
    module: "الأدب",
    fiche: { fr: String.raw`تحليل نص أدبي عربي.`, ar: String.raw`- قراءة النص : **القراءة** = فهم المعنى (literal + implicite).
- الصور والأساليب : **التشبيه**: ربط بـ « كأن/مثل/ك ».
- القيمة (الدلالة) : **القيمة**: ما يضيفه النص (ästhetique, idéologique, humain).` },
    chunks: [
      {
        title: "قراءة النص",
        body: String.raw`**القراءة** = فهم المعنى (literal + implicite).

**السياق**: زمان ومكان التأليف، مؤلف، genre.

**الموضوع**: ما يتحدث عنه النص (thème).

> لا تختزل النص في ملخص: انقل **كيف** يقول، لا **ماذا** يقول فقط.`,
        checkpoint: {
          q: "الموضوع هو:",
          options: ["أسلوب الكاتب", "ما يتحدث عنه النص", "عنوان النص", "اسم المؤلف"],
          answer: 1,
          explain: "الموضوع = thème.",
        },
      },
      {
        title: "الصور والأساليب",
        body: String.raw`**التشبيه**: ربط بـ « كأن/مثل/ك ».
**الاستعارة**: تشبيه حذف أحد طرفيه.
**الكناية**: لفظ أريد به غير معناه (« طالت يده » = سرقة).

**الجناس، الطباق، المحسن البديعي**.`,
        checkpoint: {
          q: "« كأنه أسعد » مثال على:",
          options: ["استعارة", "تشبيه", "كناية", "طباق"],
          answer: 1,
          explain: "« كأن » = تشبيه.",
        },
      },
      {
        title: "القيمة (الدلالة)",
        body: String.raw`**القيمة**: ما يضيفه النص (ästhetique, idéologique, humain).

ربط النص بسياقه (culturel, historique).

> كل تحليل يجب أن ينتهي بـ « قيمة » (pourquoi ce texte compte).`,
        checkpoint: {
          q: "القيمة تجيب على:",
          options: ["من كتب؟", "ماذا says؟", "لماذا يهم؟", "متى كتب؟"],
          answer: 2,
          explain: "لماذا يهم؟",
        },
      },
    ],
    extra: [
      {
        q: "الكناية هي:",
        options: ["تشبيه كامل", "لفظ لغير معناه", "استعارة", "جناس"],
        answer: 1,
        explain: "كناية = لفظ لغير معناه.",
      },
      {
        q: "السياق يشمل:",
        options: ["الموضوع فقط", "زمان ومكان التأليف", "العنوان", "ال作者"],
        answer: 1,
        explain: "Zaman et lieu.",
      },
    ],
    videos: [
      { title: { fr: "تحليل النص العربي", ar: "تحليل النص العربي", dar: "Analyse de texte arabe" }, url: "https://www.youtube.com/results?search_query=analyse+texte+arabe+bac" },
      { title: { fr: "الصور والأساليب", ar: "الصور والأساليب", dar: "الصور والأساليب" }, url: "https://www.youtube.com/results?search_query=suwar+uslub+bac+arabe" },
      { title: { fr: "القيمة", ar: "القيمة", dar: "القيمة" }, url: "https://www.youtube.com/results?search_query=qima+bac+arabe" },
    ],
  },
  {
    slug: "en-writing-2bac",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Essay Writing", ar: "Essay Writing", dar: "Essay Writing" },
    summary: { fr: "Structure, linking words, thesis.", ar: "Structure, linking words, thesis.", dar: "Structure, linking words, thesis." },
    minutes: 5,
    module: "Writing",
    fiche: { fr: String.raw`- Structure of an essay : 1. **Introduction**: hook, context, thesis statement.
- Linking words : - Addition: furthermore, moreover, in addition.
- Common mistakes : - No thesis → vague essay.`, ar: String.raw`Structure, linking words, thesis.` },
    chunks: [
      {
        title: "Structure of an essay",
        body: String.raw`An essay has 3 parts:

1. **Introduction**: hook, context, thesis statement.
2. **Body**: one paragraph per point (topic sentence + evidence + comment).
3. **Conclusion**: restate thesis, summarize, final thought.

> Each paragraph = one idea. Don't mix ideas.`,
        checkpoint: {
          q: "The thesis statement goes in:",
          options: ["conclusion", "introduction", "body", "title"],
          answer: 1,
          explain: "Introduction.",
        },
      },
      {
        title: "Linking words",
        body: String.raw`- Addition: furthermore, moreover, in addition.
- Contrast: however, nevertheless, on the other hand.
- Cause: because, since, due to.
- Result: therefore, consequently, thus.
- Example: for instance, such as.

> Vary your linkers; repeating 'and' weakens the essay.`,
        checkpoint: {
          q: "Which linker shows contrast?",
          options: ["furthermore", "however", "therefore", "for instance"],
          answer: 1,
          explain: "However = contrast.",
        },
      },
      {
        title: "Common mistakes",
        body: String.raw`- No thesis → vague essay.
- No examples → unsupported claims.
- Off-topic paragraphs.
- Grammar: subject-verb agreement, tenses.

**Tip**: plan 5 minutes, write 35, check 10.`,
        checkpoint: {
          q: "Best time plan for a 50-min essay:",
          options: ["write immediately", "plan 5, write 35, check 10", "check first", "plan 20"],
          answer: 1,
          explain: "Plan 5, write 35, check 10.",
        },
      },
    ],
    extra: [
      {
        q: "A body paragraph should contain:",
        options: ["only opinion", "topic sentence + evidence + comment", "a list", "a quote only"],
        answer: 1,
        explain: "Topic + evidence + comment.",
      },
      {
        q: "Linking words help:",
        options: ["shorten text", "connect ideas", "add vocabulary", "avoid grammar"],
        answer: 1,
        explain: "Connect ideas.",
      },
    ],
    videos: [
      { title: { fr: "Essay writing bac", ar: "Essay writing bac", dar: "Essay writing bac" }, url: "https://www.youtube.com/results?search_query=essay+writing+bac+english+maroc" },
      { title: { fr: "Linking words", ar: "Linking words", dar: "Linking words" }, url: "https://www.youtube.com/results?search_query=linking+words+essay+bac" },
      { title: { fr: "Common mistakes", ar: "Common mistakes", dar: "Common mistakes" }, url: "https://www.youtube.com/results?search_query=essay+mistakes+bac+english" },
    ],
  },
  {
    slug: "svt-geologie-interne-2bac",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Géologie interne: montagnes et plaques", ar: "الجيولوجيا الداخلية: الجبال والصفائح", dar: "Géologie interne: montagnes et plaques" },
    summary: { fr: "Tectonique des plaques, orogenèse.", ar: "تكتونيك الصفائح، تكون الجبال.", dar: "Tectonique des plaques, orogenèse." },
    minutes: 6,
    module: "Géologie",
    fiche: { fr: String.raw`- Tectonique des plaques : La lithosphère est découpée en plaques qui se déplacent sur…
- Orogenèse : La **collision** de plaques continentales forme des chaînes de montagnes (Himalaya…
- Séismes et volcans : Les séismes se concentrent aux frontières de plaques.`, ar: String.raw`Tectonique des plaques, orogenèse.` },
    chunks: [
      {
        title: "Tectonique des plaques",
        body: String.raw`La lithosphère est découpée en plaques qui se déplacent sur l'asthénosphère.

Trois types de frontières:
- **Divergentes**: dorsales, création de croûte.
- **Convergentes**: subduction, montagnes.
- **Transformantes**: failles (San Andreas).`,
        checkpoint: {
          q: "Les dorsales océaniques sont des frontières:",
          options: ["convergentes", "divergentes", "transformantes", "passives"],
          answer: 1,
          explain: "Création de croûte = divergent.",
        },
      },
      {
        title: "Orogenèse",
        body: String.raw`La **collision** de plaques continentales forme des chaînes de montagnes (Himalaya, Atlas).

Métamorphisme, plissements, failles.

> Les montagnes sont le résultat de la convergence.`,
        checkpoint: {
          q: "L'Himalaya résulte de:",
          options: ["divergence", "collision continentale", "subduction océanique", "érosion"],
          answer: 1,
          explain: "Collision Inde-Asie.",
        },
      },
      {
        title: "Séismes et volcans",
        body: String.raw`Les séismes se concentrent aux frontières de plaques.

Volcans: magmatisme aux zones de subduction et dorsales.

Échelle de Richter mesure la magnitude.`,
        checkpoint: {
          q: "Les séismes se concentrent:",
          options: ["au centre des plaques", "aux frontières", "dans les océans seulement", "nulle part"],
          answer: 1,
          explain: "Frontières de plaques.",
        },
      },
    ],
    extra: [
      {
        q: "L'asthénosphère est:",
        options: ["rigide", "ductile", "solide froide", "gazeuse"],
        answer: 1,
        explain: "Ductile, permet le mouvement.",
      },
      {
        q: "La subduction crée:",
        options: ["des dorsales", "des fosses et volcans", "des failles transformantes", "rien"],
        answer: 1,
        explain: "Fosses + volcans d'arc.",
      },
    ],
    videos: [
      { title: { fr: "Tectonique des plaques", ar: "تكتونيك الصفائح", dar: "Tectonique des plaques" }, url: "https://www.youtube.com/results?search_query=tectonique+plaques+bac+svt" },
      { title: { fr: "Orogenèse", ar: "تكون الجبال", dar: "Orogenèse" }, url: "https://www.youtube.com/results?search_query=orogenese+bac+svt" },
      { title: { fr: "Séismes et volcans", ar: "الزلازل والبراكين", dar: "Séismes et volcans" }, url: "https://www.youtube.com/results?search_query=seismes+volcans+bac+svt" },
    ],
  },
  {
    slug: "pc-cinematique-2bac",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Cinématique du point", ar: "الحركية (кинематика)", dar: "Cinématique du point" },
    summary: { fr: "Position, vitesse, accélération.", ar: "الموضع، السرعة، التسارع.", dar: "Position, vitesse, accélération." },
    minutes: 5,
    module: "Mécanique",
    fiche: { fr: String.raw`- Position et trajectoire : Un point matériel est repéré par son vecteur position $\vec{OM}(t)$.
- Vitesse : Vitesse moyenne: $\vec{v}_m = \dfrac{\Delta \vec{OM}}{\Delta t}$.
- Accélération : Accélération: $\vec{a} = \dfrac{d\vec{v}}{dt} = \dfrac{d^2\vec{OM}}{dt^2}$.`, ar: String.raw`Position, vitesse, accélération.` },
    chunks: [
      {
        title: "Position et trajectoire",
        body: String.raw`Un point matériel est repéré par son vecteur position $\vec{OM}(t)$.

La **trajectoire** est l'ensemble des positions successives.

Repère: $(O, \vec{i}, \vec{j})$ (2D) ou avec $\vec{k}$ (3D).`,
        checkpoint: {
          q: "La trajectoire est:",
          options: ["une vitesse", "l'ensemble des positions", "une accélération", "un temps"],
          answer: 1,
          explain: "Ensemble des positions.",
        },
      },
      {
        title: "Vitesse",
        body: String.raw`Vitesse moyenne: $\vec{v}_m = \dfrac{\Delta \vec{OM}}{\Delta t}$.

Vitesse instantanée: $\vec{v} = \dfrac{d\vec{OM}}{dt}$.

En coordonnées: $\vec{v} = \dot{x}\vec{i} + \dot{y}\vec{j}$.`,
        checkpoint: {
          q: "La vitesse est la dérivée de:",
          options: ["l'accélération", "la position", "le temps", "la force"],
          answer: 1,
          explain: "v = dOM/dt.",
        },
      },
      {
        title: "Accélération",
        body: String.raw`Accélération: $\vec{a} = \dfrac{d\vec{v}}{dt} = \dfrac{d^2\vec{OM}}{dt^2}$.

Mouvement rectiligne uniforme: $\vec{a} = \vec{0}$.

Mouvement circulaire uniforme: accélération centripète $a = v^2/R$.`,
        checkpoint: {
          q: "Dans un mouvement circulaire uniforme, l'accélération est:",
          options: ["nulle", "tangentielle", "centripète", "constante nulle"],
          answer: 2,
          explain: "Centripète vers le centre.",
        },
      },
    ],
    extra: [
      {
        q: "L'accélération est la dérivée de:",
        options: ["la position", "la vitesse", "le temps", "la trajectoire"],
        answer: 1,
        explain: "a = dv/dt.",
      },
      {
        q: "Mouvement rectiligne uniforme: accélération:",
        options: ["maximale", "nulle", "g", "variable"],
        answer: 1,
        explain: "a = 0.",
      },
    ],
    videos: [
      { title: { fr: "Cinématique", ar: "الحركية", dar: "Cinématique" }, url: "https://www.youtube.com/results?search_query=cinematique+point+bac+physique" },
      { title: { fr: "Vitesse et accélération", ar: "السرعة والتسارع", dar: "Vitesse et accélération" }, url: "https://www.youtube.com/results?search_query=vitesse+acceleration+bac" },
      { title: { fr: "Mouvement circulaire", ar: "الحركة الدائرية", dar: "Mouvement circulaire" }, url: "https://www.youtube.com/results?search_query=mouvement+circulaire+bac" },
    ],
  },
  {
    slug: "math-logarithme-2bac",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Logarithme et exponentielle", ar: "اللوغاريتم والأسّي", dar: "Logarithme et exponentielle" },
    summary: { fr: "Fonctions ln et exp, équations.", ar: "دوال ln و exp، المعادلات.", dar: "Fonctions ln et exp, équations." },
    minutes: 5,
    module: "Algèbre",
    fiche: { fr: String.raw`- Fonction logarithme népérien : $\ln$ est définie sur $]0, +\infty[$, strictement croissante.
- Fonction exponentielle : $\exp(x)=e^x$ est définie sur $\mathbb{R}$, strictement positive.
- Équations et inéquations : $e^x = a \iff x = \ln a$ (pour $a>0$).`, ar: String.raw`Fonctions ln et exp, équations.` },
    chunks: [
      {
        title: "Fonction logarithme népérien",
        body: String.raw`$\ln$ est définie sur $]0, +\infty[$, strictement croissante.

Propriétés: $\ln(ab)=\ln a + \ln b$, $\ln(a^n)=n\ln a$, $\ln 1 = 0$.

Dérivée: $(\ln x)' = 1/x$.`,
        checkpoint: {
          q: "$\\ln(e^3)$ vaut:",
          options: ["$3$", "$e^3$", "$1$", "$0$"],
          answer: 0,
          explain: "$\\ln(e^3)=3$.",
        },
      },
      {
        title: "Fonction exponentielle",
        body: String.raw`$\exp(x)=e^x$ est définie sur $\mathbb{R}$, strictement positive.

Propriétés: $e^{a+b}=e^a e^b$, $(e^x)'=e^x$.

$\lim_{x\to-\infty} e^x = 0$, $\lim_{x\to+\infty} e^x = +\infty$.`,
        checkpoint: {
          q: "La dérivée de $e^x$ est:",
          options: ["$x e^{x-1}$", "$e^x$", "$1$", "$0$"],
          answer: 1,
          explain: "$(e^x)'=e^x$.",
        },
      },
      {
        title: "Équations et inéquations",
        body: String.raw`$e^x = a \iff x = \ln a$ (pour $a>0$).

$\ln x = a \iff x = e^a$.

Inéquation: comme $\ln$ croissante, $\ln x < a \iff x < e^a$.`,
        checkpoint: {
          q: "Résoudre $e^x = 5$:",
          options: ["$x=\\ln 5$", "$x=5$", "$x=e^5$", "$x=0$"],
          answer: 0,
          explain: "$x = \\ln 5$.",
        },
      },
    ],
    extra: [
      {
        q: "$\\ln 1$ vaut:",
        options: ["$1$", "$0$", "$e$", "$-1$"],
        answer: 1,
        explain: "$\\ln 1 = 0$.",
      },
      {
        q: "$e^0$ vaut:",
        options: ["$0$", "$1$", "$e$", "$-1$"],
        answer: 1,
        explain: "$e^0 = 1$.",
      },
    ],
    videos: [
      { title: { fr: "Logarithme népérien", ar: "اللوغاريتم", dar: "Logarithme népérien" }, url: "https://www.youtube.com/results?search_query=logarithme+neperien+bac+math" },
      { title: { fr: "Exponentielle", ar: "الأسّي", dar: "Exponentielle" }, url: "https://www.youtube.com/results?search_query=exponentielle+bac+math" },
      { title: { fr: "Équations ln/exp", ar: "معادلات ln/exp", dar: "Équations ln/exp" }, url: "https://www.youtube.com/results?search_query=equations+logarithme+exponentielle+bac" },
    ],
  },
  {
    slug: "fr-oral-2bac",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "L'oral de français", ar: "العرض الشفوي للفرنسية", dar: "L'oral de français" },
    summary: { fr: "Préparation et passage de l'oral.", ar: "التحضير والعرض الشفوي.", dar: "Préparation et passage de l'oral." },
    minutes: 5,
    module: "Expression écrite et orale",
    fiche: { fr: String.raw`- Préparation : L'oral: lecture d'un texte + explication + entretien.
- Le passage : Lire à voix haute avec intonation et pauses.
- Critères d'évaluation : - Prononciation et intonation.`, ar: String.raw`Préparation et passage de l'oral.` },
    chunks: [
      {
        title: "Préparation",
        body: String.raw`L'oral: lecture d'un texte + explication + entretien.

Préparer: lire le texte plusieurs fois, repérer le genre, le thème, les procédés.

> Anticiper les questions: « Que pensez-vous de... ? »`,
        checkpoint: {
          q: "L'oral comprend:",
          options: ["lecture seule", "lecture + explication + entretien", "rédaction", "QCM"],
          answer: 1,
          explain: "Lecture + explication + entretien.",
        },
      },
      {
        title: "Le passage",
        body: String.raw`Lire à voix haute avec intonation et pauses.

Expliquer: résumer, analyser, donner son avis argumenté.

Entretien: répondre calmement, développer.

> Le jury évalue la maîtrise de la langue et la culture.`,
        checkpoint: {
          q: "Pendant l'explication, il faut:",
          options: ["réciter", "analyser et argumenter", "traduire", "résumer seulement"],
          answer: 1,
          explain: "Analyser et argumenter.",
        },
      },
      {
        title: "Critères d'évaluation",
        body: String.raw`- Prononciation et intonation.
- Compréhension du texte.
- Capacité d'analyse et d'argumentation.
- Richesse du vocabulaire.
- Interaction avec le jury.

> L'aisance et la confiance comptent autant que le contenu.`,
        checkpoint: {
          q: "Le jury évalue aussi:",
          options: ["l'écriture", "la prononciation et l'interaction", "la vitesse", "la mémoire seule"],
          answer: 1,
          explain: "Prononciation et interaction.",
        },
      },
    ],
    extra: [
      {
        q: "L'oral de français dure:",
        options: ["5 min", "environ 20-30 min", "1 h", "2 h"],
        answer: 1,
        explain: "Environ 20-30 min.",
      },
      {
        q: "Pour réussir l'oral, il faut:",
        options: ["mémoriser", "comprendre et argumenter", "lire vite", "écrire"],
        answer: 1,
        explain: "Comprendre et argumenter.",
      },
    ],
    videos: [
      { title: { fr: "Oral de français", ar: "العرض الشفوي", dar: "Oral de français" }, url: "https://www.youtube.com/results?search_query=oral+francais+bac+maroc" },
      { title: { fr: "Préparation oral", ar: "التحضير", dar: "Préparation oral" }, url: "https://www.youtube.com/results?search_query=preparation+oral+francais+bac" },
      { title: { fr: "Critères oral", ar: "معايير التقييم", dar: "Critères oral" }, url: "https://www.youtube.com/results?search_query=criteres+oral+francais+bac" },
    ],
  },
];