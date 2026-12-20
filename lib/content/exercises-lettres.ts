import type { ExerciseFiliere, ExerciseItem } from "../types";
import { M, buildExercises, type LessonExerciseSpec } from "./exercise-kit";

const ALL2: ExerciseFiliere[] = ["smA", "smB", "pc", "svt", "se", "sgc", "lettres"];
const LETTRES: ExerciseFiliere[] = ["lettres"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "fr-uvre-1-candide-voltaire",
    subject: "fr",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: M(`Candide : repères et genre`),
      statement: M(`1. Situer Voltaire et Candide (date, siècle, mouvement).\n2. Définir le conte philosophique.\n3. Citer trois thèmes de l'œuvre.\n4. Qui est Pangloss et que défend-il ?`),
      hints: [M(`Pensez aux Lumières et à la critique de l'optimisme.`)],
      solution: M(`1. Voltaire (1694-1778), écrivain des Lumières ; Candide paraît en 1759.\n2. Le conte philosophique est un récit imaginaire et plaisant qui sert à transmettre des idées et à critiquer la société.\n3. Thèmes : l'optimisme, la guerre, la religion, l'esclavage, le bonheur, le travail.\n4. Pangloss est le précepteur de Candide ; il défend l'optimisme : « tout est pour le mieux dans le meilleur des mondes possibles ».`),
    },
    medium: {
      title: M(`Étude d'un extrait : l'ironie de Voltaire`),
      statement: M(`Extrait : « Tout est pour le mieux dans le meilleur des mondes possibles », répète Pangloss après chaque catastrophe.\n1. Situation du passage dans l'œuvre.\n2. Quelle figure de style domine ?\n3. Quelle thèse Voltaire critique-t-il ?\n4. Expliquez la visée de ce passage.`),
      hints: [M(`L'ironie consiste à dire le contraire de ce que l'on pense pour se moquer.`)],
      solution: M(`1. Pangloss répète cette formule après les catastrophes (guerre, tremblement de terre, esclavage) qui frappent Candide.\n2. L'ironie et l'antiphrase : la formule optimiste contredit les faits horribles décrits.\n3. Voltaire critique la philosophie optimiste de Leibniz, qui prétend que tout mal a une utilité.\n4. La visée est satirique et philosophique : dénoncer l'absurdité de l'optimisme et inviter le lecteur à agir plutôt qu'à contempler le mal.`),
    },
    hard: {
      title: M(`Production écrite : conte ou pamphlet ?`),
      statement: M(`Sujet : « Candide est à la fois un conte et une arme de critique sociale. » Discutez cette affirmation.\n1. Annoncez le plan dialectique.\n2. Donnez deux arguments pour le conte.\n3. Donnez deux arguments pour la critique sociale.\n4. Rédigez une conclusion synthèse.`),
      hints: [M(`Plan : thèse (conte plaisant), antithèse (pamphlet), synthèse (les deux se complètent).`)],
      solution: M(`1. Introduction : Candide emprunte au conte merveilleux mais utilise le récit pour critiquer la société ; plan dialectique.\n2. Conte : personnages types (Candide naïf, Pangloss bavard), voyages et péripéties, chapitres courts, ironie et fantaisie.\n3. Critique sociale : dénonciation de la guerre, de l'esclavage (le nègre mutilé), de l'Inquisition, de la vanité des nobles et de l'optimisme.\n4. Conclusion : le conte est le masque plaisant d'un discours philosophique ; Voltaire instruit et fait réfléchir par le divertissement.`),
    },
  },
  {
    slug: "fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux",
    subject: "fr",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: M(`Un roman du terroir : repères`),
      statement: M(`1. Présentez l'auteur, le titre et le genre de l'œuvre.\n2. Où et quand l'histoire se déroule-t-elle ?\n3. Qui sont les deux personnages principaux ?\n4. Citez deux thèmes majeurs.`),
      hints: [M(`Mohamed Khair-Eddine ; roman publié en 2002 ; couple Bouchaïb et son épouse.`)],
      solution: M(`1. Mohamed Khair-Eddine, écrivain marocain, publie Il était une fois un vieux couple heureux en 2002 ; c'est un roman.\n2. L'histoire se passe dans un village du sud marocain, Imi n'Tlit, de nos jours.\n3. Le couple âgé : Bouchaïb et son épouse.\n4. Thèmes : la simplicité et le bonheur, l'attachement à la terre, la tradition orale, la menace de la modernité.`),
    },
    medium: {
      title: M(`Analyse d'un passage sur la vie quotidienne`),
      statement: M(`Un passage décrit le couple vaquant à ses occupations, échangeant des souvenirs et des devises en tamazight.\n1. Quel est le type de discours dominant ?\n2. Relevez deux éléments du cadre spatio-temporel.\n3. Quelle image du couple le texte donne-t-il ?\n4. Comment l'oralité est-elle mise en valeur ?`),
      hints: [M(`Le narrateur est extérieur ; le récit mêle description et dialogue.`)],
      solution: M(`1. Le discours descriptif domine, mêlé de dialogues et de récit.\n2. Le cadre est le village d'Imi n'Tlit et les environs : maison, champs, nature ; le temps est celui des saisons et des rituels quotidiens.\n3. Le couple apparaît uni, sage et heureux dans la simplicité, vivant en harmonie avec la nature.\n4. L'oralité est mise en valeur par les dialogues, les proverbes, les récits de mémoire et l'usage de la langue maternelle.`),
    },
    hard: {
      title: M(`Production écrite : tradition et modernité`),
      statement: M(`Sujet : « Le roman célèbre un bonheur simple menacé par la modernité. » Discutez.\n1. Justifiez la thèse par deux exemples.\n2. Montrez une limite du mode de vie traditionnel.\n3. Proposez une synthèse.\n4. Rédigez l'introduction complète.`),
      hints: [M(`Le bonheur du couple vient de l'entraide, du travail de la terre et de la mémoire.`)],
      solution: M(`1. Thèse : le couple vit heureux dans la simplicité, l'entraide et le partage ; la modernité (route, argent, départ des jeunes) menace cet équilibre.\n2. Limite : l'isolement du village, le manque de services (santé, école) et la misère montrent les limites du monde traditionnel.\n3. Synthèse : l'œuvre ne rejette pas la modernité en bloc ; elle défend la préservation des valeurs essentielles face au changement.\n4. Introduction : « À travers le quotidien d'un vieux couple dans le sud marocain, Mohamed Khair-Eddine dresse le portrait d'un bonheur simple. Mais ce monde est menacé par la modernité. Peut-on être heureux en restant attaché à la tradition ? C'est ce que nous examinerons. »`),
    },
  },
  {
    slug: "fr-uvre-3-le-pere-goriot-balzac",
    subject: "fr",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: M(`Le Père Goriot : repères réalistes`),
      statement: M(`1. Présentez Balzac et le mouvement littéraire dont il est le chef de file.\n2. Citez trois personnages et leur rôle.\n3. Où se déroule principalement l'action ?\n4. Citez deux thèmes.`),
      hints: [M(`Balzac, La Comédie humaine ; personnages : Goriot, Rastignac, Vautrin, Mme Vauquer.`)],
      solution: M(`1. Honoré de Balzac (1799-1850) est le maître du réalisme ; il construit La Comédie humaine pour peindre toute la société française du XIXe siècle.\n2. Goriot : père ruiné par ses filles ; Rastignac : jeune étudiant ambitieux ; Vautrin : forçat cynique qui propose à Rastignac un conseil criminel.\n3. L'action se passe à Paris, surtout à la pension Vauquer et dans les salons aristocratiques.\n4. Thèmes : l'argent, l'ambition, l'amour paternel, la corruption, la société parisienne.`),
    },
    medium: {
      title: M(`Étude de l'extrait final : « À nous deux maintenant ! »`),
      statement: M(`Extrait : après l'enterrement de Goriot, Rastignac lance à Paris : « À nous deux maintenant ! »\n1. Situez le passage.\n2. Quelle figure de style marque le regard de Rastignac sur Paris ?\n3. Quel est le ton de la phrase finale ?\n4. Que révèle cette fin sur l'évolution du personnage ?`),
      hints: [M(`Rastignac contemple Paris depuis le Père-Lachaise : personnification et défi.`)],
      solution: M(`1. C'est le dénouement : Goriot est enterré, Rastignac a appris la vérité sur la société et ses pensions.\n2. Paris est présenté comme un adversaire-personnage (personnification et apostrophe) : « À nous deux ».\n3. Le ton est à la fois provocateur, déterminé et ambitieux : il y a un défi lancé à la capitale.\n4. Rastignac passe de l'innocence à la lucidité : il comprend que la réussite exige la lutte et peut-être la compromission ; il entre dans le monde.`),
    },
    hard: {
      title: M(`Production écrite : l'argent et les liens de famille`),
      statement: M(`Sujet : « Dans Le Père Goriot, l'argent détruit les liens familiaux. » Discutez cette affirmation.\n1. Formulez une thèse et une antithèse.\n2. Donnez deux exemples du roman.\n3. Rédigez le paragraphe d'analyse.\n4. Rédigez la conclusion.`),
      hints: [M(`Exemples : les filles de Goriot l'exploitent ; l'amour paternel de Goriot reste désintéressé.`)],
      solution: M(`1. Thèse : l'argent dégrade les relations humaines ; antithèse : l'amour paternel de Goriot et l'amitié de Rastignac montrent des liens désintéressés.\n2. Exemples : Delphine et Anastasie viennent voir leur père seulement pour de l'argent ; Goriot se ruine pour elles ; Vautrin enseigne à Rastignac que « le secret des grandes fortunes » est le crime.\n3. Paragraphe : l'argent est le vrai moteur des rapports sociaux dans la pension Vauquer ; les filles calculent leur affection, les pensionnaires espionnent les fortunes, et Rastignac comprend que Paris est une jungle où l'argent corrompt.\n4. Conclusion : le roman est une critique du règne de l'argent, mais l'amour paternel absolu de Goriot apparaît comme une exception tragique : l'argent gagne à la fin.`),
    },
  },
  {
    slug: "fr-figures",
    subject: "fr",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: M(`Identifier les figures de style`),
      statement: M(`Identifiez la figure dominante et justifiez :\n1. « Il est fort comme un lion. »\n2. « Je meurs de faim. »\n3. « Cette obscure clarté qui tombe des étoiles. »\n4. « La mer murmure et la plage soupire. »`),
      hints: [M(`Comparez, exagérez, rapprochez deux contraires, prêtez des actions humaines.`)],
      solution: M(`1. Comparaison : présence de l'outil de comparaison « comme » entre la force et le lion.\n2. Hyperbole : l'expression exagérée « je meurs » pour dire la faim.\n3. Oxymore : deux termes contradictoires rapprochés, « obscure » et « clarté ».\n4. Personnification : la mer et la plage reçoivent des actions humaines (murmurer, soupirer).`),
    },
    medium: {
      title: M(`Interpréter les figures d'un passage`),
      statement: M(`Passage : « La nuit tombait sur la ville, noire et froide comme un tombeau. Les lumières des fenêtres dansaient telles des étoiles mortes. »\n1. Relevez deux figures et nommez-les.\n2. Expliquez l'effet produit.\n3. Quel sentiment se dégage du passage ?\n4. Remplacez la comparaison par une métaphore.`),
      hints: [M(`« comme un tombeau » = comparaison ; « dansaient » = personnification.`)],
      solution: M(`1. Comparaison : « noire et froide comme un tombeau ». Personnification : « les lumières dansaient ».\n2. La comparaison donne une image funèbre de la ville ; la personnification rend les lumières vivantes mais inquiétantes.\n3. Un sentiment triste, mélancolique et presque fantastique.\n4. Métaphore : « Les lumières des fenêtres étaient des étoiles mortes » (sans outil de comparaison).`),
    },
    hard: {
      title: M(`Écrire avec les figures de style`),
      statement: M(`Rédigez un paragraphe descriptif de 6 à 8 lignes sur un marché de votre ville.\n1. Utilisez au moins une hyperbole et une personnification.\n2. Utilisez une comparaison et une métaphore.\n3. Identifiez ensuite vos figures.\n4. Expliquez l'effet recherché.`),
      hints: [M(`Un marché = couleurs, bruits, odeurs, mouvement ; faites vivre les étals et les voix.`)],
      solution: M(`1-2. Exemple : « Le marché se réveille dans un vacarme d'enfer (hyperbole). Les étals crient leurs couleurs vives (personnification), les oranges brillent comme des soleils (comparaison). Un océan de voix monte de la foule (métaphore). »\n3. Figures : hyperbole (« vacarme d'enfer »), personnification (« les étals crient »), comparaison (« comme des soleils »), métaphore (« un océan de voix »).\n4. Effet : le marché apparaît vivant, coloré et intense ; les images rendent la scène plus sensible et dynamique.`),
    },
  },
  {
    slug: "fr-langue-grammaire-temps-et-discours",
    subject: "fr",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: M(`Valeurs des temps verbaux`),
      statement: M(`Indiquez le temps et sa valeur :\n1. « Il pleuvait depuis trois heures quand elle arriva. »\n2. « Hier, je suis allé au cinéma. »\n3. « Soudain, la porte s'ouvrit. »\n4. « Demain, nous partirons à l'aube. »`),
      hints: [M(`Imparfait : description/arrière-plan ; passé simple : action ponctuelle ; présent/futur.`)],
      solution: M(`1. Imparfait « pleuvait » : description, action de second plan ; passé simple « arriva » : action ponctuelle de premier plan.\n2. Passé composé : action passée, proche du présent de narration.\n3. Passé simple : action brutale, ponctuelle, premiers plans.\n4. Futur simple : action à venir, projet.`),
    },
    medium: {
      title: M(`Discours rapporté et types de discours`),
      statement: M(`1. Transformez au discours indirect : Il m'a dit : « Je reviens demain. »\n2. Transformez : Elle demanda : « Où habites-tu ? »\n3. Identifiez le type de discours dans : « La Terre est ronde et tourne autour du Soleil. »\n4. Identifiez le type de discours dans : « Je pense que le travail est la clé de la réussite ; en effet, il donne confiance. »`),
      hints: [M(`Au discours indirect, les pronoms et les temps s'adaptent.`)],
      solution: M(`1. « Il m'a dit qu'il revenait le lendemain. »\n2. « Elle m'a demandé où j'habitais. »\n3. Discours explicatif (énoncé objectif qui explique une vérité).\n4. Discours argumentatif : thèse, connecteur logique « en effet », argument.`),
    },
    hard: {
      title: M(`Analyse grammaticale d'un texte narratif`),
      statement: M(`Texte : « La nuit tombait lentement sur le village. Soudain, un cri perça le silence : une femme appelait à l'aide. Les habitants accoururent. »\n1. Relevez les temps des verbes et indiquez leur valeur.\n2. Identifiez le type de discours dominant.\n3. Expliquez le rôle des connecteurs temporels.\n4. Réécrivez le texte en changeant le passé simple en présent.`),
      hints: [M(`Imparfait = décor ; passé simple = actions ; connecteurs : « soudain ».`)],
      solution: M(`1. Imparfait « tombait », « appelait » : description et arrière-plan ; passé simple « perça », « accoururent » : actions ponctuelles.\n2. Discours narratif, avec une courte description d'ambiance.\n3. « Soudain » marque une rupture et l'irruption de l'action ; les autres indices situent l'ordre chronologique.\n4. « La nuit tombe lentement sur le village. Soudain, un cri perce le silence : une femme appelle à l'aide. Les habitants accourent. » Le présent de narration rend la scène plus vivante.`),
    },
  },
  {
    slug: "fr-argumentatif",
    subject: "fr",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: M(`Construire un argumentaire`),
      statement: M(`Sujet : « Faut-il interdire les téléphones à l'école ? »\n1. Formulez la thèse et l'antithèse.\n2. Donnez un argument par thèse.\n3. Citez trois connecteurs logiques.\n4. Rédigez une phrase de conclusion.`),
      hints: [M(`Thèse = opinion défendue ; antithèse = opinion opposée.`)],
      solution: M(`1. Thèse : oui, il faut interdire le téléphone car il distrait. Antithèse : non, il peut être un outil pédagogique.\n2. Argument pour l'interdiction : les élèves perdent leur concentration et se dispersent. Argument contre : le téléphone permet des recherches et des applications éducatives.\n3. Connecteurs : d'abord, cependant, en effet, par conséquent, enfin.\n4. Conclusion : « Interdire totalement le téléphone n'est pas la seule solution : il faut plutôt en encadrer l'usage à l'école. »`),
    },
    medium: {
      title: M(`Développer un paragraphe argumentatif`),
      statement: M(`Sujet : « La lecture est plus utile que les réseaux sociaux pour les jeunes. »\n1. Écrivez une thèse claire.\n2. Développez un argument avec exemple.\n3. Introduisez un contre-argument concédé.\n4. Réfutez-le.`),
      hints: [M(`Structure : thèse, argument, exemple, concession, réfutation.`)],
      solution: M(`1. Thèse : la lecture forme l'esprit davantage que les réseaux sociaux.\n2. Argument : la lecture développe la concentration, le vocabulaire et l'imagination ; par exemple, un jeune qui lit régulièrement acquiert une meilleure maîtrise de la langue.\n3. Contre-argument : les réseaux sociaux donnent accès à l'information et permettent de créer des liens.\n4. Réfutation : cette information est souvent superficielle et fragmentée, et l'usage excessif nuit à l'attention ; la lecture reste donc plus formatrice.`),
    },
    hard: {
      title: M(`Rédiger une introduction et une conclusion dialectiques`),
      statement: M(`Sujet : « Le progrès technologique est un danger pour l'humanité. » Discutez.\n1. Rédigez une introduction complète (amorce, problématique, annonce du plan).\n2. Rédigez une conclusion complète (synthèse, réponse, ouverture).\n3. Citez deux exemples pour la thèse.\n4. Citez deux exemples pour l'antithèse.`),
      hints: [M(`Plan : thèse (risques), antithèse (bienfaits), synthèse (usage responsable).`)],
      solution: M(`1. Introduction : « De l'outil à l'algorithme, la technologie bouleverse notre vie quotidienne. Elle promet le confort et la vitesse, mais suscite aussi des craintes. Le progrès technologique est-il pour autant un danger pour l'humanité ? Nous verrons d'abord les risques, puis ses bienfaits, avant de montrer que tout dépend de l'usage. »\n2. Conclusion : « En définitive, la technologie n'est ni bonne ni mauvaise en soi : elle est un outil. Elle menace l'homme quand elle l'aliène, mais elle le sert quand il la maîtrise. Il faut donc former des citoyens responsables et encadrer les usages. »\n3. Thèse : dépendance aux écrans, perte de l'emploi, surveillance et atteinte à la vie privée.\n4. Antithèse : progrès médical, accès au savoir, énergies propres, communication mondiale.`),
    },
  },
  {
    slug: "lsh-adab-ihya-namudaj",
    subject: "ar",
    level: "2bac",
    filieres: LETTRES,
    easy: {
      title: M(`مفاهيم إحياء النموذج`),
      statement: M(`1. عرف تيار إحياء النموذج.
2. اذكر ثلاث خصائص لهذا التيار.
3. اذكر رائدين من رواده.
4. ما موقف شعراء الإحياء من التراث؟`),
      hints: [M(`تذكّر: المحافظة على الوزن والقافية، وحدة البيت، المعجم التراثي، معارضة القدماء.`)],
      solution: M(`1. إحياء النموذج تيار شعري ظهر مع خليل مطران وأحمد شوقي وحافظ إبراهيم، يسعى إلى بعث الشعر العربي على نموذج القدماء.
2. خصائصه: المحافظة على الوزن والقافية، وحدة البيت واستقلال أبياته، المعجم التراثي والصور التقليدية، معارضة القصائد القديمة.
3. من رواده: محمود سامي البارودي، أحمد شوقي، حافظ إبراهيم، خليل مطران.
4. نظر شعراء الإحياء إلى التراث نظرة تقديس واقتداء، فاعتمدوا على نموذجه في الشكل والمضمون.`),
    },
    medium: {
      title: M(`تحليل مقطع شعري من إحياء النموذج`),
      statement: M(`مقطع من «نهج البردة» لأحمد شوقي: «ريم على القاع بين البان والعلم / أحل سفك دمي في الأشهر الحرم».
1. حدد الموضوع.
2. اشرح المفردات: الريم، القاع، البان.
3. استخرج خاصيتين من خصائص إحياء النموذج.
4. ما الغرض من المعارضة؟`),
      hints: [M(`الريم = الظبي، القاع = الأرض المنبسطة، البان = شجر عطر.`)],
      solution: M(`1. الموضوع: الغزل والوقوف على الأطلال، على نمط قصيدة البردة.
2. الريم: الظبي، القاع: الأرض الواسعة، البان: شجر معروف برائحته.
3. الخصائص: المعجم التراثي (الريم، البان، العلم)، الصورة التقليدية، المحافظة على البحر والقافية، وحدة البيت.
4. المعارضة محاكاة لنص قديم في وزنه وقافيته وموضوعه، تظهر قدرة الشاعر على مجاراة القدماء.`),
    },
    hard: {
      title: M(`منهجية تحليل قصيدة من إحياء النموذج`),
      statement: M(`أنجز تحليلاً منهجياً لقصيدة من إحياء النموذج.
1. اذكر خطوات مقدمة التحليل.
2. حدد عناصر العرض.
3. اذكر عناصر الخاتمة.
4. لماذا يُعد هذا التيار امتداداً للتراث؟`),
      hints: [M(`المقدمة: التأطير + الفرضية؛ العرض: الشكل والمضمون؛ الخاتمة: الحكم.`)],
      solution: M(`1. المقدمة: تأطير القصيدة في سياقها التاريخي والأدبي، ذكر الشاعر والديوان، صياغة فرضية القراءة.
2. العرض: دراسة الشكل (البحر، القافية، الإيقاع، المعجم)، ثم المضمون (الموضوع، الأفكار، الصور، الأساليب)، ثم الخصائص الفنية.
3. الخاتمة: تركيب النتائج والتحقق من الفرضية والحكم على القصيدة وقيمتها.
4. لأنه يحافظ على الشكل التقليدي ومعجم التراث وصوره، ويعيد إنتاج النماذج القديمة في موضوعاتها وأغراضها.`),
    },
  },
  {
    slug: "lsh-adab-sual-dhat-taksir",
    subject: "ar",
    level: "2bac",
    filieres: LETTRES,
    easy: {
      title: M(`سؤال الذات وتكسير البنية`),
      statement: M(`1. عرف تيار سؤال الذات.
2. عرف شعر تكسير البنية.
3. اذكر خصائص سؤال الذات.
4. اذكر ثلاثة رواد لتكسير البنية.`),
      hints: [M(`سؤال الذات = الرومانسية العربية؛ تكسير البنية = الشعر الحر.`)],
      solution: M(`1. سؤال الذات تيار رومانسي ظهر في العشرينيات، يعبر عن الذات والمشاعر الفردية.
2. تكسير البنية حركة شعرية حديثة تنطلق من منتصف القرن العشرين وتجدد الشكل والمضمون.
3. خصائص سؤال الذات: الذاتية والعاطفة، الحزن والاستسلام، الطبيعة الملجأ، الموسيقى الداخلية، الوحدة العضوية.
4. من رواد تكسير البنية: نازك الملائكة، بدر شاكر السياب، صلاح عبد الصبور، أحمد عبد المعطي حجازي.`),
    },
    medium: {
      title: M(`تحليل مقطع من الشعر الحر`),
      statement: M(`مقطع من «أنشودة المطر» لبدر شاكر السياب: «عيناك غابتا نخيل ساعة السحر / أو شرفتان راح ينأى عنهما القمر».
1. حدد الموضوع.
2. استخرج صورتين شعريتين.
3. اذكر خاصيتين من خصائص تكسير البنية.
4. ما دلالة تكرار «المطر» في القصيدة؟`),
      hints: [M(`الصورة: عيناك غابتا نخيل؛ التشبيه والحقل الدلالي للماء.`)],
      solution: M(`1. الموضوع: الحب والحنين والانتظار، وربط العاطفة الفردية بالوطن.
2. الصور: «عيناك غابتا نخيل» تشبيه مكني يربط العين بالنخيل والماء؛ «راح ينأى عنهما القمر» صورة تبرز العزلة والحزن.
3. الخصائص: تفعيلة واحدة تتكرر بدل البحر، تنويع عدد التفعيلات في الأسطر، الوحدة العضوية، الأسطورة والرمز.
4. المطر رمز للخصب والحياة والأمل في انفراج الأزمة، ويرتبط بالأسطورة (تموز) وبانتظار التغيير.`),
    },
    hard: {
      title: M(`مقارنة بين سؤال الذات وتكسير البنية`),
      statement: M(`قارن بين تياري سؤال الذات وتكسير البنية.
1. أوجه التشابه.
2. أوجه الاختلاف في الشكل.
3. أوجه الاختلاف في المضمون.
4. أنجز فقرة تركيبية.`),
      hints: [M(`كلاهما ثار على التقليد، لكن الأول رومانسي والثاني استخدام للرمز والأسطورة والتفعيلة.`)],
      solution: M(`1. التشابه: كلاهما رد فعل على الإحياء، يرفض التقليد ويؤكد الذات والوجدان والتجديد.
2. الشكل: سؤال الذات يحافظ غالباً على الشطرين والقافية والموسيقى الخارجية، بينما تكسير البنية يعتمد التفعيلة والسطر المتغير والرمز والأسطورة.
3. المضمون: سؤال الذات يركز على العاطفة الفردية والحزن والطبيعة، وتكسير البنية يربط الذات بالمجتمع والوطن والقضايا الإنسانية.
4. تركيب: انتقل الشعر العربي الحديث من التعبير الرومانسي الذاتي إلى رؤية أكثر تعقيداً وتجريباً، فكان سؤال الذات مرحلة انتقالية نحو تكسير البنية.`),
    },
  },
  {
    slug: "lsh-adab-qissa-masrah-manhaj",
    subject: "ar",
    level: "2bac",
    filieres: LETTRES,
    easy: {
      title: M(`مفاهيم القصة والمسرحية`),
      statement: M(`1. عرف القصة القصيرة.
2. عرف المسرحية واذكر عناصرها الأساسية.
3. ما الفرق بين القصة والمسرحية؟
4. اذكر ثلاثة مناهج نقدية.`),
      hints: [M(`المسرحية: الحوار، الصراع، الشخصيات، الإرشادات، الفصل والمشهد.`)],
      solution: M(`1. القصة القصيرة فن سردي مكثف يعالج حدثاً واحداً أو لحظة مفصلية في حياة شخصية.
2. المسرحية فن أدائي يقوم على الحوار والصراع الدرامي؛ عناصرها: الشخصيات، الصراع، الحوار، الإرشادات المسرحية، الفصل والمشهد.
3. القصة تُروى بصوت راوٍ وتعتمد السرد والوصف، والمسرحية تُعرض على الخشبة وتعتمد الحوار والحركة.
4. مناهج نقدية: المنهج الاجتماعي، النفسي، البنيوي، التأويلي.`),
    },
    medium: {
      title: M(`تحليل نص مسرحي`),
      statement: M(`نص مسرحي قصير: شخصيتان تتناقشان حول الهجرة، الحوار ساخن والإرشادات المسرحية تحدد حركاتهما.
1. حدد الموضوع والصراع.
2. كيف يظهر الصراع في الحوار؟
3. ما وظيفة الإرشادات المسرحية؟
4. ما موقفك من القضية؟`),
      hints: [M(`الصراع = تعارض الرغبات والأفكار بين الشخصيات.`)],
      solution: M(`1. الموضوع: الهجرة بين الحلم بالخارج وضغط الواقع؛ الصراع بين راغب في الرحيل ومتشبث بالوطن.
2. يظهر الصراع في تبادل الحجج والاعتراضات وتسارع وتيرة الحوار وتوتر اللغة.
3. الإرشادات المسرحية تصف الحركة والملابس والديكور ونبرة الصوت، فتساعد على تخيل العرض وإنجاز الإخراج.
4. موقف شخصي مع تبرير: الهجرة حق لكن بناء الوطن يبقى مسؤولية أيضاً.`),
    },
    hard: {
      title: M(`منهجية تحليل قصة قصيرة`),
      statement: M(`أنجز منهجية تحليل قصة قصيرة.
1. خطوات المقدمة.
2. محاور العرض.
3. عناصر الخاتمة.
4. أي المناهج النقدية تناسب تحليل الشخصية؟`),
      hints: [M(`المقدمة: التعريف بالنص والكاتب والفرضية؛ العرض: الحدث، الشخصية، الفضاء، الزمن، الأسلوب.`)],
      solution: M(`1. المقدمة: تأطير النص في جنس القصة القصيرة، التعريف بالكاتب، تقديم ملخص موجز وطرح فرضية القراءة.
2. العرض: تلخيص الحدث الرئيسي وتحديد بنيته، دراسة الشخصية وسماتها، الفضاء والزمن، الرؤية السردية، الأسلوب والصور، الدلالة.
3. الخاتمة: تركيب النتائج، التحقق من الفرضية، الحكم على القصة وقيمتها الفنية.
4. المنهج النفسي لتحليل الدوافع والصراعات الداخلية، والمنهج الاجتماعي لتحليل السياق، والبنيوي لدراسة البناء السردي.`),
    },
  },
  {
    slug: "lsh-adab-muallafat",
    subject: "ar",
    level: "2bac",
    filieres: LETTRES,
    easy: {
      title: M(`مؤلفا ظاهرة الشعر الحديث واللص والكلاب`),
      statement: M(`1. من مؤلف «ظاهرة الشعر الحديث»؟ وما موضوعه؟
2. من مؤلف «اللص والكلاب»؟ وما نوعه الأدبي؟
3. اذكر أطوار تطور الشعر العربي الحديث كما يراها المجاطي.
4. من أبرز شخصيات رواية «اللص والكلاب»؟`),
      hints: [M(`المجاطي: الإحياء، سؤال الذات، تكسير البنية. «اللص والكلاب» لنجيب محفوظ.`)],
      solution: M(`1. أحمد المعداوي المجاطي، وموضوعه دراسة تطور الشعر العربي الحديث ورؤيته وتشكيله.
2. نجيب محفوظ، وهي رواية واقعية اجتماعية.
3. أطوار ثلاثة: إحياء النموذج، سؤال الذات، تكسير البنية (ثم شعر الرؤية في مرحلة لاحقة).
4. سعيد مهران، نبوية، عليش، نور، رؤوف علوان، الشيخ عليش.`),
    },
    medium: {
      title: M(`تحليل مضمون «اللص والكلاب»`),
      statement: M(`بعد خروجه من السجن يبحث سعيد مهران عن ابنته وعن العدالة.
1. لماذا يتحول سعيد إلى لص وثائر؟
2. ما دور نور في الرواية؟
3. ما دلالة عنوان الرواية؟
4. كيف ينظر محفوظ إلى المجتمع؟`),
      hints: [M(`العنوان يرمز إلى صراع بين الخارجين على القانون ومن يطاردونهم.`)],
      solution: M(`1. لأن المجتمع أقصاه ونبذه (الخيانة، السجن، ابتعاد ابنته)، فاختار الانتقام بدل الاندماج.
2. نور تمثل المرأة التي تساعده وتفتح له باب الأمل، لكن ماضيه ورفضه الواقع يقودانه إلى الهلاك.
3. العنوان رمز للصراع بين “اللص” الخارج على القانون و“الكلاب” المتمثلة في أجهزة الدولة والمجتمع والمطاردة.
4. ينظر محفوظ نظرة نقدية إلى مجتمع ما بعد الاستقلال: فساد، تفاوت طبقي، وانحلال القيم، مع تعاطف مع الضحايا.`),
    },
    hard: {
      title: M(`مقالة نقدية حول «اللص والكلاب»`),
      statement: M(`قال الناقد: «اللص والكلاب رواية تفضح تناقضات المجتمع وتغري الطاغي بالانتقام». ناقش.
1. صغ الأطروحة.
2. اربطها بأحداث الرواية.
3. ناقش موقف الناقد.
4. اكتب خاتمة.`),
      hints: [M(`حياة سعيد مهران = مسار ضحية أخطأ المجتمع ثم أخطأ هو.`)],
      solution: M(`1. الأطروحة: الرواية تحلل أسباب الجريمة وتكشف خلل المجتمع الذي ينتج الخارجين على القانون.
2. الأحداث: سعيد ضحية خيانة زوجته وتعاون رؤوف علوان معه، ثم يقتل ويخطئ في اختيار ضحاياه؛ نور تمثل الفرصة الضائعة للخلاص.
3. المناقشة: الناقد محق في كشف التناقضات الاجتماعية، لكن الرواية لا تبرر الجريمة: سعيد يختار الانتقام ويحمّل مسؤولية أفعاله.
4. الخاتمة: «اللص والكلاب» عمل واقعي يجمع بين البعد الاجتماعي والتأمل النفسي، ويطرح سؤال المسؤولية الفردية والجماعية.`),
    },
  },
  {
    slug: "traduction-math-pc-svt",
    subject: "traduction",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: M(`المصطلحات العلمية: رياضيات وفيزياء وعلوم الحياة`),
      statement: M(`ترجم المصطلحات التالية إلى العربية أو الفرنسية:
1. fonction dérivable / متتالية عددية.
2. force / طاقة حركية.
3. membrane cellulaire / مورثة.
4. enzyme / تركيب ضوئي.`),
      hints: [M(`احترم المصطلح العلمي المعتمد في المناهج المغربية.`)],
      solution: M(`1. fonction dérivable = دالة قابلة للاشتقاق؛ متتالية عددية = suite numérique.
2. force = قوة؛ طاقة حركية = énergie cinétique.
3. membrane cellulaire = الغشاء الخلوي؛ مورثة = gène.
4. enzyme = إنزيم؛ تركيب ضوئي = photosynthèse.`),
    },
    medium: {
      title: M(`ترجمة جمل علمية`),
      statement: M(`ترجم إلى العربية:
1. La fonction f est dérivable sur R et sa dérivée est positive.
2. La vitesse de l'onde dépend de la nature du milieu.
3. La respiration cellulaire produit de l'ATP dans les mitochondries.
4. ترجم إلى الفرنسية: «تتناقص شدة التيار عندما تزداد المقاومة».`),
      hints: [M(`حافظ على الدقة العلمية والبناء الفعلي للجملة.`)],
      solution: M(`1. الدالة f قابلة للاشتقاق على R ومشتقتها موجبة.
2. سرعة الموجة تتوقف على طبيعة الوسط.
3. التنفس الخلوي ينتج ATP داخل الميتوكوندري.
4. « L'intensité du courant diminue lorsque la résistance augmente. »`),
    },
    hard: {
      title: M(`ترجمة فقرة علمية`),
      statement: M(`ترجم الفقرة إلى العربية مع مراعاة الأسلوب العلمي:
« La photosynthèse est un processus biochimique qui utilise l'énergie lumineuse pour transformer le dioxyde de carbone et l'eau en matière organique. Elle se déroule dans les chloroplastes et libère du dioxygène. »
1. ترجم الفقرة.
2. اذكر ثلاث خطوات اتبعتها.
3. ما المصطلحات المفتاحية؟
4. لماذا يخضع النص العلمي للدقة والوضوح؟`),
      hints: [M(`أعد صياغة الجملة العربية بأسلوب اسمي واضح مع الحفاظ على المعنى.`)],
      solution: M(`1. الترجمة: « التركيب الضوئي عملية كيميائية حيوية تستعمل الطاقة الضوئية لتحويل ثنائي أكسيد الكربون والماء إلى مادة عضوية. وتتم داخل البلاستيدات الخضراء وتحرر ثنائي الأكسجين. »
2. الخطوات: قراءة الفقرة وفهمها، تحديد المصطلحات المفتاحية، إعادة بناء الجملة وفق قواعد العربية.
3. المصطلحات: photosynthèse/التركيب الضوئي، énergie lumineuse/الطاقة الضوئية، matière organique/المادة العضوية، chloroplastes/البلاستيدات الخضراء.
4. لأن النص العلمي ينقل معارف دقيقة، فأي خطأ في المصطلح أو العلاقة يغير المعنى.`),
    },
  },
  {
    slug: "traduction-lesson-2",
    subject: "traduction",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: M(`بنية الجملة العلمية وأدوات الربط`),
      statement: M(`1. حدد أدوات الربط: « because, therefore, however, moreover » وترجمها.
2. حوّل إلى العربية: « If the temperature rises, the resistance increases. »
3. حدد نوع العلاقة: « L'expérience échoue car la température est trop élevée. »
4. أعد كتابة الجملة بالاسم: « On observe une diminution de la pression. »`),
      hints: [M(`أدوات الربط: السبب، النتيجة، الاستدراك، الإضافة.`)],
      solution: M(`1. because = لأن/بسبب؛ therefore = لذلك/إذن؛ however = غير أن/لكن؛ moreover = علاوة على ذلك.
2. « إذا ارتفعت درجة الحرارة، تزداد المقاومة. »
3. علاقة سبب (car).
4. « يُلاحظ انخفاض في الضغط. »`),
    },
    medium: {
      title: M(`ترجمة جمل بالبناء المبني للمجهول`),
      statement: M(`ترجم إلى العربية:
1. Les cellules sont observées au microscope.
2. L'énergie est stockée dans la batterie.
3. The results were analysed by the researchers.
4. ترجم إلى الفرنسية: « تُقاس السرعة بوحدة المتر في الثانية ».`),
      hints: [M(`المبني للمجهول في الفرنسية والإنجليزية يُترجم غالباً ببناء « تُفعل » أو « يتم ».`)],
      solution: M(`1. تُلاحظ الخلايا بالمجهر.
2. تُخزن الطاقة في البطارية.
3. حُلّل الباحثون النتائج (أو: تم تحليل النتائج من طرف الباحثين).
4. « La vitesse est mesurée en mètres par seconde. »`),
    },
    hard: {
      title: M(`ترجمة فقرة: بنية وإعادة صياغة`),
      statement: M(`ترجم الفقرة إلى العربية ثم أعد صياغتها بأسلوب أكثر إيجازاً:
« La loi d'Ohm indique que la tension aux bornes d'un conducteur ohmique est proportionnelle à l'intensité du courant qui le traverse. Cette relation est valable lorsque la température reste constante. »
1. الترجمة.
2. إعادة الصياغة.
3. ما الأدوات التي استعملتها؟
4. ما الفرق بين الترجمة وإعادة الصياغة؟`),
      hints: [M(`قانون أوم: U = RI؛ راع المصطلحات: tension، intensity، conducteur ohmique.`)],
      solution: M(`1. « ينص قانون أوم على أن التوتر بين طرفي موصل أومي يتناسب مع شدة التيار الذي يمر فيه. وتظل هذه العلاقة صحيحة ما دامت درجة الحرارة ثابتة. »
2. إعادة الصياغة: « حسب قانون أوم، يتناسب التوتر في موصل أومي طردياً مع شدة التيار عند ثبات درجة الحرارة. »
3. الأدوات: الجمل الاسمية، « ما دام »، « حسب »، المصطلح العلمي الدقيق.
4. الترجمة تنقل النص الأصلي بأمانة، وإعادة الصياغة تختصر المعنى بأسلوب جديد.`),
    },
  },
  {
    slug: "traduction-lesson-3",
    subject: "traduction",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: M(`خطوات ترجمة النص العلمي`),
      statement: M(`1. اذكر ثلاث خطوات لترجمة نص علمي.
2. ما هي المصطلحات الأساسية في نص عن الدورة الدموية؟
3. ترجم: « Le sang transporte l'oxygène vers les organes. »
4. ترجم: « تتكون الذرة من نواة وإلكترونات. »`),
      hints: [M(`اقرأ النص كاملاً، حدد المصطلحات، ثم أعد القراءة للتحقق.`)],
      solution: M(`1. قراءة النص وفهم فكرته العامة، استخراج المصطلحات وتثبيت مقابلاتها، الترجمة وإعادة القراءة للمراجعة.
2. sang/الدم، oxygène/الأكسجين، vaisseaux/الأوعية، cœur/القلب، circulation/الدورة الدموية.
3. « ينقل الدم الأكسجين إلى الأعضاء. »
4. « L'atome est constitué d'un noyau et d'électrons. »`),
    },
    medium: {
      title: M(`ترجمة نص فيزيائي`),
      statement: M(`ترجم إلى العربية:
« Lorsqu'un corps chaud est mis en contact avec un corps froid, la chaleur passe du premier au second jusqu'à ce que leurs températures deviennent égales. »
1. الترجمة.
2. ما المصطلحات المفتاحية؟
3. حدد أداة الربط الزمني.
4. أعد صياغة الجملة في أسلوب علمي مباشر.`),
      hints: [M(`« jusqu'à ce que » = إلى أن/حتى.`)],
      solution: M(`1. « عندما يوضع جسم ساخن في تماس مع جسم بارد، تنتقل الحرارة من الأول إلى الثاني إلى أن تتساوى درجتا حرارتهما. »
2. corps chaud/جسم ساخن، corps froid/جسم بارد، chaleur/الحرارة، température/درجة الحرارة، contact/تماس.
3. « jusqu'à ce que » / « إلى أن ».
4. « تنتقل الحرارة من الجسم الساخن إلى البارد عند تماسهما حتى تتساوى درجتا الحرارة. »`),
    },
    hard: {
      title: M(`ترجمة نص في علوم الحياة`),
      statement: M(`ترجم إلى العربية:
« L'information génétique est portée par l'ADN, situé dans le noyau des cellules eucaryotes. Elle est transcrite en ARNm, puis traduite en protéines par les ribosomes selon le code génétique. »
1. الترجمة الكاملة.
2. ما المقابل: transcription، traduction، code génétique؟
3. لماذا نترجم « porteuse » بـ« حاملة » وليس حرفياً؟
4. راجع ترجمتك: هل حافظت على الدقة؟`),
      hints: [M(`المعلومة الوراثية = information génétique؛ ARNm = ARN messager.`)],
      solution: M(`1. « تحمل المعلومة الوراثية جزيئة الـADN الموجودة في نواة الخلايا حقيقية النواة. وتُنسخ إلى ARNm، ثم تُترجم إلى بروتينات بواسطة الريبوزومات وفق الشفرة الوراثية. »
2. transcription = الاستنساخ؛ traduction = الترجمة؛ code génétique = الشفرة الوراثية.
3. لأن السياق العلمي يتطلب المقابل الاصطلاحي المتداول في المنهاج المغربي، و«حاملة» أدق وأوضح من ترجمة حرفية.
4. المراجعة تؤكد الدقة العلمية وسلامة العلاقات المنطقية بين الجمل.`),
    },
  },
];

const OLD_ARABE_SLUGS = new Set([
  "lsh-adab-ihya-namudaj",
  "lsh-adab-sual-dhat-taksir",
  "lsh-adab-qissa-masrah-manhaj",
  "lsh-adab-muallafat",
]);

export const EXERCISES_LETTRES: ExerciseItem[] = specs
  .filter((s) => !OLD_ARABE_SLUGS.has(s.slug))
  .flatMap(buildExercises);
