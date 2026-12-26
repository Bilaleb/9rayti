import type { Question } from "../types";

export type VerifiedPackEntry = {
  fr: string;
  ar: string;
  sourceLabel: string;
  extraFr?: Question[];
  extraAr?: Question[];
};

export const SRC_REF = "Cadre de référence / الإطار المرجعي";
export const SRC_NATIONAL = "Examen National / امتحان وطني";

export const VERIFIED_MATH: Record<string, VerifiedPackEntry> = {
  "math-limites": {
    fr: String.raw`- **Limite en un point :** si $f$ est définie en $a$, alors $\lim_{x\to a}f(x)=f(a)$.
- **Formes indéterminées :** $\frac{0}{0}$, $\frac{\infty}{\infty}$, $\infty-\infty$, $0\times\infty$ : factoriser, multiplier par le conjugué ou changer de variable.
- **Limites usuelles :** $\lim_{x\to+\infty}\frac{\ln x}{x}=0$, $\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$, $\lim_{x\to0}\frac{\sin x}{x}=1$.
- **TVI :** si $f$ est continue sur $[a,b]$ et $f(a)\times f(b)<0$, alors $f(x)=0$ admet au moins une solution dans $]a,b[$.
- **Piège du Bac :** une limite existe seulement si la limite à gauche est égale à la limite à droite.`,
    ar: String.raw`- **النهاية في نقطة:** إذا كانت $f$ معرفة في $a$ فإن $\lim_{x\to a}f(x)=f(a)$.
- **حالات عدم التعيين:** $\frac{0}{0}$، $\frac{\infty}{\infty}$، $\infty-\infty$، $0\times\infty$: التحليل، ضرب المرافق أو تغيير المتغير.
- **نهايات شهيرة:** $\lim_{x\to+\infty}\frac{\ln x}{x}=0$، $\lim_{x\to+\infty}\frac{e^x}{x}=+\infty$، $\lim_{x\to0}\frac{\sin x}{x}=1$.
- **مبرهنة القيم الوسيطية:** إذا كانت $f$ متصلة على $[a,b]$ وكان $f(a)\times f(b)<0$ فإن المعادلة $f(x)=0$ تقبل حلاً واحداً على الأقل في $]a,b[$.
- **فخ في الامتحان:** النهاية توجد فقط إذا كانت النهاية عن اليسار تساوي النهاية عن اليمين.`,
    sourceLabel: SRC_REF,
  },
  "math-derivation": {
    fr: String.raw`- **Dérivées usuelles :** $(x^n)'=nx^{n-1}$, $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$, $(\ln x)'=\frac{1}{x}$, $(e^x)'=e^x$.
- **Équation de la tangente** en $a$ : $y=f'(a)(x-a)+f(a)$.
- **Sens de variation :** si $f'\ge 0$ sur $I$, alors $f$ est croissante sur $I$ ; si $f'\le 0$, elle est décroissante.
- **Extremum local :** $f'$ change de signe en $a$ (de $+$ à $-$ : maximum ; de $-$ à $+$ : minimum).
- **Piège du Bac :** $f'(a)=0$ ne suffit pas pour un extremum, il faut le changement de signe.`,
    ar: String.raw`- **مشتقات شهيرة:** $(x^n)'=nx^{n-1}$، $(\sqrt{x})'=\frac{1}{2\sqrt{x}}$، $(\ln x)'=\frac{1}{x}$، $(e^x)'=e^x$.
- **معادلة المماس** في $a$: $y=f'(a)(x-a)+f(a)$.
- **إشارة المشتقة:** إذا كان $f'\ge 0$ على $I$ فإن $f$ تزايدية على $I$، وإذا كان $f'\le 0$ فإنها تناقصية.
- **قيمة حدية محلية:** تتغير إشارة $f'$ عند $a$ (من $+$ إلى $-$: قيمة قصوى؛ من $-$ إلى $+$: قيمة دنيا).
- **فخ في الامتحان:** $f'(a)=0$ وحدها لا تكفي لوجود قيمة حدية، لا بد من تغير الإشارة.`,
    sourceLabel: SRC_REF,
    extraFr: [
      {
        q: String.raw`La tangente à la courbe de $f(x)=x^2$ au point d'abscisse $1$ a pour équation :`,
        options: [String.raw`$y=2x-1$`, String.raw`$y=2x+1$`, String.raw`$y=x-1$`, String.raw`$y=x^2-1$`],
        answer: 0,
        explain: String.raw`On calcule $f(1)=1$ et $f'(x)=2x$ donc $f'(1)=2$. La tangente est $y=f'(1)(x-1)+f(1)=2(x-1)+1=2x-1$.`,
      },
      {
        q: "Sur l'intervalle où $f'(x)>0$, la fonction $f$ est :",
        options: ["décroissante", "constante", "croissante", "négative"],
        answer: 2,
        explain: "Le signe de la dérivée donne le sens de variation : une dérivée strictement positive sur un intervalle signifie que la fonction est strictement croissante sur cet intervalle.",
      },
    ],
    extraAr: [
      {
        q: String.raw`معادلة المماس لمنحنى الدالة $f(x)=x^2$ في النقطة ذات الأفصول $1$ هي:`,
        options: [String.raw`$y=2x-1$`, String.raw`$y=2x+1$`, String.raw`$y=x-1$`, String.raw`$y=x^2-1$`],
        answer: 0,
        explain: String.raw`نحسب $f(1)=1$ و$f'(x)=2x$ إذن $f'(1)=2$. معادلة المماس هي $y=f'(1)(x-1)+f(1)=2(x-1)+1=2x-1$.`,
      },
      {
        q: "على مجال تكون فيه $f'(x)>0$ فإن الدالة $f$:",
        options: ["تناقصية", "ثابتة", "تزايدية", "سالبة"],
        answer: 2,
        explain: "إشارة المشتقة تحدد اتجاه التغير: إذا كانت المشتقة موجبة تماماً على مجال فإن الدالة تزايدية تماماً على ذلك المجال.",
      },
    ],
  },
  "math-logarithme-2bac": {
    fr: String.raw`- **Définition :** $\ln x$ est défini pour $x>0$ ; $\ln 1=0$ et $\ln e=1$.
- **Propriétés :** $\ln(ab)=\ln a+\ln b$, $\ln\frac{a}{b}=\ln a-\ln b$, $\ln(a^n)=n\ln a$.
- **Dérivée :** $(\ln x)'=\frac{1}{x}$ ; $(\ln u)'=\frac{u'}{u}$ pour $u>0$.
- **Limites :** $\lim_{x\to0^+}\ln x=-\infty$, $\lim_{x\to+\infty}\ln x=+\infty$, $\lim_{x\to+\infty}\frac{\ln x}{x}=0$.
- **Piège du Bac :** $\ln(a+b)\ne\ln a+\ln b$ ; le domaine impose toujours $x>0$.`,
    ar: String.raw`- **التعريف:** $\ln x$ معرفة من أجل $x>0$، $\ln 1=0$ و$\ln e=1$.
- **الخصائص:** $\ln(ab)=\ln a+\ln b$، $\ln\frac{a}{b}=\ln a-\ln b$، $\ln(a^n)=n\ln a$.
- **المشتقة:** $(\ln x)'=\frac{1}{x}$ و$(\ln u)'=\frac{u'}{u}$ من أجل $u>0$.
- **النهايات:** $\lim_{x\to0^+}\ln x=-\infty$، $\lim_{x\to+\infty}\ln x=+\infty$، $\lim_{x\to+\infty}\frac{\ln x}{x}=0$.
- **فخ في الامتحان:** $\ln(a+b)\ne\ln a+\ln b$، وحقل التعريف يفرض دائماً $x>0$.`,
    sourceLabel: SRC_REF,
    extraFr: [
      {
        q: String.raw`La solution de l'équation $\ln x = 2\ln 3$ est :`,
        options: [String.raw`$6$`, String.raw`$9$`, String.raw`$8$`, String.raw`$\ln 9$`],
        answer: 1,
        explain: String.raw`On écrit $2\ln 3=\ln(3^2)=\ln 9$. La fonction $\ln$ est strictement croissante donc $\ln x=\ln 9$ donne $x=9$ (bien dans le domaine $x>0$).`,
      },
      {
        q: String.raw`La valeur de $\lim_{x\to+\infty}\frac{\ln x}{x}$ est :`,
        options: [String.raw`$+\infty$`, String.raw`$1$`, String.raw`$0$`, String.raw`$e$`],
        answer: 2,
        explain: String.raw`C'est une limite usuelle du cours : la puissance de $x$ l'emporte sur le logarithme, donc la limite vaut 0. Attention à ne pas écrire $\frac{\infty}{\infty}=1$.`,
      },
    ],
    extraAr: [
      {
        q: String.raw`حل المعادلة $\ln x = 2\ln 3$ هو:`,
        options: [String.raw`$6$`, String.raw`$9$`, String.raw`$8$`, String.raw`$\ln 9$`],
        answer: 1,
        explain: String.raw`نكتب $2\ln 3=\ln(3^2)=\ln 9$. الدالة $\ln$ تزايدية تماماً إذن $\ln x=\ln 9$ يعطي $x=9$ وهو داخل حقل التعريف $x>0$.`,
      },
      {
        q: String.raw`قيمة النهاية $\lim_{x\to+\infty}\frac{\ln x}{x}$ هي:`,
        options: [String.raw`$+\infty$`, String.raw`$1$`, String.raw`$0$`, String.raw`$e$`],
        answer: 2,
        explain: String.raw`نهاية شهيرة: قوة $x$ تتغلب على اللوغاريتم، إذن النهاية تساوي 0. احذر من كتابة $\frac{\infty}{\infty}=1$.`,
      },
    ],
  },
  "math-calcul-integral": {
    fr: String.raw`- **Primitive :** $F'=f$ ; $\int_a^b f(x)\,dx=F(b)-F(a)$.
- **Primitives usuelles :** $\int x^n dx=\frac{x^{n+1}}{n+1}$, $\int\frac{1}{x}dx=\ln|x|$, $\int e^x dx=e^x$.
- **Linéarité :** $\int_a^b (f+g)=\int_a^b f+\int_a^b g$ et $\int_a^b kf=k\int_a^b f$.
- **Intégration par parties :** $\int_a^b u'v=[uv]_a^b-\int_a^b uv'$.
- **Aire :** si $f\ge0$ sur $[a,b]$, l'aire entre la courbe et l'axe des abscisses vaut $\int_a^b f(x)\,dx$ (en unités d'aire).
- **Piège du Bac :** $\int_a^a f(x)\,dx=0$ et $\int_b^a f=-\int_a^b f$.`,
    ar: String.raw`- **الدالة الأصلية:** $F'=f$ و$\int_a^b f(x)\,dx=F(b)-F(a)$.
- **دوال أصلية شهيرة:** $\int x^n dx=\frac{x^{n+1}}{n+1}$، $\int\frac{1}{x}dx=\ln|x|$، $\int e^x dx=e^x$.
- **الخطية:** $\int_a^b (f+g)=\int_a^b f+\int_a^b g$ و$\int_a^b kf=k\int_a^b f$.
- **التكامل بالأجزاء:** $\int_a^b u'v=[uv]_a^b-\int_a^b uv'$.
- **المساحة:** إذا كان $f\ge0$ على $[a,b]$ فإن المساحة بين المنحنى ومحور الأفاصيل تساوي $\int_a^b f(x)\,dx$ بوحدات المساحة.
- **فخ في الامتحان:** $\int_a^a f(x)\,dx=0$ و$\int_b^a f=-\int_a^b f$.`,
    sourceLabel: SRC_REF,
  },
  "math-complexes": {
    fr: String.raw`- **Formes :** $z=a+ib$ ; module $|z|=\sqrt{a^2+b^2}$ ; forme trigonométrique $z=r(\cos\theta+i\sin\theta)$ ; forme exponentielle $z=re^{i\theta}$.
- **Produit :** $|zz'|=|z||z'|$ et $\arg(zz')=\arg z+\arg z'$ modulo $2\pi$.
- **Conjugué :** $z\bar z=|z|^2$ ; $\frac{1}{z}=\frac{\bar z}{|z|^2}$ pour $z\ne0$.
- **Équation du second degré :** si $\Delta<0$, les solutions sont $\frac{-b\pm i\sqrt{-\Delta}}{2a}$.
- **Interprétation géométrique :** $|z_B-z_A|=AB$ et $\arg\frac{z_C-z_A}{z_B-z_A}=\left(\overrightarrow{AB},\overrightarrow{AC}\right)$.
- **Piège du Bac :** la rotation de centre $\Omega$ et d'angle $\theta$ s'écrit $z'-\omega=e^{i\theta}(z-\omega)$.`,
    ar: String.raw`- **الأشكال:** $z=a+ib$؛ المعيار $|z|=\sqrt{a^2+b^2}$؛ الشكل المثلثي $z=r(\cos\theta+i\sin\theta)$؛ الشكل الأسي $z=re^{i\theta}$.
- **الجداء:** $|zz'|=|z||z'|$ و$\arg(zz')=\arg z+\arg z'$ بترديد $2\pi$.
- **المرافق:** $z\bar z=|z|^2$ و$\frac{1}{z}=\frac{\bar z}{|z|^2}$ من أجل $z\ne0$.
- **معادلة من الدرجة الثانية:** إذا كان $\Delta<0$ فالحلان هما $\frac{-b\pm i\sqrt{-\Delta}}{2a}$.
- **التأويل الهندسي:** $|z_B-z_A|=AB$ و$\arg\frac{z_C-z_A}{z_B-z_A}=\left(\overrightarrow{AB},\overrightarrow{AC}\right)$.
- **فخ في الامتحان:** الدوران بمركز $\Omega$ وزاوية $\theta$ يُكتب $z'-\omega=e^{i\theta}(z-\omega)$.`,
    sourceLabel: SRC_REF,
  },
  "math-suites": {
    fr: String.raw`- **Suites usuelles :** arithmétique $u_{n+1}=u_n+r$ donc $u_n=u_0+nr$ ; géométrique $u_{n+1}=qu_n$ donc $u_n=u_0 q^n$.
- **Sommes :** $1+2+\dots+n=\frac{n(n+1)}{2}$ et $1+q+\dots+q^n=\frac{1-q^{n+1}}{1-q}$ si $q\ne1$.
- **Convergence :** si $|q|<1$, alors $q^n\to0$ ; la suite géométrique converge vers $\frac{u_0}{1-q}$.
- **Monotonie :** on étudie le signe de $u_{n+1}-u_n$ ; une suite croissante et majorée converge.
- **Piège du Bac :** une suite géométrique de raison $q>1$ et $u_0>0$ diverge vers $+\infty$.`,
    ar: String.raw`- **المتتاليات الشهيرة:** حسابية $u_{n+1}=u_n+r$ إذن $u_n=u_0+nr$؛ هندسية $u_{n+1}=qu_n$ إذن $u_n=u_0 q^n$.
- **المجموع:** $1+2+\dots+n=\frac{n(n+1)}{2}$ و$1+q+\dots+q^n=\frac{1-q^{n+1}}{1-q}$ إذا كان $q\ne1$.
- **التقارب:** إذا كان $|q|<1$ فإن $q^n\to0$ والمتتالية الهندسية تتقارب نحو $\frac{u_0}{1-q}$.
- **الرتابة:** ندرس إشارة $u_{n+1}-u_n$؛ كل متتالية تزايدية ومكبورة تتقارب.
- **فخ في الامتحان:** المتتالية الهندسية بأساس $q>1$ و$u_0>0$ تتباعد نحو $+\infty$.`,
    sourceLabel: SRC_REF,
  },
};
