export type Element = { z: number; sym: string; fr: string };
export type Constant = {
  sym: string;
  value: string;
  unit: string;
  fr: string;
  ar: string;
};
export type Formula = { name: string; formula: string };
export type GlossaryTerm = { fr: string; ar: string };

export const ELEMENTS: Element[] = [
  { z: 1, sym: "H", fr: "Hydrogène" },
  { z: 2, sym: "He", fr: "Hélium" },
  { z: 3, sym: "Li", fr: "Lithium" },
  { z: 4, sym: "Be", fr: "Béryllium" },
  { z: 5, sym: "B", fr: "Bore" },
  { z: 6, sym: "C", fr: "Carbone" },
  { z: 7, sym: "N", fr: "Azote" },
  { z: 8, sym: "O", fr: "Oxygène" },
  { z: 9, sym: "F", fr: "Fluor" },
  { z: 10, sym: "Ne", fr: "Néon" },
  { z: 11, sym: "Na", fr: "Sodium" },
  { z: 12, sym: "Mg", fr: "Magnésium" },
  { z: 13, sym: "Al", fr: "Aluminium" },
  { z: 14, sym: "Si", fr: "Silicium" },
  { z: 15, sym: "P", fr: "Phosphore" },
  { z: 16, sym: "S", fr: "Soufre" },
  { z: 17, sym: "Cl", fr: "Chlore" },
  { z: 18, sym: "Ar", fr: "Argon" },
  { z: 19, sym: "K", fr: "Potassium" },
  { z: 20, sym: "Ca", fr: "Calcium" },
  { z: 21, sym: "Sc", fr: "Scandium" },
  { z: 22, sym: "Ti", fr: "Titane" },
  { z: 23, sym: "V", fr: "Vanadium" },
  { z: 24, sym: "Cr", fr: "Chrome" },
  { z: 25, sym: "Mn", fr: "Manganèse" },
  { z: 26, sym: "Fe", fr: "Fer" },
  { z: 27, sym: "Co", fr: "Cobalt" },
  { z: 28, sym: "Ni", fr: "Nickel" },
  { z: 29, sym: "Cu", fr: "Cuivre" },
  { z: 30, sym: "Zn", fr: "Zinc" },
  { z: 31, sym: "Ga", fr: "Gallium" },
  { z: 32, sym: "Ge", fr: "Germanium" },
  { z: 33, sym: "As", fr: "Arsenic" },
  { z: 34, sym: "Se", fr: "Sélénium" },
  { z: 35, sym: "Br", fr: "Brome" },
  { z: 36, sym: "Kr", fr: "Krypton" },
  { z: 37, sym: "Rb", fr: "Rubidium" },
  { z: 38, sym: "Sr", fr: "Strontium" },
  { z: 39, sym: "Y", fr: "Yttrium" },
  { z: 40, sym: "Zr", fr: "Zirconium" },
  { z: 41, sym: "Nb", fr: "Niobium" },
  { z: 42, sym: "Mo", fr: "Molybdène" },
  { z: 43, sym: "Tc", fr: "Technétium" },
  { z: 44, sym: "Ru", fr: "Ruthénium" },
  { z: 45, sym: "Rh", fr: "Rhodium" },
  { z: 46, sym: "Pd", fr: "Palladium" },
  { z: 47, sym: "Ag", fr: "Argent" },
  { z: 48, sym: "Cd", fr: "Cadmium" },
  { z: 49, sym: "In", fr: "Indium" },
  { z: 50, sym: "Sn", fr: "Étain" },
  { z: 51, sym: "Sb", fr: "Antimoine" },
  { z: 52, sym: "Te", fr: "Tellure" },
  { z: 53, sym: "I", fr: "Iode" },
  { z: 54, sym: "Xe", fr: "Xénon" },
  { z: 55, sym: "Cs", fr: "Césium" },
  { z: 56, sym: "Ba", fr: "Baryum" },
  { z: 57, sym: "La", fr: "Lanthane" },
  { z: 58, sym: "Ce", fr: "Cérium" },
  { z: 59, sym: "Pr", fr: "Praséodyme" },
  { z: 60, sym: "Nd", fr: "Néodyme" },
  { z: 61, sym: "Pm", fr: "Prométhium" },
  { z: 62, sym: "Sm", fr: "Samarium" },
  { z: 63, sym: "Eu", fr: "Europium" },
  { z: 64, sym: "Gd", fr: "Gadolinium" },
  { z: 65, sym: "Tb", fr: "Terbium" },
  { z: 66, sym: "Dy", fr: "Dysprosium" },
  { z: 67, sym: "Ho", fr: "Holmium" },
  { z: 68, sym: "Er", fr: "Erbium" },
  { z: 69, sym: "Tm", fr: "Thulium" },
  { z: 70, sym: "Yb", fr: "Ytterbium" },
  { z: 71, sym: "Lu", fr: "Lutécium" },
  { z: 72, sym: "Hf", fr: "Hafnium" },
  { z: 73, sym: "Ta", fr: "Tantale" },
  { z: 74, sym: "W", fr: "Tungstène" },
  { z: 75, sym: "Re", fr: "Rhénium" },
  { z: 76, sym: "Os", fr: "Osmium" },
  { z: 77, sym: "Ir", fr: "Iridium" },
  { z: 78, sym: "Pt", fr: "Platine" },
  { z: 79, sym: "Au", fr: "Or" },
  { z: 80, sym: "Hg", fr: "Mercure" },
  { z: 81, sym: "Tl", fr: "Thallium" },
  { z: 82, sym: "Pb", fr: "Plomb" },
  { z: 83, sym: "Bi", fr: "Bismuth" },
  { z: 84, sym: "Po", fr: "Polonium" },
  { z: 85, sym: "At", fr: "Astate" },
  { z: 86, sym: "Rn", fr: "Radon" },
  { z: 87, sym: "Fr", fr: "Francium" },
  { z: 88, sym: "Ra", fr: "Radium" },
  { z: 89, sym: "Ac", fr: "Actinium" },
  { z: 90, sym: "Th", fr: "Thorium" },
  { z: 91, sym: "Pa", fr: "Protactinium" },
  { z: 92, sym: "U", fr: "Uranium" },
  { z: 93, sym: "Np", fr: "Neptunium" },
  { z: 94, sym: "Pu", fr: "Plutonium" },
  { z: 95, sym: "Am", fr: "Américium" },
  { z: 96, sym: "Cm", fr: "Curium" },
  { z: 97, sym: "Bk", fr: "Berkélium" },
  { z: 98, sym: "Cf", fr: "Californium" },
  { z: 99, sym: "Es", fr: "Einsteinium" },
  { z: 100, sym: "Fm", fr: "Fermium" },
  { z: 101, sym: "Md", fr: "Mendélévium" },
  { z: 102, sym: "No", fr: "Nobélium" },
  { z: 103, sym: "Lr", fr: "Lawrencium" },
  { z: 104, sym: "Rf", fr: "Rutherfordium" },
  { z: 105, sym: "Db", fr: "Dubnium" },
  { z: 106, sym: "Sg", fr: "Seaborgium" },
  { z: 107, sym: "Bh", fr: "Bohrium" },
  { z: 108, sym: "Hs", fr: "Hassium" },
  { z: 109, sym: "Mt", fr: "Meitnerium" },
  { z: 110, sym: "Ds", fr: "Darmstadtium" },
  { z: 111, sym: "Rg", fr: "Roentgenium" },
  { z: 112, sym: "Cn", fr: "Copernicium" },
  { z: 113, sym: "Nh", fr: "Nihonium" },
  { z: 114, sym: "Fl", fr: "Flérovium" },
  { z: 115, sym: "Mc", fr: "Moscovium" },
  { z: 116, sym: "Lv", fr: "Livermorium" },
  { z: 117, sym: "Ts", fr: "Tennesse" },
  { z: 118, sym: "Og", fr: "Oganesson" },
];

export type ElementCategory =
  | "alkali"
  | "alkaline"
  | "transition"
  | "post"
  | "metalloid"
  | "nonmetal"
  | "halogen"
  | "noble"
  | "lanthanide"
  | "actinide";

export function categoryOf(z: number): ElementCategory {
  if ([2, 10, 18, 36, 54, 86, 118].includes(z)) return "noble";
  if ([3, 11, 19, 37, 55, 87].includes(z)) return "alkali";
  if ([4, 12, 20, 38, 56, 88].includes(z)) return "alkaline";
  if (z >= 57 && z <= 71) return "lanthanide";
  if (z >= 89 && z <= 103) return "actinide";
  if ([5, 14, 32, 33, 51, 52].includes(z)) return "metalloid";
  if ([9, 17, 35, 53, 85, 117].includes(z)) return "halogen";
  if ([1, 6, 7, 8, 15, 16, 34].includes(z)) return "nonmetal";
  if (
    (z >= 21 && z <= 30) ||
    (z >= 39 && z <= 48) ||
    (z >= 72 && z <= 80) ||
    (z >= 104 && z <= 112)
  )
    return "transition";
  return "post";
}

/** Standard 18-column periodic table position (f-block on rows 8 and 9). */
export function positionOf(z: number): { x: number; y: number } {
  if (z === 1) return { x: 1, y: 1 };
  if (z === 2) return { x: 18, y: 1 };
  const p2 = [1, 2, 13, 14, 15, 16, 17, 18];
  if (z <= 10) return { x: p2[z - 3], y: 2 };
  if (z <= 18) return { x: p2[z - 11], y: 3 };
  if (z <= 36) return { x: z - 18, y: 4 };
  if (z <= 54) return { x: z - 36, y: 5 };
  if (z <= 56) return { x: z - 54, y: 6 };
  if (z <= 71) return { x: z - 57 + 3, y: 8 };
  if (z <= 86) return { x: z - 72 + 4, y: 6 };
  if (z <= 88) return { x: z - 86, y: 7 };
  if (z <= 103) return { x: z - 89 + 3, y: 9 };
  return { x: z - 104 + 4, y: 7 };
}

export const CONSTANTS: Constant[] = [
  { sym: "g", value: "9,81", unit: "m·s⁻²", fr: "Pesanteur terrestre", ar: "تسارع الثقالة الأرضية" },
  { sym: "c", value: "3,00 × 10⁸", unit: "m·s⁻¹", fr: "Vitesse de la lumière", ar: "سرعة الضوء" },
  { sym: "h", value: "6,63 × 10⁻³⁴", unit: "J·s", fr: "Constante de Planck", ar: "ثابت بلانك" },
  { sym: "Nₐ", value: "6,02 × 10²³", unit: "mol⁻¹", fr: "Nombre d'Avogadro", ar: "عدد أفوجادرو" },
  { sym: "R", value: "8,31", unit: "J·mol⁻¹·K⁻¹", fr: "Constante des gaz parfaits", ar: "ثابت الغازات الكاملة" },
  { sym: "k", value: "1,38 × 10⁻²³", unit: "J·K⁻¹", fr: "Constante de Boltzmann", ar: "ثابت بولتزمان" },
  { sym: "e", value: "1,60 × 10⁻¹⁹", unit: "C", fr: "Charge élémentaire", ar: "الشحنة العنصرية" },
  { sym: "mₑ", value: "9,11 × 10⁻³¹", unit: "kg", fr: "Masse de l'électron", ar: "كتلة الإلكترون" },
  { sym: "mₚ", value: "1,67 × 10⁻²⁷", unit: "kg", fr: "Masse du proton", ar: "كتلة البروتون" },
  { sym: "ε₀", value: "8,85 × 10⁻¹²", unit: "F·m⁻¹", fr: "Permittivité du vide", ar: "سماحية الفراغ" },
  { sym: "μ₀", value: "4π × 10⁻⁷", unit: "H·m⁻¹", fr: "Perméabilité du vide", ar: "نفاذية الفراغ" },
  { sym: "G", value: "6,67 × 10⁻¹¹", unit: "N·m²·kg⁻²", fr: "Constante de gravitation", ar: "ثابت الجذب الكوني" },
  { sym: "π", value: "3,14159", unit: "", fr: "Pi", ar: "پي" },
  { sym: "e", value: "2,71828", unit: "", fr: "Base du logarithme népérien", ar: "أساس اللوغاريتم النيبيري" },
  { sym: "√2", value: "1,41421", unit: "", fr: "Racine de deux", ar: "جذر اثنين" },
];

export const DERIVATIVES: Formula[] = [
  { name: "xⁿ", formula: "n·xⁿ⁻¹" },
  { name: "√x", formula: "1 / (2√x)" },
  { name: "1/x", formula: "−1/x²" },
  { name: "ln x", formula: "1/x" },
  { name: "eˣ", formula: "eˣ" },
  { name: "sin x", formula: "cos x" },
  { name: "cos x", formula: "−sin x" },
  { name: "tan x", formula: "1/cos²x = 1 + tan²x" },
  { name: "sin(ax+b)", formula: "a·cos(ax+b)" },
  { name: "cos(ax+b)", formula: "−a·sin(ax+b)" },
  { name: "u·v", formula: "u′v + uv′" },
  { name: "u/v", formula: "(u′v − uv′)/v²" },
  { name: "u(v(x))", formula: "v′(x)·u′(v(x))" },
];

export const TRIG: Formula[] = [
  { name: "cos²x + sin²x", formula: "1" },
  { name: "1 + tan²x", formula: "1/cos²x" },
  { name: "sin(a+b)", formula: "sin a·cos b + cos a·sin b" },
  { name: "cos(a+b)", formula: "cos a·cos b − sin a·sin b" },
  { name: "sin(2a)", formula: "2·sin a·cos a" },
  { name: "cos(2a)", formula: "cos²a − sin²a = 2cos²a − 1" },
  { name: "sin a + sin b", formula: "2·sin((a+b)/2)·cos((a−b)/2)" },
  { name: "cos a + cos b", formula: "2·cos((a+b)/2)·cos((a−b)/2)" },
  { name: "sin(π − x)", formula: "sin x" },
  { name: "cos(π − x)", formula: "−cos x" },
  { name: "sin(π/2 − x)", formula: "cos x" },
  { name: "cos(π/2 − x)", formula: "sin x" },
];

export const GLOSSARY: GlossaryTerm[] = [
  { fr: "Fonction dérivée", ar: "الدالة المشتقة" },
  { fr: "Limite", ar: "النهاية" },
  { fr: "Continuité", ar: "الاتصال" },
  { fr: "Asymptote", ar: "المقارب" },
  { fr: "Tangente", ar: "المماس" },
  { fr: "Intégrale", ar: "التكامل" },
  { fr: "Primitive", ar: "الدالة الأصلية" },
  { fr: "Vecteur", ar: "متجهة" },
  { fr: "Repère", ar: "معلم" },
  { fr: "Équation", ar: "معادلة" },
  { fr: "Inéquation", ar: "متراجحة" },
  { fr: "Probabilité", ar: "احتمال" },
  { fr: "Variable aléatoire", ar: "متغيرة عشوائية" },
  { fr: "Espérance", ar: "الأمل الرياضي" },
  { fr: "Écart-type", ar: "الانحراف المعياري" },
  { fr: "Suite", ar: "متتالية" },
  { fr: "Récurrence", ar: "الترجع" },
  { fr: "Logarithme", ar: "اللوغاريتم" },
  { fr: "Exponentielle", ar: "الدالة الأسية" },
  { fr: "Nombre complexe", ar: "عدد عقدي" },
  { fr: "Module", ar: "معيار" },
  { fr: "Argument", ar: "عمدة" },
  { fr: "Force", ar: "قوة" },
  { fr: "Vitesse", ar: "سرعة" },
  { fr: "Accélération", ar: "تسارع" },
  { fr: "Masse", ar: "كتلة" },
  { fr: "Poids", ar: "وزن" },
  { fr: "Énergie cinétique", ar: "الطاقة الحركية" },
  { fr: "Énergie potentielle", ar: "الطاقة الكامنة" },
  { fr: "Travail", ar: "شغل" },
  { fr: "Puissance", ar: "استطاعة" },
  { fr: "Quantité de mouvement", ar: "كمية الحركة" },
  { fr: "Champ électrique", ar: "حقل كهربائي" },
  { fr: "Tension", ar: "توتر" },
  { fr: "Intensité", ar: "شدة" },
  { fr: "Résistance", ar: "مقاومة" },
  { fr: "Condensateur", ar: "مكثف" },
  { fr: "Bobine", ar: "وشيعة" },
  { fr: "Oscillation", ar: "تذبذب" },
  { fr: "Onde", ar: "موجة" },
  { fr: "Fréquence", ar: "تردد" },
  { fr: "Longueur d'onde", ar: "طول الموجة" },
  { fr: "Radioactivité", ar: "نشاط إشعاعي" },
  { fr: "Noyau", ar: "نواة" },
  { fr: "Atome", ar: "ذرة" },
  { fr: "Molécule", ar: "جزيء" },
  { fr: "Mole", ar: "مول" },
  { fr: "Solution", ar: "محلول" },
  { fr: "Concentration", ar: "تركيز" },
  { fr: "Acide", ar: "حمض" },
  { fr: "Base", ar: "قاعدة" },
  { fr: "Oxydation", ar: "أكسدة" },
  { fr: "Réduction", ar: "إرجاع" },
  { fr: "Équilibre", ar: "توازن" },
  { fr: "Catalyseur", ar: "حفاز" },
  { fr: "ADN", ar: "الحمض النووي" },
  { fr: "Cellule", ar: "خلية" },
  { fr: "Protéine", ar: "بروتين" },
  { fr: "Enzyme", ar: "إنزيم" },
  { fr: "Photosynthèse", ar: "التركيب الضوئي" },
  { fr: "Respiration", ar: "التنفس" },
  { fr: "Neurone", ar: "عصبون" },
  { fr: "Immunité", ar: "مناعة" },
  { fr: "Hormone", ar: "هرمون" },
];
