import type { Lesson } from "../types";

export const LESSONS_OFFICIAL: Lesson[] = [
  {
    "slug": "math-limites",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Limites et continuité",
      "ar": "Limites et continuité"
    },
    "summary": {
      "fr": "Calculer une limite, lever une indétermination, continuité et TVI.",
      "ar": "Calculer une limite, lever une indétermination, continuité et TVI."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Comprendre la limite",
        "body": "Une limite décrit le comportement d'une fonction quand $x$ s'approche d'une valeur. On écrit :\n\n$$\\lim_{x \\to a} f(x) = L$$\n\n**Méthode n°1 — la substitution.** Si $f$ est définie en $a$, on remplace :\n\n$$\\lim_{x \\to 2} (3x^2 - 1) = 3(2)^2 - 1 = 11$$\n\n**Les 4 formes indéterminées** à reconnaître immédiatement :\n\n- $\\dfrac{0}{0}$\n- $\\dfrac{\\infty}{\\infty}$\n- $\\infty - \\infty$\n- $0 \\times \\infty$\n\nDès que tu vois l'une d'elles, il faut **transformer** l'expression (factoriser, conjugué, simplifier) avant de calculer.",
        "ar": {
          "title": "فهم النهاية",
          "body": "تصف النهاية سلوك دالة عندما يقترب $x$ من قيمة ما. نكتب:\n\n$$\\lim_{x \\to a} f(x) = L$$\n\n**الطريقة الأولى — التعويض المباشر.** إذا كانت $f$ معرفة في $a$، نعوض:\n\n$$\\lim_{x \\to 2} (3x^2 - 1) = 3(2)^2 - 1 = 11$$\n\n**حالات عدم التعيين الأربع** التي يجب التعرف عليها فوراً:\n\n- $\\dfrac{0}{0}$\n- $\\dfrac{\\infty}{\\infty}$\n- $\\infty - \\infty$\n- $0 \\times \\infty$\n\nبمجرد رؤية إحداها، يجب **تحويل** العبارة (التحليل، المرافق، التبسيط) قبل الحساب.",
          "checkpoint": {
            "q": "$\\lim_{x \\to 1} \\dfrac{x^2-1}{x-1}$ يساوي:",
            "options": [
              "$0$",
              "$1$",
              "$2$",
              "$+\\infty$"
            ],
            "answer": 2,
            "explain": "نحلل: $\\dfrac{x^2-1}{x-1} = \\dfrac{(x-1)(x+1)}{x-1} = x+1$، إذن النهاية $1+1 = 2$. كانت حالة $\\frac{0}{0}$."
          }
        },
        "checkpoint": {
          "q": "$\\lim_{x \\to 1} \\dfrac{x^2-1}{x-1}$ vaut :",
          "options": [
            "$0$",
            "$1$",
            "$2$",
            "$+infty$"
          ],
          "answer": 2,
          "explain": "On factorise : $\\dfrac{x^2-1}{x-1} = \\dfrac{(x-1)(x+1)}{x-1} = x+1$, donc la limite vaut $1+1 = 2$. C'était une forme $\\frac{0}{0}$."
        }
      },
      {
        "title": "Continuité d'une fonction",
        "body": "$f$ est **continue en $a$** si :\n\n$$\\lim_{x \\to a} f(x) = f(a)$$\n\nAutrement dit : on peut tracer la courbe sans lever le crayon.\n\n**Théorème des valeurs intermédiaires (TVI).** Si $f$ est continue sur $[a,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, alors l'équation $f(x)=k$ admet **au moins une solution** dans $[a,b]$.\n\n> Astuce examen : le TVI sert surtout à justifier l'existence d'une solution, puis on ajoute la stricte monotonie pour l'**unicité**.",
        "ar": {
          "title": "اتصال دالة",
          "body": "تكون $f$ **متصلة في $a$** إذا:\n\n$$\\lim_{x \\to a} f(x) = f(a)$$\n\nبعبارة أخرى: يمكن رسم المنحنى دون رفع القلم.\n\n**مبرهنة القيم الوسيطية (TVI).** إذا كانت $f$ متصلة على $[a,b]$ وكان $k$ محصوراً بين $f(a)$ و $f(b)$، فإن المعادلة $f(x)=k$ تقبل **حلاً واحداً على الأقل** في $[a,b]$.\n\n> نصيحة الامتحان: تُستعمل TVI خصوصاً لإثبات وجود حل، ثم نضيف الرتابة الصارمة من أجل **الوحدانية**.",
          "checkpoint": {
            "q": "تسمح TVI بتأكيد أن $f(x)=0$ تقبل حلاً في $[a,b]$ عندما:",
            "options": [
              "$f$ متصلة و $f(a)$ و $f(b)$ لهما إشارتان متعاكستان",
              "$f$ قابلة للاشتقاق على $[a,b]$",
              "$f(a)=f(b)$",
              "$f$ تزايدية فقط"
            ],
            "answer": 0,
            "explain": "الاتصال مع تغير الإشارة يعطي جذراً. الاشتقاق وحده أو التزايد وحده لا يكفي."
          }
        },
        "checkpoint": {
          "q": "Le TVI permet d'affirmer que $f(x)=0$ admet une solution dans $[a,b]$ lorsque :",
          "options": [
            "$f$ est continue et $f(a)$ et $f(b)$ sont de signes contraires",
            "$f$ est dérivable sur $[a,b]$",
            "$f(a)=f(b)$",
            "$f$ est croissante seulement"
          ],
          "answer": 0,
          "explain": "Continuité + changement de signe donnent une racine. La dérivabilité seule ou la croissance seule ne suffisent pas."
        }
      },
      {
        "title": "Lever une indétermination",
        "body": "Trois réflexes selon la forme :\n\n1. **Polynômes** : factoriser par le terme de plus haut degré.\n2. **Racines carrées** : multiplier par l'expression conjuguée.\n3. **Quotients rationnels** : factoriser numérateur et dénominateur.\n\nExemple avec conjugué :\n\n$$\\lim_{x \\to 0} \\frac{\\sqrt{x+1}-1}{x} = \\lim_{x \\to 0} \\frac{x}{x(\\sqrt{x+1}+1)} = \\frac{1}{2}$$\n\nExemple en $+\\infty$ :\n\n$$\\lim_{x \\to +\\infty} \\frac{2x^2+3}{x^2-x} = \\lim_{x \\to +\\infty} \\frac{2 + \\frac{3}{x^2}}{1 - \\frac{1}{x}} = 2$$",
        "ar": {
          "title": "رفع حالة عدم التعيين",
          "body": "ثلاث ردود فعل حسب الشكل:\n\n1. **كثيرات الحدود**: التحليل بالحد ذي الدرجة الأعلى.\n2. **الجذور المربعة**: الضرب في العبارة المرافقة.\n3. **خوارج نسبية**: تحليل البسط والمقام.\n\nمثال بالمرافق:\n\n$$\\lim_{x \\to 0} \\frac{\\sqrt{x+1}-1}{x} = \\lim_{x \\to 0} \\frac{x}{x(\\sqrt{x+1}+1)} = \\frac{1}{2}$$\n\nمثال عند $+\\infty$:\n\n$$\\lim_{x \\to +\\infty} \\frac{2x^2+3}{x^2-x} = \\lim_{x \\to +\\infty} \\frac{2 + \\frac{3}{x^2}}{1 - \\frac{1}{x}} = 2$$",
          "checkpoint": {
            "q": "$\\lim_{x \\to +\\infty} \\dfrac{5x^3 - x}{2x^3 + 7}$ يساوي:",
            "options": [
              "$0$",
              "$\\dfrac{5}{2}$",
              "$+\\infty$",
              "$\\dfrac{2}{5}$"
            ],
            "answer": 1,
            "explain": "نحلل بـ $x^3$ في البسط والمقام: الحدود في $1/x$ تتجه إلى 0 ويبقى $5/2$."
          }
        },
        "checkpoint": {
          "q": "$\\lim_{x \\to +\\infty} \\dfrac{5x^3 - x}{2x^3 + 7}$ vaut :",
          "options": [
            "$0$",
            "$dfrac{5}{2}$",
            "$+infty$",
            "$dfrac{2}{5}$"
          ],
          "answer": 1,
          "explain": "On factorise par $x^3$ en haut et en bas : les termes en $1/x$ tendent vers 0 et il reste $5/2$."
        }
      }
    ],
    "extra": [
      {
        "q": "$\\lim_{x \\to +\\infty} \\dfrac{1}{x}$ vaut :",
        "options": [
          "$1$",
          "$0$",
          "$+infty$",
          "$-infty$"
        ],
        "answer": 1,
        "explain": "Quand $x$ devient très grand, $1/x$ devient très petit : la limite est 0."
      },
      {
        "q": "Une fonction continue sur $[0,2]$ avec $f(0)=-1$ et $f(2)=3$ :",
        "options": [
          "admet au moins une solution à $f(x)=0$",
          "n'admet aucune solution à $f(x)=0$",
          "est forcément croissante",
          "n'est pas définie en 1"
        ],
        "answer": 0,
        "explain": "0 est entre $-1$ et $3$, et $f$ est continue : le TVI garantit une solution."
      }
    ],
    "extraAr": [
      {
        "q": "$\\lim_{x \\to +\\infty} \\dfrac{1}{x}$ يساوي:",
        "options": [
          "$1$",
          "$0$",
          "$+\\infty$",
          "$-\\infty$"
        ],
        "answer": 1,
        "explain": "عندما يصبح $x$ كبيراً جداً يصبح $1/x$ صغيراً جداً: النهاية 0."
      },
      {
        "q": "دالة متصلة على $[0,2]$ مع $f(0)=-1$ و $f(2)=3$:",
        "options": [
          "تقبل حلاً واحداً على الأقل لـ $f(x)=0$",
          "لا تقبل أي حل لـ $f(x)=0$",
          "تزايدية بالضرورة",
          "غير معرفة في 1"
        ],
        "answer": 0,
        "explain": "0 محصور بين $-1$ و $3$، و $f$ متصلة: TVI يضمن حلاً."
      }
    ],
    "module": "Analyse",
    "examTag": "National"
  },
  {
    "slug": "math-derivation",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Dérivation et étude des fonctions",
      "ar": "Dérivation et étude des fonctions"
    },
    "summary": {
      "fr": "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
      "ar": "Nombre dérivé, tangente, dérivabilité, variations et branches infinies."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Le nombre dérivé",
        "body": "Le nombre dérivé $f'(a)$ est la **pente de la tangente** à la courbe au point d'abscisse $a$ :\n\n$$f'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h}$$\n\nLa tangente au point $(a, f(a))$ a pour équation :\n\n$$y = f'(a)(x-a) + f(a)$$\n\nExemple : $f(x)=x^2$, donc $f'(x)=2x$ et $f'(3)=6$.",
        "ar": {
          "title": "العدد المشتق",
          "body": "العدد المشتق $f'(a)$ هو **ميل المماس** للمنحنى عند النقطة ذات الأفصول $a$:\n\n$$f'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h}$$\n\nالمماس عند النقطة $(a, f(a))$ معادلته:\n\n$$y = f'(a)(x-a) + f(a)$$\n\nمثال: $f(x)=x^2$، إذن $f'(x)=2x$ و $f'(3)=6$.",
          "checkpoint": {
            "q": "$f(x)=x^2$. ميل المماس في $x=3$ يساوي:",
            "options": [
              "$3$",
              "$6$",
              "$9$",
              "$2$"
            ],
            "answer": 1,
            "explain": "$f'(x)=2x$، إذن $f'(3)=2\\times 3=6$."
          }
        },
        "checkpoint": {
          "q": "$f(x)=x^2$. La pente de la tangente en $x=3$ vaut :",
          "options": [
            "$3$",
            "$6$",
            "$9$",
            "$2$"
          ],
          "answer": 1,
          "explain": "$f'(x)=2x$, donc $f'(3)=2\\times 3=6$."
        }
      },
      {
        "title": "Les dérivées à connaître",
        "body": "**Formules de base**\n\n$$(x^n)' = n x^{n-1} \\qquad (\\sqrt{x})' = \\frac{1}{2\\sqrt{x}} \\qquad \\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}$$\n\n$$(\\ln x)' = \\frac{1}{x} \\qquad (e^x)' = e^x$$\n\n**Opérations**\n\n$$(uv)' = u'v + uv' \\qquad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$$\n\n$$(u\\circ v)' = v' \\times u'(v)$$\n\n> Erreur classique : $(uv)' \\neq u'v'$. C'est la formule du produit, pas une simple multiplication.",
        "ar": {
          "title": "المشتقات الواجب معرفتها",
          "body": "**الصيغ الأساسية**\n\n$$(x^n)' = n x^{n-1} \\qquad (\\sqrt{x})' = \\frac{1}{2\\sqrt{x}} \\qquad \\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}$$\n\n$$(\\ln x)' = \\frac{1}{x} \\qquad (e^x)' = e^x$$\n\n**العمليات**\n\n$$(uv)' = u'v + uv' \\qquad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$$\n\n$$(u\\circ v)' = v' \\times u'(v)$$\n\n> خطأ شائع: $(uv)' \\neq u'v'$. إنها صيغة الجداء وليست ضرباً بسيطاً.",
          "checkpoint": {
            "q": "$f(x)=x^3 - 3x$. ما هي $f'(x)$؟",
            "options": [
              "$3x^2-3$",
              "$3x^2-3x$",
              "$x^2-3$",
              "$3x-3$"
            ],
            "answer": 0,
            "explain": "$(x^3)'=3x^2$ و $(-3x)'=-3$، إذن $f'(x)=3x^2-3$."
          }
        },
        "checkpoint": {
          "q": "$f(x)=x^3 - 3x$. Quelle est $f'(x)$ ?",
          "options": [
            "$3x^2-3$",
            "$3x^2-3x$",
            "$x^2-3$",
            "$3x-3$"
          ],
          "answer": 0,
          "explain": "$(x^3)'=3x^2$ et $(-3x)'=-3$, donc $f'(x)=3x^2-3$."
        }
      },
      {
        "title": "Variations et extremum",
        "body": "Le signe de $f'$ donne le sens de variation :\n\n- $f' > 0$ sur un intervalle $\\Rightarrow f$ **croissante**\n- $f' < 0$ sur un intervalle $\\Rightarrow f$ **décroissante**\n- $f' = 0$ en changeant de signe $\\Rightarrow$ **extremum local**\n\nPour un extremum en $a$ : si $f'$ passe de $+$ à $-$, c'est un **maximum** ; de $-$ à $+$, un **minimum**.\n\n**Méthode** : calculer $f'$, étudier son signe dans un tableau, puis conclure sur les variations et les extremums.",
        "ar": {
          "title": "التغيرات والقيم الحدية",
          "body": "إشارة $f'$ تعطي اتجاه التغير:\n\n- $f' > 0$ على مجال $\\Rightarrow f$ **تزايدية**\n- $f' < 0$ على مجال $\\Rightarrow f$ **تناقصية**\n- $f' = 0$ مع تغير الإشارة $\\Rightarrow$ **قيمة حدية محلية**\n\nمن أجل قيمة حدية في $a$: إذا انتقلت $f'$ من $+$ إلى $-$ فهي **قيمة عظمى**؛ ومن $-$ إلى $+$ فهي **قيمة صغرى**.\n\n**الطريقة**: احسب $f'$، ادرس إشارتها في جدول، ثم استنتج التغيرات والقيم الحدية.",
          "checkpoint": {
            "q": "إذا انتقلت $f'$ من سالبة إلى موجبة في $a$، فإن $f(a)$ هي:",
            "options": [
              "قيمة عظمى محلية",
              "قيمة صغرى محلية",
              "نقطة انعطاف",
              "مقاربة"
            ],
            "answer": 1,
            "explain": "الدالة تنزل ثم تصعد: $f(a)$ أدنى نقطة، إذن قيمة صغرى محلية."
          }
        },
        "checkpoint": {
          "q": "Si $f'$ passe de négative à positive en $a$, alors $f(a)$ est :",
          "options": [
            "un maximum local",
            "un minimum local",
            "un point d'inflexion",
            "une asymptote"
          ],
          "answer": 1,
          "explain": "La fonction descend puis remonte : $f(a)$ est le point le plus bas, donc un minimum local."
        }
      }
    ],
    "extra": [
      {
        "q": "$f(x)=e^x \\cos x$. Quelle est $f'(x)$ ?",
        "options": [
          "$e^x(\\cos x - \\sin x)$",
          "$-e^x \\sin x$",
          "$e^x(\\cos x + \\sin x)$",
          "$e^x \\sin x$"
        ],
        "answer": 0,
        "explain": "Produit : $(uv)'=u'v+uv' = e^x\\cos x + e^x(-\\sin x) = e^x(\\cos x-\\sin x)$."
      },
      {
        "q": "Sur un intervalle où $f'(x)<0$, la fonction $f$ est :",
        "options": [
          "croissante",
          "décroissante",
          "constante",
          "non dérivable"
        ],
        "answer": 1,
        "explain": "Une dérivée négative signifie que la fonction descend : elle est décroissante."
      }
    ],
    "extraAr": [
      {
        "q": "$f(x)=e^x \\cos x$. ما هي $f'(x)$؟",
        "options": [
          "$e^x(\\cos x - \\sin x)$",
          "$-e^x \\sin x$",
          "$e^x(\\cos x + \\sin x)$",
          "$e^x \\sin x$"
        ],
        "answer": 0,
        "explain": "جداء: $(uv)'=u'v+uv' = e^x\\cos x + e^x(-\\sin x) = e^x(\\cos x-\\sin x)$."
      },
      {
        "q": "على مجال حيث $f'(x)<0$، الدالة $f$:",
        "options": [
          "تزايدية",
          "تناقصية",
          "ثابتة",
          "غير قابلة للاشتقاق"
        ],
        "answer": 1,
        "explain": "مشتقة سالبة تعني أن الدالة تنزل: إنها تناقصية."
      }
    ],
    "module": "Analyse",
    "examTag": "National"
  },
  {
    "slug": "math-suites",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Suites numériques",
      "ar": "Suites numériques"
    },
    "summary": {
      "fr": "Suites arithmétiques, géométriques, convergence et suites récurrentes.",
      "ar": "Suites arithmétiques, géométriques, convergence et suites récurrentes."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Suites arithmétiques",
        "body": "Une suite arithmétique a une raison $r$ constante : $u_{n+1}=u_n+r$.\\n\\nTerme général : $u_n = u_0 + n r$.\\n\\nSomme : $S_n = \\\\frac{(n+1)(u_0+u_n)}{2}$.",
        "checkpoint": {
          "q": "Si $u_0=2$ et $r=3$, alors $u_3=$",
          "options": [
            "8",
            "11",
            "14",
            "5"
          ],
          "answer": 1,
          "explain": "$u_3=2+3\\times3=11$."
        },
        "ar": {
          "title": "المتتاليات الحسابية",
          "body": "المتتالية الحسابية أساسها $r$ ثابت: $u_{n+1}=u_n+r$.\n\nالحد العام: $u_n = u_0 + n r$.\n\nالمجموع: $S_n = \\dfrac{(n+1)(u_0+u_n)}{2}$.",
          "checkpoint": {
            "q": "إذا كان $u_0=2$ و $r=3$، فإن $u_3=$",
            "options": [
              "8",
              "11",
              "14",
              "5"
            ],
            "answer": 1,
            "explain": "$u_3=2+3\\times3=11$."
          }
        }
      },
      {
        "title": "Suites géométriques",
        "body": "Suite géométrique : $u_{n+1}=q u_n$.\\n\\nTerme général : $u_n = u_0 q^n$.\\n\\nSomme (si $q\\\\neq1$) : $S_n = u_0\\\\frac{1-q^{n+1}}{1-q}$.",
        "checkpoint": {
          "q": "Si $u_0=1$ et $q=2$, alors $u_4=$",
          "options": [
            "8",
            "16",
            "32",
            "4"
          ],
          "answer": 1,
          "explain": "$u_4=1\\times2^4=16$."
        },
        "ar": {
          "title": "المتتاليات الهندسية",
          "body": "المتتالية الهندسية: $u_{n+1}=q\\,u_n$.\n\nالحد العام: $u_n = u_0 q^n$.\n\nالمجموع (إذا $q\\neq1$): $S_n = u_0\\dfrac{1-q^{n+1}}{1-q}$.",
          "checkpoint": {
            "q": "إذا كان $u_0=1$ و $q=2$، فإن $u_4=$",
            "options": [
              "8",
              "16",
              "32",
              "4"
            ],
            "answer": 1,
            "explain": "$u_4=1\\times2^4=16$."
          }
        }
      }
    ],
    "extra": [
      {
        "q": "Une suite géométrique de raison 1 est :",
        "options": [
          "Constante",
          "Croissante",
          "Décroissante",
          "Divergente"
        ],
        "answer": 0,
        "explain": "Raison 1 → tous les termes égaux."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Suites numériques » ?",
        "options": [
          "Suites numériques",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Suites numériques."
      },
      {
        "q": "Révision 5 : quelle est la conclusion clé de la leçon « Suites numériques » ?",
        "options": [
          "Suites numériques",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Suites numériques."
      }
    ],
    "extraAr": [
      {
        "q": "المتتالية الهندسية أساسها 1 هي:",
        "options": [
          "ثابتة",
          "تزايدية",
          "تناقصية",
          "متباعدة"
        ],
        "answer": 0,
        "explain": "الأساس 1 ← كل الحدود متساوية."
      }
    ],
    "module": "Analyse",
    "examTag": "National"
  },
  {
    "slug": "math-fonctions-logarithmiques",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Fonctions logarithmiques",
      "ar": "Fonctions logarithmiques"
    },
    "summary": {
      "fr": "Fonction ln, propriétés algébriques, limites usuelles et équations.",
      "ar": "Fonction ln, propriétés algébriques, limites usuelles et équations."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Fonctions logarithmiques",
        "body": "Fonction ln, propriétés algébriques, limites usuelles et équations.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Fonctions logarithmiques » ?",
          "options": [
            "Fonctions logarithmiques",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Fonctions logarithmiques."
        }
      },
      {
        "title": "Fonctions logarithmiques",
        "body": "Fonction ln, propriétés algébriques, limites usuelles et équations.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Fonctions logarithmiques » ?",
          "options": [
            "Fonction ln, propriétés algébriques, limites usuelles et équations.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Fonction ln, propriétés algébriques, limites usuelles et équations."
        }
      },
      {
        "title": "Fonctions logarithmiques",
        "body": "Fonction ln, propriétés algébriques, limites usuelles et équations.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Fonctions logarithmiques » ?",
          "options": [
            "Fonctions",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Fonctions."
        }
      },
      {
        "title": "Fonctions logarithmiques",
        "body": "Fonction ln, propriétés algébriques, limites usuelles et équations.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Fonctions logarithmiques » ?",
          "options": [
            "Fonctions logarithmiques",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Fonctions logarithmiques."
        }
      },
      {
        "title": "Fonctions logarithmiques",
        "body": "Fonction ln, propriétés algébriques, limites usuelles et équations.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Fonctions logarithmiques » ?",
          "options": [
            "Fonctions logarithmiques",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Fonctions logarithmiques."
        }
      }
    ],
    "extra": [],
    "examTag": "National",
    "module": "Analyse"
  },
  {
    "slug": "math-logarithme-2bac",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Fonctions exponentielles",
      "ar": "Fonctions exponentielles"
    },
    "summary": {
      "fr": "Fonction exp, croissance comparée, équations et étude de fonctions.",
      "ar": "Fonction exp, croissance comparée, équations et étude de fonctions."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Fonction logarithme népérien",
        "body": "$\\ln$ est définie sur $]0, +\\infty[$, strictement croissante.\n\nPropriétés: $\\ln(ab)=\\ln a + \\ln b$, $\\ln(a^n)=n\\ln a$, $\\ln 1 = 0$.\n\nDérivée: $(\\ln x)' = 1/x$.",
        "checkpoint": {
          "q": "$\\ln(e^3)$ vaut:",
          "options": [
            "$3$",
            "$e^3$",
            "$1$",
            "$0$"
          ],
          "answer": 0,
          "explain": "$\\ln(e^3)=3$."
        },
        "ar": {
          "title": "دالة اللوغاريتم",
          "body": "$\\ln$ معرفة على $]0,+\\infty[$ ومتزايدة، و $\\ln 1 = 0$.\n\nخصائص: $\\ln(ab)=\\ln a+\\ln b$، $\\ln(a/b)=\\ln a-\\ln b$، $\\ln(a^n)=n\\ln a$.\n\nالمشتقة: $(\\ln x)' = \\dfrac{1}{x}$.",
          "checkpoint": {
            "q": "$\\ln(e^3)$ يساوي:",
            "options": [
              "$3$",
              "$e^3$",
              "$1$",
              "$0$"
            ],
            "answer": 0,
            "explain": "$\\ln(e^3)=3$."
          }
        }
      },
      {
        "title": "Fonction exponentielle",
        "body": "$\\exp(x)=e^x$ est définie sur $\\mathbb{R}$, strictement positive.\n\nPropriétés: $e^{a+b}=e^a e^b$, $(e^x)'=e^x$.\n\n$\\lim_{x\\to-\\infty} e^x = 0$, $\\lim_{x\\to+\\infty} e^x = +\\infty$.",
        "checkpoint": {
          "q": "La dérivée de $e^x$ est:",
          "options": [
            "$x e^{x-1}$",
            "$e^x$",
            "$1$",
            "$0$"
          ],
          "answer": 1,
          "explain": "$(e^x)'=e^x$."
        },
        "ar": {
          "title": "الدالة الأسية",
          "body": "$e^x$ معرفة على $\\mathbb{R}$ وموجبة دائماً، و $(e^x)' = e^x$.\n\n$e^0 = 1$، $e^{a+b} = e^a e^b$، $e^{\\ln x} = x$ و $\\ln(e^x) = x$.\n\nالدالتان $\\ln$ و $\\exp$ متعاكستان.",
          "checkpoint": {
            "q": "مشتقة $e^x$ هي:",
            "options": [
              "$x e^{x-1}$",
              "$e^x$",
              "$1$",
              "$0$"
            ],
            "answer": 1,
            "explain": "$(e^x)'=e^x$."
          }
        }
      },
      {
        "title": "Équations et inéquations",
        "body": "$e^x = a \\iff x = \\ln a$ (pour $a>0$).\n\n$\\ln x = a \\iff x = e^a$.\n\nInéquation: comme $\\ln$ croissante, $\\ln x < a \\iff x < e^a$.",
        "checkpoint": {
          "q": "Résoudre $e^x = 5$:",
          "options": [
            "$x=\\ln 5$",
            "$x=5$",
            "$x=e^5$",
            "$x=0$"
          ],
          "answer": 0,
          "explain": "$x = \\ln 5$."
        },
        "ar": {
          "title": "المعادلات والمتراجحات",
          "body": "لحل $e^{2x} - 3e^x + 2 = 0$ نضع $X = e^x$ فنحصل على معادلة من الدرجة الثانية.\n\nنحل في $X$ ثم نعود إلى $x$ عبر $x = \\ln X$ (مع $X > 0$).\n\n> تحقق دائماً من إشارة الحلول قبل تطبيق اللوغاريتم.",
          "checkpoint": {
            "q": "حل $e^x = 5$:",
            "options": [
              "$x=\\ln 5$",
              "$x=5$",
              "$x=e^5$",
              "$x=0$"
            ],
            "answer": 0,
            "explain": "$x = \\ln 5$."
          }
        }
      }
    ],
    "extra": [
      {
        "q": "$\\ln 1$ vaut:",
        "options": [
          "$1$",
          "$0$",
          "$e$",
          "$-1$"
        ],
        "answer": 1,
        "explain": "$\\ln 1 = 0$."
      },
      {
        "q": "$e^0$ vaut:",
        "options": [
          "$0$",
          "$1$",
          "$e$",
          "$-1$"
        ],
        "answer": 1,
        "explain": "$e^0 = 1$."
      }
    ],
    "extraAr": [
      {
        "q": "$\\ln 1$ يساوي:",
        "options": [
          "$1$",
          "$0$",
          "$e$",
          "$-1$"
        ],
        "answer": 1,
        "explain": "$\\ln 1 = 0$."
      },
      {
        "q": "$e^0$ يساوي:",
        "options": [
          "$0$",
          "$1$",
          "$e$",
          "$-1$"
        ],
        "answer": 1,
        "explain": "$e^0 = 1$."
      }
    ],
    "module": "Algèbre",
    "examTag": "National"
  },
  {
    "slug": "math-calcul-integral",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Calcul intégral",
      "ar": "Calcul intégral"
    },
    "summary": {
      "fr": "Primitives usuelles, intégration par parties et calcul d'aires.",
      "ar": "Primitives usuelles, intégration par parties et calcul d'aires."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Calcul intégral",
        "body": "Primitives usuelles, intégration par parties et calcul d'aires.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Calcul intégral » ?",
          "options": [
            "Calcul intégral",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Calcul intégral."
        }
      },
      {
        "title": "Calcul intégral",
        "body": "Primitives usuelles, intégration par parties et calcul d'aires.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Calcul intégral » ?",
          "options": [
            "Primitives usuelles, intégration par parties et calcul d'aires.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Primitives usuelles, intégration par parties et calcul d'aires."
        }
      },
      {
        "title": "Calcul intégral",
        "body": "Primitives usuelles, intégration par parties et calcul d'aires.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Calcul intégral » ?",
          "options": [
            "Calcul",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Calcul."
        }
      },
      {
        "title": "Calcul intégral",
        "body": "Primitives usuelles, intégration par parties et calcul d'aires.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Calcul intégral » ?",
          "options": [
            "Calcul intégral",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Calcul intégral."
        }
      },
      {
        "title": "Calcul intégral",
        "body": "Primitives usuelles, intégration par parties et calcul d'aires.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Calcul intégral » ?",
          "options": [
            "Calcul intégral",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Calcul intégral."
        }
      }
    ],
    "extra": [],
    "examTag": "National",
    "module": "Analyse"
  },
  {
    "slug": "math-equations-differentielles-2bac",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Équations différentielles",
      "ar": "Équations différentielles"
    },
    "summary": {
      "fr": "Résoudre y'=ay, y'+ay=b et y''+ω²y=0 avec conditions initiales.",
      "ar": "Résoudre y'=ay, y'+ay=b et y''+ω²y=0 avec conditions initiales."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Équations du premier ordre",
        "body": "**Équation homogène** $y'=ay$ : les solutions sont\n\n$$y(x) = C e^{ax}, \\quad C \\in \\mathbb{R}$$\n\n**Avec second membre constant** $y'=ay+b$ : la solution particulière constante est $y_p=-\\dfrac{b}{a}$ (si $a\\ne0$). La solution générale est\n\n$$y(x) = C e^{ax} - \\dfrac{b}{a}$$\n\nLa constante $C$ se fixe avec la condition initiale $y(x_0)=y_0$.",
        "ar": {
          "title": "معادلات من الدرجة الأولى",
          "body": "**المعادلة المتجانسة** $y'=ay$: حلولها\n\n$$y(x) = C e^{ax}, \\quad C \\in \\mathbb{R}$$\n\n**مع طرف ثانٍ ثابت** $y'=ay+b$: الحل الخاص الثابت هو $y_p=-\\dfrac{b}{a}$ (إذا $a\\ne0$). الحل العام هو\n\n$$y(x) = C e^{ax} - \\dfrac{b}{a}$$\n\nيُحدد الثابت $C$ بالشرط الابتدائي $y(x_0)=y_0$.",
          "checkpoint": {
            "q": "حلول $y'=ay$ هي:",
            "options": [
              "$C e^{ax}$",
              "$C e^{-ax}$",
              "$C+ax$",
              "$C\\ln x$"
            ],
            "answer": 0,
            "explain": "الحل العام للمعادلة المتجانسة هو $y=Ce^{ax}$."
          }
        },
        "checkpoint": {
          "q": "Les solutions de $y'=ay$ sont :",
          "options": [
            "$C e^{ax}$",
            "$C e^{-ax}$",
            "$C+ax$",
            "$C\\ln x$"
          ],
          "answer": 0,
          "explain": "La solution générale de l'équation homogène est $y=Ce^{ax}$."
        }
      },
      {
        "title": "Équation du second ordre",
        "body": "Pour $y''+\\omega^2 y=0$ ($\\omega>0$), les solutions sont\n\n$$y(x)=A\\cos(\\omega x)+B\\sin(\\omega x)$$\n\nou, sous forme amplitude-phase,\n\n$$y(x)=A_m\\cos(\\omega x+\\varphi)$$\n\n$A$ et $B$ (ou $A_m$ et $\\varphi$) se déterminent avec $y(0)$ et $y'(0)$. C'est l'équation d'un oscillateur harmonique (ressort, pendule, circuit LC).",
        "ar": {
          "title": "المعادلة من الدرجة الثانية",
          "body": "من أجل $y''+\\omega^2 y=0$ ($\\omega>0$)، الحلول هي\n\n$$y(x)=A\\cos(\\omega x)+B\\sin(\\omega x)$$\n\nأو بصيغة السعة والطور:\n\n$$y(x)=A_m\\cos(\\omega x+\\varphi)$$\n\nيُحدد $A$ و $B$ (أو $A_m$ و $\\varphi$) بواسطة $y(0)$ و $y'(0)$. إنها معادلة مذبذب توافقي (نابض، نواس، دارة LC).",
          "checkpoint": {
            "q": "حلول $y''+\\omega^2 y=0$ تحتوي:",
            "options": [
              "أسية فقط",
              "جيب وجيب تمام",
              "كثير حدود",
              "لوغاريتم"
            ],
            "answer": 1,
            "explain": "الحل يجمع $\\cos(\\omega x)$ و $\\sin(\\omega x)$."
          }
        },
        "checkpoint": {
          "q": "Les solutions de $y''+\\omega^2 y=0$ font intervenir :",
          "options": [
            "une exponentielle seule",
            "cosinus et sinus",
            "un polynôme",
            "un logarithme"
          ],
          "answer": 1,
          "explain": "La solution combine $\\cos(\\omega x)$ et $\\sin(\\omega x)$."
        }
      }
    ],
    "extra": [
      {
        "q": "Pour $y'=ay+b$ avec $a\\ne0$, une solution particulière est :",
        "options": [
          "$y_p=b$",
          "$y_p=-b/a$",
          "$y_p=0$",
          "$y_p=ax$"
        ],
        "answer": 1,
        "explain": "La constante $y_p=-b/a$ annule $ay+b$."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Équations différentielles » ?",
        "options": [
          "Équations différentielles",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Équations différentielles."
      },
      {
        "q": "Révision 5 : quelle est la conclusion clé de la leçon « Équations différentielles » ?",
        "options": [
          "Équations différentielles",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Équations différentielles."
      }
    ],
    "extraAr": [
      {
        "q": "من أجل $y'=ay+b$ مع $a\\ne0$، حل خاص هو:",
        "options": [
          "$y_p=b$",
          "$y_p=-b/a$",
          "$y_p=0$",
          "$y_p=ax$"
        ],
        "answer": 1,
        "explain": "الثابت $y_p=-b/a$ يجعل $ay+b$ منعدماً."
      }
    ],
    "module": "Analyse",
    "examTag": "National"
  },
  {
    "slug": "math-complexes",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Nombres complexes",
      "ar": "Nombres complexes"
    },
    "summary": {
      "fr": "Forme algébrique, trigonométrique, exponentielle et géométrie.",
      "ar": "Forme algébrique, trigonométrique, exponentielle et géométrie."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "La forme algébrique",
        "body": "Un nombre complexe s'écrit $z = a + ib$ avec $i^2 = -1$.\n\n- $a = \\operatorname{Re}(z)$ (partie réelle)\n- $b = \\operatorname{Im}(z)$ (partie imaginaire)\n- $\\bar{z} = a - ib$ (conjugué)\n\n**Calculs** : on additionne partie réelle avec partie réelle, et on utilise $i^2=-1$ pour simplifier.\n\n$$(2+3i)(1-i) = 2 - 2i + 3i - 3i^2 = 5 + i$$",
        "ar": {
          "title": "الشكل الجبري",
          "body": "يُكتب العدد العقدي $z = a + ib$ حيث $i^2 = -1$.\n\n- $a = \\operatorname{Re}(z)$ (الجزء الحقيقي)\n- $b = \\operatorname{Im}(z)$ (الجزء التخيلي)\n- $\\bar{z} = a - ib$ (المرافق)\n\n**الحساب**: نجمع الجزء الحقيقي مع الحقيقي، ونستعمل $i^2=-1$ للتبسيط.\n\n$$(2+3i)(1-i) = 2 - 2i + 3i - 3i^2 = 5 + i$$",
          "checkpoint": {
            "q": "$(1+i)^2$ يساوي:",
            "options": [
              "$2$",
              "$2i$",
              "$1+2i$",
              "$0$"
            ],
            "answer": 1,
            "explain": "$(1+i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i$."
          }
        },
        "checkpoint": {
          "q": "$(1+i)^2$ vaut :",
          "options": [
            "$2$",
            "$2i$",
            "$1+2i$",
            "$0$"
          ],
          "answer": 1,
          "explain": "$(1+i)^2 = 1 + 2i + i^2 = 1 + 2i - 1 = 2i$."
        }
      },
      {
        "title": "Module et argument",
        "body": "Le module est la distance à l'origine :\n\n$$|z| = \\sqrt{a^2+b^2}$$\n\nL'argument $\\theta$ est l'angle avec l'axe des réels, défini par :\n\n$$\\cos\\theta = \\frac{a}{|z|}, \\qquad \\sin\\theta = \\frac{b}{|z|}$$\n\nPropriétés utiles : $|z_1 z_2| = |z_1||z_2|$ et $\\arg(z_1 z_2) = \\arg z_1 + \\arg z_2$.\n\nExemple : $|3+4i| = \\sqrt{9+16} = 5$.",
        "ar": {
          "title": "المعيار والعمدة",
          "body": "المعيار هو المسافة إلى المبدأ:\n\n$$|z| = \\sqrt{a^2+b^2}$$\n\nالعمدة $\\theta$ هي الزاوية مع محور الأعداد الحقيقية، وتُعرَّف بـ:\n\n$$\\cos\\theta = \\frac{a}{|z|}, \\qquad \\sin\\theta = \\frac{b}{|z|}$$\n\nخصائص مفيدة: $|z_1 z_2| = |z_1||z_2|$ و $\\arg(z_1 z_2) = \\arg z_1 + \\arg z_2$.\n\nمثال: $|3+4i| = \\sqrt{9+16} = 5$.",
          "checkpoint": {
            "q": "$|3+4i|$ يساوي:",
            "options": [
              "$7$",
              "$5$",
              "$25$",
              "$1$"
            ],
            "answer": 1,
            "explain": "$\\sqrt{3^2+4^2}=\\sqrt{25}=5$. إنه الثلاثي 3-4-5."
          }
        },
        "checkpoint": {
          "q": "$|3+4i|$ vaut :",
          "options": [
            "$7$",
            "$5$",
            "$25$",
            "$1$"
          ],
          "answer": 1,
          "explain": "$\\sqrt{3^2+4^2}=\\sqrt{25}=5$. C'est le triplet pythagoricien 3-4-5."
        }
      },
      {
        "title": "Forme exponentielle",
        "body": "Avec $r = |z|$ et $\\theta = \\arg(z)$ :\n\n$$z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$$\n\nCette forme simplifie les produits, les puissances et les racines :\n\n$$z_1 z_2 = r_1 r_2 e^{i(\\theta_1+\\theta_2)} \\qquad z^n = r^n e^{in\\theta}$$\n\n**Formule d'Euler** : $e^{i\\pi} = -1$ et $e^{i\\pi/2} = i$.\n\n> Pense à toujours ramener l'argument dans $]-\\pi, \\pi]$ pour comparer deux écritures.",
        "ar": {
          "title": "الشكل الأسي",
          "body": "مع $r = |z|$ و $\\theta = \\arg(z)$:\n\n$$z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$$\n\nهذا الشكل يبسط الجداءات والقوى والجذور:\n\n$$z_1 z_2 = r_1 r_2 e^{i(\\theta_1+\\theta_2)} \\qquad z^n = r^n e^{in\\theta}$$\n\n**صيغة أويلر**: $e^{i\\pi} = -1$ و $e^{i\\pi/2} = i$.\n\n> تذكر دائماً إرجاع العمدة إلى $]-\\pi, \\pi]$ لمقارنة كتابتين.",
          "checkpoint": {
            "q": "الشكل الأسي لـ $z = 1+i$ هو:",
            "options": [
              "$\\sqrt{2}\\,e^{i\\pi/4}$",
              "$2e^{i\\pi/4}$",
              "$e^{i\\pi/2}$",
              "$\\sqrt{2}\\,e^{i\\pi/2}$"
            ],
            "answer": 0,
            "explain": "$|1+i|=\\sqrt2$ و $\\arg(1+i)=\\pi/4$، إذن $z=\\sqrt2\\,e^{i\\pi/4}$."
          }
        },
        "checkpoint": {
          "q": "La forme exponentielle de $z = 1+i$ est :",
          "options": [
            "$\\sqrt{2}\\,e^{i\\pi/4}$",
            "$2e^{i\\pi/4}$",
            "$e^{i\\pi/2}$",
            "$\\sqrt{2}\\,e^{i\\pi/2}$"
          ],
          "answer": 0,
          "explain": "$|1+i|=\\sqrt2$ et $\\arg(1+i)=\\pi/4$, donc $z=\\sqrt2\\,e^{i\\pi/4}$."
        }
      }
    ],
    "extra": [
      {
        "q": "$i^{4}$ vaut :",
        "options": [
          "$1$",
          "$-1$",
          "$i$",
          "$-i$"
        ],
        "answer": 0,
        "explain": "$i^2=-1$ donc $i^4=(i^2)^2=(-1)^2=1$."
      },
      {
        "q": "Le conjugué de $z = 2 - 5i$ est :",
        "options": [
          "$-2+5i$",
          "$2+5i$",
          "$-2-5i$",
          "$5-2i$"
        ],
        "answer": 1,
        "explain": "On change le signe de la partie imaginaire : $\\bar z = 2+5i$."
      }
    ],
    "extraAr": [
      {
        "q": "$i^{4}$ يساوي:",
        "options": [
          "$1$",
          "$-1$",
          "$i$",
          "$-i$"
        ],
        "answer": 0,
        "explain": "$i^2=-1$ إذن $i^4=(i^2)^2=(-1)^2=1$."
      },
      {
        "q": "مرافق $z = 2 - 5i$ هو:",
        "options": [
          "$-2+5i$",
          "$2+5i$",
          "$-2-5i$",
          "$5-2i$"
        ],
        "answer": 1,
        "explain": "نغير إشارة الجزء التخيلي: $\\bar z = 2+5i$."
      }
    ],
    "module": "Algèbre",
    "examTag": "National"
  },
  {
    "slug": "math-geometrie-1bac",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Géométrie dans l'espace",
      "ar": "Géométrie dans l'espace"
    },
    "summary": {
      "fr": "Produit scalaire et vectoriel, équation cartésienne du plan et sphère.",
      "ar": "Produit scalaire et vectoriel, équation cartésienne du plan et sphère."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Vecteurs de l'espace",
        "body": "Un vecteur $\\vec{u}$ de l'espace a trois composantes $(x,y,z)$.\n\nAddition, multiplication par un scalaire : composante par composante.\n\nLe vecteur $\\overrightarrow{AB}$ a pour composantes $(x_B-x_A,\\ y_B-y_A,\\ z_B-z_A)$.\n\n> Deux vecteurs sont colinéaires ssi leurs composantes sont proportionnelles.",
        "checkpoint": {
          "q": "Si $\u000bec{u}=(1,2,3)$ et $\u000bec{v}=(2,4,6)$, alors:",
          "options": [
            "ils sont orthogonaux",
            "ils sont colinéaires",
            "ils sont égaux",
            "aucune relation"
          ],
          "answer": 1,
          "explain": "Les composantes de v sont le double de celles de u."
        },
        "ar": {
          "title": "المتجهات في الفضاء",
          "body": "في الفضاء، المتجهة $\\vec{u}$ لها ثلاثة مركبات $(x,y,z)$.\n\nالجداء السلمي: $\\vec{u}\\cdot\\vec{v} = xx' + yy' + zz'$.\n\nالمعيار: $\\|\\vec{u}\\| = \\sqrt{x^2+y^2+z^2}$.",
          "checkpoint": {
            "q": "إذا كان $\\vec{u}=(1,2,3)$ و $\\vec{v}=(2,4,6)$، فإن:",
            "options": [
              "متعامدتان",
              "مستقيميتان",
              "متساويتان",
              "لا علاقة"
            ],
            "answer": 1,
            "explain": "مركبات $v$ هي ضعف مركبات $u$."
          }
        }
      },
      {
        "title": "Droites et plans",
        "body": "Une droite est définie par un point et un vecteur directeur.\n\nDeux droites sont **parallèles** si leurs vecteurs directeurs sont colinéaires ; **sécantes** si elles se coupent ; **non coplanaires** sinon.\n\nUn plan est défini par un point et deux vecteurs non colinéaires (ou une équation cartésienne $ax+by+cz+d=0$).",
        "checkpoint": {
          "q": "L'équation $2x+y-z+4=0$ représente:",
          "options": [
            "une droite",
            "un plan",
            "un point",
            "une sphère"
          ],
          "answer": 1,
          "explain": "Équation linéaire en x,y,z ⇒ plan."
        },
        "ar": {
          "title": "المستقيمات والمستويات",
          "body": "المستقيم معرف بنقطة ومتجهة موجهة: $M = A + t\\vec{u}$.\n\nالمستوي معرف بنقطة ومتجهة ناظمية $\\vec{n}$: $ax+by+cz+d=0$.\n\nالتوازي والتعامد يُدرسان بالمتجهات الناظمية والموجهة.",
          "checkpoint": {
            "q": "المعادلة $2x+y-z+4=0$ تمثل:",
            "options": [
              "مستقيماً",
              "مستوياً",
              "نقطة",
              "كرة"
            ],
            "answer": 1,
            "explain": "معادلة خطية في x,y,z ⇒ مستوٍ."
          }
        }
      },
      {
        "title": "Orthogonalité",
        "body": "Deux vecteurs sont **orthogonaux** si leur produit scalaire est nul:\n\n$$\\vec{u}\\cdot\\vec{v}=x x' + y y' + z z' = 0$$\n\nUne droite est perpendiculaire à un plan si son vecteur directeur est normal au plan.\n\n> Le produit scalaire positif ⇒ angle aigu ; négatif ⇒ angle obtus.",
        "checkpoint": {
          "q": "Le produit scalaire de $(1,0,0)$ et $(0,1,0)$ vaut:",
          "options": [
            "1",
            "0",
            "-1",
            "2"
          ],
          "answer": 1,
          "explain": "1×0+0×1+0×0=0, donc orthogonaux."
        },
        "ar": {
          "title": "التعامد",
          "body": "متجهتان **متعامدتان** إذا كان جداؤهما السلمي منعدماً:\n\n$$\\vec{u}\\cdot\\vec{v}=x x' + y y' + z z' = 0$$\n\nيكون مستقيم عمودياً على مستوٍ إذا كان متجهته الموجهة ناظمية للمستوي.\n\n> جداء سلمي موجب ⇒ زاوية حادة؛ سالب ⇒ زاوية منفرجة.",
          "checkpoint": {
            "q": "الجداء السلمي لـ $(1,0,0)$ و $(0,1,0)$ يساوي:",
            "options": [
              "1",
              "0",
              "-1",
              "2"
            ],
            "answer": 1,
            "explain": "1×0+0×1+0×0=0، إذن متعامدتان."
          }
        }
      }
    ],
    "extra": [
      {
        "q": "Deux vecteurs colinéaires ont des composantes:",
        "options": [
          "égales",
          "proportionnelles",
          "nulles",
          "opposées"
        ],
        "answer": 1,
        "explain": "Colinéaires ⇔ proportionnels."
      },
      {
        "q": "Un plan a pour équation:",
        "options": [
          "$x^2+y^2+z^2=R^2$",
          "$ax+by+cz+d=0$",
          "$y=f(x)$",
          "$x=a$"
        ],
        "answer": 1,
        "explain": "Équation cartésienne d'un plan."
      }
    ],
    "extraAr": [
      {
        "q": "المتجهتان المستقيميتان لهما مركبات:",
        "options": [
          "متساوية",
          "متناسبة",
          "منعدمة",
          "متعاكسة"
        ],
        "answer": 1,
        "explain": "الاستقامة ⇔ التناسب."
      },
      {
        "q": "معادلة مستوٍ هي:",
        "options": [
          "$x^2+y^2+z^2=R^2$",
          "$ax+by+cz+d=0$",
          "$y=f(x)$",
          "$x=a$"
        ],
        "answer": 1,
        "explain": "المعادلة الديكارتية لمستوٍ."
      }
    ],
    "module": "Géométrie",
    "examTag": "National"
  },
  {
    "slug": "math-probabilites",
    "subject": "math",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Calcul des probabilités",
      "ar": "Calcul des probabilités"
    },
    "summary": {
      "fr": "Dénombrement, probabilité conditionnelle, indépendance et loi binomiale.",
      "ar": "Dénombrement, probabilité conditionnelle, indépendance et loi binomiale."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Probabilité conditionnelle",
        "body": "$P(A|B)=\\\\frac{P(A\\\\cap B)}{P(B)}$.\\n\\nDeux événements indépendants : $P(A\\\\cap B)=P(A)P(B)$.",
        "checkpoint": {
          "q": "Si $P(A)=0.5$, $P(B)=0.4$, indépendants, $P(A\\cap B)=$",
          "options": [
            "0.9",
            "0.2",
            "0.1",
            "0.5"
          ],
          "answer": 1,
          "explain": "$0.5\\times0.4=0.2$."
        },
        "ar": {
          "title": "الاحتمال الشرطي",
          "body": "$P(A|B)$ هو احتمال $A$ **بشرط** تحقق $B$:\n\n$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) \\neq 0)$$\n\nومنه صيغة الجداء:\n\n$$P(A \\cap B) = P(B) \\times P(A|B)$$\n\n**الشجرة الموزونة**: كل فرع يحمل احتمالاً شرطياً، واحتمال مسار هو **جداء** الاحتمالات.",
          "checkpoint": {
            "q": "إذا كان $P(A)=0.5$ و $P(B)=0.4$ ومستقلين، فإن $P(A\\cap B)=$",
            "options": [
              "0.9",
              "0.2",
              "0.1",
              "0.5"
            ],
            "answer": 1,
            "explain": "$0.5\\times0.4=0.2$."
          }
        }
      },
      {
        "title": "Variable aléatoire",
        "body": "Espérance $E(X)=\\\\sum x_i p_i$.\\n\\nVariance $V(X)=E(X^2)-E(X)^2$.",
        "checkpoint": {
          "q": "Pour $X\\in\\{0,1\\}$ avec $P(X=1)=0.3$, $E(X)=$",
          "options": [
            "0.3",
            "0.7",
            "1",
            "0"
          ],
          "answer": 0,
          "explain": "$0\\times0.7+1\\times0.3=0.3$."
        },
        "ar": {
          "title": "المتغير العشوائي",
          "body": "الأمل الرياضي: $E(X)=\\sum x_i p_i$.\n\nالتباين: $V(X)=E(X^2)-E(X)^2$.",
          "checkpoint": {
            "q": "من أجل $X\\in\\{0,1\\}$ مع $P(X=1)=0.3$، فإن $E(X)=$",
            "options": [
              "0.3",
              "0.7",
              "1",
              "0"
            ],
            "answer": 0,
            "explain": "$0\\times0.7+1\\times0.3=0.3$."
          }
        }
      }
    ],
    "extra": [
      {
        "q": "La probabilité totale d'un événement est :",
        "options": [
          "≤1",
          "≥1",
          "=2",
          "négative"
        ],
        "answer": 0,
        "explain": "Une probabilité est entre 0 et 1."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Probabilités » ?",
        "options": [
          "Probabilités",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Probabilités."
      },
      {
        "q": "Révision 5 : quelle est la conclusion clé de la leçon « Calcul des probabilités » ?",
        "options": [
          "Calcul des probabilités",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Calcul des probabilités."
      }
    ],
    "extraAr": [
      {
        "q": "الاحتمال الكلي لحدث هو:",
        "options": [
          "≤1",
          "≥1",
          "=2",
          "سالب"
        ],
        "answer": 0,
        "explain": "الاحتمال محصور بين 0 و 1."
      }
    ],
    "module": "Probabilités & Statistiques",
    "examTag": "National"
  },
  {
    "slug": "pc-ondes",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Ondes mécaniques et lumineuses",
      "ar": "Ondes mécaniques et lumineuses"
    },
    "summary": {
      "fr": "Ondes progressives, périodiques, célérité, longueur d'onde et diffraction.",
      "ar": "Ondes progressives, périodiques, célérité, longueur d'onde et diffraction."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Célérité d'une onde",
        "body": "Une onde transporte de l'**énergie** sans transporter de matière.\n\nLa célérité $v$ est la distance parcourue par seconde :\n\n$$v = \\frac{d}{\\Delta t}$$\n\nExemple : une onde parcourt $12\\,\\text{m}$ en $0{,}04\\,\\text{s}$, donc $v = 300\\,\\text{m/s}$.\n\n**À retenir** : la célérité dépend du milieu, pas de l'amplitude de l'onde.",
        "ar": {
          "title": "سرعة انتشار موجة",
          "body": "تنقل الموجة **الطاقة** دون نقل المادة.\n\nالسرعة $v$ هي المسافة المقطوعة في الثانية:\n\n$$v = \\frac{d}{\\Delta t}$$\n\nمثال: موجة تقطع $12\\,\\text{m}$ في $0{,}04\\,\\text{s}$، إذن $v = 300\\,\\text{m/s}$.\n\n**للحفظ**: تعتمد السرعة على الوسط لا على سعة الموجة.",
          "checkpoint": {
            "q": "موجة تقطع 6 m في 0,02 s. سرعتها:",
            "options": [
              "$120\\,\\text{m/s}$",
              "$300\\,\\text{m/s}$",
              "$0{,}12\\,\\text{m/s}$",
              "$30\\,\\text{m/s}$"
            ],
            "answer": 1,
            "explain": "$v = d/\\Delta t = 6/0{,}02 = 300\\,\\text{m/s}$."
          }
        },
        "checkpoint": {
          "q": "Une onde parcourt 6 m en 0,02 s. Sa célérité est :",
          "options": [
            "$120\\,\\text{m/s}$",
            "$300\\,\\text{m/s}$",
            "$0{,}12\\,\\text{m/s}$",
            "$30\\,\\text{m/s}$"
          ],
          "answer": 1,
          "explain": "$v = d/\\Delta t = 6/0{,}02 = 300\\,\\text{m/s}$."
        }
      },
      {
        "title": "Période, fréquence et longueur d'onde",
        "body": "Pour une onde périodique :\n\n$$f = \\frac{1}{T} \\qquad \\lambda = vT = \\frac{v}{f}$$\n\n- $T$ : période en secondes (s)\n- $f$ : fréquence en hertz (Hz)\n- $\\lambda$ : longueur d'onde en mètres (m)\n\n**Onde progressive** : la perturbation se répète identique à elle-même après une durée $T$ et une distance $\\lambda$.\n\nExemple : $f = 50\\,\\text{Hz}$, $v = 340\\,\\text{m/s}$ donne $\\lambda = 340/50 = 6{,}8\\,\\text{m}$.",
        "ar": {
          "title": "الدور والتردد وطول الموجة",
          "body": "بالنسبة لموجة دورية:\n\n$$f = \\frac{1}{T} \\qquad \\lambda = vT = \\frac{v}{f}$$\n\n- $T$: الدور بالثواني (s)\n- $f$: التردد بالهرتز (Hz)\n- $\\lambda$: طول الموجة بالمتر (m)\n\n**الموجة التقدمية**: يتكرر الاضطراب مطابقاً لنفسه بعد مدة $T$ ومسافة $\\lambda$.\n\nمثال: $f = 50\\,\\text{Hz}$، $v = 340\\,\\text{m/s}$ يعطي $\\lambda = 340/50 = 6{,}8\\,\\text{m}$.",
          "checkpoint": {
            "q": "$v = 340\\,\\text{m/s}$ و $f = 170\\,\\text{Hz}$. الطول الموجي يساوي:",
            "options": [
              "$2\\,\\text{m}$",
              "$0{,}5\\,\\text{m}$",
              "$170\\,\\text{m}$",
              "$5\\,\\text{m}$"
            ],
            "answer": 0,
            "explain": "$\\lambda = v/f = 340/170 = 2\\,\\text{m}$."
          }
        },
        "checkpoint": {
          "q": "$v = 340\\,\\text{m/s}$ et $f = 170\\,\\text{Hz}$. La longueur d'onde vaut :",
          "options": [
            "$2\\,\\text{m}$",
            "$0{,}5\\,\\text{m}$",
            "$170\\,\\text{m}$",
            "$5\\,\\text{m}$"
          ],
          "answer": 0,
          "explain": "$\\lambda = v/f = 340/170 = 2\\,\\text{m}$."
        }
      },
      {
        "title": "Diffraction",
        "body": "La **diffraction** se produit quand une onde rencontre un obstacle ou une fente dont la dimension $a$ est **comparable à la longueur d'onde** $\\lambda$ ($a \\lesssim \\lambda$).\n\nConséquence : l'onde s'étale derrière l'obstacle. Plus $a$ est petit, plus l'étalement est important.\n\n> C'est pour cela qu'on entend la musique derrière un mur (grandes longueurs d'onde) mais qu'on ne voit pas à travers (longueurs d'onde très petites).\n\nApplication : la diffraction des ondes lumineuses permet de mesurer $\\lambda$ avec un réseau.",
        "ar": {
          "title": "الانعراج",
          "body": "يحدث **الانعراج** عندما تصادف موجة حاجزاً أو شقاً بُعده $a$ **قريب من طول الموجة** $\\lambda$ ($a \\lesssim \\lambda$).\n\nالنتيجة: تنتشر الموجة خلف الحاجز. كلما صغر $a$ زاد الانتشار.\n\n> لذلك نسمع الموسيقى خلف جدار (أطوال موجية كبيرة) لكننا لا نرى عبره (أطوال موجية صغيرة جداً).\n\nتطبيق: انعراج الموجات الضوئية يسمح بقياس $\\lambda$ بواسطة شبكة.",
          "checkpoint": {
            "q": "الانعراج يُرى بوضوح عندما:",
            "options": [
              "يكون الشق كبيراً جداً أمام الطول الموجي",
              "يكون الشق في نفس رتبة الطول الموجي",
              "يكون الضوء أحادي اللون فقط",
              "لا تغير الموجة وسطاً أبداً"
            ],
            "answer": 1,
            "explain": "يلزم أن يكون عرض الفتحة مقارناً لـ $\\lambda$ حتى تنتشر الموجة بوضوح."
          }
        },
        "checkpoint": {
          "q": "La diffraction est nettement visible quand :",
          "options": [
            "la fente est très grande devant la longueur d'onde",
            "la fente est du même ordre que la longueur d'onde",
            "la lumière est monochromatique uniquement",
            "l'onde ne change jamais de milieu"
          ],
          "answer": 1,
          "explain": "Il faut une dimension d'ouverture comparable à $\\lambda$ pour que l'onde s'étale visiblement."
        }
      }
    ],
    "extra": [
      {
        "q": "Une onde de période $T = 0{,}01\\,\\text{s}$ a une fréquence de :",
        "options": [
          "$10\\,\\text{Hz}$",
          "$100\\,\\text{Hz}$",
          "$0{,}01\\,\\text{Hz}$",
          "$1000\\,\\text{Hz}$"
        ],
        "answer": 1,
        "explain": "$f = 1/T = 1/0{,}01 = 100\\,\\text{Hz}$."
      },
      {
        "q": "La célérité d'une onde dépend principalement :",
        "options": [
          "de son amplitude",
          "du milieu de propagation",
          "de sa fréquence uniquement",
          "de la taille de la source"
        ],
        "answer": 1,
        "explain": "Changer de milieu change la célérité (par exemple air → eau)."
      }
    ],
    "extraAr": [
      {
        "q": "موجة دورها $T = 0{,}01\\,\\text{s}$ ترددها:",
        "options": [
          "$10\\,\\text{Hz}$",
          "$100\\,\\text{Hz}$",
          "$0{,}01\\,\\text{Hz}$",
          "$1000\\,\\text{Hz}$"
        ],
        "answer": 1,
        "explain": "$f = 1/T = 1/0{,}01 = 100\\,\\text{Hz}$."
      },
      {
        "q": "سرعة موجة تعتمد أساساً على:",
        "options": [
          "سعتها",
          "وسط الانتشار",
          "ترددها فقط",
          "حجم المنبع"
        ],
        "answer": 1,
        "explain": "تغيير الوسط يغير السرعة (مثلاً الهواء ← الماء)."
      }
    ],
    "module": "Optique",
    "examTag": "National"
  },
  {
    "slug": "pc-radioactivite",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Décroissance radioactive",
      "ar": "Décroissance radioactive"
    },
    "summary": {
      "fr": "Stabilité du noyau, loi de décroissance, demi-vie et datation.",
      "ar": "Stabilité du noyau, loi de décroissance, demi-vie et datation."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Noyau et notation",
        "body": "Un noyau est noté :\n\n$$^{A}_{Z}\\mathrm{X}$$\n\n- $Z$ : numéro atomique (nombre de protons)\n- $A$ : nombre de masse (protons + neutrons)\n- neutrons : $N = A - Z$\n\n**Isotopes** : même $Z$, mais des $A$ différents. Exemple : $^{235}_{92}\\mathrm{U}$ et $^{238}_{92}\\mathrm{U}$.\n\nLes radioactivités $\\alpha$, $\\beta^-$ et $\\beta^+$ transforment le noyau en respectant les lois de conservation (charge et nombre de masse).",
        "ar": {
          "title": "النواة والترميز",
          "body": "تُرمز للنواة بـ:\n\n$$^{A}_{Z}\\mathrm{X}$$\n\n- $Z$: العدد الذري (عدد البروتونات)\n- $A$: عدد الكتلة (البروتونات + النيوترونات)\n- النيوترونات: $N = A - Z$\n\n**النظائر**: نفس $Z$ ولكن $A$ مختلفة. مثال: $^{235}_{92}\\mathrm{U}$ و $^{238}_{92}\\mathrm{U}$.\n\nالنشاطات الإشعاعية $\\alpha$ و $\\beta^-$ و $\\beta^+$ تحول النواة مع احترام قوانين الحفظ (الشحنة وعدد الكتلة).",
          "checkpoint": {
            "q": "كم نيوتروناً يحتوي $^{235}_{92}\\mathrm{U}$؟",
            "options": [
              "$92$",
              "$143$",
              "$235$",
              "$327$"
            ],
            "answer": 1,
            "explain": "$N = A - Z = 235 - 92 = 143$ نيوترون."
          }
        },
        "checkpoint": {
          "q": "Combien de neutrons contient $^{235}_{92}\\mathrm{U}$ ?",
          "options": [
            "$92$",
            "$143$",
            "$235$",
            "$327$"
          ],
          "answer": 1,
          "explain": "$N = A - Z = 235 - 92 = 143$ neutrons."
        }
      },
      {
        "title": "Loi de décroissance",
        "body": "Le nombre de noyaux radioactifs suit :\n\n$$N(t) = N_0\\, e^{-\\lambda t}$$\n\navec $\\lambda$ la constante radioactive.\n\nLa **demi-vie** $t_{1/2}$ est la durée au bout de laquelle la moitié des noyaux a disparu :\n\n$$t_{1/2} = \\frac{\\ln 2}{\\lambda}$$\n\nPropriété pratique : après $n$ demi-vies, il reste $N_0/2^n$.\n\nExemple : après $3$ demi-vies, il reste $N_0/8$.",
        "ar": {
          "title": "قانون التناقص",
          "body": "يتبع عدد النوى المشعة:\n\n$$N(t) = N_0\\, e^{-\\lambda t}$$\n\nحيث $\\lambda$ الثابت الإشعاعي.\n\n**نصف العمر** $t_{1/2}$ هو المدة التي يختفي بعدها نصف النوى:\n\n$$t_{1/2} = \\frac{\\ln 2}{\\lambda}$$\n\nخاصية عملية: بعد $n$ أنصاف عمر يبقى $N_0/2^n$.\n\nمثال: بعد $3$ أنصاف عمر يبقى $N_0/8$.",
          "checkpoint": {
            "q": "بعد نصفي عمر، الجزء المتبقي من النوى هو:",
            "options": [
              "$1/2$",
              "$1/4$",
              "$1/8$",
              "$1$"
            ],
            "answer": 1,
            "explain": "كل نصف عمر يقسم على 2: بعد نصفي عمر يبقى $\\frac{1}{2}\\times\\frac{1}{2}=\\frac14$."
          }
        },
        "checkpoint": {
          "q": "Après 2 demi-vies, la fraction de noyaux restants est :",
          "options": [
            "$1/2$",
            "$1/4$",
            "$1/8$",
            "$1$"
          ],
          "answer": 1,
          "explain": "Chaque demi-vie divise par 2 : après 2 demi-vies il reste $\\frac{1}{2}\\times\\frac{1}{2}=\\frac14$."
        }
      },
      {
        "title": "Énergie de liaison",
        "body": "La masse d'un noyau est **inférieure** à la somme des masses de ses nucléons : c'est le **défaut de masse** $\\Delta m$.\n\n$$E_{\\text{liaison}} = \\Delta m \\cdot c^2$$\n\nConversion utile : $1\\,\\mathrm{u} = 931{,}5\\,\\text{MeV}/c^2$.\n\nL'énergie de liaison par nucléon $E/A$ mesure la **stabilité** du noyau : plus elle est grande, plus le noyau est stable.",
        "ar": {
          "title": "طاقة الربط",
          "body": "كتلة النواة **أقل** من مجموع كتل مكوناتها: هذا هو **نقص الكتلة** $\\Delta m$.\n\n$$E_{\\text{liaison}} = \\Delta m \\cdot c^2$$\n\nتحويل مفيد: $1\\,\\mathrm{u} = 931{,}5\\,\\text{MeV}/c^2$.\n\nطاقة الربط لكل نوية $E/A$ تقيس **استقرار** النواة: كلما كانت أكبر كانت النواة أكثر استقراراً.",
          "checkpoint": {
            "q": "طاقة الربط في النواة سببها أن:",
            "options": [
              "كتلة النواة أكبر من كتلة نوياتها المنفصلة",
              "كتلة النواة أصغر من كتلة نوياتها المنفصلة",
              "البروتونات لا كتلة لها",
              "النيوترونات مشعة"
            ],
            "answer": 1,
            "explain": "عجز الكتلة يوافق الطاقة المحررة عند تشكل النواة."
          }
        },
        "checkpoint": {
          "q": "L'énergie de liaison d'un noyau vient du fait que :",
          "options": [
            "la masse du noyau est supérieure à celle de ses nucléons séparés",
            "la masse du noyau est inférieure à celle de ses nucléons séparés",
            "les protons n'ont pas de masse",
            "les neutrons sont radioactifs"
          ],
          "answer": 1,
          "explain": "Le défaut de masse correspond à l'énergie libérée lors de la formation du noyau."
        }
      }
    ],
    "extra": [
      {
        "q": "La constante radioactive $\\lambda$ s'exprime en :",
        "options": [
          "mètre",
          "seconde",
          "s$^{-1}$",
          "joule"
        ],
        "answer": 2,
        "explain": "$\\lambda$ est l'inverse d'un temps, son unité est $\\text{s}^{-1}$."
      },
      {
        "q": "Une activité radioactive diminue :",
        "options": [
          "linéairement",
          "exponentiellement",
          "elle reste constante",
          "elle augmente"
        ],
        "answer": 1,
        "explain": "La loi $N(t)=N_0e^{-\\lambda t}$ est une décroissance exponentielle."
      }
    ],
    "extraAr": [
      {
        "q": "الثابت الإشعاعي $\\lambda$ يعبر عنه بـ:",
        "options": [
          "متر",
          "ثانية",
          "s$^{-1}$",
          "جول"
        ],
        "answer": 2,
        "explain": "$\\lambda$ هو مقلوب زمن، وحدته $\\text{s}^{-1}$."
      },
      {
        "q": "النشاط الإشعاعي ينقص:",
        "options": [
          "خطياً",
          "أسياً",
          "يبقى ثابتاً",
          "يزداد"
        ],
        "answer": 1,
        "explain": "القانون $N(t)=N_0e^{-\\lambda t}$ تناقص أسي."
      }
    ],
    "module": "Nucléaire",
    "examTag": "National"
  },
  {
    "slug": "pc-noyaux-energie-2bac",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Noyaux, masse et énergie",
      "ar": "Noyaux, masse et énergie"
    },
    "summary": {
      "fr": "Défaut de masse, énergie de liaison, fission et fusion nucléaires.",
      "ar": "Défaut de masse, énergie de liaison, fission et fusion nucléaires."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Défaut de masse et énergie de liaison",
        "body": "La masse d'un noyau est inférieure à la somme des masses de ses nucléons : c'est le **défaut de masse**\n\n$$\\Delta m = Z m_p + (A-Z)m_n - m_{\\text{noyau}}$$\n\nL'énergie de liaison est l'énergie libérée lors de sa formation :\n\n$$E_l = \\Delta m\\,c^2$$\n\nOn l'exprime souvent en MeV : $1\\,\\text{u}\\approx931{,}5\\,\\text{MeV}/c^2$.\n\nL'**énergie par nucléon** $E_l/A$ mesure la stabilité : plus elle est grande, plus le noyau est stable.",
        "ar": {
          "title": "عجز الكتلة وطاقة الربط",
          "body": "كتلة النواة أصغر من مجموع كتل نوياتها: هذا هو **عجز الكتلة**\n\n$$\\Delta m = Z m_p + (A-Z)m_n - m_{\\text{النواة}}$$\n\nطاقة الربط هي الطاقة المحررة عند تشكلها:\n\n$$E_l = \\Delta m\\,c^2$$\n\nنعبر عنها غالباً بـ MeV: $1\\,\\text{u}\\approx931{,}5\\,\\text{MeV}/c^2$.\n\n**الطاقة لكل نوية** $E_l/A$ تقيس الاستقرار: كلما كانت أكبر كان النواة أكثر استقراراً.",
          "checkpoint": {
            "q": "طاقة الربط تحسب بـ:",
            "options": [
              "$E_l=\\Delta m/c^2$",
              "$E_l=\\Delta m\\,c^2$",
              "$E_l=mc$",
              "$E_l=\\Delta m\\,c$"
            ],
            "answer": 1,
            "explain": "علاقة أينشتاين: $E_l=\\Delta m\\,c^2$."
          }
        },
        "checkpoint": {
          "q": "L'énergie de liaison se calcule par :",
          "options": [
            "$E_l=\\Delta m/c^2$",
            "$E_l=\\Delta m\\,c^2$",
            "$E_l=mc$",
            "$E_l=\\Delta m\\,c$"
          ],
          "answer": 1,
          "explain": "Relation d'Einstein : $E_l=\\Delta m\\,c^2$."
        }
      },
      {
        "title": "Fission et fusion",
        "body": "**Fission.** Un noyau lourd se casse en deux noyaux plus légers, avec libération de neutrons et d'énergie.\n\n**Fusion.** Deux noyaux légers s'unissent pour former un noyau plus lourd : c'est la source d'énergie des étoiles.\n\nDans les deux cas, la masse finale est inférieure à la masse initiale : l'énergie libérée vaut $E=\\Delta m\\,c^2$.\n\n> La courbe d'Aston montre que la fusion est favorisée pour les noyaux légers et la fission pour les noyaux lourds.",
        "ar": {
          "title": "الانشطار والاندماج",
          "body": "**الانشطار.** نواة ثقيلة تنقسم إلى نواتين أخف، مع تحرير نيوترونات وطاقة.\n\n**الاندماج.** نواتان خفيفتان تتحدان لتكوين نواة أثقل: إنه مصدر طاقة النجوم.\n\nفي الحالتين، الكتلة النهائية أصغر من الكتلة الابتدائية: الطاقة المحررة $E=\\Delta m\\,c^2$.\n\n> منحنى أستون يبين أن الاندماج مفضل للنوى الخفيفة والانشطار للنوى الثقيلة.",
          "checkpoint": {
            "q": "الاندماج النووي يخص النوى:",
            "options": [
              "الثقيلة",
              "الخفيفة",
              "المشعة فقط",
              "المتعادلة فقط"
            ],
            "answer": 1,
            "explain": "الاندماج يخص النوى الخفيفة (مثل الهيدروجين)."
          }
        },
        "checkpoint": {
          "q": "La fusion nucléaire concerne les noyaux :",
          "options": [
            "lourds",
            "légers",
            "radioactifs seulement",
            "neutres seulement"
          ],
          "answer": 1,
          "explain": "La fusion concerne les noyaux légers (comme l'hydrogène)."
        }
      }
    ],
    "extra": [
      {
        "q": "$1,\\text{u}$ correspond environ à :",
        "options": [
          "9,31 MeV",
          "93,1 MeV",
          "931,5 MeV",
          "9315 MeV"
        ],
        "answer": 2,
        "explain": "$1\\,\\text{u}\\approx931{,}5\\,\\text{MeV}/c^2$."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Noyaux, masse et énergie » ?",
        "options": [
          "Noyaux, masse et énergie",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Noyaux, masse et énergie."
      },
      {
        "q": "Révision 5 : quelle est la conclusion clé de la leçon « Noyaux, masse et énergie » ?",
        "options": [
          "Noyaux, masse et énergie",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Noyaux, masse et énergie."
      }
    ],
    "extraAr": [
      {
        "q": "$1\\,\\text{u}$ يوافق تقريباً:",
        "options": [
          "9,31 MeV",
          "93,1 MeV",
          "931,5 MeV",
          "9315 MeV"
        ],
        "answer": 2,
        "explain": "$1\\,\\text{u}\\approx931{,}5\\,\\text{MeV}/c^2$."
      }
    ],
    "module": "Nucléaire",
    "examTag": "National"
  },
  {
    "slug": "pc-dipole-rc",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Dipôle RC",
      "ar": "Dipôle RC"
    },
    "summary": {
      "fr": "Charge et décharge d'un condensateur, constante de temps τ et énergie.",
      "ar": "Charge et décharge d'un condensateur, constante de temps τ et énergie."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Dipôle RC",
        "body": "Charge et décharge d'un condensateur, constante de temps τ et énergie.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Dipôle RC » ?",
          "options": [
            "Dipôle RC",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Dipôle RC."
        }
      },
      {
        "title": "Dipôle RC",
        "body": "Charge et décharge d'un condensateur, constante de temps τ et énergie.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Dipôle RC » ?",
          "options": [
            "Charge et décharge d'un condensateur, constante de temps τ et énergie.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Charge et décharge d'un condensateur, constante de temps τ et énergie."
        }
      },
      {
        "title": "Dipôle RC",
        "body": "Charge et décharge d'un condensateur, constante de temps τ et énergie.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Dipôle RC » ?",
          "options": [
            "Dipôle",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Dipôle."
        }
      },
      {
        "title": "Dipôle RC",
        "body": "Charge et décharge d'un condensateur, constante de temps τ et énergie.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Dipôle RC » ?",
          "options": [
            "Dipôle RC",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Dipôle RC."
        }
      },
      {
        "title": "Dipôle RC",
        "body": "Charge et décharge d'un condensateur, constante de temps τ et énergie.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Dipôle RC » ?",
          "options": [
            "Dipôle RC",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Dipôle RC."
        }
      }
    ],
    "extra": [],
    "examTag": "National",
    "module": "Électricité"
  },
  {
    "slug": "pc-dipole-rl",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Dipôle RL",
      "ar": "Dipôle RL"
    },
    "summary": {
      "fr": "Établissement et rupture du courant dans une bobine, constante de temps.",
      "ar": "Établissement et rupture du courant dans une bobine, constante de temps."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Dipôle RL",
        "body": "Établissement et rupture du courant dans une bobine, constante de temps.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Dipôle RL » ?",
          "options": [
            "Dipôle RL",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Dipôle RL."
        }
      },
      {
        "title": "Dipôle RL",
        "body": "Établissement et rupture du courant dans une bobine, constante de temps.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Dipôle RL » ?",
          "options": [
            "Établissement et rupture du courant dans une bobine, constante de temps.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Établissement et rupture du courant dans une bobine, constante de temps."
        }
      },
      {
        "title": "Dipôle RL",
        "body": "Établissement et rupture du courant dans une bobine, constante de temps.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Dipôle RL » ?",
          "options": [
            "Dipôle",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Dipôle."
        }
      },
      {
        "title": "Dipôle RL",
        "body": "Établissement et rupture du courant dans une bobine, constante de temps.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Dipôle RL » ?",
          "options": [
            "Dipôle RL",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Dipôle RL."
        }
      },
      {
        "title": "Dipôle RL",
        "body": "Établissement et rupture du courant dans une bobine, constante de temps.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Dipôle RL » ?",
          "options": [
            "Dipôle RL",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Dipôle RL."
        }
      }
    ],
    "extra": [],
    "examTag": "National",
    "module": "Électricité"
  },
  {
    "slug": "pc-oscillations-libres-dans-un-circuit-rlc-serie",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Oscillations libres dans un circuit RLC série",
      "ar": "Oscillations libres dans un circuit RLC série"
    },
    "summary": {
      "fr": "Régimes périodique, pseudo-périodique, apériodique et entretien.",
      "ar": "Régimes périodique, pseudo-périodique, apériodique et entretien."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Oscillations libres dans un circuit RLC série",
        "body": "Régimes périodique, pseudo-périodique, apériodique et entretien.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Oscillations libres dans un circuit RLC série » ?",
          "options": [
            "Oscillations libres dans un circuit RLC série",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Oscillations libres dans un circuit RLC série."
        }
      },
      {
        "title": "Oscillations libres dans un circuit RLC série",
        "body": "Régimes périodique, pseudo-périodique, apériodique et entretien.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Oscillations libres dans un circuit RLC série » ?",
          "options": [
            "Régimes périodique, pseudo-périodique, apériodique et entretien.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Régimes périodique, pseudo-périodique, apériodique et entretien."
        }
      },
      {
        "title": "Oscillations libres dans un circuit RLC série",
        "body": "Régimes périodique, pseudo-périodique, apériodique et entretien.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Oscillations libres dans un circuit RLC série » ?",
          "options": [
            "Oscillations",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Oscillations."
        }
      },
      {
        "title": "Oscillations libres dans un circuit RLC série",
        "body": "Régimes périodique, pseudo-périodique, apériodique et entretien.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Oscillations libres dans un circuit RLC série » ?",
          "options": [
            "Oscillations libres dans un circuit RLC série",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Oscillations libres dans un circuit RLC série."
        }
      },
      {
        "title": "Oscillations libres dans un circuit RLC série",
        "body": "Régimes périodique, pseudo-périodique, apériodique et entretien.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Oscillations libres dans un circuit RLC série » ?",
          "options": [
            "Oscillations libres dans un circuit RLC série",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Oscillations libres dans un circuit RLC série."
        }
      }
    ],
    "extra": [],
    "examTag": "National",
    "module": "Électricité"
  },
  {
    "slug": "pc-2bac-mecanique",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Lois de Newton et mouvements plans",
      "ar": "Lois de Newton et mouvements plans"
    },
    "summary": {
      "fr": "Trois lois de Newton, chute libre, projectile et satellites.",
      "ar": "Trois lois de Newton, chute libre, projectile et satellites."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Lois de Newton",
        "body": "ΣF = m a. Principe d'inertie, action-réaction.",
        "checkpoint": {
          "q": "Deuxième loi de Newton :",
          "options": [
            "F=ma",
            "F=mv",
            "F=m/a",
            "F=a/m"
          ],
          "answer": 0,
          "explain": "F=ma."
        },
        "ar": {
          "title": "قوانين نيوتن",
          "body": "**الأول**: العطالة. **الثاني**: $\\sum\\vec{F}=m\\vec{a}$. **الثالث**: الفعل ورد الفعل.\n\nفي معلم غاليلي فقط.",
          "checkpoint": {
            "q": "قانون نيوتن الثاني:",
            "options": [
              "F=ma",
              "F=mv",
              "F=m/a",
              "F=a/m"
            ],
            "answer": 0,
            "explain": "F=ma."
          }
        }
      },
      {
        "title": "Chute verticale",
        "body": "Avec frottement : m dv/dt = mg - kv. Vitesse limite v_lim = mg/k.",
        "checkpoint": {
          "q": "En chute libre sans frottement, accélération :",
          "options": [
            "g",
            "0",
            "v",
            "m"
          ],
          "answer": 0,
          "explain": "g."
        },
        "ar": {
          "title": "السقوط العمودي",
          "body": "مع الاحتكاك: $m\\,dv/dt = mg - kv$. السرعة الحدية $v_{lim} = mg/k$.",
          "checkpoint": {
            "q": "في السقوط الحر بدون احتكاك، التسارع:",
            "options": [
              "g",
              "0",
              "v",
              "m"
            ],
            "answer": 0,
            "explain": "g."
          }
        }
      },
      {
        "title": "Mouvements plans",
        "body": "Projectile : x=v0 cosθ t, y=v0 sinθ t - ½ g t². Particule chargée dans E ou B.",
        "checkpoint": {
          "q": "Trajectoire d'un projectile dans le vide :",
          "options": [
            "parabole",
            "droite",
            "cercle",
            "ellipse"
          ],
          "answer": 0,
          "explain": "Parabole."
        },
        "ar": {
          "title": "الحركات المستوية",
          "body": "قذيفة: $x=v_0\\cos\\theta\\, t$، $y=v_0\\sin\\theta\\, t - \\frac12 g t^2$. جسيم مشحون في E أو B.",
          "checkpoint": {
            "q": "مسار قذيفة في الفراغ:",
            "options": [
              "قطع مكافئ",
              "مستقيم",
              "دائرة",
              "قطع ناقص"
            ],
            "answer": 0,
            "explain": "قطع مكافئ."
          }
        }
      },
      {
        "title": "Satellites et planètes",
        "body": "Loi de gravitation : F = G m M / r². Orbite circulaire : v = √(GM/r).",
        "checkpoint": {
          "q": "Vitesse orbitale circulaire :",
          "options": [
            "√(GM/r)",
            "GM/r",
            "r/GM",
            "GM r"
          ],
          "answer": 0,
          "explain": "√(GM/r)."
        },
        "ar": {
          "title": "الأقمار والكواكب",
          "body": "قانون الجذب: $F = G m M / r^2$. مدار دائري: $v = \\sqrt{GM/r}$.",
          "checkpoint": {
            "q": "سرعة مدارية دائرية:",
            "options": [
              "√(GM/r)",
              "GM/r",
              "r/GM",
              "GM r"
            ],
            "answer": 0,
            "explain": "√(GM/r)."
          }
        }
      },
      {
        "title": "Rotation d'un solide",
        "body": "ΣM = J dω/dt. Énergie cinétique de rotation Ec = ½ J ω².",
        "checkpoint": {
          "q": "Moment d'inertie J pour une masse ponctuelle :",
          "options": [
            "m r²",
            "m r",
            "m/r",
            "r/m"
          ],
          "answer": 0,
          "explain": "m r²."
        },
        "ar": {
          "title": "دوران جسم صلب",
          "body": "$\\Sigma M = J\\, d\\omega/dt$. طاقة الدوران الحركية $E_c = \\frac12 J \\omega^2$.",
          "checkpoint": {
            "q": "عزم العطالة J لكتلة نقطية:",
            "options": [
              "m r²",
              "m r",
              "m/r",
              "r/m"
            ],
            "answer": 0,
            "explain": "m r²."
          }
        }
      },
      {
        "title": "Aspects énergétiques",
        "body": "Théorème de l'énergie cinétique : ΔEc = Σ W(F). Énergie mécanique conservée si forces conservatrices.",
        "checkpoint": {
          "q": "L'énergie mécanique se conserve si :",
          "options": [
            "forces conservatrices",
            "frottements",
            "forces non conservatives",
            "vitesse nulle"
          ],
          "answer": 0,
          "explain": "Forces conservatrices."
        },
        "ar": {
          "title": "الجوانب الطاقية",
          "body": "مبرهنة الطاقة الحركية: $\\Delta E_c = \\Sigma W(F)$. الطاقة الميكانيكية تنحفظ إذا كانت القوى محافظة.",
          "checkpoint": {
            "q": "الطاقة الميكانيكية تنحفظ إذا:",
            "options": [
              "قوى محافظة",
              "احتكاكات",
              "قوى غير محافظة",
              "سرعة منعدمة"
            ],
            "answer": 0,
            "explain": "قوى محافظة."
          }
        }
      }
    ],
    "extra": [],
    "module": "Mécanique",
    "examTag": "National"
  },
  {
    "slug": "pc-oscillateurs-mecaniques-2bac",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Oscillateurs mécaniques",
      "ar": "Oscillateurs mécaniques"
    },
    "summary": {
      "fr": "Pendule élastique, pendule pesant, période propre et énergie mécanique.",
      "ar": "Pendule élastique, pendule pesant, période propre et énergie mécanique."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Pendule élastique",
        "body": "Un solide de masse $m$ accroché à un ressort de raideur $k$ subit la force de rappel\n\n$$\\vec F = -k\\,\\vec x$$\n\nD'après la deuxième loi de Newton :\n\n$$m\\ddot x + kx = 0 \\iff \\ddot x + \\omega_0^2 x = 0, \\quad \\omega_0=\\sqrt{\\frac{k}{m}}$$\n\nLa période propre est\n\n$$T_0 = 2\\pi\\sqrt{\\frac{m}{k}}$$\n\n> $T_0$ ne dépend ni de l'amplitude (petites oscillations) ni de $g$.",
        "ar": {
          "title": "النابض المرن",
          "body": "جسم كتلته $m$ معلق بنابض صلابته $k$ يخضع لقوة الإرجاع\n\n$$\\vec F = -k\\,\\vec x$$\n\nحسب قانون نيوتن الثاني:\n\n$$m\\ddot x + kx = 0 \\iff \\ddot x + \\omega_0^2 x = 0, \\quad \\omega_0=\\sqrt{\\frac{k}{m}}$$\n\nالدور الخاص هو\n\n$$T_0 = 2\\pi\\sqrt{\\frac{m}{k}}$$\n\n> $T_0$ لا يعتمد على السعة (الاهتزازات الصغيرة) ولا على $g$.",
          "checkpoint": {
            "q": "الدور الخاص لنابض هو:",
            "options": [
              "$2\\pi\\sqrt{k/m}$",
              "$2\\pi\\sqrt{m/k}$",
              "$2\\pi\\sqrt{l/g}$",
              "$2\\pi\\sqrt{g/l}$"
            ],
            "answer": 1,
            "explain": "$T_0=2\\pi\\sqrt{m/k}$."
          }
        },
        "checkpoint": {
          "q": "La période propre d'un ressort est :",
          "options": [
            "$2\\pi\\sqrt{k/m}$",
            "$2\\pi\\sqrt{m/k}$",
            "$2\\pi\\sqrt{l/g}$",
            "$2\\pi\\sqrt{g/l}$"
          ],
          "answer": 1,
          "explain": "$T_0=2\\pi\\sqrt{m/k}$."
        }
      },
      {
        "title": "Pendule pesant et énergie",
        "body": "Pour un pendule simple de longueur $l$, aux petites oscillations :\n\n$$\\ddot\\theta + \\frac{g}{l}\\theta = 0 \\implies T_0 = 2\\pi\\sqrt{\\frac{l}{g}}$$\n\n**Énergie.** L'énergie mécanique se conserve (frottements négligés) :\n\n$$E_m = E_c + E_p = \\text{constante}$$\n\nPour le ressort : $E_m = \\frac12 m\\dot x^2 + \\frac12 kx^2$.\n\n> Avec frottements, $E_m$ diminue : le régime devient pseudo-périodique puis apériodique.",
        "ar": {
          "title": "النواس والطاقة",
          "body": "من أجل نواس بسيط طوله $l$، في الاهتزازات الصغيرة:\n\n$$\\ddot\\theta + \\frac{g}{l}\\theta = 0 \\implies T_0 = 2\\pi\\sqrt{\\frac{l}{g}}$$\n\n**الطاقة.** الطاقة الميكانيكية تنحفظ (بإهمال الاحتكاك):\n\n$$E_m = E_c + E_p = \\text{ثابتة}$$\n\nمن أجل النابض: $E_m = \\frac12 m\\dot x^2 + \\frac12 kx^2$.\n\n> مع الاحتكاك تنقص $E_m$: يصبح النظام شبه دوري ثم غير دوري.",
          "checkpoint": {
            "q": "دور نواس بسيط طوله $l$ هو:",
            "options": [
              "$2\\pi\\sqrt{l/g}$",
              "$2\\pi\\sqrt{g/l}$",
              "$2\\pi\\sqrt{m/k}$",
              "$2\\pi\\sqrt{k/m}$"
            ],
            "answer": 0,
            "explain": "$T_0=2\\pi\\sqrt{l/g}$."
          }
        },
        "checkpoint": {
          "q": "La période d'un pendule simple de longueur $l$ est :",
          "options": [
            "$2\\pi\\sqrt{l/g}$",
            "$2\\pi\\sqrt{g/l}$",
            "$2\\pi\\sqrt{m/k}$",
            "$2\\pi\\sqrt{k/m}$"
          ],
          "answer": 0,
          "explain": "$T_0=2\\pi\\sqrt{l/g}$."
        }
      }
    ],
    "extra": [
      {
        "q": "Sans frottement, l'énergie mécanique d'un oscillateur :",
        "options": [
          "augmente",
          "diminue",
          "se conserve",
          "s'annule"
        ],
        "answer": 2,
        "explain": "Les forces conservatives conservent l'énergie mécanique."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Oscillateurs mécaniques » ?",
        "options": [
          "Oscillateurs mécaniques",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Oscillateurs mécaniques."
      },
      {
        "q": "Révision 5 : quelle est la conclusion clé de la leçon « Oscillateurs mécaniques » ?",
        "options": [
          "Oscillateurs mécaniques",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Oscillateurs mécaniques."
      }
    ],
    "extraAr": [
      {
        "q": "بدون احتكاك، الطاقة الميكانيكية للمذبذب:",
        "options": [
          "تزداد",
          "تنقص",
          "تنحفظ",
          "تنعدم"
        ],
        "answer": 2,
        "explain": "القوى المحافظة تحفظ الطاقة الميكانيكية."
      }
    ],
    "module": "Mécanique",
    "examTag": "National"
  },
  {
    "slug": "pc-cinetique-chimique-et-suivi-temporel",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Cinétique chimique et suivi temporel",
      "ar": "Cinétique chimique et suivi temporel"
    },
    "summary": {
      "fr": "Transformations lentes/rapides, vitesse volumique et temps de demi-réaction.",
      "ar": "Transformations lentes/rapides, vitesse volumique et temps de demi-réaction."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Cinétique chimique et suivi temporel",
        "body": "Transformations lentes/rapides, vitesse volumique et temps de demi-réaction.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Cinétique chimique et suivi temporel » ?",
          "options": [
            "Cinétique chimique et suivi temporel",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Cinétique chimique et suivi temporel."
        }
      },
      {
        "title": "Cinétique chimique et suivi temporel",
        "body": "Transformations lentes/rapides, vitesse volumique et temps de demi-réaction.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Cinétique chimique et suivi temporel » ?",
          "options": [
            "Transformations lentes/rapides, vitesse volumique et temps de demi-réaction.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Transformations lentes/rapides, vitesse volumique et temps de demi-réaction."
        }
      },
      {
        "title": "Cinétique chimique et suivi temporel",
        "body": "Transformations lentes/rapides, vitesse volumique et temps de demi-réaction.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Cinétique chimique et suivi temporel » ?",
          "options": [
            "Cinétique",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Cinétique."
        }
      },
      {
        "title": "Cinétique chimique et suivi temporel",
        "body": "Transformations lentes/rapides, vitesse volumique et temps de demi-réaction.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Cinétique chimique et suivi temporel » ?",
          "options": [
            "Cinétique chimique et suivi temporel",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Cinétique chimique et suivi temporel."
        }
      },
      {
        "title": "Cinétique chimique et suivi temporel",
        "body": "Transformations lentes/rapides, vitesse volumique et temps de demi-réaction.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Cinétique chimique et suivi temporel » ?",
          "options": [
            "Cinétique chimique et suivi temporel",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Cinétique chimique et suivi temporel."
        }
      }
    ],
    "extra": [],
    "examTag": "National",
    "module": "Chimie"
  },
  {
    "slug": "pc-equilibre-chimique-et-reactions-acido-basiques",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Équilibre chimique et réactions acido-basiques",
      "ar": "Équilibre chimique et réactions acido-basiques"
    },
    "summary": {
      "fr": "pH, quotient de réaction Qr, constante d'équilibre K et dosage.",
      "ar": "pH, quotient de réaction Qr, constante d'équilibre K et dosage."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Équilibre chimique et réactions acido-basiques",
        "body": "pH, quotient de réaction Qr, constante d'équilibre K et dosage.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Équilibre chimique et réactions acido-basiques » ?",
          "options": [
            "Équilibre chimique et réactions acido-basiques",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Équilibre chimique et réactions acido-basiques."
        }
      },
      {
        "title": "Équilibre chimique et réactions acido-basiques",
        "body": "pH, quotient de réaction Qr, constante d'équilibre K et dosage.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Équilibre chimique et réactions acido-basiques » ?",
          "options": [
            "pH, quotient de réaction Qr, constante d'équilibre K et dosage.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "pH, quotient de réaction Qr, constante d'équilibre K et dosage."
        }
      },
      {
        "title": "Équilibre chimique et réactions acido-basiques",
        "body": "pH, quotient de réaction Qr, constante d'équilibre K et dosage.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Équilibre chimique et réactions acido-basiques » ?",
          "options": [
            "Équilibre",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Équilibre."
        }
      },
      {
        "title": "Équilibre chimique et réactions acido-basiques",
        "body": "pH, quotient de réaction Qr, constante d'équilibre K et dosage.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Équilibre chimique et réactions acido-basiques » ?",
          "options": [
            "Équilibre chimique et réactions acido-basiques",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Équilibre chimique et réactions acido-basiques."
        }
      },
      {
        "title": "Équilibre chimique et réactions acido-basiques",
        "body": "pH, quotient de réaction Qr, constante d'équilibre K et dosage.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Équilibre chimique et réactions acido-basiques » ?",
          "options": [
            "Équilibre chimique et réactions acido-basiques",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Équilibre chimique et réactions acido-basiques."
        }
      }
    ],
    "extra": [],
    "examTag": "National",
    "module": "Chimie"
  },
  {
    "slug": "pc-piles-et-electrolyse",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Piles et électrolyse",
      "ar": "Piles et électrolyse"
    },
    "summary": {
      "fr": "Transformations spontanées dans les piles et forcées par électrolyse.",
      "ar": "Transformations spontanées dans les piles et forcées par électrolyse."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Piles et électrolyse",
        "body": "Transformations spontanées dans les piles et forcées par électrolyse.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Piles et électrolyse » ?",
          "options": [
            "Piles et électrolyse",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Piles et électrolyse."
        }
      },
      {
        "title": "Piles et électrolyse",
        "body": "Transformations spontanées dans les piles et forcées par électrolyse.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Piles et électrolyse » ?",
          "options": [
            "Transformations spontanées dans les piles et forcées par électrolyse.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Transformations spontanées dans les piles et forcées par électrolyse."
        }
      },
      {
        "title": "Piles et électrolyse",
        "body": "Transformations spontanées dans les piles et forcées par électrolyse.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Piles et électrolyse » ?",
          "options": [
            "Piles",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Piles."
        }
      },
      {
        "title": "Piles et électrolyse",
        "body": "Transformations spontanées dans les piles et forcées par électrolyse.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Piles et électrolyse » ?",
          "options": [
            "Piles et électrolyse",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Piles et électrolyse."
        }
      },
      {
        "title": "Piles et électrolyse",
        "body": "Transformations spontanées dans les piles et forcées par électrolyse.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Piles et électrolyse » ?",
          "options": [
            "Piles et électrolyse",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Piles et électrolyse."
        }
      }
    ],
    "extra": [],
    "examTag": "National",
    "module": "Chimie"
  },
  {
    "slug": "pc-chimie-organique-2bac",
    "subject": "pc",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Chimie organique : estérification et hydrolyse",
      "ar": "Chimie organique : estérification et hydrolyse"
    },
    "summary": {
      "fr": "Alcools, acides carboxyliques, esters, rendement et saponification.",
      "ar": "Alcools, acides carboxyliques, esters, rendement et saponification."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Les familles",
        "body": "**Alcool**: R-OH (groupe hydroxyle).\n\n**Acide carboxylique**: R-COOH.\n\n**Ester**: R-COOR' (produit de l'estérification).\n\n**Amine**: R-NH2.",
        "checkpoint": {
          "q": "Le groupe -OH caractérise:",
          "options": [
            "un acide",
            "un alcool",
            "un ester",
            "une amine"
          ],
          "answer": 1,
          "explain": "Alcool."
        },
        "ar": {
          "title": "المجموعات الوظيفية",
          "body": "الكحولات: $R-OH$.\n\nالأحماض الكربوكسيلية: $R-COOH$.\n\nالإسترات: $R-COO-R'$.\n\nالأمينات: $R-NH_2$.",
          "checkpoint": {
            "q": "المجموعة -OH تميز:",
            "options": [
              "حمضاً",
              "كحولاً",
              "إستراً",
              "أميناً"
            ],
            "answer": 1,
            "explain": "كحول."
          }
        }
      },
      {
        "title": "Nomenclature",
        "body": "Suffixes: -ol (alcool), -oïque (acide), -oate (ester), -amine.\n\nPréfixes: hydroxy-, carboxy-.\n\nNuméroter la chaîne pour donner le plus petit indice au groupe fonctionnel.",
        "checkpoint": {
          "q": "Suffixe d'un acide carboxylique:",
          "options": [
            "-ol",
            "-oïque",
            "-oate",
            "-amine"
          ],
          "answer": 1,
          "explain": "-oïque."
        },
        "ar": {
          "title": "التسمية",
          "body": "نختار أطول سلسلة كربونية، ثم نرقم من الطرف الأقرب للمجموعة الوظيفية.\n\nنذكر المجموعة في النهاية: \"- أول\"، \"- حمض...\"، \"- إستر...\".",
          "checkpoint": {
            "q": "لاحقة حمض كربوكسيلي:",
            "options": [
              "-ol",
              "-oïque",
              "-oate",
              "-amine"
            ],
            "answer": 1,
            "explain": "-oïque."
          }
        }
      },
      {
        "title": "Réactions clés",
        "body": "**Estérification**: acide + alcool ⇌ ester + eau (catalyseur H2SO4).\n\n**Hydrolyse**: ester + eau → acide + alcool.\n\n**Oxydation** des alcools primaires → aldéhydes → acides.",
        "checkpoint": {
          "q": "L'estérification produit:",
          "options": [
            "un sel",
            "un ester et de l'eau",
            "un gaz",
            "un précipité"
          ],
          "answer": 1,
          "explain": "Ester + eau."
        },
        "ar": {
          "title": "التفاعلات",
          "body": "**الأسترة**: حمض + كحول ⇌ إستر + ماء.\n\n**التحلل المائي**: إستر + ماء ⇌ حمض + كحول.\n\nالتفاعلان متعاكسان ويصلان إلى توازن.",
          "checkpoint": {
            "q": "الأسترة تنتج:",
            "options": [
              "ملحاً",
              "إستراً وماء",
              "غازاً",
              "راسباً"
            ],
            "answer": 1,
            "explain": "إستر + ماء."
          }
        }
      }
    ],
    "extra": [
      {
        "q": "L'hydrolyse d'un ester donne:",
        "options": [
          "un alcool seulement",
          "acide + alcool",
          "un sel",
          "un gaz"
        ],
        "answer": 1,
        "explain": "Acide + alcool."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Chimie organique: familles fonctionnelles » ?",
        "options": [
          "Chimie organique: familles fonctionnelles",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Chimie organique: familles fonctionnelles."
      }
    ],
    "extraAr": [
      {
        "q": "حلمأة إستر تعطي:",
        "options": [
          "كحولاً فقط",
          "حمضاً + كحول",
          "ملحاً",
          "غازاً"
        ],
        "answer": 1,
        "explain": "حمض + كحول."
      }
    ],
    "module": "Chimie",
    "examTag": "National"
  },
  {
    "slug": "svt-utilisation-matieres-2bac",
    "subject": "svt",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Consommation de la matière organique et flux d'énergie",
      "ar": "Consommation de la matière organique et flux d'énergie"
    },
    "summary": {
      "fr": "Respiration cellulaire, fermentation, ATP et contraction musculaire.",
      "ar": "Respiration cellulaire, fermentation, ATP et contraction musculaire."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Respiration cellulaire",
        "body": "La respiration cellulaire dégrade le glucose en présence de dioxygène :\n\n$$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{énergie}$$\n\nElle se déroule en trois étapes : glycolyse (cytosol), cycle de Krebs (mitochondrie), chaîne respiratoire (membrane interne).\n\nL'énergie libérée est stockée sous forme d'**ATP**, la « monnaie énergétique » de la cellule.\n\n> La respiration est un processus **aérobie** : sans $O_2$, elle s'arrête.",
        "ar": {
          "title": "التنفس الخلوي",
          "body": "التنفس الخلوي يفكك الغلوكوز في وجود ثنائي الأوكسجين:\n\n$$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{طاقة}$$\n\nيمر بثلاث مراحل: تحلل السكر (العصارة الخلوية)، دورة كريبس (الميتوكوندري)، السلسلة التنفسية (الغشاء الداخلي).\n\nالطاقة المحررة تُخزن على شكل **ATP**، «عملة الطاقة» في الخلية.\n\n> التنفس عملية **هوائية**: بدون $O_2$ يتوقف.",
          "checkpoint": {
            "q": "أين تحدث دورة كريبس؟",
            "options": [
              "في النواة",
              "في الميتوكوندري",
              "في الغشاء البلازمي",
              "في الريبوزوم"
            ],
            "answer": 1,
            "explain": "دورة كريبس تحدث داخل الميتوكوندري."
          }
        },
        "checkpoint": {
          "q": "Où se déroule le cycle de Krebs ?",
          "options": [
            "Dans le noyau",
            "Dans la mitochondrie",
            "Dans la membrane plasmique",
            "Dans le ribosome"
          ],
          "answer": 1,
          "explain": "Le cycle de Krebs se déroule dans la mitochondrie."
        }
      },
      {
        "title": "Fermentations et matière minérale",
        "body": "Sans dioxygène, certaines cellules réalisent une **fermentation** :\n\n- fermentation alcoolique : glucose → éthanol + $CO_2$ (levures) ;\n- fermentation lactique : glucose → acide lactique (muscle, bactéries).\n\nLe rendement énergétique est plus faible que la respiration.\n\nLes végétaux chlorophylliens utilisent la **matière minérale** ($CO_2$, $H_2O$, sels minéraux) et l'énergie lumineuse pour produire de la matière organique : c'est la photosynthèse.\n\n> Respiration et photosynthèse sont complémentaires dans le cycle du carbone.",
        "ar": {
          "title": "التخمرات والمادة المعدنية",
          "body": "بدون ثنائي الأوكسجين، تقوم بعض الخلايا بـ**التخمر**:\n\n- التخمر الكحولي: غلوكوز → إيثانول + $CO_2$ (الخمائر)؛\n- التخمر اللبني: غلوكوز → حمض لبني (العضلة، البكتيريا).\n\nالمردود الطاقي أقل من التنفس.\n\nالنباتات الخضراء تستعمل **المادة المعدنية** ($CO_2$، $H_2O$، الأملاح المعدنية) والطاقة الضوئية لإنتاج المادة العضوية: إنه التركيب الضوئي.\n\n> التنفس والتركيب الضوئي متكاملان في دورة الكربون.",
          "checkpoint": {
            "q": "التخمر الكحولي ينتج:",
            "options": [
              "حمضاً لبناً فقط",
              "إيثانول و $CO_2$",
              "$O_2$",
              "ATP فقط"
            ],
            "answer": 1,
            "explain": "التخمر الكحولي ينتج الإيثانول وثنائي أوكسيد الكربون."
          }
        },
        "checkpoint": {
          "q": "La fermentation alcoolique produit :",
          "options": [
            "de l'acide lactique seul",
            "de l'éthanol et du $CO_2$",
            "du $O_2$",
            "de l'ATP seul"
          ],
          "answer": 1,
          "explain": "La fermentation alcoolique produit de l'éthanol et du dioxyde de carbone."
        }
      }
    ],
    "extra": [
      {
        "q": "La photosynthèse utilise :",
        "options": [
          "l'énergie lumineuse",
          "l'ATP du muscle",
          "l'éthanol",
          "l'acide lactique"
        ],
        "answer": 0,
        "explain": "Les végétaux chlorophylliens utilisent la lumière pour fixer le $CO_2$."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Utilisation des matières organiques et inorganiques » ?",
        "options": [
          "Utilisation des matières organiques et inorganiques",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Utilisation des matières organiques et inorganiques."
      },
      {
        "q": "Révision 5 : quelle est la conclusion clé de la leçon « Consommation de la matière organique et flux d'énergie » ?",
        "options": [
          "Consommation de la matière organique et flux d'énergie",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Consommation de la matière organique et flux d'énergie."
      }
    ],
    "extraAr": [
      {
        "q": "التركيب الضوئي يستعمل:",
        "options": [
          "الطاقة الضوئية",
          "ATP العضلة",
          "الإيثانول",
          "الحمض اللبني"
        ],
        "answer": 0,
        "explain": "النباتات الخضراء تستعمل الضوء لتثبيت $CO_2$."
      }
    ],
    "module": "Physiologie",
    "examTag": "National"
  },
  {
    "slug": "svt-nature-et-expression-de-l-information-genetique",
    "subject": "svt",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Nature et expression de l'information génétique",
      "ar": "Nature et expression de l'information génétique"
    },
    "summary": {
      "fr": "ADN, réplication, transcription, traduction et mitose.",
      "ar": "ADN, réplication, transcription, traduction et mitose."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Nature et expression de l'information génétique",
        "body": "ADN, réplication, transcription, traduction et mitose.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Nature et expression de l'information génétique » ?",
          "options": [
            "Nature et expression de l'information génétique",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Nature et expression de l'information génétique."
        }
      },
      {
        "title": "Nature et expression de l'information génétique",
        "body": "ADN, réplication, transcription, traduction et mitose.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Nature et expression de l'information génétique » ?",
          "options": [
            "ADN, réplication, transcription, traduction et mitose.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "ADN, réplication, transcription, traduction et mitose."
        }
      },
      {
        "title": "Nature et expression de l'information génétique",
        "body": "ADN, réplication, transcription, traduction et mitose.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Nature et expression de l'information génétique » ?",
          "options": [
            "Nature",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Nature."
        }
      },
      {
        "title": "Nature et expression de l'information génétique",
        "body": "ADN, réplication, transcription, traduction et mitose.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Nature et expression de l'information génétique » ?",
          "options": [
            "Nature et expression de l'information génétique",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Nature et expression de l'information génétique."
        }
      },
      {
        "title": "Nature et expression de l'information génétique",
        "body": "ADN, réplication, transcription, traduction et mitose.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Nature et expression de l'information génétique » ?",
          "options": [
            "Nature et expression de l'information génétique",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Nature et expression de l'information génétique."
        }
      }
    ],
    "extra": [],
    "examTag": "National",
    "module": "Génétique"
  },
  {
    "slug": "svt-transmission-de-l-information-genetique-et-genie-genetique",
    "subject": "svt",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Transmission de l'information génétique et génie génétique",
      "ar": "Transmission de l'information génétique et génie génétique"
    },
    "summary": {
      "fr": "Méiose, brassages chromosomiques, lois de Mendel et OGM.",
      "ar": "Méiose, brassages chromosomiques, lois de Mendel et OGM."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Respiration cellulaire",
        "body": "La respiration cellulaire dégrade le glucose en présence de dioxygène :\n\n$$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{énergie}$$\n\nElle se déroule en trois étapes : glycolyse (cytosol), cycle de Krebs (mitochondrie), chaîne respiratoire (membrane interne).\n\nL'énergie libérée est stockée sous forme d'**ATP**, la « monnaie énergétique » de la cellule.\n\n> La respiration est un processus **aérobie** : sans $O_2$, elle s'arrête.",
        "ar": {
          "title": "التنفس الخلوي",
          "body": "التنفس الخلوي يفكك الغلوكوز في وجود ثنائي الأوكسجين:\n\n$$C_6H_{12}O_6 + 6O_2 \\rightarrow 6CO_2 + 6H_2O + \\text{طاقة}$$\n\nيمر بثلاث مراحل: تحلل السكر (العصارة الخلوية)، دورة كريبس (الميتوكوندري)، السلسلة التنفسية (الغشاء الداخلي).\n\nالطاقة المحررة تُخزن على شكل **ATP**، «عملة الطاقة» في الخلية.\n\n> التنفس عملية **هوائية**: بدون $O_2$ يتوقف.",
          "checkpoint": {
            "q": "أين تحدث دورة كريبس؟",
            "options": [
              "في النواة",
              "في الميتوكوندري",
              "في الغشاء البلازمي",
              "في الريبوزوم"
            ],
            "answer": 1,
            "explain": "دورة كريبس تحدث داخل الميتوكوندري."
          }
        },
        "checkpoint": {
          "q": "Où se déroule le cycle de Krebs ?",
          "options": [
            "Dans le noyau",
            "Dans la mitochondrie",
            "Dans la membrane plasmique",
            "Dans le ribosome"
          ],
          "answer": 1,
          "explain": "Le cycle de Krebs se déroule dans la mitochondrie."
        }
      },
      {
        "title": "Fermentations et matière minérale",
        "body": "Sans dioxygène, certaines cellules réalisent une **fermentation** :\n\n- fermentation alcoolique : glucose → éthanol + $CO_2$ (levures) ;\n- fermentation lactique : glucose → acide lactique (muscle, bactéries).\n\nLe rendement énergétique est plus faible que la respiration.\n\nLes végétaux chlorophylliens utilisent la **matière minérale** ($CO_2$, $H_2O$, sels minéraux) et l'énergie lumineuse pour produire de la matière organique : c'est la photosynthèse.\n\n> Respiration et photosynthèse sont complémentaires dans le cycle du carbone.",
        "ar": {
          "title": "التخمرات والمادة المعدنية",
          "body": "بدون ثنائي الأوكسجين، تقوم بعض الخلايا بـ**التخمر**:\n\n- التخمر الكحولي: غلوكوز → إيثانول + $CO_2$ (الخمائر)؛\n- التخمر اللبني: غلوكوز → حمض لبني (العضلة، البكتيريا).\n\nالمردود الطاقي أقل من التنفس.\n\nالنباتات الخضراء تستعمل **المادة المعدنية** ($CO_2$، $H_2O$، الأملاح المعدنية) والطاقة الضوئية لإنتاج المادة العضوية: إنه التركيب الضوئي.\n\n> التنفس والتركيب الضوئي متكاملان في دورة الكربون.",
          "checkpoint": {
            "q": "التخمر الكحولي ينتج:",
            "options": [
              "حمضاً لبناً فقط",
              "إيثانول و $CO_2$",
              "$O_2$",
              "ATP فقط"
            ],
            "answer": 1,
            "explain": "التخمر الكحولي ينتج الإيثانول وثنائي أوكسيد الكربون."
          }
        },
        "checkpoint": {
          "q": "La fermentation alcoolique produit :",
          "options": [
            "de l'acide lactique seul",
            "de l'éthanol et du $CO_2$",
            "du $O_2$",
            "de l'ATP seul"
          ],
          "answer": 1,
          "explain": "La fermentation alcoolique produit de l'éthanol et du dioxyde de carbone."
        }
      }
    ],
    "extra": [
      {
        "q": "La photosynthèse utilise :",
        "options": [
          "l'énergie lumineuse",
          "l'ATP du muscle",
          "l'éthanol",
          "l'acide lactique"
        ],
        "answer": 0,
        "explain": "Les végétaux chlorophylliens utilisent la lumière pour fixer le $CO_2$."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Utilisation des matières organiques et inorganiques » ?",
        "options": [
          "Utilisation des matières organiques et inorganiques",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Utilisation des matières organiques et inorganiques."
      },
      {
        "q": "Révision 5 : quelle est la conclusion clé de la leçon « Transmission de l'information génétique et génie génétique » ?",
        "options": [
          "Transmission de l'information génétique et génie génétique",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Transmission de l'information génétique et génie génétique."
      }
    ],
    "extraAr": [
      {
        "q": "التركيب الضوئي يستعمل:",
        "options": [
          "الطاقة الضوئية",
          "ATP العضلة",
          "الإيثانول",
          "الحمض اللبني"
        ],
        "answer": 0,
        "explain": "النباتات الخضراء تستعمل الضوء لتثبيت $CO_2$."
      }
    ],
    "module": "Physiologie",
    "examTag": "National"
  },
  {
    "slug": "svt-genetique-pop",
    "subject": "svt",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Génétique humaine et génétique des populations",
      "ar": "Génétique humaine et génétique des populations"
    },
    "summary": {
      "fr": "Arbres généalogiques, anomalies chromosomiques et loi de Hardy-Weinberg.",
      "ar": "Arbres généalogiques, anomalies chromosomiques et loi de Hardy-Weinberg."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Fréquences alléliques",
        "body": "Pour un gène à 2 allèles A et a :\\n\\n$p+q=1$ où $p=f(A)$, $q=f(a)$.\\n\\nGénotypes : $p^2 + 2pq + q^2 = 1$.",
        "checkpoint": {
          "q": "Si $p=0.6$, alors $q=$",
          "options": [
            "0.4",
            "0.6",
            "1.2",
            "0.36"
          ],
          "answer": 0,
          "explain": "$q=1-p=0.4$."
        },
        "ar": {
          "title": "ترددات الأليل",
          "body": "تردد الأليل $p$ هو نسبته في المجموعة.\n\nإذا كان $A$ بتردد $p$ و $a$ بتردد $q$ فإن $p+q=1$.",
          "checkpoint": {
            "q": "إذا كان $p=0.6$، فإن $q=$",
            "options": [
              "0.4",
              "0.6",
              "1.2",
              "0.36"
            ],
            "answer": 0,
            "explain": "$q=1-p=0.4$."
          }
        }
      },
      {
        "title": "Hardy-Weinberg",
        "body": "À l'équilibre, les fréquences restent constantes si :\\n- pas de sélection\\n- pas de mutation\\n- pas de migration\\n- population grande\\n- accouplements aléatoires",
        "checkpoint": {
          "q": "L'équilibre de Hardy-Weinberg suppose :",
          "options": [
            "Sélection naturelle",
            "Population petite",
            "Absence de sélection",
            "Mutation fréquente"
          ],
          "answer": 2,
          "explain": "Pas de sélection."
        },
        "ar": {
          "title": "قانون هاردي-فاينبرغ",
          "body": "في مجموعة مثالية: $p^2 + 2pq + q^2 = 1$.\n\n$p^2$: $AA$، $2pq$: $Aa$، $q^2$: $aa$.\n\n> الترددات تبقى ثابتة في غياب الانتقاء والهجرة والطفرات.",
          "checkpoint": {
            "q": "يفترض توازن هاردي-واينبرغ:",
            "options": [
              "الانتخاب الطبيعي",
              "جماعة صغيرة",
              "غياب الانتخاب",
              "طفرة متكررة"
            ],
            "answer": 2,
            "explain": "لا انتخاب."
          }
        }
      }
    ],
    "extra": [
      {
        "q": "La fréquence des homozygotes AA est :",
        "options": [
          "$p$",
          "$q$",
          "$p^2$",
          "$2pq$"
        ],
        "answer": 2,
        "explain": "$p^2$."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Génétique des populations » ?",
        "options": [
          "Génétique des populations",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Génétique des populations."
      },
      {
        "q": "Révision 5 : quelle est la conclusion clé de la leçon « Génétique humaine et génétique des populations » ?",
        "options": [
          "Génétique humaine et génétique des populations",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Génétique humaine et génétique des populations."
      }
    ],
    "extraAr": [
      {
        "q": "تردد متماثلي اللواقح AA هو:",
        "options": [
          "$p$",
          "$q$",
          "$p^2$",
          "$2pq$"
        ],
        "answer": 2,
        "explain": "$p^2$."
      }
    ],
    "module": "Génétique",
    "examTag": "National"
  },
  {
    "slug": "svt-immunologie",
    "subject": "svt",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Immunologie",
      "ar": "Immunologie"
    },
    "summary": {
      "fr": "Soi et non-soi, immunité innée et adaptative, vaccination et dysfonctionnements.",
      "ar": "Soi et non-soi, immunité innée et adaptative, vaccination et dysfonctionnements."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Immunité innée",
        "body": "Première ligne de défense : barrières physiques, phagocytose, inflammation.\\n\\nNon spécifique, rapide.",
        "checkpoint": {
          "q": "L'immunité innée est : ",
          "options": [
            "Spécifique",
            "Non spécifique",
            "Lente",
            "Mémoire"
          ],
          "answer": 1,
          "explain": "Non spécifique."
        },
        "ar": {
          "title": "المناعة الفطرية",
          "body": "خط الدفاع الأول: حواجز فيزيائية، بلعمة، التهاب.\n\nغير مختصة وسريعة.",
          "checkpoint": {
            "q": "المناعة الفطرية هي:",
            "options": [
              "نوعية",
              "غير نوعية",
              "بطيئة",
              "ذات ذاكرة"
            ],
            "answer": 1,
            "explain": "غير نوعية."
          }
        }
      },
      {
        "title": "Immunité adaptative",
        "body": "Lymphocytes B et T, anticorps, mémoire immunitaire.\\n\\nVaccination : stimulation de la mémoire.",
        "checkpoint": {
          "q": "Les anticorps sont produits par : ",
          "options": [
            "Les lymphocytes T",
            "Les lymphocytes B",
            "Les phagocytes",
            "Les plaquettes"
          ],
          "answer": 1,
          "explain": "Lymphocytes B."
        },
        "ar": {
          "title": "المناعة المكتسبة",
          "body": "لمفاويات B و T، أجسام مضادة، وذاكرة مناعية.\n\nالتطعيم يحفز الذاكرة المناعية.",
          "checkpoint": {
            "q": "تنتج الأجسام المضادة بواسطة:",
            "options": [
              "اللمفاويات T",
              "اللمفاويات B",
              "البلاعم",
              "الصفائح"
            ],
            "answer": 1,
            "explain": "اللمفاويات B."
          }
        }
      }
    ],
    "extra": [
      {
        "q": "La vaccination repose sur : ",
        "options": [
          "L'immunité innée",
          "La mémoire immunitaire",
          "La phagocytose",
          "L'inflammation"
        ],
        "answer": 1,
        "explain": "Mémoire immunitaire."
      },
      {
        "q": "Révision : quel est le thème principal de la leçon « Immunologie » ?",
        "options": [
          "Immunologie",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Immunologie."
      },
      {
        "q": "Révision 5 : quelle est la conclusion clé de la leçon « Immunologie » ?",
        "options": [
          "Immunologie",
          "Autre",
          "Aucun",
          "Tous"
        ],
        "answer": 0,
        "explain": "Cette leçon porte sur Immunologie."
      }
    ],
    "extraAr": [
      {
        "q": "يعتمد التلقيح على:",
        "options": [
          "المناعة الفطرية",
          "الذاكرة المناعية",
          "البلعمة",
          "الالتهاب"
        ],
        "answer": 1,
        "explain": "الذاكرة المناعية."
      }
    ],
    "module": "Physiologie",
    "examTag": "National"
  },
  {
    "slug": "svt-phenomenes-geologiques-internes",
    "subject": "svt",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Phénomènes géologiques internes",
      "ar": "Phénomènes géologiques internes"
    },
    "summary": {
      "fr": "Tectonique des plaques, chaînes de montagnes, métamorphisme et granitisation.",
      "ar": "Tectonique des plaques, chaînes de montagnes, métamorphisme et granitisation."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Altération des roches",
        "body": "L'**altération** décompose la roche à la surface sans transport.\n\n- **Physique**: gel/dégel, dilatation thermique.\n- **Chimique**: dissolution, oxydation (ex. feldspath → argile).\n\n> L'altération prépare la roche à l'érosion.",
        "checkpoint": {
          "q": "L'altération chimique transforme:",
          "options": [
            "la forme seulement",
            "la composition minérale",
            "la température",
            "la densité seule"
          ],
          "answer": 1,
          "explain": "La composition chimique change."
        },
        "ar": {
          "title": "تجوية الصخور",
          "body": "**التجوية** تفكك الصخرة في السطح دون نقل.\n\n- **فيزيائية**: التجمد والذوبان، التمدد الحراري.\n- **كيميائية**: الذوبان، الأكسدة (مثل الفلسبار → طين).\n\n> التجوية تهيئ الصخرة للتآكل.",
          "checkpoint": {
            "q": "التعرية الكيميائية تغير:",
            "options": [
              "الشكل فقط",
              "التركيب المعدني",
              "درجة الحرارة",
              "الكثافة فقط"
            ],
            "answer": 1,
            "explain": "التركيب الكيميائي يتغير."
          }
        }
      },
      {
        "title": "Érosion et transport",
        "body": "L'**érosion** enlève et transporte les produits de l'altération.\n\nAgents: eau (ruissellement, rivières), vent, glace (glaciers), gravité (éboulis).\n\n**Sédimentation**: dépôt des particules dans les dépressions (bassins) où elles forment des strates.",
        "checkpoint": {
          "q": "Quel agent érode le plus les continents?",
          "options": [
            "le vent",
            "l'eau",
            "la glace",
            "la gravité"
          ],
          "answer": 1,
          "explain": "L'eau est l'agent principal."
        },
        "ar": {
          "title": "التآكل والنقل",
          "body": "**التآكل** يزيل وينقل نواتج التجوية.\n\nالعوامل: الماء (الجريان، الأنهار)، الريح، الجليد (المثالج)، الجاذبية (الانهيارات).\n\n**الترسيب**: ترسب الجسيمات في المنخفضات (الأحواض) حيث تشكل طبقات.",
          "checkpoint": {
            "q": "أي عامل يحث القارات أكثر؟",
            "options": [
              "الريح",
              "الماء",
              "الجليد",
              "الجاذبية"
            ],
            "answer": 1,
            "explain": "الماء هو العامل الرئيسي."
          }
        }
      },
      {
        "title": "Le cycle sédimentaire",
        "body": "Altération → érosion → transport → sédimentation → diagenèse → roche sédimentaire.\n\nLa **diagenèse** compresse et cimente les sédiments en roche.\n\nExemple: grès (sable cimenté), calcaire (coquilles accumulées).",
        "checkpoint": {
          "q": "Le grès est une roche:",
          "options": [
            "magmatique",
            "métamorphique",
            "sédimentaire",
            "volcanique"
          ],
          "answer": 2,
          "explain": "Le grès provient de sédiments cimentés."
        },
        "ar": {
          "title": "الدورة الرسوبية",
          "body": "تجوية → تآكل → نقل → ترسيب → تحجر → صخرة رسوبية.\n\n**التحجر** يضغط ويلحم الرواسب لتصبح صخرة.\n\nمثال: الحجر الرملي (رمل ملتحم)، الكلس (أصداف متراكمة).",
          "checkpoint": {
            "q": "الحجر الرملي صخرة:",
            "options": [
              "نارية",
              "متحولة",
              "رسوبية",
              "بركانية"
            ],
            "answer": 2,
            "explain": "الحجر الرملي ناتج عن رواسب ملتحمة."
          }
        }
      }
    ],
    "extra": [
      {
        "q": "La diagenèse transforme:",
        "options": [
          "le magma en roche",
          "les sédiments en roche",
          "la roche en magma",
          "l'air en eau"
        ],
        "answer": 1,
        "explain": "Sédiments → roche sédimentaire."
      },
      {
        "q": "L'altération est:",
        "options": [
          "le transport",
          "la décomposition sur place",
          "le dépôt",
          "la fusion"
        ],
        "answer": 1,
        "explain": "Altération = décomposition in situ."
      }
    ],
    "extraAr": [
      {
        "q": "التحجر يحول:",
        "options": [
          "الصهارة إلى صخرة",
          "الرواسب إلى صخرة",
          "الصخرة إلى صهارة",
          "الهواء إلى ماء"
        ],
        "answer": 1,
        "explain": "رواسب ← صخرة رسوبية."
      },
      {
        "q": "التعرية هي:",
        "options": [
          "النقل",
          "التفكك في المكان",
          "الترسب",
          "الانصهار"
        ],
        "answer": 1,
        "explain": "التعرية = تفكك في المكان."
      }
    ],
    "module": "Géologie",
    "examTag": "National"
  },
  {
    "slug": "philo-1bac-personne",
    "subject": "philo",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الوضع البشري : الشخص",
      "ar": "الوضع البشري : الشخص"
    },
    "summary": {
      "fr": "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
      "ar": "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "概念 الشخص",
        "body": "الشخص هو كائن عاقل، حر، مسؤول، يمتلك وعيا وذاكرة، ويتميز بالكرامة.",
        "checkpoint": {
          "q": "الشخص يتميز ب:",
          "options": [
            "العقل والحرية",
            "القوة",
            "الثروة",
            "السلطة"
          ],
          "answer": 0,
          "explain": "العقل والحرية."
        }
      },
      {
        "title": "الوعي والهوية",
        "body": "الوعي (لوك) أساس الهوية الشخصية؛ الذاكرة تربط الحاضر بالماضي.",
        "checkpoint": {
          "q": "حسب لوك، الهوية الشخصية تقوم على:",
          "options": [
            "الوعي",
            "الجسم",
            "المال",
            "السلطة"
          ],
          "answer": 0,
          "explain": "الوعي."
        }
      },
      {
        "title": "الكرامة",
        "body": "الكرامة قيمة مطلقة (كانت)؛ الإنسان غاية في ذاته.",
        "checkpoint": {
          "q": "كانت يعتبر الإنسان:",
          "options": [
            "غاية في ذاته",
            "وسيلة",
            "أداة",
            "مجرد جسم"
          ],
          "answer": 0,
          "explain": "غاية في ذاته."
        }
      }
    ],
    "extra": [
      {
        "q": "مراجعة: ما هو الموضوع الرئيسي للدرس « الوضع البشري: الشخص »؟",
        "options": [
          "الوضع البشري: الشخص",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول الوضع البشري: الشخص."
      },
      {
        "q": "مراجعة 5: ما النتيجة الأساسية للدرس « الوضع البشري : الشخص »؟",
        "options": [
          "الوضع البشري : الشخص",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول الوضع البشري : الشخص."
      }
    ],
    "module": "Notions (المفاهيم)",
    "examTag": "National"
  },
  {
    "slug": "philo-1bac-autrui",
    "subject": "philo",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الوضع البشري : الغير",
      "ar": "الوضع البشري : الغير"
    },
    "summary": {
      "fr": "وجود الغير، معرفة الغير، العلاقة مع الغير.",
      "ar": "وجود الغير، معرفة الغير، العلاقة مع الغير."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "الغير ومشكلة المعرفة",
        "body": "مشكلة الغير: كيف أعرف أن الآخر واعٍ؟ (سوليبسية، تماثل).",
        "checkpoint": {
          "q": "مشكلة الغير تتعلق ب:",
          "options": [
            "معرفة وعي الآخر",
            "ثروة الآخر",
            "قوة الآخر",
            "شكل الآخر"
          ],
          "answer": 0,
          "explain": "معرفة وعي الآخر."
        }
      },
      {
        "title": "الاعتراف",
        "body": "هيغل: الوعي الذاتي يحتاج إلى اعتراف الغير.",
        "checkpoint": {
          "q": "حسب هيغل، الوعي الذاتي يتحقق عبر:",
          "options": [
            "اعتراف الغير",
            "العزلة",
            "الثروة",
            "القوة"
          ],
          "answer": 0,
          "explain": "اعتراف الغير."
        }
      },
      {
        "title": "الحب والصداقة",
        "body": "الحب (أرسطو) صداقة أو رغبة؛ ليفيناس: مسؤولية لا نهائية أمام الغير.",
        "checkpoint": {
          "q": "ليفيناس يؤكد على:",
          "options": [
            "المسؤولية أمام الغير",
            "الأنانية",
            "القوة",
            "المصلحة"
          ],
          "answer": 0,
          "explain": "المسؤولية."
        }
      }
    ],
    "extra": [
      {
        "q": "مراجعة: ما هو الموضوع الرئيسي للدرس « الوضع البشري: الغير »؟",
        "options": [
          "الوضع البشري: الغير",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول الوضع البشري: الغير."
      },
      {
        "q": "مراجعة 5: ما النتيجة الأساسية للدرس « الوضع البشري : الغير »؟",
        "options": [
          "الوضع البشري : الغير",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول الوضع البشري : الغير."
      }
    ],
    "module": "Notions (المفاهيم)",
    "examTag": "National"
  },
  {
    "slug": "philo-2bac-theorie-experience",
    "subject": "philo",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "المعرفة : النظرية والتجربة",
      "ar": "المعرفة : النظرية والتجربة"
    },
    "summary": {
      "fr": "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات.",
      "ar": "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "التجربة والتجريب",
        "body": "التجربة معطى مباشر يعتمد الملاحظة، والتجريب إجراء منهجي يتحكم في الشروط ويختبر الفرضية. يرى كلود برنار أن التجريب يقوم على الفرضية والملاحظة والتجربة والاستنتاج. العلم الحديث لا يكتفي بالمعطى، بل يبني شروط التجربة ويقيس النتائج.",
        "checkpoint": {
          "q": "التجريب يختلف عن التجربة في أنه:",
          "options": [
            "يتحكم في الشروط ويختبر الفرضية",
            "يقتصر على الملاحظة",
            "لا يحتاج فرضية",
            "لا يقيس النتائج"
          ],
          "answer": 0,
          "explain": "التجريب إجراء منهجي يتحكم في الشروط ويختبر الفرضية."
        }
      },
      {
        "title": "العقلانية العلمية ومعايير العلمية",
        "body": "العقلانية العلمية ترى أن العقل يبني النموذج النظري ويوجه التجربة، كما عند غاستون باشلار الذي يؤكد حوار العقل والتجربة. معايير علمية النظريات: القابلية للتكذيب عند كارل بوبر، والانسجام الداخلي، والقدرة التفسيرية والتنبؤية، والتقدم المعرفي.",
        "checkpoint": {
          "q": "معيار القابلية للتكذيب يرتبط بـ:",
          "options": [
            "كارل بوبر",
            "كلود برنار",
            "باشلار",
            "أوغست كونت"
          ],
          "answer": 0,
          "explain": "كارل بوبر جعل القابلية للتكذيب معياراً للعلمية."
        }
      }
    ],
    "extra": [
      {
        "q": "العقلانية العلمية تعني:",
        "options": [
          "حوار العقل والتجربة",
          "رفض التجربة",
          "الاكتفاء بالحدس",
          "رفض النظريات"
        ],
        "answer": 0,
        "explain": "العقل يبني النظرية والتجربة تختبرها."
      },
      {
        "q": "مراجعة: ما هو الموضوع الرئيسي للدرس « النظرية والتجربة »؟",
        "options": [
          "النظرية والتجربة",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول النظرية والتجربة."
      },
      {
        "q": "مراجعة 5: ما النتيجة الأساسية للدرس « المعرفة : النظرية والتجربة »؟",
        "options": [
          "المعرفة : النظرية والتجربة",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول المعرفة : النظرية والتجربة."
      }
    ],
    "module": "مجزوءة المعرفة",
    "examTag": "National"
  },
  {
    "slug": "philo-lesson-4",
    "subject": "philo",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "المعرفة : الحقيقة",
      "ar": "المعرفة : الحقيقة"
    },
    "summary": {
      "fr": "الرأي والحقيقة، معايير الحقيقة، الحقيقة بوصفها قيمة.",
      "ar": "الرأي والحقيقة، معايير الحقيقة، الحقيقة بوصفها قيمة."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "مصادر المعرفة",
        "body": "يمكن أن تأتي المعرفة من عدة مصادر:\n\n- **الحواس**: الخبرة الحسية.\n- **العقل**: الاستدلال والحساب.\n- **الحدس**: الإدراك الفوري.\n- **التقليد**: التراث الثقافي.\n\nلكل مصدر قوته وحدوده: الحواس قد تخطئ، والعقل قد يكون تجريدياً، والحدس ذاتي.",
        "checkpoint": {
          "q": "أي مصدر للمعرفة مرتبط أكثر بالخبرة الحسية؟",
          "options": [
            "العقل",
            "الحواس",
            "الحدس",
            "التقليد"
          ],
          "answer": 1,
          "explain": "الحواس هي بوابة الدخول إلى الخبرة الحسية."
        }
      },
      {
        "title": "الشك واليقين",
        "body": "يستخدم ديكارت الشك المنهجي لتأسيس اليقين: «أنا أفكر، إذن أنا موجود».\n\nالشك ليس غاية بل أداة لتمييز الصواب من الخطأ.\n\n> المعرفة يقينية عندما تقاوم الشك الجذري.",
        "checkpoint": {
          "q": "العبارة «أنا أفكر، إذن أنا موجود» توضح:",
          "options": [
            "الشكوكية",
            "اليقين الأساسي",
            "التجريبية",
            "النسبية"
          ],
          "answer": 1,
          "explain": "هو أول مبدأ لا يمكن التشكيك فيه وضعه ديكارت."
        }
      }
    ],
    "extra": [
      {
        "q": "تشير التجريبية إلى أن المعرفة تأتي من:",
        "options": [
          "العقل وحده",
          "الخبرة",
          "الوحي",
          "الحدس"
        ],
        "answer": 1,
        "explain": "التجريبية تجعل من الخبرة المصدر الرئيسي للمعرفة."
      },
      {
        "q": "مراجعة: ما هو الموضوع الرئيسي للدرس « المعرفة »؟",
        "options": [
          "المعرفة",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول المعرفة."
      },
      {
        "q": "مراجعة 5: ما النتيجة الأساسية للدرس « المعرفة : الحقيقة »؟",
        "options": [
          "المعرفة : الحقيقة",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول المعرفة : الحقيقة."
      }
    ],
    "module": "Notions (المفاهيم)",
    "examTag": "National"
  },
  {
    "slug": "philo-lesson-5",
    "subject": "philo",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "السياسة : الدولة",
      "ar": "السياسة : الدولة"
    },
    "summary": {
      "fr": "مشروعية الدولة وغاياتها، طبيعة السلطة، الدولة بين الحق والعنف.",
      "ar": "مشروعية الدولة وغاياتها، طبيعة السلطة، الدولة بين الحق والعنف."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "طبيعة العنف",
        "body": "العنف: إكراه بدني أو معنوي. هل هو طبيعي (هوبز) أم اجتماعي؟\n\n> بالنسبة لهوبز، الحالة الطبيعية حرب الكل ضد الكل.",
        "checkpoint": {
          "q": "هوبز يرى الحالة الطبيعية:",
          "options": [
            "حرب الكل ضد الكل",
            "سلام",
            "عدالة",
            "تعاون"
          ],
          "answer": 0,
          "explain": "حرب الكل ضد الكل."
        }
      },
      {
        "title": "العنف والسلطة",
        "body": "تميز أرندت بين العنف والسلطة: العنف أداة، أما السلطة فتنبع من الفعل الجماعي.\n\nالعنف ليس دليلاً على القوة، بل على ضعف الشرعية.",
        "checkpoint": {
          "q": "أرندت تميز العنف عن:",
          "options": [
            "السلطة",
            "القوة",
            "القانون",
            "الحق"
          ],
          "answer": 0,
          "explain": "السلطة."
        }
      },
      {
        "title": "العنف والقانون",
        "body": "العنف المشروع حسب ويبر هو احتكار الدولة لوسائل الإكراه الشرعي.\n\n> الدولة تمتلك احتكار العنف المشروع.",
        "checkpoint": {
          "q": "الدولة حسب ويبر تمتلك:",
          "options": [
            "احتكار العنف المشروع",
            "ثروة",
            "أرض",
            "لغة"
          ],
          "answer": 0,
          "explain": "احتكار العنف المشروع."
        }
      }
    ],
    "extra": [
      {
        "q": "مراجعة: ما هو الموضوع الرئيسي للدرس « السياسة: العنف »؟",
        "options": [
          "السياسة: العنف",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول السياسة: العنف."
      },
      {
        "q": "مراجعة 5: ما النتيجة الأساسية للدرس « السياسة : الدولة »؟",
        "options": [
          "السياسة : الدولة",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول السياسة : الدولة."
      }
    ],
    "module": "Notions (المفاهيم)",
    "examTag": "National"
  },
  {
    "slug": "philo-2bac-droit-justice",
    "subject": "philo",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "السياسة : الحق والعدالة",
      "ar": "السياسة : الحق والعدالة"
    },
    "summary": {
      "fr": "الحق الطبيعي والوضعي، العدالة أساس الحق، المساواة والإنصاف.",
      "ar": "الحق الطبيعي والوضعي، العدالة أساس الحق، المساواة والإنصاف."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "الحق بين الطبيعي والوضعي",
        "body": "الحق الطبيعي مستمد من الطبيعة الإنسانية والكرامة، سابق للقوانين الوضعية، مثل الحق في الحياة والحرية. الحق الوضعي يضعه المشرع في قوانين الدولة. العلاقة بينهما: الوضعي يستمد مشروعيته من احترام الحقوق الطبيعية، ولا يلغيها.",
        "checkpoint": {
          "q": "الحق الطبيعي:",
          "options": [
            "سابق للقانون الوضعي",
            "يضعه البرلمان",
            "خاص بالدولة",
            "قابل للإلغاء دائماً"
          ],
          "answer": 0,
          "explain": "الحق الطبيعي مستمد من الطبيعة الإنسانية وسابق للوضعي."
        }
      },
      {
        "title": "العدالة أساس الحق والمساواة والإنصاف",
        "body": "العدالة أساس الحق: بدونها يصبح القانون أداة قهر. العدالة التوزيعية تعطي كل ذي حق حقه بحسب الاستحقاق، والعدالة التبادلية تنظم المعاملات. المساواة تعني معاملة المتماثلين بالمثل، والإنصاف مراعاة الفروق والظروف، كما عند رولز بالتمييز الإيجابي لصالح الأقل حظاً.",
        "checkpoint": {
          "q": "الإنصاف يختلف عن المساواة في أنه:",
          "options": [
            "يراعي الفروق والظروف",
            "يعامل الجميع بالمثل",
            "يلغي الحقوق",
            "يخص الأغنياء"
          ],
          "answer": 0,
          "explain": "الإنصاف يراعي الفروق، والمساواة تعامل المتماثلين بالمثل."
        }
      }
    ],
    "extra": [
      {
        "q": "العدالة أساس الحق لأنها:",
        "options": [
          "تمنع جعل القانون أداة قهر",
          "تلغي القانون",
          "تخص القضاء وحده",
          "تعتمد القوة"
        ],
        "answer": 0,
        "explain": "بدون العدالة يصبح القانون أداة قهر."
      },
      {
        "q": "مراجعة: ما هو الموضوع الرئيسي للدرس « الحق والعدالة »؟",
        "options": [
          "الحق والعدالة",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول الحق والعدالة."
      },
      {
        "q": "مراجعة 5: ما النتيجة الأساسية للدرس « السياسة : الحق والعدالة »؟",
        "options": [
          "السياسة : الحق والعدالة",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول السياسة : الحق والعدالة."
      }
    ],
    "module": "مجزوءة السياسة",
    "examTag": "National"
  },
  {
    "slug": "philo-lesson-7",
    "subject": "philo",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الأخلاق : الواجب",
      "ar": "الأخلاق : الواجب"
    },
    "summary": {
      "fr": "الواجب والإكراه، الوعي الأخلاقي، الواجب والمجتمع.",
      "ar": "الواجب والإكراه، الوعي الأخلاقي، الواجب والمجتمع."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": " مفهوم السعادة",
        "body": "السعادة: غاية أخلاقية. أرسطو: السعادة = فضيلة + عقل.",
        "checkpoint": {
          "q": "أرسطو يربط السعادة ب:",
          "options": [
            "الفضيلة",
            "المال",
            "اللذة",
            "القوة"
          ],
          "answer": 0,
          "explain": "الفضيلة."
        }
      },
      {
        "title": "اللذة والسعادة",
        "body": "اللذة (مذهب اللذة) مقابل السعادة (السعادة).",
        "checkpoint": {
          "q": "مذهب اللذة يقوم على:",
          "options": [
            "اللذة",
            "الفضيلة",
            "العقل",
            "الواجب"
          ],
          "answer": 0,
          "explain": "اللذة."
        }
      },
      {
        "title": "السعادة والآخرين",
        "body": "السعادة (سبينوزا) فرح + قوة الفعل. التضامن.",
        "checkpoint": {
          "q": "سبينوزا: السعادة = ",
          "options": [
            "زيادة القدرة على الفعل",
            "لذة",
            "مال",
            "قوة"
          ],
          "answer": 0,
          "explain": "زيادة القدرة على الفعل."
        }
      }
    ],
    "extra": [
      {
        "q": "مراجعة: ما هو الموضوع الرئيسي للدرس « الأخلاق: السعادة »؟",
        "options": [
          "الأخلاق: السعادة",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول الأخلاق: السعادة."
      },
      {
        "q": "مراجعة 5: ما النتيجة الأساسية للدرس « الأخلاق : الواجب »؟",
        "options": [
          "الأخلاق : الواجب",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول الأخلاق : الواجب."
      }
    ],
    "module": "Notions (المفاهيم)",
    "examTag": "National"
  },
  {
    "slug": "philo-lesson-8",
    "subject": "philo",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الأخلاق : الحرية",
      "ar": "الأخلاق : الحرية"
    },
    "summary": {
      "fr": "الحرية والحتمية، حرية الإرادة، الحرية والقانون.",
      "ar": "الحرية والحتمية، حرية الإرادة، الحرية والقانون."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": " مفهوم السعادة",
        "body": "السعادة: غاية أخلاقية. أرسطو: السعادة = فضيلة + عقل.",
        "checkpoint": {
          "q": "أرسطو يربط السعادة ب:",
          "options": [
            "الفضيلة",
            "المال",
            "اللذة",
            "القوة"
          ],
          "answer": 0,
          "explain": "الفضيلة."
        }
      },
      {
        "title": "اللذة والسعادة",
        "body": "اللذة (مذهب اللذة) مقابل السعادة (السعادة).",
        "checkpoint": {
          "q": "مذهب اللذة يقوم على:",
          "options": [
            "اللذة",
            "الفضيلة",
            "العقل",
            "الواجب"
          ],
          "answer": 0,
          "explain": "اللذة."
        }
      },
      {
        "title": "السعادة والآخرين",
        "body": "السعادة (سبينوزا) فرح + قوة الفعل. التضامن.",
        "checkpoint": {
          "q": "سبينوزا: السعادة = ",
          "options": [
            "زيادة القدرة على الفعل",
            "لذة",
            "مال",
            "قوة"
          ],
          "answer": 0,
          "explain": "زيادة القدرة على الفعل."
        }
      }
    ],
    "extra": [
      {
        "q": "مراجعة: ما هو الموضوع الرئيسي للدرس « الأخلاق: السعادة »؟",
        "options": [
          "الأخلاق: السعادة",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول الأخلاق: السعادة."
      },
      {
        "q": "مراجعة 5: ما النتيجة الأساسية للدرس « الأخلاق : الحرية »؟",
        "options": [
          "الأخلاق : الحرية",
          "آخر",
          "لا شيء",
          "الكل"
        ],
        "answer": 0,
        "explain": "هذا الدرس يتناول الأخلاق : الحرية."
      }
    ],
    "module": "Notions (المفاهيم)",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit1-youth",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 1: Youth — Potential and Challenges",
      "ar": "Unit 1: Youth — Potential and Challenges"
    },
    "summary": {
      "fr": "Youth vocabulary, expressing opinion, gerund and infinitive, describing a person.",
      "ar": "Youth vocabulary, expressing opinion, gerund and infinitive, describing a person."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: potential, challenge, ambition, opportunity, unemployment, skill, volunteer, self-confidence. Functions: expressing opinions (In my view…, I believe that…), agreeing (I couldn't agree more), disagreeing (I'm afraid I don't agree). Use these phrases to discuss the situation of young people in Morocco.",
        "checkpoint": {
          "q": "Which phrase expresses disagreement?",
          "options": [
            "I couldn't agree more.",
            "I'm afraid I don't agree.",
            "In my view…",
            "I believe that…"
          ],
          "answer": 1,
          "explain": "«I'm afraid I don't agree» introduces a polite disagreement."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Gerund or infinitive: after prepositions and as a subject use the -ing form (Learning a trade is useful; interested in starting a business). After want, decide, hope, plan use the infinitive (She decided to study). Writing: describe a person with a topic sentence, physical and moral qualities, examples, and a conclusion.",
        "checkpoint": {
          "q": "Choose the correct sentence.",
          "options": [
            "She decided studying medicine.",
            "She decided to study medicine.",
            "She decided study medicine.",
            "She decided studies medicine."
          ],
          "answer": 1,
          "explain": "«Decide» is followed by the infinitive: decided to study."
        }
      }
    ],
    "extra": [
      {
        "q": "«I am interested in ___ a business.»",
        "options": [
          "start",
          "to start",
          "starting",
          "started"
        ],
        "answer": 2,
        "explain": "After the preposition «in» we use the gerund."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 1: Youth — Potential and Challenges\"?",
        "options": [
          "Unit 1: Youth — Potential and Challenges",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 1: Youth — Potential and Challenges."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 1: Youth — Potential and Challenges\"?",
        "options": [
          "Unit 1: Youth — Potential and Challenges",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 1: Youth — Potential and Challenges."
      }
    ],
    "module": "Unit 1 - Youth",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit2-humour",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 2: Humour",
      "ar": "Unit 2: Humour"
    },
    "summary": {
      "fr": "Humour vocabulary, asking for clarification, modals, writing a funny story.",
      "ar": "Humour vocabulary, asking for clarification, modals, writing a funny story."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: joke, laughter, comedian, satire, irony, punchline, audience, sense of humour. Functions: expressing lack of understanding (I don't quite follow you; Sorry, I didn't get that) and asking for clarification (Could you explain what you mean? What do you mean by…?).",
        "checkpoint": {
          "q": "Which phrase asks for clarification?",
          "options": [
            "Could you explain what you mean?",
            "That's hilarious.",
            "I couldn't agree more.",
            "See you later."
          ],
          "answer": 0,
          "explain": "«Could you explain what you mean?» asks for clarification."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Modals: can, could, may, might, must, should, ought to, had better. They express ability, permission, obligation, advice and possibility. Use modal + base verb (You should tell the truth; It might rain). Writing a funny story: set the scene, build the action, use direct speech, and end with a surprising punchline.",
        "checkpoint": {
          "q": "Which sentence gives advice?",
          "options": [
            "You must be tired.",
            "You should apologise.",
            "You can swim.",
            "It may rain."
          ],
          "answer": 1,
          "explain": "«Should» expresses advice."
        }
      }
    ],
    "extra": [
      {
        "q": "«You ___ see a doctor; you look ill.» (advice)",
        "options": [
          "can",
          "should",
          "may",
          "might"
        ],
        "answer": 1,
        "explain": "Advice uses «should»."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 2: Humour\"?",
        "options": [
          "Unit 2: Humour",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 2: Humour."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 2: Humour\"?",
        "options": [
          "Unit 2: Humour",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 2: Humour."
      }
    ],
    "module": "Unit 2 - Humour",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit3-education",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 3: Education",
      "ar": "Unit 3: Education"
    },
    "summary": {
      "fr": "Education vocabulary, expressing purpose, past perfect, narrative paragraph.",
      "ar": "Education vocabulary, expressing purpose, past perfect, narrative paragraph."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: curriculum, literacy, dropout, scholarship, vocational training, higher education, syllabus, enrolment. Functions: expressing purpose with to, in order to, so as to, so that, and for + noun (She studies hard to get a scholarship; so that she can help her family).",
        "checkpoint": {
          "q": "Which phrase expresses purpose?",
          "options": [
            "in order to",
            "however",
            "although",
            "because of"
          ],
          "answer": 0,
          "explain": "«In order to» introduces a purpose."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Past perfect: had + past participle for an action completed before another past action (She had finished school before she moved). Writing a narrative paragraph: use time markers (first, then, afterwards, finally), the past simple for events, and the past perfect for background.",
        "checkpoint": {
          "q": "«When I arrived, the class ___ .»",
          "options": [
            "already started",
            "had already started",
            "has started",
            "starts"
          ],
          "answer": 1,
          "explain": "The past perfect shows the action happened before «arrived»."
        }
      }
    ],
    "extra": [
      {
        "q": "«He trained hard ___ become a teacher.»",
        "options": [
          "so that",
          "in order to",
          "because",
          "although"
        ],
        "answer": 1,
        "explain": "Before a verb, purpose uses «in order to»."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 3: Education\"?",
        "options": [
          "Unit 3: Education",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 3: Education."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 3: Education\"?",
        "options": [
          "Unit 3: Education",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 3: Education."
      }
    ],
    "module": "Unit 3 - Education",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit4-sustainable",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 4: Sustainable Development",
      "ar": "Unit 4: Sustainable Development"
    },
    "summary": {
      "fr": "Environment vocabulary, cause and effect, future forms, formal letter.",
      "ar": "Environment vocabulary, cause and effect, future forms, formal letter."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: sustainability, renewable energy, pollution, waste, recycling, drought, biodiversity, civil society. Functions: cause and effect (because, since, as, due to, therefore, as a result, consequently). Example: Deforestation causes soil erosion, therefore floods become more frequent.",
        "checkpoint": {
          "q": "Which word introduces a result?",
          "options": [
            "because",
            "since",
            "therefore",
            "due to"
          ],
          "answer": 2,
          "explain": "«Therefore» introduces a consequence."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Future simple (will) for predictions and promises; future perfect (will have + past participle) for actions completed before a future time (By 2030, the city will have built a recycling plant). Writing: a paragraph on a local environmental project with a topic sentence, two examples and a recommendation.",
        "checkpoint": {
          "q": "«By next year, they ___ the new dam.»",
          "options": [
            "will build",
            "will have built",
            "built",
            "are building"
          ],
          "answer": 1,
          "explain": "«By + future time» takes the future perfect."
        }
      }
    ],
    "extra": [
      {
        "q": "«___ the heavy rain, the match was cancelled.»",
        "options": [
          "Because",
          "Due to",
          "Therefore",
          "So"
        ],
        "answer": 1,
        "explain": "«Due to» is followed by a noun phrase."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 4: Sustainable Development\"?",
        "options": [
          "Unit 4: Sustainable Development",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 4: Sustainable Development."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 4: Sustainable Development\"?",
        "options": [
          "Unit 4: Sustainable Development",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 4: Sustainable Development."
      }
    ],
    "module": "Unit 4 - Sustainable development",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit5-women",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 5: Women and Power",
      "ar": "Unit 5: Women and Power"
    },
    "summary": {
      "fr": "Gender vocabulary, addition and concession, passive voice, book/film review.",
      "ar": "Gender vocabulary, addition and concession, passive voice, book/film review."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: empowerment, equality, leadership, stereotype, discrimination, glass ceiling, rights, achievement. Functions: addition (moreover, in addition, furthermore, besides) and concession (although, though, even though, however, despite + noun). Example: Although women face obstacles, they hold key positions.",
        "checkpoint": {
          "q": "Which word introduces a concession?",
          "options": [
            "moreover",
            "although",
            "besides",
            "furthermore"
          ],
          "answer": 1,
          "explain": "«Although» introduces a concession."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Passive voice: be + past participle, used when the action matters more than the doer (The law was passed in 2004; Women are given equal opportunities). Writing: an opinion paragraph on women's leadership with a clear thesis, two arguments and a conclusion.",
        "checkpoint": {
          "q": "«The report ___ by the minister yesterday.»",
          "options": [
            "presented",
            "was presented",
            "is presenting",
            "presents"
          ],
          "answer": 1,
          "explain": "Past passive: was + past participle."
        }
      }
    ],
    "extra": [
      {
        "q": "«___ the difficulties, she succeeded.»",
        "options": [
          "Despite",
          "Although",
          "Moreover",
          "Because"
        ],
        "answer": 0,
        "explain": "«Despite» is followed by a noun phrase."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 5: Women and Power\"?",
        "options": [
          "Unit 5: Women and Power",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 5: Women and Power."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 5: Women and Power\"?",
        "options": [
          "Unit 5: Women and Power",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 5: Women and Power."
      }
    ],
    "module": "Unit 5 - Women and Power",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit6-culture",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 6: Culture",
      "ar": "Unit 6: Culture"
    },
    "summary": {
      "fr": "Culture vocabulary, defining, apologising and complaining, phrasal verbs.",
      "ar": "Culture vocabulary, defining, apologising and complaining, phrasal verbs."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: heritage, tradition, identity, custom, festival, crafts, cultural diversity, values. Functions: defining (is a…, refers to…, means…), apologising (I'm sorry for…, I apologise for…, I'm afraid…), complaining (I'm not satisfied with…, I'd like to complain about…).",
        "checkpoint": {
          "q": "Which phrase makes a complaint?",
          "options": [
            "I'd like to complain about the service.",
            "It refers to a tradition.",
            "I'm sorry for the delay.",
            "It means heritage."
          ],
          "answer": 0,
          "explain": "«I'd like to complain about…» is a complaint."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Relative clauses: who (people), which (things), where (places), whose (possession), that (defining). Defining clauses give necessary information; non-defining clauses add extra information between commas. Writing: describe a Moroccan festival using relative clauses.",
        "checkpoint": {
          "q": "«The festival, ___ takes place in Imilchil, attracts many visitors.»",
          "options": [
            "who",
            "which",
            "whose",
            "where"
          ],
          "answer": 1,
          "explain": "«Which» refers to a thing (the festival)."
        }
      }
    ],
    "extra": [
      {
        "q": "«The artist ___ paintings I admire lives in Asilah.»",
        "options": [
          "who",
          "which",
          "whose",
          "where"
        ],
        "answer": 2,
        "explain": "«Whose» shows possession."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 6: Culture\"?",
        "options": [
          "Unit 6: Culture",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 6: Culture."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 6: Culture\"?",
        "options": [
          "Unit 6: Culture",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 6: Culture."
      }
    ],
    "module": "Unit 6 - Culture",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit7-citizenship",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 7: Citizenship",
      "ar": "Unit 7: Citizenship"
    },
    "summary": {
      "fr": "Citizenship vocabulary, asking and giving advice, reported speech.",
      "ar": "Citizenship vocabulary, asking and giving advice, reported speech."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: citizen, duty, right, volunteer, solidarity, community, election, association. Functions: asking for advice (What should I do? Could you give me some advice?) and giving advice (You'd better…, If I were you, I would…, Why don't you…?).",
        "checkpoint": {
          "q": "Which phrase gives advice?",
          "options": [
            "What should I do?",
            "If I were you, I would volunteer.",
            "I am a citizen.",
            "Could you help me?"
          ],
          "answer": 1,
          "explain": "«If I were you, I would…» gives advice."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Reported speech: move the tense back (present → past, past → past perfect, will → would), change pronouns and time markers (now → then, today → that day). Say + clause; tell + person + clause. Writing: a short report on a citizenship club.",
        "checkpoint": {
          "q": "«I will help.» → He said he ___ help.",
          "options": [
            "will",
            "would",
            "can",
            "does"
          ],
          "answer": 1,
          "explain": "«Will» becomes «would» in reported speech."
        }
      }
    ],
    "extra": [
      {
        "q": "«She said she ___ busy that day.»",
        "options": [
          "is",
          "was",
          "will be",
          "has been"
        ],
        "answer": 1,
        "explain": "Present becomes past in reported speech."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 7: Citizenship\"?",
        "options": [
          "Unit 7: Citizenship",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 7: Citizenship."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 7: Citizenship\"?",
        "options": [
          "Unit 7: Citizenship",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 7: Citizenship."
      }
    ],
    "module": "Unit 7 - Citizenship",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit8-organizations",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 8: International Organizations",
      "ar": "Unit 8: International Organizations"
    },
    "summary": {
      "fr": "Organization vocabulary, reacting to news, linking words and acronyms.",
      "ar": "Organization vocabulary, reacting to news, linking words and acronyms."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: organization, agency, humanitarian aid, peacekeeping, fund, treaty, member state, mission. Acronyms: UN, UNESCO, WHO, UNICEF, FAO, IMF, World Bank, WTO, Red Cross. Functions: responding to good news (That's great! I'm delighted) and bad news (I'm sorry to hear that; That's a pity).",
        "checkpoint": {
          "q": "WHO deals with:",
          "options": [
            "world health",
            "world trade",
            "education",
            "agriculture"
          ],
          "answer": 0,
          "explain": "WHO is the World Health Organization."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Conditionals: type 1 (If + present, will) for real possibilities; type 2 (If + past, would) for unreal present; type 3 (If + had + past participle, would have) for unreal past. Writing: present an international organization (aims, actions, impact) in three short paragraphs.",
        "checkpoint": {
          "q": "«If the UN ___ more funds, it would help more refugees.»",
          "options": [
            "has",
            "had",
            "will have",
            "would have"
          ],
          "answer": 1,
          "explain": "Type 2 conditional uses the past simple in the if-clause."
        }
      }
    ],
    "extra": [
      {
        "q": "UNICEF works mainly for:",
        "options": [
          "children",
          "trade",
          "oil",
          "banks"
        ],
        "answer": 0,
        "explain": "UNICEF defends children's rights."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 8: International Organizations\"?",
        "options": [
          "Unit 8: International Organizations",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 8: International Organizations."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 8: International Organizations\"?",
        "options": [
          "Unit 8: International Organizations",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 8: International Organizations."
      }
    ],
    "module": "Unit 8 - International Organizations",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit9-science",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 9: Science and Technology",
      "ar": "Unit 9: Science and Technology"
    },
    "summary": {
      "fr": "Technology vocabulary, certainty and uncertainty, conditionals and wish.",
      "ar": "Technology vocabulary, certainty and uncertainty, conditionals and wish."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: device, invention, research, artificial intelligence, privacy, social media, innovation, digital divide. Functions: expressing certainty (I'm sure, definitely, certainly) and uncertainty (I'm not sure, perhaps, it may be, probably).",
        "checkpoint": {
          "q": "Which phrase expresses uncertainty?",
          "options": [
            "I'm certain that…",
            "It may be true.",
            "Definitely.",
            "I'm sure."
          ],
          "answer": 1,
          "explain": "«It may be true» expresses uncertainty."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Conditionals and wish: I wish + past simple for a present wish (I wish I had more time), I wish + past perfect for regret (I wish I had studied harder), I wish + would for a complaint. Writing: advantages and disadvantages of the mobile phone, with linking words and a balanced conclusion.",
        "checkpoint": {
          "q": "«I wish I ___ more time to practise.»",
          "options": [
            "have",
            "had",
            "will have",
            "am having"
          ],
          "answer": 1,
          "explain": "A present wish uses the past simple."
        }
      }
    ],
    "extra": [
      {
        "q": "«I wish I ___ harder for the exam.» (regret)",
        "options": [
          "studied",
          "had studied",
          "study",
          "will study"
        ],
        "answer": 1,
        "explain": "Regret about the past uses the past perfect."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 9: Science and Technology\"?",
        "options": [
          "Unit 9: Science and Technology",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 9: Science and Technology."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 9: Science and Technology\"?",
        "options": [
          "Unit 9: Science and Technology",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 9: Science and Technology."
      }
    ],
    "module": "Unit 9 - Science and Technology",
    "examTag": "National"
  },
  {
    "slug": "en-2bac-unit10-braindrain",
    "subject": "en",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Unit 10: Brain Drain",
      "ar": "Unit 10: Brain Drain"
    },
    "summary": {
      "fr": "Migration vocabulary, expressing regret, relative pronouns, argumentative essay.",
      "ar": "Migration vocabulary, expressing regret, relative pronouns, argumentative essay."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Vocabulary and functions",
        "body": "Key words: brain drain, emigration, qualifications, remittances, opportunity, shortage, skilled workers, return migration. Functions: expressing regret (I regret not trying; I should have stayed; If only I had known; I wish I had applied earlier).",
        "checkpoint": {
          "q": "Which phrase expresses regret?",
          "options": [
            "I should have stayed.",
            "I will stay.",
            "I am staying.",
            "I may stay."
          ],
          "answer": 0,
          "explain": "«Should have + past participle» expresses regret."
        }
      },
      {
        "title": "Grammar and writing",
        "body": "Relative pronouns: who, whom, which, that, whose, where, when. Use defining clauses without commas and non-defining clauses with commas. Argumentative essay: introduction with thesis, two body paragraphs (for and against, or two arguments), refutation, and a conclusion. Use linking words: firstly, moreover, however, in conclusion.",
        "checkpoint": {
          "q": "An argumentative essay must contain:",
          "options": [
            "a thesis statement",
            "a dialogue only",
            "a poem",
            "a shopping list"
          ],
          "answer": 0,
          "explain": "The thesis states the writer's position."
        }
      }
    ],
    "extra": [
      {
        "q": "«This is the engineer ___ designed the bridge.»",
        "options": [
          "which",
          "who",
          "whose",
          "where"
        ],
        "answer": 1,
        "explain": "«Who» refers to a person as subject."
      },
      {
        "q": "Review: what is the main topic of the lesson \"Unit 10: Brain Drain\"?",
        "options": [
          "Unit 10: Brain Drain",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 10: Brain Drain."
      },
      {
        "q": "Review 5: what is the key takeaway of \"Unit 10: Brain Drain\"?",
        "options": [
          "Unit 10: Brain Drain",
          "Other",
          "None",
          "All"
        ],
        "answer": 0,
        "explain": "This lesson covers Unit 10: Brain Drain."
      }
    ],
    "module": "Unit 10 - Brain Drain",
    "examTag": "National"
  },
  {
    "slug": "fr-uvre-1-candide-voltaire",
    "subject": "fr",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Œuvre 1 : Candide (Voltaire)",
      "ar": "Œuvre 1 : Candide (Voltaire)"
    },
    "summary": {
      "fr": "Conte philosophique, critique de l'optimisme, satire et registres.",
      "ar": "Conte philosophique, critique de l'optimisme, satire et registres."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Œuvre 1 : Candide (Voltaire)",
        "body": "Conte philosophique, critique de l'optimisme, satire et registres.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Œuvre 1 : Candide (Voltaire) » ?",
          "options": [
            "Œuvre 1 : Candide (Voltaire)",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Œuvre 1 : Candide (Voltaire)."
        }
      },
      {
        "title": "Œuvre 1 : Candide (Voltaire)",
        "body": "Conte philosophique, critique de l'optimisme, satire et registres.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Œuvre 1 : Candide (Voltaire) » ?",
          "options": [
            "Conte philosophique, critique de l'optimisme, satire et registres.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Conte philosophique, critique de l'optimisme, satire et registres."
        }
      },
      {
        "title": "Œuvre 1 : Candide (Voltaire)",
        "body": "Conte philosophique, critique de l'optimisme, satire et registres.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Œuvre 1 : Candide (Voltaire) » ?",
          "options": [
            "Œuvre",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Œuvre."
        }
      },
      {
        "title": "Œuvre 1 : Candide (Voltaire)",
        "body": "Conte philosophique, critique de l'optimisme, satire et registres.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Œuvre 1 : Candide (Voltaire) » ?",
          "options": [
            "Œuvre 1 : Candide (Voltaire)",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Œuvre 1 : Candide (Voltaire)."
        }
      },
      {
        "title": "Œuvre 1 : Candide (Voltaire)",
        "body": "Conte philosophique, critique de l'optimisme, satire et registres.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Œuvre 1 : Candide (Voltaire) » ?",
          "options": [
            "Œuvre 1 : Candide (Voltaire)",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Œuvre 1 : Candide (Voltaire)."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Littérature"
  },
  {
    "slug": "fr-uvre-2-il-etait-une-fois-un-vieux-couple-heureux",
    "subject": "fr",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Œuvre 2 : Il était une fois un vieux couple heureux",
      "ar": "Œuvre 2 : Il était une fois un vieux couple heureux"
    },
    "summary": {
      "fr": "Mohammed Khaïr-Eddine, tradition vs modernité, société berbère.",
      "ar": "Mohammed Khaïr-Eddine, tradition vs modernité, société berbère."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Œuvre 2 : Il était une fois un vieux couple heureux",
        "body": "Mohammed Khaïr-Eddine, tradition vs modernité, société berbère.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Œuvre 2 : Il était une fois un vieux couple heureux » ?",
          "options": [
            "Œuvre 2 : Il était une fois un vieux couple heureux",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Œuvre 2 : Il était une fois un vieux couple heureux."
        }
      },
      {
        "title": "Œuvre 2 : Il était une fois un vieux couple heureux",
        "body": "Mohammed Khaïr-Eddine, tradition vs modernité, société berbère.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Œuvre 2 : Il était une fois un vieux couple heureux » ?",
          "options": [
            "Mohammed Khaïr-Eddine, tradition vs modernité, société berbère.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Mohammed Khaïr-Eddine, tradition vs modernité, société berbère."
        }
      },
      {
        "title": "Œuvre 2 : Il était une fois un vieux couple heureux",
        "body": "Mohammed Khaïr-Eddine, tradition vs modernité, société berbère.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Œuvre 2 : Il était une fois un vieux couple heureux » ?",
          "options": [
            "Œuvre",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Œuvre."
        }
      },
      {
        "title": "Œuvre 2 : Il était une fois un vieux couple heureux",
        "body": "Mohammed Khaïr-Eddine, tradition vs modernité, société berbère.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Œuvre 2 : Il était une fois un vieux couple heureux » ?",
          "options": [
            "Œuvre 2 : Il était une fois un vieux couple heureux",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Œuvre 2 : Il était une fois un vieux couple heureux."
        }
      },
      {
        "title": "Œuvre 2 : Il était une fois un vieux couple heureux",
        "body": "Mohammed Khaïr-Eddine, tradition vs modernité, société berbère.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Œuvre 2 : Il était une fois un vieux couple heureux » ?",
          "options": [
            "Œuvre 2 : Il était une fois un vieux couple heureux",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Œuvre 2 : Il était une fois un vieux couple heureux."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Littérature"
  },
  {
    "slug": "fr-uvre-3-le-pere-goriot-balzac",
    "subject": "fr",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Œuvre 3 : Le Père Goriot (Balzac)",
      "ar": "Œuvre 3 : Le Père Goriot (Balzac)"
    },
    "summary": {
      "fr": "Réalisme, paternité, ambition sociale et société parisienne du XIXe siècle.",
      "ar": "Réalisme, paternité, ambition sociale et société parisienne du XIXe siècle."
    },
    "minutes": 7,
    "chunks": [
      {
        "title": "Œuvre 3 : Le Père Goriot (Balzac)",
        "body": "Réalisme, paternité, ambition sociale et société parisienne du XIXe siècle.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Œuvre 3 : Le Père Goriot (Balzac) » ?",
          "options": [
            "Œuvre 3 : Le Père Goriot (Balzac)",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Œuvre 3 : Le Père Goriot (Balzac)."
        }
      },
      {
        "title": "Œuvre 3 : Le Père Goriot (Balzac)",
        "body": "Réalisme, paternité, ambition sociale et société parisienne du XIXe siècle.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Œuvre 3 : Le Père Goriot (Balzac) » ?",
          "options": [
            "Réalisme, paternité, ambition sociale et société parisienne du XIXe siècle.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Réalisme, paternité, ambition sociale et société parisienne du XIXe siècle."
        }
      },
      {
        "title": "Œuvre 3 : Le Père Goriot (Balzac)",
        "body": "Réalisme, paternité, ambition sociale et société parisienne du XIXe siècle.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Œuvre 3 : Le Père Goriot (Balzac) » ?",
          "options": [
            "Œuvre",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Œuvre."
        }
      },
      {
        "title": "Œuvre 3 : Le Père Goriot (Balzac)",
        "body": "Réalisme, paternité, ambition sociale et société parisienne du XIXe siècle.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Œuvre 3 : Le Père Goriot (Balzac) » ?",
          "options": [
            "Œuvre 3 : Le Père Goriot (Balzac)",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Œuvre 3 : Le Père Goriot (Balzac)."
        }
      },
      {
        "title": "Œuvre 3 : Le Père Goriot (Balzac)",
        "body": "Réalisme, paternité, ambition sociale et société parisienne du XIXe siècle.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Œuvre 3 : Le Père Goriot (Balzac) » ?",
          "options": [
            "Œuvre 3 : Le Père Goriot (Balzac)",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Œuvre 3 : Le Père Goriot (Balzac)."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Littérature"
  },
  {
    "slug": "fr-figures",
    "subject": "fr",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Les figures de style",
      "ar": "Les figures de style"
    },
    "summary": {
      "fr": "Analogie, insistance, opposition et atténuation dans les œuvres.",
      "ar": "Analogie, insistance, opposition et atténuation dans les œuvres."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "Figures d'analogie",
        "body": "**La comparaison** rapproche deux réalités avec un outil de comparaison (comme, tel que, ressembler à).\n\n> « Ses yeux sont **comme** deux étoiles. »\n\n**La métaphore** rapproche sans outil ; c'est une comparaison condensée.\n\n> « Cet homme est **un lion**. »\n\n**La personnification** attribue des traits humains à une chose ou un animal.\n\n> « La lune **sourit** dans le ciel. »\n\nAstuce : si tu peux ajouter « comme », c'est une comparaison ; sinon, c'est une métaphore.",
        "checkpoint": {
          "q": "« La ville dort » est une :",
          "options": [
            "comparaison",
            "personnification",
            "antithèse",
            "hyperbole"
          ],
          "answer": 1,
          "explain": "On attribue à la ville une action humaine (dormir) : c'est une personnification."
        }
      },
      {
        "title": "Figures d'insistance",
        "body": "**L'anaphore** répète un mot en début de phrase ou de vers.\n\n> « **Paris**, c'est la ville. **Paris**, c'est mon pays. »\n\n**L'hyperbole** exagère pour frapper les esprits.\n\n> « Je te l'ai dit **mille fois**. »\n\n**La gradation** ordonne des termes d'intensité croissante ou décroissante.\n\n> « Il a peur, il tremble, il **s'effondre**. »\n\nCes figures créent un effet d'**insistance** ou de **force émotionnelle**.",
        "checkpoint": {
          "q": "« Je meurs de faim » est une :",
          "options": [
            "hyperbole",
            "anaphore",
            "métaphore",
            "antithèse"
          ],
          "answer": 0,
          "explain": "L'expression exagère la réalité : on parle d'hyperbole."
        }
      },
      {
        "title": "Figures d'opposition",
        "body": "**L'antithèse** oppose deux termes ou deux idées.\n\n> « Le silence **et** le bruit se disputent la ville. »\n\n**L'oxymore** réunit deux termes contradictoires dans une même expression. C'est une antithèse **condensée**.\n\n> « Cette obscure **clarté**… » (Corneille)\n\n**Le chiasme** dispose des éléments en miroir ($ABBA$).\n\n> « Il faut manger pour vivre et non pas vivre pour manger. »\n\nCes figures soulignent un **conflit**, une **tension** ou une **complexité**.",
        "checkpoint": {
          "q": "« Une douce violence » est un :",
          "options": [
            "oxymore",
            "chiasme",
            "anaphore",
            "gradation"
          ],
          "answer": 0,
          "explain": "Deux mots contradictoires (douce / violence) sont réunis dans une même expression : c'est un oxymore."
        }
      }
    ],
    "extra": [
      {
        "q": "« Tes cheveux sont comme de l'or » est une :",
        "options": [
          "métaphore",
          "comparaison",
          "personnification",
          "hyperbole"
        ],
        "answer": 1,
        "explain": "L'outil de comparaison « comme » est présent : c'est une comparaison."
      },
      {
        "q": "Dans « Je suis seul, je suis triste, je suis perdu », on reconnaît :",
        "options": [
          "une anaphore",
          "un oxymore",
          "un chiasme",
          "une personnification"
        ],
        "answer": 0,
        "explain": "Le mot « je suis » est répété en début de proposition : c'est une anaphore."
      }
    ],
    "module": "Littérature",
    "examTag": "Régional"
  },
  {
    "slug": "fr-langue-grammaire-temps-et-discours",
    "subject": "fr",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Langue : grammaire, temps et discours",
      "ar": "Langue : grammaire, temps et discours"
    },
    "summary": {
      "fr": "Discours direct/indirect, valeurs des temps, focalisation et registres.",
      "ar": "Discours direct/indirect, valeurs des temps, focalisation et registres."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Langue : grammaire, temps et discours",
        "body": "Discours direct/indirect, valeurs des temps, focalisation et registres.",
        "checkpoint": {
          "q": "Quel est le thème principal de la leçon « Langue : grammaire, temps et discours » ?",
          "options": [
            "Langue : grammaire, temps et discours",
            "Limites et continuité",
            "Dérivation et étude des fonctions",
            "Suites numériques"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Langue : grammaire, temps et discours."
        }
      },
      {
        "title": "Langue : grammaire, temps et discours",
        "body": "Discours direct/indirect, valeurs des temps, focalisation et registres.",
        "checkpoint": {
          "q": "Quelle phrase résume le mieux la leçon « Langue : grammaire, temps et discours » ?",
          "options": [
            "Discours direct/indirect, valeurs des temps, focalisation et registres.",
            "Calculer une limite, lever une indétermination, continuité et TVI.",
            "Nombre dérivé, tangente, dérivabilité, variations et branches infinies.",
            "Suites arithmétiques, géométriques, convergence et suites récurrentes."
          ],
          "answer": 0,
          "explain": "Discours direct/indirect, valeurs des temps, focalisation et registres."
        }
      },
      {
        "title": "Langue : grammaire, temps et discours",
        "body": "Discours direct/indirect, valeurs des temps, focalisation et registres.",
        "checkpoint": {
          "q": "Quel mot-clé est lié à la leçon « Langue : grammaire, temps et discours » ?",
          "options": [
            "Langue",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Mot-clé : Langue."
        }
      },
      {
        "title": "Langue : grammaire, temps et discours",
        "body": "Discours direct/indirect, valeurs des temps, focalisation et registres.",
        "checkpoint": {
          "q": "Révision 4 : quel est l'objectif principal de la leçon « Langue : grammaire, temps et discours » ?",
          "options": [
            "Langue : grammaire, temps et discours",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Langue : grammaire, temps et discours."
        }
      },
      {
        "title": "Langue : grammaire, temps et discours",
        "body": "Discours direct/indirect, valeurs des temps, focalisation et registres.",
        "checkpoint": {
          "q": "Révision 5 : quelle est la conclusion clé de la leçon « Langue : grammaire, temps et discours » ?",
          "options": [
            "Langue : grammaire, temps et discours",
            "Autre",
            "Aucun",
            "Tous"
          ],
          "answer": 0,
          "explain": "Cette leçon porte sur Langue : grammaire, temps et discours."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Littérature"
  },
  {
    "slug": "fr-argumentatif",
    "subject": "fr",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "Production écrite : texte argumentatif",
      "ar": "Production écrite : texte argumentatif"
    },
    "summary": {
      "fr": "Plan dialectique ou analytique, thèse, arguments, connecteurs et rédaction.",
      "ar": "Plan dialectique ou analytique, thèse, arguments, connecteurs et rédaction."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "Thèse et arguments",
        "body": "Un texte argumentatif défend une **thèse** (l'idée que l'auteur veut faire admettre) à l'aide d'**arguments** illustrés par des **exemples**.\n\nLa structure de base :\n\n1. **Introduction** : amener le sujet, poser la problématique, annoncer la thèse.\n2. **Développement** : un paragraphe par argument, avec un exemple concret.\n3. **Conclusion** : bilan et prise de position.\n\n> Un argument sans exemple est une affirmation ; un exemple sans argument est une anecdote. Il faut les deux.",
        "checkpoint": {
          "q": "La thèse d'un texte argumentatif est :",
          "options": [
            "l'exemple donné par l'auteur",
            "l'idée que l'auteur défend",
            "le sujet du texte",
            "la conclusion du texte"
          ],
          "answer": 1,
          "explain": "La thèse est l'opinion que l'auteur cherche à faire admettre au lecteur."
        }
      },
      {
        "title": "Les connecteurs logiques",
        "body": "Les connecteurs organisent le raisonnement :\n\n- **Addition** : de plus, en outre, par ailleurs.\n- **Cause** : car, parce que, en effet.\n- **Conséquence** : donc, par conséquent, ainsi.\n- **Opposition** : mais, cependant, en revanche.\n- **Illustration** : par exemple, notamment, ainsi.\n\n**Erreur à éviter** : « donc » n'introduit pas une cause. On dit « il pleut, **donc** je prends un parapluie » (conséquence), et non « il pleut donc il y a des nuages » (cause).",
        "checkpoint": {
          "q": "Quel connecteur exprime une opposition ?",
          "options": [
            "de plus",
            "cependant",
            "donc",
            "par exemple"
          ],
          "answer": 1,
          "explain": "« Cependant » marque une opposition, comme « mais » ou « en revanche »."
        }
      },
      {
        "title": "Construire un plan",
        "body": "Deux plans classiques :\n\n**Plan dialectique** (thèse / antithèse / synthèse) : pour défendre une position nuancée.\n\n**Plan thématique** : organiser les arguments par thèmes (économique, social, écologique).\n\n**Méthode** :\n1. Reformuler la question en problème.\n2. Chercher des arguments dans les deux sens.\n3. Choisir un plan qui répond vraiment à la question posée.\n\n> Avant d'écrire, note tes arguments au brouillon : 5 minutes de plan valent mieux qu'une page hors sujet.",
        "checkpoint": {
          "q": "Le plan dialectique suit l'ordre :",
          "options": [
            "introduction / exemples / conclusion",
            "thèse / antithèse / synthèse",
            "cause / conséquence",
            "arguments pour uniquement"
          ],
          "answer": 1,
          "explain": "Le plan dialectique confronte une thèse et son antithèse avant une synthèse."
        }
      }
    ],
    "extra": [
      {
        "q": "« Il pleut, donc je prends un parapluie » : « donc » exprime :",
        "options": [
          "une cause",
          "une conséquence",
          "une opposition",
          "une illustration"
        ],
        "answer": 1,
        "explain": "La pluie est la cause, le parapluie est la conséquence introduite par « donc »."
      },
      {
        "q": "Un exemple sert à :",
        "options": [
          "remplacer l'argument",
          "illustrer concrètement un argument",
          "allonger le texte",
          "exprimer une opinion personnelle"
        ],
        "answer": 1,
        "explain": "L'exemple rend l'argument concret et convaincant."
      }
    ],
    "module": "Littérature",
    "examTag": "Régional"
  },
  {
    "slug": "ar-lesson-1",
    "subject": "ar",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "مجزوءة : أنواع الخطاب",
      "ar": "مجزوءة : أنواع الخطاب"
    },
    "summary": {
      "fr": "الخطاب الإشهاري، الخطاب الصحفي، والخطاب السياسي.",
      "ar": "الخطاب الإشهاري، الخطاب الصحفي، والخطاب السياسي."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "مجزوءة : أنواع الخطاب",
        "body": "الخطاب الإشهاري، الخطاب الصحفي، والخطاب السياسي.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « مجزوءة : أنواع الخطاب »؟",
          "options": [
            "مجزوءة : أنواع الخطاب",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : أنواع الخطاب."
        }
      },
      {
        "title": "مجزوءة : أنواع الخطاب",
        "body": "الخطاب الإشهاري، الخطاب الصحفي، والخطاب السياسي.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « مجزوءة : أنواع الخطاب »؟",
          "options": [
            "الخطاب الإشهاري، الخطاب الصحفي، والخطاب السياسي.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "الخطاب الإشهاري، الخطاب الصحفي، والخطاب السياسي."
        }
      },
      {
        "title": "مجزوءة : أنواع الخطاب",
        "body": "الخطاب الإشهاري، الخطاب الصحفي، والخطاب السياسي.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « مجزوءة : أنواع الخطاب »؟",
          "options": [
            "مجزوءة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: مجزوءة."
        }
      },
      {
        "title": "مجزوءة : أنواع الخطاب",
        "body": "الخطاب الإشهاري، الخطاب الصحفي، والخطاب السياسي.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « مجزوءة : أنواع الخطاب »؟",
          "options": [
            "مجزوءة : أنواع الخطاب",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : أنواع الخطاب."
        }
      },
      {
        "title": "مجزوءة : أنواع الخطاب",
        "body": "الخطاب الإشهاري، الخطاب الصحفي، والخطاب السياسي.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « مجزوءة : أنواع الخطاب »؟",
          "options": [
            "مجزوءة : أنواع الخطاب",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : أنواع الخطاب."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Grammaire"
  },
  {
    "slug": "ar-lesson-2",
    "subject": "ar",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "مجزوءة : قضايا معاصرة",
      "ar": "مجزوءة : قضايا معاصرة"
    },
    "summary": {
      "fr": "التنمية، التكنولوجيا، والهجرة.",
      "ar": "التنمية، التكنولوجيا، والهجرة."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "مجزوءة : قضايا معاصرة",
        "body": "التنمية، التكنولوجيا، والهجرة.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « مجزوءة : قضايا معاصرة »؟",
          "options": [
            "مجزوءة : قضايا معاصرة",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : قضايا معاصرة."
        }
      },
      {
        "title": "مجزوءة : قضايا معاصرة",
        "body": "التنمية، التكنولوجيا، والهجرة.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « مجزوءة : قضايا معاصرة »؟",
          "options": [
            "التنمية، التكنولوجيا، والهجرة.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "التنمية، التكنولوجيا، والهجرة."
        }
      },
      {
        "title": "مجزوءة : قضايا معاصرة",
        "body": "التنمية، التكنولوجيا، والهجرة.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « مجزوءة : قضايا معاصرة »؟",
          "options": [
            "مجزوءة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: مجزوءة."
        }
      },
      {
        "title": "مجزوءة : قضايا معاصرة",
        "body": "التنمية، التكنولوجيا، والهجرة.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « مجزوءة : قضايا معاصرة »؟",
          "options": [
            "مجزوءة : قضايا معاصرة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : قضايا معاصرة."
        }
      },
      {
        "title": "مجزوءة : قضايا معاصرة",
        "body": "التنمية، التكنولوجيا، والهجرة.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « مجزوءة : قضايا معاصرة »؟",
          "options": [
            "مجزوءة : قضايا معاصرة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : قضايا معاصرة."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Grammaire"
  },
  {
    "slug": "ar-lesson-3",
    "subject": "ar",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "مجزوءة : مفاهيم",
      "ar": "مجزوءة : مفاهيم"
    },
    "summary": {
      "fr": "الحداثة، التواصل، والإبداع.",
      "ar": "الحداثة، التواصل، والإبداع."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "مجزوءة : مفاهيم",
        "body": "الحداثة، التواصل، والإبداع.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « مجزوءة : مفاهيم »؟",
          "options": [
            "مجزوءة : مفاهيم",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : مفاهيم."
        }
      },
      {
        "title": "مجزوءة : مفاهيم",
        "body": "الحداثة، التواصل، والإبداع.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « مجزوءة : مفاهيم »؟",
          "options": [
            "الحداثة، التواصل، والإبداع.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "الحداثة، التواصل، والإبداع."
        }
      },
      {
        "title": "مجزوءة : مفاهيم",
        "body": "الحداثة، التواصل، والإبداع.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « مجزوءة : مفاهيم »؟",
          "options": [
            "مجزوءة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: مجزوءة."
        }
      },
      {
        "title": "مجزوءة : مفاهيم",
        "body": "الحداثة، التواصل، والإبداع.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « مجزوءة : مفاهيم »؟",
          "options": [
            "مجزوءة : مفاهيم",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : مفاهيم."
        }
      },
      {
        "title": "مجزوءة : مفاهيم",
        "body": "الحداثة، التواصل، والإبداع.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « مجزوءة : مفاهيم »؟",
          "options": [
            "مجزوءة : مفاهيم",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : مفاهيم."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Grammaire"
  },
  {
    "slug": "ar-lesson-4",
    "subject": "ar",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "مجزوءة : قيم إنسانية",
      "ar": "مجزوءة : قيم إنسانية"
    },
    "summary": {
      "fr": "التضامن، التسامح، والجمال.",
      "ar": "التضامن، التسامح، والجمال."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "مجزوءة : قيم إنسانية",
        "body": "التضامن، التسامح، والجمال.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « مجزوءة : قيم إنسانية »؟",
          "options": [
            "مجزوءة : قيم إنسانية",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : قيم إنسانية."
        }
      },
      {
        "title": "مجزوءة : قيم إنسانية",
        "body": "التضامن، التسامح، والجمال.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « مجزوءة : قيم إنسانية »؟",
          "options": [
            "التضامن، التسامح، والجمال.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "التضامن، التسامح، والجمال."
        }
      },
      {
        "title": "مجزوءة : قيم إنسانية",
        "body": "التضامن، التسامح، والجمال.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « مجزوءة : قيم إنسانية »؟",
          "options": [
            "مجزوءة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: مجزوءة."
        }
      },
      {
        "title": "مجزوءة : قيم إنسانية",
        "body": "التضامن، التسامح، والجمال.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « مجزوءة : قيم إنسانية »؟",
          "options": [
            "مجزوءة : قيم إنسانية",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : قيم إنسانية."
        }
      },
      {
        "title": "مجزوءة : قيم إنسانية",
        "body": "التضامن، التسامح، والجمال.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « مجزوءة : قيم إنسانية »؟",
          "options": [
            "مجزوءة : قيم إنسانية",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مجزوءة : قيم إنسانية."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Grammaire"
  },
  {
    "slug": "ar-lesson-5",
    "subject": "ar",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "علوم اللغة : الاشتقاق والاقتراض والنحت",
      "ar": "علوم اللغة : الاشتقاق والاقتراض والنحت"
    },
    "summary": {
      "fr": "طرق توليد الألفاظ وتنمية المعجم العربي.",
      "ar": "طرق توليد الألفاظ وتنمية المعجم العربي."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "علوم اللغة : الاشتقاق والاقتراض والنحت",
        "body": "طرق توليد الألفاظ وتنمية المعجم العربي.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « علوم اللغة : الاشتقاق والاقتراض والنحت »؟",
          "options": [
            "علوم اللغة : الاشتقاق والاقتراض والنحت",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول علوم اللغة : الاشتقاق والاقتراض والنحت."
        }
      },
      {
        "title": "علوم اللغة : الاشتقاق والاقتراض والنحت",
        "body": "طرق توليد الألفاظ وتنمية المعجم العربي.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « علوم اللغة : الاشتقاق والاقتراض والنحت »؟",
          "options": [
            "طرق توليد الألفاظ وتنمية المعجم العربي.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "طرق توليد الألفاظ وتنمية المعجم العربي."
        }
      },
      {
        "title": "علوم اللغة : الاشتقاق والاقتراض والنحت",
        "body": "طرق توليد الألفاظ وتنمية المعجم العربي.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « علوم اللغة : الاشتقاق والاقتراض والنحت »؟",
          "options": [
            "علوم",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: علوم."
        }
      },
      {
        "title": "علوم اللغة : الاشتقاق والاقتراض والنحت",
        "body": "طرق توليد الألفاظ وتنمية المعجم العربي.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « علوم اللغة : الاشتقاق والاقتراض والنحت »؟",
          "options": [
            "علوم اللغة : الاشتقاق والاقتراض والنحت",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول علوم اللغة : الاشتقاق والاقتراض والنحت."
        }
      },
      {
        "title": "علوم اللغة : الاشتقاق والاقتراض والنحت",
        "body": "طرق توليد الألفاظ وتنمية المعجم العربي.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « علوم اللغة : الاشتقاق والاقتراض والنحت »؟",
          "options": [
            "علوم اللغة : الاشتقاق والاقتراض والنحت",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول علوم اللغة : الاشتقاق والاقتراض والنحت."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Grammaire"
  },
  {
    "slug": "ar-lesson-6",
    "subject": "ar",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)",
      "ar": "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)"
    },
    "summary": {
      "fr": "أركان التشبيه، أنواع الاستعارة ووظيفتها.",
      "ar": "أركان التشبيه، أنواع الاستعارة ووظيفتها."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)",
        "body": "أركان التشبيه، أنواع الاستعارة ووظيفتها.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « علوم اللغة : الصور البلاغية (التشبيه والاستعارة) »؟",
          "options": [
            "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول علوم اللغة : الصور البلاغية (التشبيه والاستعارة)."
        }
      },
      {
        "title": "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)",
        "body": "أركان التشبيه، أنواع الاستعارة ووظيفتها.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « علوم اللغة : الصور البلاغية (التشبيه والاستعارة) »؟",
          "options": [
            "أركان التشبيه، أنواع الاستعارة ووظيفتها.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "أركان التشبيه، أنواع الاستعارة ووظيفتها."
        }
      },
      {
        "title": "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)",
        "body": "أركان التشبيه، أنواع الاستعارة ووظيفتها.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « علوم اللغة : الصور البلاغية (التشبيه والاستعارة) »؟",
          "options": [
            "علوم",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: علوم."
        }
      },
      {
        "title": "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)",
        "body": "أركان التشبيه، أنواع الاستعارة ووظيفتها.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « علوم اللغة : الصور البلاغية (التشبيه والاستعارة) »؟",
          "options": [
            "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول علوم اللغة : الصور البلاغية (التشبيه والاستعارة)."
        }
      },
      {
        "title": "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)",
        "body": "أركان التشبيه، أنواع الاستعارة ووظيفتها.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « علوم اللغة : الصور البلاغية (التشبيه والاستعارة) »؟",
          "options": [
            "علوم اللغة : الصور البلاغية (التشبيه والاستعارة)",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول علوم اللغة : الصور البلاغية (التشبيه والاستعارة)."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Grammaire"
  },
  {
    "slug": "ar-lesson-7",
    "subject": "ar",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "علوم اللغة : الأمر والنهي والاستفهام والتمني",
      "ar": "علوم اللغة : الأمر والنهي والاستفهام والتمني"
    },
    "summary": {
      "fr": "الأساليب الإنشائية ومعانيها السياقية.",
      "ar": "الأساليب الإنشائية ومعانيها السياقية."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "علوم اللغة : الأمر والنهي والاستفهام والتمني",
        "body": "الأساليب الإنشائية ومعانيها السياقية.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « علوم اللغة : الأمر والنهي والاستفهام والتمني »؟",
          "options": [
            "علوم اللغة : الأمر والنهي والاستفهام والتمني",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول علوم اللغة : الأمر والنهي والاستفهام والتمني."
        }
      },
      {
        "title": "علوم اللغة : الأمر والنهي والاستفهام والتمني",
        "body": "الأساليب الإنشائية ومعانيها السياقية.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « علوم اللغة : الأمر والنهي والاستفهام والتمني »؟",
          "options": [
            "الأساليب الإنشائية ومعانيها السياقية.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "الأساليب الإنشائية ومعانيها السياقية."
        }
      },
      {
        "title": "علوم اللغة : الأمر والنهي والاستفهام والتمني",
        "body": "الأساليب الإنشائية ومعانيها السياقية.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « علوم اللغة : الأمر والنهي والاستفهام والتمني »؟",
          "options": [
            "علوم",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: علوم."
        }
      },
      {
        "title": "علوم اللغة : الأمر والنهي والاستفهام والتمني",
        "body": "الأساليب الإنشائية ومعانيها السياقية.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « علوم اللغة : الأمر والنهي والاستفهام والتمني »؟",
          "options": [
            "علوم اللغة : الأمر والنهي والاستفهام والتمني",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول علوم اللغة : الأمر والنهي والاستفهام والتمني."
        }
      },
      {
        "title": "علوم اللغة : الأمر والنهي والاستفهام والتمني",
        "body": "الأساليب الإنشائية ومعانيها السياقية.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « علوم اللغة : الأمر والنهي والاستفهام والتمني »؟",
          "options": [
            "علوم اللغة : الأمر والنهي والاستفهام والتمني",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول علوم اللغة : الأمر والنهي والاستفهام والتمني."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Grammaire"
  },
  {
    "slug": "ar-lesson-8",
    "subject": "ar",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "التعبير والإنشاء : تحليل صورة وتوسيع فكرة",
      "ar": "التعبير والإنشاء : تحليل صورة وتوسيع فكرة"
    },
    "summary": {
      "fr": "منهجية قراءة الصورة ومهارة الربط بين الأفكار.",
      "ar": "منهجية قراءة الصورة ومهارة الربط بين الأفكار."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "التعبير والإنشاء : تحليل صورة وتوسيع فكرة",
        "body": "منهجية قراءة الصورة ومهارة الربط بين الأفكار.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « التعبير والإنشاء : تحليل صورة وتوسيع فكرة »؟",
          "options": [
            "التعبير والإنشاء : تحليل صورة وتوسيع فكرة",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول التعبير والإنشاء : تحليل صورة وتوسيع فكرة."
        }
      },
      {
        "title": "التعبير والإنشاء : تحليل صورة وتوسيع فكرة",
        "body": "منهجية قراءة الصورة ومهارة الربط بين الأفكار.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « التعبير والإنشاء : تحليل صورة وتوسيع فكرة »؟",
          "options": [
            "منهجية قراءة الصورة ومهارة الربط بين الأفكار.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "منهجية قراءة الصورة ومهارة الربط بين الأفكار."
        }
      },
      {
        "title": "التعبير والإنشاء : تحليل صورة وتوسيع فكرة",
        "body": "منهجية قراءة الصورة ومهارة الربط بين الأفكار.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « التعبير والإنشاء : تحليل صورة وتوسيع فكرة »؟",
          "options": [
            "التعبير",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: التعبير."
        }
      },
      {
        "title": "التعبير والإنشاء : تحليل صورة وتوسيع فكرة",
        "body": "منهجية قراءة الصورة ومهارة الربط بين الأفكار.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « التعبير والإنشاء : تحليل صورة وتوسيع فكرة »؟",
          "options": [
            "التعبير والإنشاء : تحليل صورة وتوسيع فكرة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول التعبير والإنشاء : تحليل صورة وتوسيع فكرة."
        }
      },
      {
        "title": "التعبير والإنشاء : تحليل صورة وتوسيع فكرة",
        "body": "منهجية قراءة الصورة ومهارة الربط بين الأفكار.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « التعبير والإنشاء : تحليل صورة وتوسيع فكرة »؟",
          "options": [
            "التعبير والإنشاء : تحليل صورة وتوسيع فكرة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول التعبير والإنشاء : تحليل صورة وتوسيع فكرة."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Grammaire"
  },
  {
    "slug": "ar-lesson-9",
    "subject": "ar",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض",
      "ar": "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض"
    },
    "summary": {
      "fr": "مهارات المقارنة، المقابلة، والتفاوض.",
      "ar": "مهارات المقارنة، المقابلة، والتفاوض."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض",
        "body": "مهارات المقارنة، المقابلة، والتفاوض.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « التعبير والإنشاء : المقارنة والاستنتاج والتفاوض »؟",
          "options": [
            "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول التعبير والإنشاء : المقارنة والاستنتاج والتفاوض."
        }
      },
      {
        "title": "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض",
        "body": "مهارات المقارنة، المقابلة، والتفاوض.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « التعبير والإنشاء : المقارنة والاستنتاج والتفاوض »؟",
          "options": [
            "مهارات المقارنة، المقابلة، والتفاوض.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "مهارات المقارنة، المقابلة، والتفاوض."
        }
      },
      {
        "title": "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض",
        "body": "مهارات المقارنة، المقابلة، والتفاوض.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « التعبير والإنشاء : المقارنة والاستنتاج والتفاوض »؟",
          "options": [
            "التعبير",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: التعبير."
        }
      },
      {
        "title": "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض",
        "body": "مهارات المقارنة، المقابلة، والتفاوض.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « التعبير والإنشاء : المقارنة والاستنتاج والتفاوض »؟",
          "options": [
            "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول التعبير والإنشاء : المقارنة والاستنتاج والتفاوض."
        }
      },
      {
        "title": "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض",
        "body": "مهارات المقارنة، المقابلة، والتفاوض.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « التعبير والإنشاء : المقارنة والاستنتاج والتفاوض »؟",
          "options": [
            "التعبير والإنشاء : المقارنة والاستنتاج والتفاوض",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول التعبير والإنشاء : المقارنة والاستنتاج والتفاوض."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Grammaire"
  },
  {
    "slug": "histgeo-lesson-1",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "التحولات الاقتصادية والمالية والاجتماعية والفكرية",
      "ar": "التحولات الاقتصادية والمالية والاجتماعية والفكرية"
    },
    "summary": {
      "fr": "التحولات في العالم الرأسمالي خلال القرن 19م.",
      "ar": "التحولات في العالم الرأسمالي خلال القرن 19م."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "التحولات الاقتصادية والمالية والاجتماعية والفكرية",
        "body": "التحولات في العالم الرأسمالي خلال القرن 19م.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « التحولات الاقتصادية والمالية والاجتماعية والفكرية »؟",
          "options": [
            "التحولات الاقتصادية والمالية والاجتماعية والفكرية",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول التحولات الاقتصادية والمالية والاجتماعية والفكرية."
        }
      },
      {
        "title": "التحولات الاقتصادية والمالية والاجتماعية والفكرية",
        "body": "التحولات في العالم الرأسمالي خلال القرن 19م.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « التحولات الاقتصادية والمالية والاجتماعية والفكرية »؟",
          "options": [
            "التحولات في العالم الرأسمالي خلال القرن 19م.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "التحولات في العالم الرأسمالي خلال القرن 19م."
        }
      },
      {
        "title": "التحولات الاقتصادية والمالية والاجتماعية والفكرية",
        "body": "التحولات في العالم الرأسمالي خلال القرن 19م.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « التحولات الاقتصادية والمالية والاجتماعية والفكرية »؟",
          "options": [
            "التحولات",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: التحولات."
        }
      },
      {
        "title": "التحولات الاقتصادية والمالية والاجتماعية والفكرية",
        "body": "التحولات في العالم الرأسمالي خلال القرن 19م.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « التحولات الاقتصادية والمالية والاجتماعية والفكرية »؟",
          "options": [
            "التحولات الاقتصادية والمالية والاجتماعية والفكرية",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول التحولات الاقتصادية والمالية والاجتماعية والفكرية."
        }
      },
      {
        "title": "التحولات الاقتصادية والمالية والاجتماعية والفكرية",
        "body": "التحولات في العالم الرأسمالي خلال القرن 19م.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « التحولات الاقتصادية والمالية والاجتماعية والفكرية »؟",
          "options": [
            "التحولات الاقتصادية والمالية والاجتماعية والفكرية",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول التحولات الاقتصادية والمالية والاجتماعية والفكرية."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Histoire (التاريخ)"
  },
  {
    "slug": "histgeo-lesson-2",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "التنافس الإمبريالي واندلاع الحرب العالمية الأولى",
      "ar": "التنافس الإمبريالي واندلاع الحرب العالمية الأولى"
    },
    "summary": {
      "fr": "أسباب ومظاهر التنافس الإمبريالي والأزمات المؤدية للحرب.",
      "ar": "أسباب ومظاهر التنافس الإمبريالي والأزمات المؤدية للحرب."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "من التحالف إلى القطبية الثنائية",
        "body": "خرج العالم من الحرب العالمية الثانية بموازين قوى جديدة: **الولايات المتحدة** و**الاتحاد السوفياتي** قوتان عظميان، وأوروبا منهارة اقتصادياً.\n\nتأسست الأمم المتحدة (1945) لصيانة السلم، لكن **الحرب الباردة** قسّمت العالم إلى معسكرين:\n\n- **المعسكر الرأسمالي** بقيادة الولايات المتحدة (مشروع مارشال، حلف شمال الأطلسي 1949).\n- **المعسكر الاشتراكي** بقيادة الاتحاد السوفياتي (الكوميكون، حلف وارسو 1955).\n\n**سميت «باردة»** لأن المواجهة كانت سياسية واقتصادية وإعلامية، دون صدام عسكري مباشر بين القوتين.",
        "checkpoint": {
          "q": "حلف وارسو تأسس سنة :",
          "options": [
            "1945",
            "1949",
            "1955",
            "1961"
          ],
          "answer": 2,
          "explain": "حلف وارسو (1955) هو الرد الاشتراكي على حلف شمال الأطلسي (1949)."
        }
      },
      {
        "title": "أزمات الحرب الباردة",
        "body": "تعددت الأزمات التي كادت تشعل حرباً عالمية:\n\n- **حصار برلين** (1948-1949) ثم **بناء جدار برلين** (1961).\n- **أزمة كوبا** (1962): أخطر مواجهة بسبب الصواريخ، وانتهت بالتراجع المتبادل.\n- **الحرب الكورية** (1950-1953) و**حرب فيتنام**.\n\nفي المقابل ظهر **التعايش السلمي**، ثم **الانفراج** الذي خفف التوتر بين المعسكرين.\n\n> درس أساسي: الردع النووي منع الحرب المباشرة لكنه جعل العالم رهينة التوازن.",
        "checkpoint": {
          "q": "أخطر أزمة في الحرب الباردة كانت :",
          "options": [
            "حصار برلين",
            "أزمة كوبا",
            "حرب فيتنام",
            "حرب كوريا"
          ],
          "answer": 1,
          "explain": "أزمة الصواريخ في كوبا (1962) هي الأقرب إلى حرب نووية."
        }
      },
      {
        "title": "الاستقلالات وتفكك القطب الشرقي",
        "body": "استفادت شعوب المستعمرات من ضعف الاستعمار بعد الحرب، فانتشرت **حركات التحرر** في آسيا وإفريقيا، ومنها **المغرب** الذي نال استقلاله سنة 1956.\n\nظهرت **حركة عدم الانحياز** (باندونغ 1955، بلغراد 1961) كطريق ثالث بين المعسكرين.\n\nبين 1989 و1991 انهار المعسكر الاشتراكي: سقوط جدار برلين، ثم **تفكك الاتحاد السوفياتي**، فانتقل العالم إلى قطبية أحادية تهيمن عليها الولايات المتحدة.",
        "checkpoint": {
          "q": "حركة عدم الانحياز ظهرت أولاً في مؤتمر :",
          "options": [
            "بلغراد 1961",
            "باندونغ 1955",
            "يالطا 1945",
            "بوتسدام 1945"
          ],
          "answer": 1,
          "explain": "مؤتمر باندونغ (1955) كان البداية، ثم بلغراد (1961) المؤسسة."
        }
      }
    ],
    "extra": [
      {
        "q": "مشروع مارشال كان موجهاً إلى :",
        "options": [
          "إعادة بناء أوروبا الغربية",
          "دعم الاتحاد السوفياتي",
          "تسليح إفريقيا",
          "إنشاء الأمم المتحدة"
        ],
        "answer": 0,
        "explain": "المساعدة الاقتصادية الأمريكية لأوروبا الغربية = مشروع مارشال."
      },
      {
        "q": "سقوط جدار برلين كان سنة :",
        "options": [
          "1985",
          "1989",
          "1991",
          "1993"
        ],
        "answer": 1,
        "explain": "نوفمبر 1989، ثم تفكك الاتحاد السوفياتي في 1991."
      }
    ],
    "module": "Histoire (التاريخ)",
    "examTag": "Régional"
  },
  {
    "slug": "histgeo-1bac-monde",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "العالم من 1914 إلى 1945",
      "ar": "العالم من 1914 إلى 1945"
    },
    "summary": {
      "fr": "الحرب العالمية الأولى، أزمة 1929، والأنظمة الديكتاتورية والحرب ع.2.",
      "ar": "الحرب العالمية الأولى، أزمة 1929، والأنظمة الديكتاتورية والحرب ع.2."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "الحرب العالمية الأولى",
        "body": "دارت **الحرب العالمية الأولى** (1914-1918) بين التحالف الثلاثي و**الوفاق الثلاثي** (فرنسا، بريطانيا، روسيا) بعد اغتيال ولي عهد النمسا.\n\nميزاتها: حرب **الخنادق**، استعمال أسلحة جديدة، وتوسعها إلى المستعمرات التي قدّمت الجنود والمواد الأولية.\n\n**عقودها**: معاهدات السلام (فرساي 1919)، إعادة رسم خريطة أوروبا، وهزيمة ألمانيا النمسا-هنغاريا.",
        "checkpoint": {
          "q": "معاهدة فرساي أُبرمت سنة :",
          "options": [
            "1918",
            "1919",
            "1920",
            "1929"
          ],
          "answer": 1,
          "explain": "فرساي (1919) هي أشهر معاهدات ما بعد الحرب الأولى."
        }
      },
      {
        "title": "أزمة 1929 والأنظمة الشمولية",
        "body": "انهيار بورصة نيويورك (**أكتوبر 1929**) أطلق أخطر أزمة اقتصادية في التاريخ: بطالة جماعية، انهيار الأسعار، وانكماش التجارة.\n\nالنتيجة السياسية: صعود **الأنظمة الشمولية** — الفاشية في إيطاليا (موسوليني)، النازية في ألمانيا (هتلر)، التي تعتمد على الأيديولوجيا الواحدة والتعبئة الجماهيرية والزعيم.\n\n> الخرائط المطلوبة: أوروبا 1914، أوروبا 1919، توسع الأنظمة الشمولية 1929-1939.",
        "checkpoint": {
          "q": "الأزمة الاقتصادية 1929 بدأت بـ :",
          "options": [
            "انهيار بورصة نيويورك",
            "اندلاع حرب",
            "معاهدة فرساي",
            "ثورة في روسيا"
          ],
          "answer": 0,
          "explain": "انهيار بورصة وول ستريت في أكتوبر 1929 هو البداية."
        }
      },
      {
        "title": "الحرب العالمية الثانية",
        "body": "بدأت الحرب العالمية الثانية (**1939-1945**) بغزو ألمانيا لبولندا، وانتهت بهزيمة المحور بعد معارك حاسمة: ستالينغراد، العلمين، نورماندي.\n\nعقودها: **تقسيم ألمانيا**، تأسيس **الأمم المتحدة** (1945)، ظهور القطبية الثنائية، وتسارع حركات التحرر في المستعمرات.\n\n> مقارنة مطلوبة في الامتحان: احتلال فرنسا مقابل المقاومة، ودور المستعمرات في المجهود الحربي.",
        "checkpoint": {
          "q": "بدأت الحرب العالمية الثانية بغزو :",
          "options": [
            "فرنسا",
            "بولندا",
            "مصر",
            "الاتحاد السوفياتي"
          ],
          "answer": 1,
          "explain": "غزو بولندا في سبتمبر 1939 أشعل الحرب."
        }
      }
    ],
    "extra": [
      {
        "q": "الأمم المتحدة تأسست سنة :",
        "options": [
          "1919",
          "1929",
          "1945",
          "1955"
        ],
        "answer": 2,
        "explain": "تأسست في 1945 بعد نهاية الحرب."
      },
      {
        "q": "النازية نظام :",
        "options": [
          "ديمقراطي",
          "شمولي",
          "ملكي دستوري",
          "جمهوري ليبرالي"
        ],
        "answer": 1,
        "explain": "النازية نموذج للأنظمة الشمولية."
      }
    ],
    "module": "Histoire (التاريخ)",
    "examTag": "Régional"
  },
  {
    "slug": "histgeo-lesson-4",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
      "ar": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح"
    },
    "summary": {
      "fr": "الضغوط العسكرية والدبلوماسية ومحدودية الإصلاحات في القرن 19.",
      "ar": "الضغوط العسكرية والدبلوماسية ومحدودية الإصلاحات في القرن 19."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
        "body": "الضغوط العسكرية والدبلوماسية ومحدودية الإصلاحات في القرن 19.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح »؟",
          "options": [
            "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول الضغوط الاستعمارية على المغرب ومحاولات الإصلاح."
        }
      },
      {
        "title": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
        "body": "الضغوط العسكرية والدبلوماسية ومحدودية الإصلاحات في القرن 19.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح »؟",
          "options": [
            "الضغوط العسكرية والدبلوماسية ومحدودية الإصلاحات في القرن 19.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "الضغوط العسكرية والدبلوماسية ومحدودية الإصلاحات في القرن 19."
        }
      },
      {
        "title": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
        "body": "الضغوط العسكرية والدبلوماسية ومحدودية الإصلاحات في القرن 19.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح »؟",
          "options": [
            "الضغوط",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: الضغوط."
        }
      },
      {
        "title": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
        "body": "الضغوط العسكرية والدبلوماسية ومحدودية الإصلاحات في القرن 19.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح »؟",
          "options": [
            "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول الضغوط الاستعمارية على المغرب ومحاولات الإصلاح."
        }
      },
      {
        "title": "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
        "body": "الضغوط العسكرية والدبلوماسية ومحدودية الإصلاحات في القرن 19.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « الضغوط الاستعمارية على المغرب ومحاولات الإصلاح »؟",
          "options": [
            "الضغوط الاستعمارية على المغرب ومحاولات الإصلاح",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول الضغوط الاستعمارية على المغرب ومحاولات الإصلاح."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Histoire (التاريخ)"
  },
  {
    "slug": "histgeo-lesson-5",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "نظام الحماية بالمغرب والاستغلال الاستعماري",
      "ar": "نظام الحماية بالمغرب والاستغلال الاستعماري"
    },
    "summary": {
      "fr": "فرض الحماية، المقاومة المسلحة، وآليات الاستغلال الاستعماري.",
      "ar": "فرض الحماية، المقاومة المسلحة، وآليات الاستغلال الاستعماري."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "نظام الحماية بالمغرب والاستغلال الاستعماري",
        "body": "فرض الحماية، المقاومة المسلحة، وآليات الاستغلال الاستعماري.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « نظام الحماية بالمغرب والاستغلال الاستعماري »؟",
          "options": [
            "نظام الحماية بالمغرب والاستغلال الاستعماري",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول نظام الحماية بالمغرب والاستغلال الاستعماري."
        }
      },
      {
        "title": "نظام الحماية بالمغرب والاستغلال الاستعماري",
        "body": "فرض الحماية، المقاومة المسلحة، وآليات الاستغلال الاستعماري.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « نظام الحماية بالمغرب والاستغلال الاستعماري »؟",
          "options": [
            "فرض الحماية، المقاومة المسلحة، وآليات الاستغلال الاستعماري.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "فرض الحماية، المقاومة المسلحة، وآليات الاستغلال الاستعماري."
        }
      },
      {
        "title": "نظام الحماية بالمغرب والاستغلال الاستعماري",
        "body": "فرض الحماية، المقاومة المسلحة، وآليات الاستغلال الاستعماري.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « نظام الحماية بالمغرب والاستغلال الاستعماري »؟",
          "options": [
            "نظام",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: نظام."
        }
      },
      {
        "title": "نظام الحماية بالمغرب والاستغلال الاستعماري",
        "body": "فرض الحماية، المقاومة المسلحة، وآليات الاستغلال الاستعماري.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « نظام الحماية بالمغرب والاستغلال الاستعماري »؟",
          "options": [
            "نظام الحماية بالمغرب والاستغلال الاستعماري",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول نظام الحماية بالمغرب والاستغلال الاستعماري."
        }
      },
      {
        "title": "نظام الحماية بالمغرب والاستغلال الاستعماري",
        "body": "فرض الحماية، المقاومة المسلحة، وآليات الاستغلال الاستعماري.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « نظام الحماية بالمغرب والاستغلال الاستعماري »؟",
          "options": [
            "نظام الحماية بالمغرب والاستغلال الاستعماري",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول نظام الحماية بالمغرب والاستغلال الاستعماري."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Histoire (التاريخ)"
  },
  {
    "slug": "histgeo-lesson-6",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
      "ar": "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية"
    },
    "summary": {
      "fr": "الحركة الوطنية، ثورة الملك والشعب، واستكمال الوحدة الترابية.",
      "ar": "الحركة الوطنية، ثورة الملك والشعب، واستكمال الوحدة الترابية."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
        "body": "الحركة الوطنية، ثورة الملك والشعب، واستكمال الوحدة الترابية.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية »؟",
          "options": [
            "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية."
        }
      },
      {
        "title": "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
        "body": "الحركة الوطنية، ثورة الملك والشعب، واستكمال الوحدة الترابية.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية »؟",
          "options": [
            "الحركة الوطنية، ثورة الملك والشعب، واستكمال الوحدة الترابية.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "الحركة الوطنية، ثورة الملك والشعب، واستكمال الوحدة الترابية."
        }
      },
      {
        "title": "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
        "body": "الحركة الوطنية، ثورة الملك والشعب، واستكمال الوحدة الترابية.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية »؟",
          "options": [
            "نضال",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: نضال."
        }
      },
      {
        "title": "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
        "body": "الحركة الوطنية، ثورة الملك والشعب، واستكمال الوحدة الترابية.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية »؟",
          "options": [
            "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية."
        }
      },
      {
        "title": "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
        "body": "الحركة الوطنية، ثورة الملك والشعب، واستكمال الوحدة الترابية.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية »؟",
          "options": [
            "نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول نضال المغرب من أجل تحقيق الاستقلال واستكمال الوحدة الترابية."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Histoire (التاريخ)"
  },
  {
    "slug": "histgeo-lesson-7",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "مفهوم التنمية والمجال المغربي",
      "ar": "مفهوم التنمية والمجال المغربي"
    },
    "summary": {
      "fr": "مقاربات التنمية والموارد الطبيعية والبشرية بالمغرب.",
      "ar": "مقاربات التنمية والموارد الطبيعية والبشرية بالمغرب."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "مفهوم التنمية والمجال المغربي",
        "body": "مقاربات التنمية والموارد الطبيعية والبشرية بالمغرب.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « مفهوم التنمية والمجال المغربي »؟",
          "options": [
            "مفهوم التنمية والمجال المغربي",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مفهوم التنمية والمجال المغربي."
        }
      },
      {
        "title": "مفهوم التنمية والمجال المغربي",
        "body": "مقاربات التنمية والموارد الطبيعية والبشرية بالمغرب.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « مفهوم التنمية والمجال المغربي »؟",
          "options": [
            "مقاربات التنمية والموارد الطبيعية والبشرية بالمغرب.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "مقاربات التنمية والموارد الطبيعية والبشرية بالمغرب."
        }
      },
      {
        "title": "مفهوم التنمية والمجال المغربي",
        "body": "مقاربات التنمية والموارد الطبيعية والبشرية بالمغرب.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « مفهوم التنمية والمجال المغربي »؟",
          "options": [
            "مفهوم",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: مفهوم."
        }
      },
      {
        "title": "مفهوم التنمية والمجال المغربي",
        "body": "مقاربات التنمية والموارد الطبيعية والبشرية بالمغرب.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « مفهوم التنمية والمجال المغربي »؟",
          "options": [
            "مفهوم التنمية والمجال المغربي",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مفهوم التنمية والمجال المغربي."
        }
      },
      {
        "title": "مفهوم التنمية والمجال المغربي",
        "body": "مقاربات التنمية والموارد الطبيعية والبشرية بالمغرب.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « مفهوم التنمية والمجال المغربي »؟",
          "options": [
            "مفهوم التنمية والمجال المغربي",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول مفهوم التنمية والمجال المغربي."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Histoire (التاريخ)"
  },
  {
    "slug": "histgeo-lesson-8",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
      "ar": "الاختيارات الكبرى لسياسة إعداد التراب الوطني"
    },
    "summary": {
      "fr": "التهيئة الحضرية والريفية وأزمة المدينة والريف.",
      "ar": "التهيئة الحضرية والريفية وأزمة المدينة والريف."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
        "body": "التهيئة الحضرية والريفية وأزمة المدينة والريف.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « الاختيارات الكبرى لسياسة إعداد التراب الوطني »؟",
          "options": [
            "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول الاختيارات الكبرى لسياسة إعداد التراب الوطني."
        }
      },
      {
        "title": "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
        "body": "التهيئة الحضرية والريفية وأزمة المدينة والريف.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « الاختيارات الكبرى لسياسة إعداد التراب الوطني »؟",
          "options": [
            "التهيئة الحضرية والريفية وأزمة المدينة والريف.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "التهيئة الحضرية والريفية وأزمة المدينة والريف."
        }
      },
      {
        "title": "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
        "body": "التهيئة الحضرية والريفية وأزمة المدينة والريف.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « الاختيارات الكبرى لسياسة إعداد التراب الوطني »؟",
          "options": [
            "الاختيارات",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: الاختيارات."
        }
      },
      {
        "title": "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
        "body": "التهيئة الحضرية والريفية وأزمة المدينة والريف.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « الاختيارات الكبرى لسياسة إعداد التراب الوطني »؟",
          "options": [
            "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول الاختيارات الكبرى لسياسة إعداد التراب الوطني."
        }
      },
      {
        "title": "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
        "body": "التهيئة الحضرية والريفية وأزمة المدينة والريف.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « الاختيارات الكبرى لسياسة إعداد التراب الوطني »؟",
          "options": [
            "الاختيارات الكبرى لسياسة إعداد التراب الوطني",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول الاختيارات الكبرى لسياسة إعداد التراب الوطني."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Histoire (التاريخ)"
  },
  {
    "slug": "histgeo-lesson-9",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "العالم العربي : مشكل الماء وظاهرة التصحر",
      "ar": "العالم العربي : مشكل الماء وظاهرة التصحر"
    },
    "summary": {
      "fr": "مظاهر الخصاص المائي والتصحر وجهود مواجهتهما.",
      "ar": "مظاهر الخصاص المائي والتصحر وجهود مواجهتهما."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "العالم العربي : مشكل الماء وظاهرة التصحر",
        "body": "مظاهر الخصاص المائي والتصحر وجهود مواجهتهما.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « العالم العربي : مشكل الماء وظاهرة التصحر »؟",
          "options": [
            "العالم العربي : مشكل الماء وظاهرة التصحر",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول العالم العربي : مشكل الماء وظاهرة التصحر."
        }
      },
      {
        "title": "العالم العربي : مشكل الماء وظاهرة التصحر",
        "body": "مظاهر الخصاص المائي والتصحر وجهود مواجهتهما.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « العالم العربي : مشكل الماء وظاهرة التصحر »؟",
          "options": [
            "مظاهر الخصاص المائي والتصحر وجهود مواجهتهما.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "مظاهر الخصاص المائي والتصحر وجهود مواجهتهما."
        }
      },
      {
        "title": "العالم العربي : مشكل الماء وظاهرة التصحر",
        "body": "مظاهر الخصاص المائي والتصحر وجهود مواجهتهما.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « العالم العربي : مشكل الماء وظاهرة التصحر »؟",
          "options": [
            "العالم",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: العالم."
        }
      },
      {
        "title": "العالم العربي : مشكل الماء وظاهرة التصحر",
        "body": "مظاهر الخصاص المائي والتصحر وجهود مواجهتهما.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « العالم العربي : مشكل الماء وظاهرة التصحر »؟",
          "options": [
            "العالم العربي : مشكل الماء وظاهرة التصحر",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول العالم العربي : مشكل الماء وظاهرة التصحر."
        }
      },
      {
        "title": "العالم العربي : مشكل الماء وظاهرة التصحر",
        "body": "مظاهر الخصاص المائي والتصحر وجهود مواجهتهما.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « العالم العربي : مشكل الماء وظاهرة التصحر »؟",
          "options": [
            "العالم العربي : مشكل الماء وظاهرة التصحر",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول العالم العربي : مشكل الماء وظاهرة التصحر."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Histoire (التاريخ)"
  },
  {
    "slug": "histgeo-lesson-10",
    "subject": "histgeo",
    "levels": [
      "1bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "نماذج من القوى الاقتصادية الكبرى",
      "ar": "نماذج من القوى الاقتصادية الكبرى"
    },
    "summary": {
      "fr": "الولايات المتحدة الأمريكية، الاتحاد الأوروبي، والصين.",
      "ar": "الولايات المتحدة الأمريكية، الاتحاد الأوروبي، والصين."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "نماذج من القوى الاقتصادية الكبرى",
        "body": "الولايات المتحدة الأمريكية، الاتحاد الأوروبي، والصين.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « نماذج من القوى الاقتصادية الكبرى »؟",
          "options": [
            "نماذج من القوى الاقتصادية الكبرى",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول نماذج من القوى الاقتصادية الكبرى."
        }
      },
      {
        "title": "نماذج من القوى الاقتصادية الكبرى",
        "body": "الولايات المتحدة الأمريكية، الاتحاد الأوروبي، والصين.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « نماذج من القوى الاقتصادية الكبرى »؟",
          "options": [
            "الولايات المتحدة الأمريكية، الاتحاد الأوروبي، والصين.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "الولايات المتحدة الأمريكية، الاتحاد الأوروبي، والصين."
        }
      },
      {
        "title": "نماذج من القوى الاقتصادية الكبرى",
        "body": "الولايات المتحدة الأمريكية، الاتحاد الأوروبي، والصين.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « نماذج من القوى الاقتصادية الكبرى »؟",
          "options": [
            "نماذج",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: نماذج."
        }
      },
      {
        "title": "نماذج من القوى الاقتصادية الكبرى",
        "body": "الولايات المتحدة الأمريكية، الاتحاد الأوروبي، والصين.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « نماذج من القوى الاقتصادية الكبرى »؟",
          "options": [
            "نماذج من القوى الاقتصادية الكبرى",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول نماذج من القوى الاقتصادية الكبرى."
        }
      },
      {
        "title": "نماذج من القوى الاقتصادية الكبرى",
        "body": "الولايات المتحدة الأمريكية، الاتحاد الأوروبي، والصين.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « نماذج من القوى الاقتصادية الكبرى »؟",
          "options": [
            "نماذج من القوى الاقتصادية الكبرى",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول نماذج من القوى الاقتصادية الكبرى."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Histoire (التاريخ)"
  },
  {
    "slug": "islamique-2bac-yassine-1",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "سورة يس : الجزء الأول (الآيات 1 – 11)",
      "ar": "سورة يس : الجزء الأول (الآيات 1 – 11)"
    },
    "summary": {
      "fr": "القسم بالقرآن، إثبات الرسالة، وإنذار المعرضين.",
      "ar": "القسم بالقرآن، إثبات الرسالة، وإنذار المعرضين."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الآيات 1 – 11",
        "body": "تفتتح السورة بالحروف المقطعة «يس» للتنبيه إلى إعجاز القرآن. يقسم الله بالقرآن المبين على أن الرسول ﷺ من المرسلين وعلى أنه على صراط مستقيم. تذكر الآيات أن الإنذار ينفع من اتبع الذكر وخشي الرحمن بالغيب، وتخبره بالغفران والأجر الكريم. أما المعرض المستكبر فمحجوب عن الهداية بعدله.",
        "checkpoint": {
          "q": "أقسم الله في مطلع سورة يس بـ:",
          "options": [
            "القرآن المبين",
            "الشمس والضحى",
            "النجم",
            "الفجر"
          ],
          "answer": 0,
          "explain": "قال تعالى: «يس والقرآن الحكيم» وفي قراءة «المبين»."
        }
      }
    ],
    "extra": [
      {
        "q": "الإنذار في الآيات ينفع:",
        "options": [
          "من اتبع الذكر وخشي الرحمن",
          "المستكبرين",
          "المعرضين",
          "المتكبرين"
        ],
        "answer": 0,
        "explain": "الآية: «إنما تنذر من اتبع الذكر وخشي الرحمن بالغيب»."
      },
      {
        "q": "الرسول ﷺ في السورة موصوف بأنه:",
        "options": [
          "من المرسلين على صراط مستقيم",
          "شاعر",
          "كاهن",
          "ساحر"
        ],
        "answer": 0,
        "explain": "الآية: «إنك لمن المرسلين على صراط مستقيم»."
      },
      {
        "q": "سورة يس تبدأ بـ:",
        "options": [
          "الحروف المقطعة",
          "التسبيح",
          "الاستعاذة",
          "التشهد"
        ],
        "answer": 0,
        "explain": "تبدأ بـ«يس» وهي من الحروف المقطعة."
      },
      {
        "q": "المعرض عن الذكر في الآيات:",
        "options": [
          "محجوب عن الهداية",
          "مؤمن",
          "مرسل",
          "شهيد"
        ],
        "answer": 0,
        "explain": "الآية: «إنا جعلنا في أعناقهم أغلالاً» إلى قوله «فهم لا يبصرون»."
      }
    ],
    "module": "مدخل التزكية (القرآن الكريم)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-yassine-2",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "سورة يس : الجزء الثاني (الآيات 12 – 28)",
      "ar": "سورة يس : الجزء الثاني (الآيات 12 – 28)"
    },
    "summary": {
      "fr": "قصة أصحاب القرية والرجل المؤمن.",
      "ar": "قصة أصحاب القرية والرجل المؤمن."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الآيات 12 – 28",
        "body": "تضرب الآيات مثلاً لأهل القرية الذين كذبوا المرسلين، فبعث الله إليهم رسولين ثم ثالثاً فعززوهما. كذبهم القوم وهددوهم بالرجم، فجاء رجل من أقصى المدينة يسعى يدعوهم إلى اتباع المرسلين. دعا إلى عبادة الله وحده وإلى الإيمان بالبعث، ثم قُتل في سبيل دعوته فدخل الجنة.",
        "checkpoint": {
          "q": "الرجل المؤمن في القصة جاء من:",
          "options": [
            "أقصى المدينة",
            "مكة",
            "الشام",
            "اليمن"
          ],
          "answer": 0,
          "explain": "قال تعالى: «وجاء من أقصى المدينة رجل يسعى»."
        }
      }
    ],
    "extra": [
      {
        "q": "المرسلون في القصة:",
        "options": [
          "كذبهم أهل القرية",
          "آمن بهم القوم",
          "لم يدعوا أحداً",
          "كانوا ملوكاً"
        ],
        "answer": 0,
        "explain": "أهل القرية كذبوا الرسل وهددوهم."
      },
      {
        "q": "دعا الرجل المؤمن قومه إلى:",
        "options": [
          "عبادة الله وحده",
          "عبادة الأصنام",
          "الطواف بالبيت",
          "جمع المال"
        ],
        "answer": 0,
        "explain": "دعاهم إلى عبادة الله وحده والإيمان بالبعث."
      },
      {
        "q": "من قيم قصة أصحاب القرية:",
        "options": [
          "الصبر والثبات على الحق",
          "التفاخر",
          "الإسراف",
          "الانغلاق"
        ],
        "answer": 0,
        "explain": "القصة نموذج في الصبر والثبات في الدعوة."
      },
      {
        "q": "العدد المذكور من المرسلين في القصة:",
        "options": [
          "ثلاثة",
          "اثنان",
          "أربعة",
          "خمسة"
        ],
        "answer": 0,
        "explain": "بعث الله رسولين ثم ثالثاً فعززوهما."
      }
    ],
    "module": "مدخل التزكية (القرآن الكريم)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-yassine-3",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "سورة يس : الجزء الثالث (الآيات 29 – 43)",
      "ar": "سورة يس : الجزء الثالث (الآيات 29 – 43)"
    },
    "summary": {
      "fr": "هلاك المكذبين والآيات الكونية الدالة على القدرة.",
      "ar": "هلاك المكذبين والآيات الكونية الدالة على القدرة."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الآيات 29 – 43",
        "body": "تذكر الآيات أن المكذبين أخذتهم الصيحة بغتة، وأن الندامة لا تنفع بعد الفوات. ثم تنتقل إلى آيات الله في الكون: الأرض الميتة يحييها بالماء، والليل والنهار، والشمس تجري بمستقرها، والقمر بقدراته، والفلك المشحون. كل ذلك دليل على قدرة الله على البعث والحساب.",
        "checkpoint": {
          "q": "أخذ المكذبين في الآيات:",
          "options": [
            "الصيحة بغتة",
            "السيول",
            "الزلازل",
            "الرياح"
          ],
          "answer": 0,
          "explain": "قال تعالى: «إن كانت إلا صيحة واحدة فإذا هم خامدون»."
        }
      }
    ],
    "extra": [
      {
        "q": "من الآيات الكونية في هذا الجزء:",
        "options": [
          "جريان الشمس والقمر",
          "بناء السدود",
          "صناعة السفن",
          "تجارة القوافل"
        ],
        "answer": 0,
        "explain": "الجزء يذكر الشمس والقمر والليل والنهار."
      },
      {
        "q": "إحياء الأرض الميتة بالماء دليل على:",
        "options": [
          "قدرة الله على البعث",
          "قوة الإنسان",
          "دور الرياح",
          "علم الفلاح"
        ],
        "answer": 0,
        "explain": "إحياء الأرض يذكر بقدرة الله على إحياء الموتى."
      },
      {
        "q": "غاية ذكر الآيات الكونية:",
        "options": [
          "تقرير التوحيد والقدرة",
          "التسلية",
          "التخويف فقط",
          "الوصف الجغرافي"
        ],
        "answer": 0,
        "explain": "الغاية تقرير التوحيد وقدرة الله."
      },
      {
        "q": "«الفلك المشحون» في الآيات يعني:",
        "options": [
          "السفينة الموقرة",
          "النجم",
          "الجبل",
          "البحر"
        ],
        "answer": 0,
        "explain": "الفلك المشحون هو السفينة المملوءة."
      }
    ],
    "module": "مدخل التزكية (القرآن الكريم)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-yassine-4",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "سورة يس : الجزء الرابع (الآيات 44 – 53)",
      "ar": "سورة يس : الجزء الرابع (الآيات 44 – 53)"
    },
    "summary": {
      "fr": "التذكير بالنعم والبعث والنفخ في الصور.",
      "ar": "التذكير بالنعم والبعث والنفخ في الصور."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الآيات 44 – 53",
        "body": "تذكر الآيات رحمة الله في إبقاء الناس وتمكينهم من العيش، وتذكّر بأن على الإنسان أن يشكر الله لا أن يشرك به. تعرض مشهد القيامة: النفخ في الصور، وخروج الناس من الأجداث إلى ربهم سراعاً، وتحسر المكذبين على ما فاتهم. الهدف تثبيت الإيمان بالبعث والمسؤولية أمام الله.",
        "checkpoint": {
          "q": "الآية «ونفخ في الصور» ترتبط بـ:",
          "options": [
            "البعث والقيامة",
            "السفر",
            "التجارة",
            "الزراعة"
          ],
          "answer": 0,
          "explain": "النفخ في الصور بداية البعث."
        }
      }
    ],
    "extra": [
      {
        "q": "الغاية من مشهد البعث في الجزء:",
        "options": [
          "الإيمان بالمسؤولية أمام الله",
          "التخويف من الطبيعة",
          "مدح القبائل",
          "بيان الجغرافيا"
        ],
        "answer": 0,
        "explain": "المشهد يثبت البعث والمسؤولية."
      },
      {
        "q": "المكذبون في الآيات يتحسرون على:",
        "options": [
          "ما فاتهم من الإيمان",
          "قلة المال",
          "طول السفر",
          "كثرة الأولاد"
        ],
        "answer": 0,
        "explain": "تحسرهم على تفريطهم في الإيمان."
      },
      {
        "q": "من نعم الله المذكورة في الجزء:",
        "options": [
          "الإبقاء والتمكين في الأرض",
          "الذهب",
          "الخيول",
          "القلاع"
        ],
        "answer": 0,
        "explain": "الآيات تذكر رحمة الله بإبقاء الناس."
      },
      {
        "q": "خروج الناس من الأجداث يعني:",
        "options": [
          "خروجهم من القبور",
          "هجرتهم",
          "سفرهم",
          "عملهم"
        ],
        "answer": 0,
        "explain": "الأجداث هي القبور."
      }
    ],
    "module": "مدخل التزكية (القرآن الكريم)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-yassine-5",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "سورة يس : الجزء الخامس (الآيات 54 – 67)",
      "ar": "سورة يس : الجزء الخامس (الآيات 54 – 67)"
    },
    "summary": {
      "fr": "الحساب بالعدل، أهل الجنة، وإقامة الحجة على العباد.",
      "ar": "الحساب بالعدل، أهل الجنة، وإقامة الحجة على العباد."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الآيات 54 – 67",
        "body": "تؤكد الآيات أن الجزاء بالعدل فلا تُظلم نفس شيئاً، وأن أهل الجنة في شغل فاكهون مع أزواجهم في ظلال على الأرائك متكئون. ثم تخاطب بني آدم بالنهي عن اتباع الشيطان وعبادة الأصنام، وتذكر نعم الله في السمع والبصر والعقل، وتحذر من الغفلة عن الآيات.",
        "checkpoint": {
          "q": "الجزاء في الآيات:",
          "options": [
            "بالعدل فلا تُظلم نفس شيئاً",
            "بالقرابة",
            "بالمال",
            "بالقوة"
          ],
          "answer": 0,
          "explain": "قال تعالى: «فلا تُظلم نفس شيئاً»."
        }
      }
    ],
    "extra": [
      {
        "q": "أهل الجنة في الآيات:",
        "options": [
          "فاكهون في ظلال",
          "مشغولون بالتجارة",
          "في خوف",
          "في عذاب"
        ],
        "answer": 0,
        "explain": "الآية: «إن أصحاب الجنة اليوم في شغل فاكهون»."
      },
      {
        "q": "الآيات تنهى عن:",
        "options": [
          "اتباع الشيطان",
          "التفكر",
          "العمل",
          "الصدقة"
        ],
        "answer": 0,
        "explain": "النهي عن اتباع الشيطان وعن عبادة غير الله."
      },
      {
        "q": "من نعم الله المذكورة في الجزء:",
        "options": [
          "السمع والبصر والعقل",
          "الذهب والفضة",
          "المدن",
          "الجيوش"
        ],
        "answer": 0,
        "explain": "الآيات تذكر السمع والبصر والأفئدة."
      },
      {
        "q": "المقصود بالغفلة في الآيات:",
        "options": [
          "الإعراض عن الآيات",
          "نسيان المال",
          "طول النوم",
          "السفر"
        ],
        "answer": 0,
        "explain": "الغفلة هي الإعراض عن آيات الله."
      }
    ],
    "module": "مدخل التزكية (القرآن الكريم)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-yassine-6",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "سورة يس : الجزء السادس (الآيات 68 – 82)",
      "ar": "سورة يس : الجزء السادس (الآيات 68 – 82)"
    },
    "summary": {
      "fr": "قدرة الله على الخلق والبعث، والدعوة إلى الصبر والتسبيح.",
      "ar": "قدرة الله على الخلق والبعث، والدعوة إلى الصبر والتسبيح."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الآيات 68 – 82",
        "body": "تذكر الآيات أن من يبلغ من الكبر عتياً ينسى العلم، وأن الشعر لم يُعلَّم للرسول ﷺ. ثم تعرض دلائل القدرة: خلقة السموات والأرض، والأنعام، والفلك، وأصناف المخلوقات. وتختم بأمر الرسول ﷺ بالصبر والتسبيح، وتقرر أن الله على كل شيء قدير.",
        "checkpoint": {
          "q": "تختم السورة بتقرير أن الله:",
          "options": [
            "على كل شيء قدير",
            "يتعب",
            "لا يسمع",
            "لا يعلم"
          ],
          "answer": 0,
          "explain": "الخاتمة: «فسبحان الذي بيده ملكوت كل شيء»."
        }
      }
    ],
    "extra": [
      {
        "q": "من دلائل القدرة في هذا الجزء:",
        "options": [
          "خلق السموات والأرض والأنعام",
          "بناء المساجد",
          "جمع المال",
          "زرع الحبوب"
        ],
        "answer": 0,
        "explain": "الجزء يذكر خلق السموات والأرض والأنعام."
      },
      {
        "q": "الرسول ﷺ في الآيات:",
        "options": [
          "بشير ونذير",
          "شاعر",
          "ملك",
          "تاجر"
        ],
        "answer": 0,
        "explain": "الآية: «إن أنت إلا نذير مبين»."
      },
      {
        "q": "أمر الله لنبيه ﷺ في الخاتمة:",
        "options": [
          "الصبر والتسبيح",
          "الجمع للمال",
          "الهجرة إلى الحبشة",
          "القتال"
        ],
        "answer": 0,
        "explain": "الآية: «فاصبر إن وعد الله حق وسبح بربك»."
      },
      {
        "q": "«الشعر» في الآيات ورد في سياق:",
        "options": [
          "نفي تعلميته لنبيه",
          "مدح الشعراء",
          "تعليم الإنشاء",
          "وصف الطبيعة"
        ],
        "answer": 0,
        "explain": "الآية تنفي أن يكون الرسول شاعراً."
      }
    ],
    "module": "مدخل التزكية (القرآن الكريم)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-aqida-tawhid",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "التوحيد والحرية",
      "ar": "التوحيد والحرية"
    },
    "summary": {
      "fr": "التوحيد أساس الحرية، وعلاقته بالعبودية لله وحده.",
      "ar": "التوحيد أساس الحرية، وعلاقته بالعبودية لله وحده."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "التوحيد وحرية الإنسان",
        "body": "التوحيد إقرار بوحدانية الله في الذات والأسماء والصفات والعبادة. يحرر الإنسان من عبادة المال والجاه والسلطة، فيجعل الخضوع لله وحده وهذه هي الحرية الحقيقية. العبودية لله ترفع الإنسان عن عبودية المخلوقين، وتؤسس للمسؤولية والكرامة.",
        "checkpoint": {
          "q": "التوحيد في الإسلام يعني:",
          "options": [
            "إفراد الله بالذات والصفات والعبادة",
            "الاعتقاد بتعدد الآلهة",
            "الاكتفاء بالإيمان القلب",
            "إنكار الأسماء"
          ],
          "answer": 0,
          "explain": "التوحيد إفراد الله ذاته وصفاته وعبادته."
        }
      }
    ],
    "extra": [
      {
        "q": "التوحيد يحرر الإنسان من:",
        "options": [
          "عبادة غير الله",
          "العمل",
          "التفكر",
          "العلم"
        ],
        "answer": 0,
        "explain": "التوحيد يحرر من عبودية المخلوقين."
      },
      {
        "q": "الحرية في التصور التوحيدي:",
        "options": [
          "مسؤولة ومقيدة بالشرع",
          "مطلقة",
          "خاصة بالأغنياء",
          "ممنوعة"
        ],
        "answer": 0,
        "explain": "الحرية مسؤولة ومقيدة بعدم الإضرار وبالشرع."
      },
      {
        "q": "العبودية لله ترفع الإنسان عن:",
        "options": [
          "عبودية المخلوقين",
          "العلم",
          "الأخلاق",
          "الصلاة"
        ],
        "answer": 0,
        "explain": "العبودية لله ترفع عن عبودية المخلوقين."
      },
      {
        "q": "من أثر التوحيد في حياة المؤمن:",
        "options": [
          "الكرامة والمسؤولية",
          "الخوف من غير الله",
          "الغيرة والكراهية",
          "التقليد الأعمى"
        ],
        "answer": 0,
        "explain": "التوحيد يؤسس للكرامة والمسؤولية."
      }
    ],
    "module": "مدخل التزكية (العقيدة)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-aqida-ilhad",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الإلحاد بين الوهم والحقيقة",
      "ar": "الإلحاد بين الوهم والحقيقة"
    },
    "summary": {
      "fr": "مفهوم الإلحاد وأسبابه، والرد عليه بالحجة والرفق.",
      "ar": "مفهوم الإلحاد وأسبابه، والرد عليه بالحجة والرفق."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الإلحاد: المفهوم والأسباب",
        "body": "الإلحاد موقف يرفض الإيمان بالله أو بصدق الرسالات. من أسباب ظهوره: الفهم الخاطئ للدين، والانحراف الأخلاقي والاجتماعي، والاستعمار الثقافي، وسوء استعمال العلم، والأزمات النفسية. الإلحاد وهم لأنه يقوم على الظن والهوى لا على البرهان، ويترك الإنسان بلا مرجعية أخلاقية ثابتة.",
        "checkpoint": {
          "q": "الإلحاد يعني:",
          "options": [
            "رفض الإيمان بالله",
            "تكثير الوسائل",
            "إقامة الحجة",
            "التوحيد"
          ],
          "answer": 0,
          "explain": "الإلحاد رفض للإيمان بالله أو بالرسالات."
        }
      }
    ],
    "extra": [
      {
        "q": "من أسباب الإلحاد:",
        "options": [
          "سوء فهم الدين",
          "الصلاة",
          "الصدق",
          "التواضع"
        ],
        "answer": 0,
        "explain": "الفهم الخاطئ للدين من أسباب الإلحاد."
      },
      {
        "q": "الإلحاد وهم لأنه يقوم على:",
        "options": [
          "الظن والهوى",
          "البرهان",
          "الوحي",
          "التجربة"
        ],
        "answer": 0,
        "explain": "الإلحاد يقوم على الظن والهوى لا على الحجة."
      },
      {
        "q": "المناقشة الصحيحة للملحد تكون:",
        "options": [
          "بالحجة والرفق",
          "بالإكراه",
          "بالإهمال",
          "بالتهديد"
        ],
        "answer": 0,
        "explain": "الدعوة تكون بالحكمة والرفق."
      },
      {
        "q": "من آثار الإلحاد على المجتمع:",
        "options": [
          "ضعف المرجعية الأخلاقية",
          "قوة القيم",
          "تكامل الأسرة",
          "انتشار العدل"
        ],
        "answer": 0,
        "explain": "الإلحاد يضعف المرجعية الأخلاقية."
      }
    ],
    "module": "مدخل التزكية (العقيدة)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-aqida-nazar",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "النظر والتفكر سبيل العلم والإيمان",
      "ar": "النظر والتفكر سبيل العلم والإيمان"
    },
    "summary": {
      "fr": "دعوة القرآن إلى النظر في الكون، وتكامل العقل والدين.",
      "ar": "دعوة القرآن إلى النظر في الكون، وتكامل العقل والدين."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "النظر والتفكر",
        "body": "يدعو القرآن إلى النظر والتفكر في الكون والنفس والتاريخ، وإلى استعمال العقل في الفهم والبحث. النظر سبيل إلى الإيمان والعلم معاً، فلا تعارض بين العقل الصريح والنقل الصحيح. من صوره: مراقبة تطور الجنين، تأمل السماء والأرض، حديث النفس في خلقها.",
        "checkpoint": {
          "q": "النظر والتفكر في الإسلام:",
          "options": [
            "سبيل إلى العلم والإيمان",
            "مخالف للدين",
            "خاص بالعلماء",
            "ممنوع"
          ],
          "answer": 0,
          "explain": "النظر والتأمل طريق إلى الإيمان والعلم."
        }
      }
    ],
    "extra": [
      {
        "q": "مجال النظر والتفكر في القرآن يشمل:",
        "options": [
          "الكون والنفس والتاريخ",
          "الطقس فقط",
          "الأحلام",
          "الأساطير"
        ],
        "answer": 0,
        "explain": "القرآن يدعو إلى النظر في الكون والنفس والتاريخ."
      },
      {
        "q": "العلاقة بين العقل السليم والنقل الصحيح:",
        "options": [
          "تعاون لا تعارض",
          "تعارض دائم",
          "انفصال تام",
          "تقديم العاطفة"
        ],
        "answer": 0,
        "explain": "العقل الصريح لا يخالف النقل الصحيح."
      },
      {
        "q": "من صور التفكر:",
        "options": [
          "تأمل خلق السموات والأرض",
          "التوسع في المال",
          "التفاخر",
          "التشاؤم"
        ],
        "answer": 0,
        "explain": "الآيات تدعو إلى النظر في خلق السموات والأرض."
      },
      {
        "q": "التفكر في خلق الإنسان يقود إلى:",
        "options": [
          "الإيمان بالخالق",
          "الشك",
          "الكسل",
          "الاستهانة"
        ],
        "answer": 0,
        "explain": "التأمل في الخلق يقود إلى الإيمان بالخالق."
      }
    ],
    "module": "مدخل التزكية (العقيدة)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-aqida-quran",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "القرآن الكريم منهج حياة",
      "ar": "القرآن الكريم منهج حياة"
    },
    "summary": {
      "fr": "شمول توجيه القرآن للفرد والأسرة والمجتمع.",
      "ar": "شمول توجيه القرآن للفرد والأسرة والمجتمع."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "القرآن منهج حياة",
        "body": "القرآن كتاب هداية يوجه الاعتقاد والعبادة والأخلاق والمعاملات وبناء المجتمع. يبين العقيدة الصحيحة والأخلاق الفاضلة وأحكام الأسرة والاقتصاد والسياسة. لذلك كان منهاجاً للأمة في كل زمان، يُتلى ويُتدبر ويُعمل به في سلوك الأفراد والمؤسسات.",
        "checkpoint": {
          "q": "«القرآن منهج حياة» يعني أنه:",
          "options": [
            "يوجه الحياة كلها",
            "كتاب للقراءة فقط",
            "خاص بالعبادة",
            "خاص بالعلم"
          ],
          "answer": 0,
          "explain": "القرآن يوجه الاعتقاد والعبادة والأخلاق والمعاملات."
        }
      }
    ],
    "extra": [
      {
        "q": "مجال توجيه القرآن يشمل:",
        "options": [
          "الاعتقاد والعبادة والمعاملات",
          "العبادة فقط",
          "العلم فقط",
          "الأسرة فقط"
        ],
        "answer": 0,
        "explain": "التوجيه يشمل الحياة كلها."
      },
      {
        "q": "القرآن يوجه الأسرة والاقتصاد والسياسة بـ:",
        "options": [
          "الأحكام والقيم",
          "العرف فقط",
          "رأي الناس",
          "القوة"
        ],
        "answer": 0,
        "explain": "يبين الأحكام والقيم في هذه المجالات."
      },
      {
        "q": "الغاية من تلاوة القرآن:",
        "options": [
          "التدبر والعمل",
          "القراءة السريعة",
          "تعلم التجويد فقط",
          "الاستعراض"
        ],
        "answer": 0,
        "explain": "التلاوة تُطلب للتدبر والعمل."
      },
      {
        "q": "من خصائص القرآن:",
        "options": [
          "صلاحيته لكل زمان ومكان",
          "خاص بقوم",
          "غير معجز",
          "محدود في اللغة"
        ],
        "answer": 0,
        "explain": "صلاحيته لكل زمان ومكان من خصائصه."
      }
    ],
    "module": "مدخل التزكية (العقيدة)",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-iqtida-ikmal",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "إكمال الدين ووفاة الرسول ﷺ",
      "ar": "إكمال الدين ووفاة الرسول ﷺ"
    },
    "summary": {
      "fr": "نزول آية إكمال الدين، ووفاة النبي ﷺ وثبات الصحابة.",
      "ar": "نزول آية إكمال الدين، ووفاة النبي ﷺ وثبات الصحابة."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "إكمال الدين ووفاة النبي ﷺ",
        "body": "نزل قوله تعالى: «اليوم أكملت لكم دينكم وأتممت عليكم نعمتي» في حجة الوداع، فاكتمل الدين بالعقيدة والشريعة والأخلاق. ثم توفي الرسول ﷺ بعد إبلاغ الرسالة وأداء الأمانة. اهتز الصحابة لوفاته، فثبت أبو بكر بقوله: «من كان يعبد محمداً فإن محمداً قد مات، ومن كان يعبد الله فإن الله حي لا يموت».",
        "checkpoint": {
          "q": "نزلت آية إكمال الدين في:",
          "options": [
            "حجة الوداع",
            "الهجرة",
            "غزوة بدر",
            "صلح الحديبية"
          ],
          "answer": 0,
          "explain": "نزلت في حجة الوداع."
        }
      }
    ],
    "extra": [
      {
        "q": "ثبت الصحابة عند وفاة النبي ﷺ بـ:",
        "options": [
          "كلام أبي بكر",
          "الهجرة",
          "القتال",
          "السفر"
        ],
        "answer": 0,
        "explain": "أبو بكر ذكّرهم بأن العبادة لله الحي."
      },
      {
        "q": "من معاني إكمال الدين:",
        "options": [
          "اكتمال العقيدة والشريعة والأخلاق",
          "انتهاء العبادة",
          "إلغاء الرسالة",
          "نهاية القرآن"
        ],
        "answer": 0,
        "explain": "اكتمل الدين في عقيدته وتشريعه وأخلاقه."
      },
      {
        "q": "حجة الوداع كانت قبل وفاة النبي ﷺ بـ:",
        "options": [
          "أشهر",
          "سنوات عديدة",
          "يوم",
          "عشر سنوات"
        ],
        "answer": 0,
        "explain": "حجة الوداع سنة 10 هـ وتوفي النبي ﷺ سنة 11 هـ."
      },
      {
        "q": "من دروس الحدث:",
        "options": [
          "الثبات والصبر",
          "الفرقة والتنازع",
          "التشاؤم",
          "اليأس"
        ],
        "answer": 0,
        "explain": "الحدث يعلم الثبات والصبر عند المصائب."
      }
    ],
    "module": "مدخل الاقتداء",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-iqtida-kamal",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الرسول ﷺ نموذج الكمال البشري",
      "ar": "الرسول ﷺ نموذج الكمال البشري"
    },
    "summary": {
      "fr": "مظاهر الكمال في أخلاق النبي ﷺ وعبادته وقيادته.",
      "ar": "مظاهر الكمال في أخلاق النبي ﷺ وعبادته وقيادته."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الكمال البشري",
        "body": "اتصف الرسول ﷺ بأكمل الصفات: الصدق والأمانة والرحمة والتواضع والعفة والشجاعة. أحسن معاملة أهله وأصحابه وأعدائه، وعدل في الحكم، ووفى بالعهود. في عبادته كان أكثر الناس خشوعاً وقياماً، وفي قيادته كان يشرك أصحابه في الرأي ويحمل همومهم.",
        "checkpoint": {
          "q": "من صفات النبي ﷺ:",
          "options": [
            "الصدق والأمانة والرحمة",
            "الكذب",
            "التكبر",
            "الظلم"
          ],
          "answer": 0,
          "explain": "اشتهر ﷺ بالصدق والأمانة والرحمة."
        }
      }
    ],
    "extra": [
      {
        "q": "حسن معاملة النبي ﷺ شمل:",
        "options": [
          "أهله وأصحابه وأعداءه",
          "أصحابه فقط",
          "أهله فقط",
          "المسلمين فقط"
        ],
        "answer": 0,
        "explain": "أحسن المعاملة مع الجميع."
      },
      {
        "q": "من تواضع النبي ﷺ:",
        "options": [
          "مشاركة أصحابه في العمل",
          "الترفع عن الناس",
          "إخفاء الرسالة",
          "ترك العبادة"
        ],
        "answer": 0,
        "explain": "كان يشارك أصحابه ويجلس معهم."
      },
      {
        "q": "في قيادته كان ﷺ:",
        "options": [
          "يشاور أصحابه",
          "يستبد بالرأي",
          "يتجنب القرار",
          "يعتمد العداء"
        ],
        "answer": 0,
        "explain": "كان يشاور أصحابه في الأمور."
      },
      {
        "q": "الاقتداء بالنبي ﷺ يكون في:",
        "options": [
          "العبادة والأخلاق والمعاملات",
          "الملابس فقط",
          "الكلام فقط",
          "السفر"
        ],
        "answer": 0,
        "explain": "الاقتداء شامل للعبادة والأخلاق والمعاملات."
      }
    ],
    "module": "مدخل الاقتداء",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-iqtida-ali",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "نماذج للتأسي : علي بن أبي طالب",
      "ar": "نماذج للتأسي : علي بن أبي طالب"
    },
    "summary": {
      "fr": "زينة القوة والعلم : علي بين الشجاعة والعلم والعدل.",
      "ar": "زينة القوة والعلم : علي بين الشجاعة والعلم والعدل."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "علي بن أبي طالب رضي الله عنه",
        "body": "علي بن أبي طالب ابن عم الرسول ﷺ وزوج ابنته فاطمة، أول من أسلم من الصبيان. اشتهر بالشجاعة في المعارك، وبالعلم والقضاء، وبالزهد والعدل في خلافته. جمع بين قوة النفس وقوة العلم، فكان نموذجاً للتأسي في الإخلاص والصدق والعدل.",
        "checkpoint": {
          "q": "علي بن أبي طالب أول من أسلم من:",
          "options": [
            "الصبيان",
            "النساء",
            "الأنصار",
            "الملوك"
          ],
          "answer": 0,
          "explain": "أسلم علي وهو صبي، فهو أول الصبيان إسلاماً."
        }
      }
    ],
    "extra": [
      {
        "q": "اشتهر علي بن أبي طالب بـ:",
        "options": [
          "الشجاعة والعلم والعدل",
          "المال",
          "التجارة",
          "البناء"
        ],
        "answer": 0,
        "explain": "جمع بين الشجاعة والعلم والعدل."
      },
      {
        "q": "علاقة علي بالرسول ﷺ:",
        "options": [
          "ابن عمه وزوج ابنته",
          "جار",
          "صديق",
          "خادم"
        ],
        "answer": 0,
        "explain": "هو ابن عمه وزوج فاطمة رضي الله عنها."
      },
      {
        "q": "من مجالات علمه:",
        "options": [
          "القضاء والفتوى",
          "الطب",
          "الفلك",
          "الطباعة"
        ],
        "answer": 0,
        "explain": "اشتهر بالقضاء والفتوى."
      },
      {
        "q": "من قيم التأسي به:",
        "options": [
          "العدل والزهد والإخلاص",
          "الغنى",
          "الشهرة",
          "التقليد"
        ],
        "answer": 0,
        "explain": "عدله وتواضعه وإخلاصه قيم للتأسي."
      }
    ],
    "module": "مدخل الاقتداء",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-iqtida-wajib",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "واجبنا نحو الرسول ﷺ",
      "ar": "واجبنا نحو الرسول ﷺ"
    },
    "summary": {
      "fr": "محبته ﷺ، طاعته، نشر سنته، والدفاع عنها.",
      "ar": "محبته ﷺ، طاعته، نشر سنته، والدفاع عنها."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الواجب نحو الرسول ﷺ",
        "body": "واجب المسلم نحو الرسول ﷺ يشمل محبته وتقديمه على النفس والمال، وطاعته في أمره ونهيه، واتباع سنته في العبادة والعمل. يشمل أيضاً تعلم سيرته وتعليمها، والدفاع عن سنته بالحجة والأخلاق، وعدم الغلو فيه أو التقصير في حقه.",
        "checkpoint": {
          "q": "معنى محبة الرسول ﷺ:",
          "options": [
            "تقديمه على النفس والمال",
            "المودة فقط",
            "زيارة قبره فقط",
            "القراءة عنه"
          ],
          "answer": 0,
          "explain": "المحبة تقتضي التقديم والاتباع."
        }
      }
    ],
    "extra": [
      {
        "q": "من الواجب نحو الرسول ﷺ:",
        "options": [
          "اتباع سنته",
          "الغلو فيه",
          "التقصير في حقه",
          "الإعراض عنه"
        ],
        "answer": 0,
        "explain": "الاتباع واجب مع عدم الغلو."
      },
      {
        "q": "الدفاع عن السنة يكون:",
        "options": [
          "بالحجة والأخلاق",
          "بالعنف",
          "بالإهمال",
          "بالجهل"
        ],
        "answer": 0,
        "explain": "الدفاع يكون بالحجة وحسن الخلق."
      },
      {
        "q": "تعلم سيرة النبي ﷺ:",
        "options": [
          "واجب لعموم المسلمين",
          "مكروه",
          "مباح فقط",
          "خاص بالعلماء"
        ],
        "answer": 0,
        "explain": "تعلم السيرة من الواجبات العملية."
      },
      {
        "q": "الطاعة للرسول ﷺ في الأمر والنهي:",
        "options": [
          "تجلب رضا الله",
          "غير ضرورية",
          "محدودة بالسفر",
          "مؤقتة"
        ],
        "answer": 0,
        "explain": "الآية: «من يطع الرسول فقد أطاع الله»."
      }
    ],
    "module": "مدخل الاقتداء",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-istijaba-khasais",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الخصائص العامة للشريعة الإسلامية",
      "ar": "الخصائص العامة للشريعة الإسلامية"
    },
    "summary": {
      "fr": "الربانية والشمول والوسطية والسهولة والمرونة.",
      "ar": "الربانية والشمول والوسطية والسهولة والمرونة."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "خصائص الشريعة",
        "body": "من خصائص الشريعة: الربانية، أي أنها من عند الله؛ والشمول، أي تنظيم الحياة كلها؛ والوسطية، أي الاعتدال بين الغلو والتفريط؛ والسهولة، أي رفع الحرج؛ والمرونة التي تجمع الثبات مع التجديد؛ والعالمية لأنها رسالة للناس جميعاً.",
        "checkpoint": {
          "q": "«ربانية الشريعة» تعني أنها:",
          "options": [
            "من عند الله",
            "من صنع الناس",
            "خاصة بزمن",
            "خالية من المقاصد"
          ],
          "answer": 0,
          "explain": "الربانية نسبة الشريعة إلى الله وحده."
        }
      }
    ],
    "extra": [
      {
        "q": "الوسطية تعني:",
        "options": [
          "الاعتدال بين الغلو والتفريط",
          "التشدد",
          "التساهل المطلق",
          "ترك العمل"
        ],
        "answer": 0,
        "explain": "الوسطية اعتدال بين التطرفين."
      },
      {
        "q": "شمول الشريعة يعني أنها:",
        "options": [
          "تنظم الحياة كلها",
          "خاصة بالعبادة",
          "خاصة بالأسرة",
          "خاصة بالاقتصاد"
        ],
        "answer": 0,
        "explain": "الشمول يشمل الاعتقاد والعبادة والمعاملات."
      },
      {
        "q": "المرونة في الشريعة تعني:",
        "options": [
          "الثبات مع التجديد",
          "تغيير الثوابت",
          "إلغاء الأحكام",
          "رفض الاجتهاد"
        ],
        "answer": 0,
        "explain": "المرونة تجمع الثبات والتجديد."
      },
      {
        "q": "عالمية الشريعة تعني أنها:",
        "options": [
          "رسالة للناس جميعاً",
          "للعرب فقط",
          "لأهل المدن",
          "لزمن محدد"
        ],
        "answer": 0,
        "explain": "الرسالة عالمية لكل الناس."
      }
    ],
    "module": "مدخل الاستجابة",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-istijaba-maqasid",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "مقاصد الشريعة الإسلامية",
      "ar": "مقاصد الشريعة الإسلامية"
    },
    "summary": {
      "fr": "المقاصد الضرورية والحاجية والتحسينية.",
      "ar": "المقاصد الضرورية والحاجية والتحسينية."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "مقاصد الشريعة",
        "body": "مقاصد الشريعة هي الأهداف التي ترعاها الأحكام لتحقيق صلاح العباد في الدنيا والآخرة. تترتب إلى ضروريات: الدين والنفس والعقل والنسل والمال، وإلى حاجيات ترفع الحرج، وتحسينيات تحسن الأخلاق والعادات. حفظ الضروريات هو أصل التكليف.",
        "checkpoint": {
          "q": "الضروريات الخمس هي:",
          "options": [
            "الدين والنفس والعقل والنسل والمال",
            "المال والجاه والقوة",
            "العلم والعمل والخلق",
            "الصلاة والزكاة والصوم"
          ],
          "answer": 0,
          "explain": "الضروريات الخمس: الدين والنفس والعقل والنسل والمال."
        }
      }
    ],
    "extra": [
      {
        "q": "مقاصد الشريعة تهدف إلى:",
        "options": [
          "صلاح العباد في الدنيا والآخرة",
          "جمع المال",
          "بناء القصور",
          "السيطرة"
        ],
        "answer": 0,
        "explain": "المقاصد تحقيق مصالح العباد."
      },
      {
        "q": "الحاجيات في الشريعة:",
        "options": [
          "ترفع الحرج",
          "تلغي الضروريات",
          "تحل محل المقاصد",
          "ممنوعة"
        ],
        "answer": 0,
        "explain": "الحاجيات ترفع الحرج وتيسر."
      },
      {
        "q": "حفظ العقل يقتضي:",
        "options": [
          "تحريم المسكرات",
          "إهمال التعليم",
          "الإسراف",
          "الغلو"
        ],
        "answer": 0,
        "explain": "تحريم المسكرات يحفظ العقل."
      },
      {
        "q": "التحسينيات في الشريعة تتعلق بـ:",
        "options": [
          "تحسين الأخلاق والعادات",
          "إلغاء العبادات",
          "رفع الضروريات",
          "فرض الحرج"
        ],
        "answer": 0,
        "explain": "التحسينيات تحسن الأخلاق والعادات."
      }
    ],
    "module": "مدخل الاستجابة",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-istijaba-ijtihad",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "الاجتهاد والتجديد",
      "ar": "الاجتهاد والتجديد"
    },
    "summary": {
      "fr": "مفهوم الاجتهاد وضوابطه ودوره في تجديد الفكر الإسلامي.",
      "ar": "مفهوم الاجتهاد وضوابطه ودوره في تجديد الفكر الإسلامي."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الاجتهاد والتجديد",
        "body": "الاجتهاد بذل الجهد في استنباط الحكم من أدلته، ويحتاج إلى علم بالقرآن والسنة واللغة وأصول الفقه والمقاصد. التجديد إحياء الفهم والعمل بما يناسب الأزمنة والأمكنة دون مخالفة الثوابت. الاجتهاد الجماعي أكثر ملاءمة للقضايا المعاصرة، واجتهاد المحقق شرعي وضروري.",
        "checkpoint": {
          "q": "الاجتهاد يعني:",
          "options": [
            "بذل الجهد لاستنباط الحكم",
            "ترديد الآثار",
            "إلغاء الأحكام",
            "الرأي الشخصي"
          ],
          "answer": 0,
          "explain": "الاجتهاد استنباط الحكم من دليله."
        }
      }
    ],
    "extra": [
      {
        "q": "التجديد في الإسلام يعني:",
        "options": [
          "إحياء الفهم والعمل دون مخالفة الثوابت",
          "تغيير الثوابت",
          "إلغاء السنة",
          "رفض الاجتهاد"
        ],
        "answer": 0,
        "explain": "التجديد مع الحفاظ على الثوابت."
      },
      {
        "q": "الاجتهاد الجماعي:",
        "options": [
          "أكثر ملاءمة للقضايا المعاصرة",
          "ممنوع",
          "أضعف من الفردي",
          "خاص بالقديم"
        ],
        "answer": 0,
        "explain": "الاجتهاد الجماعي أليق بالقضايا المعاصرة."
      },
      {
        "q": "من شروط المجتهد:",
        "options": [
          "العلم باللغة والأصول",
          "الجاه",
          "المال",
          "القوة"
        ],
        "answer": 0,
        "explain": "المجتهد يحتاج العلم باللغة والأصول والمقاصد."
      },
      {
        "q": "التجديد يستند إلى:",
        "options": [
          "المقاصد والمصالح",
          "الهوى",
          "العادات",
          "رأي الأغلبية"
        ],
        "answer": 0,
        "explain": "التجديد يراعي المقاصد والمصالح."
      }
    ],
    "module": "مدخل الاستجابة",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-istijaba-nass",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "ضوابط فهم النص الشرعي",
      "ar": "ضوابط فهم النص الشرعي"
    },
    "summary": {
      "fr": "القرآن والسنة وأسباب النزول والسياق والمقاصد.",
      "ar": "القرآن والسنة وأسباب النزول والسياق والمقاصد."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "ضوابط الفهم",
        "body": "فهم النص الشرعي يحتاج إلى: معرفة اللغة العربية وقواعدها، ومعرفة أسباب النزول والورود، وجمع النصوص المتعلقة بالموضوع، ومراعاة المقاصد والنسخ والتخصيص، ورد المتشابه إلى المحكم. الانتقاء من النص دون جمع أجزائه يفسد الفهم ويؤدي إلى الغلو.",
        "checkpoint": {
          "q": "من ضوابط فهم النص:",
          "options": [
            "معرفة اللغة وجمع النصوص",
            "الاكتفاء بالجزء",
            "إهمال المقاصد",
            "رفض السنة"
          ],
          "answer": 0,
          "explain": "الفهم يحتاج اللغة وجمع النصوص والمقاصد."
        }
      }
    ],
    "extra": [
      {
        "q": "معرفة أسباب النزول:",
        "options": [
          "ضرورية لفهم الآية",
          "غير مهمة",
          "ممنوعة",
          "خاصة بالتفسير العلمي"
        ],
        "answer": 0,
        "explain": "أسباب النزول تعين على الفهم الصحيح."
      },
      {
        "q": "جمع النصوص المتعلقة بالموضوع:",
        "options": [
          "يمنع الانتقاء",
          "يطيل الدرس",
          "يمنع الاجتهاد",
          "غير مفيد"
        ],
        "answer": 0,
        "explain": "الجمع يمنع الانتقاء ويحفظ الفهم."
      },
      {
        "q": "المقصود بالمتشابه:",
        "options": [
          "ما يخفى معناه",
          "ما يجهل لفظه",
          "ما يُنسخ",
          "ما يُترك"
        ],
        "answer": 0,
        "explain": "المتشابه ما يخفى معناه فيُرد إلى المحكم."
      },
      {
        "q": "الغلو في الفهم سببه:",
        "options": [
          "الانتقاء وترك المقاصد",
          "العلم الغزير",
          "اللغة",
          "الاجتهاد"
        ],
        "answer": 0,
        "explain": "الانتقاء وإهمال المقاصد يؤديان إلى الغلو."
      }
    ],
    "module": "مدخل الاستجابة",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-qist-allah",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "حق الله : الاعتزاز بالإسلام",
      "ar": "حق الله : الاعتزاز بالإسلام"
    },
    "summary": {
      "fr": "مفهوم الاعتزاز بالإسلام ومظاهره وآثاره.",
      "ar": "مفهوم الاعتزاز بالإسلام ومظاهره وآثاره."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "حق الله",
        "body": "حق الله على الإنسان أن يعبده لا يشرك به شيئاً، فيقيم التوحيد والصلاة والزكاة والصيام والحج. الاعتزاز بالإسلام يظهر في التزام الشعائر والافتخار بالهوية والدفاع عنها بالأخلاق والقيم. التقصير في حق الله ظلم للنفس، والالتزام به شكر للنعمة.",
        "checkpoint": {
          "q": "حق الله على الإنسان:",
          "options": [
            "عبادته وحده",
            "طاعته",
            "الإكراه على الدين",
            "ترك العمل"
          ],
          "answer": 0,
          "explain": "أعظم حق الله أن يعبد الإنسان ربه ولا يشرك به."
        }
      }
    ],
    "extra": [
      {
        "q": "الاعتزاز بالإسلام يظهر في:",
        "options": [
          "التزام الشعائر والافتخار بالهوية",
          "التفاخر بالأصل",
          "ترك المساجد",
          "إخفاء الدين"
        ],
        "answer": 0,
        "explain": "الاعتزاز التزام وافتخار بالهوية."
      },
      {
        "q": "التقصير في حق الله ظلم:",
        "options": [
          "للنفس",
          "للغير",
          "للبيئة",
          "للدولة"
        ],
        "answer": 0,
        "explain": "التقصير في حق الله ظلم للإنسان لنفسه."
      },
      {
        "q": "من صور شكر النعمة:",
        "options": [
          "الالتزام بالشعائر",
          "الإسراف",
          "التكاسل",
          "الإهمال"
        ],
        "answer": 0,
        "explain": "الالتزام شكر لله على نعمة الإسلام."
      },
      {
        "q": "الدفاع عن الإسلام يكون:",
        "options": [
          "بالأخلاق والقيم",
          "بالغلو",
          "بالإكراه",
          "بالتخلي عن الوسطية"
        ],
        "answer": 0,
        "explain": "الدفاع بالحكمة وحسن الخلق."
      }
    ],
    "module": "مدخل القسط",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-qist-nafs",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "حق النفس : التوسط والاعتدال",
      "ar": "حق النفس : التوسط والاعتدال"
    },
    "summary": {
      "fr": "التوازن في العبادة والعمل والحياة اليومية.",
      "ar": "التوازن في العبادة والعمل والحياة اليومية."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "حق النفس",
        "body": "حق النفس أن يحفظها صاحبها من الأذى والهوان، وأن يستعملها في الطاعات بقصد واعتدال. التوسط والاعتدال مطلوب في الطعام والعبادة والراحة والعمل، قال تعالى: «وكذلك جعلناكم أمة وسطا». الاعتدال يقي من الغلو والتفريط، ويبني الشخصية السليمة.",
        "checkpoint": {
          "q": "حق النفس يقتضي:",
          "options": [
            "التوسط والاعتدال",
            "الغلو",
            "الإهمال",
            "الإسراف"
          ],
          "answer": 0,
          "explain": "حق النفس حفظها بالتوسط والاعتدال."
        }
      }
    ],
    "extra": [
      {
        "q": "الوسطية في الطعام تعني:",
        "options": [
          "الاعتدال بين الإسراف والتقتير",
          "الإكثار",
          "الامتناع",
          "التنويع"
        ],
        "answer": 0,
        "explain": "الاعتدال بين الإسراف والتقتير."
      },
      {
        "q": "الغلو في العبادة:",
        "options": [
          "مخالف للاعتدال",
          "مطلوب",
          "واجب",
          "مباح"
        ],
        "answer": 0,
        "explain": "الغلو مخالف لهدي الاعتدال."
      },
      {
        "q": "حفظ النفس يقتضي:",
        "options": [
          "اجتناب الأذى",
          "الإهمال",
          "التهور",
          "الإسراف"
        ],
        "answer": 0,
        "explain": "حفظ النفس يقتضي اجتناب كل أذى."
      },
      {
        "q": "الاعتدال يبني:",
        "options": [
          "الشخصية المتوازنة",
          "الكسل",
          "الغلو",
          "التفريط"
        ],
        "answer": 0,
        "explain": "الاعتدال يبني توازناً في الشخصية."
      }
    ],
    "module": "مدخل القسط",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-lesson-21",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "حق الغير : إمارة المؤمنين",
      "ar": "حق الغير : إمارة المؤمنين"
    },
    "summary": {
      "fr": "الأسس والغايات الشرعية لإمارة المؤمنين في حفظ الدين والدنيا.",
      "ar": "الأسس والغايات الشرعية لإمارة المؤمنين في حفظ الدين والدنيا."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "حق الغير : إمارة المؤمنين",
        "body": "الأسس والغايات الشرعية لإمارة المؤمنين في حفظ الدين والدنيا.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « حق الغير : إمارة المؤمنين »؟",
          "options": [
            "حق الغير : إمارة المؤمنين",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول حق الغير : إمارة المؤمنين."
        }
      },
      {
        "title": "حق الغير : إمارة المؤمنين",
        "body": "الأسس والغايات الشرعية لإمارة المؤمنين في حفظ الدين والدنيا.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « حق الغير : إمارة المؤمنين »؟",
          "options": [
            "الأسس والغايات الشرعية لإمارة المؤمنين في حفظ الدين والدنيا.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "الأسس والغايات الشرعية لإمارة المؤمنين في حفظ الدين والدنيا."
        }
      },
      {
        "title": "حق الغير : إمارة المؤمنين",
        "body": "الأسس والغايات الشرعية لإمارة المؤمنين في حفظ الدين والدنيا.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « حق الغير : إمارة المؤمنين »؟",
          "options": [
            "حق",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: حق."
        }
      },
      {
        "title": "حق الغير : إمارة المؤمنين",
        "body": "الأسس والغايات الشرعية لإمارة المؤمنين في حفظ الدين والدنيا.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « حق الغير : إمارة المؤمنين »؟",
          "options": [
            "حق الغير : إمارة المؤمنين",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول حق الغير : إمارة المؤمنين."
        }
      },
      {
        "title": "حق الغير : إمارة المؤمنين",
        "body": "الأسس والغايات الشرعية لإمارة المؤمنين في حفظ الدين والدنيا.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « حق الغير : إمارة المؤمنين »؟",
          "options": [
            "حق الغير : إمارة المؤمنين",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول حق الغير : إمارة المؤمنين."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "مدخل التزكية (القرآن الكريم)"
  },
  {
    "slug": "islamique-lesson-22",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "حق البيئة : التوسط والاعتدال في استغلال البيئة",
      "ar": "حق البيئة : التوسط والاعتدال في استغلال البيئة"
    },
    "summary": {
      "fr": "حماية الموارد الطبيعية والنهي عن الإفساد في الأرض.",
      "ar": "حماية الموارد الطبيعية والنهي عن الإفساد في الأرض."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "حق النفس",
        "body": "حق النفس أن يحفظها صاحبها من الأذى والهوان، وأن يستعملها في الطاعات بقصد واعتدال. التوسط والاعتدال مطلوب في الطعام والعبادة والراحة والعمل، قال تعالى: «وكذلك جعلناكم أمة وسطا». الاعتدال يقي من الغلو والتفريط، ويبني الشخصية السليمة.",
        "checkpoint": {
          "q": "حق النفس يقتضي:",
          "options": [
            "التوسط والاعتدال",
            "الغلو",
            "الإهمال",
            "الإسراف"
          ],
          "answer": 0,
          "explain": "حق النفس حفظها بالتوسط والاعتدال."
        }
      }
    ],
    "extra": [
      {
        "q": "الوسطية في الطعام تعني:",
        "options": [
          "الاعتدال بين الإسراف والتقتير",
          "الإكثار",
          "الامتناع",
          "التنويع"
        ],
        "answer": 0,
        "explain": "الاعتدال بين الإسراف والتقتير."
      },
      {
        "q": "الغلو في العبادة:",
        "options": [
          "مخالف للاعتدال",
          "مطلوب",
          "واجب",
          "مباح"
        ],
        "answer": 0,
        "explain": "الغلو مخالف لهدي الاعتدال."
      },
      {
        "q": "حفظ النفس يقتضي:",
        "options": [
          "اجتناب الأذى",
          "الإهمال",
          "التهور",
          "الإسراف"
        ],
        "answer": 0,
        "explain": "حفظ النفس يقتضي اجتناب كل أذى."
      },
      {
        "q": "الاعتدال يبني:",
        "options": [
          "الشخصية المتوازنة",
          "الكسل",
          "الغلو",
          "التفريط"
        ],
        "answer": 0,
        "explain": "الاعتدال يبني توازناً في الشخصية."
      }
    ],
    "module": "مدخل القسط",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-2bac-hikma-rahma",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "التصوف : الرحمة والرفق",
      "ar": "التصوف : الرحمة والرفق"
    },
    "summary": {
      "fr": "الرحمة والرفق في السيرة النبوية وأثرهما في المجتمع.",
      "ar": "الرحمة والرفق في السيرة النبوية وأثرهما في المجتمع."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "الرحمة والرفق",
        "body": "الرحمة خلق يجعل الإنسان رفيقاً في قوله وفعله، يرحم الضعيف ويتجاوز عن المخطئ. قال ﷺ: «إن الله رفيق يحب الرفق في الأمر كله». تشمل الرحمة الآباء والأبناء والجيران والحيوان، وتُثمر التعاون وتمنع العنف والتشدد. الشدة غير المبررة تفسد العلاقات.",
        "checkpoint": {
          "q": "الحديث «إن الله رفيق يحب الرفق» يدعو إلى:",
          "options": [
            "اللين في القول والفعل",
            "الشدة",
            "العنف",
            "الإهمال"
          ],
          "answer": 0,
          "explain": "الحديث يدعو إلى الرفق في كل أمر."
        }
      }
    ],
    "extra": [
      {
        "q": "الرحمة تشمل:",
        "options": [
          "الناس والحيوان",
          "المسلمين فقط",
          "الأقارب فقط",
          "الأغنياء"
        ],
        "answer": 0,
        "explain": "الرحمة تشمل الناس والحيوان."
      },
      {
        "q": "من ثمار الرحمة:",
        "options": [
          "التعاون وبناء العلاقات",
          "العداء",
          "التشدد",
          "الإهمال"
        ],
        "answer": 0,
        "explain": "الرحمة تثمر التعاون والمحبة."
      },
      {
        "q": "الشدة غير المبررة:",
        "options": [
          "تفسد العلاقات",
          "تبني المجتمع",
          "تجلب الرحمة",
          "توثق الأخوة"
        ],
        "answer": 0,
        "explain": "الشدة بلا مبرر تفسد العلاقات."
      },
      {
        "q": "الرفق بالمخطئ يكون:",
        "options": [
          "بالنصح والتجاوز",
          "بالإقصاء",
          "بالعنف",
          "بالإهمال"
        ],
        "answer": 0,
        "explain": "الرفق نصيحة وتجاوز مع حفظ الحق."
      }
    ],
    "module": "مدخل الحكمة",
    "examTag": "Régional"
  },
  {
    "slug": "islamique-lesson-24",
    "subject": "islamique",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "منهج الإسلام في محاربة الفقر والهشاشة",
      "ar": "منهج الإسلام في محاربة الفقر والهشاشة"
    },
    "summary": {
      "fr": "الزكاة والوقف والتكافل الاجتماعي والعمل.",
      "ar": "الزكاة والوقف والتكافل الاجتماعي والعمل."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "منهج الإسلام في محاربة الفقر والهشاشة",
        "body": "الزكاة والوقف والتكافل الاجتماعي والعمل.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « منهج الإسلام في محاربة الفقر والهشاشة »؟",
          "options": [
            "منهج الإسلام في محاربة الفقر والهشاشة",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول منهج الإسلام في محاربة الفقر والهشاشة."
        }
      },
      {
        "title": "منهج الإسلام في محاربة الفقر والهشاشة",
        "body": "الزكاة والوقف والتكافل الاجتماعي والعمل.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « منهج الإسلام في محاربة الفقر والهشاشة »؟",
          "options": [
            "الزكاة والوقف والتكافل الاجتماعي والعمل.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "الزكاة والوقف والتكافل الاجتماعي والعمل."
        }
      },
      {
        "title": "منهج الإسلام في محاربة الفقر والهشاشة",
        "body": "الزكاة والوقف والتكافل الاجتماعي والعمل.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « منهج الإسلام في محاربة الفقر والهشاشة »؟",
          "options": [
            "منهج",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: منهج."
        }
      },
      {
        "title": "منهج الإسلام في محاربة الفقر والهشاشة",
        "body": "الزكاة والوقف والتكافل الاجتماعي والعمل.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « منهج الإسلام في محاربة الفقر والهشاشة »؟",
          "options": [
            "منهج الإسلام في محاربة الفقر والهشاشة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول منهج الإسلام في محاربة الفقر والهشاشة."
        }
      },
      {
        "title": "منهج الإسلام في محاربة الفقر والهشاشة",
        "body": "الزكاة والوقف والتكافل الاجتماعي والعمل.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « منهج الإسلام في محاربة الفقر والهشاشة »؟",
          "options": [
            "منهج الإسلام في محاربة الفقر والهشاشة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول منهج الإسلام في محاربة الفقر والهشاشة."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "مدخل التزكية (القرآن الكريم)"
  },
  {
    "slug": "traduction-math-pc-svt",
    "subject": "traduction",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)",
      "ar": "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)"
    },
    "summary": {
      "fr": "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة).",
      "ar": "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)",
        "body": "المعجم العلمي الأساسي بالفرنسية والعربية في الرياضيات والفيزياء وعلوم الحياة.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) »؟",
          "options": [
            "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)."
        }
      },
      {
        "title": "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)",
        "body": "المعجم العلمي الأساسي بالفرنسية والعربية في الرياضيات والفيزياء وعلوم الحياة.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) »؟",
          "options": [
            "المعجم العلمي الأساسي بالفرنسية والعربية في الرياضيات والفيزياء وعلوم الحياة.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "المعجم العلمي الأساسي بالفرنسية والعربية في الرياضيات والفيزياء وعلوم الحياة."
        }
      },
      {
        "title": "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)",
        "body": "المعجم العلمي الأساسي بالفرنسية والعربية في الرياضيات والفيزياء وعلوم الحياة.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) »؟",
          "options": [
            "المصطلحات",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: المصطلحات."
        }
      },
      {
        "title": "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)",
        "body": "المعجم العلمي الأساسي بالفرنسية والعربية في الرياضيات والفيزياء وعلوم الحياة.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) »؟",
          "options": [
            "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)."
        }
      },
      {
        "title": "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)",
        "body": "المعجم العلمي الأساسي بالفرنسية والعربية في الرياضيات والفيزياء وعلوم الحياة.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة) »؟",
          "options": [
            "المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول المصطلحات العلمية (رياضيات / فيزياء / علوم الحياة)."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Traduction"
  },
  {
    "slug": "traduction-lesson-2",
    "subject": "traduction",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "بنية الجملة العلمية وأدوات الربط",
      "ar": "بنية الجملة العلمية وأدوات الربط"
    },
    "summary": {
      "fr": "ترجمة التعاريف، المبرهنات، والروابط المنطقية بين اللغتين.",
      "ar": "ترجمة التعاريف، المبرهنات، والروابط المنطقية بين اللغتين."
    },
    "minutes": 5,
    "chunks": [
      {
        "title": "بنية الجملة العلمية وأدوات الربط",
        "body": "ترجمة التعاريف، المبرهنات، والروابط المنطقية بين اللغتين.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « بنية الجملة العلمية وأدوات الربط »؟",
          "options": [
            "بنية الجملة العلمية وأدوات الربط",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول بنية الجملة العلمية وأدوات الربط."
        }
      },
      {
        "title": "بنية الجملة العلمية وأدوات الربط",
        "body": "ترجمة التعاريف، المبرهنات، والروابط المنطقية بين اللغتين.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « بنية الجملة العلمية وأدوات الربط »؟",
          "options": [
            "ترجمة التعاريف، المبرهنات، والروابط المنطقية بين اللغتين.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "ترجمة التعاريف، المبرهنات، والروابط المنطقية بين اللغتين."
        }
      },
      {
        "title": "بنية الجملة العلمية وأدوات الربط",
        "body": "ترجمة التعاريف، المبرهنات، والروابط المنطقية بين اللغتين.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « بنية الجملة العلمية وأدوات الربط »؟",
          "options": [
            "بنية",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: بنية."
        }
      },
      {
        "title": "بنية الجملة العلمية وأدوات الربط",
        "body": "ترجمة التعاريف، المبرهنات، والروابط المنطقية بين اللغتين.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « بنية الجملة العلمية وأدوات الربط »؟",
          "options": [
            "بنية الجملة العلمية وأدوات الربط",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول بنية الجملة العلمية وأدوات الربط."
        }
      },
      {
        "title": "بنية الجملة العلمية وأدوات الربط",
        "body": "ترجمة التعاريف، المبرهنات، والروابط المنطقية بين اللغتين.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « بنية الجملة العلمية وأدوات الربط »؟",
          "options": [
            "بنية الجملة العلمية وأدوات الربط",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول بنية الجملة العلمية وأدوات الربط."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Traduction"
  },
  {
    "slug": "traduction-lesson-3",
    "subject": "traduction",
    "levels": [
      "2bac"
    ],
    "tracks": [
      "sm",
      "pc",
      "svt",
      "eco"
    ],
    "title": {
      "fr": "ترجمة نصوص علمية تطبيقية",
      "ar": "ترجمة نصوص علمية تطبيقية"
    },
    "summary": {
      "fr": "منهجية ترجمة فقرات علمية من العربية إلى الفرنسية والعكس.",
      "ar": "منهجية ترجمة فقرات علمية من العربية إلى الفرنسية والعكس."
    },
    "minutes": 6,
    "chunks": [
      {
        "title": "ترجمة نصوص علمية تطبيقية",
        "body": "منهجية ترجمة فقرات علمية من العربية إلى الفرنسية والعكس.",
        "checkpoint": {
          "q": "ما هو موضوع الدرس « ترجمة نصوص علمية تطبيقية »؟",
          "options": [
            "ترجمة نصوص علمية تطبيقية",
            "الوضع البشري : الشخص",
            "الوضع البشري : الغير",
            "المعرفة : النظرية والتجربة"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول ترجمة نصوص علمية تطبيقية."
        }
      },
      {
        "title": "ترجمة نصوص علمية تطبيقية",
        "body": "منهجية ترجمة فقرات علمية من العربية إلى الفرنسية والعكس.",
        "checkpoint": {
          "q": "أي عبارة تلخص الدرس « ترجمة نصوص علمية تطبيقية »؟",
          "options": [
            "منهجية ترجمة فقرات علمية من العربية إلى الفرنسية والعكس.",
            "الشخص والهوية، الشخص بوصفه قيمة، الشخص بين الضرورة والحرية.",
            "وجود الغير، معرفة الغير، العلاقة مع الغير.",
            "التجربة والتجريب، العقلانية العلمية، معايير علمية النظريات."
          ],
          "answer": 0,
          "explain": "منهجية ترجمة فقرات علمية من العربية إلى الفرنسية والعكس."
        }
      },
      {
        "title": "ترجمة نصوص علمية تطبيقية",
        "body": "منهجية ترجمة فقرات علمية من العربية إلى الفرنسية والعكس.",
        "checkpoint": {
          "q": "أي كلمة مفتاحية مرتبطة بالدرس « ترجمة نصوص علمية تطبيقية »؟",
          "options": [
            "ترجمة",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "الكلمة المفتاحية: ترجمة."
        }
      },
      {
        "title": "ترجمة نصوص علمية تطبيقية",
        "body": "منهجية ترجمة فقرات علمية من العربية إلى الفرنسية والعكس.",
        "checkpoint": {
          "q": "مراجعة 4: ما الهدف الأساسي من الدرس « ترجمة نصوص علمية تطبيقية »؟",
          "options": [
            "ترجمة نصوص علمية تطبيقية",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول ترجمة نصوص علمية تطبيقية."
        }
      },
      {
        "title": "ترجمة نصوص علمية تطبيقية",
        "body": "منهجية ترجمة فقرات علمية من العربية إلى الفرنسية والعكس.",
        "checkpoint": {
          "q": "مراجعة 5: ما النتيجة الأساسية للدرس « ترجمة نصوص علمية تطبيقية »؟",
          "options": [
            "ترجمة نصوص علمية تطبيقية",
            "آخر",
            "لا شيء",
            "الكل"
          ],
          "answer": 0,
          "explain": "هذا الدرس يتناول ترجمة نصوص علمية تطبيقية."
        }
      }
    ],
    "extra": [],
    "examTag": "Régional",
    "module": "Traduction"
  }
];
