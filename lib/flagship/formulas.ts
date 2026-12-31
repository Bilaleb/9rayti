import type { Localized } from "../types";

export type FormulaSubject = "Math" | "PC" | "SVT";
export type FormulaTrack = "1bac" | "2bac" | "libre";

export type FormulaUnit = { unit: string; factor: number };

export type FormulaVariable = {
  symbol: string;
  label: Localized;
  defaultUnit: string;
  altUnits?: FormulaUnit[];
};

export type FormulaExample = {
  source: string;
  statement: Localized;
  givenValues: Record<string, number>;
  solution: Localized;
};

export type FormulaEntry = {
  id: string;
  subject: FormulaSubject;
  lessonId: string;
  track: FormulaTrack[];
  name: Localized;
  latex: string;
  expression: string;
  variables: FormulaVariable[];
  compute: (values: Record<string, number>) => number;
  resultLabel: { symbol: string; unit: string; fr: string; ar: string };
  examExample: FormulaExample;
};

export const FORMULA_BOOKMARKS_KEY = "9rayti_formula_bookmarks_v1";

const NONE = "—";

export const FORMULAS: FormulaEntry[] = [
  {
    id: "pc-speed",
    subject: "PC",
    lessonId: "pc-2bac-mecanique",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Vitesse moyenne", ar: "السرعة المتوسطة" },
    latex: "v = \\frac{d}{t}",
    expression: "v = d / t",
    variables: [
      { symbol: "d", label: { fr: "Distance parcourue", ar: "المسافة المقطوعة" }, defaultUnit: "m", altUnits: [{ unit: "km", factor: 1000 }, { unit: "cm", factor: 0.01 }] },
      { symbol: "t", label: { fr: "Durée", ar: "المدة" }, defaultUnit: "s", altUnits: [{ unit: "min", factor: 60 }, { unit: "h", factor: 3600 }] },
    ],
    compute: (v) => v.d / v.t,
    resultLabel: { symbol: "v", unit: "m/s", fr: "Vitesse", ar: "السرعة" },
    examExample: {
      source: "National 2024 • PC",
      statement: { fr: "Un coureur parcourt $300\\,m$ en $20\\,s$. Calcule sa vitesse moyenne.", ar: "يقطع عدّاء $300\\,m$ في $20\\,s$. احسب سرعته المتوسطة." },
      givenValues: { d: 300, t: 20 },
      solution: { fr: "$v=\\frac{300}{20}=15\\,m/s$.", ar: "$v=\\frac{300}{20}=15\\,m/s$." },
    },
  },
  {
    id: "pc-ohm",
    subject: "PC",
    lessonId: "pc-dipole-rc",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Loi d'Ohm", ar: "قانون أوم" },
    latex: "U = R \\cdot I",
    expression: "U = R × I",
    variables: [
      { symbol: "R", label: { fr: "Résistance", ar: "المقاومة" }, defaultUnit: "Ω", altUnits: [{ unit: "kΩ", factor: 1000 }] },
      { symbol: "I", label: { fr: "Intensité du courant", ar: "شدة التيار" }, defaultUnit: "A", altUnits: [{ unit: "mA", factor: 0.001 }] },
    ],
    compute: (v) => v.R * v.I,
    resultLabel: { symbol: "U", unit: "V", fr: "Tension", ar: "التوتر" },
    examExample: {
      source: "National 2023 • PC",
      statement: { fr: "Un conducteur ohmique de $R=220\\,\\Omega$ est traversé par $I=0{,}05\\,A$. Calcule $U$.", ar: "مقاومة قيمتها $R=220\\,\\Omega$ يمر بها تيار $I=0{,}05\\,A$. احسب $U$." },
      givenValues: { R: 220, I: 0.05 },
      solution: { fr: "$U=220\\times0{,}05=11\\,V$.", ar: "$U=220\\times0{,}05=11\\,V$." },
    },
  },
  {
    id: "pc-power",
    subject: "PC",
    lessonId: "pc-dipole-rc",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Puissance électrique", ar: "القدرة الكهربائية" },
    latex: "P = U \\cdot I",
    expression: "P = U × I",
    variables: [
      { symbol: "U", label: { fr: "Tension", ar: "التوتر" }, defaultUnit: "V" },
      { symbol: "I", label: { fr: "Intensité", ar: "الشدة" }, defaultUnit: "A", altUnits: [{ unit: "mA", factor: 0.001 }] },
    ],
    compute: (v) => v.U * v.I,
    resultLabel: { symbol: "P", unit: "W", fr: "Puissance", ar: "القدرة" },
    examExample: {
      source: "National 2022 • PC",
      statement: { fr: "Une lampe fonctionne sous $U=12\\,V$ avec $I=0{,}5\\,A$. Calcule sa puissance.", ar: "مصباح يعمل تحت $U=12\\,V$ بتيار $I=0{,}5\\,A$. احسب قدرته." },
      givenValues: { U: 12, I: 0.5 },
      solution: { fr: "$P=12\\times0{,}5=6\\,W$.", ar: "$P=12\\times0{,}5=6\\,W$." },
    },
  },
  {
    id: "pc-kinetic",
    subject: "PC",
    lessonId: "pc-2bac-mecanique",
    track: ["2bac", "libre"],
    name: { fr: "Énergie cinétique", ar: "الطاقة الحركية" },
    latex: "E_c = \\frac{1}{2} m v^2",
    expression: "E_c = 1/2 × m × v²",
    variables: [
      { symbol: "m", label: { fr: "Masse", ar: "الكتلة" }, defaultUnit: "kg", altUnits: [{ unit: "g", factor: 0.001 }] },
      { symbol: "v", label: { fr: "Vitesse", ar: "السرعة" }, defaultUnit: "m/s", altUnits: [{ unit: "km/h", factor: 1 / 3.6 }] },
    ],
    compute: (v) => 0.5 * v.m * v.v * v.v,
    resultLabel: { symbol: "E_c", unit: "J", fr: "Énergie cinétique", ar: "الطاقة الحركية" },
    examExample: {
      source: "National 2024 • PC",
      statement: { fr: "Une voiture de $1000\\,kg$ roule à $72\\,km/h$. Calcule son énergie cinétique.", ar: "سيارة كتلتها $1000\\,kg$ تسير بسرعة $72\\,km/h$. احسب طاقتها الحركية." },
      givenValues: { m: 1000, v: 20 },
      solution: { fr: "$v=72\\,km/h=20\\,m/s$, donc $E_c=\\frac12\\times1000\\times20^2=2{,}0\\times10^5\\,J$.", ar: "$v=72\\,km/h=20\\,m/s$، إذن $E_c=\\frac12\\times1000\\times20^2=2{,}0\\times10^5\\,J$." },
    },
  },
  {
    id: "pc-potential",
    subject: "PC",
    lessonId: "pc-2bac-mecanique",
    track: ["2bac", "libre"],
    name: { fr: "Énergie potentielle de pesanteur", ar: "الطاقة الكامنة الثقالية" },
    latex: "E_p = m g h",
    expression: "E_p = m × g × h",
    variables: [
      { symbol: "m", label: { fr: "Masse", ar: "الكتلة" }, defaultUnit: "kg", altUnits: [{ unit: "g", factor: 0.001 }] },
      { symbol: "g", label: { fr: "Intensité de pesanteur", ar: "شدة الثقالة" }, defaultUnit: "m/s²" },
      { symbol: "h", label: { fr: "Hauteur", ar: "الارتفاع" }, defaultUnit: "m", altUnits: [{ unit: "cm", factor: 0.01 }] },
    ],
    compute: (v) => v.m * v.g * v.h,
    resultLabel: { symbol: "E_p", unit: "J", fr: "Énergie potentielle", ar: "الطاقة الكامنة" },
    examExample: {
      source: "Régional 2023 • PC",
      statement: { fr: "Une pierre de $2\\,kg$ est à $5\\,m$ du sol ($g=10\\,m/s^2$). Calcule $E_p$.", ar: "حجر كتلته $2\\,kg$ على ارتفاع $5\\,m$ عن الأرض ($g=10\\,m/s^2$). احسب $E_p$." },
      givenValues: { m: 2, g: 10, h: 5 },
      solution: { fr: "$E_p=2\\times10\\times5=100\\,J$.", ar: "$E_p=2\\times10\\times5=100\\,J$." },
    },
  },
  {
    id: "pc-ph",
    subject: "PC",
    lessonId: "pc-equilibre-chimique-et-reactions-acido-basiques",
    track: ["2bac", "libre"],
    name: { fr: "pH d'un acide fort", ar: "pH حمض قوي" },
    latex: "pH = -\\log[H_3O^+]",
    expression: "pH = -log([H₃O⁺])",
    variables: [
      { symbol: "[H3O+]", label: { fr: "Concentration en ions H₃O⁺", ar: "تركيز أيونات H₃O⁺" }, defaultUnit: "mol/L", altUnits: [{ unit: "mmol/L", factor: 0.001 }] },
    ],
    compute: (v) => -Math.log10(v["[H3O+]"]),
    resultLabel: { symbol: "pH", unit: "", fr: "pH", ar: "pH" },
    examExample: {
      source: "National 2025 • PC",
      statement: { fr: "Une solution d'acide fort a $[H_3O^+]=1{,}0\\times10^{-3}\\,mol/L$. Calcule son pH.", ar: "محلول حمض قوي فيه $[H_3O^+]=1{,}0\\times10^{-3}\\,mol/L$. احسب pH." },
      givenValues: { "[H3O+]": 0.001 },
      solution: { fr: "$pH=-\\log(10^{-3})=3$.", ar: "$pH=-\\log(10^{-3})=3$." },
    },
  },
  {
    id: "pc-mole",
    subject: "PC",
    lessonId: "pc-mole",
    track: ["1bac", "2bac", "libre"],
    name: { fr: "Quantité de matière", ar: "كمية المادة" },
    latex: "n = \\frac{m}{M}",
    expression: "n = m / M",
    variables: [
      { symbol: "m", label: { fr: "Masse de l'échantillon", ar: "كتلة العينة" }, defaultUnit: "g", altUnits: [{ unit: "kg", factor: 1000 }] },
      { symbol: "M", label: { fr: "Masse molaire", ar: "الكتلة المولية" }, defaultUnit: "g/mol" },
    ],
    compute: (v) => v.m / v.M,
    resultLabel: { symbol: "n", unit: "mol", fr: "Quantité de matière", ar: "كمية المادة" },
    examExample: {
      source: "Régional 2024 • PC",
      statement: { fr: "Calcule $n$ pour $m=5{,}85\\,g$ de $NaCl$ ($M=58{,}5\\,g/mol$).", ar: "احسب $n$ من أجل $m=5{,}85\\,g$ من $NaCl$ ($M=58{,}5\\,g/mol$)." },
      givenValues: { m: 5.85, M: 58.5 },
      solution: { fr: "$n=\\frac{5{,}85}{58{,}5}=0{,}10\\,mol$.", ar: "$n=\\frac{5{,}85}{58{,}5}=0{,}10\\,mol$." },
    },
  },
  {
    id: "pc-concentration",
    subject: "PC",
    lessonId: "pc-cc-solutions",
    track: ["1bac", "2bac", "libre"],
    name: { fr: "Concentration molaire", ar: "التركيز المولي" },
    latex: "C = \\frac{n}{V}",
    expression: "C = n / V",
    variables: [
      { symbol: "n", label: { fr: "Quantité de soluté", ar: "كمية المذاب" }, defaultUnit: "mol", altUnits: [{ unit: "mmol", factor: 0.001 }] },
      { symbol: "V", label: { fr: "Volume de solution", ar: "حجم المحلول" }, defaultUnit: "L", altUnits: [{ unit: "mL", factor: 0.001 }] },
    ],
    compute: (v) => v.n / v.V,
    resultLabel: { symbol: "C", unit: "mol/L", fr: "Concentration", ar: "التركيز" },
    examExample: {
      source: "Régional 2023 • PC",
      statement: { fr: "On dissout $0{,}05\\,mol$ de soluté dans $250\\,mL$ d'eau. Calcule $C$.", ar: "نذيب $0{,}05\\,mol$ من المذاب في $250\\,mL$ من الماء. احسب $C$." },
      givenValues: { n: 0.05, V: 0.25 },
      solution: { fr: "$C=\\frac{0{,}05}{0{,}250}=0{,}20\\,mol/L$.", ar: "$C=\\frac{0{,}05}{0{,}250}=0{,}20\\,mol/L$." },
    },
  },
  {
    id: "pc-pendulum",
    subject: "PC",
    lessonId: "pc-oscillateurs-mecaniques-2bac",
    track: ["2bac", "libre"],
    name: { fr: "Période d'un pendule simple", ar: "دور النواس البسيط" },
    latex: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
    expression: "T = 2π × √(L / g)",
    variables: [
      { symbol: "L", label: { fr: "Longueur du fil", ar: "طول الخيط" }, defaultUnit: "m", altUnits: [{ unit: "cm", factor: 0.01 }] },
      { symbol: "g", label: { fr: "Intensité de pesanteur", ar: "شدة الثقالة" }, defaultUnit: "m/s²" },
    ],
    compute: (v) => 2 * Math.PI * Math.sqrt(v.L / v.g),
    resultLabel: { symbol: "T", unit: "s", fr: "Période", ar: "الدور" },
    examExample: {
      source: "National 2024 • PC",
      statement: { fr: "Un pendule de longueur $L=1\\,m$ oscille avec $g=10\\,m/s^2$. Calcule sa période.", ar: "نواس طوله $L=1\\,m$ يتذبذب مع $g=10\\,m/s^2$. احسب دوره." },
      givenValues: { L: 1, g: 10 },
      solution: { fr: "$T=2\\pi\\sqrt{\\frac{1}{10}}\\approx1{,}99\\,s$.", ar: "$T=2\\pi\\sqrt{\\frac{1}{10}}\\approx1{,}99\\,s$." },
    },
  },
  {
    id: "pc-frequency",
    subject: "PC",
    lessonId: "pc-ondes",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Fréquence", ar: "التواتر" },
    latex: "f = \\frac{1}{T}",
    expression: "f = 1 / T",
    variables: [
      { symbol: "T", label: { fr: "Période", ar: "الدور" }, defaultUnit: "s", altUnits: [{ unit: "ms", factor: 0.001 }] },
    ],
    compute: (v) => 1 / v.T,
    resultLabel: { symbol: "f", unit: "Hz", fr: "Fréquence", ar: "التواتر" },
    examExample: {
      source: "National 2023 • PC",
      statement: { fr: "Un signal périodique a une période $T=2\\,ms$. Calcule sa fréquence.", ar: "إشارة دورية دورها $T=2\\,ms$. احسب تواترها." },
      givenValues: { T: 0.002 },
      solution: { fr: "$f=\\frac1{0{,}002}=500\\,Hz$.", ar: "$f=\\frac1{0{,}002}=500\\,Hz$." },
    },
  },
  {
    id: "pc-wavelength",
    subject: "PC",
    lessonId: "pc-ondes",
    track: ["2bac", "libre"],
    name: { fr: "Longueur d'onde", ar: "طول الموجة" },
    latex: "\\lambda = v \\cdot T",
    expression: "λ = v × T",
    variables: [
      { symbol: "v", label: { fr: "Célérité de l'onde", ar: "سرعة انتشار الموجة" }, defaultUnit: "m/s" },
      { symbol: "T", label: { fr: "Période", ar: "الدور" }, defaultUnit: "s", altUnits: [{ unit: "ms", factor: 0.001 }] },
    ],
    compute: (v) => v.v * v.T,
    resultLabel: { symbol: "λ", unit: "m", fr: "Longueur d'onde", ar: "طول الموجة" },
    examExample: {
      source: "National 2022 • PC",
      statement: { fr: "Une onde se propage à $v=340\\,m/s$ avec $T=0{,}01\\,s$. Calcule $\\lambda$.", ar: "موجة تنتشر بسرعة $v=340\\,m/s$ ودورها $T=0{,}01\\,s$. احسب $\\lambda$." },
      givenValues: { v: 340, T: 0.01 },
      solution: { fr: "$\\lambda=340\\times0{,}01=3{,}4\\,m$.", ar: "$\\lambda=340\\times0{,}01=3{,}4\\,m$." },
    },
  },
  {
    id: "pc-tau-rc",
    subject: "PC",
    lessonId: "pc-dipole-rc",
    track: ["2bac", "libre"],
    name: { fr: "Constante de temps RC", ar: "ثابت الزمن RC" },
    latex: "\\tau = R \\cdot C",
    expression: "τ = R × C",
    variables: [
      { symbol: "R", label: { fr: "Résistance", ar: "المقاومة" }, defaultUnit: "Ω", altUnits: [{ unit: "kΩ", factor: 1000 }] },
      { symbol: "C", label: { fr: "Capacité", ar: "السعة" }, defaultUnit: "F", altUnits: [{ unit: "µF", factor: 1e-6 }, { unit: "nF", factor: 1e-9 }] },
    ],
    compute: (v) => v.R * v.C,
    resultLabel: { symbol: "τ", unit: "s", fr: "Constante de temps", ar: "ثابت الزمن" },
    examExample: {
      source: "National 2024 • PC",
      statement: { fr: "Un dipôle RC a $R=10\\,k\\Omega$ et $C=10\\,\\mu F$. Calcule $\\tau$.", ar: "ثنائي القطب RC فيه $R=10\\,k\\Omega$ و $C=10\\,\\mu F$. احسب $\\tau$." },
      givenValues: { R: 10000, C: 1e-5 },
      solution: { fr: "$\\tau=10^4\\times10^{-5}=0{,}10\\,s$.", ar: "$\\tau=10^4\\times10^{-5}=0{,}10\\,s$." },
    },
  },
  {
    id: "pc-coulomb",
    subject: "PC",
    lessonId: "pc-cc-champ-electrostatique",
    track: ["1bac", "2bac", "libre"],
    name: { fr: "Loi de Coulomb", ar: "قانون كولوم" },
    latex: "F = k\\frac{q_1 q_2}{r^2}",
    expression: "F = k × q1 × q2 / r²",
    variables: [
      { symbol: "k", label: { fr: "Constante de Coulomb", ar: "ثابت كولوم" }, defaultUnit: "N·m²/C²" },
      { symbol: "q1", label: { fr: "Charge 1", ar: "الشحنة 1" }, defaultUnit: "C", altUnits: [{ unit: "µC", factor: 1e-6 }] },
      { symbol: "q2", label: { fr: "Charge 2", ar: "الشحنة 2" }, defaultUnit: "C", altUnits: [{ unit: "µC", factor: 1e-6 }] },
      { symbol: "r", label: { fr: "Distance", ar: "المسافة" }, defaultUnit: "m", altUnits: [{ unit: "cm", factor: 0.01 }] },
    ],
    compute: (v) => (v.k * v.q1 * v.q2) / (v.r * v.r),
    resultLabel: { symbol: "F", unit: "N", fr: "Force électrostatique", ar: "القوة الكهربائية" },
    examExample: {
      source: "Régional 2023 • PC",
      statement: { fr: "Deux charges $q_1=q_2=1\\,\\mu C$ sont à $r=10\\,cm$. Calcule la force ($k=9\\times10^9$).", ar: "شحنتان $q_1=q_2=1\\,\\mu C$ على مسافة $r=10\\,cm$. احسب القوة ($k=9\\times10^9$)." },
      givenValues: { k: 9e9, q1: 1e-6, q2: 1e-6, r: 0.1 },
      solution: { fr: "$F=9\\times10^9\\frac{10^{-12}}{0{,}1^2}=0{,}90\\,N$.", ar: "$F=9\\times10^9\\frac{10^{-12}}{0{,}1^2}=0{,}90\\,N$." },
    },
  },
  {
    id: "math-discriminant",
    subject: "Math",
    lessonId: "math-cc-fonctions",
    track: ["1bac", "2bac", "libre"],
    name: { fr: "Discriminant $\\Delta$", ar: "المميز $\\Delta$" },
    latex: "\\Delta = b^2 - 4ac",
    expression: "Δ = b² − 4ac",
    variables: [
      { symbol: "a", label: { fr: "Coefficient de $x^2$", ar: "معامل $x^2$" }, defaultUnit: NONE },
      { symbol: "b", label: { fr: "Coefficient de $x$", ar: "معامل $x$" }, defaultUnit: NONE },
      { symbol: "c", label: { fr: "Terme constant", ar: "الحد الثابت" }, defaultUnit: NONE },
    ],
    compute: (v) => v.b * v.b - 4 * v.a * v.c,
    resultLabel: { symbol: "Δ", unit: "", fr: "Discriminant", ar: "المميز" },
    examExample: {
      source: "National 2024 • Math",
      statement: { fr: "Calcule le discriminant de $2x^2-5x+2=0$.", ar: "احسب مميز المعادلة $2x^2-5x+2=0$." },
      givenValues: { a: 2, b: -5, c: 2 },
      solution: { fr: "$\\Delta=(-5)^2-4\\times2\\times2=25-16=9$.", ar: "$\\Delta=(-5)^2-4\\times2\\times2=25-16=9$." },
    },
  },
  {
    id: "math-arith-term",
    subject: "Math",
    lessonId: "math-suites",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Terme général d'une suite arithmétique", ar: "الحد العام لمتتالية حسابية" },
    latex: "u_n = u_0 + n r",
    expression: "u_n = u₀ + n × r",
    variables: [
      { symbol: "u0", label: { fr: "Premier terme $u_0$", ar: "الحد الأول $u_0$" }, defaultUnit: NONE },
      { symbol: "r", label: { fr: "Raison $r$", ar: "الأساس $r$" }, defaultUnit: NONE },
      { symbol: "n", label: { fr: "Rang $n$", ar: "الرتبة $n$" }, defaultUnit: NONE },
    ],
    compute: (v) => v.u0 + v.n * v.r,
    resultLabel: { symbol: "u_n", unit: "", fr: "Terme de rang n", ar: "حد الرتبة n" },
    examExample: {
      source: "National 2022 • Math",
      statement: { fr: "$u_0=3$ et $r=4$. Calcule $u_{10}$.", ar: "$u_0=3$ و $r=4$. احسب $u_{10}$." },
      givenValues: { u0: 3, r: 4, n: 10 },
      solution: { fr: "$u_{10}=3+10\\times4=43$.", ar: "$u_{10}=3+10\\times4=43$." },
    },
  },
  {
    id: "math-arith-sum",
    subject: "Math",
    lessonId: "math-suites",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Somme d'une suite arithmétique", ar: "مجموع متتالية حسابية" },
    latex: "S_n = \\frac{n(2u_0 + (n-1)r)}{2}",
    expression: "S_n = n × (2u₀ + (n−1)r) / 2",
    variables: [
      { symbol: "u0", label: { fr: "Premier terme $u_0$", ar: "الحد الأول $u_0$" }, defaultUnit: NONE },
      { symbol: "r", label: { fr: "Raison $r$", ar: "الأساس $r$" }, defaultUnit: NONE },
      { symbol: "n", label: { fr: "Nombre de termes", ar: "عدد الحدود" }, defaultUnit: NONE },
    ],
    compute: (v) => (v.n * (2 * v.u0 + (v.n - 1) * v.r)) / 2,
    resultLabel: { symbol: "S_n", unit: "", fr: "Somme des termes", ar: "مجموع الحدود" },
    examExample: {
      source: "National 2024 • Math",
      statement: { fr: "Calcule $S_{10}$ pour $u_0=3$ et $r=4$.", ar: "احسب $S_{10}$ من أجل $u_0=3$ و $r=4$." },
      givenValues: { u0: 3, r: 4, n: 10 },
      solution: { fr: "$S_{10}=\\frac{10(6+36)}{2}=210$.", ar: "$S_{10}=\\frac{10(6+36)}{2}=210$." },
    },
  },
  {
    id: "math-geo-term",
    subject: "Math",
    lessonId: "math-suites",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Terme général d'une suite géométrique", ar: "الحد العام لمتتالية هندسية" },
    latex: "u_n = u_0 \\cdot q^n",
    expression: "u_n = u₀ × qⁿ",
    variables: [
      { symbol: "u0", label: { fr: "Premier terme $u_0$", ar: "الحد الأول $u_0$" }, defaultUnit: NONE },
      { symbol: "q", label: { fr: "Raison $q$", ar: "الأساس $q$" }, defaultUnit: NONE },
      { symbol: "n", label: { fr: "Rang $n$", ar: "الرتبة $n$" }, defaultUnit: NONE },
    ],
    compute: (v) => v.u0 * Math.pow(v.q, v.n),
    resultLabel: { symbol: "u_n", unit: "", fr: "Terme de rang n", ar: "حد الرتبة n" },
    examExample: {
      source: "National 2023 • Math",
      statement: { fr: "$u_0=2$ et $q=3$. Calcule $u_4$.", ar: "$u_0=2$ و $q=3$. احسب $u_4$." },
      givenValues: { u0: 2, q: 3, n: 4 },
      solution: { fr: "$u_4=2\\times3^4=162$.", ar: "$u_4=2\\times3^4=162$." },
    },
  },
  {
    id: "math-derivative-sqrt",
    subject: "Math",
    lessonId: "math-derivation",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Dérivée de $\\sqrt{x}$", ar: "مشتقة $\\sqrt{x}$" },
    latex: "(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}",
    expression: "f'(x) = 1 / (2√x)",
    variables: [
      { symbol: "x", label: { fr: "Valeur de $x$ ($x>0$)", ar: "قيمة $x$ ($x>0$)" }, defaultUnit: NONE },
    ],
    compute: (v) => (v.x > 0 ? 1 / (2 * Math.sqrt(v.x)) : NaN),
    resultLabel: { symbol: "f'(x)", unit: "", fr: "Nombre dérivé", ar: "العدد المشتق" },
    examExample: {
      source: "National 2024 • Math",
      statement: { fr: "Calcule la dérivée de $\\sqrt{x}$ en $x=4$.", ar: "احسب مشتقة $\\sqrt{x}$ عند $x=4$." },
      givenValues: { x: 4 },
      solution: { fr: "$f'(4)=\\frac{1}{2\\sqrt4}=\\frac14=0{,}25$.", ar: "$f'(4)=\\frac{1}{2\\sqrt4}=\\frac14=0{,}25$." },
    },
  },
  {
    id: "math-derivative-quadratic",
    subject: "Math",
    lessonId: "math-derivation",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Dérivée d'un trinôme", ar: "مشتقة ثلاثية الحدود" },
    latex: "(ax^2+bx+c)' = 2ax+b",
    expression: "f'(x) = 2a x + b",
    variables: [
      { symbol: "a", label: { fr: "Coefficient de $x^2$", ar: "معامل $x^2$" }, defaultUnit: NONE },
      { symbol: "b", label: { fr: "Coefficient de $x$", ar: "معامل $x$" }, defaultUnit: NONE },
      { symbol: "x", label: { fr: "Valeur de $x$", ar: "قيمة $x$" }, defaultUnit: NONE },
    ],
    compute: (v) => 2 * v.a * v.x + v.b,
    resultLabel: { symbol: "f'(x)", unit: "", fr: "Nombre dérivé", ar: "العدد المشتق" },
    examExample: {
      source: "Régional 2023 • Math",
      statement: { fr: "Calcule la dérivée de $f(x)=2x^2-5x+1$ en $x=1$.", ar: "احسب مشتقة $f(x)=2x^2-5x+1$ عند $x=1$." },
      givenValues: { a: 2, b: -5, x: 1 },
      solution: { fr: "$f'(x)=4x-5$, donc $f'(1)=-1$.", ar: "$f'(x)=4x-5$، إذن $f'(1)=-1$." },
    },
  },
  {
    id: "math-probability",
    subject: "Math",
    lessonId: "math-probabilites",
    track: ["2bac", "libre", "1bac"],
    name: { fr: "Probabilité d'un événement", ar: "احتمال حدث" },
    latex: "P(A) = \\frac{\\text{cas favorables}}{\\text{cas possibles}}",
    expression: "P(A) = cas favorables / cas possibles",
    variables: [
      { symbol: "fav", label: { fr: "Cas favorables", ar: "الحالات الملائمة" }, defaultUnit: NONE },
      { symbol: "total", label: { fr: "Cas possibles", ar: "الحالات الممكنة" }, defaultUnit: NONE },
    ],
    compute: (v) => v.fav / v.total,
    resultLabel: { symbol: "P(A)", unit: "", fr: "Probabilité", ar: "الاحتمال" },
    examExample: {
      source: "National 2022 • Math",
      statement: { fr: "Une urne contient 3 boules rouges et 7 noires. Quelle est $P(rouge)$ ?", ar: "كيس فيه 3 كرات حمراء و7 سوداء. ما هو $P(أحمر)$؟" },
      givenValues: { fav: 3, total: 10 },
      solution: { fr: "$P=\\frac{3}{10}=0{,}3$.", ar: "$P=\\frac{3}{10}=0{,}3$." },
    },
  },
  {
    id: "svt-atp-yield",
    subject: "SVT",
    lessonId: "svt-utilisation-matieres-2bac",
    track: ["2bac", "libre"],
    name: { fr: "Rendement énergétique de la respiration", ar: "المردود الطاقي للتنفس" },
    latex: "R = \\frac{n_{ATP}\\times30{,}5}{E_{glucose}}\\times100",
    expression: "R = (n_ATP × 30,5 / E_glucose) × 100",
    variables: [
      { symbol: "nATP", label: { fr: "ATP produits (mol)", ar: "ATP المنتجة (مول)" }, defaultUnit: NONE },
      { symbol: "Eglucose", label: { fr: "Énergie libérée par le glucose (kJ/mol)", ar: "الطاقة المحررة من الغلوكوز (kJ/mol)" }, defaultUnit: NONE },
    ],
    compute: (v) => ((v.nATP * 30.5) / v.Eglucose) * 100,
    resultLabel: { symbol: "R", unit: "%", fr: "Rendement énergétique", ar: "المردود الطاقي" },
    examExample: {
      source: "National 2023 • SVT",
      statement: { fr: "La respiration produit 38 ATP par glucose ($E=2870\\,kJ/mol$). Calcule le rendement.", ar: "ينتج التنفس 38 ATP لكل غلوكوز ($E=2870\\,kJ/mol$). احسب المردود." },
      givenValues: { nATP: 38, Eglucose: 2870 },
      solution: { fr: "$R=\\frac{38\\times30{,}5}{2870}\\times100\\approx40\\%$.", ar: "$R=\\frac{38\\times30{,}5}{2870}\\times100\\approx40\\%$." },
    },
  },
  {
    id: "svt-allele-frequency",
    subject: "SVT",
    lessonId: "svt-genetique-pop",
    track: ["2bac", "libre"],
    name: { fr: "Fréquence allélique $p$", ar: "تواتر الحليل $p$" },
    latex: "p = \\frac{2n_{AA}+n_{Aa}}{2N}",
    expression: "p = (2n_AA + n_Aa) / (2N)",
    variables: [
      { symbol: "nAA", label: { fr: "Nombre d'homozygotes $AA$", ar: "عدد المتماثلات $AA$" }, defaultUnit: NONE },
      { symbol: "nAa", label: { fr: "Nombre d'hétérozygotes $Aa$", ar: "عدد المتخالفات $Aa$" }, defaultUnit: NONE },
      { symbol: "N", label: { fr: "Effectif total de la population", ar: "العدد الكلي للساكنة" }, defaultUnit: NONE },
    ],
    compute: (v) => (2 * v.nAA + v.nAa) / (2 * v.N),
    resultLabel: { symbol: "p", unit: "", fr: "Fréquence allélique", ar: "تواتر الحليل" },
    examExample: {
      source: "National 2025 • SVT",
      statement: { fr: "Une population de 100 individus compte 30 $AA$, 60 $Aa$ et 10 $aa$. Calcule $p$.", ar: "ساكنة من 100 فرد فيها 30 $AA$ و60 $Aa$ و10 $aa$. احسب $p$." },
      givenValues: { nAA: 30, nAa: 60, N: 100 },
      solution: { fr: "$p=\\frac{60+60}{200}=0{,}60$.", ar: "$p=\\frac{60+60}{200}=0{,}60$." },
    },
  },
  {
    id: "svt-genotype-frequency",
    subject: "SVT",
    lessonId: "svt-genetique-pop",
    track: ["2bac", "libre"],
    name: { fr: "Fréquence génotypique", ar: "تواتر النمط الوراثي" },
    latex: "f(G) = \\frac{n_G}{N}",
    expression: "f(G) = n_G / N",
    variables: [
      { symbol: "nG", label: { fr: "Nombre d'individus du génotype", ar: "عدد أفراد النمط الوراثي" }, defaultUnit: NONE },
      { symbol: "N", label: { fr: "Effectif total", ar: "العدد الكلي" }, defaultUnit: NONE },
    ],
    compute: (v) => v.nG / v.N,
    resultLabel: { symbol: "f(G)", unit: "", fr: "Fréquence génotypique", ar: "تواتر النمط الوراثي" },
    examExample: {
      source: "National 2024 • SVT",
      statement: { fr: "Dans une population de 500 individus, 125 sont $aa$. Calcule $f(aa)$.", ar: "في ساكنة من 500 فرد، 125 منهم $aa$. احسب $f(aa)$." },
      givenValues: { nG: 125, N: 500 },
      solution: { fr: "$f(aa)=\\frac{125}{500}=0{,}25$.", ar: "$f(aa)=\\frac{125}{500}=0{,}25$." },
    },
  },
  {
    id: "svt-hardy-phenotype",
    subject: "SVT",
    lessonId: "svt-genetique-pop",
    track: ["2bac", "libre"],
    name: { fr: "Équilibre de Hardy-Weinberg (phénotype dominant)", ar: "توازن هاردي-فاينبرغ (النمط الظاهري السائد)" },
    latex: "p^2 + 2pq",
    expression: "f(A_) = p² + 2pq",
    variables: [
      { symbol: "p", label: { fr: "Fréquence de l'allèle $A$", ar: "تواتر الحليل $A$" }, defaultUnit: NONE },
      { symbol: "q", label: { fr: "Fréquence de l'allèle $a$", ar: "تواتر الحليل $a$" }, defaultUnit: NONE },
    ],
    compute: (v) => v.p * v.p + 2 * v.p * v.q,
    resultLabel: { symbol: "f(A_)", unit: "", fr: "Fréquence du phénotype dominant", ar: "تواتر النمط الظاهري السائد" },
    examExample: {
      source: "National 2025 • SVT",
      statement: { fr: "Dans une population à l'équilibre, $p=0{,}6$ et $q=0{,}4$. Calcule la fréquence du phénotype dominant.", ar: "في ساكنة في حالة توازن، $p=0{,}6$ و$q=0{,}4$. احسب تواتر النمط الظاهري السائد." },
      givenValues: { p: 0.6, q: 0.4 },
      solution: { fr: "$f(A_)=0{,}6^2+2\\times0{,}6\\times0{,}4=0{,}36+0{,}48=0{,}84$.", ar: "$f(A_)=0{,}6^2+2\\times0{,}6\\times0{,}4=0{,}36+0{,}48=0{,}84$." },
    },
  },
];

/** Converts a display value in `unit` into the formula default unit. */
export function convertToDefaultUnit(
  variable: FormulaVariable,
  value: number,
  unit?: string
): number {
  if (!unit || unit === variable.defaultUnit) return value;
  const found = variable.altUnits?.find((u) => u.unit === unit);
  return found ? value * found.factor : value;
}

export type FormulaInput = { value: number; unit?: string };

export type FormulaResult = {
  result: number;
  values: Record<string, number>;
};

/** Converts all inputs and runs the pure compute function. Returns null on bad input. */
export function computeFormula(
  entry: FormulaEntry,
  inputs: Record<string, FormulaInput>
): FormulaResult | null {
  const values: Record<string, number> = {};
  for (const variable of entry.variables) {
    const raw = inputs[variable.symbol];
    if (!raw || !Number.isFinite(raw.value)) return null;
    values[variable.symbol] = convertToDefaultUnit(variable, raw.value, raw.unit);
  }
  try {
    const result = entry.compute(values);
    if (!Number.isFinite(result)) return null;
    return { result, values };
  } catch {
    return null;
  }
}

export function filterFormulas(
  list: FormulaEntry[],
  opts: { subject?: FormulaSubject | "all"; search?: string; lessonId?: string; bookmarks?: string[] }
): FormulaEntry[] {
  const query = (opts.search ?? "").trim().toLowerCase();
  const bookmarks = new Set(opts.bookmarks ?? []);
  return list
    .filter((f) => {
      if (opts.subject && opts.subject !== "all" && f.subject !== opts.subject) return false;
      if (opts.lessonId && f.lessonId !== opts.lessonId) return false;
      if (query) {
        const hay = [f.name.fr, f.name.ar, f.latex, f.lessonId, f.examExample.source]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const ab = bookmarks.has(a.id) ? 0 : 1;
      const bb = bookmarks.has(b.id) ? 0 : 1;
      if (ab !== bb) return ab - bb;
      return 0;
    });
}

/** Formats a numeric result without trailing noise, using a comma decimal mark. */
export function formatFormulaNumber(n: number): string {
  if (!Number.isFinite(n)) return "—";
  const rounded = Number(n.toPrecision(6));
  return Math.abs(rounded) >= 1e6 || (Math.abs(rounded) > 0 && Math.abs(rounded) < 1e-4)
    ? rounded.toExponential(3).replace(".", ",")
    : String(rounded).replace(".", ",");
}

/** Builds a readable substitution line: v = d / t = 300 / 20 = 15 m/s. */
export function buildSubstitution(entry: FormulaEntry, result: FormulaResult): string {
  const pieces = entry.variables.map((variable) => {
    const value = result.values[variable.symbol];
    const unit = variable.defaultUnit === NONE ? "" : ` ${variable.defaultUnit}`;
    return `${formatFormulaNumber(value)}${unit}`;
  });
  const unit = entry.resultLabel.unit ? ` ${entry.resultLabel.unit}` : "";
  return `${entry.expression} = ${pieces.join(" ; ")} → ${entry.resultLabel.symbol} = ${formatFormulaNumber(
    result.result
  )}${unit}`;
}
