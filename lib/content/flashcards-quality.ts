import type { Lesson, Question } from "../types";
import { hasBadUnicode, normalizeForCompare } from "./flashcards-engine";
import { TEMPLATE_REPLACEMENTS } from "./flashcards-quality-replacements";

const TEMPLATE_QUESTION_RES = [
  /^\s*ما هو موضوع الدرس «.*»؟\s*$/,
  /^\s*أي عبارة تلخص الدرس «.*»؟\s*$/,
  /^\s*أي كلمة مفتاحية مرتبطة بالدرس «.*»؟\s*$/,
  /^\s*ما محتوى الفصل «.*»؟\s*$/,
  /^\s*أي فصل يتناول «.*»؟\s*$/,
  /^\s*Quel chapitre traite de «.*»\s*\?\s*$/,
  /^\s*Which chapter covers ".*"\?\s*$/,
  /^\s*Quel est le sujet de la leçon «.*» ?\s*$/,
  /^\s*Que traite le chapitre «.*» ?\s*$/,
  /^\s*What does the chapter ".*" cover\?\s*$/,
];

const TEMPLATE_EXPLAIN_RE =
  /(?:هذا الدرس يتناول|هذا الفصل يتناول|الفصل «.*» يتناول هذا الموضوع|الكلمة المفتاحية:|أي عبارة تلخص|Cette leçon porte sur|Ce cours traite de|This lesson covers|Le chapitre «.*» traite de ce sujet|The chapter ".*" covers this topic)/i;

export function isTemplateQuestion(question: string): boolean {
  const q = (question || "").trim();
  return TEMPLATE_QUESTION_RES.some((re) => re.test(q));
}

export function isTemplateExplanation(explain: string): boolean {
  return TEMPLATE_EXPLAIN_RE.test((explain || "").trim());
}

/** Strip the optional « خلاصة / À retenir » prefix before echo checks. */
export function takeawayBody(value: string): string {
  return (value || "").trim().replace(/^(?:خلاصة|À retenir)\s*:\s*/i, "").trim();
}

/** A conclusion must be a real sentence, never empty, an echo or filler. */
export function isBadConclusion(explain: string, answer = ""): boolean {
  const value = (explain || "").trim();
  if (!value || value.length < 20) return true;
  if (hasBadUnicode(value)) return true;
  if (isTemplateExplanation(value)) return true;
  const body = takeawayBody(value);
  if (!body || body.length < 16) return true;
  if (answer && normalizeForCompare(body) === normalizeForCompare(takeawayBody(answer))) return true;
  if (/^(?:À retenir|خلاصة)\s*:\s*[^.!؟]+[.!؟]?$/i.test(value)) {
    const stripped = normalizeForCompare(body);
    if (answer && stripped === normalizeForCompare(takeawayBody(answer))) return true;
  }
  return false;
}

const TEXT_REPLACEMENTS: [string, string][] = [
  ["при", "عند"],
  ["تركيز per temps.", "ميل المنحنى بدلالة الزمن."],
  ["غير real/رغبة.", "الشك أو الرغبة."],
  ["الم subjunctif يعبر عن:", "صيغة الشرط تعبر عن:"],
  ["الخطاب الم rapporté direct يستعمل:", "الخطاب المباشر يستعمل:"],
  ["  ", " "],
];

function repairText(value: string): string {
  let out = value || "";
  // Repair legacy string escapes such as "\vec" stored as a vertical tab + "ec".
  out = out.replace(/\u000bec/g, "\\vec");
  // Repair known foreign tokens that slipped into Arabic lessons.
  out = out.replace(/\bпри\b/g, "عند");
  out = out.replace(/تركيز per temps\./g, "ميل المنحنى بدلالة الزمن.");
  out = out.replace(/غير real\/رغبة\./g, "الشك أو الرغبة.");
  out = out.replace(/الم subjunctif/g, "صيغة الشرط");
  out = out.replace(/الخطاب الم rapporté direct/g, "الخطاب المباشر");
  for (const [from, to] of TEXT_REPLACEMENTS) {
    if (from === "  ") continue;
    out = out.split(from).join(to);
  }
  return out.replace(/[ \t]{2,}/g, " ").trim();
}

/** [match substring, French/English/default text, Arabic text when different] */
type TakeawayRule = [match: string, main: string, ar?: string];

const TAKEAWAY_RULES: TakeawayRule[] = [
  ["(ln x)' = 1/x", "À retenir : sur ]0 ; +∞[, la dérivée de ln x est 1/x.", "خلاصة: على المجال ]0 ; +∞[، مشتقة الدالة ln x هي 1/x."],
  ["ln 1 = 0", "À retenir : ln 1 = 0 car e^0 = 1.", "خلاصة: ln 1 يساوي 0 لأن e^0 يساوي 1."],
  ["ln x → −∞", "Quand x tend vers 0 par valeurs positives, ln x tend vers −∞.", "خلاصة: عندما يقترب x من 0 من اليمين، تنزع ln x نحو −∞."],
  ["ln و exp متعاكستان", "خلاصة: الدالتان ln و exp متعاكستان، لذا ln(e^x) = x لكل عدد حقيقي x."],
  ["ln(e^3)=3", "Par réciprocité, ln(e^a) = a pour tout réel a, donc ln(e^3) = 3.", "خلاصة: لأن ln و exp متعاكستان، فإن ln(e^3) تساوي 3."],
  ["(e^x)'=e^x", "La fonction exponentielle est sa propre dérivée sur ℝ.", "خلاصة: الدالة الأسية هي مشتقة نفسها على ℝ."],
  ["x = \\ln 5", "e^x = 5 équivaut à x = ln 5 car ln est la réciproque de exp.", "خلاصة: المعادلة e^x = 5 تكافئ x = ln 5 لأن ln هي الدالة العكسية لـ exp."],
  ["e^0 = 1", "Tout nombre non nul à la puissance 0 vaut 1, en particulier e^0 = 1.", "خلاصة: كل عدد غير منعدم مرفوع للقوة 0 يساوي 1، ومنه e^0 = 1."],
  ["Formule de base.", "Une primitive de x^n (n≠−1) est x^(n+1)/(n+1) + C."],
  ["Formule classique.", "L'intégration par parties vient de la dérivée d'un produit : ∫u dv = uv − ∫v du."],
  ["Intégrale définie.", "Pour f positive sur [a,b], l'aire sous la courbe est l'intégrale définie ∫_a^b f(x)dx."],
  ["Intervalle nul.", "Une intégrale sur un intervalle de longueur nulle vaut toujours 0, car l'aire est nulle."],
  ["صيغة كلاسيكية.", "خلاصة: صيغة التكامل بالأجزاء ∫u dv = uv − ∫v du مشتقة من قاعدة جداء الدالتين."],
  ["التكامل المحدد.", "خلاصة: المساحة تحت منحنى دالة موجبة على [a,b] تساوي التكامل المحدد ∫_a^b f(x)dx."],
  ["فترة صفرية.", "خلاصة: التكامل على مجال طوله صفر يساوي 0 لأن المساحة المحصورة معدومة."],
  ["أولية اللوغاريتم.", "خلاصة: أولية الدالة 1/x على مجال لا يحتوي 0 هي ln|x| + C."],
  ["0.5\\times0.4=0.2", "Pour deux événements indépendants, on multiplie : 0,5 × 0,4 = 0,2.", "خلاصة: إذا كان الحدثان مستقلين نضرب الاحتمالين: 0,5 × 0,4 = 0,2."],
  ["E = ½ C U².", "L'énergie du condensateur est E = ½ C U², où C est la capacité et U la tension."],
  ["1 − e^(−1) ≈ 0,63.", "Au bout d'une constante de temps τ, la grandeur atteint 1 − e^(−1) ≈ 63 % de sa valeur finale."],
  ["τ = L/R.", "La constante de temps d'un dipôle RL est τ = L/R : elle mesure la rapidité d'établissement du courant."],
  ["E_m = ½ L I².", "L'énergie magnétique stockée dans une bobine est E_m = ½ L I².", "خلاصة: الطاقة المغناطيسية المخزنة في وشيعة هي E_m = ½ L I²."],
  ["ω_0 = 1/√(LC).", "La pulsation propre du circuit LC série est ω_0 = 1/√(LC).", "خلاصة: النبض الذاتي لدارة LC على التوالي هو ω_0 = 1/√(LC)."],
  ["لإيراث ضعيف.", "خلاصة: الشبه-دورة T تساوي تقريباً T_0 = 2π/ω_0 في النظام شبه الدوري."],
  ["إيراث حرج/متجاوز.", "خلاصة: يكون النظام حرجا أو متجاوزا عندما تكون المقاومة R ≥ 2√(L/C)."],
  ["F=ma.", "La deuxième loi de Newton s'écrit F = m·a dans un référentiel galiléen.", "خلاصة: قانون نيوتن الثاني يكتب F = m·a في معلم غاليلي."],
  ["g.", "En chute libre sans frottement, l'accélération est constante et égale à g.", "خلاصة: في السقوط الحر بدون احتكاك، التسارع ثابت ويساوي g."],
  ["Parabole.", "Dans le vide, la trajectoire d'un projectile est une parabole."],
  ["قطع مكافئ.", "خلاصة: في الفراغ يكون مسار القذيفة قطعا مكافئا."],
  ["√(GM/r).", "La vitesse orbitale circulaire d'un satellite est v = √(GM/r).", "خلاصة: السرعة المدارية الدائرية لقمر هي v = √(GM/r)."],
  ["m r².", "Pour une masse ponctuelle à distance r de l'axe, J = m r².", "خلاصة: عزم العطالة لكتلة نقطية على بعد r من المحور هو J = m r²."],
  ["Forces conservatrices.", "L'énergie mécanique se conserve quand seules des forces conservatrices travaillent."],
  ["قوى محافظة.", "خلاصة: تنحفظ الطاقة الميكانيكية إذا كانت القوى المؤثرة كلها محافظة."],
  ["T، تركيز، حفاز.", "خلاصة: من العوامل الحركية الحرارة والتركيز والحفاز ومساحة سطح المتفاعلات."],
  ["يخفض طاقة التنشيط.", "خلاصة: الحفاز يسرّع التفاعل بتخفيض طاقة التنشيط دون أن يُستهلك."],
  ["ميل المماس", "خلاصة: طريقة المماسات تعطي السرعة الابتدائية من ميل المماس للمنحنى عند t=0."],
  ["تركيز per temps.", "خلاصة: وحدة سرعة التفاعل هي mol·L⁻¹·s⁻¹ لأنها نسبة تركيز إلى زمن."],
  ["K(T).", "La constante d'équilibre K ne dépend que de la température T."],
  ["pH = −log[H3O+].", "Pour un acide fort de concentration c, on a pH = −log c.", "خلاصة: pH محلول حمض قوي تركيزه c يساوي −log c."],
  ["pK_a = −log K_a.", "Par définition, pK_a = −log K_a : plus K_a est petit, plus l'acide est faible.", "خلاصة: حسب التعريف pK_a = −log K_a، وكلما صغرت K_a كان الحمض أضعف."],
  ["الخارج < الثابت.", "خلاصة: إذا كان Q_r < K يتطور التفاعل في الاتجاه المباشر حتى يبلغ التوازن."],
  ["Réaction forcée.", "L'électrolyse est une réaction forcée car elle nécessite un générateur externe."],
  ["Énergie libre.", "La variation d'énergie libre est reliée à la fem par ΔG = −n·F·E."],
  ["Masse déposée.", "La loi de Faraday donne la masse déposée m = M·I·t/(n·F)."],
  ["فرق الجهد.", "خلاصة: القوة المحركة الكهربائية المعيارية تساوي E°(الكاثود) − E°(الأنود)."],
  ["تفاعل مُجبر.", "خلاصة: التحليل الكهربائي تفاعل مُجبر لأنه يتطلب مولداً خارجياً."],
  ["الطاقة الحرة.", "خلاصة: ترتبط الطاقة الحرة بفرق الكمون الكهربائي بالعلاقة ΔG = −n·F·E."],
  ["الكتلة المترسبة.", "خلاصة: قانون فاراداي يعطي الكتلة المترسبة m = M·I·t/(n·F)."],
  ["Alcool.", "Le groupe hydroxyle -OH caractérise la fonction alcool."],
  ["كحول.", "خلاصة: المجموعة الوظيفية -OH تميز الكحول."],
  ["-oïque.", "Un acide carboxylique se nomme avec le suffixe -oïque.", "خلاصة: تسمى الأحماض الكربوكسيلية باللاحقة -oïque."],
  ["Ester + eau.", "L'estérification est une réaction équilibrée qui produit un ester et de l'eau."],
  ["إستر + ماء.", "خلاصة: الأسترة تفاعل متوازن ينتج إستراً وماءً بوجود حمض كبريتي."],
  ["Acide + alcool.", "L'hydrolyse d'un ester redonne l'acide carboxylique et l'alcool de départ."],
  ["حمض + كحول.", "خلاصة: الحلمأة المائية للإستر تعيد الحمض الكربوكسيلي والكحول."],
  ["ADN → ARNm.", "La transcription copie l'ADN en ARN messager dans le noyau.", "خلاصة: النسخ ينتج ARN رسولا انطلاقا من خيط ADN في النواة."],
  ["Codon d'initiation.", "Le codon AUG est le codon d'initiation : il code pour la méthionine."],
  ["Synthèse protéique.", "La traduction, synthèse des protéines, se déroule aux ribosomes."],
  ["نموذج Watson-Crick.", "خلاصة: نموذج واتسون وكريك يفسر تكاثر ADN بطريقة نصف محافظة."],
  ["كودون البدء.", "خلاصة: الكودون AUG هو كودون البدء ويشفّر الميثيونين."],
  ["توليف البروتين.", "خلاصة: الترجمة هي توليف البروتين وتحدث في الريبوسومات."],
  ["q=1-p=0.4", "Comme p + q = 1, on obtient q = 1 − 0,6 = 0,4.", "خلاصة: بما أن p + q = 1 فإن q = 1 − 0,6 = 0,4."],
  ["Pas de sélection.", "L'équilibre de Hardy-Weinberg suppose l'absence de sélection naturelle."],
  ["لا انتخاب.", "خلاصة: يفترض توازن هاردي-واينبرغ غياب الانتخاب الطبيعي والطفرات والهجرة."],
  ["$p^2$.", "À l'équilibre, la fréquence des homozygotes AA est p².", "خلاصة: في توازن هاردي-واينبرغ يكون تردد متماثلي اللواقح AA هو p²."],
  ["Non spécifique.", "L'immunité innée est non spécifique : elle agit contre tout antigène sans mémoire."],
  ["غير نوعية.", "خلاصة: المناعة الفطرية غير نوعية وتشكل خط الدفاع الأول دون ذاكرة مناعية."],
  ["Lymphocytes B.", "Les lymphocytes B se différencient en plasmocytes qui produisent les anticorps."],
  ["اللمفاويات B.", "خلاصة: تنتج الأجسام المضادة اللمفاويات B بعد تمايزها إلى بلازموسيتات."],
  ["الذاكرة المناعية.", "خلاصة: يعتمد التلقيح على الذاكرة المناعية التي تجعل الاستجابة الثانية أسرع وأقوى."],
  ["العقل والحرية.", "خلاصة: يتميز الشخص بالعقل والحرية والقدرة على تحمل المسؤولية."],
  ["الوعي.", "خلاصة: حسب لوك تقوم الهوية الشخصية على الوعي والذاكرة اللذين يضمنان استمرار الذات."],
  ["غاية في ذاته.", "خلاصة: يرى كانت أن الإنسان غاية في ذاته وليس مجرد وسيلة."],
  ["معرفة وعي الآخر.", "خلاصة: مشكلة الغير عند الفلاسفة تتعلق بإمكان معرفة وعي الآخر رغم اختلافه."],
  ["اعتراف الغير.", "خلاصة: يرى هيغل أن الوعي بالذات لا يتحقق في عزلة، بل يحتاج إلى اعتراف وعي آخر (الغير) به."],
  ["المسؤولية.", "خلاصة: يؤكد ليفيناس أن مواجهة الغير تفرض على الذات مسؤولية أخلاقية قبله."],
  ["حرب الكل ضد الكل.", "خلاصة: يصف هوبز حالة الطبيعة بأنها حرب الكل ضد الكل، فيلزمها عقد اجتماعي."],
  ["السلطة.", "خلاصة: تميز أرندت بين العنف كأداة قهر والسلطة كفعل جماعي مشترك."],
  ["احتكار العنف المشروع.", "خلاصة: يرى ماكس فيبر أن الدولة تمتلك احتكار العنف المشروع في مجال ترابي معين."],
  ["الفضيلة.", "خلاصة: يربط أرسطو السعادة بممارسة الفضيلة التي تحقق الكمال الإنساني."],
  ["اللذة.", "خلاصة: يقوم مذهب اللذة على اعتبار اللذة غاية الحياة الأخلاقية."],
  ["زيادة القدرة على الفعل.", "خلاصة: يرى سبينوزا أن السعادة تكمن في زيادة القدرة على الفعل والمعرفة."],
  ["Genre voltairien.", "Candide est un conte philosophique où Voltaire critique l'optimisme de Leibniz."],
  ["نوع فولتير.", "خلاصة: كانديد حكاية فلسفية يسخر فيها فولتير من التفاؤل المطلق."],
  ["Ironie et satire.", "Le registre dominant de Candide est satirique : Voltaire use de l'ironie contre l'optimisme."],
  ["كل شيء للأفضل", "خلاصة: يدافع بانغلوس عن التفاؤل الليبنيزي القائل إن كل شيء في أفضل العوالم."],
  ["سخرية من التفاؤل.", "خلاصة: ينتقد فولتير التفاؤل الأعمى لأن الواقع مليء بالكوارث والحروب."],
  ["ironie et satire.", "خلاصة: السجل السائد في كانديد هو السخرية من التفاؤل الأعمى."],
  ["Leitmotiv.", "خلاصة: شعار بانغلوس المتكرر هو «كل شيء للأفضل في أفضل العوالم»."],
  ["Khair-Eddine.", "L'œuvre est un roman maghrébin contemporain de Mohammed Khair-Eddine.", "خلاصة: العمل رواية مغاربية معاصرة لمحمد خير الدين."],
  ["Auteur marocain.", "L'auteur est le romancier marocain Mohammed Khair-Eddine."],
  ["Région de Tafraout.", "Le cadre spatial est le sud du Maroc, autour de Tafraout."],
  ["Conditions de vie.", "Le thème central est la pauvreté et le choc entre tradition et modernité."],
  ["Misère et émotion.", "Le registre dominant est pathétique : la misère suscite la compassion du lecteur."],
  ["كاتب مغربي.", "خلاصة: المؤلف هو الروائي المغربي محمد خير الدين."],
  ["منطقة Tafraout.", "خلاصة: الإطار المكاني هو جنوب المغرب بمنطقة تافراوت."],
  ["ظروف المعيشة.", "خلاصة: الموضوع المركزي هو الفقر والصراع بين التقليد والحداثة."],
  ["بؤس وانفعال.", "خلاصة: السجل السائد مأساوي مؤثر لأنه يصور البؤس ويستدر عاطفة القارئ."],
  ["Réalisme balzacien.", "Le Père Goriot est un roman réaliste qui appartient à la Comédie humaine de Balzac."],
  ["Comédie humaine.", "Honoré de Balzac est l'auteur du Père Goriot, intégré à La Comédie humaine."],
  ["Rastignac.", "Eugène de Rastignac est le jeune ambitieux venu de province pour réussir à Paris.", "خلاصة: أوجين دي راستينياك شخصية طموحة قادمة من الأرياف لتحقيق النجاح في باريس."],
  ["Société parisienne.", "Le thème central est l'argent et l'ambition dans la société parisienne du XIXe siècle."],
  ["Pension parisienne.", "Le lieu principal est la pension Vauquer, où se croisent les destins des pensionnaires."],
  ["المجتمع الباريسي.", "خلاصة: الموضوع المركزي هو المال والطموح في المجتمع الباريسي خلال القرن التاسع عشر."],
  ["نزل باريسي.", "خلاصة: المكان الرئيسي هو نزل فوكييه الذي تجتمع فيه شخصيات الرواية."],
  ["Subordination.", "Le discours indirect utilise la conjonction de subordination « que »."],
  ["التابعي.", "خلاصة: الخطاب غير المباشر يستعمل حرف العطف «أن» لإدماج الكلام في السرد."],
  ["Registre soutenu.", "Le passé simple est un temps littéraire du récit écrit."],
  ["Irréel/souhait.", "Le subjonctif exprime le doute, le souhait ou l'irréel après certaines conjonctions."],
  ["Temps du verbe.", "La concordance des temps règle le temps du verbe dans les propositions subordonnées."],
  ["Citation exacte.", "Le discours rapporté direct utilise les guillemets et conserve les paroles exactes."],
  ["سجل رفيع.", "خلاصة: الماضي البسيط زمن أدبي يستعمل في السرد المكتوب."],
  ["غير real/رغبة.", "خلاصة: صيغة الشرط تعبر عن الشك أو الرغبة أو الافتراض."],
  ["زمن الفعل.", "خلاصة: انسجام الأزمنة يحدد زمن الفعل في الجملة التابعة حسب زمن الجملة الرئيسية."],
  ["اقتباس exact.", "خلاصة: الخطاب المباشر يستعمل علامات الاقتباس وينقل كلام المتكلم حرفيا."],
  ["الأجداث هي القبور.", "خلاصة: خروج الناس من الأجداث يوم القيامة يعني بعثهم من القبور للحساب."],
  ["نزلت في حجة الوداع.", "خلاصة: نزلت آية إكمال الدين في حجة الوداع إعلانا بكمال التشريع الإسلامي."],
  ["الاعتدال بين الإسراف والتقتير.", "خلاصة: الوسطية في الطعام تعني الاعتدال بين الإسراف والتقتير حفاظا على الصحة والمال."],
  ["dim ℝⁿ = n.", "La dimension de ℝ³ est 3 car une base de ℝ³ contient trois vecteurs."],
  ["E(X)=0×1/2+4×1/2=2.", "L'espérance vaut la somme des valeurs pondérées par leurs probabilités : E(X)=2."],
  ["E(X)=np=10×0,3=3.", "Pour une loi binomiale, E(X) = n·p = 10 × 0,3 = 3."],
  ["0,1 / 0,25 = 0,4.", "Par définition, P_A(B) = P(A∩B)/P(A) = 0,1/0,25 = 0,4."],
  ["η = 400/500 = 0,8.", "Le rendement est le rapport puissance utile / puissance absorbée : η = 400/500 = 0,8."],
  ["r = 15/45 = 1/3.", "Le rapport de transmission est r = Z1/Z2 = 15/45 = 1/3."],
  ["220 − 250 = −30.", "Solde = recettes − dépenses = 220 − 250 = −30, soit un déficit de 30 milliards."],
  ["90/120 = 0,75.", "Le taux de couverture = exportations / importations = 90/120 = 75 %."],
  ["Déficit commercial.", "Un solde commercial négatif signifie que les importations dépassent les exportations."],
  ["ذات فاعلة ومتفاعلة.", "خلاصة: موضوع العلوم الإنسانية هو الإنسان فاعلا اجتماعيا وثقافيا ومتفاعلا مع محيطه."],
  ["1956.", "خلاصة: حصل المغرب على استقلاله سنة 1956 بعد نضال الحركة الوطنية والمقاومة."],
  ["ملكية دستورية.", "خلاصة: أرسى دستور 1962 ملكية دستورية مع فصل السلط وتحديد صلاحيات الملك."],
  ["1975.", "خلاصة: انطلقت المسيرة الخضراء سنة 1975 لاسترجاع الصحراء المغربية."],
  ["توحيد التراب.", "خلاصة: قاد الاستقلال سنة 1956 إلى مسار استكمال وحدة المغرب الترابية."],
  ["دولتان مهيمنتان.", "خلاصة: القطبية الثنائية تعني هيمنة دولتين عظميين هما الولايات المتحدة والاتحاد السوفيتي."],
  ["1961.", "خلاصة: شهد سنة 1961 بناء جدار برلين وتأسيس حركة عدم الانحياز في مؤتمر بلغراد."],
  ["1991.", "خلاصة: تفكك الاتحاد السوفيتي سنة 1991 وأنهى القطبية الثنائية."],
  ["1949.", "خلاصة: تأسس حلف الناتو سنة 1949 في إطار الحرب الباردة."],
  ["1962.", "خلاصة: وقعت أزمة الصواريخ في كوبا سنة 1962، واستقلت الجزائر في السنة نفسها."],
  ["1947.", "خلاصة: حصلت الهند على استقلالها سنة 1947 بعد نضال غاندي وحركة الاستقلال."],
  ["1955.", "خلاصة: انعقد مؤتمر باندونغ سنة 1955 وأسس حركة عدم الانحياز."],
  ["سنة إفريقيا.", "خلاصة: سُميت سنة 1960 سنة إفريقيا لاستقلال معظم الدول الإفريقية فيها."],
  ["وسط.", "خلاصة: تمتد سلسلة جبال الأطلس في وسط المغرب وتشكل حاجزا مناخيا بين الشمال والجنوب."],
  ["الدار البيضاء.", "خلاصة: الدار البيضاء أكبر مدينة مغربية من حيث السكان والنشاط الاقتصادي."],
  ["الفوسفاط.", "خلاصة: يعد المغرب من أكبر منتجي ومصدري الفوسفاط في العالم."],
  ["إفريقيا.", "خلاصة: يقع المغرب في شمال غرب إفريقيا على واجهتين بحريتين."],
  ["متوسطي.", "خلاصة: يسود المناخ المتوسطي ساحل البحر الأبيض المتوسط بالمغرب."],
  ["f(3)=6-5=1", "On remplace x par 3 dans f(x)=2x−5 : f(3)=2×3−5=1."],
  ["2^4 = 16", "Le nombre de parties d'un ensemble à 4 éléments est 2^4 = 16."],
  ["120 / 200 = 60", "La part des capitaux propres est 120/200 = 60 % de l'actif total."],
];

function fixTakeaway(explain: string, answer: string, question: string): string {
  const value = (explain || "").trim();
  if (!isBadConclusion(value, answer)) return value;
  const arabic = /[\u0600-\u06FF]/.test(question) && !/[A-Za-z]/.test(question.replace(/\$[^$]*\$/g, ""));
  const rule = TAKEAWAY_RULES.find(([match]) => value.includes(match));
  if (!rule) return value;
  const [, main, ar] = rule;
  return arabic && ar ? ar : main;
}

function repairMixedLanguage(question: Question): Question {
  const qIsLatin = /[A-Za-z]/.test(question.q) && !/[\u0600-\u06FF]/.test(question.q);
  if (!qIsLatin) return question;
  const fix = (value: string) =>
    value
      .replace(/E°\(الكاثود\)/g, "E°(cathode)")
      .replace(/E°\(الأنود\)/g, "E°(anode)")
      .replace(/\(الكاثود\)/g, "(cathode)")
      .replace(/\(الأنود\)/g, "(anode)");
  return {
    ...question,
    options: question.options.map(fix),
    explain: fix(question.explain),
  };
}

function repairQuestion(question: Question, replacement: Question | undefined): Question {
  let out: Question = {
    q: question.q,
    options: [...question.options],
    answer: question.answer,
    explain: question.explain,
  };
  if (isTemplateQuestion(out.q) || isTemplateExplanation(out.explain)) {
    if (replacement) {
      out = { ...replacement, options: [...replacement.options] };
    }
  }
  out = repairMixedLanguage(out);
  out.explain = fixTakeaway(out.explain, out.options[out.answer] || "", out.q);
  out.q = repairText(out.q);
  out.options = out.options.map(repairText);
  out.explain = repairText(out.explain);
  return out;
}

export type RepairStats = {
  templateQuestionsReplaced: number;
  takeawaysRewritten: number;
  textArtifactsFixed: number;
};

/** Repair the whole lesson bank once at module load; verify-content guards the result. */
export function repairLessonBank(lessons: Lesson[]): RepairStats {
  const stats: RepairStats = {
    templateQuestionsReplaced: 0,
    takeawaysRewritten: 0,
    textArtifactsFixed: 0,
  };
  for (const lesson of lessons) {
    const replacements = TEMPLATE_REPLACEMENTS[lesson.slug] || [];
    let replacementIndex = 0;
    const process = (question: Question): Question => {
      const beforeQ = question.q;
      const beforeExplain = question.explain;
      const beforeOptions = question.options.join("|");
      const wasTemplate = isTemplateQuestion(question.q) || isTemplateExplanation(question.explain);
      const replacement = wasTemplate ? replacements[replacementIndex++] : undefined;
      if (wasTemplate && replacement) stats.templateQuestionsReplaced++;
      const fixed = repairQuestion(question, replacement);
      if (fixed.explain !== beforeExplain && !wasTemplate) stats.takeawaysRewritten++;
      if (
        fixed.q !== beforeQ ||
        fixed.explain !== beforeExplain ||
        fixed.options.join("|") !== beforeOptions
      ) {
        if (!wasTemplate) stats.textArtifactsFixed++;
      }
      return fixed;
    };

    lesson.chunks = lesson.chunks.map((chunk) => {
      const next = { ...chunk, checkpoint: process(chunk.checkpoint) };
      if (chunk.ar?.checkpoint) {
        next.ar = { ...chunk.ar, checkpoint: process(chunk.ar.checkpoint) };
      }
      return next;
    });
    lesson.extra = (lesson.extra || []).map(process);
    if (lesson.extraAr) lesson.extraAr = lesson.extraAr.map(process);
  }
  return stats;
}

/** True when a question is safe to show as a flashcard. */
export function isUsableFlashcardQuestion(question: Question): boolean {
  if (!question?.q?.trim() || !question?.explain?.trim()) return false;
  if (!Array.isArray(question.options) || question.options.length !== 4) return false;
  if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= 4) return false;
  if (isTemplateQuestion(question.q) || isBadConclusion(question.explain, question.options[question.answer])) {
    return false;
  }
  if (hasBadUnicode(question.q, question.explain, ...question.options)) return false;
  return true;
}

export const REPAIR_STATS_PLACEHOLDER = { templateQuestionsReplaced: 0, takeawaysRewritten: 0, textArtifactsFixed: 0 };
