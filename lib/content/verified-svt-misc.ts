import { SRC_REF, type VerifiedPackEntry } from "./verified-math";

export const VERIFIED_SVT: Record<string, VerifiedPackEntry> = {
  "svt-nature-et-expression-de-l-information-genetique": {
    fr: String.raw`- **Support de l'information génétique :** l'ADN, molécule en double hélice formée de deux brins complémentaires antiparallèles.
- **Réplication :** semi-conservative, lieu : noyau (interphase) ; chaque brin parental sert de matrice.
- **Transcription :** copie d'un brin d'ADN en ARNm par l'ARN polymérase dans le noyau.
- **Traduction :** lecture des codons de l'ARNm par les ribosomes ; chaque codon (3 bases) code un acide aminé.
- **Code génétique :** universel, dégénéré (plusieurs codons pour un même acide aminé) et non chevauchant.
- **Piège du Bac :** l'ADN contient la base thymine (T) et l'ARN l'uracile (U) ; A s'apparie avec T (ou U) et G avec C.`,
    ar: String.raw`- **حامل المعلومة الوراثية:** الـ ADN، جزيئة ذات لولب مزدوج مكونة من سلسلتين متكاملتين ومتضادتي الاتجاه.
- **التضاعف:** نصف محافظ، مكانه: النواة (الطور البيني)؛ كل سلسلة أصلية تشكل قالباً.
- **الاستنساخ:** نسخ سلسلة من الـ ADN إلى ARNm بواسطة أنزيم ARN بوليميراز داخل النواة.
- **الترجمة:** قراءة الرامزات على مستوى ARNm بواسطة الريبوزومات؛ كل رامزة (3 قواعد) تشفر لحمض أميني.
- **الشيفرة الوراثية:** شاملة، متعددة (عدة رامزات لنفس الحمض الأميني) وغير متداخلة.
- **فخ في الامتحان:** الـ ADN يحتوي على قاعدة الثيمين (T) والـ ARN على اليوراسيل (U)؛ A يرتبط بـ T (أو U) وG يرتبط بـ C.`,
    sourceLabel: SRC_REF,
  },
  "svt-transmission-de-l-information-genetique-et-genie-genetique": {
    fr: String.raw`- **Méiose :** deux divisions successives donnant 4 cellules haploïdes ($n$) à partir d'une cellule diploïde ($2n$).
- **Brassage interchromosomique :** séparation aléatoire des chromosomes homologues en anaphase I.
- **Brassage intrachromosomique :** crossing-over en prophase I entre chromatides homologues.
- **Lois de Mendel :** dominance/récessivité (monohybridisme) et ségrégation indépendante (dihybridisme) si les gènes sont sur des chromosomes différents.
- **Hérédité liée au sexe :** un gène porté par X s'exprime chez le garçon même s'il est récessif (XY).
- **Piège du Bac :** un test-cross (croisement avec un récessif homozygote) révèle les gamètes du parent testé.`,
    ar: String.raw`- **الانقسام المنصف:** انقسامان متتاليان يعطيان 4 خلايا أحادية الصيغة الصبغية ($n$) انطلاقاً من خلية ثنائية الصيغة الصبغية ($2n$).
- **التمازج بين الصبغيات:** توزيع الصبغيات المتماثلة عشوائياً في الطور الانفصالي الأول.
- **التمازج داخل الصبغي:** العبور في الطور التمهيدي الأول بين الصبغيات المتماثلة.
- **قانونا مندل:** السيادة/التنحي (أحادي الهجين) والتوزيع الحر (ثنائي الهجين) إذا كان المورثان محمولين على صبغيين مختلفين.
- **الوراثة المرتبطة بالجنس:** المورث المحمول على X يعبر عند الابن حتى إذا كان متنحياً (XY).
- **فخ في الامتحان:** التزاوج الاختباري (مع متنحٍ متماثل) يكشف أمشاج الأب المختبر.`,
    sourceLabel: SRC_REF,
  },
  "svt-immunologie": {
    fr: String.raw`- **Immunité innée :** barrières naturelles (peau, muqueuses) et réaction inflammatoire rapide, non spécifique.
- **Immunité acquise :** spécifique et à mémoire ; réponse humorale (lymphocytes B, anticorps) et cellulaire (lymphocytes T cytotoxiques).
- **Anticorps :** molécule en Y formée de deux chaînes lourdes et deux chaînes légères, avec deux sites de fixation de l'antigène.
- **Réponse humorale :** les plasmocytes sécrètent des anticorps qui forment le complexe immun antigène-anticorps, ensuite éliminé par phagocytose.
- **VIH / SIDA :** le VIH infecte les lymphocytes T4 ; sa destruction affaiblit progressivement la réponse immunitaire.
- **Piège du Bac :** la vaccination est préventive, la sérothérapie est curative et immédiate mais sans mémoire.`,
    ar: String.raw`- **المناعة الطبيعية:** حواجز طبيعية (الجلد، الأغشية المخاطية) واستجابة التهابية سريعة غير نوعية.
- **المناعة المكتسبة:** نوعية وذات ذاكرة؛ الاستجابة الخلطية (لمفاويات B، أجسام مضادة) والخلوية (لمفاويات T السامة).
- **الجسم المضاد:** جزيئة على شكل Y مكونة من سلسلتين ثقيلتين وسلسلتين خفيفتين، بها موقعان لتثبيت المحدد المستضدي.
- **الاستجابة الخلطية:** البلازميات تفرز أجساماً مضادة تشكل المعقد المناعي (مستضد-جسم مضاد) ثم يتم التخلص منه بالبلعمة.
- **فيروس السيدا VIH:** يصيب اللمفاويات T4؛ تدميرها يضعف الاستجابة المناعية تدريجياً.
- **فخ في الامتحان:** التلقيح وقائي، أما المصل علاجي وفوري لكن دون ذاكرة مناعية.`,
    sourceLabel: SRC_REF,
    extraFr: [
      {
        q: "Les cellules qui sécrètent les anticorps sont :",
        options: ["les lymphocytes T cytotoxiques", "les plasmocytes (lymphocytes B différenciés)", "les macrophages", "les hématies"],
        answer: 1,
        explain: "Après activation par un antigène, les lymphocytes B se multiplient et se différencient en plasmocytes. Ce sont les plasmocytes qui produisent et libèrent les anticorps spécifiques dans le milieu extracellulaire.",
      },
      {
        q: "La vaccination protège durablement parce qu'elle :",
        options: ["apporte des anticorps prêts à l'emploi", "détruit directement le virus dans le sang", "crée une mémoire immunitaire", "empêche la pénétration de l'antigène par la peau"],
        answer: 2,
        explain: "La vaccination introduit un antigène atténué ou inoffensif. L'organisme produit une réponse primaire et garde des cellules mémoire : lors d'un contact réel, la réponse secondaire est plus rapide et plus intense. L'apport direct d'anticorps est la sérothérapie.",
      },
    ],
    extraAr: [
      {
        q: "الخلايا التي تفرز الأجسام المضادة هي:",
        options: ["اللمفاويات T السامة", "البلازميات (لمفاويات B المتمايزة)", "البلعميات", "الكريات الحمراء"],
        answer: 1,
        explain: "بعد تنشيطها بالمستضد تتكاثر اللمفاويات B وتتمايز إلى بلازميات. البلازميات هي التي تنتج وتفرز الأجسام المضادة النوعية في الوسط خارج الخلوي.",
      },
      {
        q: "التلقيح يقي من الأمراض لمدة طويلة لأنه:",
        options: ["يوفر أجساماً مضادة جاهزة", "يدمر الفيروس مباشرة في الدم", "ينشئ ذاكرة مناعية", "يمنع دخول المستضد عبر الجلد"],
        answer: 2,
        explain: "يُدخل التلقيح مستضداً ضعيفاً أو غير خطير، فينتج الجسم استجابة أولية ويحتفظ بخلايا ذاكرة. عند التماس حقيقي تكون الاستجابة الثانية أسرع وأقوى. إعطاء الأجسام المضادة مباشرة هو المصل.",
      },
    ],
  },
  "svt-utilisation-matieres-2bac": {
    fr: String.raw`- **Réaction photosynthétique :** $6CO_2+6H_2O \to C_6H_{12}O_6+6O_2$ grâce à l'énergie lumineuse et la chlorophylle.
- **Phases :** phase claire dans les thylakoïdes (production d'ATP et de NADPH) et cycle de Calvin dans le stroma (fixation du $CO_2$).
- **Facteurs limitants :** intensité lumineuse, concentration en $CO_2$, température et eau.
- **Respiration cellulaire :** dégradation du glucose en présence d'$O_2$ avec production d'ATP, de $CO_2$ et d'$H_2O$.
- **Piège du Bac :** la photosynthèse se fait au niveau des chloroplastes, la respiration au niveau des mitochondries et du cytoplasme.`,
    ar: String.raw`- **تفاعل التمثيل الضوئي:** $6CO_2+6H_2O \to C_6H_{12}O_6+6O_2$ بفضل الطاقة الضوئية واليخضور.
- **المرحلتان:** المرحلة الضوئية في التيلاكويدات (إنتاج ATP وNADPH) وحلقة كالفن في الستروما (تثبيت $CO_2$).
- **العوامل المحددة:** شدة الضوء وتركيز $CO_2$ ودرجة الحرارة والماء.
- **التنفس الخلوي:** تفكيك الغلوكوز بوجود $O_2$ مع إنتاج ATP و$CO_2$ و$H_2O$.
- **فخ في الامتحان:** التمثيل الضوئي يحدث في الصانعات الخضراء والتنفس في المتقدرات والسيتوبلازم.`,
    sourceLabel: SRC_REF,
  },
};
