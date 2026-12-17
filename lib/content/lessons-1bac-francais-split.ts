import type { Lesson, Question } from "../types";

const TRACKS: Lesson["tracks"] = ["sm", "pc", "svt", "eco", "lettres"];

type ChunkSeed = {
  title: string;
  body: string;
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

const c = (
  title: string,
  body: string,
  q: string,
  options: string[],
  answer: number,
  explain: string
): ChunkSeed => ({ title, body, q, options, answer, explain });

const xtra = (q: string, options: string[], answer: number, explain: string): Question => ({
  q,
  options,
  answer,
  explain,
});

function F(
  slug: string,
  titleFr: string,
  titleAr: string,
  summaryFr: string,
  summaryAr: string,
  minutes: number,
  ficheFr: string,
  ficheAr: string,
  chunks: ChunkSeed[],
  extra: Question[]
): Lesson {
  return {
    slug,
    subject: "fr",
    levels: ["1bac"],
    tracks: TRACKS,
    title: { fr: titleFr, ar: titleAr, dar: titleFr },
    summary: { fr: summaryFr, ar: summaryAr, dar: summaryFr },
    minutes,
    module: "Littérature",
    examTag: "Régional",
    fiche: { fr: ficheFr, ar: ficheAr },
    chunks: chunks.map((x) => ({
      title: x.title,
      body: x.body,
      checkpoint: { q: x.q, options: x.options, answer: x.answer, explain: x.explain },
    })),
    extra,
  };
}

export const LESSONS_1BAC_FRANCAIS_SPLIT: Lesson[] = [
  F(
    "fr-1bac-boite-a-merveilles",
    "La Boîte à Merveilles — Ahmed Sefrioui",
    "علبة العجائب — أحمد السفريوي",
    "Roman autobiographique : Sidi Mohammed, Dar Chouafa, Lalla Zoubida, Maâlem Abdeslam, le merveilleux, la solitude et les thèmes principaux.",
    "رواية سيرة ذاتية: سيدي محمد، دار الشوافة، لالة زبيدة، معلم عبد السلام، العجائبي، الوحدة والأغراض الرئيسية.",
    6,
    `- Auteur : Ahmed Sefrioui (1915-2004), écrivain marocain de langue française.
- Genre : roman autobiographique publié en 1954.
- Narrateur : Sidi Mohammed, enfant de six ans, seul et rêveur à Fès.
- Lieux : Dar Chouafa, le derb, le bain maure, Moulay Ali, l'école coranique.
- Personnages : Lalla Zoubida, Maâlem Abdeslam, Lalla Aïcha, Rahma, le Fqih.
- Thèmes : solitude, merveilleux, enfance, pauvreté, croyances, oralité.`,
    `- المؤلف: أحمد السفريوي، كاتب مغربي بالفرنسية.
- الجنس الأدبي: رواية سيرة ذاتية صدرت سنة 1954.
- السارد: سيدي محمد، طفل في السادسة، وحيد وحالم في فاس.
- الأماكن: دار الشوافة، الدرب، الحمام، مولاي علي، الكتّاب.
- الشخصيات: لالة زبيدة، معلم عبد السلام، لالة عائشة، رحمة، الفقيه.
- الأغراض: الوحدة، العجائبي، الطفولة، الفقر، المعتقدات، الشفوية.`,
    [
      c(
        "Un roman autobiographique",
        "La Boîte à Merveilles est un roman autobiographique d'Ahmed Sefrioui, publié en 1954. Le narrateur, Sidi Mohammed, âgé de six ans, raconte son enfance solitaire dans la médina de Fès. Le récit mêle souvenirs, rêveries et observations sur le quartier : Dar Chouafa, le derb, le bain maure et l'école coranique. L'écriture à la fois simple et imagée donne au roman une couleur authentique et poétique.",
        "Le genre de La Boîte à Merveilles est :",
        ["une tragédie", "un roman autobiographique", "une pièce de théâtre", "un roman policier"],
        1,
        "Sefrioui raconte son enfance à travers Sidi Mohammed : c'est un roman autobiographique."
      ),
      c(
        "Personnages et lieux",
        "Les personnages principaux sont Sidi Mohammed, l'enfant narrateur ; Lalla Zoubida, sa mère superstitieuse et protectrice ; Maâlem Abdeslam, son père tisserand ; Lalla Aïcha, la voisine ; Rahma, la fille de Lalla Aïcha ; et le Fqih de l'école coranique. Les lieux marquants sont Dar Chouafa, la maison familiale, le derb, le bain maure, Moulay Ali et la médina de Fès. La boîte à merveilles contient des objets hétéroclites qui deviennent les amis imaginaires de l'enfant.",
        "Qui est le narrateur de La Boîte à Merveilles ?",
        ["Ahmed Sefrioui adulte seulement", "Sidi Mohammed", "Maâlem Abdeslam", "Le Fqih"],
        1,
        "Le narrateur est Sidi Mohammed, l'enfant qui raconte son enfance."
      ),
      c(
        "Thèmes, merveilleux et écriture",
        "Les thèmes principaux sont la solitude de l'enfant, le merveilleux et l'imaginaire, l'enfance, la pauvreté, les croyances populaires et la vie quotidienne à Fès. Le merveilleux naît des objets de la boîte, des contes de Lalla Aïcha et des superstitions du quartier. Le point de vue est interne : le narrateur voit et ressent le monde à travers Sidi Mohammed. Le style mêle la description minutieuse, les phrases simples, l'oralité et quelques mots du dialecte marocain.",
        "Quel trait caractérise le point de vue du roman ?",
        ["Le point de vue omniscient", "Le point de vue interne", "Le point de vue externe", "Aucun point de vue"],
        1,
        "Le lecteur découvre le monde à travers les yeux et les pensées de Sidi Mohammed : focalisation interne."
      ),
    ],
    [
      xtra(
        "La Boîte à Merveilles est publiée en :",
        ["1954", "1919", "1829", "1968"],
        0,
        "Le roman paraît en 1954."
      ),
      xtra(
        "Maâlem Abdeslam est :",
        ["le père de Sidi Mohammed", "le Fqih", "le voisin", "un marchand de thé"],
        0,
        "Maâlem Abdeslam est le père tisserand de Sidi Mohammed."
      ),
    ]
  ),
  F(
    "fr-1bac-antigone",
    "Antigone — Jean Anouilh",
    "أنتيغون — جان أنويه",
    "Tragédie moderne : Prologue, Antigone vs Ismène, face-à-face Antigone / Créon, anachronismes, le tragique et la fatalité.",
    "مأساة حديثة: المقدمة، أنتيغون وإزمين، المواجهة بين أنتيغون وكريون، المفارقات التاريخية، التراجيدي والقدر.",
    6,
    `- Auteur : Jean Anouilh (1910-1987), dramaturge français.
- Genre : tragédie moderne en un acte, réécriture de Sophocle.
- Personnages : Antigone, Créon, Ismène, Hémon, Eurydice, le Chœur, le Prologue.
- Conflit : loi divine et devoir familial contre raison d'État.
- Procédés : anachronismes, Prologue, registre tragique, fatalité.`,
    `- المؤلف: جان أنويه، كاتب مسرحي فرنسي.
- الجنس: مأساة حديثة في فصل واحد، إعادة كتابة لسوفوكل.
- الشخصيات: أنتيغون، كريون، إزمين، هيمون، أوريديس، الجوق، المقدمة.
- الصراع: القانون الإلهي والواجب الأسري مقابل منطق الدولة.
- الأساليب: المفارقات التاريخية، المقدمة، الأسلوب التراجيدي، القدر.`,
    [
      c(
        "Une tragédie moderne",
        "Antigone de Jean Anouilh est une tragédie moderne en un acte, réécrite d'après Sophocle. La pièce commence par le Prologue, qui présente les personnages et annonce le dénouement : le spectateur sait déjà qu'Antigone va mourir. Le cadre est Thèbes, mais Anouilh multiplie les anachronismes : cigarettes, gardes qui jouent aux cartes, langage familier, voiture. Cette modernisation rapproche la tragédie antique du monde contemporain.",
        "Le rôle du Prologue dans Antigone est de :",
        ["créer le suspense", "présenter les personnages et annoncer la fin", "raconter la bataille", "remplacer le Chœur"],
        1,
        "Le Prologue présente les personnages et dévoile le dénouement."
      ),
      c(
        "Antigone face à Ismène et à Créon",
        "Antigone veut enterrer son frère Polynice malgré l'interdit de Créon. Ismène, plus prudente et attachée à la vie, refuse de l'aider. Le face-à-face Antigone / Créon oppose deux logiques : Antigone défend les lois non écrites, le devoir familial et la fidélité aux siens ; Créon défend la raison d'État, l'ordre et la responsabilité du pouvoir. Leur confrontation est le cœur tragique de la pièce.",
        "Le conflit entre Antigone et Créon oppose :",
        ["deux familles", "le devoir moral et familial à la raison d'État", "deux armées", "deux amoureux"],
        1,
        "Antigone incarne le devoir moral et familial face à l'ordre de l'État défendu par Créon."
      ),
      c(
        "Le tragique et la fatalité",
        "La pièce est marquée par le tragique et la fatalité : les personnages sont pris dans un destin annoncé. Le Chœur commente l'action et explique que la tragédie est une machine bien huilée. Antigone refuse le compromis et choisit la mort ; Hémon et Eurydice meurent à leur tour. La tonalité tragique s'appuie sur un style dépouillé, des phrases courtes et des images fortes. Antigone devient le symbole de la révolte et de la jeunesse qui dit non à l'injustice.",
        "Le tragique dans Antigone repose sur :",
        ["le hasard comique", "la fatalité et le destin annoncé", "une fin heureuse", "un procès"],
        1,
        "Le Prologue annonce le dénouement et les personnages sont entraînés par la fatalité."
      ),
    ],
    [
      xtra(
        "Antigone veut enterrer son frère :",
        ["Polynice", "Hémon", "Créon", "Étéocle"],
        0,
        "Créon interdit la sépulture de Polynice, déclaré traître."
      ),
      xtra(
        "Un anachronisme dans Antigone est par exemple :",
        ["une cigarette ou une voiture", "un temple grec", "une épée antique", "un oracle"],
        0,
        "Anouilh introduit des objets modernes dans la Thèbes antique."
      ),
    ]
  ),
  F(
    "fr-1bac-dernier-jour",
    "Le Dernier Jour d'un Condamné — Victor Hugo",
    "آخر يوم لمحكوم عليه بالإعدام — فيكتور هوغو",
    "Roman à thèse : Bicêtre, la Conciergerie, l'Hôtel de Ville, le réquisitoire contre la peine de mort, les registres pathétique et tragique.",
    "رواية أطروحة: بِسيتر، الكونسيرجري، بلدية المدينة، المرافعة ضد عقوبة الإعدام، الأسلوبان المرضي والتراجيدي.",
    6,
    `- Auteur : Victor Hugo (1802-1885), écrivain français.
- Genre : roman à thèse publié en 1829, préface de 1832.
- Narrateur : un condamné anonyme qui écrit son journal.
- Lieux : Bicêtre, la Conciergerie, l'Hôtel de Ville.
- Thèse : abolition de la peine de mort.
- Registres : pathétique, tragique, lyrisme, ironie.`,
    `- المؤلف: فيكتور هوغو، كاتب فرنسي.
- الجنس: رواية أطروحة صدرت سنة 1829 مع مقدمة 1832.
- السارد: محكوم عليه بالإعدام مجهول الاسم يكتب يومياته.
- الأماكن: بِسيتر، الكونسيرجري، بلدية المدينة.
- الأطروحة: إلغاء عقوبة الإعدام.
- الأساليب: المرضي، التراجيدي، الغنائي، السخرية.`,
    [
      c(
        "Un roman à thèse contre la peine de mort",
        "Le Dernier Jour d'un Condamné est un roman à thèse de Victor Hugo, publié en 1829. Le narrateur est un condamné anonyme qui tient son journal pendant ses dernières semaines. En donnant la parole à un condamné sans nom et sans crime précisé, Hugo fait de son roman un réquisitoire contre la peine de mort. La préface de 1832 confirme l'engagement de l'auteur pour l'abolition.",
        "Le Dernier Jour d'un Condamné est :",
        ["un roman d'aventures", "un roman à thèse contre la peine de mort", "une comédie", "un recueil de poèmes"],
        1,
        "Hugo plaide pour l'abolition de la peine de mort à travers le journal d'un condamné."
      ),
      c(
        "Un parcours carcéral : Bicêtre, la Conciergerie, l'Hôtel de Ville",
        "Le récit suit le parcours du condamné à travers des lieux symboliques : Bicêtre, la Conciergerie et l'Hôtel de Ville. À Bicêtre, il partage la vie des prisonniers et assiste au ferrement des forçats. À la Conciergerie, il attend son appel et reçoit la visite bouleversante de sa fille Marie. À l'Hôtel de Ville, il est soumis au procès et à la lecture de sa condamnation. Ces lieux mesurent la lente descente vers la mort.",
        "À la Conciergerie, le condamné reçoit la visite de :",
        ["sa fille Marie", "Créon", "Maâlem Abdeslam", "son avocat seulement"],
        0,
        "La visite de sa fille Marie est un épisode pathétique du récit."
      ),
      c(
        "Registres pathétique et tragique, écriture",
        "Le roman mêle les registres pathétique et tragique : la souffrance de l'homme, l'angoisse de la mort, la cruauté de la foule et l'ironie du narrateur envers la société. Le journal intime crée une focalisation interne : le lecteur vit la condamnation de l'intérieur. Hugo utilise le lyrisme, les antithèses, les images fortes et les phrases haletantes pour provoquer la pitié et la révolte du lecteur.",
        "Le registre dominant quand le narrateur décrit la visite de sa fille est :",
        ["le comique", "le pathétique", "le didactique", "le fantastique"],
        1,
        "La scène de Marie suscite la compassion et la pitié : registre pathétique."
      ),
    ],
    [
      xtra(
        "Le condamné dans le roman est :",
        ["un condamné anonyme", "Victor Hugo", "un juge", "un avocat nommé"],
        0,
        "Hugo choisit un narrateur sans nom pour universaliser son plaidoyer."
      ),
      xtra(
        "La préface de 1832 est un texte :",
        ["contre la peine de mort", "pour la guerre", "de poésie", "de théâtre"],
        0,
        "La préface est un manifeste abolitionniste."
      ),
    ]
  ),
  F(
    "fr-1bac-langue",
    "Langue : figures de style, registres, discours rapporté et focalisation",
    "اللغة: الصور البيانية، الأساليب، الكلام المنقول ووجهة النظر",
    "Métaphore, comparaison, personnification, hyperbole, antithèse, litote ; discours direct, indirect et indirect libre ; points de vue interne, externe et omniscient ; tonalités.",
    "الاستعارة والتشبيه والتشخيص والمبالغة والطباق والكناية؛ الكلام المباشر وغير المباشر والحر؛ وجهة النظر الداخلية والخارجية والعالم بكل شيء؛ النبرات والأساليب.",
    6,
    `- Figures de style : comparaison (comme, tel), métaphore, personnification, hyperbole, antithèse, litote, métonymie, oxymore.
- Discours rapporté : direct (guillemets, verbes de parole), indirect (que), indirect libre.
- Focalisation : interne, externe, omnisciente (zéro).
- Registres / tonalités : tragique, comique, pathétique, lyrique, ironique, réaliste, fantastique.`,
    `- الصور البيانية: التشبيه (مثل، كـ)، الاستعارة، التشخيص، المبالغة، الطباق، الكناية، المجاز، المفارقة.
- الكلام المنقول: المباشر (علامتا التنصيص)، غير المباشر (أن)، غير المباشر الحر.
- وجهة النظر: داخلية، خارجية، عالم بكل شيء.
- الأسلوب والنبرة: التراجيدي، الكوميدي، المرضي، الغنائي، الساخر، الواقعي، العجائبي.`,
    [
      c(
        "Les figures de style",
        "Les figures de style enrichissent le langage et créent des images. La comparaison rapproche deux réalités grâce à un outil : « comme », « tel », « ressemble à ». La métaphore supprime l'outil et identifie les deux réalités. La personnification prête des traits humains à une chose. L'hyperbole exagère, l'antithèse oppose deux idées, la litote dit moins pour faire entendre plus, et la métonymie remplace un mot par un autre lié par une relation logique.",
        "Quelle figure remplace un mot par un autre lié par une relation logique ?",
        ["La métaphore", "La métonymie", "L'hyperbole", "La comparaison"],
        1,
        "La métonymie désigne une réalité par une autre qui lui est proche ou liée."
      ),
      c(
        "Le discours rapporté",
        "Le discours rapporté permet de rapporter des paroles. Le discours direct les reproduit telles quelles, entre guillemets, avec deux-points et un verbe de parole : Il dit : « Je viendrai demain ». Le discours indirect les intègre par « que » en modifiant pronoms, temps et marqueurs de lieu : Il dit qu'il viendrait le lendemain. Le discours indirect libre mêle les deux : il supprime les guillemets et le verbe de parole, tout en gardant les marques d'énonciation.",
        "Dans « Il dit qu'il viendrait le lendemain », le discours est :",
        ["direct", "indirect", "indirect libre", "narrativisé"],
        1,
        "Les paroles sont intégrées par « que » avec changement des temps et des marqueurs."
      ),
      c(
        "Focalisation et registres",
        "La focalisation désigne le point de vue du narrateur. La focalisation interne adopte la vision d'un personnage ; la focalisation externe observe les personnages de l'extérieur sans entrer dans leurs pensées ; le narrateur omniscient (focalisation zéro) sait tout et voit tout. Les registres ou tonalités donnent une couleur au texte : tragique, pathétique, comique, lyrique, ironique, réaliste ou fantastique. Reconnaître ces procédés aide à analyser un texte littéraire.",
        "Quand le narrateur sait tout des personnages, la focalisation est :",
        ["interne", "externe", "omnisciente", "inexistante"],
        2,
        "Le narrateur omniscient (focalisation zéro) connaît pensées et événements."
      ),
    ],
    [
      xtra(
        "« Il est fort comme un lion » est une :",
        ["métaphore", "comparaison", "personnification", "litote"],
        1,
        "L'outil « comme » indique une comparaison."
      ),
      xtra(
        "Le style indirect libre se caractérise par :",
        ["les guillemets", "l'absence de guillemets et l'intégration des paroles au récit", "le verbe « dire » obligatoire", "l'absence de narration"],
        1,
        "Il mêle les paroles au récit sans guillemets ni verbe de parole."
      ),
    ]
  ),
];
