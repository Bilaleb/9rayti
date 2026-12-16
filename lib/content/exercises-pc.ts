import type { ExerciseFiliere, ExerciseItem } from "../types";
import { T, buildExercises, type LessonExerciseSpec } from "./exercise-kit";

const PC2: ExerciseFiliere[] = ["pc", "svt"];
const PCONLY: ExerciseFiliere[] = ["pc"];
const PC1: ExerciseFiliere[] = ["sm", "sciExp"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "pc-ondes",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Célérité, longueur d'onde et fréquence", "السرعة وطول الموجة والتردد"),
      statement: T(
String.raw`Une onde progressive se propage le long d'une corde avec la célérité $v=40\ \mathrm{m/s}$ et la longueur d'onde $\lambda=80\ \mathrm{cm}$.
1. Calculer la fréquence $N$ de l'onde.
2. Calculer sa période $T$.
3. Calculer la durée nécessaire pour parcourir $2\ \mathrm{m}$.`,
String.raw`موجة تقدمية تنتشر على طول وتر بسرعة $v=40\ \mathrm{m/s}$ وطول موجة $\lambda=80\ \mathrm{cm}$.
1. احسب تردد الموجة $N$.
2. احسب دورها $T$.
3. احسب المدة اللازمة لقطع $2\ \mathrm{m}$.`
      ),
      hints: [
        T("$v=\\lambda N$ et $T=1/N$.", "$v=\\lambda N$ و$T=1/N$."),
      ],
      solution: T(
String.raw`1. $N=\\dfrac{v}{\\lambda}=\\dfrac{40}{0{,}80}=50\ \mathrm{Hz}$.
2. $T=\\dfrac1N=\\dfrac1{50}=0{,}02\ \mathrm{s}=20\ \mathrm{ms}$.
3. $\\Delta t=\\dfrac{d}{v}=\\dfrac{2}{40}=0{,}05\ \mathrm{s}$.`,
String.raw`1. $N=\\dfrac{v}{\\lambda}=\\dfrac{40}{0{,}80}=50\ \mathrm{Hz}$.
2. $T=\\dfrac1N=0{,}02\ \mathrm{s}=20\ \mathrm{ms}$.
3. $\\Delta t=\\dfrac{d}{v}=0{,}05\ \mathrm{s}$.`
      ),
    },
    medium: {
      title: T("Réfraction et réflexion totale", "الانكسار والانعكاس الكلي"),
      statement: T(
String.raw`Un rayon lumineux passe de l'air (indice $n_1=1$) dans le verre d'indice $n_2=1{,}5$. L'angle d'incidence vaut $i=30°$.
1. Calculer l'angle de réfraction $r$.
2. Calculer la vitesse de la lumière dans le verre ($c=3\\times10^8\ \mathrm{m/s}$).
3. Calculer l'angle limite de réfraction totale pour le passage verre → air.`,
String.raw`شعاع ضوئي ينتقل من الهواء ($n_1=1$) إلى الزجاج ذي المعامل $n_2=1{,}5$ بزاوية ورود $i=30°$.
1. احسب زاوية الانكسار $r$.
2. احسب سرعة الضوء في الزجاج ($c=3\\times10^8\ \mathrm{m/s}$).
3. احسب الزاوية الحدية للانكسار الكلي للانتقال زجاج ← هواء.`
      ),
      hints: [
        T("Loi de Snell-Descartes : $n_1\\sin i=n_2\\sin r$.", "قانون سنيل-ديكارت: $n_1\\sin i=n_2\\sin r$."),
        T("$\\sin l=\\frac{n_{air}}{n_{verre}}$.", "$\\sin l=\\frac{n_{air}}{n_{verre}}$."),
      ],
      solution: T(
String.raw`1. $\\sin r=\\dfrac{n_1\\sin i}{n_2}=\\dfrac{1\\times0{,}5}{1{,}5}=\\dfrac13\\approx0{,}333$, donc $r\\approx19{,}5°$.
2. $v=\\dfrac{c}{n_2}=\\dfrac{3\\times10^8}{1{,}5}=2\\times10^8\ \mathrm{m/s}$.
3. $\\sin l=\\dfrac{1}{1{,}5}=\\dfrac23\\approx0{,}667$, donc $l\\approx41{,}8°$.`,
String.raw`1. $\\sin r=\\dfrac{n_1\\sin i}{n_2}=\\dfrac13$ إذن $r\\approx19{,}5°$.
2. $v=\\dfrac{c}{n_2}=2\\times10^8\ \mathrm{m/s}$.
3. $\\sin l=\\dfrac23$ إذن $l\\approx41{,}8°$.`
      ),
    },
    hard: {
      title: T("Diffraction de la lumière", "حيود الضوء"),
      statement: T(
String.raw`Un laser émet une lumière monochromatique de longueur d'onde $\\lambda=633\ \mathrm{nm}$. Elle éclaire une fente de largeur $a=0{,}05\ \mathrm{mm}$. On observe la figure de diffraction sur un écran situé à $D=2\ \mathrm{m}$ de la fente.
1. Calculer la fréquence de cette lumière.
2. Écrire la relation entre $\\lambda$, $a$ et l'écart angulaire $\\theta$, puis calculer $\\theta$ en radians.
3. Calculer la largeur de la tache centrale sur l'écran.
4. Que devient cette largeur si on remplace la fente par une fente deux fois plus large ?`,
String.raw`ليزر يصدر ضوءاً أحادي اللون طول موجته $\\lambda=633\ \mathrm{nm}$ ويضيء شقاً عرضه $a=0{,}05\ \mathrm{mm}$. نلاحظ شكل الحيود على شاشة تبعد $D=2\ \mathrm{m}$ عن الشق.
1. احسب تردد هذا الضوء.
2. اكتب العلاقة بين $\\lambda$ و$a$ والانفراج الزاوي $\\theta$ ثم احسب $\\theta$ بالراديان.
3. احسب عرض البقعة المركزية على الشاشة.
4. ماذا يحدث لهذا العرض إذا ضاعفنا عرض الشق؟`
      ),
      hints: [
        T("$\\theta\\approx\\lambda/a$ (petits angles) et largeur $L=2D\\theta$.", "$\\theta\\approx\\lambda/a$ (زوايا صغيرة) والعرض $L=2D\\theta$."),
      ],
      solution: T(
String.raw`1. $N=\\dfrac{c}{\\lambda}=\\dfrac{3\\times10^8}{633\\times10^{-9}}\\approx4{,}74\\times10^{14}\ \mathrm{Hz}$.
2. $\\theta=\\dfrac{\\lambda}{a}=\\dfrac{633\\times10^{-9}}{5\\times10^{-5}}\\approx1{,}27\\times10^{-5}\ \mathrm{rad}$.
3. La tache centrale a pour largeur $L=2D\\theta=\\dfrac{2D\\lambda}{a}=\\dfrac{2\\times2\\times633\\times10^{-9}}{5\\times10^{-5}}\\approx0{,}051\ \mathrm{m}\\approx5{,}1\ \mathrm{cm}$.
4. Si $a$ double, $L$ est divisée par $2$ : $L'\\approx2{,}5\ \mathrm{cm}$.`,
String.raw`1. $N=\\dfrac{c}{\\lambda}\\approx4{,}74\\times10^{14}\ \mathrm{Hz}$.
2. $\\theta=\\dfrac{\\lambda}{a}\\approx1{,}27\\times10^{-5}\ \mathrm{rad}$.
3. $L=2D\\theta=\\dfrac{2D\\lambda}{a}\\approx0{,}051\ \mathrm{m}\\approx5{,}1\ \mathrm{cm}$.
4. إذا تضاعف $a$ يُقسم $L$ على 2: $L'\\approx2{,}5\ \mathrm{cm}$.`
      ),
    },
  },
  {
    slug: "pc-radioactivite",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Demi-vie et décroissance radioactive", "نصف العمر والانحلال المشع"),
      statement: T(
String.raw`Un échantillon radioactif a une demi-vie $T=15\ \mathrm{jours}$.
1. Calculer sa constante radioactive $\\lambda$ en $\\mathrm{s^{-1}}$.
2. Quelle fraction du nombre initial de noyaux reste-t-il après $45\ \mathrm{jours}$ ?
3. Quelle fraction s'est désintégrée ?`,
String.raw`عينة مشعة نصف عمرها $T=15\ \mathrm{jours}$.
1. احسب ثابتها المشعة $\\lambda$ بـ$\\mathrm{s^{-1}}$.
2. ما نسبة النوى المتبقية بعد $45\ \mathrm{jours}$؟
3. ما نسبة النوى المنحلة؟`
      ),
      hints: [
        T("$\\lambda=\\frac{\\ln2}{T}$ avec $T$ en secondes.", "$\\lambda=\\frac{\\ln2}{T}$ مع $T$ بالثواني."),
        T("$45$ jours $=3T$.", "$45$ يوماً $=3T$."),
      ],
      solution: T(
String.raw`1. $T=15\\times24\\times3600=1{,}296\\times10^6\ \mathrm{s}$, donc $\\lambda=\\dfrac{\\ln2}{T}\\approx5{,}35\\times10^{-7}\ \mathrm{s^{-1}}$.
2. $t=45\\ \mathrm{j}=3T$, donc $N=N_0\\left(\\frac12\\right)^3=\\dfrac{N_0}{8}$ : il reste $12{,}5\\%$ des noyaux.
3. La fraction désintégrée est $1-\\dfrac18=\\dfrac78=87{,}5\\%$.`,
String.raw`1. $T=15\\times24\\times3600=1{,}296\\times10^6\ \mathrm{s}$ إذن $\\lambda=\\dfrac{\\ln2}{T}\\approx5{,}35\\times10^{-7}\ \mathrm{s^{-1}}$.
2. $t=3T$ إذن $N=\\dfrac{N_0}{8}$: يتبقى $12{,}5\%$.
3. النسبة المنحلة $1-\\dfrac18=87{,}5\%$.`
      ),
    },
    medium: {
      title: T("Datation au carbone 14", "التأريخ بالكربون 14"),
      statement: T(
String.raw`Le carbone 14 a une demi-vie $T=5730\ \mathrm{ans}$. Un fragment de bois ancien contient $N_0=2{,}0\\times10^{15}$ noyaux de carbone 14 à l'époque de sa formation.
1. Calculer la constante radioactive $\\lambda$ (en $\\mathrm{s^{-1}}$).
2. Calculer le nombre $N$ de noyaux restants après $11\\,460\ \mathrm{ans}$.
3. Calculer l'activité $A=\\lambda N$ restante à cette date, en becquerels.
4. Estimer l'âge du bois si son activité actuelle est le quart de son activité initiale.`,
String.raw`الكربون 14 نصف عمره $T=5730\ \mathrm{ans}$. قطعة خشب قديمة تحتوي عند تكوّنها على $N_0=2{,}0\\times10^{15}$ نواة كربون 14.
1. احسب الثابتة المشعة $\\lambda$ (بـ$\\mathrm{s^{-1}}$).
2. احسب عدد النوى المتبقية $N$ بعد $11\\,460\ \mathrm{ans}$.
3. احسب النشاط المتبقي $A=\\lambda N$ بالبيكريل.
4. قدّر عمر الخشب إذا كان نشاطه الحالي ربع نشاطه الأولي.`
      ),
      hints: [
        T("$1$ an $\\approx3{,}156\\times10^7\ \mathrm{s}$.", "$1$ سنة $\\approx3{,}156\\times10^7\ \mathrm{s}$."),
        T("$11\\,460=2\\times5730$.", "$11\\,460=2\\times5730$."),
      ],
      solution: T(
String.raw`1. $T=5730\\times3{,}156\\times10^7\\approx1{,}808\\times10^{11}\ \mathrm{s}$, donc $\\lambda=\\dfrac{\\ln2}{T}\\approx3{,}83\\times10^{-12}\ \mathrm{s^{-1}}$.
2. $11\\,460=2T$, donc $N=\\dfrac{N_0}{4}=5{,}0\\times10^{14}$ noyaux.
3. $A=\\lambda N\\approx3{,}83\\times10^{-12}\\times5{,}0\\times10^{14}\\approx1{,}92\\times10^{3}\ \mathrm{Bq}$.
4. $A=A_0\\left(\\frac12\\right)^n=\\frac{A_0}{4}$ donne $n=2$, donc $t=2T=11\\,460\ \mathrm{ans}$.`,
String.raw`1. $T\\approx1{,}808\\times10^{11}\ \mathrm{s}$ إذن $\\lambda\\approx3{,}83\\times10^{-12}\ \mathrm{s^{-1}}$.
2. $11\\,460=2T$ إذن $N=\\frac{N_0}{4}=5{,}0\\times10^{14}$ نواة.
3. $A=\\lambda N\\approx1{,}92\\times10^3\ \mathrm{Bq}$.
4. $\\frac{A_0}{4}=A_0(\\frac12)^n$ يعطي $n=2$ و$t=11\\,460$ سنة.`
      ),
    },
    hard: {
      title: T("Activité, noyaux et temps de demi-vie", "النشاط والنوى وزمن نصف العمر"),
      statement: T(
String.raw`Une source radioactive a une activité initiale $A_0=4{,}0\\times10^3\ \mathrm{Bq}$ et une demi-vie $T=8\ \mathrm{jours}$.
1. Calculer $\\lambda$ en $\\mathrm{s^{-1}}$.
2. Calculer le nombre initial de noyaux $N_0$.
3. Au bout de combien de jours l'activité vaudra-t-elle $250\ \mathrm{Bq}$ ?
4. Calculer le nombre de noyaux désintégrés au bout de $8\ \mathrm{jours}$.`,
String.raw`مصدر مشع نشاطه الأولي $A_0=4{,}0\\times10^3\ \mathrm{Bq}$ ونصف عمره $T=8\ \mathrm{jours}$.
1. احسب $\\lambda$ بـ$\\mathrm{s^{-1}}$.
2. احسب عدد النوى الأولي $N_0$.
3. بعد كم يوم يصبح النشاط $250\ \mathrm{Bq}$؟
4. احسب عدد النوى المنحلة بعد $8\ \mathrm{jours}$.`
      ),
      hints: [
        T("$A_0=\\lambda N_0$.", "$A_0=\\lambda N_0$."),
        T("$\\frac{250}{4000}=\\frac1{16}=2^{-4}$.", "$\\frac{250}{4000}=\\frac1{16}=2^{-4}$."),
      ],
      solution: T(
String.raw`1. $T=8\\times86400=6{,}912\\times10^5\ \mathrm{s}$, donc $\\lambda=\\dfrac{\\ln2}{T}\\approx1{,}00\\times10^{-6}\ \mathrm{s^{-1}}$.
2. $N_0=\\dfrac{A_0}{\\lambda}=\\dfrac{4{,}0\\times10^3}{1{,}00\\times10^{-6}}\\approx4{,}0\\times10^9$ noyaux.
3. $\\dfrac{A}{A_0}=\\dfrac{250}{4000}=\\dfrac1{16}=2^{-4}$ : $t=4T=32\ \mathrm{jours}$.
4. À $t=T$, $N=\\frac{N_0}{2}$, donc les noyaux désintégrés sont $\\frac{N_0}{2}\\approx2{,}0\\times10^9$.`,
String.raw`1. $T=6{,}912\\times10^5\ \mathrm{s}$ إذن $\\lambda\\approx1{,}00\\times10^{-6}\ \mathrm{s^{-1}}$.
2. $N_0=\\dfrac{A_0}{\\lambda}\\approx4{,}0\\times10^9$ نواة.
3. $\\dfrac{A}{A_0}=\\dfrac1{16}=2^{-4}$ إذن $t=4T=32$ يوماً.
4. عند $t=T$ يبقى نصف $N_0$ إذن المنحل $\\approx2{,}0\\times10^9$ نواة.`
      ),
    },
  },
  {
    slug: "pc-noyaux-energie-2bac",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Défaut de masse du noyau d'hélium", "عيب كتلة نواة الهيليوم"),
      statement: T(
String.raw`On donne : $m_p=1{,}00728\ \mathrm{u}$, $m_n=1{,}00866\ \mathrm{u}$, $m(^{4}_{2}\\mathrm{He})=4{,}00150\ \mathrm{u}$ et $1\ \mathrm{u}=931{,}5\ \mathrm{MeV/c^2}$.
1. Calculer le défaut de masse $\\Delta m$ du noyau d'hélium $^{4}_{2}\\mathrm{He}$.
2. Calculer son énergie de liaison $E_l$.
3. Calculer l'énergie de liaison par nucléon.`,
String.raw`نعطي: $m_p=1{,}00728\ \mathrm{u}$، $m_n=1{,}00866\ \mathrm{u}$، $m(^{4}_{2}\\mathrm{He})=4{,}00150\ \mathrm{u}$ و$1\ \mathrm{u}=931{,}5\ \mathrm{MeV/c^2}$.
1. احسب عيب كتلة نواة الهيليوم $^{4}_{2}\\mathrm{He}$.
2. احسب طاقة الربط $E_l$.
3. احسب طاقة الربط لكل نوية.`
      ),
      hints: [
        T("$\\Delta m=Zm_p+Nm_n-m_{noyau}$.", "$\\Delta m=Zm_p+Nm_n-m_{noyau}$."),
        T("$E_l=\\Delta m\\times931{,}5\ \mathrm{MeV}$.", "$E_l=\\Delta m\\times931{,}5\ \mathrm{MeV}$."),
      ],
      solution: T(
String.raw`1. $^{4}_{2}\\mathrm{He}$ : $Z=2$ protons, $N=2$ neutrons. $\\Delta m=2(1{,}00728)+2(1{,}00866)-4{,}00150=0{,}03038\ \mathrm{u}$.
2. $E_l=0{,}03038\\times931{,}5\\approx28{,}3\ \mathrm{MeV}$.
3. $E_l/A=28{,}3/4\\approx7{,}08\ \mathrm{MeV/nucléon}$.`,
String.raw`1. $Z=2$ و$N=2$: $\\Delta m=2(1{,}00728)+2(1{,}00866)-4{,}00150=0{,}03038\ \mathrm{u}$.
2. $E_l=0{,}03038\\times931{,}5\\approx28{,}3\ \mathrm{MeV}$.
3. $E_l/A=28{,}3/4\\approx7{,}08\ \mathrm{MeV/نوية}$.`
      ),
    },
    medium: {
      title: T("Énergie de liaison du carbone 14", "طاقة ربط الكربون 14"),
      statement: T(
String.raw`Le noyau de carbone 14 $^{14}_{6}\\mathrm{C}$ a une masse $m=14{,}00324\ \mathrm{u}$. On donne $m_p=1{,}00728\ \mathrm{u}$, $m_n=1{,}00866\ \mathrm{u}$ et $1\ \mathrm{u}=931{,}5\ \mathrm{MeV/c^2}$.
1. Déterminer $Z$ et $N$ pour ce noyau.
2. Calculer le défaut de masse $\\Delta m$.
3. Calculer l'énergie de liaison $E_l$ en MeV, puis l'énergie de liaison par nucléon.
4. Pourquoi cette énergie est-elle appelée énergie de liaison ?`,
String.raw`نواة الكربون 14 $^{14}_{6}\\mathrm{C}$ كتلتها $m=14{,}00324\ \mathrm{u}$. نعطي $m_p=1{,}00728\ \mathrm{u}$، $m_n=1{,}00866\ \mathrm{u}$ و$1\ \mathrm{u}=931{,}5\ \mathrm{MeV/c^2}$.
1. حدد $Z$ و$N$ لهذه النواة.
2. احسب عيب الكتلة $\\Delta m$.
3. احسب طاقة الربط $E_l$ بـMeV ثم طاقة الربط لكل نوية.
4. لماذا تسمى هذه الطاقة طاقة الربط؟`
      ),
      hints: [
        T("$A=14$, $Z=6$, $N=A-Z=8$.", "$A=14$ و$Z=6$ و$N=8$."),
      ],
      solution: T(
String.raw`1. $Z=6$ et $N=14-6=8$.
2. $\\Delta m=6(1{,}00728)+8(1{,}00866)-14{,}00324=6{,}04368+8{,}06928-14{,}00324=0{,}10972\ \mathrm{u}$.
3. $E_l=0{,}10972\\times931{,}5\\approx102{,}2\ \mathrm{MeV}$. Par nucléon : $E_l/A\\approx102{,}2/14\\approx7{,}30\ \mathrm{MeV/nucléon}$.
4. C'est l'énergie qu'il faut fournir pour dissocier le noyau en ses nucléons séparés au repos (ou libérée lors de leur réunion).`,
String.raw`1. $Z=6$ و$N=8$.
2. $\\Delta m=6(1{,}00728)+8(1{,}00866)-14{,}00324=0{,}10972\ \mathrm{u}$.
3. $E_l\\approx102{,}2\ \mathrm{MeV}$ و$E_l/A\\approx7{,}30\ \mathrm{MeV/نوية}$.
4. هي الطاقة اللازمة لفصل النواة إلى نوياتها المنفصلة في السكون (أو المحررة عند تجميعها).`
      ),
    },
    hard: {
      title: T("Énergie libérée par la fission de l'uranium 235", "الطاقة المحررة من انشطار اليورانيوم 235"),
      statement: T(
String.raw`La fission d'un noyau d'uranium 235 par un neutron s'écrit :
$$^{1}_{0}n+^{235}_{92}U\\rightarrow^{94}_{38}Sr+^{140}_{54}Xe+2\\,^{1}_{0}n.$$
On donne : $m(^{235}U)=235{,}0439\ \mathrm{u}$, $m(Sr)=93{,}9154\ \mathrm{u}$, $m(Xe)=139{,}9216\ \mathrm{u}$, $m_n=1{,}0087\ \mathrm{u}$, $1\ \mathrm{u}=931{,}5\ \mathrm{MeV/c^2}$ et $N_A=6{,}02\\times10^{23}\ \mathrm{mol^{-1}}$.
1. Vérifier la conservation du nombre de masse $A$ et du nombre de charge $Z$.
2. Calculer le défaut de masse $\\Delta m$ de la réaction.
3. Calculer l'énergie $E$ libérée par fission en MeV.
4. Calculer l'énergie libérée par la fission de $1\ \mathrm{g}$ d'uranium 235.`,
String.raw`انشطار نواة اليورانيوم 235 بنيوترون يُكتب:
$$^{1}_{0}n+^{235}_{92}U\\rightarrow^{94}_{38}Sr+^{140}_{54}Xe+2\\,^{1}_{0}n.$$
نعطي: $m(^{235}U)=235{,}0439\ \mathrm{u}$، $m(Sr)=93{,}9154\ \mathrm{u}$، $m(Xe)=139{,}9216\ \mathrm{u}$، $m_n=1{,}0087\ \mathrm{u}$، $1\ \mathrm{u}=931{,}5\ \mathrm{MeV/c^2}$ و$N_A=6{,}02\\times10^{23}\ \mathrm{mol^{-1}}$.
1. تحقق من انحفاظ عدد الكتلة $A$ وعدد الشحنة $Z$.
2. احسب عيب الكتلة $\\Delta m$ للتفاعل.
3. احسب الطاقة $E$ المحررة لكل انشطار بـMeV.
4. احسب الطاقة المحررة من انشطار $1\ \mathrm{g}$ من اليورانيوم 235.`
      ),
      hints: [
        T("$\\Delta m=m_{reactifs}-m_{produits}$.", "$\\Delta m=m_{reactifs}-m_{produits}$."),
        T("Nombre de noyaux dans $1\\ \mathrm{g}$ : $\\frac{m}{M}N_A$.", "عدد النوى في $1\\ \mathrm{g}$: $\\frac{m}{M}N_A$."),
      ],
      solution: T(
String.raw`1. $A$ : $1+235=236$ et $94+140+2=236$. $Z$ : $0+92=92$ et $38+54+0=92$. Conservation vérifiée.
2. $\\Delta m=m(U)+m_n-m(Sr)-m(Xe)-2m_n=m(U)-m(Sr)-m(Xe)-m_n$.
$\\Delta m=235{,}0439-93{,}9154-139{,}9216-1{,}0087=0{,}1982\ \mathrm{u}$.
3. $E=0{,}1982\\times931{,}5\\approx184{,}6\ \mathrm{MeV}$.
4. $1\ \mathrm{g}$ contient $\\frac{1}{235}\\times6{,}02\\times10^{23}\\approx2{,}56\\times10^{21}$ noyaux.
$E_{tot}\\approx2{,}56\\times10^{21}\\times184{,}6\\times1{,}6\\times10^{-13}\\approx7{,}6\\times10^{10}\ \mathrm{J}$.`,
String.raw`1. $A$: $236=236$ و$Z$: $92=92$: الانحفاظ محقق.
2. $\\Delta m=m(U)-m(Sr)-m(Xe)-m_n=0{,}1982\ \mathrm{u}$.
3. $E=0{,}1982\\times931{,}5\\approx184{,}6\ \mathrm{MeV}$.
4. $1\ \mathrm{g}$ يحتوي $\\approx2{,}56\\times10^{21}$ نواة، إذن $E_{tot}\\approx7{,}6\\times10^{10}\ \mathrm{J}$.`
      ),
    },
  },
  {
    slug: "pc-dipole-rc",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Constante de temps et charge d'un condensateur", "ثابت الزمن وشحن مكثف"),
      statement: T(
String.raw`On charge un condensateur de capacité $C=10\ \mu\mathrm{F}$ à travers un conducteur ohmique $R=1\ \mathrm{k\\Omega}$ avec un générateur de tension constante $E=12\ \mathrm{V}$.
1. Calculer la constante de temps $\\tau=RC$.
2. Calculer la charge finale $Q$ du condensateur.
3. Calculer la tension $u_C$ à la date $t=\\tau$.`,
String.raw`نشحن مكثفاً سعته $C=10\ \mu\mathrm{F}$ عبر موصل أومي $R=1\ \mathrm{k\\Omega}$ بمولد توتره $E=12\ \mathrm{V}$.
1. احسب ثابت الزمن $\\tau=RC$.
2. احسب الشحنة النهائية $Q$ للمكثف.
3. احسب التوتر $u_C$ عند اللحظة $t=\\tau$.`
      ),
      hints: [
        T("$\\tau=RC$ en secondes.", "$\\tau=RC$ بالثواني."),
        T("À $t=\\tau$, $u_C\\approx0{,}63E$.", "عند $t=\\tau$: $u_C\\approx0{,}63E$."),
      ],
      solution: T(
String.raw`1. $\\tau=RC=10^3\\times10\\times10^{-6}=10^{-2}\ \mathrm{s}=10\ \mathrm{ms}$.
2. $Q=CE=10\\times10^{-6}\\times12=1{,}2\\times10^{-4}\ \mathrm{C}=120\ \mu\mathrm{C}$.
3. $u_C(\\tau)=E(1-e^{-1})\\approx0{,}632\\times12\\approx7{,}58\ \mathrm{V}$.`,
String.raw`1. $\\tau=RC=10^{-2}\ \mathrm{s}=10\ \mathrm{ms}$.
2. $Q=CE=1{,}2\\times10^{-4}\ \mathrm{C}=120\ \mu\mathrm{C}$.
3. $u_C(\\tau)=E(1-e^{-1})\\approx7{,}58\ \mathrm{V}$.`
      ),
    },
    medium: {
      title: T("Équation différentielle de la charge", "المعادلة التفاضلية للشحن"),
      statement: T(
String.raw`Un circuit série comprend un générateur $E=6\ \mathrm{V}$, un résistor $R=1\ \mathrm{k\\Omega}$ et un condensateur $C=2\ \mu\mathrm{F}$. À $t=0$, on ferme l'interrupteur (condensateur initialement déchargé).
1. Établir l'équation différentielle vérifiée par $u_C(t)$.
2. Vérifier que $u_C(t)=E\\left(1-e^{-t/\\tau}\\right)$ est solution avec $\\tau=RC$.
3. Calculer la date $t_1$ à laquelle $u_C=4{,}8\ \mathrm{V}$.
4. Calculer l'intensité initiale $i(0^+)$.`,
String.raw`دارة على التوالي تضم مولداً $E=6\ \mathrm{V}$ وموصلاً أومياً $R=1\ \mathrm{k\\Omega}$ ومكثفاً $C=2\ \mu\mathrm{F}$. عند $t=0$ نغلق القاطع (المكثف فارغ ابتداءً).
1. أنشئ المعادلة التفاضلية التي يحققها $u_C(t)$.
2. تحقق أن $u_C(t)=E\\left(1-e^{-t/\\tau}\\right)$ حل مع $\\tau=RC$.
3. احسب اللحظة $t_1$ التي عندها $u_C=4{,}8\ \mathrm{V}$.
4. احسب شدة التيار الابتدائية $i(0^+)$.`
      ),
      hints: [
        T("Loi des mailles : $E=u_R+u_C$ et $i=C\\frac{du_C}{dt}$.", "قانون العقد: $E=u_R+u_C$ و$i=C\\frac{du_C}{dt}$."),
        T("$RC\\frac{du_C}{dt}+u_C=E$.", "$RC\\frac{du_C}{dt}+u_C=E$."),
      ],
      solution: T(
String.raw`1. $E=Ri+u_C$ et $i=C\\frac{du_C}{dt}$, donc $RC\\frac{du_C}{dt}+u_C=E$.
2. $\\tau=RC=10^3\\times2\\times10^{-6}=2\\times10^{-3}\ \mathrm{s}=2\ \mathrm{ms}$. Pour $u_C=E(1-e^{-t/\\tau})$ : $u_C'=\\frac{E}{\\tau}e^{-t/\\tau}$, et $\\tau\\frac{E}{\\tau}e^{-t/\\tau}+E(1-e^{-t/\\tau})=E$. De plus $u_C(0)=0$ : c'est bien la solution.
3. $4{,}8=6(1-e^{-t_1/\\tau})\\Rightarrow e^{-t_1/\\tau}=0{,}2\\Rightarrow t_1=\\tau\\ln5\\approx2\\times1{,}609\\approx3{,}22\ \mathrm{ms}$.
4. À $t=0^+$, $u_C=0$, donc $i(0^+)=\\dfrac{E}{R}=\\dfrac6{10^3}=6\\times10^{-3}\ \mathrm{A}=6\ \mathrm{mA}$.`,
String.raw`1. $E=Ri+u_C$ و$i=C\\frac{du_C}{dt}$ إذن $RC\\frac{du_C}{dt}+u_C=E$.
2. $\\tau=RC=2\ \mathrm{ms}$. بالتعويض يتحقق أن $u_C=E(1-e^{-t/\\tau})$ حل و$u_C(0)=0$.
3. $4{,}8=6(1-e^{-t_1/\\tau})\\Rightarrow t_1=\\tau\\ln5\\approx3{,}22\ \mathrm{ms}$.
4. $i(0^+)=\\dfrac{E}{R}=6\ \mathrm{mA}$.`
      ),
    },
    hard: {
      title: T("Charge, énergie et temps de montée", "الشحن والطاقة وزمن الصعود"),
      statement: T(
String.raw`Un condensateur $C=10\ \mu\mathrm{F}$ est chargé sous une tension constante $E=10\ \mathrm{V}$ à travers $R=10\ \mathrm{k\\Omega}$.
1. Établir l'équation différentielle et donner l'expression de $u_C(t)$.
2. Calculer $\\tau$ et la date $t_{90}$ à laquelle $u_C=0{,}9E$.
3. Calculer l'énergie électrique stockée par le condensateur lorsque $u_C=8\ \mathrm{V}$.
4. Calculer l'intensité du courant à la date $t=\\tau$.`,
String.raw`مكثف سعته $C=10\ \mu\mathrm{F}$ يُشحن تحت توتر ثابت $E=10\ \mathrm{V}$ عبر موصل أومي $R=10\ \mathrm{k\\Omega}$.
1. أنشئ المعادلة التفاضلية وأعط تعبير $u_C(t)$.
2. احسب $\\tau$ واللحظة $t_{90}$ التي عندها $u_C=0{,}9E$.
3. احسب الطاقة الكهربائية المخزنة عندما $u_C=8\ \mathrm{V}$.
4. احسب شدة التيار عند اللحظة $t=\\tau$.`
      ),
      hints: [
        T("$u_C(t)=E(1-e^{-t/\\tau})$ avec $\\tau=RC$.", "$u_C(t)=E(1-e^{-t/\\tau})$ مع $\\tau=RC$."),
        T("Énergie : $E_e=\\frac12Cu_C^2$.", "الطاقة: $E_e=\\frac12Cu_C^2$."),
      ],
      solution: T(
String.raw`1. La loi des mailles donne $RC\\frac{du_C}{dt}+u_C=E$, avec $u_C(0)=0$, donc $u_C(t)=E\\left(1-e^{-t/\\tau}\\right)$.
2. $\\tau=RC=10^4\\times10\\times10^{-6}=0{,}1\ \mathrm{s}$. $0{,}9E=E(1-e^{-t_{90}/\\tau})\\Rightarrow e^{-t_{90}/\\tau}=0{,}1\\Rightarrow t_{90}=\\tau\\ln10\\approx0{,}230\ \mathrm{s}$.
3. $E_e=\\dfrac12Cu_C^2=\\dfrac12\\times10\\times10^{-6}\\times8^2=3{,}2\\times10^{-4}\ \mathrm{J}$.
4. $i(t)=\\dfrac{E}{R}e^{-t/\\tau}$, donc $i(\\tau)=\\dfrac{10}{10^4}e^{-1}\\approx3{,}68\\times10^{-4}\ \mathrm{A}=0{,}37\ \mathrm{mA}$.`,
String.raw`1. من قانون العقد: $RC\\frac{du_C}{dt}+u_C=E$ مع $u_C(0)=0$ إذن $u_C(t)=E(1-e^{-t/\\tau})$.
2. $\\tau=0{,}1\ \mathrm{s}$ و$t_{90}=\\tau\\ln10\\approx0{,}230\ \mathrm{s}$.
3. $E_e=\\dfrac12Cu_C^2=3{,}2\\times10^{-4}\ \mathrm{J}$.
4. $i(\\tau)=\\dfrac{E}{R}e^{-1}\\approx0{,}37\ \mathrm{mA}$.`
      ),
    },
  },
  {
    slug: "pc-dipole-rl",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Constante de temps d'un dipôle RL", "ثابت الزمن لثنائي القطب RL"),
      statement: T(
String.raw`On établit le courant dans une bobine d'inductance $L=0{,}2\ \mathrm{H}$ et de résistance $R=100\ \Omega$ avec un générateur $E=6\ \mathrm{V}$.
1. Calculer la constante de temps $\tau=\dfrac{L}{R}$.
2. Calculer l'intensité en régime permanent $I_0$.
3. Calculer l'intensité à la date $t=\tau$.`,
String.raw`نقيم التيار في وشيعة ذات ذاتية $L=0{,}2\ \mathrm{H}$ ومقاومة $R=100\ \Omega$ بمولد $E=6\ \mathrm{V}$.
1. احسب ثابت الزمن $\tau=\dfrac{L}{R}$.
2. احسب شدة التيار في النظام الدائم $I_0$.
3. احسب شدة التيار عند اللحظة $t=\tau$.`
      ),
      hints: [
        T("En régime permanent, la bobine se comporte comme un conducteur ohmique.", "في النظام الدائم تتصرف الوشيعة كموصل أومي."),
      ],
      solution: T(
String.raw`1. $\tau=\dfrac{L}{R}=\dfrac{0{,}2}{100}=2\times10^{-3}\ \mathrm{s}=2\ \mathrm{ms}$.
2. $I_0=\dfrac{E}{R}=\dfrac6{100}=0{,}06\ \mathrm{A}=60\ \mathrm{mA}$.
3. $i(\tau)=I_0(1-e^{-1})\approx0{,}632\times60\approx37{,}9\ \mathrm{mA}$.
`,
String.raw`1. $\tau=\dfrac{L}{R}=2\ \mathrm{ms}$.
2. $I_0=\dfrac{E}{R}=60\ \mathrm{mA}$.
3. $i(\tau)=I_0(1-e^{-1})\approx37{,}9\ \mathrm{mA}$.
`
      ),
    },
    medium: {
      title: T("Équation différentielle d'un circuit RL", "المعادلة التفاضلية لدارة RL"),
      statement: T(
String.raw`Un circuit série comprend un générateur $E=6\ \mathrm{V}$, un résistor $R=50\ \Omega$ et une bobine $L=0{,}1\ \mathrm{H}$.
1. Établir l'équation différentielle vérifiée par $i(t)$.
2. Vérifier que $i(t)=I_0(1-e^{-t/\tau})$ est solution, avec $I_0=\frac{E}{R}$ et $\tau=\frac{L}{R}$.
3. Calculer la date $t_1$ à laquelle $i=0{,}9I_0$.
4. Calculer l'énergie magnétique stockée par la bobine en régime permanent.`,
String.raw`دارة على التوالي تضم مولداً $E=6\ \mathrm{V}$ وموصلاً أومياً $R=50\ \Omega$ ووشيعة $L=0{,}1\ \mathrm{H}$.
1. أنشئ المعادلة التفاضلية التي يحققها $i(t)$.
2. تحقق أن $i(t)=I_0(1-e^{-t/\tau})$ حل مع $I_0=\frac{E}{R}$ و$\tau=\frac{L}{R}$.
3. احسب اللحظة $t_1$ التي عندها $i=0{,}9I_0$.
4. احسب الطاقة المغناطيسية المخزنة في الوشيعة في النظام الدائم.`
      ),
      hints: [
        T("$E=Ri+L\frac{di}{dt}$.", "$E=Ri+L\frac{di}{dt}$."),
        T("Énergie : $E_m=\frac12Li^2$.", "الطاقة: $E_m=\frac12Li^2$."),
      ],
      solution: T(
String.raw`1. La loi des mailles : $E=Ri+L\dfrac{di}{dt}$, soit $\dfrac{L}{R}\dfrac{di}{dt}+i=\dfrac{E}{R}$.
2. $\tau=\frac{L}{R}=2\times10^{-3}\ \mathrm{s}$ et $I_0=\frac{E}{R}=0{,}12\ \mathrm{A}$. $i'=\frac{I_0}{\tau}e^{-t/\tau}$ et $\tau\frac{I_0}{\tau}e^{-t/\tau}+I_0(1-e^{-t/\tau})=I_0$ ; de plus $i(0)=0$. C'est la solution.
3. $0{,}9I_0=I_0(1-e^{-t_1/\tau})\Rightarrow e^{-t_1/\tau}=0{,}1\Rightarrow t_1=\tau\ln10\approx4{,}6\times10^{-3}\ \mathrm{s}=4{,}6\ \mathrm{ms}$.
4. $E_m=\dfrac12LI_0^2=\dfrac12\times0{,}1\times(0{,}12)^2=7{,}2\times10^{-4}\ \mathrm{J}$.
`,
String.raw`1. قانون العقد: $E=Ri+L\frac{di}{dt}$.
2. $\tau=2\ \mathrm{ms}$ و$I_0=0{,}12\ \mathrm{A}$؛ بالتعويض يتحقق الحل و$i(0)=0$.
3. $t_1=\tau\ln10\approx4{,}6\ \mathrm{ms}$.
4. $E_m=\dfrac12LI_0^2=7{,}2\times10^{-4}\ \mathrm{J}$.
`
      ),
    },
    hard: {
      title: T("Établissement du courant et énergie", "إقامة التيار والطاقة"),
      statement: T(
String.raw`On ferme un circuit RL ($E=12\ \mathrm{V}$, $R=120\ \Omega$, $L=0{,}6\ \mathrm{H}$) à $t=0$.
1. Calculer $\tau$ et l'intensité maximale $I_0$.
2. Écrire $i(t)$ et calculer la date $t_1$ à laquelle $i=0{,}08\ \mathrm{A}$.
3. Calculer l'énergie magnétique maximale de la bobine.
4. Calculer la puissance dissipée par effet Joule en régime permanent.`,
String.raw`نغلق دارة RL ($E=12\ \mathrm{V}$، $R=120\ \Omega$، $L=0{,}6\ \mathrm{H}$) عند $t=0$.
1. احسب $\tau$ وشدة التيار القصوى $I_0$.
2. اكتب $i(t)$ واحسب اللحظة $t_1$ التي عندها $i=0{,}08\ \mathrm{A}$.
3. احسب الطاقة المغناطيسية القصوى للوشيعة.
4. احسب القدرة المبددة بمفعول جول في النظام الدائم.`
      ),
      hints: [
        T("$I_0=E/R$ et $\tau=L/R$.", "$I_0=E/R$ و$\tau=L/R$."),
        T("Puissance Joule : $P=RI_0^2$.", "قدرة جول: $P=RI_0^2$."),
      ],
      solution: T(
String.raw`1. $I_0=\dfrac{E}{R}=\dfrac{12}{120}=0{,}1\ \mathrm{A}$ et $\tau=\dfrac{L}{R}=\dfrac{0{,}6}{120}=5\times10^{-3}\ \mathrm{s}=5\ \mathrm{ms}$.
2. $i(t)=0{,}1(1-e^{-t/\tau})$. $0{,}08=0{,}1(1-e^{-t_1/\tau})\Rightarrow e^{-t_1/\tau}=0{,}2\Rightarrow t_1=\tau\ln5\approx8{,}05\ \mathrm{ms}$.
3. $E_{m,\max}=\dfrac12LI_0^2=\dfrac12\times0{,}6\times(0{,}1)^2=3\times10^{-3}\ \mathrm{J}=3\ \mathrm{mJ}$.
4. $P_J=RI_0^2=120\times(0{,}1)^2=1{,}2\ \mathrm{W}$.
`,
String.raw`1. $I_0=0{,}1\ \mathrm{A}$ و$\tau=5\ \mathrm{ms}$.
2. $i(t)=0{,}1(1-e^{-t/\tau})$ و$t_1=\tau\ln5\approx8{,}05\ \mathrm{ms}$.
3. $E_{m,\max}=\dfrac12LI_0^2=3\ \mathrm{mJ}$.
4. $P_J=RI_0^2=1{,}2\ \mathrm{W}$.
`
      ),
    },
  },
  {
    slug: "pc-oscillations-libres-dans-un-circuit-rlc-serie",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Oscillations propres LC", "التذبذبات الخاصة LC"),
      statement: T(
String.raw`Un condensateur $C=1\ \mu\mathrm{F}$ chargé est raccordé à une bobine pure d'inductance $L=0{,}1\ \mathrm{H}$. Le circuit est idéal.
1. Calculer la pulsation propre $\omega_0=\dfrac1{\sqrt{LC}}$.
2. Calculer la période propre $T_0$.
3. Calculer la fréquence propre $f_0$.
`,
String.raw`مكثف سعته $C=1\ \mu\mathrm{F}$ مشحون يُربط بوشيعة خالصة ذات ذاتية $L=0{,}1\ \mathrm{H}$. الدارة مثالية.
1. احسب النبض الخاص $\omega_0=\dfrac1{\sqrt{LC}}$.
2. احسب الدور الخاص $T_0$.
3. احسب التردد الخاص $f_0$.
`
      ),
      hints: [
        T("$\omega_0=1/\sqrt{LC}$.", "$\omega_0=1/\sqrt{LC}$."),
      ],
      solution: T(
String.raw`1. $LC=0{,}1\times10^{-6}=10^{-7}$, donc $\omega_0=\dfrac1{\sqrt{10^{-7}}}\approx3{,}16\times10^3\ \mathrm{rad/s}$.
2. $T_0=\dfrac{2\pi}{\omega_0}=2\pi\sqrt{LC}\approx1{,}99\times10^{-3}\ \mathrm{s}\approx2{,}0\ \mathrm{ms}$.
3. $f_0=\dfrac1{T_0}\approx503\ \mathrm{Hz}$.
`,
String.raw`1. $\omega_0=\dfrac1{\sqrt{LC}}\approx3{,}16\times10^3\ \mathrm{rad/s}$.
2. $T_0=2\pi\sqrt{LC}\approx2{,}0\ \mathrm{ms}$.
3. $f_0\approx503\ \mathrm{Hz}$.
`
      ),
    },
    medium: {
      title: T("Amortissement de l'énergie", "تخميد الطاقة"),
      statement: T(
String.raw`Un circuit RLC série libre comprend $L=0{,}1\ \mathrm{H}$, $C=1\ \mu\mathrm{F}$ et $R=20\ \Omega$. L'énergie initiale est $E_0=1{,}0\times10^{-4}\ \mathrm{J}$.
1. Calculer $\omega_0$ et $T_0$.
2. Le régime est pseudo-périodique. La période des oscillations vaut $T\approx T_0$. Écrire la puissance moyenne dissipée par effet Joule en fonction de l'énergie $E$ et montrer que $E(t)=E_0e^{-t/\tau}$ avec $\tau=\frac{L}{R}$.
3. Calculer $\tau$.
4. Calculer l'énergie restante au bout de $10\ \mathrm{ms}$.
`,
String.raw`دارة RLC حرة على التوالي تضم $L=0{,}1\ \mathrm{H}$ و$C=1\ \mu\mathrm{F}$ و$R=20\ \Omega$. الطاقة الابتدائية $E_0=1{,}0\times10^{-4}\ \mathrm{J}$.
1. احسب $\omega_0$ و$T_0$.
2. النظام شبه دوري والدور $T\approx T_0$. اكتب القدرة المتوسطة المبددة بمفعول جول بدلالة الطاقة $E$ وبين أن $E(t)=E_0e^{-t/\tau}$ مع $\tau=\frac{L}{R}$.
3. احسب $\tau$.
4. احسب الطاقة المتبقية بعد $10\ \mathrm{ms}$.
`
      ),
      hints: [
        T("Pour un régime peu amorti, $E=\frac12LI_{max}^2$ et $\langle i^2\rangle=\frac{I_{max}^2}{2}$.", "لنظام قليل التخميد $E=\frac12LI_{max}^2$ و$\langle i^2\rangle=\frac{I_{max}^2}{2}$."),
      ],
      solution: T(
String.raw`1. $\omega_0=\dfrac1{\sqrt{LC}}\approx3{,}16\times10^3\ \mathrm{rad/s}$ et $T_0\approx1{,}99\ \mathrm{ms}$.
2. La puissance moyenne dissipée est $\langle P\rangle=R\langle i^2\rangle=R\dfrac{I_{max}^2}{2}=\dfrac{R}{L}\left(\dfrac12LI_{max}^2\right)=\dfrac{R}{L}E$. Or $\dfrac{dE}{dt}=-\langle P\rangle$, donc $\dfrac{dE}{dt}=-\dfrac{R}{L}E$, d'où $E(t)=E_0e^{-(R/L)t}$. Ainsi $\tau=\dfrac{L}{R}$.
3. $\tau=\dfrac{0{,}1}{20}=5\times10^{-3}\ \mathrm{s}=5\ \mathrm{ms}$.
4. $E(10\ \mathrm{ms})=E_0e^{-10/5}=E_0e^{-2}\approx1{,}0\times10^{-4}\times0{,}135\approx1{,}35\times10^{-5}\ \mathrm{J}$.
`,
String.raw`1. $\omega_0\approx3{,}16\times10^3\ \mathrm{rad/s}$ و$T_0\approx1{,}99\ \mathrm{ms}$.
2. $\langle P\rangle=R\frac{I_{max}^2}{2}=\frac{R}{L}E$ و$\frac{dE}{dt}=-\frac{R}{L}E$ إذن $E(t)=E_0e^{-(R/L)t}$ و$\tau=L/R$.
3. $\tau=5\ \mathrm{ms}$.
4. $E(10\ \mathrm{ms})=E_0e^{-2}\approx1{,}35\times10^{-5}\ \mathrm{J}$.
`
      ),
    },
    hard: {
      title: T("Régime critique et amortissement", "النظام الحرج والتخميد"),
      statement: T(
String.raw`Un circuit RLC série libre a $L=0{,}1\ \mathrm{H}$ et $C=1\ \mu\mathrm{F}$. On note $R$ la résistance totale du circuit.
1. Calculer la pulsation propre $\omega_0$.
2. L'équation caractéristique associée à $u_C$ est $r^2+\dfrac{R}{L}r+\dfrac1{LC}=0$. Montrer que le régime est critique lorsque $R=2\sqrt{\dfrac{L}{C}}$ et calculer cette résistance $R_c$.
3. Pour $R=20\ \Omega$, préciser le régime (pseudo-périodique, critique ou apériodique).
4. Pour $R=20\ \Omega$, calculer l'énergie restante après $5\ \mathrm{ms}$ si $E_0=0{,}1\ \mathrm{mJ}$.
`,
String.raw`دارة RLC حرة على التوالي لها $L=0{,}1\ \mathrm{H}$ و$C=1\ \mu\mathrm{F}$. نرمز بـ$R$ للمقاومة الكلية للدارة.
1. احسب النبض الخاص $\omega_0$.
2. المعادلة المميزة المرتبطة بـ$u_C$ هي $r^2+\dfrac{R}{L}r+\dfrac1{LC}=0$. بين أن النظام حرج عندما $R=2\sqrt{\dfrac{L}{C}}$ واحسب هذه المقاومة $R_c$.
3. من أجل $R=20\ \Omega$، حدد النظام (شبه دوري، حرج أم لا دوري).
4. من أجل $R=20\ \Omega$، احسب الطاقة المتبقية بعد $5\ \mathrm{ms}$ إذا $E_0=0{,}1\ \mathrm{mJ}$.
`
      ),
      hints: [
        T("Régime critique : discriminant nul $\Delta=0$.", "النظام الحرج: المميز منعدم $\Delta=0$."),
        T("$\Delta=\left(\frac{R}{L}\right)^2-\frac4{LC}$.", "$\Delta=(\frac{R}{L})^2-\frac4{LC}$."),
      ],
      solution: T(
String.raw`1. $\omega_0=\dfrac1{\sqrt{LC}}\approx3{,}16\times10^3\ \mathrm{rad/s}$.
2. $\Delta=\left(\dfrac{R}{L}\right)^2-\dfrac4{LC}=0\iff R^2=\dfrac{4L}{C}\iff R=2\sqrt{\dfrac{L}{C}}$. $R_c=2\sqrt{\dfrac{0{,}1}{10^{-6}}}=2\times316{,}2\approx632\ \Omega$.
3. Pour $R=20\ \Omega<R_c$, $\Delta<0$ : le régime est pseudo-périodique (oscillations amorties).
4. $\tau=\frac{L}{R}=5\ \mathrm{ms}$, donc $E(5\ \mathrm{ms})=E_0e^{-1}\approx0{,}1\times10^{-3}\times0{,}368\approx3{,}68\times10^{-5}\ \mathrm{J}$.
`,
String.raw`1. $\omega_0\approx3{,}16\times10^3\ \mathrm{rad/s}$.
2. $\Delta=0\iff R=2\sqrt{L/C}$؛ $R_c\approx632\ \Omega$.
3. $R=20\ \Omega<R_c$ إذن النظام شبه دوري.
4. $E(5\ \mathrm{ms})=E_0e^{-1}\approx3{,}68\times10^{-5}\ \mathrm{J}$.
`
      ),
    },
  },
  {
    slug: "pc-2bac-mecanique",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Deuxième loi de Newton", "قانون نيوتن الثاني"),
      statement: T(
String.raw`Un solide de masse $m=2\ \mathrm{kg}$ repose sur un plan horizontal sans frottements. À partir de $t=0$, il est soumis à une force horizontale constante $F=10\ \mathrm{N}$.
1. Faire le bilan des forces et appliquer la deuxième loi de Newton.
2. Calculer l'accélération $a$ du solide.
3. Calculer sa vitesse à $t=3\ \mathrm{s}$ et la distance parcourue.
`,
String.raw`جسم صلب كتلته $m=2\ \mathrm{kg}$ يوجد على مستوى أفقي دون احتكاك. انطلاقاً من $t=0$ يتعرض لقوة أفقية ثابتة $F=10\ \mathrm{N}$.
1. اذكر القوى المطبقة وطبق قانون نيوتن الثاني.
2. احسب تسارع الجسم $a$.
3. احسب سرعته عند $t=3\ \mathrm{s}$ والمسافة المقطوعة.
`
      ),
      hints: [
        T("Sur l'axe horizontal : $\sum F=ma$.", "على المحور الأفقي: $\sum F=ma$."),
      ],
      solution: T(
String.raw`1. Forces : poids $\vec P$, réaction normale $\vec R_N$ (verticales, se compensent) et force $\vec F$ horizontale. Sur $(Ox)$ : $F=ma$.
2. $a=\dfrac{F}{m}=\dfrac{10}{2}=5\ \mathrm{m/s^2}$.
3. $v=at=5\times3=15\ \mathrm{m/s}$ et $d=\dfrac12at^2=\dfrac12\times5\times9=22{,}5\ \mathrm{m}$.
`,
String.raw`1. القوى: الثقل $\vec P$ ورد الفعل العمودي $\vec R_N$ (يتعاكسان) والقوة الأفقية $\vec F$. على $(Ox)$: $F=ma$.
2. $a=\dfrac{F}{m}=5\ \mathrm{m/s^2}$.
3. $v=at=15\ \mathrm{m/s}$ و$d=\dfrac12at^2=22{,}5\ \mathrm{m}$.
`
      ),
    },
    medium: {
      title: T("Mouvement d'un projectile", "حركة قذيفة"),
      statement: T(
String.raw`Un projectile est lancé depuis le sol avec une vitesse initiale $v_0=20\ \mathrm{m/s}$ faisant un angle $\alpha=45°$ avec l'horizontale. On prend $g=10\ \mathrm{m/s^2}$ et on néglige les frottements.
1. Établir les équations horaires $x(t)$ et $y(t)$.
2. Calculer la durée du vol et la portée.
3. Calculer la hauteur maximale atteinte.
`,
String.raw`تُقذف قذيفة من الأرض بسرعة ابتدائية $v_0=20\ \mathrm{m/s}$ تصنع زاوية $\alpha=45°$ مع الأفق. نأخذ $g=10\ \mathrm{m/s^2}$ ونهمل الاحتكاك.
1. أنشئ المعادلات الزمنية $x(t)$ و$y(t)$.
2. احسب مدة الطيران والمدى.
3. احسب أقصى ارتفاع.
`
      ),
      hints: [
        T("$v_{0x}=v_0\cos\alpha$, $v_{0y}=v_0\sin\alpha$.", "$v_{0x}=v_0\cos\alpha$ و$v_{0y}=v_0\sin\alpha$."),
        T("Durée du vol : $y(t)=0$ avec $t>0$.", "مدة الطيران: $y(t)=0$ مع $t>0$."),
      ],
      solution: T(
String.raw`1. $a_x=0$ et $a_y=-g$. $v_{0x}=v_{0y}=20\times\dfrac{\sqrt2}2=10\sqrt2\approx14{,}14\ \mathrm{m/s}$. Donc $x(t)=10\sqrt2\,t$ et $y(t)=-5t^2+10\sqrt2\,t$.
2. $y(t)=0\iff t(-5t+10\sqrt2)=0$. La durée du vol est $t_v=2\sqrt2\approx2{,}83\ \mathrm{s}$. La portée est $x(t_v)=10\sqrt2\times2\sqrt2=40\ \mathrm{m}$.
3. La hauteur est maximale quand $v_y=0$ : $t= \dfrac{v_{0y}}{g}=\sqrt2\ \mathrm{s}$. $y_{max}=-5(2)+10\sqrt2\cdot\sqrt2=10\ \mathrm{m}$.
`,
String.raw`1. $a_x=0$ و$a_y=-g$؛ $v_{0x}=v_{0y}\approx14{,}14\ \mathrm{m/s}$. إذن $x(t)=14{,}14t$ و$y(t)=-5t^2+14{,}14t$.
2. $y(t)=0$ يعطي $t_v\approx2{,}83\ \mathrm{s}$ والمدى $x=40\ \mathrm{m}$.
3. الارتفاع الأقصى عند $v_y=0$ أي $t=\sqrt2\ \mathrm{s}$ و$y_{max}=10\ \mathrm{m}$.
`
      ),
    },
    hard: {
      title: T("Plan incliné avec frottements", "مستوى مائل مع الاحتكاك"),
      statement: T(
String.raw`Un solide de masse $m=1\ \mathrm{kg}$ est lancé vers le haut le long d'un plan incliné d'angle $\alpha=30°$ avec une vitesse initiale $v_0=10\ \mathrm{m/s}$. Le coefficient de frottement cinétique vaut $\mu=0{,}2$. On donne $g=10\ \mathrm{m/s^2}$.
1. Faire le bilan des forces et montrer que la composante de l'accélération sur l'axe du plan vaut $a=-g(\sin\alpha+\mu\cos\alpha)$ pendant la montée.
2. Calculer la distance maximal parcourue avant l'arrêt.
3. Calculer la durée de la montée.
4. Calculer la vitesse du solide lorsqu'il repasse par le point de départ.`,
String.raw`جسم كتلته $m=1\ \mathrm{kg}$ يُقذف نحو الأعلى على مستوى مائل بزاوية $\alpha=30°$ بسرعة ابتدائية $v_0=10\ \mathrm{m/s}$. معامل الاحتكاك الحركي $\mu=0{,}2$ و$g=10\ \mathrm{m/s^2}$.
1. اذكر القوى وبين أن مركبة التسارع على محور المستوى تساوي $a=-g(\sin\alpha+\mu\cos\alpha)$ أثناء الصعود.
2. احسب المسافة القصوى المقطوعة قبل التوقف.
3. احسب مدة الصعود.
4. احسب سرعة الجسم عند عودته إلى نقطة الانطلاق.
`
      ),
      hints: [
        T("Frottement : $f=\mu R_N$ avec $R_N=mg\cos\alpha$.", "الاحتكاك: $f=\mu R_N$ مع $R_N=mg\cos\alpha$."),
        T("À la descente, le frottement change de sens : $a'=-g\sin\alpha+\mu g\cos\alpha$.", "عند النزول ينعكس الاحتكاك: $a'=-g\sin\alpha+\mu g\cos\alpha$."),
      ],
      solution: T(
String.raw`1. Forces : poids, réaction normale $R_N=mg\cos\alpha$, frottement $f=\mu mg\cos\alpha$ opposé au mouvement. Sur l'axe du plan orienté vers le haut : $ma=-mg\sin\alpha-\mu mg\cos\alpha$, donc $a=-g(\sin\alpha+\mu\cos\alpha)$.
2. $a=-10(0{,}5+0{,}2\times0{,}866)=-6{,}73\ \mathrm{m/s^2}$. La distance s'arrêt vérifie $v^2-v_0^2=2ad$ : $d=\dfrac{v_0^2}{2|a|}=\dfrac{100}{2\times6{,}73}\approx7{,}43\ \mathrm{m}$.
3. $t=\dfrac{v_0}{|a|}=\dfrac{10}{6{,}73}\approx1{,}49\ \mathrm{s}$.
4. À la descente, $a'=-g\sin\alpha+\mu g\cos\alpha=-5+1{,}73=-3{,}27\ \mathrm{m/s^2}$. $v^2=2|a'|d=2\times3{,}27\times7{,}43\approx48{,}6$, donc $v\approx6{,}97\ \mathrm{m/s}$.
`,
String.raw`1. القوى: الثقل ورد الفعل العمودي $R_N=mg\cos\alpha$ والاحتكاك $f=\mu mg\cos\alpha$. على محور المستوى نحو الأعلى: $ma=-mg\sin\alpha-\mu mg\cos\alpha$.
2. $a\approx-6{,}73\ \mathrm{m/s^2}$ و$d=\dfrac{v_0^2}{2|a|}\approx7{,}43\ \mathrm{m}$.
3. $t=\dfrac{v_0}{|a|}\approx1{,}49\ \mathrm{s}$.
4. عند النزول $a'\approx-3{,}27\ \mathrm{m/s^2}$ و$v=\sqrt{2|a'|d}\approx6{,}97\ \mathrm{m/s}$.
`
      ),
    },
  },
  {
    slug: "pc-oscillateurs-mecaniques-2bac",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Oscillateur masse-ressort", "المذبذب كتلة-نابض"),
      statement: T(
String.raw`Un solide de masse $m=0{,}2\ \mathrm{kg}$ est accroché à un ressort de raideur $k=5\ \mathrm{N/m}$. L'oscillateur horizontal est non amorti.
1. Calculer la pulsation propre $\omega_0$.
2. Calculer la période $T_0$ et la fréquence $f_0$.
3. L'amplitude vaut $X_m=0{,}1\ \mathrm{m}$. Calculer l'énergie mécanique.
`,
String.raw`جسم كتلته $m=0{,}2\ \mathrm{kg}$ معلق بنابض صلابته $k=5\ \mathrm{N/m}$. المذبذب الأفقي غير مخمد.
1. احسب النبض الخاص $\omega_0$.
2. احسب الدور $T_0$ والتردد $f_0$.
3. السعة $X_m=0{,}1\ \mathrm{m}$. احسب الطاقة الميكانيكية.
`
      ),
      hints: [
        T("$\omega_0=\sqrt{k/m}$ et $E=\frac12kX_m^2$.", "$\omega_0=\sqrt{k/m}$ و$E=\frac12kX_m^2$."),
      ],
      solution: T(
String.raw`1. $\omega_0=\sqrt{\dfrac{k}{m}}=\sqrt{\dfrac5{0{,}2}}=\sqrt{25}=5\ \mathrm{rad/s}$.
2. $T_0=\dfrac{2\pi}{\omega_0}=\dfrac{2\pi}5\approx1{,}26\ \mathrm{s}$ et $f_0=\dfrac1{T_0}\approx0{,}80\ \mathrm{Hz}$.
3. $E=\dfrac12kX_m^2=\dfrac12\times5\times(0{,}1)^2=0{,}025\ \mathrm{J}=25\ \mathrm{mJ}$.
`,
String.raw`1. $\omega_0=\sqrt{k/m}=5\ \mathrm{rad/s}$.
2. $T_0=\dfrac{2\pi}5\approx1{,}26\ \mathrm{s}$ و$f_0\approx0{,}80\ \mathrm{Hz}$.
3. $E=\dfrac12kX_m^2=0{,}025\ \mathrm{J}=25\ \mathrm{mJ}$.
`
      ),
    },
    medium: {
      title: T("Pendule simple", "النواس البسيط"),
      statement: T(
String.raw`Un pendule simple est constitué d'une masse ponctuelle suspendue à un fil de longueur $\ell=1{,}0\ \mathrm{m}$. On prend $g=10\ \mathrm{m/s^2}$ et on suppose les petites oscillations.
1. Écrire l'équation différentielle du mouvement et calculer la pulsation propre $\omega_0$.
2. Calculer la période propre $T_0$.
3. L'amplitude angulaire vaut $\theta_m=0{,}1\ \mathrm{rad}$. Calculer la vitesse angulaire maximale.
`,
String.raw`يتكون النواس البسيط من كتلة نقطية معلقة بخيط طوله $\ell=1{,}0\ \mathrm{m}$. نأخذ $g=10\ \mathrm{m/s^2}$ ونفترض التذبذبات الصغيرة.
1. اكتب المعادلة التفاضلية للحركة واحسب النبض الخاص $\omega_0$.
2. احسب الدور الخاص $T_0$.
3. السعة الزاوية $\theta_m=0{,}1\ \mathrm{rad}$. احسب السرعة الزاوية القصوى.
`
      ),
      hints: [
        T("Petites oscillations : $\theta''+\frac{g}{\ell}\theta=0$.", "التذبذبات الصغيرة: $\theta''+\frac{g}{\ell}\theta=0$."),
        T("$\theta(t)=\theta_m\cos(\omega_0 t+\varphi)$, donc $\dot\theta_{max}=\omega_0\theta_m$.", "$\theta(t)=\theta_m\cos(\omega_0t+\varphi)$ إذن $\dot\theta_{max}=\omega_0\theta_m$."),
      ],
      solution: T(
String.raw`1. Le moment du poids donne $\ell\theta''+g\sin\theta=0$. Pour $\theta$ petit, $\sin\theta\approx\theta$, donc $\theta''+\dfrac{g}{\ell}\theta=0$ avec $\omega_0=\sqrt{\dfrac{g}{\ell}}=\sqrt{10}\approx3{,}16\ \mathrm{rad/s}$.
2. $T_0=\dfrac{2\pi}{\omega_0}=2\pi\sqrt{\dfrac{\ell}{g}}\approx1{,}99\ \mathrm{s}$.
3. $\dot\theta_{max}=\omega_0\theta_m\approx3{,}16\times0{,}1=0{,}316\ \mathrm{rad/s}$.
`,
String.raw`1. العزوم تعطي $\ell\theta''+g\sin\theta=0$؛ وللزوايا الصغيرة $\theta''+\frac{g}{\ell}\theta=0$ مع $\omega_0=\sqrt{10}\approx3{,}16\ \mathrm{rad/s}$.
2. $T_0=2\pi\sqrt{\ell/g}\approx1{,}99\ \mathrm{s}$.
3. $\dot\theta_{max}=\omega_0\theta_m\approx0{,}316\ \mathrm{rad/s}$.
`
      ),
    },
    hard: {
      title: T("Oscillateur amorti par frottement fluide", "مذبذب مخمد باحتكاك مائع"),
      statement: T(
String.raw`Un oscillateur mécanique horizontal est formé d'une masse $m=0{,}2\ \mathrm{kg}$, d'un ressort $k=5\ \mathrm{N/m}$ et est soumis à une force de frottement fluide $\vec f=-b\vec v$ avec $b=0{,}1\ \mathrm{kg/s}$.
1. Établir l'équation différentielle du mouvement.
2. Montrer que l'énergie mécanique vérifie $\dfrac{dE}{dt}=-b v^2$ et en déduire que $E(t)=E_0 e^{-(b/m)t}$ en moyenne.
3. Calculer la durée $t_{1/2}$ au bout de laquelle l'énergie est divisée par $2$.
4. Comparer cette durée à la période propre $T_0$ de l'oscillateur non amorti.
`,
String.raw`مذبذب ميكانيكي أفقي يتكون من كتلة $m=0{,}2\ \mathrm{kg}$ ونابض $k=5\ \mathrm{N/m}$ ويخضع لقوة احتكاك مائع $\vec f=-b\vec v$ مع $b=0{,}1\ \mathrm{kg/s}$.
1. أنشئ المعادلة التفاضلية للحركة.
2. بين أن الطاقة الميكانيكية تحقق $\dfrac{dE}{dt}=-bv^2$ واستنتج أن $E(t)=E_0e^{-(b/m)t}$ في المتوسط.
3. احسب المدة $t_{1/2}$ التي تنقسم بعدها الطاقة على 2.
4. قارن هذه المدة بالدور الخاص $T_0$ للمذبذب غير المخمد.
`
      ),
      hints: [
        T("$m\ddot x+b\dot x+kx=0$.", "$m\ddot x+b\dot x+kx=0$."),
        T("La variation d'énergie mécanique est le travail du frottement.", "تغير الطاقة الميكانيكية هو شغل قوة الاحتكاك."),
      ],
      solution: T(
String.raw`1. $m\ddot x=-kx-b\dot x$, soit $\ddot x+\dfrac{b}{m}\dot x+\dfrac{k}{m}x=0$, c'est-à-dire $\ddot x+0{,}5\dot x+25x=0$.
2. $\dfrac{dE}{dt}=\vec f\cdot\vec v=-bv^2$. En moyenne sur une oscillation, $\langle v^2\rangle\approx\frac{E}{m}$ (car $E\approx\frac12mv_{max}^2$ et $\langle v^2\rangle=\frac{v_{max}^2}{2}$). Donc $\dfrac{dE}{dt}\approx-\dfrac{b}{m}E$, d'où $E(t)=E_0e^{-(b/m)t}$.
3. $E=E_0/2\iff e^{-(b/m)t}=0{,}5\iff t_{1/2}=\dfrac{m\ln2}{b}=\dfrac{0{,}2\times0{,}693}{0{,}1}\approx1{,}39\ \mathrm{s}$.
4. $T_0=2\pi\sqrt{\dfrac{m}{k}}=2\pi\sqrt{0{,}04}\approx1{,}26\ \mathrm{s}$. $t_{1/2}\approx1{,}1\,T_0$ : l'énergie diminue de moitié environ en une oscillation.
`,
String.raw`1. $m\ddot x=-kx-b\dot x$ أي $\ddot x+0{,}5\dot x+25x=0$.
2. $\frac{dE}{dt}=-bv^2$؛ في المتوسط $\langle v^2\rangle\approx E/m$ إذن $\frac{dE}{dt}\approx-\frac{b}{m}E$ و$E(t)=E_0e^{-(b/m)t}$.
3. $t_{1/2}=\dfrac{m\ln2}{b}\approx1{,}39\ \mathrm{s}$.
4. $T_0=2\pi\sqrt{m/k}\approx1{,}26\ \mathrm{s}$؛ إذن $t_{1/2}\approx1{,}1T_0$.
`
      ),
    },
  },
  {
    slug: "pc-cinetique-chimique-et-suivi-temporel",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Vitesse moyenne d'une réaction", "السرعة المتوسطة لتفاعل"),
      statement: T(
String.raw`On suit la transformation $A\rightarrow B$ en solution. La concentration de $A$ passe de $0{,}10\ \mathrm{mol/L}$ à $0{,}06\ \mathrm{mol/L}$ en $40\ \mathrm{s}$.
1. Définir la vitesse volumique de la réaction.
2. Calculer la vitesse moyenne entre $t=0$ et $t=40\ \mathrm{s}$.
3. Comment évolue la vitesse au cours du temps ? Justifier.
`,
String.raw`نتتبع التحول $A\rightarrow B$ في محلول. تركيز $A$ ينتقل من $0{,}10\ \mathrm{mol/L}$ إلى $0{,}06\ \mathrm{mol/L}$ خلال $40\ \mathrm{s}$.
1. عرف السرعة الحجمية للتفاعل.
2. احسب السرعة المتوسطة بين $t=0$ و$t=40\ \mathrm{s}$.
3. كيف تتغير السرعة مع الزمن؟ برر.
`
      ),
      hints: [
        T("$v=-\dfrac1V\dfrac{d[A]}{dt}$.", "$v=-\dfrac1V\dfrac{d[A]}{dt}$."),
      ],
      solution: T(
String.raw`1. $v=\dfrac1V\dfrac{dx}{dt}=-\dfrac{d[A]}{dt}$ (volume constant).
2. $v_{moy}=-\dfrac{\Delta[A]}{\Delta t}=\dfrac{0{,}10-0{,}06}{40}=1{,}0\times10^{-3}\ \mathrm{mol\,L^{-1}\,s^{-1}}$.
3. La vitesse diminue au cours du temps car la concentration des réactifs diminue (moins de chocs efficaces).
`,
String.raw`1. $v=\dfrac1V\dfrac{dx}{dt}=-\dfrac{d[A]}{dt}$.
2. $v_{moy}=\dfrac{0{,}10-0{,}06}{40}=1{,}0\times10^{-3}\ \mathrm{mol\,L^{-1}\,s^{-1}}$.
3. تنقص السرعة مع الزمن لأن تركيز المتفاعلات ينقص.
`
      ),
    },
    medium: {
      title: T("Suivi temporel par tableau de valeurs", "التتبع الزمني بجدول قيم"),
      statement: T(
String.raw`On suit la disparition d'un réactif $A$ ; le volume de la solution est $V=1\ \mathrm{L}$. On obtient :

| $t$ (s) | 0 | 20 | 40 | 60 |
|---|---|---|---|---|
| $[A]$ (mol/L) | 0,100 | 0,070 | 0,050 | 0,040 |

1. Calculer la vitesse moyenne entre $t=0$ et $t=20\ \mathrm{s}$.
2. Calculer la vitesse moyenne entre $t=40$ et $t=60\ \mathrm{s}$.
3. Expliquer la différence entre ces deux vitesses.
4. Comment déterminer graphiquement la vitesse instantanée à $t=40\ \mathrm{s}$ ?
`,
String.raw`نتتبع اختفاء متفاعل $A$؛ حجم المحلول $V=1\ \mathrm{L}$. حصلنا على:

| $t$ (s) | 0 | 20 | 40 | 60 |
|---|---|---|---|---|
| $[A]$ (mol/L) | 0,100 | 0,070 | 0,050 | 0,040 |

1. احسب السرعة المتوسطة بين $t=0$ و$t=20\ \mathrm{s}$.
2. احسب السرعة المتوسطة بين $t=40$ و$t=60\ \mathrm{s}$.
3. فسر الفرق بين السرعتين.
4. كيف نحدد مبيانياً السرعة اللحظية عند $t=40\ \mathrm{s}$؟
`
      ),
      hints: [
        T("À chaque intervalle, $v_{moy}=\dfrac{[A]_1-[A]_2}{t_2-t_1}$.", "في كل مجال $v_{moy}=\dfrac{[A]_1-[A]_2}{t_2-t_1}$."),
        T("Vitesse instantanée = pente de la tangente à la courbe à la date considérée.", "السرعة اللحظية = ميل المماس للمنحنى عند اللحظة."),
      ],
      solution: T(
String.raw`1. $v_1=\dfrac{0{,}100-0{,}070}{20}=1{,}5\times10^{-3}\ \mathrm{mol\,L^{-1}\,s^{-1}}$.
2. $v_2=\dfrac{0{,}050-0{,}040}{20}=5{,}0\times10^{-4}\ \mathrm{mol\,L^{-1}\,s^{-1}}$.
3. $v_1>v_2$ : la vitesse diminue quand $[A]$ diminue (concentration du réactif plus faible).
4. On trace la tangente à la courbe $[A]=f(t)$ à $t=40\ \mathrm{s}$ ; sa pente en valeur absolue donne la vitesse instantanée.
`,
String.raw`1. $v_1=\dfrac{0{,}100-0{,}070}{20}=1{,}5\times10^{-3}$.
2. $v_2=\dfrac{0{,}050-0{,}040}{20}=5{,}0\times10^{-4}$.
3. $v_1>v_2$ لأن تركيز المتفاعل نقص.
4. نرسم المماس لمنحنى $[A]=f(t)$ عند $t=40\ \mathrm{s}$؛ قيمته المطلقة هي السرعة اللحظية.
`
      ),
    },
    hard: {
      title: T("Tableau d'avancement et réactif limitant", "جدول التقدم والمتفاعل المحد"),
      statement: T(
String.raw`On mélange en solution aqueuse $n_0(A)=2{,}0\times10^{-3}\ \mathrm{mol}$ et $n_0(B)=5{,}0\times10^{-3}\ \mathrm{mol}$ selon $A+B\rightarrow C$. Le volume est $V=100\ \mathrm{mL}$. À $t=100\ \mathrm{s}$, l'avancement vaut $x=8{,}0\times10^{-4}\ \mathrm{mol}$.
1. Construire le tableau d'avancement de la réaction.
2. Calculer les concentrations de $A$, $B$ et $C$ à $t=100\ \mathrm{s}$.
3. Calculer la vitesse moyenne de la réaction entre $0$ et $100\ \mathrm{s}$.
4. Déterminer le réactif limitant et l'avancement maximal $x_{max}$.
`,
String.raw`نمزج في محلول مائي $n_0(A)=2{,}0\times10^{-3}\ \mathrm{mol}$ و$n_0(B)=5{,}0\times10^{-3}\ \mathrm{mol}$ حسب $A+B\rightarrow C$. الحجم $V=100\ \mathrm{mL}$. عند $t=100\ \mathrm{s}$ التقدم $x=8{,}0\times10^{-4}\ \mathrm{mol}$.
1. أنشئ جدول تقدم التفاعل.
2. احسب تراكيز $A$ و$B$ و$C$ عند $t=100\ \mathrm{s}$.
3. احسب السرعة المتوسطة للتفاعل بين $0$ و$100\ \mathrm{s}$.
4. حدد المتفاعل المحد والتقدم الأقصى $x_{max}$.
`
      ),
      hints: [
        T("Quantités à $t$ : $n(A)=n_0(A)-x$, $n(B)=n_0(B)-x$, $n(C)=x$.", "الكميات عند $t$: $n(A)=n_0(A)-x$، $n(B)=n_0(B)-x$، $n(C)=x$."),
      ],
      solution: T(
String.raw`1. Tableau : état initial $n(A)=2{,}0\times10^{-3}$, $n(B)=5{,}0\times10^{-3}$, $n(C)=0$ ; en cours $n(A)=n_0(A)-x$, $n(B)=n_0(B)-x$, $n(C)=x$.
2. $n(A)=2{,}0\times10^{-3}-8{,}0\times10^{-4}=1{,}2\times10^{-3}\ \mathrm{mol}$, donc $[A]=1{,}2\times10^{-2}\ \mathrm{mol/L}$. De même $n(B)=4{,}2\times10^{-3}\ \mathrm{mol}$, $[B]=4{,}2\times10^{-2}\ \mathrm{mol/L}$ et $n(C)=8{,}0\times10^{-4}\ \mathrm{mol}$, $[C]=8{,}0\times10^{-3}\ \mathrm{mol/L}$.
3. $v_{moy}=\dfrac1V\dfrac{x}{t}=\dfrac{8{,}0\times10^{-4}}{0{,}1\times100}=8{,}0\times10^{-5}\ \mathrm{mol\,L^{-1}\,s^{-1}}$.
4. Si $A$ limitant : $x_{max}=n_0(A)=2{,}0\times10^{-3}\ \mathrm{mol}$ ; si $B$ limitant : $x_{max}=5{,}0\times10^{-3}\ \mathrm{mol}$. Le plus petit est $2{,}0\times10^{-3}$ : $A$ est limitant.
`,
String.raw`1. الجدول: الحالة الابتدائية $n(A)=2{,}0\times10^{-3}$ و$n(B)=5{,}0\times10^{-3}$ و$n(C)=0$؛ أثناء التفاعل $n(A)=n_0(A)-x$ إلخ.
2. $n(A)=1{,}2\times10^{-3}\ \mathrm{mol}$ إذن $[A]=1{,}2\times10^{-2}\ \mathrm{mol/L}$؛ $[B]=4{,}2\times10^{-2}$ و$[C]=8{,}0\times10^{-3}$.
3. $v_{moy}=\dfrac1V\dfrac{x}{t}=8{,}0\times10^{-5}\ \mathrm{mol\,L^{-1}\,s^{-1}}$.
4. $x_{max}=\min(n_0(A),n_0(B))=2{,}0\times10^{-3}\ \mathrm{mol}$: $A$ متفاعل محد.
`
      ),
    },
  },
  {
    slug: "pc-equilibre-chimique-et-reactions-acido-basiques",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("pH de solutions aqueuses", "pH للمحاليل المائية"),
      statement: T(
String.raw`On donne $K_e=10^{-14}$.
1. Calculer le pH d'une solution de $\mathrm{HCl}$ de concentration $1{,}0\times10^{-3}\ \mathrm{mol/L}$ (acide fort).
2. Calculer le pH d'une solution de $\mathrm{NaOH}$ de concentration $1{,}0\times10^{-2}\ \mathrm{mol/L}$ (base forte).
3. Rappeler la valeur du pH d'une solution neutre à $25°\mathrm C$.
`,
String.raw`نعطي $K_e=10^{-14}$.
1. احسب pH محلول $\mathrm{HCl}$ تركيزه $1{,}0\times10^{-3}\ \mathrm{mol/L}$ (حمض قوي).
2. احسب pH محلول $\mathrm{NaOH}$ تركيزه $1{,}0\times10^{-2}\ \mathrm{mol/L}$ (قاعدة قوية).
3. أعد قيمة pH محلول معتدل عند $25°\mathrm C$.
`
      ),
      hints: [
        T("Acide fort : $[H_3O^+]=C$ ; base forte : $[OH^-]=C$ et $pH=14+\log C$.", "حمض قوي: $[H_3O^+]=C$؛ قاعدة قوية: $[OH^-]=C$ و$pH=14+\log C$."),
      ],
      solution: T(
String.raw`1. $[H_3O^+]=10^{-3}\ \mathrm{mol/L}$, donc $pH=-\log(10^{-3})=3$.
2. $[OH^-]=10^{-2}$, donc $pOH=2$ et $pH=14-2=12$.
3. Solution neutre : $[H_3O^+]=10^{-7}\ \mathrm{mol/L}$, donc $pH=7$.
`,
String.raw`1. $[H_3O^+]=10^{-3}$ إذن $pH=3$.
2. $[OH^-]=10^{-2}$ إذن $pOH=2$ و$pH=12$.
3. المحلول المعتدل: $pH=7$.
`
      ),
    },
    medium: {
      title: T("Constante d'acidité d'un acide faible", "ثابت حموضة حمض ضعيف"),
      statement: T(
String.raw`On prépare une solution aqueuse d'un acide faible $HA$ de concentration $C=0{,}10\ \mathrm{mol/L}$. Le pH mesuré vaut $2{,}90$.
1. Calculer la concentration $[H_3O^+]$.
2. Écrire l'équation de la réaction de $HA$ avec l'eau et dresser un tableau d'avancement simplifié.
3. Calculer le taux d'avancement final $\tau$ et conclure.
4. Calculer la constante d'acidité $K_a$ du couple $HA/A^-$.
`,
String.raw`نحضر محلولاً مائياً لحمض ضعيف $HA$ تركيزه $C=0{,}10\ \mathrm{mol/L}$. pH المقاس هو $2{,}90$.
1. احسب التركيز $[H_3O^+]$.
2. اكتب معادلة تفاعل $HA$ مع الماء وأنشئ جدول تقدم مبسطاً.
3. احسب نسبة التقدم النهائي $\tau$ واستنتج.
4. احسب ثابت الحموضة $K_a$ للمزدوجة $HA/A^-$.
`
      ),
      hints: [
        T("$[H_3O^+]=10^{-pH}$.", "$[H_3O^+]=10^{-pH}$."),
        T("$K_a=\dfrac{[H_3O^+][A^-]}{[HA]}$.", "$K_a=\dfrac{[H_3O^+][A^-]}{[HA]}$."),
      ],
      solution: T(
String.raw`1. $[H_3O^+]=10^{-2{,}90}\approx1{,}26\times10^{-3}\ \mathrm{mol/L}$.
2. $HA+H_2O\rightleftharpoons A^-+H_3O^+$. Tableau : $[HA]=C-x$, $[A^-]=x$, $[H_3O^+]=x$, avec $x=[H_3O^+]$ (en négligeant l'autoprotolyse).
3. $\tau=\dfrac{x}{C}=\dfrac{1{,}26\times10^{-3}}{0{,}10}\approx1{,}26\times10^{-2}=1{,}26\%$. $\tau\ll1$ : l'acide est faible (ionisation partielle).
4. $[A^-]\approx[H_3O^+]=1{,}26\times10^{-3}$ et $[HA]\approx0{,}10-0{,}00126\approx0{,}0987\ \mathrm{mol/L}$.
$K_a=\dfrac{(1{,}26\times10^{-3})^2}{0{,}0987}\approx1{,}6\times10^{-5}$, donc $pK_a\approx4{,}8$.
`,
String.raw`1. $[H_3O^+]=10^{-2{,}90}\approx1{,}26\times10^{-3}\ \mathrm{mol/L}$.
2. $HA+H_2O\rightleftharpoons A^-+H_3O^+$؛ $[HA]=C-x$ و$[A^-]=[H_3O^+]=x$.
3. $\tau=x/C\approx1{,}26\%$ إذن الحمض ضعيف.
4. $K_a=\dfrac{x^2}{C-x}\approx1{,}6\times10^{-5}$ و$pK_a\approx4{,}8$.
`
      ),
    },
    hard: {
      title: T("Dosage acido-basique", "المعايرة حمض-قاعدة"),
      statement: T(
String.raw`On dose un volume $V_A=20{,}0\ \mathrm{mL}$ d'une solution d'acide chlorhydrique $\mathrm{HCl}$ par une solution de soude $\mathrm{NaOH}$ de concentration $C_B=0{,}10\ \mathrm{mol/L}$. L'équivalence est obtenue pour $V_E=15{,}0\ \mathrm{mL}$.
1. Écrire l'équation de la réaction de dosage.
2. Calculer la concentration $C_A$ de l'acide.
3. Calculer le pH à l'équivalence. Justifier.
4. Calculer le pH après l'ajout de $5{,}0\ \mathrm{mL}$ de soude (avant l'équivalence).
`,
String.raw`نعاير حجماً $V_A=20{,}0\ \mathrm{mL}$ من محلول حمض كلور الماء $\mathrm{HCl}$ بمحلول الصودا $\mathrm{NaOH}$ تركيزه $C_B=0{,}10\ \mathrm{mol/L}$. نبلغ التكافؤ عند $V_E=15{,}0\ \mathrm{mL}$.
1. اكتب معادلة تفاعل المعايرة.
2. احسب تركيز الحمض $C_A$.
3. احسب pH عند التكافؤ وبرر.
4. احسب pH بعد إضافة $5{,}0\ \mathrm{mL}$ من الصودا (قبل التكافؤ).
`
      ),
      hints: [
        T("À l'équivalence : $C_A V_A=C_B V_E$.", "عند التكافؤ: $C_A V_A=C_B V_E$."),
        T("Avant l'équivalence, $H_3O^+$ est en excès : $[H_3O^+]=\frac{n_{H_3O^+}^{restant}}{V_{total}}$.", "قبل التكافؤ يبقى $H_3O^+$ زائداً: $[H_3O^+]=\frac{n_{restant}}{V_{total}}$."),
      ],
      solution: T(
String.raw`1. $\mathrm{HCl}+\mathrm{NaOH}\rightarrow\mathrm{NaCl}+\mathrm{H_2O}$ (ou $H_3O^++OH^-\rightarrow2H_2O$).
2. $C_A V_A=C_B V_E\Rightarrow C_A=\dfrac{0{,}10\times15{,}0}{20{,}0}=0{,}075\ \mathrm{mol/L}$.
3. À l'équivalence, la solution contient $\mathrm{NaCl}$ et de l'eau : pH $=7$ à $25°\mathrm C$ (solution neutre).
4. $n(H_3O^+)_{initial}=C_A V_A=1{,}5\ \mathrm{mmol}$. $n(OH^-)_{ajout}=C_B\times5{,}0=0{,}50\ \mathrm{mmol}$. Reste $n(H_3O^+)=1{,}0\ \mathrm{mmol}$ dans $V=25{,}0\ \mathrm{mL}$.
$[H_3O^+]=\dfrac{1{,}0\times10^{-3}}{25{,}0\times10^{-3}}=0{,}040\ \mathrm{mol/L}$, donc $pH=-\log(0{,}040)\approx1{,}4$.
`,
String.raw`1. $\mathrm{HCl}+\mathrm{NaOH}\rightarrow\mathrm{NaCl}+\mathrm{H_2O}$.
2. $C_A=\dfrac{C_B V_E}{V_A}=0{,}075\ \mathrm{mol/L}$.
3. عند التكافؤ المحلول $\mathrm{NaCl}$ معتدل إذن $pH=7$.
4. يبقى $1{,}0\ \mathrm{mmol}$ من $H_3O^+$ في $25{,}0\ \mathrm{mL}$ إذن $[H_3O^+]=0{,}040\ \mathrm{mol/L}$ و$pH\approx1{,}4$.
`
      ),
    },
  },
  {
    slug: "pc-piles-et-electrolyse",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Pile Daniell", "عمود دانيال"),
      statement: T(
String.raw`On considère la pile Daniell formée des couples $\mathrm{Cu^{2+}/Cu}$ ($E^\circ=+0{,}34\ \mathrm{V}$) et $\mathrm{Zn^{2+}/Zn}$ ($E^\circ=-0{,}76\ \mathrm{V}$).
1. Indiquer la borne positive et la borne négative de la pile.
2. Écrire les réactions aux électrodes.
3. Calculer la force électromotrice $E$ de la pile.
`,
String.raw`نعتبر عمود دانيال المتكون من المزدوجتين $\mathrm{Cu^{2+}/Cu}$ ($E^\circ=+0{,}34\ \mathrm{V}$) و$\mathrm{Zn^{2+}/Zn}$ ($E^\circ=-0{,}76\ \mathrm{V}$).
1. حدد القطب الموجب والقطب السالب للعمود.
2. اكتب التفاعلين عند الإلكترودين.
3. احسب القوة المحركة الكهربائية $E$ للعمود.
`
      ),
      hints: [
        T("Le pôle positif est le couple de plus grand potentiel standard.", "القطب الموجب هو المزدوجة ذات الكمون المعياري الأكبر."),
      ],
      solution: T(
String.raw`1. Le couple $\mathrm{Cu^{2+}/Cu}$ a le plus grand potentiel : le cathode (pôle $+$) est en cuivre, l'anode (pôle $-$) est en zinc.
2. Anode (oxydation) : $\mathrm{Zn}\rightarrow\mathrm{Zn^{2+}}+2e^-$. Cathode (réduction) : $\mathrm{Cu^{2+}}+2e^-\rightarrow\mathrm{Cu}$. Équation bilan : $\mathrm{Zn}+\mathrm{Cu^{2+}}\rightarrow\mathrm{Zn^{2+}}+\mathrm{Cu}$.
3. $E=E^\circ(\mathrm{Cu^{2+}/Cu})-E^\circ(\mathrm{Zn^{2+}/Zn})=0{,}34-(-0{,}76)=1{,}10\ \mathrm{V}$.
`,
String.raw`1. المزدوجة $\mathrm{Cu^{2+}/Cu}$ ذات كمون أكبر: الكاثود (القطب $+$) نحاس والأنود (القطب $-$) زنك.
2. الأنود: $\mathrm{Zn}\rightarrow\mathrm{Zn^{2+}}+2e^-$؛ الكاثود: $\mathrm{Cu^{2+}}+2e^-\rightarrow\mathrm{Cu}$؛ الحصيلة: $\mathrm{Zn}+\mathrm{Cu^{2+}}\rightarrow\mathrm{Zn^{2+}}+\mathrm{Cu}$.
3. $E=0{,}34-(-0{,}76)=1{,}10\ \mathrm{V}$.
`
      ),
    },
    medium: {
      title: T("Électrolyse d'une solution de cuivre", "التحليل الكهربائي لمحلول نحاس"),
      statement: T(
String.raw`On électrolyse une solution de sulfate de cuivre pendant $30\ \mathrm{min}$ avec un courant constant $I=2{,}0\ \mathrm{A}$. On donne $F=96\,500\ \mathrm{C/mol}$ et $M(\mathrm{Cu})=63{,}5\ \mathrm{g/mol}$.
1. Écrire la réaction de réduction à la cathode.
2. Calculer la quantité d'électricité $Q$ qui a traversé l'électrolyseur.
3. Calculer la masse de cuivre déposée à la cathode.
4. Calculer le volume de dioxygène formé à l'anode (conditions standards, $V_m=22{,}4\ \mathrm{L/mol}$).
`,
String.raw`نجري التحليل الكهربائي لمحلول كبريتات النحاس مدة $30\ \mathrm{min}$ بتيار ثابت $I=2{,}0\ \mathrm{A}$. نعطي $F=96\,500\ \mathrm{C/mol}$ و$M(\mathrm{Cu})=63{,}5\ \mathrm{g/mol}$.
1. اكتب تفاعل الاختزال عند الكاثود.
2. احسب كمية الكهرباء $Q$ التي عبرت المحلل.
3. احسب كتلة النحاس المترسبة عند الكاثود.
4. احسب حجم ثنائي الأكسجين المتكون عند الأنود (الشروط المعيارية، $V_m=22{,}4\ \mathrm{L/mol}$).
`
      ),
      hints: [
        T("$Q=It$ et $n(e^-)=Q/F$.", "$Q=It$ و$n(e^-)=Q/F$."),
        T("Anode : $2H_2O\rightarrow O_2+4H^++4e^-$.", "الأنود: $2H_2O\rightarrow O_2+4H^++4e^-$."),
      ],
      solution: T(
String.raw`1. Cathode : $\mathrm{Cu^{2+}}+2e^-\rightarrow\mathrm{Cu}$.
2. $Q=It=2{,}0\times(30\times60)=3\,600\ \mathrm{C}$.
3. $n(e^-)=\dfrac{Q}{F}=\dfrac{3600}{96\,500}\approx3{,}73\times10^{-2}\ \mathrm{mol}$. D'après la demi-équation, $n(\mathrm{Cu})=\dfrac{n(e^-)}{2}\approx1{,}865\times10^{-2}\ \mathrm{mol}$. $m=nM\approx1{,}865\times10^{-2}\times63{,}5\approx1{,}18\ \mathrm{g}$.
4. À l'anode : $2H_2O\rightarrow O_2+4H^++4e^-$, donc $n(O_2)=\dfrac{n(e^-)}{4}\approx9{,}33\times10^{-3}\ \mathrm{mol}$ et $V\approx9{,}33\times10^{-3}\times22{,}4\approx0{,}209\ \mathrm{L}$.
`,
String.raw`1. الكاثود: $\mathrm{Cu^{2+}}+2e^-\rightarrow\mathrm{Cu}$.
2. $Q=It=3\,600\ \mathrm{C}$.
3. $n(e^-)=Q/F\approx3{,}73\times10^{-2}\ \mathrm{mol}$ و$n(\mathrm{Cu})=n(e^-)/2$ إذن $m\approx1{,}18\ \mathrm{g}$.
4. $n(O_2)=n(e^-)/4\approx9{,}33\times10^{-3}\ \mathrm{mol}$ و$V\approx0{,}209\ \mathrm{L}$.
`
      ),
    },
    hard: {
      title: T("Le cuivre : masse, durée et Faraday", "النحاس: الكتلة والمدة وفاراداي"),
      statement: T(
String.raw`On veut déposer $m=2{,}0\ \mathrm{g}$ de cuivre métallique sur un objet par électrolyse d'une solution de sulfate de cuivre avec un courant $I=3{,}0\ \mathrm{A}$.
1. Écrire les demi-équations aux électrodes (anode inattaquable) et l'équation bilan de l'électrolyse.
2. Calculer la durée nécessaire $\Delta t$ pour ce dépôt.
3. Calculer la quantité de matière d'électrons échangés.
4. Calculer le volume de dioxygène dégagé à l'anode dans les conditions standards ($V_m=22{,}4\ \mathrm{L/mol}$).
On donne $M(\mathrm{Cu})=63{,}5\ \mathrm{g/mol}$ et $F=96\,500\ \mathrm{C/mol}$.
`,
String.raw`نريد ترسيب $m=2{,}0\ \mathrm{g}$ من النحاس المعدني على جسم بالتحليل الكهربائي لمحلول كبريتات النحاس بتيار $I=3{,}0\ \mathrm{A}$.
1. اكتب أنصاف المعادلات عند الإلكترودين (أنود غير قابل للهجوم) والمعادلة الحصيلة.
2. احسب المدة اللازمة $\Delta t$ لهذا الترسيب.
3. احسب كمية مادة الإلكترونات المتبادلة.
4. احسب حجم ثنائي الأكسجين المنطلق عند الأنود في الشروط المعيارية ($V_m=22{,}4\ \mathrm{L/mol}$).
نعطي $M(\mathrm{Cu})=63{,}5\ \mathrm{g/mol}$ و$F=96\,500\ \mathrm{C/mol}$.
`
      ),
      hints: [
        T("$n(\mathrm{Cu})=m/M$ et $n(e^-)=2n(\mathrm{Cu})$.", "$n(\mathrm{Cu})=m/M$ و$n(e^-)=2n(\mathrm{Cu})$."),
        T("$Q=n(e^-)F=I\Delta t$.", "$Q=n(e^-)F=I\Delta t$."),
      ],
      solution: T(
String.raw`1. Cathode : $\mathrm{Cu^{2+}}+2e^-\rightarrow\mathrm{Cu}$. Anode : $2H_2O\rightarrow O_2+4H^++4e^-$. Bilan : $2\mathrm{Cu^{2+}}+2H_2O\rightarrow2\mathrm{Cu}+O_2+4H^+$.
2. $n(\mathrm{Cu})=\dfrac{2{,}0}{63{,}5}\approx3{,}15\times10^{-2}\ \mathrm{mol}$. $n(e^-)=2n(\mathrm{Cu})\approx6{,}30\times10^{-2}\ \mathrm{mol}$. $Q=n(e^-)F\approx6{,}30\times10^{-2}\times96\,500\approx6\,080\ \mathrm{C}$. $\Delta t=\dfrac{Q}{I}=\dfrac{6080}{3{,}0}\approx2\,027\ \mathrm{s}\approx33{,}8\ \mathrm{min}$.
3. $n(e^-)\approx6{,}30\times10^{-2}\ \mathrm{mol}$.
4. $n(O_2)=\dfrac{n(e^-)}{4}\approx1{,}575\times10^{-2}\ \mathrm{mol}$, donc $V=1{,}575\times10^{-2}\times22{,}4\approx0{,}353\ \mathrm{L}$.
`,
String.raw`1. الكاثود: $\mathrm{Cu^{2+}}+2e^-\rightarrow\mathrm{Cu}$؛ الأنود: $2H_2O\rightarrow O_2+4H^++4e^-$؛ الحصيلة: $2\mathrm{Cu^{2+}}+2H_2O\rightarrow2\mathrm{Cu}+O_2+4H^+$.
2. $n(\mathrm{Cu})\approx3{,}15\times10^{-2}\ \mathrm{mol}$ و$n(e^-)\approx6{,}30\times10^{-2}\ \mathrm{mol}$؛ $Q\approx6\,080\ \mathrm{C}$ و$\Delta t\approx2\,027\ \mathrm{s}\approx33{,}8\ \mathrm{min}$.
3. $n(e^-)\approx6{,}30\times10^{-2}\ \mathrm{mol}$.
4. $n(O_2)=n(e^-)/4\approx1{,}575\times10^{-2}\ \mathrm{mol}$ و$V\approx0{,}353\ \mathrm{L}$.
`
      ),
    },
  },
  {
    slug: "pc-chimie-organique-2bac",
    subject: "pc",
    level: "2bac",
    filieres: PC2,
    easy: {
      title: T("Estérification : équation et produit", "الأسترة: المعادلة والناتج"),
      statement: T(
String.raw`On fait réagir de l'acide éthanoïque $\mathrm{CH_3COOH}$ avec de l'éthanol $\mathrm{CH_3CH_2OH}$.
1. Écrire l'équation de la réaction d'estérification.
2. Nommer l'ester formé et donner sa formule semi-développée.
3. Calculer la masse molaire de l'ester ($C=12$, $H=1$, $O=16\ \mathrm{g/mol}$).
4. Citer deux caractéristiques de l'estérification.`,
String.raw`نجعل حمض الإيثانويك $\mathrm{CH_3COOH}$ يتفاعل مع الإيثانول $\mathrm{CH_3CH_2OH}$.
1. اكتب معادلة تفاعل الأسترة.
2. سمِّ الإستر الناتج وأعط صيغته نصف المنشورة.
3. احسب الكتلة المولية للإستر ($C=12$، $H=1$، $O=16\ \mathrm{g/mol}$).
4. اذكر خاصيتين للأسترة.`
      ),
      hints: [
        T("Acide + alcool $\rightleftharpoons$ ester + eau.", "حمض + كحول $\rightleftharpoons$ إستر + ماء."),
      ],
      solution: T(
String.raw`1. $\mathrm{CH_3COOH+CH_3CH_2OH\rightleftharpoons CH_3COOCH_2CH_3+H_2O}$.
2. L'ester est l'éthanoate d'éthyle, de formule semi-développée $\mathrm{CH_3-COO-CH_2-CH_3}$.
3. Formule $\mathrm{C_4H_8O_2}$ : $M=4\times12+8\times1+2\times16=88\ \mathrm{g/mol}$.
4. La réaction est lente, limitée (équilibre) et catalysée par un acide (par exemple $\mathrm{H_2SO_4}$).
`,
String.raw`1. $\mathrm{CH_3COOH+CH_3CH_2OH\rightleftharpoons CH_3COOCH_2CH_3+H_2O}$.
2. الإستر هو إيثانوات الإيثيل $\mathrm{CH_3-COO-CH_2-CH_3}$.
3. $M=4\times12+8\times1+2\times16=88\ \mathrm{g/mol}$.
4. التفاعل بطيء ومحدود (توازن) ومحفز بحمض.
`
      ),
    },
    medium: {
      title: T("Taux d'avancement et constante d'équilibre", "نسبة التقدم وثابت التوازن"),
      statement: T(
String.raw`On mélange $0{,}50\ \mathrm{mol}$ d'acide éthanoïque et $0{,}50\ \mathrm{mol}$ d'éthanol. À l'équilibre, il s'est formé $0{,}33\ \mathrm{mol}$ d'ester.
1. Dresser le tableau d'avancement de la réaction.
2. Calculer le taux d'avancement final $\tau$.
3. Calculer la constante d'équilibre $K$.
4. Que devient $\tau$ si on ajoute de l'alcool en excès ?
`,
String.raw`نمزج $0{,}50\ \mathrm{mol}$ من حمض الإيثانويك و$0{,}50\ \mathrm{mol}$ من الإيثانول. عند التوازن تكون $0{,}33\ \mathrm{mol}$ من الإستر.
1. أنشئ جدول تقدم التفاعل.
2. احسب نسبة التقدم النهائي $\tau$.
3. احسب ثابت التوازن $K$.
4. ماذا تصبح $\tau$ إذا أضفنا كحولاً زائداً؟
`
      ),
      hints: [
        T("$K=\dfrac{n_{ester}\,n_{eau}}{n_{acide}\,n_{alcool}}$ (les volumes se simplifient).", "$K=\dfrac{n_{ester}\,n_{eau}}{n_{acide}\,n_{alcool}}$."),
      ],
      solution: T(
String.raw`1. État initial : $n_{ac}=n_{alc}=0{,}50$, $n_{ester}=n_{eau}=0$. État d'équilibre : $n_{ac}=n_{alc}=0{,}50-0{,}33=0{,}17$ et $n_{ester}=n_{eau}=0{,}33$.
2. $\tau=\dfrac{x_f}{x_{max}}=\dfrac{0{,}33}{0{,}50}=0{,}66=66\%$.
3. $K=\dfrac{[ester][eau]}{[acide][alcool]}=\dfrac{0{,}33\times0{,}33}{0{,}17\times0{,}17}=\left(\dfrac{0{,}33}{0{,}17}\right)^2\approx3{,}8\approx4$.
4. Ajouter de l'alcool déplace l'équilibre dans le sens direct : $\tau$ augmente (rendement amélioré).
`,
String.raw`1. عند التوازن: $n_{ac}=n_{alc}=0{,}17$ و$n_{ester}=n_{eau}=0{,}33$.
2. $\tau=\dfrac{0{,}33}{0{,}50}=66\%$.
3. $K=\left(\dfrac{0{,}33}{0{,}17}\right)^2\approx3{,}8\approx4$.
4. إضافة كحول زائد تزيح التوازن نحو الاسترة فيزداد $\tau$.
`
      ),
    },
    hard: {
      title: T("Optimisation du rendement d'estérification", "تحسين مردود الأسترة"),
      statement: T(
String.raw`On réalise l'estérification entre $1{,}0\ \mathrm{mol}$ d'acide et $2{,}0\ \mathrm{mol}$ d'alcool. La constante d'équilibre vaut $K=4{,}0$.
1. Pourquoi utilise-t-on généralement un excès d'alcool ?
2. Dresser le tableau d'avancement en fonction de l'avancement $x$ à l'équilibre.
3. Montrer que $x$ vérifie $3x^2-12x+8=0$ et calculer $x$ (racine comprise entre $0$ et $1$).
4. Calculer le rendement de la réaction et comparer à celui obtenu avec des quantités équimolaires ($\tau\approx66\%$).
`,
String.raw`نجري أسترة بين $1{,}0\ \mathrm{mol}$ من الحمض و$2{,}0\ \mathrm{mol}$ من الكحول. ثابت التوازن $K=4{,}0$.
1. لماذا نستعمل عادة كحولاً زائداً؟
2. أنشئ جدول التقدم بدلالة التقدم $x$ عند التوازن.
3. بين أن $x$ يحقق $3x^2-12x+8=0$ واحسب $x$ (الجذر بين $0$ و$1$).
4. احسب مردود التفاعل وقارنه بالمردود المحصل عليه بكميات متساوية ($\tau\approx66\%$).
`
      ),
      hints: [
        T("$K=\dfrac{x^2}{(1-x)(2-x)}=4$.", "$K=\dfrac{x^2}{(1-x)(2-x)}=4$."),
      ],
      solution: T(
String.raw`1. L'alcool en excès déplace l'équilibre dans le sens direct (principe de Le Chatelier) et augmente le rendement en ester.
2. Acide : $1{,}0-x$ ; alcool : $2{,}0-x$ ; ester : $x$ ; eau : $x$.
3. $K=\dfrac{x^2}{(1-x)(2-x)}=4\Rightarrow x^2=4(2-3x+x^2)\Rightarrow 3x^2-12x+8=0$.
$\Delta=144-96=48$, $x=\dfrac{12\pm4\sqrt3}{6}=2\pm\dfrac{2\sqrt3}{3}$. La seule racine dans $]0,1[$ est $x=2-\dfrac{2\sqrt3}{3}\approx0{,}845\ \mathrm{mol}$.
4. Rendement $=\dfrac{x}{1{,}0}\approx84{,}5\%$, supérieur aux $66\%$ du mélange équimolaire : l'excès d'alcool améliore le rendement.
`,
String.raw`1. الكحول الزائد يزيح التوازن نحو الاسترة فترتفع نسبة الإستر.
2. الحمض $1-x$ والكحول $2-x$ والإستر $x$ والماء $x$.
3. $\dfrac{x^2}{(1-x)(2-x)}=4\Rightarrow 3x^2-12x+8=0$ و$x=2-\dfrac{2\sqrt3}{3}\approx0{,}845\ \mathrm{mol}$.
4. المردود $\approx84{,}5\%$ وهو أكبر من $66\%$ للمزيج المتساوي.
`
      ),
    },
  },
  {
    slug: "pc-modulation-amplitude",
    subject: "pc",
    level: "2bac",
    filieres: PCONLY,
    easy: {
      title: T("Principe de la modulation d'amplitude", "مبدأ التضمين في السعة"),
      statement: T(
String.raw`Une station radio émet une porteuse de fréquence $f_p=100\ \mathrm{kHz}$ modulée en amplitude par un signal audio de fréquence $f=2\ \mathrm{kHz}$.
1. Pourquoi ne peut-on pas transmettre directement le signal audio par une antenne de petite taille ?
2. Quelles sont les fréquences des deux bandes latérales ?
3. Calculer la largeur de la bande occupée par le signal modulé.
`,
String.raw`محطة إذاعية تبث حاملة ترددها $f_p=100\ \mathrm{kHz}$ مضمنة في السعة بإشارة صوتية ترددها $f=2\ \mathrm{kHz}$.
1. لماذا لا يمكن إرسال الإشارة الصوتية مباشرة بهوائي صغير؟
2. ما ترددا النطاقين الجانبيين؟
3. احسب عرض النطاق الذي تشغله الإشارة المضمنة.
`
      ),
      hints: [
        T("La modulation crée deux fréquences $f_p-f$ et $f_p+f$.", "التضمين يُنشئ ترددين $f_p-f$ و$f_p+f$."),
      ],
      solution: T(
String.raw`1. Une antenne rayonne efficacement si sa taille est de l'ordre de la longueur d'onde. Pour $f=2\ \mathrm{kHz}$, $\lambda=v/f\approx3\times10^8/2000=150\ \mathrm{km}$ : antenne trop grande. La porteuse à $100\ \mathrm{kHz}$ ($\lambda\approx3\ \mathrm{km}$) est plus adaptée.
2. $f_{b1}=f_p-f=100-2=98\ \mathrm{kHz}$ et $f_{b2}=f_p+f=100+2=102\ \mathrm{kHz}$.
3. Largeur de bande $=f_{b2}-f_{b1}=2f=4\ \mathrm{kHz}$.
`,
String.raw`1. الهوائي الفعّال يجب أن يكون طوله من رتبة طول الموجة؛ عند $2\ \mathrm{kHz}$، $\lambda\approx150\ \mathrm{km}$ وهو كبير جداً.
2. $f_{b1}=98\ \mathrm{kHz}$ و$f_{b2}=102\ \mathrm{kHz}$.
3. عرض النطاق $=2f=4\ \mathrm{kHz}$.
`
      ),
    },
    medium: {
      title: T("Taux de modulation", "نسبة التضمين"),
      statement: T(
String.raw`La tension modulée en amplitude s'écrit $u(t)=U_m(1+m\cos(2\pi ft))\cos(2\pi f_p t)$. La courbe enveloppe présente un maximum $U_{max}=16\ \mathrm{V}$ et un minimum $U_{min}=4\ \mathrm{V}$.
1. Exprimer $U_{max}$ et $U_{min}$ en fonction de $U_m$ et $m$.
2. Calculer $U_m$ et le taux de modulation $m$.
3. Le modulateur fonctionne-t-il dans de bonnes conditions ? Justifier.
4. Calculer l'amplitude de chacune des bandes latérales.
`,
String.raw`التوتر المضمن في السعة يُكتب $u(t)=U_m(1+m\cos(2\pi ft))\cos(2\pi f_p t)$. منحنى الغلاف يعطي قيمة قصوى $U_{max}=16\ \mathrm{V}$ وقيمة دنيا $U_{min}=4\ \mathrm{V}$.
1. عبّر عن $U_{max}$ و$U_{min}$ بدلالة $U_m$ و$m$.
2. احسب $U_m$ ونسبة التضمين $m$.
3. هل يعمل المُضمِّن في شروط جيدة؟ برر.
4. احسب سعة كل نطاق جانبي.
`
      ),
      hints: [
        T("$U_{max}=U_m(1+m)$ et $U_{min}=U_m(1-m)$.", "$U_{max}=U_m(1+m)$ و$U_{min}=U_m(1-m)$."),
        T("$m=\dfrac{U_{max}-U_{min}}{U_{max}+U_{min}}$.", "$m=\dfrac{U_{max}-U_{min}}{U_{max}+U_{min}}$."),
      ],
      solution: T(
String.raw`1. $U_{max}=U_m(1+m)$ (cos $=+1$) et $U_{min}=U_m(1-m)$ (cos $=-1$).
2. $U_m=\dfrac{U_{max}+U_{min}}2=\dfrac{16+4}{2}=10\ \mathrm{V}$. $m=\dfrac{16-4}{16+4}=\dfrac{12}{20}=0{,}6$.
3. $0\le m\le1$ : le signal est modulé sans distorsion (bonne modulation, l'enveloppe reste positive).
4. Chaque bande latérale a une amplitude $\dfrac{mU_m}{2}=\dfrac{0{,}6\times10}{2}=3\ \mathrm{V}$.
`,
String.raw`1. $U_{max}=U_m(1+m)$ و$U_{min}=U_m(1-m)$.
2. $U_m=10\ \mathrm{V}$ و$m=12/20=0{,}6$.
3. $0\le m\le1$ إذن التضمين جيد دون تشوه.
4. سعة كل نطاق جانبي $\dfrac{mU_m}{2}=3\ \mathrm{V}$.
`
      ),
    },
    hard: {
      title: T("Puissance transportée et démodulation", "القدرة المنقولة وفك التضمين"),
      statement: T(
String.raw`Une porteuse d'amplitude $U_m=10\ \mathrm{V}$ et de fréquence $f_p=200\ \mathrm{kHz}$ est modulée par un signal de fréquence $f=1\ \mathrm{kHz}$ avec un taux $m=0{,}5$. Elle alimente une résistance $R=50\ \Omega$.
1. Donner l'expression du signal modulé $u(t)$ et son spectre en fréquences.
2. Expliquer le principe de la démodulation par détection d'enveloppe (diode + circuit RC).
3. Calculer la puissance moyenne totale fournie à $R$ : $P=\dfrac{U_m^2}{2R}\left(1+\dfrac{m^2}{2}\right)$.
4. Calculer le pourcentage de cette puissance contenu dans les bandes latérales.
`,
String.raw`حاملة سعتها $U_m=10\ \mathrm{V}$ وترددها $f_p=200\ \mathrm{kHz}$ مضمنة بإشارة ترددها $f=1\ \mathrm{kHz}$ بنسبة $m=0{,}5$، وهي تغذي مقاومة $R=50\ \Omega$.
1. أعط تعبير الإشارة المضمنة $u(t)$ وطيفها الترددي.
2. اشرح مبدأ فك التضمين بكاشف الغلاف (ثنائي ودارة RC).
3. احسب القدرة المتوسطة الكلية المقدمة لـ$R$: $P=\dfrac{U_m^2}{2R}\left(1+\dfrac{m^2}{2}\right)$.
4. احسب النسبة المئوية لهذه القدرة الموجودة في النطاقين الجانبيين.
`
      ),
      hints: [
        T("Le spectre contient $f_p$, $f_p-f$ et $f_p+f$.", "الطيف يضم $f_p$ و$f_p-f$ و$f_p+f$."),
        T("La détection d'enveloppe utilise la diode pour supprimer une alternance puis le filtre RC pour éliminer la porteuse.", "كشف الغلاف يستعمل الثنائي لإزالة نصف موجة ثم مرشح RC لحذف الحاملة."),
      ],
      solution: T(
String.raw`1. $u(t)=10(1+0{,}5\cos(2\pi\times10^3 t))\cos(2\pi\times2\times10^5 t)$ (en V). Spectre : porteuse à $200\ \mathrm{kHz}$ et bandes latérales à $199\ \mathrm{kHz}$ et $201\ \mathrm{kHz}$.
2. La diode redresse le signal (supprime les alternances négatives). Le condensateur et la résistance forment un filtre passe-bas dont la constante de temps est grande devant la période de la porteuse et petite devant celle de l'enveloppe : le signal de sortie suit l'enveloppe, image du signal audio.
3. $P=\dfrac{10^2}{2\times50}\left(1+\dfrac{0{,}5^2}{2}\right)=1\times(1+0{,}125)=1{,}125\ \mathrm{W}$.
4. La puissance de la porteuse seule est $1\ \mathrm{W}$, celle des bandes latérales est $0{,}125\ \mathrm{W}$. Pourcentage $=\dfrac{0{,}125}{1{,}125}\approx11{,}1\%$.
`,
String.raw`1. $u(t)=10(1+0{,}5\cos(2\pi\times10^3t))\cos(2\pi\times2\times10^5t)$؛ الطيف: $200\ \mathrm{kHz}$ و$199\ \mathrm{kHz}$ و$201\ \mathrm{kHz}$.
2. الثنائي يقوّم الإشارة والمرشح RC يحذف الحاملة فيستخرج الغلاف.
3. $P=1\times(1+0{,}125)=1{,}125\ \mathrm{W}$.
4. نسبة القدرة في النطاقين الجانبيين $\approx11{,}1\%$.
`
      ),
    },
  },
  {
    slug: "pc-chute-frottements-champs",
    subject: "pc",
    level: "2bac",
    filieres: PCONLY,
    easy: {
      title: T("Chute libre verticale", "السقوط الحر العمودي"),
      statement: T(
String.raw`Un corps est lâché sans vitesse initiale d'une hauteur $h=45\ \mathrm{m}$ au-dessus du sol. On néglige les frottements et on prend $g=10\ \mathrm{m/s^2}$.
1. Pourquoi le mouvement est-il uniformément accéléré ?
2. Écrire l'équation horaire de la vitesse et calculer la durée de la chute.
3. Calculer la vitesse à l'arrivée au sol.
`,
String.raw`جسم يُترك يسقط دون سرعة ابتدائية من ارتفاع $h=45\ \mathrm{m}$ فوق سطح الأرض. نهمل الاحتكاك ونأخذ $g=10\ \mathrm{m/s^2}$.
1. لماذا الحركة متسارعة بانتظام؟
2. اكتب المعادلة الزمنية للسرعة واحسب مدة السقوط.
3. احسب السرعة عند الوصول إلى الأرض.
`
      ),
      hints: [
        T("$h=\frac12gt^2$ et $v=gt$.", "$h=\frac12gt^2$ و$v=gt$."),
      ],
      solution: T(
String.raw`1. Seule la force de pesanteur agit : $\vec a=\vec g$ constant, vertical vers le bas.
2. $v=gt$ et $z=\frac12gt^2$ (en prenant l'origine au point de départ, axe vers le bas). Au sol : $45=5t^2\Rightarrow t=3\ \mathrm{s}$.
3. $v=g t=10\times3=30\ \mathrm{m/s}$.
`,
String.raw`1. القوة الوحيدة هي الثقل: $\vec a=\vec g$ ثابت.
2. $v=gt$ و$z=\frac12gt^2$؛ $45=5t^2$ إذن $t=3\ \mathrm{s}$.
3. $v=gt=30\ \mathrm{m/s}$.
`
      ),
    },
    medium: {
      title: T("Projectile lancé obliquement", "قذيفة مقذوفة بزاوية"),
      statement: T(
String.raw`Un projectile est lancé depuis le sol avec une vitesse $v_0=20\ \mathrm{m/s}$ et un angle $\alpha=30°$ par rapport à l'horizontale ($g=10\ \mathrm{m/s^2}$, pas de frottements).
1. Établir les équations horaires $x(t)$ et $y(t)$.
2. Calculer la durée du vol et la portée horizontale.
3. Calculer la hauteur maximale.
`,
String.raw`تُقذف قذيفة من الأرض بسرعة $v_0=20\ \mathrm{m/s}$ وزاوية $\alpha=30°$ مع الأفق ($g=10\ \mathrm{m/s^2}$، دون احتكاك).
1. أنشئ المعادلات الزمنية $x(t)$ و$y(t)$.
2. احسب مدة الطيران والمدى الأفقي.
3. احسب أقصى ارتفاع.
`
      ),
      hints: [
        T("$v_{0x}=v_0\cos\alpha$ et $v_{0y}=v_0\sin\alpha$.", "$v_{0x}=v_0\cos\alpha$ و$v_{0y}=v_0\sin\alpha$."),
        T("Hauteur maximale atteinte quand $v_y=0$.", "أقصى ارتفاع يُبلغ عندما $v_y=0$."),
      ],
      solution: T(
String.raw`1. $v_{0x}=20\cos30°=10\sqrt3\approx17{,}32\ \mathrm{m/s}$ et $v_{0y}=20\sin30°=10\ \mathrm{m/s}$. Donc $x(t)=10\sqrt3\,t$ et $y(t)=-5t^2+10t$.
2. $y(t)=0\iff t(-5t+10)=0\Rightarrow t_v=2\ \mathrm{s}$. Portée $x=10\sqrt3\times2=20\sqrt3\approx34{,}6\ \mathrm{m}$.
3. $v_y=0\Rightarrow t=1\ \mathrm{s}$ et $y_{max}=y(1)=-5+10=5\ \mathrm{m}$.
`,
String.raw`1. $v_{0x}\approx17{,}32\ \mathrm{m/s}$ و$v_{0y}=10\ \mathrm{m/s}$؛ $x(t)=17{,}32t$ و$y(t)=-5t^2+10t$.
2. $y=0$ يعطي $t_v=2\ \mathrm{s}$ والمدى $x\approx34{,}6\ \mathrm{m}$.
3. $y_{max}=5\ \mathrm{m}$ عند $t=1\ \mathrm{s}$.
`
      ),
    },
    hard: {
      title: T("Déviation d'un électron dans un champ uniforme", "انحراف إلكترون في مجال منتظم"),
      statement: T(
String.raw`Un électron de charge $q=-e=-1{,}6\times10^{-19}\ \mathrm{C}$ et de masse $m=9{,}1\times10^{-31}\ \mathrm{kg}$ pénètre avec la vitesse horizontale $v_0=1{,}0\times10^7\ \mathrm{m/s}$ entre deux plaques parallèles distantes de $d$ et de longueur $L=10\ \mathrm{cm}$. Le champ électrique est uniforme, vertical, d'intensité $E=2{,}0\times10^3\ \mathrm{V/m}$.
1. Justifier que le poids de l'électron est négligeable devant la force électrique.
2. Calculer l'accélération $a$ de l'électron.
3. Calculer la durée $t$ de la traversée des plaques et la déviation verticale $y$ à la sortie.
4. Calculer la composante verticale $v_y$ de la vitesse à la sortie.
`,
String.raw`إلكترون شحنته $q=-e=-1{,}6\times10^{-19}\ \mathrm{C}$ وكتلته $m=9{,}1\times10^{-31}\ \mathrm{kg}$ يدخل بسرعة أفقية $v_0=1{,}0\times10^7\ \mathrm{m/s}$ بين لوحين متوازيين طولهما $L=10\ \mathrm{cm}$. المجال الكهربائي منتظم وعمودي شدته $E=2{,}0\times10^3\ \mathrm{V/m}$.
1. برر أن وزن الإلكترون مهمل أمام القوة الكهربائية.
2. احسب تسارع الإلكترون $a$.
3. احسب مدة عبور اللوحين والانحراف العمودي $y$ عند الخروج.
4. احسب المركبة العمودية $v_y$ للسرعة عند الخروج.
`
      ),
      hints: [
        T("Force électrique $F=eE$ ; comparer à $mg$.", "القوة الكهربائية $F=eE$؛ قارنها بـ$mg$."),
        T("Mouvement horizontal uniforme et vertical uniformément accéléré.", "حركة أفقية منتظمة وحركة عمودية متسارعة بانتظام."),
      ],
      solution: T(
String.raw`1. $F=eE=1{,}6\times10^{-19}\times2{,}0\times10^3=3{,}2\times10^{-16}\ \mathrm{N}$ et $P=mg\approx9{,}1\times10^{-31}\times10=9{,}1\times10^{-30}\ \mathrm{N}$ : $P\ll F$, le poids est négligeable.
2. $a=\dfrac{eE}{m}=\dfrac{3{,}2\times10^{-16}}{9{,}1\times10^{-31}}\approx3{,}5\times10^{14}\ \mathrm{m/s^2}$.
3. Sur $(Ox)$ uniforme : $t=\dfrac{L}{v_0}=\dfrac{0{,}10}{1{,}0\times10^7}=1{,}0\times10^{-8}\ \mathrm{s}$. Sur $(Oy)$, en prenant $v_{0y}=0$ : $y=\dfrac12at^2=\dfrac12\times3{,}5\times10^{14}\times(1{,}0\times10^{-8})^2\approx1{,}76\times10^{-2}\ \mathrm{m}=1{,}76\ \mathrm{cm}$.
4. $v_y=at\approx3{,}5\times10^{14}\times1{,}0\times10^{-8}=3{,}5\times10^{6}\ \mathrm{m/s}$.
`,
String.raw`1. $F=eE=3{,}2\times10^{-16}\ \mathrm{N}$ و$P\approx9{,}1\times10^{-30}\ \mathrm{N}$ إذن $P\ll F$.
2. $a=\dfrac{eE}{m}\approx3{,}5\times10^{14}\ \mathrm{m/s^2}$.
3. $t=\dfrac{L}{v_0}=1{,}0\times10^{-8}\ \mathrm{s}$ و$y=\dfrac12at^2\approx1{,}76\ \mathrm{cm}$.
4. $v_y=at\approx3{,}5\times10^{6}\ \mathrm{m/s}$.
`
      ),
    },
  },
  {
    slug: "pc-mole",
    subject: "pc",
    level: "1bac",
    filieres: PC1,
    easy: {
      title: T("Quantité de matière et nombre d'entités", "كمية المادة وعدد الأفراد"),
      statement: T(
String.raw`On donne $N_A=6{,}02\times10^{23}\ \mathrm{mol^{-1}}$, $M(H)=1$, $M(O)=16\ \mathrm{g/mol}$.
1. Calculer la quantité de matière contenue dans $36\ \mathrm{g}$ d'eau.
2. Calculer le nombre de molécules d'eau correspondant.
3. Calculer le volume occupé par $0{,}50\ \mathrm{mol}$ de dioxyde de carbone dans les conditions standards ($V_m=22{,}4\ \mathrm{L/mol}$).
`,
String.raw`نعطي $N_A=6{,}02\times10^{23}\ \mathrm{mol^{-1}}$، $M(H)=1$، $M(O)=16\ \mathrm{g/mol}$.
1. احسب كمية المادة الموجودة في $36\ \mathrm{g}$ من الماء.
2. احسب عدد جزيئات الماء الموافق.
3. احسب الحجم الذي تشغله $0{,}50\ \mathrm{mol}$ من ثنائي أكسيد الكربون في الشروط المعيارية ($V_m=22{,}4\ \mathrm{L/mol}$).
`
      ),
      hints: [
        T("$n=m/M$, $N=nN_A$, $V=nV_m$.", "$n=m/M$، $N=nN_A$، $V=nV_m$."),
      ],
      solution: T(
String.raw`1. $M(H_2O)=2\times1+16=18\ \mathrm{g/mol}$, donc $n=\dfrac{m}{M}=\dfrac{36}{18}=2{,}0\ \mathrm{mol}$.
2. $N=nN_A=2{,}0\times6{,}02\times10^{23}=1{,}204\times10^{24}$ molécules.
3. $V=nV_m=0{,}50\times22{,}4=11{,}2\ \mathrm{L}$.
`,
String.raw`1. $M(H_2O)=18\ \mathrm{g/mol}$ إذن $n=36/18=2{,}0\ \mathrm{mol}$.
2. $N=nN_A=1{,}204\times10^{24}$ جزيئة.
3. $V=nV_m=11{,}2\ \mathrm{L}$.
`
      ),
    },
    medium: {
      title: T("Solution et dilution", "المحلول والتخفيف"),
      statement: T(
String.raw`On dissout $5{,}85\ \mathrm{g}$ de chlorure de sodium $\mathrm{NaCl}$ dans de l'eau pour obtenir $500\ \mathrm{mL}$ de solution. On donne $M(\mathrm{NaCl})=58{,}5\ \mathrm{g/mol}$.
1. Calculer la quantité de matière de $\mathrm{NaCl}$ dissoute.
2. Calculer la concentration molaire $C_1$ de la solution obtenue.
3. On prélève $V_1=10{,}0\ \mathrm{mL}$ de cette solution et on la dilue pour obtenir $100\ \mathrm{mL}$. Calculer la concentration $C_2$ de la solution diluée.
4. Calculer le volume de la solution initiale nécessaire pour préparer $250\ \mathrm{mL}$ de solution à $0{,}050\ \mathrm{mol/L}$.
`,
String.raw`نذيب $5{,}85\ \mathrm{g}$ من كلوريد الصوديوم $\mathrm{NaCl}$ في الماء للحصول على $500\ \mathrm{mL}$ من المحلول. نعطي $M(\mathrm{NaCl})=58{,}5\ \mathrm{g/mol}$.
1. احسب كمية مادة $\mathrm{NaCl}$ المذابة.
2. احسب التركيز المولي $C_1$ للمحلول الناتج.
3. نأخذ $V_1=10{,}0\ \mathrm{mL}$ من هذا المحلول ونخففه للحصول على $100\ \mathrm{mL}$. احسب تركيز المحلول المخفف $C_2$.
4. احسب حجم المحلول الأولي اللازم لتحضير $250\ \mathrm{mL}$ من محلول تركيزه $0{,}050\ \mathrm{mol/L}$.
`
      ),
      hints: [
        T("$C=n/V$ et la dilution conserve la quantité de matière : $C_1V_1=C_2V_2$.", "$C=n/V$ والتخفيف يحفظ كمية المادة: $C_1V_1=C_2V_2$."),
      ],
      solution: T(
String.raw`1. $n=\dfrac{m}{M}=\dfrac{5{,}85}{58{,}5}=0{,}10\ \mathrm{mol}$.
2. $V=0{,}500\ \mathrm{L}$, donc $C_1=\dfrac{n}{V}=\dfrac{0{,}10}{0{,}500}=0{,}20\ \mathrm{mol/L}$.
3. $C_1V_1=C_2V_2\Rightarrow C_2=\dfrac{0{,}20\times10{,}0}{100}=0{,}020\ \mathrm{mol/L}$.
4. $C_1V_1'=C_3V_3\Rightarrow V_1'=\dfrac{0{,}050\times250}{0{,}20}=62{,}5\ \mathrm{mL}$.
`,
String.raw`1. $n=m/M=0{,}10\ \mathrm{mol}$.
2. $C_1=n/V=0{,}20\ \mathrm{mol/L}$.
3. $C_2=\dfrac{C_1V_1}{V_2}=0{,}020\ \mathrm{mol/L}$.
4. $V_1'=\dfrac{C_3V_3}{C_1}=62{,}5\ \mathrm{mL}$.
`
      ),
    },
    hard: {
      title: T("Combustion du méthane et réactif limitant", "احتراق الميثان والمتفاعل المحد"),
      statement: T(
String.raw`On fait brûler $8{,}0\ \mathrm{g}$ de méthane $\mathrm{CH_4}$ avec $0{,}75\ \mathrm{mol}$ de dioxygène selon $\mathrm{CH_4+2O_2\rightarrow CO_2+2H_2O}$. On donne $M(\mathrm{CH_4})=16$ et $M(\mathrm{H_2O})=18\ \mathrm{g/mol}$.
1. Calculer la quantité initiale de méthane.
2. Dresser le tableau d'avancement.
3. Déterminer le réactif limitant et l'avancement maximal.
4. Calculer la masse de méthane restante et le volume de $\mathrm{CO_2}$ formé dans les conditions standards ($V_m=22{,}4\ \mathrm{L/mol}$).
`,
String.raw`نحرق $8{,}0\ \mathrm{g}$ من الميثان $\mathrm{CH_4}$ مع $0{,}75\ \mathrm{mol}$ من ثنائي الأكسجين حسب $\mathrm{CH_4+2O_2\rightarrow CO_2+2H_2O}$. نعطي $M(\mathrm{CH_4})=16$ و$M(\mathrm{H_2O})=18\ \mathrm{g/mol}$.
1. احسب كمية الميثان الابتدائية.
2. أنشئ جدول التقدم.
3. حدد المتفاعل المحد والتقدم الأقصى.
4. احسب كتلة الميثان المتبقية وحجم $\mathrm{CO_2}$ المتكون في الشروط المعيارية ($V_m=22{,}4\ \mathrm{L/mol}$).
`
      ),
      hints: [
        T("Tableau : $n(\mathrm{CH_4})=0{,}50-x$, $n(\mathrm{O_2})=0{,}75-2x$.", "الجدول: $n(\mathrm{CH_4})=0{,}50-x$ و$n(\mathrm{O_2})=0{,}75-2x$."),
      ],
      solution: T(
String.raw`1. $n_0(\mathrm{CH_4})=\dfrac{8{,}0}{16}=0{,}50\ \mathrm{mol}$.
2. État initial : $0{,}50$ et $0{,}75$ (produits $0$) ; en cours : $0{,}50-x$, $0{,}75-2x$, $x$ et $2x$.
3. Limite si $\mathrm{CH_4}$ limitant : $x=0{,}50$ ; si $\mathrm{O_2}$ limitant : $x=0{,}75/2=0{,}375$. Le plus petit est $0{,}375$ : $\mathrm{O_2}$ est limitant et $x_{max}=0{,}375\ \mathrm{mol}$.
4. $n(\mathrm{CH_4})_{restant}=0{,}50-0{,}375=0{,}125\ \mathrm{mol}$, soit $m=0{,}125\times16=2{,}0\ \mathrm{g}$. $n(\mathrm{CO_2})=x_{max}=0{,}375\ \mathrm{mol}$, donc $V=0{,}375\times22{,}4=8{,}4\ \mathrm{L}$. (On forme aussi $0{,}75\ \mathrm{mol}$ d'eau, soit $13{,}5\ \mathrm{g}$.)
`,
String.raw`1. $n_0(\mathrm{CH_4})=0{,}50\ \mathrm{mol}$.
2. أثناء التفاعل: $n(\mathrm{CH_4})=0{,}50-x$ و$n(\mathrm{O_2})=0{,}75-2x$.
3. $\mathrm{O_2}$ محدد لأن $0{,}75/2=0{,}375<0{,}50$؛ إذن $x_{max}=0{,}375\ \mathrm{mol}$.
4. يبقى $0{,}125\ \mathrm{mol}$ من الميثان أي $2{,}0\ \mathrm{g}$؛ $V(\mathrm{CO_2})=8{,}4\ \mathrm{L}$.
`
      ),
    },
  },
  {
    slug: "pc-force-equilibre",
    subject: "pc",
    level: "1bac",
    filieres: PC1,
    easy: {
      title: T("Résultante de deux forces", "محصلة قوتين"),
      statement: T(
String.raw`Un solide ponctuel est soumis à deux forces $\vec F_1$ et $\vec F_2$ perpendiculaires, de valeurs $F_1=3\ \mathrm{N}$ et $F_2=4\ \mathrm{N}$.
1. Faire un schéma des deux forces.
2. Calculer la valeur de la résultante $\vec F=\vec F_1+\vec F_2$.
3. Calculer l'angle $\alpha$ que fait $\vec F$ avec $\vec F_1$.
`,
String.raw`جسم نقطي يخضع لقوتين $\vec F_1$ و$\vec F_2$ متعامدتين شدتاهما $F_1=3\ \mathrm{N}$ و$F_2=4\ \mathrm{N}$.
1. أنجز رسمًا للقوتين.
2. احسب شدة المحصلة $\vec F=\vec F_1+\vec F_2$.
3. احسب الزاوية $\alpha$ بين $\vec F$ و$\vec F_1$.
`
      ),
      hints: [
        T("Théorème de Pythagore pour deux forces perpendiculaires.", "نظرية فيتاغورس لقوتين متعامدتين."),
      ],
      solution: T(
String.raw`1. Schéma : $\vec F_1$ horizontal, $\vec F_2$ vertical, $\vec F$ diagonale.
2. $F=\sqrt{F_1^2+F_2^2}=\sqrt{3^2+4^2}=\sqrt{25}=5\ \mathrm{N}$.
3. $\cos\alpha=\dfrac{F_1}{F}=\dfrac35=0{,}6\Rightarrow\alpha\approx53{,}1°$.
`,
String.raw`1. رسم: $\vec F_1$ أفقي و$\vec F_2$ عمودي و$\vec F$ قطري.
2. $F=\sqrt{3^2+4^2}=5\ \mathrm{N}$.
3. $\cos\alpha=3/5=0{,}6$ إذن $\alpha\approx53{,}1°$.
`
      ),
    },
    medium: {
      title: T("Équilibre d'un corps suspendu", "توازن جسم معلق"),
      statement: T(
String.raw`Un solide de masse $m=2{,}0\ \mathrm{kg}$ est suspendu au point $O$ par deux fils symétriques. Chaque fil fait un angle de $30°$ avec la verticale. On prend $g=10\ \mathrm{N/kg}$.
1. Faire le bilan des forces agissant sur le solide.
2. Écrire la condition d'équilibre.
3. En projetant sur les axes, calculer la tension $T$ de chaque fil.
4. Calculer la tension dans le cas où un seul fil vertical supporte le solide.
`,
String.raw`جسم كتلته $m=2{,}0\ \mathrm{kg}$ معلق بنقطتين بواسطة خيطين متماثلين، كل خيط يصنع زاوية $30°$ مع الشاقول. نأخذ $g=10\ \mathrm{N/kg}$.
1. اذكر القوى المؤثرة على الجسم.
2. اكتب شرط التوازن.
3. بالاسقاط على المحاور، احسب توتر كل خيط $T$.
4. احسب التوتر في حالة خيط واحد عمودي يحمل الجسم.
`
      ),
      hints: [
        T("Par symétrie, les composantes horizontales s'annulent : $2T\cos30°=P$.", "بالتناظر تنعدم المركبتان الأفقيتان: $2T\cos30°=P$."),
      ],
      solution: T(
String.raw`1. Forces : poids $\vec P$ vertical vers le bas et deux tensions $\vec T_1$, $\vec T_2$ le long des fils.
2. Équilibre : $\vec P+\vec T_1+\vec T_2=\vec 0$.
3. $P=mg=2{,}0\times10=20\ \mathrm{N}$. Sur la verticale : $2T\cos30°=P\Rightarrow T=\dfrac{P}{2\cos30°}=\dfrac{20}{2\times0{,}866}\approx11{,}5\ \mathrm{N}$.
4. Un seul fil vertical : $T'=P=20\ \mathrm{N}$. (La suspension par deux fils inclinés augmente la tension dans chaque fil.)
`,
String.raw`1. القوى: الثقل $\vec P$ وتوترا الخيطين $\vec T_1$ و$\vec T_2$.
2. شرط التوازن: $\vec P+\vec T_1+\vec T_2=\vec 0$.
3. $P=20\ \mathrm{N}$؛ على الشاقول $2T\cos30°=P$ إذن $T\approx11{,}5\ \mathrm{N}$.
4. خيط عمودي واحد: $T'=P=20\ \mathrm{N}$.
`
      ),
    },
    hard: {
      title: T("Équilibre sur un plan incliné", "التوازن على مستوى مائل"),
      statement: T(
String.raw`Un solide de masse $m=5{,}0\ \mathrm{kg}$ repose sur un plan incliné d'angle $\alpha=30°$. On prend $g=10\ \mathrm{N/kg}$.
1. Faire le bilan des forces et représenter-les.
2. Calculer la valeur de la composante du poids parallèle au plan et celle perpendiculaire au plan.
3. Le solide est maintenu en équilibre par un fil parallèle au plan sans frottement. Calculer la tension du fil.
4. En l'absence de fil, calculer le coefficient de frottement minimal $\mu$ permettant l'équilibre.
`,
String.raw`جسم كتلته $m=5{,}0\ \mathrm{kg}$ يوجد على مستوى مائل بزاوية $\alpha=30°$. نأخذ $g=10\ \mathrm{N/kg}$.
1. اذكر القوى ومثلها.
2. احسب مركبة الوزن الموازية للمستوى والعمودية عليه.
3. يُحفظ الجسم في توازن بخيط موازٍ للمستوى دون احتكاك. احسب توتر الخيط.
4. في غياب الخيط، احسب معامل الاحتكاك الأدنى $\mu$ الذي يحقق التوازن.
`
      ),
      hints: [
        T("$P_{\parallel}=mg\sin\alpha$ et $P_{\perp}=mg\cos\alpha$.", "$P_{\parallel}=mg\sin\alpha$ و$P_{\perp}=mg\cos\alpha$."),
        T("À la limite d'équilibre : $f=\mu R_N$ avec $R_N=mg\cos\alpha$.", "عند حد التوازن: $f=\mu R_N$ مع $R_N=mg\cos\alpha$."),
      ],
      solution: T(
String.raw`1. Forces : poids $\vec P$, réaction normale $\vec R_N$ perpendiculaire au plan et, éventuellement, tension ou frottement.
2. $P=mg=50\ \mathrm{N}$. $P_{\parallel}=P\sin30°=25\ \mathrm{N}$ ; $P_{\perp}=P\cos30°\approx43{,}3\ \mathrm{N}$.
3. Sans frottement, la tension équilibre $P_{\parallel}$ : $T=25\ \mathrm{N}$.
4. $R_N=P_{\perp}\approx43{,}3\ \mathrm{N}$. Il faut $f=P_{\parallel}=25\ \mathrm{N}$, donc $\mu_{min}=\dfrac{f}{R_N}=\tan30°\approx0{,}58$.
`,
String.raw`1. القوى: الثقل $\vec P$ ورد الفعل العمودي $\vec R_N$ وربما التوتر أو الاحتكاك.
2. $P=50\ \mathrm{N}$؛ $P_{\parallel}=25\ \mathrm{N}$ و$P_{\perp}\approx43{,}3\ \mathrm{N}$.
3. دون احتكاك: $T=P_{\parallel}=25\ \mathrm{N}$.
4. $R_N\approx43{,}3\ \mathrm{N}$ و$f=25\ \mathrm{N}$ إذن $\mu_{min}=\tan30°\approx0{,}58$.
`
      ),
    },
  },
  {
    slug: "pc-cc-rotation-travail",
    subject: "pc",
    level: "1bac",
    filieres: PC1,
    easy: {
      title: T("Rotation d'un solide autour d'un axe fixe", "دوران جسم صلب حول محور ثابت"),
      statement: T(
String.raw`Un cylindre de moment d'inertie $I=0{,}50\ \mathrm{kg\,m^2}$ tourne autour d'un axe fixe. À partir de $t=0$, il est soumis à un couple moteur de moment $M=2{,}0\ \mathrm{N\,m}$ ; les frottements sont négligés.
1. Appliquer le théorème du moment cinétique et calculer l'accélération angulaire $\alpha$.
2. Calculer la vitesse angulaire à $t=3{,}0\ \mathrm{s}$ (à partir du repos).
3. Calculer l'angle parcouru et le nombre de tours correspondant.
`,
String.raw`أسطوانة عزم قصورها $I=0{,}50\ \mathrm{kg\,m^2}$ تدور حول محور ثابت. انطلاقاً من $t=0$ تخضع لمزدوجة محرك عزومها $M=2{,}0\ \mathrm{N\,m}$ مع إهمال الاحتكاك.
1. طبق مبرهنة العزم الحركي واحسب التسارع الزاوي $\alpha$.
2. احسب السرعة الزاوية عند $t=3{,}0\ \mathrm{s}$ انطلاقاً من السكون.
3. احسب الزاوية المقطوعة وعدد الدورات الموافق.
`
      ),
      hints: [
        T("$M=I\alpha$ et $\omega=\alpha t$.", "$M=I\alpha$ و$\omega=\alpha t$."),
      ],
      solution: T(
String.raw`1. $\alpha=\dfrac{M}{I}=\dfrac{2{,}0}{0{,}50}=4{,}0\ \mathrm{rad/s^2}$.
2. $\omega=\alpha t=4{,}0\times3{,}0=12\ \mathrm{rad/s}$.
3. $\theta=\dfrac12\alpha t^2=\dfrac12\times4{,}0\times9{,}0=18\ \mathrm{rad}$, soit $\dfrac{18}{2\pi}\approx2{,}86$ tours.
`,
String.raw`1. $\alpha=\dfrac{M}{I}=4{,}0\ \mathrm{rad/s^2}$.
2. $\omega=\alpha t=12\ \mathrm{rad/s}$.
3. $\theta=\dfrac12\alpha t^2=18\ \mathrm{rad}\approx2{,}86$ دورة.
`
      ),
    },
    medium: {
      title: T("Énergie cinétique de rotation", "الطاقة الحركية للدوران"),
      statement: T(
String.raw`Un volant d'inertie de moment $I=0{,}20\ \mathrm{kg\,m^2}$ tourne à la vitesse angulaire $\omega=10\ \mathrm{rad/s}$.
1. Calculer son énergie cinétique de rotation.
2. Calculer le travail des forces de frottement nécessaire pour l'arrêter.
3. Le frottement exerce un couple de moment constant $M_f=0{,}40\ \mathrm{N\,m}$. Calculer l'angle parcouru avant l'arrêt.
4. Calculer la durée de l'arrêt.
`,
String.raw`دولاب عزم قصوره $I=0{,}20\ \mathrm{kg\,m^2}$ يدور بسرعة زاوية $\omega=10\ \mathrm{rad/s}$.
1. احسب طاقته الحركية للدوران.
2. احسب شغل قوى الاحتكاك اللازم لإيقافه.
3. يؤثر الاحتكاك بمزدوجة عزومها ثابت $M_f=0{,}40\ \mathrm{N\,m}$. احسب الزاوية المقطوعة قبل التوقف.
4. احسب مدة التوقف.
`
      ),
      hints: [
        T("$E_c=\dfrac12I\omega^2$ et $W_{frott}=-E_c$.", "$E_c=\dfrac12I\omega^2$ و$W_{frott}=-E_c$."),
        T("$W=M_f\theta$ en valeur absolue.", "$W=M_f\theta$ بالقيمة المطلقة."),
      ],
      solution: T(
String.raw`1. $E_c=\dfrac12I\omega^2=\dfrac12\times0{,}20\times10^2=10\ \mathrm{J}$.
2. Le théorème de l'énergie cinétique donne $W_f=-E_c=-10\ \mathrm{J}$.
3. $|W_f|=M_f\theta\Rightarrow\theta=\dfrac{10}{0{,}40}=25\ \mathrm{rad}$.
4. Décélération $\alpha=\dfrac{M_f}{I}=\dfrac{0{,}40}{0{,}20}=2{,}0\ \mathrm{rad/s^2}$. $\omega=\omega_0-\alpha t=0\Rightarrow t=\dfrac{10}{2{,}0}=5{,}0\ \mathrm{s}$.
`,
String.raw`1. $E_c=\dfrac12I\omega^2=10\ \mathrm{J}$.
2. $W_f=-10\ \mathrm{J}$.
3. $\theta=\dfrac{10}{0{,}40}=25\ \mathrm{rad}$.
4. $\alpha=2{,}0\ \mathrm{rad/s^2}$ و$t=5{,}0\ \mathrm{s}$.
`
      ),
    },
    hard: {
      title: T("Poulie et masse suspendue", "بكرة وكتلة معلقة"),
      statement: T(
String.raw`Une poulie homogène de moment d'inertie $I=0{,}050\ \mathrm{kg\,m^2}$ et de rayon $R=0{,}10\ \mathrm{m}$ tourne sans frottement autour de son axe. Un fil inextensible, de masse négligeable, est enroulé sur la poulie et porte une masse $m=1{,}0\ \mathrm{kg}$. On prend $g=10\ \mathrm{m/s^2}$.
1. Écrire la relation entre l'accélération $a$ de la masse et l'accélération angulaire $\alpha$ de la poulie.
2. Appliquer la relation fondamentale de la dynamique à la masse et la relation du moment cinétique à la poulie.
3. Calculer $a$, $\alpha$ et la tension $T$ du fil.
4. Calculer la vitesse de la masse et la hauteur descendue au bout de $2{,}0\ \mathrm{s}$.
`,
String.raw`بكرة متجانسة عزم قصورها $I=0{,}050\ \mathrm{kg\,m^2}$ ونصف قطرها $R=0{,}10\ \mathrm{m}$ تدور دون احتكاك حول محورها. خيط غير قابل للتمدد مهمل الكتلة ملفوف على البكرة ويحمل كتلة $m=1{,}0\ \mathrm{kg}$. نأخذ $g=10\ \mathrm{m/s^2}$.
1. اكتب العلاقة بين تسارع الكتلة $a$ والتسارع الزاوي للبكرة $\alpha$.
2. طبق العلاقة الأساسية للتحريك على الكتلة وعلاقة العزم الحركي على البكرة.
3. احسب $a$ و$\alpha$ وتوتر الخيط $T$.
4. احسب سرعة الكتلة والارتفاع المقطوع بعد $2{,}0\ \mathrm{s}$.
`
      ),
      hints: [
        T("Pour la masse : $mg-T=ma$ ; pour la poulie : $TR=I\alpha$.", "للکتلة: $mg-T=ma$؛ للبكرة: $TR=I\alpha$."),
        T("$a=R\alpha$.", "$a=R\alpha$."),
      ],
      solution: T(
String.raw`1. Le fil ne glisse pas : $a=R\alpha$.
2. Masse : $mg-T=ma$. Poulie : $TR=I\alpha=I\dfrac{a}{R}$, donc $T=\dfrac{Ia}{R^2}$.
3. En remplaçant : $mg-\dfrac{Ia}{R^2}=ma\Rightarrow a=\dfrac{mg}{m+I/R^2}=\dfrac{1{,}0\times10}{1{,}0+0{,}050/0{,}01}=\dfrac{10}{6{,}0}\approx1{,}67\ \mathrm{m/s^2}$.
$\alpha=\dfrac{a}{R}\approx16{,}7\ \mathrm{rad/s^2}$ et $T=\dfrac{Ia}{R^2}=\dfrac{0{,}050\times1{,}67}{0{,}01}\approx8{,}33\ \mathrm{N}$.
4. $v=at\approx1{,}67\times2{,}0=3{,}33\ \mathrm{m/s}$ ; $h=\dfrac12at^2=\dfrac12\times1{,}67\times4{,}0\approx3{,}33\ \mathrm{m}$.
`,
String.raw`1. $a=R\alpha$.
2. للكتلة $mg-T=ma$ وللبكرة $TR=I\alpha=I\dfrac{a}{R}$ إذن $T=\dfrac{Ia}{R^2}$.
3. $a=\dfrac{mg}{m+I/R^2}\approx1{,}67\ \mathrm{m/s^2}$؛ $\alpha\approx16{,}7\ \mathrm{rad/s^2}$ و$T\approx8{,}33\ \mathrm{N}$.
4. $v=at\approx3{,}33\ \mathrm{m/s}$ و$h=\dfrac12at^2\approx3{,}33\ \mathrm{m}$.
`
      ),
    },
  },
  {
    slug: "pc-cc-energie",
    subject: "pc",
    level: "1bac",
    filieres: PC1,
    easy: {
      title: T("Énergie cinétique et travail de freinage", "الطاقة الحركية وشغل التوقف"),
      statement: T(
String.raw`Une voiture de masse $m=1000\ \mathrm{kg}$ roule sur une route horizontale à la vitesse $v=20\ \mathrm{m/s}$. Elle freine et s'arrête après une distance $d=50\ \mathrm{m}$.
1. Calculer son énergie cinétique initiale.
2. En appliquant le théorème de l'énergie cinétique, calculer le travail de la force de freinage.
3. En déduire la valeur de la force de freinage supposée constante.
`,
String.raw`سيارة كتلتها $m=1000\ \mathrm{kg}$ تسير على طريق أفقي بسرعة $v=20\ \mathrm{m/s}$. تفرمل وتتوقف بعد مسافة $d=50\ \mathrm{m}$.
1. احسب طاقتها الحركية الابتدائية.
2. بتطبيق مبرهنة الطاقة الحركية، احسب شغل قوة الفرملة.
3. استنتج شدة قوة الفرملة المفترضة ثابتة.
`
      ),
      hints: [
        T("$E_c=\frac12mv^2$ et $\Delta E_c=W$.", "$E_c=\frac12mv^2$ و$\Delta E_c=W$."),
      ],
      solution: T(
String.raw`1. $E_c=\dfrac12mv^2=\dfrac12\times1000\times20^2=2{,}0\times10^5\ \mathrm{J}$.
2. $\Delta E_c=0-E_c=W_f\Rightarrow W_f=-2{,}0\times10^5\ \mathrm{J}$.
3. $|W_f|=Fd\Rightarrow F=\dfrac{2{,}0\times10^5}{50}=4{,}0\times10^3\ \mathrm{N}$.
`,
String.raw`1. $E_c=\dfrac12mv^2=2{,}0\times10^5\ \mathrm{J}$.
2. $W_f=-E_c=-2{,}0\times10^5\ \mathrm{J}$.
3. $F=\dfrac{|W_f|}{d}=4{,}0\times10^3\ \mathrm{N}$.
`
      ),
    },
    medium: {
      title: T("Conservation de l'énergie mécanique", "انحفاظ الطاقة الميكانيكية"),
      statement: T(
String.raw`Une balle de masse $m=0{,}20\ \mathrm{kg}$ est lâchée sans vitesse d'une hauteur $h=5{,}0\ \mathrm{m}$ au-dessus du sol. Les frottements sont négligés et $g=10\ \mathrm{m/s^2}$.
1. Calculer l'énergie potentielle de pesanteur initiale (référence au sol).
2. Écrire la conservation de l'énergie mécanique et calculer la vitesse au sol.
3. Calculer la vitesse de la balle lorsqu'elle se trouve à la hauteur $z=2{,}0\ \mathrm{m}$.
`,
String.raw`كرة كتلتها $m=0{,}20\ \mathrm{kg}$ تُترك تسقط دون سرعة من ارتفاع $h=5{,}0\ \mathrm{m}$ فوق الأرض. نهمل الاحتكاك ونأخذ $g=10\ \mathrm{m/s^2}$.
1. احسب طاقة الوضع الثقالية الابتدائية (المرجع الأرض).
2. اكتب انحفاظ الطاقة الميكانيكية واحسب السرعة عند الأرض.
3. احسب سرعة الكرة عندما تكون على الارتفاع $z=2{,}0\ \mathrm{m}$.
`
      ),
      hints: [
        T("$E_m=E_{pp}+E_c=\mathrm{constante}$.", "$E_m=E_{pp}+E_c=\mathrm{ثابت}$."),
      ],
      solution: T(
String.raw`1. $E_{pp}=mgh=0{,}20\times10\times5{,}0=10\ \mathrm{J}$.
2. $E_m=10\ \mathrm{J}$ constant. Au sol $E_{pp}=0$, donc $\dfrac12mv^2=10\Rightarrow v=\sqrt{\dfrac{2\times10}{0{,}20}}=\sqrt{100}=10\ \mathrm{m/s}$.
3. À $z=2{,}0\ \mathrm{m}$, $E_{pp}=0{,}20\times10\times2{,}0=4{,}0\ \mathrm{J}$ et $E_c=10-4{,}0=6{,}0\ \mathrm{J}$. $v=\sqrt{\dfrac{2\times6{,}0}{0{,}20}}=\sqrt{60}\approx7{,}75\ \mathrm{m/s}$.
`,
String.raw`1. $E_{pp}=mgh=10\ \mathrm{J}$.
2. $E_m=10\ \mathrm{J}$ ثابتة؛ عند الأرض $v=\sqrt{2\times10/0{,}20}=10\ \mathrm{m/s}$.
3. عند $z=2{,}0\ \mathrm{m}$: $E_{pp}=4{,}0\ \mathrm{J}$ و$E_c=6{,}0\ \mathrm{J}$ إذن $v\approx7{,}75\ \mathrm{m/s}$.
`
      ),
    },
    hard: {
      title: T("Plan incliné avec frottement et bilan énergétique", "مستوى مائل مع احتكاك وحصيلة طاقية"),
      statement: T(
String.raw`Un solide de masse $m=2{,}0\ \mathrm{kg}$ part sans vitesse du haut d'un plan incliné de $30°$ et de longueur $L=5{,}0\ \mathrm{m}$. Il est soumis à une force de frottement frottement constante $f=4{,}0\ \mathrm{N}$ parallèle au plan et opposée au mouvement. On prend $g=10\ \mathrm{m/s^2}$.
1. Calculer le travail du poids entre le départ et le bas du plan.
2. Calculer le travail de la force de frottement.
3. En déduire la vitesse du solide en bas du plan.
4. Calculer l'énergie dissipée par frottement sous forme thermique.
`,
String.raw`جسم كتلته $m=2{,}0\ \mathrm{kg}$ ينطلق دون سرعة من أعلى مستوى مائل زاويته $30°$ وطوله $L=5{,}0\ \mathrm{m}$. يخضع لقوة احتكاك ثابتة $f=4{,}0\ \mathrm{N}$ موازية للمستوى ومعاكسة للحركة. نأخذ $g=10\ \mathrm{m/s^2}$.
1. احسب شغل الوزن بين الانطلاق وأسفل المستوى.
2. احسب شغل قوة الاحتكاك.
3. استنتج سرعة الجسم أسفل المستوى.
4. احسب الطاقة المبددة بالاحتكاك على شكل حرارة.
`
      ),
      hints: [
        T("$W(\vec P)=mgL\sin\alpha$ et $W(\vec f)=-fL$.", "$W(\vec P)=mgL\sin\alpha$ و$W(\vec f)=-fL$."),
        T("Théorème de l'énergie cinétique : $\Delta E_c=W(\vec P)+W(\vec f)$.", "مبرهنة الطاقة الحركية: $\Delta E_c=W(\vec P)+W(\vec f)$."),
      ],
      solution: T(
String.raw`1. $W(\vec P)=mgL\sin30°=2{,}0\times10\times5{,}0\times0{,}5=50\ \mathrm{J}$.
2. $W(\vec f)=-fL=-4{,}0\times5{,}0=-20\ \mathrm{J}$.
3. $\Delta E_c=W(\vec P)+W(\vec f)=50-20=30\ \mathrm{J}$. Donc $\dfrac12mv^2=30\Rightarrow v=\sqrt{\dfrac{2\times30}{2{,}0}}=\sqrt{30}\approx5{,}48\ \mathrm{m/s}$.
4. L'énergie dissipée par frottement est $Q=fL=20\ \mathrm{J}$.
`,
String.raw`1. $W(\vec P)=mgL\sin30°=50\ \mathrm{J}$.
2. $W(\vec f)=-fL=-20\ \mathrm{J}$.
3. $\Delta E_c=30\ \mathrm{J}$ إذن $v=\sqrt{30}\approx5{,}48\ \mathrm{m/s}$.
4. الطاقة المبددة $Q=fL=20\ \mathrm{J}$.
`
      ),
    },
  },
  {
    slug: "pc-cc-champs",
    subject: "pc",
    level: "1bac",
    filieres: PC1,
    easy: {
      title: T("Champ électrique d'une charge ponctuelle", "المجال الكهربائي لشحنة نقطية"),
      statement: T(
String.raw`Une charge ponctuelle $q=1{,}0\times10^{-9}\ \mathrm{C}$ est placée dans le vide. On donne $k=9{,}0\times10^9\ \mathrm{N\,m^2/C^2}$.
1. Donner l'expression de l'intensité du champ électrique créé par $q$ à une distance $r$.
2. Calculer l'intensité du champ au point $M$ tel que $r=0{,}10\ \mathrm{m}$.
3. Calculer la valeur de la force électrique exercée sur un électron placé en $M$ ($e=1{,}6\times10^{-19}\ \mathrm{C}$).
`,
String.raw`شحنة نقطية $q=1{,}0\times10^{-9}\ \mathrm{C}$ موضوعة في الفراغ. نعطي $k=9{,}0\times10^9\ \mathrm{N\,m^2/C^2}$.
1. أعط تعبير شدة المجال الكهربائي الذي تُنشئه $q$ على مسافة $r$.
2. احسب شدة المجال عند النقطة $M$ حيث $r=0{,}10\ \mathrm{m}$.
3. احسب شدة القوة الكهربائية المطبقة على إلكترون موضوع في $M$ ($e=1{,}6\times10^{-19}\ \mathrm{C}$).
`
      ),
      hints: [
        T("$E=k\dfrac{|q|}{r^2}$ et $F=|q'|E$.", "$E=k\dfrac{|q|}{r^2}$ و$F=|q'|E$."),
      ],
      solution: T(
String.raw`1. $E=k\dfrac{|q|}{r^2}$.
2. $E=9{,}0\times10^9\times\dfrac{1{,}0\times10^{-9}}{0{,}10^2}=900\ \mathrm{V/m}$.
3. $F=eE=1{,}6\times10^{-19}\times900=1{,}44\times10^{-16}\ \mathrm{N}$.
`,
String.raw`1. $E=k\dfrac{|q|}{r^2}$.
2. $E=900\ \mathrm{V/m}$.
3. $F=eE=1{,}44\times10^{-16}\ \mathrm{N}$.
`
      ),
    },
    medium: {
      title: T("Mouvement d'une particule chargée dans un champ magnétique", "حركة جسيم مشحون في مجال مغناطيسي"),
      statement: T(
String.raw`Un proton de masse $m_p=1{,}67\times10^{-27}\ \mathrm{kg}$ et de charge $q=+e=1{,}6\times10^{-19}\ \mathrm{C}$ pénètre avec la vitesse $v=2{,}0\times10^6\ \mathrm{m/s}$ dans un champ magnétique uniforme $B=0{,}50\ \mathrm{T}$, perpendiculaire à sa vitesse.
1. Montrer que la force magnétique est centripète et que le mouvement est circulaire uniforme.
2. Calculer le rayon $r$ de la trajectoire.
3. Calculer la période $T$ du mouvement.
`,
String.raw`بروتون كتلته $m_p=1{,}67\times10^{-27}\ \mathrm{kg}$ وشحنته $q=+e=1{,}6\times10^{-19}\ \mathrm{C}$ يدخل بسرعة $v=2{,}0\times10^6\ \mathrm{m/s}$ في مجال مغناطيسي منتظم $B=0{,}50\ \mathrm{T}$ عمودي على سرعته.
1. بين أن القوة المغناطيسية مركزية وأن الحركة دائرية منتظمة.
2. احسب نصف قطر المسار $r$.
3. احسب دور الحركة $T$.
`
      ),
      hints: [
        T("$F=qvB=\dfrac{mv^2}{r}$.", "$F=qvB=\dfrac{mv^2}{r}$."),
        T("$T=\dfrac{2\pi r}{v}=\dfrac{2\pi m}{qB}$.", "$T=\dfrac{2\pi r}{v}=\dfrac{2\pi m}{qB}$."),
      ],
      solution: T(
String.raw`1. $\vec F=q\vec v\wedge\vec B$ est perpendiculaire à $\vec v$ et constante en norme : elle ne modifie pas la vitesse, mais courbe la trajectoire. Sans autre force, le mouvement est circulaire uniforme.
2. $qvB=\dfrac{mv^2}{r}\Rightarrow r=\dfrac{mv}{qB}=\dfrac{1{,}67\times10^{-27}\times2{,}0\times10^6}{1{,}6\times10^{-19}\times0{,}50}\approx4{,}18\times10^{-2}\ \mathrm{m}=4{,}2\ \mathrm{cm}$.
3. $T=\dfrac{2\pi m}{qB}=\dfrac{2\pi\times1{,}67\times10^{-27}}{1{,}6\times10^{-19}\times0{,}50}\approx1{,}31\times10^{-7}\ \mathrm{s}$.
`,
String.raw`1. $\vec F=q\vec v\wedge\vec B$ عمودية على $\vec v$ وثابتة الشدة: الحركة دائرية منتظمة.
2. $r=\dfrac{mv}{qB}\approx4{,}2\ \mathrm{cm}$.
3. $T=\dfrac{2\pi m}{qB}\approx1{,}31\times10^{-7}\ \mathrm{s}$.
`
      ),
    },
    hard: {
      title: T("Satellite en orbite circulaire", "قمر اصطناعي في مدار دائري"),
      statement: T(
String.raw`Un satellite de masse $m$ décrit une orbite circulaire autour de la Terre à l'altitude $h=400\ \mathrm{km}$. On donne le rayon terrestre $R=6{,}4\times10^6\ \mathrm{m}$ et $g_0=9{,}8\ \mathrm{m/s^2}$ à la surface (on rappelle $g_0=\dfrac{GM}{R^2}$).
1. Montrer que la vitesse du satellite sur son orbite est $v=\sqrt{\dfrac{g_0R^2}{R+h}}$.
2. Calculer la vitesse $v$.
3. Calculer la période de révolution $T$.
4. Expliquer pourquoi un satellite géostationnaire doit avoir une orbite équatoriale et une altitude d'environ $36\,000\ \mathrm{km}$.
`,
String.raw`قمر اصطناعي كتلته $m$ يصف مداراً دائرياً حول الأرض على ارتفاع $h=400\ \mathrm{km}$. نعطي نصف قطر الأرض $R=6{,}4\times10^6\ \mathrm{m}$ و$g_0=9{,}8\ \mathrm{m/s^2}$ عند السطح ($g_0=\dfrac{GM}{R^2}$).
1. بين أن سرعة القمر على مداره $v=\sqrt{\dfrac{g_0R^2}{R+h}}$.
2. احسب السرعة $v$.
3. احسب دور الثورة $T$.
4. اشرح لماذا يجب أن يكون مدار القمر الجيومستقر استوائياً وعلى ارتفاع يقارب $36\,000\ \mathrm{km}$.
`
      ),
      hints: [
        T("Gravitation : $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}$ avec $r=R+h$.", "التجاذب: $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}$ مع $r=R+h$."),
        T("$T=\dfrac{2\pi r}{v}$.", "$T=\dfrac{2\pi r}{v}$."),
      ],
      solution: T(
String.raw`1. $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}$ avec $r=R+h$, donc $v=\sqrt{\dfrac{GM}{R+h}}$. Comme $GM=g_0R^2$, $v=\sqrt{\dfrac{g_0R^2}{R+h}}$.
2. $R+h=6{,}4\times10^6+0{,}4\times10^6=6{,}8\times10^6\ \mathrm{m}$. $v=\sqrt{\dfrac{9{,}8\times(6{,}4\times10^6)^2}{6{,}8\times10^6}}\approx\sqrt{5{,}90\times10^7}\approx7{,}7\times10^3\ \mathrm{m/s}=7{,}7\ \mathrm{km/s}$.
3. $T=\dfrac{2\pi r}{v}=\dfrac{2\pi\times6{,}8\times10^6}{7{,}7\times10^3}\approx5{,}55\times10^3\ \mathrm{s}\approx92{,}5\ \mathrm{min}$.
4. Un satellite géostationnaire doit rester fixe au-dessus d'un même point de l'équateur : son orbite est dans le plan équatorial, son sens suit la rotation de la Terre et sa période vaut $T=23\ \mathrm{h}\ 56\ \mathrm{min}$. La relation $T^2=\dfrac{4\pi^2r^3}{GM}$ donne alors $r\approx42\,000\ \mathrm{km}$, soit $h\approx36\,000\ \mathrm{km}$.
`,
String.raw`1. $\dfrac{GMm}{r^2}=\dfrac{mv^2}{r}$ إذن $v=\sqrt{\dfrac{GM}{R+h}}=\sqrt{\dfrac{g_0R^2}{R+h}}$.
2. $v\approx7{,}7\ \mathrm{km/s}$.
3. $T=\dfrac{2\pi r}{v}\approx5{,}55\times10^3\ \mathrm{s}\approx92{,}5\ \mathrm{min}$.
4. المدار الجيومستقر استوائي ودورته تساوي دورة دوران الأرض، والعلاقة $T^2=\frac{4\pi^2r^3}{GM}$ تعطي $r\approx42\,000\ \mathrm{km}$ أي $h\approx36\,000\ \mathrm{km}$.
`
      ),
    },
  },
  {
    slug: "pc-cc-solutions",
    subject: "pc",
    level: "1bac",
    filieres: PC1,
    easy: {
      title: T("Concentration molaire d'une solution", "التركيز المولي لمحلول"),
      statement: T(
String.raw`On veut préparer $250\ \mathrm{mL}$ d'une solution de chlorure de sodium $\mathrm{NaCl}$ de concentration $C=0{,}20\ \mathrm{mol/L}$. On donne $M(\mathrm{NaCl})=58{,}5\ \mathrm{g/mol}$.
1. Écrire la relation entre $n$, $C$ et $V$.
2. Calculer la quantité de matière de $\mathrm{NaCl}$ nécessaire.
3. Calculer la masse de $\mathrm{NaCl}$ à peser.
`,
String.raw`نريد تحضير $250\ \mathrm{mL}$ من محلول كلوريد الصوديوم $\mathrm{NaCl}$ تركيزه $C=0{,}20\ \mathrm{mol/L}$. نعطي $M(\mathrm{NaCl})=58{,}5\ \mathrm{g/mol}$.
1. اكتب العلاقة بين $n$ و$C$ و$V$.
2. احسب كمية المادة اللازمة من $\mathrm{NaCl}$.
3. احسب كتلة $\mathrm{NaCl}$ التي يجب وزنها.
`
      ),
      hints: [
        T("$n=CV$ et $m=nM$.", "$n=CV$ و$m=nM$."),
      ],
      solution: T(
String.raw`1. $n=CV$.
2. $V=0{,}250\ \mathrm{L}$, donc $n=0{,}20\times0{,}250=0{,}050\ \mathrm{mol}$.
3. $m=nM=0{,}050\times58{,}5\approx2{,}93\ \mathrm{g}$.
`,
String.raw`1. $n=CV$.
2. $n=0{,}20\times0{,}250=0{,}050\ \mathrm{mol}$.
3. $m=nM\approx2{,}93\ \mathrm{g}$.
`
      ),
    },
    medium: {
      title: T("Conductivité d'une solution ionique", "ناقلية محلول شاردي"),
      statement: T(
String.raw`On mesure la conductivité d'une solution de chlorure de potassium $\mathrm{KCl}$ de concentration $C=1{,}0\times10^{-2}\ \mathrm{mol/L}$. On donne $\lambda(\mathrm{K^+})=7{,}35\times10^{-3}\ \mathrm{S\,m^2/mol}$ et $\lambda(\mathrm{Cl^-})=7{,}63\times10^{-3}\ \mathrm{S\,m^2/mol}$.
1. Écrire la relation entre $\sigma$, les concentrations molaires des ions et leurs conductivités molaires ioniques.
2. Convertir $C$ en $\mathrm{mol/m^3}$.
3. Calculer la conductivité $\sigma$ de la solution.
4. Que devient $\sigma$ si on dilue la solution $10$ fois ?
`,
String.raw`نقيس ناقلية محلول كلوريد البوتاسيوم $\mathrm{KCl}$ تركيزه $C=1{,}0\times10^{-2}\ \mathrm{mol/L}$. نعطي $\lambda(\mathrm{K^+})=7{,}35\times10^{-3}\ \mathrm{S\,m^2/mol}$ و$\lambda(\mathrm{Cl^-})=7{,}63\times10^{-3}\ \mathrm{S\,m^2/mol}$.
1. اكتب العلاقة بين $\sigma$ وتراكيز الأيونات وناقليتها المولية الأيونية.
2. حول $C$ إلى $\mathrm{mol/m^3}$.
3. احسب ناقلية المحلول $\sigma$.
4. ماذا تصبح $\sigma$ إذا خففنا المحلول 10 مرات؟
`
      ),
      hints: [
        T("$\sigma=\sum_i\lambda_i C_i$ avec $C_i$ en $\mathrm{mol/m^3}$.", "$\sigma=\sum_i\lambda_i C_i$ مع $C_i$ بـ$\mathrm{mol/m^3}$."),
      ],
      solution: T(
String.raw`1. $\sigma=\lambda(\mathrm{K^+})[\mathrm{K^+}]+\lambda(\mathrm{Cl^-})[\mathrm{Cl^-}]$.
2. $C=1{,}0\times10^{-2}\ \mathrm{mol/L}=1{,}0\times10^{-2}\times10^3=10\ \mathrm{mol/m^3}$.
3. $[\mathrm{K^+}]=[\mathrm{Cl^-}]=10\ \mathrm{mol/m^3}$. $\sigma=(7{,}35+7{,}63)\times10^{-3}\times10=0{,}150\ \mathrm{S/m}$.
4. Après dilution par $10$, la concentration est divisée par $10$ : $\sigma'=0{,}0150\ \mathrm{S/m}$ (la conductivité est proportionnelle à la concentration).
`,
String.raw`1. $\sigma=\lambda(\mathrm{K^+})[\mathrm{K^+}]+\lambda(\mathrm{Cl^-})[\mathrm{Cl^-}]$.
2. $C=10\ \mathrm{mol/m^3}$.
3. $\sigma=0{,}150\ \mathrm{S/m}$.
4. $\sigma'=0{,}0150\ \mathrm{S/m}$.
`
      ),
    },
    hard: {
      title: T("Mélange et dilution de solutions", "مزج وتخفيف المحاليل"),
      statement: T(
String.raw`On mélange $V_1=100\ \mathrm{mL}$ d'une solution de $\mathrm{NaCl}$ de concentration $C_1=0{,}20\ \mathrm{mol/L}$ avec $V_2=300\ \mathrm{mL}$ d'une solution de $\mathrm{NaCl}$ de concentration $C_2=0{,}10\ \mathrm{mol/L}$.
1. Calculer la quantité de matière totale de $\mathrm{NaCl}$ dans le mélange.
2. Calculer la concentration $C$ du mélange.
3. Calculer la masse de $\mathrm{NaCl}$ contenue dans le mélange ($M=58{,}5\ \mathrm{g/mol}$).
4. On prélève $50\ \mathrm{mL}$ du mélange et on les dilue pour obtenir $200\ \mathrm{mL}$. Calculer la concentration finale $C'$.
`,
String.raw`نمزج $V_1=100\ \mathrm{mL}$ من محلول $\mathrm{NaCl}$ تركيزه $C_1=0{,}20\ \mathrm{mol/L}$ مع $V_2=300\ \mathrm{mL}$ من محلول $\mathrm{NaCl}$ تركيزه $C_2=0{,}10\ \mathrm{mol/L}$.
1. احسب كمية المادة الكلية لـ$\mathrm{NaCl}$ في المزيج.
2. احسب تركيز المزيج $C$.
3. احسب كتلة $\mathrm{NaCl}$ الموجودة في المزيج ($M=58{,}5\ \mathrm{g/mol}$).
4. نأخذ $50\ \mathrm{mL}$ من المزيج ونخففها للحصول على $200\ \mathrm{mL}$. احسب التركيز النهائي $C'$.
`
      ),
      hints: [
        T("Conservation de la quantité de matière : $n_{tot}=C_1V_1+C_2V_2$.", "انحفاظ كمية المادة: $n_{tot}=C_1V_1+C_2V_2$."),
      ],
      solution: T(
String.raw`1. $n_1=C_1V_1=0{,}20\times0{,}100=0{,}020\ \mathrm{mol}$ et $n_2=0{,}10\times0{,}300=0{,}030\ \mathrm{mol}$. Donc $n_{tot}=0{,}050\ \mathrm{mol}$.
2. $V=0{,}400\ \mathrm{L}$, donc $C=\dfrac{0{,}050}{0{,}400}=0{,}125\ \mathrm{mol/L}$.
3. $m=n_{tot}M=0{,}050\times58{,}5\approx2{,}93\ \mathrm{g}$.
4. $C'=\dfrac{C\times V_{prélevé}}{V'}=\dfrac{0{,}125\times50}{200}=0{,}03125\ \mathrm{mol/L}$.
`,
String.raw`1. $n_{tot}=0{,}020+0{,}030=0{,}050\ \mathrm{mol}$.
2. $C=\dfrac{0{,}050}{0{,}400}=0{,}125\ \mathrm{mol/L}$.
3. $m=0{,}050\times58{,}5\approx2{,}93\ \mathrm{g}$.
4. $C'=\dfrac{C\times50}{200}=0{,}03125\ \mathrm{mol/L}$.
`
      ),
    },
  },
  {
    slug: "pc-cc-reactions",
    subject: "pc",
    level: "1bac",
    filieres: PC1,
    easy: {
      title: T("Combustion complète du propane", "الاحتراق التام للبروبان"),
      statement: T(
String.raw`On brûle complètement $2{,}0\ \mathrm{mol}$ de propane $\mathrm{C_3H_8}$ dans le dioxygène.
1. Équilibrer l'équation de la combustion complète.
2. Déterminer les quantités de matière de $\mathrm{O_2}$ consommé et de $\mathrm{CO_2}$ et $\mathrm{H_2O}$ formés.
3. Calculer le volume de $\mathrm{CO_2}$ formé dans les conditions standards ($V_m=22{,}4\ \mathrm{L/mol}$).
`,
String.raw`نحرق كلياً $2{,}0\ \mathrm{mol}$ من البروبان $\mathrm{C_3H_8}$ في ثنائي الأكسجين.
1. وازن معادلة الاحتراق التام.
2. حدد كميات مادة $\mathrm{O_2}$ المستهلك و$\mathrm{CO_2}$ و$\mathrm{H_2O}$ المتكونين.
3. احسب حجم $\mathrm{CO_2}$ المتكون في الشروط المعيارية ($V_m=22{,}4\ \mathrm{L/mol}$).
`
      ),
      hints: [
        T("Conservation des atomes : $\mathrm{C_3H_8+5O_2\rightarrow3CO_2+4H_2O}$.", "انحفاظ الذرات: $\mathrm{C_3H_8+5O_2\rightarrow3CO_2+4H_2O}$."),
      ],
      solution: T(
String.raw`1. $\mathrm{C_3H_8+5O_2\rightarrow3CO_2+4H_2O}$ (3 C, 8 H, 10 O de chaque côté).
2. Pour $2{,}0\ \mathrm{mol}$ : $n(\mathrm{O_2})=5\times2{,}0=10\ \mathrm{mol}$ ; $n(\mathrm{CO_2})=3\times2{,}0=6{,}0\ \mathrm{mol}$ ; $n(\mathrm{H_2O})=4\times2{,}0=8{,}0\ \mathrm{mol}$.
3. $V(\mathrm{CO_2})=6{,}0\times22{,}4=134{,}4\ \mathrm{L}$.
`,
String.raw`1. $\mathrm{C_3H_8+5O_2\rightarrow3CO_2+4H_2O}$.
2. $n(\mathrm{O_2})=10\ \mathrm{mol}$ و$n(\mathrm{CO_2})=6{,}0\ \mathrm{mol}$ و$n(\mathrm{H_2O})=8{,}0\ \mathrm{mol}$.
3. $V(\mathrm{CO_2})=134{,}4\ \mathrm{L}$.
`
      ),
    },
    medium: {
      title: T("Zinc et acide chlorhydrique : réactif limitant", "الزنك وحمض كلور الماء: المتفاعل المحد"),
      statement: T(
String.raw`On introduit $6{,}5\ \mathrm{g}$ de zinc dans $100\ \mathrm{mL}$ d'acide chlorhydrique de concentration $1{,}0\ \mathrm{mol/L}$. La réaction est $\mathrm{Zn+2HCl\rightarrow ZnCl_2+H_2}$. On donne $M(\mathrm{Zn})=65$ et $M(\mathrm{ZnCl_2})=136\ \mathrm{g/mol}$.
1. Calculer les quantités initiales de zinc et d'acide.
2. Dresser le tableau d'avancement et déterminer le réactif limitant.
3. Calculer le volume de dihydrogène dégagé dans les conditions standards ($V_m=22{,}4\ \mathrm{L/mol}$).
4. Calculer la masse de zinc restante et la masse de $\mathrm{ZnCl_2}$ formée.
`,
String.raw`نضع $6{,}5\ \mathrm{g}$ من الزنك في $100\ \mathrm{mL}$ من حمض كلور الماء تركيزه $1{,}0\ \mathrm{mol/L}$. التفاعل $\mathrm{Zn+2HCl\rightarrow ZnCl_2+H_2}$. نعطي $M(\mathrm{Zn})=65$ و$M(\mathrm{ZnCl_2})=136\ \mathrm{g/mol}$.
1. احسب الكميتين الابتدائيتين للزنك والحمض.
2. أنشئ جدول التقدم وحدد المتفاعل المحد.
3. احسب حجم ثنائي الهيدروجين المنطلق في الشروط المعيارية ($V_m=22{,}4\ \mathrm{L/mol}$).
4. احسب كتلة الزنك المتبقية وكتلة $\mathrm{ZnCl_2}$ المتكونة.
`
      ),
      hints: [
        T("$n(\mathrm{Zn})=m/M$ et $n(\mathrm{HCl})=CV$.", "$n(\mathrm{Zn})=m/M$ و$n(\mathrm{HCl})=CV$."),
      ],
      solution: T(
String.raw`1. $n_0(\mathrm{Zn})=\dfrac{6{,}5}{65}=0{,}10\ \mathrm{mol}$ et $n_0(\mathrm{HCl})=1{,}0\times0{,}100=0{,}10\ \mathrm{mol}$.
2. En cours : $n(\mathrm{Zn})=0{,}10-x$, $n(\mathrm{HCl})=0{,}10-2x$, $n(\mathrm{H_2})=x$, $n(\mathrm{ZnCl_2})=x$. Si $\mathrm{HCl}$ limitant : $x_{max}=0{,}10/2=0{,}05\ \mathrm{mol}$ ; si $\mathrm{Zn}$ limitant : $x_{max}=0{,}10\ \mathrm{mol}$. Donc $\mathrm{HCl}$ est limitant et $x_{max}=0{,}05\ \mathrm{mol}$.
3. $n(\mathrm{H_2})=0{,}05\ \mathrm{mol}$, donc $V=0{,}05\times22{,}4=1{,}12\ \mathrm{L}$.
4. $n(\mathrm{Zn})_{restant}=0{,}10-0{,}05=0{,}05\ \mathrm{mol}$, soit $m=0{,}05\times65=3{,}25\ \mathrm{g}$. $n(\mathrm{ZnCl_2})=0{,}05\ \mathrm{mol}$, soit $m=0{,}05\times136=6{,}8\ \mathrm{g}$.
`,
String.raw`1. $n_0(\mathrm{Zn})=0{,}10\ \mathrm{mol}$ و$n_0(\mathrm{HCl})=0{,}10\ \mathrm{mol}$.
2. $\mathrm{HCl}$ محدد لأن $0{,}10/2<0{,}10$؛ $x_{max}=0{,}05\ \mathrm{mol}$.
3. $V(\mathrm{H_2})=1{,}12\ \mathrm{L}$.
4. يبقى $3{,}25\ \mathrm{g}$ من الزنك و$6{,}8\ \mathrm{g}$ من $\mathrm{ZnCl_2}$.
`
      ),
    },
    hard: {
      title: T("Synthèse de l'ammoniac et rendement", "تصنيع الأمونياك والمردود"),
      statement: T(
String.raw`On fait réagir $1{,}0\ \mathrm{mol}$ de diazote avec $3{,}0\ \mathrm{mol}$ de dihydrogène selon $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$. On obtient réellement $1{,}4\ \mathrm{mol}$ d'ammoniac. On donne $M(\mathrm{NH_3})=17\ \mathrm{g/mol}$.
1. Dresser le tableau d'avancement et montrer que le mélange est stoechiométrique.
2. Calculer l'avancement maximal et la masse théorique d'ammoniac.
3. Calculer la masse réelle d'ammoniac obtenue et le rendement de la réaction.
4. Calculer le volume théorique d'ammoniac dans les conditions standards ($V_m=22{,}4\ \mathrm{L/mol}$).
`,
String.raw`نجعل $1{,}0\ \mathrm{mol}$ من ثنائي النيتروجين يتفاعل مع $3{,}0\ \mathrm{mol}$ من ثنائي الهيدروجين حسب $\mathrm{N_2+3H_2\rightleftharpoons2NH_3}$. نحصل فعلياً على $1{,}4\ \mathrm{mol}$ من الأمونياك. نعطي $M(\mathrm{NH_3})=17\ \mathrm{g/mol}$.
1. أنشئ جدول التقدم وبين أن المزيج متكافئ.
2. احسب التقدم الأقصى والكتلة النظرية للأمونياك.
3. احسب الكتلة الحقيقية للأمونياك والمردود.
4. احسب الحجم النظري للأمونياك في الشروط المعيارية ($V_m=22{,}4\ \mathrm{L/mol}$).
`
      ),
      hints: [
        T("$x_{max}$ tel que $n_0(\mathrm{N_2})-x=0$ ou $n_0(\mathrm{H_2})-3x=0$.", "$x_{max}$ حيث $n_0(\mathrm{N_2})-x=0$ أو $n_0(\mathrm{H_2})-3x=0$."),
      ],
      solution: T(
String.raw`1. En cours : $n(\mathrm{N_2})=1{,}0-x$, $n(\mathrm{H_2})=3{,}0-3x$, $n(\mathrm{NH_3})=2x$. Les rapports $n_0(\mathrm{N_2})/1=1{,}0$ et $n_0(\mathrm{H_2})/3=1{,}0$ sont égaux : mélange stoechiométrique.
2. $x_{max}=1{,}0\ \mathrm{mol}$ et $n_{th}(\mathrm{NH_3})=2x_{max}=2{,}0\ \mathrm{mol}$, soit $m_{th}=2{,}0\times17=34\ \mathrm{g}$.
3. $m_{réelle}=1{,}4\times17=23{,}8\ \mathrm{g}$. Rendement $\rho=\dfrac{n_{réel}}{n_{th}}=\dfrac{1{,}4}{2{,}0}=0{,}70=70\%$.
4. $V_{th}=2{,}0\times22{,}4=44{,}8\ \mathrm{L}$.
`,
String.raw`1. أثناء التفاعل $n(\mathrm{N_2})=1-x$ و$n(\mathrm{H_2})=3-3x$ و$n(\mathrm{NH_3})=2x$؛ النسب متساوية إذن المزيج متكافئ.
2. $x_{max}=1{,}0\ \mathrm{mol}$ و$m_{th}=34\ \mathrm{g}$.
3. $m_{réelle}=23{,}8\ \mathrm{g}$ والمردود $70\%$.
4. $V_{th}=44{,}8\ \mathrm{L}$.
`
      ),
    },
  },
  {
    slug: "pc-cc-organique",
    subject: "pc",
    level: "1bac",
    filieres: PC1,
    easy: {
      title: T("Groupes fonctionnels et formules", "المجموعات الوظيفية والصيغ"),
      statement: T(
String.raw`On considère les composés organiques suivants : éthanol, acide éthanoïque et butane.
1. Donner la formule semi-développée de l'éthanol et le nom de son groupe fonctionnel.
2. Donner la formule semi-développée de l'acide éthanoïque et le nom de son groupe fonctionnel.
3. Donner la formule brute du butane et celle de l'éthanol.
4. Donner la formule semi-développée de l'isomère de constitution du butane et son nom.
`,
String.raw`نعتبر المركبات العضوية التالية: الإيثانول وحمض الإيثانويك والبيوتان.
1. أعط الصيغة نصف المنشورة للإيثانول واسم مجموعته الوظيفية.
2. أعط الصيغة نصف المنشورة لحمض الإيثانويك واسم مجموعته الوظيفية.
3. أعط الصيغة الإجمالية للبيوتان والإيثانول.
4. أعط الصيغة نصف المنشورة لمصاوغ البيوتان البنيوي واسمه.
`
      ),
      hints: [
        T("Groupe hydroxyle $-OH$ : alcool ; groupe carboxyle $-COOH$ : acide carboxylique.", "مجموعة الهيدروكسيل $-OH$: كحول؛ مجموعة الكربوكسيل $-COOH$: حمض كربوكسيلي."),
      ],
      solution: T(
String.raw`1. Éthanol : $\mathrm{CH_3-CH_2-OH}$ ; groupe fonctionnel alcool (hydroxyle $-\mathrm{OH}$).
2. Acide éthanoïque : $\mathrm{CH_3-COOH}$ ; groupe fonctionnel acide carboxylique (carboxyle $-\mathrm{COOH}$).
3. Butane : $\mathrm{C_4H_{10}}$ ; éthanol : $\mathrm{C_2H_6O}$.
4. L'isomère est le 2-méthylpropane : $\mathrm{CH_3-CH(CH_3)-CH_3}$.
`,
String.raw`1. الإيثانول: $\mathrm{CH_3-CH_2-OH}$ والمجموعة الكحولية $-\mathrm{OH}$.
2. حمض الإيثانويك: $\mathrm{CH_3-COOH}$ والمجموعة الكربوكسيلية $-\mathrm{COOH}$.
3. البيوتان: $\mathrm{C_4H_{10}}$ والإيثانول: $\mathrm{C_2H_6O}$.
4. المصاوغ هو 2-ميثيل البروبان: $\mathrm{CH_3-CH(CH_3)-CH_3}$.
`
      ),
    },
    medium: {
      title: T("Combustion d'un alcane", "احتراق ألكان"),
      statement: T(
String.raw`La combustion complète d'une mole d'un alcane $\mathrm{C_nH_{2n+2}}$ produit $3{,}0\ \mathrm{mol}$ de dioxyde de carbone.
1. Déterminer la valeur de $n$ et le nom de l'alcane.
2. Écrire l'équation de sa combustion complète.
3. Calculer la masse molaire de l'alcane ($C=12$, $H=1\ \mathrm{g/mol}$).
4. Calculer le volume de dioxygène nécessaire et la masse de $\mathrm{CO_2}$ formée pour $1{,}0\ \mathrm{mol}$ d'alcane ($V_m=22{,}4\ \mathrm{L/mol}$, $M(\mathrm{CO_2})=44\ \mathrm{g/mol}$).
`,
String.raw`الاحتراق التام لمول واحد من ألكان $\mathrm{C_nH_{2n+2}}$ ينتج $3{,}0\ \mathrm{mol}$ من ثنائي أكسيد الكربون.
1. حدد قيمة $n$ واسم الألكان.
2. اكتب معادلة احتراقه التام.
3. احسب الكتلة المولية للألكان ($C=12$، $H=1\ \mathrm{g/mol}$).
4. احسب حجم ثنائي الأكسجين اللازم وكتلة $\mathrm{CO_2}$ المتكونة من أجل $1{,}0\ \mathrm{mol}$ من الألكان ($V_m=22{,}4\ \mathrm{L/mol}$، $M(\mathrm{CO_2})=44\ \mathrm{g/mol}$).
`
      ),
      hints: [
        T("Un alcane à $n$ carbones donne $n$ moles de $\mathrm{CO_2}$.", "ألكان بـ$n$ كربون يعطي $n$ مول من $\mathrm{CO_2}$."),
      ],
      solution: T(
String.raw`1. $n=3$ : c'est le propane $\mathrm{C_3H_8}$.
2. $\mathrm{C_3H_8+5O_2\rightarrow3CO_2+4H_2O}$.
3. $M=3\times12+8\times1=44\ \mathrm{g/mol}$.
4. Pour $1{,}0\ \mathrm{mol}$ : $n(\mathrm{O_2})=5{,}0\ \mathrm{mol}$, donc $V=5{,}0\times22{,}4=112\ \mathrm{L}$ ; $n(\mathrm{CO_2})=3{,}0\ \mathrm{mol}$, donc $m=3{,}0\times44=132\ \mathrm{g}$.
`,
String.raw`1. $n=3$: البروبان $\mathrm{C_3H_8}$.
2. $\mathrm{C_3H_8+5O_2\rightarrow3CO_2+4H_2O}$.
3. $M=44\ \mathrm{g/mol}$.
4. $V(\mathrm{O_2})=112\ \mathrm{L}$ و$m(\mathrm{CO_2})=132\ \mathrm{g}$.
`
      ),
    },
    hard: {
      title: T("Oxydation de l'éthanol et estérification", "أكسدة الإيثانول والأسترة"),
      statement: T(
String.raw`On oxyde $92\ \mathrm{g}$ d'éthanol en acide éthanoïque par oxydation ménagée : $\mathrm{CH_3CH_2OH+O_2\rightarrow CH_3COOH+H_2O}$. On obtient $90\ \mathrm{g}$ d'acide. On donne $M(\text{éthanol})=46$, $M(\text{acide éthanoïque})=60$, $M(\text{éthanoate d'éthyle})=88\ \mathrm{g/mol}$.
1. Calculer la quantité initiale d'éthanol et la quantité théorique d'acide.
2. Calculer la masse théorique d'acide et le rendement de l'oxydation.
3. Lors de l'estérification de $1{,}0\ \mathrm{mol}$ d'acide avec $1{,}0\ \mathrm{mol}$ d'éthanol, la constante d'équilibre vaut $K=4{,}0$. Écrire l'équation et déterminer l'avancement final $x_f$.
4. Nommer l'ester formé et calculer la masse d'ester obtenue à l'équilibre.
`,
String.raw`نؤكسد $92\ \mathrm{g}$ من الإيثانول إلى حمض الإيثانويك بأكسدة معتدلة: $\mathrm{CH_3CH_2OH+O_2\rightarrow CH_3COOH+H_2O}$. نحصل على $90\ \mathrm{g}$ من الحمض. نعطي $M(\text{الإيثانول})=46$، $M(\text{حمض الإيثانويك})=60$، $M(\text{إيثانوات الإيثيل})=88\ \mathrm{g/mol}$.
1. احسب كمية الإيثانول الابتدائية والكمية النظرية للحمض.
2. احسب الكتلة النظرية للحمض ومردود الأكسدة.
3. عند أسترة $1{,}0\ \mathrm{mol}$ من الحمض مع $1{,}0\ \mathrm{mol}$ من الإيثانول، ثابت التوازن $K=4{,}0$. اكتب المعادلة وحدد التقدم النهائي $x_f$.
4. سمِّ الإستر المتكون واحسب كتلته عند التوازن.
`
      ),
      hints: [
        T("$K=\dfrac{x_f^2}{(1-x_f)^2}=4\Rightarrow\dfrac{x_f}{1-x_f}=2$.", "$K=\dfrac{x_f^2}{(1-x_f)^2}=4\Rightarrow\dfrac{x_f}{1-x_f}=2$."),
      ],
      solution: T(
String.raw`1. $n_0=\dfrac{92}{46}=2{,}0\ \mathrm{mol}$. La stoechiométrie donne $n_{th}(\text{acide})=2{,}0\ \mathrm{mol}$.
2. $m_{th}=2{,}0\times60=120\ \mathrm{g}$. $n_{réel}=\dfrac{90}{60}=1{,}5\ \mathrm{mol}$, donc rendement $\rho=\dfrac{1{,}5}{2{,}0}=0{,}75=75\%$.
3. $\mathrm{CH_3COOH+CH_3CH_2OH\rightleftharpoons CH_3COOCH_2CH_3+H_2O}$. À l'équilibre : $n_{ac}=n_{alc}=1-x_f$, $n_{ester}=n_{eau}=x_f$. $K=\dfrac{x_f^2}{(1-x_f)^2}=4\Rightarrow\dfrac{x_f}{1-x_f}=2\Rightarrow x_f=\dfrac23\approx0{,}667\ \mathrm{mol}$.
4. L'ester est l'éthanoate d'éthyle. $m=x_f\times88\approx0{,}667\times88\approx58{,}7\ \mathrm{g}$.
`,
String.raw`1. $n_0=2{,}0\ \mathrm{mol}$ والكمية النظرية للحمض $2{,}0\ \mathrm{mol}$.
2. $m_{th}=120\ \mathrm{g}$ والمردود $75\%$.
3. $\mathrm{CH_3COOH+CH_3CH_2OH\rightleftharpoons CH_3COOCH_2CH_3+H_2O}$؛ $K=\frac{x_f^2}{(1-x_f)^2}=4$ إذن $x_f=2/3\approx0{,}667\ \mathrm{mol}$.
4. الإستر هو إيثانوات الإيثيل وكتلته $\approx58{,}7\ \mathrm{g}$.
`
      ),
    },
  },
];

export const EXERCISES_PC: ExerciseItem[] = specs.flatMap(buildExercises);
