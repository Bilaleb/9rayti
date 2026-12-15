import type { MockExam } from "../types";

// Examen Régional — Français (1ère Bac & Bac Libre / 2ème Bac)
// Œuvres au programme : La Boîte à Merveilles, Antigone, Candide,
// Le Père Goriot, Il était une fois un vieux couple heureux.
// Épreuve : Étude de texte (10 pts) + Production écrite (10 pts).
export const FRENCH_REGIONAL_EXAMS: MockExam[] = [
  {
    id: "francais-regional-boite-a-merveilles",
    subject: "fr",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Français · Régional 1ère Bac — La Boîte à Merveilles",
      ar: "الفرنسية · الجهوي أولى باك — علبة العجائب",
      dar: "Français · Régional 1ère Bac — La Boîte à Merveilles",
    },
    titleAr: "الفرنسية · الامتحان الجهوي أولى باك — La Boîte à Merveilles (أحمد الصفريوي)",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr:
      "المدة: ساعتان — المعامل: 4 (أولى باكالوريا).\n**نصائح دراسية:** اقرأ النص مرتين قبل الأسئلة، وحدد نوع النص ومجزوءته (السيرة الذاتية والطفولة). اعتمد على المشيرات النصية: ضمير المتكلم، الأفعال في الماضي، الحقول الدلالية، الصور المجازية. في الإنتاج الكتابي، ابنِ أطروحتك في ثلاثة أجزاء: مقدمة، عرض بحجج وأمثلة، خاتمة. اربط كل فكرة بمثال من العمل أو من الحياة اليومية، واحرص على سلامة اللغة وعلامات الترقيم.",
    questions: [
      {
        points: 10,
        prompt: `**Texte : Ahmed Sefrioui, *La Boîte à Merveilles* (extrait — la visite chez la Chouafa)**

« Ce soir-là, ma mère avait revêtu ses beaux habits. Elle me prit par la main et nous nous rendîmes chez Lalla Aïcha, la Chouafa. Dès le seuil, une odeur d'encens et de benjoin me saisit. Dans la pénombre de la maison, un rideau de velours rouge masquait une petite pièce où brûlaient des bougies. La Chouafa apparut, les yeux baissés, le visage encadré de deux longues tresses. Elle prit ma main, murmura des paroles que je ne comprenais pas et me regarda longuement. J'étais à la fois fasciné et effrayé. Ma mère, inquiète, lui posa des questions à voix basse. Moi, je pensais à ma boîte à merveilles, à ce coffre secret où je rangeais mes trésors et mes rêves. »

**I. Étude de texte (10 points)**

1. Situez le texte dans son œuvre : auteur, genre et titre. (0,5 pt)
2. Quel est le genre de *La Boîte à Merveilles* ? Justifiez votre réponse par deux indices. (1 pt)
3. Situez cet extrait dans l'œuvre : quel événement est évoqué ? Qui l'a raconté ? (1 pt)
4. Qui est le narrateur ? À quel âge raconte-t-il l'histoire ? Relevez deux indices qui montrent le regard de l'enfant. (1 pt)
5. Quels sont les personnages présents dans le passage ? Précisez le rôle de chacun. (1 pt)
6. Relevez deux champs lexicaux dans le texte et nommez-les. (1 pt)
7. Identifiez et expliquez deux figures de style dans le passage. (1,5 pt)
8. Quelle est la tonalité dominante du passage ? Justifiez. (0,5 pt)
9. Que traduit le recours à la Chouafa sur la société marocaine traditionnelle ? (1 pt)
10. Réaction personnelle : pensez-vous que les croyances populaires et les pratiques superstitieuses soient encore présentes dans la société d'aujourd'hui ? (1,5 pt)`,
        solution: `**Corrigé — I. Étude de texte (10 points)**

1. **Auteur et œuvre (0,5 pt) :** Ahmed Sefrioui, écrivain marocain, auteur de *La Boîte à Merveilles* (1954), roman autobiographique.
2. **Genre (1 pt) :** roman autobiographique. Deux indices : le récit à la première personne (« je », « ma mère »), la narration d'une enfance (Sidi Mohammed à Fès), la ressemblance entre le narrateur et l'auteur.
3. **Situation (1 pt) :** la visite de Sidi Mohammed et de sa mère chez Lalla Aïcha, la Chouafa ; c'est Sidi Mohammed adulte qui rapporte ce souvenir d'enfance.
4. **Narrateur et regard (1 pt) :** le narrateur est Sidi Mohammed. Il raconte à l'âge adulte un épisode vécu pendant son enfance. Indices du regard enfant : « j'étais à la fois fasciné et effrayé », la perception sensorielle (odeur d'encens et de benjoin), la référence à « ma boîte à merveilles », la naïve curiosité devant la Chouafa.
5. **Personnages (1 pt) :** Sidi Mohammed (narrateur-enfant, observateur), sa mère (inquiète, pratiquante, fidèle aux croyances populaires), Lalla Aïcha la Chouafa (voyante, intermédiaire avec le monde invisible).
6. **Champs lexicaux (1 pt) :** champ lexical du merveilleux/du sacré (encens, benjoin, bougies, velours rouge, sanctuaire, Chouafa) ; champ lexical de la peur/du mystère (pénombre, effrayé, fasciné, murmura, à voix basse).
7. **Figures de style (1,5 pt) :** *« un rideau de velours rouge masquait une petite pièce »* : description réaliste/colorée ; *« un coffre secret où je rangeais mes trésors et mes rêves »* : métaphore (la boîte à merveilles devient le refuge de l'imaginaire) ; *« les yeux baissés »* : métonymie/attitude qui exprime le recueillement. Toute figure pertinente expliquée est acceptée.
8. **Tonalité (0,5 pt) :** tonalité à la fois mystérieuse et pathétique/attendrissante : le fantastique populaire fascine et effraie l'enfant.
9. **Portée sociale (1 pt) :** le passage montre l'emprise des croyances populaires, de la religion vécue au quotidien et du rôle des femmes (Chouafa, mère) dans la sociabilité du quartier ; il révèle aussi la crédulité et le besoin de protection face à la précarité de la vie.
10. **Réaction personnelle (1,5 pt) :** réponse libre et argumentée. Exemple de réponse : « Les croyances populaires subsistent encore aujourd'hui sous d'autres formes (horoscopes, talismans, guérisseurs). Elles expriment un besoin de rassurance, mais elles ne doivent pas remplacer la raison, la science et la responsabilité individuelle. Il faut respecter le patrimoine culturel tout en distinguant la foi religieuse authentique des pratiques superstitieuses. »

**Barème :** 1 pt par question (sauf Q7 : 1,5 pt ; Q8 : 0,5 pt ; Q10 : 1,5 pt). Accepter toute réponse correctement formulée et justifiée par le texte.`,
      },
      {
        points: 10,
        prompt: `**II. Production écrite (10 points)**

Sidi Mohammed, l'enfant de *La Boîte à Merveilles*, se réfugie souvent dans sa « boîte à merveilles » et dans son monde imaginaire pour échapper à la solitude.

**Sujet :** Pensez-vous que l'imaginaire soit un moyen efficace pour surmonter les difficultés de la vie ? Rédigez un texte argumentatif d'une vingtaine de lignes, illustré par des exemples précis et un plan structuré (introduction, développement, conclusion).`,
        solution: `**Corrigé — II. Production écrite (10 points)**

**Barème :**
- Compréhension du sujet et pertinence des idées : 2 pts
- Argumentation et exemples : 3 pts
- Organisation et cohérence (introduction, paragraphes, transitions, conclusion) : 2 pts
- Langue, grammaire, lexique et orthographe : 2 pts
- Mise en page, lisibilité et marques de ponctuation : 1 pt

**Plan proposé :**
- **Introduction :** amener le thème de la solitude chez l'enfant et poser la question : l'imaginaire est-il un remède ou une fuite ?
- **Thèse :** l'imaginaire protège et libère (évasion, création, résilience).
- **Antithèse :** l'imaginaire seul peut éloigner du réel et de l'action.
- **Conclusion :** l'imaginaire est utile s'il prépare le retour au réel et à la solidarité.

**Modèle de rédaction :**

*« L'imaginaire est un refuge précieux »*

Dans *La Boîte à Merveilles*, Sidi Mohammed est un enfant solitaire qui confie ses rêves à une simple boîte. Ce geste montre que l'esprit humain cherche souvent dans le rêve une protection contre la dureté du réel. On peut alors se demander si l'imaginaire constitue un moyen efficace pour surmonter les difficultés de la vie.

D'une part, l'imaginaire offre une évasion salutaire. Lorsque la réalité est trop pesante, le rêve permet de supporter la souffrance et de préserver l'espoir. L'enfant qui invente des histoires ou le malade qui projette ses désirs trouve dans cet espace une force intérieure. Le rêve stimule aussi la créativité : de nombreux écrivains et artistes transforment leurs blessures en œuvres d'art.

D'autre part, l'imaginaire ne peut remplacer l'action. Se réfugier éternellement dans le rêve risque de conduire à la passivité et à l'illusion. La boîte de Sidi Mohammed ne le nourrit réellement que lorsqu'elle l'aide à grandir, à observer le monde et à désirer apprendre. L'évasion devient nuisible quand elle détourne des études, du travail et des relations humaines.

En conclusion, l'imaginaire est un secours efficace lorsqu'il sert de tremplin vers la réalité, non de fuite définitive. Il faut savoir rêver pour mieux agir, comme l'enfant qui grandit en gardant ses rêves sans oublier le monde des adultes.`
,
      },
    ],
  },
  {
    id: "francais-regional-antigone",
    subject: "fr",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: {
      fr: "Français · Régional 1ère Bac — Antigone",
      ar: "الفرنسية · الجهوي أولى باك — أنتيغون",
      dar: "Français · Régional 1ère Bac — Antigone",
    },
    titleAr: "الفرنسية · الامتحان الجهوي أولى باك — Antigone (جان أنوي)",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr:
      "المدة: ساعتان — المعامل: 4 (أولى باكالوريا).\n**نصائح دراسية:** تعرف على خصائص التراجيديا الحديثة عند جان أنوي: قلب الأسطورة الإغريقية، المفارقة، الحوار، الإحالات الزمنية المعاصرة (السيارة، السجائر، الحراس). ميز بين الحوار والـ didascalies، وحلل الصراع بين أنتيغون وكريون. في الإنتاج الكتابي، هيكل النص بحجج واضحة وأمثلة، واعتمد الترابط بين الفقرات.",
    questions: [
      {
        points: 10,
        prompt: `**Texte : Jean Anouilh, *Antigone* (extrait — le dialogue entre Antigone et Créon)**

« CRÉON. — Tu es folle, Antigone. Tu es jeune, tu ne sais pas ce que c'est que la vie.
ANTIGONE. — Je sais que je ne veux pas de ta vie. Je ne veux pas dire oui, je veux dire non.
CRÉON. — Un jour, tu comprendras. Tu te réveilleras avec une sale gueule et tu verras que tu as été ridicule de mourir pour un cadavre.
ANTIGONE. — Je ne veux pas comprendre un peu de tout, comme toi. Je veux être sûre de tout aujourd'hui et que cela soit aussi beau que quand j'étais petite.
CRÉON. — C'est bon pour les hommes de croire aux idées et de mourir pour elles. Toi, tu as toute la vie devant toi.
ANTIGONE. — Il faut pourtant que je dise non. Je ne veux pas que tu aies raison. Je suis là pour dire non. »

**I. Étude de texte (10 points)**

1. Situez le texte : auteur, siècle, titre de la pièce et genre. (0,5 pt)
2. À quel mythe cette pièce se réfère-t-elle ? En quoi est-elle une tragédie moderne ? (1 pt)
3. Comment ce passage est-il présenté ? Quels types de discours y trouve-t-on ? (1 pt)
4. Situez l'extrait dans la pièce : où et quand se déroule cette confrontation ? (0,5 pt)
5. Le registre dominant est-il tragique ou polémique ? Justifiez par deux indices. (1,5 pt)
6. Identifiez et expliquez deux figures de style dans les répliques. (1,5 pt)
7. À quelle focalisation (point de vue) correspond ce passage ? Justifiez. (1 pt)
8. Analysez l'opposition entre Antigone et Créon à travers leurs valeurs et leurs attitudes. (1 pt)
9. Quelle est la portée du « non » d'Antigone dans la pièce ? (1 pt)
10. Réaction argumentée : partagez-vous le choix d'Antigone de défier le roi au nom de la fidélité à son frère ? (1 pt)`,
        solution: `**Corrigé — I. Étude de texte (10 points)**

1. **Situation (0,5 pt) :** Jean Anouilh, dramaturge français du XXe siècle (1900-1987), *Antigone* (1944), tragédie moderne.
2. **Mythe et modernité (1 pt) :** le mythe d'Œdipe et de sa fille Antigone. Tragédie moderne : réécriture de Sophocle, langage familier, anachronismes (cigarettes, voiture, gardes), personnages présentés comme des « acteurs » sur scène, refus du destin par la révolte individuelle.
3. **Présentation et discours (1 pt) :** texte théâtral sous forme de dialogue (répliques précédées des noms des personnages) ; didascalies absentes de l'extrait. Discours direct, avec des échanges argumentatifs courts et des phrases déclaratives et impératives.
4. **Situation dans l'œuvre (0,5 pt) :** la confrontation centrale entre Antigone et Créon, dans le palais, après que Créon a appris qu'Antigone a enterré son frère Polynice.
5. **Registre (1,5 pt) :** registre tragique et polémique. Tragique : fatalité de la mort, sacrifice, « Tu es folle », « mourir pour un cadavre » ; polémique : opposition d'idées, « Je ne veux pas dire oui, je veux dire non », défi et révolte.
6. **Figures de style (1,5 pt) :** anaphore « Je ne veux pas... » / « Je veux dire non » (insistance sur le refus) ; antithèse entre le « oui » de Créon et le « non » d'Antigone ; métaphore de la vie facile et de la « sale gueule » qui exprime la désillusion ; hyperbole (« aussi beau que quand j'étais petite »). Toute identification correcte est acceptée.
7. **Focalisation (1 pt) :** point de vue externe / théâtral : le lecteur assiste directement au dialogue sans narrateur intermédiaire ; les personnages révèlent eux-mêmes leurs pensées.
8. **Opposition (1 pt) :** Créon défend le pragmatisme, l'ordre de l'État, la raison du plus âgé et le bonheur quotidien ; Antigone incarne la révolte juvénile, l'absolu, la fidélité aux valeurs et le refus du compromis.
9. **Portée (1 pt) :** le « non » d'Antigone dépasse son cas personnel : il symbolise la résistance à l'autorité injuste, l'exigence de vérité et la révolte de la jeunesse contre un monde qu'elle juge médiocre.
10. **Réaction (1 pt) :** avis libre et argumenté. On peut admirer le courage d'Antigone et sa fidélité, tout en soulignant que son sacrifice reste excessif et que d'autres formes de résistance (dialogue, droit, engagement) peuvent être plus efficaces.

**Barème :** 0,5 + 1 + 1 + 0,5 + 1,5 + 1,5 + 1 + 1 + 1 + 1 = 10 pts.`,
      },
      {
        points: 10,
        prompt: `**II. Production écrite (10 points)**

Antigone choisit de dire « non » au roi Créon, au nom de la fidélité à son frère et de ses convictions.

**Sujet :** Faut-il toujours obéir à la loi, même lorsqu'elle paraît injuste ? Rédigez un texte argumentatif d'une vingtaine de lignes, illustré par des exemples précis et structuré en introduction, développement et conclusion.`,
        solution: `**Corrigé — II. Production écrite (10 points)**

**Barème :**
- Compréhension du sujet et pertinence des idées : 2 pts
- Argumentation et exemples : 3 pts
- Organisation et cohérence : 2 pts
- Langue et orthographe : 2 pts
- Mise en page et lisibilité : 1 pt

**Plan proposé :**
- **Introduction :** partir du conflit entre Antigone et Créon pour poser le problème de l'obéissance à la loi injuste.
- **Thèse :** la loi est nécessaire à la vie collective, même si elle est imparfaite.
- **Antithèse :** une loi injuste ne mérite pas l'obéissance aveugle ; la conscience et la désobéissance civile peuvent la corriger.
- **Conclusion :** obéir au droit légal quand il est juste, résister quand il viole la dignité humaine.

**Modèle de rédaction :**

*« L'obéissance à la loi : devoir ou aveuglement ? »*

Dans *Antigone*, Créon affirme que la loi de l'État doit être respectée, tandis qu'Antigone lui oppose le devoir moral envers son frère. Cette confrontation pose une question essentielle : faut-il toujours obéir à la loi, même lorsqu'elle paraît injuste ?

D'une part, l'obéissance à la loi est le fondement de toute société. La loi fixe des règles communes, protège les citoyens et garantit la paix sociale. Si chacun décidait de suivre uniquement sa conscience, on risquerait l'anarchie et la loi du plus fort. Ainsi, respecter le code de la route ou payer ses impôts est un devoir civique, même si une règle particulière paraît contestable.

D'autre part, l'obéissance ne doit pas être aveugle. Une loi qui bafoue la dignité humaine, comme les lois ségrégationnistes ou les interdictions de manifester, peut être combattue au nom de la justice. Des figures comme Antigone, Gandhi ou Mandela ont montré que la désobéissance civile, pacifique et assumée, peut faire évoluer le droit. La conscience morale est alors un recours légitime contre l'injustice légale.

En conclusion, il faut obéir à la loi parce qu'elle rend la vie collective possible, mais cette obéissance a des limites : lorsque la loi devient une machine à écraser les faibles, la résistance morale et civique devient un devoir. Il appartient au citoyen de distinguer respect du droit et soumission aveugle.`
,
      },
    ],
  },
  {
    id: "francais-regional-2024",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    bacLibreOnly: true,
    title: {
      fr: "Français · Régional Bac Libre 2024 — Candide",
      ar: "الفرنسية · الجهوي باك حر 2024 — كانديد",
      dar: "Français · Régional Bac Libre 2024 — Candide",
    },
    titleAr: "الفرنسية · الامتحان الجهوي باك حر 2024 — Candide (فولتير)",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr:
      "المدة: ساعتان — الخاص بالمرشحين الأحرار.\n**نصائح دراسية:** كانديد كتاب فلسفي ساخر (conte philosophique)؛ ركز على السخرية، المفارقة، والتنديد بالحرب والتعصب والتفاؤل المفرط. عند تحليل النص، لا تنس تحديد السخرية والهدف منها، وربط المقطع بأطروحة فولتير: ضرورة العمل بدل التأمل المجرد. في الإنتاج الكتابي، وازن بين الأطروحة والنقيض قبل الاستنتاج.",
    questions: [
      {
        points: 10,
        prompt: `**Texte : Voltaire, *Candide* (extrait — le jardin final)**

« Pangloss disait quelquefois à Candide : “Tous les événements sont enchaînés dans le meilleur des mondes possibles ; car enfin, si vous n'aviez pas été chassé d'un beau château à grands coups de pied dans le derrière pour l'amour de mademoiselle Cunégonde, si vous n'aviez pas été mis à l'Inquisition, si vous n'aviez pas couru l'Amérique à pied, si vous n'aviez pas donné un bon coup d'épée au baron, si vous n'aviez pas perdu tous vos moutons du pays d'Eldorado, vous ne mangeriez pas ici des cédrats confits et des pistaches.”

— Cela est bien dit, répondit Candide, mais il faut cultiver notre jardin.

— Vous avez raison, dit Pangloss ; car le travail éloigne de nous trois grands maux : l'ennui, le vice et le besoin. »

**I. Étude de texte (10 points)**

1. Situez le texte : auteur, siècle, œuvre et genre. (0,5 pt)
2. De quel type de récit s'agit-il ? Relevez deux caractéristiques du conte philosophique dans l'extrait. (1 pt)
3. Où et quand se situe cet extrait dans l'œuvre ? Que font les personnages ? (1 pt)
4. Que représente le « jardin » dans la pensée de Voltaire ? (1 pt)
5. Quel est le rôle de la citation de Pangloss dans l'argumentation ? (1 pt)
6. Relevez deux champs lexicaux et nommez-les. (1 pt)
7. Identifiez et expliquez deux figures de style dans le passage. (1,5 pt)
8. Quel registre domine ce passage : comique, pathétique ou ironique ? Justifiez. (0,5 pt)
9. Expliquez la formule finale : « le travail éloigne de nous trois grands maux : l'ennui, le vice et le besoin ». (1 pt)
10. Réaction personnelle : selon vous, le travail est-il aujourd'hui la meilleure réponse aux maux de la société ? (1,5 pt)`,
        solution: `**Corrigé — I. Étude de texte (10 points)**

1. **Situation (0,5 pt) :** Voltaire, écrivain et philosophe des Lumières (XVIIIe siècle), *Candide ou l'Optimisme* (1759), conte philosophique.
2. **Conte philosophique (1 pt) :** récit fictif et merveilleux au service d'une thèse philosophique. Deux traits : personnages types (Candide, Pangloss), voyage et péripéties invraisemblables (Eldorado, Inquisition), ironie et leçon finale.
3. **Situation (1 pt) :** à la fin du conte, Candide et ses compagnons se retirent dans une petite métairie près de Constantinople ; ils discutent du sens de leurs malheurs et choisissent de travailler la terre.
4. **Le jardin (1 pt) :** symbole du travail concret, du refus de la spéculation métaphysique et de la résignation ; il représente l'action utile et la responsabilité humaine face au mal.
5. **Rôle de la citation (1 pt) :** elle résume la thèse de l'optimisme de Pangloss (« le meilleur des mondes possibles ») que Voltaire ridiculise ; elle sert de cible à la réfutation finale de Candide.
6. **Champs lexicaux (1 pt) :** champ lexical du malheur/des épreuves (chassé, Inquisition, perdu, maux) ; champ lexical du travail/du bien-être (jardin, cultiver, manger, cédrats confits, pistaches).
7. **Figures de style (1,5 pt) :** ironie/antiphrase dans la formule « le meilleur des mondes possibles » ; hyperbole et accumulation dans l'énumération des malheurs ; métaphore du « jardin » (l'action humaine) ; personnification des événements « enchaînés ». Toute figure correctement expliquée est acceptée.
8. **Registre (0,5 pt) :** registre ironique et comique : Voltaire se moque de la logique de Pangloss et de l'optimisme aveugle.
9. **Explication de la formule (1 pt) :** le travail occupe l'esprit, détourne de l'oisiveté et des mauvaises passions, et procure de quoi satisfaire ses besoins ; c'est une morale pratique et laïque du bonheur.
10. **Réaction (1,5 pt) :** avis libre argumenté. Exemple : le travail reste essentiel pour la dignité et l'autonomie, mais il ne suffit pas à lui seul ; il faut aussi l'éducation, la justice sociale et la solidarité pour combattre la pauvreté et le vice.

**Barème :** 0,5 + 1 + 1 + 1 + 1 + 1 + 1,5 + 0,5 + 1 + 1,5 = 10 pts.`,
      },
      {
        points: 10,
        prompt: `**II. Production écrite (10 points)**

Dans *Candide*, Voltaire écrit : « le travail éloigne de nous trois grands maux : l'ennui, le vice et le besoin ».

**Sujet :** Pensez-vous que le travail soit la principale source de bonheur et d'équilibre dans la vie humaine ? Rédigez un texte argumentatif d'une vingtaine de lignes, avec une introduction, un développement organisé et une conclusion.`,
        solution: `**Corrigé — II. Production écrite (10 points)**

**Barème :**
- Compréhension du sujet et pertinence : 2 pts
- Argumentation et exemples : 3 pts
- Organisation et cohérence : 2 pts
- Langue et orthographe : 2 pts
- Mise en page et lisibilité : 1 pt

**Plan proposé :**
- **Introduction :** citer le contexte de *Candide* et poser la question du travail comme source de bonheur.
- **Thèse :** le travail donne sens, autonomie et dignité ; il éloigne l'ennui et le besoin.
- **Antithèse :** le travail aliénant, précaire ou dépourvu de sens peut être source de malheur ; le bonheur dépend aussi des liens, de la santé et du repos.
- **Conclusion :** le travail est une condition importante du bonheur, mais il doit être digne et équilibré avec le reste de la vie.

**Modèle de rédaction :**

*« Le travail, condition du bonheur ? »*

À la fin de *Candide*, Voltaire fait dire à Pangloss que « le travail éloigne de nous trois grands maux : l'ennui, le vice et le besoin ». Cette formule des Lumières invite à s'interroger sur la place du travail dans la construction du bonheur humain. Le travail est-il vraiment la principale source d'équilibre dans notre vie ?

D'une part, le travail structure l'existence et donne un sentiment d'utilité. En occupant le temps, il éloigne l'ennui et détourne de certaines mauvaises habitudes. Il assure aussi l'autonomie matérielle : un revenu permet de subvenir à ses besoins, de fonder une famille et de participer à la vie de la cité. Pour beaucoup de personnes, le métier est une source de fierté et d'identité, comme l'artisan qui aime son ouvrage.

D'autre part, le travail n'est pas toujours libérateur. Quand il est précaire, mal payé, répétitif ou soumis à un rythme épuisant, il devient une source d'angoisse et de souffrance. Les burnouts et la précarité montrent que le travail peut aliéner au lieu d'épanouir. Le bonheur dépend aussi de la santé, des liens familiaux, de l'amitié et du temps libre, que le travail ne remplace pas.

En conclusion, le travail est une pièce essentielle du bonheur, car il donne sens, autonomie et dignité. Mais il ne suffit pas : il faut qu'il soit juste et équilibré avec les autres dimensions de la vie. Travailler pour vivre, plutôt que vivre uniquement pour travailler.`
,
      },
    ],
  },
  {
    id: "francais-regional-pere-goriot",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    bacLibreOnly: true,
    title: {
      fr: "Français · Régional Bac Libre 2023 — Le Père Goriot",
      ar: "الفرنسية · الجهوي باك حر 2023 — الأب غوريو",
      dar: "Français · Régional Bac Libre 2023 — Le Père Goriot",
    },
    titleAr: "الفرنسية · الامتحان الجهوي باك حر 2023 — Le Père Goriot (أونوريه دو بلزاك)",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr:
      "المدة: ساعتان — الخاص بالمرشحين الأحرار.\n**نصائح دراسية:** رواية الأب غوريو نموذج للواقعية والطبيعية الاجتماعية. اعرف أحداثها الكبرى: صعود رستينياك، مأساة الأب غوريو، شبكة فوتري، بيت فوكييه. حلل الوصف بوصفه مرآة للطبقة الاجتماعية، ولاحظ الراوي العليم ووظيفته في كشف دخائل الشخصيات. في الإنتاج الكتابي، قدّم أمثلة من الرواية ومن الواقع.",
    questions: [
      {
        points: 10,
        prompt: `**Texte : Honoré de Balzac, *Le Père Goriot* (extrait — la pension Vauquer)**

« La pension bourgeoise des deux sexes et autres, tenue par madame Vauquer, est située rue Neuve-Sainte-Geneviève, entre le quartier latin et le faubourg Saint-Marceau. Cette maison, dont le rez-de-chaussée est sur le pied de la rue, se compose de cinq étages. Au rez-de-chaussée, une vaste salle à manger, toujours pleine de gens, et un salon tendu de vieux papier... Une table ronde à dessus de marbre, échauffée par les exhalaisons de la soupe, y occupe le milieu, et l'on y voit les assiettes humides... L'odeur de renfermé, le froid des carreaux, la mesquinerie du mobilier disent la misère et la décrépitude. »

**I. Étude de texte (10 points)**

1. Situez le texte : auteur, siècle, courant littéraire et œuvre. (0,5 pt)
2. Quel est le genre de l'œuvre ? Justifiez par un indice. (1 pt)
3. Quel cadre le passage décrit-il ? Pourquoi ce lieu est-il important dans le roman ? (1 pt)
4. Quel est le point de vue du narrateur ? Justifiez. (1 pt)
5. Relevez deux champs lexicaux du passage et nommez-les. (1 pt)
6. Identifiez et expliquez deux figures de style. (1,5 pt)
7. Quel est le registre dominant du passage : descriptif, réaliste ou comique ? Justifiez. (0,5 pt)
8. Quels thèmes de l'œuvre ce décor annonce-t-il ? (1 pt)
9. Comment cette description contribue-t-elle à la peinture de la société du XIXe siècle ? (1 pt)
10. Réaction personnelle : pensez-vous qu'un lieu de vie puisse refléter la condition sociale de ses habitants ? (1,5 pt)`,
        solution: `**Corrigé — I. Étude de texte (10 points)**

1. **Situation (0,5 pt) :** Honoré de Balzac, écrivain français du XIXe siècle, maître du réalisme ; *Le Père Goriot* (1835), publié dans *La Comédie humaine*.
2. **Genre (1 pt) :** roman réaliste. Indice : la description minutieuse et documentaire d'un lieu ordinaire (la pension Vauquer), ancrée dans un espace réel (Paris, quartier latin), avec des détails matériels et sociaux.
3. **Cadre (1 pt) :** la pension Vauquer, une pension de famille pauvre et délabrée. Lieu central du roman : c'est là que cohabitent les destins de Goriot, de Rastignac et de Vautrin, et que se nouent les intrigues.
4. **Point de vue (1 pt) :** narrateur omniscient externe : il voit tout, décrit la façade et l'intérieur, commente (« disent la misère et la décrépitude ») et porte un jugement sur le lieu.
5. **Champs lexicaux (1 pt) :** champ lexical de la misère/décrépitude (pauvre, misère, décrépitude, humides, mesquinerie) ; champ lexical de la description matérielle (salle à manger, salon, table, assiettes, mobilier, carreaux).
6. **Figures de style (1,5 pt) :** personnification/métonymie « les exhalaisons de la soupe » qui suggèrent la puanteur et la promiscuité ; hyperbole « toujours pleine de gens » ; antithèse entre « vaste salle » et « mesquinerie » ; personnification « l'odeur... disent la misère » (alliance du concret et de l'abstrait). Toute figure expliquée est acceptée.
7. **Registre (0,5 pt) :** registre descriptif et réaliste : l'auteur peint les lieux avec précision pour produire un effet de réel et de vérité sociale.
8. **Thèmes annoncés (1 pt) :** la pauvreté et la décadence, l'ambition et l'ascension sociale (Rastignac), l'hypocrisie sociale, la pension comme microcosme de la société parisienne.
9. **Peinture sociale (1 pt) :** la description lie l'espace à la condition sociale ; la pension Vauquer est un abrégé des classes et des déclassés du Paris du XIXe siècle. Le luxe et la beauté y sont absents, ce qui dénonce la dureté de la vie des petites gens.
10. **Réaction (1,5 pt) :** avis libre argumenté. Exemple : le logement reflète souvent le niveau de vie, mais il n'est pas un destin ; la dignité d'une personne ne se réduit pas à son cadre de vie, et l'important est de ne pas juger les gens sur leur apparence matérielle.

**Barème :** 0,5 + 1 + 1 + 1 + 1 + 1,5 + 0,5 + 1 + 1 + 1,5 = 10 pts.`,
      },
      {
        points: 10,
        prompt: `**II. Production écrite (10 points)**

Dans *Le Père Goriot*, Rastignac, jeune étudiant pauvre arrivé à Paris, est tenté par l'ambition et la réussite rapide.

**Sujet :** L'ambition est-elle une qualité ou un défaut ? Rédigez un texte argumentatif d'une vingtaine de lignes, avec des exemples précis, une introduction, un développement et une conclusion.`,
        solution: `**Corrigé — II. Production écrite (10 points)**

**Barème :**
- Compréhension du sujet et pertinence : 2 pts
- Argumentation et exemples : 3 pts
- Organisation et cohérence : 2 pts
- Langue et orthographe : 2 pts
- Mise en page et lisibilité : 1 pt

**Plan proposé :**
- **Introduction :** situer Rastignac et poser la question : l'ambition est-elle une qualité ou un défaut ?
- **Thèse :** l'ambition est un moteur de réussite, d'innovation et de progrès lorsqu'elle est guidée par le travail et des valeurs.
- **Antithèse :** l'ambition sans scrupules conduit à l'égoïsme, à la trahison et au malheur d'autrui, comme chez Rastignac tenté par le cynisme de Vautrin.
- **Conclusion :** l'ambition est bonne à condition d'être responsable et respectueuse d'autrui.

**Modèle de rédaction :**

*« L'ambition : moteur ou piège ? »*

Dans *Le Père Goriot*, Rastignac veut conquérir Paris et sortir de sa condition misérable. Son parcours illustre la force de l'ambition, mais aussi les dangers qu'elle comporte. On peut donc se demander si l'ambition est une qualité ou un défaut.

D'une part, l'ambition est une qualité lorsqu'elle pousse à se dépasser. Elle donne un but, de l'énergie et le courage d'affronter les difficultés. Un étudiant ambitieux travaille avec sérieux pour réussir ses études ; un entrepreneur ambitieux crée des emplois ; un chercheur ambitieux découvre des remèdes. Sans désir de mieux faire, la société stagne.

D'autre part, l'ambition peut devenir un défaut quand elle est sans limites et sans morale. Rastignac est tenté par la réussite rapide que lui propose Vautrin, au prix de la trahison et du mépris des autres. L'ambition égoïste brise les liens familiaux, favorise la corruption et laisse derrière elle des victimes. Le bonheur acquis par des moyens malhonnêtes est fragile et vide de sens.

En conclusion, l'ambition n'est ni bonne ni mauvaise en soi : tout dépend des moyens et des valeurs qui la guident. Il faut être ambitieux, mais avec honnêteté, travail et respect d'autrui, pour que la réussite contribue au bonheur individuel et collectif.`
,
      },
    ],
  },
  {
    id: "francais-regional-vieux-couple-heureux",
    subject: "fr",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    bacLibreOnly: true,
    title: {
      fr: "Français · Régional Bac Libre 2023 — Il était une fois un vieux couple heureux",
      ar: "الفرنسية · الجهوي باك حر 2023 — كان يا ما كان زوجان شيخان سعيدان",
      dar: "Français · Régional Bac Libre 2023 — Il était une fois un vieux couple heureux",
    },
    titleAr:
      "الفرنسية · الامتحان الجهوي باك حر 2023 — Il était une fois un vieux couple heureux (محمد خير الدين)",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr:
      "المدة: ساعتان — الخاص بالمرشحين الأحرار.\n**نصائح دراسية:** الرواية تجمع بين التراث الأمازيغي والحداثة؛ تتبع ثنائية التقليد/الحداثة، صورة القرية مقابل المدينة، وأسلوب الحكي الشفهي. حلل شخصيتي بوشعيب وتلكويت وعلاقتهما بالطبيعة والأرض. في الإنتاج الكتابي، استعمل خطة متوازنة بين المحافظة على التقاليد والانفتاح على العصر.",
    questions: [
      {
        points: 10,
        prompt: `**Texte : Mohammed Khaïr-Eddine, *Il était une fois un vieux couple heureux* (extrait)**

« Bouchaïb et Talaquouit vivaient dans un petit village de l'Anti-Atlas, loin du bruit de la ville. Chaque matin, le vieil homme se levait avant le soleil pour aller à son champ. Il aimait la terre, les oliviers et le chant des oiseaux. Talaquouit préparait le pain et le thé, puis elle racontait les histoires d'antan à ceux qui venaient l'écouter. Dans la maison, la télévision trônait sur une vieille table, mais Bouchaïb préférait le silence et la parole des anciens. Les enfants, eux, parlaient de la ville, des routes et des usines. Le vieux couple écoutait, partagé entre la fierté de son héritage et l'inquiétude de voir disparaître un monde qu'il aimait. »

**I. Étude de texte (10 points)**

1. Situez le texte : auteur, œuvre et genre. (0,5 pt)
2. En quoi cette œuvre relève-t-elle de la littérature maghrébine d'expression française ? (1 pt)
3. Où et quand se déroule l'extrait ? Quels sont les personnages principaux ? (1 pt)
4. Quel est le thème central du passage ? (1 pt)
5. Relevez deux champs lexicaux et nommez-les. (1 pt)
6. Comment le narrateur présente-t-il le rapport des personnages à la tradition et à la modernité ? (1 pt)
7. Identifiez et expliquez deux figures de style dans le texte. (1,5 pt)
8. Quelle est la tonalité dominante du passage : nostalgique, comique ou tragique ? Justifiez. (0,5 pt)
9. Que traduit l'usage du conte et de la parole orale dans le roman ? (1 pt)
10. Réaction personnelle : faut-il conserver les traditions face au progrès moderne ? (1,5 pt)`,
        solution: `**Corrigé — I. Étude de texte (10 points)**

1. **Situation (0,5 pt) :** Mohammed Khaïr-Eddine, écrivain marocain (1941-1995), *Il était une fois un vieux couple heureux* (1999, publication posthume), roman.
2. **Littérature maghrébine (1 pt) :** auteur marocain écrivant en français ; l'œuvre interroge l'identité marocaine, la tradition amazighe et le choc de la modernité, dans une langue travaillée par l'oralité.
3. **Lieu et personnages (1 pt) :** dans un village de l'Anti-Atlas, à l'époque contemporaine ; Bouchaïb (le vieil homme attaché à la terre) et Talaquouit (son épouse, gardienne des récits).
4. **Thème (1 pt) :** le conflit entre la tradition rurale et la modernité urbaine, l'attachement à la terre et la peur de la disparition d'un mode de vie.
5. **Champs lexicaux (1 pt) :** champ lexical de la tradition/nature (champ, terre, oliviers, oiseaux, pain, thé, anciens) ; champ lexical de la modernité (ville, télévision, routes, usines, enfants).
6. **Rapport tradition/modernité (1 pt) :** Bouchaïb préfère le silence, la terre et la parole des anciens, tandis que la télévision et la ville fascinent les enfants ; le vieux couple vit cette transformation avec fierté et inquiétude.
7. **Figures de style (1,5 pt) :** personnification « la télévision trônait » (la modernité s'impose dans l'espace domestique) ; comparaison/idéalisation de la nature ; antithèse entre le village et la ville ; énumération « des routes et des usines ». Toute figure correctement expliquée est acceptée.
8. **Tonalité (0,5 pt) :** tonalité nostalgique et lyrique : le narrateur exprime la tendresse pour ce monde ancien et l'inquiétude de sa disparition.
9. **Usage du conte (1 pt) :** le titre « Il était une fois » et les histoires de Talaquouit inscrivent le roman dans la tradition orale ; le conte devient un moyen de préserver la mémoire collective et de transmettre des valeurs.
10. **Réaction (1,5 pt) :** avis libre argumenté. On peut défendre le respect des traditions (identité, solidarité, sagesse) tout en accueillant le progrès avec esprit critique : l'équilibre consiste à préserver l'héritage sans refuser l'école, la santé et les technologies utiles.

**Barème :** 0,5 + 1 + 1 + 1 + 1 + 1 + 1,5 + 0,5 + 1 + 1,5 = 10 pts.`,
      },
      {
        points: 10,
        prompt: `**II. Production écrite (10 points)**

Dans *Il était une fois un vieux couple heureux*, Bouchaïb et Talaquouit vivent entre l'attachement aux traditions et l'arrivée de la modernité.

**Sujet :** Faut-il conserver les traditions ou adopter la modernité ? Rédigez un texte argumentatif d'une vingtaine de lignes, illustré par des exemples précis et structuré en introduction, développement et conclusion.`,
        solution: `**Corrigé — II. Production écrite (10 points)**

**Barème :**
- Compréhension du sujet et pertinence : 2 pts
- Argumentation et exemples : 3 pts
- Organisation et cohérence : 2 pts
- Langue et orthographe : 2 pts
- Mise en page et lisibilité : 1 pt

**Plan proposé :**
- **Introduction :** partir du couple Bouchaïb-Talaquouit et poser la question : tradition ou modernité ?
- **Thèse :** les traditions assurent l'identité, la mémoire et la solidarité.
- **Antithèse :** la modernité apporte le progrès, l'éducation, la santé et l'ouverture ; le refus total isole et appauvrit.
- **Conclusion :** ni le rejet de la tradition ni l'aveuglement devant la modernité ; il faut un équilibre critique.

**Modèle de rédaction :**

*« Tradition et modernité : entre mémoire et progrès »*

Dans *Il était une fois un vieux couple heureux*, Bouchaïb aime la terre et la parole des anciens, tandis que les jeunes rêvent de routes et d'usines. Cette opposition traverse toutes les sociétés. Faut-il conserver les traditions ou adopter la modernité ?

D'une part, les traditions constituent le socle de l'identité. Elles transmettent la langue, les savoirs, les fêtes, la solidarité familiale et le respect des aînés. Sans elles, un peuple perd sa mémoire et sa cohésion. Le conte, la musique et l'artisanat donnent un sens à la vie collective et rapprochent les générations.

D'autre part, la modernité apporte des avancées indispensables : l'école, les hôpitaux, les transports, les technologies de l'information et l'égalité des droits. Refuser tout progrès au nom du passé condamne à l'isolement et à la pauvreté. Mais adopter la modernité sans esprit critique peut aussi effacer les repères et créer de nouvelles inégalités.

En conclusion, il ne s'agit pas de choisir entre la tradition et la modernité, mais de les articuler avec sagesse. Il faut préserver l'héritage culturel tout en s'ouvrant au progrès et aux droits modernes, comme un arbre qui conserve ses racines en poussant vers le ciel.`
,
      },
    ],
  },
];
