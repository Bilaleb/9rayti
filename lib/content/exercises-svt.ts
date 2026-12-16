import type { ExerciseFiliere, ExerciseItem } from "../types";
import { buildExercises, T, type LessonExerciseSpec } from "./exercise-kit";

const SVT2: ExerciseFiliere[] = ["pc", "svt"];
const SVTONLY: ExerciseFiliere[] = ["svt"];
const SVT1: ExerciseFiliere[] = ["sm", "sciExp"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "svt-utilisation-matieres-2bac",
    subject: "svt",
    level: "2bac",
    filieres: SVT2,
    easy: {
      title: T("Respiration cellulaire et bilan énergétique", "التنفس الخلوي والحصيلة الطاقية"),
      statement: T(
String.raw`La respiration cellulaire dégrade le glucose en présence de dioxygène.
1. Écrire l'équation bilan de la respiration cellulaire.
2. Comparer le rendement énergétique de la respiration et de la fermentation (nombre d'ATP produits par molécule de glucose).
3. Sachant que la respiration d'une mole de glucose libère environ $2\,870\\ \\mathrm{kJ}$, calculer l'énergie libérée par la respiration de $0{,}18\\ \\mathrm{g}$ de glucose ($M=180\\ \\mathrm{g/mol}$).
4. Expliquer pourquoi la respiration est plus rentable que la fermentation pour une cellule.`,
        String.raw`التنفس الخلوي يفكك الغلوكوز في وجود ثنائي الأكسجين.
1. اكتب المعادلة الحصيلة للتنفس الخلوي.
2. قارن المردود الطاقي للتنفس والتخمر (عدد جزيئات ATP المنتجة لكل جزيئة غلوكوز).
3. إذا علمت أن تنفس مول واحد من الغلوكوز يحرر حوالي $2\,870\\ \\mathrm{kJ}$، احسب الطاقة المحررة من تنفس $0{,}18\\ \\mathrm{g}$ من الغلوكوز ($M=180\\ \\mathrm{g/mol}$).
4. اشرح لماذا يكون التنفس أكثر مردودية من التخمر بالنسبة للخلية.`
      ),
      hints: [
        T("Respiration : glucose + dioxygène → dioxyde de carbone + eau + ATP.", "التنفس: غلوكوز + ثنائي الأكسجين ← ثنائي أكسيد الكربون + ماء + ATP."),
        T("La respiration produit 36 à 38 ATP contre 2 ATP pour la fermentation.", "التنفس ينتج 36 إلى 38 ATP مقابل 2 ATP للتخمر."),
      ],
      solution: T(
String.raw`1. $C_6H_{12}O_6+6O_2\\rightarrow6CO_2+6H_2O+\\text{énergie (ATP)}$.
2. La respiration aérobie produit 36 à 38 ATP par glucose, contre seulement 2 ATP pour la fermentation : la respiration est beaucoup plus rentable.
3. $n=\\dfrac{0{,}18}{180}=1{,}0\\times10^{-3}\\ \\mathrm{mol}$, donc $E=10^{-3}\\times2\\,870=2{,}87\\ \\mathrm{kJ}$.
4. La respiration oxyde complètement le glucose en CO₂ et H₂O : elle libère toute l'énergie chimique du substrat et la convertit en ATP via la chaîne respiratoire mitochondriale. La fermentation s'arrête à des produits encore énergétiques (lactate, éthanol) et ne produit que 2 ATP.`,
        String.raw`1. $C_6H_{12}O_6+6O_2\\rightarrow6CO_2+6H_2O+\\text{طاقة (ATP)}$.
2. التنفس الهوائي ينتج 36 إلى 38 ATP لكل غلوكوز مقابل 2 ATP فقط للتخمر.
3. $n=\\dfrac{0{,}18}{180}=1{,}0\\times10^{-3}\\ \\mathrm{mol}$ إذن $E=2{,}87\\ \\mathrm{kJ}$.
4. التنفس يؤكسد الغلوكوز كلياً إلى CO₂ وH₂O فتتحول كل الطاقة إلى ATP، بينما يتوقف التخمر عند نواتج ما تزال غنية بالطاقة.`
      ),
    },
    medium: {
      title: T("Exploitation de documents : quotient respiratoire", "استثمار وثائق: حاصل التنفس"),
      statement: T(
String.raw`On place une suspension de levures dans une enceinte fermée contenant du glucose. On mesure les échanges gazeux pendant $30\\ \\mathrm{min}$ : $2{,}4\\ \\mathrm{mmol}$ de $O_2$ consommé et $2{,}4\\ \\mathrm{mmol}$ de $CO_2$ rejeté.
1. Calculer le quotient respiratoire $QR=\\dfrac{n(CO_2\\text{ rejeté})}{n(O_2\\text{ consommé})}$.
2. En déduire la nature du substrat respiré et le type de métabolisme.
3. Écrire l'équation bilan du métabolisme mis en évidence.
4. Calculer la quantité de glucose consommée et le nombre de moles d'ATP produites (on admettra 38 ATP par glucose).`,
        String.raw`نضع معلق خمائر في وعاء مغلق يحتوي على الغلوكوز. نقيس التبادلات الغازية خلال $30\\ \\mathrm{min}$: استهلاك $2{,}4\\ \\mathrm{mmol}$ من $O_2$ وإنتاج $2{,}4\\ \\mathrm{mmol}$ من $CO_2$.
1. احسب حاصل التنفس $QR=\\dfrac{n(CO_2)}{n(O_2)}$.
2. استنتج طبيعة المادة المُتنفسة ونوع الاستقلاب.
3. اكتب المعادلة الحصيلة للاستقلاب المُثبت.
4. احسب كمية الغلوكوز المستهلكة وعدد مولات ATP المنتجة (نعتبر 38 ATP لكل غلوكوز).`
      ),
      hints: [
        T("$QR=1$ caractérise le catabolisme des glucides ; $QR\\approx0{,}7$ celui des lipides.", "$QR=1$ يميز هدم الغلوكيدات؛ $QR\\approx0{,}7$ يميز الليبيدات."),
      ],
      solution: T(
String.raw`1. $QR=\\dfrac{2{,}4}{2{,}4}=1{,}0$.
2. Un $QR$ égal à 1 indique que le substrat respiré est un glucide (le glucose) et que le métabolisme est la respiration aérobie (consommation de $O_2$).
3. $C_6H_{12}O_6+6O_2\\rightarrow6CO_2+6H_2O+38\\ \\text{ATP}$.
4. $n(O_2)=6n(\\text{glucose})$, donc $n(\\text{glucose})=\\dfrac{2{,}4}{6}=0{,}40\\ \\mathrm{mmol}$. $n(ATP)=0{,}40\\times38=15{,}2\\ \\mathrm{mmol}$ d'ATP.`,
        String.raw`1. $QR=\\dfrac{2{,}4}{2{,}4}=1{,}0$.
2. $QR=1$ يعني أن المادة المُتنفسة سكرية وأن الاستقلاب هو التنفس الهوائي.
3. $C_6H_{12}O_6+6O_2\\rightarrow6CO_2+6H_2O+38\\ \\text{ATP}$.
4. $n(\\text{غلوكوز})=\\dfrac{2{,}4}{6}=0{,}40\\ \\mathrm{mmol}$ ومنه $n(ATP)=0{,}40\\times38=15{,}2\\ \\mathrm{mmol}$.`
      ),
    },
    hard: {
      title: T("Synthèse : voies de régénération de l'ATP lors d'un exercice musculaire", "تركيب: مسالك تجديد ATP أثناء مجهود عضلي"),
      statement: T(
String.raw`Lors d'un exercice musculaire intense, on suit l'évolution de la concentration musculaire d'ATP, de phosphocréatine, de lactate et la consommation d'oxygène.
- Document 1 : les réserves d'ATP musculaire sont épuisées en 2 à 3 s d'effort maximal.
- Document 2 : la phosphocréatine est consommée pendant les 10 premières secondes et permet de régénérer l'ATP.
- Document 3 : après 30 s d'effort intense, le lactate s'accumule puis disparaît lentement pendant la récupération, période où la consommation d'oxygène reste élevée (dette d'oxygène).

1. Recenser les voies de régénération de l'ATP en fonction de la durée de l'effort.
2. Écrire l'équation de la voie anaérobie lactique et celle de la respiration.
3. Expliquer l'accumulation du lactate, sa disparition pendant la récupération et la notion de dette d'oxygène.
4. Expliquer pourquoi un effort long et modéré (marathon) est principalement couvert par la respiration.`,
        String.raw`أثناء مجهود عضلي شديد نتتبع تغير تركيز ATP والعفن الفوسفوري واللاكتات في العضلة واستهلاك الأكسجين.
- وثيقة 1: مخزون ATP العضلي يُستنفد في 2 إلى 3 ثوان من الجهد الأقصى.
- وثيقة 2: يُستهلك العفن الفوسفوري خلال أول 10 ثوان ويسمح بتجديد ATP.
- وثيقة 3: بعد 30 ثانية من الجهد الشديد يتراكم اللاكتات ثم يختفي ببطء أثناء الاسترجاع الذي يبقى فيه استهلاك الأكسجين مرتفعاً (دين الأكسجين).

1. أحصِ مسالك تجديد ATP حسب مدة المجهود.
2. اكتب معادلة المسلك اللاهوائي اللبني ومعادلة التنفس.
3. اشرح تراكم اللاكتات واختفاءه أثناء الاسترجاع ومفهوم دين الأكسجين.
4. اشرح لماذا يُغطى مجهود طويل ومعتدل (ماراطون) أساساً بالتنفس.`
      ),
      hints: [
        T("Trois voies : phosphocréatine (quelques secondes), fermentation lactique (quelques dizaines de secondes), respiration (effort prolongé).", "ثلاثة مسالك: العفن الفوسفوري (ثوان)، التخمر اللبني (عشرات الثواني)، التنفس (جهد مطول)."),
        T("Le lactate est oxydé pendant la récupération ; les mitochondries consomment l'oxygène supplémentaire.", "يتأكسد اللاكتات أثناء الاسترجاع وتستهلك الميتوكوندريا الأكسجين الإضافي."),
      ],
      solution: T(
String.raw`1. Les voies se succèdent : (a) utilisation directe de l'ATP stocké (2-3 s) ; (b) régénération par la phosphocréatine (jusqu'à ~10 s) ; (c) voie anaérobie lactique (20-60 s) ; (d) respiration mitochondriale (effort prolongé).
2. Voie lactique : $C_6H_{12}O_6\\rightarrow2\\ \\text{acide lactique}+2\\ \\text{ATP}$. Respiration : $C_6H_{12}O_6+6O_2\\rightarrow6CO_2+6H_2O+36\\text{ à }38\\ \\text{ATP}$.
3. En anaérobiose relative, le pyruvate est réduit en lactate qui s'accumule et contribue à la fatigue. Pendant la récupération, le lactate est transporté vers le foie et les muscles où il est oxydé et recyclé (cycle de Cori) ; cette oxydation et la reconstitution des réserves consomment l'oxygène supplémentaire : c'est la dette d'oxygène.
4. Pour un effort long et modéré, l'apport d'oxygène est suffisant : la respiration mitochondriale fournit beaucoup plus d'ATP par glucose (36-38 ATP) et peut utiliser les lipides, sans accumulation de lactate.`,
        String.raw`1. المسالك: استعمال ATP المخزن (2-3 ثوان)؛ ثم العفن الفوسفوري (حوالي 10 ثوان)؛ ثم التخمر اللبني (20-60 ثانية)؛ ثم التنفس الميتوكوندري للمجهود الطويل.
2. المسلك اللبني: $C_6H_{12}O_6\\rightarrow2\\ \\text{حمض لبني}+2\\ \\text{ATP}$؛ التنفس: $C_6H_{12}O_6+6O_2\\rightarrow6CO_2+6H_2O+36\\text{-}38\\ \\text{ATP}$.
3. يتراكم اللاكتات ثم يتأكسد ويُعاد استعماله أثناء الاسترجاع (دورة كوري)، ويستهلك الأكسجين الإضافي لتكوين الاحتياطات: هذا هو دين الأكسجين.
4. في الجهد الطويل المعتدل يكون الأكسجين كافياً فتعطي الميتوكوندريا مردوداً أكبر (36-38 ATP) دون تراكم اللاكتات.`
      ),
    },
  },
  {
    slug: "svt-nature-et-expression-de-l-information-genetique",
    subject: "svt",
    level: "2bac",
    filieres: SVT2,
    easy: {
      title: T("Transcription et traduction d'un gène", "الاستنساخ والترجمة لمورثة"),
      statement: T(
String.raw`On considère le brin codant d'un gène : $3'$ ... ATG GGC TTA ... $5'$ (sens de lecture $5'\\rightarrow3'$ : ATG GGC TTA).
1. Définir la transcription et la traduction.
2. Écrire la séquence de l'ARNm correspondante.
3. À l'aide du code génétique, donner la séquence des acides aminés : AUG = Met, GGC = Gly, UUA = Leu.
4. Écrire les anticodons des ARNt qui portent ces acides aminés.`,
        String.raw`نعتبر السلسلة المرمزة لمورثة: $5'\\rightarrow3'$: ATG GGC TTA.
1. عرف الاستنساخ والترجمة.
2. اكتب تتابع ARNm الموافق.
3. باستعمال الشفرة الوراثية أعط تتابع الأحماض الأمينية: AUG = Met، GGC = Gly، UUA = Leu.
4. اكتب مضادات الشفرات لـARNt التي تحمل هذه الأحماض الأمينية.`
      ),
      hints: [
        T("L'ARNm est complémentaire du brin matrice et identique au brin codant avec U à la place de T.", "ARNm متمم لسلسلة القالب ومماثل للسلسلة المرمزة مع U بدل T."),
      ],
      solution: T(
String.raw`1. La transcription est la synthèse d'un ARNm à partir du brin matrice de l'ADN dans le noyau. La traduction est la synthèse d'une chaîne polypeptidique à partir de l'ARNm sur les ribosomes.
2. ARNm : $5'$ ... AUG GGC UUA ... $3'$.
3. Séquence peptidique : Met – Gly – Leu.
4. Anticodons des ARNt : UAC (pour AUG), CCG (pour GGC), AAU (pour UUA).`,
        String.raw`1. الاستنساخ هو تركيب ARNm انطلاقاً من سلسلة قالب الـADN في النواة. الترجمة هي تركيب سلسلة ببتيدية انطلاقاً من ARNm على مستوى الريبوزومات.
2. ARNm: AUG GGC UUA.
3. متتالية الببتيد: Met – Gly – Leu.
4. مضادات الشفرات: UAC وCCG وAAU.`
      ),
    },
    medium: {
      title: T("Mutation par substitution et conséquence sur le peptide", "طفرة بالاستبدال وأثرها على الببتيد"),
      statement: T(
String.raw`La séquence d'ARNm normale d'un peptide est : AUG–GGC–UUA–CGU–UAA (codons : GGC = Gly, GAC = Asp, UUA = Leu, CGU = Arg, UAA = arrêt).
Une mutation remplace le codon GGC par GAC.
1. Identifier le type de mutation.
2. Déterminer la séquence peptidique normale et celle du peptide muté.
3. Expliquer l'origine d'une telle mutation et son effet sur la protéine.
4. Une seconde mutation transforme UUA en UAA. Quel serait son effet ?`,
        String.raw`تتابع ARNm العادي لببتيد هو: AUG–GGC–UUA–CGU–UAA (الشفرات: GGC = Gly، GAC = Asp، UUA = Leu، CGU = Arg، UAA = توقف).
طفرة تستبدل الشفرة GGC بـGAC.
1. حدد نوع الطفرة.
2. حدد تتابع الببتيد العادي وتتابع الببتيد المطفر.
3. اشرح أصل هذه الطفرة وأثرها على البروتين.
4. طفرة ثانية تحول UUA إلى UAA. ما أثرها؟`
      ),
      hints: [
        T("Une seule base remplacée dans l'ADN conduit à un codon modifié.", "قاعدة واحدة تُستبدل في الـADN تؤدي إلى شفرة مغيرة."),
      ],
      solution: T(
String.raw`1. C'est une substitution d'une base (G → A) dans l'ARNm, donc une mutation ponctuelle.
2. Peptide normal : Met–Gly–Leu–Arg (UAA = codon stop). Peptide muté : Met–Asp–Leu–Arg.
3. La mutation provient d'une erreur de réplication de l'ADN ou d'un agent mutagène (radiation, agent chimique). Un acide aminé est remplacé par un autre (mutation faux-sens) : la protéine peut perdre sa fonction si l'acide aminé touché est essentiel.
4. UUA → UAA crée un codon stop prématuré (mutation non-sens) : la traduction s'arrête, le peptide est tronqué (Met–Gly) et généralement inactif.`,
        String.raw`1. إنها استبدال قاعدة (G ← A) في ARNm، أي طفرة نقطية.
2. الببتيد العادي: Met–Gly–Leu–Arg؛ المطفر: Met–Asp–Leu–Arg.
3. الطفرة ناتجة عن خطأ أثناء تضاعف الـADN أو عن مطفر. تغير حمض أميني واحد قد يفقد البروتين وظيفته (طفرة سوء المعنى).
4. تحول UUA إلى UAA ينتج شفرة توقف مبكرة (طفرة لا معنى لها) فيتوقف الترجمة وينتج ببتيد مقطوع غير وظيفي.`
      ),
    },
    hard: {
      title: T("Cas de la drépanocytose : de la mutation au phénotype", "حالة فقر الدم المنجلي: من الطفرة إلى النمط الظاهري"),
      statement: T(
String.raw`La drépanocytose est une maladie génétique due à une mutation du gène de la $\\beta$-globine. Le document comparant la séquence de l'ARNm montre :
- allèle normal : ... GAG ... (codon de l'acide glutamique) ;
- allèle muté : ... GUG ... (codon de la valine).
Les individus homozygotes $Hb^S/Hb^S$ ont des hématies en faucille qui se détruisent et s'agglutinent dans les petits vaisseaux.

1. Préciser la mutation au niveau de l'ADN et de l'ARNm.
2. Expliquer les étapes qui conduisent de cette mutation à la modification de l'hémoglobine.
3. Relier la forme des hématies à leurs conséquences sur le transport de l'oxygène et la santé.
4. Expliquer pourquoi les hétérozygotes $Hb^A/Hb^S$ sont souvent asymptomatiques et avantagés dans les régions impaludées.`,
        String.raw`فقر الدم المنجلي مرض وراثي ناتج عن طفرة في مورثة الغلوبين $\\beta$. المقارنة بين تتابعي ARNm تبين:
- الأليل العادي: ... GAG ... (شفرة الحمض الغلوتاميكي)؛
- الأليل المطفر: ... GUG ... (شفرة الفالين).
الأفراد المتماثلون $Hb^S/Hb^S$ لهم كريات حمراء منجلية تتكسر وتتلاصق في الأوعية الدقيقة.

1. حدد الطفرة على مستوى الـADN وARNm.
2. اشرح المراحل التي تؤدي من هذه الطفرة إلى تغير الهيموغلوبين.
3. اربط شكل الكريات الحمراء بأثره على نقل الأكسجين والصحة.
4. اشرح لماذا يكون متغايرو الزيجوت $Hb^A/Hb^S$ غالباً بدون أعراض ومتميزين في المناطق الموبوءة بالملاريا.`
      ),
      hints: [
        T("Substitution A → T dans l'ADN (transcrite en U dans l'ARNm) ; codon GAG → GUG.", "استبدال A بـT في الـADN (ينسخ U في ARNm)؛ الشفرة GAG ← GUG."),
        T("Glu (acide aminé polaire) remplacé par Val (hydrophobe) modifie la conformation de l'hémoglobine.", "استبدال Glu (قطبي) بـVal (كاره للماء) يغير بنية الهيموغلوبين."),
      ],
      solution: T(
String.raw`1. Dans l'ADN, le triplet GAG devient GTG (substitution A → T sur le brin codant). L'ARNm transcrit porte GUG au lieu de GAG.
2. La mutation modifie le codon lu par le ribosome : la valine remplace l'acide glutamique en position 6 de la chaîne $\\beta$. L'hémoglobine HbS formée a une conformation modifiée : l'acide aminé hydrophobe crée une zone d'adhérence qui agrège les molécules d'HbS en fibre lorsque la pression d'oxygène est basse.
3. Les fibres déforment l'hématie en faucille. Ces hématies rigides se bloquent dans les capillaires (crises vaso-occlusives, douleurs, ischémie) et sont détruites plus vite (anémie hémolytique), ce qui diminue le transport de l'oxygène.
4. Les hétérozygotes possèdent à la fois HbA et HbS : la proportion d'HbS reste trop faible pour former des fibres, ils sont donc sains. En revanche, la présence d'HbS gêne le cycle du parasite du paludisme ($Plasmodium$), ce qui leur confère un avantage sélectif dans les zones impaludées (avantage de l'hétérozygote).`,
        String.raw`1. في الـADN تصبح GAG هي GTG (استبدال A بـT)، وفي ARNm تصبح GUG عوض GAG.
2. تغير الشفرة يستبدل الحمض الغلوتاميكي بالفالين في الموضع 6 من السلسلة $\\beta$، فتتغير بنية الهيموغلوبين وتتجمّع جزيئاته HbS في ألياف عند انخفاض ضغط الأكسجين.
3. تتشوه الكريات إلى شكل منجلي فتنغلق في الشعيرات الدموية (أزمات وألم ونقص تروية) وتتكسر بسرعة (فقر دم انحلالي) مما يقلل نقل الأكسجين.
4. عند متغايري الزيجوت تكون نسبة HbS ضعيفة فلا تتشكل الألياف فيكونون أصحاء، كما أن HbS تعيق تكاثر طفيلي الملاريا فتمنحهم ميزة انتقائية.`
      ),
    },
  },
  {
    slug: "svt-transmission-de-l-information-genetique-et-genie-genetique",
    subject: "svt",
    level: "2bac",
    filieres: SVT2,
    easy: {
      title: T("Croisement monohybride", "تزاوج أحادي الهجين"),
      statement: T(
String.raw`On croise deux plantes de pois hétérozygotes $Aa\\times Aa$ pour le caractère couleur des graines ($A$ : jaune dominant, $a$ : vert récessif).
1. Écrire les génotypes des parents et les gamètes produits.
2. Construire l'échiquier de croisement.
3. Donner les proportions génotypiques et phénotypiques de la descendance.
4. Calculer la probabilité d'obtenir une plante homozygote récessive.`,
        String.raw`نزاوج نباتين من البازلاء متغايري الزيجوت $Aa\\times Aa$ لصفة لون البذور ($A$: أصفر سائد، $a$: أخضر متنحٍ).
1. اكتب النمطين الوراثيين للأبوين والأمشاج المنتجة.
2. أنشئ شبكة التزاوج.
3. أعط النسب الوراثية والمظهرية للخلف.
4. احسب احتمال الحصول على نبات متماثل الزيجوت متنحٍ.`
      ),
      hints: [
        T("Chaque parent $Aa$ produit 50% de gamètes $A$ et 50% de gamètes $a$.", "كل أب $Aa$ ينتج 50% أمشاج $A$ و50% أمشاج $a$."),
      ],
      solution: T(
String.raw`1. Parents : $Aa\\times Aa$. Gamètes : $A$ et $a$ pour chaque parent (50% chacun).
2. Échiquier : $AA$, $Aa$, $Aa$, $aa$.
3. Génotypes : $1/4\\ AA$, $2/4\\ Aa$, $1/4\\ aa$ (1:2:1). Phénotypes : $3/4$ jaune, $1/4$ vert (3:1).
4. Probabilité homozygote récessif $aa$ : $1/4=25\\%$.`,
        String.raw`1. الأبوان $Aa\\times Aa$؛ الأمشاج $A$ و$a$ بنسبة 50% لكل منهما.
2. الشبكة: $AA$، $Aa$، $Aa$، $aa$.
3. الأنماط الوراثية $1/4\\ AA$ و$2/4\\ Aa$ و$1/4\\ aa$؛ المظهرية $3/4$ أصفر و$1/4$ أخضر.
4. احتمال $aa$ هو $1/4=25\\%$.`
      ),
    },
    medium: {
      title: T("Croisement dihybride", "تزاوج ثنائي الهجين"),
      statement: T(
String.raw`On croise une plante $AaBb$ (graines jaunes et lisses) avec une plante $Aabb$ (graines jaunes et ridées). Les gènes sont indépendants ($A$ : jaune dominant, $a$ : vert ; $B$ : lisse dominant, $b$ : ridé).
1. Lister les gamètes produits par chaque parent.
2. Construire l'échiquier de croisement.
3. Calculer les proportions phénotypiques de la descendance.
4. On croise la plante $AaBb$ avec une plante double récessive $aabb$. Quelles proportions obtient-on ?`,
        String.raw`نزاوج نباتاً $AaBb$ (بذور صفراء ملساء) مع نبات $Aabb$ (بذور صفراء مجعدة). المورثتان مستقلتان ($A$: أصفر سائد، $a$: أخضر؛ $B$: أملس سائد، $b$: مجعد).
1. اذكر الأمشاج التي ينتجها كل أب.
2. أنشئ شبكة التزاوج.
3. احسب النسب المظهرية للخلف.
4. نزاوج النبات $AaBb$ مع نبات متماثل متنحٍ $aabb$. ما النسب المحصل عليها؟`
      ),
      hints: [
        T("$AaBb$ donne 4 types de gamètes équiprobables ; $Aabb$ en donne 2.", "$AaBb$ ينتج 4 أنواع متساوية الاحتمال؛ $Aabb$ ينتج نوعين."),
      ],
      solution: T(
String.raw`1. $AaBb$ : $AB, Ab, aB, ab$ (25% chacun). $Aabb$ : $Ab, ab$ (50% chacun).
2. Échiquier 4×2 : $AABb$, $AAbb$, $AaBb$, $Aabb$, $AaBb$, $Aabb$, $aaBb$, $aabb$ (avec les combinaisons correspondantes).
3. En raisonnant par gène : $Aa\\times Aa$ donne $3/4\\ A_-$ et $1/4\\ aa$ ; $Bb\\times bb$ donne $1/2\\ Bb$ et $1/2\\ bb$. D'où : $A_-B_- = 3/8$ (jaune lisse), $A_-bb = 3/8$ (jaune ridé), $aaB_- = 1/8$ (vert lisse), $aabb = 1/8$ (vert ridé).
4. Croisement test $AaBb\\times aabb$ : chaque double hétérozygote donne 4 gamètes équiprobables, $aabb$ un seul type $ab$, donc 4 phénotypes en proportions égales $1/4:1/4:1/4:1/4$.`,
        String.raw`1. $AaBb$: $AB, Ab, aB, ab$؛ $Aabb$: $Ab, ab$.
2. الشبكة 4×2 تعطي 8 تراكيب.
3. $A_-B_- = 3/8$، $A_-bb = 3/8$، $aaB_- = 1/8$، $aabb = 1/8$.
4. التزاوج الاختباري $AaBb\\times aabb$ يعطي 4 أنماط مظهرية بنسب متساوية $1/4$ لكل منها.`
      ),
    },
    hard: {
      title: T("Génie génétique : production d'insuline par une bactérie", "الهندسة الوراثية: إنتاج الأنسولين بواسطة بكتيريا"),
      statement: T(
String.raw`Pour produire de l'insuline humaine, on isole l'ARNm de l'insuline à partir de cellules pancréatiques, on synthétise un ADN complémentaire (ADNc), puis on l'insère dans un plasmide avant de le transférer dans *E. coli*.
1. Expliquer pourquoi on utilise l'ADNc plutôt que le gène entier humain.
2. Décrire les rôle de l'enzyme de restriction, de l'ADN ligase et du plasmide dans la construction de la bactérie recombinante.
3. Expliquer comment on sélectionne les bactéries ayant reçu le plasmide recombinant.
4. Décrire les étapes de la production et de l'extraction de l'insuline.`,
        String.raw`لإنتاج الأنسولين البشري نعزل ARNm للأنسولين من خلايا البنكرياس، ونركب ADN مكملاً (ADNc)، ثم ندخله في بلازميد قبل نقله إلى *E. coli*.
1. اشرح لماذا نستعمل ADNc بدل المورثة البشرية الكاملة.
2. صف دور إنزيم القطع وإنزيم الربط والبلازميد في بناء البكتيريا المأشوبة.
3. اشرح كيف نختار البكتيريا التي استقبلت البلازميد المأشوب.
4. صف مراحل إنتاج الأنسولين واستخلاصه.`
      ),
      hints: [
        T("L'ADNc obtenu par transcription inverse ne contient pas d'introns et s'exprime facilement chez la bactérie.", "ADNc المحصل عليه بالاستنساخ العكسي لا يحتوي على إنترونات ويسهل تعبيره عند البكتيريا."),
      ],
      solution: T(
String.raw`1. Chez l'humain, le gène de l'insuline contient des introns que la bactérie ne sait pas épisser. L'ADNc, synthétisé par transcriptase inverse à partir de l'ARNm mature, ne contient que les séquences codantes.
2. L'enzyme de restriction coupe le plasmide et l'ADNc au même site (extrémités cohésives) ; l'ADN ligase unit l'ADNc au plasmide ouvert pour former le plasmide recombinant ; le plasmide sert de vecteur pour transporter le gène dans la bactérie.
3. Le plasmide porte un gène de résistance à un antibiotique (par exemple à l'ampicilline). On cultive les bactéries sur un milieu contenant cet antibiotique : seules celles qui ont reçu le plasmide (recombinant ou non) survivent ; on utilise ensuite un second marqueur ou un test pour repérer les recombinantes.
4. La bactérie recombinante est cultivée en fermenteur ; le gène s'exprime, la bactérie synthétise la pro-insuline/insuline ; on lyse les cellules ou on récupère le produit, puis on purifie l'insuline par chromatographie et on vérifie sa conformité.`,
        String.raw`1. مورثة الأنسولين البشرية تحتوي إنترونات لا تستطيع البكتيريا حذفها؛ ADNc المشتق من ARNm الناضج يضم التتابعات المرمزة فقط.
2. إنزيم القطع يقص البلازميد والـADNc في نفس الموقع؛ إنزيم الربط يلحمهما في بلازميد مأشوب؛ البلازميد هو الناقل إلى البكتيريا.
3. البلازميد يحمل مورثة مقاومة لمضاد حيوي؛ نزرع البكتيريا على وسط يحتوي هذا المضاد فتعيش فقط التي استقبلت البلازميد، ثم نميز المأشوبة بعلامة ثانية.
4. نزرع البكتيريا المأشوبة في مخمّر فتعبّر عن المورثة وتنتج الأنسولين، ثم نفصل الخلايا وننقي الهرمون بالكروماتوغرافيا.`
      ),
    },
  },
  {
    slug: "svt-genetique-pop",
    subject: "svt",
    level: "2bac",
    filieres: SVTONLY,
    easy: {
      title: T("Fréquences alléliques et génotypiques", "الترددات الأليلية والوراثية"),
      statement: T(
String.raw`Dans une population humaine de $1\\,000$ individus, on compte $250$ individus $AA$, $500$ individus $Aa$ et $250$ individus $aa$ pour un gène autosomal.
1. Calculer les fréquences génotypiques.
2. Calculer les fréquences alléliques $p$ (allèle $A$) et $q$ (allèle $a$).
3. Calculer les fréquences génotypiques attendues à l'équilibre de Hardy-Weinberg pour les mêmes $p$ et $q$.
4. Comparer aux fréquences observées et conclure.`,
        String.raw`في ساكنة بشرية من $1\\,000$ فرد نجد $250$ فرداً $AA$ و$500$ فرداً $Aa$ و$250$ فرداً $aa$ لمورثة جسمية.
1. احسب الترددات الوراثية.
2. احسب الترددين الأليليين $p$ (الأليل $A$) و$q$ (الأليل $a$).
3. احسب الترددات الوراثية المنتظرة عند توازن هاردي-فاينبرغ لنفس $p$ و$q$.
4. قارن بالترددات الملاحظة واستنتج.`
      ),
      hints: [
        T("$p=f(AA)+\\frac12f(Aa)$, $q=f(aa)+\\frac12f(Aa)$ et $p+q=1$.", "$p=f(AA)+\\frac12f(Aa)$، $q=f(aa)+\\frac12f(Aa)$ و$p+q=1$."),
      ],
      solution: T(
String.raw`1. $f(AA)=\\dfrac{250}{1000}=0{,}25$ ; $f(Aa)=0{,}50$ ; $f(aa)=0{,}25$.
2. $p=0{,}25+\\dfrac{0{,}50}{2}=0{,}50$ et $q=0{,}25+\\dfrac{0{,}50}{2}=0{,}50$.
3. À l'équilibre : $p^2=0{,}25$ ($AA$), $2pq=0{,}50$ ($Aa$), $q^2=0{,}25$ ($aa$).
4. Les fréquences observées sont égales aux fréquences attendues : la population est en équilibre de Hardy-Weinberg (pas de sélection, pas de migration, panmixie, population grande).`,
        String.raw`1. $f(AA)=0{,}25$ و$f(Aa)=0{,}50$ و$f(aa)=0{,}25$.
2. $p=0{,}50$ و$q=0{,}50$.
3. عند التوازن: $p^2=0{,}25$ و$2pq=0{,}50$ و$q^2=0{,}25$.
4. الترددات الملاحظة تساوي المنتظرة إذن الساكنة في توازن هاردي-فاينبرغ.`
      ),
    },
    medium: {
      title: T("Fréquence d'une maladie récessive dans une population", "تردد مرض متنحٍ في ساكنة"),
      statement: T(
String.raw`Dans une population en équilibre de Hardy-Weinberg, $4\\%$ des individus sont atteints d'une maladie autosomale récessive ($aa$).
1. Calculer la fréquence $q$ de l'allèle récessif et la fréquence $p$ de l'allèle dominant.
2. Calculer la fréquence des hétérozygotes porteurs sains $Aa$.
3. Combien y a-t-il de porteurs sains dans une population de $10\\,000$ habitants ?
4. Expliquer pourquoi la fréquence des porteurs sains est beaucoup plus élevée que celle des malades.`,
        String.raw`في ساكنة في توازن هاردي-فاينبرغ، $4\\%$ من الأفراد مصابون بمرض جسمي متنحٍ ($aa$).
1. احسب تردد الأليل المتنحي $q$ وتردد الأليل السائد $p$.
2. احسب تردد متغايري الزيجوت الحاملين الأصحاء $Aa$.
3. كم عدد الحاملين الأصحاء في ساكنة من $10\\,000$ نسمة؟
4. اشرح لماذا يكون تردد الحاملين الأصحاء أكبر بكثير من تردد المرضى.`
      ),
      hints: [
        T("$q^2=0{,}04$ donc $q=\\sqrt{0{,}04}$.", "$q^2=0{,}04$ إذن $q=\\sqrt{0{,}04}$."),
        T("Porteurs sains : $2pq$.", "الحاملون الأصحاء: $2pq$."),
      ],
      solution: T(
String.raw`1. $q^2=0{,}04\\Rightarrow q=\\sqrt{0{,}04}=0{,}20$ et $p=1-q=0{,}80$.
2. $f(Aa)=2pq=2\\times0{,}80\\times0{,}20=0{,}32=32\\%$.
3. $10\\,000\\times0{,}32=3\\,200$ porteurs sains.
4. L'allèle récessif n'est exprimé que chez les homozygotes (32% de porteurs contre 4% de malades) : la sélection naturelle n'élimine que les $q^2$ malades, les hétérozygotes transmettent l'allèle sans être atteints.`,
        String.raw`1. $q=\\sqrt{0{,}04}=0{,}20$ و$p=0{,}80$.
2. $f(Aa)=2pq=0{,}32=32\\%$.
3. $10\\,000\\times0{,}32=3\\,200$ حامل صحيح.
4. لا يُعبَّر عن الأليل المتنحي إلا عند المتماثلين (4% مرضى مقابل 32% حاملين)، فالانتقاء لا يحذف إلا المرضى ويحافظ الحاملون على الأليل.`
      ),
    },
    hard: {
      title: T("Arbre généalogique et génétique des populations", "شجرة النسب ووراثة الساكنات"),
      statement: T(
String.raw`Document : dans une famille, deux parents sains ont un enfant atteint d'une maladie autosomale. Dans la population générale, la fréquence de cette maladie (supposée en équilibre de Hardy-Weinberg) est de $1/2\\,500$.
1. Montrer que la maladie est autosomale récessive et écrire les génotypes des parents et de l'enfant.
2. Calculer la probabilité que le couple ait un deuxième enfant atteint.
3. Calculer les fréquences alléliques $p$ et $q$ dans la population.
4. Calculer la fréquence des hétérozygotes dans la population et discuter l'intérêt du dépistage chez les apparentés.`,
        String.raw`وثيقة: في عائلة، أبوان سليمان لهما طفل مصاب بمرض جسمي. في الساكنة العامة تردد هذا المرض (في توازن هاردي-فاينبرغ) هو $1/2\\,500$.
1. بين أن المرض جسمي متنحٍ واكتب النمطين الوراثيين للأبوين والطفل.
2. احسب احتمال أن يكون الطفل الثاني للزوجين مصاباً.
3. احسب الترددين الأليليين $p$ و$q$ في الساكنة.
4. احسب تردد متغايري الزيجوت في الساكنة وناقش أهمية الفحص لدى الأقارب.`
      ),
      hints: [
        T("Deux parents sains ayant un enfant malade : l'allèle responsable est récessif ; autosomal car non lié au sexe.", "أبوان سليمان لهما طفل مريض: الأليل المسؤول متنحٍ وجسمي لأنه غير مرتبط بالجنس."),
        T("$q^2=1/2500$ donc $q=1/50$.", "$q^2=1/2500$ إذن $q=1/50$."),
      ],
      solution: T(
String.raw`1. Les parents sont phénotypiquement sains mais transmettent la maladie : l'allèle est récessif. La maladie touche les deux sexes et n'est pas liée au sexe : elle est autosomale. Parents : $Aa\\times Aa$ ; enfant atteint : $aa$.
2. Pour deux parents $Aa$, la probabilité d'un enfant $aa$ est $1/4=25\\%$ à chaque naissance.
3. $q^2=\\dfrac{1}{2\\,500}\\Rightarrow q=\\dfrac{1}{50}=0{,}02$ et $p=0{,}98$.
4. $f(Aa)=2pq=2\\times0{,}98\\times0{,}02=0{,}0392\\approx3{,}9\\%$. Environ 1 personne sur 25 est porteuse saine, soit un risque non négligeable dans les unions apparentées où la probabilité de partager le même allèle récessif est plus forte : le conseil génétique et le dépistage des apparentés sont justifiés.`,
        String.raw`1. الأبوان سليمان لكنهما ينقلان المرض إذن الأليل متنحٍ، والمرض يصيب الجنسين فهو جسمي. الأبوان $Aa\\times Aa$ والطفل $aa$.
2. احتمال إصابة طفل ثانٍ هو $1/4=25\\%$.
3. $q=1/50=0{,}02$ و$p=0{,}98$.
4. $f(Aa)=2pq\\approx3{,}9\\%$: حوالي واحد من كل 25 نسمة حامل صحيح، والخطر يرتفع في زواج الأقارب مما يبرر الفحص والاستشارة الوراثية.`
      ),
    },
  },
  {
    slug: "svt-immunologie",
    subject: "svt",
    level: "2bac",
    filieres: SVTONLY,
    easy: {
      title: T("Immunité innée et immunité acquise", "المناعة الطبيعية والمناعة المكتسبة"),
      statement: T(
String.raw`On considère les éléments suivants : peau, phagocytes, lymphocytes B, lymphocytes T, inflammation, anticorps, mémoire immunitaire.
1. Définir antigène, anticorps et phagocytose.
2. Classer ces éléments en immunité innée et immunité acquise.
3. Expliquer le principe de la vaccination.
4. Pourquoi la réponse immunitaire secondaire est-elle plus rapide et plus intense ?`,
String.raw`نعتبر العناصر التالية: الجلد، البلعميات، اللمفاويات B، اللمفاويات T، الالتهاب، الأجسام المضادة، الذاكرة المناعية.
1. عرف مولد المضاد والجسم المضاد والبلعمة.
2. صنف هذه العناصر إلى مناعة طبيعية ومناعة مكتسبة.
3. اشرح مبدأ التلقيح.
4. لماذا تكون الاستجابة المناعية الثانية أسرع وأقوى؟`
      ),
      hints: [
        T("Immunité innée : immédiate et non spécifique ; immunité acquise : spécifique et avec mémoire.", "المناعة الطبيعية فورية وغير نوعية؛ المكتسبة نوعية وذات ذاكرة."),
      ],
      solution: T(
String.raw`1. Un antigène est une molécule étrangère (protéine, polysaccharide) reconnue par le système immunitaire. Un anticorps est une protéine (immunoglobuline) sécrétée par les plasmocytes, qui se lie spécifiquement à un antigène. La phagocytose est l'ingestion et la digestion d'éléments étrangers par les phagocytes.
2. Immunité innée : peau, phagocytes, inflammation. Immunité acquise : lymphocytes B, lymphocytes T, anticorps, mémoire immunitaire.
3. La vaccination introduit un antigène atténué ou inoffensif pour déclencher une réponse primaire et créer des cellules mémoire, sans provoquer la maladie.
4. Lors d'un second contact, les cellules mémoire se multiplient rapidement et se différencient en plasmocytes : la production d'anticorps est plus précoce, plus intense et plus durable (réponse secondaire).`,
String.raw`1. مولد المضاد جزيئة غريبة يتعرف عليها الجهاز المناعي. الجسم المضاد بروتين يفرزه البلازموسيت ويرتبط نوعياً بمولد المضاد. البلعمة ابتلاع وهضم العناصر الغريبة.
2. طبيعية: الجلد والبلعميات والالتهاب. مكتسبة: اللمفاويات B وT والأجسام المضادة والذاكرة المناعية.
3. التلقيح يدخل مولد مضاد معطلاً أو غير خطير لتحريض استجابة أولية وتكوين خلايا ذاكرة دون مرض.
4. عند التماس الثاني تتكاثر خلايا الذاكرة بسرعة وتعطي بلازموسيتات فتكون الأجسام المضادة أكثر وأسرع وأطول بقاء.`
      ),
    },
    medium: {
      title: T("Exploitation d'un graphe de réponse immunitaire", "استثمار منحنى الاستجابة المناعية"),
      statement: T(
String.raw`On vaccine un enfant : première injection de l'antigène $X$ au jour 0, rappel au jour 30. Le graphique donne le taux d'anticorps anti-$X$ dans le sang.
- Jours 5 à 12 : faible montée d'anticorps (IgM).
- Jours 13 à 30 : le taux retombe.
- Après le rappel (jour 30) : montée rapide et forte d'anticorps (IgG), qui reste élevée plusieurs semaines.
1. Identifier la réponse primaire et la réponse secondaire.
2. Expliquer la différence de cinétique entre les deux réponses.
3. Pourquoi fait-on un rappel vaccinal ?
4. Quel est le rôle des lymphocytes T auxiliaires dans cette réponse ?`,
String.raw`نلقح طفلاً: حقنة أولى من مولد المضاد $X$ في اليوم 0 وحقنة تذكيرية في اليوم 30. المنحنى يعطي تركيز الأجسام المضادة المضادة لـ$X$ في الدم.
- الأيام 5 إلى 12: ارتفاع ضعيف (IgM).
- الأيام 13 إلى 30: ينخفض التركيز.
- بعد التذكير (اليوم 30): ارتفاع سريع وقوي (IgG) يبقى مرتفعاً أسابيع.
1. حدد الاستجابة الأولية والثانوية.
2. اشرح الفرق في الزمن بين الاستجابتين.
3. لماذا نقوم بحقنة تذكيرية؟
4. ما دور اللمفاويات T المساعدة في هذه الاستجابة؟`
      ),
      hints: [
        T("La réponse secondaire fait intervenir les cellules mémoire formées lors du premier contact.", "الاستجابة الثانية تعتمد على خلايا الذاكرة المتكونة عند التماس الأول."),
      ],
      solution: T(
String.raw`1. Réponse primaire : jours 0 à 30 (latence d'environ 5-7 jours, IgM peu abondantes). Réponse secondaire : après le rappel au jour 30 (latence courte, pic rapide et élevé d'IgG).
2. Lors du premier contact, il faut du temps pour sélectionner et multiplier les clones de lymphocytes spécifiques. Lors du second, les cellules mémoire se multiplient et se différencient immédiatement : la réponse est plus rapide et plus forte.
3. Le rappel augmente le nombre de cellules mémoire et la qualité des anticorps : la protection devient durable.
4. Les lymphocytes T auxiliaires (T4) reconnaissent l'antigène présenté et sécrètent des interleukines qui stimulent la multiplication des lymphocytes B et leur différenciation en plasmocytes.`,
String.raw`1. الأولية: الأيام 0-30 (زمن كمون 5-7 أيام، IgM قليلة). الثانوية: بعد التذكير (زمن قصير وذروة سريعة وقوية من IgG).
2. عند التماس الأول نحتاج وقتاً لانتقاء وتكاثر اللمفاويات النوعية؛ عند الثاني تتكاثر خلايا الذاكرة فوراً فتكون الاستجابة أسرع وأقوى.
3. التذكير يزيد عدد خلايا الذاكرة ويحسن نوعية الأجسام المضادة فتطول الحماية.
4. اللمفاويات T المساعدة تتعرف على مولد المضاد وتفرز الإنترلوكينات التي تحفز تكاثر اللمفاويات B وتمايزها إلى بلازموسيتات.`
      ),
    },
    hard: {
      title: T("SIDA : évolution de l'infection à VIH", "السيدا: تطور العدوى بفيروس VIH"),
      statement: T(
String.raw`On suit un patient infecté par le VIH.
- Document 1 : les anticorps anti-VIH apparaissent 3 à 6 semaines après la contamination ; le nombre de lymphocytes T4 reste normal pendant plusieurs années, puis diminue progressivement.
- Document 2 : des infections opportunistes (tuberculose, candidose) apparaissent quand les T4 deviennent très bas.
1. Expliquer la phase asymptomatique qui peut durer plusieurs années.
2. Pourquoi une personne séropositive peut-elle transmettre le virus même sans symptômes ?
3. Expliquer pourquoi le déficit immunitaire s'installe en fin d'évolution.
4. Proposer deux moyens de prévention et expliquer le principe d'un traitement antirétroviral.`,
String.raw`نتتبع مريضاً مصاباً بفيروس VIH.
- وثيقة 1: تظهر الأجسام المضادة المضادة للفيروس بعد 3 إلى 6 أسابيع من العدوى؛ يبقى عدد اللمفاويات T4 عادياً سنوات ثم ينقص تدريجياً.
- وثيقة 2: تظهر أمراض انتهازية (السل، داء المبيضات) عندما تصبح T4 منخفضة جداً.
1. اشرح المرحلة اللاعرضية التي قد تدوم سنوات.
2. لماذا يمكن لشخص مصلي إيجابي أن ينقل الفيروس رغم غياب الأعراض؟
3. اشرح لماذا يتطور العجز المناعي في نهاية المرض.
4. اقترح وسيلتين للوقاية واشرح مبدأ العلاج المضاد للفيروسات.`
      ),
      hints: [
        T("Le VIH cible les lymphocytes T4 ; leur destruction progressive empêche l'activation des réponses immunitaires.", "يستهدف VIH اللمفاويات T4؛ تدميرها التدريجي يمنع تنشيط الاستجابات المناعية."),
      ],
      solution: T(
String.raw`1. Pendant la phase asymptomatique, la production de nouveaux lymphocytes T4 compense leur destruction par le virus et le système immunitaire contrôle partiellement l'infection : la charge virale reste modérée.
2. Le virus persiste dans l'organisme (lymphocytes mémoires, ganglions) et reste présent dans les liquides biologiques (sang, sperme, sécrétions) : la personne est contagieuse même en l'absence de symptômes.
3. Le VIH infecte et détruit les lymphocytes T4. Quand leur nombre devient très faible, les lymphocytes B et T cytotoxiques ne sont plus activés : le système immunitaire ne peut plus répondre, ce qui permet les infections opportunistes.
4. Prévention : utiliser des préservatifs, dépister le sang, ne pas échanger de seringues, limiter les rapports à risque. Les antirétroviraux (trit thérapie) inhibent la transcriptase inverse, la protéase ou l'intégrase virales : ils bloquent la réplication du virus, font remonter les T4 et réduisent la charge virale sans guérir.`,
String.raw`1. في المرحلة اللاعرضية يعوض إنتاج T4 الجديدة تدميرها ويحد الجهاز المناعي جزئياً من الفيروس فتبقى الحمولة الفيروسية معتدلة.
2. يبقى الفيروس في الجسم وفي السوائل البيولوجية فالشخص مصلي إيجابي ناقل للعدوى حتى دون أعراض.
3. يستهدف VIH ويدمر اللمفاويات T4؛ وعندما تصبح قليلة جداً لا تُنشَّط الاستجابة المناعية فتظهر الأمراض الانتهازية.
4. الوقاية: استعمال العازل، فحص الدم، عدم تبادل الحقن، تجنب السلوكات الخطرة. العلاج المضاد للفيروسات يثبط إنزيمات الفيروس (المنتسخة العكسية، البروتياز) فيوقف تكاثره ويرفع T4 دون القضاء عليه.`
      ),
    },
  },
  {
    slug: "svt-phenomenes-geologiques-internes",
    subject: "svt",
    level: "2bac",
    filieres: SVT2,
    easy: {
      title: T("Tectonique des plaques et frontières", "تكتونية الصفائح والحدود"),
      statement: T(
String.raw`1. Définir lithosphère et asthénosphère.
2. Citer et décrire les trois types de frontières de plaques, avec un exemple pour chacune.
3. Expliquer pourquoi les séismes et les volcans se concentrent aux frontières de plaques.
4. Pourquoi la croûte océanique est-elle plus jeune que la croûte continentale ?`,
String.raw`1. عرف الغلاف الصخري والغلاف اللدن.
2. اذكر وصف أنواع حدود الصفائح الثلاثة مع مثال لكل نوع.
3. اشرح لماذا تتركز الزلازل والبراكين عند حدود الصفائح.
4. لماذا تكون القشرة المحيطية أحدث من القشرة القارية؟`
      ),
      hints: [
        T("Frontières divergente (dorsale), convergente (subduction/collision), transformante (décrochement).", "حدود متباعدة (ظهرة)، متقاربة (غوص/تصادم)، تحولية (انزلاق)."),
      ],
      solution: T(
String.raw`1. La lithosphère est la couche rigide externe (croûte + partie supérieure du manteau, jusqu'à ~100 km). L'asthénosphère est la couche ductile sous-jacente (manteau supérieur) sur laquelle glissent les plaques.
2. Divergente : écartement et création de croûte océanique (dorsale médio-atlantique). Convergente : subduction d'une plaque sous une autre (Andes) ou collision (Alpes, Himalaya). Transformante : coulissage sans création ni destruction (faille de San Andreas).
3. Ces limites sont des zones de friction, de déformation et de fusion partielle : les mouvements relatifs des plaques y produisent des séismes et, en contexte de subduction ou de divergence, du magma qui alimente les volcans.
4. La croûte océanique se forme en continu aux dorsales et se recycle par subduction : sa durée de vie ne dépasse pas environ 200 millions d'années, tandis que la croûte continentale, plus légère, est conservée pendant plusieurs milliards d'années.`,
String.raw`1. الغلاف الصخري صلب (القشرة + أعلى الرداء) والغلاف اللدن تحته طري تتحرك فوقه الصفائح.
2. متباعدة: تباعد وتكوين قشرة محيطية (ظهرة الأطلسي)؛ متقاربة: غوص (الأنديز) أو تصادم (الألب، الهيمالايا)؛ تحولية: انزلاق دون خلق أو هدم (صدع سان أندرياس).
3. هذه الحدود مناطق احتكاك وتشوه وانصهار جزئي فتنتج عنها الزلازل والبراكين.
4. القشرة المحيطية تتجدد عند الظهرات وتُستهلك بالغوص فعمرها أقل من 200 مليون سنة، بينما القشرة القارية الأخف تبقى مليارات السنين.`
      ),
    },
    medium: {
      title: T("Localisation d'un séisme à partir des ondes sismiques", "تحديد موقع زلزال انطلاقاً من الأمواج الزلزالية"),
      statement: T(
String.raw`Un séisme se produit à la date $t_0=0$. Une station enregistre l'arrivée des ondes P à $t_P=16{,}7\ \mathrm{s}$ et des ondes S à $t_S=28{,}6\ \mathrm{s}$. On donne $v_P=6{,}0\ \mathrm{km/s}$ et $v_S=3{,}5\ \mathrm{km/s}$.
1. Calculer la distance $d$ entre la station et l'épicentre à partir de l'écart $\Delta t=t_S-t_P$.
2. Retrouver $d$ à partir de $t_P$ et vérifier la cohérence du résultat.
3. Expliquer pourquoi les ondes S ne traversent pas le noyau externe liquide.
4. Distinguer magnitude et intensité d'un séisme.`,
String.raw`يحدث زلزال في اللحظة $t_0=0$. محطة تسجل وصول الأمواج P عند $t_P=16{,}7\ \mathrm{s}$ والأمواج S عند $t_S=28{,}6\ \mathrm{s}$. نعطي $v_P=6{,}0\ \mathrm{km/s}$ و$v_S=3{,}5\ \mathrm{km/s}$.
1. احسب المسافة $d$ بين المحطة والمركز السطحي انطلاقاً من الفارق $\Delta t=t_S-t_P$.
2. استرجع $d$ انطلاقاً من $t_P$ وتحقق من النتيجة.
3. اشرح لماذا لا تعبر الأمواج S النواة الخارجية السائلة.
4. ميز بين قوة الزلزال (magnitude) وشدته.`
      ),
      hints: [
        T("$d=v_Pt_P=v_St_S$ et $\Delta t=t_S-t_P$.", "$d=v_Pt_P=v_St_S$ و$\Delta t=t_S-t_P$."),
      ],
      solution: T(
String.raw`1. $d=v_Pt_P=v_St_S$, donc $t_S=\dfrac{v_P}{v_S}t_P$ et $\Delta t=t_P\left(\dfrac{v_P}{v_S}-1\right)$. $t_P=\dfrac{\Delta t}{v_P/v_S-1}=\dfrac{11{,}9}{6{,}0/3{,}5-1}=\dfrac{11{,}9}{0{,}714}\approx16{,}7\ \mathrm{s}$. $d=v_Pt_P=6{,}0\times16{,}7\approx100\ \mathrm{km}$.
2. $v_St_S=3{,}5\times28{,}6\approx100\ \mathrm{km}$ : cohérent.
3. Les ondes S sont des ondes de cisaillement : elles ne se propagent pas dans les liquides, or le noyau externe est liquide (métal fondu), ce qui crée une zone d'ombre des ondes S.
4. La magnitude mesure l'énergie libérée au foyer (échelle unique, logarithmique, instrumentale). L'intensité mesure les effets et dégâts en surface (échelle subjective, varie avec la distance et la construction).`,
String.raw`1. $t_P\approx16{,}7\ \mathrm{s}$ و$d=v_Pt_P\approx100\ \mathrm{km}$.
2. $v_St_S\approx100\ \mathrm{km}$ إذن النتيجة متسقة.
3. الأمواج S أمواج قص فتنتشر في الصلبة فقط، والنواة الخارجية سائلة فتحجبها.
4. القوة (magnitude) تقيس الطاقة المحررة، والشدة تقيس الآثار والأضرار في السطح.`
      ),
    },
    hard: {
      title: T("Interprétation d'une coupe géologique de zone de subduction", "تفسير مقطع جيولوجي لمنطقة غوص"),
      statement: T(
String.raw`Une coupe géologique montre : à gauche une plaque océanique qui plonge vers la droite sous une plaque continentale ; des séismes dont la profondeur augmente de la fosse vers l'intérieur ; un volcan à environ 150 km de la fosse ; des roches métamorphiques près de la zone de contact.
1. Identifier le type de frontière et les plaques en présence.
2. Expliquer pourquoi les foyers sismiques sont de plus en plus profonds en s'éloignant de la fosse.
3. Expliquer la formation du magma et du volcan.
4. Expliquer l'origine des roches métamorphiques et pourquoi la croûte océanique disparaît dans cette zone.`,
String.raw`مقطع جيولوجي يبين: على اليسار صفيحة محيطية تغوص نحو اليمين تحت صفيحة قارية؛ زلازل يزداد عمقها من الخندق نحو الداخل؛ بركاناً على بعد حوالي 150 كلم من الخندق؛ صخوراً متحولة قرب منطقة التماس.
1. حدد نوع الحدود والصفائح الموجودة.
2. اشرح لماذا تزداد أعماق البؤر الزلزالية بالابتعاد عن الخندق.
3. اشرح تكوّن الصهارة والبركان.
4. اشرح أصل الصخور المتحولة ولماذا تختفي القشرة المحيطية في هذه المنطقة.`
      ),
      hints: [
        T("Le plan de Wadati-Benioff matérialise la plaque qui plonge ; la déshydratation de la croûte océanique abaisse le point de fusion du manteau.", "مستوى بنيوف يحدد الصفيحة الغائصة؛ تجفيف القشرة المحيطية يخفض نقطة انصهار الرداء."),
      ],
      solution: T(
String.raw`1. Frontière convergente de subduction : la plaque océanique (plus dense, plus mince) plonge sous la plaque continentale (plus légère, plus épaisse).
2. La subduction crée un plan de friction interne (plan de Wadati-Benioff) sur lequel la plaque océanique descend : les séismes se répartissent le long de ce plan, donc leur profondeur augmente quand on s'éloigne de la fosse (jusqu'à environ 600 km).
3. En s'enfonçant, la plaque océanique se réchauffe et libère de l'eau (déshydratation des minéraux hydratés). Cette eau pénètre dans le manteau sus-jacent et abaisse la température de fusion partielle des péridotites : le magma formé, moins dense, remonte et alimente un volcanisme andésitique (chaîne volcanique).
4. Les roches de la zone de contact subissent de fortes pressions et températures : elles se transforment en roches métamorphiques (schistes, gneiss) sans fondre. La croûte océanique, plus dense que l'asthénosphère, continue à plonger et est recyclée dans le manteau.`,
String.raw`1. حدود متقاربة بالغوص: الصفيحة المحيطية الأكثر كثافة تغوص تحت القارية.
2. سطح الانغراز (مستوى بنيوف) يفصل الصفيحتين فتتوزع الزلازل على طوله ويزداد عمقها كلما ابتعدنا عن الخندق.
3. عند نزول الصفيحة ترتفع حرارتها وتتحرر منها المياه فتنخفض نقطة انصهار البيريدوتيت ويتكون مغما أخف يرتفع ويغذي البركان.
4. الضغط والحرارة يحولان صخور منطقة التماس إلى صخور متحولة دون انصهار، أما القشرة المحيطية فتستمر في الغوص وتُعاد إلى الرداء.`
      ),
    },
  },
  {
    slug: "svt-pollution-matieres-radioactives",
    subject: "svt",
    level: "2bac",
    filieres: ["pc"],
    easy: {
      title: T("Décroissance radioactive de l'iode 131", "التحلل الإشعاعي لليود 131"),
      statement: T(
String.raw`L'iode 131 est un radionucléide utilisé en médecine. Sa demi-vie vaut $T=8\ \mathrm{jours}$.
1. Définir la demi-vie $T$ et écrire la loi de décroissance $N(t)=N_0e^{-\lambda t}$.
2. Calculer la constante radioactive $\lambda=\dfrac{\ln2}{T}$ (en $\mathrm{jour^{-1}}$).
3. Une source a une activité initiale de $100\ \mathrm{MBq}$. Calculer son activité après 24 jours.
4. Donner deux précautions pour manipuler une source radioactive.`,
String.raw`اليود 131 نويدة مشعة تُستعمل في الطب. نصف عمره $T=8\ \mathrm{أيام}$.
1. عرف نصف العمر $T$ واكتب قانون التناقص $N(t)=N_0e^{-\lambda t}$.
2. احسب الثابت الإشعاعي $\lambda=\dfrac{\ln2}{T}$ (بـ$\mathrm{jour^{-1}}$).
3. منبع نشاطه الابتدائي $100\ \mathrm{MBq}$. احسب نشاطه بعد 24 يوماً.
4. أعط احتياطين لاستعمال منبع مشع.`
      ),
      hints: [
        T("Après $n$ demi-vies, l'activité est divisée par $2^n$.", "بعد $n$ من أنصاف الأعمار، ينقسم النشاط على $2^n$."),
      ],
      solution: T(
String.raw`1. La demi-vie $T$ est la durée au bout de laquelle la moitié des noyaux radioactifs s'est désintégrée. $N(t)=N_0e^{-\lambda t}$.
2. $\lambda=\dfrac{\ln2}{8}\approx0{,}087\ \mathrm{jour^{-1}}$.
3. $24=3T$, donc l'activité est divisée par $2^3=8$ : $A=\dfrac{100}{8}=12{,}5\ \mathrm{MBq}$.
4. Port de gants et d'un tablier, utilisation de pinces, écrans de plomb, limitation du temps d'exposition, contrôle de la dosimétrie.`,
String.raw`1. نصف العمر هو المدة التي يتفكك خلالها نصف النوى المشعة. $N(t)=N_0e^{-\lambda t}$.
2. $\lambda=\dfrac{\ln2}{8}\approx0{,}087\ \mathrm{jour^{-1}}$.
3. $24=3T$ إذن $A=\dfrac{100}{8}=12{,}5\ \mathrm{MBq}$.
4. القفازات والمئزر والملاقط والحواجز الرصاصية وتقليل مدة التعرض.`
      ),
    },
    medium: {
      title: T("Contamination, irradiation et gestion des déchets", "التلوث والإشعاع وتدبير النفايات المشعة"),
      statement: T(
String.raw`1. Distinguer la contamination et l'irradiation.
2. Expliquer les effets des rayonnements ionisants sur les cellules.
3. Classer les déchets radioactifs selon leur période et donner le mode de gestion adapté.
4. Expliquer pourquoi la pollution de l'eau par les nitrates et les phosphates favorise l'eutrophisation.`,
String.raw`1. ميز بين التلوث الإشعاعي والتعرض للإشعاع.
2. اشرح آثار الإشعاعات المؤينة على الخلايا.
3. صنف النفايات المشعة حسب دورها وأعط طريقة التدبير المناسبة.
4. اشرح لماذا يؤدي تلوث الماء بالنترات والفوسفات إلى التخثث.`
      ),
      hints: [
        T("Contamination : contact avec une source radioactive ; irradiation : exposition aux rayonnements sans contact.", "التلوث: تلامس مع منبع مشع؛ التعرض: تعرض للإشعاع دون تلامس."),
        T("L'eutrophisation résulte de l'excès de nutriments qui provoque une prolifération d'algues.", "التخثث ناتج عن فائض المغذيات التي تسبب تكاثر الطحالب."),
      ],
      solution: T(
String.raw`1. La contamination est l'introduction de substances radioactives dans l'organisme ou sur une surface (contact, ingestion, inhalation). L'irradiation est l'exposition aux rayonnements émis par une source externe, sans contact.
2. Les rayonnements ionisants arrachent des électrons aux molécules et créent des radicaux libres : ils peuvent casser l'ADN, provoquer des mutations, des cancers ou des lésions cellulaires, avec des effets d'autant plus graves que la dose est élevée.
3. Déchets à période courte (quelques jours à quelques années) : stockage en surface jusqu'à décroissance. Déchets à période longue (milliers d'années) : vitrification et stockage géologique profond dans des couches stables.
4. Les nitrates et phosphates sont des nutriments qui fertilisent les eaux : les algues et cyanobactéries prolifèrent, puis meurent et sont décomposées par les bactéries qui consomment l'oxygène. L'eau devient anoxique, ce qui provoque la mort des poissons et perturbe l'écosystème.`,
String.raw`1. التلوث هو دخول المواد المشعة إلى الجسم أو على سطح؛ التعرض هو وجود الشخص قرب مصدر مشع دون تلامس.
2. الإشعاعات المؤينة تكسر جزيئات الخلية وتؤذي الـADN فتسبب طفرات وسرطانات.
3. نفايات قصيرة الدور: تخزين سطحي حتى تناقص نشاطها؛ طويلة الدور: تزجيج ودفن جيولوجي عميق في طبقات مستقرة.
4. النترات والفوسفات تسبب تكاثر الطحالب التي تموت وتفككها البكتيريا مستهلكة الأكسجين فيهلك السمك ويتخرب النظام البيئي.`
      ),
    },
    hard: {
      title: T("Accident nucléaire et bioaccumulation du césium 137", "حادث نووي وتراكم السيزيوم 137"),
      statement: T(
String.raw`Après un accident nucléaire, du césium 137 ($T=30\ \mathrm{ans}$) se dépose sur un sol et des pâturages. On mesure une activité initiale de $4\,000\ \mathrm{Bq/kg}$ d'herbe.
1. Calculer la fraction de césium 137 restante et l'activité de l'herbe après 60 ans.
2. Expliquer pourquoi le césium 137 est dangereux pour l'homme qui consomme du lait et de la viande produits dans la région.
3. Citer les deux types d'effets sanitaires des radiations et expliquer la différence entre exposition aiguë et chronique.
4. Proposer des mesures pour limiter la contamination humaine après un tel accident.`,
String.raw`بعد حادث نووي ترسب السيزيوم 137 ($T=30\ \mathrm{سنة}$) على التربة والمراعي. قمنا بقياس نشاط ابتدائي قدره $4\,000\ \mathrm{Bq/kg}$ من العشب.
1. احسب النسبة المتبقية من السيزيوم 137 ونشاط العشب بعد 60 سنة.
2. اشرح لماذا يشكل السيزيوم 137 خطراً على الإنسان الذي يستهلك الحليب واللحم المنتجين في المنطقة.
3. اذكر نوعي الآثار الصحية للإشعاع واشرح الفرق بين التعرض الحاد والمزمن.
4. اقترح تدابير للحد من التلوث البشري بعد هذا الحادث.`
      ),
      hints: [
        T("$60=2T$, donc la fraction restante est $(1/2)^2=1/4$.", "$60=2T$ إذن النسبة المتبقية $(1/2)^2=1/4$."),
        T("Le césium 137 est un analogue du potassium : il entre dans les végétaux et remonte la chaîne alimentaire.", "السيزيوم 137 شبيه بالبوتاسيوم فيدخل النبات ويتراكم في السلسلة الغذائية."),
      ],
      solution: T(
String.raw`1. $60\ \mathrm{ans}=2T$, donc $N/N_0=(1/2)^2=1/4=25\%$. L'activité de l'herbe devient $4\,000/4=1\,000\ \mathrm{Bq/kg}$.
2. Le césium 137 possède une période longue et un comportement chimique proche du potassium : il est absorbé par les racines des plantes, passe dans l'herbe puis dans le lait et la viande. Par bioaccumulation, sa concentration augmente le long de la chaîne alimentaire et contamine l'homme, où il se fixe notamment dans les muscles et augmente le risque de cancers.
3. Effets déterministes (brûlures, mal des rayons) apparaissent au-delà d'un seuil et dépendent de la dose ; effets stochastiques (cancers, mutations) sans seuil, leur probabilité augmente avec la dose. L'exposition aiguë est brève et intense (fort débit de dose) ; l'exposition chronique est faible mais prolongée (contamination alimentaire).
4. Mesures : interdire la consommation et la vente des produits agricoles de la zone, contrôler la radioactivité des aliments, évacuer les populations, décontaminer les sols, distribuer du potassium stable ou du bleu de Prusse si nécessaire, et surveiller la dosimétrie des personnes.`,
String.raw`1. $60\ \mathrm{سنة}=2T$ إذن النسبة المتبقية $25\%$ والنشاط $1\,000\ \mathrm{Bq/kg}$.
2. السيزيوم 137 شبيه بالبوتاسيوم فيمتصه النبات وينتقل إلى الحليب واللحم ثم إلى الإنسان حيث يتراكم في العضلات ويرفع خطر السرطان.
3. الآثار الحتمية (حروق، مرض الإشعاع) تظهر فوق عتبة وتعتمد على الجرعة؛ الآثار العشوائية (سرطانات، طفرات) بلا عتبة ويتناسب احتمالها مع الجرعة. التعرض الحاد شديد وقصير، والمزمن ضعيف لكن طويل (تلوث غذائي).
4. منع استهلاك منتجات المنطقة، مراقبة الأغذية، إخلاء السكان، تطهير التربة، والمتابعة الجرعية.`
      ),
    },
  },
  {
    slug: "svt-cellule",
    subject: "svt",
    level: "1bac",
    filieres: SVT1,
    easy: {
      title: T("Organites et fonctions de la cellule", "عضيات الخلية ووظائفها"),
      statement: T(
String.raw`1. Définir la cellule et la membrane plasmique.
2. Associer chaque organite à sa fonction : mitochondrie, ribosome, reticulum endoplasmique rugueux, appareil de Golgi, noyau.
3. Donner deux différences entre une cellule animale et une cellule végétale.
4. Donner deux différences entre une cellule procaryote et une cellule eucaryote.`,
String.raw`1. عرف الخلية والغشاء البلازمي.
2. اربط كل عضية بوظيفتها: الميتوكوندري، الريبوزوم، الشبكة الإندوبلازمية الخشنة، جهاز غولجي، النواة.
3. أعط اختلافين بين الخلية الحيوانية والخلية النباتية.
4. أعط اختلافين بين الخلية بدائية النواة والخلية حقيقية النواة.`
      ),
      hints: [
        T("Mitochondrie : respiration et ATP ; ribosomes : synthèse des protéines ; noyau : information génétique.", "الميتوكوندري: التنفس وإنتاج ATP؛ الريبوزوم: تركيب البروتينات؛ النواة: المعلومة الوراثية."),
      ],
      solution: T(
String.raw`1. La cellule est la plus petite unité structurale et fonctionnelle du vivant. La membrane plasmique est une double couche de phospholipides qui délimite la cellule et contrôle les échanges.
2. Mitochondrie : respiration cellulaire et production d'ATP. Ribosome : synthèse des protéines. Reticulum endoplasmique rugueux : synthèse et maturation des protéines. Appareil de Golgi : tri, modification et sécrétion des protéines. Noyau : contient l'ADN et dirige l'activité cellulaire.
3. La cellule végétale possède une paroi cellulosique, des chloroplastes et une grande vacuole, absents de la cellule animale.
4. La cellule procaryote n'a pas de noyau délimité (ADN dans le cytoplasme) et pas d'organites membranaires, contrairement à l'eucaryote.`,
String.raw`1. الخلية هي الوحدة البنائية والوظيفية للكائن الحي؛ الغشاء البلازمي طبقة مزدوجة من الدهون الفوسفاتية تحدد الخلية وتنظم التبادلات.
2. الميتوكوندري: التنفس وإنتاج ATP؛ الريبوزوم: تركيب البروتينات؛ الشبكة الخشنة: تركيب البروتينات ونضجها؛ غولجي: تعديل وتوزيع البروتينات؛ النواة: تحفظ الـADN.
3. الخلية النباتية لها جدار سليلوزي وبلاستيدات وفجوة كبيرة غير موجودة في الخلية الحيوانية.
4. الخلية بدائية النواة لا نواة لها ولا عضيات غشائية عكس حقيقية النواة.`
      ),
    },
    medium: {
      title: T("Observation microscopique et échanges membranaires", "الملاحظة المجهرية والتبادلات الغشائية"),
      statement: T(
String.raw`Au microscope optique, une cellule d'oignon est observée avec un grossissement de $\times400$ ; son image mesure $40\ \mathrm{mm}$ de long.
1. Calculer la taille réelle de cette cellule en $\mu\mathrm m$.
2. On place des cellules d'oignon dans une solution salée concentrée : leur cytoplasme se rétracte. Expliquer ce phénomène.
3. Que se passe-t-il si on les place ensuite dans l'eau distillée ?
4. En déduire une propriété de la membrane plasmique.`,
String.raw`تحت المجهر الضوئي تُلاحظ خلية بصل بتكبير $\times400$؛ طول صورتها $40\ \mathrm{mm}$.
1. احسب الحجم الحقيقي لهذه الخلية بـ$\mu\mathrm m$.
2. نضع خلايا البصل في محلول ملحي مركز فينكمش السيتوبلازم. اشرح هذه الظاهرة.
3. ماذا يحدث إذا وضعناها بعد ذلك في ماء مقطر؟
4. استنتج خاصية للغشاء البلازمي.`
      ),
      hints: [
        T("Taille réelle $=$ taille de l'image / grossissement.", "الحجم الحقيقي $=$ حجم الصورة / التكبير."),
      ],
      solution: T(
String.raw`1. $d=\dfrac{40\ \mathrm{mm}}{400}=0{,}10\ \mathrm{mm}=100\ \mu\mathrm m$.
2. La solution salée est hypertonique : l'eau sort de la cellule par osmose, la vacuole et le cytoplasme se rétractent (plasmolyse).
3. Dans l'eau distillée (hypotonique), l'eau entre dans la cellule : la cellule se gorge d'eau et retrouve sa turgescence (déplasmolyse), sans éclater grâce à la paroi.
4. La membrane plasmique est sélectivement perméable et laisse passer l'eau par osmose : elle contrôle les échanges entre la cellule et le milieu.`,
String.raw`1. $d=\dfrac{40}{400}=0{,}10\ \mathrm{mm}=100\ \mu\mathrm m$.
2. المحلول الملحي مركز (فوق تناضحي) فيخرج الماء من الخلية بالتناضح ويتراجع السيتوبلازم (الانكماش البلازمي).
3. في الماء المقطر يدخل الماء فتعود الخلية إلى الامتلاء دون أن تنفجر بفضل الجدار.
4. الغشاء البلازمي منفذ انتقائياً ويسمح بمرور الماء بالتناضح.`
      ),
    },
    hard: {
      title: T("Ultrastructure d'une cellule pancréatique sécrétrice", "البنية الدقيقة لخلية بنكرياسية مفرزة"),
      statement: T(
String.raw`L'observation au microscope électronique d'une cellule d'acinus pancréatique montre : un noyau, un reticulum endoplasmique rugueux très développé, de nombreux ribosomes, un appareil de Golgi, des vésicules de sécrétion et des mitochondries nombreuses. Cette cellule sécrète des enzymes digestives.
1. Identifier les organites impliqués dans la synthèse et la sécrétion des enzymes.
2. Décrire le trajet d'une enzyme depuis son gène jusqu'à sa sécrétion.
3. Expliquer le rôle des mitochondries dans cette cellule.
4. Comparer avec un globule rouge mature (sans noyau ni organites) et expliquer cette particularité.`,
String.raw`الملاحظة بالمجهر الإلكتروني لخلية أسنية بنكرياسية تبين: نواة، شبكة إندوبلازمية خشنة متطورة، ريبوزومات كثيرة، جهاز غولجي، حويصلات إفرازية وميتوكوندريات عديدة. هذه الخلية تفرز إنزيمات هاضمة.
1. حدد العضيات المتدخلة في تركيب الإنزيمات وإفرازها.
2. صف مسار الإنزيم من مورثته إلى إفرازه.
3. اشرح دور الميتوكوندري في هذه الخلية.
4. قارن مع كرية حمراء ناضجة (بدون نواة ولا عضيات) واشرح هذه الخاصية.`
      ),
      hints: [
        T("Noyau → RER/ribosomes → Golgi → vésicules de sécrétion → membrane plasmique.", "النواة ← الشبكة الخشنة/الريبوزومات ← غولجي ← حويصلات الإفراز ← الغشاء البلازمي."),
      ],
      solution: T(
String.raw`1. Le noyau (information génétique), le reticulum endoplasmique rugueux et les ribosomes (synthèse des protéines), l'appareil de Golgi (maturation et emballage), les vésicules de sécrétion (transport) et les mitochondries (énergie).
2. Le gène est transcrit en ARNm dans le noyau ; l'ARNm sort par les pores nucléaires ; il est traduit par les ribosomes du RER en peptide ; la protéine entre dans la lumière du RER, est transportée vers le Golgi qui la modifie et la trie ; elle est enfermée dans une vésicule de sécrétion qui fusionne avec la membrane plasmique et libère l'enzyme par exocytose.
3. Les mitochondries produisent l'ATP nécessaire à la synthèse des protéines, au transport vésiculaire et à l'exocytose : la cellule est très active.
4. Le globule rouge mature a perdu son noyau et ses organites pendant sa maturation : il ne synthétise plus de protéines et consacre son espace à l'hémoglobine pour transporter l'oxygène. Il ne se divise pas et vit environ 120 jours.`,
String.raw`1. النواة (المعلومة الوراثية)، الشبكة الخشنة والريبوزومات (تركيب البروتينات)، غولجي (التعديل والتغليف)، الحويصلات الإفرازية (النقل) والميتوكوندري (الطاقة).
2. يُنسخ المورث إلى ARNm في النواة، يخرج إلى السيتوبلازم، تترجمه الريبوزومات إلى ببتيد، ينتقل إلى الشبكة ثم غولجي للتعديل والتصنيف، ثم يُحمل في حويصلة تندمج مع الغشاء وتُفرغ الإنزيم بالإخراج الخلوي.
3. الميتوكوندري تنتج ATP اللازم للتركيب والنقل والإفراز.
4. الكرية الحمراء الناضجة فقدت نواتها وعضياتها أثناء نضجها، فملأتها الهيموغلوبين لنقل الأكسجين ولا تنقسم وتعيش حوالي 120 يوماً.`
      ),
    },
  },
  {
    slug: "svt-reproduction",
    subject: "svt",
    level: "1bac",
    filieres: SVT1,
    easy: {
      title: T("Bases cellulaires de la méiose", "الأسس الخلوية للانقسام المنصف"),
      statement: T(
String.raw`On considère une cellule humaine diploïde à $2n=46$ chromosomes qui entre en méiose.
1. Définir la méiose, la diploïdie et l'haploïdie.
2. Combien de chromosomes contient chaque cellule à la fin de la méiose I ? Justifier.
3. Combien de chromosomes contient chaque gamète à la fin de la méiose II ?
4. Citer deux différences entre mitose et méiose.
5. Expliquer pourquoi la méiose est une source de diversité génétique.`,
String.raw`نعتبر خلية بشرية ثنائية الصيغة الصبغية $2n=46$ كروموسوماً تدخل الانقسام المنصف.
1. عرف الانقسام المنصف وثنائية الصيغة الصبغية وأحادية الصيغة الصبغية.
2. كم كروموسوماً تحتوي كل خلية في نهاية الانقسام المنصف I؟ برر.
3. كم كروموسوماً تحتوي كل مشيج في نهاية الانقسام المنصف II؟
4. اذكر اختلافين بين الانقسام الخيطي والانقسام المنصف.
5. اشرح لماذا يُعد الانقسام المنصف مصدراً للتنوع الوراثي.`
      ),
      hints: [
        T("La méiose I sépare les chromosomes homologues (division réductionnelle) ; la méiose II sépare les chromatides (division équationnelle).", "الانقسام المنصف I يفصل الكروموسومات المتماثلة (انقسام اختزالي)؛ II يفصل الكروماتيدات (انقسام معادل)."),
      ],
      solution: T(
String.raw`1. La méiose est un ensemble de deux divisions successives qui, à partir d'une cellule diploïde, produit quatre cellules haploïdes (gamètes). Diploïdie : présence de deux lots de chromosomes homologues ($2n$) ; haploïdie : un seul lot ($n$).
2. À la fin de la méiose I, la cellule contient 23 chromosomes, chacun formé de deux chromatides : les homologues se sont séparés.
3. À la fin de la méiose II, chaque gamète contient 23 chromosomes à une seule chromatide ($n=23$).
4. La mitose donne deux cellules diploïdes identiques à la cellule mère ; la méiose donne quatre cellules haploïdes différentes avec brassage génétique.
5. La diversité provient du brassage interchromosomique (répartition aléatoire des homologues en anaphase I, $2^{23}$ combinaisons possibles) et du brassage intrachromosomique (crossing-over en prophase I), qui créent des combinaisons alléliques nouvelles.`,
String.raw`1. الانقسام المنصف انقسامان متتاليان ينتجان أربع خلايا أحادية الصيغة الصبغية من خلية ثنائية. ثنائية الصيغة: مجموعتان من الكروموسومات $2n$؛ أحادية: مجموعة واحدة $n$.
2. في نهاية المنصف I تحتوي الخلية 23 كروموسوماً بكروماتيدين لأن المتماثلات انفصلت.
3. في نهاية المنصف II يحتوي كل مشيج 23 كروموسوماً بكروماتيد واحد.
4. الانقسام الخيطي يعطي خليتين ثنائيتين مماثلتين، والمنصف يعطي أربع خلايا أحادية مختلفة.
5. التنوع ناتج عن التوزيع العشوائي للمتماثلات (2^23 احتمالاً) وعن العبور الجيني في الطور التمهيدي I.`
      ),
    },
    medium: {
      title: T("Brassage génétique et anomalies de la méiose", "التشكل الوراثي واختلالات الانقسام المنصف"),
      statement: T(
String.raw`1. Expliquer pourquoi un individu humain peut produire $2^{23}$ combinaisons chromosomiques différentes dans ses gamètes en l'absence de crossing-over.
2. Expliquer le rôle du crossing-over en prophase I et son effet sur le nombre de gamètes génétiquement différents.
3. Lors de la méiose II chez une femme, les chromatides d'un chromosome 21 ne se séparent pas chez une cellule fille (non-disjonction). Un ovule contient alors 24 chromosomes. Expliquer le caryotype de l'enfant issu de la fécondation de cet ovule par un spermatozoïde normal.
4. Citer un autre exemple d'anomalie chromosomique et ses conséquences.`,
String.raw`1. اشرح لماذا يمكن لفرد بشري أن ينتج $2^{23}$ تركيبة كروموسومية مختلفة في أمشاجه دون احتساب العبور.
2. اشرح دور العبور في الطور التمهيدي I وأثره على عدد الأمشاج المختلفة وراثياً.
3. أثناء المنصف II عند امرأة لا تنفصل كروماتيدا كروموسوم 21 في إحدى الخليتين. فتحتوي البيضة على 24 كروموسوماً. اشرح نمط نووي لطفل ناتج عن إخصاب هذه البيضة بحي منوي عادي.
4. اذكر مثالاً آخر لاختلال كروموسومي وآثاره.`
      ),
      hints: [
        T("$2^{23}\approx8{,}4\times10^6$ : chaque paire d'homologues s'oriente indépendamment à l'anaphase I.", "$2^{23}\approx8{,}4\times10^6$: كل زوج من المتماثلات يتوجه عشوائياً في الطور الانفصالي I."),
        T("Ovule 24 chromosomes + spermatozoïde 23 chromosomes = 47 chromosomes, trois chromosomes 21.", "بيضة بـ24 كروموسوماً + حي منوي بـ23 = 47 كروموسوماً، ثلاثة كروموسومات 21."),
      ],
      solution: T(
String.raw`1. À l'anaphase I, chaque paire d'homologues se sépare au hasard : le gamète reçoit un chromosome de chaque paire, soit $2^{23}\approx8{,}4\times10^6$ combinaisons possibles.
2. En prophase I, les chromatides non sœurs des homologues échangent des segments : chaque chromosome porte de nouvelles combinaisons d'allèles. Le crossing-over multiplie encore le nombre de gamètes différents (diversité quasi illimitée).
3. L'ovule anormal apporte 24 chromosomes (dont deux chromosomes 21) et le spermatozoïde normal 23 (dont un chromosome 21) : l'enfant a 47 chromosomes avec trois chromosomes 21, c'est une trisomie 21 (syndrome de Down).
4. Exemple : la monosomie X (syndrome de Turner, $45,X$) ou la trisomie 18 ; ces anomalies proviennent aussi de non-disjonctions et entraînent des troubles du développement et de la fertilité.`,
String.raw`1. في الطور الانفصالي I ينفصل كل زوج متماثل عشوائياً فيأخذ المشيج كروموسوماً من كل زوج: $2^{23}\approx8{,}4\times10^6$ احتمالاً.
2. في الطور التمهيدي I تتبادل الكروماتيدات غير الشقيقة قطعاً فتظهر تركيبات أليلية جديدة ويزداد تنوع الأمشاج.
3. البيضة الشاذة تحمل 24 كروموسوماً (منها اثنان 21) والحي المنوي 23 (منه واحد 21): يصبح لدى الطفل 47 كروموسوماً بثلاثة كروموسومات 21 أي تثلث الصبغي 21.
4. مثال: أحادية الصبغي X (متلازمة تورنر) أو تثلث الصبغي 18، وتنتج أيضاً عن عدم انفصال.`
      ),
    },
    hard: {
      title: T("Évolution de la quantité d'ADN au cours de la méiose", "تطور كمية الـADN أثناء الانقسام المنصف"),
      statement: T(
String.raw`On suit une cellule germinale $2n=4$ dont la quantité d'ADN est notée $Q$ avant la réplication. Le document décrit les variations de la quantité d'ADN par cellule : $Q\rightarrow2Q$ (phase S), $2Q$ en fin de méiose I, puis $Q$ en fin de méiose II.
1. Situer la réplication de l'ADN et expliquer le passage de $Q$ à $2Q$.
2. Expliquer pourquoi la quantité d'ADN passe de $2Q$ à $Q$ à la fin de la méiose I, tout en restant à 4 chromosomes par cellule.
3. Pourquoi dit-on que la méiose I est réductionnelle et la méiose II équationnelle ?
4. Si la non-disjonction se produit en méiose I pour une paire d'homologues, quels sont les lots chromosomiques des quatre cellules obtenues ?`,
String.raw`نتتبع خلية جنسية $2n=4$ كمية الـADN بها $Q$ قبل التضاعف. توضح الوثيقة تغيرات كمية الـADN لكل خلية: $Q\rightarrow2Q$ (طور S)، $2Q$ في نهاية المنصف I، ثم $Q$ في نهاية المنصف II.
1. حدد موقع تضاعف الـADN واشرح الانتقال من $Q$ إلى $2Q$.
2. اشرح لماذا تنتقل كمية الـADN من $2Q$ إلى $Q$ في نهاية المنصف I مع بقاء 4 كروموسومات في الخلية.
3. لماذا نقول إن المنصف I اختزالي والمنصف II معادل؟
4. إذا وقع عدم انفصال في المنصف I لزوج متماثل فما حصص الكروموسومات للخلايا الأربع الناتجة؟`
      ),
      hints: [
        T("La phase S duplique l'ADN sans augmenter le nombre de chromosomes.", "الطور S يضاعف الـADN دون زيادة عدد الكروموسومات."),
      ],
      solution: T(
String.raw`1. La réplication a lieu pendant l'interphase (phase S) qui précède la méiose : chaque chromosome est copié en deux chromatides sœurs, donc la quantité d'ADN double ($Q\rightarrow2Q$) avec le même nombre de chromosomes.
2. À la fin de la méiose I, les chromosomes homologues se séparent en deux cellules : chaque cellule reçoit 2 chromosomes (à 2 chromatides), donc 4 chromosomes au total dans les deux cellules, mais chaque cellule fille ne contient plus que $Q$ d'ADN.
3. La méiose I divise le nombre de chromosomes par deux ($2n\rightarrow n$) : elle est réductionnelle. La méiose II sépare les chromatides sœurs sans changer le nombre de chromosomes par cellule ($n\rightarrow n$) : elle est équationnelle.
4. En cas de non-disjonction en méiose I, une cellule reçoit les deux homologues ($n+1$) et l'autre aucun ($n-1$). À la méiose II, elles donnent deux cellules $n+1$ et deux cellules $n-1$ : tous les gamètes sont anormaux.`,
String.raw`1. التضاعف يحدث في الطور البيني (S): يُنسخ كل كروموسوم إلى كروماتيدين فتتضاعف كمية الـADN ($Q\rightarrow2Q$) دون تغير عدد الكروموسومات.
2. في نهاية المنصف I تنفصل المتماثلات: كل خلية تأخذ كروموسومين بكروماتيدين، فيبقى مجموع 4 كروموسومات لكن كمية الـADN في كل خلية تصبح $Q$.
3. المنصف I يختزل عدد الكروموسومات من $2n$ إلى $n$، والثاني يفصل الكروماتيدات دون تغيير العدد فيكون معادلاً.
4. عند عدم الانفصال في I تأخذ خلية $n+1$ وأخرى $n-1$، وينتج عن المنصف II مشيجان $n+1$ وهما $n-1$، أي أن كل الأمشاج شاذة.`
      ),
    },
  },
  {
    slug: "svt-cc-geologie-externe",
    subject: "svt",
    level: "1bac",
    filieres: SVT1,
    easy: {
      title: T("Principes de la stratigraphie", "مبادئ علم الطبقات"),
      statement: T(
String.raw`Un affleurement présente trois couches sédimentaires superposées, de bas en haut :
- couche A : grès à rides de courant ;
- couche B : calcaire à ammonites ;
- couche C : argile à ossements de mammifères.
1. Énoncer le principe de superposition et l'utiliser pour ordonner les couches de la plus ancienne à la plus récente.
2. Définir un fossile stratigraphique et donner ses qualités.
3. Quelles informations apporte chaque couche sur le milieu de dépôt ?
4. Pourquoi la datation absolue au carbone 14 ne s'applique-t-elle pas aux roches anciennes ?`,
String.raw`مكشف يبين ثلاث طبقات رسوبية متراكبة من الأسفل إلى الأعلى:
- الطبقة A: حجر رملي بأمواج تيار؛
- الطبقة B: كلس بأمونيتات؛
- الطبقة C: طين بعظام ثدييات.
1. اذكر مبدأ التراكب واستعمله لترتيب الطبقات من الأقدم إلى الأحدث.
2. عرف الحفرية الطبقية واذكر صفاتها.
3. ما المعلومات التي تعطيها كل طبقة عن وسط الترسيب؟
4. لماذا لا يُطبق التأريخ المطلق بالكربون 14 على الصخور القديمة؟`
      ),
      hints: [
        T("Principe de superposition : une couche est plus récente que celle qu'elle recouvre.", "مبدأ التراكب: الطبقة أحدث من الطبقة التي تغطيها."),
      ],
      solution: T(
String.raw`1. Principe de superposition : dans une série non déformée, chaque couche est plus récente que celle située dessous. Ordre : A (la plus ancienne), puis B, puis C (la plus récente).
2. Un fossile stratigraphique est une espèce à large répartition géographique, à courte durée de vie et facile à identifier ; il permet de dater et de corréler des couches.
3. A : sédimentation littorale agitée (rides de courant) ; B : milieu marin chaud et peu profond (ammonites, calcaire) ; C : milieu continental à eaux calmes (argile, mammifères).
4. Le carbone 14 a une demi-vie courte (environ 5 730 ans) : au-delà de 50 000 à 60 000 ans, il ne reste plus assez de 14C pour être mesuré. Pour les roches anciennes on utilise des couples à longue période (K-Ar, Rb-Sr, U-Pb).`,
String.raw`1. حسب مبدأ التراكب الطبقة الأحدث تغطي الأقدم: الترتيب A ثم B ثم C.
2. الحفرية الطبقية نوع واسع الانتشار قصير العمر سهل التعرف، تسمح بتأريخ الطبقات وربطها.
3. A: وسط ساحلي مضطرب؛ B: بحر دافئ ضحل؛ C: وسط قاري هادئ.
4. عمر نصف الكربون 14 قصير (حوالي 5730 سنة) فيتلاشى بعد 50 ألف سنة تقريباً، لذا نستعمل أزواجاً طويلة الدور (K-Ar، U-Pb) للصخور القديمة.`
      ),
    },
    medium: {
      title: T("Reconstitution des paléoenvironnements", "إعادة تركيب الأوساط القديمة"),
      statement: T(
String.raw`On étudie une série sédimentaire de bas en haut : conglomérat à galets arrondis, grès à figures de rides, calcaire à coraux et algues calcaires, argile noire riche en matière organique, puis évaporites (gypse et sel).
1. Proposer pour chaque terme un milieu de dépôt probable.
2. En déduire l'évolution du niveau marin et du climat au cours du temps.
3. Quelles sont les conditions de formation du charbon et que nous apprennent les couches à charbon sur le paléoclimat ?
4. Expliquer l'intérêt d'une telle reconstitution pour la recherche de ressources (eau, pétrole).`,
String.raw`ندرس متتالية رسوبية من الأسفل إلى الأعلى: صخور ممزوجة بحصيات مستديرة، حجر رملي بأشكال أمواج، كلس بالمرجانية والطحالب الكلسية، طين أسود غني بالمادة العضوية، ثم تبخرات (جبس وملح).
1. اقترح لكل عنصر وسط الترسيب المحتمل.
2. استنتج تطور مستوى البحر والمناخ عبر الزمن.
3. ما شروط تكون الفحم وماذا تعلمنا طبقات الفحم عن المناخ القديم؟
4. اشرح أهمية هذه الإعادة في البحث عن الموارد (الماء، البترول).`
      ),
      hints: [
        T("Conglomérat : milieu torrentiel ; calcaire à coraux : mer chaude peu profonde ; évaporites : milieu confiné aride.", "الممزوجة: وسط سيل جارف؛ الكلس المرجاني: بحر دافئ ضحل؛ التبخرات: وسط مقفل جاف."),
      ],
      solution: T(
String.raw`1. Conglomérat : chenal torrentiel ou pied de falaise ; grès à rides : plage ou zone littorale agitée ; calcaire à coraux : mer chaude, claire et peu profonde ; argile noire : lagune ou bassin calme et pauvre en oxygène ; évaporites : lagune confinée en climat aride.
2. La série traduit une transgression marine (milieux de plus en plus marins), puis une régression avec confinement et assèchement : le niveau marin monte puis baisse, tandis que le climat passe d'un climat chaud et humide (coraux) à un climat aride (gypsum, sel).
3. Le charbon se forme par accumulation et fossilisation de végétaux dans un milieu marécageux pauvre en oxygène. Sa présence indique un climat chaud et humide et un milieu continental marécageux.
4. Ces reconstitutions localisent les roches poreuses (grès, calcaires) qui peuvent contenir de l'eau ou du pétrole, et les roches imperméables (argiles) qui forment des pièges ; elles guident ainsi les forages.`,
String.raw`1. الممزوجة: قناة سيل؛ الرملي: شاطئ أو ساحل نشيط؛ الكلس المرجاني: بحر دافئ ضحل؛ الطين الأسود: بحيرة أو حوض هادئ فقير بالأكسجين؛ التبخرات: بحيرة مقفلة في مناخ جاف.
2. تدل المتتالية على تقدم بحري ثم تراجع وانغلاق وتجفيف: مستوى البحر ارتفع ثم انخفض، والمناخ انتقل من رطب دافئ إلى جاف.
3. يتكون الفحم بتراكم النباتات وحفظها في وسط مستنقعي فقير بالأكسجين، ويدل على مناخ دافئ رطب.
4. إعادة التركيب تحدد الصخور المسامية الحاملة للماء أو البترول والصخور الكتيمة المصيدة لهما، فترشد عمليات الحفر.`
      ),
    },
    hard: {
      title: T("Histoire géologique d'une coupe : plissement, faille et discordance", "تاريخ جيولوجي لمقطع: طي وصدع وانقطاع"),
      statement: T(
String.raw`Une coupe géologique montre de bas en haut :
- un socle de couches plissées A, B, C, recoupées par une faille F qui décale les plis ;
- une surface d'érosion horizontale qui tranche le socle plissé et la faille ;
- des couches horizontales D, E, non déformées, reposant sur cette surface.
1. Établir l'ordre chronologique relatif de tous les événements (dépôt, plissement, faille, érosion, dépôt D-E).
2. Justifier chaque étape par un argument géologique.
3. Expliquer ce qu'est une discordance angulaire et comment elle se forme.
4. Quelles sont les conséquences de ces événements sur la conservation des séries anciennes ?`,
String.raw`مقطع جيولوجي يبين من الأسفل إلى الأعلى:
- قاعدة بطبقات مطوية A وB وC تقطعها فالق F يزيح الطيات؛
- سطح تعرية أفقي يقطع القاعدة المطوية والفالق؛
- طبقات أفقية D وE غير متشوهة تستقر فوق هذا السطح.
1. أنشئ الترتيب الزمني النسبي لكل الأحداث (ترسيب، طي، فالق، تعرية، ترسيب D-E).
2. برر كل مرحلة بحجة جيولوجية.
3. اشرح ما هو الانقطاع الزاوي وكيف يتكون.
4. ما آثار هذه الأحداث على انحفاظ المتتاليات القديمة؟`
      ),
      hints: [
        T("Une faille qui déplace les plis est postérieure au plissement ; les couches D-E sont postérieures à l'érosion car elles sont non déformées.", "الفالق الذي يزيح الطيات لاحق للطي؛ الطبقات D-E لاحقة للتعرية لأنها غير متشوهة."),
      ],
      solution: T(
String.raw`1. Ordre : dépôt de A, B, C → plissement des couches → jeu de la faille F → érosion qui tronque les plis et la faille (surface irrégulière) → dépôt horizontal de D puis E.
2. A, B, C sont superposées : A la plus ancienne. Les plis affectent A, B, C, donc le plissement est postérieur à leur dépôt. La faille F déplace les plis : elle est postérieure au plissement. La surface d'érosion recoupe la faille : l'érosion est postérieure à F. Les couches D et E, horizontales et non faillées, reposent sur cette surface : elles sont les plus récentes.
3. Une discordance angulaire est une surface d'érosion qui sépare des couches inférieures plissées ou inclinées de couches supérieures horizontales. Elle résulte d'une phase tectonique (plissement, faille), d'une période d'érosion continentale, puis d'une nouvelle transgression marine qui dépose des sédiments horizontaux.
4. L'érosion a supprimé une partie des couches anciennes et la discordance crée une lacune stratigraphique : certaines périodes ne sont pas représentées, ce qui rend la chronologie incomplète dans ce secteur.`,
String.raw`1. الترتيب: ترسيب A ثم B ثم C ← الطي ← حركة الفالق F ← التعرية التي تقطع الطيات والفالق ← ترسيب D ثم E أفقياً.
2. A وB وC متراكبة فـA الأقدم؛ الطي يمسها فهو لاحق لترسيبها؛ الفالق F يزيح الطيات فهو لاحق للطي؛ سطح التعرية يقطع الفالق فهو لاحق له؛ D وE أفقيتان وغير مزاحتين فهلما الأحدث.
3. الانقطاع الزاوي سطح تعرية يفصل طبقات سفلية مطوية عن طبقات علوية أفقية، وينتج عن مرحلة تكتونية ثم تعرية قارية ثم تقدم بحري جديد.
4. التعرية تحذف جزءاً من الطبقات القديمة ويخلق الانقطاع فراغاً طبقياً فلا تظهر بعض الفترات في هذا المقطع.`
      ),
    },
  },
  {
    slug: "svt-cc-matiere-organique",
    subject: "svt",
    level: "1bac",
    filieres: SVT1,
    easy: {
      title: T("Photosynthèse et productivité primaire", "التركيب الضوئي والإنتاجية الأولية"),
      statement: T(
String.raw`1. Écrire l'équation bilan de la photosynthèse.
2. Définir un être autotrophe et un être hétérotrophe.
3. Citer les pigments chlorophylliens et indiquer le rôle de la lumière et de la chlorophylle.
4. Expliquer pourquoi la photosynthèse est la base des chaînes alimentaires.`,
String.raw`1. اكتب المعادلة الحصيلة للتركيب الضوئي.
2. عرف الكائن الذاتي التغذية والكائن الحيواني التغذية.
3. اذكر الأصبغة اليخضورية ودور الضوء واليخضور.
4. اشرح لماذا يُعد التركيب الضوئي أساس السلاسل الغذائية.`
      ),
      hints: [
        T("$6CO_2+6H_2O+\text{énergie lumineuse}\rightarrow C_6H_{12}O_6+6O_2$", "$6CO_2+6H_2O+\text{طاقة ضوئية}\rightarrow C_6H_{12}O_6+6O_2$"),
      ],
      solution: T(
String.raw`1. $6CO_2+6H_2O\xrightarrow{\text{lumière, chlorophylle}}C_6H_{12}O_6+6O_2$.
2. Un être autotrophe synthétise sa matière organique à partir de matière minérale (CO₂, H₂O, sels). Un être hétérotrophe utilise la matière organique déjà formée par d'autres organismes.
3. Les pigments sont la chlorophylle a (pigment principal, vert), la chlorophylle b et les caroténoïdes. La lumière excite la chlorophylle, qui capte l'énergie lumineuse et déclenche les réactions de la photosynthèse.
4. La photosynthèse produit la matière organique et l'oxygène à partir de l'énergie solaire : les producteurs (végétaux, algues) nourrissent tous les consommateurs et décomposeurs, qui en dépendent directement ou indirectement.`,
String.raw`1. $6CO_2+6H_2O\xrightarrow{\text{ضوء، يخضور}}C_6H_{12}O_6+6O_2$.
2. الذاتي التغذية يركّب مادته العضوية من مواد معدنية؛ الحيواني التغذية يستعمل مادة عضوية جاهزة.
3. الأصبغة هي اليخضور a وb والكاروتينات؛ اليخضور يمتص الطاقة الضوئية ويبدأ تفاعلات التركيب الضوئي.
4. التركيب الضوئي ينتج المادة العضوية والأكسجين من الطاقة الشمسية فتعتمد عليه كل المستهلكات والمحللات.`
      ),
    },
    medium: {
      title: T("Expérience : intensité lumineuse et production d'O₂", "تجربة: شدة الضوء وإنتاج O₂"),
      statement: T(
String.raw`On place une plante aquatique (élodée) dans une solution de bicarbonate de sodium et on compte les bulles de gaz dégagées par minute selon la distance $d$ de la lampe :
| $d$ (cm) | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| Bulles/min | 40 | 16 | 7 | 3 |
1. Identifier le gaz dégagé et proposer un test pour le confirmer.
2. Pourquoi ajoute-t-on du bicarbonate de sodium ?
3. Expliquer la relation entre la distance de la lampe et le nombre de bulles.
4. Que devient le nombre de bulles si on augmente la concentration de CO₂ à faible intensité lumineuse ? Justifier.`,
String.raw`نضع نبتة مائية (الإيلوديا) في محلول بيكربونات الصوديوم ونعد فقاعات الغاز المنطلقة في الدقيقة حسب مسافة المصباح $d$:
| $d$ (cm) | 10 | 20 | 30 | 40 |
|---|---|---|---|---|
| فقاعات/دقيقة | 40 | 16 | 7 | 3 |
1. حدد الغاز المنطلق واقترح اختباراً لتأكيده.
2. لماذا نضيف بيكربونات الصوديوم؟
3. اشرح العلاقة بين مسافة المصباح وعدد الفقاعات.
4. ماذا يحدث لعدد الفقاعات إذا زدنا تركيز CO₂ عند شدة ضوئية ضعيفة؟ برر.`
      ),
      hints: [
        T("La distance augmente donc l'intensité lumineuse reçue diminue ; l'élodée réalise la photosynthèse.", "المسافة تزيد فتقل شدة الضوء الساقط؛ الإيلوديا تقوم بالتركيب الضوئي."),
      ],
      solution: T(
String.raw`1. Le gaz est le dioxygène $O_2$, produit par la photosynthèse. Test : approcher une bûchette incandescente, elle se rallume.
2. Le bicarbonate libère du $CO_2$ dissous, indispensable comme source de carbone pour la photosynthèse.
3. Plus la lampe est proche, plus l'intensité lumineuse reçue est forte, plus la plantes photosynthétise et plus elle dégage d'O₂ : le nombre de bulles diminue quand $d$ augmente (l'intensité lumineuse diminue).
4. À faible intensité lumineuse, la lumière est le facteur limitant : augmenter le CO₂ n'augmente presque pas la production d'O₂.`,
String.raw`1. الغاز هو ثنائي الأكسجين $O_2$؛ نختبره بعود مشتعل يتوهج من جديد.
2. البيكربونات تحرر $CO_2$ المذاب اللازم للتركيب الضوئي.
3. كلما اقترب المصباح زادت شدة الضوء فتزداد التركيب الضوئي ويكثر O₂، والعكس عند زيادة المسافة.
4. عند شدة ضوئية ضعيفة يكون الضوء هو العامل المحدد فلا يزيد O₂ كثيراً بزيادة CO₂.`
      ),
    },
    hard: {
      title: T("Flux d'énergie dans un écosystème", "تدفق الطاقة في نظام بيئي"),
      statement: T(
String.raw`Dans une prairie, la productivité primaire nette des végétaux est de $20\,000\ \mathrm{kJ\,m^{-2}\,an^{-1}}$. Les herbivores assimilent $2\,000\ \mathrm{kJ\,m^{-2}\,an^{-1}}$ et les carnivores $200\ \mathrm{kJ\,m^{-2}\,an^{-1}}$. Les décomposeurs recyclent la matière morte.
1. Calculer le rendement de transfert entre producteurs et herbivores, puis entre herbivores et carnivores.
2. Expliquer où passe l'énergie non transférée d'un niveau au suivant.
3. Pourquoi une pyramide des énergies est-elle toujours à base large ?
4. Expliquer le rôle des décomposeurs et les conséquences de la disparition des carnivores sur l'écosystème.`,
String.raw`في مرج، الإنتاجية الأولية الصافية للنباتات $20\,000\ \mathrm{kJ\,m^{-2}\,an^{-1}}$. تستوعب العواشب $2\,000\ \mathrm{kJ\,m^{-2}\,an^{-1}}$ واللواحم $200\ \mathrm{kJ\,m^{-2}\,an^{-1}}$. المحللات تعيد تدوير المادة الميتة.
1. احسب مردود الانتقال بين المنتجات والعواشب ثم بين العواشب واللواحم.
2. اشرح أين تذهب الطاقة غير المنقولة من مستوى إلى الذي يليه.
3. لماذا تكون هرم الطاقة دائماً بقاعدة عريضة؟
4. اشرح دور المحللات ونتائج اختفاء اللواحم على النظام البيئي.`
      ),
      hints: [
        T("Rendement $=\dfrac{\text{énergie assimilée par le niveau supérieur}}{\text{énergie du niveau inférieur}}\times100$.", "المردود $=\dfrac{\text{طاقة المستوى الأعلى}}{\text{طاقة المستوى الأدنى}}\times100$."),
      ],
      solution: T(
String.raw`1. Producteurs → herbivores : $\rho_1=\dfrac{2\,000}{20\,000}\times100=10\%$. Herbivores → carnivores : $\rho_2=\dfrac{200}{2\,000}\times100=10\%$.
2. À chaque niveau, l'énergie qui n'est pas assimilée est perdue : respiration (chaleur), excréments et matières non digérées, parties non consommées (branches, racines), et matière morte livrée aux décomposeurs.
3. Parce que chaque transfert ne conserve qu'environ 10% de l'énergie du niveau précédent : à chaque niveau, l'énergie disponible diminue, donc la largeur des barres diminue vers le haut (base large obligatoire).
4. Les décomposeurs minéralisent la matière morte (CO₂, sels minéraux) et recyclent les nutriments vers les producteurs. Sans carnivores, les herbivores pourraient se multiplier et surpâturer les végétaux, ce qui déséquilibre la prairie et réduit la biodiversité.`,
String.raw`1. $\rho_1=\dfrac{2\,000}{20\,000}\times100=10\%$ و$\rho_2=\dfrac{200}{2\,000}\times100=10\%$.
2. الطاقة تضيع على شكل حرارة بالتنفس، وفي الفضلات والأجزاء غير المستهلكة، وفي المادة الميتة.
3. لأن كل انتقال لا يحفظ إلا حوالي 10% من طاقة المستوى السابق فتتناقص الطاقة صعوداً وتبقى القاعدة عريضة.
4. المحللات تحلل المادة الميتة وتعيد العناصر المعدنية؛ وغياب اللواحم يسبب تكاثر العواشب والرعي المفرط فيختل توازن المرج.`
      ),
    },
  },
  {
    slug: "svt-cc-communications",
    subject: "svt",
    level: "1bac",
    filieres: SVT1,
    easy: {
      title: T("Communication nerveuse et communication hormonale", "التواصل العصبي والتواصل الهرموني"),
      statement: T(
String.raw`1. Définir une hormone et un neurotransmetteur.
2. Décrire les cinq éléments de l'arc réflexe en donnant leur rôle.
3. Comparer la communication nerveuse et la communication hormonale (vitesse, durée, voie de transport).
4. Quelle est la double fonction du pancréas dans la régulation de la glycémie ?`,
String.raw`1. عرف الهرمون والناقل العصبي.
2. صف العناصر الخمسة للقوس المنعكس مع دور كل عنصر.
3. قارن بين التواصل العصبي والتواصل الهرموني (السرعة، المدة، طريق الانتقال).
4. ما الوظيفة المزدوجة للبنكرياس في تنظيم السكر في الدم؟`
      ),
      hints: [
        T("Le pancréas est une glande mixte : endocrine (insuline, glucagon) et exocrine (suc pancréatique).", "البنكرياس غدة مختلطة: صماء (أنسولين، غلوكاغون) وخارجية الإفراز (العصارة البنكرياسية)."),
      ],
      solution: T(
String.raw`1. Une hormone est une substance chimique sécrétée par une glande endocrine, transportée par le sang, qui agit sur des cellules cibles spécifiques. Un neurotransmetteur est une molécule libérée dans la fente synaptique qui transmet le message nerveux d'un neurone à un autre neurone ou à une cellule effectrice.
2. Arc réflexe : récepteur (capte le stimulus), neurone sensitif (transmet le message au centre), centre nerveux (intègre et commande), neurone moteur (transmet la commande), muscle effecteur (exécute la réponse).
3. Communication nerveuse : rapide (quelques ms), brève et localisée, par influx nerveux le long des fibres. Communication hormonale : plus lente, longue durée, diffuse par le sang.
4. Le pancréas endocrine : les cellules $\beta$ des îlots de Langerhans sécrètent l'insuline (hypoglycémiante) et les cellules $\alpha$ sécrètent le glucagon (hyperglycémiant).`,
String.raw`1. الهرمون مادة تفرزها غدة صماء وتنقلها الدم وتؤثر على خلايا هدف نوعية. الناقل العصبي مادة تُحرر في المشبك لنقل الرسالة العصبية.
2. القوس المنعكس: مستقبل (يستقبل التنبيه)، عصبون حسي (ينقل إلى المركز)، مركز عصبي (يعالج ويأمر)، عصبون حركي (ينقل الأمر)، عضو منفذ (عضلة تنفذ).
3. عصبي: سريع (ميلي ثانية)، قصير ومحدد الموضع؛ هرموني: أبطأ وطويل الأمد ومنتشر عبر الدم.
4. البنكرياس الصماء: خلايا $\beta$ تفرز الأنسولين المخفض للسكر وخلايا $\alpha$ تفرز الغلوكاغون الرافع له.`
      ),
    },
    medium: {
      title: T("Régulation de la glycémie après un repas", "تنظيم السكر في الدم بعد وجبة"),
      statement: T(
String.raw`On mesure la glycémie et l'insulinémie chez un sujet sain. Après un repas riche en glucides : la glycémie passe de $0{,}90\ \mathrm{g/L}$ à $1{,}35\ \mathrm{g/L}$ en 30 min, puis revient à $0{,}90\ \mathrm{g/L}$ en 2 h ; l'insulinémie augmente pendant que la glycémie est élevée. Lors d'un jeûne prolongé, la glycémie descend vers $0{,}70\ \mathrm{g/L}$ et le glucagon augmente.
1. Décrire les variations observées et nommer le phénomène de régulation.
2. Identifier les hormones responsables et les glandes qui les sécrètent.
3. Expliquer le mécanisme de rétrocontrôle négatif qui ramène la glycémie à sa valeur de consigne.
4. Un patient présente une glycémie à jeun de $1{,}80\ \mathrm{g/L}$ et du glucose dans les urines. Interpréter et nommer la maladie probable.`,
String.raw`نقيس تركيز السكر والإنسولين في الدم عند شخص سليم. بعد وجبة غنية بالسكريات: يرتفع السكر من $0{,}90\ \mathrm{g/L}$ إلى $1{,}35\ \mathrm{g/L}$ في 30 دقيقة ثم يعود إلى $0{,}90\ \mathrm{g/L}$ في ساعتين، ويرتفع الأنسولين أثناء ارتفاع السكر. عند صيام طويل ينقص السكر نحو $0{,}70\ \mathrm{g/L}$ ويرتفع الغلوكاغون.
1. صف التغيرات الملاحظة وسمِّ ظاهرة التنظيم.
2. حدد الهرمونات المسؤولة والغدد التي تفرزها.
3. اشرح آلية التغذية الراجعة السالبة التي تعيد السكر إلى قيمته المرجعية.
4. مريض تركيز السكر عند الصيام $1{,}80\ \mathrm{g/L}$ ويظهر الغلوكوز في بوله. فسّر وسمِّ المرض المحتمل.`
      ),
      hints: [
        T("Insuline : hypoglycémiante ; glucagon : hyperglycémiant ; à jeun, glycémie normale entre 0,70 et 1,10 g/L.", "الأنسولين مخفض للسكر والغلوكاغون رافع له؛ في الصيام القيمة العادية بين 0,70 و1,10 g/L."),
      ],
      solution: T(
String.raw`1. La glycémie augmente après le repas puis revient à sa valeur initiale : c'est la régulation de la glycémie (constante physiologique maintenue autour de 0,9-1,0 g/L).
2. L'insuline (cellules $\beta$ du pancréas endocrine) fait baisser la glycémie ; le glucagon (cellules $\alpha$) la fait augmenter.
3. Quand la glycémie dépasse la valeur de consigne, le pancréas sécrète plus d'insuline : le foie stocke le glucose en glycogène et les cellules l'utilisent, donc la glycémie baisse. Quand elle diminue trop, le pancréas sécrète du glucagon : le foie hydrolyse le glycogène en glucose, donc la glycémie remonte. C'est une boucle de rétrocontrôle négatif.
4. Une glycémie à jeun de 1,80 g/L est supérieure à la normale et le glucose dépasse le seuil rénal (environ 1,80 g/L), d'où sa présence dans les urines : il s'agit probablement d'un diabète sucré (par carence ou inefficacité de l'insuline).`,
String.raw`1. يرتفع السكر بعد الوجبة ثم يعود إلى قيمته: إنه تنظيم السكر في الدم (قيمة مرجعية حوالي 0,9-1,0 g/L).
2. الأنسولين (خلايا $\beta$) يخفض السكر والغلوكاغون (خلايا $\alpha$) يرفعه.
3. عند ارتفاع السكر يفرز البنكرياس أنسولين فيخزن الكبد الغلوكوز كغليكوجين فتتراجع القيمة؛ وعند انخفاضه يفرز غلوكاغون فيحلل الكبد الغليكوجين ويرجع السكر. إنها تغذية راجعة سالبة.
4. سكر صائم $1{,}80\ \mathrm{g/L}$ أعلى من العادي وتجاوز العتبة الكلوية فيظهر في البول: الأمر مؤشر على داء السكري.`
      ),
    },
    hard: {
      title: T("Transmission du message nerveux dans une synapse", "انتقال الرسالة العصبية عبر المشبك"),
      statement: T(
String.raw`On stimule électriquement un neurone présynaptique et on enregistre le potentiel de membrane du neurone postsynaptique.
- Document 1 : la stimulation unique du neurone présynaptique provoque une réponse postsynaptique après un délai de $0{,}5\ \mathrm{ms}$ ; la stimulation du neurone postsynaptique ne provoque aucune réponse dans le neurone présynaptique.
- Document 2 : l'arrivée du message nerveux dans le bouton synaptique augmente la concentration de $Ca^{2+}$ intracellulaire et déclenche la libération de molécules dans la fente synaptique.
1. Expliquer pourquoi la transmission synaptique est unidirectionnelle.
2. Décrire les étapes de la transmission du message nerveux au niveau de la synapse.
3. Expliquer l'origine du délai synaptique de $0{,}5\ \mathrm{ms}$.
4. Un venin bloque les récepteurs postsynaptiques à l'acétylcholine. Expliquer les conséquences sur la contraction musculaire.`,
String.raw`ننبه كهربائياً عصبوناً قبل مشبكي ونسجل كمون غشاء العصبون بعد المشبكي.
- وثيقة 1: التنبيه الواحد للعصبون قبل المشبكي يسبب استجابة بعد المشبكي بعد تأخر $0{,}5\ \mathrm{ms}$؛ وتنبيه العصبون بعد المشبكي لا يسبب أي استجابة في العصبون قبل المشبكي.
- وثيقة 2: وصول الرسالة العصبية إلى النهاية المشبكية يرفع تركيز $Ca^{2+}$ الداخلي ويحرض تحرير جزيئات في الشق المشبكي.
1. اشرح لماذا يكون الانتقال المشبكي أحادي الاتجاه.
2. صف مراحل انتقال الرسالة العصبية على مستوى المشبك.
3. اشرح أصل التأخر المشبكي $0{,}5\ \mathrm{ms}$.
4. سم يحجب المستقبلات بعد المشبكية للأستيل كولين. اشرح نتائجه على انقباض العضلة.`
      ),
      hints: [
        T("Les vésicules synaptiques ne se trouvent que dans le bouton présynaptique et les récepteurs surtout dans la membrane postsynaptique.", "الحويصلات المشبكية توجد في النهاية قبل المشبكية والمستقبلات في الغشاء بعد المشبكي."),
        T("La sécrétion dans la fente, la diffusion et la fixation sur les récepteurs prennent un temps mesurable.", "التحرر في الشق والانتشار والتثبت على المستقبلات تستغرق وقتاً قابلاً للقياس."),
      ],
      solution: T(
String.raw`1. La synapse est polarisée : les vésicules de neurotransmetteur sont localisées uniquement dans le bouton présynaptique et les récepteurs spécifiques sont surtout sur la membrane postsynaptique. Le message passe donc seulement du neurone présynaptique au neurone postsynaptique.
2. Arrivée du potentiel d'action → entrée de $Ca^{2+}$ dans le bouton synaptique → fusion des vésicules avec la membrane et libération du neurotransmetteur (exocytose) dans la fente → diffusion → fixation sur les récepteurs postsynaptiques → dépolarisation ou hyperpolarisation de la cellule postsynaptique → destruction ou recapture du neurotransmetteur.
3. Le délai de 0,5 ms correspond au temps nécessaire au passage de l'influx à travers la synapse : entrée de calcium, exocytose des vésicules, diffusion du neurotransmetteur dans la fente et fixation sur les récepteurs.
4. Si les récepteurs à l'acétylcholine sont bloqués, la plaque motrice ne peut pas être dépolarisée : le message nerveux ne déclenche plus le potentiel d'action du muscle, la contraction musculaire est paralysée (d'où l'effet paralysant de certains venins).`,
String.raw`1. المشبك قطبي: الحويصلات توجد في النهاية قبل المشبكية والمستقبلات النوعية في الغشاء بعد المشبكي، فالرسالة تسير في اتجاه واحد.
2. وصول كمون العمل ← دخول $Ca^{2+}$ ← اندماج الحويصلات وتحرر الناقل بالإخراج الخلوي ← انتشاره في الشق ← تثبته على المستقبلات بعد المشبكية ← استجابة الخلية ← تدمير الناقل أو استرجاعه.
3. التأخر ($0{,}5\ \mathrm{ms}$) هو زمن دخول الكالسيوم والإخراج الخلوي والانتشار والتثبت على المستقبلات.
4. حجب المستقبلات يمنع تزيل استقطاب الصفيحة المحركة فلا ينشأ كمون عمل في العضلة فيحدث شلل عضلي.`
      ),
    },
  },
];

export const EXERCISES_SVT: ExerciseItem[] = specs.flatMap(buildExercises);
