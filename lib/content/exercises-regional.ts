import type { ExerciseFiliere, ExerciseItem } from "../types";
import { M, buildExercises, type LessonExerciseSpec } from "./exercise-kit";

const B1ALL: ExerciseFiliere[] = ["sm", "sciExp", "se", "sgc", "lettres"];
const B1NO_LETTRES: ExerciseFiliere[] = ["sm", "sciExp", "se", "sgc"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "fr-argumentatif-1bac",
    subject: "fr",
    level: "1bac",
    filieres: B1ALL,
    easy: {
      title: M("Les composantes du texte argumentatif"),
      statement: M("1. Définissez thèse, argument et exemple.\n2. Relevez la thèse : « Les réseaux sociaux sont dangereux pour les jeunes car ils réduisent leur concentration. »\n3. Citez trois connecteurs logiques.\n4. Quel est le rôle de l'exemple ?"),
      hints: [M("La thèse est l'opinion défendue ; l'argument la justifie ; l'exemple l'illustre.")],
      solution: M("1. Thèse : opinion défendue. Argument : raison qui la justifie. Exemple : cas concret qui l'illustre.\n2. Thèse : les réseaux sociaux sont dangereux pour les jeunes.\n3. D'abord, en effet, cependant, par conséquent, enfin.\n4. L'exemple rend l'argument concret et convaincant."),
    },
    medium: {
      title: M("Développer un paragraphe argumentatif"),
      statement: M("Sujet : « La lecture est utile à tout âge. »\n1. Formulez une thèse.\n2. Donnez deux arguments.\n3. Illustrez par un exemple.\n4. Utilisez deux connecteurs logiques."),
      hints: [M("Structure : thèse, argument, exemple, connecteur de conclusion.")],
      solution: M("1. Thèse : la lecture est utile à tout âge car elle forme l'esprit.\n2. Arguments : elle enrichit le vocabulaire et développe la concentration ; elle ouvre sur d'autres cultures.\n3. Exemple : un adulte qui lit régulièrement maîtrise mieux l'écrit dans son travail.\n4. Paragraphe : « D'abord, la lecture enrichit le vocabulaire et la concentration. Ensuite, elle ouvre sur d'autres cultures. Par exemple, un adulte qui lit régulièrement rédige mieux ses rapports. Enfin, elle reste un plaisir accessible à tout âge. »"),
    },
    hard: {
      title: M("Plan dialectique : les réseaux sociaux"),
      statement: M("Sujet : « Les réseaux sociaux sont-ils indispensables aux jeunes ? »\n1. Rédigez l'introduction (amorce, problématique, annonce).\n2. Donnez deux arguments pour.\n3. Donnez deux arguments contre.\n4. Rédigez la conclusion."),
      hints: [M("Plan : thèse (utilité), antithèse (risques), synthèse (usage raisonné).")],
      solution: M("1. Introduction : « Aujourd'hui, les réseaux sociaux font partie du quotidien des jeunes. Faut-il les considérer comme indispensables ? Nous verrons leurs apports, puis leurs dangers, avant de proposer un usage raisonné. »\n2. Pour : accès rapide à l'information et aux cours ; communication et création de liens.\n3. Contre : dépendance et perte de concentration ; désinformation et cyberharcèlement.\n4. Conclusion : « Les réseaux sociaux ne sont pas indispensables en soi : ce sont des outils. Tout dépend de l'usage qu'on en fait ; il faut donc éduquer les jeunes à un usage responsable et limité. »"),
    },
  },
  {
    slug: "fr-1bac-oeuvres",
    subject: "fr",
    level: "1bac",
    filieres: B1ALL,
    easy: {
      title: M("Les œuvres au programme : repères"),
      statement: M("1. Associez chaque œuvre à son auteur : La Boîte à Merveilles, Antigone, Le Dernier Jour d'un condamné.\n2. Donnez le genre de chaque œuvre.\n3. Citez deux personnages de La Boîte à Merveilles.\n4. Citez deux personnages d'Antigone."),
      hints: [M("Ahmed Sefrioui, Jean Anouilh, Victor Hugo ; roman autobiographique, tragédie, roman à thèse.")],
      solution: M("1. La Boîte à Merveilles : Ahmed Sefrioui ; Antigone : Jean Anouilh ; Le Dernier Jour d'un condamné : Victor Hugo.\n2. Roman autobiographique ; tragédie modernisée ; roman à thèse contre la peine de mort.\n3. Sidi Mohammed (enfant), Lalla Zoubida, Maalam Abdeslem, Rahma.\n4. Antigone, Créon, Ismène, Hémon, le Chœur."),
    },
    medium: {
      title: M("Étude d'un extrait de La Boîte à Merveilles"),
      statement: M("Extrait : Sidi Mohammed âgé de six ans, seul à la maison, joue avec des objets qu'il garde dans une boîte.\n1. Situer le narrateur et le point de vue.\n2. Quel est le thème de ce passage ?\n3. Relevez un trait du style (description, oralité).\n4. Que révèle la boîte sur le personnage ?"),
      hints: [M("Narrateur adulte qui se souvient de son enfance ; focalisation interne.")],
      solution: M("1. Le narrateur est un adulte qui raconte son enfance avec recul ; point de vue interne (focalisation interne) car on voit par les yeux de l'enfant.\n2. Thème : la solitude de l'enfant, l'imaginaire et le quotidien de Fès.\n3. Style : description minutieuse, phrases simples, usage de l'oralité et du dialecte marocain.\n4. La boîte est un refuge où l'enfant dépose ses trésors : elle symbolise son imaginaire et sa solitude."),
    },
    hard: {
      title: M("Sujet de synthèse sur Antigone"),
      statement: M("Sujet : « Antigone incarne la révolte contre l'autorité de l'État. » Discutez.\n1. Thèse : Antigone résiste.\n2. Antithèse : Créon défend la raison d'État.\n3. Rôle de la tragédie.\n4. Conclusion personnelle."),
      hints: [M("Antigone : devoir moral et familial ; Créon : ordre public et politique.")],
      solution: M("1. Antigone refuse l'ordre de Créon et enterre son frère Polynice au nom des lois non écrites et de la piété familiale : elle incarne la révolte morale.\n2. Créon n'est pas un tyran simple : il représenté l'autorité et la raison d'État face au désordre de Thèbes.\n3. La tragédie montre l'affrontement de deux légitimités, sans vainqueur : Antigone meurt, Hémon et Eurydice aussi.\n4. Conclusion : Antigone symbolise la jeunesse qui dit non à l'injustice, mais la pièce invite aussi à comprendre la complexité du pouvoir et de la responsabilité."),
    },
  },
  {
    slug: "ar-1bac-regional",
    subject: "ar",
    level: "1bac",
    filieres: B1NO_LETTRES,
    easy: {
      title: M("مهارات تحليل النص الأدبي (الأولى باك)"),
      statement: M("1. اذكر ثلاث خطوات لتحليل نص شعري.\n2. ما الفرق بين الصورة التشبيهية والمجاز؟\n3. عرف الحقل الدلالي.\n4. ما الفرق بين المحاكاة والمعارضة؟"),
      hints: [M("التأطير، الشكل، المضمون؛ الحقل الدلالي لفظ يعود إلى موضوع.")],
      solution: M("1. الخطوات: تأطير النص (الشاعر، الديوان، المناسبة)، تحليل الشكل (البحر، القافية، الإيقاع)، تحليل المضمون (الموضوع، الأفكار، الصور).\n2. التشبيه يربط بين طرفين بأداة، والمجاز يستعمل اللفظ في غير معناه الأصلي لعلاقة.\n3. الحقل الدلالي مجموعة ألفاظ تشترك في دلالة واحدة (الماء: نهر، سيل، مطر).\n4. المحاكاة قول الشاعر في معنى سبق، والمعارضة مجاراة قصيدة قديمة في وزنها وقافيتها وموضوعها."),
    },
    medium: {
      title: M("تحليل مقطع شعري من المحاكاة والمعارضة"),
      statement: M("مقطع: « قف بالديار التي لم يعفها القدم / بلى وغيرها الأرواح والديم ».\n1. حدد الغرض الشعري.\n2. اشرح المفردة: الديم.\n3. استخرج خاصية من خصائص إحياء النموذج.\n4. ما دلالة الوقوف على الأطلال؟"),
      hints: [M("الغرض: الوقوف على الأطلال؛ الديم: الأمطار.")],
      solution: M("1. الغرض: الوقوف على الأطلال والبكاء على الديار.\n2. الديم: الأمطار، ومفردها ديمة.\n3. الخاصية: المعجم التراثي التقليدي (الديار، القدم، الأطلال) والمحافظة على القافية.\n4. الوقوف على الأطلال استهلال تقليدي يربط الحاضر بالماضي ويُدخل القارئ في الجو العاطفي."),
    },
    hard: {
      title: M("منهجية تحليل نص نثري"),
      statement: M("أنجز منهجية تحليل نص نثري.\n1. خطوات المقدمة.\n2. محاور العرض.\n3. عناصر الخاتمة.\n4. كيف نحدد نوع النص؟"),
      hints: [M("النص النثري: قصة، مقالة، رسالة، مسرحية؛ ندرس الحدث/الفكرة والأسلوب.")],
      solution: M("1. المقدمة: نوع النص، الكاتب، مصدره، الفكرة العامة، فرضية القراءة.\n2. العرض: فهم المضمون (الأفكار/الحدث)، دراسة الشخصيات إن كان قصة، الأسلوب والصور والأساليب، ومظاهر الانسجام.\n3. الخاتمة: تركيب الأفكار والتحقق من الفرضية والحكم على القيمة الفنية.\n4. نحدد نوع النص من شكله ومضمونه: الحوار يقود إلى المسرحية، والسرد إلى القصة، والفكرة والاستدلال إلى المقالة."),
    },
  },
];

export const EXERCISES_REGIONAL: ExerciseItem[] = specs.flatMap(buildExercises);
