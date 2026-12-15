import type { MockExam } from "../types";

// Bac Blanc — sujet d'entraînement avec corrigé détaillé (barème officiel).
// Un Bac Blanc par filière et par niveau, en plus des annales 2022-2024.
// - SM / SE / SGC : français uniquement.
// - Lettres (LSH + 1ère Bac) : arabe uniquement (aucun caractère latin).
// - PC / SVT : version française + version arabe (خيار عربي) sur chaque question.
export const BAC_BLANC_EXAMS: MockExam[] = [
  // ---------- Sciences Mathématiques (français) ----------
  {
    id: "math-sm-bacblanc",
    subject: "math",
    levels: ["2bac"],
    tracks: ["sm"],
    kind: "bacblanc",
    title: { fr: "Mathématiques SM · Bac Blanc (corrigé)", ar: "الرياضيات · باك أبيض (علوم رياضية)", dar: "Maths SM · Bac Blanc" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 7. Épreuve d'entraînement en français. Chaque exercice est noté sur le barème indiqué.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Exercice 1 (7 pts) — Arithmétique.** On considère l'équation $21x + 14y = 7$ dans $\mathbb{Z}^2$.

1. Montrer que l'équation admet des solutions.
2. Résoudre complètement l'équation dans $\mathbb{Z}^2$.`,
        solution: String.raw`**Barème :** pgcd et condition 2 pts · solution particulière 2 pts · solutions générales 3 pts.

1. $\text{pgcd}(21,14)=7$ et $7\mid 7$ : l'équation admet des solutions (Bézout).
2. Une solution particulière : $x_0=1,\ y_0=-1$ car $21-14=7$.
   Solutions : $x = 1+2k,\ y = -1-3k,\ k\in\mathbb{Z}$ (on divise par 7 : $3x+2y=1$).

> Réflexe : diviser par le pgcd avant Bézout.`,
      },
      {
        points: 7,
        prompt: String.raw`**Exercice 2 (7 pts) — Analyse.** Soit $f(x)=x e^{-x}$ sur $\mathbb{R}$.

1. Calculer $f'(x)$ et dresser le tableau de variations.
2. Calculer $\lim_{x\to+\infty} f(x)$ et en déduire la limite de la suite $(n e^{-n})$.`,
        solution: String.raw`**Barème :** dérivée 2 pts · variations 2 pts · limite 3 pts.

1. $f'(x)=(1-x)e^{-x}$. $f$ croît sur $]-\infty,1]$ puis décroît sur $[1,+\infty[$ ; maximum $f(1)=1/e$.
2. $\lim_{x\to+\infty} x e^{-x}=0$ (par croissance comparée). Donc $(n e^{-n})\to 0$.

> La limite $x e^{-x}\to0$ est un résultat de « formes indéterminées » à connaître par cœur.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 3 (6 pts) — Probabilités.** Une urne contient 3 boules rouges et 2 boules bleues. On tire deux boules sans remise.

1. Calculer la probabilité d'obtenir deux boules rouges.
2. Calculer la probabilité d'obtenir deux boules de même couleur.`,
        solution: String.raw`**Barème :** deux rouges 3 pts · même couleur 3 pts.

1. $P(RR)=\dfrac{3}{5}\times\dfrac{2}{4}=\dfrac{6}{20}=\dfrac{3}{10}$.
2. $P(\text{même couleur})=\dfrac{3}{10}+\dfrac{2}{5}\times\dfrac{1}{4}=\dfrac{3}{10}+\dfrac{1}{10}=\dfrac{2}{5}$.

> Sans remise : le deuxième tirage se fait sur l'urne réduite.`,
      },
    ],
  },
  {
    id: "pc-sm-bacblanc",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["sm"],
    kind: "bacblanc",
    title: { fr: "Physique-Chimie SM · Bac Blanc (corrigé)", ar: "الفيزياء والكيمياء · باك أبيض (علوم رياضية)", dar: "PC SM · Bac Blanc" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 4. Épreuve d'entraînement en français.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Chimie (7 pts).** On dose $V_a=25\,\text{mL}$ d'acide éthanoïque par $C_b=0{,}1\,\text{mol/L}$ de soude. Équivalence : $V_b=15\,\text{mL}$.

1. Écrire l'équation.
2. Calculer $C_a$.`,
        solution: String.raw`**Barème :** équation 2 pts · calcul 3 pts · pH 2 pts.

1. $CH_3COOH + OH^- \rightarrow CH_3COO^- + H_2O$.
2. $C_aV_a=C_bV_b$ donc $C_a=\dfrac{0{,}1\times15}{25}=0{,}06\,\text{mol/L}$.
3. Le produit est l'éthanoate de sodium (base faible) : $pH>7$.

> À l'équivalence d'un acide faible et d'une base forte, $pH>7$.`,
      },
      {
        points: 7,
        prompt: String.raw`**Physique (7 pts).** Un pendule simple de longueur $l=1\,\text{m}$ oscille dans le champ $g=10\,\text{m/s}^2$.

1. Calculer sa période propre.
2. Calculer la fréquence.`,
        solution: String.raw`**Barème :** période 4 pts · fréquence 3 pts.

1. $T=2\pi\sqrt{l/g}=2\pi\sqrt{0{,}1}\approx2{,}0\,\text{s}$.
2. $f=1/T\approx0{,}5\,\text{Hz}$.

> Pour les petites oscillations, $T$ ne dépend ni de la masse ni de l'amplitude.`,
      },
      {
        points: 6,
        prompt: String.raw`**Physique (6 pts).** Une onde de fréquence $f=340\,\text{Hz}$ se propage à $v=340\,\text{m/s}$.

1. Calculer la longueur d'onde.
2. La source émet $680$ oscillations : combien de temps dure l'émission ?`,
        solution: String.raw`**Barème :** $\lambda$ 3 pts · durée 3 pts.

1. $\lambda=v/f=1\,\text{m}$.
2. $\Delta t=N/f=680/340=2\,\text{s}$.

> Toujours vérifier l'ordre de grandeur : $\lambda$ de l'ordre du mètre ici.`,
      },
    ],
  },
  {
    id: "si-smb-bacblanc",
    subject: "si",
    levels: ["2bac"],
    tracks: ["sm"],
    kind: "bacblanc",
    title: { fr: "Sciences de l'Ingénieur SM-B · Bac Blanc (corrigé)", ar: "علوم المهندس · باك أبيض (علوم رياضية ب)", dar: "SI SM-B · Bac Blanc" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 5 (SM-B). Épreuve d'entraînement en français.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Exercice 1 (7 pts) — Chaîne d'énergie.** Un système comporte : alimentation ($\eta_1=0{,}9$), distribution ($\eta_2=0{,}8$), conversion moteur ($\eta_3=0{,}95$). Puissance absorbée : $2\,\text{kW}$.

1. Nommer les quatre fonctions de la chaîne d'énergie.
2. Calculer le rendement global et la puissance utile.`,
        solution: String.raw`**Barème :** fonctions 3 pts · rendement 2 pts · puissance 2 pts.

1. Alimenter, distribuer, convertir, transmettre.
2. $\eta=0{,}9\times0{,}8\times0{,}95=0{,}684$ (68,4 %). $P_u=0{,}684\times2000=1368\,\text{W}$.

> Le rendement global est le produit des rendements partiels.`,
      },
      {
        points: 7,
        prompt: String.raw`**Exercice 2 (7 pts) — Mécanique.** Un solide de masse $m=2\,\text{kg}$ glisse sans frottement sur un plan incliné d'angle $\alpha=30°$ ($g=10\,\text{m/s}^2$).

1. Calculer l'accélération.
2. Calculer la vitesse après $3\,\text{s}$ (départ du repos).`,
        solution: String.raw`**Barème :** accélération 4 pts · vitesse 3 pts.

1. $a=g\sin\alpha=10\times0{,}5=5\,\text{m/s}^2$.
2. $v=at=5\times3=15\,\text{m/s}$.

> Sans frottement, seule la composante du poids parallèle au plan accélère le solide.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 3 (6 pts) — Automatique.** On donne la fonction de transfert $H(p)=\dfrac{1}{1+0{,}5p}$.

1. Donner le gain statique et la constante de temps.
2. Quelle est la réponse à un échelon d'amplitude 2 en régime permanent ?`,
        solution: String.raw`**Barème :** paramètres 3 pts · régime permanent 3 pts.

1. Gain statique $K=1$, constante de temps $\tau=0{,}5\,\text{s}$.
2. En régime permanent, $y=K\times2=2$.

> En régime permanent, $H(0)$ donne le gain : ici $H(0)=1$.`,
      },
    ],
  },
  // ---------- Sciences Physiques PC (BIOF + خيار عربي) ----------
  {
    id: "pc-bacblanc",
    subject: "pc",
    levels: ["2bac"],
    tracks: ["pc"],
    kind: "bacblanc",
    title: { fr: "Physique-Chimie PC · Bac Blanc (corrigé)", ar: "الفيزياء والكيمياء · باك أبيض (علوم فيزيائية)", dar: "PC · Bac Blanc" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 7. Bac Blanc d'entraînement en français (BIOF). Version arabe خيار عربي disponible via l'option arabe.",
    questions: [
      {
        points: 8,
        prompt: String.raw`**Exercice 1 (8 pts) — Modulation d'amplitude.** Un émetteur utilise une porteuse $u_p(t)=10\cos(2\pi\times10^5 t)$ modulée par un signal $s(t)=2\cos(2\pi\times10^3 t)$. Indice de modulation $m=0{,}6$.

1. Écrire l'expression du signal modulé.
2. Calculer la largeur de bande.`,
        solution: String.raw`**Barème :** expression 4 pts · bande 4 pts.

1. $u(t)=U_p\left[1+m\cos(2\pi f_s t)\right]\cos(2\pi f_p t)$ avec $U_p=10\,\text{V}$, $m=0{,}6$, $f_s=1\,\text{kHz}$, $f_p=100\,\text{kHz}$.
2. Bande $=2f_s=2\,\text{kHz}$.

> La modulation d'amplitude crée deux fréquences latérales $f_p\pm f_s$.`,
        questionAr: String.raw`**تمرين 1 (8 نقاط) — تضمين الوسع.** يستعمل مرسل حاملة $u_p(t)=10\cos(2\pi\times10^5 t)$ مضمّنة بإشارة $s(t)=2\cos(2\pi\times10^3 t)$. معامل التضمين $m=0{,}6$.

1. اكتب تعبير الإشارة المضمّنة.
2. احسب عرض النطاق.`,
        correctionAr: String.raw`**سلم التنقيط:** التعبير 4 ن · عرض النطاق 4 ن.

1. $u(t)=U_p\left[1+m\cos(2\pi f_s t)\right]\cos(2\pi f_p t)$ حيث $U_p=10\,\text{V}$ و$m=0{,}6$ و$f_s=1\,\text{kHz}$ و$f_p=100\,\text{kHz}$.
2. عرض النطاق $=2f_s=2\,\text{kHz}$.

> يخلق تضمين الوسع ترددين جانبيين $f_p\pm f_s$.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 2 (6 pts) — Chute avec frottements.** Une bille tombe dans un fluide visqueux. La force de frottement vaut $f=kv$ avec $k=0{,}4\,\text{N·s/m}$. Masse $m=0{,}2\,\text{kg}$, $g=10\,\text{m/s}^2$.

1. Écrire la deuxième loi de Newton.
2. Calculer la vitesse limite.`,
        solution: String.raw`**Barème :** loi 3 pts · vitesse limite 3 pts.

1. $m\dfrac{dv}{dt}=mg-kv$.
2. À la limite, $\dfrac{dv}{dt}=0$ donc $v_{lim}=mg/k=0{,}2\times10/0{,}4=5\,\text{m/s}$.

> La vitesse limite est atteinte quand la résultante des forces s'annule.`,
        questionAr: String.raw`**تمرين 2 (6 نقاط) — السقوط مع الاحتكاكات.** تسقط كرة في مائع لزج. قوة الاحتكاك $f=kv$ حيث $k=0{,}4\,\text{N·s/m}$. الكتلة $m=0{,}2\,\text{kg}$ و$g=10\,\text{m/s}^2$.

1. اكتب القانون الثاني لنيوتن.
2. احسب السرعة الحدّية.`,
        correctionAr: String.raw`**سلم التنقيط:** القانون 3 ن · السرعة الحدّية 3 ن.

1. $m\dfrac{dv}{dt}=mg-kv$.
2. عند الحدّ $\dfrac{dv}{dt}=0$ إذن $v_{lim}=mg/k=0{,}2\times10/0{,}4=5\,\text{m/s}$.

> تُبلغ السرعة الحدّية عندما تنعدم محصلة القوى.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 3 (6 pts) — Pollution et radioactivité.** Un échantillon de $^{14}C$ a une demi-vie $t_{1/2}=5730$ ans. Sa masse initiale est $m_0=2\,\text{g}$.

1. Calculer la constante $\lambda$.
2. Quelle masse reste-t-il après $11460$ ans ?`,
        solution: String.raw`**Barème :** $\lambda$ 3 pts · masse 3 pts.

1. $\lambda=\dfrac{\ln2}{t_{1/2}}=\dfrac{0{,}693}{5730}\approx1{,}21\times10^{-4}\,\text{an}^{-1}$.
2. $11460=2\,t_{1/2}$ donc $m=m_0/4=0{,}5\,\text{g}$.

> Compter le nombre de demi-vies écoulées avant tout calcul.`,
        questionAr: String.raw`**تمرين 3 (6 نقاط) — التلوث والنشاط الإشعاعي.** لعيّنة من $^{14}C$ نصف عمر $t_{1/2}=5730$ سنة. كتلتها الابتدائية $m_0=2\,\text{g}$.

1. احسب الثابت $\lambda$.
2. ما الكتلة المتبقية بعد $11460$ سنة؟`,
        correctionAr: String.raw`**سلم التنقيط:** $\lambda$ ثلاث نقاط · الكتلة 3 ن.

1. $\lambda=\dfrac{\ln2}{t_{1/2}}=\dfrac{0{,}693}{5730}\approx1{,}21\times10^{-4}\,\text{an}^{-1}$.
2. $11460=2\,t_{1/2}$ إذن $m=m_0/4=0{,}5\,\text{g}$.

> احسب عدد أنصاف الأعمار المنقضية قبل أي حساب.`,
      },
    ],
  },
  // ---------- SVT (BIOF + خيار عربي) ----------
  {
    id: "svt-bacblanc",
    subject: "svt",
    levels: ["2bac"],
    tracks: ["svt"],
    kind: "bacblanc",
    title: { fr: "SVT · Bac Blanc (corrigé)", ar: "علوم الحياة والأرض · باك أبيض", dar: "SVT · Bac Blanc" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 7. Bac Blanc d'entraînement en français (BIOF).",
    questions: [
      {
        points: 8,
        prompt: String.raw`**Exercice 1 (8 pts) — Immunologie.** Expliquez pourquoi la réponse immunitaire secondaire est plus rapide et plus intense que la réponse primaire, en citant le rôle des cellules mémoire.`,
        solution: String.raw`**Barème :** cellules mémoire 3 pts · mécanisme 3 pts · principe vaccinal 2 pts.

Lors du premier contact, les lymphocytes B et T spécifiques se différencient en cellules effectrices **et** en cellules mémoire. Au second contact, ces cellules mémoire reconnaissent immédiatement l'antigène : la production d'anticorps est rapide, abondante et durable. C'est le principe du vaccin.

> Mots attendus : mémoire immunitaire, spécificité, anticorps.`,
        questionAr: String.raw`**تمرين 1 (8 نقاط) — الاستجابة المناعية.** اشرح لماذا تكون الاستجابة المناعية الثانوية أسرع وأقوى من الاستجابة الأولية، مع ذكر دور الخلايا الذاكرة.`,
        correctionAr: String.raw`**سلم التنقيط:** الخلايا الذاكرة 3 ن · الآلية 3 ن · مبدأ التلقيح 2 ن.

عند أول اتصال، تتمايز اللمفاويات المتخصصة إلى خلايا فعالة وإلى خلايا ذاكرة. وعند الاتصال الثاني، تتعرف الخلايا الذاكرة فوراً على المستضد، فيكون إنتاج الأضداد سريعاً وغزيراً ودائماً. وهذا هو مبدأ التلقيح.

> الكلمات المتوقعة: ذاكرة مناعية، خصوصية، أضداد.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 2 (6 pts) — Génétique des populations.** Dans une population, la fréquence de l'allèle récessif $a$ est $q=0{,}2$. Calculer les fréquences géniques selon Hardy-Weinberg ($p+q=1$, $p^2+2pq+q^2=1$).`,
        solution: String.raw`**Barème :** $p$ 2 pts · génotypes 4 pts.

$p=1-q=0{,}8$. Donc $p^2=0{,}64$ (homozygotes dominants), $2pq=0{,}32$ (hétérozygotes), $q^2=0{,}04$ (homozygotes récessifs).

> Vérifier que la somme vaut 1 : $0{,}64+0{,}32+0{,}04=1$.`,
        questionAr: String.raw`**تمرين 2 (6 نقاط) — علم وراثة السكان.** في سكان ما، تواتر الأليل المتنحي $a$ هو $q=0{,}2$. احسب التواترات الوراثية وفق نموذج هاردي-فاينبرغ ($p+q=1$ و$p^2+2pq+q^2=1$).`,
        correctionAr: String.raw`**سلم التنقيط:** $p$ نقطتان · الأنماط الوراثية 4 ن.

$p=1-q=0{,}8$. إذن $p^2=0{,}64$ (متماثلا اللواقح السائد)، و$2pq=0{,}32$ (مختلفا اللواقح)، و$q^2=0{,}04$ (متماثلا اللواقح المتنحي).

> تحقق من أن المجموع يساوي 1: $0{,}64+0{,}32+0{,}04=1$.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 3 (6 pts) — Communication nerveuse.** Décrivez le trajet du message nerveux lors du réflexe myotatique (récepteur, voies, centre, effecteur).`,
        solution: String.raw`**Barème :** récepteur 1 pt · voie sensitive 2 pts · centre 1 pt · voie motrice et effecteur 2 pts.

Le stimulus étire le muscle → fuseau neuromusculaire (récepteur) → neurone sensitif → ganglion rachidien → corne postérieure de la moelle épinière → motoneurone → plaque motrice → contraction.

> Ne confonds pas réflexe myotatique (moelle) et réflexe conditionné (cerveau).`,
        questionAr: String.raw`**تمرين 3 (6 نقاط) — التواصل العصبي.** صِف مسار السيالة العصبية في المنعكس العضلي (المستقبل، المسالك، المركز، العضو المنفذ).`,
        correctionAr: String.raw`**سلم التنقيط:** المستقبل 1 ن · المسلك الحسي 2 ن · المركز 1 ن · المسلك الحركي والعضو المنفذ 2 ن.

المؤثر يمط العضلة ← المغزل العصبي العضلي (مستقبل) ← عصبون حسي ← العقدة الشوكية ← القرن الخلفي للنخاع الشوكي ← عصبون حركي ← الصفيحة الحركية ← تقلص.

> لا تخلط بين المنعكس العضلي (النخاع) والمنعكس الشرطي (الدماغ).`,
      },
    ],
  },
  // ---------- Économie & Gestion (français) ----------
  {
    id: "eco-bacblanc",
    subject: "eco",
    levels: ["2bac"],
    tracks: ["eco"],
    kind: "bacblanc",
    title: { fr: "Économie Générale · Bac Blanc (corrigé)", ar: "الاقتصاد العام · باك أبيض", dar: "Éco Générale · Bac Blanc" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 6 (SE/SGC). Épreuve d'entraînement en français.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts) — Agrégats.** Une économie produit pour $1200$ avec des consommations intermédiaires de $500$. Les revenus nets de facteurs versés à l'étranger sont $40$. La population est de $12$ millions.

1. Calculer la valeur ajoutée puis le PIB.
2. Calculer le PNB et le PIB par habitant.`,
        solution: String.raw`**Barème :** VA et PIB 4 pts · PNB et PIB/hab 3 pts.

1. $VA=1200-500=700$ ; $\text{PIB}=700$.
2. $\text{PNB}=700-40=660$. PIB/habitant $=700/12\approx58{,}3$.

> PIB (territoire) → PNB (ressortissants) : soustraire les revenus versés à l'étranger.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts) — Politique monétaire.** La banque centrale veut relancer la demande. Indiquez deux instruments de la politique monétaire expansive et leur effet sur le crédit et l'investissement.`,
        solution: String.raw`**Barème :** deux instruments 4 pts · effets 3 pts.

Baisse du taux directeur (crédit moins cher) et baisse du coefficient de réserves obligatoires (plus de liquidités pour les banques). Le crédit augmente, l'investissement et la consommation sont stimulés.

> Politique expansive = relancer ; restrictive = freiner l'inflation.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts) — Commerce extérieur.** Définissez la balance commerciale et expliquez ce que signifie un déficit commercial pour un pays.`,
        solution: String.raw`**Barème :** définition 2 pts · signification 2 pts · conséquence 2 pts.

La balance commerciale = exportations − importations de biens. Un déficit chronique signifie que le pays importe plus qu'il n'exporte : il s'endette ou perd des devises, ce qui peut fragiliser sa monnaie.

> Distinguer balance commerciale (biens) de balance des paiements (ensemble).`,
      },
    ],
  },
  {
    id: "compta-bacblanc",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    kind: "bacblanc",
    title: { fr: "Comptabilité (SGC) · Bac Blanc (corrigé)", ar: "المحاسبة · باك أبيض (تسيير محاسبي ومالي)", dar: "Compta SGC · Bac Blanc" },
    durationMin: 180,
    totalPoints: 20,
    instructionsFr: "Durée : 3 heures — Coefficient : 6 (SGC). Épreuve d'entraînement en français.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Exercice 1 (7 pts) — Amortissement.** Le 1er juillet N, une entreprise achète un matériel à $240\,000$ DH (HT), durée d'utilité 4 ans, amortissement linéaire.

1. Calculer le taux et la dotation annuelle pleine.
2. Calculer la dotation de l'exercice N et la VNA au 31/12/N.`,
        solution: String.raw`**Barème :** taux 2 pts · dotation pleine 2 pts · dotation N et VNA 3 pts.

1. Taux $=100/4=25\%$. Dotation pleine $=240\,000\times25\%=60\,000$ DH.
2. Mise en service le 01/07 : 6 mois. Dotation N $=60\,000\times6/12=30\,000$ DH. VNA $=240\,000-30\,000=210\,000$ DH.

> Compter les mois d'utilisation réelle la première année.`,
      },
      {
        points: 7,
        prompt: String.raw`**Exercice 2 (7 pts) — Provisions.** Une créance client de $60\,000$ DH est douteuse ; on estime la perte probable à $25\%$.

1. Calculer la provision.
2. Passer l'écriture au 31/12/N et indiquer l'effet sur le résultat.`,
        solution: String.raw`**Barème :** calcul 3 pts · écriture 3 pts · effet 1 pt.

1. Provision $=60\,000\times25\%=15\,000$ DH.
2. 6594 Dotations aux provisions pour créances douteuses 15 000 / 3942 Provisions pour créances douteuses 15 000. Le résultat baisse de 15 000 DH.

> La provision ne supprime pas la créance : elle la montre à sa valeur nette probable.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 3 (6 pts) — Analyse financière.** Charges fixes $120\,000$ DH, taux de marge sur coût variable $40\%$.

1. Calculer le seuil de rentabilité en chiffre d'affaires.
2. Si le CA annuel est $400\,000$ DH, calculer le point mort en mois.`,
        solution: String.raw`**Barème :** seuil 3 pts · point mort 3 pts.

1. $SR=\dfrac{120\,000}{0{,}40}=300\,000$ DH.
2. Point mort $=\dfrac{300\,000}{400\,000}\times12=9$ mois (fin septembre).

> Au-delà du seuil, chaque vente supplémentaire dégage un bénéfice.`,
      },
    ],
  },
  {
    id: "eoae-bacblanc",
    subject: "gestion",
    levels: ["2bac"],
    tracks: ["eco"],
    kind: "bacblanc",
    title: { fr: "EOAE · Bac Blanc (corrigé)", ar: "اقتصاد وتنظيم المقاولات · باك أبيض", dar: "EOAE · Bac Blanc" },
    durationMin: 120,
    totalPoints: 20,
    instructionsFr: "Durée : 2 heures — Coefficient : 3 (SE/SGC). Épreuve d'entraînement en français.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Dossier 1 (7 pts).** Une entreprise de services compte 45 salariés répartis entre production, commercial et administration. Le directeur centralise toutes les décisions.

1. Identifier le style de management et la structure.
2. Citer un avantage et un inconvénient de cette centralisation.`,
        solution: String.raw`**Barème :** identification 3 pts · avantage 2 pts · inconvénient 2 pts.

1. Style **autocratique / centralisé**, structure **hiérarchique** (fonctionnelle simple).
2. Avantage : décisions rapides et cohérentes. Inconvénient : surcharge du dirigeant, lenteur dès que l'entreprise grandit.

> Nommer le style ET la structure : les deux sont attendus au barème.`,
      },
      {
        points: 7,
        prompt: String.raw`**Dossier 2 (7 pts).** L'entreprise lance un nouveau produit. Citez trois étapes du plan de lancement et le rôle du service marketing.`,
        solution: String.raw`**Barème :** trois étapes 3 pts · rôle marketing 4 pts.

Étude de marché → fixation du prix et de la distribution → campagne de communication. Le marketing analyse la demande, positionne le produit et suit les ventes.

> Un plan sans étude de marché préalable est incomplet au barème.`,
      },
      {
        points: 6,
        prompt: String.raw`**Dossier 3 (6 pts).** Expliquez la différence entre efficacité et efficience d'une organisation, avec un exemple.`,
        solution: String.raw`**Barème :** définitions 3 pts · exemple 3 pts.

L'efficacité = atteindre l'objectif ; l'efficience = l'atteindre avec le moins de ressources possible. Exemple : produire 1000 pièces (efficace) avec 2 employés au lieu de 5 (efficient).

> Efficace ≠ efficient : le premier vise le résultat, le second le coût.`,
      },
    ],
  },
  // ---------- Lettres & Sciences Humaines (arabe uniquement) ----------
  {
    id: "arabe-lsh-bacblanc",
    subject: "ar",
    levels: ["2bac"],
    tracks: ["lettres"],
    kind: "bacblanc",
    title: { fr: "اللغة العربية · باك أبيض (الآداب والعلوم الإنسانية)", ar: "اللغة العربية · باك أبيض (الآداب والعلوم الإنسانية)" },
    titleAr: "اللغة العربية · الاختبار الأبيض — الدورة العادية (مسلك الآداب والعلوم الإنسانية)",
    durationMin: 180,
    totalPoints: 20,
    instructionsAr: "المدة: ثلاث ساعات — المعامل: 4 — ينجز المترشح الموضوع كاملا على عشرين نقطة وفق العناصر الآتية.",
    questions: [
      {
        points: 7,
        prompt: `**أولا: النص (تجديد الرؤيا الشعرية)**\nاقرأ النص الآتي ثم أجب عن الأسئلة المحاذية:\n«لم يعد الشاعر الحديث يكتفي بوصف الطبيعة ومدح السلطة، بل صار يعبر عن ذاته القلقة ويسائل الواقع الذي يعيش فيه. لقد كسر القصيدة العمودية وحرر الإيقاع من وحدة القافية، فجاءت القصيدة الحرة معبرة عن نبض العصر وتوتراته.»\n\n١) اشرح بتصرف مضمون الفقرة الأولى.\n٢) استخرج من النص خاصتين من خصائص الشعر الحديث كما وردتا فيه.`,
        solution: `**سلم التنقيط:** شرح المضمون 3 ن · الخاصتان 4 ن (نقطان لكل خاصية).\n\n١) انتقل الشاعر من التعبير عن موضوعات تقليدية إلى التعبير عن الذات ومساءلة الواقع.\n٢) من الخصائص: تحرير الإيقاع من وحدة القافية، والتعبير عن القلق الإنساني ونبض العصر.\n\n> تُقبل كل إجابة دقيقة مستندة إلى النص وإن اختلفت صياغتها.`,
      },
      {
        points: 7,
        prompt: `**ثانيا: المؤلفات (ظاهرة الشعر الحديث)**\nكيف تجلت ظاهرة الشعر الحديث في الأدب المغربي والعربي الحديث؟ اكتب فقرة منظمة من عشرة أسطر.`,
        solution: `**سلم التنقيط:** المقدمة 2 ن · العرض 3 ن · الأمثلة 1 ن · الخاتمة 1 ن.\n\nينتظر: مقدمة تمهد للموضوع، ثم عرض يبين تجديد الصورة الشعرية والإيقاع ورفض النموذج القديم، مع مثال دال، ثم خاتمة تركيبية.\n\n> تُمنح النقط للتنظيم وحسن الاستدلال بالأمثلة من النصوص المدروسة.`,
      },
      {
        points: 6,
        prompt: `**ثالثا: اللغة والتعبير**\n١) أعرب كلمة «الذات» في جملة: «يعبر عن ذاته القلقة» (2 ن).\n٢) حدد نوع الصورة البلاغية في: «كسر القصيدة العمودية» وبين أثرها (4 ن).`,
        solution: `**سلم التنقيط:** الإعراب 2 ن · الصورة 4 ن.\n\n١) مضاف إليه مجرور وعلامة جره الكسرة الظاهرة على آخره.\n٢) استعارة مكنية: شبه القصيدة ببناء يُكسر؛ أثرها تجسيد فعل التجديد وتقوية المعنى.\n\n> يجب ذكر نوع الصورة وأثرها معا لنيل النقط كاملة.`,
      },
    ],
  },
  {
    id: "philo-lsh-bacblanc",
    subject: "philo",
    levels: ["2bac"],
    tracks: ["lettres"],
    kind: "bacblanc",
    title: { fr: "الفلسفة · باك أبيض (الآداب والعلوم الإنسانية)", ar: "الفلسفة · باك أبيض (الآداب والعلوم الإنسانية)" },
    titleAr: "الفلسفة · الاختبار الأبيض — الدورة العادية (مسلك الآداب والعلوم الإنسانية)",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr: "المدة: ساعتان — المعامل: 2 — يعالج المترشح الموضوع كاملا على عشرين نقطة وفق عناصر الإجابة الآتية.",
    questions: [
      {
        points: 20,
        prompt: `**السؤال (20 ن).** «هل يمكن للإنسان أن يعيش بلا أخلاق؟» اكتب مقالة فلسفية منظمة.\n\nتنبيه: حدد الإشكال في المقدمة، وعالج الموضوع في محورين على الأقل، واختم بتركيب وخلاصة.`,
        solution: `**سلم التنقيط:** المقدمة 3 ن · العرض 12 ن · الخاتمة 3 ن · اللغة والمراجع 2 ن.\n\n**المقدمة**\n- طرح الموضوع: الأخلاق بوصفها جملة القيم التي تنظم الحياة المشتركة.\n- الإشكال: إذا أمكن العيش بمجرد القانون والمصلحة، فما حاجة الإنسان إلى الأخلاق؟\n- الإعلان عن التصميم.\n\n**١) الأخلاق ضرورة للعيش المشترك**\n- بلزاك أو أرسطو: الإنسان حيوان سياسي لا يعيش إلا في جماعة.\n- الأخلاق تضمن الثقة والاحترام المتبادل.\n- الحد: قد تتعارض الأخلاق أحيانا مع المصلحة الفردية.\n\n**٢) إمكان العيش بلا أخلاق ظاهريا**\n- بعض النزعات ترى أن القانون والمصلحة يكفيان لتنظيم المجتمع.\n- لكن هذا العيش يظل هشا لأنه يفقد الدافع الداخلي للالتزام.\n\n**٣) تركيب**\n- الأخلاق ليست قيدا خارجيا فقط، بل شرط لكرامة الإنسان وإنسانيته.\n- الخلاصة: لا حياة إنسانية كاملة بلا أخلاق.\n\n**الخاتمة**\nالأخلاق ضرورية للعيش المشترك الكريم، ولا يغني عنها القانون وحده.\n\n> تُكسب النقط في إبراز الإشكال ودقة المراجع والتنظيم، لا في الطول.`,
      },
    ],
  },
  {
    id: "hg-lsh-bacblanc",
    subject: "histgeo",
    levels: ["2bac"],
    tracks: ["lettres"],
    kind: "bacblanc",
    title: { fr: "التاريخ والجغرافيا · باك أبيض (الآداب والعلوم الإنسانية)", ar: "التاريخ والجغرافيا · باك أبيض (الآداب والعلوم الإنسانية)" },
    titleAr: "التاريخ والجغرافيا · الاختبار الأبيض — الدورة العادية (مسلك الآداب والعلوم الإنسانية)",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr: "المدة: ساعتان — المعامل: 3 — ينجز المترشح الموضوع كاملا على عشرين نقطة.",
    questions: [
      {
        points: 10,
        prompt: `**الوحدة الأولى: التاريخ (10 ن).**\n«شكلت أزمة 1929 نقطة تحول في تاريخ العلاقات الدولية.»\n\n١) اشرح مضمون الفكرة (4 ن).\n٢) استخرج نتائج الأزمة على الصعيدين الاقتصادي والاجتماعي (6 ن).`,
        solution: `**سلم التنقيط:** الشرح 4 ن · النتائج الاقتصادية 3 ن · النتائج الاجتماعية 3 ن.\n\n١) بدأت الأزمة بانهيار بورصة وول ستريت سنة 1929، ثم انتقلت إلى أوروبا، فغيرت موازين القوى وسياسات الدول.\n٢) اقتصاديا: انهيار الإنتاج والتجارة الدولية وارتفاع الديون. اجتماعيا: بطالة واسعة وفقر، وتصاعد الحركات المتطرفة.\n\n> يجب ربط النتائج الاقتصادية بالاجتماعية في صياغة منظمة.`,
      },
      {
        points: 10,
        prompt: `**الوحدة الثانية: الجغرافيا (10 ن).**\nعرّف مفهوم «العولمة» ثم حلل تجلياتها على الاقتصاد المغربي مع مثالين (5 ن للتعريف، 5 ن للتحليل).`,
        solution: `**سلم التنقيط:** التعريف 5 ن · التحليل 5 ن (نقطان ونصف لكل مثال).\n\nالتعريف: اتساع التبادل التجاري والمالي والثقافي بين الدول وترابط اقتصاداتها.\nالتجليات: اتفاقيات التبادل الحر، استثمارات أجنبية في قطاعات السيارات والطيران، انتشار العلامات التجارية العالمية.\n\n> يُقبل كل مثال دقيق موثق من الواقع المغربي المعاصر.`,
      },
    ],
  },
  // ---------- 1ère Bac Régional : Bac Blanc (tous parcours) ----------
  {
    id: "francais-regional-bacblanc",
    subject: "fr",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    kind: "bacblanc",
    title: {
      fr: "Français · Bac Blanc Régional 1ère Bac — Antigone",
      ar: "الفرنسية · باك أبيض جهوي أولى باك — أنتيغون",
      dar: "Français · Bac Blanc Régional — Antigone",
    },
    titleAr: "الفرنسية · الاختبار الأبيض الجهوي أولى باك — Antigone (جان أنوي)",
    durationMin: 120,
    totalPoints: 20,
    instructionsFr: "Durée : 2 heures — Coefficient : 4. Étude de texte (10 pts) + Production écrite (10 pts).",
    questions: [
      {
        points: 10,
        prompt: `**Texte : Jean Anouilh, *Antigone* (extrait — le face-à-face avec Créon)**

« Antigone — Je ne suis pas là pour être intelligente, je suis là pour te dire non et pour mourir. »

**I. Étude de texte (10 points)**

1. Situez le texte : auteur, œuvre et genre. (1 pt)
2. Qui sont les deux personnages en présence ? Rappelez le lien qui les unit. (1 pt)
3. Relevez deux champs lexicaux opposés dans le passage. (2 pts)
4. Identifiez une figure de style et expliquez son effet. (2 pts)
5. Quelle est la tonalité de ce passage ? Justifiez. (2 pts)
6. Que révèle ce dialogue sur le conflit entre loi humaine et loi morale ? (2 pts)`,
        solution: `**Barème : Étude de texte (10 pts).**

1. Jean Anouilh, *Antigone*, tragédie moderne (pièce de théâtre).
2. Antigone et Créon, son oncle et roi de Thèbes.
3. Champ de la mort (« mourir », « non ») opposé au champ du pouvoir (« roi », « loi »).
4. Antigone : opposition paratactique — effet de fermeté et de refus absolu.
5. Tonalité tragique et polémique : affrontement des valeurs, issue funeste annoncée.
6. Créon incarne la loi des hommes ; Antigone défend une loi morale supérieure (devoir fraternel). Le conflit illustre la tragédie du devoir.

> Au barème, chaque réponse doit citer le texte.`,
      },
      {
        points: 10,
        prompt: `**II. Production écrite (10 points)**

Sujet : À votre avis, faut-il toujours obéir aux lois, même lorsqu'elles paraissent injustes ? Vous rédigerez un paragraphe argumentatif d'une dizaine de lignes, avec une introduction, deux arguments illustrés et une conclusion.`,
        solution: `**Barème : Production écrite (10 pts).**

Introduction : poser le problème (loi et justice).
Argument 1 : obéir garantit l'ordre social (exemple : code de la route).
Argument 2 : certaines lois injustes doivent être contestées pacifiquement (exemple : désobéissance civile).
Conclusion : synthèse nuancée.

> On évalue l'argumentation autant que la langue.`,
      },
    ],
  },
  {
    id: "islamique-regional-bacblanc",
    subject: "islamique",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    kind: "bacblanc",
    title: {
      fr: "التربية الإسلامية · باك أبيض جهوي أولى باك",
      ar: "التربية الإسلامية · باك أبيض جهوي أولى باك",
      dar: "التربية الإسلامية · Bac Blanc Régional",
    },
    titleAr: "التربية الإسلامية · الاختبار الأبيض الجهوي — الأولى باكالوريا (سورة يوسف والمداخل الخمسة)",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr: "المدة: ساعتان — المعامل: 2 — ينجز المترشح الموضوع كاملا على عشرين نقطة.",
    questions: [
      {
        points: 10,
        prompt: `**المدخل الأول: التزكية (سورة يوسف) (10 ن).**\nقال الله تعالى: «وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ» (الطلاق: 2-3) — ويوسف عليه السلام ضرب أسمى الأمثلة في تقوى الله والعفة والصبر.\n\n١) اشرح دلالة الآية (4 ن).\n٢) استخرج منها مبدأ من مبادئ التربية الإسلامية (3 ن).\n٣) بين كيف يحقق هذا المبدأ تزكية النفس (3 ن).`,
        solution: `**سلم التنقيط:** الشرح 4 ن · المبدأ 3 ن · التزكية 3 ن.\n\n١) من يتق الله يجعل له مخرجا من كل ضيق؛ ويوسف عليه السلام بصبره وعفته كان نموذج التقوى.\n٢) مبدأ التزكية: صلاح النفس بالإيمان والعمل الصالح.\n٣) يتحقق بمراقبة النفس ومحاسبتها والإقلاع عن الذنوب.\n\n> تُقبل الصياغات المختلفة ما دامت المعاني صحيحة ومستندة إلى الآية.`,
      },
      {
        points: 10,
        prompt: `**المداخل الخمسة (10 ن).**\n«الإسلام دين الوسطية والاعتدال.»\n\n١) عرف الوسطية (3 ن).\n٢) اذكر مظهرين من مظاهرها في العبادات والمعاملات (4 ن).\n٣) بين أثرها في حياة الفرد والمجتمع (3 ن).`,
        solution: `**سلم التنقيط:** التعريف 3 ن · المظهران 4 ن · الأثر 3 ن.\n\n١) الوسطية: الاعتدال وتجنب الغلو والتفريط في الدين والحياة.\n٢) في العبادات: التوازن بين الروحي والمادي. في المعاملات: العدل في البيع والشراء وعدم الغش.\n٣) أثرها: توازن الفرد وسلامة المجتمع واستقرار العلاقات.\n\n> يجب التمثيل بمثالين مختلفين لنيل النقط كاملة في السؤال الثاني.`,
      },
    ],
  },
  {
    id: "math-lettres-regional-bacblanc",
    subject: "math",
    levels: ["1bac"],
    tracks: ["lettres"],
    kind: "bacblanc",
    title: {
      fr: "Mathématiques Lettres · Bac Blanc Régional 1ère Bac",
      ar: "الرياضيات · باك أبيض جهوي أولى باك (آداب)",
      dar: "Maths Lettres · Bac Blanc Régional",
    },
    durationMin: 120,
    totalPoints: 20,
    instructionsFr: "Durée : 2 heures — Coefficient : 1 (Lettres). Épreuve d'entraînement en français.",
    questions: [
      {
        points: 7,
        prompt: String.raw`**Exercice 1 (7 pts) — Notions de logique.** On considère les propositions : $P$ : « $12$ est divisible par $3$ » ; $Q$ : « $8$ est pair ».

1. Déterminer la valeur de vérité de $P$ et $Q$.
2. Écrire la négation de $P$.`,
        solution: String.raw`**Barème :** valeurs 3 pts · négation 2 pts · implication 2 pts.

1. $P$ est vraie ($12=3\times4$) ; $Q$ est vraie ($8$ est pair).
2. Négation de $P$ : « $12$ n'est pas divisible par $3$ », qui est fausse.
3. $(P\Rightarrow Q)$ est vraie : un antécédent vrai implique un conséquent vrai.

> La négation de « est divisible » est « n'est pas divisible ».`,
      },
      {
        points: 7,
        prompt: String.raw`**Exercice 2 (7 pts) — Suites numériques.** $(u_n)$ est arithmétique de raison $r=3$ et $u_1=4$.

1. Écrire $u_n$ en fonction de $n$.
2. Calculer $u_{10}$, puis la somme $S=u_1+\cdots+u_{10}$.`,
        solution: String.raw`**Barème :** terme général 3 pts · $u_{10}$ 2 pts · somme 2 pts.

1. $u_n=u_1+(n-1)r=4+3(n-1)=3n+1$.
2. $u_{10}=31$. $S=\dfrac{(4+31)\times10}{2}=175$.

> De $u_1$ à $u_{10}$ il y a 10 termes.`,
      },
      {
        points: 6,
        prompt: String.raw`**Exercice 3 (6 pts) — Dénombrement.** Une classe compte 10 garçons et 12 filles. On tire deux élèves au hasard (sans remise).

1. Combien de paires peut-on former au total ?
2. Combien de paires comportent deux garçons ?`,
        solution: String.raw`**Barème :** total 3 pts · deux garçons 3 pts.

1. $\binom{22}{2}=\dfrac{22\times21}{2}=231$ paires.
2. $\binom{10}{2}=\dfrac{10\times9}{2}=45$ paires.

> Sans remise et sans ordre : c'est une combinaison.`,
      },
    ],
  },
  {
    id: "arabe-regional-bacblanc",
    subject: "ar",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco"],
    kind: "bacblanc",
    title: {
      fr: "اللغة العربية · باك أبيض جهوي أولى باك",
      ar: "اللغة العربية · باك أبيض جهوي أولى باك",
      dar: "العربية · Bac Blanc Régional",
    },
    titleAr: "اللغة العربية · الاختبار الأبيض الجهوي — الأولى باكالوريا",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr: "المدة: ساعتان — المعامل: 2 — ينجز المترشح الموضوع كاملا على عشرين نقطة.",
    questions: [
      {
        points: 10,
        prompt: `**النص (10 ن).**\n«ليس العلم حفظا للمعلومات فقط، بل هو تبصر يهدي الإنسان إلى مواطن الخير، ويصونه من مزالق الجهل. فالمتعلم الحق يزداد تواضعا كلما اتسعت مداركه، لأنه يعرف حدود علمه فيزداد طلبا له.»\n\n١) استخرج الفكرة العامة للنص (3 ن).\n٢) حدد الحقل الدلالي للعلم في النص (2 ن).\n٣) اشرح قول الكاتب: «يزداد تواضعا كلما اتسعت مداركه» (5 ن).`,
        solution: `**سلم التنقيط:** الفكرة 3 ن · الحقل 2 ن · الشرح 5 ن.\n\n١) العلم تبصر يهدي إلى الخير، وكلما اتسع علم الإنسان ازداد تواضعا وطلبا للعلم.\n٢) ألفاظ: العلم، المتعلم، مداركه، طلبا، حدود علمه.\n٣) كلما علم الإنسان أكثر أدرك جهله، فازداد تواضعا ورغبة في مزيد من المعرفة.\n\n> يجب أن يستند الشرح إلى ألفاظ النص نفسه.`,
      },
      {
        points: 10,
        prompt: `**اللغة والتعبير (10 ن).**\n١) أعرب كلمة «تواضعا» في: «يزداد تواضعا» (3 ن).\n٢) حدد نوع الصورة في: «يصونه من مزالق الجهل» وبين أثرها (4 ن).\n٣) اكتب فقرة من ثمانية أسطر حول: «دور العلم في بناء شخصية الطالب» (3 ن).`,
        solution: `**سلم التنقيط:** الإعراب 3 ن · الصورة 4 ن · التعبير 3 ن.\n\n١) تمييز منصوب وعلامة نصبه الفتحة الظاهرة.\n٢) استعارة مكنية: شبه الجهل بهوة يزلق فيها الإنسان؛ أثرها تقوية المعنى وتنفير من الجهل.\n٣) ينتظر: مقدمة موجزة، حجتان مع مثالين، خاتمة تركيبية.\n\n> في التعبير تُمنح النقط للتنظيم وسلامة اللغة معا.`,
      },
    ],
  },
  {
    id: "hg-regional-bacblanc",
    subject: "histgeo",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    kind: "bacblanc",
    title: {
      fr: "التاريخ والجغرافيا · باك أبيض جهوي أولى باك",
      ar: "التاريخ والجغرافيا · باك أبيض جهوي أولى باك",
      dar: "التاريخ والجغرافيا · Bac Blanc Régional",
    },
    titleAr: "التاريخ والجغرافيا · الاختبار الأبيض الجهوي — الأولى باكالوريا",
    durationMin: 120,
    totalPoints: 20,
    instructionsAr: "المدة: ساعتان — المعامل: 3 — ينجز المترشح الموضوع كاملا على عشرين نقطة.",
    questions: [
      {
        points: 10,
        prompt: `**التاريخ (10 ن).**\n«شهد المغرب بعد الاستقلال تحولات عميقة في المجال السياسي والاجتماعي.»\n\nناقش هذه الفكرة في مقال منظم، مستندا إلى تحول سياسي وتحول اجتماعي.`,
        solution: `**سلم التنقيط:** المقدمة 2 ن · التحول السياسي 3 ن · التحول الاجتماعي 3 ن · الخاتمة 2 ن.\n\n**المقدمة**\n- طرح: استقلال 1956 بداية مرحلة بناء الدولة.\n- الإشكال: ما أبرز التحولات بعد الاستقلال؟\n- التصميم.\n\n**١) التحول السياسي**\n- دساتير متعاقبة وبناء مؤسسات الدولة وترسيخ السيادة.\n\n**٢) التحول الاجتماعي**\n- تعميم التعليم وتوسع المدن وظهور طبقة وسطى.\n\n**الخاتمة**\nتحولات وطدت الدولة لكنها واجهت تحديات التفاوتات.\n\n> يُبنى المقال على أمثلة مؤرخة دقيقة.`,
      },
      {
        points: 10,
        prompt: `**الجغرافيا (10 ن).**\nعرّف مفهوم «التنمية الترابية» ثم حلل أسباب التفاوتات الترابية في المغرب مع إعطاء مثال لسياسة ترابية.`,
        solution: `**سلم التنقيط:** التعريف 3 ن · الأسباب 4 ن · المثال 3 ن.\n\nالتعريف: توزيع عادل للتنمية على المجال وتقليص الفوارق بين الجهات.\nالأسباب: تركّز الاستثمارات في جهات دون أخرى، وضعف البنية التحتية في بعض المناطق، وعوامل تاريخية وجغرافية.\nالمثال: المبادرة الوطنية للتنمية البشرية منذ 2005 لتحسين الخدمات الأساسية في المناطق الهشة.\n\n> الكلمات المتوقعة: تهيئة، تفاوتات، استثمارات، بنية تحتية.`,
      },
    ],
  },
];
