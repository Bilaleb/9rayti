import type { ExerciseFiliere, ExerciseItem } from "../types";
import { M, buildExercises, type LessonExerciseSpec } from "./exercise-kit";

const B1ALL: ExerciseFiliere[] = ["sm", "sciExp", "se", "sgc", "lettres"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "fr-1bac-boite-a-merveilles",
    subject: "fr",
    level: "1bac",
    filieres: B1ALL,
    easy: {
      title: M("La Boîte à Merveilles : repères essentiels"),
      statement: M("1. Qui a écrit La Boîte à Merveilles ?\n2. Quel est le genre de l'œuvre ?\n3. Qui est le narrateur ?\n4. Citez deux lieux du roman."),
      hints: [M("Pensez à Ahmed Sefrioui, au roman autobiographique et à Sidi Mohammed.")],
      solution: M("1. La Boîte à Merveilles est écrite par Ahmed Sefrioui.\n2. C'est un roman autobiographique publié en 1954.\n3. Le narrateur est Sidi Mohammed, un enfant de six ans.\n4. Deux lieux : Dar Chouafa et le bain maure (ou le derb, l'école coranique)."),
    },
    medium: {
      title: M("Personnages et solitude dans La Boîte à Merveilles"),
      statement: M("Dans La Boîte à Merveilles, Sidi Mohammed vit seul à la maison et joue avec les objets de sa boîte.\n1. Présentez deux personnages de l'entourage de l'enfant.\n2. Expliquez le rôle de la boîte à merveilles.\n3. Relevez un thème de ce passage."),
      hints: [M("La boîte est un refuge imaginaire ; pensez à Lalla Zoubida et Maâlem Abdeslam.")],
      solution: M("1. Lalla Zoubida, la mère protectrice et superstitieuse, et Maâlem Abdeslam, le père tisserand.\n2. La boîte contient des objets hétéroclites qui deviennent les amis de l'enfant : elle symbolise son imaginaire et son refuge contre la solitude.\n3. Thème : la solitude de l'enfance, le merveilleux et la vie quotidienne à Fès."),
    },
    hard: {
      title: M("Sujet de synthèse : La Boîte à Merveilles, roman autobiographique"),
      statement: M("« La Boîte à Merveilles est à la fois un témoignage sur l'enfance et une œuvre poétique ». Discutez cette affirmation en vous appuyant sur l'œuvre.\n1. Le témoignage social et familial.\n2. Le merveilleux et l'imaginaire.\n3. Le style et le point de vue.\n4. Conclusion."),
      hints: [M("Témoignage : Dar Chouafa, croyances, école coranique ; poésie : boîte, contes, oralité.")],
      solution: M("1. Le roman témoigne de la vie quotidienne à Fès : famille, derb, école coranique, croyances populaires et pauvreté.\n2. Le merveilleux naît des objets de la boîte, des contes de Lalla Aïcha et des superstitions : l'enfant transforme le réel par l'imaginaire.\n3. Le point de vue est interne et le style mêle description minutieuse, phrases simples et oralité marocaine.\n4. Conclusion : La Boîte à Merveilles unit le témoignage autobiographique et la création poétique ; c'est pourquoi elle reste une œuvre majeure de la littérature marocaine d'expression française."),
    },
  },
  {
    slug: "fr-1bac-antigone",
    subject: "fr",
    level: "1bac",
    filieres: B1ALL,
    easy: {
      title: M("Antigone : repères essentiels"),
      statement: M("1. Qui est l'auteur d'Antigone ?\n2. Quel est le genre de la pièce ?\n3. Qui est le roi de Thèbes dans la pièce ?\n4. Que veut faire Antigone pour son frère Polynice ?"),
      hints: [M("Jean Anouilh, tragédie moderne, Créon, enterrer Polynice.")],
      solution: M("1. Antigone est écrite par Jean Anouilh.\n2. C'est une tragédie moderne en un acte, réécrite d'après Sophocle.\n3. Le roi de Thèbes est Créon.\n4. Antigone veut enterrer son frère Polynice malgré l'interdit de Créon."),
    },
    medium: {
      title: M("Antigone face à Ismène et à Créon"),
      statement: M("1. Comparez la position d'Antigone et celle d'Ismène.\n2. Quel est le conflit entre Antigone et Créon ?\n3. Relevez un anachronisme de la pièce.\n4. Que montre le Prologue ?"),
      hints: [M("Devoir familial contre raison d'État ; le Prologue annonce le dénouement.")],
      solution: M("1. Antigone choisit le devoir moral et familial jusqu'à la mort ; Ismène, prudente et attachée à la vie, refuse d'abord de l'aider.\n2. Antigone défend les lois non écrites et la piété familiale ; Créon défend l'ordre de l'État et la responsabilité du pouvoir.\n3. Anachronismes : cigarettes, gardes qui jouent aux cartes, langage familier.\n4. Le Prologue présente les personnages et annonce la mort d'Antigone."),
    },
    hard: {
      title: M("Sujet de synthèse : Antigone et la fatalité tragique"),
      statement: M("« Antigone incarne la révolte contre l'autorité, mais la tragédie montre aussi la fatalité ». Discutez.\n1. La révolte d'Antigone.\n2. La raison d'État défendue par Créon.\n3. Le rôle du tragique et de la fatalité.\n4. Conclusion personnelle."),
      hints: [M("Antigone : révolte morale ; Créon : ordre ; tragique : destin annoncé.")],
      solution: M("1. Antigone refuse l'ordre de Créon et enterre Polynice au nom des lois non écrites : elle incarne la révolte morale et le refus du compromis.\n2. Créon n'est pas un tyran simple : il défend la raison d'État et l'ordre de Thèbes.\n3. La pièce est tragique : le Prologue annonce le dénouement, les personnages sont pris dans la fatalité et la mort frappe Antigone, Hémon et Eurydice.\n4. Conclusion : Antigone symbolise la jeunesse qui dit non à l'injustice, tandis que la pièce invite à comprendre la complexité du pouvoir et de la responsabilité."),
    },
  },
  {
    slug: "fr-1bac-dernier-jour",
    subject: "fr",
    level: "1bac",
    filieres: B1ALL,
    easy: {
      title: M("Le Dernier Jour d'un Condamné : repères"),
      statement: M("1. Qui est l'auteur du Dernier Jour d'un Condamné ?\n2. Quel est le genre de l'œuvre ?\n3. Qui est le narrateur ?\n4. Citez deux lieux du récit."),
      hints: [M("Victor Hugo, roman à thèse, condamné anonyme, Bicêtre et la Conciergerie.")],
      solution: M("1. L'auteur est Victor Hugo.\n2. C'est un roman à thèse contre la peine de mort, publié en 1829.\n3. Le narrateur est un condamné anonyme qui écrit son journal.\n4. Deux lieux : Bicêtre et la Conciergerie (ou l'Hôtel de Ville)."),
    },
    medium: {
      title: M("Le parcours carcéral du condamné"),
      statement: M("1. Présentez Bicêtre, la Conciergerie et l'Hôtel de Ville.\n2. Quel épisode pathétique marque la Conciergerie ?\n3. Quel est le registre de la visite de Marie ?\n4. Quelle thèse défend Hugo ?"),
      hints: [M("La visite de sa fille Marie ; registre pathétique ; abolition de la peine de mort.")],
      solution: M("1. Bicêtre : prison où le condamné attend et assiste au ferrement des forçats ; la Conciergerie : il attend son appel et reçoit sa fille ; l'Hôtel de Ville : lecture de sa condamnation.\n2. La visite de sa fille Marie, qui ne le reconnaît plus, est l'épisode pathétique central.\n3. Le registre est pathétique : la scène cherche à émouvoir et à faire pitié.\n4. Hugo défend l'abolition de la peine de mort à travers un réquisitoire contre la justice et la société."),
    },
    hard: {
      title: M("Sujet de synthèse : la vision de la peine de mort dans Le Dernier Jour d'un Condamné"),
      statement: M("« Le Dernier Jour d'un Condamné est un plaidoyer pathétique et tragique contre la peine de mort ». Discutez.\n1. Le genre du roman à thèse.\n2. Les registres pathétique et tragique.\n3. Le point de vue et l'écriture.\n4. Conclusion."),
      hints: [M("Roman à thèse, journal intime, focalisation interne, pitié et révolte.")],
      solution: M("1. Hugo écrit un roman à thèse : le journal d'un condamné anonyme sert de réquisitoire contre la peine de mort.\n2. Le registre pathétique naît de la souffrance de l'homme et de la visite de Marie ; le registre tragique de l'angoisse et de la fatalité de la mort annoncée.\n3. Le journal intime impose la focalisation interne : le lecteur vit la condamnation de l'intérieur. Le style utilise lyrisme, antithèses et images fortes.\n4. Conclusion : en donnant la parole au condamné, Hugo transforme le fait divers en procès universel de la peine de mort."),
    },
  },
  {
    slug: "fr-1bac-langue",
    subject: "fr",
    level: "1bac",
    filieres: B1ALL,
    easy: {
      title: M("Figures de style et discours rapporté"),
      statement: M("1. Définissez la métaphore et la comparaison.\n2. Identifiez la figure : « Il est fort comme un lion ».\n3. Transformez au discours indirect : Il dit : « Je viendrai demain ».\n4. Qu'est-ce que la focalisation interne ?"),
      hints: [M("La comparaison garde l'outil « comme » ; le discours indirect utilise « que ».")],
      solution: M("1. La comparaison rapproche deux réalités avec un outil (comme, tel) ; la métaphore supprime l'outil et identifie les deux réalités.\n2. « Il est fort comme un lion » est une comparaison.\n3. Il dit qu'il viendrait le lendemain.\n4. La focalisation interne adopte le point de vue d'un personnage."),
    },
    medium: {
      title: M("Analyser les figures et les registres d'un texte"),
      statement: M("Texte : « La nuit tomba comme un voile noir. Le vent hurla sa colère. »\n1. Relevez une comparaison et une personnification.\n2. Quel registre crée ce texte ?\n3. Réécrivez le passage au discours indirect libre.\n4. Indiquez la focalisation si le narrateur voit tout."),
      hints: [M("« comme un voile noir » : comparaison ; « le vent hurla » : personnification.")],
      solution: M("1. Comparaison : « la nuit tomba comme un voile noir » ; personnification : « le vent hurla sa colère ».\n2. Registre dramatique et pathétique (ambiance sombre et inquiétante).\n3. Discours indirect libre : « La nuit tombait comme un voile noir. Le vent hurlait sa colère. »\n4. Si le narrateur voit tout, la focalisation est omnisciente (focalisation zéro)."),
    },
    hard: {
      title: M("Sujet de synthèse : la langue au service du texte littéraire"),
      statement: M("« Les figures de style, le discours rapporté et la focalisation éclairent le sens d'un texte ». Discutez avec des exemples.\n1. Le rôle des figures de style.\n2. Le discours direct, indirect et indirect libre.\n3. La focalisation et les registres.\n4. Conclusion."),
      hints: [M("Travaillez les exemples : métaphore, dialogue au discours direct, focalisation interne.")],
      solution: M("1. Les figures de style créent des images et renforcent l'expression : la métaphore suggère, la comparaison rapproche, l'hyperbole exagère, l'antithèse oppose.\n2. Le discours direct reproduit les paroles avec guillemets ; le discours indirect les intègre par « que » en modifiant les temps ; le discours indirect libre mêle paroles et récit sans guillemets.\n3. La focalisation interne limite le récit à un personnage, la focalisation externe observe de l'extérieur, le narrateur omniscient sait tout. Les registres (tragique, comique, pathétique, lyrique) donnent la tonalité.\n4. Conclusion : maîtriser ces procédés permet de lire et d'analyser un texte avec précision."),
    },
  },
];

export const EXERCISES_1BAC_FR_SPLIT: ExerciseItem[] = specs.flatMap(buildExercises);
