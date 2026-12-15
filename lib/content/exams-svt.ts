import type { ExamArabic, MockExam } from "../types";

/**
 * Épreuves nationales de SVT (filière Sciences Physiques, session normale).
 * Sujets officiels 2022 et 2023 (le sujet 2024 est dans exams.ts).
 */
export const SVT_NATIONAL_EXAMS: MockExam[] = [
  {
    id: "svt-national-2022",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "SVT · Examen national 2022 (session normale)",
      ar: "علوم الحياة والأرض · الامتحان الوطني 2022 (الدورة العادية)",
      dar: "SVT · National 2022",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Partie I : Restitution des connaissances (5 points).**

**I.** 1. Définir : chaîne respiratoire – rendement énergétique. (1 pt)
2. Citer deux voies métaboliques de régénération d'ATP dans la cellule musculaire et donner l'équation globale de chacune. (1 pt)

**II.** Pour chaque donnée (1 à 4), donner la lettre de la proposition correcte. (2 pts)
1. Dans la mitochondrie : a. la sphère pédonculée transporte H⁺ vers l'espace intermembranaire ; b. la sphère pédonculée est responsable de la phosphorylation de l'ADP ; c. la membrane externe contient des protéines qui transportent les électrons vers le dioxygène ; d. la membrane externe contient des enzymes d'oxydoréduction.
2. La réduction de NAD⁺ en NADH,H⁺ se fait au cours : a. de la glycolyse et du cycle de Krebs ; b. de la glycolyse et de la chaîne respiratoire ; c. du cycle de Krebs et de la chaîne respiratoire ; d. de la chaîne respiratoire et de la phosphorylation de l'ADP.
3. L'ultrastructure du sarcomère montre que : a. la bande sombre est limitée par deux stries Z ; b. la bande sombre est limitée par deux bandes H ; c. le sarcomère est limité par deux stries Z ; d. le sarcomère est limité par deux bandes H.
4. Les filaments fins de la myofibrille sont formés : a. d'actine, de myosine et de troponine ; b. d'actine, de myosine et de tropomyosine ; c. d'actine, de troponine et de tropomyosine ; d. de myosine, de troponine et de tropomyrosine.

**III.** Associer chaque élément de l'ensemble 1 à une action de l'ensemble 2. (1 pt)
Ensemble 1 :
1. Dioxygène
2. Ca²⁺
3. NADH,H⁺
4. ATP.

Ensemble 2 :
a. se fixe sur la troponine
b. se fixe sur la tête de myosine
c. accepteur final des électrons
d. hydrolyse l'ATP
e. transporteur d'hydrogène.`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

I.1. **Chaîne respiratoire** : ensemble des oxydoréductions successives des transporteurs d'électrons de la membrane interne mitochondriale, du NADH,H⁺ au dioxygène. **Rendement énergétique** : rapport entre l'énergie récupérée sous forme d'ATP et l'énergie libérée par l'oxydation du substrat (en %).
I.2. **Voie anaérobie alactique** : ADP + PCr → ATP + Cr. **Voie anaérobie lactique** : C₆H₁₂O₆ + 2ADP + 2Pi → 2 CH₃–CHOH–COOH + 2 ATP. **Voie aérobie (respiration)** : C₆H₁₂O₆ + 6O₂ + 38ADP + 38Pi → 6CO₂ + 6H₂O + 38ATP.
II. 1-b ; 2-a ; 3-c ; 4-c.
III. 1-c ; 2-a ; 3-e ; 4-b.`,
      },
      {
        prompt: String.raw`**Exercice 1 (5 points). Expression et transmission de l'information génétique.**

**I. Anémie de Blackfan-Diamont.** Maladie héréditaire rare : manque de globules rouges et d'hémoglobine, faiblesse musculaire, troubles cardiaques et respiratoires.
**Document 1** : (a) quantité des grandes et des petites sous-unités des ribosomes chez un individu sain (46 UA pour les deux) et chez un individu malade (grandes 46 UA, petites 23 UA). (b) chez l'individu sain, les deux sous-unités s'associent sur l'ARNm de l'hémoglobine et la quantité d'hémoglobine est normale ; chez le malade, l'ARNm reste fixé sur la grande sous-unité et l'hémoglobine est en faible quantité.
1. Comparer la quantité des petites et des grandes sous-unités chez l'individu sain puis chez le malade. Expliquer, à partir de la figure (b), le manque d'hémoglobine chez le malade. (1 pt)

**Document 2** (fragment du brin non transcrit, sens de lecture →) :
Allèle normal : CAG CAG GAG TTC GTC AGA GCC CTA AGA AGA
Allèle anormal : CAG CAG GAG TTC TTC AGA GCC CGA AGA AGA
**Document 3** : code génétique — CAG Gln ; GAG Glu ; UUC Phe ; GUC Val ; AGA Arg ; GCC Ala ; CUA Leu ; CGA Arg.
2. Donner les séquences d'ARNm et d'acides aminés des deux allèles, puis montrer la relation gène – protéine – caractère. (1,5 pt)

**II. Drosophile.** Trois lignées : A et B (ailes longues vg⁺, corps clair b⁺) et C (ailes vestigiales vg, corps noir b).
**Croisement 1** : A × C → toutes les drosophiles ont des ailes longues et un corps clair.
**Document 4** : les deux gènes sont portés par le chromosome 2, à 48 cM et 67 cM.
3. En exploitant le croisement 1 et le document 4, déterminer le mode de transmission des deux caractères. (0,5 pt)
**Croisement 2** : B × C → phénotypes parentaux (ailes longues/corps clair ; ailes vestigiales/corps noir) et phénotypes recombinés (ailes longues/corps noir ; ailes vestigiales/corps clair).
4. Donner les génotypes des lignées A, B et C et justifier. (1 pt)
5. Donner l'interprétation chromosomique du croisement 2 (échiquier) avec les pourcentages des gamètes et des phénotypes. (1 pt)`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

I.1. Chez l'individu sain, les petites et les grandes sous-unités sont en quantités **égales (46 UA)**. Chez le malade, les grandes sous-unités sont normales (46 UA) mais les petites ne représentent que **la moitié (23 UA)**. Le ribosome complet ne peut pas se former : l'ARNm de l'hémoglobine n'est pas traduit, d'où la **faible quantité d'hémoglobine** et l'anémie.
I.2. Brin non transcrit → ARNm (T → U).
Normal : CAG CAG GAG UUC GUC AGA GCC CUA AGA AGA → **Gln–Gln–Glu–Phe–Val–Arg–Ala–Leu–Arg–Arg**.
Anormal : CAG CAG GAG UUC UUC AGA GCC CGA AGA AGA → **Gln–Gln–Glu–Phe–Phe–Arg–Ala–Arg–Arg–Arg**.
Deux substitutions (GTC→TTC et CTA→CGA) remplacent Val par Phe et Leu par Arg : la protéine RPS19 est anormale, les petites sous-unités ribosomiques ne se forment pas, la traduction de l'hémoglobine diminue : c'est la relation **gène → protéine → caractère**.
II.3. Le croisement 1 donne une F1 uniforme : les allèles **vg⁺ et b⁺ sont dominants**. Les deux gènes sont sur le **même chromosome** (chromosome 2) : ils sont **liés** et transmis ensemble, avec crossing-over (distance 67 − 48 = 19 cM).
II.4. **A** : vg⁺ b⁺ // vg⁺ b⁺ (race pure dominante) ; **C** : vg b // vg b (race pure récessive) ; **B** : vg⁺ b⁺ // vg b — hétérozygote, ce qui explique l'apparition de recombinés dans le croisement 2.
II.5. Distance 19 cM ⇒ 19 % de recombinés, soit 9,5 % de chaque type. Gamètes de B : vg⁺ b⁺ 40,5 % ; vg b 40,5 % ; vg⁺ b 9,5 % ; vg b⁺ 9,5 %. Gamètes de C : vg b 100 %.
Résultats : ailes longues/corps clair **40,5 %** ; ailes vestigiales/corps noir **40,5 %** ; ailes longues/corps noir **9,5 %** ; ailes vestigiales/corps clair **9,5 %**.`,
      },
      {
        prompt: String.raw`**Exercice 2 (5 points). Riziculture et méthane.**

**Document 1** : (a) la quantité atmosphérique de CH₄ reste stable à 650 UA de 1600 à 1800, puis passe à 1600 UA en 2000. (b) sources mondiales de CH₄ en 1986 : rizières 31 %, élevage 32 %, sources industrielles 18 %, marécages 13 %, autres 6 %. (c) contribution au réchauffement : CO₂ 49 %, méthane 18 %, CFC 14 %, autres gaz 19 %.
**Donnée 2** : (a) dans le sol submergé d'une rizière, les bactéries anaérobies méthanogènes (Methanothrix sp) produisent du CH₄. (b) superficie des rizières : 200 000 ha en 1950, 2 000 000 ha en 1986 ; production de riz : 300 000 t/an puis 8 000 000 t/an. Un hectare de rizière libère en moyenne 0,6 t de méthane par an.
1. Décrire la variation de la quantité de méthane dans l'atmosphère. (0,5 pt)
2. Montrer la relation entre la riziculture et le réchauffement climatique. (1,25 pt)
3. Expliquer la formation du méthane dans les rizières. (0,5 pt)
4. Calculer la quantité de méthane libérée par les rizières en 1950 et en 1986, puis expliquer la contribution des rizières à l'évolution du CH₄ après 1950. (1,5 pt)

**Document 3** : (a) émissions de CH₄ d'un sol submergé (fortes) et d'un sol drainé puis irrigué (faibles). (b) production de CH₄ en absence de bactéries méthanotrophes (forte) et en leur présence (très faible). La méthanotrophie utilise le CH₄ comme source de carbone et d'énergie en présence de O₂.
5. Comparer les résultats de chaque étude et proposer deux solutions pour réduire la pollution liée à la riziculture. (1,25 pt)`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

1. La quantité de CH₄ reste **stable à 650 UA** de 1600 à 1800, puis **augmente progressivement** de 650 UA à 1600 UA de 1800 à 2000.
2. Les rizières représentent **31 %** des émissions mondiales de CH₄, et le méthane contribue à 18 % du réchauffement : le CH₄ est un **gaz à effet de serre**. L'extension des rizières (200 000 → 2 000 000 ha) augmente les émissions de CH₄, donc renforce l'effet de serre et le réchauffement climatique.
3. Dans un sol submergé, le milieu est anaérobie : les bactéries méthanogènes décomposent la matière organique et produisent du **CH₄**.
4. 1950 : 200 000 × 0,6 = **120 000 t/an** ; 1986 : 2 000 000 × 0,6 = **1 200 000 t/an**, soit **10 fois plus**. La superficie a été multipliée par 10 : la riziculture explique une grande part de la hausse du CH₄ après 1950.
5. Un sol drainé puis irrigué émet beaucoup moins de CH₄ qu'un sol submergé. La présence de bactéries méthanotrophes fait chuter la production de CH₄. **Solutions** : pratiquer le drainage intermittent (irrigation contrôlée) et favoriser les bactéries méthanotrophes (aération du sol).`,
      },
      {
        prompt: String.raw`**Exercice 3 (5 points). Zones de subduction.**

**Document 1** : coupe d'une zone de subduction — fosse océanique, prisme d'accrétion, lithosphère océanique plongeante, lithosphère continentale, volcans explosifs, isothermes (500 °C, 750 °C, 1000 °C), zone de fusion partielle et libération de H₂O. Deux roches de la croûte océanique : A et B.
1. Dégager quatre caractéristiques de la zone de subduction. (1 pt)

**Document 2** : solidus de la péridotite non hydratée et de la péridotite hydratée, géotherme de la zone de subduction.
2. Comparer la fusion partielle de la péridotite dans les deux cas et préciser les conditions nécessaires à cette fusion. (1 pt)
3. Montrer que ces conditions se réalisent dans la zone de subduction. (1 pt)

**Document 3** : (a) roche A : glaucophane + plagioclase (schistes bleus) ; (b) roche B : jadéite + grenat (éclogite) ; (c) plagioclase + glaucophane → grenat + jadéite + eau ; (d) domaines de stabilité des minéraux selon P et T.
4. Dégager les conditions de pression et de température de formation des roches A et B, déduire le type de métamorphisme, puis montrer le lien entre ces transformations et la genèse du magma. (2 pts)`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

1. Quatre caractéristiques : **fosse océanique** ; **prisme d'accrétion** ; **épaississement de la croûte continentale** ; **volcanisme explosif** (et anomalies thermiques : isothermes déformés).
2. La péridotite **non hydratée** ne fond pas : son solidus ne recoupe pas le géotherme. La péridotite **hydratée** fond : son solidus recoupe le géotherme entre **80 et 160 km**, à une température de **800 à 1200 °C**. Conditions nécessaires : présence d'**eau**, profondeur entre **80 et 160 km**, température entre **800 et 1250 °C**, pression entre **2,5 et 5 GPa**.
3. Dans la zone de subduction, la zone de fusion partielle se situe entre **80 et 150 km** de profondeur, entre les isothermes **750 °C et 1000 °C**. La croûte océanique plongeante libère du **H₂O**, ce qui hydrate les péridotites : elles fondent partiellement, c'est l'origine du magma.
4. Roche A (glaucophane + plagioclase) : **P de 0,5 à 1,1 GPa, T de 100 à 400 °C** ; roche B (jadéite + grenat) : **P > 1,1 GPa, T de 200 à 500 °C**. Le passage de A à B se fait par **haute pression** et une faible augmentation de la température : c'est le **métamorphisme dynamique**. Les transformations déshydratent la plaque plongeante (plagioclase + glaucophane → grenat + jadéite + eau) : l'eau libérée remonte, hydrate la péridotite du manteau et provoque sa **fusion partielle**, origine du magmatisme explosif.`,
      },
    ],
  },
  {
    id: "svt-national-2023",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "SVT · Examen national 2023 (session normale)",
      ar: "علوم الحياة والأرض · الامتحان الوطني 2023 (الدورة العادية)",
      dar: "SVT · National 2023",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Première partie : Restitution des connaissances (5 points).**

**I.** Donner le terme qui correspond à chaque définition. (1 pt)
1. Apport excessif d'éléments minéraux nutritifs entraînant la prolifération des algues et le déséquilibre d'un écosystème aquatique.
2. Phénomène naturel qui retient une partie de la chaleur émise par la Terre dans l'atmosphère.
3. Liquide résiduel engendré par l'infiltration de l'eau à travers les déchets dans les décharges.
4. Énergies propres provenant de sources naturelles inépuisables.

**II.** Répondre par « vrai » ou « faux ». (1 pt)
1. La production d'énergie électrique dans une centrale nucléaire nécessite un carburant fossile.
2. L'utilisation de substances radioactives en médecine est une source de pollution radioactive.
3. Lors d'un accident nucléaire, des éléments radioactifs peuvent se disperser dans l'air, le sol et l'eau.
4. L'exposition aux rayonnements ionisants peut provoquer le cancer.

**III.** Choisir la suggestion correcte. (2 pts)
1. L'ozone troposphérique : a. pollue l'air et amplifie l'effet de serre ; b. pollue l'air et minimise l'effet de serre ; c. protège des rayons infrarouges ; d. protège des rayons ultraviolets.
2. L'énergie géothermique se base sur : a. la combustion du charbon ; b. la combustion de la biomasse ; c. la chaleur de l'effet de serre ; d. la chaleur interne de la Terre.
3. La bioaccumulation est l'augmentation de la concentration d'un polluant dans : a. les milieux naturels ; b. les milieux naturels au cours du temps ; c. les tissus d'un organisme vivant ; d. les tissus des êtres vivants d'une génération à l'autre.
4. La valorisation optimale des déchets métalliques est leur : a. enfouissement ; b. incinération ; c. recyclage ; d. méthanisation.

**IV.** Associer chaque principe de gestion des déchets à sa technique. (1 pt)
1. Enterrer les déchets dans une décharge contrôlée.
2. Brûler les déchets dans un four à haute température.
3. Fermenter les déchets organiques pour produire du biogaz.
4. Décomposer les déchets organiques pour produire des fertilisants.

a. Méthanisation
b. Compostage
c. Incinération
d. Tri
e. Enfouissement.`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

I. 1. Eutrophisation. 2. Effet de serre. 3. Lixiviat. 4. Énergies renouvelables.
II. 1. Faux (l'uranium n'est pas un combustible fossile). 2. Vrai. 3. Vrai. 4. Vrai.
III. 1-a ; 2-d ; 3-c ; 4-c.
IV. 1-e ; 2-c ; 3-a ; 4-b.`,
      },
      {
        prompt: String.raw`**Exercice 1 (5 points). Syndrome NARP et métabolisme énergétique.**

Le syndrome NARP (neuropathie, ataxie, rétinite pigmentaire) associe une acidose due à l'augmentation du lactate sanguin et une fatigue musculaire.
**Document 1** : (a) concentration de pyruvate (mmol·L⁻¹) : 0,08 chez l'individu sain, 0,12 chez le malade ; (b) concentration de lactate (mmol·L⁻¹) : 1,0 chez le sain, 2,2 chez le malade ; (c) comparaison des cellules d'un individu sain et d'un individu malade : nombre de mitochondries par cellule et activité des enzymes de la glycolyse identiques (+++), activité mitochondriale faible (+) chez le malade.
1.a. Comparer les résultats obtenus chez l'individu malade à ceux de l'individu sain. (1 pt)
1.b. Expliquer la valeur de la concentration du pyruvate et celle du lactate chez le malade. (1,25 pt)

**Document 2** : mitochondries isolées. Milieu 1 (individu sain) : O₂ consommé 0,179 UA ; activité de l'ATP synthase 0,301 UA ; % d'ATP produit élevé. Milieu 2 (individu malade) : 0,021 UA ; 0,030 UA ; faible.
2. Dégager les différences entre les mitochondries du malade et celles de l'individu sain. (0,75 pt)

**Document 3** : modèle simplifié de la chaîne respiratoire et de l'ATP synthase. Chez l'individu sain, le canal de l'ATP synthase est normal et l'ATP est produit. Chez le malade, le canal est déformé, les H⁺ ne passent pas correctement et l'activité est faible (pointillés).
3. Expliquer les résultats observés chez l'individu malade (document 2). (1 pt)
4. Montrer la relation entre les voies métaboliques de production d'énergie et les symptômes du NARP. (1 pt)`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

1.a. Chez le malade, la concentration du **pyruvate est plus élevée (0,12 contre 0,08 mmol·L⁻¹)** et celle du **lactate aussi (2,2 contre 1,0 mmol·L⁻¹)**. Le nombre de mitochondries et l'activité des enzymes de la glycolyse sont identiques, mais **l'activité mitochondriale est faible**.
1.b. La glycolyse produit du pyruvate. Comme la respiration est bloquée, le pyruvate est mal oxydé par les mitochondries : il s'accumule, ce qui active la **fermentation lactique** et fait monter la concentration de **lactate**.
2. Chez le malade, la consommation de O₂ (0,021 contre 0,179 UA) et l'activité de l'ATP synthase (0,030 contre 0,301 UA) sont **environ 8 à 10 fois plus faibles** et le pourcentage d'ATP produit est faible : la chaîne respiratoire et la phosphorylation oxydative sont déficientes.
3. Le canal à H⁺ de l'ATP synthase est déformé : les H⁺ ne reviennent pas dans la matrice, l'ATP synthase ne fonctionne presque plus. La chaîne respiratoire ralentit (moins de O₂ consommé) et peu d'ATP est produit : les résultats du document 2 s'expliquent par cette **anomalie de l'ATP synthase**.
4. La cellule malade produit peu d'ATP par respiration : elle compense par la **glycolyse et la fermentation lactique**, d'où l'accumulation de lactate (acidose). Le manque d'ATP provoque la **fatigue musculaire** et les atteintes nerveuses et rétiniennes.`,
      },
      {
        prompt: String.raw`**Exercice 2 (2,5 points). Hypercholestérolémie familiale (HCF).**

**Document 1** : (a) schéma d'une particule LDL ; (b) chez la personne saine, la quantité de LDL à la surface des cellules augmente puis diminue et les LDL entrent dans les cellules ; (c) chez le malade, les LDL restent à la surface et n'entrent pas dans les cellules.
1. Comparer les résultats obtenus chez la personne malade à ceux de la personne saine. (0,5 pt)
**Document 2** : récepteurs LDL normaux → entrée des particules LDL dans la cellule ; récepteurs anormaux → pas d'entrée.
2. Montrer la relation protéine – caractère. (0,5 pt)
**Document 3** (brin non transcrit, sens de lecture →) :
Allèle normal : AGA-AAC-GAG-TTC-CAG-TGC-CAA
Allèle anormal : AGA-AAC-GAG-TTC-TAG-TGC-CAA
**Document 4** : UGC Cys ; UGU Cys ; CAA Gln ; CAG Gln ; UUU/UUC Phe ; AGG/AGA Arg ; AAU/AAC Asn ; UCC/UCG Ser ; GAA/GAG Glu ; UAG, UGA non-sens.
3. Donner les séquences d'ARNm et d'acides aminés des deux allèles, puis expliquer l'origine génétique de la maladie. (1,5 pt)`,
        points: 2.5,
        solution: String.raw`**Corrigé officiel.**

1. Chez la personne saine, les LDL se fixent sur les récepteurs, entrent dans les cellules et disparaissent du milieu ; chez la personne malade, les LDL restent à la surface et ne sont **pas internalisés** : le cholestérol s'accumule dans le sang.
2. Les récepteurs LDL sont des protéines membranaires. Normaux, ils permettent l'entrée des LDL et la régulation du cholestérol ; anormaux, ils ne fixent plus les LDL : le caractère « taux de cholestérol élevé » dépend donc de la protéine récepteur.
3. Normal : AGA AAC GAG UUC **CAG** UGC CAA → **Arg–Asn–Glu–Phe–Gln–Cys–Gln**.
Anormal : AGA AAC GAG UUC **UAG** UGC CAA → **Arg–Asn–Glu–Phe** : UAG est un codon stop, la traduction s'arrête.
La substitution **C → T au triplet 33** du brin non transcrit crée un codon stop (UAG) dans l'ARNm : la protéine est **incomplète** (tronquée) et le récepteur LDL ne fonctionne plus, d'où l'hypercholestérolémie familiale.`,
      },
      {
        prompt: String.raw`**Exercice 3 (2,5 points). Transmission de deux caractères chez le chat.**

Caractères étudiés : couleur du pelage (orange, noir ou bicolore) et taille des poils (longs ou ras).
**Croisement 1** : mâle orange à poils longs × femelle noire à poils ras → 50 % de mâles noirs à poils ras et 50 % de femelles bicolores à poils ras.
1. Déterminer, en justifiant, le type de dominance pour chaque gène. (0,5 pt)
Deux hypothèses sont proposées :
H1 : les deux gènes sont liés et portés par le chromosome X.
H2 : les deux gènes sont indépendants, l'un porté par X et l'autre par un autosome.
**Croisement 2** : mâle noir à poils ras × femelle orange à poils longs → 50 % de mâles orange à poils ras et 50 % de femelles bicolores à poils ras.
2. Montrer, à partir des deux croisements, que les deux gènes sont indépendants, puis vérifier les deux hypothèses. (1 pt)
3. Réaliser l'interprétation chromosomique du croisement 2 à l'aide d'un échiquier. (1 pt)
Symboles : N ou n pour la couleur noire, O ou o pour la couleur orange ; L ou ℓ pour les poils longs, R ou r pour les poils ras.`,
        points: 2.5,
        solution: String.raw`**Corrigé officiel.**

1. Toute la descendance a les **poils ras** : l'allèle « poils ras » est **dominant** sur « poils longs ». Pour la couleur, les femelles sont **bicolores** : les allèles noir et orange sont **codominants** (ils s'expriment ensemble chez l'hétérozygote).
2. Les résultats du croisement 2 ne dépendent que du sexe pour la couleur et suivent la transmission du chromosome X, alors que le gène des poils se transmet indépendamment : les deux gènes sont **indépendants**. H1 est **rejetée** (si les deux gènes étaient liés sur X, les mâles recevraient les deux allèles maternels ensemble et les proportions seraient différentes). H2 est **vérifiée** : couleur portée par X, poils portés par un autosome.
3. Génotypes : mâle noir poils ras : X^N Y ; R//r (ou R//R). Femelle orange poils longs : X^O X^O ; ℓ//ℓ.
Gamètes : mâle X^N R et Y R ; femelle X^O ℓ.
Échiquier :
- X^N X^O R//ℓ : **femelles bicolores à poils ras** → 50 %.
- X^O Y R//ℓ : **mâles orange à poils ras** → 50 %.`,
      },
      {
        prompt: String.raw`**Exercice 4 (5 points). Formation d'une chaîne de montagnes : le massif de l'Arize.**

**Document 1** : coupe géologique simplifiée du massif (Pyrénées) : roches sédimentaires plissées, faille et chevauchement, socle, granite.
1. Dégager les indices tectoniques de la collision et donner leur signification. (0,5 pt)
**Document 3** : minéraux index des cinq roches.
R1 (schiste) : chlorite +, andalousite +. R2 (micaschiste 1) : biotite +, andalousite +, muscovite +. R3 (micaschiste 2) : biotite +, andalousite +, muscovite +. R4 (gneiss) : biotite +, sillimanite +, feldspath potassique +. R5 (migmatite) : biotite +, sillimanite +, feldspath potassique +.
2. Déterminer les changements de composition minéralogique de R1 à R2 et de R3 à R4. (1 pt)
**Document 4** : emplacement des roches dans un diagramme pression–température avec les domaines de stabilité de la chlorite, de la biotite et de la muscovite, de l'andalousite, de la sillimanite et du disthène, du feldspath potassique et le début de la fusion.
3. Expliquer, à l'aide des documents 3 et 4, les changements observés de R1 à R2 et de R3 à R4. (1,5 pt)
**Donnée 4** : la migmatite R5 montre une structure de gneiss et une structure de granite ; elle provient du gneiss.
4. Expliquer le mode de formation de la migmatite. (1 pt)
**Document 5** : gradients géothermiques de différentes zones.
5. Dégager les conditions de pression et de température de formation de R1, R3 et R5, puis justifier que la région a connu une collision. (1 pt)`,
        points: 5,
        solution: String.raw`**Corrigé officiel.**

1. **Plis**, **failles inverses et chevauchements**, empilement de nappes : ces structures témoignent d'une **compression** et donc d'une **collision** entre deux croûtes continentales.
2. De R1 à R2 : la **chlorite disparaît** et la **biotite et la muscovite apparaissent**. De R3 à R4 : l'**andalousite et la muscovite disparaissent**, la **sillimanite et le feldspath potassique apparaissent**.
3. Ces changements traduisent une **augmentation de la température** (et de la pression) : le passage du domaine à chlorite au domaine à biotite + muscovite correspond au début du métamorphisme, puis la disparition de la muscovite et de l'andalousite au profit de la sillimanite et du feldspath potassique indique un **métamorphisme de plus haute température** (faciès amphibolite à granulite).
4. La migmatite est le résultat d'une **fusion partielle (anatexie) du gneiss** : la partie claire (leucosome) a une structure granitique et correspond au liquide issu de la fusion, la partie sombre conserve la structure du gneiss.
5. **R1 : P = 0,2 GPa et T = 350 °C ; R3 : P = 0,3 GPa et T = 500 °C ; R5 : P = 0,5 GPa et T = 700 °C.** La projection de ces valeurs sur le graphique du document 5 montre que la pression et la température augmentent d'une roche à l'autre : la région a subi un enfouissement par épaississement crustal, puis un réchauffement : c'est la signature d'une **collision**.`,
      },
    ],
  },
];

/** النسخ العربية الكاملة لامتحانات علوم الحياة والأرض الوطنية 2022–2024 (خيار عربي). */
export const SVT_NATIONAL_AR: Record<string, ExamArabic> = {
  "svt-national-2022": {
    titleAr: "علوم الحياة والأرض · الامتحان الوطني 2022 (الدورة العادية)",
    instructionsAr:
      "المدة: 3 ساعات — النقطة: 20 — أجب عن جميع التمارين. يُسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة.",
    questions: [
      {
        questionAr: String.raw`**الجزء الأول: استرجاع المعارف (5 نقط).**

**I.** 1. عرّف: السلسلة التنفسية – المردود الطاقي. (1 ن)
2. اذكر مسلكين أيضيين لإعادة توليد ATP في الخلية العضلية وأعط المعادلة الإجمالية لكل منهما. (1 ن)

**II.** من أجل كل معطى (1 إلى 4)، أعط حرف الاقتراح الصحيح. (2 ن)
1. في الميتوكوندري: أ. الرأس القدمي ينقل H⁺ نحو الحيز بين الغشائين؛ ب. الرأس القدمي مسؤول عن فسفرة ADP؛ ج. الغشاء الخارجي يحتوي على بروتينات تنقل الإلكترونات نحو ثنائي الأوكسجين؛ د. الغشاء الخارجي يحتوي على إنزيمات أكسدة–إرجاع.
2. إرجاع NAD⁺ إلى NADH,H⁺ يتم خلال: أ. تحلل السكر وحلقة كريبس؛ ب. تحلل السكر والسلسلة التنفسية؛ ج. حلقة كريبس والسلسلة التنفسية؛ د. السلسلة التنفسية وفسفرة ADP.
3. البنية الدقيقة للقطعة العضلية (الساركومير) تبين أن: أ. الشريط الداكن محدد بخطين Z؛ ب. الشريط الداكن محدد بشريطين H؛ ج. الساركومير محدد بخطي Z؛ د. الساركومير محدد بشريطي H.
4. الخيوط الدقيقة للليفة العضلية تتكون من: أ. أكتين وميوزين وتروبونين؛ ب. أكتين وميوزين وتروبوميوزين؛ ج. أكتين وتروبونين وتروبوميوزين؛ د. ميوزين وتروبونين وتروبوميوزين.

**III.** اربط كل عنصر من المجموعة 1 بفعل من المجموعة 2. (1 ن)
المجموعة 1:
1. ثنائي الأوكسجين
2. Ca²⁺
3. NADH,H⁺
4. ATP.

المجموعة 2:
أ. يرتبط بالتروبونين
ب. يرتبط برأس الميوزين
ج. مستقبل نهائي للإلكترونات
د. يحلمه ATP
e. ناقل للهيدروجين.`,
        correctionAr: String.raw`**التصحيح الرسمي.**

I.1. **السلسلة التنفسية**: مجموع تفاعلات الأكسدة–الإرجاع المتتالية لنواقل الإلكترونات في الغشاء الداخلي للميتوكوندري، من NADH,H⁺ إلى ثنائي الأوكسجين. **المردود الطاقي**: النسبة بين الطاقة المسترجعة في شكل ATP والطاقة المحررة بأكسدة الركيزة (بالنسبة المئوية).
I.2. **المسلك اللاهوائي اللانلبي**: ADP + PCr → ATP + Cr. **المسلك اللاهوائي اللبني**: C₆H₁₂O₆ + 2ADP + 2Pi → 2 CH₃–CHOH–COOH + 2 ATP. **المسلك الهوائي (التنفس)**: C₆H₁₂O₆ + 6O₂ + 38ADP + 38Pi → 6CO₂ + 6H₂O + 38ATP.
II. 1-ب؛ 2-أ؛ 3-ج؛ 4-ج.
III. 1-ج؛ 2-أ؛ 3-هـ؛ 4-ب.`,
      },
      {
        questionAr: String.raw`**التمرين 1 (5 نقط). التعبير عن المعلومة الوراثية ونقلها.**

**I. فقر الدم Blackburn-Diamond (Blackfan-Diamond).** مرض وراثي نادر: نقص الكريات الحمراء والهيموغلوبين، ضعف عضلي، اضطرابات قلبية وتنفسية.
**الوثيقة 1**: (أ) كمية الوحدات تحت الريبوزومية الكبيرة والصغيرة عند شخص سليم (46 و.ت للوحدتين) وعند شخص مريض (الكبيرة 46 و.ت، الصغيرة 23 و.ت). (ب) عند السليم تتحد الوحدتان على ARNm للهيموغلوبين وتكون كمية الهيموغلوبين عادية؛ عند المريض يبقى ARNm مرتبطاً بالوحدة الكبيرة والهيموغلوبين بكمية ضعيفة.
1. قارن كمية الوحدات الصغيرة والكبيرة عند الشخص السليم ثم عند المريض. فسّر، انطلاقاً من الشكل (ب)، نقص الهيموغلوبين عند المريض. (1 ن)

**الوثيقة 2** (قطعة من الخيط غير المستنسخ، اتجاه القراءة →):
الأليل العادي: CAG CAG GAG TTC GTC AGA GCC CTA AGA AGA
الأليل الشاذ: CAG CAG GAG TTC TTC AGA GCC CGA AGA AGA
**الوثيقة 3**: الشفرة الوراثية — CAG Gln؛ GAG Glu؛ UUC Phe؛ GUC Val؛ AGA Arg؛ GCC Ala؛ CUA Leu؛ CGA Arg.
2. أعط تسلسلي ARNm والأحماض الأمينية للأليلين، ثم بيّن العلاقة مورثة – بروتين – صفة. (1,5 ن)

**II. ذبابة الخل.** ثلاث سلالات: A و B (أجنحة طويلة vg⁺، جسم فاتح b⁺) و C (أجنحة أثرية vg، جسم أسود b).
**التزاوج 1**: A × C → كل ذباب الخل له أجنحة طويلة وجسم فاتح.
**الوثيقة 4**: المورثتان محمولتان على الصبغي 2، عند 48 cM و 67 cM.
3. باستغلال التزاوج 1 والوثيقة 4، حدّد نمط انتقال الصفتين. (0,5 ن)
**التزاوج 2**: B × C → أنماط ظاهرية أبوينة (أجنحة طويلة/جسم فاتح؛ أجنحة أثرية/جسم أسود) وأنماط ظاهرية مُركّبة (أجنحة طويلة/جسم أسود؛ أجنحة أثرية/جسم فاتح).
4. أعط الأنماط الوراثية للسلالات A و B و C وعلّل. (1 ن)
5. أعط التأويل الصبغي للتزاوج 2 (شبكة التزاوج) مع النسب المئوية للأمشاج والأنماط الظاهرية. (1 ن)`,
        correctionAr: String.raw`**التصحيح الرسمي.**

I.1. عند الشخص السليم تكون الوحدتان الصغيرة والكبيرة بكميات **متساوية (46 و.ت)**. عند المريض الوحدات الكبيرة عادية (46 و.ت) لكن الصغيرة تمثل فقط **النصف (23 و.ت)**. لا يمكن تشكل الريبوزوم الكامل: ARNm للهيموغلوبين لا يُترجم، ومنه **الكمية الضعيفة من الهيموغلوبين** وفقر الدم.
I.2. الخيط غير المستنسخ → ARNm (T → U).
العادي: CAG CAG GAG UUC GUC AGA GCC CUA AGA AGA → **Gln–Gln–Glu–Phe–Val–Arg–Ala–Leu–Arg–Arg**.
الشاذ: CAG CAG GAG UUC UUC AGA GCC CGA AGA AGA → **Gln–Gln–Glu–Phe–Phe–Arg–Ala–Arg–Arg–Arg**.
استبدالان (GTC→TTC و CTA→CGA) يعوّضان Val بـ Phe و Leu بـ Arg: البروتين RPS19 شاذ، والوحدات الصغيرة للريبوزوم لا تتشكل، وترجمة الهيموغلوبين تنقص: إنها علاقة **مورثة → بروتين → صفة**.
II.3. التزاوج 1 يعطي F1 متجانسة: الأليلان **vg⁺ و b⁺ سائدان**. المورثتان على **نفس الصبغي** (الصبغي 2): إنهما **مرتبطتان** وتنتقلان معاً، مع العبور (المسافة 67 − 48 = 19 cM).
II.4. **A**: vg⁺ b⁺ // vg⁺ b⁺ (سلالة نقية سائدة)؛ **C**: vg b // vg b (سلالة نقية متنحية)؛ **B**: vg⁺ b⁺ // vg b — متخالف الزيجوت، ما يفسر ظهور المُركّبات في التزاوج 2.
II.5. المسافة 19 cM ⇒ 19 % مُركّبات، أي 9,5 % لكل نوع. أمشاج B: vg⁺ b⁺ 40,5 %؛ vg b 40,5 %؛ vg⁺ b 9,5 %؛ vg b⁺ 9,5 %. أمشاج C: vg b 100 %.
النتائج: أجنحة طويلة/جسم فاتح **40,5 %**؛ أجنحة أثرية/جسم أسود **40,5 %**؛ أجنحة طويلة/جسم أسود **9,5 %**؛ أجنحة أثرية/جسم فاتح **9,5 %**.`,
      },
      {
        questionAr: String.raw`**التمرين 2 (5 نقط). زراعة الأرز والميثان.**

**الوثيقة 1**: (أ) كمية CH₄ في الغلاف الجوي تبقى مستقرة عند 650 و.ت من 1600 إلى 1800، ثم تصل إلى 1600 و.ت سنة 2000. (ب) المصادر العالمية لـ CH₄ سنة 1986: حقول الأرز 31 %، تربية الحيوانات 32 %، مصادر صناعية 18 %، مستنقعات 13 %، أخرى 6 %. (ج) المساهمة في الاحتباس الحراري: CO₂ 49 %، الميثان 18 %، CFC 14 %، غازات أخرى 19 %.
**المعطى 2**: (أ) في التربة المغمورة لحقل أرز تنتج البكتيريا اللاهوائية المولدة للميثان (Methanothrix sp) غاز CH₄. (ب) مساحة حقول الأرز: 200 000 ha سنة 1950، 2 000 000 ha سنة 1986؛ إنتاج الأرز: 300 000 t/سنة ثم 8 000 000 t/سنة. الهكتار الواحد من حقل الأرز يحرر في المتوسط 0,6 t من الميثان سنوياً.
1. صف تغير كمية الميثان في الغلاف الجوي. (0,5 ن)
2. بيّن العلاقة بين زراعة الأرز والاحتباس الحراري. (1,25 ن)
3. فسّر تكوّن الميثان في حقول الأرز. (0,5 ن)
4. احسب كمية الميثان المحررة بحقول الأرز سنة 1950 وسنة 1986، ثم فسّر مساهمة حقول الأرز في تطور CH₄ بعد 1950. (1,5 ن)

**الوثيقة 3**: (أ) انبعاثات CH₄ من تربة مغمورة (قوية) ومن تربة مصفاة ثم مسقية (ضعيفة). (ب) إنتاج CH₄ في غياب البكتيريا المستهلكة للميثان (قوي) وفي وجودها (ضعيف جداً). البكتيريا المستهلكة للميثان تستعمل CH₄ كمصدر للكربون والطاقة في وجود O₂.
5. قارن نتائج كل دراسة واقترح حلين للتقليل من التلوث المرتبط بزراعة الأرز. (1,25 ن)`,
        correctionAr: String.raw`**التصحيح الرسمي.**

1. كمية CH₄ تبقى **مستقرة عند 650 و.ت** من 1600 إلى 1800، ثم **تزداد تدريجياً** من 650 و.ت إلى 1600 و.ت من 1800 إلى 2000.
2. حقول الأرز تمثل **31 %** من الانبعاثات العالمية لـ CH₄، والميثان يساهم بـ 18 % في الاحتباس الحراري: CH₄ **غاز دفيئة**. توسع حقول الأرز (200 000 → 2 000 000 ha) يزيد انبعاثات CH₄، ومنه يقوي مفعول الدفيئة والاحتباس الحراري.
3. في التربة المغمورة الوسط لاهوائي: البكتيريا المولدة للميثان تفكك المادة العضوية وتنتج **CH₄**.
4. 1950: 200 000 × 0,6 = **120 000 t/سنة**؛ 1986: 2 000 000 × 0,6 = **1 200 000 t/سنة**، أي **10 أضعاف**. المساحة تضاعفت 10 مرات: زراعة الأرز تفسر جزءاً كبيراً من ارتفاع CH₄ بعد 1950.
5. التربة المصفاة ثم المسقية تنبعث منها كمية أقل بكثير من CH₄ مقارنة بالتربة المغمورة. وجود البكتيريا المستهلكة للميثان يُخفض إنتاج CH₄ بشدة. **الحلول**: اعتماد التصفية المتقطعة (سقي مراقب) وتشجيع البكتيريا المستهلكة للميثان (تهوية التربة).`,
      },
      {
        questionAr: String.raw`**التمرين 3 (5 نقط). مناطق الغوص.**

**الوثيقة 1**: مقطع في منطقة غوص — خندق محيطي، موشور تراكمي، غلاف صخري محيطي غاطس، غلاف صخري قاري، براكين انفجارية، خطوط حرارة متساوية (500 °C، 750 °C، 1000 °C)، منطقة انصهار جزئي وتحرير H₂O. صخرتان من القشرة المحيطية: A و B.
1. استخرج أربع خصائص لمنطقة الغوص. (1 ن)

**الوثيقة 2**: خط انصهار البيريدوتيت غير المهدرج والبيريدوتيت المهدرج، والحرارة الأرضية في منطقة الغوص.
2. قارن الانصهار الجزئي للبيريدوتيت في الحالتين وحدّد الشروط اللازمة لهذا الانصهار. (1 ن)
3. بيّن أن هذه الشروط تتحقق في منطقة الغوص. (1 ن)

**الوثيقة 3**: (أ) الصخرة A: غلوكوفان + بلاجيوكلاز (شيست أزرق)؛ (ب) الصخرة B: جاديت + غرنات (إكلوجيت)؛ (ج) بلاجيوكلاز + غلوكوفان → غرنات + جاديت + ماء؛ (د) مجالات استقرار المعادن حسب P و T.
4. استخرج شروط الضغط والحرارة لتكوّن الصخرتين A و B، واستنتج نوع التحول، ثم بيّن العلاقة بين هذه التحولات وتكوّن الصهارة. (2 ن)`,
        correctionAr: String.raw`**التصحيح الرسمي.**

1. أربع خصائص: **خندق محيطي**؛ **موشور تراكمي**؛ **تخن القشرة القارية**؛ **براكين انفجارية** (وشواذ حرارية: خطوط الحرارة المتساوية مشوهة).
2. البيريدوتيت **غير المهدرج** لا ينصهر: خط انصهاره لا يتقاطع مع الحرارة الأرضية. البيريدوتيت **المهدرج** ينصهر: خط انصهاره يتقاطع مع الحرارة الأرضية بين **80 و 160 km**، عند درجة حرارة **800 إلى 1200 °C**. الشروط اللازمة: وجود **الماء**، عمق بين **80 و 160 km**، حرارة بين **800 و 1250 °C**، ضغط بين **2,5 و 5 GPa**.
3. في منطقة الغوص تقع منطقة الانصهار الجزئي بين **80 و 150 km** من العمق، بين خطي الحرارة **750 °C و 1000 °C**. الغلاف الصخري المحيطي الغاطس يحرر **H₂O**، ما يهدرج البيريدوتيت: ينصهر جزئياً، وهذا أصل الصهارة.
4. الصخرة A (غلوكوفان + بلاجيوكلاز): **P من 0,5 إلى 1,1 GPa، T من 100 إلى 400 °C**؛ الصخرة B (جاديت + غرنات): **P > 1,1 GPa، T من 200 إلى 500 °C**. الانتقال من A إلى B يتم بـ**ضغط مرتفع** وارتفاع ضعيف في الحرارة: إنه **التحول الديناميكي**. التحولات تُزيل ماء الصفيحة الغاطسة (بلاجيوكلاز + غلوكوفان → غرنات + جاديت + ماء): الماء المحرر يصعد، يهدرج بيريدوتيت الوشاح ويسبب **انصهاره الجزئي**، أصل النشاط البركاني الانفجاري.`,
      },
    ],
  },
  "svt-national-2023": {
    titleAr: "علوم الحياة والأرض · الامتحان الوطني 2023 (الدورة العادية)",
    instructionsAr:
      "المدة: 3 ساعات — النقطة: 20 — أجب عن جميع التمارين. يُسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة.",
    questions: [
      {
        questionAr: String.raw`**الجزء الأول: استرجاع المعارف (5 نقط).**

**I.** أعط المصطلح الذي يوافق كل تعريف. (1 ن)
1. إضافة مفرطة لعناصر معدنية مغذية تؤدي إلى تكاثر الطحالب واختلال توازن نظام بيئي مائي.
2. ظاهرة طبيعية تحتبس جزءاً من الحرارة المنبعثة من الأرض في الغلاف الجوي.
3. سائل متبقٍ ناتج عن تسرب الماء عبر النفايات في المطارح.
4. طاقات نظيفة تأتي من مصادر طبيعية لا تنضب.

**II.** أجب بـ«صحيح» أو «خطأ». (1 ن)
1. إنتاج الطاقة الكهربائية في محطة نووية يحتاج وقوداً أحفورياً.
2. استعمال المواد المشعة في الطب مصدر من مصادر التلوث الإشعاعي.
3. خلال حادث نووي يمكن أن تنتشر عناصر مشعة في الهواء والتربة والماء.
4. التعرض للإشعاعات المؤينة يمكن أن يسبب السرطان.

**III.** اختر الاقتراح الصحيح. (2 ن)
1. الأوزون في التروبوسفير: أ. يلوث الهواء ويقوي مفعول الدفيئة؛ ب. يلوث الهواء ويضعف مفعول الدفيئة؛ ج. يحمي من الأشعة تحت الحمراء؛ د. يحمي من الأشعة فوق البنفسجية.
2. الطاقة الجيوحرارية تعتمد على: أ. احتراق الفحم؛ ب. احتراق الكتلة الحيوية؛ ج. حرارة مفعول الدفيئة؛ د. الحرارة الداخلية للأرض.
3. التراكم الحيوي هو ارتفاع تركيز ملوث في: أ. الأوساط الطبيعية؛ ب. الأوساط الطبيعية مع مرور الزمن؛ ج. أنسجة كائن حي؛ د. أنسجة الكائنات الحية من جيل إلى آخر.
4. التثمين الأمثل للنفايات المعدنية هو: أ. طمرها؛ ب. ترميدها؛ ج. إعادة تدويرها؛ د. تخميرها اللاهوائي.

**IV.** اربط كل مبدأ لتدبير النفايات بتقنيته. (1 ن)
1. طمر النفايات في مطرح مراقب.
2. حرق النفايات في فرن بدرجة حرارة مرتفعة.
3. تخمير النفايات العضوية لإنتاج الغاز الحيوي.
4. تفكيك النفايات العضوية لإنتاج الأسمدة.

أ. التخمير اللاهوائي
ب. التسميد
ج. الترميد
د. الفرز
e. الطمر.`,
        correctionAr: String.raw`**التصحيح الرسمي.**

I. 1. الإثراء الغذائي (التخثث). 2. مفعول الدفيئة. 3. العصارة (الليكسيفيات). 4. الطاقات المتجددة.
II. 1. خطأ (اليورانيوم ليس وقوداً أحفورياً). 2. صحيح. 3. صحيح. 4. صحيح.
III. 1-أ؛ 2-د؛ 3-ج؛ 4-ج.
IV. 1-هـ؛ 2-ج؛ 3-أ؛ 4-ب.`,
      },
      {
        questionAr: String.raw`**التمرين 1 (5 نقط). متلازمة NARP والأيض الطاقي.**

تجمع متلازمة NARP (اعتلال عصبي، رنح، التهاب الشبكية الصباغي) حُماضاً ناتجاً عن ارتفاع اللاكتات في الدم وتعَباً عضلياً.
**الوثيقة 1**: (أ) تركيز البيروفات (mmol·L⁻¹): 0,08 عند الشخص السليم، 0,12 عند المريض؛ (ب) تركيز اللاكتات (mmol·L⁻¹): 1,0 عند السليم، 2,2 عند المريض؛ (ج) مقارنة خلايا شخص سليم وشخص مريض: عدد الميتوكوندري في الخلية ونشاط إنزيمات تحلل السكر متطابقان (+++)، والنشاط الميتوكوندري ضعيف (+) عند المريض.
1.أ. قارن النتائج المحصلة عند المريض بنتائج الشخص السليم. (1 ن)
1.ب. فسّر قيمة تركيز البيروفات وتركيز اللاكتات عند المريض. (1,25 ن)

**الوثيقة 2**: ميتوكوندري معزولة. الوسط 1 (شخص سليم): O₂ المستهلك 0,179 و.ت؛ نشاط ATP synthase 0,301 و.ت؛ نسبة ATP المنتج مرتفعة. الوسط 2 (شخص مريض): 0,021 و.ت؛ 0,030 و.ت؛ ضعيفة.
2. استخرج الفروق بين ميتوكوندري المريض وميتوكوندري الشخص السليم. (0,75 ن)

**الوثيقة 3**: نموذج مبسط للسلسلة التنفسية و ATP synthase. عند الشخص السليم قناة ATP synthase عادية و ATP يُنتج. عند المريض القناة مشوهة، H⁺ لا تمر بشكل صحيح والنشاط ضعيف (خطوط متقطعة).
3. فسّر النتائج الملاحظة عند المريض (الوثيقة 2). (1 ن)
4. بيّن العلاقة بين المسالك الأيضية لإنتاج الطاقة وأعراض NARP. (1 ن)`,
        correctionAr: String.raw`**التصحيح الرسمي.**

1.أ. عند المريض يكون تركيز **البيروفات أعلى (0,12 مقابل 0,08 mmol·L⁻¹)** وكذلك **اللاكتات (2,2 مقابل 1,0 mmol·L⁻¹)**. عدد الميتوكوندري ونشاط إنزيمات تحلل السكر متطابقان، لكن **النشاط الميتوكوندري ضعيف**.
1.ب. تحلل السكر ينتج البيروفات. وبما أن التنفس متوقف، يُؤيتأكسدد البيروفات بشكل سيئ في الميتوكوندري: يتراكم، ما ينشط **التخمر اللبني** ويرفع تركيز **اللاكتات**.
2. عند المريض يكون استهلاك O₂ (0,021 مقابل 0,179 و.ت) ونشاط ATP synthase (0,030 مقابل 0,301 و.ت) **أضعف بنحو 8 إلى 10 مرات** ونسبة ATP المنتج ضعيفة: السلسلة التنفسية والفسفرة التأكسدية مختلتان.
3. قناة H⁺ لـ ATP synthase مشوهة: H⁺ لا تعود إلى الحجرة الداخلية، و ATP synthase لا تكاد تعمل. السلسلة التنفسية تتباطأ (استهلاك أقل لـ O₂) ولا يُنتج إلا القليل من ATP: نتائج الوثيقة 2 تفسرها **اختلالية ATP synthase**.
4. الخلية المريضة تنتج ATP قليلاً بالتنفس: تعوض بـ**تحلل السكر والتخمر اللبني**، ومنه تراكم اللاكتات (الحماض). نقص ATP يسبب **التعب العضلي** والإصابات العصبية والشبكية.`,
      },
      {
        questionAr: String.raw`**التمرين 2 (2,5 نقط). فرط كوليسترول الدم العائلي (HCF).**

**الوثيقة 1**: (أ) رسم تخطيطي لجسيم LDL؛ (ب) عند الشخص السليم تزداد كمية LDL على سطح الخلايا ثم تنقص وتدخل LDL إلى الخلايا؛ (ج) عند المريض تبقى LDL على السطح ولا تدخل إلى الخلايا.
1. قارن النتائج المحصلة عند المريض بنتائج الشخص السليم. (0,5 ن)
**الوثيقة 2**: مستقبلات LDL عادية → دخول جسيمات LDL إلى الخلية؛ مستقبلات شاذة → عدم الدخول.
2. بيّن العلاقة بروتين – صفة. (0,5 ن)
**الوثيقة 3** (الخيط غير المستنسخ، اتجاه القراءة →):
الأليل العادي: AGA-AAC-GAG-TTC-CAG-TGC-CAA
الأليل الشاذ: AGA-AAC-GAG-TTC-TAG-TGC-CAA
**الوثيقة 4**: UGC Cys؛ UGU Cys؛ CAA Gln؛ CAG Gln؛ UUU/UUC Phe؛ AGG/AGA Arg؛ AAU/AAC Asn؛ UCC/UCG Ser؛ GAA/GAG Glu؛ UAG و UGA متوقفتان (عديمتا المعنى).
3. أعط تسلسلي ARNm والأحماض الأمينية للأليلين، ثم فسّر الأصل الوراثي للمرض. (1,5 ن)`,
        correctionAr: String.raw`**التصحيح الرسمي.**

1. عند الشخص السليم ترتبط LDL بالمستقبلات، تدخل إلى الخلايا وتختفي من الوسط؛ عند المريض تبقى LDL على السطح ولا **تُستدخل**: يتراكم الكوليسترول في الدم.
2. مستقبلات LDL بروتينات غشائية. لما كانت عادية تسمح بدخول LDL وتنظيم الكوليسترول؛ ولما كانت شاذة لا ترتبط بـ LDL: الصفة «ارتفاع نسبة الكوليسترول» تتوقف إذن على بروتين المستقبل.
3. العادي: AGA AAC GAG UUC **CAG** UGC CAA → **Arg–Asn–Glu–Phe–Gln–Cys–Gln**.
الشاذ: AGA AAC GAG UUC **UAG** UGC CAA → **Arg–Asn–Glu–Phe**: UAG شفرة توقف، فالترجمة تتوقف.
الاستبدال **C → T في الرامزة 33** من الخيط غير المستنسخ يُنشئ شفرة توقف (UAG) في ARNm: البروتين **غير كامل** (مبتور) ومستقبل LDL لم يعد يعمل، ومنه فرط كوليسترول الدم العائلي.`,
      },
      {
        questionAr: String.raw`**التمرين 3 (2,5 نقط). انتقال صفتين عند القط.**

الصفتان المدروستان: لون الفرو (برتقالي، أسود أو ثنائي اللون) وطول الشعر (طويل أو قصير).
**التزاوج 1**: ذكر برتقالي طويل الشعر × أنثى سوداء قصيرة الشعر → 50 % ذكور سود قصيرو الشعر و 50 % إناث ثنائيات اللون قصيرات الشعر.
1. حدّد، مع التعليل، نمط السيادة لكل مورثة. (0,5 ن)
يُقترح فرضان:
H1: المورثتان مرتبطتان ومحمولتان على الصبغي X.
H2: المورثتان مستقلتان، إحداهما على X والأخرى على صبغي جسمي.
**التزاوج 2**: ذكر أسود قصير الشعر × أنثى برتقالية طويلة الشعر → 50 % ذكور برتقاليون قصيرو الشعر و 50 % إناث ثنائيات اللون قصيرات الشعر.
2. بيّن، انطلاقاً من التزاوجين، أن المورثتين مستقلتان، ثم تحقق من الفرضين. (1 ن)
3. أنجز التأويل الصبغي للتزاوج 2 باستعمال شبكة التزاوج. (1 ن)
الرموز: N أو n للون الأسود، O أو o للون البرتقالي؛ L أو ℓ للشعر الطويل، R أو r للشعر القصير.`,
        correctionAr: String.raw`**التصحيح الرسمي.**

1. كل النسل له **شعر قصير**: أليل «الشعر القصير» **سائد** على «الشعر الطويل». أما اللون فالإناث **ثنائيات اللون**: الأليلان الأسود والبرتقالي **متشاركان في السيادة** (يتعبّران معاً عند متخالف الزيجوت).
2. نتائج التزاوج 2 ترتبط بالجنس فقط فيما يخص اللون وتتبع انتقال الصبغي X، بينما تنتقل مورثة الشعر بشكل مستقل: المورثتان **مستقلتان**. H1 **مرفوض** (لو كانتا مرتبطتين على X لاستقبل الذكور الأليلين الأموميين معاً ولاختلفت النسب). H2 **محقق**: اللون يحمله X والشعر يحمله صبغي جسمي.
3. الأنماط الوراثية: ذكر أسود قصير الشعر: X^N Y ؛ R//r (أو R//R). أنثى برتقالية طويلة الشعر: X^O X^O ؛ ℓ//ℓ.
الأمشاج: الذكر X^N R و Y R؛ الأنثى X^O ℓ.
شبكة التزاوج:
- X^N X^O R//ℓ: **إناث ثنائيات اللون قصيرات الشعر** → 50 %.
- X^O Y R//ℓ: **ذكور برتقاليون قصيرو الشعر** → 50 %.`,
      },
      {
        questionAr: String.raw`**التمرين 4 (5 نقط). تشكل سلسلة جبلية: كتلة أريز.**

**الوثيقة 1**: مقطع جيولوجي مبسط للكتلة (البرانس): صخور رسوبية مطوية، فالق وتجاوز، قاعدة، غرانيت.
1. استخرج المؤشرات التكتونية للاصطدام وأعط معناها. (0,5 ن)
**الوثيقة 3**: معادن دالة في خمسة صخور.
R1 (شيست): كلوريت +، أندالوزيت +. R2 (ميكاشيست 1): بيوتيت +، أندالوزيت +، موسكوفيت +. R3 (ميكاشيست 2): بيوتيت +، أندالوزيت +، موسكوفيت +. R4 (نايس): بيوتيت +، سيليمانيت +، فلسبار بوتاسي +. R5 (ميغمايتيت): بيوتيت +، سيليمانيت +، فلسبار بوتاسي +.
2. حدّد تغيرات التركيب المعدني من R1 إلى R2 ومن R3 إلى R4. (1 ن)
**الوثيقة 4**: موقع الصخور في مخطط الضغط–الحرارة مع مجالات استقرار الكلوريت والبيوتيت والموسكوفيت والأندالوزيت والسيليمانيت والديستين والفلسبار البوتاسي وبداية الانصهار.
3. فسّر، باستعمال الوثيقتين 3 و 4، التغيرات الملاحظة من R1 إلى R2 ومن R3 إلى R4. (1,5 ن)
**المعطى 4**: الميغمايتيت R5 يُظهر بنية نايس وبنية غرانيت؛ وهو ناتج عن النايس.
4. فسّر نمط تكوّن الميغمايتيت. (1 ن)
**الوثيقة 5**: تدرجات الحرارة الأرضية لمناطق مختلفة.
5. استخرج شروط الضغط والحرارة لتكوّن R1 و R3 و R5، ثم برّر أن المنطقة عرفت اصطداماً. (1 ن)`,
        correctionAr: String.raw`**التصحيح الرسمي.**

1. **طيات**، **فوالق معكوسة وتجاوزات**، تراكب الأغطية: هذه البنيات تشهد على **تضاغط** ومنه **اصطدام** بين قشرتين قاريتين.
2. من R1 إلى R2: **يختفي الكلوريت** و**يظهر البيوتيت والموسكوفيت**. من R3 إلى R4: **يختفي الأندالوزيت والموسكوفيت**، **ويظهر السيليمانيت والفلسبار البوتاسي**.
3. هذه التغيرات تعبر عن **ارتفاع درجة الحرارة** (والضغط): الانتقال من مجال الكلوريت إلى مجال البيوتيت + الموسكوفيت يوافق بداية التحول، ثم اختفاء الموسكوفيت والأندالوزيت لصالح السيليمانيت والفلسبار البوتاسي يدل على **تحول بدرجة حرارة أعلى** (سحنة الأمفيبوليت إلى الغرانوليت).
4. الميغمايتيت نتيجة **الانصهار الجزئي (الأناكسي) للنايس**: الجزء الفاتح (ليكوزوم) له بنية غرانيتية ويوافق السائل الناتج عن الانصهار، والجزء الداكن يحتفظ ببنية النايس.
5. **R1: P = 0,2 GPa و T = 350 °C؛ R3: P = 0,3 GPa و T = 500 °C؛ R5: P = 0,5 GPa و T = 700 °C.** إسقاط هذه القيم على مبيان الوثيقة 5 يبين أن الضغط والحرارة يرتفعان من صخرة إلى أخرى: المنطقة تعرضت لدفن بتخن القشرة ثم لارتفاع الحرارة: إنها بصمة **اصطدام**.`,
      },
    ],
  },
  "svt-national-2024": {
    titleAr: "علوم الحياة والأرض · الامتحان الوطني 2024 (الدورة العادية)",
    instructionsAr:
      "المدة: 3 ساعات — النقطة: 20 — أجب عن جميع التمارين. يُسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة.",
    questions: [
      {
        questionAr: String.raw`**الجزء الأول: استرجاع المعارف (5 نقط).**

**I.** انسخ رقم كل تعريف وأعط المصطلح الموافق. (1 ن)
1. تفكيك بيولوجي للنفايات العضوية في وسط هوائي لإنتاج أسمدة للتربة.
2. تقنية تقوم على فرز النفايات المنزلية حسب طبيعتها بهدف تثمينها.
3. تفكيك بيولوجي للنفايات العضوية في وسط لاهوائي لإنتاج الغاز الحيوي.
4. ظاهرة طبيعية ناتجة عن احتباس جزء من الأشعة تحت الحمراء بواسطة بعض غازات الغلاف الجوي.

**II.** من أجل كل اقتراح (1 إلى 4)، انسخ الزوج (الرقم، الحرف) للاقتراح الصحيح. (2 ن)
1. تفكك الغلوكوز في الهيولى يحرر CO₂ خلال تحول: أ. البيروفات إلى الإيثانول؛ ب. الإيثانول إلى البيروفات؛ ج. البيروفات إلى حمض اللبن؛ د. حمض اللبن إلى البيروفات.
2. تحلل السكر ينتج انطلاقاً من جزيء غلوكوز: أ. 2 بيروفات و 2 ATP و 2 NADH,H⁺؛ ب. 2 بيروفات و 2 ATP و 2 NAD⁺؛ ج. 2 بيروفات و 6 ATP و 2 NADH,H⁺؛ د. 2 بيروفات و 6 ATP و 2 NAD⁺.
3. تفاعلات التخمر في الهيولى العضلية تفاعلات: أ. هوائية تنتج اللاكتات و CO₂؛ ب. لاهوائية تنتج الإيثانول و CO₂؛ ج. لاهوائية تنتج اللاكتات و ATP؛ د. هوائية تنتج الإيثانول و ATP.
4. خلال التقبض العضلي يحدث تقلص: أ. للشريط الفاتح والمنطقة H؛ ب. للشريط الداكن والشريط الفاتح؛ ج. للشريطين الداكن والفاتح وللمنطقة H؛ د. للشريط الداكن والمنطقة H.

**III.** أجب بـ«صحيح» أو «خطأ». (1 ن)
أ. في نهاية الانقسام الاختزالي نحصل على 4 خلايا بنت مطابقة وراثياً للخلية الأم.
ب. تضاعف ADN يحدث خلال الطور S من الطور البيني.
ج. الانقسام المعادِل يسبقه تضاعف ADN.
د. ARN polymérase إنزيم يتدخل في ترجمة ARNm.

**IV.** اربط كل عنصر من A بالحرف الموافق في B. (1 ن)
A: 1. ADN polymérase؛ 2. القطعة المركزية (Centromère)؛ 3. النوكليوزوم؛ 4. الريبوزوم.
B: أ. معقد هستونات–ADN؛ ب. معقد يشارك في تركيب البروتينات؛ ج. معقد بروتيني يؤمن تركيب ARNm؛ د. بنية تربط بين الكرومتيدين؛ هـ. إنزيم تضاعف ADN.`,
        correctionAr: String.raw`**التصحيح الرسمي.**

I. 1. التسميد. 2. الفرز الانتقائي. 3. التخمير اللاهوائي (إنتاج الغاز الحيوي). 4. مفعول الدفيئة.
II. 1-أ؛ 2-أ؛ 3-ج؛ 4-أ.
III. أ. خطأ (4 خلايا بنت مختلفة وراثياً عن الخلية الأم)؛ ب. صحيح؛ ج. خطأ (لا يسبقه أي تضاعف)؛ د. خطأ (الاستنساخ).
IV. 1-هـ؛ 2-د؛ 3-أ؛ 4-ب.`,
      },
      {
        questionAr: String.raw`**التمرين 1 (5 نقط): السمنة والأيض الطاقي.**
فئران WT سليمة وفئران Cox6A (مرض ميتوكوندري) تتلقى نظاماً غذائياً غنياً بالدهون (HFD) ابتداءً من 6 أسابيع.
**الوثيقة 1** (وزن الجسم، g): عند 6 أسابيع WT 25,5 / Cox6A 20,8؛ عند 10 أسابيع 32,5 / 22,6؛ عند 16 أسبوعاً 44,5 / 24,7.
**الوثيقة 2** (نشاط إنزيمي لمعقدات السلسلة التنفسية، و.ت): CI 0,3 / 0,3؛ CII 0,93 / 0,95؛ CIII 0,42 / 0,43؛ CIV 4,02 / 0,5.
**الوثيقة 3**: درجة حرارة الجسم بعد 8 أسابيع من HFD: WT 37 °C، Cox6A 38 °C؛ كمية بروتين UCP (و.ت): WT 2,0، Cox6A 6,1. UCP قناة في الغشاء الداخلي للميتوكوندري تزيد نفاذية البروتونات H⁺.
**الوثيقة 4**: رسم تخطيطي للسلسلة التنفسية ودور UCP؛ مسار H⁺ المرافق لتركيب ATP، أو المرافق لتحرير الحرارة.

1. انطلاقاً من الوثيقتين 1 و 2، قارن نتائج السلالتين ثم اقترح فرضية تفسر الحماية من السمنة عند Cox6A. (1,5 ن)
2. باستغلال الوثيقة 3، استخرج الفروق بين السلالتين ثم استنتج مفعول UCP على الحرارة المحررة. (1 ن)
3. باستغلال الوثيقة 4 والمعطيات السابقة، فسّر العلاقة بين نشاط UCP والسلسلة التنفسية والحماية من السمنة عند Cox6A. تحقق من الفرضية. (2 ن)
4. اقترح حلاً ضد السمنة غير الرياضة والنظام الغذائي. (0,5 ن)`,
        correctionAr: String.raw`**التصحيح الرسمي.**

1. فئران WT تزداد وزناً بشدة (25,5 → 44,5 g) بينما تبقى Cox6A مستقرة (20,8 → 24,7 g). نشاط المعقدات CI و CII و CIII متطابق، لكن نشاط CIV منخفض بشدة عند Cox6A (0,5 مقابل 4,02). **الفرضية**: انخفاض نشاط CIV قد يحمي من السمنة برفع النفقة الطاقية.
2. عند Cox6A درجة حرارة الجسم أعلى (38 مقابل 37 °C) وكمية UCP أكبر (6,1 مقابل 2,0 و.ت). UCP تزيد تحرير الحرارة: الحرارة المنتجة أكبر.
3. انخفاض نشاط CIV يقلل تدرج H⁺ المستعمل من طرف ATP synthase. UCP الأكثر وفرة تسمح بعودة H⁺ دون تركيب ATP: تُبدد الطاقة في شكل حرارة. النفقة الطاقية ترتفع والدهون تُخزن أقل: حماية من السمنة. **الفرضية محققة.**
4. تنشيط UCP دوائياً أو رفع التوليد الحراري (التعرض للبرد المعتدل).`,
      },
      {
        questionAr: String.raw`**التمرين 2 (6 نقط): التعبير الوراثي وانتقال الصفات.**

**I. نقص تكون الميناء (Amélogénèse imparfaite).**
الأميולוגنين، الذي تفرزه الخلايا المينائية، يؤمن تمعدن الميناء. طفرة في المورثة AMELX تسبب نقص تكون الميناء.
**الوثيقة 2** (قطعة من الخيط غير المستنسخ):
الأليل العادي: … AAT CAT CCC CGT GCT …
الأليل المتحول: … AAT CAT CTC CGT GCT …
**الوثيقة 3**: الشفرة الوراثية (للاستعمال).

1. انطلاقاً من الوثيقة 1، بيّن العلاقة بروتين–صفة. (1 ن)
2. انطلاقاً من الوثيقتين 2 و 3، حدّد تسلسل ARNm وتسلسل الأحماض الأمينية لكل أليل، ثم فسّر الأصل الوراثي للمرض. (2 ن)

**II. ذبابة الخل.**
**التزاوج الأول**: إناث نقية جسم رمادي، أجنحة ذات عروق مستعرضة × ذكور نقية جسم أصفر، أجنحة بدون عروق. F1: جسم رمادي، أجنحة ذات عروق مستعرضة.
**التزاوج الثاني**: إناث نقية جسم أصفر، أجنحة بدون عروق × ذكور نقية جسم رمادي، أجنحة ذات عروق مستعرضة. F1: إناث جسم رمادي/عروق مستعرضة، ذكور جسم أصفر/بدون عروق.
3. حدّد، مع التعليل، نمط انتقال الصفتين. (1,5 ن)
4. المسافة بين المورثتين 13,4 cM. أعط النتائج المتوقعة لتزاوج أفراد F1 الناتجة عن التزاوج الأول، باستعمال شبكة التزاوج. (1,5 ن)
(استعمل G/g للون و N/n للعروق.)`,
        correctionAr: String.raw`**التصحيح الرسمي.**

1. الأميولوجنين العادي يسمح بتثبيت الكالسيوم والفوسفور وتمعدن صحيح للميناء. الأميولوجنين الشاذ يعطي تمعدناً ضعيفاً وميناء شاذاً: البروتين يحدد الصفة.
2. الخيط غير المستنسخ → ARNm متمم (T→A، A→U، C→G، G→C).
العادي: ARNm … UUA GUA GGG GCA CGA … → Leu–Val–Gly–Ala–Arg.
المتحول: ARNm … UUA GUA GAG GCA CGA … → Leu–Val–**Glu**–Ala–Arg.
الاستبدال C→T في ADN يحول الرامزة CCC إلى CTC، ومنه ARNm من GGG إلى GAG: يُعوّض الحمض الأميني Gly بـ Glu. البروتين شاذ: إنها **طفرة استبدال** (خاطئة المعنى).
3. التزاوج الأول: F1 متجانسة → الصفتان سائدتان (رمادي G، عروق N). التزاوج الثاني: الذكور F1 تشبه الأم والإناث تشبه الأب → انتقال **مرتبط بالجنس** (مورثات محمولة على X). المورثتان على X: وراثة مرتبطة بالجنس مع العبور.
4. F1: إناث G N / g n (مزواج مضاد) × ذكور G N / Y. المسافة 13,4 cM → 6,7 % لكل نوع مُركّب.
أمشاج الإناث: GN 46,6 %؛ gn 46,6 %؛ Gn 6,7 %؛ gN 6,7 %. أمشاج الذكور: GN 50 %، Y 50 %.
النتائج: إناث GN 50 %، إناث Gn 3,35 %، إناث gN 3,35 %، إناث gn 46,6 %؛ ذكور GN 46,6 %، Gn 6,7 %، gN 6,7 %، gn 46,6 % (نسب تُعدل على 100 %).`,
      },
      {
        questionAr: String.raw`**التمرين 3 (4 نقط): المحيطات و CO₂ والاحتباس الحراري.**
يشير التقرير السادس للهيئة الحكومية الدولية المعنية بتغير المناخ (GIEC) إلى ارتفاع بـ 1,1 °C منذ 1900. تخزن المحيطات 34 % من CO₂ المحرر.
**الوثيقة 1** (Gt/سنة): 1995 انبعاثات 25، امتصاص 15,5؛ 2000: 31 / 16,5؛ 2005: 36 / 17,5؛ 2010: 41 / 18,5؛ 2015: 44,5 / 19,5.
**الوثيقة 2**: خزانات الكربون (Gt): الغلاف الصخري 50 000 000؛ الغلاف المائي 39 000؛ الغلاف الجوي 760؛ المحيط الحيوي 610.
**الوثيقة 3**: تغير درجة حرارة الماء المحيطي: 1995 0,21 °C؛ 2000 0,35؛ 2005 0,47؛ 2010 0,41؛ 2015 0,81. CO₂ المذاب (mol/L) حسب درجة الحرارة: 0 °C 1,2؛ 10 °C 0,8؛ 20 °C 0,5؛ 30 °C 0,2؛ 40 °C 0.
**الوثيقة 4**: تغير الحرارة سنة 2100: السيناريو 1 (تدابير قوية) 1,5 °C؛ السيناريو 2 (تدابير متوسطة) 2,5 °C؛ السيناريو 3 (بدون تدابير) 4,4 °C. احتجاز وتخزين CO₂ يمكن أن يبلغ 2000 Gt في الرواسب العميقة.

1. احسب الفرق انبعاثات − امتصاص سنة 1995 وسنة 2015، ثم صغ إشكالية علمية. (0,75 ن)
2. باستغلال الوثيقة 2، استنتج مكان التخزين النهائي لـ CO₂. (1 ن)
3. باستغلال الوثيقة 3 والمعطيات السابقة، فسّر تغير هذا الفرق بين 1995 و 2015. (1 ن)
4. باستعمال الوثيقة 4، احسب فرق تغير الحرارة لكل سيناريو بين 2000 و 2100، ثم برّر اللجوء إلى الاحتجاز والتخزين الاصطناعي لـ CO₂. (1,25 ن)`,
        correctionAr: String.raw`**التصحيح الرسمي.**

1. 1995: 25 − 15,5 = 9,5 Gt؛ 2015: 44,5 − 19,5 = 25 Gt. الإشكالية: لماذا تزداد كمية CO₂ غير الممتصة من المحيطات بين 1995 و 2015؟
2. CO₂ المذاب يتحول إلى مادة عضوية وكلس، ثم يترسب في الرواسب. الغلاف الصخري أكبر خزان (50 000 000 Gt): التخزين النهائي يتم في **الرواسب**.
3. درجة حرارة الماء ترتفع (0,21 → 0,81 °C). لكن ذوبانية CO₂ تنقص بارتفاع الحرارة (1,2 → 0 mol/L من 0 إلى 40 °C). إذن تمتص المحيطات كمية أقل من CO₂، بينما الانبعاثات ترتفع: الفرق انبعاثات − امتصاص يكبر.
4. السيناريو 1: 1,5 °C؛ السيناريو 2: 2,5 °C؛ السيناريو 3: 4,4 °C. السيناريو 3 له الأثر الأكبر. احتجاز وتخزين 2000 Gt سيقلص الانبعاثات ويسمح بالاقتراب من السيناريو 1: هذه التقنية مبررة.`,
      },
    ],
  },
};
