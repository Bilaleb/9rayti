import type { MockExam } from "../types";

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
Ensemble 1 : 1. Dioxygène ; 2. Ca²⁺ ; 3. NADH,H⁺ ; 4. ATP.
Ensemble 2 : a. se fixe sur la troponine ; b. se fixe sur la tête de myosine ; c. accepteur final des électrons ; d. hydrolyse l'ATP ; e. transporteur d'hydrogène.`,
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
1. Enterrer les déchets dans une décharge contrôlée. 2. Brûler les déchets dans un four à haute température. 3. Fermenter les déchets organiques pour produire du biogaz. 4. Décomposer les déchets organiques pour produire des fertilisants.
a. Méthanisation ; b. Compostage ; c. Incinération ; d. Tri ; e. Enfouissement.`,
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
