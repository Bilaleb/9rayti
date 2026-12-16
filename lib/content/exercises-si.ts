import type { ExerciseFiliere, ExerciseItem } from "../types";
import { M, buildExercises, type LessonExerciseSpec } from "./exercise-kit";

const SM2: ExerciseFiliere[] = ["smA", "smB"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "si-analyse-fonctionnelle",
    subject: "si",
    level: "2bac",
    filieres: SM2,
    easy: {
      title: M("Analyse fonctionnelle d'un objet technique"),
      statement: M(
String.raw`On étudie une bouilloire électrique familiale.
1. Définir la fonction principale (FP) et les fonctions contraintes (FC).
2. Formuler la fonction principale de la bouilloire et la fonction « bête à cornes » (à qui rend-elle service, sur quoi agit-elle, dans quel but ?).
3. Proposer trois fonctions contraintes liées à la sécurité, à l'ergonomie et à l'environnement.
4. Donner un critère d'évaluation et un niveau attendu pour la fonction « chauffer rapidement l'eau ».`
      ),
      hints: [
        M("La FP exprime leservice rendu ; les FC sont imposées par le milieu extérieur et le cahier des charges."),
      ],
      solution: M(
String.raw`1. La fonction principale décrit le service rendu par le produit à l'utilisateur. Les fonctions contraintes sont des fonctions imposées par l'environnement, la sécurité, les normes ou l'utilisateur.
2. FP : « Chauffer une quantité d'eau pour préparer des boissons chaudes ». Bête à cornes : à l'utilisateur (ménage), sur l'eau, dans le but de l'amener à ébullition.
3. FC possibles : ne pas présenter de risque d'électrocution (sécurité) ; être facile à saisir et à verser (ergonomie) ; être recyclable et limiter les pertes thermiques (environnement).
4. Critère : temps de chauffage d'un litre d'eau ; niveau attendu : inférieur à 3 minutes pour 1 L à 20 °C.`
      ),
    },
    medium: {
      title: M("Cahier des charges d'une trottinette électrique"),
      statement: M(
String.raw`Un fabricant veut concevoir une trottinette électrique pour étudiants. Les données du cahier des charges sont : autonomie minimale $30$ km, vitesse maximale $25$ km/h, masse maximale $15$ kg, prix cible inférieur à $4\\,000$ DH.
1. Identifier la fonction principale et au moins trois fonctions contraintes.
2. Associer à chaque exigence un critère, un niveau et une flexibilité (imposé, négociable).
3. Proposer un classement des critères par importance.
4. Expliquer le rôle du cahier des charges dans la conception.`
      ),
      hints: [
        M("Un critère est une grandeur mesurable ; le niveau est la valeur visée ; la flexibilité indique si la valeur est imposée ou adaptable."),
      ],
      solution: M(
String.raw`1. FP : « Permettre à un étudiant de se déplacer en ville ». FC : autonomie, vitesse, masse, prix, sécurité (freinage, éclairage).
2. Autonomie : critère $\\ge 30$ km, imposé ; vitesse : critère $\\le 25$ km/h, imposé (réglementation) ; masse : critère $\\le 15$ kg, négociable ; prix : critère $< 4\\,000$ DH, négociable.
3. Classement : sécurité (imposé) > autonomie > prix > masse > esthétique.
4. Le cahier des charges formalise le besoin, guide la conception et sert de référence pour évaluer et valider les solutions proposées.`
      ),
    },
    hard: {
      title: M("Validation d'une solution : critères, notations et choix"),
      statement: M(
String.raw`Pour un robot aspirateur, on compare deux solutions techniques de capteur d'obstacle : A (capteur ultrason) et B (capteur infrarouge). Critères et notes sur 5 : précision (A=4, B=3), coût (A=2, B=5), consommation (A=3, B=4), robustesse (A=4, B=3). Les poids relatifs sont : précision 0,4 ; coût 0,3 ; consommation 0,1 ; robustesse 0,2.
1. Expliquer la démarche d'analyse fonctionnelle et son intérêt pour comparer les solutions.
2. Calculer le score pondéré de chaque solution.
3. Quelle solution retenir ? Justifier.
4. Proposer une amélioration du critère « coût » pour le capteur choisi.`
      ),
      hints: [
        M("Score $= \\sum (\\text{note} \\times \\text{poids})$."),
      ],
      solution: M(
String.raw`1. L'analyse fonctionnelle décompose le besoin en fonctions, associe à chaque fonction des critères mesurables et permet d'évaluer objectivement plusieurs solutions techniques.
2. Score A $= 4(0{,}4) + 2(0{,}3) + 3(0{,}1) + 4(0{,}2) = 1{,}6 + 0{,}6 + 0{,}3 + 0{,}8 = 3{,}3$. Score B $= 3(0{,}4) + 5(0{,}3) + 4(0{,}1) + 3(0{,}2) = 1{,}2 + 1{,}5 + 0{,}4 + 0{,}6 = 3{,}7$.
3. La solution B obtient le meilleur score ($3{,}7 > 3{,}3$) grâce à son coût et sa consommation plus faibles : on la retient, même si sa précision est légèrement inférieure.
4. Amélioration : négocier un capteur infrarouge de meilleure qualité ou prévoir un filtre/calibrage pour améliorer la précision sans dépasser le coût cible ; on peut aussi ajuster le poids de la précision selon l'usage.`
      ),
    },
  },
  {
    slug: "si-chaine-energie",
    subject: "si",
    level: "2bac",
    filieres: SM2,
    easy: {
      title: M("Chaîne d'énergie d'un vélo électrique"),
      statement: M(
String.raw`Un vélo électrique possède une batterie de $48$ V et $10$ Ah, un moteur de puissance électrique absorbée $250$ W et un rendement global de $80\\%$. Il roule à $20$ km/h.
1. Citer les éléments de la chaîne d'énergie (alimenter, distribuer, convertir, transmettre, agir).
2. Calculer l'énergie stockée dans la batterie (en Wh).
3. Calculer la puissance utile restituée à la roue.
4. Calculer l'autonomie du vélo (en heures puis en kilomètres).`
      ),
      hints: [
        M("$E = U \\times Q$ ; $P_u = \\eta \\times P_a$ ; durée $= E/P_a$."),
      ],
      solution: M(
String.raw`1. Alimenter : batterie ; distribuer : contacteur/onduleur ; convertir : moteur électrique ; transmettre : réducteur et chaîne ; agir : roue.
2. $E = 48 \\times 10 = 480$ Wh.
3. $P_u = 0{,}80 \\times 250 = 200$ W.
4. Durée $= 480/250 = 1{,}92$ h ; distance $= 20 \\times 1{,}92 = 38{,}4$ km. (Si on tient compte du rendement, la puissance utile à la roue est 200 W, mais l'énergie consommée reste celle de la batterie.)`
      ),
    },
    medium: {
      title: M("Réducteur : vitesse, couple et rendement"),
      statement: M(
String.raw`Un moteur tourne à $1\\,500$ tr/min et fournit un couple utile de $10$ N·m. Un réducteur de rapport de réduction $r = 1/5$ et de rendement $\\eta = 0{,}90$ entraîne une charge.
1. Calculer la vitesse de rotation en sortie du réducteur.
2. Calculer la puissance mécanique fournie par le moteur.
3. Calculer la puissance disponible en sortie et le couple de sortie.
4. Expliquer l'intérêt d'un réducteur dans une chaîne d'énergie.`
      ),
      hints: [
        M("$P = C \\times \\omega$ avec $\\omega = 2\\pi N/60$ ; $C_s = P_s/\\omega_s$."),
      ],
      solution: M(
String.raw`1. $N_s = N_e \\times r = 1\\,500/5 = 300$ tr/min.
2. $\\omega_e = \\dfrac{2\\pi \\times 1\\,500}{60} = 50\\pi \\approx 157$ rad/s ; $P_e = C_e \\omega_e = 10 \\times 157 = 1\\,571$ W.
3. $P_s = \\eta P_e = 0{,}90 \\times 1\\,571 \\approx 1\\,414$ W. $\\omega_s = 10\\pi \\approx 31{,}4$ rad/s ; $C_s = P_s/\\omega_s = 1\\,414/31{,}4 \\approx 45$ N·m.
4. Le réducteur réduit la vitesse et augmente le couple dans le même rapport (ici environ $\\times 4{,}5$ en tenant compte du rendement) : il adapte le moteur rapide et peu coupleux à une charge lente qui demande un couple élevé.`
      ),
    },
    hard: {
      title: M("Bilan énergétique d'un véhicule électrique"),
      statement: M(
String.raw`Un véhicule électrique dispose d'une batterie de $60$ kWh. Le rendement du moteur est de $90\\%$, celui de la transmission de $95\\%$. La traction demande $15$ kWh par $100$ km et les auxiliaires consomment une puissance de $1$ kW. Le véhicule roule à $100$ km/h.
1. Calculer le rendement global de la chaîne de traction.
2. Calculer l'énergie prélevée à la batterie par $100$ km pour la traction.
3. Calculer l'énergie consommée par les auxiliaires sur $100$ km et l'énergie totale par $100$ km.
4. En déduire l'autonomie du véhicule.`
      ),
      hints: [
        M("$\\eta_{global} = \\eta_{moteur} \\times \\eta_{transmission}$."),
      ],
      solution: M(
String.raw`1. $\\eta_{global} = 0{,}90 \\times 0{,}95 = 0{,}855 = 85{,}5\\%$.
2. Énergie batterie pour la traction $= \\dfrac{15}{0{,}855} \\approx 17{,}54$ kWh par $100$ km.
3. À $100$ km/h, $100$ km durent $1$ h : les auxiliaires consomment $1$ kWh. Énergie totale $\\approx 17{,}54 + 1 = 18{,}54$ kWh par $100$ km.
4. Autonomie $= \\dfrac{60}{18{,}54} \\times 100 \\approx 324$ km.`
      ),
    },
  },
  {
    slug: "si-chaine-information",
    subject: "si",
    level: "2bac",
    filieres: SM2,
    easy: {
      title: M("Chaîne d'information d'un système automatisé"),
      statement: M(
String.raw`Un système d'arrosage automatique comporte : un capteur d'humidité du sol, un conditionneur de signal, un microcontrôleur, un module de communication, une électrovanne et une pompe.
1. Citer les cinq maillons de la chaîne d'information et donner leur rôle.
2. Classer les éléments ci-dessus en chaîne d'information et chaîne d'énergie.
3. Donner deux exemples de capteurs et la grandeur mesurée.
4. Expliquer le rôle du microcontrôleur.`
      ),
      hints: [
        M("Chaîne d'information : acquérir, traiter, communiquer ; chaîne d'énergie : alimenter, distribuer, convertir, transmettre, agir."),
      ],
      solution: M(
String.raw`1. Acquérir (capteur), traiter (unité de traitement), communiquer (émetteur/récepteur), et, côté interface, commander (préactionneur). Les cinq maillons usuels : capteur, conditionneur, unité de traitement, actionneur, interface de communication.
2. Chaîne d'information : capteur d'humidité, conditionneur, microcontrôleur, module de communication. Chaîne d'énergie : alimentation, relais/électrovanne, pompe.
3. Capteur de température (température en °C) ; capteur de présence infrarouge (présence/détection) ; capteur d'humidité (teneur en eau du sol).
4. Le microcontrôleur acquiert les mesures numérisées, les compare à une consigne, exécute le programme de commande et pilote les actionneurs.`
      ),
    },
    medium: {
      title: M("Capteur analogique et conversion numérique"),
      statement: M(
String.raw`Un capteur de température délivre une tension linéaire de $0$ V à $5$ V pour une température de $0$ °C à $100$ °C. Il est relié à un convertisseur analogique-numérique (CAN) de $10$ bits.
1. Calculer le nombre de niveaux de quantification du CAN et la résolution en tension.
2. Calculer la résolution en température.
3. Pour une tension mesurée de $2{,}5$ V, calculer la valeur numérique et la température correspondante.
4. Expliquer l'effet d'un CAN de $12$ bits sur la précision.`
      ),
      hints: [
        M("$2^{10} = 1\\,024$ niveaux ; résolution $= \\Delta U / 2^n$."),
      ],
      solution: M(
String.raw`1. $2^{10} = 1\\,024$ niveaux. Résolution en tension $= \\dfrac{5}{1\\,024} \\approx 4{,}88$ mV.
2. Résolution en température $= \\dfrac{100}{1\\,024} \\approx 0{,}098$ °C.
3. $N = \\dfrac{2{,}5}{5} \\times 1\\,024 = 512$. Température $= \\dfrac{2{,}5}{5} \\times 100 = 50$ °C.
4. Un CAN de $12$ bits donne $2^{12} = 4\\,096$ niveaux : la résolution passe à $5/4\\,096 \\approx 1{,}22$ mV, soit environ $0{,}024$ °C : la mesure est quatre fois plus précise.`
      ),
    },
    hard: {
      title: M("Boucle de régulation et algorithme de commande"),
      statement: M(
String.raw`Un système d'irrigation doit maintenir l'humidité du sol entre $30\\%$ et $60\\%$. Le capteur mesure $H$. La pompe doit fonctionner si $H < 30\\%$ et s'arrêter si $H \\ge 60\\%$ (commande à hysteresis).
1. Représenter la boucle de régulation (consigne, comparateur, correcteur, actionneur, capteur).
2. Calculer l'écart si la consigne est $45\\%$ et la mesure $38\\%$.
3. Écrire l'algorithme (pseudo-code) de commande de la pompe.
4. Expliquer pourquoi l'hysteresis évite les oscillations fréquentes de la pompe.`
      ),
      hints: [
        M("Écart $=$ consigne $-$ mesure."),
      ],
      solution: M(
String.raw`1. Chaîne : consigne $45\\%$ → comparateur (écart) → correcteur → actionneur (relais/pompe) → sol → capteur d'humidité → retour au comparateur.
2. Écart $= 45 - 38 = +7\\%$ : la mesure est inférieure à la consigne, le correcteur commande l'ouverture de la pompe.
3. Algorithme :\n\nRépéter :\n  lire H\n  si H < 30 alors pompe = MARCHE\n  sinon si H >= 60 alors pompe = ARRET\n  sinon conserver l'état de la pompe\nFin\n4. Sans hysteresis, autour de $45\\%$ la pompe s'allumerait et s'éteindrait à chaque petite variation. Avec deux seuils (30% et 60%), la pompe reste allumée jusqu'à 60% et éteinte jusqu'à 30%, ce qui réduit l'usure et la consommation.`
      ),
    },
  },
];

export const EXERCISES_SI: ExerciseItem[] = specs.flatMap(buildExercises);
