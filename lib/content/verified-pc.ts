import { SRC_REF, type VerifiedPackEntry } from "./verified-math";

export const VERIFIED_PC: Record<string, VerifiedPackEntry> = {
  "pc-dipole-rc": {
    fr: String.raw`- **Condensateur :** $q=Cu$ et $i=\frac{dq}{dt}=C\frac{du_C}{dt}$.
- **Constante de temps :** $\tau=RC$ (en secondes) ; à $t=5\tau$ le condensateur est pratiquement chargé ($u_C\approx E$).
- **Charge :** $u_C(t)=E\left(1-e^{-t/\tau}\right)$ ; **décharge :** $u_C(t)=U_0e^{-t/\tau}$.
- **Énergie stockée :** $E_C=\frac{1}{2}Cu_C^2$.
- **Piège du Bac :** la continuité porte sur la tension $u_C$, jamais sur l'intensité qui peut sauter à $t=0$.`,
    ar: String.raw`- **المكثف:** $q=Cu$ و$i=\frac{dq}{dt}=C\frac{du_C}{dt}$.
- **ثابتة الزمن:** $\tau=RC$ (بالثواني)؛ عند $t=5\tau$ يكون المكثف مشحوناً عملياً ($u_C\approx E$).
- **الشحن:** $u_C(t)=E\left(1-e^{-t/\tau}\right)$؛ **التفريغ:** $u_C(t)=U_0e^{-t/\tau}$.
- **الطاقة المخزنة:** $E_C=\frac{1}{2}Cu_C^2$.
- **فخ في الامتحان:** الاتصال يخص التوتر $u_C$ وليس شدة التيار التي يمكن أن تقفز عند $t=0$.`,
    sourceLabel: SRC_REF,
  },
  "pc-dipole-rl": {
    fr: String.raw`- **Bobine :** $u_L=L\frac{di}{dt}$, avec $L$ en henrys (H).
- **Constante de temps :** $\tau=\frac{L}{R}$ ; le courant atteint environ 63 % de sa valeur finale à $t=\tau$.
- **Établissement du courant :** $i(t)=\frac{E}{R}\left(1-e^{-t/\tau}\right)$.
- **Rupture du circuit :** $i(t)=I_0e^{-t/\tau}$.
- **Énergie stockée :** $E_L=\frac{1}{2}Li^2$.
- **Piège du Bac :** la continuité porte sur l'intensité $i$ dans la bobine, jamais sur la tension $u_L$.`,
    ar: String.raw`- **الوشيعة:** $u_L=L\frac{di}{dt}$ مع $L$ بالهنري (H).
- **ثابتة الزمن:** $\tau=\frac{L}{R}$؛ تبلغ شدة التيار حوالي 63% من قيمتها النهائية عند $t=\tau$.
- **إقامة التيار:** $i(t)=\frac{E}{R}\left(1-e^{-t/\tau}\right)$.
- **قطع الدارة:** $i(t)=I_0e^{-t/\tau}$.
- **الطاقة المخزنة:** $E_L=\frac{1}{2}Li^2$.
- **فخ في الامتحان:** الاتصال يخص شدة التيار $i$ في الوشيعة وليس التوتر $u_L$.`,
    sourceLabel: SRC_REF,
  },
  "pc-piles-et-electrolyse": {
    fr: String.raw`- **Pile :** l'oxydation a lieu à l'anode ($-$) et la réduction à la cathode ($+$).
- **Force électromotrice :** $E=U_{PN}=E^\circ_{\text{cathode}}-E^\circ_{\text{anode}}$ ; pour la pile Daniell, $E^\circ=1{,}10\ \text{V}$.
- **Équation de Nernst :** $E=E^\circ+\frac{0{,}06}{n}\log\frac{\text{Ox}}{\text{Red}}$ à 25 °C.
- **Électrolyse :** réaction forcée par un générateur ; à la cathode il y a réduction, à l'anode oxydation.
- **Loi de Faraday :** $n_e=\frac{I\,\Delta t}{F}$ avec $F\approx 96500\ \text{C/mol}$.
- **Piège du Bac :** dans une pile, le sens spontané va de l'oxydant le plus fort vers le réducteur le plus fort.`,
    ar: String.raw`- **العمود:** الأكسدة تحدث عند الأنود ($-$) والاختزال عند الكاثود ($+$).
- **القوة المحركة الكهربائية:** $E=U_{PN}=E^\circ_{\text{cathode}}-E^\circ_{\text{anode}}$؛ في عمود دانيال $E^\circ=1{,}10\ \text{V}$.
- **علاقة نرنست:** $E=E^\circ+\frac{0{,}06}{n}\log\frac{\text{Ox}}{\text{Red}}$ عند 25 °C.
- **التحليل الكهربائي:** تفاعل قسري بمولد؛ عند الكاثود اختزال وعند الأنود أكسدة.
- **قانون فاراداي:** $n_e=\frac{I\,\Delta t}{F}$ مع $F\approx 96500\ \text{C/mol}$.
- **فخ في الامتحان:** في العمود يسير التفاعل التلقائي من المؤكسد الأقوى نحو المرجع الأقوى.`,
    sourceLabel: SRC_REF,
    extraFr: [
      {
        q: "Dans une pile Daniell en fonctionnement, l'électrode de zinc (Zn) est :",
        options: ["la cathode, siège d'une réduction", "l'anode, siège d'une oxydation", "la cathode, siège d'une oxydation", "l'anode, siège d'une réduction"],
        answer: 1,
        explain: String.raw`Le zinc est le réducteur le plus fort : il s'oxyde selon $\text{Zn}\to\text{Zn}^{2+}+2e^-$. L'électrode où se produit une oxydation est l'anode, donc la lame de zinc est l'anode (pôle négatif).`,
      },
      {
        q: String.raw`Pour la pile Daniell, la force électromotrice standard vaut :`,
        options: [String.raw`$0{,}34\ \text{V}$`, String.raw`$0{,}76\ \text{V}$`, String.raw`$1{,}10\ \text{V}$`, String.raw`$1{,}50\ \text{V}$`],
        answer: 2,
        explain: String.raw`On utilise $E^\circ=E^\circ(\text{Cu}^{2+}/\text{Cu})-E^\circ(\text{Zn}^{2+}/\text{Zn})=0{,}34-(-0{,}76)=1{,}10\ \text{V}$. Les valeurs 0,34 V et 0,76 V sont les potentiels des deux couples, pas leur différence.`,
      },
    ],
    extraAr: [
      {
        q: "في عمود دانيال أثناء الاشتغال، قطب الخارصين (Zn) هو:",
        options: ["الكاثود ومكان الاختزال", "الأنود ومكان الأكسدة", "الكاثود ومكان الأكسدة", "الأنود ومكان الاختزال"],
        answer: 1,
        explain: String.raw`الخارصين هو المرجع الأقوى، يتأكسد حسب $\text{Zn}\to\text{Zn}^{2+}+2e^-$. القطب الذي تحدث عنده الأكسدة هو الأنود، إذن صفيحة الخارصين هي الأنود (القطب السالب).`,
      },
      {
        q: String.raw`القوة المحركة الكهربائية المعيارية لعمود دانيال تساوي:`,
        options: [String.raw`$0{,}34\ \text{V}$`, String.raw`$0{,}76\ \text{V}$`, String.raw`$1{,}10\ \text{V}$`, String.raw`$1{,}50\ \text{V}$`],
        answer: 2,
        explain: String.raw`نستعمل $E^\circ=E^\circ(\text{Cu}^{2+}/\text{Cu})-E^\circ(\text{Zn}^{2+}/\text{Zn})=0{,}34-(-0{,}76)=1{,}10\ \text{V}$. القيمتان 0,34 V و0,76 V هما كموني المزدوجين وليستا فرقهما.`,
      },
    ],
  },
  "pc-equilibre-chimique-et-reactions-acido-basiques": {
    fr: String.raw`- **pH des solutions :** $pH=-\log[\text{H}_3\text{O}^+]$ ; solution acide si $pH<7$, basique si $pH>7$ à 25 °C.
- **Acide fort :** $pH=-\log C$ ; **base forte :** $pH=14+\log C$.
- **Constante d'acidité :** $K_a=\frac{[\text{A}^-][\text{H}_3\text{O}^+]}{[\text{AH}]}$ et $pH=pK_a+\log\frac{[\text{A}^-]}{[\text{AH}]}$ (Henderson).
- **Équivalence acido-basique :** $n(\text{acide})=n(\text{base})$, soit $C_aV_a=C_bV_b$ pour un monoacide et une monobase.
- **Solution tampon :** mélange d'un acide faible et de sa base conjuguée ; son pH varie peu par ajout modéré d'acide, de base ou par dilution.
- **Piège du Bac :** à la demi-équivalence d'un dosage, $pH=pK_a$.`,
    ar: String.raw`- **pH المحاليل:** $pH=-\log[\text{H}_3\text{O}^+]$؛ المحلول حمضي إذا كان $pH<7$ وقاعدي إذا كان $pH>7$ عند 25 °C.
- **حمض قوي:** $pH=-\log C$؛ **قاعدة قوية:** $pH=14+\log C$.
- **ثابتة الحموضة:** $K_a=\frac{[\text{A}^-][\text{H}_3\text{O}^+]}{[\text{AH}]}$ و$pH=pK_a+\log\frac{[\text{A}^-]}{[\text{AH}]}$.
- **التكافؤ الحمضي القاعدي:** $n(\text{حمض})=n(\text{قاعدة})$ أي $C_aV_a=C_bV_b$ لحمض أحادي وقاعدة أحادية.
- **المحلول المنظم:** مزيج حمض ضعيف وقاعدته المرافقة؛ يتغير pH الخاص به قليلاً بإضافة حمض أو قاعدة أو بالتمديد.
- **فخ في الامتحان:** عند نصف التكافؤ في المعايرة يكون $pH=pK_a$.`,
    sourceLabel: SRC_REF,
  },
  "pc-radioactivite": {
    fr: String.raw`- **Lois de conservation (lois de Soddy) :** conservation du nombre de masse $A$ et du nombre de charge $Z$.
- **Types de rayonnement :** $\alpha$ (noyau d'hélium $^{4}_{2}\text{He}$), $\beta^-$ (électron $^{0}_{-1}e$), $\beta^+$ (positon $^{0}_{+1}e$), $\gamma$ (rayonnement électromagnétique).
- **Loi de décroissance :** $N(t)=N_0e^{-\lambda t}$ avec $\lambda=\frac{\ln 2}{t_{1/2}}$.
- **Activité :** $a(t)=\lambda N(t)$, en becquerels (Bq) ; $1\ \text{Bq}=1$ désintégration par seconde.
- **Énergie de liaison :** $E_l=\Delta m\,c^2$ avec le défaut de masse $\Delta m=Z m_p+(A-Z)m_n-m_{\text{noyau}}$.
- **Piège du Bac :** la demi-vie $t_{1/2}$ est indépendante de la température et de la pression.`,
    ar: String.raw`- **قانونا الانحفاظ (سودي):** انحفاظ عدد الكتلة $A$ وعدد الشحنة $Z$.
- **أنواع الإشعاع:** $\alpha$ (نواة الهيليوم $^{4}_{2}\text{He}$)، $\beta^-$ (إلكترون $^{0}_{-1}e$)، $\beta^+$ (بوزيترون $^{0}_{+1}e$)، $\gamma$ (إشعاع كهرومغناطيسي).
- **قانون التناقص الإشعاعي:** $N(t)=N_0e^{-\lambda t}$ مع $\lambda=\frac{\ln 2}{t_{1/2}}$.
- **النشاط الإشعاعي:** $a(t)=\lambda N(t)$ بالبيكريل (Bq)؛ $1\ \text{Bq}=1$ تفكك في الثانية.
- **طاقة الربط:** $E_l=\Delta m\,c^2$ مع عجز الكتلة $\Delta m=Z m_p+(A-Z)m_n-m_{\text{noyau}}$.
- **فخ في الامتحان:** عمر النصف $t_{1/2}$ مستقل عن درجة الحرارة والضغط.`,
    sourceLabel: SRC_REF,
  },
};
