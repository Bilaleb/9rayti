import type { Lesson, Question, Track } from "../types";

/**
 * 1ère Bac — Contrôle Continu chapters (AlloSchool "Sciences Expérimentales"
 * and "Sciences Mathématiques" programmes, 1ère Bac BIOF).
 * These are class-exam (contrôle continu) chapters, not Examen Régional
 * subjects: they are tagged `Contrôle Continu` and teach no 2ème Bac content.
 * Maths: Logique, Généralités sur les fonctions, Suites numériques (existing
 * math-suites-1bac), Barycentre, Produit scalaire, Trigonométrie (existing
 * math-trigo), Limites, Dérivation, Étude de fonctions, Dénombrement (SM).
 * Physique-Chimie: Rotation, Travail et puissance, Énergie cinétique,
 * Énergie potentielle/mécanique, Champs, Grandeurs liées à la quantité de
 * matière (existing pc-mole), Concentration et solutions électrolytiques,
 * Réactions acido-basiques et oxydo-réduction, Chimie organique.
 * SVT: Phénomènes géologiques externes, Production de la matière organique,
 * Communications hormonale et nerveuse.
 * Tracks: SM follows the same 1ère Bac science programme (PC + SVT), so
 * sciExp profiles (pc/svt tracks) see the same chapters.
 */

type Ch = {
  title: string;
  body: string;
  q: string;
  options: string[];
  answer: number;
  explain: string;
  arTitle: string;
  arBody: string;
  arQ: string;
  arOptions: string[];
  arExplain: string;
};

const c = (
  title: string, body: string, q: string, options: string[], answer: number, explain: string,
  arTitle: string, arBody: string, arQ: string, arOptions: string[], arExplain: string,
): Ch => ({ title, body, q, options, answer, explain, arTitle, arBody, arQ, arOptions, arExplain });

const xtra = (q: string, options: string[], answer: number, explain: string): Question => ({ q, options, answer, explain });

const SCI: Track[] = ["sm", "pc", "svt"];

function L(
  slug: string, subject: Lesson["subject"], tracks: Track[],
  fr: string, ar: string, frSum: string, arSum: string, module: string, ficheFr: string, ficheAr: string,
  chunks: Ch[], extra: Question[], extraAr?: Question[],
): Lesson {
  return {
    slug, subject, levels: ["1bac"], tracks,
    title: { fr, ar, dar: fr }, summary: { fr: frSum, ar: arSum, dar: frSum },
    minutes: 6, module, examTag: "Contrôle Continu",
    fiche: { fr: ficheFr, ar: ficheAr },
    chunks: chunks.map((x) => ({
      title: x.title, body: x.body,
      checkpoint: { q: x.q, options: x.options, answer: x.answer, explain: x.explain },
      ar: {
        title: x.arTitle, body: x.arBody,
        checkpoint: { q: x.arQ, options: x.arOptions, answer: x.answer, explain: x.arExplain },
      },
    })),
    extra,
    ...(extraAr ? { extraAr } : {}),
  };
}

export const LESSONS_1BAC_CC: Lesson[] = [
  // ---------------------------------------------------------- Mathématiques
  L(
    "math-cc-logique", "math", SCI,
    "Logique mathématique", "المنطق الرياضي",
    "Propositions, quantificateurs, implications et contraposées.",
    "القضايا، المكممات، الاستلزام والعكس النقيض.",
    "Algèbre",
    String.raw`- **Proposition** : assertion vraie ou fausse.\n- **Implication** : si $P$ alors $Q$ ; contraposée : si non $Q$ alors non $P$.\n- **Quantificateur universel** : pour tout $x$, $P(x)$.\n- **Quantificateur existentiel** : il existe $x$ tel que $P(x)$.`,
    String.raw`- **القضية**: قول صحيح أو خاطئ.\n- **الاستلزام**: إذا كان $P$ فإن $Q$؛ النقيض العكسي: إذا لم يكن $Q$ فإن لم يكن $P$.\n- **المكمم الشامل**: لكل $x$، $P(x)$.\n- **المكمم الوجودي**: يوجد $x$ بحيث $P(x)$.`,
    [
      c(
        "Propositions et connecteurs",
        String.raw`Une **proposition** est une assertion qui est vraie ou fausse.\n\nConnecteurs :\n\n- **et** ($\\land$) : vraie seulement si les deux sont vraies ;\n- **ou** ($\\lor$) : vraie si au moins une est vraie ;\n- **non** ($\\lnot P$) : valeur opposée.\n\nExemple : « $2$ est pair et $3$ est pair » est fausse.`,
        "« $P$ ou $Q$ » est vraie si :",
        ["$P$ et $Q$ sont fausses", "au moins une des deux est vraie", "$P$ est vraie et $Q$ fausse", "toujours"],
        1, "Le ou inclusif est vrai dès qu'une proposition au moins est vraie.",
        "القضايا والروابط",
        String.raw`**القضية** قول صحيح أو خاطئ.\n\nالروابط:\n\n- **و** ($\\land$): صحيحة فقط إذا صح الطرفان؛\n- **أو** ($\\lor$): صحيحة إذا صح واحد على الأقل؛\n- **نفي** ($\\lnot P$): عكس القيمة.\n\nمثال: «$2$ زوجي و$3$ زوجي» خاطئة.`,
        "«$P$ أو $Q$» صحيحة إذا:",
        ["كلتاهما خاطئة", "واحدة على الأقل صحيحة", "الأولى صحيحة والثانية خاطئة", "دائماً"],
        "الروابط «أو» الشمولية صحيحة متى صحت واحدة على الأقل.",
      ),
      c(
        "Implication et contraposée",
        String.raw`« **Si $P$ alors $Q$** » est fausse uniquement quand $P$ est vraie et $Q$ fausse.\n\nSa **contraposée** « si non $Q$ alors non $P$ » a la même valeur de vérité : on la démontre souvent à la place de l'implication.\n\nAttention : la réciproque « si $Q$ alors $P$ » n'a pas la même valeur.`,
        "La contraposée de « si $P$ alors $Q$ » est :",
        ["si $Q$ alors $P$", "si non $Q$ alors non $P$", "si non $P$ alors non $Q$", "$P$ et non $Q$"],
        1, "Contraposée : non $Q$ implique non $P$, avec la même vérité que l'implication.",
        "الاستلزام والنقيض العكسي",
        String.raw`«**إذا كان $P$ فإن $Q$**» خاطئة فقط عندما تكون $P$ صحيحة و$Q$ خاطئة.\n\n**النقيض العكسي** «إذا لم يكن $Q$ فإن لم يكن $P$» له نفس القيمة المنطقية: غالباً ما نبرهنه بدل الاستلزام الأصلي.\n\nانتبه: **العكس** «إذا كان $Q$ فإن $P$» ليست له نفس القيمة.`,
        "النقيض العكسي لـ«إذا كان $P$ فإن $Q$» هو:",
        ["إذا كان $Q$ فإن $P$", "إذا لم يكن $Q$ فإن لم يكن $P$", "إذا لم يكن $P$ فإن لم يكن $Q$", "$P$ وليس $Q$"],
        "النقيض العكسي: نفي $Q$ يستلزم نفي $P$، وله نفس صدق الاستلزام.",
      ),
      c(
        "Quantificateurs",
        String.raw`- **Pour tout** $x$ : $P(x)$ est vraie pour chaque $x$.\n- **Il existe** $x$ tel que $P(x)$ : au moins un $x$ convient.\n\nExemple : « pour tout entier $n$, $n^2 \\ge 1$ » est fausse (cas $n=0$). « Il existe un entier $n$ avec $n^2 = 4$ » est vraie ($n=2$).\n\nLa négation de « pour tout » est « il existe ... tel que non ... ».`,
        "La négation de « pour tout $x$, $P(x)$ » est :",
        ["pour tout $x$, non $P(x)$", "il existe $x$ tel que non $P(x)$", "il existe $x$ tel que $P(x)$", "aucune"],
        1, "Négation du universel : il suffit d'un contre-exemple, donc « il existe ».",
        "المكممات",
        String.raw`- **لكل** $x$ : $P(x)$ صحيحة لكل قيمة.\n- **يوجد** $x$ بحيث $P(x)$: توجد قيمة واحدة على الأقل تحقق الشرط.\n\nمثال: «لكل عدد صحيح $n$، $n^2 \\ge 1$» خاطئة (حالة $n=0$). «يوجد عدد صحيح $n$ بحيث $n^2 = 4$» صحيحة ($n=2$).\n\nنفي «لكل» هو «يوجد ... بحيث ليس ...».`,
        "نفي «لكل $x$، $P(x)$» هو:",
        ["لكل $x$، ليس $P(x)$", "يوجد $x$ بحيث ليس $P(x)$", "يوجد $x$ بحيث $P(x)$", "لا شيء"],
        "نفي القضية الشاملة: يكفي مثال مضاد واحد، إذن «يوجد».",
      ),
    ],
    [
      xtra("« Si $n$ est pair alors $n^2$ est pair » : la contraposée est :", ["si $n^2$ est pair alors $n$ est pair", "si $n^2$ est impair alors $n$ est impair", "si $n$ est impair alors $n^2$ est impair", "$n$ pair et $n^2$ impair"], 2, "Non $Q$ : $n^2$ impair ; non $P$ : $n$ impair."),
      xtra("« $P$ et $Q$ » est vraie ssi :", ["$P$ ou $Q$ est vraie", "$P$ et $Q$ sont vraies", "$P$ est fausse", "jamais"], 1, "Le et exige les deux propositions vraies."),
    ],
  ),
  L(
    "math-cc-fonctions", "math", SCI,
    "Généralités sur les fonctions", "عموميات حول الدوال",
    "Image, antécédent, parité, composée et graphique.",
    "الصورة، السوابق، الزوجية، التركيب والتمثيل المبياني.",
    "Analyse",
    String.raw`- **Image** : $f(a)$ est l'image de $a$.\n- **Antécédent** : $a$ est un antécédent de $b$ si $f(a)=b$.\n- **Païre** : $f(-x)=f(x)$ ; **impaire** : $f(-x)=-f(x)$.\n- **Composée** : $(f \\circ g)(x) = f(g(x))$.`,
    String.raw`- **الصورة**: $f(a)$ صورة $a$.\n- **السابقة**: $a$ سابقة لـ $b$ إذا $f(a)=b$.\n- **زوجية**: $f(-x)=f(x)$؛ **فردية**: $f(-x)=-f(x)$.\n- **التركيب**: $(f \\circ g)(x) = f(g(x))$.`,
    [
      c(
        "Image et antécédents",
        String.raw`Pour $f(x) = x^2 - 3x + 1$ :\n\n- l'image de $2$ est $f(2) = 4 - 6 + 1 = -1$ ;\n- les antécédents de $1$ : $x^2 - 3x + 1 = 1$ donne $x(x-3)=0$, donc $0$ et $3$.\n\nSur le graphique, l'image se lit en ordonnée, l'antécédent en abscisse.`,
        "Les antécédents de $1$ par $f(x)=x^2-3x+1$ sont :",
        ["$0$ seulement", "$0$ et $3$", "$3$ seulement", "aucun"],
        1, "$x^2-3x=0$ se factorise en $x(x-3)=0$.",
        "الصورة والسوابق",
        String.raw`لدينا $f(x) = x^2 - 3x + 1$:\n\n- صورة $2$ هي $f(2) = 4 - 6 + 1 = -1$؛\n- سوابق $1$: $x^2 - 3x + 1 = 1$ يعطي $x(x-3)=0$، إذن $0$ و$3$.\n\nفي المبيان، تُقرأ الصورة على محور الأراتيب والسابقة على محور الأفاصيل.`,
        "سوابق $1$ بالدالة $f(x)=x^2-3x+1$ هي:",
        ["$0$ فقط", "$0$ و$3$", "$3$ فقط", "لا يوجد"],
        "$x^2-3x=0$ تتحلل إلى $x(x-3)=0$.",
      ),
      c(
        "Parité et périodicité",
        String.raw`Une fonction est **paire** si $f(-x)=f(x)$ pour tout $x$ du domaine : sa courbe est symétrique par rapport à l'axe des ordonnées.\n\nElle est **impaire** si $f(-x)=-f(x)$ : symétrie par rapport à l'origine.\n\n$x^2$ est paire, $x^3$ est impaire, $x^2+x$ n'est ni l'une ni l'autre.`,
        "$f(x)=x^3$ est :",
        ["paire", "impaire", "ni paire ni impaire", "constante"],
        1, "$(-x)^3 = -x^3$ : c'est la définition d'une fonction impaire.",
        "الزوجية والدورية",
        String.raw`الدالة **زوجية** إذا $f(-x)=f(x)$ لكل $x$ في مجال التعريف: منحاها متماثل حول محور الأراتيب.\n\nوهي **فردية** إذا $f(-x)=-f(x)$: تماثل حول المبدأ.\n\n$x^2$ زوجية، و$x^3$ فردية، و$x^2+x$ ليست أيّاً منهما.`,
        "$f(x)=x^3$ دالة:",
        ["زوجية", "فردية", "لا زوجية ولا فردية", "ثابتة"],
        "$(-x)^3 = -x^3$: هذا تعريف الدالة الفردية.",
      ),
      c(
        "Fonction composée",
        String.raw`La composée $f \\circ g$ s'applique de droite à gauche :\n\n$$(f \\circ g)(x) = f(g(x))$$\n\nExemple : $f(x)=x^2+1$ et $g(x)=2x-1$ :\n\n$$(f \\circ g)(x) = (2x-1)^2 + 1 = 4x^2 - 4x + 2$$\n\nAttention : $f \\circ g$ et $g \\circ f$ sont en général différentes.`,
        "Si $f(x)=x^2+1$ et $g(x)=2x$, alors $(f \\circ g)(2)$ vaut :",
        ["$5$", "$17$", "$9$", "$8$"],
        1, "$g(2)=4$, puis $f(4)=16+1=17$.",
        "تركيب الدوال",
        String.raw`المركّبة $f \\circ g$ تُطبَّق من اليمين إلى اليسار:\n\n$$(f \\circ g)(x) = f(g(x))$$\n\nمثال: $f(x)=x^2+1$ و$g(x)=2x-1$:\n\n$$(f \\circ g)(x) = (2x-1)^2 + 1 = 4x^2 - 4x + 2$$\n\nانتبه: $f \\circ g$ و$g \\circ f$ مختلفتان عموماً.`,
        "إذا كان $f(x)=x^2+1$ و$g(x)=2x$، فإن $(f \\circ g)(2)$ يساوي:",
        ["$5$", "$17$", "$9$", "$8$"],
        "$g(2)=4$، ثم $f(4)=16+1=17$.",
      ),
    ],
    [
      xtra("Une fonction paire a pour courbe un graphe symétrique par rapport à :", ["l'axe des abscisses", "l'axe des ordonnées", "l'origine", "la droite $y=x$"], 1, "Paire : symétrie par rapport à l'axe des ordonnées."),
      xtra("L'image de $3$ par $f(x)=2x-5$ est :", ["$1$", "$6$", "$-11$", "$11$"], 0, "$f(3)=6-5=1$."),
    ],
  ),
  L(
    "math-cc-barycentre-scalaire", "math", SCI,
    "Barycentre et produit scalaire", "مركز الثقل والجداء السعلمي",
    "Moyenne pondérée, projeté, orthogonalité et norme.",
    "المعدل الموزون، الإسقاط، التعامد والمعيار.",
    "Géométrie",
    String.raw`- **Barycentre** : $G$ tel que $\\sum m_i \\overrightarrow{GA_i} = \\vec 0$.\n- **Produit scalaire** : $\\vec u \\cdot \\vec v = |\\vec u||\\vec v|\\cos\\theta$.\n- **Orthogonalité** : $\\vec u \\cdot \\vec v = 0$.\n- **Norme** : $|\\vec u|^2 = \\vec u \\cdot \\vec u$.`,
    String.raw`- **مركز الثقل**: $G$ بحيث $\\sum m_i \\overrightarrow{GA_i} = \\vec 0$.\n- **الجداء السعلمي**: $\\vec u \\cdot \\vec v = |\\vec u||\\vec v|\\cos\\theta$.\n- **التعامد**: $\\vec u \\cdot \\vec v = 0$.\n- **المعيار**: $|\\vec u|^2 = \\vec u \\cdot \\vec u$.`,
    [
      c(
        "Le barycentre dans le plan",
        String.raw`Le barycentre $G$ de $(A, a)$ et $(B, b)$ vérifie :\n\n$$a\\overrightarrow{GA} + b\\overrightarrow{GB} = \\vec 0 \\Rightarrow \\overrightarrow{AG} = \\frac{b}{a+b}\\overrightarrow{AB}$$\n\nExemple : $A$ (poids $1$), $B$ (poids $2$) : $G$ est aux deux tiers de $A$ vers $B$.\n\nSur un segment, le barycentre est plus proche du point au plus gros poids.`,
        "Le barycentre de $(A,1)$ et $(B,2)$ est situé :",
        ["au milieu de $AB$", "au tiers de $AB$ depuis $A$", "aux deux tiers de $AB$ depuis $A$", "en $A$"],
        2, "$\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AB}$.",
        "مركز ثقل نقطتين",
        String.raw`مركز الثقل $G$ للنقطتين $(A, a)$ و$(B, b)$ يحقق:\n\n$$a\\overrightarrow{GA} + b\\overrightarrow{GB} = \\vec 0 \\Rightarrow \\overrightarrow{AG} = \\frac{b}{a+b}\\overrightarrow{AB}$$\n\nمثال: $A$ (وزن $1$)، $B$ (وزن $2$): $G$ على الثلثين من $A$ نحو $B$.\n\nعلى قطعة، مركز الثقل أقرب إلى النقطة ذات الوزن الأكبر.`,
        "مركز الثقل لـ$(A,1)$ و$(B,2)$ يقع:",
        ["في منتصف $AB$", "على الثلث من $AB$ انطلاقاً من $A$", "على الثلثين من $AB$ انطلاقاً من $A$", "في $A$"],
        "$\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AB}$."),
      c(
        "Le produit scalaire",
        String.raw`Pour deux vecteurs $\\vec u$ et $\\vec v$ d'angle $\\theta$ :\n\n$$\\vec u \\cdot \\vec v = |\\vec u| \\cdot |\\vec v| \\cdot \\cos\\theta$$\n\nEn coordonnées : $\\vec u \\cdot \\vec v = u_x v_x + u_y v_y$.\n\nExemple : $\\vec u=(2,1)$, $\\vec v=(3,-2)$ : $\\vec u \\cdot \\vec v = 6 - 2 = 4$.`,
        "Le produit scalaire de $(2,1)$ et $(3,-2)$ vaut :",
        ["$4$", "$8$", "$-4$", "$0$"],
        0, "$2\\times 3 + 1\\times(-2) = 4$.",
        "الجداء السعلمي",
        String.raw`لمتجهين $\\vec u$ و$\\vec v$ يصنعان زاوية $\\theta$:\n\n$$\\vec u \\cdot \\vec v = |\\vec u| \\cdot |\\vec v| \\cdot \\cos\\theta$$\n\nوبالإحداثيات: $\\vec u \\cdot \\vec v = u_x v_x + u_y v_y$.\n\nمثال: $\\vec u=(2,1)$ و$\\vec v=(3,-2)$: $\\vec u \\cdot \\vec v = 6 - 2 = 4$.`,
        "الجداء السعلمي لـ$(2,1)$ و$(3,-2)$ يساوي:",
        ["$4$", "$8$", "$-4$", "$0$"],
        "$2\\times 3 + 1\\times(-2) = 4$.",
      ),
      c(
        "Orthogonalité et applications",
        String.raw`Deux vecteurs non nuls sont **orthogonaux** ssi leur produit scalaire est nul.\n\nPour un triangle $ABC$, la hauteur issue de $A$ est la droite perpendiculaire à $BC$ passant par $A$ : le pied $H$ vérifie $(B-H) \\cdot$ ... on utilise $\\overrightarrow{AH} \\cdot \\overrightarrow{BC}=0$.\n\nLe produit scalaire sert aussi à calculer une longueur : $|\\vec u|^2 = \\vec u \\cdot \\vec u$.`,
        "Des vecteurs orthogonaux ont un produit scalaire :",
        ["égal à $1$", "nul", "positif", "égal à la norme"],
        1, "Orthogonaux ssi $\\vec u \\cdot \\vec v = 0$ (angle droit).",
        "التعامد وتطبيقاته",
        String.raw`متجهان غير معدومين **متعامدان** إذا وفقط إذا كان جداؤهما السعلمي معدوماً.\n\nفي مثلث $ABC$، الارتفاع الصادر من $A$ هو المستقيم العمودي على $BC$ والمار من $A$: قدمه $H$ يحقق $\\overrightarrow{AH} \\cdot \\overrightarrow{BC}=0$.\n\nيُستعمل الجداء السعلمي أيضاً لحساب طول: $|\\vec u|^2 = \\vec u \\cdot \\vec u$.`,
        "المتجهان المتعامدان جداؤهما السعلمي:",
        ["يساوي $1$", "معدوم", "موجب", "يساوي المعيار"],
        "متعامدان إذا وفقط إذا $\\vec u \\cdot \\vec v = 0$ (زاوية قائمة).",
      ),
    ],
    [
      xtra("Le barycentre de $(A,2)$ et $(B,3)$ vérifie $\\overrightarrow{AG} = $ :", ["$\\frac{2}{5}\\overrightarrow{AB}$", "$\\frac{3}{5}\\overrightarrow{AB}$", "$\\frac{1}{5}\\overrightarrow{AB}$", "$\\overrightarrow{AB}$"], 1, "Le poids opposé au point de départ : $3/(2+3)$ depuis $A$."),
      xtra("$\\vec u \\cdot \\vec u$ est égal à :", ["$|\\vec u|$", "$|\\vec u|^2$", "$0$", "$2|\\vec u|$"], 1, "Le carré scalaire d'un vecteur est le carré de sa norme."),
    ],
  ),
  L(
    "math-cc-limites-derivation", "math", SCI,
    "Limites, dérivation et étude de fonctions", "النهايات، الاشتقاق ودراسة الدوال",
    "Limites en un point et à l'infini, nombre dérivé, équation de la tangente.",
    "النهايات عند نقطة وعند اللانهاية، العدد المشتق، معادلة المماس.",
    "Analyse",
    String.raw`- **Limite** : $\\lim_{x \\to a} f(x) = L$.\n- **Dérivée** : $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h}$.\n- **Tangente** : $y = f(a) + f'(a)(x-a)$.\n- **Sens de variation** : signe de $f'$.`,
    String.raw`- **النهاية**: $\\lim_{x \\to a} f(x) = L$.\n- **المشتقة**: $f'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h}$.\n- **المماس**: $y = f(a) + f'(a)(x-a)$.\n- **اتجاه التغير**: إشارة $f'$.`,
    [
      c(
        "Limites d'une fonction",
        String.raw`$\\lim_{x \\to a} f(x) = L$ signifie que $f(x)$ s'approche de $L$ quand $x$ s'approche de $a$.\n\nÀ l'infini :\n\n$$\\lim_{x \\to +\\infty} \\frac{2x+1}{x-3} = 2$$\n\nPour une fraction rationnelle, on divise par le terme de plus haut degré : les constantes deviennent négligeables.`,
        "$\\lim_{x \\to +\\infty} \\frac{3x-1}{x+2}$ vaut :",
        ["$0$", "$3$", "$-1$", "$+\\infty$"],
        1, "Au numérateur et au dénominateur, le terme dominant est $3x$ contre $x$ : limite $3$.",
        "نهايات دالة",
        String.raw`$\\lim_{x \\to a} f(x) = L$ تعني أن $f(x)$ يقترب من $L$ عندما يقترب $x$ من $a$.\n\nوعند اللانهاية:\n\n$$\\lim_{x \\to +\\infty} \\frac{2x+1}{x-3} = 2$$\n\nبالنسبة لكسر كسري، نقسم على الحد الأعلى درجة: تصبح الثوابت مهملة.`,
        "$\\lim_{x \\to +\\infty} \\frac{3x-1}{x+2}$ يساوي:",
        ["$0$", "$3$", "$-1$", "$+\\infty$"],
        "في البسط والمقام الحد المهيمن هو $3x$ مقابل $x$: النهاية $3$.",
      ),
      c(
        "Nombre dérivé et dérivée",
        String.raw`Le **nombre dérivé** de $f$ en $a$ :\n\n$$f'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h}$$\n\nIl est le coefficient directeur de la tangente en $(a, f(a))$.\n\nDérivées usuelles : $(x^n)' = nx^{n-1}$, $(1/x)' = -1/x^2$, $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$.`,
        "La dérivée de $f(x)=x^3-2x$ est :",
        ["$3x^2-2$", "$x^2-2$", "$3x^2$", "$x^3$"],
        0, "$(x^3)' = 3x^2$ et $(2x)' = 2$.",
        "العدد المشتق والمشتقة",
        String.raw`**العدد المشتق** لـ$f$ عند $a$:\n\n$$f'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h}$$\n\nوهو معامل توجيه المماس في $(a, f(a))$.\n\nمشتقات معروفة: $(x^n)' = nx^{n-1}$ و$(1/x)' = -1/x^2$ و$(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$.`,
        "مشتقة $f(x)=x^3-2x$ هي:",
        ["$3x^2-2$", "$x^2-2$", "$3x^2$", "$x^3$"],
        "$(x^3)' = 3x^2$ و$(2x)' = 2$.",
      ),
      c(
        "Équation de la tangente et étude de fonctions",
        String.raw`L'équation de la tangente à la courbe en $x=a$ :\n\n$$y = f(a) + f'(a)(x-a)$$\n\nPour **étudier** une fonction : domaine, dérivée, signe de $f'$, tableau de variation, limites aux bornes, puis courbe.\n\n$f' > 0$ : fonction croissante ; $f' < 0$ : décroissante ; $f'(a)=0$ avec changement de signe : extremum.`,
        "La tangente à $f(x)=x^2$ en $x=1$ a pour équation :",
        ["$y=2x-1$", "$y=x$", "$y=2x+1$", "$y=x^2$"],
        0, "$f(1)=1$, $f'(x)=2x$ donc $f'(1)=2$ : $y = 1 + 2(x-1) = 2x-1$.",
        "معادلة المماس ودراسة الدوال",
        String.raw`معادلة المماس لمنحنى الدالة عند $x=a$:\n\n$$y = f(a) + f'(a)(x-a)$$\n\nل**دراسة** دالة: مجال التعريف، المشتقة، إشارة $f'$، جدول التغيرات، النهايات عند الحدود، ثم المنحنى.\n\n$f' > 0$: الدالة تزايدية؛ $f' < 0$: تناقصية؛ $f'(a)=0$ مع تغير الإشارة: قيمة قصوى.`,
        "مماس $f(x)=x^2$ عند $x=1$ معادلته:",
        ["$y=2x-1$", "$y=x$", "$y=2x+1$", "$y=x^2$"],
        "$f(1)=1$ و$f'(x)=2x$ إذن $f'(1)=2$: $y = 1 + 2(x-1) = 2x-1$.",
      ),
    ],
    [
      xtra("Si $f'(x) > 0$ sur un intervalle, $f$ est :", ["décroissante", "croissante", "constante", "nulle"], 1, "Une dérivée positive donne une fonction croissante."),
      xtra("La dérivée de $\\frac{1}{x}$ est :", ["$\\frac{1}{x^2}$", "$-\\frac{1}{x^2}$", "$x^{-1}$", "$\\ln x$"], 1, "$(x^{-1})' = -x^{-2} = -\\frac{1}{x^2}$."),
    ],
  ),
  L(
    "math-cc-denombrement", "math", ["sm"],
    "Dénombrement (SM)", "العد والترتيب (SM)",
    "Cardinal d'un ensemble, arrangements, combinaisons et principe multiplicatif.",
    "عدد عناصر مجموعة، ترتيبات، توفيقات ومبدأ الضرب.",
    "Algèbre",
    String.raw`- **Principe multiplicatif** : $m \\times n$ choix.\n- **Arrangement** : $A_n^p = \\frac{n!}{(n-p)!}$.\n- **Combinaison** : $C_n^p = \\frac{n!}{p!(n-p)!}$.\n- **Cardinal** de $\\mathcal P(E)$ : $2^{card\\,E}$.`,
    String.raw`- **مبدأ الضرب**: $m \\times n$ اختيار.\n- **ترتيب**: $A_n^p = \\frac{n!}{(n-p)!}$.\n- **توفيق**: $C_n^p = \\frac{n!}{p!(n-p)!}$.\n- **عدد** أجزاء $\\mathcal P(E)$: $2^{card\\,E}$.`,
    [
      c(
        "Le principe multiplicatif",
        String.raw`Si une étape a $m$ choix et la suivante $n$ choix indépendants, le total est $m \\times n$.\n\nExemple : un code à $2$ chiffres suivis d'une lettre ($26$ lettres) : $10 \\times 10 \\times 26 = 2600$ codes.\n\n> Vérifie toujours l'indépendance des étapes avant de multiplier.`,
        "Un code de $3$ chiffres (avec répétition) a :",
        ["$30$ possibilités", "$1000$ possibilités", "$720$ possibilités", "$27$ possibilités"],
        1, "$10 \\times 10 \\times 10 = 1000$.",
        "مبدأ الضرب",
        String.raw`إذا كانت لمرحلة ما $m$ اختيار ولما بعدها $n$ اختيار مستقل، فالمجموع $m \\times n$.\n\nمثال: رمز من رقمين ثم حرف ($26$ حرفاً): $10 \\times 10 \\times 26 = 2600$ رمز.\n\n> تحقق دائماً من استقلال المراحل قبل الضرب.`,
        "رمز من $3$ أرقام (مع التكرار) له:",
        ["$30$ إمكانية", "$1000$ إمكانية", "$720$ إمكانية", "$27$ إمكانية"],
        "$10 \\times 10 \\times 10 = 1000$.",
      ),
      c(
        "Arrangements",
        String.raw`Un **arrangement** de $p$ objets parmi $n$ (l'ordre compte) :\n\n$$A_n^p = n(n-1)\\cdots(n-p+1) = \\frac{n!}{(n-p)!}$$\n\nExemple : podium de $3$ coureurs parmi $8$ : $A_8^3 = 8 \\times 7 \\times 6 = 336$.\n\nPour $p=n$ : $A_n^n = n!$ permutations.`,
        "Le nombre de podiums de $3$ parmi $8$ coureurs est :",
        ["$56$", "$336$", "$512$", "$40320$"],
        1, "$A_8^3 = 8 \\times 7 \\times 6 = 336$.",
        "الترتيبات",
        String.raw`**ترتيب** $p$ عناصر من بين $n$ (الترتيب مهم):\n\n$$A_n^p = n(n-1)\\cdots(n-p+1) = \\frac{n!}{(n-p)!}$$\n\nمثال: منصة من $3$ عدائين من بين $8$: $A_8^3 = 8 \\times 7 \\times 6 = 336$.\n\nوعندما $p=n$: $A_n^n = n!$ تبديلة.`,
        "عدد منصات $3$ من بين $8$ عدائين:",
        ["$56$", "$336$", "$512$", "$40320$"],
        "$A_8^3 = 8 \\times 7 \\times 6 = 336$.",
      ),
      c(
        "Combinaisons",
        String.raw`Une **combinaison** de $p$ objets parmi $n$ (l'ordre ne compte pas) :\n\n$$C_n^p = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$$\n\nExemple : $C_5^2 = 10$ paires issues de $5$ personnes.\n\nSymétrie utile : $C_n^p = C_n^{n-p}$.`,
        "$C_5^2$ vaut :",
        ["$10$", "$20$", "$25$", "$5$"],
        0, "$C_5^2 = \\frac{5 \\times 4}{2} = 10$.",
        "التوفيقات",
        String.raw`**توفيق** $p$ عناصر من بين $n$ (الترتيب غير مهم):\n\n$$C_n^p = \\frac{A_n^p}{p!} = \\frac{n!}{p!(n-p)!}$$\n\nمثال: $C_5^2 = 10$ ثنائيات مأخوذة من $5$ أشخاص.\n\nتناظر مفيد: $C_n^p = C_n^{n-p}$.`,
        "$C_5^2$ يساوي:",
        ["$10$", "$20$", "$25$", "$5$"],
        "$C_5^2 = \\frac{5 \\times 4}{2} = 10$.",
      ),
    ],
    [
      xtra("Le cardinal de l'ensemble des parties d'un ensemble à $4$ éléments est :", ["$4$", "$8$", "$16$", "$24$"], 2, "$2^4 = 16$."),
      xtra("$C_n^p = C_n^{n-p}$ est :", ["fausse", "vraie", "vraie seulement pour $p=1$", "vraie si $n$ est pair"], 1, "Choisir $p$ éléments revient à écarter les $n-p$ autres."),
    ],
  ),

  // --------------------------------------------------------------- Physique-Chimie et Chimie
  L(
    "pc-cc-rotation-travail", "pc", SCI,
    "Rotation d'un solide et travail d'une force", "دوران جسم صلب وشغل قوة",
    "Moment d'une force, travail d'un couple, travail et puissance.",
    "عزم قوة، شغل مزدوجة، الشغل والقدرة.",
    "Mécanique",
    String.raw`- **Travail** d'une force constante : $W(\\vec F) = \\vec F \\cdot \\overrightarrow{AB}$.\n- **Moment** : $M = F \\times d$ (m·N).\n- **Couple** : $W = M \\times \\theta$.\n- **Puissance** : $P = W / \\Delta t$.`,
    String.raw`- **شغل** قوة ثابتة: $W(\\vec F) = \\vec F \\cdot \\overrightarrow{AB}$.\n- **العزم**: $M = F \\times d$ (m·N).\n- **مزدوجة**: $W = M \\times \\theta$.\n- **القدرة**: $P = W / \\Delta t$.`,
    [
      c(
        "Rotation d'un solide indéformable",
        String.raw`Mouvements repérés par l'angle $\\theta$ (radians) autour d'un axe fixe :\n\n$$v = r\\,\\omega \\qquad a_t = r\\,\\alpha$$\n\navec $\\omega = \\frac{d\\theta}{dt}$ en rad/s et $\\alpha = \\frac{d\\omega}{dt}$.\n\nMouvement uniformément accéléré : $\\omega = \\omega_0 + \\alpha t$ et $\\theta = \\theta_0 + \\omega_0 t + \\frac{1}{2}\\alpha t^2$.`,
        "Un point à $r = 0{,}2\\\\,m$ tourne à $\\omega = 5\\\\,rad/s$ : sa vitesse vaut :",
        ["$1\\\\,m/s$", "$25\\\\,m/s$", "$0{,}04\\\\,m/s$", "$5\\\\,m/s$"],
        0, "$v = r\\omega = 0{,}2 \\times 5 = 1\\\\,m/s$.",
        "دوران جسم صلب غير قابل للتشوه",
        String.raw`حركات تتميز بالزاوية $\\theta$ (راديان) حول محور ثابت:\n\n$$v = r\\,\\omega \\qquad a_t = r\\,\\alpha$$\n\nحيث $\\omega = \\frac{d\\theta}{dt}$ بـ rad/s و$\\alpha = \\frac{d\\omega}{dt}$.\n\nحركة متسارعة بانتظام: $\\omega = \\omega_0 + \\alpha t$ و$\\theta = \\theta_0 + \\omega_0 t + \\frac{1}{2}\\alpha t^2$.`,
        "نقطة على بعد $r = 0{,}2\\\\,m$ تدور بـ $\\omega = 5\\\\,rad/s$: سرعتها:",
        ["$1\\\\,m/s$", "$25\\\\,m/s$", "$0{,}04\\\\,m/s$", "$5\\\\,m/s$"],
        "$v = r\\omega = 0{,}2 \\times 5 = 1\\\\,m/s$.",
      ),
      c(
        "Travail et puissance d'une force",
        String.raw`Le travail d'une force constante $\\vec F$ appliquée le long de $\\overrightarrow{AB}$ :\n\n$$W(\\vec F) = \\vec F \\cdot \\overrightarrow{AB} = F \\cdot AB \\cdot \\cos\\theta$$\n\nEn joules. La **puissance** moyenne : $P = \\frac{W}{\\Delta t}$ en watts.\n\nForce perpendiculaire au déplacement : travail nul (ex. la réaction normale sur un plan horizontal).`,
        "Une force de $10\\\\,N$ déplace un objet de $3\\\\,m$ dans son sens : le travail vaut :",
        ["$3\\\\,J$", "$30\\\\,J$", "$13\\\\,J$", "$0\\\\,J$"],
        1, "$W = F \\times AB = 10 \\times 3 = 30\\\\,J$.",
        "شغل وقدرة قوة",
        String.raw`شغل قوة ثابتة $\\vec F$ مطبقة على طول $\\overrightarrow{AB}$:\n\n$$W(\\vec F) = \\vec F \\cdot \\overrightarrow{AB} = F \\cdot AB \\cdot \\cos\\theta$$\n\nبالجول. **القدرة** المتوسطة: $P = \\frac{W}{\\Delta t}$ بالواط.\n\nقوة عمودية على الإزاحة: شغل معدوم (مثال رد الفعل العمودي على مستوى أفقي).`,
        "قوة $10\\\\,N$ تزحزح جسماً بـ $3\\\\,m$ في اتجاهها: الشغل:",
        ["$3\\\\,J$", "$30\\\\,J$", "$13\\\\,J$", "$0\\\\,J$"],
        "$W = F \\times AB = 10 \\times 3 = 30\\\\,J$.",
      ),
      c(
        "Travail d'un couple",
        String.raw`Un couple de moment constant $M$ qui fait tourner le solide d'un angle $\\theta$ fournit :\n\n$$W = M \\times \\theta$$\n\nExemple : serrer un écrou avec $M = 20\\\\,N\\\\cdot m$ sur un demi-tour ($\\pi$ rad) : $W = 20\\pi \\\\approx 63\\\\,J$.\n\nLe couple moteur (poids sur une poulie) peut être positif ou négatif selon le sens de rotation.`,
        "Un couple de $20\\\\,N\\\\cdot m$ tourne d'un angle de $\\pi$ rad : le travail vaut :",
        ["$20\\\\,J$", "$20\\pi\\\\,J$", "$\\pi/20\\\\,J$", "$0\\\\,J$"],
        1, "$W = M\\theta = 20\\pi\\\\,J$.",
        "شغل مزدوجة",
        String.raw`مزدوجة عزمها ثابت $M$ تدير الجسم بزاوية $\\theta$ تقدم:\n\n$$W = M \\times \\theta$$\n\nمثال: شد صامولة بعزم $M = 20\\\\,N\\\\cdot m$ على نصف دورة ($\\pi$ rad): $W = 20\\pi \\\\approx 63\\\\,J$.\n\nيمكن أن تكون المزدوجة المحركة موجبة أو سالبة حسب اتجاه الدوران.`,
        "مزدوجة $20\\\\,N\\\\cdot m$ تدور بزاوية $\\pi$ rad: الشغل:",
        ["$20\\\\,J$", "$20\\pi\\\\,J$", "$\\pi/20\\\\,J$", "$0\\\\,J$"],
        "$W = M\\theta = 20\\pi\\\\,J$.",
      ),
    ],
    [
      xtra("Le travail d'une force perpendiculaire au déplacement est :", ["égal à $F \\times d$", "nul", "toujours négatif", "infini"], 1, "$\\cos 90° = 0$, donc $W = 0$."),
      xtra("La puissance s'exprime en :", ["joule", "newton", "watt", "pascal"], 2, "$P = W/\\Delta t$, en watts."),
    ],
  ),
  L(
    "pc-cc-energie", "pc", SCI,
    "Travail et énergies cinétique, potentielle, mécanique", "الشغل والطاقات: الحركية، الكامنة والميكانيكية",
    "Théorème de l'énergie cinétique, énergie potentielle de pesanteur, conservation.",
    "مبرهنة الطاقة الحركية، طاقة الوضع الثقالية، الانحفاظ.",
    "Mécanique",
    String.raw`- **Énergie cinétique** : $E_c = \\frac{1}{2}mv^2$.\n- **Théorème** : $\\Delta E_c = \\sum W(\\vec F)$.\n- **Énergie potentielle de pesanteur** : $E_{pp} = mgz$.\n- **Mécanique** : $E_m = E_c + E_{pp}$, conservée sans frottements.`,
    String.raw`- **الطاقة الحركية**: $E_c = \\frac{1}{2}mv^2$.\n- **المبرهنة**: $\\Delta E_c = \\sum W(\\vec F)$.\n- **طاقة الوضع الثقالية**: $E_{pp} = mgz$.\n- **الميكانيكية**: $E_m = E_c + E_{pp}$، محفوظة دون احتكاك.`,
    [
      c(
        "Travail et énergie cinétique",
        String.raw`L'**énergie cinétique** d'un solide en translation :\n\n$$E_c = \\frac{1}{2} m v^2$$\n\n**Théorème de l'énergie cinétique** :\n\n$$E_{c,B} - E_{c,A} = \\sum \\text{travaux des forces de } A \\text{ à } B$$\n\nLe poids seul sur une chute de hauteur $h$ : $mgh = \\frac{1}{2}mv^2$.`,
        "Un objet de $2\\\\,kg$ à $3\\\\,m/s$ a pour énergie cinétique :",
        ["$3\\\\,J$", "$9\\\\,J$", "$12\\\\,J$", "$6\\\\,J$"],
        1, "$E_c = \\frac{1}{2} \\times 2 \\times 9 = 9\\\\,J$.",
        "الشغل والطاقة الحركية",
        String.raw`**الطاقة الحركية** لجسم منسحب:\n\n$$E_c = \\frac{1}{2} m v^2$$\n\n**مبرهنة الطاقة الحركية**:\n\n$$E_{c,B} - E_{c,A} = \\sum \\text{أشغال القوى من } A \\text{ إلى } B$$\n\nالثقل وحده في سقوط من ارتفاع $h$: $mgh = \\frac{1}{2}mv^2$.`,
        "جسم $2\\\\,kg$ بسرعة $3\\\\,m/s$ طاقته الحركية:",
        ["$3\\\\,J$", "$9\\\\,J$", "$12\\\\,J$", "$6\\\\,J$"],
        "$E_c = \\frac{1}{2} \\times 2 \\times 9 = 9\\\\,J$.",
      ),
      c(
        "Énergie potentielle de pesanteur",
        String.raw`L'**énergie potentielle de pesanteur** (référence arbitraire) :\n\n$$E_{pp} = mgz$$\n\nLe travail du poids de $A$ (hauteur $z_A$) à $B$ ($z_B$) :\n\n$$W(\\vec P) = mg(z_A - z_B) = -\\Delta E_{pp}$$\n\nDescendre fait gagner de l'énergie potentielle négative : le poids fournit un travail moteur.`,
        "Le travail du poids lors d'une descente de $2\\\\,m$ pour $m=5\\\\,kg$ (g=10) vaut :",
        ["$-100\\\\,J$", "$+100\\\\,J$", "$0\\\\,J$", "$10\\\\,J$"],
        1, "$W = mg(z_A-z_B) = 5 \\times 10 \\times 2 = +100\\\\,J$.",
        "طاقة الوضع الثقالية",
        String.raw`**طاقة الوضع الثقالية** (مرجع اختياري):\n\n$$E_{pp} = mgz$$\n\nشغل الثقل من $A$ (ارتفاع $z_A$) إلى $B$ ($z_B$):\n\n$$W(\\vec P) = mg(z_A - z_B) = -\\Delta E_{pp}$$\n\nالنزول يكسب طاقة وضع سالبة التغير: الثقل يبذل شغلاً محركاً.`,
        "شغل الثقل أثناء نزول $2\\\\,m$ لجسم $m=5\\\\,kg$ (g=10):",
        ["$-100\\\\,J$", "$+100\\\\,J$", "$0\\\\,J$", "$10\\\\,J$"],
        "$W = mg(z_A-z_B) = 5 \\times 10 \\times 2 = +100\\\\,J$.",
      ),
      c(
        "Énergie mécanique et conservation",
        String.raw`L'**énergie mécanique** :\n\n$$E_m = E_c + E_{pp}$$\n\nSans frottements (forces conservatives seules), $E_m$ se conserve : l'énergie cinétique gagne ce que perd l'énergie potentielle, et réciproquement.\n\nAvec frottements, une partie de $E_m$ part en chaleur : $E_m$ diminue.`,
        "Sans frottements, au cours d'une chute, $E_m$ :",
        ["augmente", "diminue", "reste constante", "devient nulle"],
        2, "Échange $E_{pp} \\to E_c$ à somme constante.",
        "الطاقة الميكانيكية والانحفاظ",
        String.raw`**الطاقة الميكانيكية**:\n\n$$E_m = E_c + E_{pp}$$\n\nدون احتكاكات (قوى محافظة فقط)، تنحفظ $E_m$: الطاقة الحركية تكسب ما تخسره طاقة الوضع والعكس.\n\nومع الاحتكاكات، يذهب جزء من $E_m$ إلى حرارة: تنقص $E_m$.`,
        "دون احتكاكات، أثناء سقوط، $E_m$:",
        ["تزداد", "تنقص", "تبقى ثابتة", "تصبح معدومة"],
        "تبادل $E_{pp} \\to E_c$ بمجموع ثابت.",
      ),
    ],
    [
      xtra("L'énergie cinétique dépend de :", ["la masse seule", "la vitesse au carré", "la hauteur", "la couleur"], 1, "$E_c = \\frac{1}{2}mv^2$ : le carré de la vitesse compte double."),
      xtra("Avec frottements, l'énergie mécanique :", ["est conservée", "diminue (part en chaleur)", "augmente", "double"], 1, "Les frottements dissipent l'énergie mécanique en chaleur."),
    ],
  ),
  L(
    "pc-cc-champ-electrostatique", "pc", SCI,
    "Champ électrostatique", "المجال الكهربائي السكوني (الكهرساكن)",
    "Loi de Coulomb, champ électrique créé par une charge et champ uniforme entre deux plaques.",
    "قانون كولوم، المجال الكهربائي الذي تُنشئه شحنة، والمجال المنتظم بين صفيحتين.",
    "Électricité",
    String.raw`- **Loi de Coulomb** : $F = k\dfrac{|q_1 q_2|}{r^2}$.
- **Champ électrostatique** : $\vec E = \dfrac{\vec F}{q}$.
- **Charge ponctuelle** : $E = k\dfrac{|q|}{r^2}$.
- **Champ uniforme** : $E = \dfrac{U}{d}$.`,
    String.raw`- **قانون كولوم**: $F = k\dfrac{|q_1 q_2|}{r^2}$.
- **المجال الكهربائي السكوني**: $\vec E = \dfrac{\vec F}{q}$.
- **شحنة نقطية**: $E = k\dfrac{|q|}{r^2}$.
- **مجال منتظم**: $E = \dfrac{U}{d}$.`,
    [
      c(
        "Loi de Coulomb et force électrique",
        String.raw`Deux charges ponctuelles $q_1$ et $q_2$ distantes de $r$ exercent l'une sur l'autre une force électrique :

$$F = k\,\frac{|q_1 q_2|}{r^2} \qquad k = 9{,}0\times10^9\ \mathrm{N\,m^2/C^2}$$

La force est **répulsive** si les charges ont le même signe, **attractive** si elles sont de signes opposés. Elle est dirigée selon la droite qui joint les deux charges.`,
        "Deux charges de même signe exercent l'une sur l'autre une force :",
        ["attractive", "répulsive", "nulle", "parallèle à la distance"],
        1,
        "Charges de même signe se repoussent ; de signes opposés s'attirent.",
        "قانون كولوم والقوة الكهربائية",
        String.raw`شحنتان نقطيتان $q_1$ و$q_2$ تفصل بينهما مسافة $r$ تؤثر كل منهما على الأخرى بقوة كهربائية:

$$F = k\,\frac{|q_1 q_2|}{r^2} \qquad k = 9{,}0\times10^9\ \mathrm{N\,m^2/C^2}$$

القوة **تنافرية** إذا كانت للشحنتين نفس الإشارة، و**تجاذبية** إذا اختلفت إشارتاهما، وتوجهها مستقيم الواصل بينهما.`,
        "شحنتان لهما نفس الإشارة تؤثر إحداهما على الأخرى بقوة:",
        ["تجاذبية", "تنافرية", "معدومة", "موازية للمسافة"],
        "الشحنتان المتماثلتان تتنافران والمختلفتان تتجاذبان."
      ),
      c(
        "Champ électrostatique créé par une charge",
        String.raw`Une charge $q$ placée dans une région de l'espace modifie cette région en créant un **champ électrostatique** $\vec E$. Une charge d'essai $q_0$ y subit :

$$\vec F = q_0\,\vec E \qquad \Rightarrow \qquad \vec E = \frac{\vec F}{q_0}$$

Le champ créé par une charge ponctuelle $q$ à une distance $r$ vaut :

$$E = k\,\frac{|q|}{r^2}$$

Il est dirigé vers l'extérieur si $q > 0$, vers la charge si $q < 0$.`,
        "L'unité du champ électrique dans le système international est :",
        ["le newton (N)", "le volt par mètre (V/m)", "le coulomb (C)", "le joule (J)"],
        1,
        "$E = F/q$ : newton par coulomb, ce qui équivaut à volt par mètre.",
        "المجال الكهربائي السكوني لشحنة نقطية",
        String.raw`الشحنة $q$ تغير المجال المحيط بها بإحداث **مجال كهربائي سكوني** $\vec E$. شحنة اختبار $q_0$ تخضع فيه إلى:

$$\vec F = q_0\,\vec E \qquad \Rightarrow \qquad \vec E = \frac{\vec F}{q_0}$$

المجال الذي تُنشئه شحنة نقطية $q$ على مسافة $r$ هو:

$$E = k\,\frac{|q|}{r^2}$$

يتجه نحو الخارج إذا $q > 0$ ونحو الشحنة إذا $q < 0$.`,
        "وحدة شدة المجال الكهربائي في النظام الدولي هي:",
        ["النيوتن", "فولت لكل متر", "الكولوم", "الجول"],
        "$E = F/q$: نيوتن لكل كولوم وتكافئ فولت لكل متر."
      ),
      c(
        "Champ uniforme et lignes de champ",
        String.raw`Entre deux plaques parallèles distantes de $d$ et portées à la tension $U$, le champ est **uniforme** :

$$E = \frac{U}{d}$$

Il est dirigé de la plaque positive vers la plaque négative. Les **lignes de champ** sont parallèles et équidistantes entre les plaques. Une charge positive est accélérée dans le sens de $\vec E$, une charge négative dans le sens opposé.`,
        "Entre deux plaques distantes de $2\ \mathrm{cm}$ sous $10\ \mathrm{V}$, $E$ vaut :",
        ["$5\ \mathrm{V/m}$", "$500\ \mathrm{V/m}$", "$20\ \mathrm{V/m}$", "$0{,}2\ \mathrm{V/m}$"],
        1,
        "$E = U/d = 10/0{,}02 = 500\ \mathrm{V/m}$.",
        "المجال المنتظم وخطوط المجال",
        String.raw`بين صفيحتين متوازيتين بمسافة $d$ وتحت توتر $U$ يكون المجال **منتظماً**:

$$E = \frac{U}{d}$$

يتجه من الصفيحة الموجبة نحو الصفيحة السالبة، وخطوط المجال متوازية ومتساوية التباعد بين الصفيحتين. الشحنة الموجبة تتسارع في اتجاه $\vec E$ والسالبة في الاتجاه المعاكس.`,
        "بين صفيحتين بمسافة $2\ \mathrm{cm}$ تحت $10\ \mathrm{V}$، قيمة $E$:",
        ["$5\ \mathrm{V/m}$", "$500\ \mathrm{V/m}$", "$20\ \mathrm{V/m}$", "$0{,}2\ \mathrm{V/m}$"],
        "$E = U/d = 10/0{,}02 = 500\ \mathrm{V/m}$."
      ),
    ],
    [
      xtra("La force entre deux charges de signes opposés est :", ["répulsive", "attractive", "nulle", "parallèle au champ"], 1, "De signes opposés : attraction électrostatique."),
      xtra("Les lignes de champ entre deux plaques parallèles sont :", ["parallèles et équidistantes", "circulaires", "divergentes", "aléatoires"], 0, "Le champ est uniforme entre les plaques."),
    ],
    [
      xtra("القوة بين شحنتين مختلفتي الإشارة هي:", ["تنافرية", "تجاذبية", "معدومة", "موازية للمجال"], 1, "الشحنتان المختلفتان تتجاذبان."),
      xtra("خطوط المجال بين صفيحتين متوازيتين تكون:", ["متوازية ومتساوية التباعد", "دائرية", "متباعدة", "عشوائية"], 0, "المجال منتظم بين الصفيحتين."),
    ],
  ),
  L(
    "pc-cc-champ-magnetique", "pc", SCI,
    "Champ magnétique", "المجال المغناطيسي",
    "Champ créé par un courant, force magnétique et force de Laplace.",
    "المجال المغناطيسي المحدث من طرف تيار كهربائي، القوة المغناطيسية وقوة لابلاس.",
    "Électricité",
    String.raw`- **Champ magnétique** $\vec B$ : créé par un aimant ou un courant, en tesla (T).
- **Force magnétique** : $F = |q|\,v\,B\sin\theta$.
- **Force de Laplace** : $F = B\,I\,L\sin\theta$.
- **Lignes de champ** : sortent du pôle nord et entrent par le pôle sud.`,
    String.raw`- **المجال المغناطيسي** $\vec B$: ينشئه مغناطيس أو تيار كهربائي، وحدته التسلا.
- **القوة المغناطيسية**: $F = |q|\,v\,B\sin\theta$.
- **قوة لابلاس**: $F = B\,I\,L\sin\theta$.
- **خطوط المجال**: تخرج من القطب الشمالي وتدخل من القطب الجنوبي.`,
    [
      c(
        "Champ magnétique créé par un courant",
        String.raw`Un courant électrique crée un **champ magnétique** $\vec B$ autour de lui. Autour d'un fil rectiligne parcouru par un courant $I$, à une distance $r$ :

$$B = \frac{\mu_0\,I}{2\pi r}$$

Les lignes de champ sont des cercles centrés sur le fil. Dans un solénoïde, le champ est uniforme à l'intérieur et ses lignes sont parallèles à l'axe. L'unité du champ magnétique est le tesla (T).`,
        "L'unité du champ magnétique est :",
        ["le volt (V)", "le tesla (T)", "le farad (F)", "l'ohm (Ω)"],
        1,
        "Le champ magnétique se mesure en tesla.",
        "المجال المغناطيسي المحدث من طرف تيار كهربائي",
        String.raw`التيار الكهربائي يُنشئ **مجالاً مغناطيسياً** $\vec B$ حوله. حول سلك مستقيم يمر فيه تيار $I$ وعلى مسافة $r$:

$$B = \frac{\mu_0\,I}{2\pi r}$$

خطوط المجال دوائر مركزها السلك. وفي الملف اللولبي يكون المجال منتظماً داخله وخطوطه موازية للمحور. وحدة المجال المغناطيسي هي التسلا.`,
        "وحدة المجال المغناطيسي هي:",
        ["الفولت", "التسلا", "الفاراد", "الأوم"],
        "يقاس المجال المغناطيسي بالتسلا."
      ),
      c(
        "Force magnétique sur une particule chargée",
        String.raw`Une particule de charge $q$ et de vitesse $\vec v$ dans un champ magnétique $\vec B$ subit la force magnétique :

$$F = |q|\,v\,B\,\sin\theta$$

où $\theta$ est l'angle entre $\vec v$ et $\vec B$. Cette force est **perpendiculaire** à $\vec v$ : elle ne change pas la norme de la vitesse, mais sa direction. Dans un champ uniforme perpendiculaire, la trajectoire est un cercle.`,
        "La force magnétique sur une particule chargée est toujours :",
        ["parallèle à $\\vec v$", "perpendiculaire à $\\vec v$", "nulle si $B\\ne0$", "dirigée selon $\\vec B$"],
        1,
        "La force est perpendiculaire au plan formé par $\\vec v$ et $\\vec B$.",
        "القوة المغناطيسية على جسيم مشحون",
        String.raw`جسيم شحنته $q$ وسرعته $\vec v$ في مجال مغناطيسي $\vec B$ يتعرض لقوة مغناطيسية:

$$F = |q|\,v\,B\,\sin\theta$$

حيث $\theta$ الزاوية بين $\vec v$ و$\vec B$. هذه القوة **عمودية** على $\vec v$: لا تغير قيمة السرعة بل اتجاهها. وفي مجال منتظم عمودي يكون المسار دائرياً.`,
        "القوة المغناطيسية على جسيم مشحون تكون دائماً:",
        ["موازية لـ $\\vec v$", "عمودية على $\\vec v$", "معدومة إذا $B\\ne0$", "في اتجاه $\\vec B$"],
        "القوة عمودية على المستوى الذي يحدده $\\vec v$ و$\\vec B$."
      ),
      c(
        "Force de Laplace",
        String.raw`Un conducteur rectiligne parcouru par un courant $I$, de longueur $L$, placé dans un champ magnétique $\vec B$ subit la **force de Laplace** :

$$F = B\,I\,L\,\sin\theta$$

où $\theta$ est l'angle entre le conducteur et $\vec B$. La force est maximale quand le conducteur est perpendiculaire au champ ($\sin90°=1$). C'est le principe de fonctionnement des moteurs électriques et des haut-parleurs.`,
        "La force de Laplace est maximale quand le conducteur et le champ sont :",
        ["parallèles", "perpendiculaires", "de même sens", "absents"],
        1,
        "$\\sin90° = 1$ : la force est maximale à angle droit.",
        "قوة لابلاس",
        String.raw`ناقل مستقيم يمر فيه تيار $I$ وطوله $L$ في مجال مغناطيسي $\vec B$ يتعرض لـ**قوة لابلاس**:

$$F = B\,I\,L\,\sin\theta$$

حيث $\theta$ الزاوية بين الناقل و$\vec B$. تكون القوة أعظمية عندما يكون الناقل عمودياً على المجال. وهذا هو مبدأ عمل المحركات الكهربائية ومكبرات الصوت.`,
        "قوة لابلاس تكون أعظمية عندما يكون الناقل والمجال:",
        ["متوازيين", "متعامدين", "في نفس الاتجاه", "غائبين"],
        "$\\sin90° = 1$: القوة أعظمية عند الزاوية القائمة."
      ),
    ],
    [
      xtra("Autour d'un fil rectiligne parcouru par un courant, les lignes de champ sont :", ["droites", "des cercles centrés sur le fil", "des carrés", "absentes"], 1, "Les lignes de champ entourent le fil en cercles."),
      xtra("La force de Laplace est perpendiculaire :", ["au conducteur et au champ", "au conducteur seulement", "au champ seulement", "à la gravité"], 0, "Elle est perpendiculaire au plan du conducteur et du champ."),
    ],
    [
      xtra("حول سلك مستقيم يمر فيه تيار، تكون خطوط المجال المغناطيسي:", ["مستقيمة", "دوائر مركزها السلك", "مربعات", "غائبة"], 1, "خطوط المجال تحيط بالسلك على شكل دوائر."),
      xtra("قوة لابلاس عمودية على:", ["الناقل والمجال معاً", "الناقل فقط", "المجال فقط", "الثقالة"], 0, "عمودية على مستوى الناقل والمجال."),
    ],
  ),
  L(
    "pc-cc-avancement", "pc", SCI,
    "Tableau d'avancement et suivi d'une transformation chimique",
    "جدول التقدم وتتبع تحول كيميائي",
    "Avancement x, réactif limitant, avancement maximal et bilan de matière.",
    "التقدم x، المتفاعل المحد، التقدم الأقصى والحصيلة المادية.",
    "Chimie",
    String.raw`- **Tableau d'avancement** : décrit l'évolution des quantités de matière.
- **Avancement** $x$ : en mol, état du système à un instant donné.
- **Réactif limitant** : réactif qui s'épuise le premier ; son avancement est $x_{\max}$.
- **Bilan de matière** : quantités finales obtenues à $x = x_{\max}$.`,
    String.raw`- **جدول التقدم**: يصف تطور كميات المادة.
- **التقدم** $x$: بالمول، حالة النظام في لحظة معينة.
- **المتفاعل المحد**: المتفاعل الذي ينفد أولاً ويحدد التقدم الأقصى.
- **الحصيلة المادية**: كميات المادة النهائية عند التقدم الأقصى.`,
    [
      c(
        "Transformation chimique et tableau d'avancement",
        String.raw`Une **transformation chimique** modélisée par l'équation $aA + bB \rightarrow cC + dD$ est suivie par un **tableau d'avancement**. On y indique l'état du système à l'état initial, en cours de transformation et à l'état final. L'**avancement** $x$ (en mol) mesure la progression de la réaction : il augmente au cours du temps et permet de calculer les quantités de matière à chaque instant.`,
        "Dans un tableau d'avancement, l'avancement $x$ s'exprime en :",
        ["grammes", "moles", "litres", "secondes"],
        1,
        "L'avancement est une quantité de matière, exprimée en moles.",
        "التحول الكيميائي وجدول التقدم",
        String.raw`نمذج **التحول الكيميائي** بالمعادلة $aA + bB \rightarrow cC + dD$ ونتتبع تطوره بـ**جدول التقدم**. يبيّن الجدول حالة النظام في الحالة الابتدائية وأثناء التحول والحالة النهائية. **التقدم** $x$ (بالمول) يقيس تقدم التفاعل ويزداد مع الزمن، ويتيح حساب كميات المادة في كل لحظة.`,
        "في جدول التقدم يُعبَّر عن التقدم $x$ بوحدة:",
        ["الغرام", "المول", "اللتر", "الثانية"],
        "التقدم كمية مادة ووحدته المول."
      ),
      c(
        "Réactif limitant et avancement maximal",
        String.raw`Le **réactif limitant** est le réactif qui disparaît complètement le premier. Quand il est totalement consommé, la transformation s'arrête et l'avancement atteint sa valeur maximale $x_{\max}$. Pour le déterminer, on calcule les deux rapports :

$$x_{\max} = \min\left(\frac{n_i(A)}{a},\ \frac{n_i(B)}{b}\right)$$

Le réactif qui donne le plus petit rapport est le réactif limitant ; l'autre est en excès.`,
        "Le réactif limitant d'une transformation est :",
        ["celui qui reste en excès", "celui qui est totalement consommé le premier", "toujours le premier produit", "l'eau"],
        1,
        "Le réactif limitant s'épuise le premier et fixe $x_{\\max}$.",
        "المتفاعل المحد والتقدم الأقصى",
        String.raw`**المتفاعل المحد** هو المتفاعل الذي ينفد أولاً. عند استهلاكه كاملاً يتوقف التحول ويبلغ التقدم قيمته القصوى $x_{\max}$. لتحديده نحسب النسبتين:

$$x_{\max} = \min\left(\frac{n_i(A)}{a},\ \frac{n_i(B)}{b}\right)$$

المتفاعل الذي يعطي أصغر نسبة هو المتفاعل المحد، والآخر يكون زائداً.`,
        "المتفاعل المحد في تحول كيميائي هو:",
        ["الذي يبقى زائداً", "الذي يُستهلك كلياً أولاً", "دائماً المتفاعل الأول", "الماء"],
        "المتفاعل المحد ينفد أولاً ويحدد $x_{\\max}$."
      ),
      c(
        "Bilan de matière",
        String.raw`Le **bilan de matière** donne les quantités de matière obtenues à l'état final, pour $x = x_{\max}$. Par exemple pour $A + B \rightarrow C$ :

$$n_f(A) = n_i(A) - x_{\max}, \quad n_f(B) = n_i(B) - x_{\max}, \quad n_f(C) = n_i(C) + x_{\max}$$

Si le réactif limitant est $A$, alors $n_f(A) = 0$. On peut ensuite calculer masses, volumes ou concentrations finales.`,
        "À l'état final, si $A$ est le réactif limitant, alors :",
        ["$n_f(A) = n_i(A)$", "$n_f(A) = 0$", "$n_f(A) = x_{\\max}$", "$n_f(A) = n_i(B)$"],
        1,
        "Le réactif limitant est entièrement consommé à l'état final.",
        "الحصيلة المادية",
        String.raw`**الحصيلة المادية** تعطي كميات المادة عند الحالة النهائية عند $x = x_{\max}$. مثلاً للتحول $A + B \rightarrow C$:

$$n_f(A) = n_i(A) - x_{\max}, \quad n_f(B) = n_i(B) - x_{\max}, \quad n_f(C) = n_i(C) + x_{\max}$$

إذا كان $A$ هو المتفاعل المحد فإن $n_f(A) = 0$. ثم نحسب الكتل والحجوم والتراكيز النهائية.`,
        "في الحالة النهائية، إذا كان $A$ هو المتفاعل المحد فإن:",
        ["$n_f(A) = n_i(A)$", "$n_f(A) = 0$", "$n_f(A) = x_{\\max}$", "$n_f(A) = n_i(B)$"],
        "المتفاعل المحد يُستهلك كلياً عند الحالة النهائية."
      ),
    ],
    [
      xtra("Le tableau d'avancement permet de :", ["suivre l'évolution des quantités de matière", "mesurer la température", "calculer le poids", "dessiner un circuit"], 0, "Il décrit l'état du système à chaque avancement."),
      xtra("Si les réactifs sont dans les proportions stœchiométriques :", ["$x_{\\max}$ est nul", "aucun réactif n'est en excès à la fin", "un réactif reste toujours en excès", "la réaction ne démarre pas"], 1, "Les deux réactifs sont entièrement consommés."),
    ],
    [
      xtra("يتيح جدول التقدم:", ["تتبع تطور كميات المادة", "قياس درجة الحرارة", "حساب الوزن", "رسم دارة كهربائية"], 0, "يصف حالة النظام عند كل تقدم."),
      xtra("إذا كان المتفاعلان بنسب ستوكيومترية فإن:", ["$x_{\\max}$ معدوم", "لا يبقى أي متفاعل زائد في النهاية", "يبقى متفاعل زائد دائماً", "يتوقف التفاعل قبل بدايته"], 1, "يُستهلك المتفاعلان كلياً."),
    ],
  ),
  L(
    "pc-cc-solutions", "pc", SCI,
    "Solutions électrolytiques et conductimétrie", "المحاليل الكهرلية والقياس الموصلاتي",
    "Concentration, dilution, conductivité et suivi d'une transformation.",
    "التركيز، التخفيف، الناقلية ومتابعة تحول كيميائي.",
    "Chimie",
    String.raw`- **Concentration** : $C = n/V$.\n- **Dilution** : $C_1V_1 = C_2V_2$.\n- **Conductivité** : $\\sigma = \\sum \\lambda_i c_i$.\n- **Suivi** : tableau d'avancement.`,
    String.raw`- **التركيز**: $C = n/V$.\n- **التخفيف**: $C_1V_1 = C_2V_2$.\n- **الناقلية**: $\\sigma = \\sum \\lambda_i c_i$.\n- **المتابعة**: جدول التقدم.`,
    [
      c(
        "Concentration et solutions électrolytiques",
        String.raw`Une solution électrolytique contient des ions libres : elle **conduit le courant**.\n\nConcentration molaire :\n\n$$C = \\frac{n}{V} \\quad (mol/L)$$\n\nDissoudre un solide ionique sépare ses ions : $NaCl \\to Na^+ + Cl^-$. Plus la solution est concentrée en ions mobiles, plus elle conduit.`,
        "Une solution à $0{,}1\\\\,mol/L$ contient dans $200\\\\,mL$ :",
        ["$0{,}02\\\\,mol$", "$20\\\\,mol$", "$0{,}5\\\\,mol$", "$2\\\\,mol$"],
        0, "$n = CV = 0{,}1 \\times 0{,}2 = 0{,}02\\\\,mol$.",
        "التركيز والمحاليل الكهرلية",
        String.raw`المحلول الكهرلي يحتوي على أيونات حرة: فهو **ينقل التيار**.\n\nالتركيز المولي:\n\n$$C = \\frac{n}{V} \\quad (mol/L)$$\n\nإذابة صلب أيوني تفصل أيوناته: $NaCl \\to Na^+ + Cl^-$. كلما زاد تركيز الأيونات المتحركة زادت الناقلية.`,
        "محلول بتركيز $0{,}1\\\\,mol/L$ يحتوي في $200\\\\,mL$ على:",
        ["$0{,}02\\\\,mol$", "$20\\\\,mol$", "$0{,}5\\\\,mol$", "$2\\\\,mol$"],
        "$n = CV = 0{,}1 \\times 0{,}2 = 0{,}02\\\\,mol$.",
      ),
      c(
        "Dilution et préparation",
        String.raw`Diluer : ajouter du solvant, $n$ du soluté ne change pas :\n\n$$C_1 V_1 = C_2 V_2$$\n\nPour préparer $V_2$ à la concentration $C_2$ depuis une mère $C_1$ : prélever $V_1 = \\frac{C_2V_2}{C_1}$, compléter à $V_2$ dans une fiole jaugée.\n\nExemple : $V_2 = 100\\\\,mL$, $C_2 = 0{,}05$, $C_1 = 0{,}5$ : $V_1 = 10\\\\,mL$.`,
        "Diluer ne change pas :",
        ["la concentration", "la quantité de soluté", "le volume", "la couleur"],
        1, "On ajoute du solvant : $n$ reste constant.",
        "التخفيف والتحضير",
        String.raw`التخفيف: إضافة مذيب، وكمية المذاب $n$ لا تتغير:\n\n$$C_1 V_1 = C_2 V_2$$\n\nلتحضير $V_2$ بتركيز $C_2$ من محلول أم $C_1$: أخذ $V_1 = \\frac{C_2V_2}{C_1}$ ثم إكمال إلى $V_2$ في دورق معيّر.\n\nمثال: $V_2 = 100\\\\,mL$ و$C_2 = 0{,}05$ و$C_1 = 0{,}5$: $V_1 = 10\\\\,mL$.`,
        "التخفيف لا يغير:",
        ["التركيز", "كمية المذاب", "الحجم", "اللون"],
        "نضيف مذيباً: $n$ يبقى ثابتاً.",
      ),
      c(
        "Conductimétrie et suivi de transformation",
        String.raw`La **conductivité** $\\sigma$ d'une solution dépend des concentrations des ions présents.\n\nOn suit une transformation en mesurant $\\sigma$ au cours du temps : quand les ions disparaissent (réaction totale), $\\sigma$ tend vers une valeur limite.\n\nLe **tableau d'avancement** relie les quantités au temps : réactifs en défaut limitent la réaction.`,
        "La conductivité d'une solution augmente quand :",
        ["les ions disparaissent", "la concentration en ions augmente", "on ajoute de l'eau distillée", "le volume double"],
        1, "Plus d'ions mobiles par volume = plus de courant = $\\sigma$ plus grande.",
        "القياس الموصلاتي ومتابعة تحول",
        String.raw`**ناقلية** $\\sigma$ محلول تعتمد على تراكيز الأيونات الحاضرة.\n\nونتابع تحولاً بقياس $\\sigma$ عبر الزمن: عندما تختفي الأيونات (تفاعل تام)، يقترب $\\sigma$ من قيمة حدية.\n\n**جدول التقدم** يربط الكميات بالزمن: المتفاعلات الناقصة تحدد التفاعل.`,
        "ناقلية محلول تزداد عندما:",
        ["تختفي الأيونات", "يزداد تركيز الأيونات", "نضيف ماء مقطراً", "يتضاعف الحجم"],
        "أيونات متحركة أكثر في الحجم = تيار أكبر = $\\sigma$ أعظم.",
      ),
    ],
    [
      xtra("Une solution électrolytique conduit le courant grâce à :", ["ses électrons libres", "ses ions mobiles", "ses molécules neutres", "sa couleur"], 1, "Les ions positifs et négatifs portent les charges."),
      xtra("Le tableau d'avancement sert à :", ["colorer la solution", "relier les quantités au temps", "mesurer la masse", "chauffer la solution"], 1, "Il donne les quantités de réactifs et produits à chaque instant."),
    ],
  ),
  L(
    "pc-cc-reactions", "pc", SCI,
    "Réactions acido-basiques et oxydo-réduction", "تفاعلات حمض-قاعدة وأكسدة-اختزال",
    "Couple acide-base, pH, oxydant, réducteur et dosage direct.",
    "الثنائية حمض-قاعدة، الأس الهيدروجيني، المؤكسد والمرجع وجرعة مباشرة.",
    "Chimie",
    String.raw`- **Acide** : donne un proton $H^+$.\n- **Base** : accepte un proton.\n- **pH** : $-\\log[H_3O^+]$.\n- **Oxydation** : perte d'électrons ; **réduction** : gain.`,
    String.raw`- **حمض**: يمنح بروتون $H^+$.\n- **قاعدة**: تقبل بروتوناً.\n- **pH**: $-\\log[H_3O^+]$.\n- **أكسدة**: فقد إلكترونات؛ **اختزال**: كسبها.`,
    [
      c(
        "Couples acide-base",
        String.raw`Un **acide** donne un proton $H^+$ ; une **base** en accepte un. Ils forment un couple :\n\n$$HA \\rightleftharpoons A^- + H^+$$\n\nExemple : $NH_4^+ / NH_3$, $H_2O / HO^-$.\n\nL'eau est amphotère : acide devant $NH_3$, base devant $HCl$.`,
        "L'acide d'un couple est l'espèce qui :",
        ["accepte un proton", "donne un proton", "donne des électrons", "est neutre"],
        1, "Acide = donneur de proton $H^+$.",
        "ثنائيات حمض-قاعدة",
        String.raw`**الحمض** يمنح بروتون $H^+$؛ و**القاعدة** تقبله. ويشكلان ثنائية:\n\n$$HA \\rightleftharpoons A^- + H^+$$\n\nمثال: $NH_4^+ / NH_3$ و$H_2O / HO^-$.\n\nالماء أمفوتيري: حمض أمام $NH_3$ وقاعدة أمام $HCl$.`,
        "حمض ثنائية هو النوع الذي:",
        ["يقبل بروتوناً", "يمنح بروتوناً", "يمنح إلكترونات", "محايد"],
        "الحمض = مانح بروتون $H^+$.",
      ),
      c(
        "pH et solutions",
        String.raw`Le **pH** mesure l'acidité :\n\n$$pH = -\\log[H_3O^+]$$\n\n- $pH < 7$ : acide ;\n- $pH = 7$ : neutre ;\n- $pH > 7$ : basique.\n\nUn pH de $3$ est $10$ fois plus acide qu'un pH de $4$ (échelle logarithmique).`,
        "Un pH de $2$ est combien de fois plus acide qu'un pH de $4$ ?",
        ["$2$", "$10$", "$100$", "$4$"],
        2, "Chaque unité de pH = facteur $10$ : $10^2 = 100$.",
        "الأس الهيدروجيني pH والمحاليل",
        String.raw`**الأس الهيدروجيني** يقيس الحمضية:\n\n$$pH = -\\log[H_3O^+]$$\n\n- $pH < 7$: حمضي؛\n- $pH = 7$: متعادل؛\n- $pH > 7$: قاعدي.\n\nقيمة $3$ أحمض $10$ مرات من قيمة $4$ (سلم لوغاريتمي).`,
        "قيمة $pH$ تساوي $2$ أحمض كم مرة من $4$؟",
        ["$2$", "$10$", "$100$", "$4$"],
        "كل وحدة $pH$ = عامل $10$: $10^2 = 100$.",
      ),
      c(
        "Oxydo-réduction et dosages directs",
        String.raw`Une **oxydation** perd des électrons ; une **réduction** en gagne. Le réducteur s'oxyde, l'oxydant se réduit — toujours ensemble.\n\nUn **dosage direct** (titrage) : on verse un réactif de concentration connue jusqu'à l'équivalence ($n_{acid} = n_{base}$ pour une réaction 1:1).\n\nL'équivalence se repère par un changement de couleur (indicateur) ou un saut de pH/conductivité.`,
        "Une oxydation correspond à :",
        ["un gain d'électrons", "une perte d'électrons", "un gain de protons", "aucune perte"],
        1, "Oxydation = perte d'électrons (le réducteur donne ses électrons).",
        "الأكسدة-الاختزال والجرعات المباشرة",
        String.raw`**الأكسدة** فقد إلكترونات؛ و**الاختزال** كسبها. المرجع يتأكسد والمؤكسد يُختزل — دائماً معاً.\n\n**الجرعة المباشرة** (معايرة): نضيف كاشفاً معلوم التركيز حتى التكافؤ ($n_{acid} = n_{base}$ لتفاعل 1:1).\n\nيُكشف التكافؤ بتغير اللون (مؤشر) أو قفزة في pH/الناقلية.`,
        "الأكسدة تقابل:",
        ["كسب إلكترونات", "فقد إلكترونات", "كسب بروتونات", "لا فقد"],
        "الأكسدة = فقد إلكترونات (المرجع يمنح إلكتروناته).",
      ),
    ],
    [
      xtra("Une base est une espèce qui :", ["donne un proton", "accepte un proton", "donne des électrons", "est toujours solide"], 1, "Base = accepteur de proton $H^+$."),
      xtra("À l'équivalence d'un titrage acide-base 1:1 :", ["les volumes sont égaux", "les quantités versées se compensent", "le pH vaut toujours 7", "rien ne réagit"], 1, "$n_{réactif versé} = n_{réactif à doser}$ à l'équivalence."),
    ],
  ),
  L(
    "pc-cc-organique", "pc", SCI,
    "Chimie organique : alcanes, alcènes, alcools", "الكيمياء العضوية: ألكانات، ألكينات وكحولات",
    "Formules brutes et développées, combustion, isomères et alcools.",
    "الصيغ المجملة والمطورة، الاحتراق، المتماكبات والكحولات.",
    "Chimie",
    String.raw`- **Alcane** : $C_nH_{2n+2}$, saturé.\n- **Alcène** : $C_nH_{2n}$, une double liaison.\n- **Alcool** : groupe $-OH$.\n- **Combustion** : $CO_2 + H_2O$.`,
    String.raw`- **ألكان**: $C_nH_{2n+2}$، مشبع.\n- **ألكين**: $C_nH_{2n}$، رابطة مزدوجة.\n- **كحول**: مجموعة $-OH$.\n- **الاحتراق**: $CO_2 + H_2O$.`,
    [
      c(
        "Alcanes et alcènes",
        String.raw`Les **alcanes** sont saturés (liaisons simples) :\n\n$$C_nH_{2n+2} \\quad (méthane\\ CH_4,\\ éthane\\ C_2H_6,\\ propane\\ C_3H_8...)$$\n\nLes **alcènes** ont une double liaison $C=C$ :\n\n$$C_nH_{2n} \\quad (éthène\\ C_2H_4,\\ propène\\ C_3H_6...)$$\n\nLa double liaison rend l'alcène réactif (addition).`,
        "La formule brute d'un alcane à $4$ carbones est :",
        ["$C_4H_8$", "$C_4H_{10}$", "$C_4H_6$", "$C_4H_4$"],
        1, "$C_nH_{2n+2}$ avec $n=4$ : $H = 10$.",
        "الألكانات والألكينات",
        String.raw`**الألكانات** مشبعة (روابط بسيطة):\n\n$$C_nH_{2n+2} \\quad (ميثان\\ CH_4، إيثان\\ C_2H_6، بروبان\\ C_3H_8...)$$\n\n**الألكينات** فيها رابطة مزدوجة $C=C$:\n\n$$C_nH_{2n} \\quad (إيثين\\ C_2H_4، بروبين\\ C_3H_6...)$$\n\nالرابطة المزدوجة تجعل الألكين نشطاً (إضافة).`,
        "الصيغة المجملة لألكان من $4$ ذرات كربون:",
        ["$C_4H_8$", "$C_4H_{10}$", "$C_4H_6$", "$C_4H_4$"],
        "$C_nH_{2n+2}$ مع $n=4$: $H = 10$.",
      ),
      c(
        "Combustion des hydrocarbures",
        String.raw`La combustion complète d'un hydrocarbure produit du dioxyde de carbone et de l'eau :\n\n$$C_nH_m + \\left(n + \\frac{m}{4}\\right)O_2 \\to n\\,CO_2 + \\frac{m}{2}\\,H_2O$$\n\nExemple : $CH_4 + 2O_2 \\to CO_2 + 2H_2O$.\n\nCombustion incomplète (peu d'$O_2$) : $CO$ toxique et suie.`,
        "La combustion complète de $CH_4$ produit :",
        ["$CO$ et $H_2$", "$CO_2$ et $H_2O$", "$C$ et $H_2O$", "$O_2$ et $H_2O$"],
        1, "Complète : $CO_2 + H_2O$ uniquement.",
        "احتراق الهيدروكربونات",
        String.raw`الاحتراق التام لهيدروكربون ينتج ثنائي أكسيد الكربون والماء:\n\n$$C_nH_m + \\left(n + \\frac{m}{4}\\right)O_2 \\to n\\,CO_2 + \\frac{m}{2}\\,H_2O$$\n\nمثال: $CH_4 + 2O_2 \\to CO_2 + 2H_2O$.\n\nالاحتراق الناقص (قليل من $O_2$): $CO$ سام وسُخام.`,
        "الاحتراق التام لـ$CH_4$ ينتج:",
        ["$CO$ و$H_2$", "$CO_2$ و$H_2O$", "$C$ و$H_2O$", "$O_2$ و$H_2O$"],
        "تام: $CO_2 + H_2O$ فقط.",
      ),
      c(
        "Alcools et isomères",
        String.raw`Un **alcool** porte le groupe $-OH$ : méthanol $CH_3OH$, éthanol $C_2H_5OH$.\n\nLes **isomères** ont la même formule brute mais des formules développées différentes (ex. butane et méthylpropane, $C_4H_{10}$) — leurs propriétés diffèrent.\n\nL'éthanol brûle : $C_2H_5OH + 3O_2 \\to 2CO_2 + 3H_2O$, et s'oxyde en acide éthanoïque.`,
        "Deux isomères ont :",
        ["même formule développée", "même formule brute, structures différentes", "masses différentes", "même nom toujours"],
        1, "Isomères : même formule brute, arrangement différent.",
        "الكحولات والمتماكبات",
        String.raw`**الكحول** يحمل مجموعة $-OH$: ميثانول $CH_3OH$ وإيثانول $C_2H_5OH$.\n\n**المتماكبات** لها نفس الصيغة المجملة لكن صيغ مطورة مختلفة (مثل بيوتان وميثيل بروبان، $C_4H_{10}$) — وخواصها مختلفة.\n\nالإيثانول يحترق: $C_2H_5OH + 3O_2 \\to 2CO_2 + 3H_2O$، ويتأكسد إلى حمض إيثانويك.`,
        "المتماكبان لهما:",
        ["نفس الصيغة المطورة", "نفس الصيغة المجملة وبنيتان مختلفتان", "كتلتان مختلفتان", "نفس الاسم دائماً"],
        "المتماكبات: نفس الصيغة المجملة وترتيب مختلف.",
      ),
    ],
    [
      xtra("Un alcène contient :", ["une triple liaison", "une double liaison C=C", "un groupe -OH", "que des liaisons simples"], 1, "Alcène = $C_nH_{2n}$, une double liaison."),
      xtra("L'éthanol a pour formule :", ["$CH_3OH$", "$C_2H_5OH$", "$CH_4$", "$C_2H_4$"], 1, "$C_2H_5OH$ : deux carbones et le groupe $-OH$."),
    ],
  ),

  // --------------------------------------------------------------------- SVT
  L(
    "svt-cc-geologie-externe", "svt", SCI,
    "Phénomènes géologiques externes : paléogéographie et stratigraphie", "الظواهر الجيولوجية الخارجية: الجغرافيا القديمة وعلم الطبقات",
    "Carte paléogéographique, principes stratigraphiques, reconstitution de l'histoire d'une région sédimentaire.",
    "البطاقة الجغرافية القديمة، مبادئ علم الطبقات، إعادة بناء تاريخ منطقة رسوبية.",
    "Géologie",
    String.raw`- **Sédimentation** : dépôt de sédiments en couches.\n- **Stratigraphie** : superposition, continuité.\n- **Carte paléogéographique** : milieux anciens.\n- **Histoire géologique** : reconstitution par les roches.`,
    String.raw`- **الترسيب**: ترسب الرواسب في طبقات.\n- **علم الطبقات**: التراكب، الاستمرارية.\n- **البطاقة الجغرافية القديمة**: أوساط قديمة.\n- **التاريخ الجيولوجي**: إعادة بناء بالصخور.`,
    [
      c(
        "La sédimentation et les milieux sédimentaires",
        String.raw`Les **phénomènes géologiques externes** (érosion, transport, sédimentation) façonnent la surface.\n\nLes sédiments se déposent en **couches** (strates) dans des milieux : marin, lacustre, fluviatile, désertique...\n\nChaque milieu laisse des roches caractéristiques : calcaire marin, grès fluviatile, évaporites...`,
        "Les phénomènes géologiques externes regroupent :",
        ["volcanisme et séismes", "érosion, transport et sédimentation", "métamorphisme", "formation du magma"],
        1, "Externes = surface : érosion, transport, dépôt.",
        "الترسيب والأوساط الرسوبية",
        String.raw`**الظواهر الجيولوجية الخارجية** (تعرية، نقل، ترسيب) تشكل السطح.\n\nتترسب الرواسب في **طبقات** داخل أوساط: بحري، بحيري، نهري، صحراوي...\n\nكل وسط يترك صخوراً مميزة: حجر كلسي بحري، حجر رملي نهري، تبخرات...`,
        "الظواهر الجيولوجية الخارجية تشمل:",
        ["البراكين والزلازل", "التعرية والنقل والترسيب", "التحول", "تكون الصهارة"],
        "الخارجية = السطح: تعرية ونقل وترسيب.",
      ),
      c(
        "Principes stratigraphiques",
        String.raw`Pour dater et ordonner les couches :\n\n- **Superposition** : dans une série non déformée, le plus ancien est en dessous.\n- **Continuité latérale** : une même couche se retrouve à même niveau sur une distance.\n- **Identité paléontologique** : des couches avec les mêmes fossiles ont le même âge.\n\nL'**échelle stratigraphique** range les temps géologiques.`,
        "Dans une série sédimentaire non déformée, la couche la plus ancienne est :",
        ["en haut", "en bas", "au milieu", "indéterminable"],
        1, "Principe de superposition : le plus vieux en bas.",
        "مبادئ علم الطبقات",
        String.raw`لتأريخ الطبقات وترتيبها:\n\n- **التراكب**: في سلسلة غير مشوهة، الأقدم في الأسفل.\n- **الاستمرارية الجانبية**: توجد نفس الطبقة على نفس المستوى عبر مسافة.\n- **التطابق الأحفوري**: طبقات بنفس الأحافير لها نفس العمر.\n\n**السلم الطبقي** يرتب الأزمنة الجيولوجية.`,
        "في سلسلة رسوبية غير مشوهة، أقدم طبقة تكون:",
        ["في الأعلى", "في الأسفل", "في الوسط", "غير قابلة للتحديد"],
        "مبدأ التراكب: الأقدم في الأسفل.",
      ),
      c(
        "Carte paléogéographique et histoire géologique",
        String.raw`La **carte paléogéographique** représente la répartition des milieux (mer, terre, lac...) à une époque passée, déduite des roches et fossiles.\n\nReconstituer l'**histoire géologique** d'une région sédimentaire : identifier les couches, leurs milieux, les lacunes (discordances) et les déformations — puis raconter la succession des événements dans l'ordre chronologique.`,
        "Une carte paléogéographique montre :",
        ["les routes actuelles", "les milieux de dépôt anciens", "les villes", "les frontières actuelles"],
        1, "Elle reconstruit la géographie passée à partir des sédiments.",
        "البطاقة الجغرافية القديمة والتاريخ الجيولوجي",
        String.raw`**البطاقة الجغرافية القديمة** تمثل توزيع الأوساط (بحر، يابسة، بحيرة...) في زمن غابر، مستنتجة من الصخور والأحافير.\n\nإعادة بناء **التاريخ الجيولوجي** لمنطقة رسوبية: تحديد الطبقات وأوساطها والثغرات (عدم التوافق) والتشوهات — ثم سرد تتابع الأحداث زمنياً.`,
        "البطاقة الجغرافية القديمة تبين:",
        ["الطرق الحالية", "أوساط الترسيب القديمة", "المدن", "الحدود الحالية"],
        "تعيد بناء جغرافية الماضي من الرواسب.",
      ),
    ],
    [
      xtra("Une discordance marque :", ["une couche continue", "une interruption dans le dépôt", "un fossile", "un volcans"], 1, "Discordance = lacune entre deux séries de couches."),
      xtra("L'échelle stratigraphique sert à :", ["mesurer les distances", "ordonner les temps géologiques", "prévoir les séismes", "cartographier les villes"], 1, "Elle classe les divisions du temps géologique."),
    ],
  ),
  L(
    "svt-cc-matiere-organique", "svt", SCI,
    "Production de la matière organique et flux d'énergie", "إنتاج المادة العضوية وتدفق الطاقة",
    "Échanges plante-sol, absorption de l'eau, photosynthèse et bilan énergétique.",
    "تبادلات النبات والتربة، امتصاص الماء، التركيب الضوئي والحصيلة الطاقية.",
    "Écologie",
    String.raw`- **Absorption** : poils absorbants, $H_2O$ + sels minéraux.\n- **Photosynthèse** : $6CO_2+6H_2O \\to C_6H_{12}O_6+6O_2$.\n- **Flux d'énergie** : lumière → chimique → chaleur.`,
    String.raw`- **الامتصاص**: شعيرات ماصة، $H_2O$ + أملاح معدنية.\n- **التركيب الضوئي**: $6CO_2+6H_2O \\to C_6H_{12}O_6+6O_2$.\n- **تدفق الطاقة**: ضوء ← كيميائية ← حرارة.`,
    [
      c(
        "Les échanges entre les plantes et le sol",
        String.raw`La plante verte échange avec son milieu :\n\n- elle absorbe l'**eau** et les **sels minéraux** par les racines (poils absorbants) ;\n- elle capte le $CO_2$ de l'air par les stomates des feuilles ;\n- elle rejette l'$O_2$ produit par la photosynthèse.\n\nLe sol fournit eau et ions (nitrates, phosphates, potassium).`,
        "La plante absorbe l'eau et les sels minéraux par :",
        ["les feuilles", "les fleurs", "les poils absorbants des racines", "le tronc"],
        2, "Les poils absorbants racinaires captent eau et ions du sol.",
        "التبادلات بين النبات والتربة",
        String.raw`النبات الأخضر يتبادل مع وسطه:\n\n- يمتص **الماء** و**الأملاح المعدنية** بالجذور (الشعيرات الماصة)؛\n- يلتقط $CO_2$ من الهواء عبر ثغور الأوراق؛\n- يطرح $O_2$ الناتج عن التركيب الضوئي.\n\nالتربة تمد بالماء والأيونات (نترات، فوسفات، بوتاسيوم).`,
        "النبات يمتص الماء والأملاح المعدنية عبر:",
        ["الأوراق", "الأزهار", "الشعيرات الماصة للجذور", "الجذع"],
        "الشعيرات الماصة الجذرية تلتقط الماء والأيونات من التربة.",
      ),
      c(
        "Absorption de l'eau et des sels minéraux",
        String.raw`Mécanisme : l'eau entre par **osmose** des poils absorbants vers les vaisseaux du xylème, grâce au gradient de concentration créé par l'absorption des ions.\n\nLa sève brute monte ensuite par le xylème jusqu'aux feuilles, tirée par la transpiration (évaporation stomatique).\n\nLes ions entrent par transport actif et passif sélectif.`,
        "La montée de la sève brute est tirée par :",
        ["la photosynthèse", "la transpiration foliaire", "la gravité seule", "le vent"],
        1, "L'évaporation au niveau des stomates aspire la colonne d'eau.",
        "امتصاص الماء والأملاح المعدنية",
        String.raw`الآلية: يدخل الماء بـ**التناضح** من الشعيرات الماصة نحو أوعية الخشب، بفضل تدرج التراكيز الناشئ من امتصاص الأيونات.\n\nثم يصعد النسغ الخام عبر الخشب إلى الأوراق، مسحوباً بالنتح (تبخر ثغري).\n\nوتدخل الأيونات بنقل نشط وسلبي انتقائي.`,
        "صعود النسغ الخام يُسحب بـ:",
        ["التركيب الضوئي", "نتح الأوراق", "الجاذبية وحدها", "الريح"],
        "التبخر عند الثغور يمتص عمود الماء.",
      ),
      c(
        "Photosynthèse et flux d'énergie",
        String.raw`La **photosynthèse** transforme l'énergie lumineuse en énergie chimique :\n\n$$6CO_2 + 6H_2O \\xrightarrow{lumière} C_6H_{12}O_6 + 6O_2$$\n\nL'énergie lumineuse est captée par la chlorophylle ; une partie est stockée dans le glucose, le reste est dissipé en chaleur.\n\nLe flux d'énergie dans la chaîne alimentaire diminue à chaque niveau (10 % environ transféré).`,
        "Le produit énergétique de la photosynthèse est :",
        ["l'$O_2$", "le glucose", "le $CO_2$", "la chaleur seule"],
        1, "Le glucose stocke l'énergie chimique issues de la lumière.",
        "التركيب الضوئي وتدفق الطاقة",
        String.raw`**التركيب الضوئي** يحول الطاقة الضوئية إلى طاقة كيميائية:\n\n$$6CO_2 + 6H_2O \\xrightarrow{ضوء} C_6H_{12}O_6 + 6O_2$$\n\nالطاقة الضوئية تُلتقط بالكلوروفيل؛ جزء يُخزن في الغلوكوز والباقي يتبدد حرارة.\n\nتدفق الطاقة في السلسلة الغذائية ينقص عند كل مستوى (حوالي 10% فقط منتقل).`,
        "الناتج الطاقي للتركيب الضوئي هو:",
        ["$O_2$", "الغلوكوز", "$CO_2$", "الحرارة وحدها"],
        "الغلوكوز يخزن الطاقة الكيميائية الناتجة عن الضوء.",
      ),
    ],
    [
      xtra("Les stomates servent à :", ["absorber les sels", "échanger les gaz (CO2/O2)", "fixer la plante", "produire des graines"], 1, "Les stomates sont les pores des échanges gazeux foliaires."),
      xtra("Dans une chaîne alimentaire, l'énergie transférée d'un niveau au suivant est d'environ :", ["100 %", "10 %", "50 %", "0 %"], 1, "Environ 10 % de l'énergie passe au niveau supérieur."),
    ],
  ),
  L(
    "svt-cc-hormonale", "svt", SCI,
    "Communication hormonale : régulation de la glycémie",
    "التواصل الهرموني : تنظيم نسبة السكر في الدم",
    "Glycémie, îlots de Langerhans, insuline, glucagon, foie, muscles et rétrocontrôle.",
    "نسبة السكر في الدم، جزر لانجرهانز، الأنسولين، الغلوكاغون، الكبد، العضلات والتغذية الراجعة.",
    "Physiologie",
    String.raw`- **Glycémie** : environ 1 g/L, maintenue constante.
- **Pancréas endocrine** : îlots de Langerhans (cellules $\alpha$ et $\beta$).
- **Insuline** : hypoglycémiante, favorise le stockage du glucose.
- **Glucagon** : hyperglycémiant, libère le glucose hépatique.
- **Régulation** : rétrocontrôle négatif.`,
    String.raw`- **نسبة السكر في الدم**: حوالي 1 غ/ل وتبقى ثابتة.
- **البنكرياس الصماء**: جزر لانجرهانز (خلايا ألفا وبيتا).
- **الأنسولين**: مخفض للسكر ويحفز تخزينه.
- **الغلوكاغون**: رافع للسكر ويحرر الغلوكوز الكبدي.
- **التنظيم**: تغذية راجعة سالبة.`,
    [
      c(
        "La glycémie et le pancréas endocrine",
        String.raw`La **glycémie** est la concentration de glucose dans le sang, maintenue autour de $1\ \mathrm{g/L}$ chez une personne saine. Le **pancréas** est une glande mixte : sa partie endocrine, les **îlots de Langerhans**, contient des cellules $\beta$ qui sécrètent l'**insuline** et des cellules $\alpha$ qui sécrètent le **glucagon**. Ces deux hormones sont déversées dans le sang et agissent sur des organes cibles comme le foie et les muscles.`,
        "Les cellules qui sécrètent l'insuline sont :",
        ["les cellules $\\alpha$ des îlots de Langerhans", "les cellules $\\beta$ des îlots de Langerhans", "les cellules du foie", "les globules rouges"],
        1,
        "L'insuline est produite par les cellules $\\beta$ du pancréas endocrine.",
        "نسبة السكر في الدم والبنكرياس الصماء",
        String.raw`**نسبة السكر في الدم** هي تركيز الغلوكوز في الدم وتبقى حوالي $1\ \mathrm{g/L}$ عند الشخص السليم. **البنكرياس** غدة مختلطة: جزؤه الصماء، أي **جزر لانجرهانز**، يحتوي على خلايا $\beta$ المفرزة للأنسولين وخلايا $\alpha$ المفرزة للغلوكاغون. يدخل الهرمونان إلى الدم ويؤثران على أعضاء مستهدفة مثل الكبد والعضلات.`,
        "الخلايا التي تفرز الأنسولين هي:",
        ["خلايا ألفا في جزر لانجرهانز", "خلايا بيتا في جزر لانجرهانز", "خلايا الكبد", "الكريات الحمراء"],
        "الأنسولين يفرزه البنكرياس الصماء عن طريق خلايا بيتا."
      ),
      c(
        "Effets de l'insuline et du glucagon",
        String.raw`L'**insuline** abaisse la glycémie : elle favorise l'entrée du glucose dans les cellules (muscles, tissu adipeux) et son stockage dans le foie sous forme de **glycogène** (glycogenèse). Le **glucagon** élève la glycémie : il déclenche dans le foie la **glycogénolyse**, c'est-à-dire la transformation du glycogène en glucose libéré dans le sang. Insuline et glucagon sont donc **antagonistes**.`,
        "Le glucagon agit sur le foie en provoquant :",
        ["la synthèse du glycogène", "la glycogénolyse (libération du glucose)", "la destruction de l'insuline", "la production d'urine"],
        1,
        "Le glucagon libère le glucose à partir du glycogène hépatique.",
        "مفعول الأنسولين والغلوكاغون",
        String.raw`**الأنسولين** يخفض نسبة السكر في الدم: يحفز دخول الغلوكوز إلى الخلايا (العضلات والنسيج الشحمي) وتخزينه في الكبد على شكل **غليكوجين** (تكوين الغليكوجين). **الغلوكاغون** يرفع نسبة السكر: يحفز في الكبد **تحلل الغليكوجين** إلى غلوكوز يتحرر في الدم. إذن الهرمونان **متضادان** في المفعول.`,
        "يعمل الغلوكاغون على الكبد محدثاً:",
        ["تركيب الغليكوجين", "تحلل الغليكوجين وتحرير الغلوكوز", "تدمير الأنسولين", "إنتاج البول"],
        "الغلوكاغون يحرر الغلوكوز من الغليكوجين الكبدي."
      ),
      c(
        "Rétrocontrôle et régulation de la glycémie",
        String.raw`La glycémie est régulée par un **rétrocontrôle négatif** : quand elle augmente (après un repas), le pancréas sécrète plus d'insuline et la glycémie baisse ; quand elle diminue (à jeun), le pancréas sécrète plus de glucagon et la glycémie remonte. Cette boucle ramène toujours la glycémie vers sa valeur de consigne. Une dérégulation peut provoquer le **diabète** : glycémie à jeun trop élevée et présence de glucose dans les urines.`,
        "Le mécanisme qui ramène la glycémie à sa valeur normale s'appelle :",
        ["rétrocontrôle positif", "rétrocontrôle négatif", "digestion", "excrétion"],
        1,
        "La réponse hormonale s'oppose à la variation : rétrocontrôle négatif.",
        "التغذية الراجعة وتنظيم نسبة السكر",
        String.raw`تُنظم نسبة السكر في الدم بـ**تغذية راجعة سالبة**: عند ارتفاعها (بعد وجبة) يفرز البنكرياس أنسولين أكثر فتنخفض، وعند انخفاضها (في الصيام) يفرز غلوكاغون أكثر فترتفع. تعيد هذه الحلقة القيمة دائماً إلى قيمتها المرجعية. واختلال التنظيم قد يسبب **داء السكري**: ارتفاع السكر عند الصيام وظهوره في البول.`,
        "الآلية التي تعيد نسبة السكر إلى قيمتها العادية تسمى:",
        ["تغذية راجعة موجبة", "تغذية راجعة سالبة", "الهضم", "الإطراح"],
        "الاستجابة الهرمونية تعاكس التغير: تغذية راجعة سالبة."
      ),
    ],
    [
      xtra("L'hormone hypoglycémiante du pancréas est :", ["le glucagon", "l'insuline", "l'adrénaline", "la thyroxine"], 1, "L'insuline fait baisser la glycémie."),
      xtra("À jeun, la glycémie normale est d'environ :", ["0,9 g/L", "3 g/L", "0,1 g/L", "10 g/L"], 0, "La valeur de consigne est proche de 0,9-1,0 g/L."),
    ],
    [
      xtra("الهرمون المخفض لنسبة السكر في الدم هو:", ["الغلوكاغون", "الأنسولين", "الأدرينالين", "الثيروكسين"], 1, "الأنسولين يخفض نسبة السكر."),
      xtra("في الصيام تكون نسبة السكر العادية حوالي:", ["0,9 غ/ل", "3 غ/ل", "0,1 غ/ل", "10 غ/ل"], 0, "القيمة المرجعية قريبة من 0,9-1,0 غ/ل."),
    ],
  ),
  L(
    "svt-cc-nerveuse", "svt", SCI,
    "Communication nerveuse : neurone, potentiel d'action et synapse",
    "التواصل العصبي : العصبون، كمون العمل والمشبك",
    "Excitabilité, conductibilité, potentiel de repos et d'action, propagation et transmission synaptique.",
    "الاستثارة، التوصيل، كمون الراحة وكمون العمل، الانتشار والانتقال المشبكي.",
    "Physiologie",
    String.raw`- **Neurone** : corps cellulaire, dendrites, axone.
- **Potentiel de repos** : environ $-70\ \mathrm{mV}$.
- **Potentiel d'action** : dépolarisation puis repolarisation, loi du tout ou rien.
- **Synapse** : neurotransmetteurs dans la fente synaptique.
- **Intégration neuro-hormonale** : système nerveux rapide, système hormonal lent et durable.`,
    String.raw`- **العصبون**: جسم خلوي، تشعبات، محور.
- **كمون الراحة**: حوالي $-70\ \mathrm{mV}$.
- **كمون العمل**: زوال الاستقطاب ثم إعادة الاستقطاب، وقانون الكل أو لا شيء.
- **المشبك**: ناقلات عصبية في الشق المشبكي.
- **التنسيق العصبي الهرموني**: الجهاز العصبي سريع والهرموني بطيء ودائم.`,
    [
      c(
        "Le neurone et le potentiel d'action",
        String.raw`Le **neurone** est l'unité fonctionnelle du système nerveux : il reçoit, intègre et transmet le message nerveux. Il possède des **dendrites**, un **corps cellulaire** et un **axone**. La membrane est **excitable** : au repos, elle présente un **potentiel de repos** d'environ $-70\ \mathrm{mV}$. Une stimulation suffisante déclenche un **potentiel d'action** : dépolarisation rapide (entrée de $Na^+$), puis repolarisation (sortie de $K^+$).`,
        "Le potentiel de repos d'un neurone est d'environ :",
        ["$+40\\ \\mathrm{mV}$", "$-70\\ \\mathrm{mV}$", "$0\\ \\mathrm{mV}$", "$-200\\ \\mathrm{mV}$"],
        1,
        "La membrane au repos est polarisée à environ $-70\\ \\mathrm{mV}$.",
        "العصبون وكمون العمل",
        String.raw`**العصبون** هو الوحدة الوظيفية للجهاز العصبي: يستقبل الرسالة العصبية ويعالجها وينقلها. يتكون من **التشعبات** و**الجسم الخلوي** و**المحور**. الغشاء **قابل للاستثارة**: في الراحة يظهر **كمون الراحة** حوالي $-70\ \mathrm{mV}$، والتنبيه الكافي يولد **كمون عمل**: زوال استقطاب سريع (دخول $Na^+$) ثم إعادة استقطاب (خروج $K^+$).`,
        "كمون الراحة عند العصبون يقارب:",
        ["$+40\\ \\mathrm{mV}$", "$-70\\ \\mathrm{mV}$", "$0\\ \\mathrm{mV}$", "$-200\\ \\mathrm{mV}$"],
        "الغشاء في الراحة مستقطب بحوالي $-70\\ \\mathrm{mV}$."
      ),
      c(
        "Propagation du potentiel d'action",
        String.raw`Le potentiel d'action se **propage** le long de l'axone sans perte d'amplitude : la membrane se dépolarise de proche en proche. Dans les fibres myélinisées, la conduction est **saltatoire** (de nœud de Ranvier en nœud de Ranvier) et plus rapide. Le potentiel d'action obéit à la **loi du tout ou rien** : soit la stimulation est suffisante et le potentiel d'action est complet, soit elle est insuffisante et aucune réponse n'apparaît. L'intensité du stimulus est codée par la **fréquence** des potentiels d'action.`,
        "La loi du tout ou rien signifie que :",
        ["le potentiel d'action varie toujours en amplitude", "un stimulus suffisant déclenche un potentiel d'action complet", "aucun stimulus ne produit de réponse", "la vitesse est toujours nulle"],
        1,
        "Le potentiel d'action est soit complet, soit absent : tout ou rien.",
        "انتشار كمون العمل",
        String.raw`ينتشر **كمون العمل** على طول المحور دون فقدان شدته: يزول استقطاب الغشاء تدريجياً من نقطة إلى أخرى. وفي الألياف ذات الغمد المياليني يكون التوصيل **قافزاً** (من عقدة رانفييه إلى التالية) وأسرع. ويخضع كمون العمل لـ**قانون الكل أو لا شيء**: إما أن يكون التنبيه كافياً فيكون كمون العمل كاملاً، وإما أن يكون غير كافٍ فلا تظهر استجابة. وتُرمّز شدة التنبيه بـ**تواتر** كمونات العمل.`,
        "معنى قانون الكل أو لا شيء أن:",
        ["كمون العمل يتغير دائماً في الشدة", "التنبيه الكافي يولد كمون عمل كاملاً", "أي تنبيه لا يولد استجابة", "السرعة معدومة دائماً"],
        "كمون العمل إما كامل أو غائب: الكل أو لا شيء."
      ),
      c(
        "La synapse et la transmission du message nerveux",
        String.raw`La **synapse** est la zone de contact entre deux neurones ou entre un neurone et une cellule effectrice. Quand le potentiel d'action arrive au bouton synaptique, il déclenche l'entrée de $Ca^{2+}$ et la libération de **neurotransmetteurs** (par exemple l'acétylcholine) dans la **fente synaptique**. Ils se fixent sur les récepteurs postsynaptiques et provoquent une réponse excitatrice ou inhibitrice. La transmission est **unidirectionnelle** et présente un **délai synaptique**. Le système nerveux (rapide, bref) est intégré au système hormonal (lent, durable) : c'est le **traitement neuro-hormonal** ou **la coordination neuro-endocrine**.`,
        "Au niveau d'une synapse chimique, le message est transmis par :",
        ["un courant électrique direct", "des neurotransmetteurs", "le sang", "des hormones digestives"],
        1,
        "Les neurotransmetteurs traversent la fente synaptique et excitent ou inhibent le neurone suivant.",
        "المشبك وانتقال الرسالة العصبية",
        String.raw`**المشبك** منطقة اتصال بين عصبونين أو بين عصبون وخلية منفذة. عند وصول كمون العمل إلى النهاية قبل المشبكية يدخل $Ca^{2+}$ وتتحرر **الناقلات العصبية** (مثل الأستيل كولين) في **الشق المشبكي**، فتثبت على المستقبلات بعد المشبكية وتحدث استجابة مثيرة أو مثبطة. الانتقال **أحادي الاتجاه** وله **تأخر مشبكي**. والجهاز العصبي (سريع وقصير) يتكامل مع الجهاز الهرموني (بطيء ودائم) في **التنسيق العصبي الهرموني**.`,
        "عند المشبك الكيميائي تنتقل الرسالة بواسطة:",
        ["تيار كهربائي مباشر", "ناقلات عصبية", "الدم", "هرمونات هضمية"],
        "الناقلات العصبية تعبر الشق المشبكي وتثير أو تثبط العصبون الموالي."
      ),
    ],
    [
      xtra("La transmission synaptique est unidirectionnelle parce que :", ["les récepteurs sont sur la membrane postsynaptique", "la fente est vide", "le neurone n'a pas d'axone", "le potentiel d'action est nul"], 0, "Les neurotransmetteurs sont libérés côté présynaptique et agissent sur les récepteurs postsynaptiques."),
      xtra("La conduction saltatoire a lieu dans :", ["les fibres myélinisées", "les fibres sans myéline", "le sang", "les muscles lisses"], 0, "La gaine de myéline permet le saut de nœud en nœud."),
    ],
    [
      xtra("انتقال الرسالة عبر المشبك أحادي الاتجاه لأن:", ["المستقبلات توجد على الغشاء بعد المشبكي", "الشق فارغ", "العصبون دون محور", "كمون العمل معدوم"], 0, "الناقلات تتحرر من الجهة قبل المشبكية وتؤثر على مستقبلات الجهة بعد المشبكية."),
      xtra("التوصيل القافز يحدث في:", ["الألياف ذات الغمد المياليني", "الألياف بدون ميالين", "الدم", "العضلات الملساء"], 0, "الغمد المياليني يسمح بالقفز من عقدة إلى أخرى."),
    ],
  ),
];
