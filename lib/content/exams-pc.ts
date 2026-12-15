import type { ExamArabic, MockExam } from "../types";

/**
 * Épreuves nationales de physique-chimie (filière Sciences Physiques, session normale).
 * Sujets officiels 2022, 2023 et 2024. Les corrigés donnent les résultats et le barème ;
 * les grandeurs lues sur les figures sont indiquées comme telles.
 */
export const PC_NATIONAL_EXAMS: MockExam[] = [
  {
    id: "pc-national-2022",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "Physique-Chimie · Examen national 2022 (session normale)",
      ar: "الفيزياء والكيمياء · الامتحان الوطني 2022 (الدورة العادية)",
      dar: "PC · National 2022",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 : Chimie (7 points).**

**Partie 1 : Chromage d'une plaque d'acier par électrolyse.**
On plonge une plaque d'acier dans une solution de chlorure de chrome (III) Cr³⁺ + 3Cl⁻ et on la relie à un pôle d'un générateur. L'autre pôle est relié à une électrode de graphite. On ferme K : I = 2 A circule. On observe un dégagement de O₂ au graphite et un dépôt de chrome sur la plaque.
Données : couples Cr³⁺/Cr et O₂/H₂O ; 1F = 96500 C·mol⁻¹ ; M(Cr) = 52 g·mol⁻¹.

1. Identifier l'électrode qui joue le rôle de cathode. Justifier.
2. Choisir la proposition juste.
2.1. Réaction à l'électrode de graphite :
A. 2H₂O = O₂ + 4H⁺ + 4e⁻
B. Cr³⁺ + 3e⁻ = Cr
C. 2O²⁻ = O₂ + 4e⁻
D. 2H₂O = O₂ + 2H₂.
2.2. Réaction à la plaque d'acier :
A. 2H₂O = O₂ + 4H⁺ + 4e⁻
B. Cr³⁺ + 3e⁻ = Cr
C. Cr²⁺ + 2e⁻ = Cr
D. 2H₂O = O₂ + 2H₂.
3. L'électrolyse dure Δt = 2 h. Déterminer la masse de chrome déposée.

**Partie 2 : Solution aqueuse d'acide propanoïque C₂H₅–COOH.**
On prépare une solution Sa de concentration Ca = 5·10⁻² mol·L⁻¹ ; pH = 3,1.
1.1. Écrire l'équation de la réaction de l'acide propanoïque avec l'eau.
1.2. Calculer le taux d'avancement final τ. Conclure.
1.3. Exprimer puis calculer le quotient de réaction à l'équilibre Qr,éq.
1.4. En déduire le pKa du couple C₂H₅COOH/C₂H₅COO⁻.
2. On dose Va = 20,0 mL de Sa par une solution de soude Sb de concentration Cb = 5·10⁻² mol·L⁻¹ (dosage pH-métrique).
2.1. Écrire l'équation de la réaction de dosage.
2.2. Déterminer graphiquement le volume équivalent VbE.
2.3. Vérifier la valeur de Ca.
2.4. Sa a été préparée en diluant 10 fois une solution S₀. Déterminer la masse d'acide propanoïque pur dissous dans 1 L de S₀ (M = 74 g·mol⁻¹).
2.5. Pour Vb = 5 mL, déterminer le pourcentage de la forme acide dans le mélange.`,
        points: 7,
        solution: String.raw`**Corrigé (barème : 4 pts partie 1 · 3 pts partie 2).**

1. La cathode est l'électrode où se produit la **réduction** : c'est la **plaque d'acier** (dépôt de chrome). Le graphite est l'anode (oxydation de l'eau). (0,5)
2.1. **A** : 2H₂O = O₂ + 4H⁺ + 4e⁻. (0,5)
2.2. **B** : Cr³⁺ + 3e⁻ = Cr. (0,5)
3. Q = I·Δt = 2 × 7200 = 14 400 C ; n(e⁻) = 14 400/96 500 = 0,149 mol ; n(Cr) = 0,149/3 = 4,97·10⁻² mol ; m = 4,97·10⁻² × 52 ≈ **2,59 g**. (0,75)

1.1. C₂H₅COOH + H₂O ⇌ C₂H₅COO⁻ + H₃O⁺. (0,5)
1.2. [H₃O⁺] = 10⁻³·¹ = 7,9·10⁻⁴ mol·L⁻¹ ; τ = 7,9·10⁻⁴/5·10⁻² = **1,6 %** : l'acide est **faiblement dissocié**. (0,75)
1.3. Qr,éq = [H₃O⁺]²/(Ca − [H₃O⁺]) = (7,9·10⁻⁴)²/(4,92·10⁻²) ≈ **1,3·10⁻⁵**. (0,75)
1.4. pKa = −log Qr,éq ≈ **4,9**. (0,5)
2.1. C₂H₅COOH + HO⁻ → C₂H₅COO⁻ + H₂O. (0,5)
2.2. La courbe dpH/dVb passe par un maximum : **VbE = 20 mL** (à lire sur la figure 2). (0,25)
2.3. À l'équivalence Ca·Va = Cb·VbE ⇒ Ca = 5·10⁻² × 20/20 = **5·10⁻² mol·L⁻¹** : valeur vérifiée. (0,5)
2.4. C₀ = 10 × Ca = 0,5 mol·L⁻¹ ⇒ m = 0,5 × 74 = **37 g** dans 1 L. (0,5)
2.5. Pour Vb = 5 mL, pH = 4,4 : pH = pKa + log([base]/[acide]) ⇒ [acide]/([acide]+[base]) = 1/(1+10^(pH−pKa)) = 1/(1+10⁻⁰·⁵) ≈ **76 %** d'acide. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 2 (3,5 points).**

**Partie 1 : Célérité des ondes sonores dans l'air.**
Un émetteur E et un récepteur R d'ondes sonores sont distants de L = 85 cm. Un système d'acquisition visualise le signal émis (a) et le signal reçu (b).

1. Répondre par vrai ou faux.
1.1. L'onde sonore est une onde transversale.
1.2. L'onde sonore ne se propage pas dans le vide.
2. Déterminer la durée Δt mise par le signal pour arriver au récepteur.
3. Calculer la célérité v des ondes sonores dans l'air.

**Partie 2 : Désintégration de l'iode 131.**
L'iode ¹³¹₅₃I est radioactif β⁻ ; il donne un noyau ᴬ_Z X.
Données : m(¹³¹₅₃I) = 130,906125 u ; m(ᴬ_Z X) = 130,905082 u ; m(β⁻) = 5,48580·10⁻⁴ u ; 1 u = 931,5 MeV·c⁻².

1. Écrire l'équation de désintégration et identifier X.
2. Calculer l'énergie |ΔE| libérée par la désintégration d'un noyau, en MeV.
3. On injecte une dose d'activité a₀ à t = 0 ; la courbe a(t) donne : 4,0·10⁶ Bq à t = 0 ; 1,9·10⁶ Bq à 8 j ; 1,0·10⁶ Bq à 14 j.
3.1. Déterminer graphiquement la demi-vie t₁/₂.
3.2. Calculer le nombre N₀ de noyaux à t = 0.
3.3. Déterminer, en jours, l'instant t₁ où 95 % des noyaux se sont désintégrés.`,
        points: 3.5,
        solution: String.raw`**Corrigé (barème).**

1.1. **Faux** : l'onde sonore est **longitudinale** (compression–dilatation de l'air). (0,25)
1.2. **Vrai** : une onde mécanique a besoin d'un milieu matériel. (0,25)
2. Le décalage entre les signaux (a) et (b) donne **Δt ≈ 2,5 ms**. (0,25)
3. v = L/Δt = 0,85/2,5·10⁻³ ≈ **340 m·s⁻¹**. (0,5)

1. ¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e : le noyau X est le **xénon 131**. (0,25)
2. Δm = m(Xe) + m(e⁻) − m(I) = 130,905082 + 5,4858·10⁻⁴ − 130,906125 = −4,944·10⁻⁴ u ⇒ |ΔE| = 4,944·10⁻⁴ × 931,5 ≈ **0,46 MeV**. (0,5)
3.1. L'activité est divisée par 2 en 8 jours : **t₁/₂ = 8 jours**. (0,25)
3.2. λ = ln2/t₁/₂ = 0,693/(8 × 86 400) = 1,00·10⁻⁶ s⁻¹ ; N₀ = a₀/λ = 4,0·10⁶/1,00·10⁻⁶ ≈ **3,99·10¹² noyaux**. (0,5)
3.3. N = 0,05 N₀ ⇒ t₁ = t₁/₂·log₂(20) = 8 × 4,32 ≈ **34,6 jours**. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 3 (4,5 points).**

**1. Réponse d'un dipôle RC à un échelon de tension.**

Montage : générateur de f.é.m. E, condensateur de capacité C, bobine (L, r), conducteur ohmique R, interrupteur à deux positions. À t = 0, K en position (1). Les courbes (C₁) et (C₂) donnent uC(t) et i(t) ; (T) est la tangente à (C₁) en t = 0. On lit uC(∞) = 12 V, i(0) = 12 mA.

1.1. Montrer que duC/dt + uC/(RC) = E/(RC).

1.2.1. Établir l'expression de i(t) en fonction de E, R, C et t.

1.2.2. Déterminer la valeur de R.

1.2.3. Montrer que C = 50 µF.

**2. Oscillations libres dans un circuit RLC série.**

Le condensateur (C = 50 µF) chargé se décharge dans la bobine (L, r) à t = 0.

2.1.1. Montrer que d²uC/dt² + uC/(LC) = 0.

2.1.2. Choisir, parmi (C₁), (C₂) et (C₃), la courbe de uC(t) quand r est négligeable. Justifier.

2.1.3.a. Donner l'expression de T₀ en fonction de L et C.

2.1.3.b. Montrer que L = 0,05 H (on prend π² = 10).

**2.2. Deuxième cas : r n'est pas négligeable.** La figure 4 donne uC(t) et i(t).

2.2.1. Écrire l'expression de l'énergie totale Et du circuit en fonction de C, uC(t), L et i(t).

2.2.2. En exploitant la figure 4, trouver l'énergie ΔE dissipée dans le circuit entre t₀ = 0 et t₁ = 9 ms.`,
        points: 4.5,
        solution: String.raw`**Corrigé (barème).**

1.1. Loi des mailles : E = uR + uC = R·i + uC avec i = C·duC/dt ⇒ **RC·duC/dt + uC = E**, soit duC/dt + uC/(RC) = E/(RC). (0,25)

1.2.1. uC(t) = E(1 − e^(−t/RC)) ⇒ i(t) = C·duC/dt = **(E/R)·e^(−t/RC)**. (0,5)

1.2.2. À t = 0 : i(0) = E/R = 12 mA ⇒ R = 12/0,012 = **1,0 kΩ**. (0,5)

1.2.3. À t = τ, uC = 0,63·E = 7,56 V : la lecture de (C₁) donne τ ≈ 50 ms ⇒ C = τ/R = 0,05/1000 = **50 µF**. (0,5)

2.1.1. uC + L·di/dt = 0 avec i = C·duC/dt ⇒ **LC·d²uC/dt² + uC = 0**. (0,5)

2.1.2. Si r est négligeable, les oscillations sont **sinusoïdales** : c'est la courbe **(C₁)** (amplitude constante, période 10 ms). (0,5)

2.1.3.a. **T₀ = 2π√(LC)**. (0,25)

2.1.3.b. T₀ = 10 ms ⇒ L = T₀²/(4π²C) = (10⁻²)²/(40 × 50·10⁻⁶) = **0,05 H**. (0,5)

2.2.1. **Et = ½C·uC²(t) + ½L·i²(t)**. (0,5)

2.2.2. À t₀ = 0 : uC = 12 V et i = 0 ⇒ E₀ = ½ × 50·10⁻⁶ × 12² = 3,6·10⁻³ J. À t₁ = 9 ms (lecture de la figure 4) : uC ≈ 6 V et i ≈ 140 mA ⇒ E₁ = ½ × 50·10⁻⁶ × 6² + ½ × 0,05 × 0,14² ≈ 1,39·10⁻³ J. **ΔE = |E₁ − E₀| ≈ 2,21·10⁻³ J**, dissipée par effet Joule dans r. (0,75)`,
      },
      {
        prompt: String.raw`**Exercice 4 (5 points).** Les deux parties sont indépendantes.

**Partie 1 : Chute d'une bille dans de l'huile de ricin.**
Une bille d'acier de masse m = 10 g et de masse volumique ρa = 7,8 g·cm⁻³ est lâchée sans vitesse dans l'huile de ricin (masse volumique ρr, g = 10 m·s⁻²). Forces : poids, poussée d'Archimède Fa = ρr·V·g, frottement fluide F = −k·v. La courbe v(t) tend vers la vitesse limite 0,88 m·s⁻¹.
1. La courbe présente deux zones : attribuer à chacune son régime.
2. Montrer que dv/dt + (1/τ)v = g(1 − ρr/ρa), avec τ = m/k.
3.1. Déterminer graphiquement τ puis k.
3.2. Donner la vitesse limite Vℓ.
4. Exprimer ρr en fonction de τ, g, ρa et Vℓ, puis calculer sa valeur.

**Partie 2 : Mouvement d'un satellite artificiel.**
Satellite S de masse ms en orbite circulaire de rayon r = RT + h₁, h₁ = 1000 km.
Données : MT = 5,97·10²⁴ kg ; RT = 6380 km ; G = 6,67·10⁻¹¹ N·m²·kg⁻².
1.1. Choisir l'expression juste de la force gravitationnelle :
A. G·MT·ms/h₁²
B. G·MT·ms/(RT+h₁)²
C. G·MT·ms/RT²
D. G·(MT·ms)²/(RT+h₁)².
1.2. Montrer que v = √(G·MT/(RT+h₁)).
1.3. Vérifier que T₁ ≈ 1,75 h.
2. Sur une autre orbite de période T₂ = 24 h, déterminer l'altitude h₂ (3ᵉ loi de Kepler).`,
        points: 5,
        solution: String.raw`**Corrigé (barème).**

1. Première zone : **régime transitoire** (la vitesse augmente) ; deuxième zone : **régime permanent** (v = Vℓ constante). (0,5)
2. 2ᵉ loi de Newton : m·dv/dt = m·g − ρr·V·g − k·v. Avec m = ρa·V : dv/dt = g(1 − ρr/ρa) − (k/m)v ⇒ **dv/dt + (1/τ)v = g(1 − ρr/ρa)**, τ = m/k. (0,75)
3.1. La tangente à l'origine coupe l'asymptote v = Vℓ à t = τ : **τ ≈ 0,10 s** ⇒ k = m/τ = 10·10⁻³/0,10 = **0,10 kg·s⁻¹**. (0,5)
3.2. **Vℓ = 0,88 m·s⁻¹**. (0,25)
4. En régime permanent : Vℓ/τ = g(1 − ρr/ρa) ⇒ **ρr = ρa(1 − Vℓ/(g·τ))** = 7,8(1 − 0,88/1,0) ≈ **0,94 g·cm⁻³**. (0,75)
1.1. **B**. (0,25)
1.2. m·v²/r = G·MT·ms/r² ⇒ **v = √(G·MT/(RT+h₁))**. (0,5)
1.3. r = 7,38·10⁶ m ⇒ v = √(3,98·10¹⁴/7,38·10⁶) ≈ 7,35·10³ m·s⁻¹ ; T₁ = 2πr/v ≈ 6,3·10³ s ≈ **1,75 h**. (0,5)
2. T²/r³ = 4π²/(G·MT) ⇒ r₂ = (G·MT·T₂²/4π²)^(1/3) ≈ 4,22·10⁷ m ⇒ **h₂ ≈ 3,6·10⁴ km**. (0,75)`,
      },
    ],
  },
  {
    id: "pc-national-2023",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "Physique-Chimie · Examen national 2023 (session normale)",
      ar: "الفيزياء والكيمياء · الامتحان الوطني 2023 (الدورة العادية)",
      dar: "PC · National 2023",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 : Chimie (7 points).** Réactions de l'acide éthanoïque.

**1. Solution aqueuse d'acide éthanoïque.**
Solution Sa de concentration Ca = 5·10⁻² mol·L⁻¹ ; pH = 3,05.
1.1. Écrire l'équation de la réaction avec l'eau.
1.2. En s'aidant du tableau d'avancement, montrer que α(CH₃COOH) = 1 − τ, puis calculer α.
1.3. Montrer que pKa1(CH₃COOH/CH₃COO⁻) = 4,79.

**2. Réaction avec l'ion méthanoate.**
On mélange V₁ de Sa avec V₂ = V₁ de méthanoate de sodium Na⁺ + HCOO⁻ de concentration Ca.
2.1. Écrire l'équation de la réaction.
2.2. Exprimer Qr,éq en fonction de Ka1 et Ka2, puis calculer sa valeur (pKa2 = 3,75).
2.3. Exprimer le pH du mélange en fonction de pKa1 et pKa2, puis calculer sa valeur.

**3. Estérification avec le méthanol.**
Deux mélanges équimolaires : n₀(CH₃COOH) = n₀(CH₃OH) = 0,9 mol. Les courbes C₁ et C₂ donnent n_a(t) ; l'une correspond à un mélange avec catalyseur.
3.1. Écrire l'équation avec les formules semi-développées.
3.2. Indiquer, en justifiant, la courbe du mélange avec catalyseur.
3.3. Déterminer la composition du mélange à l'équilibre.
3.4. Trouver t₁/₂ pour la courbe C₂.
3.5. Calculer le rendement de la transformation.
3.6. À l'équilibre on ajoute 0,1 mol d'acide éthanoïque (K = 4). Trouver la nouvelle valeur du rendement.`,
        points: 7,
        solution: String.raw`**Corrigé (barème).**

1.1. CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺. (0,5)
1.2. Le tableau d'avancement donne n(CH₃COOH)éq = C·V(1 − τ) et la somme des deux formes vaut C·V, donc **α = 1 − τ**. [H₃O⁺] = 10⁻³·⁰⁵ = 8,9·10⁻⁴ mol·L⁻¹ ; τ = 8,9·10⁻⁴/5·10⁻² = 1,78·10⁻² ⇒ **α = 0,982**. (0,75)
1.3. Ka1 = [H₃O⁺]²/(Ca − [H₃O⁺]) = (8,9·10⁻⁴)²/4,91·10⁻² = 1,6·10⁻⁵ ⇒ **pKa1 = 4,79**. (0,5)
2.1. CH₃COOH + HCOO⁻ ⇌ CH₃COO⁻ + HCOOH. (0,75)
2.2. Qr,éq = Ka1/Ka2 = 10⁻⁴·⁷⁹/10⁻³·⁷⁵ = 10⁻¹·⁰⁴ ≈ **9,1·10⁻²**. (0,75)
2.3. pH = ½(pKa1 + pKa2) = ½(4,79 + 3,75) ≈ **4,27**. (0,5)
3.1. CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O : **éthanoate de méthyle**. (0,5)
3.2. Le catalyseur accélère la réaction sans changer l'état final : la courbe qui descend le plus vite vers la même limite est **C₁**. (0,5)
3.3. À l'équilibre, la lecture donne n_a,éq = 0,30 mol ⇒ x_f = 0,60 mol ; mélange : **0,30 mol d'acide, 0,30 mol de méthanol, 0,60 mol d'ester et 0,60 mol d'eau**. (0,5)
3.4. À t₁/₂, x = x_f/2 = 0,30 mol, donc n_a = 0,90 − 0,30 = 0,60 mol : la lecture donne **t₁/₂ ≈ 3,5 h**. (0,5)
3.5. r = x_f/n₀ = 0,60/0,90 = **0,67 soit 67 %**. (0,75)
3.6. Avec K = 4 et 0,1 mol d'acide ajoutée : K = (0,6 + x)²/[(0,4 − x)(0,3 − x)] = 4 ⇒ 3x² − 4x + 0,12 = 0 ⇒ x ≈ 0,03 mol (l'autre racine 1,3 mol est exclue). r' = (0,6 + 0,03)/(0,6 + 0,3) ≈ **0,70 soit 70 %**. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 2 (2,5 points).** Tritium.

Données : M(³₁H) = 3 g·mol⁻¹ ; N_A = 6,02·10²³ mol⁻¹ ; t₁/₂ = 12,32 ans ; 1 an = 3,16·10⁷ s.
Énergies de liaison : E(²₁H) = 2,366 MeV ; E(³₁H) = 8,475 MeV ; E(⁴₂He) = 28,296 MeV.

**1. Désintégration du tritium.** Le tritium est émetteur β⁻ ; le noyau formé est un isotope de l'hélium.
1.1. Choisir l'affirmation juste :
A. ³₂He a un nombre de masse égal à 5.
B. La radioactivité β⁻ est caractéristique des noyaux très lourds.
C. Au bout de t = 2t₁/₂, les noyaux désintégrés représentent 25 % du nombre initial.
D. La masse d'un noyau est égale à la somme des masses de ses nucléons.
E. Lors d'une fission nucléaire, de la masse est convertie en énergie.
1.2. Écrire l'équation de désintégration.
1.3. Établir la relation entre t₁/₂ et λ.
1.4. À t = 0, m₀ = 2 µg. Calculer l'activité a₁ à l'instant où 90 % des noyaux sont désintégrés.

**2. Fusion deutérium + tritium → hélium 4 + neutron.**
2.1. Répondre par vrai ou faux en justifiant : a. l'énergie à fournir pour dissocier un noyau de tritium au repos en ses nucléons est 8,475 MeV ; b. le tritium est plus stable que le deutérium.
2.2. Calculer, en MeV, l'énergie libérée par la fusion d'un noyau de tritium et d'un noyau de deutérium.`,
        points: 2.5,
        solution: String.raw`**Corrigé (barème).**

1.1. **E**. (A : le nombre de masse de ³₂He est 3 ; B : β⁻ concerne les noyaux riches en neutrons, même légers ; C : à 2t₁/₂, 75 % des noyaux sont désintégrés ; D : la masse d'un noyau est inférieure à la somme des masses des nucléons — défaut de masse.) (0,5)
1.2. ³₁H → ³₂He + ⁰₋₁e. (0,25)
1.3. N(t) = N₀·e^(−λt) et N(t₁/₂) = N₀/2 ⇒ e^(−λt₁/₂) = ½ ⇒ **t₁/₂ = ln2/λ**. (0,25)
1.4. Étape 1 : N₀ = (m₀/M)·N_A = (2·10⁻⁶/3) × 6,02·10²³ ≈ 4,01·10¹⁷ noyaux.
Étape 2 : λ = ln2/t₁/₂ = 0,693/(12,32 × 3,16·10⁷) ≈ 1,78·10⁻⁹ s⁻¹ (soit a₀ = λN₀ ≈ 7,15·10⁸ Bq).
Étape 3 : à 90 % désintégrés, il reste 10 % des noyaux : N₁ = 0,1 N₀ ≈ 4,01·10¹⁶.
Étape 4 : a₁ = λN₁ = 0,1·λ·N₀ ≈ **7,15·10⁷ Bq**. (0,5)
(Le corrigé officiel écrit bien a₁ = 0,1·λ·N₀, mais sa ligne de calcul donne 7,15·10⁸ Bq : cette valeur est a₀, l'activité à t = 0. Il manque le facteur 0,1.)
2.1.a. **Vrai** : E(³₁H) = 8,475 MeV est l'énergie de liaison, donc l'énergie à fournir pour le dissocier. (0,25)
2.1.b. **Vrai** : E/A = 8,475/3 = 2,83 MeV par nucléon pour ³₁H contre 2,366/2 = 1,18 MeV pour ²₁H : le tritium est plus stable. (0,25)
2.2. E_lib = E(⁴₂He) − E(²₁H) − E(³₁H) = 28,296 − 2,366 − 8,475 = **17,455 MeV**. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 3 (5 points).**

**1. Réponse d'un dipôle RL à un échelon de tension.**
E = 24 V ; R ; bobine (L, r ≈ 0) ; K fermé à t = 0. La courbe i(t) tend vers 48 mA ; la tangente (T) à l'origine coupe l'asymptote en t = 2 ms.
1.1. Établir l'équation différentielle vérifiée par i(t).
1.2.1. i(t) = A + B·e^(−t/τ) : déterminer A et B en fonction de E et R.
1.2.2. Montrer que L = 1 H.
1.3. Donner l'expression numérique de la tension uL(t) aux bornes de la bobine.

**2. Circuit oscillant LC.** La bobine (L = 1 H) est associée à un condensateur C chargé par E₀.
2.1. Établir l'équation différentielle vérifiée par uC(t).
2.2.1. Trouver la valeur de C (on prend π² = 10, T₀ = 2 ms ; uC max = 10 V).
2.2.2. Trouver l'énergie magnétique emmagasinée dans la bobine à t = 1,8 ms, instant où uC = 8 V.

**3. Modulation d'amplitude.** u(t) = A(1 + m·cos(2πf_s·t))·cos(2πf_p·t).
3.1. Choisir la bonne proposition :
A. f_s = 4 kHz
B. f_p = 4 kHz
C. f_s = 100 Hz
D. f_p = 200 Hz.
3.2. Répondre par vrai ou faux en justifiant : a. m = 0,4 ; b. la composante continue vaut U₀ = 2 V.
3.3. Représenter l'allure du spectre de fréquences du signal modulé.`,
        points: 5,
        solution: String.raw`**Corrigé (barème).**

1.1. E = R·i + L·di/dt ⇒ **di/dt + (R/L)i = E/L**. (0,25)
1.2.1. En régime permanent i = E/R ; à t = 0, i = 0 ⇒ **A = E/R et B = −E/R**. (0,5)
1.2.2. i(∞) = I₀ = 48 mA ⇒ R = E/I₀ = 24/48·10⁻³ = 500 Ω ; la tangente atteint l'asymptote à t = τ = 2 ms ⇒ L = R·τ = 500 × 2·10⁻³ = **1 H**. (0,5)
1.3. uL = L·di/dt = E·e^(−t/τ) ⇒ **uL(t) = 24·e^(−500t) V** (t en s). (0,5)
2.1. uC + L·di/dt = 0 avec i = C·duC/dt ⇒ **d²uC/dt² + uC/(LC) = 0**. (0,25)
2.2.1. T₀ = 2π√(LC) ⇒ C = T₀²/(4π²L) = (2·10⁻³)²/(40 × 1) = **10⁻⁷ F = 0,1 µF**. (0,5)
2.2.2. Em(t) = ET − Ee(t) = ½C(uC max² − uC²) = ½ × 10⁻⁷ × (10² − 8²) = **1,8·10⁻⁶ J**. (0,75)
3.1. **B** : T_s = 5 ms ⇒ f_s = 200 Hz et T_s = 20·T_p ⇒ f_p = 20 × 200 = **4 kHz**. (0,5)
3.2.a. **Faux** : Umax = 6 V et Umin = 2 V ⇒ m = (6 − 2)/(6 + 2) = **0,5**. (0,5)
3.2.b. **Faux** : U₀ = (Umax + Umin)/2 = (6 + 2)/2 = **4 V**. (0,25)
3.3. Trois raies : f_p (amplitude U₀) et f_p ± f_s (amplitude m·U₀/2). (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 4 (5,5 points).** Les deux parties sont indépendantes.

**Partie 1 : Chute d'une balle.**
Balle (m = 80 g, g = 10 m·s⁻²) lancée verticalement vers le haut depuis O avec V₀ = 12 m·s⁻¹. Repère (O, k) vertical ascendant.
1.1. En appliquant la 2ᵉ loi de Newton, déterminer les équations horaires vz(t) et z(t) en chute libre.
1.2.1. Déterminer la hauteur maximale h atteinte.
1.2.2. Déterminer la valeur algébrique vOZ de la vitesse au passage vers le bas par O.
2. À partir du passage par O vers le bas (nouvelle origine des dates), la balle subit en plus un frottement F = −λ·v avec λ = 0,12 S.I.
2.1. Montrer que dvz/dt + (1/τ)vz + g = 0.
2.2. Déduire la norme de la vitesse limite.
2.3. Par la méthode d'Euler, déterminer vz(ti) sachant que a(tᵢ₋₁) = −5 m·s⁻² et Δt = 66 ms.

**Partie 2 : Mouvement d'une balançoire.**
Pendule de masse m, tige de longueur ℓ = 2,4 m, moment d'inertie J_Δ = m·ℓ². On lâche sans vitesse avec θ₀ = 9°. g = 10 m·s⁻² ; cos θ ≈ 1 − θ²/2.
1. Montrer que Epp = ½·m·g·ℓ·θ² pour les faibles amplitudes.
2.1. Déterminer la vitesse angulaire maximale θ̇max.
2.2. Établir l'équation différentielle du mouvement.
3. Calculer la période propre du pendule.`,
        points: 5.5,
        solution: String.raw`**Corrigé (barème).**

1.1. m·dvz/dt = −m·g ⇒ **vz(t) = −10t + 12** et **z(t) = −5t² + 12t** (SI). (0,75)
1.2.1. vz = 0 à t = 1,2 s ⇒ h = z(1,2) = **7,2 m**. (0,5)
1.2.2. vz = 0 à t = 1,2 s, retour en O à t = 2,4 s ⇒ **vOZ = −12 m·s⁻¹**. (0,5)
2.1. m·dvz/dt = −m·g − λ·vz ⇒ **dvz/dt + (λ/m)vz + g = 0** avec τ = m/λ = 0,667 s. (0,5)
2.2. En régime permanent : vz,lim = −g·τ = −10 × 0,667 ⇒ **|vlim| ≈ 6,7 m·s⁻¹**. (0,25)
2.3. Équation : a + (λ/m)v + g = 0 ⇒ v(tᵢ₋₁) = −(m/λ)(a + g) = −(0,08/0,12)(5 + 10) = −10 m·s⁻¹ ; puis v(tᵢ) = v(tᵢ₋₁) + a·Δt ⇒ **vz(tᵢ) ≈ −9,67 m·s⁻¹**. (0,75)
1. Epp = m·g·ℓ(1 − cos θ) ≈ m·g·ℓ·θ²/2 = **½m·g·ℓ·θ²**. (0,5)
2.1. Conservation de Em : ½J_Δ·θ̇max² = ½m·g·ℓ·θ₀² ⇒ θ̇max = θ₀·√(g/ℓ) = 0,157 × √(10/2,4) ≈ **0,32 rad·s⁻¹**. (0,5)
2.2. ½mℓ²θ̇² + ½mgℓθ² = cte ; dérivée : mℓ²θ̇θ̈ + mgℓθθ̇ = 0 ⇒ **θ̈ + (g/ℓ)θ = 0**. (0,75)
3. T₀ = 2π√(ℓ/g) = 2π√(2,4/10) ≈ **3,08 s**. (0,5)`,
      },
    ],
  },
  {
    id: "pc-national-2024",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "Physique-Chimie · Examen national 2024 (session normale)",
      ar: "الفيزياء والكيمياء · الامتحان الوطني 2024 (الدورة العادية)",
      dar: "PC · National 2024",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 : Chimie (7 points).** La vitamine C (acide ascorbique C₆H₈O₆).

**Partie 1 : Suivi temporel de la dégradation dans un jus d'orange.**
Solution (S) de volume V = 200 mL exposée à l'air. La figure 1 donne x(t) ; (T) est la tangente au point d'abscisse t₁ = 60 h.
1. Vrai ou faux (sans justification) : a. la concentration initiale des réactifs est un facteur cinétique ; b. l'évolution est toujours terminée au bout de 2 t₁/₂ ; c. plus les chocs efficaces sont nombreux, plus la réaction est rapide.
2. Déterminer graphiquement t₁/₂.
3. Déterminer la vitesse volumique de la réaction à t₁, en mmol·L⁻¹·h⁻¹.

**Partie 2 : Dosage pH-métrique.**
Un comprimé de 250 mg d'acide ascorbique a été laissé à l'air. On le dissout dans l'eau : solution Sa de volume V_Sa = 50,0 mL et de concentration CA. On dose VA = 15,0 mL de Sa par une solution de soude de concentration CB = 1,50·10⁻² mol·L⁻¹ ; seule la réaction acido-basique AH + HO⁻ est prise en compte. M(AH) = 176 g·mol⁻¹ ; Ke = 10⁻¹⁴.
1. Écrire l'équation de la réaction de dosage.
2. Déterminer graphiquement le volume équivalent VBE.
3. Déterminer la valeur de CA.
4. En déduire la masse m restante de vitamine C dans le comprimé.
5.1. Établir l'expression du pKa du couple AH/A⁻ en fonction du pH et des concentrations à l'équilibre.
5.2. Pour 0 < VB < VBE, montrer que [AH]éq/[A⁻]éq = (VBE − VB)/VB.
5.3. Pour VB = 8,5 mL, en déduire la valeur du pKa.
5.4. Déterminer la constante d'équilibre K de la réaction de dosage.`,
        points: 7,
        solution: String.raw`**Corrigé (barème).**

1. a. **Vrai** ; b. **Faux** (l'état final n'est pas atteint en 2 t₁/₂, seul l'avancement est proche de 75 %) ; c. **Vrai**. (0,75)
2. L'avancement atteint la moitié de sa valeur finale à **t₁/₂ = 24 h** (lecture de la figure 1). (0,5)
3. v = (1/V)·dx/dt : la pente de (T) divisée par V donne **v(t₁) = 1,25·10⁻² mmol·L⁻¹·h⁻¹**. (1 pt)
1. AH(aq) + HO⁻(aq) → A⁻(aq) + H₂O. (0,5)
2. Le maximum de dpH/dVB donne **VBE = 25 mL** (lecture de la figure 2). (0,5)
3. CA = CB·VBE/VA = 1,50·10⁻² × 25/15,0 = **2,5·10⁻² mol·L⁻¹**. (0,5)
4. n = CA × V_Sa = 2,5·10⁻² × 0,050 = 1,25·10⁻³ mol ⇒ m = 1,25·10⁻³ × 176 ≈ **0,22 g = 220 mg** : environ 12 % de la vitamine C s'est dégradée. (0,75)
5.1. Ka = [H₃O⁺][A⁻]/[AH] ⇒ **pKa = pH + log([AH]/[A⁻])**. (0,5)
5.2. À l'équivalence nAH = CB·VBE. Pour VB versé : nAH = CB(VBE − VB) et nA⁻ = CB·VB ⇒ **[AH]/[A⁻] = (VBE − VB)/VB**. (0,75)
5.3. VB = 8,5 mL ⇒ [AH]/[A⁻] = (25 − 8,5)/8,5 = 1,94 et pH ≈ 3,8 ⇒ pKa = 3,8 + log 1,94 ≈ **4,09**. (0,75)
5.4. K = Ka/Ke = 10⁻⁴·⁰⁹/10⁻¹⁴ = **8,13·10⁹** : la réaction est totale. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 2 (2,5 points).** Propagation d'un signal à la surface de l'eau.

Un caillou jeté en O dans une cuve d'eau de profondeur h crée une onde circulaire.
1. Choisir la proposition juste :
A. Une onde progressive périodique est caractérisée par sa célérité.
B. Un milieu est dispersif si la célérité de l'onde dépend de sa période T.
C. Lors de la diffraction dans un même milieu, la célérité de l'onde est modifiée.
D. Les ondes mécaniques progressives peuvent se propager dans le vide.
2. Le tableau donne les rayons du front d'onde : à t = 0, r = 0 ; à t₁, r₁ = 14 cm ; à t₂ = t₁ + 1,5 s, r₂ = 56 cm.
2.1. Déterminer la célérité v de l'onde.
2.2. En déduire la valeur de t₂.
3. On estime v = √(g·h) avec g = 9,8 m·s⁻².
3.1. Vérifier l'homogénéité de cette relation par les équations aux dimensions.
3.2. Calculer h.`,
        points: 2.5,
        solution: String.raw`**Corrigé (barème).**

1. **B**. (0,5)
2.1. v = (r₂ − r₁)/(t₂ − t₁) = (0,56 − 0,14)/1,5 = **0,28 m·s⁻¹**. (0,5)
2.2. t₂ = r₂/v = 0,56/0,28 = **2,0 s** (donc t₁ = 0,5 s). (0,5)
3.1. [g·h] = L·T⁻²·L = L²·T⁻² ⇒ √(g·h) a la dimension d'une vitesse : relation **homogène**. (0,5)
3.2. h = v²/g = 0,28²/9,8 ≈ **8,0·10⁻³ m = 8 mm**. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 3 (2 points).** Désintégration de l'iridium 192.

L'iridium ¹⁹²₇₇Ir donne du platine ¹⁹²₇₈Pt et une particule chargée, avec émission γ. t₁/₂ = 74 jours = 6,3936·10⁶ s.
1. Déterminer la composition du noyau d'iridium 192.
2. Écrire l'équation de désintégration et préciser son type.
3. À t = 0, on implante une source d'activité a₀ = 1,08·10⁻² Bq.
3.1. Calculer N₀, le nombre de noyaux à t = 0.
3.2. Déterminer le nombre Nd de noyaux désintégrés au bout de deux ans (Δt = 730 jours). Commenter.`,
        points: 2,
        solution: String.raw`**Corrigé (barème).**

1. 77 protons et 192 − 77 = **115 neutrons**. (0,5)
2. ¹⁹²₇₇Ir → ¹⁹²₇₈Pt + ⁰₋₁e + γ : désintégration **β⁻** (Z augmente de 1). (0,5)
3.1. λ = ln2/t₁/₂ = 0,693/6,3936·10⁶ = 1,084·10⁻⁷ s⁻¹ ; N₀ = a₀/λ = 1,08·10⁻²/1,084·10⁻⁷ ≈ **9,96·10⁴ noyaux**. (0,5)
3.2. Δt = 730 j ≈ 9,87 t₁/₂ ⇒ N = N₀·2⁻⁹·⁸⁷ ≈ 100 noyaux ; Nd = N₀ − N ≈ **9,95·10⁴ noyaux** : presque tous les noyaux sont désintégrés, la source n'est plus active. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 4 (3,5 points).** Électricité.

**1. Décharge d'un condensateur dans un dipôle RL.**
C = 0,22 nF ; bobine (L, r) ; R = R₀ ; K fermé à t = 0. La figure 2 donne uC(t) : oscillations amorties.
1.1. Expliquer, du point de vue énergétique, l'amortissement observé.
1.2. Établir l'équation différentielle vérifiée par uC(t).
1.3. Indiquer, en justifiant, dans quel dipôle est principalement emmagasinée l'énergie totale à t₁ puis à t₂.
1.4. Calculer l'énergie dissipée par effet Joule entre t = 0 et t₂.

**2. Réponse d'un dipôle RL à un échelon de tension.**
E = 6 V ; bobine (L, r) ; R = R₁ ; K fermé à t = 0. La figure 4 donne di/dt en fonction de i.
2.1. Montrer que di/dt = −((R₁ + r)/L)·i + E/L.
2.2.1. Vérifier que L = 2 mH.
2.2.2. Déterminer la constante de temps τ du circuit.`,
        points: 3.5,
        solution: String.raw`**Corrigé (barème).**

1.1. À chaque oscillation, une partie de l'énergie du condensateur et de la bobine est **dissipée par effet Joule** dans r et R₀ : l'amplitude de uC diminue. (0,25)
1.2. uC + L·di/dt + r·i = 0 avec i = C·duC/dt (et R₀ en série) ⇒ **LC·d²uC/dt² + (r + R₀)C·duC/dt + uC = 0**. (0,5)
1.3. À t₁, uC ≈ 0 et |i| est maximale : l'énergie est surtout **dans la bobine**. À t₂, i ≈ 0 et uC est maximale : elle est surtout **dans le condensateur**. (0,5)
1.4. E = ½C·uC²(0) − ½C·uC²(t₂), avec les relevés de la figure 2 (uC(0) et uC(t₂)) ⇒ **Ejt = 1,83·10⁻⁹ J**. (0,75)
2.1. E = (R₁ + r)i + L·di/dt ⇒ **di/dt = −((R₁ + r)/L)i + E/L**. (0,5)
2.2.1. La droite di/dt = f(i) a pour ordonnée à l'origine E/L = 3000 A·s⁻¹ et pour pente −(R₁ + r)/L. E/L = 3000 ⇒ L = 6/3000 = **2 mH**. (0,5)
2.2.2. La pente vaut −(R₁ + r)/L = −5·10⁵ s⁻¹ ⇒ R₁ + r = 5·10⁵ × 2·10⁻³ = 1000 Ω ⇒ τ = L/(R₁ + r) = 2·10⁻³/1000 = **2 µs**. (0,5)`,
      },
      {
        prompt: String.raw`**Exercice 5 (5 points).** Mécanique. Les deux parties sont indépendantes.

**Partie 1 : Chute verticale d'une bille dans un liquide.**
Bille (mB = 5,0 g, ρB = 5,526·10³ kg·m⁻³) lâchée sans vitesse à z = 0 dans un liquide (L) de masse volumique ρL. Frottement fluide f = −μ·v ; poussée d'Archimède FA = −ρL·VB·g ; g = 10 m·s⁻². La figure 2 donne vz(t) ; (T) est la tangente à l'origine.
1. Montrer que dvz/dt + (1/τ)vz = g(1 − ρL/ρB).
2.1. Déterminer la vitesse limite Vℓ.
2.2. Déterminer τ.
2.3. Déterminer l'accélération a₀ à t = 0.
3. En déduire les valeurs de μ et de ρL.

**Partie 2 : Mouvement d'un système mécanique.**
Charge (C) de masse m = 100 kg sur un plan incliné (α = 45°), cylindre de rayon r = 10 cm et de moment d'inertie J_Δ = 2·10⁻² kg·m², câble inextensible. L'équation horaire du cylindre est θ(t) = 20t².
1.1. Vérifier que l'accélération de G est aG = 4 m·s⁻².
1.2. Déterminer la distance d parcourue pendant les 2 premières secondes.
2. Montrer que aG = (M/r − m·g·sin α)/(J_Δ/r² + m) et calculer M.`,
        points: 5,
        solution: String.raw`**Corrigé (barème).**

1. mB·dvz/dt = mB·g − ρL·VB·g − μ·vz ; avec mB = ρB·VB : **dvz/dt + (μ/mB)vz = g(1 − ρL/ρB)**, τ = mB/μ. (0,75)
2.1. La courbe tend vers **Vℓ = 0,7 m·s⁻¹**. (0,25)
2.2. La tangente à l'origine coupe l'asymptote à t = τ : **τ = 0,1 s**. (0,25)
2.3. a₀ = pente de (T) à t = 0 : **a₀ = 7 m·s⁻²**. (0,5)
3. μ = mB/τ = 5,0·10⁻³/0,1 = **5·10⁻² kg·s⁻¹** ; en régime permanent g(1 − ρL/ρB) = Vℓ/τ ⇒ ρL = ρB(1 − Vℓ/(gτ)) = 5,526·10³(1 − 0,7/1) ≈ **1,658·10³ kg·m⁻³**. (1 pt)
1.1. θ = 20t² ⇒ θ̈ = 40 rad·s⁻² ; x = r·θ ⇒ aG = r·θ̈ = 0,10 × 40 = **4 m·s⁻²**. (0,5)
1.2. d = ½·aG·t² = ½ × 4 × 4 = **8 m**. (0,75)
2. Translation : T − m·g·sin α = m·aG ; rotation : M − T·r = J_Δ·(aG/r) ⇒ M = J_Δ·aG/r + r(T) ⇒ **aG = (M/r − m·g·sin α)/(J_Δ/r² + m)**. Avec aG = 4 : M = r[m·aG + m·g·sin α + J_Δ·aG/r²] = 0,10[400 + 707 + 8] ≈ **1,115·10² N·m**. (1 pt)`,
      },
    ],
  },
];

/** النسخ العربية الكاملة لامتحانات الفيزياء والكيمياء الوطنية 2022–2024 (خيار عربي). */
export const PC_NATIONAL_AR: Record<string, ExamArabic> = {
  "pc-national-2022": {
    titleAr: "الفيزياء والكيمياء · الامتحان الوطني 2022 (الدورة العادية)",
    instructionsAr:
      "المدة: 3 ساعات — النقطة: 20 — يُسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة. أجب عن جميع التمارين.",
    questions: [
      {
        questionAr: String.raw`**التمرين 1: الكيمياء (7 نقط).**

**الجزء 1: طلي قطعة من الفولاذ بالكروم بالتحليل الكهربائي.**
نغمر قطعة من الفولاذ في محلول كلور الكروم الثلاثي Cr³⁺ + 3Cl⁻ ونربطها بأحد قطبي مولد. القطب الآخر موصول بإلكترود من الغرافيت. نغلق القاطعة K: يمر تيار شدته I = 2 A. نلاحظ انطلاق غاز O₂ عند الغرافيت وترسب الكروم على القطعة.
معطيات: المزدوجتان Cr³⁺/Cr و O₂/H₂O؛ 1F = 96500 C·mol⁻¹؛ M(Cr) = 52 g·mol⁻¹.

1. حدّد الإلكترود الذي يقوم بدور المهبط. علّل.
2. اختر الاقتراح الصحيح.
2.1. التفاعل عند إلكترود الغرافيت:
A. 2H₂O = O₂ + 4H⁺ + 4e⁻
B. Cr³⁺ + 3e⁻ = Cr
C. 2O²⁻ = O₂ + 4e⁻
D. 2H₂O = O₂ + 2H₂.
2.2. التفاعل عند قطعة الفولاذ:
A. 2H₂O = O₂ + 4H⁺ + 4e⁻
B. Cr³⁺ + 3e⁻ = Cr
C. Cr²⁺ + 2e⁻ = Cr
D. 2H₂O = O₂ + 2H₂.
3. استمر التحليل الكهربائي مدة Δt = 2 h. حدّد كتلة الكروم المترسبة.

**الجزء 2: محلول مائي لحمض البروبانويك C₂H₅–COOH.**
نحضّر محلولاً Sa تركيزه Ca = 5·10⁻² mol·L⁻¹؛ pH = 3,1.
1.1. اكتب معادلة تفاعل حمض البروبانويك مع الماء.
1.2. احسب نسبة التقدم النهائي τ. استنتج.
1.3. عبّر عن خارج التفاعل عند التوازن Qr,éq ثم احسبه.
1.4. استنتج pKa للمزدوجة C₂H₅COOH/C₂H₅COO⁻.
2. نعاير حجماً Va = 20,0 mL من Sa بمحلول الصودا Sb تركيزه Cb = 5·10⁻² mol·L⁻¹ (معايرة pH-مترية).
2.1. اكتب معادلة تفاعل المعايرة.
2.2. حدّد مبيانياً الحجم المكافئ VbE.
2.3. تحقق من قيمة Ca.
2.4. حُضّر Sa بتخفيف محلول S₀ عشرة مرات. حدّد كتلة حمض البروبانويك الخالص المذابة في 1 L من S₀ (M = 74 g·mol⁻¹).
2.5. من أجل Vb = 5 mL، حدّد النسبة المئوية للشكل الحمضي في المزيج.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط: 4 نقط الجزء 1 · 3 نقط الجزء 2).**

1. المهبط هو الإلكترود الذي يحدث عنده **الاختزال**: إنه **قطعة الفولاذ** (ترسب الكروم). الغرافيت هو المصعد (أكسدة الماء). (0,5)
2.1. **A**: 2H₂O = O₂ + 4H⁺ + 4e⁻. (0,5)
2.2. **B**: Cr³⁺ + 3e⁻ = Cr. (0,5)
3. Q = I·Δt = 2 × 7200 = 14 400 C؛ n(e⁻) = 14 400/96 500 = 0,149 mol؛ n(Cr) = 0,149/3 = 4,97·10⁻² mol؛ m = 4,97·10⁻² × 52 ≈ **2,59 g**. (0,75)

1.1. C₂H₅COOH + H₂O ⇌ C₂H₅COO⁻ + H₃O⁺. (0,5)
1.2. [H₃O⁺] = 10⁻³·¹ = 7,9·10⁻⁴ mol·L⁻¹؛ τ = 7,9·10⁻⁴/5·10⁻² = **1,6 %**: الحمض **ضعيف التفكك**. (0,75)
1.3. Qr,éq = [H₃O⁺]²/(Ca − [H₃O⁺]) = (7,9·10⁻⁴)²/(4,92·10⁻²) ≈ **1,3·10⁻⁵**. (0,75)
1.4. pKa = −log Qr,éq ≈ **4,9**. (0,5)
2.1. C₂H₅COOH + HO⁻ → C₂H₅COO⁻ + H₂O. (0,5)
2.2. منحنى dpH/dVb يمر بقيمة قصوى: **VbE = 20 mL** (قراءة من الشكل 2). (0,25)
2.3. عند التكافؤ Ca·Va = Cb·VbE ⇒ Ca = 5·10⁻² × 20/20 = **5·10⁻² mol·L⁻¹**: القيمة محققة. (0,5)
2.4. C₀ = 10 × Ca = 0,5 mol·L⁻¹ ⇒ m = 0,5 × 74 = **37 g** في 1 L. (0,5)
2.5. من أجل Vb = 5 mL، pH = 4,4: pH = pKa + log([قاعدة]/[حمض]) ⇒ [حمض]/([حمض]+[قاعدة]) = 1/(1+10^(pH−pKa)) = 1/(1+10⁻⁰·⁵) ≈ **76 %** حمض. (0,5)`,
      },
      {
        questionAr: String.raw`**التمرين 2 (3,5 نقط).**

**الجزء 1: سرعة انتشار الموجات الصوتية في الهواء.**
مُرسِل E ومستقبِل R للموجات الصوتية تفصلهما المسافة L = 85 cm. نظام للمعطيات يبرز الإشارة المرسلة (a) والإشارة المستقبلة (b).

1. أجب بصحيح أو خطأ.
1.1. الموجة الصوتية موجة مستعرضة.
1.2. الموجة الصوتية لا تنتشر في الفراغ.
2. حدّد المدة الزمنية Δt التي تستغرقها الإشارة للوصول إلى المستقبل.
3. احسب سرعة انتشار الموجات الصوتية v في الهواء.

**الجزء 2: تفكك اليود 131.**
اليود ¹³¹₅₃I مشع من نوع β⁻؛ يعطي نواة ᴬ_Z X.
معطيات: m(¹³¹₅₃I) = 130,906125 u؛ m(ᴬ_Z X) = 130,905082 u؛ m(β⁻) = 5,48580·10⁻⁴ u؛ 1 u = 931,5 MeV·c⁻².

1. اكتب معادلة التفكك وحدّد X.
2. احسب الطاقة |ΔE| المحررة بتفكك نواة واحدة، بالـ MeV.
3. نحقن جرعة نشاطها a₀ عند t = 0؛ يعطي منحنى a(t): 4,0·10⁶ Bq عند t = 0؛ 1,9·10⁶ Bq عند 8 أيام؛ 1,0·10⁶ Bq عند 14 يوماً.
3.1. حدّد مبيانياً عمر النصف t₁/₂.
3.2. احسب عدد النوى N₀ عند t = 0.
3.3. حدّد، بالأيام، اللحظة t₁ التي تفككت فيها 95 % من النوى.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1.1. **خطأ**: الموجة الصوتية **طولية** (تضاغط–تخلخل في الهواء). (0,25)
1.2. **صحيح**: الموجة الميكانيكية تحتاج إلى وسط مادي. (0,25)
2. الفارق الزمني بين الإشارتين (a) و(b) يعطي **Δt ≈ 2,5 ms**. (0,25)
3. v = L/Δt = 0,85/2,5·10⁻³ ≈ **340 m·s⁻¹**. (0,5)

1. ¹³¹₅₃I → ¹³¹₅₄Xe + ⁰₋₁e: النواة X هي **الزينون 131**. (0,25)
2. Δm = m(Xe) + m(e⁻) − m(I) = 130,905082 + 5,4858·10⁻⁴ − 130,906125 = −4,944·10⁻⁴ u ⇒ |ΔE| = 4,944·10⁻⁴ × 931,5 ≈ **0,46 MeV**. (0,5)
3.1. النشاط ينقسم على 2 خلال 8 أيام: **t₁/₂ = 8 أيام**. (0,25)
3.2. λ = ln2/t₁/₂ = 0,693/(8 × 86 400) = 1,00·10⁻⁶ s⁻¹؛ N₀ = a₀/λ = 4,0·10⁶/1,00·10⁻⁶ ≈ **3,99·10¹² نواة**. (0,5)
3.3. N = 0,05 N₀ ⇒ t₁ = t₁/₂·log₂(20) = 8 × 4,32 ≈ **34,6 يوماً**. (0,5)`,
      },
      {
        questionAr: String.raw`**التمرين 3 (4,5 نقط).**

**1. استجابة ثنائي القطب RC لخطوة في التوتر.**

التركيب: مولد بقوة كهرمحركة E، مكثف سعته C، وشيعة (L, r)، موصل أومي R، قاطعة ذات موضعين. عند t = 0 تكون K في الموضع (1). المنحنيان (C₁) و(C₂) يمثلان uC(t) و i(t)؛ (T) مماس (C₁) عند t = 0. نقرأ uC(∞) = 12 V و i(0) = 12 mA.

1.1. بيّن أن duC/dt + uC/(RC) = E/(RC).

1.2.1. استخرج عبارة i(t) بدلالة E و R و C و t.

1.2.2. حدّد قيمة R.

1.2.3. بيّن أن C = 50 µF.

**2. التذبذبات الحرة في دارة RLC على التوالي.**

المكثف (C = 50 µF) المشحون يتفرغ في الوشيعة (L, r) عند t = 0.

2.1.1. بيّن أن d²uC/dt² + uC/(LC) = 0.

2.1.2. اختر، من بين (C₁) و(C₂) و(C₃)، منحنى uC(t) عندما تكون r مهملة. علّل.

2.1.3. أ. أعط عبارة T₀ بدلالة L و C.

2.1.3. ب. بيّن أن L = 0,05 H (نأخذ π² = 10).

**2.2. الحالة الثانية: r غير مهملة.** الشكل 4 يعطي uC(t) و i(t).

2.2.1. اكتب عبارة الطاقة الكلية Et للدارة بدلالة C و uC(t) و L و i(t).

2.2.2. باستغلال الشكل 4، أوجد الطاقة ΔE المبددة في الدارة بين t₀ = 0 و t₁ = 9 ms.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1.1. قانون العُقد: E = uR + uC = R·i + uC مع i = C·duC/dt ⇒ **RC·duC/dt + uC = E**، أي duC/dt + uC/(RC) = E/(RC). (0,25)

1.2.1. uC(t) = E(1 − e^(−t/RC)) ⇒ i(t) = C·duC/dt = **(E/R)·e^(−t/RC)**. (0,5)

1.2.2. عند t = 0: i(0) = E/R = 12 mA ⇒ R = 12/0,012 = **1,0 kΩ**. (0,5)

1.2.3. عند t = τ، uC = 0,63·E = 7,56 V: قراءة (C₁) تعطي τ ≈ 50 ms ⇒ C = τ/R = 0,05/1000 = **50 µF**. (0,5)

2.1.1. uC + L·di/dt = 0 مع i = C·duC/dt ⇒ **LC·d²uC/dt² + uC = 0**. (0,5)

2.1.2. إذا كانت r مهملة تكون التذبذبات **جيبيّة**: إنه المنحنى **(C₁)** (سعة ثابتة، دور 10 ms). (0,5)

2.1.3. أ. **T₀ = 2π√(LC)**. (0,25)

2.1.3. ب. T₀ = 10 ms ⇒ L = T₀²/(4π²C) = (10⁻²)²/(40 × 50·10⁻⁶) = **0,05 H**. (0,5)

2.2.1. **Et = ½C·uC²(t) + ½L·i²(t)**. (0,5)

2.2.2. عند t₀ = 0: uC = 12 V و i = 0 ⇒ E₀ = ½ × 50·10⁻⁶ × 12² = 3,6·10⁻³ J. عند t₁ = 9 ms (قراءة من الشكل 4): uC ≈ 6 V و i ≈ 140 mA ⇒ E₁ = ½ × 50·10⁻⁶ × 6² + ½ × 0,05 × 0,14² ≈ 1,39·10⁻³ J. **ΔE = |E₁ − E₀| ≈ 2,21·10⁻³ J**، مبددة بمفعول جول في r. (0,75)`,
      },
      {
        questionAr: String.raw`**التمرين 4 (5 نقط).** الجزءان مستقلان.

**الجزء 1: سقوط كرية في زيت الخروع.**
كرية من الفولاذ كتلتها m = 10 g وكثافتها الحجمية ρa = 7,8 g·cm⁻³ تُترك تسقط بدون سرعة ابتدائية في زيت الخروع (الكثافة الحجمية ρr، g = 10 m·s⁻²). القوى: الثقل، دفع أرخميدس Fa = ρr·V·g، الاحتكاك المائع F = −k·v. منحنى v(t) يؤول إلى السرعة الحدية 0,88 m·s⁻¹.
1. المنحنى يتضمن منطقتين: نسب لكل منهما نظامها.
2. بيّن أن dv/dt + (1/τ)v = g(1 − ρr/ρa)، حيث τ = m/k.
3.1. حدّد مبيانياً τ ثم k.
3.2. أعط السرعة الحدية Vℓ.
4. عبّر عن ρr بدلالة τ و g و ρa و Vℓ، ثم احسب قيمتها.

**الجزء 2: حركة قمر اصطناعي.**
القمر الاصطناعي S كتلته ms في مدار دائري شعاعه r = RT + h₁، h₁ = 1000 km.
معطيات: MT = 5,97·10²⁴ kg؛ RT = 6380 km؛ G = 6,67·10⁻¹¹ N·m²·kg⁻².
1.1. اختر العبارة الصحيحة لقوة التجاذب الكوني:
A. G·MT·ms/h₁²
B. G·MT·ms/(RT+h₁)²
C. G·MT·ms/RT²
D. G·(MT·ms)²/(RT+h₁)².
1.2. بيّن أن v = √(G·MT/(RT+h₁)).
1.3. تحقق أن T₁ ≈ 1,75 h.
2. على مدار آخر دوره T₂ = 24 h، حدّد الارتفاع h₂ (قانون كبلر الثالث).`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1. المنطقة الأولى: **نظام انتقالي** (السرعة تتزايد)؛ المنطقة الثانية: **نظام دائم** (v = Vℓ ثابتة). (0,5)
2. القانون الثاني لنيوتن: m·dv/dt = m·g − ρr·V·g − k·v. مع m = ρa·V: dv/dt = g(1 − ρr/ρa) − (k/m)v ⇒ **dv/dt + (1/τ)v = g(1 − ρr/ρa)**، τ = m/k. (0,75)
3.1. المماس في المبدأ يقطع المقارب v = Vℓ عند t = τ: **τ ≈ 0,10 s** ⇒ k = m/τ = 10·10⁻³/0,10 = **0,10 kg·s⁻¹**. (0,5)
3.2. **Vℓ = 0,88 m·s⁻¹**. (0,25)
4. في النظام الدائم: Vℓ/τ = g(1 − ρr/ρa) ⇒ **ρr = ρa(1 − Vℓ/(g·τ))** = 7,8(1 − 0,88/1,0) ≈ **0,94 g·cm⁻³**. (0,75)
1.1. **B**. (0,25)
1.2. m·v²/r = G·MT·ms/r² ⇒ **v = √(G·MT/(RT+h₁))**. (0,5)
1.3. r = 7,38·10⁶ m ⇒ v = √(3,98·10¹⁴/7,38·10⁶) ≈ 7,35·10³ m·s⁻¹؛ T₁ = 2πr/v ≈ 6,3·10³ s ≈ **1,75 h**. (0,5)
2. T²/r³ = 4π²/(G·MT) ⇒ r₂ = (G·MT·T₂²/4π²)^(1/3) ≈ 4,22·10⁷ m ⇒ **h₂ ≈ 3,6·10⁴ km**. (0,75)`,
      },
    ],
  },
  "pc-national-2023": {
    titleAr: "الفيزياء والكيمياء · الامتحان الوطني 2023 (الدورة العادية)",
    instructionsAr:
      "المدة: 3 ساعات — النقطة: 20 — يُسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة. أجب عن جميع التمارين.",
    questions: [
      {
        questionAr: String.raw`**التمرين 1: الكيمياء (7 نقط).** تفاعلات حمض الإيثانويك.

**1. المحلول المائي لحمض الإيثانويك.**
المحلول Sa تركيزه Ca = 5·10⁻² mol·L⁻¹؛ pH = 3,05.
1.1. اكتب معادلة التفاعل مع الماء.
1.2. بالاستعانة بجدول التقدم، بيّن أن α(CH₃COOH) = 1 − τ، ثم احسب α.
1.3. بيّن أن pKa1(CH₃COOH/CH₃COO⁻) = 4,79.

**2. التفاعل مع شاردة الميثانوات.**
نمزج حجماً V₁ من Sa مع V₂ = V₁ من ميثانوات الصوديوم Na⁺ + HCOO⁻ تركيزه Ca.
2.1. اكتب معادلة التفاعل.
2.2. عبّر عن Qr,éq بدلالة Ka1 و Ka2، ثم احسب قيمته (pKa2 = 3,75).
2.3. عبّر عن pH المزيج بدلالة pKa1 و pKa2، ثم احسب قيمته.

**3. الأسترة مع الميثانول.**
مزيجان متساويا المولات: n₀(CH₃COOH) = n₀(CH₃OH) = 0,9 mol. المنحنيان C₁ و C₂ يعطيان n_a(t)؛ أحدهما يوافق مزيجاً مع حفاز.
3.1. اكتب المعادلة بالصيغ نصف المفصلة.
3.2. حدّد، مع التعليل، منحنى المزيج مع الحفاز.
3.3. حدّد تركيب المزيج عند التوازن.
3.4. أوجد t₁/₂ بالنسبة إلى المنحنى C₂.
3.5. احسب مردود التحول.
3.6. عند التوازن نضيف 0,1 mol من حمض الإيثانويك (K = 4). أوجد القيمة الجديدة للمردود.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1.1. CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺. (0,5)
1.2. جدول التقدم يعطي n(CH₃COOH)éq = C·V(1 − τ) ومجموع الشكلين يساوي C·V، إذن **α = 1 − τ**. [H₃O⁺] = 10⁻³·⁰⁵ = 8,9·10⁻⁴ mol·L⁻¹؛ τ = 8,9·10⁻⁴/5·10⁻² = 1,78·10⁻² ⇒ **α = 0,982**. (0,75)
1.3. Ka1 = [H₃O⁺]²/(Ca − [H₃O⁺]) = (8,9·10⁻⁴)²/4,91·10⁻² = 1,6·10⁻⁵ ⇒ **pKa1 = 4,79**. (0,5)
2.1. CH₃COOH + HCOO⁻ ⇌ CH₃COO⁻ + HCOOH. (0,75)
2.2. Qr,éq = Ka1/Ka2 = 10⁻⁴·⁷⁹/10⁻³·⁷⁵ = 10⁻¹·⁰⁴ ≈ **9,1·10⁻²**. (0,75)
2.3. pH = ½(pKa1 + pKa2) = ½(4,79 + 3,75) ≈ **4,27**. (0,5)
3.1. CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O: **إيثانوات المثيل**. (0,5)
3.2. الحفاز يسرّع التفاعل دون تغيير الحالة النهائية: المنحنى الذي ينزل بسرعة أكبر نحو نفس النهاية هو **C₁**. (0,5)
3.3. عند التوازن، القراءة تعطي n_a,éq = 0,30 mol ⇒ x_f = 0,60 mol؛ المزيج: **0,30 mol من الحمض، 0,30 mol من الميثانول، 0,60 mol من الإستر و0,60 mol من الماء**. (0,5)
3.4. عند t₁/₂، x = x_f/2 = 0,30 mol، إذن n_a = 0,90 − 0,30 = 0,60 mol: القراءة تعطي **t₁/₂ ≈ 3,5 h**. (0,5)
3.5. r = x_f/n₀ = 0,60/0,90 = **0,67 أي 67 %**. (0,75)
3.6. مع K = 4 وإضافة 0,1 mol من الحمض: K = (0,6 + x)²/[(0,4 − x)(0,3 − x)] = 4 ⇒ 3x² − 4x + 0,12 = 0 ⇒ x ≈ 0,03 mol (الجذر الآخر 1,3 mol مستبعد). r' = (0,6 + 0,03)/(0,6 + 0,3) ≈ **0,70 أي 70 %**. (0,5)`,
      },
      {
        questionAr: String.raw`**التمرين 2 (2,5 نقط).** التريتيوم.

معطيات: M(³₁H) = 3 g·mol⁻¹؛ N_A = 6,02·10²³ mol⁻¹؛ t₁/₂ = 12,32 سنة؛ 1 سنة = 3,16·10⁷ s.
طاقات الربط: E(²₁H) = 2,366 MeV؛ E(³₁H) = 8,475 MeV؛ E(⁴₂He) = 28,296 MeV.

**1. تفكك التريتيوم.** التريتيوم مشع β⁻؛ النواة المتكوّنة نظير للهيليوم.
1.1. اختر القولة الصحيحة:
A. عدد الكتلة لـ ³₂He يساوي 5.
B. النشاط الإشعاعي β⁻ خاص بالنوى الثقيلة جداً.
C. بعد t = 2t₁/₂ تمثل النوى المفككة 25 % من العدد الابتدائي.
D. كتلة نواة تساوي مجموع كتل نوياتها.
E. خلال الانشطار النووي تتحول كتلة إلى طاقة.
1.2. اكتب معادلة التفكك.
1.3. استخرج العلاقة بين t₁/₂ و λ.
1.4. عند t = 0، m₀ = 2 µg. احسب النشاط a₁ في اللحظة التي تكون فيها 90 % من النوى قد تفككت.

**2. اندماج التيرتيوم + الدوتيريوم ← هيليوم 4 + نترون.**
2.1. أجب بصحيح أو خطأ مع التعليل: أ. الطاقة اللازمة لتفكيك نواة تريتيوم ساكنة إلى نوياتها هي 8,475 MeV؛ ب. التريتيوم أكثر استقراراً من الدوتيريوم.
2.2. احسب، بالـ MeV، الطاقة المحررة باندماج نواة تريتيوم ونواة دوتيريوم.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1.1. **E**. (A: عدد كتلة ³₂He هو 3؛ B: β⁻ يخص النوى الغنية بالنترونات حتى الخفيفة منها؛ C: عند 2t₁/₂ يكون 75 % من النوى قد تفكك؛ D: كتلة النواة أصغر من مجموع كتل النويات — عجز الكتلة.) (0,5)
1.2. ³₁H → ³₂He + ⁰₋₁e. (0,25)
1.3. N(t) = N₀·e^(−λt) و N(t₁/₂) = N₀/2 ⇒ e^(−λt₁/₂) = ½ ⇒ **t₁/₂ = ln2/λ**. (0,25)
1.4. الخطوة 1: N₀ = (m₀/M)·N_A = (2·10⁻⁶/3) × 6,02·10²³ ≈ 4,01·10¹⁷ نواة.
الخطوة 2: λ = ln2/t₁/₂ = 0,693/(12,32 × 3,16·10⁷) ≈ 1,78·10⁻⁹ s⁻¹ (أي a₀ = λN₀ ≈ 7,15·10⁸ Bq).
الخطوة 3: عند تفكك 90 % تبقى 10 % من النوى: N₁ = 0,1 N₀ ≈ 4,01·10¹⁶.
الخطوة 4: a₁ = λN₁ = 0,1·λ·N₀ ≈ **7,15·10⁷ Bq**. (0,5)
(يكتب التصحيح الرسمي a₁ = 0,1·λ·N₀، لكن سطر الحساب يعطي 7,15·10⁸ Bq: هذه القيمة هي a₀، النشاط عند t = 0. تنقصه العامل 0,1.)
2.1.أ. **صحيح**: E(³₁H) = 8,475 MeV هي طاقة الربط، إذن الطاقة اللازمة لتفكيكه. (0,25)
2.1.ب. **صحيح**: E/A = 8,475/3 = 2,83 MeV لكل نوية بالنسبة إلى ³₁H مقابل 2,366/2 = 1,18 MeV بالنسبة إلى ²₁H: التريتيوم أكثر استقراراً. (0,25)
2.2. E_lib = E(⁴₂He) − E(²₁H) − E(³₁H) = 28,296 − 2,366 − 8,475 = **17,455 MeV**. (0,5)`,
      },
      {
        questionAr: String.raw`**التمرين 3 (5 نقط).**

**1. استجابة ثنائي القطب RL لخطوة في التوتر.**
E = 24 V؛ R؛ وشيعة (L, r ≈ 0)؛ K مغلقة عند t = 0. منحنى i(t) يؤول إلى 48 mA؛ المماس (T) في المبدأ يقطع المقارب عند t = 2 ms.
1.1. استخرج المعادلة التفاضلية التي تحققها i(t).
1.2.1. i(t) = A + B·e^(−t/τ): حدّد A و B بدلالة E و R.
1.2.2. بيّن أن L = 1 H.
1.3. أعط العبارة العددية للتوتر uL(t) بين طرفي الوشيعة.

**2. الدارة المتذبذبة LC.** الوشيعة (L = 1 H) مرتبطة بمكثف C مشحون بالتوتر E₀.
2.1. استخرج المعادلة التفاضلية التي تحققها uC(t).
2.2.1. أوجد قيمة C (نأخذ π² = 10، T₀ = 2 ms؛ uC max = 10 V).
2.2.2. أوجد الطاقة المغناطيسية المخزونة في الوشيعة عند t = 1,8 ms، وهي اللحظة التي تكون فيها uC = 8 V.

**3. التضمين الوسعي (تضمين السعة).** u(t) = A(1 + m·cos(2πf_s·t))·cos(2πf_p·t).
3.1. اختر الاقتراح الصحيح:
A. f_s = 4 kHz
B. f_p = 4 kHz
C. f_s = 100 Hz
D. f_p = 200 Hz.
3.2. أجب بصحيح أو خطأ مع التعليل: أ. m = 0,4؛ ب. المركبة المستمرة تساوي U₀ = 2 V.
3.3. مثل شكل طيف الترددات للإشارة المضمّنة.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1.1. E = R·i + L·di/dt ⇒ **di/dt + (R/L)i = E/L**. (0,25)
1.2.1. في النظام الدائم i = E/R؛ عند t = 0، i = 0 ⇒ **A = E/R و B = −E/R**. (0,5)
1.2.2. i(∞) = I₀ = 48 mA ⇒ R = E/I₀ = 24/48·10⁻³ = 500 Ω؛ المماس يبلغ المقارب عند t = τ = 2 ms ⇒ L = R·τ = 500 × 2·10⁻³ = **1 H**. (0,5)
1.3. uL = L·di/dt = E·e^(−t/τ) ⇒ **uL(t) = 24·e^(−500t) V** (t بالثانية). (0,5)
2.1. uC + L·di/dt = 0 مع i = C·duC/dt ⇒ **d²uC/dt² + uC/(LC) = 0**. (0,25)
2.2.1. T₀ = 2π√(LC) ⇒ C = T₀²/(4π²L) = (2·10⁻³)²/(40 × 1) = **10⁻⁷ F = 0,1 µF**. (0,5)
2.2.2. Em(t) = ET − Ee(t) = ½C(uC max² − uC²) = ½ × 10⁻⁷ × (10² − 8²) = **1,8·10⁻⁶ J**. (0,75)
3.1. **B**: T_s = 5 ms ⇒ f_s = 200 Hz و T_s = 20·T_p ⇒ f_p = 20 × 200 = **4 kHz**. (0,5)
3.2.أ. **خطأ**: Umax = 6 V و Umin = 2 V ⇒ m = (6 − 2)/(6 + 2) = **0,5**. (0,5)
3.2.ب. **خطأ**: U₀ = (Umax + Umin)/2 = (6 + 2)/2 = **4 V**. (0,25)
3.3. ثلاث خطوط: f_p (سعة U₀) و f_p ± f_s (سعة m·U₀/2). (0,5)`,
      },
      {
        questionAr: String.raw`**التمرين 4 (5,5 نقط).** الجزءان مستقلان.

**الجزء 1: سقوط كرة.**
كرة (m = 80 g، g = 10 m·s⁻²) تُقذف شاقولياً نحو الأعلى من O بسرعة V₀ = 12 m·s⁻¹. المعلم (O, k) شاقولي صاعد.
1.1. بتطبيق القانون الثاني لنيوتن، حدّد المعادلتين الزمنيتين vz(t) و z(t) في السقوط الحر.
1.2.1. حدّد الارتفاع الأقصى h الذي تبلغه الكرة.
1.2.2. حدّد القيمة الجبرية vOZ للسرعة عند مرورها نزولاً بـ O.
2. ابتداءً من مرورها بـ O نحو الأسفل (مبدأ جديد للأزمنة)، تخضع الكرة إضافة إلى ذلك لاحتكاك F = −λ·v مع λ = 0,12 و.د.ع.
2.1. بيّن أن dvz/dt + (1/τ)vz + g = 0.
2.2. استنتج قيمة السرعة الحدية.
2.3. بطريقة أويلر، حدّد vz(ti) علماً أن a(tᵢ₋₁) = −5 m·s⁻² و Δt = 66 ms.

**الجزء 2: حركة أرجوحة.**
نواس كتلته m، قضيب طوله ℓ = 2,4 m، عزم عطالته J_Δ = m·ℓ². نتركه ينطلق بدون سرعة عند θ₀ = 9°. g = 10 m·s⁻²؛ cos θ ≈ 1 − θ²/2.
1. بيّن أن Epp = ½·m·g·ℓ·θ² من أجل السعات الصغيرة.
2.1. حدّد السرعة الزاوية القصوى θ̇max.
2.2. استخرج المعادلة التفاضلية للحركة.
3. احسب الدور الذاتي للنواس.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1.1. m·dvz/dt = −m·g ⇒ **vz(t) = −10t + 12** و **z(t) = −5t² + 12t** (و.د.ع.). (0,75)
1.2.1. vz = 0 عند t = 1,2 s ⇒ h = z(1,2) = **7,2 m**. (0,5)
1.2.2. vz = 0 عند t = 1,2 s، والعودة إلى O عند t = 2,4 s ⇒ **vOZ = −12 m·s⁻¹**. (0,5)
2.1. m·dvz/dt = −m·g − λ·vz ⇒ **dvz/dt + (λ/m)vz + g = 0** مع τ = m/λ = 0,667 s. (0,5)
2.2. في النظام الدائم: vz,lim = −g·τ = −10 × 0,667 ⇒ **|vlim| ≈ 6,7 m·s⁻¹**. (0,25)
2.3. المعادلة: a + (λ/m)v + g = 0 ⇒ v(tᵢ₋₁) = −(m/λ)(a + g) = −(0,08/0,12)(5 + 10) = −10 m·s⁻¹؛ ثم v(tᵢ) = v(tᵢ₋₁) + a·Δt ⇒ **vz(tᵢ) ≈ −9,67 m·s⁻¹**. (0,75)
1. Epp = m·g·ℓ(1 − cos θ) ≈ m·g·ℓ·θ²/2 = **½m·g·ℓ·θ²**. (0,5)
2.1. انحفاظ Em: ½J_Δ·θ̇max² = ½m·g·ℓ·θ₀² ⇒ θ̇max = θ₀·√(g/ℓ) = 0,157 × √(10/2,4) ≈ **0,32 rad·s⁻¹**. (0,5)
2.2. ½mℓ²θ̇² + ½mgℓθ² = ثابت؛ بالاشتقاق: mℓ²θ̇θ̈ + mgℓθθ̇ = 0 ⇒ **θ̈ + (g/ℓ)θ = 0**. (0,75)
3. T₀ = 2π√(ℓ/g) = 2π√(2,4/10) ≈ **3,08 s**. (0,5)`,
      },
    ],
  },
  "pc-national-2024": {
    titleAr: "الفيزياء والكيمياء · الامتحان الوطني 2024 (الدورة العادية)",
    instructionsAr:
      "المدة: 3 ساعات — النقطة: 20 — يُسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة. أجب عن جميع التمارين.",
    questions: [
      {
        questionAr: String.raw`**التمرين 1: الكيمياء (7 نقط).** فيتامين C (حمض الأسكوربيك C₆H₈O₆).

**الجزء 1: التتبع الزمني لتدهور الفيتامين في عصير البرتقال.**
محلول (S) حجمه V = 200 mL معرض للهواء. الشكل 1 يعطي x(t)؛ (T) مماس المنحنى في النقطة ذات الأفصول t₁ = 60 h.
1. صحيح أم خطأ (بدون تعليل): أ. التركيز الابتدائي للمتفاعلات عامل حركي؛ ب. التحول ينتهي دائماً بعد 2 t₁/₂؛ ج. كلما زاد عدد التصادمات الفعالة زادت سرعة التفاعل.
2. حدّد مبيانياً t₁/₂.
3. حدّد السرعة الحجمية للتفاعل عند t₁، بوحدة mmol·L⁻¹·h⁻¹.

**الجزء 2: معايرة pH-مترية.**
تُركت قرصنة تحتوي على 250 mg من حمض الأسكوربيك معرضة للهواء. نذيبها في الماء: محلول Sa حجمه V_Sa = 50,0 mL وتركيزه CA. نعاير حجماً VA = 15,0 mL من Sa بمحلول صودا تركيزه CB = 1,50·10⁻² mol·L⁻¹؛ يُؤخذ في الاعتبار فقط التفاعل حمض–قاعدة AH + HO⁻. M(AH) = 176 g·mol⁻¹؛ Ke = 10⁻¹⁴.
1. اكتب معادلة تفاعل المعايرة.
2. حدّد مبيانياً الحجم المكافئ VBE.
3. حدّد قيمة CA.
4. استنتج الكتلة m المتبقية من فيتامين C في القرصنة.
5.1. استخرج عبارة pKa للمزدوجة AH/A⁻ بدلالة pH والتراكيز عند التوازن.
5.2. من أجل 0 < VB < VBE، بيّن أن [AH]éq/[A⁻]éq = (VBE − VB)/VB.
5.3. من أجل VB = 8,5 mL، استنتج قيمة pKa.
5.4. حدّد ثابت التوازن K لتفاعل المعايرة.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1. أ. **صحيح**؛ ب. **خطأ** (الحالة النهائية لا تُبلغ عند 2 t₁/₂، التقدم فقط يقارب 75 %)؛ ج. **صحيح**. (0,75)
2. التقدم يبلغ نصف قيمته النهائية عند **t₁/₂ = 24 h** (قراءة من الشكل 1). (0,5)
3. v = (1/V)·dx/dt: ميل (T) مقسوماً على V يعطي **v(t₁) = 1,25·10⁻² mmol·L⁻¹·h⁻¹**. (1 ن)
1. AH(aq) + HO⁻(aq) → A⁻(aq) + H₂O. (0,5)
2. القيمة القصوى لـ dpH/dVB تعطي **VBE = 25 mL** (قراءة من الشكل 2). (0,5)
3. CA = CB·VBE/VA = 1,50·10⁻² × 25/15,0 = **2,5·10⁻² mol·L⁻¹**. (0,5)
4. n = CA × V_Sa = 2,5·10⁻² × 0,050 = 1,25·10⁻³ mol ⇒ m = 1,25·10⁻³ × 176 ≈ **0,22 g = 220 mg**: حوالي 12 % من فيتامين C تدهورت. (0,75)
5.1. Ka = [H₃O⁺][A⁻]/[AH] ⇒ **pKa = pH + log([AH]/[A⁻])**. (0,5)
5.2. عند التكافؤ nAH = CB·VBE. من أجل VB مضاف: nAH = CB(VBE − VB) و nA⁻ = CB·VB ⇒ **[AH]/[A⁻] = (VBE − VB)/VB**. (0,75)
5.3. VB = 8,5 mL ⇒ [AH]/[A⁻] = (25 − 8,5)/8,5 = 1,94 و pH ≈ 3,8 ⇒ pKa = 3,8 + log 1,94 ≈ **4,09**. (0,75)
5.4. K = Ka/Ke = 10⁻⁴·⁰⁹/10⁻¹⁴ = **8,13·10⁹**: التفاعل تام. (0,5)`,
      },
      {
        questionAr: String.raw`**التمرين 2 (2,5 نقط).** انتشار إشارة على سطح الماء.

حجر يُرمى في O داخل حوض ماء عمقه h يحدث موجة دائرية.
1. اختر الاقتراح الصحيح:
A. الموجة المتقدمة الدورية تتميز بسرعتها.
B. الوسط بددي إذا كانت سرعة الموجة تتوقف على دورها T.
C. عند الحيود في نفس الوسط تتغير سرعة الموجة.
D. الموجات الميكانيكية المتقدمة يمكن أن تنتشر في الفراغ.
2. الجدول يعطي أنصاف أقطار صدر الموجة: عند t = 0، r = 0؛ عند t₁، r₁ = 14 cm؛ عند t₂ = t₁ + 1,5 s، r₂ = 56 cm.
2.1. حدّد سرعة الموجة v.
2.2. استنتج قيمة t₂.
3. نعتبر v = √(g·h) مع g = 9,8 m·s⁻².
3.1. تحقق من تجانس هذه العلاقة بمعادلات الأبعاد.
3.2. احسب h.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1. **B**. (0,5)
2.1. v = (r₂ − r₁)/(t₂ − t₁) = (0,56 − 0,14)/1,5 = **0,28 m·s⁻¹**. (0,5)
2.2. t₂ = r₂/v = 0,56/0,28 = **2,0 s** (إذن t₁ = 0,5 s). (0,5)
3.1. [g·h] = L·T⁻²·L = L²·T⁻² ⇒ √(g·h) له بُعد سرعة: العلاقة **متجانسة**. (0,5)
3.2. h = v²/g = 0,28²/9,8 ≈ **8,0·10⁻³ m = 8 mm**. (0,5)`,
      },
      {
        questionAr: String.raw`**التمرين 3 (2 نقط).** تفكك الإيريديوم 192.

الإيريديوم ¹⁹²₇₇Ir يعطي البلاتين ¹⁹²₇₈Pt وجسيماً مشحوناً، مع إصدار γ. t₁/₂ = 74 يوماً = 6,3936·10⁶ s.
1. حدّد تركيب نواة الإيريديوم 192.
2. اكتب معادلة التفكك وحدّد نوعه.
3. عند t = 0 نزرع مصدراً نشاطه a₀ = 1,08·10⁻² Bq.
3.1. احسب N₀، عدد النوى عند t = 0.
3.2. حدّد عدد النوى المفككة Nd بعد سنتين (Δt = 730 يوماً). علّق.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1. 77 بروتوناً و 192 − 77 = **115 نتروناً**. (0,5)
2. ¹⁹²₇₇Ir → ¹⁹²₇₈Pt + ⁰₋₁e + γ: تفكك **β⁻**. (0,5)
3.1. λ = ln2/t₁/₂ = 0,693/6,3936·10⁶ = 1,084·10⁻⁷ s⁻¹؛ N₀ = a₀/λ = 1,08·10⁻²/1,084·10⁻⁷ ≈ **9,96·10⁴ نواة**. (0,5)
3.2. Δt = 730 يوم ≈ 9,87 t₁/₂ ⇒ N = N₀·2⁻⁹·⁸⁷ ≈ 100 نواة؛ Nd = N₀ − N ≈ **9,95·10⁴ نواة**: تقريباً كل النوى تفككت، والمصدر لم يبق نشيطاً. (0,5)`,
      },
      {
        questionAr: String.raw`**التمرين 4 (3,5 نقط).** الكهرباء.

**1. تفريغ مكثف في ثنائي القطب RL.**
C = 0,22 nF؛ وشيعة (L, r)؛ R = R₀؛ K مغلقة عند t = 0. الشكل 2 يعطي uC(t): تذبذبات مخمدة.
1.1. فسّر، من وجهة نظر طاقية، التخميد الملاحظ.
1.2. استخرج المعادلة التفاضلية التي تحققها uC(t).
1.3. حدّد، مع التعليل، في أي ثنائي قطب تُخزن الطاقة الكلية أساساً عند t₁ ثم عند t₂.
1.4. احسب الطاقة المبددة بمفعول جول بين t = 0 و t₂.

**2. استجابة ثنائي القطب RL لخطوة في التوتر.**
E = 6 V؛ وشيعة (L, r)؛ R = R₁؛ K مغلقة عند t = 0. الشكل 4 يعطي di/dt بدلالة i.
2.1. بيّن أن di/dt = −((R₁ + r)/L)·i + E/L.
2.2.1. تحقق أن L = 2 mH.
2.2.2. حدّد ثابتة الزمن τ للدارة.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1.1. عند كل تذبذب يُبدد جزء من طاقة المكثف والوشيعة **بمفعول جول** في r و R₀: سعة uC تتناقص. (0,25)
1.2. uC + L·di/dt + r·i = 0 مع i = C·duC/dt (و R₀ على التوالي) ⇒ **LC·d²uC/dt² + (r + R₀)C·duC/dt + uC = 0**. (0,5)
1.3. عند t₁، uC ≈ 0 و |i| قصوى: الطاقة أساساً **في الوشيعة**. عند t₂، i ≈ 0 و uC قصوى: الطاقة أساساً **في المكثف**. (0,5)
1.4. E = ½C·uC²(0) − ½C·uC²(t₂)، مع قراءات الشكل 2 (uC(0) و uC(t₂)) ⇒ **Ejt = 1,83·10⁻⁹ J**. (0,75)
2.1. E = (R₁ + r)i + L·di/dt ⇒ **di/dt = −((R₁ + r)/L)i + E/L**. (0,5)
2.2.1. المستقيم di/dt = f(i) له أرتوب في الأصل E/L = 3000 A·s⁻¹ وميل −(R₁ + r)/L. E/L = 3000 ⇒ L = 6/3000 = **2 mH**. (0,5)
2.2.2. الميل يساوي −(R₁ + r)/L = −5·10⁵ s⁻¹ ⇒ R₁ + r = 5·10⁵ × 2·10⁻³ = 1000 Ω ⇒ τ = L/(R₁ + r) = 2·10⁻³/1000 = **2 µs**. (0,5)`,
      },
      {
        questionAr: String.raw`**التمرين 5 (5 نقط).** الميكانيك. الجزءان مستقلان.

**الجزء 1: سقوط شاقولي لكرية في سائل.**
كرية (mB = 5,0 g، ρB = 5,526·10³ kg·m⁻³) تُترك تنطلق بدون سرعة عند z = 0 في سائل (L) كثافته الحجمية ρL. الاحتكاك المائع f = −μ·v؛ دفع أرخميدس FA = −ρL·VB·g؛ g = 10 m·s⁻². الشكل 2 يعطي vz(t)؛ (T) المماس في المبدأ.
1. بيّن أن dvz/dt + (1/τ)vz = g(1 − ρL/ρB).
2.1. حدّد السرعة الحدية Vℓ.
2.2. حدّد τ.
2.3. حدّد التسارع a₀ عند t = 0.
3. استنتج قيمتي μ و ρL.

**الجزء 2: حركة نظام ميكانيكي.**
حمولة (C) كتلتها m = 100 kg على مستوى مائل (α = 45°)، أسطوانة شعاعها r = 10 cm وعزم عطالتها J_Δ = 2·10⁻² kg·m²، حبل غير قابل للتمدد. المعادلة الزمنية للأسطوانة هي θ(t) = 20t².
1.1. تحقق أن تسارع G هو aG = 4 m·s⁻².
1.2. حدّد المسافة d المقطوعة خلال أول ثانيتين.
2. بيّن أن aG = (M/r − m·g·sin α)/(J_Δ/r² + m) واحسب M.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1. mB·dvz/dt = mB·g − ρL·VB·g − μ·vz؛ مع mB = ρB·VB: **dvz/dt + (μ/mB)vz = g(1 − ρL/ρB)**، τ = mB/μ. (0,75)
2.1. المنحنى يؤول إلى **Vℓ = 0,7 m·s⁻¹**. (0,25)
2.2. المماس في المبدأ يقطع المقارب عند t = τ: **τ = 0,1 s**. (0,25)
2.3. a₀ = ميل (T) عند t = 0: **a₀ = 7 m·s⁻²**. (0,5)
3. μ = mB/τ = 5,0·10⁻³/0,1 = **5·10⁻² kg·s⁻¹**؛ في النظام الدائم g(1 − ρL/ρB) = Vℓ/τ ⇒ ρL = ρB(1 − Vℓ/(gτ)) = 5,526·10³(1 − 0,7/1) ≈ **1,658·10³ kg·m⁻³**. (1 ن)
1.1. θ = 20t² ⇒ θ̈ = 40 rad·s⁻²؛ x = r·θ ⇒ aG = r·θ̈ = 0,10 × 40 = **4 m·s⁻²**. (0,5)
1.2. d = ½·aG·t² = ½ × 4 × 4 = **8 m**. (0,75)
2. الإزاحة: T − m·g·sin α = m·aG؛ الدوران: M − T·r = J_Δ·(aG/r) ⇒ M = J_Δ·aG/r + r(T) ⇒ **aG = (M/r − m·g·sin α)/(J_Δ/r² + m)**. مع aG = 4: M = r[m·aG + m·g·sin α + J_Δ·aG/r²] = 0,10[400 + 707 + 8] ≈ **1,115·10² N·m**. (1 ن)`,
      },
    ],
  },
};
