export type LabExplanation = {
  fr: string[];
  ar: string[];
};

export const LAB_EXPLANATIONS: Record<string, LabExplanation> = {
  "tp_titration": {
    fr: [
      "Départ (acide) : Le bêcher contient un acide (pH très bas).",
      "Ajout de la base : Les gouttes tombent de la burette et neutralisent progressivement l'acide.",
      "Point d'équivalence (`E`) : Basculement brutal du pH autour de `pH = 7`, moment exact de la neutralisation.",
      "Après l'équivalence : Le milieu devient basique et la courbe se stabilise en haut.",
    ],
    ar: [
      "البداية (حمضي): الإناء يحتوي على محلول حمضي (pH منخفض جداً).",
      "إضافة القاعدة: تتساقط قطرات القاعدة من السحاحة لتعادل الحمض تدريجياً.",
      "نقطة التكافؤ (`E`): قفزة عمودية سريعة في الـ pH عند تقاطع المنحنى مع خط `pH = 7`، وهي لحظة التعادل.",
      "بعد التكافؤ: يصبح المحلول قاعدياً ويستقر المنحنى في الأعلى.",
    ],
  },
  "tp_decay": {
    fr: [
      "Noyaux instables : Chaque noyau radioactif a une probabilité fixe de se désintégrer au hasard.",
      "Désintégration : Un flash signale la transformation d'un noyau père en noyau fils plus stable.",
      "Demi-vie (`t₁/₂`) : Temps au bout du lequel la moitié des noyaux initiaux ont disparu.",
      "Courbe `N(t)` : La population décroît de façon exponentielle sans jamais atteindre exactement zéro.",
    ],
    ar: [
      "نوى غير مستقرة: كل نواة مشعة لها احتمال ثابت للتفتت بشكل عشوائي.",
      "التفتت: وميض يشير إلى تحول النواة الأم إلى نواة بنت أكثر استقراراً.",
      "عمر النصف (`t₁/₂`): المدة اللازمة لتفتت نصف عدد النوى البدئية.",
      "منحنى `N(t)`: يتناقص عدد النوى بشكل أسّي تدريجياً دون أن يساوي الصفر تماماً.",
    ],
  },
  "tp_waves": {
    fr: [
      "Propagation : La perturbation avance le long de la corde ou de la surface sans transporter de matière.",
      "Oscillation locale : Chaque point monte et descend perpendiculairement à la direction de propagation.",
      "Longueur d'onde (`λ`) : Distance entre deux crêtes consécutives (`λ = v / f`).",
      "Effet de la fréquence : Plus `f` augmente, plus les vagues se resserrent pour une même vitesse `v`.",
    ],
    ar: [
      "الانتشار: ينتقل الاضطراب عبر الوسط المادي دون انتقال للمادة نفسها.",
      "الاهتزاز الموضعي: كل نقطة تصعد وتنزل عمودياً على اتجاه انتشار الموجة.",
      "طول الموجة (`λ`): المسافة بين قمتين متتاليتين (`λ = v / f`).",
      "أثر التردد: كلما ارتفع التردد `f` تقاربت القمم عند نفس السرعة `v`.",
    ],
  },
  "tp_ohm": {
    fr: [
      "Tension (`U`) : Elle pousse les charges électriques à travers le circuit.",
      "Résistance (`R`) : Elle freine le passage du courant électrique (`I = U / R`).",
      "Mouvement des porteurs : Plus `I` est grand, plus les points de courant circulent vite dans la boucle.",
      "Puissance dissipée : L'énergie transformée en chaleur (`P = U · I`) fait chauffer le résistor.",
    ],
    ar: [
      "التوتر (`U`): يدفع الشحنات الكهربائية للتحرك داخل الدارة.",
      "المقاومة (`R`): تعيق مرور التيار الكهربائي (`I = U / R`).",
      "حركة الشحنات: كلما زادت شدة التيار `I` زادت سرعة الشحنات المتحركة في الدارة.",
      "القدرة المبددة: الطاقة المحولة إلى حرارة (`P = U · I`) ترفع سخونة المقاومة.",
    ],
  },
  "tp_projectile": {
    fr: [
      "Lancement : La vitesse initiale se décompose en une composante horizontale `vₓ` et verticale `vᵧ`.",
      "Mouvement horizontal : Sans frottement, `vₓ` reste constante pendant tout le vol.",
      "Gravité : Seule `vᵧ` change sous l'effet de `g` (elle s'annule au sommet puis devient négative).",
      "Trajectoire : La combinaison des deux forme une parabole dont la portée dépend de l'angle et de `v₀`.",
    ],
    ar: [
      "الانطلاق: تنقسم السرعة البدئية إلى مركبة أفقية `vₓ` وأخرى عمودية `vᵧ`.",
      "أفقياً: بإهمال احتكاك، تبقى السرعة `vₓ` ثابتة طيلة مدة الطيران.",
      "الجاذبية: تتغير `vᵧ` فقط بفعل الثقالة `g` (تنعدم في القمة ثم تصبح سالبة).",
      "المسار: ينتج عنهما مسار شلجمي يتحدد مداه بالسرعة البدئية وزاوية الإطلاق.",
    ],
  },
  "tp_solution_ph": {
    fr: [
      "Milieu acide (`pH < 7`) : Les ions `H₃O⁺` dominent largement dans la solution.",
      "Milieu neutre (`pH = 7`) : Les concentrations en `H₃O⁺` et `OH⁻` sont égales.",
      "Milieu basique (`pH > 7`) : Les ions `OH⁻` deviennent majoritaires.",
      "Échelle logarithmique : Baisser le pH de `1` unité multiplie `[H₃O⁺]` par `10`.",
    ],
    ar: [
      "وسط حمضي (`pH < 7`): تسود أيونات `H₃O⁺` بكثرة داخل المحلول.",
      "وسط محايد (`pH = 7`): يتساوى تركيز أيونات `H₃O⁺` و `OH⁻`.",
      "وسط قاعدي (`pH > 7`) : تصبح أيونات `OH⁻` هي الأغلبية.",
      "سلم لوغاريتمي: انخفاض الـ pH بدرجة واحدة يضرب تركيز `[H₃O⁺]` في `10`.",
    ],
  },
  "tp_rc": {
    fr: [
      "Départ (`t = 0`) : Le condensateur est déchargé (`u_C = 0`) et le courant `i` est maximal.",
      "Charge progressive : Les charges s'accumulent sur les armatures, `u_C(t)` monte et `i(t)` diminue.",
      "Constante de temps (`τ = R·C`) : À `t = τ`, le condensateur atteint `63%` de la tension `E`.",
      "Régime permanent : Vers `5τ`, `u_C ≈ E` et le courant devient quasi nul.",
    ],
    ar: [
      "البداية (`t = 0`): يكون المكثف فارغاً (`u_C = 0`) وتكون شدة التيار `i` قصوية.",
      "الشحن التدريجي: تتراكم الشحنات على اللبوسين، فيرتفع `u_C(t)` ويتناقص `i(t)`.",
      "ثابتة الزمن (`τ = R·C`): عند `t = τ` يصل توتر المكثف إلى `63%` من `E`.",
      "النظام الدائم: عند `5τ` تقريباً يصبح `u_C ≈ E` وينعدم التيار عملياً.",
    ],
  },
  "tp_rl": {
    fr: [
      "Départ (`t = 0`) : La bobine s'oppose à la variation du courant (`i(0) = 0`).",
      "Établissement : Le courant `i(t)` augmente progressivement tout en créant un champ magnétique.",
      "Constante de temps (`τ = L / R`) : Plus `L` est grande, plus le courant met de temps à s'établir.",
      "Régime permanent : Le courant se stabilise à `I_max = E / R` (vers `5τ`).",
    ],
    ar: [
      "البداية (`t = 0`): تقاوم الوشيعة التغير المفاجئ للتيار فيكون `i(0) = 0`.",
      "تكوّن التيار: يزداد التيار `i(t)` تدريجياً مولداً مجالاً مغناطيسياً حول الوشيعة.",
      "ثابتة الزمن (`τ = L / R`): كلما زادت معامل التحريض `L` طال زمن استقرار التيار.",
      "النظام الدائم: يستقر التيار عند القيمة القصوية `I_max = E / R` (قرابة `5τ`).",
    ],
  },
  "tp_lens": {
    fr: [
      "Rayons caractéristiques : Un rayon parallèle à l'axe passe par le foyer `F'`, celui passant par `O` n'est pas dévié.",
      "Image réelle (`OA > f'`) : Les rayons convergent après la lentille et forment une image renversée.",
      "Au foyer (`OA = f'`) : Les rayons émergents sont parallèles, l'image est rejetée à l'infini.",
      "Image virtuelle (`OA < f'`) : La lentille agit comme une loupe et donne une image droite et agrandie.",
    ],
    ar: [
      "الأشعة المميزة: الشعاع الموازي للمحور يمر بالبؤرة `F'`، والمار بالمركز `O` لا ينحرف.",
      "صورة حقيقية (`OA > f'`): تتجمع الأشعة خلف العدسة وتُكوّن صورة مقلوبة.",
      "عند البؤرة (`OA = f'`): تخرج الأشعة متوازية وتتكون الصورة في المالانهاية.",
      "صورة وهمية (`OA < f'`): تعمل العدسة كمكبر وتعطي صورة معتدلة ومكبرة.",
    ],
  },
  "tp_freefall": {
    fr: [
      "Seule force : Seul le poids agit sur l'objet (frottements négligés).",
      "Accélération constante : La vitesse augmente de manière linéaire (`v = g·t`).",
      "Points stroboscopiques : L'écart croissant entre deux positions successives montre l'accélération.",
      "Effet de la planète : Plus `g` est fort (ex. Terre vs Lune), plus la chute est rapide.",
    ],
    ar: [
      "قوة وحيدة: يخضع الجسم لوزنه فقط بإهمال احتكاك الهواء.",
      "تسارع ثابت: تزداد السرعة بشكل خطي مع الزمن (`v = g·t`).",
      "النقاط المتعاقبة: تزايد المسافة بين نقطتين متتاليتين يبرهن على تسارع الحركة.",
      "أثر الكوكب: كلما كبرت `g` (الأرض مقارنة بالقمر) كان السقوط أسرع.",
    ],
  },
  "tp_pendulum": {
    fr: [
      "Force de rappel : La pesanteur ramène constamment la masse vers la position verticale d'équilibre.",
      "Échange d'énergie : L'énergie potentielle est maximale aux extrémités, l'énergie cinétique au passage vertical.",
      "Période propre (`T`) : Pour de petits angles, `T = 2π√(L/g)` dépend surtout de la longueur `L`.",
      "Amortissement : Sans frottement, l'oscillation se répète indéfiniment.",
    ],
    ar: [
      "قوة الإرجاع: تعيد الجاذبية الكتلة باستمرار نحو موضع التوازن العمودي.",
      "تبادل الطاقة: تبلغ الطاقة الكامنة أقصاها عند الطرفين والحركية في الوسط.",
      "الدور الخاص (`T`): للزوايا الصغيرة، `T = 2π√(L/g)` يتعلق أساساً بالطول `L`.",
      "الاستمرارية: بدون احتكاك تتكرر التذبذبات بنفس السعة.",
    ],
  },
  "tp_diffraction": {
    fr: [
      "Obstacle étroit : Quand la lumière traverse une fente fine `a`, elle s'étale au lieu d'aller tout droit.",
      "Tache centrale (`L`) : Elle est plus large et plus lumineuse que les taches latérales.",
      "Relation clé : Plus la fente `a` est étroite (ou `λ` grande), plus la figure s'élargit (`L = 2λD / a`).",
      "Nature ondulatoire : Ce phénomène prouve que la lumière se comporte comme une onde.",
    ],
    ar: [
      "حاجز ضيق: عند مرور الضوء عبر شق ضيق `a` ينفرج وينتشر بدلاً من السير المستقيم.",
      "البقعة المركزية (`L`): هي أعرض وأشد إضاءة من البقع الجانبية.",
      "العلاقة الأساسية: كلما ضاق الشق `a` (أو كبر `λ`) زاد عرض البقعة (`L = 2λD / a`).",
      "الطبيعة الموجية: هذه الظاهرة تثبت أن للضوء طبيعة موجية.",
    ],
  },
  "tp_doppler": {
    fr: [
      "Source en mouvement : Elle rattrape les ondes émises devant elle et s'éloigne de celles derrière.",
      "Compression à l'avant : Les fronts d'onde se resserrent, donc la fréquence perçue augmente (son plus aigu).",
      "Étirement à l'arrière : Les fronts d'onde s'espacent, donc la fréquence perçue baisse (son plus grave).",
      "Vitesse : Plus la source va vite, plus le décalage de fréquence est marqué.",
    ],
    ar: [
      "مصدر متحرك: يلحق المصدر بالموجات أمامه ويبتعد عن الموجات خلفه.",
      "انضغاط أمامي: تتقارب جبهات الموجة فيرتفع التردد المسموع (صوت أحدّ).",
      "تمدد خلفي: تتباعد جبهات الموجة فينخفض التردد المسموع (صوت أغلظ).",
      "السرعة: كلما زادت سرعة المصدر زاد الفارق في التردد.",
    ],
  },
  "tp_cell": {
    fr: [
      "Anode (`-`) : Le métal s'oxyde et libère des électrons dans le circuit extérieur.",
      "Cathode (`+`) : Les électrons arrivent et réduisent les ions de la demi-pile positive.",
      "Pont salin : Il assure la neutralité électrique grâce au déplacement des ions.",
      "Force électromotrice (`E`) : Plus l'écart entre les deux couples redox est grand, plus la tension est élevée.",
    ],
    ar: [
      "الأنود (`-`): يتأكسد الفلز ويحرر الإلكترونات نحو الدارة الخارجية.",
      "الكاثود (`+`): تصل الإلكترونات فتختزل أيونات نصف العمود الموجب.",
      "الجسر الملحي: يضمن التعادل الكهربائي عبر حركة الأيونات.",
      "القوة المحركة الكهربائية (`E`): كلما كبر الفرق بين المزدوجتين ارتفع التوتر.",
    ],
  },
  "tp_tangent": {
    fr: [
      "Point mobile (`x₀`) : Le point glisse le long de la courbe `C_f`.",
      "Tangente (`T`) : Sa pente est exactement le nombre dérivé `f'(x₀)`.",
      "Signe de `f'(x₀)` : Si la courbe monte, la pente est positive ; si elle descend, elle est négative.",
      "Extremum : Quand la tangente devient horizontale, `f'(x₀) = 0`.",
    ],
    ar: [
      "نقطة متحركة (`x₀`): تنزلق النقطة على طول المنحنى `C_f`.",
      "المماس (`T`): ميله يساوي بالضبط العدد المشتق `f'(x₀)`.",
      "إشارة `f'(x₀)`: عند صعود المنحنى يكون الميل موجباً وعند نزوله سالباً.",
      "المطرف: عندما يصبح المماس أفقياً يكون `f'(x₀) = 0`.",
    ],
  },
  "tp_integral": {
    fr: [
      "Découpage : L'intervalle `[0, b]` est divisé en `n` petits rectangles sous la courbe.",
      "Somme de Riemann (`Sₙ`) : La somme des aires des rectangles approche l'aire exacte.",
      "Convergence : Quand `n` augmente, l'erreur entre `Sₙ` et `I` diminue rapidement.",
      "Intégrale (`I`) : C'est la limite exacte de l'aire sous `C_f` lorsque `n` tend vers +∞.",
    ],
    ar: [
      "التجزئة: يُقسّم المجال `[0, b]` إلى `n` مستطيلات صغيرة تحت المنحنى.",
      "مجموع ريمان (`Sₙ`): مجموع مساحات المستطيلات يُقرّب المساحة الحقيقية.",
      "التقارب: كلما زاد عدد المستطيلات `n` اقترب `Sₙ` من القيمة الدقيقة `I`.",
      "التكامل (`I`): هو النهاية الدقيقة للمساحة تحت `C_f` عندما يؤول `n` إلى `+∞`.",
    ],
  },
  "tp_sequences": {
    fr: [
      "Termes discrets : Chaque point `(k, uₖ)` représente un terme de la suite.",
      "Suite géométrique : Chaque terme est obtenu en multipliant le précédent par la raison `q`.",
      "Comportement : Selon la valeur de `q`, la suite converge vers `0`, reste constante ou diverge.",
    ],
    ar: [
      "حدود متقطعة: كل نقطة `(k, uₖ)` تمثل حداً من حدود المتتالية.",
      "متتالية هندسية: ننتقل من حد إلى الموالي بضربه في الأساس `q`.",
      "السلوك: حسب قيمة `q` تتقارب المتتالية نحو `0` أو تبقى ثابتة أو تتباعد.",
    ],
  },
  "tp_complex": {
    fr: [
      "Affixe `z = a + ib` : Le point `M` associe la partie réelle `a` (abscisse) et imaginaire `b` (ordonnée).",
      "Module `|z|` : Longueur du vecteur `OM`, égale à `√(a² + b²)`.",
      "Argument `θ` : Angle orienté entre l'axe des réels et le vecteur `OM`.",
    ],
    ar: [
      "اللاحقة `z = a + ib`: الجزء الحقيقي `a` هو أفصول النقطة `M` والجزء التخيلي `b` هو ترتيبها.",
      "المعيار `|z|`: طول المتجهة `OM` ويساوي `√(a² + b²)`.",
      "العمدة `θ`: الزاوية الموجهة بين المحور الحقيقي والمتجهة `OM`.",
    ],
  },
  "tp_binomial": {
    fr: [
      "Répétition : On répète `n` épreuves indépendantes de probabilité de succès `p`.",
      "Barres de probabilité : Chaque barre donne `P(X = k)`, la chance d'obtenir exactement `k` succès.",
      "Pic (mode) : La distribution se concentre autour de l'espérance `E(X) = n·p`.",
    ],
    ar: [
      "التكرار: نكرر `n` تجارب مستقلة باحتمال نجاح `p`.",
      "الأعمدة: كل عمود يمثل `P(X = k)`، أي احتمال الحصول على `k` نجاحات بالضبط.",
      "القمة: تتركز الاحتمالات حول الأمل الرياضي `E(X) = n·p`.",
    ],
  },
  "tp_trig": {
    fr: [
      "Point `M(θ)` : Il parcourt le cercle de rayon `1` dans le sens positif (anti-horaire).",
      "Projections : L'abscisse donne `cos(θ)` et l'ordonnée donne `sin(θ)`.",
      "Identité : Le triangle rectangle vérifie toujours `cos²(θ) + sin²(θ) = 1`.",
    ],
    ar: [
      "النقطة `M(θ)`: تدور على دائرة شعاعها `1` في المنحى الموجب (عكس عقارب الساعة).",
      "الإحداثيات: الأفقي يعطي `cos(θ)` والعمودي يعطي `sin(θ)`.",
      "العلاقة الأساسية: يحقق المثلث القائم دائماً `cos²(θ) + sin²(θ) = 1`.",
    ],
  },
  "tp_asymptotes": {
    fr: [
      "Asymptote verticale : Droite `x = x₀` vers laquelle la courbe s'envole vers `±∞` sans la traverser.",
      "Asymptote horizontale : Droite `y = L` que la courbe approche indéfiniment quand `x` tend vers ±∞.",
      "Lecture graphique : Les branches se rapprochent des pointillés à mesure qu'on s'éloigne.",
    ],
    ar: [
      "مقارب عمودي: مستقيم `x = x₀` يقترب منه المنحنى نحو `±∞` دون أن يقطعه.",
      "مقارب أفقي: مستقيم `y = L` يقترب منه المنحنى كلما اتجه `x` نحو ±∞.",
      "القراءة المبيانية: تلتصق فروع المنحنى بالخطوط المتقطعة تدريجياً.",
    ],
  },
  "tp_enzyme": {
    fr: [
      "Zone optimale : L'enzyme atteint sa vitesse maximale à sa température/pH idéale.",
      "Température basse : L'activité ralentit fortement car les chocs moléculaires deviennent rares.",
      "Dénaturation : Au-delà de la limite, l'enzyme se déforme et perd définitivement son activité.",
    ],
    ar: [
      "المنطقة المثلى: يبلغ الإنزيم سرعته القصوى عند درجة الحرارة أو الـ pH الأمثل.",
      "حرارة منخفضة: يتباطأ التفاعل بسبب قلة التصادمات بين الجزيئات.",
      "التشوّه (التفسّخ): عند تجاوز الحد الأقصى يتغير شكل الإنزيم ويفقد نشاطه نهائياً.",
    ],
  },
  "tp_punnett": {
    fr: [
      "Gamètes parentaux : Les allèles de chaque parent sont placés en haut et sur le côté.",
      "Croisement : Chaque case combine un allèle du père et un de la mère pour former un génotype.",
      "Fréquences : Les barres résument les proportions génotypiques et phénotypiques attendues.",
    ],
    ar: [
      "أمشاج الأبوين: توضع حليلات كل من الأب والأم في الأعلى وعلى الجانب.",
      "التزاوج: كل خانة تجمع حليلاً من الأب وآخر من الأم لتحديد النمط الوراثي.",
      "النسب: تلخص الأعمدة نسب الأنماط الوراثية والمظهرية المتوقعة.",
    ],
  },
  "tp_osmosis": {
    fr: [
      "Flux net d'eau : Les molécules `H₂O` traversent la membrane vers le milieu le plus concentré.",
      "Milieu hypotonique : L'eau entre dans la cellule, la vacuole gonfle (turgescence).",
      "Milieu hypertonique : L'eau sort de la cellule, la vacuole rétrécit (plasmolyse).",
    ],
    ar: [
      "انتقال الماء الصافي: تنتقل جزيئات `H₂O` عبر الغشاء نحو الوسط الأكثر تركيزاً.",
      "وسط منخفض التركيز: يدخل الماء إلى الخلية فتنتفخ الفجوة (انتفاخ الخلية).",
      "وسط مرتفع التركيز: يخرج الماء من الخلية فتتقلص الفجوة (انكماش الخلية).",
    ],
  },
  "tp_immunology": {
    fr: [
      "Réponse primaire : Après le premier contact, la production d'anticorps est lente et modérée.",
      "Mémoire immunitaire : Des lymphocytes de mémoire persistent dans l'organisme.",
      "Réponse secondaire : Lors d'un second contact, la réaction est beaucoup plus rapide et massive.",
    ],
    ar: [
      "الاستجابة الأولية: بعد أول اتصال، يكون إنتاج مضادات الأجسام بطيئاً ومحدوداً.",
      "الذاكرة المناعية: تبقى لمفاويات ذاكرة محفوظة في الجسم.",
      "الاستجابة الثانوية: عند اتصال ثانٍ، يكون الرد أسرع بكثير وبكمية أكبر.",
    ],
  },
  "tp_geology": {
    fr: [
      "Subduction / Collision : Les plaques se rapprochent le long des flèches sous l'effet des forces tectoniques.",
      "Foyers sismiques : Les contraintes libèrent brutalement de l'énergie sous forme d'ondes sismiques (anneaux rouges).",
      "Reliefs : La compression soulève progressivement les chaînes de montagnes (collision) ou forme des fosses et volcans (subduction).",
    ],
    ar: [
      "الغوص / التصادم: تتقارب الصفائح تحت تأثير القوى التكتونية حسب السهم.",
      "البؤر الزلزالية: تحرر الضغوط طاقة بشكل مفاجئ على شكل موجات زلزالية (الحلقات الحمراء).",
      "التضاريس: يؤدي الانضغاط تدريجياً إلى نشوء سلاسل جبلية (تصادم) أو حفر وبراكين (غوص).",
    ],
  },
};
