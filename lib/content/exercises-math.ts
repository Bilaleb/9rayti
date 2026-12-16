import type { ExerciseFiliere, ExerciseItem } from "../types";
import { T, buildExercises, type LessonExerciseSpec } from "./exercise-kit";

const ALL2: ExerciseFiliere[] = ["smA", "smB", "pc", "svt", "se", "sgc"];
const SM: ExerciseFiliere[] = ["smA", "smB"];
const B1ALL: ExerciseFiliere[] = ["sm", "sciExp", "se", "sgc", "lettres"];
const B1SCI: ExerciseFiliere[] = ["sm", "sciExp"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "math-limites",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Calcul de limites", "حساب النهايات"),
      statement: T(
String.raw`Calculer les limites suivantes :
1. $\lim_{x\to+\infty}\dfrac{2x^2-3x+1}{x^2+1}$
2. $\lim_{x\to1}\dfrac{\sqrt{x+3}-2}{x-1}$`,
String.raw`احسب النهايات التالية:
1. $\lim_{x\to+\infty}\dfrac{2x^2-3x+1}{x^2+1}$
2. $\lim_{x\to1}\dfrac{\sqrt{x+3}-2}{x-1}$`
      ),
      hints: [
        T("Factoriser par le terme de plus haut degré.", "أخرج الحد ذا الدرجة الأعلى."),
        T("Multiplier par l'expression conjuguée.", "اضرب في المرافق."),
      ],
      solution: T(
String.raw`1. On divise numérateur et dénominateur par $x^2$ :
$$\lim_{x\to+\infty}\frac{2x^2-3x+1}{x^2+1}=\lim_{x\to+\infty}\frac{2-\frac3x+\frac1{x^2}}{1+\frac1{x^2}}=2.$$
2. Forme $0/0$. On multiplie par le conjugué :
$$\frac{\sqrt{x+3}-2}{x-1}=\frac{x+3-4}{(x-1)(\sqrt{x+3}+2)}=\frac{1}{\sqrt{x+3}+2}.$$
Donc la limite vaut $\dfrac{1}{2+2}=\dfrac14$.`,
String.raw`1. نقسم البسط والمقام على $x^2$:
$$\lim_{x\to+\infty}\frac{2x^2-3x+1}{x^2+1}=\lim_{x\to+\infty}\frac{2-\frac3x+\frac1{x^2}}{1+\frac1{x^2}}=2.$$
2. شكل $0/0$. نضرب في المرافق:
$$\frac{\sqrt{x+3}-2}{x-1}=\frac{x+3-4}{(x-1)(\sqrt{x+3}+2)}=\frac{1}{\sqrt{x+3}+2}.$$
إذن النهاية تساوي $\dfrac{1}{2+2}=\dfrac14$.`
      ),
    },
    medium: {
      title: T("Asymptotes d'une fonction homographique", "مقاربات دالة كسرية"),
      statement: T(
String.raw`Soit $f(x)=\dfrac{2x+1}{x-1}$.
1. Déterminer le domaine de définition de $f$.
2. Calculer les limites aux bornes du domaine.
3. Donner les équations des asymptotes à la courbe de $f$.
4. Résoudre $f(x)=3$.`,
String.raw`لتكن $f(x)=\dfrac{2x+1}{x-1}$.
1. حدد مجموعة تعريف $f$.
2. احسب النهايات عند حدود مجموعة التعريف.
3. أعط معادلتي المقاربات لمنحنى $f$.
4. حل المعادلة $f(x)=3$.`
      ),
      hints: [
        T("Le dénominateur s'annule en $x=1$.", "المقام ينعدم عند $x=1$."),
        T("Une asymptote oblique $y=ax+b$ se lit dans la limite à l'infini.", "المقارب المائل $y=ax+b$ يُقرأ من النهاية عند اللانهاية."),
      ],
      solution: T(
String.raw`1. $D_f=\mathbb R\setminus\{1\}$.
2. $f(x)=\dfrac{2x+1}{x-1}=\dfrac{2(x-1)+3}{x-1}=2+\dfrac{3}{x-1}$.
$\lim_{x\to\pm\infty}f(x)=2$ ; $\lim_{x\to1^+}f(x)=+\infty$ ; $\lim_{x\to1^-}f(x)=-\infty$.
3. La droite $y=2$ est asymptote horizontale en $\pm\infty$ et la droite $x=1$ est asymptote verticale.
4. $f(x)=3 \iff 2x+1=3x-3 \iff x=4$, donc $S=\{4\}$.`,
String.raw`1. $D_f=\mathbb R\setminus\{1\}$.
2. $f(x)=\dfrac{2x+1}{x-1}=\dfrac{2(x-1)+3}{x-1}=2+\dfrac{3}{x-1}$.
$\lim_{x\to\pm\infty}f(x)=2$؛ $\lim_{x\to1^+}f(x)=+\infty$؛ $\lim_{x\to1^-}f(x)=-\infty$.
3. المستقيم $y=2$ مقارب أفقي عند $\pm\infty$ والمستقيم $x=1$ مقارب عمودي.
4. $f(x)=3 \iff 2x+1=3x-3 \iff x=4$، إذن $S=\{4\}$.`
      ),
    },
    hard: {
      title: T("Étude et bijection", "دراسة وتقابل"),
      statement: T(
String.raw`Soit $f(x)=x+\sqrt{x^2+1}$ définie sur $\mathbb R$.
1. Montrer que pour tout réel $x$ : $f'(x)>0$.
2. Calculer $\lim_{x\to+\infty}f(x)$ et $\lim_{x\to-\infty}f(x)$.
3. En déduire que $f$ réalise une bijection de $\mathbb R$ sur $]0,+\infty[$.
4. Vérifier que $f(x)\cdot f(-x)=1$ pour tout réel $x$.`,
String.raw`لتكن $f(x)=x+\sqrt{x^2+1}$ المعرفة على $\mathbb R$.
1. بين أن لكل عدد حقيقي $x$: $f'(x)>0$.
2. احسب $\lim_{x\to+\infty}f(x)$ و $\lim_{x\to-\infty}f(x)$.
3. استنتج أن $f$ تقابل من $\mathbb R$ نحو $]0,+\infty[$.
4. تحقق من أن $f(x)\cdot f(-x)=1$ لكل عدد حقيقي $x$.`
      ),
      hints: [
        T("Pour la limite en $-\\infty$, utiliser la forme conjuguée.", "لنهاية $-\\infty$ استعمل المرافق."),
        T("Le théorème de la bijection exige continuité et stricte monotonie.", "مبرهنة التقابل تتطلب الاتصال والتزايد القطعي."),
      ],
      solution: T(
String.raw`1. $f'(x)=1+\dfrac{x}{\sqrt{x^2+1}}=\dfrac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}=\dfrac{f(x)}{\sqrt{x^2+1}}>0$ car $f(x)>0$ (on a $\sqrt{x^2+1}>|x|$). Donc $f$ est strictement croissante sur $\mathbb R$.
2. En $+\infty$, $f(x)=x\left(1+\sqrt{1+\frac1{x^2}}\right)\to+\infty$.
En $-\infty$, $f(x)=\dfrac{(x+\sqrt{x^2+1})(x-\sqrt{x^2+1})}{x-\sqrt{x^2+1}}=\dfrac{-1}{x-\sqrt{x^2+1}}$. Or $x-\sqrt{x^2+1}\to-\infty$, donc $f(x)\to0^+$.
3. $f$ est continue et strictement croissante sur $\mathbb R$ ; son image est $]0,+\infty[$ d'après les limites. Donc $f$ est une bijection de $\mathbb R$ sur $]0,+\infty[$.
4. $f(x)f(-x)=(-x+\sqrt{x^2+1})(x+\sqrt{x^2+1})=x^2+1-x^2=1$.`,
String.raw`1. $f'(x)=1+\dfrac{x}{\sqrt{x^2+1}}=\dfrac{\sqrt{x^2+1}+x}{\sqrt{x^2+1}}=\dfrac{f(x)}{\sqrt{x^2+1}}>0$ لأن $f(x)>0$ (لدينا $\sqrt{x^2+1}>|x|$). إذن $f$ تزايدية قطعاً على $\mathbb R$.
2. عند $+\infty$: $f(x)=x\left(1+\sqrt{1+\frac1{x^2}}\right)\to+\infty$.
عند $-\infty$: $f(x)=\dfrac{-1}{x-\sqrt{x^2+1}}$. وبما أن $x-\sqrt{x^2+1}\to-\infty$ فإن $f(x)\to0^+$.
3. $f$ متصلة وتزايدية قطعاً على $\mathbb R$ وصورتها $]0,+\infty[$ حسب النهايات. إذن $f$ تقابل من $\mathbb R$ نحو $]0,+\infty[$.
4. $f(x)f(-x)=(-x+\sqrt{x^2+1})(x+\sqrt{x^2+1})=x^2+1-x^2=1$.`
      ),
    },
  },
  {
    slug: "math-derivation",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Dérivée et tangente", "المشتقة والمماس"),
      statement: T(
String.raw`Soit $f(x)=x^3-3x^2+2x-1$.
1. Calculer $f'(x)$.
2. Déterminer $f'(0)$ et $f(0)$.
3. Donner une équation de la tangente à la courbe de $f$ au point d'abscisse $0$.`,
String.raw`لتكن $f(x)=x^3-3x^2+2x-1$.
1. احسب $f'(x)$.
2. حدد $f'(0)$ و $f(0)$.
3. أعط معادلة المماس لمنحنى $f$ عند النقطة ذات الأفصول $0$.`
      ),
      hints: [
        T("Appliquer $(x^n)'=nx^{n-1}$ terme par terme.", "طبق $(x^n)'=nx^{n-1}$ حداً حداً."),
        T("Tangent : $y=f(a)+f'(a)(x-a)$.", "المماس: $y=f(a)+f'(a)(x-a)$."),
      ],
      solution: T(
String.raw`1. $f'(x)=3x^2-6x+2$.
2. $f(0)=-1$ et $f'(0)=2$.
3. $y=f(0)+f'(0)(x-0)=-1+2x$, soit $\boxed{y=2x-1}$.`,
String.raw`1. $f'(x)=3x^2-6x+2$.
2. $f(0)=-1$ و $f'(0)=2$.
3. $y=f(0)+f'(0)(x-0)=-1+2x$، أي $\boxed{y=2x-1}$.`
      ),
    },
    medium: {
      title: T("Étude des variations d'un polynôme", "دراسة تغيرات كثير حدود"),
      statement: T(
String.raw`Soit $f(x)=x^3-3x+1$.
1. Calculer $f'(x)$ et étudier son signe.
2. Dresser le tableau de variation de $f$.
3. En déduire les extrema locaux de $f$ sur $\mathbb R$.`,
String.raw`لتكن $f(x)=x^3-3x+1$.
1. احسب $f'(x)$ وادرس إشارتها.
2. أنشئ جدول تغيرات $f$.
3. استنتج القيم الحدية المحلية لـ $f$ على $\mathbb R$.`
      ),
      hints: [
        T("Factoriser $3x^2-3$.", "حلل $3x^2-3$."),
        T("Un polynôme du second degré de signe opposé au coefficient du carré entre ses racines.", "كثير الحدود من الدرجة الثانية إشارته مخالفة لمعامل المربع بين جذريه."),
      ],
      solution: T(
String.raw`1. $f'(x)=3x^2-3=3(x-1)(x+1)$. $f'(x)>0$ sur $]-\infty,-1[\cup]1,+\infty[$, $f'(x)<0$ sur $]-1,1[$.
2. $f$ est croissante sur $]-\infty,-1]$, décroissante sur $[-1,1]$, croissante sur $[1,+\infty[$.
Limites : $\lim_{x\to-\infty}f(x)=-\infty$, $\lim_{x\to+\infty}f(x)=+\infty$.
3. Maximum local en $x=-1$ : $f(-1)=(-1)^3-3(-1)+1=3$. Minimum local en $x=1$ : $f(1)=1-3+1=-1$.`,
String.raw`1. $f'(x)=3x^2-3=3(x-1)(x+1)$. $f'(x)>0$ على $]-\infty,-1[\cup]1,+\infty[$ و$f'(x)<0$ على $]-1,1[$.
2. $f$ تزايدية على $]-\infty,-1]$، تناقصية على $[-1,1]$، تزايدية على $[1,+\infty[$.
النهايات: $\lim_{x\to-\infty}f(x)=-\infty$ و$\lim_{x\to+\infty}f(x)=+\infty$.
3. قيمة قصوى محلية عند $x=-1$: $f(-1)=3$. وقيمة دنيا محلية عند $x=1$: $f(1)=-1$.`
      ),
    },
    hard: {
      title: T("Étude complète d'une fonction rationnelle", "دراسة كاملة لدالة كسرية"),
      statement: T(
String.raw`Soit $f(x)=\dfrac{x^2+3}{x-1}$ et $\mathcal C$ sa courbe.
1. Déterminer $D_f$, calculer les limites aux bornes et donner les asymptotes.
2. Calculer $f'(x)$ et dresser le tableau de variation de $f$.
3. Étudier la position relative de $\mathcal C$ et de l'asymptote oblique $\Delta : y=x+1$.
4. Donner une équation de la tangente à $\mathcal C$ au point d'abscisse $0$.`,
String.raw`لتكن $f(x)=\dfrac{x^2+3}{x-1}$ و$\mathcal C$ منحناها.
1. حدد $D_f$ واحسب النهايات عند الحدود وأعط المقاربات.
2. احسب $f'(x)$ وأنشئ جدول تغيرات $f$.
3. ادرس الوضع النسبي لـ$\mathcal C$ والمقارب المائل $\Delta : y=x+1$.
4. أعط معادلة المماس لـ$\mathcal C$ عند النقطة ذات الأفصول $0$.`
      ),
      hints: [
        T("Écrire $x^2+3=(x-1)(x+1)+4$.", "اكتب $x^2+3=(x-1)(x+1)+4$."),
        T("Le signe de $f(x)-(x+1)$ règle la position.", "إشارة $f(x)-(x+1)$ تحدد الوضع."),
      ],
      solution: T(
String.raw`1. $D_f=\mathbb R\setminus\{1\}$. $f(x)=x+1+\dfrac{4}{x-1}$.
$\lim_{x\to\pm\infty}f(x)=\pm\infty$ ; $\lim_{x\to1^+}f(x)=+\infty$ ; $\lim_{x\to1^-}f(x)=-\infty$. Asymptote verticale $x=1$ ; asymptote oblique $\Delta:y=x+1$.
2. $f'(x)=\dfrac{2x(x-1)-(x^2+3)}{(x-1)^2}=\dfrac{x^2-2x-3}{(x-1)^2}=\dfrac{(x-3)(x+1)}{(x-1)^2}$.
$f$ croissante sur $]-\infty,-1]$, décroissante sur $[-1,1[$ et sur $]1,3]$, croissante sur $[3,+\infty[$. Maximum local $f(-1)=-2$ ; minimum local $f(3)=6$.
3. $f(x)-(x+1)=\dfrac{4}{x-1}$. Donc $\mathcal C$ est au-dessus de $\Delta$ pour $x>1$ et en dessous pour $x<1$.
4. $f(0)=-3$ et $f'(0)=\dfrac{-3}{1}=-3$ : $y=-3-3x$, soit $y=-3x-3$.`,
String.raw`1. $D_f=\mathbb R\setminus\{1\}$. $f(x)=x+1+\dfrac{4}{x-1}$.
$\lim_{x\to\pm\infty}f(x)=\pm\infty$؛ $\lim_{x\to1^+}f(x)=+\infty$؛ $\lim_{x\to1^-}f(x)=-\infty$. مقارب عمودي $x=1$ ومقارب مائل $\Delta:y=x+1$.
2. $f'(x)=\dfrac{2x(x-1)-(x^2+3)}{(x-1)^2}=\dfrac{(x-3)(x+1)}{(x-1)^2}$.
$f$ تزايدية على $]-\infty,-1]$، تناقصية على $[-1,1[$ وعلى $]1,3]$، تزايدية على $[3,+\infty[$. قيمة قصوى محلية $f(-1)=-2$ وقيمة دنيا محلية $f(3)=6$.
3. $f(x)-(x+1)=\dfrac{4}{x-1}$. إذن $\mathcal C$ فوق $\Delta$ إذا $x>1$ وتحتها إذا $x<1$.
4. $f(0)=-3$ و$f'(0)=-3$: $y=-3x-3$.`
      ),
    },
  },
  {
    slug: "math-suites",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Suite arithmétique", "متتالية حسابية"),
      statement: T(
String.raw`Soit $(u_n)$ la suite arithmétique de premier terme $u_0=3$ et de raison $r=-2$.
1. Exprimer $u_n$ en fonction de $n$.
2. Calculer $u_{10}$.
3. Calculer la somme $S=u_0+u_1+\cdots+u_{10}$.`,
String.raw`لتكن $(u_n)$ متتالية حسابية حدها الأول $u_0=3$ وأساسها $r=-2$.
1. عبر عن $u_n$ بدلالة $n$.
2. احسب $u_{10}$.
3. احسب المجموع $S=u_0+u_1+\cdots+u_{10}$.`
      ),
      hints: [
        T("$u_n=u_0+nr$.", "$u_n=u_0+nr$."),
        T("Somme : nombre de termes × (premier + dernier) / 2.", "المجموع: عدد الحدود × (الأول + الأخير) / 2."),
      ],
      solution: T(
String.raw`1. $u_n=3-2n$.
2. $u_{10}=3-20=-17$.
3. $S$ contient $11$ termes : $S=11\times\dfrac{u_0+u_{10}}{2}=11\times\dfrac{3-17}{2}=11\times(-7)=-77$.`,
String.raw`1. $u_n=3-2n$.
2. $u_{10}=3-20=-17$.
3. $S$ يتكون من $11$ حداً: $S=11\times\dfrac{u_0+u_{10}}{2}=11\times\dfrac{3-17}{2}=-77$.`
      ),
    },
    medium: {
      title: T("Suite géométrique", "متتالية هندسية"),
      statement: T(
String.raw`Soit $(v_n)$ la suite géométrique de premier terme $v_0=2$ et de raison $q=3$.
1. Donner $v_n$ et calculer $v_4$.
2. Calculer $S_n=v_0+v_1+\cdots+v_n$.
3. Déterminer le plus petit entier $n$ tel que $v_n>1000$.`,
String.raw`لتكن $(v_n)$ متتالية هندسية حدها الأول $v_0=2$ وأساسها $q=3$.
1. أعط $v_n$ واحسب $v_4$.
2. احسب $S_n=v_0+v_1+\cdots+v_n$.
3. حدد أصغر عدد صحيح $n$ بحيث $v_n>1000$.`
      ),
      hints: [
        T("$v_n=v_0 q^n$.", "$v_n=v_0 q^n$."),
        T("$S_n=v_0\\dfrac{1-q^{n+1}}{1-q}$.", "$S_n=v_0\\dfrac{1-q^{n+1}}{1-q}$."),
      ],
      solution: T(
String.raw`1. $v_n=2\times3^n$ et $v_4=2\times81=162$.
2. $S_n=2\times\dfrac{3^{n+1}-1}{3-1}=3^{n+1}-1$.
3. $2\times3^n>1000 \iff 3^n>500$. Or $3^5=243$ et $3^6=729$, donc le plus petit entier est $n=6$ (valeur $1458$).`,
String.raw`1. $v_n=2\times3^n$ و$v_4=2\times81=162$.
2. $S_n=2\times\dfrac{3^{n+1}-1}{3-1}=3^{n+1}-1$.
3. $2\times3^n>1000 \iff 3^n>500$. وبما أن $3^5=243$ و$3^6=729$، فإن أصغر عدد هو $n=6$ (القيمة $1458$).`
      ),
    },
    hard: {
      title: T("Suite récurrente et suite auxiliaire", "متتالية تراجعية ومتتالية مساعدة"),
      statement: T(
String.raw`Soit $(u_n)$ définie par $u_0=1$ et $u_{n+1}=\dfrac12 u_n+3$ pour tout $n\in\mathbb N$.
1. On pose $v_n=u_n-6$. Montrer que $(v_n)$ est géométrique de raison $\dfrac12$.
2. Exprimer $v_n$ puis $u_n$ en fonction de $n$.
3. Calculer la limite de $(u_n)$ et montrer que $(u_n)$ est croissante.
4. Calculer $S_n=u_0+u_1+\cdots+u_n$ en fonction de $n$.`,
String.raw`لتكن $(u_n)$ المعرفة بـ $u_0=1$ و $u_{n+1}=\dfrac12 u_n+3$ لكل $n\in\mathbb N$.
1. نضع $v_n=u_n-6$. بين أن $(v_n)$ هندسية أساسها $\dfrac12$.
2. عبر عن $v_n$ ثم $u_n$ بدلالة $n$.
3. احسب نهاية $(u_n)$ وبين أن $(u_n)$ تزايدية.
4. احسب $S_n=u_0+u_1+\cdots+u_n$ بدلالة $n$.`
      ),
      hints: [
        T("Calculer $v_{n+1}$ en remplaçant $u_{n+1}$.", "احسب $v_{n+1}$ بتعويض $u_{n+1}$."),
        T("Le point fixe de $x\\mapsto \\frac12x+3$ est $6$.", "النقطة الثابتة للدالة $x\\mapsto \\frac12x+3$ هي $6$."),
      ],
      solution: T(
String.raw`1. $v_{n+1}=u_{n+1}-6=\dfrac12u_n+3-6=\dfrac12(u_n-6)=\dfrac12 v_n$. Donc $(v_n)$ est géométrique de raison $\dfrac12$ et de premier terme $v_0=1-6=-5$.
2. $v_n=-5\left(\dfrac12\right)^n$, puis $u_n=6-5\left(\dfrac12\right)^n$.
3. $\left(\dfrac12\right)^n\to0$, donc $\lim_{n\to+\infty}u_n=6$. De plus $u_{n+1}-u_n=\dfrac12u_n+3-u_n=3-\dfrac12u_n=\dfrac52\left(\dfrac12\right)^n>0$ : la suite est strictement croissante.
4. $S_n=\sum_{k=0}^n(6-5\cdot2^{-k})=6(n+1)-5\dfrac{1-2^{-(n+1)}}{1-\frac12}=6(n+1)-10\left(1-2^{-(n+1)}\right)$.`,
String.raw`1. $v_{n+1}=u_{n+1}-6=\dfrac12u_n-3=\dfrac12(u_n-6)=\dfrac12v_n$. إذن $(v_n)$ هندسية أساسها $\dfrac12$ وحدها الأول $v_0=-5$.
2. $v_n=-5\left(\dfrac12\right)^n$، ثم $u_n=6-5\left(\dfrac12\right)^n$.
3. $\left(\dfrac12\right)^n\to0$، إذن $\lim u_n=6$. كما أن $u_{n+1}-u_n=\dfrac52\left(\dfrac12\right)^n>0$: المتتالية تزايدية قطعاً.
4. $S_n=6(n+1)-5\dfrac{1-2^{-(n+1)}}{1-\frac12}=6(n+1)-10\left(1-2^{-(n+1)}\right)$.`
      ),
    },
  },
  {
    slug: "math-fonctions-logarithmiques",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Équations et dérivées logarithmiques", "معادلات ومشتقات لوغاريتمية"),
      statement: T(
String.raw`1. Résoudre dans $]0,+\infty[$ : $\ln x+\ln 3=\ln 6$.
2. Résoudre dans $\mathbb R$ : $\ln(x-1)=0$.
3. Calculer la dérivée de $f(x)=x\ln x$ sur $]0,+\infty[$.`,
String.raw`1. حل في $]0,+\infty[$: $\ln x+\ln 3=\ln 6$.
2. حل في $\mathbb R$: $\ln(x-1)=0$.
3. احسب مشتقة $f(x)=x\ln x$ على $]0,+\infty[$.`
      ),
      hints: [
        T("$\\ln a+\\ln b=\\ln(ab)$.", "$\\ln a+\\ln b=\\ln(ab)$."),
        T("Dérivée d'un produit : $(uv)'=u'v+uv'$.", "مشتقة جداء: $(uv)'=u'v+uv'$."),
      ],
      solution: T(
String.raw`1. $\ln(3x)=\ln6 \iff 3x=6 \iff x=2$ (dans $]0,+\infty[$). $S=\{2\}$.
2. $\ln(x-1)=0 \iff x-1=1 \iff x=2$. $S=\{2\}$.
3. $f'(x)=1\cdot\ln x+x\cdot\dfrac1x=\ln x+1$.`,
String.raw`1. $\ln(3x)=\ln6 \iff 3x=6 \iff x=2$ (في $]0,+\infty[$). $S=\{2\}$.
2. $\ln(x-1)=0 \iff x-1=1 \iff x=2$. $S=\{2\}$.
3. $f'(x)=\ln x+x\cdot\dfrac1x=\ln x+1$.`
      ),
    },
    medium: {
      title: T("Étude de $\\ln(x^2-1)$", "دراسة $\\ln(x^2-1)$"),
      statement: T(
String.raw`Soit $f(x)=\ln(x^2-1)$.
1. Déterminer le domaine de définition $D_f$.
2. Justifier que $f$ est paire et calculer les limites aux bornes de $D_f$.
3. Calculer $f'(x)$ et dresser le tableau de variation de $f$ sur $]1,+\infty[$.`,
String.raw`لتكن $f(x)=\ln(x^2-1)$.
1. حدد مجموعة التعريف $D_f$.
2. بين أن $f$ زوجية واحسب النهايات عند حدود $D_f$.
3. احسب $f'(x)$ وأنشئ جدول تغيرات $f$ على $]1,+\infty[$.`
      ),
      hints: [
        T("$x^2-1>0 \\iff x<-1$ ou $x>1$.", "$x^2-1>0 \\iff x<-1$ أو $x>1$."),
        T("Dérivée de $\\ln u$ : $\\frac{u'}{u}$.", "مشتقة $\\ln u$: $\\frac{u'}{u}$."),
      ],
      solution: T(
String.raw`1. $D_f=]-\infty,-1[\cup]1,+\infty[$.
2. $(-x)^2-1=x^2-1$, donc $f(-x)=f(x)$ : $f$ est paire. $\lim_{x\to\pm\infty}f(x)=+\infty$ ; $\lim_{x\to1^+}f(x)=\lim_{x\to-1^-}f(x)=-\infty$.
3. $f'(x)=\dfrac{2x}{x^2-1}$ et $f''$ non demandée. Sur $]1,+\infty[$, $f'(x)>0$ : $f$ est strictement croissante. Tableau : $-\infty$ en $1^+$, $+\infty$ en $+\infty$.`,
String.raw`1. $D_f=]-\infty,-1[\cup]1,+\infty[$.
2. $(-x)^2-1=x^2-1$ إذن $f(-x)=f(x)$: $f$ زوجية. $\lim_{x\to\pm\infty}f(x)=+\infty$؛ $\lim_{x\to1^+}f(x)=\lim_{x\to-1^-}f(x)=-\infty$.
3. $f'(x)=\dfrac{2x}{x^2-1}$. على $]1,+\infty[$ لدينا $f'(x)>0$: $f$ تزايدية قطعاً. الجدول: $-\infty$ عند $1^+$ و$+\infty$ عند $+\infty$.`
      ),
    },
    hard: {
      title: T("Inégalité fondamentale et tangente", "متفاوتة أساسية والمماس"),
      statement: T(
String.raw`Soit $f(x)=x-\ln x$ définie sur $]0,+\infty[$.
1. Calculer $f'(x)$ et dresser le tableau de variation de $f$.
2. En déduire que pour tout $x>0$ : $\ln x\leq x-1$, avec égalité ssi $x=1$.
3. Déterminer une équation de la tangente à la courbe de $f$ au point d'abscisse $1$.
4. Résoudre l'équation $\ln x=x-1$.`,
String.raw`لتكن $f(x)=x-\ln x$ المعرفة على $]0,+\infty[$.
1. احسب $f'(x)$ وأنشئ جدول تغيرات $f$.
2. استنتج أنه لكل $x>0$: $\ln x\leq x-1$، مع التساوي إذا وفقط إذا $x=1$.
3. حدد معادلة المماس لمنحنى $f$ عند النقطة ذات الأفصول $1$.
4. حل المعادلة $\ln x=x-1$.`
      ),
      hints: [
        T("$f'(x)=1-\\frac1x=\\frac{x-1}{x}$.", "$f'(x)=1-\\frac1x=\\frac{x-1}{x}$."),
        T("Le minimum de $f$ est $f(1)$.", "الحد الأدنى لـ$f$ هو $f(1)$."),
      ],
      solution: T(
String.raw`1. $f'(x)=1-\dfrac1x=\dfrac{x-1}{x}$. $f'(x)<0$ sur $]0,1[$, $f'(x)>0$ sur $]1,+\infty[$.
$\lim_{x\to0^+}f(x)=+\infty$ (car $-\ln x\to+\infty$), $\lim_{x\to+\infty}f(x)=+\infty$. $f$ décroît puis croît ; minimum en $x=1$ : $f(1)=1$.
2. Pour tout $x>0$, $f(x)\geq f(1)=1$, donc $x-\ln x\geq1$, soit $\ln x\leq x-1$. L'égalité a lieu ssi $x=1$.
3. $f(1)=1$ et $f'(1)=0$ : tangente horizontale $y=1$.
4. $\ln x=x-1 \iff f(x)=1 \iff x=1$. $S=\{1\}$.`,
String.raw`1. $f'(x)=1-\dfrac1x=\dfrac{x-1}{x}$. $f'(x)<0$ على $]0,1[$ و$f'(x)>0$ على $]1,+\infty[$.
$\lim_{x\to0^+}f(x)=+\infty$ و$\lim_{x\to+\infty}f(x)=+\infty$. $f$ تتناقص ثم تتزايد؛ الحد الأدنى عند $x=1$: $f(1)=1$.
2. لكل $x>0$: $f(x)\geq f(1)=1$، إذن $x-\ln x\geq1$، أي $\ln x\leq x-1$. التساوي يتحقق فقط عند $x=1$.
3. $f(1)=1$ و$f'(1)=0$: مماس أفقي $y=1$.
4. $\ln x=x-1 \iff f(x)=1 \iff x=1$. $S=\{1\}$.`
      ),
    },
  },
  {
    slug: "math-logarithme-2bac",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Calculs avec l'exponentielle", "حسابات بالدالة الأسية"),
      statement: T(
String.raw`1. Résoudre dans $\mathbb R$ : $e^{2x-1}=1$.
2. Simplifier $e^{\ln 2+\ln 3}$.
3. Calculer la dérivée de $f(x)=xe^x$.`,
String.raw`1. حل في $\mathbb R$: $e^{2x-1}=1$.
2. بسط $e^{\ln 2+\ln 3}$.
3. احسب مشتقة $f(x)=xe^x$.`
      ),
      hints: [
        T("$e^a=1 \\iff a=0$.", "$e^a=1 \\iff a=0$."),
        T("$e^{\\ln a}=a$ pour $a>0$.", "$e^{\\ln a}=a$ لـ $a>0$."),
      ],
      solution: T(
String.raw`1. $e^{2x-1}=1=e^0 \iff 2x-1=0 \iff x=\dfrac12$. $S=\{\frac12\}$.
2. $e^{\ln2+\ln3}=e^{\ln6}=6$.
3. $f'(x)=1\cdot e^x+x e^x=(x+1)e^x$.`,
String.raw`1. $e^{2x-1}=1=e^0 \iff 2x-1=0 \iff x=\dfrac12$. $S=\{\frac12\}$.
2. $e^{\ln2+\ln3}=e^{\ln6}=6$.
3. $f'(x)=e^x+xe^x=(x+1)e^x$.`
      ),
    },
    medium: {
      title: T("Étude de $(x+1)e^{-x}$", "دراسة $(x+1)e^{-x}$"),
      statement: T(
String.raw`Soit $f(x)=(x+1)e^{-x}$.
1. Calculer $f'(x)$ et vérifier que $f'(x)=-xe^{-x}$.
2. Dresser le tableau de variation de $f$.
3. Calculer $\lim_{x\to+\infty}f(x)$ et $\lim_{x\to-\infty}f(x)$.
4. En déduire le maximum de $f$ sur $\mathbb R$.`,
String.raw`لتكن $f(x)=(x+1)e^{-x}$.
1. احسب $f'(x)$ وتحقق من أن $f'(x)=-xe^{-x}$.
2. أنشئ جدول تغيرات $f$.
3. احسب $\lim_{x\to+\infty}f(x)$ و $\lim_{x\to-\infty}f(x)$.
4. استنتج القيمة القصوى لـ$f$ على $\mathbb R$.`
      ),
      hints: [
        T("$(uv)'=u'v+uv'$ avec $v'=-e^{-x}$.", "$(uv)'=u'v+uv'$ مع $v'=-e^{-x}$."),
        T("En $+\\infty$, $xe^{-x}\\to0$ (croissances comparées).", "عند $+\\infty$، $xe^{-x}\\to0$ (المقارنة في النمو)."),
      ],
      solution: T(
String.raw`1. $f'(x)=1\cdot e^{-x}+(x+1)(-e^{-x})=e^{-x}(1-x-1)=-xe^{-x}$.
2. $e^{-x}>0$, donc $f'(x)$ a le signe de $-x$ : $f$ est croissante sur $]-\infty,0]$ et décroissante sur $[0,+\infty[$.
3. $\lim_{x\to+\infty}(x+1)e^{-x}=0$ ; $\lim_{x\to-\infty}(x+1)e^{-x}=+\infty$ (car $x+1\to-\infty$ et $e^{-x}\to+\infty$).
4. Maximum en $x=0$ : $f(0)=1$.`,
String.raw`1. $f'(x)=e^{-x}+(x+1)(-e^{-x})=-xe^{-x}$.
2. $e^{-x}>0$ إذن إشارة $f'(x)$ هي إشارة $-x$: $f$ تزايدية على $]-\infty,0]$ وتناقصية على $[0,+\infty[$.
3. $\lim_{x\to+\infty}f(x)=0$؛ $\lim_{x\to-\infty}f(x)=+\infty$.
4. القيمة القصوى عند $x=0$: $f(0)=1$.`
      ),
    },
    hard: {
      title: T("Discussion de l'équation $xe^x=m$", "مناقشة المعادلة $xe^x=m$"),
      statement: T(
String.raw`Soit $f(x)=xe^x$ définie sur $\mathbb R$ et $m$ un réel.
1. Calculer $f'(x)$, dresser le tableau de variation de $f$ et calculer les limites aux bornes.
2. Discuter, suivant les valeurs de $m$, le nombre de solutions de l'équation $f(x)=m$.
3. Résoudre l'inéquation $f(x)\geq0$.`,
String.raw`لتكن $f(x)=xe^x$ المعرفة على $\mathbb R$ و$m$ عدداً حقيقياً.
1. احسب $f'(x)$ وأنشئ جدول تغيرات $f$ واحسب النهايات عند الحدود.
2. ناقش حسب قيم $m$ عدد حلول المعادلة $f(x)=m$.
3. حل المتراجحة $f(x)\geq0$.`
      ),
      hints: [
        T("$f'(x)=(x+1)e^x$.", "$f'(x)=(x+1)e^x$."),
        T("Minimum en $x=-1$ : $f(-1)=-e^{-1}$.", "الحد الأدنى عند $x=-1$: $f(-1)=-e^{-1}$."),
      ],
      solution: T(
String.raw`1. $f'(x)=e^x+xe^x=(x+1)e^x$. $f'(x)<0$ si $x<-1$, $f'(x)>0$ si $x>-1$. $f$ décroît sur $]-\infty,-1]$ de $0^-$ à $-e^{-1}$, puis croît sur $[-1,+\infty[$ de $-e^{-1}$ à $+\infty$. De plus $\lim_{x\to-\infty}xe^x=0$ et $\lim_{x\to+\infty}xe^x=+\infty$.
2. D'après le tableau : si $m<-e^{-1}$ : aucune solution ; si $m=-e^{-1}$ : une solution ($x=-1$) ; si $-e^{-1}<m<0$ : deux solutions ; si $m\geq0$ : une seule solution.
3. $f(x)\geq0 \iff x\geq0$ (car $e^x>0$). $S=[0,+\infty[$.`,
String.raw`1. $f'(x)=(x+1)e^x$. $f'(x)<0$ إذا $x<-1$ و$f'(x)>0$ إذا $x>-1$. $f$ تناقصية على $]-\infty,-1]$ من $0^-$ إلى $-e^{-1}$، ثم تزايدية على $[-1,+\infty[$ من $-e^{-1}$ إلى $+\infty$. كما أن $\lim_{x\to-\infty}f(x)=0$ و$\lim_{x\to+\infty}f(x)=+\infty$.
2. حسب الجدول: إذا $m<-e^{-1}$: لا حل؛ إذا $m=-e^{-1}$: حل واحد ($x=-1$)؛ إذا $-e^{-1}<m<0$: حلان؛ إذا $m\geq0$: حل واحد.
3. $f(x)\geq0 \iff x\geq0$ (لأن $e^x>0$). $S=[0,+\infty[$.`
      ),
    },
  },
  {
    slug: "math-calcul-integral",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Intégrales directes", "تكاملات مباشرة"),
      statement: T(
String.raw`Calculer :
1. $I=\int_0^1(3x^2+2x)\,dx$
2. $J=\int_0^1 e^x\,dx$
3. $K=\int_1^2\dfrac1x\,dx$`,
String.raw`احسب:
1. $I=\int_0^1(3x^2+2x)\,dx$
2. $J=\int_0^1 e^x\,dx$
3. $K=\int_1^2\dfrac1x\,dx$`
      ),
      hints: [
        T("Primitive de $x^n$ : $\\frac{x^{n+1}}{n+1}$.", "أصل $x^n$: $\\frac{x^{n+1}}{n+1}$."),
        T("Une primitive de $1/x$ est $\\ln x$.", "أصل $1/x$ هو $\\ln x$."),
      ],
      solution: T(
String.raw`1. $I=\left[x^3+x^2\right]_0^1=1+1=2$.
2. $J=\left[e^x\right]_0^1=e-1$.
3. $K=\left[\ln x\right]_1^2=\ln2-\ln1=\ln2$.`,
String.raw`1. $I=\left[x^3+x^2\right]_0^1=2$.
2. $J=\left[e^x\right]_0^1=e-1$.
3. $K=\left[\ln x\right]_1^2=\ln2$.`
      ),
    },
    medium: {
      title: T("Changement de variable et intégration par parties", "تغيير المتغير والمكاملة بالتجزئة"),
      statement: T(
String.raw`1. Calculer $A=\int_1^e \dfrac{\ln x}{x}\,dx$ à l'aide du changement de variable $u=\ln x$.
2. Calculer $B=\int_0^1 xe^x\,dx$ à l'aide d'une intégration par parties.`,
String.raw`1. احسب $A=\int_1^e \dfrac{\ln x}{x}\,dx$ باستعمال تغيير المتغير $u=\ln x$.
2. احسب $B=\int_0^1 xe^x\,dx$ باستعمال المكاملة بالتجزئة.`
      ),
      hints: [
        T("Avec $u=\\ln x$, $du=\\frac{dx}{x}$ et $x=1\\mapsto u=0$, $x=e\\mapsto u=1$.", "مع $u=\\ln x$، $du=\\frac{dx}{x}$ و$x=1\\mapsto u=0$، $x=e\\mapsto u=1$."),
        T("Poser $u=x$, $v'=e^x$.", "ضع $u=x$ و$v'=e^x$."),
      ],
      solution: T(
String.raw`1. $u=\ln x \Rightarrow du=\dfrac{dx}{x}$ ; bornes : $x=1\Rightarrow u=0$, $x=e\Rightarrow u=1$.
$$A=\int_0^1 u\,du=\left[\frac{u^2}{2}\right]_0^1=\frac12.$$
2. Posons $u=x$, $v'=e^x$, donc $u'=1$, $v=e^x$ :
$$B=\left[xe^x\right]_0^1-\int_0^1 e^x\,dx=e-\left[e^x\right]_0^1=e-(e-1)=1.$$`,
String.raw`1. $u=\ln x \Rightarrow du=\dfrac{dx}{x}$؛ الحدود: $x=1\Rightarrow u=0$ و$x=e\Rightarrow u=1$.
$$A=\int_0^1 u\,du=\left[\frac{u^2}{2}\right]_0^1=\frac12.$$
2. نضع $u=x$ و$v'=e^x$، إذن $u'=1$ و$v=e^x$:
$$B=\left[xe^x\right]_0^1-\int_0^1 e^x\,dx=e-\left[e^x\right]_0^1=1.$$`
      ),
    },
    hard: {
      title: T("Aire sous une courbe logarithmique", "المساحة تحت منحنى لوغاريتمي"),
      statement: T(
String.raw`Soit $f(x)=x\ln x$ définie sur $]0,+\infty[$ et $\mathcal C$ sa courbe dans un repère orthonormé.
1. Montrer que la fonction $F(x)=\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}$ est une primitive de $f$ sur $]0,+\infty[$.
2. Calculer l'intégrale $I=\int_1^e x\ln x\,dx$.
3. En déduire l'aire $\mathcal A$ de la partie du plan limitée par $\mathcal C$, l'axe des abscisses et les droites $x=1$ et $x=e$.`,
String.raw`لتكن $f(x)=x\ln x$ المعرفة على $]0,+\infty[$ و$\mathcal C$ منحناها في معلم متعامد ممنظم.
1. بين أن الدالة $F(x)=\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}$ أصل للدالة $f$ على $]0,+\infty[$.
2. احسب التكامل $I=\int_1^e x\ln x\,dx$.
3. استنتج مساحة $\mathcal A$ للجزء من المستوي المحدد بـ$\mathcal C$ ومحور الأفاصيل والمستقيمين $x=1$ و$x=e$.`
      ),
      hints: [
        T("Dériver $F$ terme à terme.", "اشتق $F$ حداً حداً."),
        T("Aire = $\\int_a^b f(x)\,dx$ en unités d'aire si $f\\geq0$.", "المساحة = $\\int_a^b f(x)\,dx$ بوحدات المساحة إذا $f\\geq0$."),
      ],
      solution: T(
String.raw`1. $F'(x)=\left(\dfrac{x^2}{2}\cdot\dfrac1x+x\ln x\right)-\dfrac{2x}{4}=\dfrac x2+x\ln x-\dfrac x2=x\ln x=f(x)$. Donc $F$ est une primitive de $f$.
2. $I=\left[\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}\right]_1^e=\left(\dfrac{e^2}{2}-\dfrac{e^2}{4}\right)-\left(0-\dfrac14\right)=\dfrac{e^2}{4}+\dfrac14=\dfrac{e^2+1}{4}$.
3. Sur $[1,e]$, $x>0$ et $\ln x\geq0$, donc $f(x)\geq0$. L'aire vaut
$$\mathcal A=I=\frac{e^2+1}{4}\ \text{u.a.}\approx2{,}10\ \text{u.a.}$$`,
String.raw`1. $F'(x)=\left(\dfrac{x^2}{2}\cdot\dfrac1x+x\ln x\right)-\dfrac{2x}{4}=x\ln x=f(x)$. إذن $F$ أصل للدالة $f$.
2. $I=\left[\dfrac{x^2}{2}\ln x-\dfrac{x^2}{4}\right]_1^e=\dfrac{e^2+1}{4}$.
3. على $[1,e]$ لدينا $f(x)\geq0$، إذن المساحة:
$$\mathcal A=I=\frac{e^2+1}{4}\ \text{و.م.}\approx2{,}10\ \text{و.م.}$$`
      ),
    },
  },
  {
    slug: "math-equations-differentielles-2bac",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Équations différentielles usuelles", "معادلات تفاضلية مألوفة"),
      statement: T(
String.raw`1. Résoudre l'équation différentielle $y'=2y$.
2. Résoudre $y'+y=0$.
3. Donner la solution générale de $y''+y=0$.`,
String.raw`1. حل المعادلة التفاضلية $y'=2y$.
2. حل $y'+y=0$.
3. أعط الحل العام للمعادلة $y''+y=0$.`
      ),
      hints: [
        T("$y'=ay$ a pour solutions $Ce^{ax}$.", "حلول $y'=ay$ هي $Ce^{ax}$."),
        T("$y''+\\omega^2y=0$ a pour solutions $A\\cos(\\omega x)+B\\sin(\\omega x)$.", "حلول $y''+\\omega^2y=0$ هي $A\\cos(\\omega x)+B\\sin(\\omega x)$."),
      ],
      solution: T(
String.raw`1. $y(x)=C e^{2x}$, $C\in\mathbb R$.
2. $y(x)=C e^{-x}$, $C\in\mathbb R$.
3. Pour $\omega=1$ : $y(x)=A\cos x+B\sin x$, $A,B\in\mathbb R$.`,
String.raw`1. $y(x)=C e^{2x}$ حيث $C\in\mathbb R$.
2. $y(x)=C e^{-x}$ حيث $C\in\mathbb R$.
3. من أجل $\omega=1$: $y(x)=A\cos x+B\sin x$ حيث $A,B\in\mathbb R$.`
      ),
    },
    medium: {
      title: T("Problème de Cauchy du premier ordre", "مسألة كوشي من الرتبة الأولى"),
      statement: T(
String.raw`On considère l'équation différentielle $(E): y'+2y=4$.
1. Déterminer une solution constante de $(E)$.
2. Résoudre l'équation homogène $y'+2y=0$ et en déduire la solution générale de $(E)$.
3. Déterminer la solution $y$ de $(E)$ vérifiant $y(0)=1$.
4. Calculer $\lim_{x\to+\infty}y(x)$.`,
String.raw`نعتبر المعادلة التفاضلية $(E): y'+2y=4$.
1. حدد حلاً ثابتاً لـ$(E)$.
2. حل المعادلة المتجانسة $y'+2y=0$ واستنتج الحل العام لـ$(E)$.
3. حدد الحل $y$ لـ$(E)$ الذي يحقق $y(0)=1$.
4. احسب $\lim_{x\to+\infty}y(x)$.`
      ),
      hints: [
        T("Solution particulière constante : $y=2$.", "حل خاص ثابت: $y=2$."),
        T("Solution générale = particulière + homogène.", "الحل العام = حل خاص + حل متجانس."),
      ],
      solution: T(
String.raw`1. Si $y=k$ constante, alors $2k=4$, donc $k=2$ : $y_0(x)=2$.
2. $y'+2y=0$ a pour solutions $Ce^{-2x}$. La solution générale de $(E)$ est $y(x)=2+Ce^{-2x}$.
3. $y(0)=1 \Rightarrow 2+C=1 \Rightarrow C=-1$, donc $y(x)=2-e^{-2x}$.
4. $e^{-2x}\to0$ quand $x\to+\infty$, donc $\lim_{x\to+\infty}y(x)=2$.`,
String.raw`1. إذا كان $y=k$ ثابتاً فإن $2k=4$ إذن $k=2$: $y_0(x)=2$.
2. حلول $y'+2y=0$ هي $Ce^{-2x}$. الحل العام لـ$(E)$ هو $y(x)=2+Ce^{-2x}$.
3. $y(0)=1 \Rightarrow C=-1$، إذن $y(x)=2-e^{-2x}$.
4. عندما $x\to+\infty$، $e^{-2x}\to0$، إذن $\lim_{x\to+\infty}y(x)=2$.`
      ),
    },
    hard: {
      title: T("Oscillateur harmonique", "مذبذب توافقي"),
      statement: T(
String.raw`On considère $(E): y''+4y=0$.
1. Donner la solution générale de $(E)$.
2. Déterminer la solution $y$ vérifiant $y(0)=1$ et $y'(0)=2$.
3. Mettre cette solution sous la forme $y(x)=\sqrt2\cos(2x-\varphi)$ et donner une période de $y$.`,
String.raw`نعتبر $(E): y''+4y=0$.
1. أعط الحل العام لـ$(E)$.
2. حدد الحل $y$ الذي يحقق $y(0)=1$ و$y'(0)=2$.
3. اكتب هذا الحل على الشكل $y(x)=\sqrt2\cos(2x-\varphi)$ وأعط دوراً لـ$y$.`
      ),
      hints: [
        T("Ici $\\omega=2$.", "هنا $\\omega=2$."),
        T("$A\\cos2x+B\\sin2x=\\sqrt{A^2+B^2}\\cos(2x-\\varphi)$ avec $\\cos\\varphi=A/R$, $\\sin\\varphi=B/R$.", "$A\\cos2x+B\\sin2x=\\sqrt{A^2+B^2}\\cos(2x-\\varphi)$."),
      ],
      solution: T(
String.raw`1. $y(x)=A\cos2x+B\sin2x$, $A,B\in\mathbb R$.
2. $y(0)=A=1$. $y'(x)=-2A\sin2x+2B\cos2x$, donc $y'(0)=2B=2\Rightarrow B=1$. Ainsi $y(x)=\cos2x+\sin2x$.
3. $R=\sqrt{1^2+1^2}=\sqrt2$ et $\cos\varphi=\frac{1}{\sqrt2}$, $\sin\varphi=\frac{1}{\sqrt2}$, donc $\varphi=\frac\pi4$. $y(x)=\sqrt2\cos\left(2x-\frac\pi4\right)$. La période est $T=\frac{2\pi}{2}=\pi$.`,
String.raw`1. $y(x)=A\cos2x+B\sin2x$ حيث $A,B\in\mathbb R$.
2. $y(0)=A=1$. و$y'(x)=-2A\sin2x+2B\cos2x$ إذن $y'(0)=2B=2\Rightarrow B=1$. الحل $y(x)=\cos2x+\sin2x$.
3. $R=\sqrt2$ و$\cos\varphi=\sin\varphi=\frac{1}{\sqrt2}$ إذن $\varphi=\frac\pi4$ و$y(x)=\sqrt2\cos\left(2x-\frac\pi4\right)$. الدور $T=\pi$.`
      ),
    },
  },
  {
    slug: "math-complexes",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Module, argument et carré", "المعيار والعمدة والمربع"),
      statement: T(
String.raw`Soit $z=1+i$.
1. Calculer $|z|$ et $\arg(z)$.
2. Calculer $z^2$ sous forme algébrique, puis sous forme trigonométrique.
3. Application : en déduire $\cos\frac\pi2+i\sin\frac\pi2$.`,
String.raw`لتكن $z=1+i$.
1. احسب $|z|$ و$\arg(z)$.
2. احسب $z^2$ بالشكل الجبري ثم بالشكل المثلثي.
3. استنتج $\cos\frac\pi2+i\sin\frac\pi2$.`
      ),
      hints: [
        T("$|1+i|=\\sqrt{1^2+1^2}$.", "$|1+i|=\\sqrt{1^2+1^2}$."),
        T("$z^2=|z|^2 e^{2i\arg z}$.", "$z^2=|z|^2 e^{2i\arg z}$."),
      ],
      solution: T(
String.raw`1. $|z|=\sqrt{1+1}=\sqrt2$ et $\arg(z)=\dfrac\pi4$ car $\cos\theta=\sin\theta=\frac1{\sqrt2}$.
2. $z^2=(1+i)^2=1+2i+i^2=2i$. Et $z^2=(\sqrt2)^2e^{2i\pi/4}=2e^{i\pi/2}=2\left(\cos\frac\pi2+i\sin\frac\pi2\right)$.
3. En identifiant : $\cos\frac\pi2+i\sin\frac\pi2=i$.`,
String.raw`1. $|z|=\sqrt2$ و$\arg(z)=\dfrac\pi4$.
2. $z^2=(1+i)^2=2i$. وأيضاً $z^2=2e^{i\pi/2}=2\left(\cos\frac\pi2+i\sin\frac\pi2\right)$.
3. بالمطابقة: $\cos\frac\pi2+i\sin\frac\pi2=i$.`
      ),
    },
    medium: {
      title: T("Équation du second degré dans $\\mathbb C$", "معادلة من الدرجة الثانية في $\\mathbb C$"),
      statement: T(
String.raw`On considère l'équation $(E): z^2-2z+5=0$.
1. Calculer le discriminant $\Delta$ et résoudre $(E)$ dans $\mathbb C$.
2. Calculer le module et un argument de chacune des solutions.
3. Écrire les solutions sous forme trigonométrique.`,
String.raw`نعتبر المعادلة $(E): z^2-2z+5=0$.
1. احسب المميز $\Delta$ وحل $(E)$ في $\mathbb C$.
2. احسب معيار وعمدة كل حل.
3. اكتب الحلين بالشكل المثلثي.`
      ),
      hints: [
        T("$\\Delta=4-20=-16=(4i)^2$.", "$\\Delta=4-20=-16=(4i)^2$."),
        T("Pour $z=1+2i$, $\\cos\\theta=\\frac1{\\sqrt5}$, $\\sin\\theta=\\frac2{\\sqrt5}$.", "من أجل $z=1+2i$: $\\cos\\theta=\\frac1{\\sqrt5}$ و$\\sin\\theta=\\frac2{\\sqrt5}$."),
      ],
      solution: T(
String.raw`1. $\Delta=(-2)^2-4\cdot1\cdot5=4-20=-16$. Les solutions sont $z_1=\dfrac{2-4i}{2}=1-2i$ et $z_2=1+2i$.
2. $|z_1|=|z_2|=\sqrt{1^2+2^2}=\sqrt5$. Pour $z_2=1+2i$, $\cos\theta_2=\frac1{\sqrt5}>0$, $\sin\theta_2=\frac2{\sqrt5}>0$, donc $\theta_2\equiv\arctan2\pmod{2\pi}$. Pour $z_1=\overline{z_2}$, $\theta_1=-\theta_2$.
3. $z_2=\sqrt5\left(\cos\theta_2+i\sin\theta_2\right)$ et $z_1=\sqrt5\left(\cos\theta_2-i\sin\theta_2\right)$.`,
String.raw`1. $\Delta=(-2)^2-4\cdot1\cdot5=-16$. الحلان هما $z_1=1-2i$ و$z_2=1+2i$.
2. $|z_1|=|z_2|=\sqrt5$. من أجل $z_2$: $\theta_2\equiv\arctan2\pmod{2\pi}$، ومن أجل $z_1=\overline{z_2}$: $\theta_1=-\theta_2$.
3. $z_2=\sqrt5(\cos\theta_2+i\sin\theta_2)$ و$z_1=\sqrt5(\cos\theta_2-i\sin\theta_2)$.`
      ),
    },
    hard: {
      title: T("Rotation et triangle rectangle isocèle", "الدوران والمثلث القائم متساوي الساقين"),
      statement: T(
String.raw`Le plan complexe est muni d'un repère orthonormé. On donne $A(1+i)$, $B(2-i)$ et $C$ l'image de $A$ par la rotation de centre $B$ et d'angle $\dfrac\pi2$.
1. Calculer l'affixe $c$ de $C$.
2. Montrer que le triangle $ABC$ est rectangle et isocèle en $B$.
3. Calculer $|c|$ et donner un argument de $c$.
4. Calculer la longueur $AC$.`,
String.raw`المستوى العقدي منسوب إلى معلم متعامد ممنظم. نعطي $A(1+i)$ و$B(2-i)$ ولتكن $C$ صورة $A$ بالدوران الذي مركزه $B$ وزاويته $\dfrac\pi2$.
1. احسب أفصول $C$ المنتمي إلى $\mathbb C$.
2. بين أن المثلث $ABC$ قائم الزاوية ومتساوي الساقين في $B$.
3. احسب $|c|$ وأعط عمدة لـ$c$.
4. احسب الطول $AC$.`
      ),
      hints: [
        T("Rotation : $c-b=e^{i\\pi/2}(a-b)=i(a-b)$.", "الدوران: $c-b=e^{i\\pi/2}(a-b)=i(a-b)$."),
        T("$CA/BA=|i|=1$ et $(\\vec{BA},\\vec{BC})\\equiv\\frac\\pi2$.", "$CA/BA=|i|=1$ و$(\\vec{BA},\\vec{BC})\\equiv\\frac\\pi2$."),
      ],
      solution: T(
String.raw`1. $c-b=i(a-b)$ avec $a-b=(1+i)-(2-i)=-1+2i$. Donc $c-b=i(-1+2i)=-i+2i^2=-2-i$, d'où $c=(2-i)+(-2-i)=-2i$.
2. $\dfrac{c-b}{a-b}=i$, donc $\left|\dfrac{c-b}{a-b}\right|=1$ et $\arg\left(\dfrac{c-b}{a-b}\right)=\dfrac\pi2$. Ainsi $BC=BA$ et $(\vec{BA},\vec{BC})\equiv\dfrac\pi2$ : le triangle est rectangle et isocèle en $B$.
3. $|c|=|-2i|=2$ et $\arg(c)=-\dfrac\pi2$.
4. $AC=|c-a|=|-2i-(1+i)|=|-1-3i|=\sqrt{1+9}=\sqrt{10}$.`,
String.raw`1. $c-b=i(a-b)$ مع $a-b=(1+i)-(2-i)=-1+2i$. إذن $c-b=i(-1+2i)=-2-i$ و$c=-2i$.
2. $\dfrac{c-b}{a-b}=i$، إذن $\left|\dfrac{c-b}{a-b}\right|=1$ و$\arg\left(\dfrac{c-b}{a-b}\right)=\dfrac\pi2$. أي $BC=BA$ و$(\vec{BA},\vec{BC})\equiv\dfrac\pi2$: المثلث قائم ومتساوي الساقين في $B$.
3. $|c|=2$ و$\arg(c)=-\dfrac\pi2$.
4. $AC=|-1-3i|=\sqrt{10}$.`
      ),
    },
  },
  {
    slug: "math-geometrie-1bac",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Équation d'un plan", "معادلة مستوى"),
      statement: T(
String.raw`Dans l'espace muni d'un repère orthonormé, on donne $A(1,0,0)$, $B(0,1,0)$ et $C(0,0,1)$.
1. Calculer les coordonnées des vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
2. Montrer que $\vec n(1,1,1)$ est orthogonal à $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
3. En déduire une équation cartésienne du plan $(ABC)$.`,
String.raw`في الفضاء الممنظم نعطي $A(1,0,0)$ و$B(0,1,0)$ و$C(0,0,1)$.
1. احسب إحداثيات $\overrightarrow{AB}$ و$\overrightarrow{AC}$.
2. بين أن $\vec n(1,1,1)$ عمودي على $\overrightarrow{AB}$ و$\overrightarrow{AC}$.
3. استنتج معادلة ديكارتية للمستوى $(ABC)$.`
      ),
      hints: [
        T("$\\overrightarrow{AB}=(-1,1,0)$ et $\\overrightarrow{AC}=(-1,0,1)$.", "$\\overrightarrow{AB}=(-1,1,0)$ و$\\overrightarrow{AC}=(-1,0,1)$."),
        T("Plan passant par $A$ de vecteur normal $\\vec n$ : $\\vec n\\cdot\\overrightarrow{AM}=0$.", "المستوى المار من $A$ والناظم $\\vec n$: $\\vec n\\cdot\\overrightarrow{AM}=0$."),
      ],
      solution: T(
String.raw`1. $\overrightarrow{AB}=(-1,1,0)$ et $\overrightarrow{AC}=(-1,0,1)$.
2. $\vec n\cdot\overrightarrow{AB}=-1+1+0=0$ et $\vec n\cdot\overrightarrow{AC}=-1+0+1=0$. Donc $\vec n$ est normal au plan $(ABC)$.
3. Pour $M(x,y,z)$ dans $(ABC)$ : $(x-1)+(y-0)+(z-0)=0$, soit $\boxed{x+y+z-1=0}$.`,
String.raw`1. $\overrightarrow{AB}=(-1,1,0)$ و$\overrightarrow{AC}=(-1,0,1)$.
2. $\vec n\cdot\overrightarrow{AB}=0$ و$\vec n\cdot\overrightarrow{AC}=0$ إذن $\vec n$ ناظم للمستوى $(ABC)$.
3. من أجل $M(x,y,z)$: $(x-1)+y+z=0$ أي $\boxed{x+y+z-1=0}$.`
      ),
    },
    medium: {
      title: T("Sphère dans l'espace", "كرة في الفضاء"),
      statement: T(
String.raw`Dans l'espace, on considère la sphère $(S)$ de centre $\Omega(1,-2,3)$ et de rayon $3$.
1. Donner une équation cartésienne de $(S)$.
2. Le point $A(2,-1,1)$ appartient-il à $(S)$ ? Est-il intérieur ou extérieur ?
3. Déterminer le rayon et le centre du cercle d'intersection de $(S)$ avec le plan $z=2$.`,
String.raw`في الفضاء نعتبر الكرة $(S)$ مركزها $\Omega(1,-2,3)$ وشعاعها $3$.
1. أعط معادلة ديكارتية لـ$(S)$.
2. هل $A(2,-1,1)$ تنتمي إلى $(S)$؟ هل هي داخلية أم خارجية؟
3. حدد مركز وشعاع دائرة تقاطع $(S)$ مع المستوى $z=2$.`
      ),
      hints: [
        T("$(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2=R^2$.", "$(x-x_\Omega)^2+(y-y_\Omega)^2+(z-z_\Omega)^2=R^2$."),
        T("Distance de $\Omega$ au plan $z=2$ égale $|3-2|=1$.", "بعد $\Omega$ عن المستوى $z=2$ يساوي $|3-2|=1$."),
      ],
      solution: T(
String.raw`1. $(S): (x-1)^2+(y+2)^2+(z-3)^2=9$.
2. $\Omega A^2=(2-1)^2+(-1+2)^2+(1-3)^2=1+1+4=6$. Comme $6<9$, $A$ est à l'intérieur de la sphère (il n'appartient pas à $(S)$).
3. Le centre $H$ du cercle est le projeté orthogonal de $\Omega$ sur $z=2$ : $H(1,-2,2)$. La distance $\Omega H=1$, donc le rayon du cercle est $r=\sqrt{R^2-\Omega H^2}=\sqrt{9-1}=2\sqrt2$.`,
String.raw`1. $(S): (x-1)^2+(y+2)^2+(z-3)^2=9$.
2. $\Omega A^2=6<9$ إذن $A$ داخل الكرة وليست على $(S)$.
3. المركز $H$ هو المسقط العمودي لـ$\Omega$ على $z=2$: $H(1,-2,2)$. البعد $\Omega H=1$، إذن شعاع الدائرة $r=\sqrt{9-1}=2\sqrt2$.`
      ),
    },
    hard: {
      title: T("Intersection d'une droite et d'un plan", "تقاطع مستقيم ومستوى"),
      statement: T(
String.raw`Dans l'espace, on donne la droite $(d)$ de représentation paramétrique
$x=1+t$, $y=2-t$, $z=3+2t$ ($t\in\mathbb R$), et le plan $(P): x+2y-z+1=0$.
1. Donner un point et un vecteur directeur de $(d)$.
2. Montrer que $(d)$ coupe $(P)$ en un unique point $I$ et calculer ses coordonnées.
3. Calculer la distance du point $A(1,2,3)$ au plan $(P)$.
4. Calculer la distance de l'origine $O$ à la droite $(d)$.`,
String.raw`في الفضاء نعطي المستقيم $(d)$ بالتمثيل البارامتري
$x=1+t$، $y=2-t$، $z=3+2t$ ($t\in\mathbb R$)، والمستوى $(P): x+2y-z+1=0$.
1. أعط نقطة ومتجهة موجهة لـ$(d)$.
2. بين أن $(d)$ تقطع $(P)$ في نقطة وحيدة $I$ واحسب إحداثياتها.
3. احسب بعد النقطة $A(1,2,3)$ عن المستوى $(P)$.
4. احسب بعد المبدأ $O$ عن المستقيم $(d)$.`
      ),
      hints: [
        T("Remplacer $x,y,z$ par leur expression dans l'équation de $(P)$.", "عوض $x,y,z$ بتعابيرها في معادلة $(P)$."),
        T("Distance point-plan : $\\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}$.", "بعد نقطة عن مستوى: $\\frac{|ax_A+by_A+cz_A+d|}{\\sqrt{a^2+b^2+c^2}}$."),
      ],
      solution: T(
String.raw`1. Un point : $A_0(1,2,3)$ (pour $t=0$). Un vecteur directeur : $\vec u(1,-1,2)$.
2. Dans $(P)$ : $(1+t)+2(2-t)-(3+2t)+1=3-3t$. Donc $3-3t=0 \iff t=1$. Le point d'intersection est $I(2,1,5)$. Comme $\vec u\cdot\vec n=1-2-2=-3\neq0$, la droite n'est pas parallèle au plan : l'intersection est unique.
3. $d(A,(P))=\dfrac{|1+4-3+1|}{\sqrt{1+4+1}}=\dfrac{3}{\sqrt6}=\dfrac{\sqrt6}{2}$.
4. $d(O,(d))=\dfrac{\|\overrightarrow{OA_0}\times\vec u\|}{\|\vec u\|}$ avec $\overrightarrow{OA_0}=(1,2,3)$.
$\overrightarrow{OA_0}\times\vec u=(2\cdot2-3\cdot(-1),\,3\cdot1-1\cdot2,\,1\cdot(-1)-2\cdot1)=(7,1,-3)$.
Donc $d(O,(d))=\dfrac{\sqrt{49+1+9}}{\sqrt{6}}=\dfrac{\sqrt{59}}{\sqrt6}=\sqrt{\dfrac{59}{6}}$.`,
String.raw`1. نقطة: $A_0(1,2,3)$ (عند $t=0$). متجهة موجهة: $\vec u(1,-1,2)$.
2. في $(P)$: $(1+t)+2(2-t)-(3+2t)+1=3-3t$. إذن $t=1$ ونقطة التقاطع $I(2,1,5)$. وبما أن $\vec u\cdot\vec n=-3\neq0$ فالمستقيم ليس موازياً للمستوى، إذن التقاطع وحيد.
3. $d(A,(P))=\dfrac{3}{\sqrt6}=\dfrac{\sqrt6}{2}$.
4. $d(O,(d))=\dfrac{\|\overrightarrow{OA_0}\times\vec u\|}{\|\vec u\|}=\dfrac{\sqrt{59}}{\sqrt6}=\sqrt{\dfrac{59}{6}}$.`
      ),
    },
  },
  {
    slug: "math-probabilites",
    subject: "math",
    level: "2bac",
    filieres: ALL2,
    easy: {
      title: T("Probabilités avec un dé", "احتمالات برمي حجر النرد"),
      statement: T(
String.raw`On lance un dé équilibré à six faces numérotées de 1 à 6.
1. Calculer la probabilité d'obtenir un nombre pair.
2. Calculer la probabilité d'obtenir un nombre strictement supérieur à 4.
3. On lance deux dés équilibrés. Calculer la probabilité d'obtenir une somme égale à 7.`,
String.raw`نرمي حجر نرد متوازناً بستة أوجه مرقمة من 1 إلى 6.
1. احسب احتمال الحصول على عدد زوجي.
2. احسب احتمال الحصول على عدد أكبر قطعاً من 4.
3. نرمي حجري نرد متوازنين. احسب احتمال الحصول على مجموع يساوي 7.`
      ),
      hints: [
        T("Univers équiprobable à 6 issues.", "كون متساوي الاحتمال من 6 إمكانيات."),
        T("Pour deux dés, 36 issues ; compter les couples de somme 7.", "لحجري نرد 36 إمكانية؛ عد الأزواج التي مجموعها 7."),
      ],
      solution: T(
String.raw`1. Issues favorables : $\{2,4,6\}$, donc $P=\dfrac36=\dfrac12$.
2. Issues favorables : $\{5,6\}$, donc $P=\dfrac26=\dfrac13$.
3. Les couples de somme 7 sont $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ : $6$ issues sur $36$, donc $P=\dfrac6{36}=\dfrac16$.`,
String.raw`1. الحالات الملائمة: $\{2,4,6\}$ إذن $P=\dfrac36=\dfrac12$.
2. الحالات الملائمة: $\{5,6\}$ إذن $P=\dfrac26=\dfrac13$.
3. الأزواج التي مجموعها 7: $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$ أي $6$ من $36$، إذن $P=\dfrac16$.`
      ),
    },
    medium: {
      title: T("Tirage sans remise", "سحب بدون إرجاع"),
      statement: T(
String.raw`Une urne contient $3$ boules rouges et $5$ boules blanches. On tire simultanément $2$ boules.
1. Calculer la probabilité d'obtenir deux boules rouges.
2. Calculer la probabilité d'obtenir une boule de chaque couleur.
3. Calculer la probabilité d'obtenir au moins une boule rouge.`,
String.raw`صندوق يحتوي على $3$ كرات حمراء و$5$ كرات بيضاء. نسحب آنياً $2$ كرتين.
1. احسب احتمال الحصول على كرتين حمراوين.
2. احسب احتمال الحصول على كرة من كل لون.
3. احسب احتمال الحصول على كرة حمراء واحدة على الأقل.`
      ),
      hints: [
        T("Nombre total de tirages : $\\binom82=28$.", "عدد السحبات الكلي: $\\binom82=28$."),
        T("« Au moins une rouge » = événement contraire de « deux blanches ».", "«كرة حمراء على الأقل» = نفي «كرتين بيضاوين»."),
      ],
      solution: T(
String.raw`1. $P(\text{deux rouges})=\dfrac{\binom32}{\binom82}=\dfrac3{28}$.
2. $P(\text{une rouge, une blanche})=\dfrac{\binom31\binom51}{\binom82}=\dfrac{15}{28}$.
3. $P(\text{au moins une rouge})=1-P(\text{deux blanches})=1-\dfrac{\binom52}{\binom82}=1-\dfrac{10}{28}=\dfrac{18}{28}=\dfrac9{14}$.`,
String.raw`1. $P(\text{كرتان حمراوان})=\dfrac{\binom32}{\binom82}=\dfrac3{28}$.
2. $P(\text{حمراء وبيضاء})=\dfrac{3\times5}{28}=\dfrac{15}{28}$.
3. $P(\text{حمراء على الأقل})=1-\dfrac{\binom52}{\binom82}=1-\dfrac{10}{28}=\dfrac9{14}$.`
      ),
    },
    hard: {
      title: T("Arbre pondéré : test de dépistage", "شجرة موزونة: اختبار الكشف"),
      statement: T(
String.raw`Dans une population, une maladie $M$ a une prévalence de $1\%$. Un test de dépistage a une sensibilité de $95\%$ (positif si malade) et une spécificité de $98\%$ (négatif si sain). On note $T^+$ l'événement « le test est positif ».
1. Construire un arbre pondéré décrivant la situation.
2. Calculer $P(T^+)$.
3. Calculer la probabilité qu'une personne testée positive soit réellement malade. Commenter.`,
String.raw`في مجتمع، نسبة انتشار مرض $M$ هي $1\%$. اختبار للكشف له حساسية $95\%$ (موجب إذا كان الشخص مريضاً) ونوعية $98\%$ (سالب إذا كان سليماً). نرمز بـ$T^+$ للحادث «الاختبار موجب».
1. أنشئ شجرة موزونة تصف الوضعية.
2. احسب $P(T^+)$.
3. احسب احتمال أن يكون الشخص الموجب مصاباً فعلاً. علّق.`
      ),
      hints: [
        T("$P(M)=0{,}01$, $P(T^+|M)=0{,}95$, $P(T^+|\\overline M)=0{,}02$.", "$P(M)=0{,}01$، $P(T^+|M)=0{,}95$، $P(T^+|\\overline M)=0{,}02$."),
        T("Formule des probabilités totales puis Bayes.", "صيغة الاحتمالات الكلية ثم بايز."),
      ],
      solution: T(
String.raw`1. L'arbre a deux branches $M$ ($0{,}01$) et $\overline M$ ($0{,}99$), chacune avec $T^+$ et $T^-$ : $P(T^+|M)=0{,}95$, $P(T^+|\overline M)=0{,}02$.
2. D'après la formule des probabilités totales :
$$P(T^+)=0{,}01\times0{,}95+0{,}99\times0{,}02=0{,}0095+0{,}0198=0{,}0293.$$
3. $P_M(T^+)=\dfrac{P(M\cap T^+)}{P(T^+)}=\dfrac{0{,}0095}{0{,}0293}\approx0{,}324$.
Environ $32{,}4\%$ des personnes testées positives sont malades : avec une maladie rare, un test positif n'est pas une certitude.`,
String.raw`1. للشجرة فرعان: $M$ ($0{,}01$) و$\overline M$ ($0{,}99$)، ولكل منهما $T^+$ و$T^-$ مع $P(T^+|M)=0{,}95$ و$P(T^+|\overline M)=0{,}02$.
2. حسب صيغة الاحتمالات الكلية:
$$P(T^+)=0{,}01\times0{,}95+0{,}99\times0{,}02=0{,}0293.$$
3. $P_M(T^+)=\dfrac{0{,}0095}{0{,}0293}\approx0{,}324$.
حوالي $32{,}4\%$ من الأشخاص الموجبين مصابون فعلاً: مع مرض نادر، الاختبار الموجب ليس تأكيداً.`
      ),
    },
  },
  {
    slug: "sm-structures-algebriques",
    subject: "math",
    level: "2bac",
    filieres: SM,
    easy: {
      title: T("Groupe (Z,+)", "الزمرة (Z,+)"),
      statement: T(
String.raw`On munit $\mathbb Z$ de l'addition.
1. Citer les quatre axiomes de groupe et vérifier qu'ils sont satisfaits par $(\mathbb Z,+)$.
2. Quel est l'élément neutre ? Quel est le symétrique de $7$ ?
3. Montrer que $(\mathbb N,+)$ n'est pas un groupe.`,
String.raw`نزود $\mathbb Z$ بعملية الجمع.
1. اذكر بديهيات الزمرة الأربع وتحقق من تحققها في $(\mathbb Z,+)$.
2. ما هو العنصر المحايد؟ وما هو نظير $7$؟
3. بين أن $(\mathbb N,+)$ ليست زمرة.`
      ),
      hints: [
        T("Associativité, élément neutre, symétrique, stabilité.", "التجميعية، العنصر المحايد، النظير، الاستقرار."),
      ],
      solution: T(
String.raw`1. Stabilité : somme de deux entiers entière. Associativité : $(a+b)+c=a+(b+c)$. Élément neutre : $0$. Symétrique de $a$ : $-a$. Donc $(\mathbb Z,+)$ est un groupe, de plus commutatif.
2. L'élément neutre est $0$ ; le symétrique de $7$ est $-7$.
3. Dans $\mathbb N$, l'élément $3$ n'a pas de symétrique ($-3\notin\mathbb N$) : $(\mathbb N,+)$ n'est pas un groupe.`,
String.raw`1. الاستقرار: مجموع عددين صحيحين صحيح. التجميعية: $(a+b)+c=a+(b+c)$. العنصر المحايد $0$. نظير $a$ هو $-a$. إذن $(\mathbb Z,+)$ زمرة تبادلية.
2. العنصر المحايد $0$ ونظير $7$ هو $-7$.
3. في $\mathbb N$ العنصر $3$ ليس له نظير ($-3\notin\mathbb N$) إذن $(\mathbb N,+)$ ليست زمرة.`
      ),
    },
    medium: {
      title: T("Groupe multiplicatif $\\mathbb Z/7\\mathbb Z$", "الزمرة الضربية $\\mathbb Z/7\\mathbb Z$"),
      statement: T(
String.raw`On considère $G=(\mathbb Z/7\mathbb Z)^*$ munit de la multiplication modulo $7$.
1. Lister les éléments de $G$ et donner son ordre.
2. Montrer que $3$ engendre $G$ : calculer $3^1,3^2,\ldots,3^6 \pmod 7$.
3. En déduire l'inverse de $2$ dans $G$.`,
String.raw`نعتبر $G=(\mathbb Z/7\mathbb Z)^*$ مزودة بالضرب بترديد $7$.
1. اذكر عناصر $G$ وأعط رتبتها.
2. بين أن $3$ يولد $G$: احسب $3^1,3^2,\ldots,3^6 \pmod 7$.
3. استنتج مقلوب $2$ في $G$.`
      ),
      hints: [
        T("$3^2=9\\equiv2$, continuer modulo 7.", "$3^2=9\\equiv2$ ثم تابع بترديد 7."),
        T("L'inverse de $2$ est la puissance $3^k$ égale à $2$.", "مقلوب $2$ هو القوة $3^k$ المساوية لـ$2$."),
      ],
      solution: T(
String.raw`1. $G=\{1,2,3,4,5,6\}$, donc $|G|=6$.
2. $3^1=3$, $3^2=9\equiv2$, $3^3\equiv6$, $3^4\equiv4$, $3^5\equiv5$, $3^6\equiv1 \pmod 7$. Les six éléments sont obtenus : $G=\langle 3\rangle$ est cyclique.
3. $2=3^2$, donc $2^{-1}=(3^2)^{-1}=3^{-2}=3^{6-2}=3^4\equiv4 \pmod 7$. Vérification : $2\times4=8\equiv1$.
`,
String.raw`1. $G=\{1,2,3,4,5,6\}$ إذن $|G|=6$.
2. $3^1=3$، $3^2\equiv2$، $3^3\equiv6$، $3^4\equiv4$، $3^5\equiv5$، $3^6\equiv1 \pmod 7$. نحصل على العناصر الستة إذن $G=\langle3\rangle$ دورية.
3. $2=3^2$ إذن $2^{-1}=3^{6-2}=3^4\equiv4$. تحقق: $2\times4=8\equiv1$.
`
      ),
    },
    hard: {
      title: T("Groupe abélien et exponent 2", "زمرة تبادلية وأس 2"),
      statement: T(
String.raw`Soit $(G,\times)$ un groupe tel que $x^2=e$ pour tout $x\in G$ (où $e$ est l'élément neutre).
1. Montrer que pour tout $x\in G$, $x^{-1}=x$.
2. Montrer que $(G,\times)$ est commutatif.
3. Application : $(\mathbb Z/2\mathbb Z\times\mathbb Z/2\mathbb Z,+)$ vérifie-t-il cette propriété ?`,
String.raw`لتكن $(G,\times)$ زمرة بحيث $x^2=e$ لكل $x\in G$ (حيث $e$ العنصر المحايد).
1. بين أن $x^{-1}=x$ لكل $x\in G$.
2. بين أن $(G,\times)$ تبادلية.
3. تطبيق: هل تحقق $(\mathbb Z/2\mathbb Z\times\mathbb Z/2\mathbb Z,+)$ هذه الخاصية؟`
      ),
      hints: [
        T("Dans un groupe, $a^2=e$ implique $a=a^{-1}$.", "في زمرة، $a^2=e$ تعني $a=a^{-1}$."),
        T("Calculer $(xy)^2$ de deux façons, puis utiliser $(xy)^{-1}=y^{-1}x^{-1}$.", "احسب $(xy)^2$ بطريقتين ثم استعمل $(xy)^{-1}=y^{-1}x^{-1}$."),
      ],
      solution: T(
String.raw`1. $x^2=e$ signifie $x\cdot x=e$ ; par unicité du symétrique, $x^{-1}=x$.
2. Soit $x,y\in G$. On sait $(xy)^2=e$, donc $xy=(xy)^{-1}$. Or $(xy)^{-1}=y^{-1}x^{-1}=yx$ d'après 1. Ainsi $xy=yx$ : le groupe est commutatif.
3. Pour $G=\mathbb Z/2\mathbb Z\times\mathbb Z/2\mathbb Z$, tout élément vérifie $2x=0$ donc $x+x=0$ : la propriété est vraie et le groupe est commutatif.`,
String.raw`1. $x^2=e$ تعني $x\cdot x=e$؛ ويميز النظير يعطي $x^{-1}=x$.
2. ليكن $x,y\in G$. لدينا $(xy)^2=e$ إذن $xy=(xy)^{-1}=y^{-1}x^{-1}=yx$ حسب 1. إذن الزمرة تبادلية.
3. من أجل $\mathbb Z/2\mathbb Z\times\mathbb Z/2\mathbb Z$ لدينا $2x=0$ أي $x+x=0$: الخاصية صحيحة والزمرة تبادلية.`
      ),
    },
  },
  {
    slug: "sm-arithmetique-z",
    subject: "math",
    level: "2bac",
    filieres: SM,
    easy: {
      title: T("PGCD et division euclidienne", "القاسم المشترك الأكبر والقسمة الأقليدية"),
      statement: T(
String.raw`1. Calculer $\gcd(48,36)$ à l'aide de l'algorithme d'Euclide.
2. Calculer $\gcd(17,25)$.
3. Donner le reste et le quotient de la division euclidienne de $42$ par $5$.`,
String.raw`1. احسب $\gcd(48,36)$ باستعمال خوارزمية أقليدس.
2. احسب $\gcd(17,25)$.
3. أعط باقي وخارج القسمة الأقليدية لـ$42$ على $5$.`
      ),
      hints: [
        T("Enchaîner $a=bq+r$ puis $b=rq'+r'$, etc.", "اتبع $a=bq+r$ ثم $b=rq'+r'$..."),
      ],
      solution: T(
String.raw`1. $48=1\times36+12$ puis $36=3\times12+0$. Le dernier reste non nul est $12$, donc $\gcd(48,36)=12$.
2. $25=1\times17+8$, $17=2\times8+1$, $8=8\times1+0$ : $\gcd(17,25)=1$.
3. $42=8\times5+2$ : quotient $8$, reste $2$.`,
String.raw`1. $48=1\times36+12$ ثم $36=3\times12+0$. آخر باقي غير منعدم هو $12$ إذن $\gcd(48,36)=12$.
2. $25=17+8$، $17=2\times8+1$، $8=8\times1$: $\gcd(17,25)=1$.
3. $42=8\times5+2$: الخارج $8$ والباقي $2$.`
      ),
    },
    medium: {
      title: T("Bézout et congruences", "بيزوت والترديدات"),
      statement: T(
String.raw`1. Trouver des entiers $u,v$ tels que $48u+36v=12$.
2. Résoudre dans $\mathbb Z$ la congruence $5x\equiv3 \pmod 7$.
3. Résoudre le système $x\equiv1 \pmod 2$ et $x\equiv2 \pmod 3$ dans $\mathbb Z$.`,
String.raw`1. جد أعداداً صحيحة $u,v$ بحيث $48u+36v=12$.
2. حل في $\mathbb Z$ الترديد $5x\equiv3 \pmod 7$.
3. حل الجملة $x\equiv1 \pmod 2$ و$x\equiv2 \pmod 3$ في $\mathbb Z$.`
      ),
      hints: [
        T("Pour $5x\\equiv3\\pmod7$, l'inverse de $5$ modulo $7$ est $3$.", "من أجل $5x\\equiv3\\pmod7$، مقلوب $5$ بترديد $7$ هو $3$."),
      ],
      solution: T(
String.raw`1. $48-36=12$, donc $u=1$ et $v=-1$ conviennent.
2. $5\times3=15\equiv1\pmod7$, donc $5$ est inversible d'inverse $3$. On multiplie par $3$ : $x\equiv3\times3=9\equiv2\pmod7$. Solutions : $x=2+7k$, $k\in\mathbb Z$.
3. Les entiers impairs sont $1,3,5\pmod 6$. $1$ vérifie $1\equiv2\pmod3$ ? Non ($1\not\equiv2$). $3\equiv0$, $5\equiv2\pmod3$ et $5$ est impair. Donc $x\equiv5\pmod6$.`,
String.raw`1. $48-36=12$ إذن $u=1$ و$v=-1$.
2. $5\times3\equiv1\pmod7$ إذن $x\equiv3\times3=9\equiv2\pmod7$، أي $x=2+7k$.
3. الأعداد الفردية بترديد 6 هي $1,3,5$. $1\not\equiv2$، $3\equiv0$، $5\equiv2\pmod3$ وفردي. إذن $x\equiv5\pmod6$.`
      ),
    },
    hard: {
      title: T("Divisibilité et puissance modulo", "القابلية للقسمة وقوى بترديد"),
      statement: T(
String.raw`1. Montrer que pour tout entier $n$, $n^3-n$ est divisible par $6$.
2. Déterminer le reste de la division euclidienne de $7^{100}$ par $5$.
3. Montrer que si $n$ est impair, alors $n^2\equiv1 \pmod 8$.`,
String.raw`1. بين أن $n^3-n$ يقبل القسمة على $6$ لكل عدد صحيح $n$.
2. حدد باقي قسمة $7^{100}$ على $5$.
3. بين أنه إذا كان $n$ فردياً فإن $n^2\equiv1 \pmod 8$.`
      ),
      hints: [
        T("$n^3-n=n(n-1)(n+1)$ : produit de trois entiers consécutifs.", "$n^3-n=n(n-1)(n+1)$: جداء ثلاثة أعداد متتالية."),
        T("$7\\equiv2\\pmod5$ et $2^4\\equiv1\\pmod5$.", "$7\\equiv2\\pmod5$ و$2^4\\equiv1\\pmod5$."),
      ],
      solution: T(
String.raw`1. $n^3-n=n(n-1)(n+1)$. Parmi trois entiers consécutifs, l'un est pair (produit divisible par $2$) et l'un est divisible par $3$. Comme $\gcd(2,3)=1$, le produit est divisible par $6$.
2. $7\equiv2\pmod5$, donc $7^{100}\equiv2^{100}\pmod5$. Or $2^4=16\equiv1\pmod5$ et $100=4\times25$, donc $2^{100}=(2^4)^{25}\equiv1\pmod5$. Le reste est $1$.
3. $n=2k+1$, donc $n^2=4k(k+1)+1$. Le produit $k(k+1)$ est pair, donc $4k(k+1)$ est divisible par $8$, d'où $n^2\equiv1\pmod8$.`,
String.raw`1. $n^3-n=n(n-1)(n+1)$. من بين ثلاثة أعداد متتالية يوجد زوجي (القسمة على 2) ومضاعف لـ3. وبما أن $\gcd(2,3)=1$ فالجداء يقبل القسمة على 6.
2. $7\equiv2\pmod5$ إذن $7^{100}\equiv2^{100}$. و$2^4\equiv1$ و$100=4\times25$ إذن $2^{100}\equiv1\pmod5$. الباقي هو 1.
3. $n=2k+1$ إذن $n^2=4k(k+1)+1$. الجداء $k(k+1)$ زوجي إذن $4k(k+1)$ مضاعف لـ8 ومنه $n^2\equiv1\pmod8$.`
      ),
    },
  },
  {
    slug: "sm-espaces-vectoriels",
    subject: "math",
    level: "2bac",
    filieres: SM,
    easy: {
      title: T("Famille libre et coordonnées", "أسرة حرة وإحداثيات"),
      statement: T(
String.raw`Dans $\mathbb R^2$, on considère les vecteurs $u=(1,1)$ et $v=(1,-1)$.
1. Montrer que $(u,v)$ est une base de $\mathbb R^2$.
2. Écrire le vecteur $w=(3,1)$ comme combinaison linéaire de $u$ et $v$.
3. Le vecteur $(1,2)$ appartient-il à $\mathrm{Vect}(u)$ ?`,
String.raw`في $\mathbb R^2$ نعتبر المتجهتين $u=(1,1)$ و$v=(1,-1)$.
1. بين أن $(u,v)$ أساس لـ$\mathbb R^2$.
2. اكتب المتجهة $w=(3,1)$ كتركيب خطي لـ$u$ و$v$.
3. هل تنتمي $(1,2)$ إلى $\mathrm{Vect}(u)$؟`
      ),
      hints: [
        T("Deux vecteurs non colinéaires forment une base de $\\mathbb R^2$.", "متجهتان غير متوازيتين تشكلان أساساً لـ$\\mathbb R^2$."),
      ],
      solution: T(
String.raw`1. $u$ et $v$ ne sont pas colinéaires (le déterminant $\begin{vmatrix}1&1\\1&-1\end{vmatrix}=-2\neq0$), donc $(u,v)$ est libre et de cardinal $2=\dim\mathbb R^2$ : c'est une base.
2. Posons $a u+b v=(3,1)$ : $a+b=3$ et $a-b=1$. En additionnant $2a=4$ donc $a=2$, puis $b=1$. Ainsi $w=2u+v$.
3. $\mathrm{Vect}(u)=\{a(1,1):a\in\mathbb R\}=\{(x,x)\}$. Or $1\neq2$, donc $(1,2)\notin\mathrm{Vect}(u)$.`,
String.raw`1. $u$ و$v$ غير متوازيتين (المحدد يساوي $-2\neq0$) إذن $(u,v)$ حرة وعددها $2=\dim\mathbb R^2$: أساس.
2. نضع $au+bv=(3,1)$: $a+b=3$ و$a-b=1$. إذن $a=2$ و$b=1$ و$w=2u+v$.
3. $\mathrm{Vect}(u)=\{(x,x)\}$ و$1\neq2$ إذن $(1,2)\notin\mathrm{Vect}(u)$.`
      ),
    },
    medium: {
      title: T("Base de $\\mathbb R^3$ et matrice", "أساس لـ$\\mathbb R^3$ ومصفوفة"),
      statement: T(
String.raw`Dans $\mathbb R^3$, on considère $e_1=(1,0,0)$, $e_2=(1,1,0)$ et $e_3=(1,1,1)$.
1. Montrer que $(e_1,e_2,e_3)$ est une base de $\mathbb R^3$.
2. Déterminer les coordonnées de $u=(2,3,4)$ dans cette base.
3. Écrire la matrice de passage de la base canonique à $(e_1,e_2,e_3)$ et calculer son déterminant.`,
String.raw`في $\mathbb R^3$ نعتبر $e_1=(1,0,0)$ و$e_2=(1,1,0)$ و$e_3=(1,1,1)$.
1. بين أن $(e_1,e_2,e_3)$ أساس لـ$\mathbb R^3$.
2. حدد إحداثيات $u=(2,3,4)$ في هذا الأساس.
3. اكتب مصفوفة الانتقال من الأساس الكانوني إلى $(e_1,e_2,e_3)$ واحسب محددها.`
      ),
      hints: [
        T("La matrice est triangulaire supérieure.", "المصفوفة مثلثية عليا."),
      ],
      solution: T(
String.raw`1. La matrice $P=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$ est triangulaire de déterminant $1\neq0$ : la famille est libre de cardinal $3$, donc c'est une base.
2. $a e_1+b e_2+c e_3=(a+b+c,b+c,c)=(2,3,4)$. Donc $c=4$, $b+c=3\Rightarrow b=-1$, $a+b+c=2\Rightarrow a=-1$. Coordonnées : $(-1,-1,4)$.
3. $P$ est la matrice colonne des coordonnées de $e_1,e_2,e_3$ ; $\det P=1$.
`,
String.raw`1. المصفوفة $P=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$ مثلثية ومحددها $1\neq0$ إذن الأسرة حرة وعددها 3: أساس.
2. $ae_1+be_2+ce_3=(a+b+c,b+c,c)=(2,3,4)$ إذن $c=4$ و$b=-1$ و$a=-1$: الإحداثيات $(-1,-1,4)$.
3. $P$ مصفوفة أعمدة إحداثيات $e_1,e_2,e_3$ ومحددها $1$.
`
      ),
    },
    hard: {
      title: T("Noyau, rang et théorème du rang", "النواة والرتبة ومبرهنة الرتبة"),
      statement: T(
String.raw`Soit $f:\mathbb R^3\to\mathbb R^2$ définie par $f(x,y,z)=(x+y,\,y+z)$.
1. Montrer que $f$ est linéaire.
2. Déterminer $\ker f$ et en donner une base.
3. En déduire $\mathrm{Im}\,f$ et le rang de $f$.
4. Écrire la matrice de $f$ dans les bases canoniques.`,
String.raw`لتكن $f:\mathbb R^3\to\mathbb R^2$ المعرفة بـ$f(x,y,z)=(x+y,\,y+z)$.
1. بين أن $f$ خطية.
2. حدد $\ker f$ وأعط أساساً لها.
3. استنتج $\mathrm{Im}\,f$ ورتبة $f$.
4. اكتب مصفوفة $f$ في الأساسين الكانونيين.`
      ),
      hints: [
        T("$f(u)=0 \\iff x=-y$ et $z=-y$.", "$f(u)=0 \\iff x=-y$ و$z=-y$."),
        T("Théorème du rang : $\dim\\mathbb R^3=\dim\ker f+\operatorname{rang}f$.", "مبرهنة الرتبة: $\dim\\mathbb R^3=\dim\ker f+\operatorname{rang}f$."),
      ],
      solution: T(
String.raw`1. Pour $u=(x,y,z)$, $u'=(x',y',z')$ et $\lambda\in\mathbb R$ : $f(\lambda u+u')=(\lambda x+x'+\lambda y+y',\,\lambda y+y'+\lambda z+z')=\lambda f(u)+f(u')$. Donc $f$ est linéaire.
2. $f(x,y,z)=(0,0)\iff x=-y$ et $z=-y$. Ainsi $\ker f=\{(-y,y,-y):y\in\mathbb R\}=\mathrm{Vect}(-1,1,-1)$. Une base est $(-1,1,-1)$, donc $\dim\ker f=1$.
3. D'après le théorème du rang : $\operatorname{rang}f=3-1=2=\dim\mathbb R^2$. Donc $\mathrm{Im}\,f=\mathbb R^2$ et $f$ est surjective.
4. $f(1,0,0)=(1,0)$, $f(0,1,0)=(1,1)$, $f(0,0,1)=(0,1)$, donc $A=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}$.`,
String.raw`1. من أجل $u=(x,y,z)$ و$u'=(x',y',z')$ و$\lambda$: $f(\lambda u+u')=\lambda f(u)+f(u')$ إذن $f$ خطية.
2. $f(x,y,z)=(0,0)\iff x=-y$ و$z=-y$ إذن $\ker f=\mathrm{Vect}(-1,1,-1)$ وأساسها $(-1,1,-1)$ وبعدها 1.
3. حسب مبرهنة الرتبة: $\operatorname{rang}f=3-1=2=\dim\mathbb R^2$ إذن $\mathrm{Im}\,f=\mathbb R^2$ و$f$ غامرة.
4. $A=\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}$.`
      ),
    },
  },
  {
    slug: "sm-probabilites-avance",
    subject: "math",
    level: "2bac",
    filieres: SM,
    easy: {
      title: T("Loi binomiale : calculs de base", "قانون ذي الحدين: حسابات أساسية"),
      statement: T(
String.raw`Soit $X$ une variable aléatoire suivant la loi binomiale $\mathcal B(5,\tfrac13)$.
1. Donner $P(X=2)$.
2. Calculer l'espérance $E(X)$.
3. Calculer $P(X\geq1)$ sous la forme $1-\left(\tfrac23\right)^5$.
`,
String.raw`لتكن $X$ متغيرة عشوائية تتبع قانون ذي الحدين $\mathcal B(5,\tfrac13)$.
1. أعط $P(X=2)$.
2. احسب الأمل $E(X)$.
3. احسب $P(X\geq1)$ على الشكل $1-\left(\tfrac23\right)^5$.`
      ),
      hints: [
        T("$P(X=k)=\\binom5k p^k(1-p)^{5-k}$.", "$P(X=k)=\\binom5k p^k(1-p)^{5-k}$."),
      ],
      solution: T(
String.raw`1. $P(X=2)=\binom52\left(\tfrac13\right)^2\left(\tfrac23\right)^3=10\times\dfrac{4}{243}=\dfrac{40}{243}$.
2. $E(X)=np=5\times\dfrac13=\dfrac53$.
3. $P(X\geq1)=1-P(X=0)=1-\left(\dfrac23\right)^5$.
`,
String.raw`1. $P(X=2)=\binom52(\frac13)^2(\frac23)^3=\dfrac{40}{243}$.
2. $E(X)=np=\dfrac53$.
3. $P(X\geq1)=1-P(X=0)=1-\left(\dfrac23\right)^5$.`
      ),
    },
    medium: {
      title: T("Loi binomiale $\mathcal B(10;0{,}4)$", "قانون ذي الحدين $\mathcal B(10;0{,}4)$"),
      statement: T(
String.raw`Soit $X\sim\mathcal B(10;0{,}4)$.
1. Calculer $E(X)$ et la variance $V(X)$.
2. Calculer $P(X=4)$ (arrondir à $10^{-3}$).
3. Calculer $P(X\geq1)$ (arrondir à $10^{-3}$).`,
String.raw`لتكن $X\sim\mathcal B(10;0{,}4)$.
1. احسب $E(X)$ والتباين $V(X)$.
2. احسب $P(X=4)$ (بالتقريب إلى $10^{-3}$).
3. احسب $P(X\geq1)$ (بالتقريب إلى $10^{-3}$).`
      ),
      hints: [
        T("$E=np$, $V=np(1-p)$.", "$E=np$ و$V=np(1-p)$."),
        T("Utiliser l'événement contraire pour $P(X\\geq1)$.", "استعمل الحادث المنافي من أجل $P(X\\geq1)$."),
      ],
      solution: T(
String.raw`1. $E(X)=10\times0{,}4=4$ et $V(X)=10\times0{,}4\times0{,}6=2{,}4$.
2. $P(X=4)=\binom{10}{4}(0{,}4)^4(0{,}6)^6=210\times0{,}0256\times0{,}046656\approx0{,}251$.
3. $P(X\geq1)=1-P(X=0)=1-(0{,}6)^{10}\approx1-0{,}006=0{,}994$.
`,
String.raw`1. $E(X)=4$ و$V(X)=2{,}4$.
2. $P(X=4)=\binom{10}{4}(0{,}4)^4(0{,}6)^6\approx0{,}251$.
3. $P(X\geq1)=1-(0{,}6)^{10}\approx0{,}994$.`
      ),
    },
    hard: {
      title: T("Suite de probabilités et convergence", "متتالية احتمالات وتقارب"),
      statement: T(
String.raw`Une machine peut être en marche ($M$) ou en panne ($P$). Si elle est en marche à l'étape $n$, elle l'est encore à l'étape $n+1$ avec la probabilité $0{,}9$. Si elle est en panne, elle est remise en marche à l'étape suivante avec la probabilité $0{,}6$. On note $p_n=P(M_n)$ et $p_0=1$.
1. Montrer que $p_{n+1}=0{,}3p_n+0{,}6$.
2. On pose $q_n=p_n-\dfrac67$. Montrer que $(q_n)$ est géométrique de raison $0{,}3$.
3. Exprimer $p_n$ en fonction de $n$ et calculer $\lim p_n$.
4. Étudier la monotonie de $(p_n)$.
`,
String.raw`آلة تكون إما مشتغلة ($M$) أو معطلة ($P$). إذا كانت مشتغلة في المرحلة $n$ فتبقى كذلك في المرحلة $n+1$ باحتمال $0{,}9$. وإذا كانت معطلة فتعود للاشتغال في المرحلة الموالية باحتمال $0{,}6$. نضع $p_n=P(M_n)$ و$p_0=1$.
1. بين أن $p_{n+1}=0{,}3p_n+0{,}6$.
2. نضع $q_n=p_n-\dfrac67$. بين أن $(q_n)$ هندسية أساسها $0{,}3$.
3. عبر عن $p_n$ بدلالة $n$ واحسب $\lim p_n$.
4. ادرس رتابة $(p_n)$.`
      ),
      hints: [
        T("Probabilités totales : $p_{n+1}=0{,}9p_n+0{,}6(1-p_n)$.", "الاحتمالات الكلية: $p_{n+1}=0{,}9p_n+0{,}6(1-p_n)$."),
        T("Le point fixe de $x\\mapsto0{,}3x+0{,}6$ est $\\frac67$.", "النقطة الثابتة للدالة $x\\mapsto0{,}3x+0{,}6$ هي $\\frac67$."),
      ],
      solution: T(
String.raw`1. Par la formule des probabilités totales : $p_{n+1}=0{,}9p_n+0{,}6(1-p_n)=0{,}3p_n+0{,}6$.
2. $q_{n+1}=p_{n+1}-\dfrac67=0{,}3p_n+0{,}6-\dfrac67=0{,}3\left(p_n-\dfrac67\right)=0{,}3q_n$. Donc $(q_n)$ est géométrique de raison $0{,}3$ et $q_0=1-\dfrac67=\dfrac17$.
3. $q_n=\dfrac17(0{,}3)^n$, donc $p_n=\dfrac67+\dfrac17(0{,}3)^n$. Comme $(0{,}3)^n\to0$, $\lim_{n\to+\infty}p_n=\dfrac67$.
4. $p_{n+1}-p_n=0{,}7\left(\dfrac67-p_n\right)=-\dfrac1{10}(0{,}3)^n<0$ : la suite est strictement décroissante et converge vers $\frac67$ par valeurs supérieures.`,
String.raw`1. حسب صيغة الاحتمالات الكلية: $p_{n+1}=0{,}3p_n+0{,}6$.
2. $q_{n+1}=0{,}3p_n+0{,}6-\dfrac67=0{,}3q_n$. إذن $(q_n)$ هندسية أساسها $0{,}3$ و$q_0=\dfrac17$.
3. $q_n=\dfrac17(0{,}3)^n$ إذن $p_n=\dfrac67+\dfrac17(0{,}3)^n$ و$\lim p_n=\dfrac67$.
4. $p_{n+1}-p_n=-\dfrac1{10}(0{,}3)^n<0$: المتتالية تناقصية قطعاً وتتقارب نحو $\frac67$ من أعلى.`
      ),
    },
  },
  {
    slug: "math-suites-1bac",
    subject: "math",
    level: "1bac",
    filieres: B1ALL,
    easy: {
      title: T("Suite arithmétique définie par un terme général", "متتالية حسابية معرفة بحدها العام"),
      statement: T(
String.raw`Soit $(u_n)$ la suite définie pour tout $n\in\mathbb N$ par $u_n=2n-5$.
1. Montrer que $(u_n)$ est arithmétique et donner sa raison.
2. Calculer $u_1$ et $u_{20}$.
3. Calculer $S=u_0+u_1+\cdots+u_{10}$.`,
String.raw`لتكن $(u_n)$ المتتالية المعرفة لكل $n\in\mathbb N$ بـ$u_n=2n-5$.
1. بين أن $(u_n)$ حسابية وأعط أساسها.
2. احسب $u_1$ و$u_{20}$.
3. احسب $S=u_0+u_1+\cdots+u_{10}$.`
      ),
      hints: [
        T("Calculer $u_{n+1}-u_n$.", "احسب $u_{n+1}-u_n$."),
        T("Somme de 11 termes : $11\\times\\frac{u_0+u_{10}}2$.", "مجموع 11 حداً: $11\\times\\frac{u_0+u_{10}}2$."),
      ],
      solution: T(
String.raw`1. $u_{n+1}-u_n=2(n+1)-5-(2n-5)=2$. La suite est arithmétique de raison $r=2$.
2. $u_1=2-5=-3$ et $u_{20}=40-5=35$.
3. $u_0=-5$, $u_{10}=20-5=15$, donc $S=11\times\dfrac{-5+15}{2}=55$.`,
String.raw`1. $u_{n+1}-u_n=2$ إذن المتتالية حسابية أساسها $r=2$.
2. $u_1=-3$ و$u_{20}=35$.
3. $u_0=-5$ و$u_{10}=15$ إذن $S=11\times\dfrac{-5+15}{2}=55$.`
      ),
    },
    medium: {
      title: T("Suite géométrique et somme", "متتالية هندسية ومجموع"),
      statement: T(
String.raw`Soit $(w_n)$ la suite définie par $w_n=3\left(\dfrac12\right)^n$ pour tout $n\in\mathbb N$.
1. Montrer que $(w_n)$ est géométrique et donner sa raison et son premier terme.
2. Calculer $S_n=w_0+w_1+\cdots+w_n$ en fonction de $n$, puis $\lim_{n\to+\infty}S_n$.
3. La suite $(w_n)$ est-elle croissante ou décroissante ? Justifier.`,
String.raw`لتكن $(w_n)$ المعرفة بـ$w_n=3\left(\dfrac12\right)^n$ لكل $n\in\mathbb N$.
1. بين أن $(w_n)$ هندسية وأعط أساسها وحدها الأول.
2. احسب $S_n=w_0+w_1+\cdots+w_n$ بدلالة $n$، ثم $\lim_{n\to+\infty}S_n$.
3. هل $(w_n)$ تزايدية أم تناقصية؟ برر.`
      ),
      hints: [
        T("$S_n=w_0\\frac{1-q^{n+1}}{1-q}$.", "$S_n=w_0\\frac{1-q^{n+1}}{1-q}$."),
      ],
      solution: T(
String.raw`1. $\dfrac{w_{n+1}}{w_n}=\dfrac12$ : $(w_n)$ est géométrique de raison $q=\dfrac12$ et $w_0=3$.
2. $S_n=3\times\dfrac{1-\left(\frac12\right)^{n+1}}{1-\frac12}=6\left(1-\left(\frac12\right)^{n+1}\right)$. Comme $\left(\frac12\right)^{n+1}\to0$, $\lim S_n=6$.
3. $w_{n+1}-w_n=3\left(\frac12\right)^{n+1}-3\left(\frac12\right)^n=-\dfrac32\left(\frac12\right)^n<0$ : la suite est strictement décroissante.
`,
String.raw`1. $\dfrac{w_{n+1}}{w_n}=\dfrac12$ إذن $(w_n)$ هندسية أساسها $\dfrac12$ و$w_0=3$.
2. $S_n=3\times\dfrac{1-(\frac12)^{n+1}}{1-\frac12}=6\left(1-(\frac12)^{n+1}\right)$ و$\lim S_n=6$.
3. $w_{n+1}-w_n=-\dfrac32(\frac12)^n<0$ إذن المتتالية تناقصية قطعاً.
`
      ),
    },
    hard: {
      title: T("Suite récurrente : terme général et limite", "متتالية تراجعية: الحد العام والنهاية"),
      statement: T(
String.raw`Soit $(u_n)$ la suite définie par $u_0=5$ et $u_{n+1}=\dfrac13u_n+1$ pour tout $n\in\mathbb N$.
1. Montrer que le point fixe de $f(x)=\frac13x+1$ est $\dfrac32$.
2. On pose $v_n=u_n-\dfrac32$. Montrer que $(v_n)$ est géométrique de raison $\dfrac13$ et donner $v_0$.
3. Exprimer $v_n$ puis $u_n$ en fonction de $n$ et calculer $\lim u_n$.
4. Montrer que $(u_n)$ est décroissante.
`,
String.raw`لتكن $(u_n)$ المعرفة بـ$u_0=5$ و$u_{n+1}=\dfrac13u_n+1$ لكل $n\in\mathbb N$.
1. بين أن النقطة الثابتة للدالة $f(x)=\frac13x+1$ هي $\dfrac32$.
2. نضع $v_n=u_n-\dfrac32$. بين أن $(v_n)$ هندسية أساسها $\dfrac13$ وأعط $v_0$.
3. عبر عن $v_n$ ثم $u_n$ بدلالة $n$ واحسب $\lim u_n$.
4. بين أن $(u_n)$ تناقصية.`
      ),
      hints: [
        T("$f(x)=x \\iff \\frac13x+1=x$.", "$f(x)=x \\iff \\frac13x+1=x$."),
        T("$v_{n+1}=u_{n+1}-\\frac32=\\frac13(u_n-\\frac32)$.", "$v_{n+1}=u_{n+1}-\\frac32=\\frac13(u_n-\\frac32)$."),
      ],
      solution: T(
String.raw`1. $f(x)=x\iff \frac13x+1=x\iff \frac23x=1\iff x=\dfrac32$.
2. $v_{n+1}=u_{n+1}-\dfrac32=\dfrac13u_n+1-\dfrac32=\dfrac13\left(u_n-\dfrac32\right)=\dfrac13v_n$. Donc $(v_n)$ est géométrique de raison $\frac13$ et $v_0=5-\dfrac32=\dfrac72$.
3. $v_n=\dfrac72\left(\dfrac13\right)^n$, donc $u_n=\dfrac32+\dfrac72\left(\dfrac13\right)^n$. Comme $\left(\frac13\right)^n\to0$, $\lim u_n=\dfrac32$.
4. $u_{n+1}-u_n=-\dfrac23\left(u_n-\dfrac32\right)=-\dfrac73\left(\dfrac13\right)^n<0$ : $(u_n)$ est strictement décroissante.
`,
String.raw`1. $f(x)=x\iff \frac13x+1=x\iff x=\dfrac32$.
2. $v_{n+1}=\dfrac13u_n+1-\dfrac32=\dfrac13\left(u_n-\dfrac32\right)=\dfrac13v_n$ إذن $(v_n)$ هندسية أساسها $\frac13$ و$v_0=\dfrac72$.
3. $v_n=\dfrac72(\frac13)^n$ و$u_n=\dfrac32+\dfrac72(\frac13)^n$ و$\lim u_n=\dfrac32$.
4. $u_{n+1}-u_n=-\dfrac73(\frac13)^n<0$: المتتالية تناقصية قطعاً.
`
      ),
    },
  },
  {
    slug: "math-trigo",
    subject: "math",
    level: "1bac",
    filieres: B1ALL,
    easy: {
      title: T("Valeurs remarquables et équation trigonométrique", "قيم اعتيادية ومعادلة مثلثية"),
      statement: T(
String.raw`1. Calculer $\cos\dfrac\pi3$, $\sin\dfrac\pi6$ et $\cos\dfrac\pi4+\sin\dfrac\pi4$.
2. Résoudre dans $[0,2\pi]$ l'équation $\sin x=\dfrac12$.
`,
String.raw`1. احسب $\cos\dfrac\pi3$ و$\sin\dfrac\pi6$ و$\cos\dfrac\pi4+\sin\dfrac\pi4$.
2. حل في $[0,2\pi]$ المعادلة $\sin x=\dfrac12$.`
      ),
      hints: [
        T("$\\sin x=\\sin\\frac\\pi6$ donne deux solutions sur un tour.", "$\\sin x=\\sin\\frac\\pi6$ يعطي حلين على دورة كاملة."),
      ],
      solution: T(
String.raw`1. $\cos\frac\pi3=\dfrac12$, $\sin\frac\pi6=\dfrac12$, $\cos\frac\pi4+\sin\frac\pi4=\frac{\sqrt2}2+\frac{\sqrt2}2=\sqrt2$.
2. $\sin x=\dfrac12=\sin\dfrac\pi6$, donc $x=\dfrac\pi6$ ou $x=\pi-\dfrac\pi6=\dfrac{5\pi}6$. $S=\{\frac\pi6,\frac{5\pi}6\}$.
`,
String.raw`1. $\cos\frac\pi3=\dfrac12$ و$\sin\frac\pi6=\dfrac12$ و$\cos\frac\pi4+\sin\frac\pi4=\sqrt2$.
2. $\sin x=\sin\dfrac\pi6$ إذن $x=\dfrac\pi6$ أو $x=\dfrac{5\pi}6$. $S=\{\frac\pi6,\frac{5\pi}6\}$.
`
      ),
    },
    medium: {
      title: T("Équation et simplification", "معادلة وتبسيط"),
      statement: T(
String.raw`1. Simplifier $A=\cos\dfrac\pi5+\cos\dfrac{4\pi}5$.
2. Résoudre dans $[0,\pi]$ l'équation $2\cos^2x-\cos x-1=0$.
3. Calculer $\cos\dfrac\pi{12}$ à l'aide de $\dfrac\pi{12}=\dfrac\pi3-\dfrac\pi4$.
`,
String.raw`1. بسط $A=\cos\dfrac\pi5+\cos\dfrac{4\pi}5$.
2. حل في $[0,\pi]$ المعادلة $2\cos^2x-\cos x-1=0$.
3. احسب $\cos\dfrac\pi{12}$ باستعمال $\dfrac\pi{12}=\dfrac\pi3-\dfrac\pi4$.
`
      ),
      hints: [
        T("$\\cos\\frac{4\\pi}5=\\cos(\\pi-\\frac\\pi5)=-\\cos\\frac\\pi5$.", "$\\cos\\frac{4\\pi}5=\\cos(\\pi-\\frac\\pi5)=-\\cos\\frac\\pi5$."),
        T("Poser $X=\\cos x$ et résoudre $2X^2-X-1=0$.", "ضع $X=\\cos x$ وحل $2X^2-X-1=0$."),
      ],
      solution: T(
String.raw`1. $\cos\dfrac{4\pi}5=-\cos\dfrac\pi5$, donc $A=0$.
2. $X=\cos x$ : $2X^2-X-1=0$, $\Delta=9$, $X=1$ ou $X=-\dfrac12$. Sur $[0,\pi]$, $\cos x=1\Rightarrow x=0$ et $\cos x=-\dfrac12\Rightarrow x=\dfrac{2\pi}3$. $S=\{0,\frac{2\pi}3\}$.
3. $\cos\frac\pi{12}=\cos\left(\frac\pi3-\frac\pi4\right)=\cos\frac\pi3\cos\frac\pi4+\sin\frac\pi3\sin\frac\pi4=\frac12\cdot\frac{\sqrt2}2+\frac{\sqrt3}2\cdot\frac{\sqrt2}2=\dfrac{\sqrt6+\sqrt2}4$.
`,
String.raw`1. $\cos\frac{4\pi}5=-\cos\frac\pi5$ إذن $A=0$.
2. $X=\cos x$: $2X^2-X-1=0$، $X=1$ أو $X=-\frac12$. على $[0,\pi]$: $x=0$ أو $x=\frac{2\pi}3$. $S=\{0,\frac{2\pi}3\}$.
3. $\cos\frac\pi{12}=\frac12\cdot\frac{\sqrt2}2+\frac{\sqrt3}2\cdot\frac{\sqrt2}2=\dfrac{\sqrt6+\sqrt2}4$.
`
      ),
    },
    hard: {
      title: T("Extremums d'une fonction trigonométrique", "قيم حدية لدالة مثلثية"),
      statement: T(
String.raw`Soit $f(x)=\cos^2x-\sin x$ sur $I=\left[-\dfrac\pi2,\dfrac\pi2\right]$.
1. En posant $t=\sin x$, montrer que $f(x)=1-t^2-t$ avec $t\in[-1,1]$.
2. Dresser le tableau de variation de $g(t)=1-t^2-t$ sur $[-1,1]$.
3. En déduire le maximum et le minimum de $f$ sur $I$, et les valeurs de $x$ qui les réalisent.
4. Résoudre $f(x)=0$ sur $I$.
`,
String.raw`لتكن $f(x)=\cos^2x-\sin x$ على $I=\left[-\dfrac\pi2,\dfrac\pi2\right]$.
1. بوضع $t=\sin x$، بين أن $f(x)=1-t^2-t$ مع $t\in[-1,1]$.
2. أنشئ جدول تغيرات $g(t)=1-t^2-t$ على $[-1,1]$.
3. استنتج القيمة القصوى والدنيا لـ$f$ على $I$ وقيم $x$ المحققة لهما.
4. حل $f(x)=0$ على $I$.`
      ),
      hints: [
        T("$\\cos^2x=1-\\sin^2x=1-t^2$.", "$\\cos^2x=1-\\sin^2x=1-t^2$."),
        T("$x\\mapsto\\sin x$ est strictement croissante sur $[-\\frac\\pi2,\\frac\\pi2]$.", "$x\\mapsto\\sin x$ تزايدية قطعاً على $[-\\frac\\pi2,\\frac\\pi2]$."),
      ],
      solution: T(
String.raw`1. $f(x)=\cos^2x-\sin x=1-\sin^2x-\sin x=1-t^2-t$ avec $t=\sin x\in[-1,1]$.
2. $g(t)=-(t+\frac12)^2+\frac54$. $g$ est croissante sur $[-1,-\frac12]$ et décroissante sur $[-\frac12,1]$. Maximum $g(-\frac12)=\frac54$ ; $g(-1)=1$, $g(1)=-1$.
3. $t=\sin x$ est strictement croissante sur $[-\frac\pi2,\frac\pi2]$ de $-1$ à $1$. Le maximum de $f$ est $\frac54$, atteint en $t=-\frac12$ soit $x=-\frac\pi6$. Le minimum est $-1$, atteint en $t=1$ soit $x=\frac\pi2$.
4. $g(t)=0\iff t^2+t-1=0\iff t=\dfrac{-1+\sqrt5}2$ (l'autre racine est $<-1$). Donc $\sin x=\dfrac{\sqrt5-1}2$, unique solution $x_0=\arcsin\left(\dfrac{\sqrt5-1}2\right)\in I$.
`,
String.raw`1. $f(x)=1-\sin^2x-\sin x=1-t^2-t$ مع $t=\sin x\in[-1,1]$.
2. $g(t)=-(t+\frac12)^2+\frac54$: تزايدية على $[-1,-\frac12]$ وتناقصية على $[-\frac12,1]$. القيمة القصوى $g(-\frac12)=\frac54$، $g(-1)=1$، $g(1)=-1$.
3. القيمة القصوى لـ$f$ هي $\frac54$ عند $x=-\frac\pi6$، والقيمة الدنيا $-1$ عند $x=\frac\pi2$.
4. $g(t)=0\iff t=\dfrac{-1+\sqrt5}2$، إذن $x_0=\arcsin\left(\dfrac{\sqrt5-1}2\right)$ هو الحل الوحيد في $I$.
`
      ),
    },
  },
  {
    slug: "math-statistiques",
    subject: "math",
    level: "1bac",
    filieres: B1ALL,
    easy: {
      title: T("Moyenne, médiane et mode", "المتوسط والوسيط والمنوال"),
      statement: T(
String.raw`On considère la série statistique : $2,\;4,\;4,\;6,\;9$.
1. Calculer la moyenne $\bar x$.
2. Déterminer la médiane et le mode.
3. Quelle valeur est la plus affectée par une valeur extrême : la moyenne ou la médiane ?`,
String.raw`نعتبر السلسلة الإحصائية: $2,\;4,\;4,\;6,\;9$.
1. احسب المتوسط $\bar x$.
2. حدد الوسيط والمنوال.
3. أي قيمة تتأثر أكثر بقيمة شاذة: المتوسط أم الوسيط؟`
      ),
      hints: [
        T("$\\bar x=\\frac{\\sum x_i}{N}$ avec $N=5$.", "$\\bar x=\\frac{\\sum x_i}{N}$ مع $N=5$."),
      ],
      solution: T(
String.raw`1. $\bar x=\dfrac{2+4+4+6+9}{5}=\dfrac{25}5=5$.
2. La série ordonnée a 5 valeurs ; la 3e valeur est $4$ : médiane $=4$. Le mode (valeur la plus fréquente) est $4$.
3. La moyenne est la plus sensible aux valeurs extrêmes ; la médiane résiste mieux.
`,
String.raw`1. $\bar x=\dfrac{2+4+4+6+9}{5}=5$.
2. القيمة الثالثة في السلسلة المرتبة هي $4$: الوسيط $4$ والمنوال $4$.
3. المتوسط أكثر تأثراً بالقيم الشاذة؛ الوسيط أكثر مقاومة.
`
      ),
    },
    medium: {
      title: T("Série à effectifs et écart-type", "سلسلة بتكرارات والانحراف المعياري"),
      statement: T(
String.raw`Une série statistique est donnée par le tableau :

| Valeur $x_i$ | 8 | 10 | 12 | 14 |
|---|---|---|---|---|
| Effectif $n_i$ | 2 | 5 | 6 | 2 |

1. Calculer l'effectif total $N$ et la moyenne $\bar x$.
2. Déterminer la médiane.
3. Calculer la variance $V$ et l'écart-type $\sigma$.
`,
String.raw`سلسلة إحصائية معطاة بالجدول:

| القيمة $x_i$ | 8 | 10 | 12 | 14 |
|---|---|---|---|---|
| التكرار $n_i$ | 2 | 5 | 6 | 2 |

1. احسب التكرار الكلي $N$ والمتوسط $\bar x$.
2. حدد الوسيط.
3. احسب التباين $V$ والانحراف المعياري $\sigma$.`
      ),
      hints: [
        T("$V=\\frac{\\sum n_ix_i^2}{N}-\\bar x^2$.", "$V=\\frac{\\sum n_ix_i^2}{N}-\\bar x^2$."),
        T("La médiane est la 8e valeur (N=15).", "الوسيط هو القيمة الثامنة ($N=15$)."),
      ],
      solution: T(
String.raw`1. $N=2+5+6+2=15$. $\sum n_ix_i=16+50+72+28=166$, donc $\bar x=\dfrac{166}{15}\approx11{,}07$.
2. Effectifs cumulés : $2,7,13,15$. La 8e valeur tombe dans la modalité $12$ : médiane $=12$.
3. $\sum n_ix_i^2=2\times64+5\times100+6\times144+2\times196=1884$. $V=\dfrac{1884}{15}-\left(\dfrac{166}{15}\right)^2=\dfrac{704}{225}\approx3{,}13$, $\sigma=\sqrt{V}\approx1{,}77$.
`,
String.raw`1. $N=15$ و$\sum n_ix_i=166$ إذن $\bar x=\dfrac{166}{15}\approx11{,}07$.
2. التكرارات التراكمية $2,7,13,15$؛ القيمة الثامنة هي $12$ إذن الوسيط $12$.
3. $\sum n_ix_i^2=1884$ إذن $V=\dfrac{1884}{15}-\left(\dfrac{166}{15}\right)^2=\dfrac{704}{225}\approx3{,}13$ و$\sigma\approx1{,}77$.
`
      ),
    },
    hard: {
      title: T("Classes, moyenne et dispersion", "فئات ومتوسط وتشتت"),
      statement: T(
String.raw`On étudie les salaires mensuels (en centaines de DH) d'une population :

| Classe | $[0,10[$ | $[10,20[$ | $[20,30[$ | $[30,40[$ |
|---|---|---|---|---|
| Effectif | 4 | 8 | 6 | 2 |

1. Calculer la moyenne en utilisant les centres des classes.
2. Calculer la variance et l'écart-type de la série.
3. Déterminer la classe médiane.
4. Calculer le coefficient de variation $CV=\dfrac{\sigma}{\bar x}$.
`,
String.raw`ندرس الأجور الشهرية (بمئات الدراهم) لمجموعة:

| الفئة | $[0,10[$ | $[10,20[$ | $[20,30[$ | $[30,40[$ |
|---|---|---|---|---|
| التكرار | 4 | 8 | 6 | 2 |

1. احسب المتوسط باستعمال مراكز الفئات.
2. احسب التباين والانحراف المعياري.
3. حدد الفئة الوسيطية.
4. احسب معامل التغير $CV=\dfrac{\sigma}{\bar x}$.`
      ),
      hints: [
        T("Centres : $5,15,25,35$.", "المراكز: $5,15,25,35$."),
        T("$N=20$, la médiane se situe entre le 10e et le 11e individu.", "$N=20$، الوسيط بين الفرد 10 و11."),
      ],
      solution: T(
String.raw`1. Centres $c_i=5,15,25,35$ ; $N=20$. $\sum n_ic_i=4(5)+8(15)+6(25)+2(35)=20+120+150+70=360$, donc $\bar x=\dfrac{360}{20}=18$ centaines de DH.
2. $\sum n_ic_i^2=4(25)+8(225)+6(625)+2(1225)=8100$. $V=\dfrac{8100}{20}-18^2=405-324=81$ ; $\sigma=\sqrt{81}=9$.
3. Effectifs cumulés : $4,12,18,20$. Le 10e et le 11e indivu sont dans $[10,20[$ : classe médiane $[10,20[$.
4. $CV=\dfrac{9}{18}=0{,}5=50\%$ : la série est dispersée.
`,
String.raw`1. المراكز $5,15,25,35$ و$N=20$. $\sum n_ic_i=360$ إذن $\bar x=18$.
2. $\sum n_ic_i^2=8100$ إذن $V=405-324=81$ و$\sigma=9$.
3. التكرارات التراكمية $4,12,18,20$؛ الوسيط في الفئة $[10,20[$.
4. $CV=\dfrac{9}{18}=0{,}5=50\%$: السلسلة مبعثرة.
`
      ),
    },
  },
  {
    slug: "math-cc-logique",
    subject: "math",
    level: "1bac",
    filieres: B1SCI,
    easy: {
      title: T("Négation, contraposée et réciproque", "النفي والنقيض العكسي والعكس"),
      statement: T(
String.raw`1. Écrire la négation de la proposition « $\forall n\in\mathbb N,\; n^2\geq0$ » et donner sa valeur de vérité.
2. Écrire la contraposée de « si $x=2$ alors $x^2=4$ ».
3. Écrire la réciproque de cette implication et dire si elle est vraie.
`,
String.raw`1. اكتب نفي القضية «$\forall n\in\mathbb N,\; n^2\geq0$» وأعط قيمتها المنطقية.
2. اكتب النقيض العكسي لـ«إذا كان $x=2$ فإن $x^2=4$».
3. اكتب عكس هذا الاستلزام وقل هل هو صحيح.`
      ),
      hints: [
        T("Négation de « pour tout » : « il existe ... tel que non ... ».", "نفي «لكل» هو «يوجد ... بحيث ليس ...»."),
      ],
      solution: T(
String.raw`1. « $\exists n\in\mathbb N,\; n^2<0$ ». C'est faux, car un carré est toujours positif ou nul : la proposition initiale est vraie.
2. Contraposée : « si $x^2\neq4$ alors $x\neq2$ ».
3. Réciproque : « si $x^2=4$ alors $x=2$ », fausse (contre-exemple $x=-2$).
`,
String.raw`1. «$\exists n\in\mathbb N,\; n^2<0$» وهي خاطئة لأن المربع موجب أو منعدم دوماً؛ إذن القضية الأصلية صحيحة.
2. النقيض العكسي: «إذا كان $x^2\neq4$ فإن $x\neq2$».
3. العكس: «إذا كان $x^2=4$ فإن $x=2$» وهو خاطئ (مثال مضاد $x=-2$).
`
      ),
    },
    medium: {
      title: T("Démonstration par disjonction de cas et contraposée", "البرهنة بفصل الحالات وبالنقيض العكسي"),
      statement: T(
String.raw`1. Montrer que pour tout entier naturel $n$, le produit $n(n+1)$ est pair.
2. Montrer par contraposée que : si $n^2$ est impair, alors $n$ est impair.
3. La réciproque de l'implication de la question 2 est-elle vraie ?
`,
String.raw`1. بين أن الجداء $n(n+1)$ زوجي لكل عدد طبيعي $n$.
2. بين بالنقيض العكسي أنه إذا كان $n^2$ فردياً فإن $n$ فردياً.
3. هل عكس الاستلزام في السؤال 2 صحيح؟`
      ),
      hints: [
        T("Tout entier est pair ou impair.", "كل عدد صحيح إما زوجي أو فردي."),
        T("Contraposée : $n$ pair $\\Rightarrow n^2$ pair.", "النقيض العكسي: $n$ زوجي $\\Rightarrow n^2$ زوجي."),
      ],
      solution: T(
String.raw`1. Cas 1 : $n=2k$ pair, alors $n(n+1)=2k(2k+1)$ pair. Cas 2 : $n=2k+1$ impair, alors $n+1=2k+2=2(k+1)$ pair, donc le produit est pair.
2. Contraposée : si $n$ est pair, $n=2k$, alors $n^2=4k^2=2(2k^2)$ est pair. Donc $n^2$ impair implique $n$ impair.
3. Réciproque : si $n$ est impair, $n=2k+1$, alors $n^2=4k^2+4k+1=2(2k^2+2k)+1$ est impair. La réciproque est vraie.
`,
String.raw`1. الحالة 1: $n=2k$ زوجي إذن $n(n+1)$ زوجي. الحالة 2: $n=2k+1$ فردي إذن $n+1=2(k+1)$ زوجي والجداء زوجي.
2. النقيض العكسي: إذا كان $n$ زوجياً ($n=2k$) فإن $n^2=4k^2$ زوجي. إذن $n^2$ فردي يستلزم $n$ فردياً.
3. العكس: إذا كان $n=2k+1$ فإن $n^2=2(2k^2+2k)+1$ فردي. العكس صحيح.
`
      ),
    },
    hard: {
      title: T("Quantificateurs et signe d'un trinôme", "المكممات وإشارة ثلاثية الحدود"),
      statement: T(
String.raw`1. Montrer que pour tout réel $x$ : $x^2+x+1>0$.
2. Montrer que la proposition « $\exists M\in\mathbb R,\;\forall x\in\mathbb R,\;x^2\leq M$ » est fausse.
3. Écrire la négation de cette proposition.
4. Soit $P(x)$ : « $x^2=2\Rightarrow x\in\mathbb Q$ ». Cette proposition est-elle vraie pour $x=\sqrt2$ ? Conclure.
`,
String.raw`1. بين أن $x^2+x+1>0$ لكل عدد حقيقي $x$.
2. بين أن القضية «$\exists M\in\mathbb R,\;\forall x\in\mathbb R,\;x^2\leq M$» خاطئة.
3. اكتب نفي هذه القضية.
4. لتكن $P(x)$: «$x^2=2\Rightarrow x\in\mathbb Q$». هل هذه القضية صحيحة من أجل $x=\sqrt2$؟ استنتج.`
      ),
      hints: [
        T("Discriminant de $x^2+x+1$ : $\\Delta=-3<0$.", "مميز $x^2+x+1$ هو $\\Delta=-3<0$."),
        T("Pour nier « $\\exists M$ », prendre un $x$ qui dépend de $M$.", "لنفي «$\\exists M$» خذ $x$ يعتمد على $M$."),
      ],
      solution: T(
String.raw`1. $x^2+x+1=\left(x+\frac12\right)^2+\frac34>0$ pour tout $x\in\mathbb R$.
2. Soit $M\in\mathbb R$ quelconque. Posons $x=|M|+1$. Alors $x^2=(|M|+1)^2>|M|\geq M$. Donc aucun $M$ ne majore tous les carrés : la proposition est fausse.
3. Négation : « $\forall M\in\mathbb R,\;\exists x\in\mathbb R,\;x^2>M$ ».
4. Pour $x=\sqrt2$, $x^2=2$ est vrai mais $\sqrt2\notin\mathbb Q$ : $P(\sqrt2)$ est fausse. La proposition universelle « pour tout réel $x$ » est donc fausse.
`,
String.raw`1. $x^2+x+1=\left(x+\frac12\right)^2+\frac34>0$ لكل $x$.
2. ليكن $M$ عدداً حقيقياً كيفما كان ونضع $x=|M|+1$. إذن $x^2>|M|\geq M$، فلا يوجد $M$ يحد جميع المربعات: القضية خاطئة.
3. النفي: «$\forall M\in\mathbb R,\;\exists x\in\mathbb R,\;x^2>M$».
4. من أجل $x=\sqrt2$ لدينا $x^2=2$ لكن $\sqrt2\notin\mathbb Q$: $P(\sqrt2)$ خاطئة، إذن القضية الشاملة خاطئة.
`
      ),
    },
  },
  {
    slug: "math-cc-fonctions",
    subject: "math",
    level: "1bac",
    filieres: B1SCI,
    easy: {
      title: T("Image et antécédents", "الصورة والسوابق"),
      statement: T(
String.raw`Soit $f(x)=2x^2-3x+1$ définie sur $\mathbb R$.
1. Calculer l'image de $2$ par $f$.
2. Déterminer les antécédents de $1$ par $f$.
3. Calculer $f(0)$ et $f(1)$.
`,
String.raw`لتكن $f(x)=2x^2-3x+1$ المعرفة على $\mathbb R$.
1. احسب صورة $2$ بالدالة $f$.
2. حدد سوابق $1$ بالدالة $f$.
3. احسب $f(0)$ و$f(1)$.
`
      ),
      hints: [
        T("Résoudre $f(x)=1$ revient à $2x^2-3x=0$.", "حل $f(x)=1$ يعني $2x^2-3x=0$."),
      ],
      solution: T(
String.raw`1. $f(2)=2(4)-3(2)+1=8-6+1=3$.
2. $f(x)=1\iff 2x^2-3x+1=1\iff 2x^2-3x=0\iff x(2x-3)=0\iff x=0$ ou $x=\dfrac32$. Les antécédents de $1$ sont $0$ et $\dfrac32$.
3. $f(0)=1$ et $f(1)=2-3+1=0$.
`,
String.raw`1. $f(2)=8-6+1=3$.
2. $f(x)=1\iff 2x^2-3x=0\iff x=0$ أو $x=\dfrac32$. سوابق $1$ هما $0$ و$\dfrac32$.
3. $f(0)=1$ و$f(1)=0$.
`
      ),
    },
    medium: {
      title: T("Parité et fonction composée", "الزوجية والدالة المركبة"),
      statement: T(
String.raw`1. Montrer que $f(x)=x^3+x$ est impaire sur $\mathbb R$.
2. $g(x)=x^2+x$ est-elle paire, impaire, ou ni l'une ni l'autre ?
3. On donne $f(x)=\dfrac1{x-1}$ et $g(x)=x^2+1$. Déterminer $(f\circ g)(x)$, son domaine et sa parité.
`,
String.raw`1. بين أن $f(x)=x^3+x$ فردية على $\mathbb R$.
2. هل $g(x)=x^2+x$ زوجية أم فردية أم لا هذه ولا تلك؟
3. نعطي $f(x)=\dfrac1{x-1}$ و$g(x)=x^2+1$. حدد $(f\circ g)(x)$ ومجالها وزوجيتها.
`
      ),
      hints: [
        T("Comparer $f(-x)$ à $f(x)$ et à $-f(x)$.", "قارن $f(-x)$ بـ$f(x)$ و$-f(x)$."),
      ],
      solution: T(
String.raw`1. $f(-x)=(-x)^3+(-x)=-x^3-x=-(x^3+x)=-f(x)$ : $f$ est impaire.
2. $g(-x)=x^2-x$. On a $g(-x)\neq g(x)$ (sauf $x=0$) et $g(-x)\neq -g(x)$ : $g$ n'est ni paire ni impaire.
3. $(f\circ g)(x)=f(x^2+1)=\dfrac1{x^2+1-1}=\dfrac1{x^2}$. Le domaine est $D=\mathbb R^*$ (symétrique). $(f\circ g)(-x)=\dfrac1{(-x)^2}=(f\circ g)(x)$ : la composée est paire.
`,
String.raw`1. $f(-x)=-x^3-x=-f(x)$ إذن $f$ فردية.
2. $g(-x)=x^2-x$ وهي لا تساوي $g(x)$ ولا $-g(x)$: $g$ ليست زوجية ولا فردية.
3. $(f\circ g)(x)=\dfrac1{x^2}$ ومجالها $\mathbb R^*$ وهي زوجية.
`
      ),
    },
    hard: {
      title: T("Involution et bijection", "الاستناد والتقابل"),
      statement: T(
String.raw`Soit $f(x)=\dfrac{x+1}{x-1}$.
1. Déterminer le domaine $D_f$.
2. Montrer que pour tout $x\neq1$ : $f(f(x))=x$.
3. En déduire que $f$ est une bijection de $\mathbb R\setminus\{1\}$ sur lui-même et donner sa bijection réciproque.
4. Résoudre $f(x)=x$.
`,
String.raw`لتكن $f(x)=\dfrac{x+1}{x-1}$.
1. حدد المجال $D_f$.
2. بين أن $f(f(x))=x$ لكل $x\neq1$.
3. استنتج أن $f$ تقابل من $\mathbb R\setminus\{1\}$ نحو نفسه وأعط تقابله العكسي.
4. حل المعادلة $f(x)=x$.
`
      ),
      hints: [
        T("Pour $f(f(x))$, remplacer $x$ par $f(x)$ dans l'expression.", "لحساب $f(f(x))$ عوض $x$ بـ$f(x)$."),
        T("$f(x)=x \\iff x^2-2x-1=0$.", "$f(x)=x \\iff x^2-2x-1=0$."),
      ],
      solution: T(
String.raw`1. $D_f=\mathbb R\setminus\{1\}$.
2. Pour $x\neq1$ et $f(x)\neq1$ : $f(f(x))=\dfrac{\frac{x+1}{x-1}+1}{\frac{x+1}{x-1}-1}=\dfrac{\frac{2x}{x-1}}{\frac{2}{x-1}}=x$. (En effet $f(x)=1\iff x+1=x-1$, impossible.)
3. $f\circ f=\mathrm{id}_D$ : $f$ est bijective et $f^{-1}=f$.
4. $\dfrac{x+1}{x-1}=x\iff x+1=x^2-x\iff x^2-2x-1=0$. $\Delta=8$, donc $x=1\pm\sqrt2$, toutes deux dans $D_f$. $S=\{1-\sqrt2,\,1+\sqrt2\}$.
`,
String.raw`1. $D_f=\mathbb R\setminus\{1\}$.
2. لكل $x\neq1$: $f(f(x))=\dfrac{\frac{x+1}{x-1}+1}{\frac{x+1}{x-1}-1}=\dfrac{\frac{2x}{x-1}}{\frac{2}{x-1}}=x$.
3. $f\circ f=\mathrm{id}$ إذن $f$ تقابل و$f^{-1}=f$.
4. $f(x)=x\iff x^2-2x-1=0$، $\Delta=8$ إذن $x=1\pm\sqrt2$. $S=\{1-\sqrt2,1+\sqrt2\}$.
`
      ),
    },
  },
  {
    slug: "math-cc-barycentre-scalaire",
    subject: "math",
    level: "1bac",
    filieres: B1SCI,
    easy: {
      title: T("Barycentre et produit scalaire", "مركز الثقل والجداء السلمي"),
      statement: T(
String.raw`Dans un repère orthonormé, on donne $A(0,0)$ et $B(3,0)$.
1. Déterminer les coordonnées du barycentre $G$ de $(A,1)$ et $(B,2)$.
2. Calculer le produit scalaire $\vec u\cdot\vec v$ avec $\vec u=(2,1)$ et $\vec v=(3,-2)$.
3. Calculer $\|\vec u\|$.
`,
String.raw`في معلم متعامد ممنظم نعطي $A(0,0)$ و$B(3,0)$.
1. حدد إحداثيات مركز الثقل $G$ للنقطتين $(A,1)$ و$(B,2)$.
2. احسب الجداء السلمي $\vec u\cdot\vec v$ مع $\vec u=(2,1)$ و$\vec v=(3,-2)$.
3. احسب $\|\vec u\|$.
`
      ),
      hints: [
        T("$\\overrightarrow{AG}=\\frac{2}{1+2}\\overrightarrow{AB}$.", "$\\overrightarrow{AG}=\\frac{2}{1+2}\\overrightarrow{AB}$."),
        T("$\\vec u\\cdot\\vec v=x_ux_v+y_uy_v$.", "$\\vec u\\cdot\\vec v=x_ux_v+y_uy_v$."),
      ],
      solution: T(
String.raw`1. $\overrightarrow{AG}=\dfrac{2}{3}\overrightarrow{AB}=\dfrac23(3,0)=(2,0)$, donc $G(2,0)$.
2. $\vec u\cdot\vec v=2\times3+1\times(-2)=6-2=4$.
3. $\|\vec u\|=\sqrt{2^2+1^2}=\sqrt5$.
`,
String.raw`1. $\overrightarrow{AG}=\dfrac23(3,0)=(2,0)$ إذن $G(2,0)$.
2. $\vec u\cdot\vec v=6-2=4$.
3. $\|\vec u\|=\sqrt5$.
`
      ),
    },
    medium: {
      title: T("Triangle rectangle et barycentre", "مثلث قائم ومركز الثقل"),
      statement: T(
String.raw`Dans un repère orthonormé, on donne $A(0,0)$, $B(4,0)$ et $C(0,3)$.
1. Montrer que le triangle $ABC$ est rectangle en $A$.
2. Calculer la longueur $BC$.
3. Déterminer les coordonnées du barycentre $G$ de $(A,1)$, $(B,1)$ et $(C,1)$.
4. Calculer $\cos\widehat{ABC}$ et en déduire une valeur approchée de l'angle $\widehat{ABC}$.
`,
String.raw`في معلم متعامد ممنظم نعطي $A(0,0)$ و$B(4,0)$ و$C(0,3)$.
1. بين أن المثلث $ABC$ قائم الزاوية في $A$.
2. احسب الطول $BC$.
3. حدد إحداثيات مركز الثقل $G$ للنقط $(A,1)$ و$(B,1)$ و$(C,1)$.
4. احسب $\cos\widehat{ABC}$ واستنتج قيمة تقريبية للزاوية $\widehat{ABC}$.
`
      ),
      hints: [
        T("$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=0$.", "$\\overrightarrow{AB}\\cdot\\overrightarrow{AC}=0$."),
        T("$\\cos\\widehat{ABC}=\\frac{\\overrightarrow{BA}\\cdot\\overrightarrow{BC}}{BA\\times BC}$.", "$\\cos\\widehat{ABC}=\\frac{\\overrightarrow{BA}\\cdot\\overrightarrow{BC}}{BA\\times BC}$."),
      ],
      solution: T(
String.raw`1. $\overrightarrow{AB}=(4,0)$ et $\overrightarrow{AC}=(0,3)$ : $\overrightarrow{AB}\cdot\overrightarrow{AC}=4\times0+0\times3=0$, donc $(AB)\perp(AC)$ : le triangle est rectangle en $A$.
2. $BC=\sqrt{(4-0)^2+(0-3)^2}=\sqrt{16+9}=5$.
3. $G$ est l'isobarycentre : $G\left(\dfrac{0+4+0}{3},\dfrac{0+0+3}{3}\right)=\left(\dfrac43,1\right)$.
4. $\overrightarrow{BA}=(-4,0)$, $\overrightarrow{BC}=(-4,3)$ : $\overrightarrow{BA}\cdot\overrightarrow{BC}=16$. Donc $\cos\widehat{ABC}=\dfrac{16}{4\times5}=\dfrac45=0{,}8$ et $\widehat{ABC}\approx36{,}9°$.
`,
String.raw`1. $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ إذن $(AB)\perp(AC)$: المثلث قائم في $A$.
2. $BC=\sqrt{16+9}=5$.
3. $G\left(\dfrac43,1\right)$.
4. $\cos\widehat{ABC}=\dfrac{16}{4\times5}=\dfrac45$ و$\widehat{ABC}\approx36{,}9°$.
`
      ),
    },
    hard: {
      title: T("Lieu géométrique et produit scalaire", "المحل الهندسي والجداء السلمي"),
      statement: T(
String.raw`Le plan est muni d'un repère orthonormé. On donne $A(-1,0)$ et $B(1,0)$. Pour tout point $M(x,y)$, on note $G$ le milieu de $[AB]$.
1. Montrer que $MA^2+MB^2=2x^2+2y^2+2$.
2. En déduire que $MA^2+MB^2=2MG^2+\dfrac{AB^2}{2}$.
3. Déterminer l'ensemble $\mathcal E$ des points $M$ tels que $MA^2+MB^2=10$. Quelle est sa nature ?
4. Vérifier que le point $M_0(0,2)$ appartient à $\mathcal E$ et calculer $\overrightarrow{M_0A}\cdot\overrightarrow{M_0B}$.
`,
String.raw`المستوى منسوب إلى معلم متعامد ممنظم. نعطي $A(-1,0)$ و$B(1,0)$. لكل نقطة $M(x,y)$ نرمز بـ$G$ لمنتصف $[AB]$.
1. بين أن $MA^2+MB^2=2x^2+2y^2+2$.
2. استنتج أن $MA^2+MB^2=2MG^2+\dfrac{AB^2}{2}$.
3. حدد مجموعة النقط $\mathcal E$ التي تحقق $MA^2+MB^2=10$ وما طبيعتها؟
4. تحقق أن $M_0(0,2)$ تنتمي إلى $\mathcal E$ واحسب $\overrightarrow{M_0A}\cdot\overrightarrow{M_0B}$.
`
      ),
      hints: [
        T("$G(0,0)$ et $AB=2$.", "$G(0,0)$ و$AB=2$."),
        T("Utiliser la formule de la médiane ou le développement des distances.", "استعمل صيغة المتوسط أو نشر المسافات."),
      ],
      solution: T(
String.raw`1. $MA^2=(x+1)^2+y^2$ et $MB^2=(x-1)^2+y^2$. En sommant : $MA^2+MB^2=2x^2+2+2y^2=2x^2+2y^2+2$.
2. $G$ est l'origine, donc $MG^2=x^2+y^2$ et $AB=2$ donc $AB^2/2=2$. Ainsi $MA^2+MB^2=2MG^2+2=2MG^2+\dfrac{AB^2}{2}$.
3. $MA^2+MB^2=10\iff 2x^2+2y^2+2=10\iff x^2+y^2=4$. L'ensemble $\mathcal E$ est le cercle de centre $G(0,0)$ et de rayon $2$.
4. $M_0(0,2)$ : $0^2+2^2=4$, donc $M_0\in\mathcal E$. $\overrightarrow{M_0A}=(-1,-2)$ et $\overrightarrow{M_0B}=(1,-2)$ : $\overrightarrow{M_0A}\cdot\overrightarrow{M_0B}=-1+4=3$.
`,
String.raw`1. $MA^2=(x+1)^2+y^2$ و$MB^2=(x-1)^2+y^2$ إذن مجموعهما $2x^2+2y^2+2$.
2. $G$ هو المبدأ و$AB=2$ إذن $MA^2+MB^2=2MG^2+2=2MG^2+\dfrac{AB^2}{2}$.
3. $MA^2+MB^2=10\iff x^2+y^2=4$: المجموعة دائرة مركزها $G(0,0)$ وشعاعها $2$.
4. $M_0$ تحقق $0^2+2^2=4$ إذن تنتمي إلى $\mathcal E$. $\overrightarrow{M_0A}\cdot\overrightarrow{M_0B}=(-1,-2)\cdot(1,-2)=3$.
`
      ),
    },
  },
  {
    slug: "math-cc-limites-derivation",
    subject: "math",
    level: "1bac",
    filieres: B1SCI,
    easy: {
      title: T("Dérivée, tangente et limite", "المشتقة والمماس والنهاية"),
      statement: T(
String.raw`1. Soit $f(x)=x^2-2x$. Calculer $f'(x)$ et $f'(1)$, puis une équation de la tangente à la courbe au point d'abscisse $1$.
2. Calculer $\lim_{x\to2}\dfrac{x^2-4}{x-2}$.
3. Calculer $\lim_{x\to+\infty}\dfrac{2x+1}{x-3}$.
`,
String.raw`1. لتكن $f(x)=x^2-2x$. احسب $f'(x)$ و$f'(1)$ ثم معادلة المماس عند الأفصول $1$.
2. احسب $\lim_{x\to2}\dfrac{x^2-4}{x-2}$.
3. احسب $\lim_{x\to+\infty}\dfrac{2x+1}{x-3}$.
`
      ),
      hints: [
        T("Factoriser $x^2-4=(x-2)(x+2)$.", "حلل $x^2-4=(x-2)(x+2)$."),
      ],
      solution: T(
String.raw`1. $f'(x)=2x-2$, $f'(1)=0$ et $f(1)=-1$. Tangente : $y=-1$.
2. $\lim_{x\to2}\dfrac{(x-2)(x+2)}{x-2}=\lim_{x\to2}(x+2)=4$.
3. On divise par $x$ : $\lim_{x\to+\infty}\dfrac{2+\frac1x}{1-\frac3x}=2$.
`,
String.raw`1. $f'(x)=2x-2$، $f'(1)=0$ و$f(1)=-1$. المماس $y=-1$.
2. $\lim_{x\to2}(x+2)=4$.
3. نقسم على $x$: $\lim_{x\to+\infty}\dfrac{2+\frac1x}{1-\frac3x}=2$.
`
      ),
    },
    medium: {
      title: T("Étude d'une fonction homographique", "دراسة دالة كسرية"),
      statement: T(
String.raw`Soit $f(x)=\dfrac{3x+1}{x+2}$.
1. Déterminer $D_f$ et calculer les limites aux bornes. Donner les asymptotes.
2. Calculer $f'(x)$ et dresser le tableau de variation de $f$.
3. Donner une équation de la tangente à la courbe au point d'abscisse $0$.
`,
String.raw`لتكن $f(x)=\dfrac{3x+1}{x+2}$.
1. حدد $D_f$ واحسب النهايات عند الحدود وأعط المقاربات.
2. احسب $f'(x)$ وأنشئ جدول تغيرات $f$.
3. أعط معادلة المماس عند الأفصول $0$.
`
      ),
      hints: [
        T("$f(x)=3-\\frac5{x+2}$.", "$f(x)=3-\\frac5{x+2}$."),
      ],
      solution: T(
String.raw`1. $D_f=\mathbb R\setminus\{-2\}$. $f(x)=3-\dfrac5{x+2}$. $\lim_{x\to\pm\infty}f(x)=3$ ; $\lim_{x\to-2^+}f(x)=-\infty$ ; $\lim_{x\to-2^-}f(x)=+\infty$. Asymptotes : $y=3$ et $x=-2$.
2. $f'(x)=\dfrac{3(x+2)-(3x+1)}{(x+2)^2}=\dfrac5{(x+2)^2}>0$. $f$ est strictement croissante sur $]-\infty,-2[$ et sur $]-2,+\infty[$.
3. $f(0)=\dfrac12$ et $f'(0)=\dfrac54$ : $y=\dfrac12+\dfrac54x$.
`,
String.raw`1. $D_f=\mathbb R\setminus\{-2\}$ و$f(x)=3-\dfrac5{x+2}$. $\lim_{x\to\pm\infty}f(x)=3$؛ $\lim_{x\to-2^+}f(x)=-\infty$؛ $\lim_{x\to-2^-}f(x)=+\infty$. المقاربان: $y=3$ و$x=-2$.
2. $f'(x)=\dfrac5{(x+2)^2}>0$: $f$ تزايدية قطعاً على $]-\infty,-2[$ وعلى $]-2,+\infty[$.
3. $f(0)=\dfrac12$ و$f'(0)=\dfrac54$ إذن $y=\dfrac12+\dfrac54x$.
`
      ),
    },
    hard: {
      title: T("Étude complète de $x^3-3x$", "دراسة كاملة لـ$x^3-3x$"),
      statement: T(
String.raw`Soit $f(x)=x^3-3x$ et $\mathcal C$ sa courbe.
1. Calculer $f'(x)$, dresser le tableau de variation et donner les extrema locaux.
2. Étudier le signe de $f(x)$ sur $\mathbb R$.
3. Donner une équation de la tangente à $\mathcal C$ au point d'abscisse $0$.
4. Calculer $f''(x)$ et étudier la concavité de $\mathcal C$. Quel est le point d'inflexion ?
`,
String.raw`لتكن $f(x)=x^3-3x$ و$\mathcal C$ منحناها.
1. احسب $f'(x)$ وأنشئ جدول التغيرات وأعط القيم الحدية المحلية.
2. ادرس إشارة $f(x)$ على $\mathbb R$.
3. أعط معادلة المماس لـ$\mathcal C$ عند الأفصول $0$.
4. احسب $f''(x)$ وادرس تقعر $\mathcal C$. ما هي نقطة الانعطاف؟
`
      ),
      hints: [
        T("$f(x)=x(x-\\sqrt3)(x+\\sqrt3)$.", "$f(x)=x(x-\\sqrt3)(x+\\sqrt3)$."),
        T("Changement de concavité en $x=0$.", "تغير التقعر عند $x=0$."),
      ],
      solution: T(
String.raw`1. $f'(x)=3x^2-3=3(x-1)(x+1)$. $f$ croissante sur $]-\infty,-1]$, décroissante sur $[-1,1]$, croissante sur $[1,+\infty[$. Maximum local $f(-1)=2$, minimum local $f(1)=-2$. Limites : $-\infty$ en $-\infty$, $+\infty$ en $+\infty$.
2. $f(x)=x(x-\sqrt3)(x+\sqrt3)$. Le signe est : négatif sur $]-\infty,-\sqrt3[$, positif sur $]-\sqrt3,0[$, négatif sur $]0,\sqrt3[$, positif sur $]\sqrt3,+\infty[$.
3. $f(0)=0$ et $f'(0)=-3$ : $y=-3x$.
4. $f''(x)=6x$ : $f''<0$ sur $]-\infty,0[$ (concave), $f''>0$ sur $]0,+\infty[$ (convexe). $\mathcal C$ change de concavité en $O(0,0)$, point d'inflexion.
`,
String.raw`1. $f'(x)=3(x-1)(x+1)$: $f$ تزايدية على $]-\infty,-1]$، تناقصية على $[-1,1]$، تزايدية على $[1,+\infty[$. قيمة قصوى محلية $f(-1)=2$ وقيمة دنيا محلية $f(1)=-2$.
2. $f(x)=x(x-\sqrt3)(x+\sqrt3)$: سالبة على $]-\infty,-\sqrt3[$، موجبة على $]-\sqrt3,0[$، سالبة على $]0,\sqrt3[$، موجبة على $]\sqrt3,+\infty[$.
3. $f(0)=0$ و$f'(0)=-3$ إذن $y=-3x$.
4. $f''(x)=6x$: مقعرة على $]-\infty,0[$ ومحدبة على $]0,+\infty[$؛ نقطة الانعطاف $O(0,0)$.
`
      ),
    },
  },
  {
    slug: "math-cc-denombrement",
    subject: "math",
    level: "1bac",
    filieres: ["sm"],
    easy: {
      title: T("Arrangements et combinaisons", "الترتيبات والتوفيقات"),
      statement: T(
String.raw`1. Calculer le nombre de mots de $4$ lettres distinctes que l'on peut former avec les $26$ lettres de l'alphabet.
2. Calculer $\binom83$.
3. Combien un ensemble de $5$ éléments possède-t-il de sous-ensembles ?
`,
String.raw`1. احسب عدد الكلمات ذات $4$ حروف مختلفة التي يمكن تكوينها من $26$ حرفاً.
2. احسب $\binom83$.
3. كم جزءاً تملك مجموعة من $5$ عناصر؟
`
      ),
      hints: [
        T("L'ordre compte : $A_{26}^4$.", "الترتيب مهم: $A_{26}^4$."),
        T("Nombre de parties : $2^n$.", "عدد الأجزاء: $2^n$."),
      ],
      solution: T(
String.raw`1. $A_{26}^4=26\times25\times24\times23=358\,800$.
2. $\binom83=\dfrac{8\times7\times6}{3\times2\times1}=56$.
3. Le nombre de sous-ensembles (y compris vide et total) est $2^5=32$.
`,
String.raw`1. $A_{26}^4=26\times25\times24\times23=358\,800$.
2. $\binom83=56$.
3. عدد الأجزاء هو $2^5=32$.
`
      ),
    },
    medium: {
      title: T("Choix d'un comité", "اختيار لجنة"),
      statement: T(
String.raw`Un groupe contient $5$ hommes et $4$ femmes. On choisit au hasard un comité de $3$ personnes.
1. Combien de comités peut-on former ?
2. Combien de comités contiennent exactement $2$ hommes et $1$ femme ?
3. Combien de comités contiennent au moins une femme ?
`,
String.raw`تضم مجموعة $5$ رجال و$4$ نساء. نختار عشوائياً لجنة من $3$ أشخاص.
1. كم لجنة يمكن تشكيلها؟
2. كم لجنة تضم رجلين وامرأة واحدة بالضبط؟
3. كم لجنة تضم امرأة واحدة على الأقل؟
`
      ),
      hints: [
        T("L'ordre ne compte pas : combinaisons.", "الترتيب غير مهم: توفيقات."),
        T("« Au moins une femme » = total − « aucun femme ».", "«امرأة على الأقل» = المجموع − بدون نساء."),
      ],
      solution: T(
String.raw`1. $\binom93=\dfrac{9\times8\times7}{6}=84$ comités.
2. On choisit $2$ hommes parmi $5$ et $1$ femme parmi $4$ : $\binom52\binom41=10\times4=40$.
3. Le nombre de comités sans femme est $\binom53=10$. Donc il y a $84-10=74$ comités avec au moins une femme.
`,
String.raw`1. $\binom93=84$ لجنة.
2. $\binom52\binom41=10\times4=40$.
3. عدد اللجان بدون نساء $\binom53=10$، إذن $84-10=74$ لجنة تضم امرأة واحدة على الأقل.
`
      ),
    },
    hard: {
      title: T("Anagrammes d'un mot", "تبديل حروف كلمة"),
      statement: T(
String.raw`On considère le mot BACCALAUREAT (les lettres sont prises avec répétition selon le mot).
1. Combien d'anagrammes (mots de $12$ lettres) peut-on former avec toutes ces lettres ?
2. Combien commencent par la lettre B ?
3. Combien se terminent par la lettre T ?
4. Combien ont les quatre A contigus ?
`,
String.raw`نعتبر الكلمة BACCALAUREAT (تُعتبر الحروف مع التكرار حسب الكلمة).
1. كم تبديلة (كلمة من $12$ حرفاً) يمكن تكوينها بكل هذه الحروف؟
2. كم منها تبدأ بالحرف B؟
3. كم منها تنتهي بالحرف T؟
4. كم منها يتكون فيها الحرفان A الأربعة متتاليين؟
`
      ),
      hints: [
        T("Compter les lettres : $A\\times4$, $C\\times2$, puis $B,L,U,R,E,T$.", "عد الحروف: $A\\times4$، $C\\times2$، ثم $B,L,U,R,E,T$."),
        T("Avec un bloc AAAA, on arrange $9$ objets dont deux C identiques.", "مع كتلة AAAA نرتب $9$ عناصر منها C متطابقان."),
      ],
      solution: T(
String.raw`Le mot contient $4$ A, $2$ C et $6$ lettres différentes (B, L, U, R, E, T), soit $12$ lettres.
1. Nombre d'anagrammes : $\dfrac{12!}{4!\,2!}=\dfrac{479\,001\,600}{24\times2}=9\,979\,200$.
2. Mots commençant par B : il reste $11$ lettres ($A^4,C^2,L,U,R,E,T$) : $\dfrac{11!}{4!\,2!}=831\,600$.
3. Mots finissant par T : même calcul, $\dfrac{11!}{4!\,2!}=831\,600$.
4. On remplace les $4$ A par un bloc unique : $9$ objets ($1$ bloc, $2$ C identiques et $6$ autres lettres). Nombre : $\dfrac{9!}{2!}=181\,440$.
`,
String.raw`تحتوي الكلمة على $4$ حروف A و$2$ حرف C و$6$ حروف مختلفة (B, L, U, R, E, T) أي $12$ حرفاً.
1. عدد التبديلات: $\dfrac{12!}{4!\,2!}=9\,979\,200$.
2. الكلمات التي تبدأ بـB: يبقى $11$ حرفاً: $\dfrac{11!}{4!\,2!}=831\,600$.
3. الكلمات التي تنتهي بـT: $831\,600$.
4. نعتبر A الأربعة كتلة واحدة: $9$ عناصر منها C متطابقان. العدد $\dfrac{9!}{2!}=181\,440$.
`
      ),
    },
  },
];

export const EXERCISES_MATH: ExerciseItem[] = specs.flatMap(buildExercises);
