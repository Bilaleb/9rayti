import type { TpId } from "./labs";

export type LabGuideStep = {
  step: number;
  title: string;
  instruction: string;
  observe: string;
};

export type LabGuide = {
  fr: LabGuideStep[];
  ar: LabGuideStep[];
};

export const LAB_GUIDES: Record<TpId, LabGuide> = {
  tp_titration: {
    fr: [
      {
        step: 1,
        title: "Observer le départ",
        instruction: "Regardez le bécher avant d'ajouter la base.",
        observe: "Le pH initial est très bas (milieu acide).",
      },
      {
        step: 2,
        title: "Lancer l'ajout",
        instruction: "Cliquez sur Play ou augmentez lentement le volume V_B versé.",
        observe: "Les gouttes tombent et le pH monte d'abord doucement.",
      },
      {
        step: 3,
        title: "Repérer l'équivalence (E)",
        instruction: "Continuez autour du saut vertical du pH (pH ≈ 7).",
        observe: "Un point d'inflexion net apparaît : la neutralisation est exacte.",
      },
      {
        step: 4,
        title: "Dépasser E",
        instruction: "Poursuivez l'ajout au-delà de l'équivalence.",
        observe: "Le milieu devient basique et la courbe se stabilise en haut.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "ملاحظة البداية",
        instruction: "راقب الكأس قبل إضافة القاعدة.",
        observe: "قيمة pH البدئية منخفضة جداً (وسط حمضي).",
      },
      {
        step: 2,
        title: "بدء الإضافة",
        instruction: "اضغط على Play أو ارفع الحجم المضاف V_B تدريجياً.",
        observe: "تتساقط القطرات ويرتفع pH ببطء في البداية.",
      },
      {
        step: 3,
        title: "تحديد نقطة التكافؤ (E)",
        instruction: "تابع الإضافة عند القفزة العمودية (pH ≈ 7).",
        observe: "تظهر نقطة انعطاف واضحة تمثل لحظة التعادل.",
      },
      {
        step: 4,
        title: "تجاوز E",
        instruction: "واصل الإضافة بعد التكافؤ.",
        observe: "يصبح الوسط قاعدياً ويستقر المنحنى في الأعلى.",
      },
    ],
  },
  tp_decay: {
    fr: [
      {
        step: 1,
        title: "Population initiale",
        instruction: "Observez la grille de noyaux instables à t = 0.",
        observe: "Tous les noyaux sont encore intacts (N = N₀).",
      },
      {
        step: 2,
        title: "Démarrer le temps",
        instruction: "Cliquez sur Play pour lancer la désintégration.",
        observe: "Des flashs signalent la transformation aléatoire en noyaux fils.",
      },
      {
        step: 3,
        title: "Repérer la demi-vie (t₁/₂)",
        instruction: "Regardez la courbe N(t) atteindre N₀ / 2.",
        observe: "L'instant correspondant donne la demi-vie t₁/₂.",
      },
      {
        step: 4,
        title: "Comparer",
        instruction: "Changez la demi-vie puis cliquez sur Reset et Play.",
        observe: "Plus t₁/₂ est petite, plus la courbe plonge vite.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "المجموعة البدئية",
        instruction: "راقب شبكة النوى غير المستقرة عند t = 0.",
        observe: "جميع النوى لا تزال سليمة (N = N₀).",
      },
      {
        step: 2,
        title: "تشغيل الزمن",
        instruction: "اضغط على Play لبدء التفتت.",
        observe: "تشير الومضات إلى التحول العشوائي إلى نوى بنت.",
      },
      {
        step: 3,
        title: "تحديد عمر النصف (t₁/₂)",
        instruction: "راقب المنحنى N(t) عند بلوغه N₀ / 2.",
        observe: "الزمن الموافق هو عمر النصف t₁/₂.",
      },
      {
        step: 4,
        title: "المقارنة",
        instruction: "غيّر عمر النصف ثم اضغط Reset و Play.",
        observe: "كلما صغر t₁/₂ هبط المنحنى بسرعة أكبر.",
      },
    ],
  },
  tp_waves: {
    fr: [
      {
        step: 1,
        title: "Lancer la propagation",
        instruction: "Cliquez sur Play.",
        observe: "Les crêtes avancent mais chaque point oscille sur place.",
      },
      {
        step: 2,
        title: "Varier la fréquence (f)",
        instruction: "Augmentez puis diminuez f.",
        observe: "Plus f est grande, plus les vagues se resserrent.",
      },
      {
        step: 3,
        title: "Mesurer λ",
        instruction: "Observez la distance entre deux crêtes consécutives.",
        observe: "La relation λ = v / f reste vérifiée.",
      },
      {
        step: 4,
        title: "Varier la célérité (v)",
        instruction: "Ajustez v à fréquence fixe.",
        observe: "Une vitesse plus élevée étire la longueur d'onde.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "تشغيل الانتشار",
        instruction: "اضغط على Play.",
        observe: "تتقدم القمم بينما تهتز كل نقطة في موضعها.",
      },
      {
        step: 2,
        title: "تغيير التردد (f)",
        instruction: "ارفع ثم اخفض قيمة f.",
        observe: "كلما زاد التردد تقاربت الموجات.",
      },
      {
        step: 3,
        title: "قياس طول الموجة (λ)",
        instruction: "راقب المسافة بين قمتين متتاليتين.",
        observe: "تتحقق دائماً العلاقة λ = v / f.",
      },
      {
        step: 4,
        title: "تغيير السرعة (v)",
        instruction: "عدّل v مع تثبيت f.",
        observe: "زيادة السرعة تطيل طول الموجة.",
      },
    ],
  },
  tp_ohm: {
    fr: [
      {
        step: 1,
        title: "Régler la tension (U)",
        instruction: "Fixez R puis augmentez U.",
        observe: "Le courant I augmente proportionnellement.",
      },
      {
        step: 2,
        title: "Augmenter la résistance (R)",
        instruction: "Montez R à U constant.",
        observe: "I diminue et les porteurs circulent plus lentement.",
      },
      {
        step: 3,
        title: "Vérifier la loi",
        instruction: "Comparez la lecture U / R avec I.",
        observe: "U = R · I est toujours respectée.",
      },
      {
        step: 4,
        title: "Observer la puissance",
        instruction: "Regardez la lecture P = U · I.",
        observe: "Plus U et I sont forts, plus le résistor dissipe de chaleur.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "ضبط التوتر (U)",
        instruction: "ثبّت R ثم ارفع التوتر U.",
        observe: "تزداد شدة التيار I بشكل متناسب.",
      },
      {
        step: 2,
        title: "رفع المقاومة (R)",
        instruction: "زد قيمة R مع تثبيت U.",
        observe: "تنخفض I وتتباطأ حركة الشحنات.",
      },
      {
        step: 3,
        title: "التحقق من القانون",
        instruction: "قارن قيمة U / R مع I.",
        observe: "تبقى العلاقة U = R · I صحيحة دائماً.",
      },
      {
        step: 4,
        title: "ملاحظة القدرة",
        instruction: "راقب القيمة P = U · I.",
        observe: "كلما ارتفع U و I زادت الحرارة المبددة.",
      },
    ],
  },
  tp_projectile: {
    fr: [
      {
        step: 1,
        title: "Régler la hauteur",
        instruction: "Ajustez la hauteur de chute h (ex. 20 m).",
        observe: "Le point de départ se déplace sur le repère vertical.",
      },
      {
        step: 2,
        title: "Régler la vitesse v₀",
        instruction: "Augmentez la vitesse initiale horizontale v₀.",
        observe: "La flèche de vitesse s'allonge vers la droite.",
      },
      {
        step: 3,
        title: "Lancer le tir",
        instruction: "Cliquez sur Play.",
        observe: "La trajectoire dessine une demi-parabole : vₓ = v₀ reste constante et vᵧ augmente vers le bas.",
      },
      {
        step: 4,
        title: "Comparer",
        instruction: "Changez v₀ ou h puis relancez.",
        observe: "La portée x = v₀·√(2h/g) augmente avec v₀ et avec h.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "ضبط الارتفاع",
        instruction: "اضبط ارتفاع السقوط h (مثلاً 20 m).",
        observe: "تتحرك نقطة الانطلاق على المحور العمودي.",
      },
      {
        step: 2,
        title: "ضبط السرعة v₀",
        instruction: "ارفع السرعة الابتدائية الأفقية v₀.",
        observe: "يطول سهم السرعة نحو اليمين.",
      },
      {
        step: 3,
        title: "الإطلاق",
        instruction: "اضغط على Play.",
        observe: "يرسم المسار نصف شلجمي: تبقى vₓ = v₀ ثابتة وتزداد vᵧ نحو الأسفل.",
      },
      {
        step: 4,
        title: "المقارنة",
        instruction: "غيّر v₀ أو h ثم أعد التشغيل.",
        observe: "يزداد المدى x = v₀·√(2h/g) مع v₀ ومع h.",
      },
    ],
  },
  tp_solution_ph: {
    fr: [
      {
        step: 1,
        title: "Choisir un acide",
        instruction: "Activez le mode Acide puis réglez n et V.",
        observe: "pH = -log C est inférieur à 7 et les ions H₃O⁺ dominent.",
      },
      {
        step: 2,
        title: "Diluer l'acide",
        instruction: "Augmentez le volume V ou baissez n.",
        observe: "La concentration C diminue et le pH monte vers 7.",
      },
      {
        step: 3,
        title: "Passer en base",
        instruction: "Activez le mode Base.",
        observe: "pH = 14 + log C est supérieur à 7 et les ions OH⁻ dominent.",
      },
      {
        step: 4,
        title: "Vérifier l'échelle log",
        instruction: "Faites varier le pH d'une unité (ex. de 3 à 2).",
        observe: "[H₃O⁺] est multiplié par 10.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "اختبار وسط حمضي",
        instruction: "فعّل نمط الحمض ثم اضبط n و V.",
        observe: "قيمة pH = -log C أقل من 7 وتسود أيونات H₃O⁺.",
      },
      {
        step: 2,
        title: "تخفيف الحمض",
        instruction: "ارفع الحجم V أو أنقص n.",
        observe: "يقل التركيز C ويرتفع pH نحو 7.",
      },
      {
        step: 3,
        title: "اختبار وسط قاعدي",
        instruction: "فعّل نمط القاعدة.",
        observe: "قيمة pH = 14 + log C أكبر من 7 وتسود أيونات OH⁻.",
      },
      {
        step: 4,
        title: "السلم اللوغاريتمي",
        instruction: "غيّر قيمة pH بدرجة واحدة (مثلاً من 3 إلى 2).",
        observe: "يزداد تركيز H₃O⁺ عشر مرات (×10).",
      },
    ],
  },
  tp_rc: {
    fr: [
      {
        step: 1,
        title: "Observer t = 0",
        instruction: "Cliquez sur Reset.",
        observe: "u_C = 0 et le courant i est maximal.",
      },
      {
        step: 2,
        title: "Charger le condensateur",
        instruction: "Cliquez sur Play.",
        observe: "u_C(t) monte vite puis ralentit.",
      },
      {
        step: 3,
        title: "Repérer τ = R·C",
        instruction: "Regardez la courbe à t = τ.",
        observe: "u_C atteint environ 63% de E.",
      },
      {
        step: 4,
        title: "Changer R ou C",
        instruction: "Doublez R ou C puis relancez.",
        observe: "La charge prend plus de temps (régime permanent vers 5τ).",
      },
    ],
    ar: [
      {
        step: 1,
        title: "ملاحظة t = 0",
        instruction: "اضغط على Reset.",
        observe: "u_C = 0 وتكون شدة التيار i قصوية.",
      },
      {
        step: 2,
        title: "شحن المكثف",
        instruction: "اضغط على Play.",
        observe: "يرتفع u_C(t) بسرعة ثم يتباطأ.",
      },
      {
        step: 3,
        title: "تحديد τ = R·C",
        instruction: "راقب المنحنى عند t = τ.",
        observe: "يصل u_C إلى نحو 63% من E.",
      },
      {
        step: 4,
        title: "تغيير R أو C",
        instruction: "ضاعف R أو C وأعد التشغيل.",
        observe: "يطول زمن الشحن (يستقر عند 5τ).",
      },
    ],
  },
  tp_rl: {
    fr: [
      {
        step: 1,
        title: "Observer t = 0",
        instruction: "Cliquez sur Reset.",
        observe: "La bobine bloque la variation brusque : i(0) = 0.",
      },
      {
        step: 2,
        title: "Établir le courant",
        instruction: "Cliquez sur Play.",
        observe: "i(t) croît progressivement.",
      },
      {
        step: 3,
        title: "Repérer τ = L / R",
        instruction: "Regardez la courbe à t = τ.",
        observe: "i atteint 63% de I_max = E / R.",
      },
      {
        step: 4,
        title: "Augmenter L",
        instruction: "Montez l'inductance L puis relancez.",
        observe: "L'établissement devient plus lent.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "ملاحظة t = 0",
        instruction: "اضغط على Reset.",
        observe: "تمنع الوشيعة القفز المفاجئ فيكون i(0) = 0.",
      },
      {
        step: 2,
        title: "تكوين التيار",
        instruction: "اضغط على Play.",
        observe: "تتزايد i(t) تدريجياً.",
      },
      {
        step: 3,
        title: "تحديد τ = L / R",
        instruction: "راقب المنحنى عند t = τ.",
        observe: "يبلغ i نحو 63% من I_max = E / R.",
      },
      {
        step: 4,
        title: "رفع معامل التحريض L",
        instruction: "زد L وأعد التجربة.",
        observe: "يستغرق التيار وقتاً أطول للاستقرار.",
      },
    ],
  },
  tp_lens: {
    fr: [
      {
        step: 1,
        title: "Image réelle",
        instruction: "Éloignez l'objet (|OA| > 2f', ex. OA = -20 cm).",
        observe: "L'image est réelle, renversée et plus petite.",
      },
      {
        step: 2,
        title: "À 2f'",
        instruction: "Placez l'objet à |OA| = 2f'.",
        observe: "L'image a la même taille que l'objet (γ = -1).",
      },
      {
        step: 3,
        title: "Au foyer F",
        instruction: "Placez l'objet à |OA| = f'.",
        observe: "Les rayons sortent parallèles (image à l'infini).",
      },
      {
        step: 4,
        title: "Mode loupe",
        instruction: "Rapprochez l'objet à |OA| < f'.",
        observe: "L'image devient virtuelle, droite et agrandie.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "صورة حقيقية",
        instruction: "أبعد الجسم (|OA| > 2f'، مثلاً OA = -20 cm).",
        observe: "الصورة حقيقية ومقلوبة وأصغر.",
      },
      {
        step: 2,
        title: "عند 2f'",
        instruction: "ضع الجسم عند |OA| = 2f'.",
        observe: "تتساوى أبعاد الصورة مع الجسم (γ = -1).",
      },
      {
        step: 3,
        title: "عند البؤرة F",
        instruction: "ضع الجسم عند |OA| = f'.",
        observe: "تخرج الأشعة متوازية (الصورة في المالانهاية).",
      },
      {
        step: 4,
        title: "وضعية المكبر",
        instruction: "قرّب الجسم إلى |OA| < f'.",
        observe: "تصبح الصورة وهمية ومعتدلة ومكبرة.",
      },
    ],
  },
  tp_freefall: {
    fr: [
      {
        step: 1,
        title: "Lâcher l'objet",
        instruction: "Cliquez sur Play.",
        observe: "La distance entre points successifs augmente à chaque instant.",
      },
      {
        step: 2,
        title: "Lire la vitesse",
        instruction: "Suivez la courbe v(t).",
        observe: "C'est une droite de pente g (v = g·t).",
      },
      {
        step: 3,
        title: "Changer la planète",
        instruction: "Passez de la Terre à la Lune.",
        observe: "La chute ralentit car g est plus faible.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "ترك الجسم يسقط",
        instruction: "اضغط على Play.",
        observe: "تتسع المسافة بين المواضع المتتالية تدريجياً.",
      },
      {
        step: 2,
        title: "قراءة السرعة",
        instruction: "تتبع المنحنى v(t).",
        observe: "مستقيم ميله g (v = g·t).",
      },
      {
        step: 3,
        title: "تغيير الكوكب",
        instruction: "بدّل بين الأرض والقمر.",
        observe: "يبطؤ السقوط لأن g أصغر.",
      },
    ],
  },
  tp_pendulum: {
    fr: [
      {
        step: 1,
        title: "Lancer l'oscillation",
        instruction: "Cliquez sur Play.",
        observe: "La masse accélère en bas et s'arrête aux extrémités.",
      },
      {
        step: 2,
        title: "Varier la longueur L",
        instruction: "Allongez puis raccourcissez le fil.",
        observe: "Un fil plus long augmente la période T.",
      },
      {
        step: 3,
        title: "Vérifier la formule",
        instruction: "Comparez T avec 2π√(L/g).",
        observe: "La période dépend surtout de L et de g.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "إطلاق التذبذب",
        instruction: "اضغط على Play.",
        observe: "تتسارع الكتلة في الأسفل وتقف عند الطرفين.",
      },
      {
        step: 2,
        title: "تغيير الطول L",
        instruction: "أطِل الخيط ثم قصّره.",
        observe: "زيادة الطول ترفع الدور T.",
      },
      {
        step: 3,
        title: "التحقق من العلاقة",
        instruction: "قارن T مع 2π√(L/g).",
        observe: "يتعلق الدور أساساً بـ L و g.",
      },
    ],
  },
  tp_diffraction: {
    fr: [
      {
        step: 1,
        title: "Réduire la fente a",
        instruction: "Diminuez a progressivement.",
        observe: "La tache centrale L s'élargit nettement.",
      },
      {
        step: 2,
        title: "Changer λ",
        instruction: "Augmentez la longueur d'onde λ.",
        observe: "La lumière rouge s'étale plus que la bleue.",
      },
      {
        step: 3,
        title: "Vérifier L = 2λD / a",
        instruction: "Observez la largeur affichée.",
        observe: "Elle varie proportionnellement à λ / a.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "تضييق الشق a",
        instruction: "قلل عرض الشق a تدريجياً.",
        observe: "يزداد عرض البقعة المركزية L.",
      },
      {
        step: 2,
        title: "تغيير λ",
        instruction: "ارفع طول الموجة λ.",
        observe: "ينفرج الضوء الأحمر أكثر من الأزرق.",
      },
      {
        step: 3,
        title: "التحقق من L = 2λD / a",
        instruction: "قارن العرض المعروض.",
        observe: "يتناسب طرداً مع λ / a.",
      },
    ],
  },
  tp_doppler: {
    fr: [
      {
        step: 1,
        title: "Source immobile",
        instruction: "Commencez avec v_s = 0.",
        observe: "Les cercles d'onde sont concentriques et réguliers.",
      },
      {
        step: 2,
        title: "Mettre en mouvement",
        instruction: "Augmentez v_s puis cliquez sur Play.",
        observe: "Les fronts se resserrent devant et s'écartent derrière.",
      },
      {
        step: 3,
        title: "Comparer les fréquences",
        instruction: "Regardez la fréquence perçue.",
        observe: "Plus aigu devant (fréquence haute), plus grave derrière.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "مصدر ساكن",
        instruction: "ابدأ عند v_s = 0.",
        observe: "دوائر الموجة متحدة المركز ومنتظمة.",
      },
      {
        step: 2,
        title: "بدء الحركة",
        instruction: "ارفع v_s ثم اضغط Play.",
        observe: "تتقارب الموجات أماماً وتتباعد خلفاً.",
      },
      {
        step: 3,
        title: "مقارنة التردد",
        instruction: "راقب التردد المستقبَل.",
        observe: "أعلى أماماً (صوت أحدّ) وأقل خلفاً (صوت أغلظ).",
      },
    ],
  },
  tp_cell: {
    fr: [
      {
        step: 1,
        title: "Identifier les pôles",
        instruction: "Repérez l'anode (-) et la cathode (+).",
        observe: "Les électrons partent de l'anode vers la cathode.",
      },
      {
        step: 2,
        title: "Lancer le fonctionnement",
        instruction: "Cliquez sur Play.",
        observe: "Le pont salin fait circuler les ions pour maintenir la neutralité.",
      },
      {
        step: 3,
        title: "Tester un autre couple",
        instruction: "Changez les couples redox.",
        observe: "La tension E (f.é.m.) change selon l'écart des potentiels.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "تحديد القطبين",
        instruction: "ميّز الأنود (-) والكاثود (+).",
        observe: "تتجه الإلكترونات من الأنود نحو الكاثود.",
      },
      {
        step: 2,
        title: "تشغيل العمود",
        instruction: "اضغط على Play.",
        observe: "يحرك الجسر الملحي الأيونات للحفاظ على التعادل.",
      },
      {
        step: 3,
        title: "تغيير المزدوجتين",
        instruction: "بدّل الأقطاب.",
        observe: "يتغير التوتر E حسب فرق الكمون.",
      },
    ],
  },
  tp_tangent: {
    fr: [
      {
        step: 1,
        title: "Glisser x₀",
        instruction: "Déplacez le point le long de C_f.",
        observe: "La tangente pivote en temps réel.",
      },
      {
        step: 2,
        title: "Lire la pente",
        instruction: "Regardez le signe de f'(x₀).",
        observe: "Positif quand la courbe monte, négatif quand elle descend.",
      },
      {
        step: 3,
        title: "Trouver l'extremum",
        instruction: "Cherchez où la tangente est horizontale.",
        observe: "À cet endroit, f'(x₀) = 0.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "تحريك x₀",
        instruction: "حرّك النقطة على المنحنى C_f.",
        observe: "يدور المماس آنياً.",
      },
      {
        step: 2,
        title: "قراءة الميل",
        instruction: "راقب إشارة f'(x₀).",
        observe: "موجبة عند الصعود وسالبة عند النزول.",
      },
      {
        step: 3,
        title: "إيجاد المطرف",
        instruction: "ابحث عن المماس الأفقي.",
        observe: "عندها يكون f'(x₀) = 0.",
      },
    ],
  },
  tp_integral: {
    fr: [
      {
        step: 1,
        title: "Commencer petit",
        instruction: "Réglez n = 4 rectangles.",
        observe: "L'écart entre Sₙ et l'aire exacte est visible.",
      },
      {
        step: 2,
        title: "Augmenter n",
        instruction: "Montez n progressivement vers le maximum.",
        observe: "Les rectangles épousent de mieux en mieux la courbe.",
      },
      {
        step: 3,
        title: "Lire la limite",
        instruction: "Comparez Sₙ et I.",
        observe: "L'erreur tend vers 0 quand n → +∞.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "البدء بعدد صغير",
        instruction: "اضبط n = 4.",
        observe: "يظهر الفرق بين Sₙ والمساحة الحقيقية.",
      },
      {
        step: 2,
        title: "زيادة n",
        instruction: "ارفع n تدريجياً.",
        observe: "تلتصق المستطيلات أكثر بالمنحنى.",
      },
      {
        step: 3,
        title: "قراءة النهاية",
        instruction: "قارن Sₙ مع I.",
        observe: "يقترب الخطأ من الصفر عندما n → +∞.",
      },
    ],
  },
  tp_sequences: {
    fr: [
      {
        step: 1,
        title: "Tester 0 < q < 1",
        instruction: "Choisissez une raison inférieure à 1.",
        observe: "Les points décroissent et convergent vers 0.",
      },
      {
        step: 2,
        title: "Tester q = 1",
        instruction: "Placez q à 1.",
        observe: "La suite reste constante.",
      },
      {
        step: 3,
        title: "Tester q > 1",
        instruction: "Montez q au-dessus de 1.",
        observe: "La suite diverge rapidement vers +∞.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "تجربة 0 < q < 1",
        instruction: "اختر أساساً أصغر من 1.",
        observe: "تتقارب الحدود نحو 0.",
      },
      {
        step: 2,
        title: "تجربة q = 1",
        instruction: "اضبط q = 1.",
        observe: "تبقى المتتالية ثابتة.",
      },
      {
        step: 3,
        title: "تجربة q > 1",
        instruction: "ارفع q فوق 1.",
        observe: "تتباعد الحدود بسرعة نحو +∞.",
      },
    ],
  },
  tp_complex: {
    fr: [
      {
        step: 1,
        title: "Régler a et b",
        instruction: "Déplacez la partie réelle a et la partie imaginaire b.",
        observe: "Le point M(a, b) se déplace dans le plan.",
      },
      {
        step: 2,
        title: "Vérifier le module |z|",
        instruction: "Observez la longueur de OM.",
        observe: "|z| = √(a² + b²).",
      },
      {
        step: 3,
        title: "Lire l'argument θ",
        instruction: "Observez l'angle entre l'axe réel et OM.",
        observe: "θ change selon le quadrant.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "ضبط a و b",
        instruction: "غيّر الجزء الحقيقي a والجزء التخيلي b.",
        observe: "تنتقل النقطة M(a, b) في المستوى.",
      },
      {
        step: 2,
        title: "التحقق من المعيار |z|",
        instruction: "راقب طول المتجهة OM.",
        observe: "|z| = √(a² + b²).",
      },
      {
        step: 3,
        title: "قراءة العمدة θ",
        instruction: "انظر إلى الزاوية مع المحور الحقيقي.",
        observe: "تتغير θ حسب الربع.",
      },
    ],
  },
  tp_binomial: {
    fr: [
      {
        step: 1,
        title: "Fixer n et p",
        instruction: "Choisissez p = 0.5 puis lancez la lecture.",
        observe: "Le graphique est symétrique autour de n·p.",
      },
      {
        step: 2,
        title: "Décaler p",
        instruction: "Passez à p = 0.2 puis p = 0.8.",
        observe: "Le pic se déplace vers la gauche ou la droite.",
      },
      {
        step: 3,
        title: "Augmenter n",
        instruction: "Montez le nombre d'épreuves n.",
        observe: "La distribution prend une forme de cloche.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "تثبيت n و p",
        instruction: "اختر p = 0.5.",
        observe: "الرسم متماثل حول n·p.",
      },
      {
        step: 2,
        title: "تغيير p",
        instruction: "جرّب 0.2 ثم 0.8.",
        observe: "تنزاح القمة يساراً أو يميناً.",
      },
      {
        step: 3,
        title: "رفع n",
        instruction: "زد عدد التجارب n.",
        observe: "يأخذ التوزيع شكل جرس.",
      },
    ],
  },
  tp_trig: {
    fr: [
      {
        step: 1,
        title: "Faire tourner M(θ)",
        instruction: "Cliquez sur Play ou glissez l'angle θ.",
        observe: "La projection horizontale donne cos(θ) et la verticale sin(θ).",
      },
      {
        step: 2,
        title: "Tester les angles clés",
        instruction: "Arrêtez à 0, π/2, π.",
        observe: "cos et sin valent 0, 1 ou -1.",
      },
      {
        step: 3,
        title: "Vérifier l'identité",
        instruction: "Regardez cos²(θ) + sin²(θ).",
        observe: "La somme vaut toujours 1.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "تدوير M(θ)",
        instruction: "اضغط Play أو حرّك الزاوية θ.",
        observe: "الإسقاط الأفقي cos(θ) والعمودي sin(θ).",
      },
      {
        step: 2,
        title: "الزوايا الشهيرة",
        instruction: "توقف عند 0 و π/2 و π.",
        observe: "تأخذ cos و sin القيم 0 أو 1 أو -1.",
      },
      {
        step: 3,
        title: "العلاقة الأساسية",
        instruction: "راقب cos²(θ) + sin²(θ).",
        observe: "المجموع يساوي 1 دائماً.",
      },
    ],
  },
  tp_asymptotes: {
    fr: [
      {
        step: 1,
        title: "Repérer la droite verticale",
        instruction: "Approchez x de la valeur interdite x₀.",
        observe: "La courbe s'envole vers ±∞ sans traverser x = x₀.",
      },
      {
        step: 2,
        title: "Repérer la droite horizontale",
        instruction: "Regardez loin à droite ou à gauche (x → ±∞).",
        observe: "La courbe se rapproche indéfiniment de y = L.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "المقارب العمودي",
        instruction: "اقترب من القيمة الممنوعة x₀.",
        observe: "يصعد المنحنى أو يهبط نحو ±∞ دون قطع المستقيم x = x₀.",
      },
      {
        step: 2,
        title: "المقارب الأفقي",
        instruction: "انظر بعيداً يميناً أو يساراً (x → ±∞).",
        observe: "يقترب المنحنى باستمرار من y = L.",
      },
    ],
  },
  tp_enzyme: {
    fr: [
      {
        step: 1,
        title: "Température basse",
        instruction: "Placez la température au minimum.",
        observe: "La vitesse de réaction est très faible.",
      },
      {
        step: 2,
        title: "Zone optimale",
        instruction: "Montez vers la température idéale.",
        observe: "La courbe atteint son sommet maximal.",
      },
      {
        step: 3,
        title: "Dénaturation",
        instruction: "Dépassez fortement la zone optimale.",
        observe: "L'enzyme se déforme et la vitesse chute à zéro.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "حرارة منخفضة",
        instruction: "اخفض درجة الحرارة.",
        observe: "سرعة التفاعل ضعيفة جداً.",
      },
      {
        step: 2,
        title: "المنطقة المثلى",
        instruction: "ارفع نحو الحرارة المثالية.",
        observe: "تبلغ السرعة ذروتها القصوى.",
      },
      {
        step: 3,
        title: "التشوّه (التفسّخ)",
        instruction: "تجاوز الحرارة المثلى كثيراً.",
        observe: "يفقد الإنزيم نشاطه وتهبط السرعة للصفر.",
      },
    ],
  },
  tp_punnett: {
    fr: [
      {
        step: 1,
        title: "Choisir les parents",
        instruction: "Sélectionnez un croisement (Aa × Aa, Aa × aa…).",
        observe: "Les gamètes de chaque parent s'affichent en en-tête et en colonne.",
      },
      {
        step: 2,
        title: "Lire les cases",
        instruction: "Observez chaque case du tableau 2×2.",
        observe: "Chaque case combine un allèle du père et un de la mère.",
      },
      {
        step: 3,
        title: "Analyser les fréquences",
        instruction: "Comparez les barres de résultats.",
        observe: "Les proportions génotypiques et phénotypiques apparaissent automatiquement.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "اختيار الأبوين",
        instruction: "حدد التزاوج (Aa × Aa أو Aa × aa...).",
        observe: "تظهر أمشاج كل من الأبوين في الأعلى والجانب.",
      },
      {
        step: 2,
        title: "قراءة الخانات",
        instruction: "راقب كل خانة في الشبكة 2×2.",
        observe: "تجمع كل خانة حليلاً من الأب وآخر من الأم.",
      },
      {
        step: 3,
        title: "تحليل النسب",
        instruction: "قارن الأعمدة.",
        observe: "تظهر نسب الأنماط الوراثية والمظهرية تلقائياً.",
      },
    ],
  },
  tp_osmosis: {
    fr: [
      {
        step: 1,
        title: "Milieu hypotonique",
        instruction: "Réglez C_ext sous 0,9 mol/L (solution diluée).",
        observe: "L'eau entre dans la cellule et la vacuole gonfle (turgescence).",
      },
      {
        step: 2,
        title: "Milieu isotonique",
        instruction: "Amenez C_ext à 0,9 mol/L.",
        observe: "L'eau entre et sort au même rythme (équilibre).",
      },
      {
        step: 3,
        title: "Milieu hypertonique",
        instruction: "Montez C_ext au-dessus de 0,9 mol/L (solution concentrée).",
        observe: "L'eau sort et la vacuole rétrécit (plasmolyse).",
      },
    ],
    ar: [
      {
        step: 1,
        title: "وسط منخفض التركيز",
        instruction: "اضبط C_ext أقل من 0,9 mol/L (محلول مخفف).",
        observe: "يدخل الماء إلى الخلية فتنتفخ الفجوة (انتفاخ الخلية).",
      },
      {
        step: 2,
        title: "وسط متساوي التركيز",
        instruction: "اضبط C_ext عند 0,9 mol/L.",
        observe: "يتعادل دخول الماء وخروجه.",
      },
      {
        step: 3,
        title: "وسط مرتفع التركيز",
        instruction: "ارفع C_ext فوق 0,9 mol/L (محلول مركز).",
        observe: "يخرج الماء من الخلية فتتقلص الفجوة (انكماش الخلية).",
      },
    ],
  },
  tp_immunology: {
    fr: [
      {
        step: 1,
        title: "1er contact (primaire)",
        instruction: "Observez la première montée d'anticorps.",
        observe: "La réponse est lente et d'amplitude modérée.",
      },
      {
        step: 2,
        title: "Mémoire immunitaire",
        instruction: "Notez le palier de lymphocytes mémoire.",
        observe: "L'organisme conserve une trace de l'antigène.",
      },
      {
        step: 3,
        title: "2e contact (secondaire)",
        instruction: "Comparez le second pic.",
        observe: "La réponse est beaucoup plus rapide et massive.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "الاتصال الأول (أولية)",
        instruction: "راقب ارتفاع مضادات الأجسام الأول.",
        observe: "الاستجابة بطيئة ومحدودة.",
      },
      {
        step: 2,
        title: "الذاكرة المناعية",
        instruction: "لاحظ بقاء لمفاويات ذاكرة.",
        observe: "يحتفظ الجسم بذاكرة للمستضد.",
      },
      {
        step: 3,
        title: "الاتصال الثاني (ثانوية)",
        instruction: "قارن القمة الثانية.",
        observe: "الرد أسرع بكثير وبكمية أكبر.",
      },
    ],
  },
  tp_geology: {
    fr: [
      {
        step: 1,
        title: "Choisir le régime",
        instruction: "Basculez entre Subduction, Collision et Dorsale.",
        observe: "Les flèches montrent le mouvement des plaques.",
      },
      {
        step: 2,
        title: "Lancer la simulation",
        instruction: "Cliquez sur Play et réglez la vitesse v.",
        observe: "Des anneaux rouges signalent les foyers sismiques.",
      },
      {
        step: 3,
        title: "Observer les reliefs",
        instruction: "Montez le temps t (Ma).",
        observe: "Une fosse et des volcans (subduction), une chaîne de montagnes (collision) ou une dorsale se forment.",
      },
    ],
    ar: [
      {
        step: 1,
        title: "اختيار النمط",
        instruction: "بدّل بين الغوص والتصادم والظهرة المحيطية.",
        observe: "توضح الأسهم حركة الصفائح.",
      },
      {
        step: 2,
        title: "تشغيل المحاكاة",
        instruction: "اضغط على Play واضبط السرعة v.",
        observe: "الحلقات الحمراء تمثل البؤر الزلزالية.",
      },
      {
        step: 3,
        title: "مراقبة التضاريس",
        instruction: "ارفع الزمن t (Ma).",
        observe: "تتشكل حفرة وبراكين (غوص) أو سلاسل جبلية (تصادم) أو ظهرة محيطية.",
      },
    ],
  },
};
