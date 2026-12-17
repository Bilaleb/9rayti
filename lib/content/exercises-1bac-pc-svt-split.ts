import type { ExerciseFiliere, ExerciseItem } from "../types";
import { T, buildExercises, type LessonExerciseSpec } from "./exercise-kit";

const SCI: ExerciseFiliere[] = ["sm", "sciExp"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "pc-cc-champ-electrostatique",
    subject: "pc",
    level: "1bac",
    filieres: SCI,
    easy: {
      title: T("Champ électrostatique : loi de Coulomb", "المجال الكهربائي السكوني: قانون كولوم"),
      statement: T(
        "Deux charges q1 = 2 µC et q2 = 3 µC sont distantes de r = 10 cm dans le vide.\n1. Calculer la force électrique entre elles.\n2. Indiquer si elle est attractive ou répulsive.\n3. Donner l'unité du champ électrique.",
        "شحنتان q1 = 2 µC و q2 = 3 µC تفصل بينهما مسافة r = 10 cm في الفراغ.\n1. احسب القوة الكهربائية بينهما.\n2. حدد هل هي تجاذبية أم تنافرية.\n3. أعط وحدة المجال الكهربائي."
      ),
      hints: [T("Utilisez F = k|q1q2|/r² avec k = 9×10⁹.", "استعمل F = k|q1q2|/r² مع k = 9×10⁹.")],
      solution: T(
        "1. F = 9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶ / (0,1)² = 5,4 N.\n2. Les deux charges sont positives : la force est répulsive.\n3. Le champ électrique s'exprime en V/m (ou N/C).",
        "1. F = 9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶ / (0,1)² = 5,4 N.\n2. الشحنتان موجبتان إذن القوة تنافرية.\n3. يُقاس المجال الكهربائي بـ V/m (أو N/C)."
      ),
    },
    medium: {
      title: T("Champ créé par une charge ponctuelle", "المجال الذي تُنشئه شحنة نقطية"),
      statement: T(
        "Une charge q = 4 nC est placée dans le vide.\n1. Calculer le champ E à une distance r = 20 cm.\n2. Préciser son sens.\n3. Calculer la force subie par une charge q0 = -1 nC placée en ce point.",
        "شحنة q = 4 nC موضوعة في الفراغ.\n1. احسب المجال E على مسافة r = 20 cm.\n2. حدد جهته.\n3. احسب القوة التي تخضع لها شحنة q0 = -1 nC موضوعة في هذه النقطة."
      ),
      hints: [T("E = k|q|/r² puis F = |q0|E.", "E = k|q|/r² ثم F = |q0|E.")],
      solution: T(
        "1. E = 9×10⁹ × 4×10⁻⁹ / (0,2)² = 900 V/m.\n2. Comme q > 0, le champ est dirigé vers l'extérieur.\n3. F = |q0|E = 1×10⁻⁹ × 900 = 9×10⁻⁷ N, dirigée vers la charge q (attractive).",
        "1. E = 9×10⁹ × 4×10⁻⁹ / (0,2)² = 900 V/m.\n2. بما أن q > 0 فالمجال يتجه نحو الخارج.\n3. F = |q0|E = 1×10⁻⁹ × 900 = 9×10⁻⁷ N وتتجه نحو q (تجاذبية)."
      ),
    },
    hard: {
      title: T("Champ uniforme entre deux plaques", "المجال المنتظم بين صفيحتين"),
      statement: T(
        "Deux plaques parallèles distantes de d = 2 cm sont soumises à une tension U = 100 V.\n1. Calculer la valeur du champ uniforme E.\n2. Décrire les lignes de champ.\n3. Un ion positif est placé entre les plaques : indiquer le sens de la force électrique.",
        "صفيحتان متوازيتان بمسافة d = 2 cm تحت توتر U = 100 V.\n1. احسب شدة المجال المنتظم E.\n2. صف خطوط المجال.\n3. أيون موجب موضوع بين الصفيحتين: حدد اتجاه القوة الكهربائية."
      ),
      hints: [T("E = U/d ; champ orienté de la plaque + vers la plaque -.", "E = U/d؛ المجال من الصفيحة الموجبة إلى السالبة.")],
      solution: T(
        "1. E = U/d = 100/0,02 = 5000 V/m.\n2. Les lignes de champ sont parallèles et équidistantes, dirigées de la plaque positive vers la plaque négative.\n3. L'ion positif subit une force dans le sens du champ, vers la plaque négative.",
        "1. E = U/d = 100/0,02 = 5000 V/m.\n2. خطوط المجال متوازية ومتساوية التباعد من الصفيحة الموجبة نحو السالبة.\n3. الأيون الموجب يتعرض لقوة في اتجاه المجال نحو الصفيحة السالبة."
      ),
    },
  },
  {
    slug: "pc-cc-champ-magnetique",
    subject: "pc",
    level: "1bac",
    filieres: SCI,
    easy: {
      title: T("Champ magnétique et force de Laplace", "المجال المغناطيسي وقوة لابلاس"),
      statement: T(
        "Un conducteur de longueur L = 20 cm parcouru par I = 5 A est placé perpendiculairement dans un champ B = 0,4 T.\n1. Calculer la force de Laplace.\n2. Donner son unité.\n3. Quand cette force est-elle nulle ?",
        "ناقل طوله L = 20 cm يمر فيه تيار I = 5 A موضوع عمودياً في مجال B = 0,4 T.\n1. احسب قوة لابلاس.\n2. أعط وحدتها.\n3. متى تنعدم هذه القوة؟"
      ),
      hints: [T("F = B I L sin θ avec θ = 90°.", "F = B I L sin θ مع θ = 90°.")],
      solution: T(
        "1. F = 0,4 × 5 × 0,2 × 1 = 0,4 N.\n2. La force s'exprime en newton (N).\n3. La force est nulle quand le conducteur est parallèle au champ (sin 0 = 0).",
        "1. F = 0,4 × 5 × 0,2 × 1 = 0,4 N.\n2. القوة تُقاس بالنيوتن.\n3. تنعدم القوة عندما يكون الناقل موازياً للمجال."
      ),
    },
    medium: {
      title: T("Champ magnétique créé par un courant", "المجال المغناطيسي المحدث من طرف تيار"),
      statement: T(
        "Un fil rectiligne parcouru par I = 10 A crée un champ magnétique.\n1. Calculer B à r = 5 cm du fil (µ0 = 4π×10⁻⁷).\n2. Quelle est la forme des lignes de champ ?\n3. Donner l'unité de B.",
        "سلك مستقيم يمر فيه تيار I = 10 A يُنشئ مجالاً مغناطيسياً.\n1. احسب B على مسافة r = 5 cm من السلك (µ0 = 4π×10⁻⁷).\n2. ما شكل خطوط المجال؟\n3. أعط وحدة B."
      ),
      hints: [T("B = µ0 I/(2πr).", "B = µ0 I/(2πr).")],
      solution: T(
        "1. B = 4π×10⁻⁷ × 10/(2π × 0,05) = 4×10⁻⁵ T.\n2. Les lignes de champ sont des cercles centrés sur le fil.\n3. L'unité de B est le tesla (T).",
        "1. B = 4π×10⁻⁷ × 10/(2π × 0,05) = 4×10⁻⁵ T.\n2. خطوط المجال دوائر مركزها السلك.\n3. وحدة B هي التسلا."
      ),
    },
    hard: {
      title: T("Force magnétique sur une particule chargée", "القوة المغناطيسية على جسيم مشحون"),
      statement: T(
        "Un électron de charge |q| = 1,6×10⁻¹⁹ C se déplace à v = 2×10⁶ m/s perpendiculairement à un champ B = 0,5 T.\n1. Calculer la force magnétique.\n2. Pourquoi cette force ne modifie-t-elle pas la vitesse ?\n3. Quel est le type de trajectoire ?",
        "إلكترون شحنته |q| = 1,6×10⁻¹⁹ C يتحرك بسرعة v = 2×10⁶ m/s عمودياً على مجال B = 0,5 T.\n1. احسب القوة المغناطيسية.\n2. لماذا لا تغير هذه القوة قيمة السرعة؟\n3. ما نوع المسار؟"
      ),
      hints: [T("F = |q|vB sin θ ; la force est perpendiculaire à v.", "F = |q|vB sin θ؛ القوة عمودية على v.")],
      solution: T(
        "1. F = 1,6×10⁻¹⁹ × 2×10⁶ × 0,5 = 1,6×10⁻¹³ N.\n2. La force est perpendiculaire à la vitesse : elle ne travaille pas et ne modifie que la direction de la vitesse.\n3. La trajectoire est un cercle dans le plan perpendiculaire à B.",
        "1. F = 1,6×10⁻¹⁹ × 2×10⁶ × 0,5 = 1,6×10⁻¹³ N.\n2. القوة عمودية على السرعة فلا تعمل وتغير الاتجاه فقط.\n3. المسار دائري في المستوى العمودي على B."
      ),
    },
  },
  {
    slug: "pc-cc-avancement",
    subject: "pc",
    level: "1bac",
    filieres: SCI,
    easy: {
      title: T("Tableau d'avancement : réactif limitant", "جدول التقدم: المتفاعل المحد"),
      statement: T(
        "On fait réagir 2 mol de A avec 3 mol de B selon A + B → C.\n1. Dresser le tableau d'avancement.\n2. Déterminer le réactif limitant.\n3. Calculer x_max.",
        "نتفاعل 2 mol من A مع 3 mol من B حسب A + B → C.\n1. أنجز جدول التقدم.\n2. حدد المتفاعل المحد.\n3. احسب x_max."
      ),
      hints: [T("Comparez n(A)/1 et n(B)/1.", "قارن n(A)/1 و n(B)/1.")],
      solution: T(
        "1. État initial : n(A)=2, n(B)=3, n(C)=0. En cours : 2-x, 3-x, x.\n2. n(A)/1 = 2 et n(B)/1 = 3 : A est le réactif limitant.\n3. x_max = 2 mol ; à l'état final n(A)=0, n(B)=1 mol, n(C)=2 mol.",
        "1. الحالة الابتدائية: n(A)=2، n(B)=3، n(C)=0. أثناء التحول: 2-x، 3-x، x.\n2. n(A)/1 = 2 و n(B)/1 = 3 إذن A هو المتفاعل المحد.\n3. x_max = 2 mol؛ عند الحالة النهائية n(A)=0، n(B)=1 mol، n(C)=2 mol."
      ),
    },
    medium: {
      title: T("Bilan de matière à l'état final", "الحصيلة المادية عند الحالة النهائية"),
      statement: T(
        "On mélange 0,5 mol de H2 et 0,5 mol de O2 selon 2H2 + O2 → 2H2O.\n1. Déterminer le réactif limitant.\n2. Calculer x_max.\n3. Établir le bilan de matière final.",
        "نمزج 0,5 mol من H2 مع 0,5 mol من O2 حسب 2H2 + O2 → 2H2O.\n1. حدد المتفاعل المحد.\n2. احسب x_max.\n3. أنجز الحصيلة المادية النهائية."
      ),
      hints: [T("x_max = min(n(H2)/2, n(O2)/1).", "x_max = min(n(H2)/2, n(O2)/1).")],
      solution: T(
        "1. n(H2)/2 = 0,25 et n(O2)/1 = 0,5 : H2 est limitant.\n2. x_max = 0,25 mol.\n3. État final : n(H2)=0, n(O2)=0,5-0,25=0,25 mol, n(H2O)=2×0,25=0,5 mol.",
        "1. n(H2)/2 = 0,25 و n(O2)/1 = 0,5 إذن H2 هو المحد.\n2. x_max = 0,25 mol.\n3. الحالة النهائية: n(H2)=0، n(O2)=0,25 mol، n(H2O)=0,5 mol."
      ),
    },
    hard: {
      title: T("Suivi d'une transformation par le tableau d'avancement", "تتبع تحول بجدول التقدم"),
      statement: T(
        "Soit la réaction 2A + B → 3C. À l'état initial n(A)=4 mol, n(B)=3 mol.\n1. Écrire le tableau d'avancement en fonction de x.\n2. Trouver x_max et le réactif limitant.\n3. Calculer n(C) à l'état final.",
        "ليكن التفاعل 2A + B → 3C. في الحالة الابتدائية n(A)=4 mol و n(B)=3 mol.\n1. اكتب جدول التقدم بدلالة x.\n2. أوجد x_max والمتفاعل المحد.\n3. احسب n(C) في الحالة النهائية."
      ),
      hints: [T("Les quantités sont n(A)=4-2x et n(B)=3-x.", "الكميات هي n(A)=4-2x و n(B)=3-x.")],
      solution: T(
        "1. Tableau : n(A)=4-2x, n(B)=3-x, n(C)=3x.\n2. x_max = min(4/2, 3/1) = min(2,3) = 2 mol : A est limitant.\n3. À l'état final n(C)=3×2=6 mol ; n(B)=3-2=1 mol.",
        "1. الجدول: n(A)=4-2x، n(B)=3-x، n(C)=3x.\n2. x_max = min(4/2، 3/1) = 2 mol إذن A هو المتفاعل المحد.\n3. في الحالة النهائية n(C)=6 mol و n(B)=1 mol."
      ),
    },
  },
  {
    slug: "svt-cc-hormonale",
    subject: "svt",
    level: "1bac",
    filieres: SCI,
    easy: {
      title: T("Régulation de la glycémie : hormones", "تنظيم نسبة السكر في الدم: الهرمونات"),
      statement: T(
        "1. Définir la glycémie et donner sa valeur normale.\n2. Citer les deux hormones pancréatiques.\n3. Indiquer l'effet de l'insuline sur le foie.\n4. Que provoque le glucagon ?",
        "1. عرف نسبة السكر في الدم وأعط قيمتها العادية.\n2. اذكر هرموني البنكرياس.\n3. بين تأثير الأنسولين على الكبد.\n4. ماذا يحدث الغلوكاغون؟"
      ),
      hints: [T("Insuline : glycogénogenèse ; glucagon : glycogénolyse.", "الأنسولين: تكوين الغليكوجين؛ الغلوكاغون: تحلل الغليكوجين.")],
      solution: T(
        "1. La glycémie est le taux de glucose sanguin, environ 1 g/L.\n2. Insuline et glucagon.\n3. L'insuline favorise le stockage du glucose en glycogène dans le foie.\n4. Le glucagon libère le glucose hépatique en transformant le glycogène en glucose.",
        "1. نسبة السكر هي تركيز الغلوكوز في الدم حوالي 1 غ/ل.\n2. الأنسولين والغلوكاغون.\n3. الأنسولين يحفز تخزين الغلوكوز على شكل غليكوجين في الكبد.\n4. الغلوكاغون يحرر الغلوكوز الكبدي بتحويل الغليكوجين إلى غلوكوز."
      ),
    },
    medium: {
      title: T("Rétrocontrôle de la glycémie", "التغذية الراجعة لنسبة السكر"),
      statement: T(
        "Après un repas riche en glucides, la glycémie augmente.\n1. Indiquer la réponse du pancréas.\n2. Expliquer le mécanisme du rétrocontrôle négatif.\n3. Que se passe-t-il à jeun ?",
        "بعد وجبة غنية بالسكريات ترتفع نسبة السكر في الدم.\n1. حدد استجابة البنكرياس.\n2. اشرح آلية التغذية الراجعة السالبة.\n3. ماذا يحدث في الصيام؟"
      ),
      hints: [T("Hyperglycémie → insuline ; hypoglycémie → glucagon.", "ارتفاع السكر ← أنسولين؛ انخفاض السكر ← غلوكاغون.")],
      solution: T(
        "1. Le pancréas sécrète plus d'insuline.\n2. L'insuline abaisse la glycémie ; quand elle revient à la normale, la sécrétion diminue : c'est le rétrocontrôle négatif.\n3. À jeun, la glycémie baisse, le pancréas sécrète du glucagon qui libère le glucose hépatique et la glycémie remonte.",
        "1. يفرز البنكرياس أنسولين أكثر.\n2. الأنسولين يخفض نسبة السكر، وعند عودتها إلى القيمة العادية يقل الإفراز: هذه هي التغذية الراجعة السالبة.\n3. في الصيام تنخفض نسبة السكر فيفرز البنكرياس الغلوكاغون الذي يحرر الغلوكوز الكبدي فترتفع النسبة."
      ),
    },
    hard: {
      title: T("Analyse d'un cas de diabète", "تحليل حالة داء السكري"),
      statement: T(
        "Un patient présente une glycémie à jeun de 2,2 g/L et du glucose dans les urines.\n1. Comparer sa glycémie à la valeur normale.\n2. Proposer une explication hormonale.\n3. Expliquer le rôle du foie et des muscles dans la régulation.",
        "مريض لديه نسبة سكر في الصيام 2,2 غ/ل وظهور الغلوكوز في البول.\n1. قارن نسبته بالقيمة العادية.\n2. اقترح تفسيراً هرمونياً.\n3. اشرح دور الكبد والعضلات في التنظيم."
      ),
      hints: [T("Défaut d'insuline ou résistance ; foie et muscles stockent le glucose.", "نقص الأنسولين أو مقاومته؛ الكبد والعضلات تخزن الغلوكوز.")],
      solution: T(
        "1. 2,2 g/L est très supérieur à 1 g/L : c'est une hyperglycémie.\n2. Le diabète peut résulter d'un déficit de sécrétion d'insuline par les cellules β ou d'une résistance à l'insuline.\n3. Le foie stocke le glucose en glycogène et les muscles le consomment : leur action fait baisser la glycémie.",
        "1. 2,2 غ/ل أكبر بكثير من 1 غ/ل: إنها فرط سكر الدم.\n2. قد ينتج السكري عن نقص إفراز الأنسولين من خلايا بيتا أو مقاومة له.\n3. الكبد يخزن الغلوكوز غليكوجيناً والعضلات تستهلكه، فينخفض تركيز السكر في الدم."
      ),
    },
  },
  {
    slug: "svt-cc-nerveuse",
    subject: "svt",
    level: "1bac",
    filieres: SCI,
    easy: {
      title: T("Neurone et potentiel d'action", "العصبون وكمون العمل"),
      statement: T(
        "1. Citer les parties du neurone.\n2. Donner la valeur du potentiel de repos.\n3. Qu'est-ce qu'un potentiel d'action ?\n4. Énoncer la loi du tout ou rien.",
        "1. اذكر أجزاء العصبون.\n2. أعط قيمة كمون الراحة.\n3. ما هو كمون العمل؟\n4. اذكر قانون الكل أو لا شيء."
      ),
      hints: [T("Dendrites, corps cellulaire, axone ; -70 mV ; dépolarisation.", "التشعبات، الجسم الخلوي، المحور؛ -70 mV؛ زوال الاستقطاب.")],
      solution: T(
        "1. Le neurone comprend des dendrites, un corps cellulaire et un axone.\n2. Le potentiel de repos est d'environ -70 mV.\n3. Le potentiel d'action est une variation rapide du potentiel membranaire (dépolarisation puis repolarisation).\n4. Loi du tout ou rien : un stimulus suffisant déclenche un potentiel d'action complet, sinon aucune réponse.",
        "1. يتكون العصبون من التشعبات والجسم الخلوي والمحور.\n2. كمون الراحة حوالي -70 mV.\n3. كمون العمل تغير سريع في كمون الغشاء (زوال استقطاب ثم إعادة استقطاب).\n4. قانون الكل أو لا شيء: التنبيه الكافي يولد كمون عمل كاملاً وإلا فلا استجابة."
      ),
    },
    medium: {
      title: T("Propagation et synapse", "الانتشار والمشبك"),
      statement: T(
        "1. Expliquer la conduction saltatoire.\n2. Comment le stimulus est-il codé ?\n3. Décrire la transmission synaptique.\n4. Pourquoi est-elle unidirectionnelle ?",
        "1. اشرح التوصيل القافز.\n2. كيف تُرمّز شدة التنبيه؟\n3. صف الانتقال المشبكي.\n4. لماذا هو أحادي الاتجاه؟"
      ),
      hints: [T("Myéline et nœuds de Ranvier ; fréquence ; neurotransmetteurs.", "الميالين وعقد رانفييه؛ التواتر؛ الناقلات العصبية.")],
      solution: T(
        "1. Dans les fibres myélinisées, le potentiel d'action saute de nœud de Ranvier en nœud de Ranvier : conduction rapide.\n2. L'intensité du stimulus est codée par la fréquence des potentiels d'action.\n3. L'arrivée du potentiel d'action libère des neurotransmetteurs dans la fente synaptique qui se fixent sur les récepteurs postsynaptiques.\n4. La transmission est unidirectionnelle car les neurotransmetteurs sont libérés côté présynaptique et les récepteurs sont postsynaptiques.",
        "1. في الألياف ذات الغمد المياليني يقفز كمون العمل من عقدة رانفييه إلى التالية: توصيل سريع.\n2. تُرمّز شدة التنبيه بتواتر كمونات العمل.\n3. وصول كمون العمل يحرر الناقلات العصبية في الشق المشبكي فتثبت على المستقبلات بعد المشبكية.\n4. الانتقال أحادي الاتجاه لأن الناقلات تتحرر من الجهة قبل المشبكية والمستقبلات توجد بعد المشبكية."
      ),
    },
    hard: {
      title: T("Traitement neuro-hormonal de l'organisme", "التنسيق العصبي الهرموني للجسم"),
      statement: T(
        "Lors d'un effort physique, l'organisme adapte sa respiration et sa glycémie.\n1. Indiquer le rôle du système nerveux.\n2. Indiquer le rôle du système hormonal.\n3. Comparer la vitesse et la durée de leurs réponses.\n4. Conclure sur leur intégration.",
        "أثناء مجهود بدني يكيف الجسم تنفسه ونسبة السكر في دمه.\n1. بين دور الجهاز العصبي.\n2. بين دور الجهاز الهرموني.\n3. قارن سرعة الاستجابتين ومدتهما.\n4. استنتج تكاملهما."
      ),
      hints: [T("Nerveux : rapide et bref ; hormonal : lent et durable.", "العصبي: سريع وقصير؛ الهرموني: بطيء ودائم.")],
      solution: T(
        "1. Le système nerveux transmet rapidement les messages aux muscles et aux organes (respiration, cœur).\n2. Le système hormonal, via l'insuline, le glucagon ou l'adrénaline, adapte durablement le métabolisme et la glycémie.\n3. La réponse nerveuse est rapide et brève ; la réponse hormonale est lente et durable.\n4. Les deux systèmes sont intégrés dans un traitement neuro-hormonal qui maintient l'homéostasie.",
        "1. الجهاز العصبي ينقل الرسائل بسرعة إلى العضلات والأعضاء (التنفس والقلب).\n2. الجهاز الهرموني عبر الأنسولين والغلوكاغون والأدرينالين يكيف الاستقلاب ونسبة السكر بصفة دائمة.\n3. الاستجابة العصبية سريعة وقصيرة، والهرمونية بطيئة ودائمة.\n4. يتكامل الجهازان في تنسيق عصبي هرموني يحافظ على توازن الجسم."
      ),
    },
  },
];

export const EXERCISES_1BAC_PC_SVT_SPLIT: ExerciseItem[] = specs.flatMap(buildExercises);
