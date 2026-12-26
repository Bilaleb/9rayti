import { SRC_REF, type VerifiedPackEntry } from "./verified-math";

export const VERIFIED_1BAC: Record<string, VerifiedPackEntry> = {
  "math-trigo": {
    fr: String.raw`- **Cercle trigonométrique :** $\cos^2 x+\sin^2 x=1$ et $\tan x=\frac{\sin x}{\cos x}$ pour $\cos x\ne0$.
- **Valeurs usuelles :** $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$, $\sin\frac{\pi}{6}=\frac12$, $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$, $\cos\frac{\pi}{3}=\frac12$, $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$.
- **Formules d'addition :** $\cos(a+b)=\cos a\cos b-\sin a\sin b$ et $\sin(a+b)=\sin a\cos b+\cos a\sin b$.
- **Équations :** $\cos x=\cos\alpha \iff x=\pm\alpha+2k\pi$ ; $\sin x=\sin\alpha \iff x=\alpha+2k\pi$ ou $x=\pi-\alpha+2k\pi$.
- **Piège du Bac :** $\sin$ est impaire et $\cos$ est paire ; vérifie toujours les solutions dans l'intervalle demandé.`,
    ar: String.raw`- **الدائرة المثلثية:** $\cos^2 x+\sin^2 x=1$ و$\tan x=\frac{\sin x}{\cos x}$ من أجل $\cos x\ne0$.
- **القيم الشهيرة:** $\cos\frac{\pi}{6}=\frac{\sqrt3}{2}$، $\sin\frac{\pi}{6}=\frac12$، $\cos\frac{\pi}{4}=\sin\frac{\pi}{4}=\frac{\sqrt2}{2}$، $\cos\frac{\pi}{3}=\frac12$، $\sin\frac{\pi}{3}=\frac{\sqrt3}{2}$.
- **صيغ الجمع:** $\cos(a+b)=\cos a\cos b-\sin a\sin b$ و$\sin(a+b)=\sin a\cos b+\cos a\sin b$.
- **المعادلات:** $\cos x=\cos\alpha \iff x=\pm\alpha+2k\pi$؛ $\sin x=\sin\alpha \iff x=\alpha+2k\pi$ أو $x=\pi-\alpha+2k\pi$.
- **فخ في الامتحان:** $\sin$ دالة فردية و$\cos$ دالة زوجية؛ تحقق دائماً من الحلول داخل المجال المطلوب.`,
    sourceLabel: SRC_REF,
  },
  "math-statistiques": {
    fr: String.raw`- **Moyenne :** $\bar x=\frac{1}{N}\sum n_i x_i$.
- **Médiane :** valeur qui sépare la série ordonnée en deux moitiés égales.
- **Écart type :** $\sigma=\sqrt{\frac{1}{N}\sum n_i(x_i-\bar x)^2}$ ; plus $\sigma$ est grand, plus la série est dispersée.
- **Diagramme en boîte :** minimum, $Q_1$, médiane, $Q_3$, maximum ; l'écart interquartile vaut $Q_3-Q_1$.
- **Piège du Bac :** la moyenne est sensible aux valeurs extrêmes, la médiane l'est beaucoup moins.`,
    ar: String.raw`- **المتوسط:** $\bar x=\frac{1}{N}\sum n_i x_i$.
- **الوسيط:** القيمة التي تقسم المتسلسلة المرتبة إلى قسمين متساويين.
- **الانحراف المعياري:** $\sigma=\sqrt{\frac{1}{N}\sum n_i(x_i-\bar x)^2}$؛ كلما كبر $\sigma$ زاد التشتت.
- **العلبة والأذنبان:** القيمة الدنيا، $Q_1$، الوسيط، $Q_3$، القيمة القصوى؛ المجال الربيعي يساوي $Q_3-Q_1$.
- **فخ في الامتحان:** المتوسط حساس للقيم المتطرفة، أما الوسيط فأقل حساسية بكثير.`,
    sourceLabel: SRC_REF,
  },
  "pc-force-equilibre": {
    fr: String.raw`- **Première loi de Newton :** $\sum\vec F=\vec 0 \iff$ le centre d'inertie est au repos ou en mouvement rectiligne uniforme.
- **Deuxième loi de Newton :** $\sum\vec F=m\vec a_G$.
- **Troisième loi de Newton :** $\vec F_{A/B}=-\vec F_{B/A}$.
- **Poids :** $\vec P=m\vec g$ ; sur Terre $g\approx9{,}8\ \text{N/kg}$.
- **Piège du Bac :** un corps en mouvement rectiligne uniforme n'est pas « sans force » : la somme des forces est nulle.`,
    ar: String.raw`- **القانون الأول لنيوتن:** $\sum\vec F=\vec 0 \iff$ مركز القصور في سكون أو في حركة مستقيمية منتظمة.
- **القانون الثاني لنيوتن:** $\sum\vec F=m\vec a_G$.
- **القانون الثالث لنيوتن:** $\vec F_{A/B}=-\vec F_{B/A}$.
- **الوزن:** $\vec P=m\vec g$؛ على الأرض $g\approx9{,}8\ \text{N/kg}$.
- **فخ في الامتحان:** الجسم في حركة مستقيمية منتظمة ليس «بدون قوى»: مجموع القوى منعدم.`,
    sourceLabel: SRC_REF,
  },
  "svt-reproduction": {
    fr: String.raw`- **Reproduction sexuée :** fusion de deux gamètes haploïdes ($n$) formant une cellule œuf diploïde ($2n$).
- **Gamétogenèse :** spermatogenèse (4 spermatozoïdes) et ovogenèse (1 ovule et des globules polaires).
- **Fécondation :** rétablit la diploïdie et détermine le sexe chromosomique (XX/XY chez l'humain).
- **Méiose :** réduit le nombre de chromosomes de moitié et assure le brassage génétique.
- **Piège du Bac :** la méiose comporte deux divisions mais une seule réplication de l'ADN.`,
    ar: String.raw`- **التوالد الجنسي:** اندماج مشيجين أحاديين ($n$) لتكوين خلية بيضية ثنائية ($2n$).
- **تشكل الأمشاج:** تكوين النطاف (4 نطف) وتكوين البويضات (بويضة واحدة وكرات قطبية).
- **الإلقاح:** يعيد الصيغة الثنائية ويحدد الجنس الصبغي (XX/XY عند الإنسان).
- **الانقسام المنصف:** يختزل عدد الصبغيات إلى النصف ويضمن التمازج الوراثي.
- **فخ في الامتحان:** الانقسام المنصف يتضمن انقسامين لكن تضاعفاً واحداً للـ ADN.`,
    sourceLabel: SRC_REF,
  },
};
