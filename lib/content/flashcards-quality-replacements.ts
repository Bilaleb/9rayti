import type { Question } from "../types";

const Q = (q: string, options: [string, string, string, string], explain: string): Question => ({
  q,
  options,
  answer: 0,
  explain,
});

/**
 * Real replacement questions for legacy template questions ("Quel chapitre traite de...",
 * "أي فصل يتناول...", "ما محتوى الفصل...", etc.).
 * The repair pass consumes them in source order for each lesson slug.
 */
export const TEMPLATE_REPLACEMENTS: Record<string, Question[]> = {
  "math-suites": [
    Q(
      "La somme des $n$ premiers termes d'une suite arithmétique de raison $r$ est :",
      ["$S_n = n\\frac{u_0+u_{n-1}}{2}$", "$S_n = u_0 + nr$", "$S_n = u_0 q^n$", "$S_n = \\frac{u_0}{n}$"],
      "On moyenne le premier et le dernier terme, puis on multiplie par le nombre de termes."
    ),
    Q(
      "Une suite arithmétique de raison négative est :",
      ["décroissante", "croissante", "constante", "géométrique"],
      "Quand $r<0$, chaque terme est inférieur au précédent : la suite est décroissante."
    ),
  ],
  "math-equations-differentielles-2bac": [
    Q(
      "Pour $y''+\\omega^2y=0$, l'équation caractéristique est :",
      ["$r^2+\\omega^2=0$", "$r+\\omega=0$", "$r^2-\\omega=0$", "$r^2+\\omega=0$"],
      "On remplace $y''$ par $r^2$ et $y$ par $1$ : l'équation caractéristique est $r^2+\\omega^2=0$."
    ),
    Q(
      "La solution générale de $y'=ay$ est :",
      ["$y=C e^{ax}$", "$y=C e^{-ax}$", "$y=ax+C$", "$y=C\\ln(ax)$"],
      "La dérivée de $C e^{ax}$ est $aC e^{ax}$, donc $y=C e^{ax}$ vérifie $y'=ay$."
    ),
  ],
  "math-probabilites": [
    Q(
      "Si $A$ et $B$ sont indépendants, alors $P(A\\cap B)=$",
      ["$P(A)\\times P(B)$", "$P(A)+P(B)$", "$P(A|B)$", "$P(A)/P(B)$"],
      "L'indépendance signifie que la réalisation de l'un ne change pas la probabilité de l'autre : on multiplie les probabilités."
    ),
    Q(
      "La variance d'une variable aléatoire $X$ est :",
      ["$V(X)=E(X^2)-[E(X)]^2$", "$V(X)=E(X)^2$", "$V(X)=E(X^2)+[E(X)]^2$", "$V(X)=1-E(X)$"],
      "La formule de König donne $V(X)=E(X^2)-[E(X)]^2$, toujours positive ou nulle."
    ),
  ],
  "pc-noyaux-energie-2bac": [
    Q(
      "L'énergie de liaison d'un noyau est :",
      ["$E_l=\\Delta m\\,c^2$", "$E_l=mc$", "$E_l=\\Delta m/c^2$", "$E_l=c^2/\\Delta m$"],
      "Le défaut de masse $\\Delta m$ se convertit en énergie de liaison par la relation d'Einstein $E_l=\\Delta m\\,c^2$."
    ),
    Q(
      "La fission nucléaire consiste à :",
      ["casser un noyau lourd en noyaux plus légers", "fusionner deux noyaux légers", "émettre un électron", "capturer un photon"],
      "La fission fractionne un noyau lourd en deux noyaux plus légers avec libération de neutrons et d'énergie."
    ),
  ],
  "pc-oscillateurs-mecaniques-2bac": [
    Q(
      "La période propre d'un pendule élastique est :",
      ["$T_0=2\\pi\\sqrt{m/k}$", "$T_0=2\\pi\\sqrt{k/m}$", "$T_0=\\sqrt{m/k}$", "$T_0=2\\pi\\sqrt{g/l}$"],
      "Pour un ressort de raideur $k$ et une masse $m$, la période propre est $T_0=2\\pi\\sqrt{m/k}$."
    ),
    Q(
      "La période d'un pendule simple aux petites oscillations est :",
      ["$T_0=2\\pi\\sqrt{l/g}$", "$T_0=2\\pi\\sqrt{g/l}$", "$T_0=\\sqrt{l/g}$", "$T_0=2\\pi\\sqrt{m/k}$"],
      "Aux petites oscillations, la période d'un pendule simple dépend de la longueur $l$ et de $g$ : $T_0=2\\pi\\sqrt{l/g}$."
    ),
  ],
  "pc-chimie-organique-2bac": [
    Q(
      "Le suffixe d'un ester est :",
      ["-oate", "-ol", "-oïque", "-amine"],
      "La nomenclature officielle nomme les esters avec le suffixe « -oate » suivi du radical de l'alcool."
    ),
  ],
  "svt-utilisation-matieres-2bac": [
    Q(
      "Le cycle de Krebs se déroule dans :",
      ["la mitochondrie", "le cytosol", "le noyau", "le ribosome"],
      "Le cycle de Krebs est une étape aérobie qui se déroule dans la matrice mitochondriale."
    ),
    Q(
      "La fermentation lactique produit :",
      ["de l'acide lactique", "de l'éthanol et du $CO_2$", "de l'ATP seulement", "du dioxygène"],
      "En absence de dioxygène, la fermentation lactique transforme le glucose en acide lactique avec un faible rendement énergétique."
    ),
  ],
  "svt-transmission-de-l-information-genetique-et-genie-genetique": [
    Q(
      "La méiose produit :",
      ["quatre cellules haploïdes", "deux cellules diploïdes identiques", "une seule cellule diploïde", "deux cellules haploïdes identiques"],
      "La méiose comporte deux divisions successives et donne quatre cellules haploïdes génétiquement différentes."
    ),
    Q(
      "Les lois de Mendel expliquent :",
      ["la transmission des caractères héréditaires", "la digestion du glucose", "la circulation sanguine", "la photosynthèse"],
      "Les lois de Mendel décrivent la transmission des allèles et des caractères d'une génération à la suivante."
    ),
  ],
  "svt-genetique-pop": [
    Q(
      "À l'équilibre de Hardy-Weinberg, la fréquence des hétérozygotes Aa est :",
      ["$2pq$", "$p^2$", "$q^2$", "$p+q$"],
      "Le développement de $(p+q)^2$ donne $p^2+2pq+q^2$ : les hétérozygotes ont donc la fréquence $2pq$."
    ),
    Q(
      "L'équilibre de Hardy-Weinberg exige :",
      ["une population de grande taille sans sélection", "une forte sélection naturelle", "des mutations fréquentes", "une population très petite"],
      "Les fréquences alléliques restent stables seulement si la population est grande, sans sélection, sans mutation ni migration."
    ),
  ],
  "svt-immunologie": [
    Q(
      "Les lymphocytes B se différencient en :",
      ["plasmocytes producteurs d'anticorps", "globules rouges", "neurones", "plaquettes"],
      "Après activation, les lymphocytes B deviennent des plasmocytes qui sécrètent des anticorps spécifiques."
    ),
    Q(
      "La vaccination repose sur :",
      ["la mémoire immunitaire", "l'absence totale de réponse immunitaire", "la destruction des lymphocytes T", "une infection volontaire grave"],
      "Un antigène atténué stimule une première réponse immunitaire et crée des cellules mémoire qui protègent lors d'une rencontre réelle."
    ),
  ],
  "philo-1bac-personne": [
    Q(
      "أي فيلسوف جعل الهوية الشخصية تقوم على الوعي والذاكرة؟",
      ["لوك", "كانت", "هوبز", "سبينوزا"],
      "خلاصة: يرى لوك أن استمرار الهوية الشخصية يرتبط بوعي الفرد بذاته وذاكرته عبر الزمن."
    ),
    Q(
      "قول كانط إن الإنسان «غاية في ذاته» يعني أن الإنسان:",
      ["يجب احترامه ولا يجوز استعماله وسيلة", "قيمته مرتبطة بمنفعته", "يخضع كليا لقوانين الطبيعة", "لا يمتلك كرامة ثابتة"],
      "خلاصة: الكرامة عند كانط قيمة مطلقة، فلا يجوز أبدا تحويل الإنسان إلى مجرد وسيلة لتحقيق غايات الآخرين."
    ),
  ],
  "philo-1bac-autrui": [
    Q(
      "يرى سارتر أن وجود الغير يظهر أساسا من خلال:",
      ["نظرة الآخر التي تحدد وعي الذات", "المنفعة الاقتصادية فقط", "الذاكرة الفردية", "القوانين الوضعية"],
      "خلاصة: يرى سارتر أن نظرة الغير تجعل الذات موضوعا منظورا إليه، فيتشكل الوعي بالذات في مواجهة هذه النظرة."
    ),
    Q(
      "يؤكد ليفيناس أن العلاقة الأخلاقية مع الغير تقوم على:",
      ["المسؤولية تجاه الغير", "المنافسة والصراع", "المصلحة المشتركة فقط", "الحياد التام"],
      "خلاصة: عند ليفيناس يظهر الغير في وجهه كنداء أخلاقي يلزم الذات بمسؤولية لا متناهية قبله."
    ),
  ],
  "philo-2bac-theorie-experience": [
    Q(
      "التجريبية تبني المعرفة العلمية على:",
      ["التجربة الحسية والملاحظة", "الأفكار الفطرية فقط", "السلطة والتقليد", "الحدس الخيالي"],
      "خلاصة: ترى التجريبية أن أصل المعرفة هو التجربة الحسية، وأن النظرية العلمية يجب أن تخضع للاختبار."
    ),
    Q(
      "العقلانية العلمية المعاصرة ترى أن العلم:",
      ["يبني نماذج نظرية ويختبرها تجريبيا", "يرفض كل نظرية مسبقة", "يكتفي بجمع الوقائع دون تفسير", "لا يرتبط بالرياضيات"],
      "خلاصة: العلم المعاصر يجمع بين بناء النماذج العقلية والتحقق التجريبي، فلا يقوم على الملاحظة وحدها."
    ),
  ],
  "philo-lesson-4": [
    Q(
      "الشك المنهجي عند ديكارت يهدف إلى:",
      ["بلوغ يقين أول لا يقبل الشك", "إنكار كل معرفة نهائيا", "رفض العقل والاستدلال", "إثبات التجربة الحسية وحدها"],
      "خلاصة: الشك عند ديكارت أداة منهجية تقود إلى الكوجيتو كأول يقين لا يمكن الشك فيه."
    ),
    Q(
      "المعرفة عند العقلانيين مصدرها الأساسي هو:",
      ["العقل والاستدلال", "الحواس وحدها", "الخيال", "التقاليد"],
      "خلاصة: يرى العقلانيون أن العقل قادر على تأسيس معرفة يقينية مستقلة عن الحواس."
    ),
  ],
  "philo-lesson-5": [
    Q(
      "الدولة عند هوبز تنشأ وفق:",
      ["عقد اجتماعي يخرج الناس من حالة الطبيعة", "إرادة إلهية مباشرة", "قانون طبيعي بلا سلطة", "اتفاق الأقوياء فقط"],
      "خلاصة: يرى هوبز أن الناس يتنازلون عن جزء من حريتهم عبر عقد اجتماعي ليتجاوزوا حرب الكل ضد الكل."
    ),
    Q(
      "الشرعية عند ماكس فيبر تعني:",
      ["الطاعة المشروعة للسلطة", "القوة الخام وحدها", "الوراثة حصرا", "الرفض الدائم للقانون"],
      "خلاصة: يرى فيبر أن السلطة تكون شرعية عندما يعترف المحكومون بحق الحاكم في إصدار الأوامر."
    ),
  ],
  "philo-2bac-droit-justice": [
    Q(
      "الحق الطبيعي هو الحق الذي:",
      ["يستنده الإنسان إلى طبيعته وإنسانيته", "يمنحه البرلمان فقط", "يرتبط بالعقد التجاري", "يحدده القاضي وحده"],
      "خلاصة: الحقوق الطبيعية ملازمة للإنسان بحكم إنسانيته، والحق الوضعي هو الذي تضعه السلطة السياسية."
    ),
    Q(
      "العدالة التوزيعية عند أرسطو تقوم على:",
      ["إعطاء كل واحد حسب استحقاقه", "المساواة المطلقة بين الجميع", "العقاب على المخالفات فقط", "حكم الأغلبية دائما"],
      "خلاصة: العدالة التوزيعية عند أرسطو تناسب العطاء مع الاستحقاق، بينما العدالة التصحيحية تعالج الضرر."
    ),
  ],
  "philo-lesson-7": [
    Q(
      "الواجب الأخلاقي عند كانط يقوم على:",
      ["الواجب المطلق واحترام الإنسان", "المنفعة الشخصية", "اللذة الحسية", "العرف الاجتماعي فقط"],
      "خلاصة: الواجب عند كانط مطلق وغير مشروط، ويقوم على معاملة الإنسان دائما كغاية لا كوسيلة."
    ),
    Q(
      "ينتقد نيتشه الأخلاق التقليدية لأنها:",
      ["تكبت الحياة وتذل الإنسان", "تهمل واجب الطاعة المطلقة", "تنكر العقل تماما", "ترفض كل قيمة إنسانية"],
      "خلاصة: يرى نيتشه أن أخلاق العبيد تستبدل قوة الحياة وقيمها الخلاقة بمشاعر الضعف والحقد."
    ),
  ],
  "philo-lesson-8": [
    Q(
      "يقول سارتر إن الإنسان «محكوم عليه أن يكون حرا»؛ فهذا يعني أن الحرية:",
      ["مسؤولية يتحملها الإنسان في اختياراته", "غياب كامل للضرورة والواقع", "طاعة عمياء للقدر", "امتياز لبعض الناس فقط"],
      "خلاصة: عند سارتر الحرية ليست تفلتا من المسؤولية، بل هي التزام الوجود الإنساني بالاختيار وتحمل التبعات."
    ),
    Q(
      "الحرية عند سبينوزا تتحقق من خلال:",
      ["معرفة الضرورة", "إنكار كل ضرورة", "الانفعال العشوائي", "العزلة عن الطبيعة"],
      "خلاصة: يرى سبينوزا أن الحرية الحقيقية تبدأ عندما يعرف الإنسان الضرورة التي تحكمه فيتحرر من الوهم."
    ),
  ],
  "en-2bac-unit1-youth": [
    Q(
      "Which expression is used to agree with someone?",
      ["I couldn't agree more.", "I'm afraid I don't agree.", "In my view...", "I believe that..."],
      "«I couldn't agree more» expresses strong agreement with the other speaker."
    ),
    Q(
      "After the verb «decide», which form is correct?",
      ["to + infinitive", "gerund only", "past simple only", "no verb"],
      "«Decide» is followed by the infinitive: she decided to study medicine."
    ),
  ],
  "en-2bac-unit2-humour": [
    Q(
      "Which question asks for clarification?",
      ["What do you mean by that?", "That's not my problem.", "I totally agree with you.", "See you later."],
      "«What do you mean by that?» asks the speaker to explain or clarify an idea."
    ),
    Q(
      "The funny ending of a joke is called:",
      ["the punchline", "the audience", "the satire", "the irony"],
      "The punchline is the final line that creates the humour and releases the tension of the joke."
    ),
  ],
  "en-2bac-unit3-education": [
    Q(
      "Which word means «to succeed in doing something»?",
      ["achieve", "avoid", "drop out", "hesitate"],
      "To achieve means to succeed in reaching a goal through effort and work."
    ),
    Q(
      "Choose the correct sentence:",
      ["She hopes to become a teacher.", "She hopes becoming a teacher.", "She hopes become a teacher.", "She hopes became a teacher."],
      "«Hope» is followed by the infinitive: she hopes to become a teacher."
    ),
  ],
  "en-2bac-unit4-sustainable": [
    Q(
      "Which sentence introduces a concession?",
      ["Despite the rain, the match continued.", "Because of the rain, the match continued.", "The match continued and the rain stopped.", "The rain continued the match."],
      "«Despite» introduces a contrast or concession: the rain did not stop the match."
    ),
    Q(
      "Sustainable development means:",
      ["meeting present needs without harming future generations", "using all resources as fast as possible", "stopping all economic growth", "ignoring environmental problems"],
      "Sustainable development balances economic growth, social needs and environmental protection for future generations."
    ),
  ],
  "en-2bac-unit5-women": [
    Q(
      "Which word describes a woman who leads and inspires others?",
      ["leader", "follower", "critic", "spectator"],
      "A leader guides and inspires a group towards a shared goal."
    ),
    Q(
      "Choose the correct passive sentence:",
      ["Women are encouraged to participate in politics.", "Women encourage to participate in politics.", "Women are encourage to participate in politics.", "Women is encouraged to participate in politics."],
      "The passive is formed with «be» + past participle: are encouraged."
    ),
  ],
  "en-2bac-unit6-culture": [
    Q(
      "Which relative pronoun completes: «The artist ___ paintings I admire lives in Asilah.»?",
      ["whose", "who", "which", "where"],
      "«Whose» shows possession: the artist's paintings."
    ),
    Q(
      "Which word means the use of irony to criticise society?",
      ["satire", "harmony", "heritage", "festival"],
      "Satire uses humour and irony to criticise people, ideas or social habits."
    ),
  ],
  "en-2bac-unit7-citizenship": [
    Q(
      "Which phrase expresses civic responsibility?",
      ["voting in local elections", "avoiding all public duties", "ignoring community problems", "refusing every debate"],
      "Voting is a civic duty that lets citizens take part in public life."
    ),
    Q(
      "Choose the correct reported sentence:",
      ["She said she was busy that day.", "She said she is busy that day.", "She said she busy that day.", "She said she be busy that day."],
      "After «she said», the present is backshifted to the past: she was busy that day."
    ),
  ],
  "en-2bac-unit8-organizations": [
    Q(
      "UNICEF works mainly for:",
      ["children's rights and welfare", "international trade tariffs", "military alliances", "space exploration"],
      "UNICEF is a United Nations agency that protects children's rights, health and education."
    ),
    Q(
      "Which organization protects human rights worldwide?",
      ["The United Nations", "A local club", "A private bank", "A sports team"],
      "The United Nations promotes peace, cooperation and human rights across its member states."
    ),
  ],
  "en-2bac-unit9-science": [
    Q(
      "Choose the correct conditional sentence:",
      ["If I had studied harder, I would have passed.", "If I studied harder, I will pass.", "If I have studied harder, I would pass.", "If I study harder, I would have passed."],
      "The third conditional uses «had + past participle» and «would have + past participle»."
    ),
    Q(
      "Which word means a scientific test?",
      ["experiment", "opinion", "rumour", "habit"],
      "An experiment is a controlled test used to check a scientific hypothesis."
    ),
  ],
  "en-2bac-unit10-braindrain": [
    Q(
      "Brain drain means:",
      ["the emigration of skilled people to other countries", "the growth of local farms", "the study of the brain", "the return of all workers"],
      "Brain drain is the departure of educated and skilled workers from their home country."
    ),
    Q(
      "Which sentence uses the present perfect correctly?",
      ["Many graduates have left the country.", "Many graduates has left the country.", "Many graduates have leave the country.", "Many graduates has leave the country."],
      "The present perfect is «have/has + past participle»: many graduates have left."
    ),
  ],
  "histgeo-lesson-1": [
    Q(
      "ما هي أبرز مظاهر التحولات الاقتصادية في العالم خلال القرن 19؟",
      ["الثورة الصناعية وتوسع الرأسمالية", "تراجع الصناعة وظهور الإقطاع", "انغلاق الأسواق الوطنية", "الاعتماد على اقتصاد الغابات فقط"],
      "خلاصة: وسّعت الثورة الصناعية الإنتاج والتبادل التجاري وأرست النظام الرأسمالي في أوروبا خلال القرن 19."
    ),
    Q(
      "أي مبدأ من مبادئ الليبرالية الاقتصادية؟",
      ["حرية المنافسة وعدم تدخل الدولة في الاقتصاد", "احتكار التجارة من طرف الملك", "تجميد الملكية الفردية", "منع الأجور وتقييد العمل"],
      "خلاصة: الليبرالية الاقتصادية تدافع عن حرية السوق والملكية الفردية والمنافسة وحد أدنى من تدخل الدولة."
    ),
    Q(
      "ما أبرز نتيجة اجتماعية للتصنيع في القرن 19؟",
      ["ظهور الطبقة العاملة وتفاقم المسألة الاجتماعية", "اختفاء المدن الصناعية", "انقراض البرجوازية", "تراجع الهجرة نحو المدن"],
      "خلاصة: أدى التصنيع إلى تكدس العمال في المدن وظهور مطالب اجتماعية حول الأجور وظروف العمل."
    ),
    Q(
      "أي تحول فكري رافق التحولات الاقتصادية في القرن 19؟",
      ["انتشار الأفكار الليبرالية والاشتراكية", "هيمنة الفكر الإقطاعي", "انغلاق الجامعات", "رفض العلوم التجريبية"],
      "خلاصة: أنتجت التحولات الاجتماعية صراعا فكريا بين الليبرالية والاشتراكية حول قضايا العدالة والعمل."
    ),
    Q(
      "في أي مجالين برز التحول الفكري والثقافي خلال القرن 19؟",
      ["العلوم والفنون", "الإقطاع والزراعة التقليدية", "الجيوش الإقطاعية", "الطرق التجارية القديمة"],
      "خلاصة: شهد القرن 19 تقدما علميا وفنيا واسعا بفضل الطابع العلمي والحرية الفكرية والفنية."
    ),
  ],
  "histgeo-lesson-4": [
    Q(
      "وقعت معركة إيسلي بين المغرب وفرنسا سنة:",
      ["1844", "1830", "1856", "1860"],
      "خلاصة: انتصرت فرنسا في معركة إيسلي سنة 1844 بعد دعمها للأمير عبد القادر الجزائري."
    ),
    Q(
      "فرضت فرنسا على المغرب معاهدة لالة مغنية سنة:",
      ["1845", "1830", "1860", "1880"],
      "خلاصة: نظمت معاهدة لالة مغنية سنة 1845 ترسيم الحدود المغربية الجزائرية لصالح التوسع الفرنسي."
    ),
    Q(
      "ما سبب الحرب بين المغرب وإسبانيا في 1859-1860؟",
      ["اعتداء إسبانيا على مدينة سبتة ومطالبها التوسعية", "خلاف حول تجارة الفوسفاط", "نزاع حول مدينة طنجة فقط", "تدخل بريطانيا في الريف"],
      "خلاصة: انتهت حرب 1859-1860 بهزيمة المغرب ومعاهدة واد راس التي فرضت تعويضات وامتيازات لصالح إسبانيا."
    ),
    Q(
      "أي إصلاح عسكري قام به المغرب في القرن 19؟",
      ["إعادة تنظيم الجيش وإدخال أساليب حديثة", "إلغاء الجيش نهائيا", "الاعتماد على الجيوش الأجنبية فقط", "منع تصنيع الأسلحة"],
      "خلاصة: حاول المغرب تحديث جيشه وأسطوله وتنظيم إدارته، لكن محدودية الإمكانيات أضعفت هذه الإصلاحات."
    ),
    Q(
      "ما دلالة مؤتمر مدريد سنة 1880؟",
      ["تعزيز الامتيازات الأجنبية وتقييد سيادة المغرب", "استقلال المغرب عن القوى الأوروبية", "إلغاء كل المعاهدات السابقة", "توحيد المغرب مع الجزائر"],
      "خلاصة: كرّس مؤتمر مدريد 1880 الامتيازات الأجنبية السياسية والاقتصادية والقضائية في المغرب."
    ),
  ],
  "histgeo-lesson-5": [
    Q(
      "وُقع عقد الحماية على المغرب سنة:",
      ["1912", "1906", "1911", "1919"],
      "خلاصة: وُقع عقد الحماية في 30 مارس 1912 بفاس، وفرض على المغرب نظام الحماية الفرنسية والإسبانية."
    ),
    Q(
      "أول مقيم عام فرنسي في المغرب كان:",
      ["هوبير ليوطي", "تيودور ستينج", "مارشال بيتان", "شارل ديغول"],
      "خلاصة: تولى ليوطي الإقامة العامة من 1912 إلى 1925 وأرسى أسس الإدارة الاستعمارية بالمغرب."
    ),
    Q(
      "ارتبطت مقاومة قبائل زايان بقيادة:",
      ["موحا أوحمو الزياني", "محمد بن عبد الكريم الخطابي", "عسو أوبسلام", "أحمد الهيبة"],
      "خلاصة: قاد موحا أوحمو الزياني مقاومة مسلحة ضد الاحتلال الفرنسي في الأطلس المتوسط، ومن أبرز معاركها الهري."
    ),
    Q(
      "قاد المقاومة الريفية ضد الاحتلال الإسباني والفرنسي:",
      ["محمد بن عبد الكريم الخطابي", "موحا أوحمو الزياني", "عسو أوبسلام", "أحمد الهيبة"],
      "خلاصة: حقق محمد بن عبد الكريم الخطابي انتصارات في معركة أنوال 1921 وأقام جمهورية الريف."
    ),
    Q(
      "من آليات الاستغلال الاستعماري للمغرب:",
      ["نهب الفوسفاط والاستيلاء على الأراضي والبناء للسكك الحديدية", "توزيع الأراضي على الفلاحين المغاربة", "تطوير الصناعة الوطنية", "إلغاء الرسوم الجمركية عن المنتوجات المغربية"],
      "خلاصة: وجّه الاستعمار الاقتصاد المغربي لخدمة فرنسا عبر الفوسفاط والفلاحة والبنية التحتية والنقل."
    ),
  ],
  "histgeo-lesson-6": [
    Q(
      "أصدر السلطات الاستعمارية الظهير البربري سنة:",
      ["1930", "1912", "1934", "1944"],
      "خلاصة: أثار الظهير البربري 1930 احتجاج الحركة الوطنية لأنه حاول فصل المغاربة وتقسيمهم."
    ),
    Q(
      "من مطالب الحركة الوطنية في برنامج الإصلاحات لسنة 1934:",
      ["تشكيل حكومة مسؤولة أمام البرلمان", "طرد كل الفرنسيين فورا", "إلغاء الملكية", "التحالف مع ألمانيا"],
      "خلاصة: طالب برنامج 1934 بإصلاحات سياسية واجتماعية وإدارية دون المطالبة المباشرة بالاستقلال."
    ),
    Q(
      "قدمت الحركة الوطنية وثيقة المطالبة بالاستقلال في:",
      ["11 يناير 1944", "30 مارس 1912", "20 أغسطس 1953", "6 نونبر 1975"],
      "خلاصة: كانت وثيقة 11 يناير 1944 خطوة حاسمة حوّلت المطالب إلى مطلب صريح بالاستقلال."
    ),
    Q(
      "نُفي الملك محمد الخامس سنة 1953 وعاد إلى المغرب سنة:",
      ["1953 و1955", "1944 و1956", "1956 و1961", "1930 و1944"],
      "خلاصة: نفى الاستعمار محمد الخامس في 1953، وعاد في 1955 بعد المقاومة الشعبية والثورة الملكية."
    ),
    Q(
      "خرجت المسيرة الخضراء نحو الصحراء المغربية سنة:",
      ["1975", "1956", "1961", "1991"],
      "خلاصة: أتاحت المسيرة الخضراء 1975 استرجاع الصحراء المغربية وتنظيمها ضمن السيادة الوطنية."
    ),
  ],
  "histgeo-lesson-7": [
    Q(
      "التنمية بالمعنى الشامل تعني:",
      ["تحسنا شاملا في المستوى الاقتصادي والاجتماعي والثقافي", "زيادة الإنتاج الفلاحي فقط", "بناء المدن دون الريف", "الاعتماد على المساعدات الخارجية"],
      "خلاصة: التنمية عملية متعددة الأبعاد تشمل الاقتصاد والتعليم والصحة والبنية التحتية وتوزيع الثروة."
    ),
    Q(
      "يقيس مؤشر التنمية البشرية أساسا:",
      ["الصحة والتعليم ومستوى العيش", "حجم الجيش فقط", "عدد المساجد", "طول السكك الحديدية"],
      "خلاصة: يجمع مؤشر التنمية البشرية بين أمل الحياة والتعليم والدخل الفردي لقياس مستوى رفاه السكان."
    ),
    Q(
      "من المقومات البشرية للتنمية بالمغرب:",
      ["السكان والشباب واليد العاملة", "المطر وحدها", "الفوسفاط فقط", "الموقع الجغرافي فقط"],
      "خلاصة: يشكل الرأسمال البشري عنصرا محوريا إلى جانب الموارد الطبيعية في تحقيق التنمية."
    ),
    Q(
      "من مظاهر التفاوت المجالي بالمغرب:",
      ["الفوارق بين المدن والمناطق القروية", "تساوي الدخل في كل الجهات", "اختفاء الهجرة الداخلية", "توازن كامل في الخدمات"],
      "خلاصة: يظهر التفاوت المجالي في الخدمات والفرص بين المدن والريف وبين الجهات الساحلية والداخلية."
    ),
    Q(
      "التنمية المستدامة تعني تلبية حاجات الحاضر:",
      ["دون الإضرار بحاجات الأجيال القادمة", "دون أي اعتبار للبيئة", "مع استنزاف كل الموارد", "بالاعتماد على التلوث الصناعي"],
      "خلاصة: توازن التنمية المستدامة بين النمو الاقتصادي والعدالة الاجتماعية وحماية البيئة."
    ),
  ],
  "histgeo-lesson-8": [
    Q(
      "يهدف إعداد التراب الوطني أساسا إلى:",
      ["تحقيق توازن المجال وتقليص التفاوتات الجهوية", "تركيز كل الأنشطة في الدار البيضاء", "منع بناء المدن الجديدة", "إهمال العالم القروي"],
      "خلاصة: إعداد التراب سياسة عمومية لتوزيع الأنشطة والخدمات بشكل متوازن بين الجهات."
    ),
    Q(
      "من وسائل دعم العالم القروي في سياسة إعداد التراب:",
      ["الإنعاش الفلاحي وتوفير الماء والطرق", "هجرة قسرية للسكان نحو المدن", "منع الاستثمار الفلاحي", "إلغاء المدارس القروية"],
      "خلاصة: يرتكز دعم الريف على السقي والطرق والكهرباء والتعليم والصحة لتثبيت السكان وتنمية أنشطتهم."
    ),
    Q(
      "تهدف سياسة إنشاء الأقطاب الصناعية والمدن الجديدة إلى:",
      ["تخفيف الضغط على المدن الكبرى وتوزيع الأنشطة", "تفريغ المناطق الداخلية من سكانها", "إلغاء الصناعة الوطنية", "تقوية اكتظاظ المدن الساحلية"],
      "خلاصة: الأقطاب الصناعية والمدن الجديدة وسائل لتوجيه الاستثمار وخفض التمركز الحضري."
    ),
    Q(
      "من تحديات سياسة إعداد التراب بالمغرب:",
      ["النمو الحضري السريع والتفاوت الجهوي", "انعدام الهجرة الداخلية", "تساوي الخدمات بين الجهات", "تراجع التمدين"],
      "خلاصة: يواجه إعداد التراب ضغطا حضريا ونموا سكانيا سريعا وتفاوتا في توزيع الخدمات والاستثمار."
    ),
    Q(
      "أي إجراء ينسجم مع إعداد التراب الوطني؟",
      ["توزيع المشاريع والخدمات على جميع الجهات", "تركيز المدارس في جهة واحدة", "منع الاستثمار في الريف", "إلغاء التخطيط الجهوي"],
      "خلاصة: يعتمد إعداد التراب على التخطيط الجهوي وتوزيع المشاريع والخدمات بشكل عادل."
    ),
  ],
  "histgeo-lesson-9": [
    Q(
      "يقصد بالخصاص المائي:",
      ["ندرة الماء وعدم كفايته لحاجات السكان", "وفرة الماء في كل الفصول", "تلوث الماء فقط", "زيادة التساقطات"],
      "خلاصة: يعاني العالم العربي من خصاص مائي بسبب قلة التساقطات وارتفاع الطلب وتغير المناخ."
    ),
    Q(
      "التصحر هو:",
      ["تدهور الأراضي في المناطق الجافة وشبه الجافة", "تحول الصحراء إلى غابات", "زيادة التساقطات المطرية", "توسع الأراضي الخصبة"],
      "خلاصة: التصحر تدهور بيئي يفقد الأرض قدرتها الإنتاجية بسبب الجفاف والاستغلال المفرط."
    ),
    Q(
      "من أسباب التصحر:",
      ["الرعي المفرط وإزالة الغابات والجفاف", "التشجير المنظم", "الري بالتنقيط", "بناء السدود"],
      "خلاصة: يؤدي قطع الأشجار والرعي الجائر والجفاف إلى تآكل التربة وفقدان خصوبتها."
    ),
    Q(
      "من وسائل مواجهة الخصاص المائي:",
      ["بناء السدود وتحلية مياه البحر وترشيد الاستعمال", "إهدار الماء في السقي التقليدي", "تجفيف الأنهار", "منع إعادة استعمال المياه"],
      "خلاصة: يواجه الخصاص المائي بتخزين الماء وتحليته وإعادة استعماله والري الاقتصادي."
    ),
    Q(
      "من إجراءات محاربة التصحر:",
      ["التشجير والري بالتنقيط وتنظيم الرعي", "الرعي الجائر", "حرق الغابات", "توسيع الزراعة البورية في المناطق الجافة"],
      "خلاصة: محاربة التصحر تقوم على حماية الغطاء النباتي وترشيد الموارد الطبيعية."
    ),
  ],
  "traduction-math-pc-svt": [
    Q(
      "أي مصطلح ينتمي إلى مجال الرياضيات؟",
      ["الدالة", "الخلية", "الحمض", "المورثة"],
      "خلاصة: مصطلح «الدالة» رياضي، أما الخلية والمورثة فمن علوم الحياة والحمض من الكيمياء."
    ),
    Q(
      "أي مصطلح ينتمي إلى مجال علوم الحياة والأرض؟",
      ["الخلية", "التفاضل", "الجهد الكهربائي", "التركيز المولي"],
      "خلاصة: الخلية وحدة بنيوية ووظيفية للكائن الحي، وتنتمي إلى علوم الحياة والأرض."
    ),
    Q(
      "المعنى العربي الصحيح لمصطلح «متجهة» هو:",
      ["كمية لها مقدار واتجاه", "عدد صحيح نسبي", "جملة من المعادلات", "نسبة مئوية"],
      "خلاصة: المتجهة كمية فيزيائية أو رياضية يحددها المقدار والاتجاه والمنحى ونقطة التأثير."
    ),
    Q(
      "أي مما يلي مصطلح كيميائي؟",
      ["التفاعل", "الزاوية", "الصبغي", "النهاية"],
      "خلاصة: التفاعل تحول كيميائي بين مواد متفاعلة ينتج عنه مواد جديدة."
    ),
    Q(
      "ترجمة المصطلح العلمي تقتضي:",
      ["توحيد المصطلح ومراعاة الدقة العلمية", "استعمال ألفاظ أدبية غامضة", "تغيير المعنى حسب السياق", "ترجمة كل كلمة على حدة"],
      "خلاصة: المصطلح العلمي يجب أن يكون دقيقا وموحدا وثابت الدلالة في كل النص."
    ),
  ],
  "traduction-lesson-2": [
    Q(
      "ما وظيفة أدوات الربط المنطقية في النص العلمي؟",
      ["توضيح العلاقات بين الأفكار", "إطالة النص دون فائدة", "إخفاء المعنى", "تغيير الموضوع"],
      "خلاصة: أدوات الربط المنطقي توضح علاقات السببية والنتيجة والتقابل بين الأفكار العلمية."
    ),
    Q(
      "أي أداة تفيد السببية في النص العلمي؟",
      ["لأن", "إذن", "أما", "لكن"],
      "خلاصة: «لأن» تربط النتيجة بسببها، وهي من أدوات التعليل والسببية."
    ),
    Q(
      "أي أداة تفيد الاستنتاج؟",
      ["إذن", "بينما", "غير أن", "على الرغم من"],
      "خلاصة: «إذن» تفيد الاستنتاج والنتيجة المنطقية المبنية على ما قبلها."
    ),
    Q(
      "عند ترجمة جملة علمية مبنية للمجهول يجب:",
      ["الحفاظ على الدقة والأسلوب العلمي", "تحويلها إلى نص أدبي", "حذف الفعل", "إضافة رأي المترجم"],
      "خلاصة: ترجمة المبني للمجهول علميا تقتضي الحفاظ على المعنى والموضوعية ووضوح الفاعل عند الحاجة."
    ),
    Q(
      "من خصائص الجملة العلمية:",
      ["الإيجاز والوضوح والموضوعية", "الغموض والصور الشعرية", "الإطناب والعاطفة", "السخرية والمبالغة"],
      "خلاصة: تتسم الجملة العلمية بالدقة والوضوح والموضوعية واستعمال المصطلح المحدد."
    ),
  ],
  "traduction-lesson-3": [
    Q(
      "أول خطوة في ترجمة النص العلمي هي:",
      ["قراءة النص وفهم معناه العام", "ترجمة الكلمات كلمة كلمة", "تغيير عنوان النص", "حذف المصطلحات الصعبة"],
      "خلاصة: تبدأ الترجمة بفهم النص الأصلي ومجال تخصصه قبل الشروع في نقل المعنى."
    ),
    Q(
      "الترجمة الجيدة للنص العلمي تقوم على:",
      ["نقل المعنى مع احترام الدقة العلمية", "الترجمة الحرفية لكل كلمة", "إضافة آراء شخصية", "تبسيط المصطلحات العلمية"],
      "خلاصة: الترجمة العلمية الجيدة تنقل المعنى بدقة وتحافظ على المصطلح وأسلوب النص."
    ),
    Q(
      "ما يجب تجنبه في ترجمة النصوص العلمية؟",
      ["الترجمة الحرفية التي تشوه المعنى", "التحقق من المصطلحات", "مراجعة النص", "احترام تركيب اللغة الهدف"],
      "خلاصة: الترجمة الحرفية تفسد المعنى العلمي، لذلك يجب ترجمة الفكرة لا الكلمة."
    ),
    Q(
      "يجب أن يكون المصطلح العلمي في الترجمة:",
      ["دقيقا وموحدا في كل النص", "متغيرا في كل فقرة", "أدبيا وغير محدد", "مترجما حرفيا دائما"],
      "خلاصة: توحيد المصطلح يضمن انسجام النص العلمي ووضوحه للقارئ."
    ),
    Q(
      "آخر خطوة في عملية الترجمة هي:",
      ["مراجعة النص وتنقيحه", "قراءة العنوان فقط", "حذف الفقرات الصعبة", "تغيير مجال النص"],
      "خلاصة: المراجعة النهائية تكشف أخطاء المعنى والمصطلح وتضمن جودة الترجمة."
    ),
  ],
};
