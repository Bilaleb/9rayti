import type { ExamArabic, MockExam } from "../types";

/**
 * Épreuves nationales de mathématiques (2BAC sciences expérimentales, option française,
 * session normale). Sujets officiels 2022, 2023 et 2024.
 */
export const MATH_NATIONAL_EXAMS: MockExam[] = [
  {
    id: "math-national-2022",
    subject: "math",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "Maths · Examen national 2022 (session normale)",
      ar: "الرياضيات · الامتحان الوطني 2022 (الدورة العادية)",
      dar: "Maths · National 2022",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (3 points) : Géométrie dans l'espace.**
Repère orthonormé direct. A(0,1,1), B(1,2,0), C(−1,1,2).
1) a) Montrer que $\overrightarrow{AB}\wedge\overrightarrow{AC}=\vec{i}+\vec{k}$.
b) En déduire que $x+z-1=0$ est une équation cartésienne du plan (ABC).
2) Soit (S) la sphère de centre Ω(1,1,2) et de rayon $R=\sqrt{2}$. Déterminer une équation de (S).
3) Montrer que le plan (ABC) est tangent à (S) au point A.
4) Soit (Δ) la droite passant par C et perpendiculaire à (ABC).
a) Donner une représentation paramétrique de (Δ).
b) Montrer que (Δ) est tangente à (S) en un point D dont on déterminera les coordonnées.
c) Calculer $\overrightarrow{AC}\cdot(\vec{i}+\vec{k})$, puis en déduire $d(A,(\Delta))$.`,
        points: 3,
        solution: String.raw`**Corrigé (barème : 0,75 + 1 + 0,75 + 0,5).**

1) a) $\overrightarrow{AB}(1,1,-1)$ et $\overrightarrow{AC}(-1,0,1)$ : $\overrightarrow{AB}\wedge\overrightarrow{AC}=(1,0,1)=\vec{i}+\vec{k}$.
b) $\vec{i}+\vec{k}$ est normal à (ABC) : $x+z+d=0$ ; A ∈ (ABC) donne $0+1+d=0$ donc $d=-1$ : **(ABC) : x + z − 1 = 0**.
2) **(S) : (x−1)² + (y−1)² + (z−2)² = 2**.
3) $d(\Omega,(ABC))=\dfrac{|1+2-1|}{\sqrt2}=\sqrt2=R$ et A ∈ (ABC) ∩ (S) : le plan est **tangent en A**.
4) a) Vecteur directeur $\vec{i}+\vec{k}$ : **x = −1 + t, y = 1, z = 2 + t** (t ∈ ℝ).
b) En reportant dans (S) : $(t-2)^2+t^2-2=0$ ⇒ $2(t-1)^2=0$ ⇒ $t=1$ : point de contact **D(0,1,3)**, donc (Δ) est tangente à (S) en D.
c) $\overrightarrow{AC}\cdot(\vec{i}+\vec{k})=(-1)(1)+0+1(1)=0$ ⇒ $\overrightarrow{AC}\perp(\Delta)$ et $C\in(\Delta)$ : **d(A,(Δ)) = AC = √2**.`,
      },
      {
        prompt: String.raw`**Exercice 2 (3 points) : Nombres complexes.**
Plan complexe muni d'un repère orthonormé. $a=-1-i\sqrt3$, $b=-1+i\sqrt3$, et t la translation de vecteur $\overrightarrow{OA}$.
1. Prouver que l'affixe du point D, image de B par t, est $d=-2$.
2. R est la rotation de centre D et d'angle $\frac{2\pi}{3}$. Montrer que l'affixe du point C, image de B par R, est $c=-4$.
3. a. Écrire $\dfrac{b-c}{a-c}$ sous forme trigonométrique.
b. En déduire que $\left(\dfrac{b-c}{a-c}\right)^2=\dfrac{c-d}{b-d}$.
4. (Γ) est le cercle de centre D et de rayon 2, (Γ′) le cercle de centre O et de rayon 4, M d'affixe z appartient aux deux cercles.
a. Vérifier que $|z+2|=2$.
b. Prouver que $z+\bar z=-8$.
c. En déduire que les deux cercles se coupent en un point unique.`,
        points: 3,
        solution: String.raw`**Corrigé (barème : 0,5 + 0,5 + 1 + 1).**

1. $t(B)=D \iff d-b=a \iff d=a+b=-2$ : **d = −2**.
2. $c-d=e^{i2\pi/3}(b-d)$ ; $b-d=1+i\sqrt3=2e^{i\pi/3}$ ⇒ $c-d=2e^{i\pi}=-2$ ⇒ **c = −4**.
3. a. $b-c=3+i\sqrt3$ et $a-c=3-i\sqrt3$ sont conjugués ⇒ $\left|\dfrac{b-c}{a-c}\right|=1$ et $\arg=2\times\frac{\pi}{6}$ : $\dfrac{b-c}{a-c}=e^{i\pi/3}$.
b. $\left(e^{i\pi/3}\right)^2=e^{2i\pi/3}$ ; $\dfrac{c-d}{b-d}=\dfrac{-2}{2e^{i\pi/3}}=-e^{-i\pi/3}=e^{i2\pi/3}$ : l'égalité est vérifiée.
4. a. M ∈ (Γ) : $|z-(-2)|=2$ ⇒ **|z+2| = 2**.
b. $|z+2|^2=4$ ⇒ $zz̄+2(z+z̄)+4=4$ ; comme $|z|=4$, $zz̄=16$ ⇒ $z+z̄=-8$.
c. $z+z̄=-8$ avec $|z|=4$ impose $z=-4$ : les cercles sont **tangents en z = −4**.`,
      },
      {
        prompt: String.raw`**Exercice 3 (3 points) : Probabilités.**
Une urne contient dix boules indiscernables : trois blanches, trois vertes et quatre rouges. On tire au hasard **simultanément** trois boules.
1. Montrer que $p(A)=\dfrac16$, où A est « n'obtenir aucune boule rouge ».
2. Calculer $p(B)$, où B est « obtenir trois boules blanches ou trois boules vertes ».
3. Montrer que $p(C)=\dfrac12$, où C est « obtenir exactement une boule rouge ».
4. Calculer $p(D)$, où D est « obtenir au moins deux boules rouges ».`,
        points: 3,
        solution: String.raw`**Corrigé (barème : 0,75 par question).** Nombre de tirages : $\binom{10}{3}=120$.

1. Aucune rouge ⇒ 3 boules parmi les 6 non rouges : $p(A)=\dfrac{\binom63}{120}=\dfrac{20}{120}=\dfrac16$.
2. $p(B)=\dfrac{\binom33+\binom33}{120}=\dfrac{2}{120}=\dfrac{1}{60}$.
3. Une rouge et deux non rouges : $p(C)=\dfrac{4\times\binom62}{120}=\dfrac{4\times15}{120}=\dfrac12$.
4. $p(D)=\dfrac{\binom42\times6+\binom43}{120}=\dfrac{36+4}{120}=\dfrac13$.`,
      },
      {
        prompt: String.raw`**Exercice 4 (2 points) : Calcul intégral.**
$h(x)=(x+1)e^x$ sur ℝ.
1. a. Vérifier que $x\mapsto xe^x$ est une primitive de $h$ sur ℝ, puis calculer $I=\int_{-1}^{0} h(x)\,dx$.
b. À l'aide d'une intégration par parties, calculer $J=\int_{-1}^{0}(x+1)^2e^x\,dx$.`,
        points: 2,
        solution: String.raw`**Corrigé (barème : 1 + 1).**

1. a. $(xe^x)'=e^x+xe^x=(x+1)e^x$ : c'est bien une primitive. $I=[xe^x]_{-1}^{0}=0-(-1)e^{-1}=\dfrac1e$.
b. $u=(x+1)^2$, $v'=e^x$ : $J=\left[(x+1)^2e^x\right]_{-1}^{0}-2\int_{-1}^{0}(x+1)e^x dx = 1-2I = 1-\dfrac{2}{e}$ (≈ 0,264).`,
      },
      {
        prompt: String.raw`**Problème (9 points).**
$f(x)=x\left(e^{x/2}-1\right)^2$ sur ℝ, courbe (C) dans un repère orthonormé (unité 1 cm).
1. Calculer $\lim_{x\to+\infty}f(x)$ et $\lim_{x\to-\infty}f(x)$.
2. Calculer $\lim_{x\to+\infty}\dfrac{f(x)}{x}$ et interpréter.
3. a. Montrer que la droite (Δ) : y = x est asymptote à (C) en −∞.
b. Étudier le signe de $f(x)-x$ et en déduire la position relative de (C) et (Δ).
4. a. Montrer que $f'(x)=\left(e^{x/2}-1\right)^2+xe^{x/2}\left(e^{x/2}-1\right)$.
b. Vérifier que $x\left(e^{x/2}-1\right)\ge0$ puis en déduire le signe de f′.
c. Dresser le tableau de variations de f.
5. a. Montrer que $f''(x)=\frac12e^{x/2}g(x)$ avec $g(x)=(2x+4)e^{x/2}-x-4$.
b. À partir de la courbe de g, déterminer le signe de g (g s'annule en α ≈ −4,5 et en 0).
c. Étudier la concavité de (C) et donner les abscisses des points d'inflexion.
7. a. Montrer que f admet une fonction réciproque $f^{-1}$ définie sur ℝ.
b. Calculer $(f^{-1})'(\ln4)$.
8. $u_0=1$ et $u_{n+1}=f(u_n)$.
a. Montrer par récurrence que $0<u_n<\ln4$.
b. Montrer que $(u_n)$ est décroissante.
c. En déduire qu'elle converge et calculer sa limite.`,
        points: 9,
        solution: String.raw`**Corrigé (barème).**

1. En +∞ : $f\to+\infty$. En −∞ : $(e^{x/2}-1)^2\to1$ et $x\to-\infty$ ⇒ **f → −∞**.
2. $\dfrac{f(x)}{x}=\left(e^{x/2}-1\right)^2\to+\infty$ : **branche parabolique** de direction (Oy).
3. a. $f(x)-x=x\left[\left(e^{x/2}-1\right)^2-1\right]=x\,e^{x/2}\left(e^{x/2}-2\right)\to0$ en −∞ : **(Δ) est asymptote en −∞**.
b. $f(x)-x=x\,e^{x/2}\left(e^{x/2}-2\right)$ s'annule en $x=0$ et en $x=2\ln2$. Comme $e^{x/2}>0$ : **négatif sur ]0, 2ln2[**, **positif sur ]−∞, 0[ et sur ]2ln2, +∞[**. (C) est sous (Δ) sur ]0, 2ln2[ et au-dessus sur ]−∞, 0[ et ]2ln2, +∞[ ; (C) et (Δ) se coupent en O(0,0) et A(2ln2, 2ln2).
4. a. Dérivation d'un produit : $f'(x)=\left(e^{x/2}-1\right)^2+x\cdot2\left(e^{x/2}-1\right)\cdot\frac12e^{x/2}$.
b. $e^{x/2}-1$ a le signe de x, donc $x\left(e^{x/2}-1\right)\ge0$. Les deux termes de f′ sont positifs (le premier est un carré) : **f′(x) ≥ 0**, avec f′(x) = 0 seulement en x = 0 ; f est **strictement croissante** sur ℝ.
5. a. Avec $t=e^{x/2}$ : $f'(x)=(t-1)^2+xt(t-1)$, donc $f''(x)=2t(t-1)+\frac x2t(2t-1)=\frac12e^{x/2}\left[(2x+4)e^{x/2}-x-4\right]$.
b. La courbe de g donne : **g ≥ 0 sur ]−∞, α]**, **g ≤ 0 sur [α, 0]** et **g ≥ 0 sur [0, +∞[**.
c. $f''$ a le signe de g : (C) est **convexe sur ]−∞, α] et sur [0, +∞[**, **concave sur [α, 0]**. Il y a **deux points d'inflexion**, d'abscisses **α ≈ −4,5 et 0**.
7. a. f est continue et strictement croissante de ℝ vers ℝ : c'est une bijection, **$f^{-1}$ est définie sur ℝ**.
b. $f(\ln4)=\ln4(2-1)^2=\ln4$ donc $(f^{-1})'(\ln4)=\dfrac{1}{f'(\ln4)}=\dfrac{1}{1+2\ln4}$.
8. a. $u_0=1$ vérifie $0<u_0<\ln4$ ; $f(0)=0$ et $f(\ln4)=\ln4$ ; f croissante : si $0<u_n<\ln4$ alors $0<u_{n+1}<\ln4$.
b. Sur ]0, ln4[, $e^{x/2}<2$ donc $f(x)-x<0$ : $u_{n+1}<u_n$, la suite **décroît**.
c. Décroissante et minorée par 0 : elle converge. La limite ℓ vérifie $f(\ell)=\ell$ ⇒ $\ell\,e^{\ell/2}\left(e^{\ell/2}-2\right)=0$ ⇒ **ℓ = 0**.`,
      },
    ],
  },
  {
    id: "math-national-2023",
    subject: "math",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "Maths · Examen national 2023 (session normale)",
      ar: "الرياضيات · الامتحان الوطني 2023 (الدورة العادية)",
      dar: "Maths · National 2023",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (3 points) : Géométrie dans l'espace.**
A(0,1,4), B(2,1,2), C(2,5,0) et Ω(3,4,4).
1) a) Montrer que $\overrightarrow{AB}\wedge\overrightarrow{AC}=4(2\vec{i}+\vec{j}+2\vec{k})$.
b) En déduire l'aire du triangle ABC et la distance $d(B,(AC))$.
2) D est le milieu de [AC].
a) Vérifier que $\overrightarrow{D\Omega}=\frac14\left(\overrightarrow{AB}\wedge\overrightarrow{AC}\right)$.
b) En déduire que $d(\Omega,(ABC))=3$.
3) (S) : $x^2+y^2+z^2-6x-8y-8z+32=0$.
a) Déterminer le centre et le rayon de (S).
b) Montrer que (ABC) est tangent à (S) en un point à déterminer.
4) (Q₁) et (Q₂) sont deux plans parallèles à (ABC) qui coupent (S) suivant un cercle de rayon $\sqrt5$. Donner une équation cartésienne de chacun.`,
        points: 3,
        solution: String.raw`**Corrigé (barème).**

1) a) $\overrightarrow{AB}(2,0,-2)$, $\overrightarrow{AC}(2,4,-4)$ ; le produit vectoriel vaut $(8,4,8)=4(2\vec{i}+\vec{j}+2\vec{k})$.
b) $S_{ABC}=\frac12\|(8,4,8)\|=\frac12\times12=6$ u.a. ; $d(B,(AC))=\dfrac{\|(8,4,8)\|}{\|(2,4,-4)\|}=\dfrac{12}{6}=2$.
2) a) D(1,3,2) ⇒ $\overrightarrow{D\Omega}(2,1,2)=\frac14(8,4,8)$.
b) $\overrightarrow{D\Omega}$ est colinéaire au vecteur normal de (ABC) et D ∈ (ABC) ⇒ $d(\Omega,(ABC))=D\Omega=\frac14\times12=3$.
3) a) $(x-3)^2+(y-4)^2+(z-4)^2=9$ : centre **Ω(3,4,4)**, rayon **r = 3**.
b) $d(\Omega,(ABC))=3=r$ et D ∈ (ABC) ∩ (S) : le plan est **tangent en D(1,3,2)**.
4) Rayon du cercle $\sqrt5$ ⇒ $d(\Omega,(Q))=2$ : $\dfrac{|6+4+8+d|}{3}=2$ ⇒ $|18+d|=6$ ⇒ d = −12 ou d = −24 : **(Q₁) : 2x+y+2z−12=0** et **(Q₂) : 2x+y+2z−24=0**.`,
      },
      {
        prompt: String.raw`**Exercice 2 (3 points) : Nombres complexes.**
$a=\sqrt2+i\sqrt2$ ; $b=1+\sqrt2+i$ ; $c=\bar b$ ; $d=2i$.
1) Écrire a sous forme trigonométrique.
2) a) Vérifier que $b-d=\bar b$.
b) Montrer que $(\sqrt2+1)(b-a)=b-d$ et en déduire que A, B et D sont alignés.
3) a) Vérifier que $ac=2b$.
b) En déduire que $2\arg(b)\equiv\frac{\pi}{4}\,[2\pi]$.
4) R est la rotation de centre O et d'angle $\frac{\pi}{4}$.
a) Montrer que $z'=\frac12az$.
b) En déduire que R(C)=B et R(A)=D.
c) Montrer que $\dfrac{b-a}{c-a}=\left(\dfrac{\sqrt2-1}{2}\right)a$, puis donner une mesure de $(\overrightarrow{AC},\overrightarrow{AB})$.`,
        points: 3,
        solution: String.raw`**Corrigé (barème).**

1) $|a|=2$ ⇒ $a=2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)=2e^{i\pi/4}$.
2) a) $b-d=1+\sqrt2+i-2i=1+\sqrt2-i=\bar b$.
b) En développant, $(\sqrt2+1)(b-a)=1+\sqrt2-i=\bar b=b-d$ ⇒ $\dfrac{b-a}{b-d}=\dfrac{1}{\sqrt2+1}\in\mathbb{R}$ : **A, B, D alignés**.
3) a) $ac=(\sqrt2+i\sqrt2)(1+\sqrt2-i)=2\sqrt2+2+2i=2b$.
b) En prenant les arguments : $\frac{\pi}{4}-\arg(b)\equiv\arg(b)$ ⇒ $2\arg(b)\equiv\frac{\pi}{4}\,[2\pi]$.
4) a) $z'=e^{i\pi/4}z$ et $e^{i\pi/4}=\frac12a$ ⇒ $z'=\frac12az$.
b) $\frac12ac=b$ ⇒ R(C)=B ; $\frac12a^2=\frac12(4i)=2i=d$ ⇒ R(A)=D.
c) $(\sqrt2+1)(b-a)=\frac12a(c-a)$ ⇒ $\dfrac{b-a}{c-a}=\dfrac{\sqrt2-1}{2}a$ ; $\dfrac{\sqrt2-1}{2}>0$ donc $(\overrightarrow{AC},\overrightarrow{AB})\equiv\arg(a)\equiv\frac{\pi}{4}\,[2\pi]$.`,
      },
      {
        prompt: String.raw`**Exercice 3 (3 points) : Probabilités.**
Urne U₁ : boules 0 ; 0 ; 1 ; 1 ; 1 ; 2. Urne U₂ : boules 1 ; 1 ; 1 ; 2 ; 2. On tire une boule de U₁ (nombre a), on la met dans U₂, puis on tire une boule de U₂ (nombre b).
A : « la boule tirée de U₁ porte le nombre 1 » ; B : « le produit ab est égal à 2 ».
1) a) Calculer $p(A)$. b) Montrer que $p(B)=\frac14$.
2) Calculer $p(A/B)$.
3) X est la variable aléatoire égale au produit ab.
a) Montrer que $p(X=0)=\frac13$.
b) Donner la loi de probabilité de X.
c) M : « ab est pair non nul » et N : « ab = 1 ». Montrer que M et N sont équiprobables.`,
        points: 3,
        solution: String.raw`**Corrigé (barème).**

1) a) Trois boules portent 1 sur six : $p(A)=\frac36=\frac12$.
b) $ab=2$ pour (a,b) = (1,2) ou (2,1) : $p(B)=\frac36\times\frac26+\frac16\times\frac36=\frac{6}{36}+\frac{3}{36}=\frac14$.
2) $A\cap B$ = « a = 1 puis b = 2 » : $p(A\cap B)=\frac36\times\frac26=\frac16$ ⇒ $p(A/B)=\dfrac{1/6}{1/4}=\frac23$.
3) a) $X=0$ quand a = 0, soit $\frac26=\frac13$ des cas.
b) $X\in\{0;1;2;4\}$ : $p(X=0)=\frac13$ ; $p(X=1)=\frac36\times\frac46=\frac13$ ; $p(X=2)=\frac14$ ; $p(X=4)=\frac16\times\frac36=\frac{1}{12}$.
c) $p(M)=p(X=2)+p(X=4)=\frac14+\frac1{12}=\frac13=p(X=1)=p(N)$ : les deux événements sont **équiprobables**.`,
      },
      {
        prompt: String.raw`**Problème (11 points).**
$f(x)=2-\dfrac{2}{x}+(1-\ln x)^2$ sur ]0, +∞[, courbe (C).
1) a) Vérifier que $f(x)=\dfrac{3x-2-2x\ln x+x(\ln x)^2}{x}$.
b) Montrer que $\lim_{x\to0^+}x(\ln x)^2=0$ et $\lim_{x\to+\infty}\dfrac{(\ln x)^2}{x}=0$.
c) En déduire $\lim_{x\to0^+}f(x)$ et interpréter.
d) Calculer $\lim_{x\to+\infty}f(x)$ et déterminer la branche infinie en +∞.
2) Montrer que $f'(x)=\dfrac{2(1-x+x\ln x)}{x^2}$.
3) a) Prouver que f est strictement croissante sur ]0, +∞[ puis dresser son tableau de variations.
b) Donner le tableau de signe de f″.
c) En déduire la concavité de (C) et les abscisses des points d'inflexion.
4) $g:x\mapsto f(x)-x$ s'annule en α (α ≈ 0,3) et en 1 ; (Δ) : y = x.
a) Déterminer le signe de g sur ]0, +∞[.
b) En déduire la position de (Δ) par rapport à (C).
6) a) Vérifier que $x\mapsto2x-x\ln x$ est une primitive de $x\mapsto1-\ln x$.
b) Par intégration par parties, montrer que $\int_\alpha^1(1-\ln x)^2dx=5(1-\alpha)+\alpha(4-\ln\alpha)\ln\alpha$.
c) En déduire l'aire du domaine limité par (C), l'axe des abscisses et les droites x = α et x = 1.
7) $u_0\in\,]\alpha,1[$ et $u_{n+1}=f(u_n)$.
a) Montrer par récurrence que $\alpha<u_n<1$.
b) Montrer que $(u_n)$ est croissante.
c) En déduire qu'elle converge et calculer sa limite.`,
        points: 11,
        solution: String.raw`**Corrigé (barème).**

1) a) En réduisant au même dénominateur : $2-\frac2x+(\ln x-1)^2=\frac{2x-2+x(\ln x)^2-2x\ln x+x}{x}$.
b) En posant $X=\sqrt x$ : $x(\ln x)^2=(2X\ln X)^2\to0$ ; de même $\frac{(\ln x)^2}{x}=\left(\frac{2\ln X}{X}\right)^2\to0$.
c) $f\to\frac{-2}{0^+}=-\infty$ : la droite **x = 0 est asymptote verticale**.
d) $f\to+\infty$ et $\frac{f(x)}{x}\to0$ : **branche parabolique** de direction (Ox).
2) $f'(x)=\frac{2}{x^2}+\frac{2(\ln x-1)}{x}=\frac{2(1-x+x\ln x)}{x^2}$.
3) a) $h(x)=1-x+x\ln x$ a pour dérivée $h'(x)=\ln x$ : h décroît sur ]0, 1], croît sur [1, +∞[ et son minimum est $h(1)=0$. Donc $f'(x)=\frac{2h(x)}{x^2}\ge0$, nul seulement en x = 1 : **f strictement croissante** sur ]0, +∞[.
b) $f''(x)=\frac{2(2x-2-x\ln x)}{x^3}$. Le facteur $k(x)=2x-2-x\ln x$ a pour dérivée $1-\ln x$ : il s'annule en 1 et en β (β ≈ 4,9) en changeant de signe. Donc **f″ > 0 sur ]1, β[, f″ < 0 sur ]0, 1[ et sur ]β, +∞[**.
c) (C) est **convexe** sur [1, β] et **concave** sur ]0, 1] et [β, +∞[ ; les points d'inflexion ont pour abscisses **1 et β**.
4) a) $g\ge0$ sur [α, 1] et $g<0$ sur ]0, α[ ∪ ]1, +∞[.
b) (Δ) est **au-dessous** de (C) sur [α,1] et **au-dessus** ailleurs.
6) a) $(2x-x\ln x)'=2-(\ln x+1)=1-\ln x$.
b) IPP avec $u=(1-\ln x)^2$ et $v'=1$ : $\int_\alpha^1(1-\ln x)^2dx=1-\alpha(1-\ln\alpha)^2+2\int_\alpha^1(1-\ln x)dx=5(1-\alpha)+\alpha(4-\ln\alpha)\ln\alpha$.
c) $A=\int_\alpha^1 f(x)dx\times1\text{ cm}^2=(7-7\alpha+2\ln\alpha)+\alpha(4-\ln\alpha)\ln\alpha$ cm².
7) a) f croissante et $f(]\alpha,1[)\subset\,]\alpha,1[$ : la propriété se transmet.
b) Sur ]α,1[, $f(x)\ge x$ donc $u_{n+1}\ge u_n$ : la suite est **croissante**.
c) Croissante et majorée par 1 : elle converge vers la solution de $f(x)=x$ dans [α,1], c'est-à-dire **1**.`,
      },
    ],
  },
  {
    id: "math-national-2024",
    subject: "math",
    levels: ["2bac"],
    tracks: ["pc", "svt", "sm"],
    title: {
      fr: "Maths · Examen national 2024 (session normale)",
      ar: "الرياضيات · الامتحان الوطني 2024 (الدورة العادية)",
      dar: "Maths · National 2024",
    },
    durationMin: 180,
    totalPoints: 20,
    questions: [
      {
        prompt: String.raw`**Exercice 1 (3 points) : Suite numérique.**
$u_0=4$ et $u_{n+1}=\dfrac{4u_n-2}{1+u_n}$.
1) a) Vérifier que $u_{n+1}=4-\dfrac{6}{1+u_n}$.
b) Montrer par récurrence que $2\le u_n\le4$.
2) a) Montrer que $u_{n+1}-u_n=\dfrac{(u_n-1)(2-u_n)}{1+u_n}$.
b) Montrer que $(u_n)$ est décroissante et en déduire qu'elle converge.
3) $v_n=\dfrac{2-u_n}{1-u_n}$.
a) Montrer que $(v_n)$ est géométrique de raison $\frac23$.
b) Montrer que $u_n=1+\dfrac{1}{1-(2/3)^{n+1}}$.
c) Calculer la limite de $(u_n)$.`,
        points: 3,
        solution: String.raw`**Corrigé (barème).**

1) a) $4-\dfrac{6}{1+u}=\dfrac{4+4u-6}{1+u}=\dfrac{4u-2}{1+u}$.
b) $u_0=4$ vérifie $2\le u_0\le4$. Si $2\le u_n\le4$, alors $3\le1+u_n\le5$ et $1,2\le\dfrac{6}{1+u_n}\le2$, donc $2\le u_{n+1}\le2,8$ : la propriété est héréditaire.
2) a) $u_{n+1}-u_n=\dfrac{4u-2-u-u^2}{1+u}=\dfrac{-(u-1)(u-2)}{1+u}=\dfrac{(u-1)(2-u)}{1+u}$.
b) Sur [2,4], $u-1>0$ et $2-u\le0$ : $u_{n+1}-u_n\le0$, la suite **décroît** ; minorée par 2, elle **converge**.
3) a) $v_{n+1}=\dfrac{2-u_{n+1}}{1-u_{n+1}}=\dfrac23\cdot\dfrac{2-u_n}{1-u_n}=\dfrac23v_n$.
b) $v_0=\dfrac{2-4}{1-4}=\dfrac23$, donc $v_n=v_0\left(\frac23\right)^n=\left(\frac23\right)^{n+1}$. De $v_n=\dfrac{2-u_n}{1-u_n}$ on tire $u_n=\dfrac{2-v_n}{1-v_n}=1+\dfrac{1}{1-v_n}=1+\dfrac{1}{1-(2/3)^{n+1}}$.
c) $\left(\frac23\right)^{n+1}\to0$ ⇒ **lim u_n = 2**.`,
      },
      {
        prompt: String.raw`**Exercice 2 (3 points) : Géométrie dans l'espace.**
A(−1,0,−1), B(1,2,−1) ; (P) passe par A et a pour vecteur normal $\vec{n}(2,-2,1)$ ; (S) est la sphère de centre Ω(2,−1,0) et de rayon 5.
1) Montrer que $2x-2y+z+3=0$ est une équation de (P).
2) Donner une équation cartésienne de (S).
3) a) Vérifier que $d(\Omega,(P))=3$.
b) En déduire que (P) coupe (S) suivant un cercle (Γ) dont on donnera le rayon.
4) a) Donner une représentation paramétrique de la droite (Δ) passant par Ω et perpendiculaire à (P).
b) Montrer que H(0,1,−1) est le centre du cercle (Γ).
c) Montrer que (Δ) est la médiatrice du segment [AB].`,
        points: 3,
        solution: String.raw`**Corrigé (barème).**

1) $2x-2y+z+d=0$ ; A ∈ (P) ⇒ $-2+0-1+d=0$ ⇒ $d=3$.
2) **(S) : (x−2)² + (y+1)² + z² = 25**.
3) a) $d=\dfrac{|4+2+0+3|}{\sqrt{4+4+1}}=\dfrac93=3$.
b) $r=\sqrt{25-9}=4$ : (P) coupe (S) suivant un cercle de **rayon 4**.
4) a) **(Δ) : x = 2 + 2t, y = −1 − 2t, z = t**.
b) En reportant dans (P) : $9+9t=0$ ⇒ $t=-1$ ⇒ **H(0,1,−1)**, qui est bien le centre de (Γ).
c) H est le milieu de [AB] et $\overrightarrow{AB}(2,2,0)$ est perpendiculaire au vecteur directeur (2,−2,1) de (Δ) : (Δ) est la **médiatrice** de [AB].`,
      },
      {
        prompt: String.raw`**Exercice 3 (4 points) : Nombres complexes.**
$a=\sqrt3(1-i)$ et $b=2+\sqrt3+i$.
1) Vérifier que $|a|=\sqrt6$ et que $\arg(a)\equiv-\frac{\pi}{4}\,[2\pi]$.
2) a) Montrer que $\dfrac{b}{a}=\dfrac{3+\sqrt3}{6}+i\dfrac{1+\sqrt3}{2}$, puis vérifier que $\dfrac{b}{a}=\dfrac{3+\sqrt3}{3}e^{i\pi/3}$.
b) En déduire une forme trigonométrique de b et vérifier que $b^{24}$ est réel.
3) R est la rotation de centre O et d'angle $\frac{\pi}{6}$. On pose R(B)=B′, R(A)=A′ et R(A′)=A″.
a) Vérifier que $z'=\frac12(\sqrt3+i)z$ et que $\arg(a')\equiv-\frac{\pi}{12}\,[2\pi]$.
b) Montrer que $a''=\sqrt6e^{i\pi/12}$ et en déduire que O, A″ et B sont alignés.
c) Montrer que $b'=\left(\dfrac{3+\sqrt3}{3}\right)\bar a$.
d) En déduire que le triangle OAB′ est rectangle en O.`,
        points: 4,
        solution: String.raw`**Corrigé (barème).**

1) $|a|=\sqrt3\cdot\sqrt2=\sqrt6$ ; $\arg(a)=0+\left(-\frac{\pi}{4}\right)$.
2) a) En multipliant par le conjugué de a : $\dfrac{b}{a}=\dfrac{(2+\sqrt3+i)(1+i)}{2\sqrt3}=\dfrac{3+\sqrt3}{6}+i\dfrac{1+\sqrt3}{2}$ ; le module vaut $\dfrac{3+\sqrt3}{3}$ et l'argument $\frac{\pi}{3}$, ce qui donne l'écriture demandée.
b) $b=\dfrac{3+\sqrt3}{3}\sqrt6e^{i(\pi/3-\pi/4)}=\dfrac{3+\sqrt3}{3}\sqrt6e^{i\pi/12}$ ; $b^{24}$ a pour argument $24\times\frac{\pi}{12}=2\pi$ : c'est un **réel positif**.
3) a) $z'=e^{i\pi/6}z=\frac12(\sqrt3+i)z$ ; $\arg(a')=-\frac{\pi}{4}+\frac{\pi}{6}=-\frac{\pi}{12}$.
b) $a''=e^{i\pi/6}a'=\sqrt6e^{i\pi/12}$ ; $\arg(b)=\frac{\pi}{12}=\arg(a'')$ ⇒ **O, A″ et B alignés**.
c) $b'=e^{i\pi/6}b=\dfrac{3+\sqrt3}{3}\sqrt6e^{i(\pi/12+\pi/6)}=\dfrac{3+\sqrt3}{3}\sqrt6e^{i\pi/4}=\dfrac{3+\sqrt3}{3}\bar a$.
d) $\arg\left(\dfrac{b'}{a}\right)=\frac{\pi}{4}-\left(-\frac{\pi}{4}\right)=\frac{\pi}{2}$ ⇒ le triangle OAB′ est **rectangle en O**.`,
      },
      {
        prompt: String.raw`**Exercice 4 (2 points) : Probabilités.**
Une urne contient sept boules indiscernables : quatre portent le numéro 1, deux le numéro 2 et une le numéro 3. On tire simultanément deux boules.
1) Montrer que $p(A)=\frac13$, où A est « les deux boules portent le même numéro ».
2) Montrer que $p(B)=\frac{5}{21}$, où B est « la somme des numéros est 4 ».
3) Calculer $p(A\cap B)$.
4) A et B sont-ils indépendants ? Justifier.`,
        points: 2,
        solution: String.raw`**Corrigé (barème).**

1) $\binom72=21$ tirages ; $p(A)=\dfrac{\binom42+\binom22}{21}=\dfrac{6+1}{21}=\dfrac13$.
2) Somme 4 : (1,3) donne 4 tirages et (2,2) en donne 1 ⇒ $p(B)=\dfrac{5}{21}$.
3) $A\cap B$ = « les deux boules portent 2 » ⇒ $p(A\cap B)=\dfrac{1}{21}$.
4) $p(A)p(B)=\dfrac13\times\dfrac{5}{21}=\dfrac{5}{63}$ et $p(A\cap B)=\dfrac{3}{63}$ : **A et B ne sont pas indépendants**.`,
      },
      {
        prompt: String.raw`**Problème (8 points).**
**Partie I.** $u(x)=e^x$ et $v(x)=x$.
1) Tracer les courbes de u et v dans un même repère.
2) Justifier graphiquement que $e^x-x>0$ pour tout x.
3) Calculer l'aire du domaine limité par les courbes de u et v et les droites x = 0 et x = 1.

**Partie II.** $f(x)=x+1-\ln(e^x-x)$.
1) a) Vérifier que f est définie sur ℝ.
b) Montrer que $f(x)=1-\ln(1-xe^{-x})$.
c) En déduire $\lim_{x\to+\infty}f(x)=1$ et interpréter.
2) a) Calculer $\lim_{x\to-\infty}f(x)$.
b) Vérifier que, pour $x<0$, $f(x)=x+1-\ln(-x)-\ln\left(1-\frac{1}{xe^{-x}}\right)$.
c) Calculer $\lim_{x\to-\infty}\dfrac{f(x)}{x}$ et en déduire la branche parabolique de direction y = x.
3) a) Montrer que $f'(x)=\dfrac{1-x}{e^x-x}$.
b) Étudier le signe de f′ et dresser le tableau de variations de f.
c) Montrer que $f(x)=0$ admet une solution unique dans ]−1, 0[.
4) a) Justifier graphiquement que $f(x)=x$ admet deux solutions α et β.
b) Montrer que $e^\alpha-e^\beta=\alpha-\beta$.
5) g est la restriction de f à $I=\,]-\infty,1]$.
a) Montrer que g admet une réciproque $g^{-1}$ définie sur un intervalle J à déterminer.
b) Vérifier que $g^{-1}$ est dérivable en 1 et calculer $(g^{-1})'(1)$.`,
        points: 8,
        solution: String.raw`**Corrigé (barème).**

**Partie I.** 2) La courbe de $e^x$ est toujours au-dessus de la droite $y=x$ : $e^x-x>0$. 3) $A=\int_0^1(e^x-x)dx=e-1-\frac12=e-1,5\approx1,22$ u.a.
**Partie II.**
1) a) $e^x-x>0$ pour tout x : f est définie sur ℝ.
b) $e^x-x=e^x(1-xe^{-x})$ ⇒ $f=x+1-x-\ln(1-xe^{-x})=1-\ln(1-xe^{-x})$.
c) $xe^{-x}\to0$ ⇒ $f\to1$ : la droite **y = 1 est asymptote** en +∞.
2) a) $e^x\to0$ et $e^x-x\sim-x$ ⇒ $\ln(-x)\to+\infty$ : **f → −∞**.
b) Pour x < 0 : $e^x-x=-x\left(1-\frac{e^x}{x}\right)=-x\left(1-\frac{1}{xe^{-x}}\right)$ avec $-x>0$, donc $f(x)=x+1-\ln(-x)-\ln\left(1-\frac{1}{xe^{-x}}\right)$.
c) $\dfrac{f(x)}{x}\to1$ : **branche parabolique** de direction y = x en −∞.
3) a) $f'(x)=1-\dfrac{e^x-1}{e^x-x}=\dfrac{e^x-x-e^x+1}{e^x-x}=\dfrac{1-x}{e^x-x}$.
b) $f'>0$ sur ]−∞,1[, $f'<0$ sur ]1,+∞[ : f est **croissante puis décroissante**, maximum $f(1)=2-\ln(e-1)\approx1,46$.
c) $f(-1)=-\ln(e^{-1}+1)<0$ et $f(0)=1>0$ : f continue strictement croissante sur ]−1,0[ ⇒ **une seule solution**.
4) a) La courbe de f coupe la droite y = x en deux points : deux solutions α et β.
b) $f(\alpha)=\alpha$ ⇒ $\ln(e^\alpha-\alpha)=1$ ⇒ $e^\alpha=\alpha+e$ ; de même $e^\beta=\beta+e$ ⇒ $e^\alpha-e^\beta=\alpha-\beta$.
5) a) g est continue strictement croissante sur I, donc bijective de I vers $J=\,]-\infty,2-\ln(e-1)]$.
b) $g(0)=1$ donc $g^{-1}(1)=0$ ; $g'(0)=\dfrac{1}{1}=1$ ⇒ **$(g^{-1})'(1)=1$**.`,
      },
    ],
  },
];

/** النسخ العربية الكاملة للامتحانات الوطنية للرياضيات 2022–2024 (خيار عربي). */
export const MATH_NATIONAL_AR: Record<string, ExamArabic> = {
  "math-national-2022": {
    titleAr: "الرياضيات · الامتحان الوطني 2022 (الدورة العادية)",
    instructionsAr:
      "المدة: 3 ساعات — النقطة: 20 — يُسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة. أجب عن جميع التمارين.",
    questions: [
      {
        questionAr: String.raw`**التمرين 1 (3 نقط): الهندسة الفضائية.**
معلم متعامد ممنظم مباشر. A(0,1,1)، B(1,2,0)، C(−1,1,2).
1) أ) بيّن أن $\overrightarrow{AB}\wedge\overrightarrow{AC}=\vec{i}+\vec{k}$.
ب) استنتج أن $x+z-1=0$ معادلة ديكارتية للمستوى (ABC).
2) لتكن (S) الفلّكة التي مركزها Ω(1,1,2) وشعاعها $R=\sqrt{2}$. حدّد معادلة لـ (S).
3) بيّن أن المستوى (ABC) مماس للفلّكة (S) في النقطة A.
4) ليكن (Δ) المستقيم المار من C والعمودي على (ABC).
أ) أعط تمثيلاً بارامترياً لـ (Δ).
ب) بيّن أن (Δ) مماس لـ (S) في نقطة D حدّد إحداثياتها.
ج) احسب $\overrightarrow{AC}\cdot(\vec{i}+\vec{k})$، ثم استنتج $d(A,(\Delta))$.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط: 0,75 + 1 + 0,75 + 0,5).**

1) أ) $\overrightarrow{AB}(1,1,-1)$ و $\overrightarrow{AC}(-1,0,1)$: $\overrightarrow{AB}\wedge\overrightarrow{AC}=(1,0,1)=\vec{i}+\vec{k}$.
ب) $\vec{i}+\vec{k}$ منظم على (ABC): $x+z+d=0$؛ A ∈ (ABC) يعطي $0+1+d=0$ إذن $d=-1$: **(ABC): x + z − 1 = 0**.
2) **(S): (x−1)² + (y−1)² + (z−2)² = 2**.
3) $d(\Omega,(ABC))=\dfrac{|1+2-1|}{\sqrt2}=\sqrt2=R$ و A ∈ (ABC) ∩ (S): المستوى **مماس في A**.
4) أ) متجهة موجهة $\vec{i}+\vec{k}$: **x = −1 + t، y = 1، z = 2 + t** (t ∈ ℝ).
ب) بالتعويض في (S): $(t-2)^2+t^2-2=0$ ⇒ $2(t-1)^2=0$ ⇒ $t=1$: نقطة التماس **D(0,1,3)**، إذن (Δ) مماس لـ (S) في D.
ج) $\overrightarrow{AC}\cdot(\vec{i}+\vec{k})=(-1)(1)+0+1(1)=0$ ⇒ $\overrightarrow{AC}\perp(\Delta)$ و $C\in(\Delta)$: **d(A,(Δ)) = AC = √2**.`,
      },
      {
        questionAr: String.raw`**التمرين 2 (3 نقط): الأعداد العقدية.**
المستوى العقدي منسوب إلى معلم متعامد ممنظم. $a=-1-i\sqrt3$، $b=-1+i\sqrt3$، و t الإزاحة ذات المتجهة $\overrightarrow{OA}$.
1. برهن أن أفصول النقطة D، صورة B بالإزاحة t، هو $d=-2$.
2. R دوران مركزه D وزاويته $\frac{2\pi}{3}$. بيّن أن أفصول النقطة C، صورة B بالدوران R، هو $c=-4$.
3. أ. اكتب $\dfrac{b-c}{a-c}$ على الشكل المثلثي.
ب. استنتج أن $\left(\dfrac{b-c}{a-c}\right)^2=\dfrac{c-d}{b-d}$.
4. (Γ) الدائرة التي مركزها D وشعاعها 2، و(Γ′) الدائرة التي مركزها O وشعاعها 4، وM ذات الأفصول z تنتمي إلى الدائرتين.
أ. تحقق أن $|z+2|=2$.
ب. برهن أن $z+\bar z=-8$.
ج. استنتج أن الدائرتين تتقاطعان في نقطة وحيدة.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط: 0,5 + 0,5 + 1 + 1).**

1. $t(B)=D \iff d-b=a \iff d=a+b=-2$: **d = −2**.
2. $c-d=e^{i2\pi/3}(b-d)$؛ $b-d=1+i\sqrt3=2e^{i\pi/3}$ ⇒ $c-d=2e^{i\pi}=-2$ ⇒ **c = −4**.
3. أ. $b-c=3+i\sqrt3$ و $a-c=3-i\sqrt3$ مترافقان ⇒ $\left|\dfrac{b-c}{a-c}\right|=1$ و $\arg=2\times\frac{\pi}{6}$: $\dfrac{b-c}{a-c}=e^{i\pi/3}$.
ب. $\left(e^{i\pi/3}\right)^2=e^{2i\pi/3}$؛ $\dfrac{c-d}{b-d}=\dfrac{-2}{2e^{i\pi/3}}=-e^{-i\pi/3}=e^{i2\pi/3}$: المتساوية محققة.
4. أ. M ∈ (Γ): $|z-(-2)|=2$ ⇒ **|z+2| = 2**.
ب. $|z+2|^2=4$ ⇒ $zz̄+2(z+z̄)+4=4$؛ بما أن $|z|=4$ فإن $zz̄=16$ ⇒ $z+z̄=-8$.
ج. $z+z̄=-8$ مع $|z|=4$ تفرض $z=-4$: الدائرتان **متماستان في z = −4**.`,
      },
      {
        questionAr: String.raw`**التمرين 3 (3 نقط): الاحتمالات.**
صندوق يحتوي على عشر كرات متماثلة: ثلاث بيضاء، ثلاث خضراء وأربع حمراء. نسحب عشوائياً **في آن واحد** ثلاث كرات.
1. بيّن أن $p(A)=\dfrac16$، حيث A حدث «عدم الحصول على أي كرة حمراء».
2. احسب $p(B)$، حيث B حدث «الحصول على ثلاث كرات بيضاء أو ثلاث كرات خضراء».
3. بيّن أن $p(C)=\dfrac12$، حيث C حدث «الحصول على كرة حمراء واحدة بالضبط».
4. احسب $p(D)$، حيث D حدث «الحصول على كرتين حمراوين على الأقل».`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط: 0,75 لكل سؤال).** عدد الإمكانيات: $\binom{10}{3}=120$.

1. بدون كرة حمراء ⇒ 3 كرات من بين 6 كرات غير حمراء: $p(A)=\dfrac{\binom63}{120}=\dfrac{20}{120}=\dfrac16$.
2. $p(B)=\dfrac{\binom33+\binom33}{120}=\dfrac{2}{120}=\dfrac{1}{60}$.
3. كرة حمراء وكرتان غير حمراوين: $p(C)=\dfrac{4\times\binom62}{120}=\dfrac{4\times15}{120}=\dfrac12$.
4. $p(D)=\dfrac{\binom42\times6+\binom43}{120}=\dfrac{36+4}{120}=\dfrac13$.`,
      },
      {
        questionAr: String.raw`**التمرين 4 (2 نقط): الحساب التكاملي.**
$h(x)=(x+1)e^x$ على ℝ.
1. أ. تحقق أن $x\mapsto xe^x$ دالة أصلية لـ h على ℝ، ثم احسب $I=\int_{-1}^{0} h(x)\,dx$.
ب. باستعمال المكاملة بالأجزاء، احسب $J=\int_{-1}^{0}(x+1)^2e^x\,dx$.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط: 1 + 1).**

1. أ. $(xe^x)'=e^x+xe^x=(x+1)e^x$: دالة أصلية لـ h. $I=[xe^x]_{-1}^{0}=0-(-1)e^{-1}=\dfrac1e$.
ب. $u=(x+1)^2$، $v'=e^x$: $J=\left[(x+1)^2e^x\right]_{-1}^{0}-2\int_{-1}^{0}(x+1)e^x dx = 1-2I = 1-\dfrac{2}{e}$ (≈ 0,264).`,
      },
      {
        questionAr: String.raw`**مسألة (9 نقط).**
$f(x)=x\left(e^{x/2}-1\right)^2$ على ℝ، ومنحناها (C) في معلم متعامد ممنظم (الوحدة 1 cm).
1. احسب $\lim_{x\to+\infty}f(x)$ و $\lim_{x\to-\infty}f(x)$.
2. احسب $\lim_{x\to+\infty}\dfrac{f(x)}{x}$ وفسّر النتيجة.
3. أ. بيّن أن المستقيم (Δ): y = x مقارب لـ (C) عند −∞.
ب. ادرس إشارة $f(x)-x$ واستنتج الوضع النسبي لـ (C) و(Δ).
4. أ. بيّن أن $f'(x)=\left(e^{x/2}-1\right)^2+xe^{x/2}\left(e^{x/2}-1\right)$.
ب. تحقق أن $x\left(e^{x/2}-1\right)\ge0$ ثم استنتج إشارة f′.
ج. أنشئ جدول تغيرات f.
5. أ. بيّن أن $f''(x)=\frac12e^{x/2}g(x)$ حيث $g(x)=(2x+4)e^{x/2}-x-4$.
ب. انطلاقاً من منحنى g، حدّد إشارة g (تنعدم g في α ≈ −4,5 وفي 0).
ج. ادرس تقعر (C) وأعط أفاصيل نقط الانعطاف.
7. أ. بيّن أن f تقبل دالة عكسية $f^{-1}$ معرفة على ℝ.
ب. احسب $(f^{-1})'(\ln4)$.
8. $u_0=1$ و $u_{n+1}=f(u_n)$.
أ. بيّن بالترجع أن $0<u_n<\ln4$.
ب. بيّن أن $(u_n)$ تناقصية.
ج. استنتج أنها متقاربة واحسب نهايتها.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1. عند +∞: $f\to+\infty$. عند −∞: $(e^{x/2}-1)^2\to1$ و $x\to-\infty$ ⇒ **f → −∞**.
2. $\dfrac{f(x)}{x}=\left(e^{x/2}-1\right)^2\to+\infty$: **فرع شلجمي** في اتجاه (Oy).
3. أ. $f(x)-x=x\left[\left(e^{x/2}-1\right)^2-1\right]=x\,e^{x/2}\left(e^{x/2}-2\right)\to0$ عند −∞: **(Δ) مقارب عند −∞**.
ب. $f(x)-x=x\,e^{x/2}\left(e^{x/2}-2\right)$ ينعدم في $x=0$ وفي $x=2\ln2$. بما أن $e^{x/2}>0$: **سالب على ]0, 2ln2[**، **موجب على ]−∞, 0[ وعلى ]2ln2, +∞[**. (C) تحت (Δ) على ]0, 2ln2[ وفوقها على ]−∞, 0[ و]2ln2, +∞[؛ (C) و(Δ) يتقاطعان في O(0,0) و A(2ln2, 2ln2).
4. أ. باشتقاق جداء: $f'(x)=\left(e^{x/2}-1\right)^2+x\cdot2\left(e^{x/2}-1\right)\cdot\frac12e^{x/2}$.
ب. $e^{x/2}-1$ له إشارة x، إذن $x\left(e^{x/2}-1\right)\ge0$. حدّا f′ موجبان (الأول مربع): **f′(x) ≥ 0**، مع f′(x) = 0 فقط في x = 0؛ f **تزايدية قطعاً** على ℝ.
5. أ. بوضع $t=e^{x/2}$: $f'(x)=(t-1)^2+xt(t-1)$، إذن $f''(x)=2t(t-1)+\frac x2t(2t-1)=\frac12e^{x/2}\left[(2x+4)e^{x/2}-x-4\right]$.
ب. منحنى g يعطي: **g ≥ 0 على ]−∞, α]**، **g ≤ 0 على [α, 0]** و **g ≥ 0 على [0, +∞[**.
ج. $f''$ له إشارة g: (C) **محدب على ]−∞, α] وعلى [0, +∞[**، **مقعّر على [α, 0]**. يوجد **نقطتا انعطاف** أفصولاهما **α ≈ −4,5 و 0**.
7. أ. f متصلة وتزايدية قطعاً من ℝ نحو ℝ: إنها تقابل، **$f^{-1}$ معرفة على ℝ**.
ب. $f(\ln4)=\ln4(2-1)^2=\ln4$ إذن $(f^{-1})'(\ln4)=\dfrac{1}{f'(\ln4)}=\dfrac{1}{1+2\ln4}$.
8. أ. $u_0=1$ يحقق $0<u_0<\ln4$؛ $f(0)=0$ و $f(\ln4)=\ln4$؛ f تزايدية: إذا كان $0<u_n<\ln4$ فإن $0<u_{n+1}<\ln4$.
ب. على ]0, ln4[، $e^{x/2}<2$ إذن $f(x)-x<0$: $u_{n+1}<u_n$، المتتالية **تناقصية**.
ج. تناقصية ومصغورة بـ 0: إنها متقاربة. النهاية ℓ تحقق $f(\ell)=\ell$ ⇒ $\ell\,e^{\ell/2}\left(e^{\ell/2}-2\right)=0$ ⇒ **ℓ = 0**.`,
      },
    ],
  },
  "math-national-2023": {
    titleAr: "الرياضيات · الامتحان الوطني 2023 (الدورة العادية)",
    instructionsAr:
      "المدة: 3 ساعات — النقطة: 20 — يُسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة. أجب عن جميع التمارين.",
    questions: [
      {
        questionAr: String.raw`**التمرين 1 (3 نقط): الهندسة الفضائية.**
A(0,1,4)، B(2,1,2)، C(2,5,0) و Ω(3,4,4).
1) أ) بيّن أن $\overrightarrow{AB}\wedge\overrightarrow{AC}=4(2\vec{i}+\vec{j}+2\vec{k})$.
ب) استنتج مساحة المثلث ABC والمسافة $d(B,(AC))$.
2) D منتصف [AC].
أ) تحقق أن $\overrightarrow{D\Omega}=\frac14\left(\overrightarrow{AB}\wedge\overrightarrow{AC}\right)$.
ب) استنتج أن $d(\Omega,(ABC))=3$.
3) (S): $x^2+y^2+z^2-6x-8y-8z+32=0$.
أ) حدّد مركز الفلّكة (S) وشعاعها.
ب) بيّن أن (ABC) مماس لـ (S) في نقطة يجب تحديدها.
4) (Q₁) و(Q₂) مستويان موازيان لـ (ABC) يقطعان (S) وفق دائرة شعاعها $\sqrt5$. أعط معادلة ديكارتية لكل منهما.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1) أ) $\overrightarrow{AB}(2,0,-2)$، $\overrightarrow{AC}(2,4,-4)$؛ الجداء الشعاعي يساوي $(8,4,8)=4(2\vec{i}+\vec{j}+2\vec{k})$.
ب) $S_{ABC}=\frac12\|(8,4,8)\|=\frac12\times12=6$ و.م.م؛ $d(B,(AC))=\dfrac{\|(8,4,8)\|}{\|(2,4,-4)\|}=\dfrac{12}{6}=2$.
2) أ) D(1,3,2) ⇒ $\overrightarrow{D\Omega}(2,1,2)=\frac14(8,4,8)$.
ب) $\overrightarrow{D\Omega}$ مستقيمية مع المتجهة المنظمة لـ (ABC) و D ∈ (ABC) ⇒ $d(\Omega,(ABC))=D\Omega=\frac14\times12=3$.
3) أ) $(x-3)^2+(y-4)^2+(z-4)^2=9$: المركز **Ω(3,4,4)**، الشعاع **r = 3**.
ب) $d(\Omega,(ABC))=3=r$ و D ∈ (ABC) ∩ (S): المستوى **مماس في D(1,3,2)**.
4) شعاع الدائرة $\sqrt5$ ⇒ $d(\Omega,(Q))=2$: $\dfrac{|6+4+8+d|}{3}=2$ ⇒ $|18+d|=6$ ⇒ d = −12 أو d = −24: **(Q₁): 2x+y+2z−12=0** و **(Q₂): 2x+y+2z−24=0**.`,
      },
      {
        questionAr: String.raw`**التمرين 2 (3 نقط): الأعداد العقدية.**
$a=\sqrt2+i\sqrt2$؛ $b=1+\sqrt2+i$؛ $c=\bar b$؛ $d=2i$.
1) اكتب a على الشكل المثلثي.
2) أ) تحقق أن $b-d=\bar b$.
ب) بيّن أن $(\sqrt2+1)(b-a)=b-d$ واستنتج أن A وB وD مستقيمية.
3) أ) تحقق أن $ac=2b$.
ب) استنتج أن $2\arg(b)\equiv\frac{\pi}{4}\,[2\pi]$.
4) R دوران مركزه O وزاويته $\frac{\pi}{4}$.
أ) بيّن أن $z'=\frac12az$.
ب) استنتج أن R(C)=B و R(A)=D.
ج) بيّن أن $\dfrac{b-a}{c-a}=\left(\dfrac{\sqrt2-1}{2}\right)a$، ثم أعط قياساً لـ $(\overrightarrow{AC},\overrightarrow{AB})$.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1) $|a|=2$ ⇒ $a=2\left(\cos\frac{\pi}{4}+i\sin\frac{\pi}{4}\right)=2e^{i\pi/4}$.
2) أ) $b-d=1+\sqrt2+i-2i=1+\sqrt2-i=\bar b$.
ب) بالنشر، $(\sqrt2+1)(b-a)=1+\sqrt2-i=\bar b=b-d$ ⇒ $\dfrac{b-a}{b-d}=\dfrac{1}{\sqrt2+1}\in\mathbb{R}$: **A وB وD مستقيمية**.
3) أ) $ac=(\sqrt2+i\sqrt2)(1+\sqrt2-i)=2\sqrt2+2+2i=2b$.
ب) بأخذ العمد: $\frac{\pi}{4}-\arg(b)\equiv\arg(b)$ ⇒ $2\arg(b)\equiv\frac{\pi}{4}\,[2\pi]$.
4) أ) $z'=e^{i\pi/4}z$ و $e^{i\pi/4}=\frac12a$ ⇒ $z'=\frac12az$.
ب) $\frac12ac=b$ ⇒ R(C)=B؛ $\frac12a^2=\frac12(4i)=2i=d$ ⇒ R(A)=D.
ج) $(\sqrt2+1)(b-a)=\frac12a(c-a)$ ⇒ $\dfrac{b-a}{c-a}=\dfrac{\sqrt2-1}{2}a$؛ $\dfrac{\sqrt2-1}{2}>0$ إذن $(\overrightarrow{AC},\overrightarrow{AB})\equiv\arg(a)\equiv\frac{\pi}{4}\,[2\pi]$.`,
      },
      {
        questionAr: String.raw`**التمرين 3 (3 نقط): الاحتمالات.**
الصندوق U₁: كرات 0؛ 0؛ 1؛ 1؛ 1؛ 2. الصندوق U₂: كرات 1؛ 1؛ 1؛ 2؛ 2. نسحب كرة من U₁ (العدد a)، نضعها في U₂، ثم نسحب كرة من U₂ (العدد b).
A: «الكرة المسحوبة من U₁ تحمل العدد 1»؛ B: «الجداء ab يساوي 2».
1) أ) احسب $p(A)$. ب) بيّن أن $p(B)=\frac14$.
2) احسب $p(A/B)$.
3) X المتغيرة العشوائية التي تساوي الجداء ab.
أ) بيّن أن $p(X=0)=\frac13$.
ب) أعط قانون احتمال X.
ج) M: «ab زوجي غير منعدم» و N: «ab = 1». بيّن أن M وN متساويا الاحتمال.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1) أ) ثلاث كرات تحمل 1 من أصل ست: $p(A)=\frac36=\frac12$.
ب) $ab=2$ من أجل (a,b) = (1,2) أو (2,1): $p(B)=\frac36\times\frac26+\frac16\times\frac36=\frac{6}{36}+\frac{3}{36}=\frac14$.
2) $A\cap B$ = «a = 1 ثم b = 2»: $p(A\cap B)=\frac36\times\frac26=\frac16$ ⇒ $p(A/B)=\dfrac{1/6}{1/4}=\frac23$.
3) أ) $X=0$ عندما a = 0، أي في $\frac26=\frac13$ من الحالات.
ب) $X\in\{0;1;2;4\}$: $p(X=0)=\frac13$؛ $p(X=1)=\frac36\times\frac46=\frac13$؛ $p(X=2)=\frac14$؛ $p(X=4)=\frac16\times\frac36=\frac{1}{12}$.
ج) $p(M)=p(X=2)+p(X=4)=\frac14+\frac1{12}=\frac13=p(X=1)=p(N)$: الحدثان **متساويا الاحتمال**.`,
      },
      {
        questionAr: String.raw`**مسألة (11 نقطة).**
$f(x)=2-\dfrac{2}{x}+(1-\ln x)^2$ على ]0, +∞[، ومنحناها (C).
1) أ) تحقق أن $f(x)=\dfrac{3x-2-2x\ln x+x(\ln x)^2}{x}$.
ب) بيّن أن $\lim_{x\to0^+}x(\ln x)^2=0$ و $\lim_{x\to+\infty}\dfrac{(\ln x)^2}{x}=0$.
ج) استنتج $\lim_{x\to0^+}f(x)$ وفسّر النتيجة.
د) احسب $\lim_{x\to+\infty}f(x)$ وحدّد الفرع اللانهائي عند +∞.
2) بيّن أن $f'(x)=\dfrac{2(1-x+x\ln x)}{x^2}$.
3) أ) برهن أن f تزايدية قطعاً على ]0, +∞[ ثم أنشئ جدول تغيراتها.
ب) أعط جدول إشارة f″.
ج) استنتج تقعر (C) وأفاصيل نقط الانعطاف.
4) $g:x\mapsto f(x)-x$ ينعدم في α (α ≈ 0,3) وفي 1؛ (Δ): y = x.
أ) حدّد إشارة g على ]0, +∞[.
ب) استنتج وضع (Δ) بالنسبة إلى (C).
6) أ) تحقق أن $x\mapsto2x-x\ln x$ دالة أصلية لـ $x\mapsto1-\ln x$.
ب) بالمكاملة بالأجزاء، بيّن أن $\int_\alpha^1(1-\ln x)^2dx=5(1-\alpha)+\alpha(4-\ln\alpha)\ln\alpha$.
ج) استنتج مساحة الحيز المحصور بين (C) ومحور الأفاصيل والمستقيمين x = α و x = 1.
7) $u_0\in\,]\alpha,1[$ و $u_{n+1}=f(u_n)$.
أ) بيّن بالترجع أن $\alpha<u_n<1$.
ب) بيّن أن $(u_n)$ تزايدية.
ج) استنتج أنها متقاربة واحسب نهايتها.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1) أ) بتوحيد المقام: $2-\frac2x+(\ln x-1)^2=\frac{2x-2+x(\ln x)^2-2x\ln x+x}{x}$.
ب) بوضع $X=\sqrt x$: $x(\ln x)^2=(2X\ln X)^2\to0$؛ وبالمثل $\frac{(\ln x)^2}{x}=\left(\frac{2\ln X}{X}\right)^2\to0$.
ج) $f\to\frac{-2}{0^+}=-\infty$: المستقيم **x = 0 مقارب عمودي**.
د) $f\to+\infty$ و $\frac{f(x)}{x}\to0$: **فرع شلجمي** في اتجاه (Ox).
2) $f'(x)=\frac{2}{x^2}+\frac{2(\ln x-1)}{x}=\frac{2(1-x+x\ln x)}{x^2}$.
3) أ) $h(x)=1-x+x\ln x$ مشتقتها $h'(x)=\ln x$: h تناقصية على ]0, 1]، تزايدية على [1, +∞[ وأصغر قيمة لها $h(1)=0$. إذن $f'(x)=\frac{2h(x)}{x^2}\ge0$، تنعدم فقط في x = 1: **f تزايدية قطعاً** على ]0, +∞[.
ب) $f''(x)=\frac{2(2x-2-x\ln x)}{x^3}$. العامل $k(x)=2x-2-x\ln x$ مشتقته $1-\ln x$: ينعدم في 1 وفي β (β ≈ 4,9) مع تغير الإشارة. إذن **f″ > 0 على ]1, β[، f″ < 0 على ]0, 1[ وعلى ]β, +∞[**.
ج) (C) **محدب** على [1, β] و**مقعّر** على ]0, 1] و[β, +∞[؛ أفاصيل نقط الانعطاف هي **1 و β**.
4) أ) $g\ge0$ على [α, 1] و $g<0$ على ]0, α[ ∪ ]1, +∞[.
ب) (Δ) **تحت** (C) على [α,1] و**فوقها** في باقي المجال.
6) أ) $(2x-x\ln x)'=2-(\ln x+1)=1-\ln x$.
ب) المكاملة بالأجزاء مع $u=(1-\ln x)^2$ و $v'=1$: $\int_\alpha^1(1-\ln x)^2dx=1-\alpha(1-\ln\alpha)^2+2\int_\alpha^1(1-\ln x)dx=5(1-\alpha)+\alpha(4-\ln\alpha)\ln\alpha$.
ج) $A=\int_\alpha^1 f(x)dx\times1\text{ cm}^2=(7-7\alpha+2\ln\alpha)+\alpha(4-\ln\alpha)\ln\alpha$ cm².
7) أ) f تزايدية و $f(]\alpha,1[)\subset\,]\alpha,1[$: الخاصية تنتقل بالترجع.
ب) على ]α,1[، $f(x)\ge x$ إذن $u_{n+1}\ge u_n$: المتتالية **تزايدية**.
ج) تزايدية ومكبورة بـ 1: تتقارب نحو حل $f(x)=x$ في [α,1]، أي **1**.`,
      },
    ],
  },
  "math-national-2024": {
    titleAr: "الرياضيات · الامتحان الوطني 2024 (الدورة العادية)",
    instructionsAr:
      "المدة: 3 ساعات — النقطة: 20 — يُسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة. أجب عن جميع التمارين.",
    questions: [
      {
        questionAr: String.raw`**التمرين 1 (3 نقط): المتتاليات العددية.**
$u_0=4$ و $u_{n+1}=\dfrac{4u_n-2}{1+u_n}$.
1) أ) تحقق أن $u_{n+1}=4-\dfrac{6}{1+u_n}$.
ب) بيّن بالترجع أن $2\le u_n\le4$.
2) أ) بيّن أن $u_{n+1}-u_n=\dfrac{(u_n-1)(2-u_n)}{1+u_n}$.
ب) بيّن أن $(u_n)$ تناقصية واستنتج أنها متقاربة.
3) $v_n=\dfrac{2-u_n}{1-u_n}$.
أ) بيّن أن $(v_n)$ هندسية أساسها $\frac23$.
ب) بيّن أن $u_n=1+\dfrac{1}{1-(2/3)^{n+1}}$.
ج) احسب نهاية $(u_n)$.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1) أ) $4-\dfrac{6}{1+u}=\dfrac{4+4u-6}{1+u}=\dfrac{4u-2}{1+u}$.
ب) $u_0=4$ يحقق $2\le u_0\le4$. إذا كان $2\le u_n\le4$ فإن $3\le1+u_n\le5$ و $1,2\le\dfrac{6}{1+u_n}\le2$، إذن $2\le u_{n+1}\le2,8$: الخاصية وراثية.
2) أ) $u_{n+1}-u_n=\dfrac{4u-2-u-u^2}{1+u}=\dfrac{-(u-1)(u-2)}{1+u}=\dfrac{(u-1)(2-u)}{1+u}$.
ب) على [2,4]، $u-1>0$ و $2-u\le0$: $u_{n+1}-u_n\le0$، المتتالية **تناقصية**؛ ومصغورة بـ 2، إذن **متقاربة**.
3) أ) $v_{n+1}=\dfrac{2-u_{n+1}}{1-u_{n+1}}=\dfrac23\cdot\dfrac{2-u_n}{1-u_n}=\dfrac23v_n$.
ب) $v_0=\dfrac{2-4}{1-4}=\dfrac23$، إذن $v_n=v_0\left(\frac23\right)^n=\left(\frac23\right)^{n+1}$. من $v_n=\dfrac{2-u_n}{1-u_n}$ نستنتج $u_n=\dfrac{2-v_n}{1-v_n}=1+\dfrac{1}{1-v_n}=1+\dfrac{1}{1-(2/3)^{n+1}}$.
ج) $\left(\frac23\right)^{n+1}\to0$ ⇒ **lim u_n = 2**.`,
      },
      {
        questionAr: String.raw`**التمرين 2 (3 نقط): الهندسة الفضائية.**
A(−1,0,−1)، B(1,2,−1)؛ (P) يمر من A وله متجهة منظمة $\vec{n}(2,-2,1)$؛ (S) الفلّكة التي مركزها Ω(2,−1,0) وشعاعها 5.
1) بيّن أن $2x-2y+z+3=0$ معادلة لـ (P).
2) أعط معادلة ديكارتية لـ (S).
3) أ) تحقق أن $d(\Omega,(P))=3$.
ب) استنتج أن (P) يقطع (S) وفق دائرة (Γ) أعط شعاعها.
4) أ) أعط تمثيلاً بارامترياً للمستقيم (Δ) المار من Ω والعمودي على (P).
ب) بيّن أن H(0,1,−1) مركز الدائرة (Γ).
ج) بيّن أن (Δ) واسط القطعة [AB].`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1) $2x-2y+z+d=0$؛ A ∈ (P) ⇒ $-2+0-1+d=0$ ⇒ $d=3$.
2) **(S): (x−2)² + (y+1)² + z² = 25**.
3) أ) $d=\dfrac{|4+2+0+3|}{\sqrt{4+4+1}}=\dfrac93=3$.
ب) $r=\sqrt{25-9}=4$: (P) يقطع (S) وفق دائرة **شعاعها 4**.
4) أ) **(Δ): x = 2 + 2t، y = −1 − 2t، z = t**.
ب) بالتعويض في (P): $9+9t=0$ ⇒ $t=-1$ ⇒ **H(0,1,−1)**، وهو بالفعل مركز (Γ).
ج) H منتصف [AB] و $\overrightarrow{AB}(2,2,0)$ عمودية على المتجهة الموجهة (2,−2,1) لـ (Δ): إذن (Δ) **واسط** [AB].`,
      },
      {
        questionAr: String.raw`**التمرين 3 (4 نقط): الأعداد العقدية.**
$a=\sqrt3(1-i)$ و $b=2+\sqrt3+i$.
1) تحقق أن $|a|=\sqrt6$ وأن $\arg(a)\equiv-\frac{\pi}{4}\,[2\pi]$.
2) أ) بيّن أن $\dfrac{b}{a}=\dfrac{3+\sqrt3}{6}+i\dfrac{1+\sqrt3}{2}$، ثم تحقق أن $\dfrac{b}{a}=\dfrac{3+\sqrt3}{3}e^{i\pi/3}$.
ب) استنتج شكلاً مثلثياً لـ b وتحقق أن $b^{24}$ عدد حقيقي.
3) R دوران مركزه O وزاويته $\frac{\pi}{6}$. نضع R(B)=B′، R(A)=A′ و R(A′)=A″.
أ) تحقق أن $z'=\frac12(\sqrt3+i)z$ وأن $\arg(a')\equiv-\frac{\pi}{12}\,[2\pi]$.
ب) بيّن أن $a''=\sqrt6e^{i\pi/12}$ واستنتج أن O وA″ وB مستقيمية.
ج) بيّن أن $b'=\left(\dfrac{3+\sqrt3}{3}\right)\bar a$.
د) استنتج أن المثلث OAB′ قائم الزاوية في O.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1) $|a|=\sqrt3\cdot\sqrt2=\sqrt6$؛ $\arg(a)=0+\left(-\frac{\pi}{4}\right)$.
2) أ) بضرب في مرافق a: $\dfrac{b}{a}=\dfrac{(2+\sqrt3+i)(1+i)}{2\sqrt3}=\dfrac{3+\sqrt3}{6}+i\dfrac{1+\sqrt3}{2}$؛ المعيار يساوي $\dfrac{3+\sqrt3}{3}$ والعمدة $\frac{\pi}{3}$، ما يعطي الكتابة المطلوبة.
ب) $b=\dfrac{3+\sqrt3}{3}\sqrt6e^{i(\pi/3-\pi/4)}=\dfrac{3+\sqrt3}{3}\sqrt6e^{i\pi/12}$؛ $b^{24}$ عمجته $24\times\frac{\pi}{12}=2\pi$: إنه **عدد حقيقي موجب**.
3) أ) $z'=e^{i\pi/6}z=\frac12(\sqrt3+i)z$؛ $\arg(a')=-\frac{\pi}{4}+\frac{\pi}{6}=-\frac{\pi}{12}$.
ب) $a''=e^{i\pi/6}a'=\sqrt6e^{i\pi/12}$؛ $\arg(b)=\frac{\pi}{12}=\arg(a'')$ ⇒ **O وA″ وB مستقيمية**.
ج) $b'=e^{i\pi/6}b=\dfrac{3+\sqrt3}{3}\sqrt6e^{i(\pi/12+\pi/6)}=\dfrac{3+\sqrt3}{3}\sqrt6e^{i\pi/4}=\dfrac{3+\sqrt3}{3}\bar a$.
د) $\arg\left(\dfrac{b'}{a}\right)=\frac{\pi}{4}-\left(-\frac{\pi}{4}\right)=\frac{\pi}{2}$ ⇒ المثلث OAB′ **قائم الزاوية في O**.`,
      },
      {
        questionAr: String.raw`**التمرين 4 (2 نقط): الاحتمالات.**
صندوق يحتوي على سبع كرات متماثلة: أربع تحمل الرقم 1، واثنتان تحملان الرقم 2 وواحدة تحمل الرقم 3. نسحب كرتين في آن واحد.
1) بيّن أن $p(A)=\frac13$، حيث A حدث «الكرتان تحملان نفس الرقم».
2) بيّن أن $p(B)=\frac{5}{21}$، حيث B حدث «مجموع الرقمين يساوي 4».
3) احسب $p(A\cap B)$.
4) هل A وB حدثان مستقلان؟ علّل جوابك.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

1) $\binom72=21$ سحبة؛ $p(A)=\dfrac{\binom42+\binom22}{21}=\dfrac{6+1}{21}=\dfrac13$.
2) مجموع 4: (1,3) يعطي 4 سحبات و(2,2) يعطي سحبة واحدة ⇒ $p(B)=\dfrac{5}{21}$.
3) $A\cap B$ = «الكرتان تحملان الرقم 2» ⇒ $p(A\cap B)=\dfrac{1}{21}$.
4) $p(A)p(B)=\dfrac13\times\dfrac{5}{21}=\dfrac{5}{63}$ و $p(A\cap B)=\dfrac{3}{63}$: **A وB غير مستقلين**.`,
      },
      {
        questionAr: String.raw`**مسألة (8 نقط).**
**الجزء الأول.** $u(x)=e^x$ و $v(x)=x$.
1) أنشئ منحنيي u وv في نفس المعلم.
2) برّر مبيانياً أن $e^x-x>0$ من أجل كل x.
3) احسب مساحة الحيز المحصور بين منحنيي u وv والمستقيمين x = 0 و x = 1.

**الجزء الثاني.** $f(x)=x+1-\ln(e^x-x)$.
1) أ) تحقق أن f معرفة على ℝ.
ب) بيّن أن $f(x)=1-\ln(1-xe^{-x})$.
ج) استنتج $\lim_{x\to+\infty}f(x)=1$ وفسّر النتيجة.
2) أ) احسب $\lim_{x\to-\infty}f(x)$.
ب) تحقق أن، من أجل $x<0$، $f(x)=x+1-\ln(-x)-\ln\left(1-\frac{1}{xe^{-x}}\right)$.
ج) احسب $\lim_{x\to-\infty}\dfrac{f(x)}{x}$ واستنتج الفرع الشلجمي في اتجاه y = x.
3) أ) بيّن أن $f'(x)=\dfrac{1-x}{e^x-x}$.
ب) ادرس إشارة f′ وأنشئ جدول تغيرات f.
ج) بيّن أن $f(x)=0$ تقبل حلاً وحيداً في ]−1, 0[.
4) أ) برّر مبيانياً أن $f(x)=x$ تقبل حلين α و β.
ب) بيّن أن $e^\alpha-e^\beta=\alpha-\beta$.
5) g تقييد f على $I=\,]-\infty,1]$.
أ) بيّن أن g تقبل دالة عكسية $g^{-1}$ معرفة على مجال J يجب تحديده.
ب) تحقق أن $g^{-1}$ قابلة للاشتقاق في 1 واحسب $(g^{-1})'(1)$.`,
        correctionAr: String.raw`**التصحيح (سلم التنقيط).**

**الجزء الأول.** 2) منحنى $e^x$ دائمًا فوق المستقيم $y=x$: $e^x-x>0$. 3) $A=\int_0^1(e^x-x)dx=e-1-\frac12=e-1,5\approx1,22$ و.م.م.
**الجزء الثاني.**
1) أ) $e^x-x>0$ من أجل كل x: f معرفة على ℝ.
ب) $e^x-x=e^x(1-xe^{-x})$ ⇒ $f=x+1-x-\ln(1-xe^{-x})=1-\ln(1-xe^{-x})$.
ج) $xe^{-x}\to0$ ⇒ $f\to1$: المستقيم **y = 1 مقارب** عند +∞.
2) أ) $e^x\to0$ و $e^x-x\sim-x$ ⇒ $\ln(-x)\to+\infty$: **f → −∞**.
ب) من أجل x < 0: $e^x-x=-x\left(1-\frac{e^x}{x}\right)=-x\left(1-\frac{1}{xe^{-x}}\right)$ مع $-x>0$، إذن $f(x)=x+1-\ln(-x)-\ln\left(1-\frac{1}{xe^{-x}}\right)$.
ج) $\dfrac{f(x)}{x}\to1$: **فرع شلجمي** في اتجاه y = x عند −∞.
3) أ) $f'(x)=1-\dfrac{e^x-1}{e^x-x}=\dfrac{e^x-x-e^x+1}{e^x-x}=\dfrac{1-x}{e^x-x}$.
ب) $f'>0$ على ]−∞,1[، $f'<0$ على ]1,+∞[: f **تزايدية ثم تناقصية**، القيمة القصوى $f(1)=2-\ln(e-1)\approx1,46$.
ج) $f(-1)=-\ln(e^{-1}+1)<0$ و $f(0)=1>0$: f متصلة وتزايدية قطعاً على ]−1,0[ ⇒ **حل وحيد**.
4) أ) منحنى f يقطع المستقيم y = x في نقطتين: حلان α و β.
ب) $f(\alpha)=\alpha$ ⇒ $\ln(e^\alpha-\alpha)=1$ ⇒ $e^\alpha=\alpha+e$؛ وبالمثل $e^\beta=\beta+e$ ⇒ $e^\alpha-e^\beta=\alpha-\beta$.
5) أ) g متصلة وتزايدية قطعاً على I، إذن تقابل من I نحو $J=\,]-\infty,2-\ln(e-1)]$.
ب) $g(0)=1$ إذن $g^{-1}(1)=0$؛ $g'(0)=\dfrac{1}{1}=1$ ⇒ **$(g^{-1})'(1)=1$**.`,
      },
    ],
  },
};
