import type { Lesson } from "../types";

export const LESSONS_REMAINING: Lesson[] = [
  {
    slug: "ar-1bac-nahw",
    subject: "ar",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "النحو: الجملة والفعل", ar: "النحو: الجملة والفعل", dar: "النحو: الجملة والفعل" },
    summary: { fr: "أنواع الجمل، أزمنة الفعل والتوافق.", ar: "أنواع الجمل، أزمنة الفعل والتوافق.", dar: "أنواع الجمل، أزمنة الفعل والتوافق." },
    minutes: 5,
    module: "النحو والصرف",
    fiche: { fr: String.raw`أنواع الجمل، أزمنة الفعل والتوافق.`, ar: String.raw`- أنواع الجمل : **الجملة الفعلية**: تبدأ بفعل (فعل + فاعل + مفعول).
- أزمنة الفعل : - **الماضي**: وقع قبل وقت التكلم.
- التوافق : الفاعل والفعل يتوافقان في **العدد** (مفرد/جمع) و**الجنس** (مذكر/مؤنث) في المضارع والأمر.` },
    chunks: [
      {
        title: "أنواع الجمل",
        body: String.raw`**الجملة الفعلية**: تبدأ بفعل (فعل + فاعل + مفعول).
**الجملة الاسمية**: تبدأ باسم (مبتدأ + خبر).

مثال: « يقرأ الطالب الدرس » (فعلية) ؛ « الطالب مجتهد » (اسمية).

> تمييز المبتدأ عن الفاعل: المبتدأ لا عمل له، الفاعل مرفوع بالفعل.`,
        checkpoint: {
          q: "« الطقس جميل » جملة:",
          options: ["فعلية", "اسمية", "مختلطة", "سؤال"],
          answer: 1,
          explain: "تبدأ باسم (الطقس) فهي اسمية.",
        },
      },
      {
        title: "أزمنة الفعل",
        body: String.raw`- **الماضي**: وقع قبل وقت التكلم.
- **المضارع**: يقع أثناء التكلم أو بعده.
- **الأمر**: طلب حدوث الفعل.

تصريف « كتب »: كتب (ماض)، يكتب (مضارع)، اكتب (أمر).

> المضارع يُرفع بالضمة (يكتب)، ويُنصب بالفتحة (أن يكتب)، ويُجزم بالسكون (لم يكتب).`,
        checkpoint: {
          q: "« لم يدرس »: الفعل مضارع:",
          options: ["مرفوع", "منصوب", "مجزوم", "مبني"],
          answer: 2,
          explain: "« لم » حرف جزم، فالفعل مجزوم.",
        },
      },
      {
        title: "التوافق",
        body: String.raw`الفاعل والفعل يتوافقان في **العدد** (مفرد/جمع) و**الجنس** (مذكر/مؤنث) في المضارع والأمر.

في الماضي: الفعل يبقى موحداً (كتبوا) باستثناء المثنى والجمع.

> خطأ شائع: « الفتيات لعبن » (صحيح) ؛ لا تقل « لعبوا ».`,
        checkpoint: {
          q: "« الطالبات يدرسن » صيغة:",
          options: ["صحيح", "خطأ، يجب يدرس", "خطأ، يجب تدرس", "خطأ، يجب دراسة"],
          answer: 0,
          explain: "الفاعل جمع مؤنث، والمضارع « يدرسن » متوافق.",
        },
      },
    ],
    extra: [
      {
        q: "الجملة الاسمية تبدأ بـ:",
        options: ["فعل", "اسم", "حرف", "ظرف"],
        answer: 1,
        explain: "المبتدأ اسم، فتبدأ الجملة باسم.",
      },
      {
        q: "« لم » تجزم:",
        options: ["الماضي", "المضارع", "الأمر", "اسم الفاعل"],
        answer: 1,
        explain: "« لم » حرف جزم يعمل على المضارع.",
      },
    ],
    videos: [
      { title: { fr: "النحو 1 bac — الجملة", ar: "النحو 1 bac — الجملة", dar: "النحو 1 bac — الجملة" }, url: "https://www.youtube.com/results?search_query=nahw+bac+1+maroc+jumla" },
      { title: { fr: "أزمنة الفعل", ar: "أزمنة الفعل", dar: "أزمنة الفعل" }, url: "https://www.youtube.com/results?search_query=azmina+fi3l+bac+maroc" },
      { title: { fr: "التوافق", ar: "التوافق", dar: "التوافق" }, url: "https://www.youtube.com/results?search_query=tawafuq+bac+arabe" },
    ],
  },
  {
    slug: "en-1bac-reading",
    subject: "en",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Reading Comprehension", ar: "Reading Comprehension", dar: "Reading Comprehension" },
    summary: { fr: "Skimming, scanning et inférence.", ar: "Skimming, scanning and inference.", dar: "Skimming, scanning et inférence." },
    minutes: 5,
    module: "Reading",
    fiche: { fr: String.raw`- Skimming and scanning : **Skimming**: read quickly to get the general idea (title, first/last…
- Inference : Some answers are not stated explicitly: you must **infer** them from clues.
- Vocabulary in context : When a word is unknown, use **context clues**: definition, synonym…`, ar: String.raw`Skimming, scanning et inférence.` },
    chunks: [
      {
        title: "Skimming and scanning",
        body: String.raw`**Skimming**: read quickly to get the general idea (title, first/last sentences, headings).

**Scanning**: search for a specific piece of information (date, name, number).

> Always read the questions first: they tell you what to scan for.`,
        checkpoint: {
          q: "Scanning is used to:",
          options: ["get the main idea", "find specific details", "write a summary", "check grammar"],
          answer: 1,
          explain: "Scanning targets a precise detail.",
        },
      },
      {
        title: "Inference",
        body: String.raw`Some answers are not stated explicitly: you must **infer** them from clues.

Clues: tone, word choice, cause/effect, contrast.

Example: "The sky darkened and the wind picked up" → infer: a storm is coming.

> Never choose an answer that contradicts the text, even if it sounds plausible.`,
        checkpoint: {
          q: "An inferred answer must:",
          options: ["be stated word-for-word", "be supported by clues", "be the longest option", "ignore the text"],
          answer: 1,
          explain: "Inference rests on textual clues.",
        },
      },
      {
        title: "Vocabulary in context",
        body: String.raw`When a word is unknown, use **context clues**: definition, synonym, antonym, example.

- "Although timid, she spoke loudly" → timid = shy (contrast with loudly).

> Underline the word and the clues around it before guessing.`,
        checkpoint: {
          q: "Context clues help you:",
          options: ["memorize grammar", "guess unknown words", "write essays", "translate everything"],
          answer: 1,
          explain: "Context clues reveal meaning.",
        },
      },
    ],
    extra: [
      {
        q: "Skimming gives:",
        options: ["every detail", "the general idea", "grammar rules", "new vocabulary only"],
        answer: 1,
        explain: "Skimming yields the overall meaning.",
      },
      {
        q: "Best first step in reading:",
        options: ["translate all words", "read questions", "memorize text", "ignore title"],
        answer: 1,
        explain: "Questions guide your reading.",
      },
    ],
    videos: [
      { title: { fr: "Reading comprehension bac", ar: "Reading comprehension bac", dar: "Reading comprehension bac" }, url: "https://www.youtube.com/results?search_query=reading+comprehension+bac+maroc+english" },
      { title: { fr: "Skimming and scanning", ar: "Skimming and scanning", dar: "Skimming and scanning" }, url: "https://www.youtube.com/results?search_query=skimming+scanning+bac+english" },
      { title: { fr: "Inference", ar: "Inference", dar: "Inference" }, url: "https://www.youtube.com/results?search_query=inference+reading+bac+english" },
    ],
  },
  {
    slug: "math-geometrie-1bac",
    subject: "math",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Géométrie dans l'espace", ar: "الهندسة في الفضاء", dar: "Géométrie dans l'espace" },
    summary: { fr: "Vecteurs, droites et plans dans l'espace.", ar: "المتجهات، المستقيمات والمستويات في الفضاء.", dar: "Vecteurs, droites et plans." },
    minutes: 6,
    module: "Géométrie",
    fiche: { fr: String.raw`- Vecteurs de l'espace : Un vecteur $\vec{u}$ de l'espace a trois composantes $(x,y,z)$.
- Droites et plans : Une droite est définie par un point et un vecteur directeur.
- Orthogonalité : Deux vecteurs sont **orthogonaux** si leur produit scalaire est nul:`, ar: String.raw`Vecteurs, droites et plans.` },
    chunks: [
      {
        title: "Vecteurs de l'espace",
        body: String.raw`Un vecteur $\vec{u}$ de l'espace a trois composantes $(x,y,z)$.

Addition, multiplication par un scalaire : composante par composante.

Le vecteur $\overrightarrow{AB}$ a pour composantes $(x_B-x_A,\ y_B-y_A,\ z_B-z_A)$.

> Deux vecteurs sont colinéaires ssi leurs composantes sont proportionnelles.`,
        checkpoint: {
          q: "Si $\vec{u}=(1,2,3)$ et $\vec{v}=(2,4,6)$, alors:",
          options: ["ils sont orthogonaux", "ils sont colinéaires", "ils sont égaux", "aucune relation"],
          answer: 1,
          explain: "Les composantes de v sont le double de celles de u.",
        },
      },
      {
        title: "Droites et plans",
        body: String.raw`Une droite est définie par un point et un vecteur directeur.

Deux droites sont **parallèles** si leurs vecteurs directeurs sont colinéaires ; **sécantes** si elles se coupent ; **non coplanaires** sinon.

Un plan est défini par un point et deux vecteurs non colinéaires (ou une équation cartésienne $ax+by+cz+d=0$).`,
        checkpoint: {
          q: "L'équation $2x+y-z+4=0$ représente:",
          options: ["une droite", "un plan", "un point", "une sphère"],
          answer: 1,
          explain: "Équation linéaire en x,y,z ⇒ plan.",
        },
      },
      {
        title: "Orthogonalité",
        body: String.raw`Deux vecteurs sont **orthogonaux** si leur produit scalaire est nul:

$$\vec{u}\cdot\vec{v}=x x' + y y' + z z' = 0$$

Une droite est perpendiculaire à un plan si son vecteur directeur est normal au plan.

> Le produit scalaire positif ⇒ angle aigu ; négatif ⇒ angle obtus.`,
        checkpoint: {
          q: "Le produit scalaire de $(1,0,0)$ et $(0,1,0)$ vaut:",
          options: ["1", "0", "-1", "2"],
          answer: 1,
          explain: "1×0+0×1+0×0=0, donc orthogonaux.",
        },
      },
    ],
    extra: [
      {
        q: "Deux vecteurs colinéaires ont des composantes:",
        options: ["égales", "proportionnelles", "nulles", "opposées"],
        answer: 1,
        explain: "Colinéaires ⇔ proportionnels.",
      },
      {
        q: "Un plan a pour équation:",
        options: ["$x^2+y^2+z^2=R^2$", "$ax+by+cz+d=0$", "$y=f(x)$", "$x=a$"],
        answer: 1,
        explain: "Équation cartésienne d'un plan.",
      },
    ],
    videos: [
      { title: { fr: "Vecteurs dans l'espace", ar: "المتجهات في الفضاء", dar: "Vecteurs dans l'espace" }, url: "https://www.youtube.com/results?search_query=vecteurs+espace+bac+math+maroc" },
      { title: { fr: "Droites et plans", ar: "المستقيمات والمستويات", dar: "Droites et plans" }, url: "https://www.youtube.com/results?search_query=droites+plans+espace+bac" },
      { title: { fr: "Produit scalaire", ar: "الضرب السلمي", dar: "Produit scalaire" }, url: "https://www.youtube.com/results?search_query=produit+scalaire+espace+bac" },
    ],
  },
  {
    slug: "pc-electricite-1bac",
    subject: "pc",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Circuits électriques", ar: "الدوائر الكهربائية", dar: "Circuits électriques" },
    summary: { fr: "Lois d'Ohm, série/parallèle, puissance.", ar: "قانون أوم، التوالي/التوازي، القدرة.", dar: "Lois d'Ohm, série/parallèle, puissance." },
    minutes: 5,
    module: "Électricité",
    fiche: { fr: String.raw`- Loi d'Ohm : Pour un dipôle ohmique: $U = R\,I$.
- Associations : **Série**: $R_{eq}=R_1+R_2+...$ et même courant.
- Puissance et énergie : Puissance électrique: $P = U\,I = R\,I^2 = U^2/R$ (watts).`, ar: String.raw`Lois d'Ohm, série/parallèle, puissance.` },
    chunks: [
      {
        title: "Loi d'Ohm",
        body: String.raw`Pour un dipôle ohmique: $U = R\,I$.

- $U$ en volts (V)
- $R$ en ohms (Ω)
- $I$ en ampères (A)

La résistance d'un fil dépend de sa longueur, de sa section et de sa résistivité: $R = \rho L/S$.`,
        checkpoint: {
          q: "Un résistor de 10 Ω traversé par 0,5 A a pour tension:",
          options: ["5 V", "20 V", "0,05 V", "50 V"],
          answer: 0,
          explain: "U = R I = 10×0,5 = 5 V.",
        },
      },
      {
        title: "Associations",
        body: String.raw`**Série**: $R_{eq}=R_1+R_2+...$ et même courant.

**Parallèle**: $\frac{1}{R_{eq}}=\frac{1}{R_1}+\frac{1}{R_2}+...$ et même tension.

> En parallèle, la résistance équivalente est inférieure à la plus petite.`,
        checkpoint: {
          q: "Deux résistors de 6 Ω en parallèle donnent:",
          options: ["12 Ω", "3 Ω", "6 Ω", "1,5 Ω"],
          answer: 1,
          explain: "1/Req = 1/6+1/6 = 1/3 ⇒ Req = 3 Ω.",
        },
      },
      {
        title: "Puissance et énergie",
        body: String.raw`Puissance électrique: $P = U\,I = R\,I^2 = U^2/R$ (watts).

Énergie: $E = P\,t$ (joules) ou en kWh.

Un fusible protège le circuit: il fond si le courant dépasse sa valeur nominale.`,
        checkpoint: {
          q: "Une lampe de 60 W fonctionne 5 h. Énergie consommée:",
          options: ["12 Wh", "300 Wh", "3600 J", "60 W"],
          answer: 1,
          explain: "E = P t = 60×5 = 300 Wh = 0,3 kWh.",
        },
      },
    ],
    extra: [
      {
        q: "La loi d'Ohm s'écrit:",
        options: ["$U=R/I$", "$U=R I$", "$I=U/R^2$", "$R=U I$"],
        answer: 1,
        explain: "U = R I.",
      },
      {
        q: "En série, les tensions:",
        options: ["s'additionnent", "sont égales", "s'annulent", "se multiplient"],
        answer: 0,
        explain: "U_total = U_1 + U_2 + ...",
      },
    ],
    videos: [
      { title: { fr: "Loi d'Ohm", ar: "قانون أوم", dar: "Loi d'Ohm" }, url: "https://www.youtube.com/results?search_query=loi+ohm+bac+physique+maroc" },
      { title: { fr: "Circuits série parallèle", ar: "التوالي والتوازي", dar: "Série parallèle" }, url: "https://www.youtube.com/results?search_query=circuits+serie+parallele+bac" },
      { title: { fr: "Puissance électrique", ar: "القدرة الكهربائية", dar: "Puissance électrique" }, url: "https://www.youtube.com/results?search_query=puissance+electrique+bac" },
    ],
  },
  {
    slug: "svt-geologie-externe-1bac",
    subject: "svt",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Phénomènes géologiques externes", ar: "الظواهر الجيولوجية الخارجية", dar: "Phénomènes géologiques externes" },
    summary: { fr: "Érosion, altération et sédimentation.", ar: "النحت، التعرية والترسيب.", dar: "Érosion, altération et sédimentation." },
    minutes: 5,
    module: "Géologie",
    fiche: { fr: String.raw`- Altération des roches : L'**altération** décompose la roche à la surface sans transport.
- Érosion et transport : L'**érosion** enlève et transporte les produits de l'altération.
- Le cycle sédimentaire : Altération → érosion → transport → sédimentation → diagenèse → roche…`, ar: String.raw`Érosion, altération et sédimentation.` },
    chunks: [
      {
        title: "Altération des roches",
        body: String.raw`L'**altération** décompose la roche à la surface sans transport.

- **Physique**: gel/dégel, dilatation thermique.
- **Chimique**: dissolution, oxydation (ex. feldspath → argile).

> L'altération prépare la roche à l'érosion.`,
        checkpoint: {
          q: "L'altération chimique transforme:",
          options: ["la forme seulement", "la composition minérale", "la température", "la densité seule"],
          answer: 1,
          explain: "La composition chimique change.",
        },
      },
      {
        title: "Érosion et transport",
        body: String.raw`L'**érosion** enlève et transporte les produits de l'altération.

Agents: eau (ruissellement, rivières), vent, glace (glaciers), gravité (éboulis).

**Sédimentation**: dépôt des particules dans les dépressions (bassins) où elles forment des strates.`,
        checkpoint: {
          q: "Quel agent érode le plus les continents?",
          options: ["le vent", "l'eau", "la glace", "la gravité"],
          answer: 1,
          explain: "L'eau est l'agent principal.",
        },
      },
      {
        title: "Le cycle sédimentaire",
        body: String.raw`Altération → érosion → transport → sédimentation → diagenèse → roche sédimentaire.

La **diagenèse** compresse et cimente les sédiments en roche.

Exemple: grès (sable cimenté), calcaire (coquilles accumulées).`,
        checkpoint: {
          q: "Le grès est une roche:",
          options: ["magmatique", "métamorphique", "sédimentaire", "volcanique"],
          answer: 2,
          explain: "Le grès provient de sédiments cimentés.",
        },
      },
    ],
    extra: [
      {
        q: "La diagenèse transforme:",
        options: ["le magma en roche", "les sédiments en roche", "la roche en magma", "l'air en eau"],
        answer: 1,
        explain: "Sédiments → roche sédimentaire.",
      },
      {
        q: "L'altération est:",
        options: ["le transport", "la décomposition sur place", "le dépôt", "la fusion"],
        answer: 1,
        explain: "Altération = décomposition in situ.",
      },
    ],
    videos: [
      { title: { fr: "Altération et érosion", ar: "النحت والتجوية", dar: "Altération et érosion" }, url: "https://www.youtube.com/results?search_query=alteration+erosion+bac+svt+maroc" },
      { title: { fr: "Sédimentation", ar: "الترسيب", dar: "Sédimentation" }, url: "https://www.youtube.com/results?search_query=sedimentation+bac+svt" },
      { title: { fr: "Cycle sédimentaire", ar: "الدورة الرسوبية", dar: "Cycle sédimentaire" }, url: "https://www.youtube.com/results?search_query=cycle+sedimentaire+bac" },
    ],
  },
  {
    slug: "philo-activite-1bac",
    subject: "philo",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "النشاط والإبداع", ar: "النشاط والإبداع", dar: "النشاط والإبداع" },
    summary: { fr: "العمل، الفن والتقنية.", ar: "العمل، الفن والتقنية.", dar: "العمل، الفن والتقنية." },
    minutes: 6,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`العمل، الفن والتقنية.`, ar: String.raw`- العمل والتقنية : **العمل** هو نشاط واعٍ يحوّل الطبيعة لتلبية حاجات.
- الفن والإبداع : **الفن** ليس مجرد إنتاج: هو إبداع يعبّر عن رؤية للعالم.
- العمل والاغتراب : ماركس: في العمل الأجنبي (اغتراب)، العامل لا يملك منتجه، والعمل يُصبح مجرد وسائل…` },
    chunks: [
      {
        title: "العمل والتقنية",
        body: String.raw`**العمل** هو نشاط واعٍ يحوّل الطبيعة لتلبية حاجات.

**التقنية** هي مجموعة الأدوات والطرق (معرفة-فعل) التي يوظفها الإنسان.

> التقنية ليست بريئة: هي تُغيّر علاقة بين الإنسان والطبيعة.`,
        checkpoint: {
          q: "التقنية هي:",
          options: ["العلم النظري", "الأدوات والطرق", "الفلسفة", "الفن"],
          answer: 1,
          explain: "التقنية = معرفة-فعل + أدوات.",
        },
      },
      {
        title: "الفن والإبداع",
        body: String.raw`**الفن** ليس مجرد إنتاج: هو إبداع يعبّر عن رؤية للعالم.

الفنان لا ينسخ الطبيعة، بل يُعيد خلقها (مimesis متجاوز).

> الفن يحرر: هو شكل من أشكال حرية (شيلر).`,
        checkpoint: {
          q: "الفن يختلف عن التقنية بـ:",
          options: ["السرعة", "الإبداع والتعبير", "التكلفة ", "الكمية"],
          answer: 1,
          explain: "الفن إبداع، التقنية إنتاج.",
        },
      },
      {
        title: "العمل والاغتراب",
        body: String.raw`ماركس: في العمل الأجنبي (اغتراب)، العامل لا يملك منتجه، والعمل يُصبح مجرد وسائل البقاء.

**الاغتراب** = فقدان علاقة الطبيعية بين الإنسان وعمله.

> التحرر: إعادة تملك العمل كتعبير عن الذات.`,
        checkpoint: {
          q: "الاغتراب عند ماركس هو:",
          options: ["الحرية", "فقدان علاقة مع العمل", "الjectories ", "السعادة"],
          answer: 1,
          explain: "الاغتراب = اغتراب.",
        },
      },
    ],
    extra: [
      {
        q: "العمل واعٍ يعني:",
        options: ["اللاوعي", "الوعي بالهدف", "السرعة", "الكمية"],
        answer: 1,
        explain: "العمل واعٍ = intention.",
      },
      {
        q: "الفن هو:",
        options: ["نسخ الطبيعة", "إبداع", "إنتاج كمي", "علم"],
        answer: 1,
        explain: "الفن إبداع.",
      },
    ],
    videos: [
      { title: { fr: "النشاط والإبداع", ar: "النشاط والإبداع", dar: "النشاط والإبداع" }, url: "https://www.youtube.com/results?search_query=philo+bac+activite+creation+maroc" },
      { title: { fr: "العمل والتقنية", ar: "العمل والتقنية", dar: "العمل والتقنية" }, url: "https://www.youtube.com/results?search_query=travail+technique+bac+philo" },
      { title: { fr: "الفن", ar: "الفن", dar: "الفن" }, url: "https://www.youtube.com/results?search_query=art+bac+philo+maroc" },
    ],
  },
  {
    slug: "histgeo-1bac-maroc",
    subject: "histgeo",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "المغرب والحركة الوطنية", ar: "المغرب والحركة الوطنية", dar: "المغرب والحركة الوطنية" },
    summary: { fr: "الحماية، المقاومة، الاستقلال.", ar: "الحماية، المقاومة، الاستقلال.", dar: "الحماية، المقاومة، الاستقلال." },
    minutes: 6,
    module: "Maroc (المغرب)",
    fiche: { fr: String.raw`الحماية، المقاومة، الاستقلال.`, ar: String.raw`- الحماية (1912) : فرض **الحماية** على المغرب (1912) by France (معاهدة فاس).
- الحركة الوطنية : 1930: ظهور **الحركة الوطنية** (الحزب (الوطني)، الاستقلال) demanding reforms and…
- المغرب بعد الاستقلال : 1956: استقلال. Construction of the modern state: reforms, education…` },
    chunks: [
      {
        title: "الحماية (1912)",
        body: String.raw`فرض **الحماية** على المغرب (1912) by France (معاهدة فاس).

نتائج: تقسيم التراب، إضعاف Sultan، إدخال الإصلاحات (طرق، مدارس فرنسية) مع احتفاظ المخزن ببعض الصلاحيات.

> المقاومة (ابن عبد الكريم الخطابي) التحدي الأكبر للاستعمار.`,
        checkpoint: {
          q: "معاهدة الحماية أُبرمت سنة:",
          options: ["1906", "1912", "1920", "1930"],
          answer: 1,
          explain: "1912 (معاهدة فاس).",
        },
      },
      {
        title: "الحركة الوطنية",
        body: String.raw`1930: ظهور **الحركة الوطنية** (الحزب (الوطني)، الاستقلال) demanding reforms and independence.

1944: presentation of the Independence Manifesto.

1953: exile of Mohammed V → popular resistance.

1956: independence.`,
        checkpoint: {
          q: "بيان الاستقلال قُدّم سنة:",
          options: ["1912", "1930", "1944", "1956"],
          answer: 2,
          explain: "1944.",
        },
      },
      {
        title: "المغرب بعد الاستقلال",
        body: String.raw`1956: استقلال. Construction of the modern state: reforms, education, economy.

Challenges: illiteracy, poverty, territorial integrity (Green March 1975).

> The monarchy played a central role in nation-building.`,
        checkpoint: {
          q: "المسيرة الخضراء وقعت سنة:",
          options: ["1956", "1963", "1975", "1999"],
          answer: 2,
          explain: "1975.",
        },
      },
    ],
    extra: [
      {
        q: "الحماية imposed by:",
        options: ["Spain", "France", "Britain", "Italy"],
        answer: 1,
        explain: "France (traité de Fès).",
      },
      {
        q: "Abd el-Krim led resistance in:",
        options: ["الجنوب", "الريف", "الصحراء", "الساحل"],
        answer: 1,
        explain: "Rif War.",
      },
    ],
    videos: [
      { title: { fr: "المغرب والحماية", ar: "المغرب والحماية", dar: "المغرب والحماية" }, url: "https://www.youtube.com/results?search_query=protection+maroc+1912+bac" },
      { title: { fr: "الحركة الوطنية", ar: "الحركة الوطنية", dar: "الحركة الوطنية" }, url: "https://www.youtube.com/results?search_query=mouvement+national+maroc+bac" },
      { title: { fr: "الاستقلال", ar: "الاستقلال", dar: "الاستقلال" }, url: "https://www.youtube.com/results?search_query=independance+maroc+bac" },
    ],
  },

  // ===== ECONOMY =====
  {
    slug: "eco-concepts-1bac",
    subject: "eco",
    levels: ["1bac"],
    tracks: ["eco"],
    title: { fr: "Concepts économiques de base", ar: "المفاهيم الاقتصادية الأساسية", dar: "Concepts économiques de base" },
    summary: { fr: "Besoins, biens, services, rareté et choix.", ar: "الحاجات، السلع، الخدمات، الندرة والاختيار.", dar: "Besoins, biens, services, rareté et choix." },
    minutes: 5,
    module: "Microéconomie",
    fiche: { fr: String.raw`- Besoins et richesses : Un **besoin** est un manque ressenti par الإنسان. Les biens et services…
- Production, distribution, consommation : - **Production**: إبداع de biens/services.
- Les agents économiques : - **Ménages**: consomment et épargnent.`, ar: String.raw`Besoins, biens, services, rareté et choix.` },
    chunks: [
      {
        title: "Besoins et richesses",
        body: String.raw`Un **besoin** est un manque ressenti par الإنسان. Les biens et services sont les moyens d'y répondre.

**Rareté**: les ressources sont limitées, les besoins illimités → nécessité de **choisir** (arbitrage).

> L'économie étudie comment allouer des ressources rares à des besoins illimités.`,
        checkpoint: {
          q: "La rareté implique:",
          options: ["l'abondance", "le choix", "la gratuité", "l'égalité"],
          answer: 1,
          explain: "Rareté ⇒ arbitrage.",
        },
      },
      {
        title: "Production, distribution, consommation",
        body: String.raw`- **Production**: إبداع de biens/services.
- **Distribution**: répartition (salaires, profits, rentes, intérêts).
- **Consommation**: utilisation finale.

Le **revenu** se répartit en consommation et épargne: $Y = C + S$.`,
        checkpoint: {
          q: "Si le revenu est 1000 et la consommation 700, l'épargne est:",
          options: ["300", "1700", "700", "1000"],
          answer: 0,
          explain: "S = Y - C = 300.",
        },
      },
      {
        title: "Les agents économiques",
        body: String.raw`- **Ménages**: consomment et épargnent.
- **Entreprises**: produisent.
- **État**: prélève et redistribue.
- **Reste du monde**: échanges extérieurs.

Chaque agent a un rôle dans le circuit économique.`,
        checkpoint: {
          q: "L'État dans le circuit:",
          options: ["produit seulement", "prélève et redistribue", "consomme seulement", "n'intervient pas"],
          answer: 1,
          explain: "État = prélèvements + redistribution.",
        },
      },
    ],
    extra: [
      {
        q: "Un bien économique est:",
        options: ["gratuit", "rare et utile", "illimité", "naturel toujours"],
        answer: 1,
        explain: "Bien économique = rare + utile.",
      },
      {
        q: "L'épargne est:",
        options: ["la consommation", "le revenu non consommé", "l'impôt", "le salaire"],
        answer: 1,
        explain: "S = Y - C.",
      },
    ],
    videos: [
      { title: { fr: "Concepts économiques", ar: "المفاهيم الاقتصادية", dar: "Concepts économiques" }, url: "https://www.youtube.com/results?search_query=concepts+economiques+bac+maroc" },
      { title: { fr: "Rareté et choix", ar: "الندرة والاختيار", dar: "Rareté et choix" }, url: "https://www.youtube.com/results?search_query=rarete+choix+economie+bac" },
      { title: { fr: "Agents économiques", ar: "الفاعلون الاقتصاديون", dar: "Agents économiques" }, url: "https://www.youtube.com/results?search_query=agents+economiques+circuit+bac" },
    ],
  },
  {
    slug: "eco-offre-demande-2bac",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Offre et demande", ar: "العرض والطلب", dar: "Offre et demande" },
    summary: { fr: "Marché, prix d'équilibre, élasticités.", ar: "السوق، سعر التوازن، المرونة.", dar: "Marché, prix d'équilibre, élasticités." },
    minutes: 6,
    module: "Microéconomie",
    fiche: { fr: String.raw`- La demande : La **demande** exprime la quantité qu'un consommateur veut et peut acheter à un prix…
- L'offre : L'**offre** est la quantité qu'un producteur veut vendre à un prix donné.
- Élasticité-prix : L'**élasticité-prix de la demande** mesure la sensibilité de la demande au prix:`, ar: String.raw`Marché, prix d'équilibre, élasticités.` },
    chunks: [
      {
        title: "La demande",
        body: String.raw`La **demande** exprime la quantité qu'un consommateur veut et peut acheter à un prix donné.

Loi de la demande: quand le prix ↑, la quantité demandée ↓ (relation inverse).

Facteurs: prix, revenu, goûts, prix des biens liés.`,
        checkpoint: {
          q: "Si le prix baisse, la quantité demandée:",
          options: ["baisse", "augmente", "ne change pas", "s'annule"],
          answer: 1,
          explain: "Relation inverse prix-quantité.",
        },
      },
      {
        title: "L'offre",
        body: String.raw`L'**offre** est la quantité qu'un producteur veut vendre à un prix donné.

Loi de l'offre: prix ↑ ⇒ quantité offerte ↑.

**Équilibre du marché**: offre = demande → prix d'équilibre.`,
        checkpoint: {
          q: "Le prix d'équilibre est atteint quand:",
          options: ["offre > demande", "offre < demande", "offre = demande", "prix = 0"],
          answer: 2,
          explain: "Équilibre: Qo = Qd.",
        },
      },
      {
        title: "Élasticité-prix",
        body: String.raw`L'**élasticité-prix de la demande** mesure la sensibilité de la demande au prix:

$$E_p = \frac{\% \Delta Q_d}{\% \Delta P}$$

Si $|E_p|>1$: demande élastique ; si $<1$: inélastique.

> Les biens de première nécessité ont une demande inélastique.`,
        checkpoint: {
          q: "Un bien de première nécessité a une demande:",
          options: ["élastique", "inélastique", "nulle", "infinie"],
          answer: 1,
          explain: "Peu sensible au prix.",
        },
      },
    ],
    extra: [
      {
        q: "La loi de la demande est:",
        options: ["directe", "inverse", "nulle", "constante"],
        answer: 1,
        explain: "Prix ↑ ⇒ quantité ↓.",
      },
      {
        q: "Si offre > demande, le prix:",
        options: ["augmente", "baisse", "reste", "s'annule"],
        answer: 1,
        explain: "Surplus ⇒ baisse de prix.",
      },
    ],
    videos: [
      { title: { fr: "Offre et demande", ar: "العرض والطلب", dar: "Offre et demande" }, url: "https://www.youtube.com/results?search_query=offre+demande+bac+economie+maroc" },
      { title: { fr: "Prix d'équilibre", ar: "سعر التوازن", dar: "Prix d'équilibre" }, url: "https://www.youtube.com/results?search_query=prix+equilibre+marche+bac" },
      { title: { fr: "Élasticité", ar: "المرونة", dar: "Élasticité" }, url: "https://www.youtube.com/results?search_query=elasticite+prix+bac+economie" },
    ],
  },
  {
    slug: "eco-circuit-2bac",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Le circuit économique", ar: "الدورة الاقتصادية", dar: "Le circuit économique" },
    summary: { fr: "Circuit simplifié et complet, fuites et injections.", ar: "الدورة المبسطة والكاملة، التسربات والحقن.", dar: "Circuit simplifié et complet." },
    minutes: 6,
    module: "Macroéconomie",
    fiche: { fr: String.raw`- Circuit simplifié : Deux agents: ménages et entreprises.
- Circuit complet : Ajout de l'État, des banques et du reste du monde.
- PIB et croissance : Le **PIB** mesure la production sur un territoire et une période.`, ar: String.raw`Circuit simplifié et complet.` },
    chunks: [
      {
        title: "Circuit simplifié",
        body: String.raw`Deux agents: ménages et entreprises.

Ménages → (dépenses de consommation C) → entreprises.
Entreprises → (revenus: salaires, profits) → ménages.

L'égalité: production = revenus = dépenses.`,
        checkpoint: {
          q: "Dans le circuit simplifié, les ménages fournissent:",
          options: ["des biens", "du travail et des facteurs", "des impôts", "des exportations"],
          answer: 1,
          explain: "Ménages offrent travail/capital.",
        },
      },
      {
        title: "Circuit complet",
        body: String.raw`Ajout de l'État, des banques et du reste du monde.

**Fuites**: épargne, impôts, importations.
**Injections**: investissement, dépenses publiques, exportations.

Équilibre: fuites = injections.`,
        checkpoint: {
          q: "L'épargne est une:",
          options: ["injection", "fuite", "production", "consommation"],
          answer: 1,
          explain: "Épargne = fuite.",
        },
      },
      {
        title: "PIB et croissance",
        body: String.raw`Le **PIB** mesure la production sur un territoire et une période.

Taux de croissance: $g = \frac{PIB_{t}-PIB_{t-1}}{PIB_{t-1}}\times 100$.

Croissance économique = augmentation durable du PIB par habitant.`,
        checkpoint: {
          q: "Le PIB mesure:",
          options: ["la richesse totale", "la production d'une période", "les importations", "l'épargne"],
          answer: 1,
          explain: "Production sur période.",
        },
      },
    ],
    extra: [
      {
        q: "Les injections sont:",
        options: ["épargne, impôts, importations", "investissement, dépenses publiques, exportations", "consommation seulement", "salaires seulement"],
        answer: 1,
        explain: "Injections = I + G + X.",
      },
      {
        q: "La croissance se mesure par:",
        options: ["le PIB niveau", "le taux de croissance", "l'inflation", "le chômage"],
        answer: 1,
        explain: "Taux de croissance du PIB.",
      },
    ],
    videos: [
      { title: { fr: "Circuit économique", ar: "الدورة الاقتصادية", dar: "Circuit économique" }, url: "https://www.youtube.com/results?search_query=circuit+economique+bac+maroc" },
      { title: { fr: "Fuites et injections", ar: "التسربات والحقن", dar: "Fuites et injections" }, url: "https://www.youtube.com/results?search_query=fuites+injections+circuit+bac" },
      { title: { fr: "PIB et croissance", ar: "الناتج الداخلي والنمو", dar: "PIB et croissance" }, url: "https://www.youtube.com/results?search_query=PIB+croissance+bac+economie" },
    ],
  },
  {
    slug: "eco-monnaie-2bac",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Monnaie et politique monétaire", ar: "النقود والسياسة النقدية", dar: "Monnaie et politique monétaire" },
    summary: { fr: "Fonctions de la monnaie, إبداع monétaire, banque centrale.", ar: "وظائف النقود، خلق النقود، البنك المركزي.", dar: "Fonctions de la monnaie, إبداع monétaire, banque centrale." },
    minutes: 6,
    module: "Macroéconomie",
    fiche: { fr: String.raw`- Fonctions de la monnaie : La monnaie remplit trois fonctions:
- Création monétaire : Les banques commerciales créent de la monnaie par le **crédit** (monnaie…
- Politique monétaire : La banque centrale (Bank Al-Maghrib) agit via:`, ar: String.raw`Fonctions de la monnaie, إبداع monétaire, banque centrale.` },
    chunks: [
      {
        title: "Fonctions de la monnaie",
        body: String.raw`La monnaie remplit trois fonctions:
- **Unité de compte**: mesure des valeurs.
- **Intermédiaire des échanges**: évite le troc.
- **Réserve de valeur**: conserve le pouvoir d'achat.

Qualités: durable, divisible, homogène, acceptée.`,
        checkpoint: {
          q: "La fonction 'réserve de valeur' permet:",
          options: ["d'échanger", "de mesurer", "d'épargner", "de produire"],
          answer: 2,
          explain: "Réserve de valeur = épargne.",
        },
      },
      {
        title: "Création monétaire",
        body: String.raw`Les banques commerciales créent de la monnaie par le **crédit** (monnaie scripturale).

Multiplicateur monétaire: $m = 1/r$ où $r$ est le taux de réserves obligatoires.

La banque centrale contrôle la masse monétaire.`,
        checkpoint: {
          q: "Si r = 10%, le multiplicateur est:",
          options: ["0,1", "10", "100", "1"],
          answer: 1,
          explain: "m = 1/0,1 = 10.",
        },
      },
      {
        title: "Politique monétaire",
        body: String.raw`La banque centrale (Bank Al-Maghrib) agit via:
- Taux directeur
- Réserves obligatoires
- Opérations d'open market

Politique **restrictive** (taux ↑) lutte contre l'inflation.
Politique **expansive** (taux ↓) relance l'activité.`,
        checkpoint: {
          q: "Pour lutter contre l'inflation, la banque centrale:",
          options: ["baisse le taux", "augmente le taux", "imprime plus", "supprime les réserves"],
          answer: 1,
          explain: "Taux ↑ ⇒ crédit ↓ ⇒ inflation ↓.",
        },
      },
    ],
    extra: [
      {
        q: "La monnaie scripturale est créée par:",
        options: ["l'État", "les banques commerciales", "les ménages", "les entreprises"],
        answer: 1,
        explain: "Crédit bancaire.",
      },
      {
        q: "Une politique expansive vise à:",
        options: ["réduire l'inflation", "relancer l'activité", "augmenter les impôts", "réduire les exportations"],
        answer: 1,
        explain: "Relance.",
      },
    ],
    videos: [
      { title: { fr: "Fonctions de la monnaie", ar: "وظائف النقود", dar: "Fonctions de la monnaie" }, url: "https://www.youtube.com/results?search_query=fonctions+monnaie+bac+economie" },
      { title: { fr: "Création monétaire", ar: "خلق النقود", dar: "Création monétaire" }, url: "https://www.youtube.com/results?search_query=creation+monetaire+bac" },
      { title: { fr: "Politique monétaire", ar: "السياسة النقدية", dar: "Politique monétaire" }, url: "https://www.youtube.com/results?search_query=politique+monetaire+bac+maroc" },
    ],
  },
  {
    slug: "eco-croissance-2bac",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Croissance et développement", ar: "النمو والتنمية", dar: "Croissance et développement" },
    summary: { fr: "Croissance économique, développement humain, mondialisation.", ar: "النمو الاقتصادي، التنمية البشرية، العولمة.", dar: "Croissance, développement, mondialisation." },
    minutes: 6,
    module: "Macroéconomie",
    fiche: { fr: String.raw`- Croissance économique : Croissance = augmentation durable de la production (PIB).
- Développement : Le **développement** = croissance + progrès social (santé, éducation, inégalités).
- Mondialisation : **Mondialisation**: intégration des économies (commerce, capitaux, information).`, ar: String.raw`Croissance, développement, mondialisation.` },
    chunks: [
      {
        title: "Croissance économique",
        body: String.raw`Croissance = augmentation durable de la production (PIB).

Facteurs: travail, capital, progrès technique (PGF).

Croissance **extensive** (plus de facteurs) vs **intensive** (meilleure productivité).`,
        checkpoint: {
          q: "Le progrès technique relève de la croissance:",
          options: ["extensive", "intensive", "nulle", "négative"],
          answer: 1,
          explain: "Intensive = productivité.",
        },
      },
      {
        title: "Développement",
        body: String.raw`Le **développement** = croissance + progrès social (santé, éducation, inégalités).

IDH (Indice de Développement Humain) combine: espérance de vie, éducation, revenu.

> Un pays peut croître sans se développer.`,
        checkpoint: {
          q: "L'IDH mesure:",
          options: ["le PIB seul", "santé, éducation, revenu", "l'inflation", "le chômage"],
          answer: 1,
          explain: "IDH = santé + éducation + revenu.",
        },
      },
      {
        title: "Mondialisation",
        body: String.raw`**Mondialisation**: intégration des économies (commerce, capitaux, information).

Opportunités: marchés, IDE, transfert de technologie.
Risques: dépendance, inégalités, crises contagieuses.

Maroc: accords de libre-échange, zones franches.`,
        checkpoint: {
          q: "Les IDE sont:",
          options: ["des impôts", "des investissements directs étrangers", "des exportations", "des prêts"],
          answer: 1,
          explain: "IDE = investissement direct étranger.",
        },
      },
    ],
    extra: [
      {
        q: "La croissance extensive utilise:",
        options: ["plus de facteurs", "meilleure productivité", "moins de travail", "moins de capital"],
        answer: 0,
        explain: "Extensive = quantité.",
      },
      {
        q: "Le développement inclut:",
        options: ["le PIB seulement", "le social et l'humain", "l'inflation", "les taux d'intérêt"],
        answer: 1,
        explain: "Social + humain.",
      },
    ],
    videos: [
      { title: { fr: "Croissance économique", ar: "النمو الاقتصادي", dar: "Croissance économique" }, url: "https://www.youtube.com/results?search_query=croissance+economique+bac" },
      { title: { fr: "Développement et IDH", ar: "التنمية وال指數", dar: "Développement et IDH" }, url: "https://www.youtube.com/results?search_query=developpement+IDH+bac" },
      { title: { fr: "Mondialisation", ar: "العولمة", dar: "Mondialisation" }, url: "https://www.youtube.com/results?search_query=mondialisation+bac+economie+maroc" },
    ],
  },

  // ===== GESTION =====
  {
    slug: "gestion-pcge-1bac",
    subject: "gestion",
    levels: ["1bac"],
    tracks: ["eco"],
    title: { fr: "Le plan comptable (PCGE)", ar: "الخطة المحاسبية (PCGE)", dar: "Le plan comptable (PCGE)" },
    summary: { fr: "Classes de comptes et enregistrement.", ar: "فئات الحسابات والتسجيل.", dar: "Classes de comptes et enregistrement." },
    minutes: 5,
    module: "Comptabilité",
    fiche: { fr: String.raw`- Le PCGE : Le **PCGE** (Plan Comptable Général de l'Entreprise) organise les comptes en 7 classes:
- Le bilan et le compte de résultat : **Bilan**: Actif = Passif (à un instant).
- La partie double : Toute opération s'enregistre au **débit** et au **crédit** pour le même…`, ar: String.raw`Classes de comptes et enregistrement.` },
    chunks: [
      {
        title: "Le PCGE",
        body: String.raw`Le **PCGE** (Plan Comptable Général de l'Entreprise) organise les comptes en 7 classes:

1. Financement permanent
2. Immobilisations
3. Stocks
4. Tiers
5. Financiers
6. Charges
7. Produits

Chaque compte a un numéro à 2+ chiffres.`,
        checkpoint: {
          q: "Les charges sont en classe:",
          options: ["6", "7", "5", "4"],
          answer: 0,
          explain: "Classe 6 = charges.",
        },
      },
      {
        title: "Le bilan et le compte de résultat",
        body: String.raw`**Bilan**: Actif = Passif (à un instant).

**Compte de résultat**: Produits - Charges = Résultat (sur une période).

Résultat positif = bénéfice ; négatif = perte.`,
        checkpoint: {
          q: "Le résultat est:",
          options: ["Actif - Passif", "Produits - Charges", "Charges - Produits", "Actif + Passif"],
          answer: 1,
          explain: "Produits - Charges.",
        },
      },
      {
        title: "La partie double",
        body: String.raw`Toute opération s'enregistre au **débit** et au **crédit** pour le même montant.

Débit = gauche, Crédit = droite.

Règle: Actif et charges augmentent au débit ; passif, capitaux et produits au crédit.`,
        checkpoint: {
          q: "Une augmentation de caisse se débite au:",
          options: ["crédit", "débit", "bilan", "résultat"],
          answer: 1,
          explain: "L'actif augmente au débit.",
        },
      },
    ],
    extra: [
      {
        q: "Le bilan est établi:",
        options: ["sur une période", "à un instant", "annuellement seulement", "jamais"],
        answer: 1,
        explain: "Photographie à un instant.",
      },
      {
        q: "Les produits sont en classe:",
        options: ["6", "7", "3", "2"],
        answer: 1,
        explain: "Classe 7 = produits.",
      },
    ],
    videos: [
      { title: { fr: "PCGE classes", ar: "فئات PCGE", dar: "PCGE classes" }, url: "https://www.youtube.com/results?search_query=PCGE+plan+comptable+bac+maroc" },
      { title: { fr: "Bilan et résultat", ar: "الميزانية والنتيجة", dar: "Bilan et résultat" }, url: "https://www.youtube.com/results?search_query=bilan+compte+resultat+bac" },
      { title: { fr: "Partie double", ar: "القسمة المزدوجة", dar: "Partie double" }, url: "https://www.youtube.com/results?search_query=partie+double+comptabilite+bac" },
    ],
  },
  {
    slug: "gestion-operations-1bac",
    subject: "gestion",
    levels: ["1bac"],
    tracks: ["eco"],
    title: { fr: "Opérations courantes", ar: "العمليات الجارية", dar: "Opérations courantes" },
    summary: { fr: "Achats, ventes, TVA et règlements.", ar: "المشتريات، المبيعات، TVA والتسوية.", dar: "Achats, ventes, TVA et règlements." },
    minutes: 5,
    module: "Gestion",
    fiche: { fr: String.raw`- Achats et ventes : **Achat**: débit compte 6 (charge) et crédit 4 (fournisseur) ou trésorerie.
- La TVA : TVA à décaisser = TVA collectée - TVA déductible.
- Règlements : Règlement client: débit trésorerie, crédit client.`, ar: String.raw`Achats, ventes, TVA et règlements.` },
    chunks: [
      {
        title: "Achats et ventes",
        body: String.raw`**Achat**: débit compte 6 (charge) et crédit 4 (fournisseur) ou trésorerie.

**Vente**: débit 4 (client) et crédit 7 (produit).

TVA collectée (vente) et TVA déductible (achat).`,
        checkpoint: {
          q: "Une vente à crédit débite:",
          options: ["la caisse", "le client", "le fournisseur", "la charge"],
          answer: 1,
          explain: "Client (créance) débit.",
        },
      },
      {
        title: "La TVA",
        body: String.raw`TVA = montant HT × taux.

TVA à décaisser = TVA collectée - TVA déductible.

Si collectée > déductible: dette envers l'État.
Si déductible > collectée: crédit de TVA.`,
        checkpoint: {
          q: "TVA collectée 1000, déductible 600. À décaisser:",
          options: ["400", "1600", "600", "1000"],
          answer: 0,
          explain: "1000-600=400.",
        },
      },
      {
        title: "Règlements",
        body: String.raw`Règlement client: débit trésorerie, crédit client.

Règlement fournisseur: débit fournisseur, crédit trésorerie.

L'escompte de règlement est une charge/produit financier.`,
        checkpoint: {
          q: "Encaissement client: on débite:",
          options: ["le client", "la trésorerie", "le fournisseur", "la charge"],
          answer: 1,
          explain: "Trésorerie débit.",
        },
      },
    ],
    extra: [
      {
        q: "La TVA est:",
        options: ["un impôt sur le revenu", "un impôt sur la consommation", "une charge", "un produit"],
        answer: 1,
        explain: "TVA = consommation.",
      },
      {
        q: "Le crédit de TVA survient quand:",
        options: ["collectée > déductible", "déductible > collectée", "égalité", "jamais"],
        answer: 1,
        explain: "Déductible > collectée.",
      },
    ],
    videos: [
      { title: { fr: "Achats et ventes", ar: "المشتريات والمبيعات", dar: "Achats et ventes" }, url: "https://www.youtube.com/results?search_query=achats+ventes+comptabilite+bac" },
      { title: { fr: "TVA", ar: "TVA", dar: "TVA" }, url: "https://www.youtube.com/results?search_query=TVA+bac+gestion+maroc" },
      { title: { fr: "Règlements", ar: "التسوية", dar: "Règlements" }, url: "https://www.youtube.com/results?search_query=reglements+comptabilite+bac" },
    ],
  },
  {
    slug: "gestion-inventaire-2bac",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Travaux d'inventaire", ar: "أعمال الجرد", dar: "Travaux d'inventaire" },
    summary: { fr: "Amortissements, provisions, régularisation.", ar: "الإهلاك، المخصصات، التسوية.", dar: "Amortissements, provisions, régularisation." },
    minutes: 6,
    module: "Comptabilité",
    fiche: { fr: String.raw`- Amortissement : L'**amortissement** répartit le coût d'une immobilisation sur sa durée d'usage.
- Provisions : Une **provision** est une charge probable (risque).
- Régularisation : Les **charges/produits constatés d'avance** et **à payer** ajustent la période.`, ar: String.raw`Amortissements, provisions, régularisation.` },
    chunks: [
      {
        title: "Amortissement",
        body: String.raw`L'**amortissement** répartit le coût d'une immobilisation sur sa durée d'usage.

Linéaire: $A = \frac{V}{n}$ par an.

Débit: charge d'amortissement (68) et crédit: amortissement cumulé (28).`,
        checkpoint: {
          q: "Une machine de 10000 sur 5 ans: amortissement annuel:",
          options: ["2000", "5000", "1000", "500"],
          answer: 0,
          explain: "10000/5 = 2000.",
        },
      },
      {
        title: "Provisions",
        body: String.raw`Une **provision** est une charge probable (risque).

On débite une charge et on crédite un compte de provision (classe 4 ou 5).

Exemple: provision pour créances douteuses.`,
        checkpoint: {
          q: "Une provision est:",
          options: ["un produit", "une charge probable", "un actif", "un passif définitif"],
          answer: 1,
          explain: "Charge probable.",
        },
      },
      {
        title: "Régularisation",
        body: String.raw`Les **charges/produits constatés d'avance** et **à payer** ajustent la période.

CCA: charge payée mais concernant l'exercice suivant (actif).
PCA: charge de l'exercice mais payée plus tard (passif).`,
        checkpoint: {
          q: "Une CCA est:",
          options: ["un passif", "un actif", "une charge", "un produit"],
          answer: 1,
          explain: "CCA = actif.",
        },
      },
    ],
    extra: [
      {
        q: "L'amortissement linéaire répartit:",
        options: ["le coût total", "les produits", "les dettes", "les créances"],
        answer: 0,
        explain: "Coût sur la durée.",
      },
      {
        q: "La provision pour créances douteuses est:",
        options: ["un produit", "une charge", "un actif", "un passif"],
        answer: 1,
        explain: "Charge probable.",
      },
    ],
    videos: [
      { title: { fr: "Amortissements", ar: "الإهلاك", dar: "Amortissements" }, url: "https://www.youtube.com/results?search_query=amortissement+bac+gestion" },
      { title: { fr: "Provisions", ar: "المخصصات", dar: "Provisions" }, url: "https://www.youtube.com/results?search_query=provisions+bac+comptabilite" },
      { title: { fr: "Régularisation", ar: "التسوية", dar: "Régularisation" }, url: "https://www.youtube.com/results?search_query=regularisation+bac+gestion" },
    ],
  },
  {
    slug: "gestion-couts-2bac",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Comptabilité de gestion (coûts)", ar: "المحاسبة التسييرية (التكاليف)", dar: "Comptabilité de gestion (coûts)" },
    summary: { fr: "Coût de revient, charges directes/indirectes.", ar: "تكلفة الإنتاج، التكاليف المباشرة/غير المباشرة.", dar: "Coût de revient, charges directes/indirectes." },
    minutes: 6,
    module: "Comptabilité",
    fiche: { fr: String.raw`- Coût de revient : Le **coût de revient** d'un produit = coût d'achat + frais de transport +…
- Charges directes et indirectes : **Directes**: liées directement au produit (matières premières…
- Seuil de rentabilité : Le **seuil de rentabilité** est le chiffre d'affaires à partir duquel…`, ar: String.raw`Coût de revient, charges directes/indirectes.` },
    chunks: [
      {
        title: "Coût de revient",
        body: String.raw`Le **coût de revient** d'un produit = coût d'achat + frais de transport + autres charges.

Coût unitaire = coût total / quantité produite.

Il sert à fixer le prix de vente.`,
        checkpoint: {
          q: "Coût total 5000 pour 100 unités. Coût unitaire:",
          options: ["50", "500", "5", "5000"],
          answer: 0,
          explain: "5000/100 = 50.",
        },
      },
      {
        title: "Charges directes et indirectes",
        body: String.raw`**Directes**: liées directement au produit (matières premières, main-d'œuvre directe).

**Indirectes**: réparties (loyer, électricité, direction).

Répartition par clés: surface, effectifs, heures machine.`,
        checkpoint: {
          q: "Le loyer de l'usine est une charge:",
          options: ["directe", "indirecte", "produit", "neutre"],
          answer: 1,
          explain: "Indirecte (répartie).",
        },
      },
      {
        title: "Seuil de rentabilité",
        body: String.raw`Le **seuil de rentabilité** est le chiffre d'affaires à partir duquel l'entreprise ne perd plus.

$SR = \frac{\text{charges fixes}}{1 - \frac{\text{charges variables}}{CA}}$ (taux de marge).

Au-delà du SR: bénéfice.`,
        checkpoint: {
          q: "Si charges fixes augmentent, le seuil de rentabilité:",
          options: ["baisse", "augmente", "ne change pas", "s'annule"],
          answer: 1,
          explain: "Charges fixes ↑ ⇒ SR ↑.",
        },
      },
    ],
    extra: [
      {
        q: "Le coût de revient sert à:",
        options: ["calculer l'impôt", "fixer le prix", "payer les salaires", "amortir"],
        answer: 1,
        explain: "Prix de vente.",
      },
      {
        q: "Les charges variables varient avec:",
        options: ["la production", "le temps", "le capital", "le loyer"],
        answer: 0,
        explain: "Avec la production.",
      },
    ],
    videos: [
      { title: { fr: "Coût de revient", ar: "تكلفة الإنتاج", dar: "Coût de revient" }, url: "https://www.youtube.com/results?search_query=cout+revient+bac+gestion" },
      { title: { fr: "Charges directes/indirectes", ar: "التكاليف المباشرة", dar: "Charges directes/indirectes" }, url: "https://www.youtube.com/results?search_query=charges+directes+indirectes+bac" },
      { title: { fr: "Seuil de rentabilité", ar: "عتبة Rentabilité", dar: "Seuil de rentabilité" }, url: "https://www.youtube.com/results?search_query=seuil+rentabilite+bac+gestion" },
    ],
  },
  {
    slug: "gestion-budgets-2bac",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Les budgets", ar: "الميزانيات", dar: "Les budgets" },
    summary: { fr: "Budget de trésorerie, d'exploitation, financier.", ar: "ميزانية الخزينة، الاستغلال، المالية.", dar: "Budget de trésorerie, d'exploitation, financier." },
    minutes: 6,
    module: "Finance",
    fiche: { fr: String.raw`- Budget d'exploitation : Le **budget d'exploitation** prévoit les charges et produits…
- Budget de trésorerie : Le **budget de trésorerie** prévoit les encaissements et décaissements.
- Budget financier : Le **budget financier** synthétise: investissements, financements…`, ar: String.raw`Budget de trésorerie, d'exploitation, financier.` },
    chunks: [
      {
        title: "Budget d'exploitation",
        body: String.raw`Le **budget d'exploitation** prévoit les charges et produits d'exploitation.

Résultat d'exploitation prévu = produits - charges d'exploitation.

Il anticipe la rentabilité.`,
        checkpoint: {
          q: "Le budget d'exploitation concerne:",
          options: ["les investissements", "l'exploitation courante", "la trésorerie", "les dettes"],
          answer: 1,
          explain: "Exploitation courante.",
        },
      },
      {
        title: "Budget de trésorerie",
        body: String.raw`Le **budget de trésorerie** prévoit les encaissements et décaissements.

Solde final = solde initial + encaissements - décaissements.

Permet d'anticiper les besoins de financement.`,
        checkpoint: {
          q: "Si décaissements > encaissements, le solde:",
          options: ["augmente", "diminue", "reste", "s'annule"],
          answer: 1,
          explain: "Solde diminue.",
        },
      },
      {
        title: "Budget financier",
        body: String.raw`Le **budget financier** synthétise: investissements, financements, remboursements.

Il détermine le besoin de financement externe (BFE) ou la capacité de financement.

Un BFE positif = besoin de fonds.`,
        checkpoint: {
          q: "Un BFE positif signifie:",
          options: ["excédent de trésorerie", "besoin de fonds", "bénéfice", "perte"],
          answer: 1,
          explain: "Besoin de financement.",
        },
      },
    ],
    extra: [
      {
        q: "Le budget de trésorerie prévoit:",
        options: ["les produits", "les encaissements/décaissements", "les amortissements", "les provisions"],
        answer: 1,
        explain: "Encaissements/décaissements.",
      },
      {
        q: "Le BFE est:",
        options: ["un bénéfice", "un besoin de fonds", "une charge", "un produit"],
        answer: 1,
        explain: "Besoin de financement externe.",
      },
    ],
    videos: [
      { title: { fr: "Budget d'exploitation", ar: "ميزانية الاستغلال", dar: "Budget d'exploitation" }, url: "https://www.youtube.com/results?search_query=budget+exploitation+bac+gestion" },
      { title: { fr: "Budget de trésorerie", ar: "ميزانية الخزينة", dar: "Budget de trésorerie" }, url: "https://www.youtube.com/results?search_query=budget+tresorerie+bac" },
      { title: { fr: "Budget financier", ar: "الميزانية المالية", dar: "Budget financier" }, url: "https://www.youtube.com/results?search_query=budget+financier+bac+gestion" },
    ],
  },
];
