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
];

export const EXERCISES_REGIONAL: ExerciseItem[] = specs.flatMap(buildExercises);
