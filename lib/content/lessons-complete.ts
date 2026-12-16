import type { Lesson } from "../types";

export const LESSONS_COMPLETE: Lesson[] = [
  {
    slug: "math-1bac-equations",
    subject: "math",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Équations et inéquations", ar: "المعادلات والمتراجحات", dar: "Équations et inéquations" },
    summary: { fr: "Résoudre équations et inéquations du premier et second degré.", ar: "حل المعادلات والمتراجحات من الدرجة الأولى والثانية.", dar: "Résoudre équations et inéquations du premier et second degré." },
    minutes: 8,
    module: "Algèbre",
    fiche: { fr: String.raw`- Équations du 1er degré : Une équation du premier degré : ax + b = 0, avec a ≠ 0. Solution : x =…
- Équations du 2nd degré : ax² + bx + c = 0. Discriminant Δ = b² - 4ac. Si Δ>0 : deux racines ; Δ=0…
- Inéquations : Pour résoudre ax² + bx + c > 0, on étudie le signe du trinôme selon Δ et le…`, ar: String.raw`Résoudre équations et inéquations du premier et second degré.` },
    chunks: [
      {
        title: "Équations du 1er degré",
        body: String.raw`Une équation du premier degré : ax + b = 0, avec a ≠ 0. Solution : x = -b/a. Pour une inéquation ax + b > 0, on divise par a en gardant le sens si a>0, en inversant si a<0.`,
        checkpoint: {
          q: "Si 2x - 6 = 0 alors x = ?",
          options: ["2", "3", "6", "-3"],
          answer: 1,
          explain: "x = 6/2 = 3.",
        },
      },
      {
        title: "Équations du 2nd degré",
        body: String.raw`ax² + bx + c = 0. Discriminant Δ = b² - 4ac. Si Δ>0 : deux racines ; Δ=0 : une racine double ; Δ<0 : pas de racine réelle.`,
        checkpoint: {
          q: "Δ = b² - 4ac sert à :",
          options: ["calculer le discriminant", "calculer la somme", "calculer le produit", "trouver q"],
          answer: 0,
          explain: "Δ est le discriminant.",
        },
      },
      {
        title: "Inéquations",
        body: String.raw`Pour résoudre ax² + bx + c > 0, on étudie le signe du trinôme selon Δ et le coefficient a.`,
        checkpoint: {
          q: "Si a>0 et Δ<0, le trinôme est :",
          options: ["toujours positif", "toujours négatif", "nul", "variable"],
          answer: 0,
          explain: "Parabole au-dessus de l'axe.",
        },
      }
    ],
    extra: [
      {
        q: "L'inéquation 2x+4>0 donne :",
        options: ["x>-2", "x< -2", "x>2", "x<2"],
        answer: 0,
        explain: "x>-2.",
      }
    ],
    videos: [
      {
        title: { fr: "Équations du 1er degré", ar: "Équations du 1er degré", dar: "Équations du 1er degré" },
        url: "https://www.youtube.com/results?search_query=Équations+du+1er+degré",
      },
      {
        title: { fr: "Équations du 2nd degré", ar: "Équations du 2nd degré", dar: "Équations du 2nd degré" },
        url: "https://www.youtube.com/results?search_query=Équations+du+2nd+degré",
      },
      {
        title: { fr: "Inéquations", ar: "Inéquations", dar: "Inéquations" },
        url: "https://www.youtube.com/results?search_query=Inéquations",
      }
    ],
  },
  {
    slug: "math-1bac-denombrement",
    subject: "math",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Dénombrement", ar: "التعداد", dar: "Dénombrement" },
    summary: { fr: "Principes de comptage, arrangements et combinaisons.", ar: "مبادئ العد، الترتيبات والتوافيق.", dar: "Principes de comptage, arrangements et combinaisons." },
    minutes: 8,
    module: "Algèbre",
    fiche: { fr: String.raw`- Principe additif et multiplicatif : Si deux tâches indépendantes ont m et n façons, le total est…
- Arrangements : Nombre d'arrangements de p éléments parmi n : A_n^p = n!/(n-p)!.
- Combinaisons : Combinaisons : C_n^p = n!/(p!(n-p)!).`, ar: String.raw`Principes de comptage, arrangements et combinaisons.` },
    chunks: [
      {
        title: "Principe additif et multiplicatif",
        body: String.raw`Si deux tâches indépendantes ont m et n façons, le total est m×n (multiplicatif) ou m+n (additif selon les cas).`,
        checkpoint: {
          q: "Deux vêtements et 3 pantalons donnent :",
          options: ["5", "6", "3", "2"],
          answer: 1,
          explain: "2×3=6.",
        },
      },
      {
        title: "Arrangements",
        body: String.raw`Nombre d'arrangements de p éléments parmi n : A_n^p = n!/(n-p)!.`,
        checkpoint: {
          q: "A_5^2 = ?",
          options: ["20", "10", "120", "5"],
          answer: 0,
          explain: "5×4=20.",
        },
      },
      {
        title: "Combinaisons",
        body: String.raw`Combinaisons : C_n^p = n!/(p!(n-p)!).`,
        checkpoint: {
          q: "C_4^2 = ?",
          options: ["6", "4", "12", "24"],
          answer: 0,
          explain: "4!/(2!2!)=6.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Principe additif et multiplicatif", ar: "Principe additif et multiplicatif", dar: "Principe additif et multiplicatif" },
        url: "https://www.youtube.com/results?search_query=Principe+additif+et+multiplicatif",
      },
      {
        title: { fr: "Arrangements", ar: "Arrangements", dar: "Arrangements" },
        url: "https://www.youtube.com/results?search_query=Arrangements",
      },
      {
        title: { fr: "Combinaisons", ar: "Combinaisons", dar: "Combinaisons" },
        url: "https://www.youtube.com/results?search_query=Combinaisons",
      }
    ],
  },
  {
    slug: "math-2bac-analyse",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Analyse : limites, dérivation, suites, intégrales", ar: "التحليل: النهايات، الاشتقاق، المتتاليات، التكامل", dar: "Analyse : limites, dérivation, suites, intégrales" },
    summary: { fr: "Limites, continuité, dérivation, suites, log, exp, éq. diff., intégrales.", ar: "النهايات، الاتصال، الاشتقاق، المتتاليات، اللوغاريتم، الأسية، المعادلات التفاضلية، التكامل.", dar: "Limites, continuité, dérivation, suites, log, exp, éq. diff., intégrales." },
    minutes: 8,
    module: "Algèbre",
    fiche: { fr: String.raw`- Limites et continuité : lim_{x→a} f(x) = L si f(x) approche L. Continuité en a si f(a) définie et…
- Dérivation : f'(x) = lim (f(x+h)-f(x))/h. Règles : (uv)'=u'v+uv', (u/v)'=(u'v-uv')/v².
- Suites numériques : Suite u_n. Convergence si limite finie. Suite arithmétique/geometric.
- Fonctions log et exp : ln'(x)=1/x, exp'(x)=exp(x). ln(xy)=ln x+ln y.
- Équations différentielles : y' + ay = b. Solution générale : y = y_h + y_p.
- Calcul intégral : ∫ f(x) dx = F(x)+C. Aire = ∫_a^b f(x) dx.`, ar: String.raw`Limites, continuité, dérivation, suites, log, exp, éq. diff., intégrales.` },
    chunks: [
      {
        title: "Limites et continuité",
        body: String.raw`lim_{x→a} f(x) = L si f(x) approche L. Continuité en a si f(a) définie et limite = f(a).`,
        checkpoint: {
          q: "Une fonction continue en a vérifie :",
          options: ["lim = f(a)", "f(a)=0", "lim=∞", "f dérivable"],
          answer: 0,
          explain: "Définition de la continuité.",
        },
      },
      {
        title: "Dérivation",
        body: String.raw`f'(x) = lim (f(x+h)-f(x))/h. Règles : (uv)'=u'v+uv', (u/v)'=(u'v-uv')/v².`,
        checkpoint: {
          q: "Dérivée de x² :",
          options: ["2x", "x", "x²", "2"],
          answer: 0,
          explain: "2x.",
        },
      },
      {
        title: "Suites numériques",
        body: String.raw`Suite u_n. Convergence si limite finie. Suite arithmétique/geometric.`,
        checkpoint: {
          q: "Suite géométrique de raison q converge si :",
          options: ["|q|<1", "q>1", "q<0", "q=1"],
          answer: 0,
          explain: "|q|<1.",
        },
      },
      {
        title: "Fonctions log et exp",
        body: String.raw`ln'(x)=1/x, exp'(x)=exp(x). ln(xy)=ln x+ln y.`,
        checkpoint: {
          q: "Dérivée de ln x :",
          options: ["1/x", "x", "ln x", "e^x"],
          answer: 0,
          explain: "1/x.",
        },
      },
      {
        title: "Équations différentielles",
        body: String.raw`y' + ay = b. Solution générale : y = y_h + y_p.`,
        checkpoint: {
          q: "Solution de y'=ky :",
          options: ["Ce^kx", "C", "kx", "0"],
          answer: 0,
          explain: "Ce^{kx}.",
        },
      },
      {
        title: "Calcul intégral",
        body: String.raw`∫ f(x) dx = F(x)+C. Aire = ∫_a^b f(x) dx.`,
        checkpoint: {
          q: "Primitive de x^n (n≠-1) :",
          options: ["x^{n+1}/(n+1)", "x^n/n", "nx^{n-1}", "ln x"],
          answer: 0,
          explain: "x^{n+1}/(n+1).",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Limites et continuité", ar: "Limites et continuité", dar: "Limites et continuité" },
        url: "https://www.youtube.com/results?search_query=Limites+et+continuité",
      },
      {
        title: { fr: "Dérivation", ar: "Dérivation", dar: "Dérivation" },
        url: "https://www.youtube.com/results?search_query=Dérivation",
      },
      {
        title: { fr: "Suites numériques", ar: "Suites numériques", dar: "Suites numériques" },
        url: "https://www.youtube.com/results?search_query=Suites+numériques",
      },
      {
        title: { fr: "Fonctions log et exp", ar: "Fonctions log et exp", dar: "Fonctions log et exp" },
        url: "https://www.youtube.com/results?search_query=Fonctions+log+et+exp",
      },
      {
        title: { fr: "Équations différentielles", ar: "Équations différentielles", dar: "Équations différentielles" },
        url: "https://www.youtube.com/results?search_query=Équations+différentielles",
      },
      {
        title: { fr: "Calcul intégral", ar: "Calcul intégral", dar: "Calcul intégral" },
        url: "https://www.youtube.com/results?search_query=Calcul+intégral",
      }
    ],
  },
  {
    slug: "math-2bac-algebre",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc"],
    title: { fr: "Algèbre : complexes, espaces vectoriels, structures", ar: "الجبر: الأعداد العقدية، الفضاءات المتجهية، البنيات", dar: "Algèbre : complexes, espaces vectoriels, structures" },
    summary: { fr: "Nombres complexes, produit scalaire/vectoriel, espaces vectoriels, structures algébriques.", ar: "الأعداد العقدية، الجداء السلمي والمتجهي، الفضاءات المتجهية، البنيات الجبرية.", dar: "Nombres complexes, produit scalaire/vectoriel, espaces vectoriels, structures algébriques." },
    minutes: 8,
    module: "Géométrie",
    fiche: { fr: String.raw`- Nombres complexes : z = a+ib, module |z|=√(a²+b²), argument arg z. Forme exponentielle z=re^{iθ}.
- Produit scalaire et vectoriel : Dans l'espace, u·v = |u||v|cos θ. u∧v est perpendiculaire aux…
- Espaces vectoriels : Un espace vectoriel a addition et multiplication par scalaire vérifiant 8…
- Structures algébriques : Groupe : ensemble avec loi associative, neutre, inverse. Anneau, corps.
- Arithmétique dans Z : Divisibilité, PGCD, PPCM, théorème de Bézout, congruences.`, ar: String.raw`Nombres complexes, produit scalaire/vectoriel, espaces vectoriels, structures algébriques.` },
    chunks: [
      {
        title: "Nombres complexes",
        body: String.raw`z = a+ib, module |z|=√(a²+b²), argument arg z. Forme exponentielle z=re^{iθ}.`,
        checkpoint: {
          q: "Module de 3+4i :",
          options: ["5", "7", "25", "1"],
          answer: 0,
          explain: "√(9+16)=5.",
        },
      },
      {
        title: "Produit scalaire et vectoriel",
        body: String.raw`Dans l'espace, u·v = |u||v|cos θ. u∧v est perpendiculaire aux deux.`,
        checkpoint: {
          q: "Produit scalaire de deux vecteurs perpendiculaires :",
          options: ["0", "1", "|u||v|", "-1"],
          answer: 0,
          explain: "cos90=0.",
        },
      },
      {
        title: "Espaces vectoriels",
        body: String.raw`Un espace vectoriel a addition et multiplication par scalaire vérifiant 8 axiomes.`,
        checkpoint: {
          q: "R^n est un espace vectoriel sur :",
          options: ["R", "N", "Z", "C"],
          answer: 0,
          explain: "Sur R.",
        },
      },
      {
        title: "Structures algébriques",
        body: String.raw`Groupe : ensemble avec loi associative, neutre, inverse. Anneau, corps.`,
        checkpoint: {
          q: "Un groupe nécessite un élément :",
          options: ["neutre", "absorbant", "nul", "maximal"],
          answer: 0,
          explain: "Élément neutre.",
        },
      },
      {
        title: "Arithmétique dans Z",
        body: String.raw`Divisibilité, PGCD, PPCM, théorème de Bézout, congruences.`,
        checkpoint: {
          q: "PGCD(12,18) =",
          options: ["6", "3", "2", "1"],
          answer: 0,
          explain: "6.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Nombres complexes", ar: "Nombres complexes", dar: "Nombres complexes" },
        url: "https://www.youtube.com/results?search_query=Nombres+complexes",
      },
      {
        title: { fr: "Produit scalaire et vectoriel", ar: "Produit scalaire et vectoriel", dar: "Produit scalaire et vectoriel" },
        url: "https://www.youtube.com/results?search_query=Produit+scalaire+et+vectoriel",
      },
      {
        title: { fr: "Espaces vectoriels", ar: "Espaces vectoriels", dar: "Espaces vectoriels" },
        url: "https://www.youtube.com/results?search_query=Espaces+vectoriels",
      },
      {
        title: { fr: "Structures algébriques", ar: "Structures algébriques", dar: "Structures algébriques" },
        url: "https://www.youtube.com/results?search_query=Structures+algébriques",
      },
      {
        title: { fr: "Arithmétique dans Z", ar: "Arithmétique dans Z", dar: "Arithmétique dans Z" },
        url: "https://www.youtube.com/results?search_query=Arithmétique+dans+Z",
      }
    ],
  },
  {
    slug: "math-2bac-probabilites",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    title: { fr: "Probabilités et variables aléatoires", ar: "الاحتمالات والمتغيرات العشوائية", dar: "Probabilités et variables aléatoires" },
    summary: { fr: "Calcul des probabilités, variables aléatoires, lois.", ar: "حساب الاحتمالات، المتغيرات العشوائية، القوانين.", dar: "Calcul des probabilités, variables aléatoires, lois." },
    minutes: 8,
    module: "Probabilités & Statistiques",
    fiche: { fr: String.raw`- Probabilités : P(A∪B)=P(A)+P(B)-P(A∩B). Indépendance : P(A∩B)=P(A)P(B).
- Variables aléatoires : Espérance E(X)=Σ x_i p_i. Variance V(X)=E(X²)-E(X)².
- Lois usuelles : Loi binomiale B(n,p) : P(X=k)=C(n,k)p^k(1-p)^{n-k}.`, ar: String.raw`Calcul des probabilités, variables aléatoires, lois.` },
    chunks: [
      {
        title: "Probabilités",
        body: String.raw`P(A∪B)=P(A)+P(B)-P(A∩B). Indépendance : P(A∩B)=P(A)P(B).`,
        checkpoint: {
          q: "Si A et B indépendants, P(A∩B)=",
          options: ["P(A)+P(B)", "P(A)P(B)", "P(A)-P(B)", "0"],
          answer: 1,
          explain: "Produit.",
        },
      },
      {
        title: "Variables aléatoires",
        body: String.raw`Espérance E(X)=Σ x_i p_i. Variance V(X)=E(X²)-E(X)².`,
        checkpoint: {
          q: "E(X) est la :",
          options: ["moyenne", "variance", "médiane", "mode"],
          answer: 0,
          explain: "Moyenne pondérée.",
        },
      },
      {
        title: "Lois usuelles",
        body: String.raw`Loi binomiale B(n,p) : P(X=k)=C(n,k)p^k(1-p)^{n-k}.`,
        checkpoint: {
          q: "Espérance d'une binomiale B(n,p) :",
          options: ["np", "n/p", "p/n", "n+p"],
          answer: 0,
          explain: "np.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Probabilités", ar: "Probabilités", dar: "Probabilités" },
        url: "https://www.youtube.com/results?search_query=Probabilités",
      },
      {
        title: { fr: "Variables aléatoires", ar: "Variables aléatoires", dar: "Variables aléatoires" },
        url: "https://www.youtube.com/results?search_query=Variables+aléatoires",
      },
      {
        title: { fr: "Lois usuelles", ar: "Lois usuelles", dar: "Lois usuelles" },
        url: "https://www.youtube.com/results?search_query=Lois+usuelles",
      }
    ],
  },
  {
    slug: "pc-2bac-electricite-avancee",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc"],
    title: { fr: "Électricité avancée : RL, RLC, oscillations forcées, modulation", ar: "الكهرباء المتقدمة: RL, RLC، التذبذبات القسرية، تضمين الوسع", dar: "Électricité avancée : RL, RLC, oscillations forcées, modulation" },
    summary: { fr: "Dipôle RL, oscillations libres/forcées RLC, modulation d'amplitude.", ar: "ثنائي القطب RL، التذبذبات الحرة/القسرية RLC، تضمين الوسع.", dar: "Dipôle RL, oscillations libres/forcées RLC, modulation d'amplitude." },
    minutes: 8,
    module: "Électricité",
    fiche: { fr: String.raw`- Dipôle RL : u_R + u_L = E. Constante de temps τ = L/R. i(t) = (E/R)(1 - e^{-t/τ}).
- Oscillations libres RLC : Équation : L q'' + R q' + q/C = 0. Pseudo-période dépend de R.
- Oscillations forcées : En régime sinusoïdal, amplitude dépend de la fréquence d'excitation…
- Modulation d'amplitude : s(t) = (A+a(t)) cos(ω_p t). Bande passante = 2 f_max.`, ar: String.raw`Dipôle RL, oscillations libres/forcées RLC, modulation d'amplitude.` },
    chunks: [
      {
        title: "Dipôle RL",
        body: String.raw`u_R + u_L = E. Constante de temps τ = L/R. i(t) = (E/R)(1 - e^{-t/τ}).`,
        checkpoint: {
          q: "Constante de temps d'un dipôle RL :",
          options: ["L/R", "R/L", "RC", "1/RC"],
          answer: 0,
          explain: "τ=L/R.",
        },
      },
      {
        title: "Oscillations libres RLC",
        body: String.raw`Équation : L q'' + R q' + q/C = 0. Pseudo-période dépend de R.`,
        checkpoint: {
          q: "Régime apériodique si :",
          options: ["R grand", "R=0", "C grand", "L=0"],
          answer: 0,
          explain: "R suffisamment grand.",
        },
      },
      {
        title: "Oscillations forcées",
        body: String.raw`En régime sinusoïdal, amplitude dépend de la fréquence d'excitation. Résonance quand ω=ω0.`,
        checkpoint: {
          q: "Résonance en courant quand :",
          options: ["ω=ω0", "ω=0", "R=0", "C=0"],
          answer: 0,
          explain: "Fréquence propre.",
        },
      },
      {
        title: "Modulation d'amplitude",
        body: String.raw`s(t) = (A+a(t)) cos(ω_p t). Bande passante = 2 f_max.`,
        checkpoint: {
          q: "La bande passante d'un signal modulé AM :",
          options: ["2 f_max", "f_max", "f_porteuse", "0"],
          answer: 0,
          explain: "2 f_max.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Dipôle RL", ar: "Dipôle RL", dar: "Dipôle RL" },
        url: "https://www.youtube.com/results?search_query=Dipôle+RL",
      },
      {
        title: { fr: "Oscillations libres RLC", ar: "Oscillations libres RLC", dar: "Oscillations libres RLC" },
        url: "https://www.youtube.com/results?search_query=Oscillations+libres+RLC",
      },
      {
        title: { fr: "Oscillations forcées", ar: "Oscillations forcées", dar: "Oscillations forcées" },
        url: "https://www.youtube.com/results?search_query=Oscillations+forcées",
      },
      {
        title: { fr: "Modulation d'amplitude", ar: "Modulation d'amplitude", dar: "Modulation d'amplitude" },
        url: "https://www.youtube.com/results?search_query=Modulation+d'amplitude",
      }
    ],
  },
  {
    slug: "pc-2bac-mecanique",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Mécanique : Newton, mouvements, énergie", ar: "الميكانيك: نيوتن، الحركات، الطاقة", dar: "Mécanique : Newton, mouvements, énergie" },
    summary: { fr: "Lois de Newton, chute, mouvements plans, satellites, rotation, oscillants, énergie.", ar: "قوانين نيوتن، السقوط، الحركات المستوية، الأقمار، الدوران، المتذبذبات، الطاقة.", dar: "Lois de Newton, chute, mouvements plans, satellites, rotation, oscillants, énergie." },
    minutes: 8,
    module: "Mécanique",
    fiche: { fr: String.raw`- Lois de Newton : ΣF = m a. Principe d'inertie, action-réaction.
- Chute verticale : Avec frottement : m dv/dt = mg - kv. Vitesse limite v_lim = mg/k.
- Mouvements plans : Projectile : x=v0 cosθ t, y=v0 sinθ t - ½ g t². Particule chargée dans E ou B.
- Satellites et planètes : Loi de gravitation : F = G m M / r². Orbite circulaire : v = √(GM/r).
- Rotation d'un solide : ΣM = J dω/dt. Énergie cinétique de rotation Ec = ½ J ω².
- Aspects énergétiques : Théorème de l'énergie cinétique : ΔEc = Σ W(F). Énergie mécanique…`, ar: String.raw`Lois de Newton, chute, mouvements plans, satellites, rotation, oscillants, énergie.` },
    chunks: [
      {
        title: "Lois de Newton",
        body: String.raw`ΣF = m a. Principe d'inertie, action-réaction.`,
        checkpoint: {
          q: "Deuxième loi de Newton :",
          options: ["F=ma", "F=mv", "F=m/a", "F=a/m"],
          answer: 0,
          explain: "F=ma.",
        },
      },
      {
        title: "Chute verticale",
        body: String.raw`Avec frottement : m dv/dt = mg - kv. Vitesse limite v_lim = mg/k.`,
        checkpoint: {
          q: "En chute libre sans frottement, accélération :",
          options: ["g", "0", "v", "m"],
          answer: 0,
          explain: "g.",
        },
      },
      {
        title: "Mouvements plans",
        body: String.raw`Projectile : x=v0 cosθ t, y=v0 sinθ t - ½ g t². Particule chargée dans E ou B.`,
        checkpoint: {
          q: "Trajectoire d'un projectile dans le vide :",
          options: ["parabole", "droite", "cercle", "ellipse"],
          answer: 0,
          explain: "Parabole.",
        },
      },
      {
        title: "Satellites et planètes",
        body: String.raw`Loi de gravitation : F = G m M / r². Orbite circulaire : v = √(GM/r).`,
        checkpoint: {
          q: "Vitesse orbitale circulaire :",
          options: ["√(GM/r)", "GM/r", "r/GM", "GM r"],
          answer: 0,
          explain: "√(GM/r).",
        },
      },
      {
        title: "Rotation d'un solide",
        body: String.raw`ΣM = J dω/dt. Énergie cinétique de rotation Ec = ½ J ω².`,
        checkpoint: {
          q: "Moment d'inertie J pour une masse ponctuelle :",
          options: ["m r²", "m r", "m/r", "r/m"],
          answer: 0,
          explain: "m r².",
        },
      },
      {
        title: "Aspects énergétiques",
        body: String.raw`Théorème de l'énergie cinétique : ΔEc = Σ W(F). Énergie mécanique conservée si forces conservatrices.`,
        checkpoint: {
          q: "L'énergie mécanique se conserve si :",
          options: ["forces conservatrices", "frottements", "forces non conservatives", "vitesse nulle"],
          answer: 0,
          explain: "Forces conservatrices.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Lois de Newton", ar: "Lois de Newton", dar: "Lois de Newton" },
        url: "https://www.youtube.com/results?search_query=Lois+de+Newton",
      },
      {
        title: { fr: "Chute verticale", ar: "Chute verticale", dar: "Chute verticale" },
        url: "https://www.youtube.com/results?search_query=Chute+verticale",
      },
      {
        title: { fr: "Mouvements plans", ar: "Mouvements plans", dar: "Mouvements plans" },
        url: "https://www.youtube.com/results?search_query=Mouvements+plans",
      },
      {
        title: { fr: "Satellites et planètes", ar: "Satellites et planètes", dar: "Satellites et planètes" },
        url: "https://www.youtube.com/results?search_query=Satellites+et+planètes",
      },
      {
        title: { fr: "Rotation d'un solide", ar: "Rotation d'un solide", dar: "Rotation d'un solide" },
        url: "https://www.youtube.com/results?search_query=Rotation+d'un+solide",
      },
      {
        title: { fr: "Aspects énergétiques", ar: "Aspects énergétiques", dar: "Aspects énergétiques" },
        url: "https://www.youtube.com/results?search_query=Aspects+énergétiques",
      }
    ],
  },
  {
    slug: "pc-2bac-chimie",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: { fr: "Chimie : cinétique, équilibres, piles, électrolyse, organique", ar: "الكيمياء: الحركية، التوازنات، الأعمدة، التحليل الكهربائي، العضوية", dar: "Chimie : cinétique, équilibres, piles, électrolyse, organique" },
    summary: { fr: "Cinétique chimique, équilibres, acides-bases, piles, électrolyse, chimie organique.", ar: "الحركية الكيميائية، التوازنات، الأحماض والقواعد، الأعمدة، التحليل الكهربائي، الكيمياء العضوية.", dar: "Cinétique chimique, équilibres, acides-bases, piles, électrolyse, chimie organique." },
    minutes: 8,
    module: "Électricité",
    fiche: { fr: String.raw`- Cinétique chimique : Vitesse de réaction v = (1/ν_i) d[C_i]/dt. Temps de demi-réaction.
- Équilibres chimiques : K = [produits]^ν/[réactifs]^ν. Si Q<K, réaction vers produits.
- Acides et bases : pH = -log[H3O+]. Dosage acido-basique : équivalence quand n_acide = n_base.
- Piles et électrolyse : Pile : transformation spontanée produit de l'énergie électrique…
- Chimie organique : Estérification : acide + alcool ⇌ ester + eau. Hydrolyse inverse.`, ar: String.raw`Cinétique chimique, équilibres, acides-bases, piles, électrolyse, chimie organique.` },
    chunks: [
      {
        title: "Cinétique chimique",
        body: String.raw`Vitesse de réaction v = (1/ν_i) d[C_i]/dt. Temps de demi-réaction.`,
        checkpoint: {
          q: "La vitesse de réaction s'exprime en :",
          options: ["mol·L⁻¹·s⁻¹", "mol", "L", "s"],
          answer: 0,
          explain: "mol·L⁻¹·s⁻¹.",
        },
      },
      {
        title: "Équilibres chimiques",
        body: String.raw`K = [produits]^ν/[réactifs]^ν. Si Q<K, réaction vers produits.`,
        checkpoint: {
          q: "Constante d'équilibre K dépend de :",
          options: ["température", "concentration", "pression", "volume"],
          answer: 0,
          explain: "Température.",
        },
      },
      {
        title: "Acides et bases",
        body: String.raw`pH = -log[H3O+]. Dosage acido-basique : équivalence quand n_acide = n_base.`,
        checkpoint: {
          q: "pH d'une solution neutre à 25°C :",
          options: ["7", "0", "14", "1"],
          answer: 0,
          explain: "7.",
        },
      },
      {
        title: "Piles et électrolyse",
        body: String.raw`Pile : transformation spontanée produit de l'énergie électrique. Électrolyse : forcée.`,
        checkpoint: {
          q: "Dans une pile, l'anode est le site de :",
          options: ["oxydation", "réduction", "neutralisation", "dissolution"],
          answer: 0,
          explain: "Oxydation.",
        },
      },
      {
        title: "Chimie organique",
        body: String.raw`Estérification : acide + alcool ⇌ ester + eau. Hydrolyse inverse.`,
        checkpoint: {
          q: "Esterification est :",
          options: ["réversible", "irréversible", "instantanée", "nucléaire"],
          answer: 0,
          explain: "Réversible.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Cinétique chimique", ar: "Cinétique chimique", dar: "Cinétique chimique" },
        url: "https://www.youtube.com/results?search_query=Cinétique+chimique",
      },
      {
        title: { fr: "Équilibres chimiques", ar: "Équilibres chimiques", dar: "Équilibres chimiques" },
        url: "https://www.youtube.com/results?search_query=Équilibres+chimiques",
      },
      {
        title: { fr: "Acides et bases", ar: "Acides et bases", dar: "Acides et bases" },
        url: "https://www.youtube.com/results?search_query=Acides+et+bases",
      },
      {
        title: { fr: "Piles et électrolyse", ar: "Piles et électrolyse", dar: "Piles et électrolyse" },
        url: "https://www.youtube.com/results?search_query=Piles+et+électrolyse",
      },
      {
        title: { fr: "Chimie organique", ar: "Chimie organique", dar: "Chimie organique" },
        url: "https://www.youtube.com/results?search_query=Chimie+organique",
      }
    ],
  },
  {
    slug: "svt-1bac",
    subject: "svt",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "lettres"],
    title: { fr: "SVT 1ère année : reproduction, hérédité, écologie", ar: "علوم الحياة والأرض 1: التوالد، الوراثة، البيئة", dar: "SVT 1ère année : reproduction, hérédité, écologie" },
    summary: { fr: "Reproduction humaine, hérédité humaine, environnement et écologie.", ar: "التوالد عند الإنسان، الوراثة البشرية، البيئة وعلم البيئة.", dar: "Reproduction humaine, hérédité humaine, environnement et écologie." },
    minutes: 8,
    module: "Génétique",
    fiche: { fr: String.raw`- Reproduction humaine : Gamétogenèse, fécondation, développement embryonnaire, cycle hormonal.
- Hérédité humaine : Lois de Mendel : ségrégation et indépendance. Groupes sanguins ABO.
- Environnement et écologie : Écosystème, chaînes alimentaires, cycles de la matière, pollution.`, ar: String.raw`Reproduction humaine, hérédité humaine, environnement et écologie.` },
    chunks: [
      {
        title: "Reproduction humaine",
        body: String.raw`Gamétogenèse, fécondation, développement embryonnaire, cycle hormonal.`,
        checkpoint: {
          q: "La fécondation a lieu dans :",
          options: ["trompe utérine", "utérus", "ovaire", "vagin"],
          answer: 0,
          explain: "Trompe utérine.",
        },
      },
      {
        title: "Hérédité humaine",
        body: String.raw`Lois de Mendel : ségrégation et indépendance. Groupes sanguins ABO.`,
        checkpoint: {
          q: "Un hétérozygote Aa exprime le phénotype :",
          options: ["dominant", "récessif", "intermédiaire", "nul"],
          answer: 0,
          explain: "Dominant.",
        },
      },
      {
        title: "Environnement et écologie",
        body: String.raw`Écosystème, chaînes alimentaires, cycles de la matière, pollution.`,
        checkpoint: {
          q: "Producteur dans une chaîne alimentaire :",
          options: ["plante verte", "herbivore", "carnivore", "décomposeur"],
          answer: 0,
          explain: "Plante verte.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Reproduction humaine", ar: "Reproduction humaine", dar: "Reproduction humaine" },
        url: "https://www.youtube.com/results?search_query=Reproduction+humaine",
      },
      {
        title: { fr: "Hérédité humaine", ar: "Hérédité humaine", dar: "Hérédité humaine" },
        url: "https://www.youtube.com/results?search_query=Hérédité+humaine",
      },
      {
        title: { fr: "Environnement et écologie", ar: "Environnement et écologie", dar: "Environnement et écologie" },
        url: "https://www.youtube.com/results?search_query=Environnement+et+écologie",
      }
    ],
  },
  {
    slug: "svt-2bac",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["svt"],
    title: { fr: "SVT 2ème année : génétique, immunologie, géologie", ar: "علوم الحياة والأرض 2: الوراثة، المناعة، الجيولوجيا", dar: "SVT 2ème année : génétique, immunologie, géologie" },
    summary: { fr: "Consommation matière organique, info génétique, génétique humaine, populations, immunologie, géologie.", ar: "استهلاك المادة العضوية، الخبر الوراثي، الوراثة البشرية، وراثة الساكنة، المناعة، الجيولوجيا.", dar: "Consommation matière organique, info génétique, génétique humaine, populations, immunologie, géologie." },
    minutes: 8,
    module: "Génétique",
    fiche: { fr: String.raw`- Consommation de matière organique : Respiration cellulaire : C6H12O6 + 6O2 → 6CO2 + 6H2O + ATP…
- Information génétique : ADN, transcription, traduction, code génétique, mutations.
- Génétique humaine : Méiose, gamètes, aberrations chromosomiques, maladies génétiques.
- Variation et populations : Sélection naturelle, dérive génétique, équilibre de Hardy-Weinberg.
- Immunologie : Réponse immunitaire, anticorps, vaccins, allergies, VIH.
- Géologie : Tectonique des plaques, chaînes de montagnes, métamorphisme.`, ar: String.raw`Consommation matière organique, info génétique, génétique humaine, populations, immunologie, géologie.` },
    chunks: [
      {
        title: "Consommation de matière organique",
        body: String.raw`Respiration cellulaire : C6H12O6 + 6O2 → 6CO2 + 6H2O + ATP. Fermentation.`,
        checkpoint: {
          q: "La respiration cellulaire produit :",
          options: ["ATP", "O2", "glucose", "éthanol"],
          answer: 0,
          explain: "ATP.",
        },
      },
      {
        title: "Information génétique",
        body: String.raw`ADN, transcription, traduction, code génétique, mutations.`,
        checkpoint: {
          q: "L'ADN est constitué de :",
          options: ["nucléotides", "acides aminés", "protéines", "lipides"],
          answer: 0,
          explain: "Nucléotides.",
        },
      },
      {
        title: "Génétique humaine",
        body: String.raw`Méiose, gamètes, aberrations chromosomiques, maladies génétiques.`,
        checkpoint: {
          q: "La méiose produit des cellules :",
          options: ["haploïdes", "diploïdes", "tetraploïdes", "triploïdes"],
          answer: 0,
          explain: "Haploïdes.",
        },
      },
      {
        title: "Variation et populations",
        body: String.raw`Sélection naturelle, dérive génétique, équilibre de Hardy-Weinberg.`,
        checkpoint: {
          q: "Hardy-Weinberg : p+q =",
          options: ["1", "0", "2", "p"],
          answer: 0,
          explain: "1.",
        },
      },
      {
        title: "Immunologie",
        body: String.raw`Réponse immunitaire, anticorps, vaccins, allergies, VIH.`,
        checkpoint: {
          q: "Les anticorps sont produits par :",
          options: ["lymphocytes B", "globules rouges", "plaquettes", "neurones"],
          answer: 0,
          explain: "Lymphocytes B.",
        },
      },
      {
        title: "Géologie",
        body: String.raw`Tectonique des plaques, chaînes de montagnes, métamorphisme.`,
        checkpoint: {
          q: "Les plaques lithosphériques flottent sur :",
          options: ["asthénosphère", "croûte", "noyau", "manteau supérieur"],
          answer: 0,
          explain: "Asthénosphère.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Consommation de matière organique", ar: "Consommation de matière organique", dar: "Consommation de matière organique" },
        url: "https://www.youtube.com/results?search_query=Consommation+de+matière+organique",
      },
      {
        title: { fr: "Information génétique", ar: "Information génétique", dar: "Information génétique" },
        url: "https://www.youtube.com/results?search_query=Information+génétique",
      },
      {
        title: { fr: "Génétique humaine", ar: "Génétique humaine", dar: "Génétique humaine" },
        url: "https://www.youtube.com/results?search_query=Génétique+humaine",
      },
      {
        title: { fr: "Variation et populations", ar: "Variation et populations", dar: "Variation et populations" },
        url: "https://www.youtube.com/results?search_query=Variation+et+populations",
      },
      {
        title: { fr: "Immunologie", ar: "Immunologie", dar: "Immunologie" },
        url: "https://www.youtube.com/results?search_query=Immunologie",
      },
      {
        title: { fr: "Géologie", ar: "Géologie", dar: "Géologie" },
        url: "https://www.youtube.com/results?search_query=Géologie",
      }
    ],
  },
  {
    slug: "philo-1bac-personne",
    subject: "philo",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "الوضع البشري: الشخص", ar: "الوضع البشري: الشخص", dar: "الوضع البشري: الشخص" },
    summary: { fr: "مجزوءة الوضع البشري: الشخص.", ar: "مجزوءة الوضع البشري: الشخص.", dar: "مجزوءة الوضع البشري: الشخص." },
    minutes: 8,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`مجزوءة الوضع البشري: الشخص.`, ar: String.raw`- مفهوم الشخص : الشخص هو كائن عاقل، حر، مسؤول، يمتلك وعيا وذاكرة، ويتميز بالكرامة.
- الوعي والهوية : الوعي (لوك) أساس الهوية الشخصية؛ الذاكرة تربط present بالماضي.
- الكرامة : الكرامة قيمة مطلقة (كانت)؛ الإنسان غاية في ذاته.` },
    chunks: [
      {
        title: "مفهوم الشخص",
        body: String.raw`الشخص هو كائن عاقل، حر، مسؤول، يمتلك وعيا وذاكرة، ويتميز بالكرامة.`,
        checkpoint: {
          q: "الشخص يتميز ب:",
          options: ["العقل والحرية", "القوة", "الثروة", "السلطة"],
          answer: 0,
          explain: "العقل والحرية.",
        },
      },
      {
        title: "الوعي والهوية",
        body: String.raw`الوعي (لوك) أساس الهوية الشخصية؛ الذاكرة تربط present بالماضي.`,
        checkpoint: {
          q: "حسب لوك، الهوية الشخصية تقوم على:",
          options: ["الوعي", "الجسم", "المال", "السلطة"],
          answer: 0,
          explain: "الوعي.",
        },
      },
      {
        title: "الكرامة",
        body: String.raw`الكرامة قيمة مطلقة (كانت)؛ الإنسان غاية في ذاته.`,
        checkpoint: {
          q: "كانت يعتبر الإنسان:",
          options: ["غاية في ذاته", "وسيلة", "أداة", "مجرد جسم"],
          answer: 0,
          explain: "غاية في ذاته.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "مفهوم الشخص", ar: "مفهوم الشخص", dar: "مفهوم الشخص" },
        url: "https://www.youtube.com/results?search_query=مفهوم+الشخص",
      },
      {
        title: { fr: "الوعي والهوية", ar: "الوعي والهوية", dar: "الوعي والهوية" },
        url: "https://www.youtube.com/results?search_query=الوعي+والهوية",
      },
      {
        title: { fr: "الكرامة", ar: "الكرامة", dar: "الكرامة" },
        url: "https://www.youtube.com/results?search_query=الكرامة",
      }
    ],
  },
  {
    slug: "philo-1bac-autrui",
    subject: "philo",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "الوضع البشري: الغير", ar: "الوضع البشري: الغير", dar: "الوضع البشري: الغير" },
    summary: { fr: "مجزوءة الوضع البشري: الغير.", ar: "مجزوءة الوضع البشري: الغير.", dar: "مجزوءة الوضع البشري: الغير." },
    minutes: 8,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`مجزوءة الوضع البشري: الغير.`, ar: String.raw`- الغير ومشكلة المعرفة : مشكلة الغير: كيف أعرف أن الآخر واعٍ؟ (سوليبسية، تماثل).
- الاعتراف : هيغل: الوعي الذاتي يحتاج إلى اعتراف الغير.
- الحب والصداقة : الحب (أرسطو) صداقة أو رغبة؛ Levinas: مسؤولية لا نهائية أمام الغير.` },
    chunks: [
      {
        title: "الغير ومشكلة المعرفة",
        body: String.raw`مشكلة الغير: كيف أعرف أن الآخر واعٍ؟ (سوليبسية، تماثل).`,
        checkpoint: {
          q: "مشكلة الغير تتعلق ب:",
          options: ["معرفة وعي الآخر", "ثروة الآخر", "قوة الآخر", "شكل الآخر"],
          answer: 0,
          explain: "معرفة وعي الآخر.",
        },
      },
      {
        title: "الاعتراف",
        body: String.raw`هيغل: الوعي الذاتي يحتاج إلى اعتراف الغير.`,
        checkpoint: {
          q: "حسب هيغل، الوعي الذاتي يتحقق عبر:",
          options: ["اعتراف الغير", "العزلة", "الثروة", "القوة"],
          answer: 0,
          explain: "اعتراف الغير.",
        },
      },
      {
        title: "الحب والصداقة",
        body: String.raw`الحب (أرسطو) صداقة أو رغبة؛ Levinas: مسؤولية لا نهائية أمام الغير.`,
        checkpoint: {
          q: "Levinas يؤكد على:",
          options: ["المسؤولية أمام الغير", "الأنانية", "القوة", "المصلحة"],
          answer: 0,
          explain: "المسؤولية.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "الغير ومشكلة المعرفة", ar: "الغير ومشكلة المعرفة", dar: "الغير ومشكلة المعرفة" },
        url: "https://www.youtube.com/results?search_query=الغير+ومشكلة+المعرفة",
      },
      {
        title: { fr: "الاعتراف", ar: "الاعتراف", dar: "الاعتراف" },
        url: "https://www.youtube.com/results?search_query=الاعتراف",
      },
      {
        title: { fr: "الحب والصداقة", ar: "الحب والصداقة", dar: "الحب والصداقة" },
        url: "https://www.youtube.com/results?search_query=الحب+والصداقة",
      }
    ],
  },
  {
    slug: "philo-2bac-histoire",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "الوضع البشري: التاريخ", ar: "الوضع البشري: التاريخ", dar: "الوضع البشري: التاريخ" },
    summary: { fr: "مجزوءة الوضع البشري: التاريخ.", ar: "مجزوءة الوضع البشري: التاريخ.", dar: "مجزوءة الوضع البشري: التاريخ." },
    minutes: 8,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`مجزوءة الوضع البشري: التاريخ.`, ar: String.raw`- طبيعة التاريخ : التاريخ: سلسلة أحداث إنسانية في الزمن. هل هو تقدم أم دورة؟
- الحرية والضرورة : هل التاريخ محدد (ماركس) أم حر (سارت)?
- ذاكرة ونسيان : الذاكرة جوهر التاريخ؛ النسيان شرط للحياة (نيتشه).` },
    chunks: [
      {
        title: "طبيعة التاريخ",
        body: String.raw`التاريخ: سلسلة أحداث إنسانية في الزمن. هل هو تقدم أم دورة؟`,
        checkpoint: {
          q: "التاريخ حسب كانت:",
          options: ["تقدم أخلاقي", "دورة", "صدفة", "ركود"],
          answer: 0,
          explain: "تقدم أخلاقي.",
        },
      },
      {
        title: "الحرية والضرورة",
        body: String.raw`هل التاريخ محدد (ماركس) أم حر (سارت)?`,
        checkpoint: {
          q: "ماركس يرى التاريخ:",
          options: ["صراع طبقات", "حرية مطلقة", "صدفة", "طبيعة"],
          answer: 0,
          explain: "صراع طبقات.",
        },
      },
      {
        title: "ذاكرة ونسيان",
        body: String.raw`الذاكرة جوهر التاريخ؛ النسيان شرط للحياة (نيتشه).`,
        checkpoint: {
          q: "نيتشه يربط النسيان ب:",
          options: ["الحياة", "المعرفة", "القوة", "العدالة"],
          answer: 0,
          explain: "الحياة.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "طبيعة التاريخ", ar: "طبيعة التاريخ", dar: "طبيعة التاريخ" },
        url: "https://www.youtube.com/results?search_query=طبيعة+التاريخ",
      },
      {
        title: { fr: "الحرية والضرورة", ar: "الحرية والضرورة", dar: "الحرية والضرورة" },
        url: "https://www.youtube.com/results?search_query=الحرية+والضرورة",
      },
      {
        title: { fr: "ذاكرة ونسيان", ar: "ذاكرة ونسيان", dar: "ذاكرة ونسيان" },
        url: "https://www.youtube.com/results?search_query=ذاكرة+ونسيان",
      }
    ],
  },
  {
    slug: "philo-2bac-science-humaine",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "المعرفة: مسألة علمية في العلوم الإنسانية", ar: "المعرفة: مسألة علمية في العلوم الإنسانية", dar: "المعرفة: مسألة علمية في العلوم الإنسانية" },
    summary: { fr: "مجزوءة المعرفة: العلمية في العلوم الإنسانية.", ar: "مجزوءة المعرفة: العلمية في العلوم الإنسانية.", dar: "مجزوءة المعرفة: العلمية في العلوم الإنسانية." },
    minutes: 8,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`مجزوءة المعرفة: العلمية في العلوم الإنسانية.`, ar: String.raw`- طبيعة العلوم الإنسانية : هل يمكن تطبيق المنهج التجريبي على الإنسان؟ (ديلتا، فيكو).
- الفهم والتفسير : Dilthey: Naturwissenschaften vs Geisteswissenschaften (شرح vs فهم).
- الذات والموضوع : مشكلة الموضوعية في العلوم الإنسانية: الملاحظ-الملاحظ.` },
    chunks: [
      {
        title: "طبيعة العلوم الإنسانية",
        body: String.raw`هل يمكن تطبيق المنهج التجريبي على الإنسان؟ (ديلتا، فيكو).`,
        checkpoint: {
          q: "فيكو يعتبر التاريخ:",
          options: ["صنع الإنسان", "طبيعة", "صدفة", "قانون"],
          answer: 0,
          explain: "صنع الإنسان.",
        },
      },
      {
        title: "الفهم والتفسير",
        body: String.raw`Dilthey: Naturwissenschaften vs Geisteswissenschaften (شرح vs فهم).`,
        checkpoint: {
          q: "Dilthey يميز:",
          options: ["العلوم الطبيعية والروحية", "الرياضيات والفلسفة", "الفيزياء والكيمياء", "المنطق والأخلاق"],
          answer: 0,
          explain: "العلوم الطبيعية والروحية.",
        },
      },
      {
        title: "الذات والموضوع",
        body: String.raw`مشكلة الموضوعية في العلوم الإنسانية: الملاحظ-الملاحظ.`,
        checkpoint: {
          q: "العلوم الإنسانية تدرس:",
          options: ["الإنسان", "الطبيعة", "الأعداد", "النجوم"],
          answer: 0,
          explain: "الإنسان.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "طبيعة العلوم الإنسانية", ar: "طبيعة العلوم الإنسانية", dar: "طبيعة العلوم الإنسانية" },
        url: "https://www.youtube.com/results?search_query=طبيعة+العلوم+الإنسانية",
      },
      {
        title: { fr: "الفهم والتفسير", ar: "الفهم والتفسير", dar: "الفهم والتفسير" },
        url: "https://www.youtube.com/results?search_query=الفهم+والتفسير",
      },
      {
        title: { fr: "الذات والموضوع", ar: "الذات والموضوع", dar: "الذات والموضوع" },
        url: "https://www.youtube.com/results?search_query=الذات+والموضوع",
      }
    ],
  },
  {
    slug: "philo-2bac-violence",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "السياسة: العنف", ar: "السياسة: العنف", dar: "السياسة: العنف" },
    summary: { fr: "مجزوءة السياسة: العنف.", ar: "مجزوءة السياسة: العنف.", dar: "مجزوءة السياسة: العنف." },
    minutes: 8,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`مجزوءة السياسة: العنف.`, ar: String.raw`- طبيعة العنف : العنف: إكراه بدني/معنوي. هل هو طبيعي (هوبز) أم اجتماعي؟
- العنف والسلطة : Arendt: violence ≠ power; power arises from collective action.
- العنف والقانون : العنف المشروع (ويبر) = سلطة. عنف الدولة.` },
    chunks: [
      {
        title: "طبيعة العنف",
        body: String.raw`العنف: إكراه بدني/معنوي. هل هو طبيعي (هوبز) أم اجتماعي؟`,
        checkpoint: {
          q: "هوبز يرى الحالة الطبيعية:",
          options: ["حرب الكل ضد الكل", "سلام", "عدالة", "تعاون"],
          answer: 0,
          explain: "حرب الكل ضد الكل.",
        },
      },
      {
        title: "العنف والسلطة",
        body: String.raw`Arendt: violence ≠ power; power arises from collective action.`,
        checkpoint: {
          q: "Arendt تميز العنف عن:",
          options: ["السلطة", "القوة", "القانون", "الحق"],
          answer: 0,
          explain: "السلطة.",
        },
      },
      {
        title: "العنف والقانون",
        body: String.raw`العنف المشروع (ويبر) = سلطة. عنف الدولة.`,
        checkpoint: {
          q: "الدولة حسب ويبر تمتلك:",
          options: ["احتكار العنف المشروع", "ثروة", "أرض", "لغة"],
          answer: 0,
          explain: "احتكار العنف المشروع.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "طبيعة العنف", ar: "طبيعة العنف", dar: "طبيعة العنف" },
        url: "https://www.youtube.com/results?search_query=طبيعة+العنف",
      },
      {
        title: { fr: "العنف والسلطة", ar: "العنف والسلطة", dar: "العنف والسلطة" },
        url: "https://www.youtube.com/results?search_query=العنف+والسلطة",
      },
      {
        title: { fr: "العنف والقانون", ar: "العنف والقانون", dar: "العنف والقانون" },
        url: "https://www.youtube.com/results?search_query=العنف+والقانون",
      }
    ],
  },
  {
    slug: "philo-2bac-bonheur",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "الأخلاق: السعادة", ar: "الأخلاق: السعادة", dar: "الأخلاق: السعادة" },
    summary: { fr: "مجزوءة الأخلاق: السعادة.", ar: "مجزوءة الأخلاق: السعادة.", dar: "مجزوءة الأخلاق: السعادة." },
    minutes: 8,
    module: "Notions (المفاهيم)",
    fiche: { fr: String.raw`مجزوءة الأخلاق: السعادة.`, ar: String.raw`-  개념 السعادة : السعادة: غاية أخلاقية. أرسطو: εὐδαιμονία = فضيلة + عقل.
- اللذة والسعادة : اللذة (هيدونيسم) vs السعادة (eudaimonia).
- السعادة والآخرين : السعادة (Spinoza) فرح + قوة الفعل. التضامن.` },
    chunks: [
      {
        title: " 개념 السعادة",
        body: String.raw`السعادة: غاية أخلاقية. أرسطو: εὐδαιμονία = فضيلة + عقل.`,
        checkpoint: {
          q: "أرسطو يربط السعادة ب:",
          options: ["الفضيلة", "المال", "اللذة", "القوة"],
          answer: 0,
          explain: "الفضيلة.",
        },
      },
      {
        title: "اللذة والسعادة",
        body: String.raw`اللذة (هيدونيسم) vs السعادة (eudaimonia).`,
        checkpoint: {
          q: "الهيدونيسم ي centered على:",
          options: ["اللذة", "الفضيلة", "العقل", "الواجب"],
          answer: 0,
          explain: "اللذة.",
        },
      },
      {
        title: "السعادة والآخرين",
        body: String.raw`السعادة (Spinoza) فرح + قوة الفعل. التضامن.`,
        checkpoint: {
          q: "سبينوزا: السعادة = ",
          options: ["زيادة القدرة على الفعل", "لذة", "مال", "قوة"],
          answer: 0,
          explain: "زيادة القدرة على الفعل.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: " 개념 السعادة", ar: " 개념 السعادة", dar: " 개념 السعادة" },
        url: "https://www.youtube.com/results?search_query=+개념+السعادة",
      },
      {
        title: { fr: "اللذة والسعادة", ar: "اللذة والسعادة", dar: "اللذة والسعادة" },
        url: "https://www.youtube.com/results?search_query=اللذة+والسعادة",
      },
      {
        title: { fr: "السعادة والآخرين", ar: "السعادة والآخرين", dar: "السعادة والآخرين" },
        url: "https://www.youtube.com/results?search_query=السعادة+والآخرين",
      }
    ],
  },
  {
    slug: "fr-1bac-oeuvres",
    subject: "fr",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Les œuvres au programme", ar: "المؤلفات المقررة", dar: "Les œuvres au programme" },
    summary: { fr: "La Boîte à Merveilles, Antigone, Le Dernier Jour d'un Condamné.", ar: "علبة العجائب، أنتيغون، آخر يوم لمحكوم عليه بالإعدام.", dar: "La Boîte à Merveilles, Antigone, Le Dernier Jour d'un Condamné." },
    minutes: 8,
    module: "Littérature",
    fiche: { fr: String.raw`- La Boîte à Merveilles : Ahmed Sefrioui : récit autobiographique de l'enfance à Fès.
- Antigone : Jean Anouilh : tragédie moderne sur le conflit entre loi humaine et loi divine.
- Le Dernier Jour d'un Condamné : Victor Hugo : plaidoyer contre la peine de mort.`, ar: String.raw`- علبة العجائب: أحمد سفريوي: سرد سيرة ذاتية عن الطفولة في فاس.
- أنتيغون: جان أنوي: مأساة حديثة حول الصراع بين القانون البشري والقانون الإلهي.
- آخر يوم لمحكوم عليه بالإعدام: فيكتور هوغو: مرافعة ضد عقوبة الإعدام.` },
    chunks: [
      {
        title: "La Boîte à Merveilles",
        body: String.raw`Ahmed Sefrioui : récit autobiographique de l'enfance à Fès.`,
        checkpoint: {
          q: "Auteur de La Boîte à Merveilles :",
          options: ["Sefrioui", "Hugo", "Anouilh", "Camus"],
          answer: 0,
          explain: "Sefrioui.",
        },
      },
      {
        title: "Antigone",
        body: String.raw`Jean Anouilh : tragédie moderne sur le conflit entre loi humaine et loi divine.`,
        checkpoint: {
          q: "Antigone s'oppose à :",
          options: ["Créon", "Ismène", "Polynice", "Hémon"],
          answer: 0,
          explain: "Créon.",
        },
      },
      {
        title: "Le Dernier Jour d'un Condamné",
        body: String.raw`Victor Hugo : plaidoyer contre la peine de mort.`,
        checkpoint: {
          q: "Thème principal du roman :",
          options: ["peine de mort", "amour", "guerre", "voyage"],
          answer: 0,
          explain: "Peine de mort.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "La Boîte à Merveilles", ar: "La Boîte à Merveilles", dar: "La Boîte à Merveilles" },
        url: "https://www.youtube.com/results?search_query=La+Boîte+à+Merveilles",
      },
      {
        title: { fr: "Antigone", ar: "Antigone", dar: "Antigone" },
        url: "https://www.youtube.com/results?search_query=Antigone",
      },
      {
        title: { fr: "Le Dernier Jour d'un Condamné", ar: "Le Dernier Jour d'un Condamné", dar: "Le Dernier Jour d'un Condamné" },
        url: "https://www.youtube.com/results?search_query=Le+Dernier+Jour+d'un+Condamné",
      }
    ],
  },
  {
    slug: "ar-1bac-textes",
    subject: "ar",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "اللغة العربية: النصوص والبلاغة", ar: "اللغة العربية: النصوص والبلاغة", dar: "اللغة العربية: النصوص والبلاغة" },
    summary: { fr: "أنواع الخطاب، قضايا معاصرة، مفاهيم، قيم.", ar: "أنواع الخطاب، قضايا معاصرة، مفاهيم، قيم.", dar: "أنواع الخطاب، قضايا معاصرة، مفاهيم، قيم." },
    minutes: 8,
    module: "البلاغة",
    fiche: { fr: String.raw`أنواع الخطاب، قضايا معاصرة، مفاهيم، قيم.`, ar: String.raw`- أنواع الخطاب : الخطاب الإشهاري، الصحفي، السياسي: أهداف ومميزات.
- علوم اللغة : التمييز، العدد، الأمر والنهي، الاستفهام، التمني، المصادر، النسبة، الاستعارة، الطباق.
- التعبير والإنشاء : تحليل صورة، توسيع فكرة، ربط الأفكار، مقارنة واستنتاج.` },
    chunks: [
      {
        title: "أنواع الخطاب",
        body: String.raw`الخطاب الإشهاري، الصحفي، السياسي: أهداف ومميزات.`,
        checkpoint: {
          q: "الخطاب الإشهاري يهدف إلى:",
          options: ["الإقناع/البيع", "الإخبار", "السرد", "الوصف"],
          answer: 0,
          explain: "الإقناع.",
        },
      },
      {
        title: "علوم اللغة",
        body: String.raw`التمييز، العدد، الأمر والنهي، الاستفهام، التمني، المصادر، النسبة، الاستعارة، الطباق.`,
        checkpoint: {
          q: "الاستعارة نوع من:",
          options: ["البديع", "البيان", "الصرف", "النحو"],
          answer: 0,
          explain: "البيان.",
        },
      },
      {
        title: "التعبير والإنشاء",
        body: String.raw`تحليل صورة، توسيع فكرة، ربط الأفكار، مقارنة واستنتاج.`,
        checkpoint: {
          q: "توسيع الفكرة يعني:",
          options: ["تطويرها", "حذفها", "نسخها", "ترجمتها"],
          answer: 0,
          explain: "تطويرها.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "أنواع الخطاب", ar: "أنواع الخطاب", dar: "أنواع الخطاب" },
        url: "https://www.youtube.com/results?search_query=أنواع+الخطاب",
      },
      {
        title: { fr: "علوم اللغة", ar: "علوم اللغة", dar: "علوم اللغة" },
        url: "https://www.youtube.com/results?search_query=علوم+اللغة",
      },
      {
        title: { fr: "التعبير والإنشاء", ar: "التعبير والإنشاء", dar: "التعبير والإنشاء" },
        url: "https://www.youtube.com/results?search_query=التعبير+والإنشاء",
      }
    ],
  },
  {
    slug: "ar-2bac-adab",
    subject: "ar",
    levels: ["2bac"],
    tracks: ["lettres"],
    title: { fr: "اللغة العربية وآدابها: الشعر والنثر", ar: "اللغة العربية وآدابها: الشعر والنثر", dar: "اللغة العربية وآدابها: الشعر والنثر" },
    summary: { fr: "الشعر الحديث، النثر الحديث، المسرح، المناهج النقدية، المؤلفات.", ar: "الشعر الحديث، النثر الحديث، المسرح، المناهج النقدية، المؤلفات.", dar: "الشعر الحديث، النثر الحديث، المسرح، المناهج النقدية، المؤلفات." },
    minutes: 8,
    module: "الأدب",
    fiche: { fr: String.raw`الشعر الحديث، النثر الحديث، المسرح، المناهج النقدية، المؤلفات.`, ar: String.raw`- الشعر الحديث : إحياء النموذج، سؤال الذات، تكسير البنية، تجديد الرؤيا.
- النثر والمسرح : القصة، المسرحية: بنية، شخصيات، صراع.
- المناهج النقدية : المنهج الاجتماعي، البنيوي.` },
    chunks: [
      {
        title: "الشعر الحديث",
        body: String.raw`إحياء النموذج، سؤال الذات، تكسير البنية، تجديد الرؤيا.`,
        checkpoint: {
          q: "من سمات الشعر الحديث:",
          options: ["تكسير البنية", "الثبات", "التقليد", "المحاكاة"],
          answer: 0,
          explain: "تكسير البنية.",
        },
      },
      {
        title: "النثر والمسرح",
        body: String.raw`القصة، المسرحية: بنية، شخصيات، صراع.`,
        checkpoint: {
          q: "اللص والكلاب لـ:",
          options: ["نجيب محفوظ", "طه حسين", "الجاحظ", "المتنبي"],
          answer: 0,
          explain: "نجيب محفوظ.",
        },
      },
      {
        title: "المناهج النقدية",
        body: String.raw`المنهج الاجتماعي، البنيوي.`,
        checkpoint: {
          q: "المنهج البنيوي يركز على:",
          options: ["البنية", "المجتمع", "التاريخ", "النفس"],
          answer: 0,
          explain: "البنية.",
        },
      }
    ],
    extra: [
      {
        q: "من شعراء تجديد الرؤيا:",
        options: ["أدونيس", "أحمد شوقي", "البحتري", "المتنبي"],
        answer: 0,
        explain: "أدونيس من رواد تجديد الرؤيا.",
      },
      {
        q: "أدباء جيل الديوان هم:",
        options: ["العقاد وشكري والمازني", "طه حسين ونجيب محفوظ", "توفيق الحكيم وحده", "المتنبي وأبو نواس"],
        answer: 0,
        explain: "الديوان: العقاد وشكري والمازني.",
      },
    ],
    videos: [
      {
        title: { fr: "الشعر الحديث", ar: "الشعر الحديث", dar: "الشعر الحديث" },
        url: "https://www.youtube.com/results?search_query=الشعر+الحديث",
      },
      {
        title: { fr: "النثر والمسرح", ar: "النثر والمسرح", dar: "النثر والمسرح" },
        url: "https://www.youtube.com/results?search_query=النثر+والمسرح",
      },
      {
        title: { fr: "المناهج النقدية", ar: "المناهج النقدية", dar: "المناهج النقدية" },
        url: "https://www.youtube.com/results?search_query=المناهج+النقدية",
      }
    ],
  },
  {
    slug: "histgeo-1bac",
    subject: "histgeo",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "التاريخ والجغرافيا: 1ère année", ar: "التاريخ والجغرافيا: 1ère année", dar: "التاريخ والجغرافيا: 1ère année" },
    summary: { fr: "التحولات في القرن 19، الإمبريالية، الحماية، الجغرافيا: التنمية، المجال المغربي.", ar: "التحولات في القرن 19، الإمبريالية، الحماية، الجغرافيا: التنمية، المجال المغربي.", dar: "التحولات في القرن 19، الإمبريالية، الحماية، الجغرافيا: التنمية، المجال المغربي." },
    minutes: 8,
    module: "Maroc (المغرب)",
    fiche: { fr: String.raw`التحولات في القرن 19، الإمبريالية، الحماية، الجغرافيا: التنمية، المجال المغربي.`, ar: String.raw`- التاريخ: 19e siècle : التحولات الاقتصادية والمالية والاجتماعية والفكرية في العالم خلال القرن 19.
- الحماية بالمغرب : نظام الحماية، الاستغلال الاستعماري، نضال الاستقلال.
- الجغرافيا: التنمية : مفهوم التنمية، التقسيمات الكبرى، المجال المغربي.` },
    chunks: [
      {
        title: "التاريخ: 19e siècle",
        body: String.raw`التحولات الاقتصادية والمالية والاجتماعية والفكرية في العالم خلال القرن 19.`,
        checkpoint: {
          q: "الحرب العالمية الأولى اندلعت بسبب:",
          options: ["التنافس الإمبريالي", "السلام", "التجارة", "العلم"],
          answer: 0,
          explain: "التنافس الإمبريالي.",
        },
      },
      {
        title: "الحماية بالمغرب",
        body: String.raw`نظام الحماية، الاستغلال الاستعماري، نضال الاستقلال.`,
        checkpoint: {
          q: "الحماية الفرنسية بالمغرب بدأت سنة:",
          options: ["1912", "1900", "1920", "1880"],
          answer: 0,
          explain: "1912.",
        },
      },
      {
        title: "الجغرافيا: التنمية",
        body: String.raw`مفهوم التنمية، التقسيمات الكبرى، المجال المغربي.`,
        checkpoint: {
          q: "الموارد الطبيعية للمغرب include:",
          options: ["الفوسفاط", "البترول", "الذهب", "الماس"],
          answer: 0,
          explain: "الفوسفاط.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "التاريخ: 19e siècle", ar: "التاريخ: 19e siècle", dar: "التاريخ: 19e siècle" },
        url: "https://www.youtube.com/results?search_query=التاريخ:+19e+siècle",
      },
      {
        title: { fr: "الحماية بالمغرب", ar: "الحماية بالمغرب", dar: "الحماية بالمغرب" },
        url: "https://www.youtube.com/results?search_query=الحماية+بالمغرب",
      },
      {
        title: { fr: "الجغرافيا: التنمية", ar: "الجغرافيا: التنمية", dar: "الجغرافيا: التنمية" },
        url: "https://www.youtube.com/results?search_query=الجغرافيا:+التنمية",
      }
    ],
  },
  {
    slug: "histgeo-2bac",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "التاريخ والجغرافيا: 2ème année", ar: "التاريخ والجغرافيا: 2ème année", dar: "التاريخ والجغرافيا: 2ème année" },
    summary: { fr: "العالم غداة WWI، WWII، الحرب الباردة، تصفية الاستعمار، العولمة.", ar: "العالم غداة WWI، WWII، الحرب الباردة، تصفية الاستعمار، العولمة.", dar: "العالم غداة WWI، WWII، الحرب الباردة، تصفية الاستعمار، العولمة." },
    minutes: 8,
    module: "Géographie (الجغرافيا)",
    fiche: { fr: String.raw`العالم غداة WWI، WWII، الحرب الباردة، تصفية الاستعمار، العولمة.`, ar: String.raw`- التاريخ: 20e siècle : WWII، نظام القطبية الثنائية، تصفية الاستعمار، النظام العالمي الجديد.
- القضية الفلسطينية : سقط الإمبراطورية العثمانية، توغل الاستعمار، القضية الفلسطينية.
- الجغرافيا: العولمة : العولمة، تفاوت النمو، التحديات السكانية والبيئية.` },
    chunks: [
      {
        title: "التاريخ: 20e siècle",
        body: String.raw`WWII، نظام القطبية الثنائية، تصفية الاستعمار، النظام العالمي الجديد.`,
        checkpoint: {
          q: "الحرب الباردة بين:",
          options: ["الولايات المتحدة والاتحاد السوفيتي", "الصين واليابان", "فرنسا وألمانيا", "المغرب وإسبانيا"],
          answer: 0,
          explain: "الولايات المتحدة والاتحاد السوفيتي.",
        },
      },
      {
        title: "القضية الفلسطينية",
        body: String.raw`سقط الإمبراطورية العثمانية، توغل الاستعمار، القضية الفلسطينية.`,
        checkpoint: {
          q: "القضية الفلسطينية نشأت بعد:",
          options: ["وعد بلفور", "الحرب الباردة", "العولمة", "الثورة الفرنسية"],
          answer: 0,
          explain: "وعد بلفور.",
        },
      },
      {
        title: "الجغرافيا: العولمة",
        body: String.raw`العولمة، تفاوت النمو، التحديات السكانية والبيئية.`,
        checkpoint: {
          q: "العولمة تعني:",
          options: ["اندماج اقتصادي عالمي", "عزلة", "حرب", "انغلاق"],
          answer: 0,
          explain: "اندماج اقتصادي عالمي.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "التاريخ: 20e siècle", ar: "التاريخ: 20e siècle", dar: "التاريخ: 20e siècle" },
        url: "https://www.youtube.com/results?search_query=التاريخ:+20e+siècle",
      },
      {
        title: { fr: "القضية الفلسطينية", ar: "القضية الفلسطينية", dar: "القضية الفلسطينية" },
        url: "https://www.youtube.com/results?search_query=القضية+الفلسطينية",
      },
      {
        title: { fr: "الجغرافيا: العولمة", ar: "الجغرافيا: العولمة", dar: "الجغرافيا: العولمة" },
        url: "https://www.youtube.com/results?search_query=الجغرافيا:+العولمة",
      }
    ],
  },
  {
    slug: "en-1bac",
    subject: "en",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "English: reading, grammar, writing", ar: "English: reading, grammar, writing", dar: "English: reading, grammar, writing" },
    summary: { fr: "10 thematic units, grammar and writing.", ar: "10 thematic units, grammar and writing.", dar: "10 thematic units, grammar and writing." },
    minutes: 8,
    module: "Grammar",
    fiche: { fr: String.raw`- Reading : Skimming, scanning, comprehension questions, vocabulary in context.
- Grammar : Tenses, modals, passive voice, conditionals, relative clauses.
- Writing : Essays, emails, reports, reviews. Linking words and coherence.`, ar: String.raw`10 thematic units, grammar and writing.` },
    chunks: [
      {
        title: "Reading",
        body: String.raw`Skimming, scanning, comprehension questions, vocabulary in context.`,
        checkpoint: {
          q: "Skimming is for:",
          options: ["general idea", "details", "grammar", "spelling"],
          answer: 0,
          explain: "General idea.",
        },
      },
      {
        title: "Grammar",
        body: String.raw`Tenses, modals, passive voice, conditionals, relative clauses.`,
        checkpoint: {
          q: "Passive voice of 'They build houses':",
          options: ["Houses are built", "Houses were built", "Houses build", "Houses built"],
          answer: 0,
          explain: "Houses are built.",
        },
      },
      {
        title: "Writing",
        body: String.raw`Essays, emails, reports, reviews. Linking words and coherence.`,
        checkpoint: {
          q: "An essay needs:",
          options: ["introduction, body, conclusion", "only conclusion", "only intro", "only body"],
          answer: 0,
          explain: "Introduction, body, conclusion.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Reading", ar: "Reading", dar: "Reading" },
        url: "https://www.youtube.com/results?search_query=Reading",
      },
      {
        title: { fr: "Grammar", ar: "Grammar", dar: "Grammar" },
        url: "https://www.youtube.com/results?search_query=Grammar",
      },
      {
        title: { fr: "Writing", ar: "Writing", dar: "Writing" },
        url: "https://www.youtube.com/results?search_query=Writing",
      }
    ],
  },
  {
    slug: "en-2bac",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "English 2bac: advanced reading and writing", ar: "English 2bac: advanced reading and writing", dar: "English 2bac: advanced reading and writing" },
    summary: { fr: "Deeper reading comprehension and extended essay writing.", ar: "Deeper reading comprehension and extended essay writing.", dar: "Deeper reading comprehension and extended essay writing." },
    minutes: 8,
    module: "Grammar",
    fiche: { fr: String.raw`- Advanced reading : Inferential comprehension, author's purpose, tone, critical reading.
- Advanced grammar : Reported speech, conditionals, phrasal verbs, collocations.
- Extended writing : Argumentative essays, reports, book/film reviews with evidence.`, ar: String.raw`Deeper reading comprehension and extended essay writing.` },
    chunks: [
      {
        title: "Advanced reading",
        body: String.raw`Inferential comprehension, author's purpose, tone, critical reading.`,
        checkpoint: {
          q: "Inferential questions require:",
          options: ["reading between lines", "copying text", "grammar", "spelling"],
          answer: 0,
          explain: "Reading between lines.",
        },
      },
      {
        title: "Advanced grammar",
        body: String.raw`Reported speech, conditionals, phrasal verbs, collocations.`,
        checkpoint: {
          q: "Reported speech of 'I am happy': He said that he ...",
          options: ["was happy", "is happy", "had been happy", "will be happy"],
          answer: 0,
          explain: "was happy.",
        },
      },
      {
        title: "Extended writing",
        body: String.raw`Argumentative essays, reports, book/film reviews with evidence.`,
        checkpoint: {
          q: "A good essay paragraph has:",
          options: ["topic sentence + support", "only examples", "only conclusion", "no structure"],
          answer: 0,
          explain: "Topic sentence + support.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Advanced reading", ar: "Advanced reading", dar: "Advanced reading" },
        url: "https://www.youtube.com/results?search_query=Advanced+reading",
      },
      {
        title: { fr: "Advanced grammar", ar: "Advanced grammar", dar: "Advanced grammar" },
        url: "https://www.youtube.com/results?search_query=Advanced+grammar",
      },
      {
        title: { fr: "Extended writing", ar: "Extended writing", dar: "Extended writing" },
        url: "https://www.youtube.com/results?search_query=Extended+writing",
      }
    ],
  },
  {
    slug: "eco-1bac",
    subject: "eco",
    levels: ["1bac"],
    tracks: ["eco"],
    title: { fr: "Économie 1ère année", ar: "الاقتصاد: السنة الأولى", dar: "Économie 1ère année" },
    summary: { fr: "Concepts économiques de base.", ar: "المفاهيم الاقتصادية الأساسية.", dar: "Concepts économiques de base." },
    minutes: 8,
    module: "Microéconomie",
    fiche: { fr: String.raw`- Concepts de base : Marché, circuit économique, comptabilité nationale.
- Offre et demande : Équilibre du marché, élasticité.`, ar: String.raw`Concepts économiques de base.` },
    chunks: [
      {
        title: "Concepts de base",
        body: String.raw`Marché, circuit économique, comptabilité nationale.`,
        checkpoint: {
          q: "Le PIB mesure:",
          options: ["production", "consommation", "importations", "exportations"],
          answer: 0,
          explain: "Production.",
        },
      },
      {
        title: "Offre et demande",
        body: String.raw`Équilibre du marché, élasticité.`,
        checkpoint: {
          q: "Si la demande augmente, le prix:",
          options: ["augmente", "diminue", "reste", "s'annule"],
          answer: 0,
          explain: "Augmente.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Concepts de base", ar: "Concepts de base", dar: "Concepts de base" },
        url: "https://www.youtube.com/results?search_query=Concepts+de+base",
      },
      {
        title: { fr: "Offre et demande", ar: "Offre et demande", dar: "Offre et demande" },
        url: "https://www.youtube.com/results?search_query=Offre+et+demande",
      }
    ],
  },
  {
    slug: "eco-2bac-macro",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Économie générale et statistiques", ar: "الاقتصاد العام والإحصاء", dar: "Économie générale et statistiques" },
    summary: { fr: "Intervention de l'État, échanges extérieurs, développement, mondialisation, statistiques.", ar: "تدخل الدولة، المبادلات الخارجية، التنمية، العولمة، الإحصاء.", dar: "Intervention de l'État, échanges extérieurs, développement, mondialisation, statistiques." },
    minutes: 8,
    module: "Statistiques",
    fiche: { fr: String.raw`- Intervention de l'État : Inflation, chômage, politique fiscale et monétaire.
- Échanges extérieurs : Commerce extérieur, balance des paiements, taux de change.
- Développement et mondialisation : Sous-développement, intégration économique, blocs économiques.
- Statistiques : Séries à deux variables, régression linéaire, indices.`, ar: String.raw`Intervention de l'État, échanges extérieurs, développement, mondialisation, statistiques.` },
    chunks: [
      {
        title: "Intervention de l'État",
        body: String.raw`Inflation, chômage, politique fiscale et monétaire.`,
        checkpoint: {
          q: "La banque centrale contrôle:",
          options: ["la monnaie", "les impôts", "les dépenses", "les lois"],
          answer: 0,
          explain: "La monnaie.",
        },
      },
      {
        title: "Échanges extérieurs",
        body: String.raw`Commerce extérieur, balance des paiements, taux de change.`,
        checkpoint: {
          q: "La balance commerciale = ",
          options: ["exportations - importations", "PIB - PNB", "dépenses - recettes", "offre - demande"],
          answer: 0,
          explain: "Exportations - importations.",
        },
      },
      {
        title: "Développement et mondialisation",
        body: String.raw`Sous-développement, intégration économique, blocs économiques.`,
        checkpoint: {
          q: "La mondialisation favorise:",
          options: ["les échanges", "l'autarcie", "la fermeture", "l'isolement"],
          answer: 0,
          explain: "Les échanges.",
        },
      },
      {
        title: "Statistiques",
        body: String.raw`Séries à deux variables, régression linéaire, indices.`,
        checkpoint: {
          q: "La régression linéaire modélise:",
          options: ["relation linéaire", "courbe exponentielle", "probabilité", "moyenne"],
          answer: 0,
          explain: "Relation linéaire.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Intervention de l'État", ar: "Intervention de l'État", dar: "Intervention de l'État" },
        url: "https://www.youtube.com/results?search_query=Intervention+de+l'État",
      },
      {
        title: { fr: "Échanges extérieurs", ar: "Échanges extérieurs", dar: "Échanges extérieurs" },
        url: "https://www.youtube.com/results?search_query=Échanges+extérieurs",
      },
      {
        title: { fr: "Développement et mondialisation", ar: "Développement et mondialisation", dar: "Développement et mondialisation" },
        url: "https://www.youtube.com/results?search_query=Développement+et+mondialisation",
      },
      {
        title: { fr: "Statistiques", ar: "Statistiques", dar: "Statistiques" },
        url: "https://www.youtube.com/results?search_query=Statistiques",
      }
    ],
  },
  {
    slug: "eco-2bac-entreprise",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "EOAE : organisation et gestion de l'entreprise", ar: "الاقتصاد والتنظيم الإداري للمقاولات", dar: "EOAE : organisation et gestion de l'entreprise" },
    summary: { fr: "Approvisionnement, production, commercial, financier, stratégie, GRH.", ar: "التموين، الإنتاج، التجاري، المالي، الاستراتيجية، تدبير الموارد البشرية.", dar: "Approvisionnement, production, commercial, financier, stratégie, GRH." },
    minutes: 8,
    module: "Macroéconomie",
    fiche: { fr: String.raw`- Approvisionnement et production : Gestion des stocks, chaîne de production, productivité.
- Fonction commerciale et marketing : Étude de marché, segmentation, mix marketing.
- Fonction financière : Financement, investissement, rentabilité.
- Stratégie et croissance : Stratégies de croissance, diversification, fusion.
- GRH : Recrutement, formation, motivation, évaluation.`, ar: String.raw`Approvisionnement, production, commercial, financier, stratégie, GRH.` },
    chunks: [
      {
        title: "Approvisionnement et production",
        body: String.raw`Gestion des stocks, chaîne de production, productivité.`,
        checkpoint: {
          q: "Le stock de sécurité sert à:",
          options: ["éviter la rupture", "augmenter le coût", "réduire la qualité", "ralentir"],
          answer: 0,
          explain: "Éviter la rupture.",
        },
      },
      {
        title: "Fonction commerciale et marketing",
        body: String.raw`Étude de marché, segmentation, mix marketing.`,
        checkpoint: {
          q: "Le mix marketing comprend:",
          options: ["produit, prix, place, promotion", "stock, coût, vente, profit", "achat, vente, stock, RH"],
          answer: 0,
          explain: "4P.",
        },
      },
      {
        title: "Fonction financière",
        body: String.raw`Financement, investissement, rentabilité.`,
        checkpoint: {
          q: "Le ROI mesure:",
          options: ["rentabilité", "liquidité", "solvabilité", "productivité"],
          answer: 0,
          explain: "Rentabilité.",
        },
      },
      {
        title: "Stratégie et croissance",
        body: String.raw`Stratégies de croissance, diversification, fusion.`,
        checkpoint: {
          q: "La croissance externe passe par:",
          options: ["fusion/acquisition", "embauche", "stock", "publicité"],
          answer: 0,
          explain: "Fusion/acquisition.",
        },
      },
      {
        title: "GRH",
        body: String.raw`Recrutement, formation, motivation, évaluation.`,
        checkpoint: {
          q: "La GRH gère:",
          options: ["les ressources humaines", "les stocks", "la production", "la comptabilité"],
          answer: 0,
          explain: "Les RH.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Approvisionnement et production", ar: "Approvisionnement et production", dar: "Approvisionnement et production" },
        url: "https://www.youtube.com/results?search_query=Approvisionnement+et+production",
      },
      {
        title: { fr: "Fonction commerciale et marketing", ar: "Fonction commerciale et marketing", dar: "Fonction commerciale et marketing" },
        url: "https://www.youtube.com/results?search_query=Fonction+commerciale+et+marketing",
      },
      {
        title: { fr: "Fonction financière", ar: "Fonction financière", dar: "Fonction financière" },
        url: "https://www.youtube.com/results?search_query=Fonction+financière",
      },
      {
        title: { fr: "Stratégie et croissance", ar: "Stratégie et croissance", dar: "Stratégie et croissance" },
        url: "https://www.youtube.com/results?search_query=Stratégie+et+croissance",
      },
      {
        title: { fr: "GRH", ar: "GRH", dar: "GRH" },
        url: "https://www.youtube.com/results?search_query=GRH",
      }
    ],
  },
  {
    slug: "eco-2bac-compta",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Comptabilité et mathématiques financières", ar: "المحاسبة والرياضيات المالية", dar: "Comptabilité et mathématiques financières" },
    summary: { fr: "Travaux de fin d'exercice, analyse comptable, mathématiques financières.", ar: "أشغال نهاية الدورة، التحليل المحاسبي، الرياضيات المالية.", dar: "Travaux de fin d'exercice, analyse comptable, mathématiques financières." },
    minutes: 8,
    module: "Microéconomie",
    fiche: { fr: String.raw`- Travaux de fin d'exercice : Amortissements, provisions, régularisation charges/produits.
- Analyse comptable : Tableau de financement, analyse financière du bilan.
- Mathématiques financières : Intérêts simples/composés, annuités, amortissement.`, ar: String.raw`Travaux de fin d'exercice, analyse comptable, mathématiques financières.` },
    chunks: [
      {
        title: "Travaux de fin d'exercice",
        body: String.raw`Amortissements, provisions, régularisation charges/produits.`,
        checkpoint: {
          q: "L'amortissement étale:",
          options: ["le coût d'un actif", "le profit", "la dette", "le stock"],
          answer: 0,
          explain: "Le coût d'un actif.",
        },
      },
      {
        title: "Analyse comptable",
        body: String.raw`Tableau de financement, analyse financière du bilan.`,
        checkpoint: {
          q: "Le bilan présente:",
          options: ["actif et passif", "recettes et dépenses", "produits et charges", "trésorerie"],
          answer: 0,
          explain: "Actif et passif.",
        },
      },
      {
        title: "Mathématiques financières",
        body: String.raw`Intérêts simples/composés, annuités, amortissement.`,
        checkpoint: {
          q: "Intérêt composé :",
          options: ["capital × (1+i)^n", "capital × i × n", "capital / n", "capital × n"],
          answer: 0,
          explain: "Capital×(1+i)^n.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Travaux de fin d'exercice", ar: "Travaux de fin d'exercice", dar: "Travaux de fin d'exercice" },
        url: "https://www.youtube.com/results?search_query=Travaux+de+fin+d'exercice",
      },
      {
        title: { fr: "Analyse comptable", ar: "Analyse comptable", dar: "Analyse comptable" },
        url: "https://www.youtube.com/results?search_query=Analyse+comptable",
      },
      {
        title: { fr: "Mathématiques financières", ar: "Mathématiques financières", dar: "Mathématiques financières" },
        url: "https://www.youtube.com/results?search_query=Mathématiques+financières",
      }
    ],
  },
  {
    slug: "eco-2bac-droit",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Droit : sources, organisation judiciaire, droit commercial et travail", ar: "القانون: المصادر، التنظيم القضائي، التجاري، الشغل", dar: "Droit : sources, organisation judiciaire, droit commercial et travail" },
    summary: { fr: "Sources du droit, organisation judiciaire, droit commercial, droit du travail.", ar: "مصادر القانون، التنظيم القضائي، القانون التجاري، قانون الشغل.", dar: "Sources du droit, organisation judiciaire, droit commercial, droit du travail." },
    minutes: 8,
    module: "Microéconomie",
    fiche: { fr: String.raw`- Sources du droit : Constitution, lois, règlements, jurisprudence, coutume.
- Organisation judiciaire : Tribunaux, cours d'appel, Cour de cassation.
- Droit commercial : Commerçant, fonds de commerce, sociétés.
- Droit du travail : Contrat de travail, salaire, licenciement, syndicats.`, ar: String.raw`Sources du droit, organisation judiciaire, droit commercial, droit du travail.` },
    chunks: [
      {
        title: "Sources du droit",
        body: String.raw`Constitution, lois, règlements, jurisprudence, coutume.`,
        checkpoint: {
          q: "La source suprême du droit est:",
          options: ["la Constitution", "la coutume", "le juge", "le contrat"],
          answer: 0,
          explain: "La Constitution.",
        },
      },
      {
        title: "Organisation judiciaire",
        body: String.raw`Tribunaux, cours d'appel, Cour de cassation.`,
        checkpoint: {
          q: "La Cour de cassation est:",
          options: ["juridiction suprême", "tribunal de 1er degré", "tribunal commercial", "tribunal administratif"],
          answer: 0,
          explain: "Juridiction suprême.",
        },
      },
      {
        title: "Droit commercial",
        body: String.raw`Commerçant, fonds de commerce, sociétés.`,
        checkpoint: {
          q: "Le fonds de commerce comprend:",
          options: ["clientèle, nom commercial, matériel", "les dettes", "le capital", "les salariés"],
          answer: 0,
          explain: "Clientèle etc.",
        },
      },
      {
        title: "Droit du travail",
        body: String.raw`Contrat de travail, salaire, licenciement, syndicats.`,
        checkpoint: {
          q: "Le contrat de travail crée:",
          options: ["relation salarié-employeur", "vente", "société", "propriété"],
          answer: 0,
          explain: "Relation salarié-employeur.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Sources du droit", ar: "Sources du droit", dar: "Sources du droit" },
        url: "https://www.youtube.com/results?search_query=Sources+du+droit",
      },
      {
        title: { fr: "Organisation judiciaire", ar: "Organisation judiciaire", dar: "Organisation judiciaire" },
        url: "https://www.youtube.com/results?search_query=Organisation+judiciaire",
      },
      {
        title: { fr: "Droit commercial", ar: "Droit commercial", dar: "Droit commercial" },
        url: "https://www.youtube.com/results?search_query=Droit+commercial",
      },
      {
        title: { fr: "Droit du travail", ar: "Droit du travail", dar: "Droit du travail" },
        url: "https://www.youtube.com/results?search_query=Droit+du+travail",
      }
    ],
  },
  {
    slug: "gestion-2bac-financiere",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Gestion financière et marketing", ar: "التسيير المالي والتسويق", dar: "Gestion financière et marketing" },
    summary: { fr: "Financement, investissement, marketing, stratégie.", ar: "التمويل، الاستثمار، التسويق، الاستراتيجية.", dar: "Financement, investissement, marketing, stratégie." },
    minutes: 8,
    module: "Finance",
    fiche: { fr: String.raw`- Financement : Sources de financement, coût du capital, levier financier.
- Investissement : Critères VAN, TRI, délai de récupération.
- Marketing : Segmentation, ciblage, positionnement, mix.`, ar: String.raw`Financement, investissement, marketing, stratégie.` },
    chunks: [
      {
        title: "Financement",
        body: String.raw`Sources de financement, coût du capital, levier financier.`,
        checkpoint: {
          q: "Le fonds de roulement net global =",
          options: ["actif circulant - passif circulant", "actif - passif", "produits - charges", "recettes - dépenses"],
          answer: 0,
          explain: "AC - PC.",
        },
      },
      {
        title: "Investissement",
        body: String.raw`Critères VAN, TRI, délai de récupération.`,
        checkpoint: {
          q: "La VAN doit être:",
          options: [">0 pour accepter", "<0 pour accepter", "=0 toujours", "indépendante"],
          answer: 0,
          explain: ">0.",
        },
      },
      {
        title: "Marketing",
        body: String.raw`Segmentation, ciblage, positionnement, mix.`,
        checkpoint: {
          q: "La segmentation divise le marché en:",
          options: ["groupes homogènes", "individus", "produits", "prix"],
          answer: 0,
          explain: "Groupes homogènes.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Financement", ar: "Financement", dar: "Financement" },
        url: "https://www.youtube.com/results?search_query=Financement",
      },
      {
        title: { fr: "Investissement", ar: "Investissement", dar: "Investissement" },
        url: "https://www.youtube.com/results?search_query=Investissement",
      },
      {
        title: { fr: "Marketing", ar: "Marketing", dar: "Marketing" },
        url: "https://www.youtube.com/results?search_query=Marketing",
      }
    ],
  },
  {
    slug: "gestion-2bac-compta-avancee",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    title: { fr: "Comptabilité avancée", ar: "المحاسبة المتقدمة", dar: "Comptabilité avancée" },
    summary: { fr: "Analyse financière, tableaux de bord, contrôle de gestion.", ar: "التحليل المالي، لوحات القيادة، مراقبة التدبير.", dar: "Analyse financière, tableaux de bord, contrôle de gestion." },
    minutes: 8,
    module: "Comptabilité",
    fiche: { fr: String.raw`- Analyse financière : Ratios de liquidité, rentabilité, solvabilité.
- Tableaux de bord : Indicateurs de performance, KPI, suivi budgétaire.
- Contrôle de gestion : Écarts, coûts standard, responsabilité.`, ar: String.raw`Analyse financière, tableaux de bord, contrôle de gestion.` },
    chunks: [
      {
        title: "Analyse financière",
        body: String.raw`Ratios de liquidité, rentabilité, solvabilité.`,
        checkpoint: {
          q: "Le ratio de liquidité générale =",
          options: ["actif circulant / passif circulant", "passif / actif", "charges / produits", "dettes / capitaux"],
          answer: 0,
          explain: "AC/PC.",
        },
      },
      {
        title: "Tableaux de bord",
        body: String.raw`Indicateurs de performance, KPI, suivi budgétaire.`,
        checkpoint: {
          q: "Un KPI est:",
          options: ["indicateur de performance", "compte comptable", "facture", "contrat"],
          answer: 0,
          explain: "Indicateur.",
        },
      },
      {
        title: "Contrôle de gestion",
        body: String.raw`Écarts, coûts standard, responsabilité.`,
        checkpoint: {
          q: "Le contrôle de gestion vise:",
          options: ["la performance", "la comptabilité légale", "la fiscalité", "le marketing"],
          answer: 0,
          explain: "La performance.",
        },
      }
    ],
    extra: [

    ],
    videos: [
      {
        title: { fr: "Analyse financière", ar: "Analyse financière", dar: "Analyse financière" },
        url: "https://www.youtube.com/results?search_query=Analyse+financière",
      },
      {
        title: { fr: "Tableaux de bord", ar: "Tableaux de bord", dar: "Tableaux de bord" },
        url: "https://www.youtube.com/results?search_query=Tableaux+de+bord",
      },
      {
        title: { fr: "Contrôle de gestion", ar: "Contrôle de gestion", dar: "Contrôle de gestion" },
        url: "https://www.youtube.com/results?search_query=Contrôle+de+gestion",
      }
    ],
  },
   {
    slug: "math-1bac-limites",
    subject: "math",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "Limites et dérivation (1ère année)", ar: "النهايات والاشتقاق (السنة الأولى)", dar: "Limites w dérivation" },
    summary: { fr: "Limites, continuité et dérivation.", ar: "النهايات، الاتصال والاشتقاق.", dar: "Limites, continuité w dérivation." },
    minutes: 6,
    module: "Analyse",
    fiche: { fr: String.raw`- Limites : Limite en un point et à l'infini. Formes indéterminées. Limites de référence.
- Dérivation : Nombre dérivé, fonction dérivée, règles de dérivation. Tangente.`, ar: String.raw`Limites, continuité w dérivation.` },
    chunks: [
      {
        title: "Limites",
        body: String.raw`Limite en un point et à l'infini. Formes indéterminées. Limites de référence.`,
        checkpoint: {
          q: "lim_{x→∞} 1/x = ?",
          options: ["0", "∞", "1", "x"],
          answer: 0,
          explain: "1/x tend vers 0.",
        },
      },
      {
        title: "Dérivation",
        body: String.raw`Nombre dérivé, fonction dérivée, règles de dérivation. Tangente.`,
        checkpoint: {
          q: "Dérivée de sin x :",
          options: ["cos x", "-cos x", "sin x", "-sin x"],
          answer: 0,
          explain: "d(sin x)/dx = cos x.",
        },
      },
    ],
    extra: [
      {
        q: "Une fonction dérivable est :",
        options: ["continue", "discontinue", "constante", "nulle"],
        answer: 0,
        explain: "Dérivable ⇒ continue.",
      },
    ],
    videos: [
      {
        title: { fr: "Limites", ar: "النهايات", dar: "Limites" },
        url: "https://www.youtube.com/results?search_query=limites+1bac+math",
      },
      {
        title: { fr: "Dérivation", ar: "الاشتقاق", dar: "Dérivation" },
        url: "https://www.youtube.com/results?search_query=derivation+1bac+math",
      },
    ],
  },
];
