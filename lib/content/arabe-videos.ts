import type { ExerciseVideoItem, LessonVideo } from "../types";

type Focus = "Cours" | "Exercices corrigés";

function secondsOf(d: string): number {
  const p = d.split(":").map(Number);
  if (p.length === 2) return p[0] * 60 + p[1];
  return p[0] * 3600 + p[1] * 60 + p[2];
}

function fmt(total: number): string {
  const s = Math.max(0, Math.floor(total));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${m}:${String(sec).padStart(2, "0")}`;
}

function stamps(duration: string, focus: Focus) {
  const total = secondsOf(duration);
  if (total < 120) return undefined;
  const mid = Math.floor(total * 0.45);
  const end = Math.max(mid + 30, total - 25);
  const midLabel = focus === "Cours" ? "الشرح والأمثلة" : "التمرين والمنهجية";
  return [
    { time: "0:00", label: { fr: "مقدمة", ar: "مقدمة" } },
    { time: fmt(mid), label: { fr: midLabel, ar: midLabel } },
    { time: fmt(end), label: { fr: "الخلاصة", ar: "الخلاصة" } },
  ];
}

function v(
  lessonTitle: string,
  id: string,
  title: string,
  channel: string,
  duration: string,
  focus: Focus
): LessonVideo {
  const takeaway =
    focus === "Cours"
      ? `فهم درس «${lessonTitle}» من خلال شرح واضح وأمثلة تطبيقية.`
      : `التمرن على أسئلة «${lessonTitle}» مع تصحيح تطبيقي خطوة بخطوة.`;
  return {
    title,
    titleAr: title,
    channel,
    youtubeId: id,
    lang: "ar",
    duration,
    level: "2bac",
    focus,
    focusAr: focus === "Cours" ? "درس" : "تمارين وحلول",
    takeaway: { fr: takeaway, ar: takeaway },
    timestamps: stamps(duration, focus),
  };
}

function v1(
  lessonTitle: string,
  id: string,
  title: string,
  channel: string,
  duration: string,
  focus: Focus
): LessonVideo {
  return { ...v(lessonTitle, id, title, channel, duration, focus), level: "1bac" };
}

function ev(
  lessonSlug: string,
  index: number,
  lessonTitle: string,
  id: string,
  title: string,
  channel: string,
  duration: string
): ExerciseVideoItem {
  const cleanTitle = title.replace(/[؟?]/g, "");
  const takeaway = `التمرن على أسئلة «${lessonTitle}» مع شرح تطبيقي وأمثلة خطوة بخطوة.`;
  return {
    id: `vid-${lessonSlug}-${index}`,
    lessonSlug,
    youtubeId: id,
    title: `${cleanTitle} — تمارين وحلول`,
    titleAr: `${cleanTitle} — تمارين وحلول`,
    channel,
    duration,
    lang: "ar",
    level: "2bac",
    focus: "Exercices corrigés",
    focusAr: "تمارين وحلول",
    takeaway: { fr: takeaway, ar: takeaway },
    timestamps: stamps(duration, "Exercices corrigés"),
  };
}

function ev1(
  lessonSlug: string,
  index: number,
  lessonTitle: string,
  id: string,
  title: string,
  channel: string,
  duration: string
): ExerciseVideoItem {
  return { ...ev(lessonSlug, index, lessonTitle, id, title, channel, duration), level: "1bac" };
}

export const ARABE_LESSON_MEDIA: Record<string, LessonVideo[]> = {
  "ar-1bac-khitab": [
    v1("مجزوءة أنواع الخطاب", "cA-OeSKGA0g", "شرح غير مسبوق لمجزوءة أنواع الخطاب أولى بكالوريا الشعب العلمية والتقنية استعدادا للفرض الأول والجهوي", "Saradeeb Arabia", "28:05", "Cours"),
    v1("مجزوءة أنواع الخطاب", "pZZpfk_FITQ", "الخطاب الإشهاري: تحليل تطبيقي لنصي مراكش ونظريات الإشهار استعداداً للفرض الأول والجهوي", "Saradeeb Arabia", "22:00", "Exercices corrigés"),
  ],
  "ar-1bac-qadaya": [
    v1("مجزوءة قضايا معاصرة", "JGpkHeJ3caE", "الاستعداد للجهوي: ملخص شامل لمجزوءة قضايا معاصرة: التنمية، التكنولوجيا، الهجرة", "Saradeeb Arabia", "20:35", "Cours"),
    v1("مجزوءة قضايا معاصرة", "84QX1NTqcEc", "منهجية التعامل مع أسئلة الامتحان الجهوي وطريقة الإجابة على مكون النصوص اللغة العربية أولى باك علوم", "Saradeeb Arabia", "22:46", "Cours"),
  ],
  "ar-1bac-mafahim": [
    v1("مجزوءة مفاهيم", "F5DGZCvkmhM", "مجزوءة مفاهيم: الحداثة كما لم تسمع عنها من قبل: المنهج الذي سيجعلك تتفوق في الجهوي", "Saradeeb Arabia", "16:11", "Cours"),
    v1("مجزوءة مفاهيم", "aOHjIc5ahoA", "كيف تضمن نقطة متميزة في الامتحان الجهوي في موضوع التواصل؟", "Saradeeb Arabia", "12:13", "Cours"),
    v1("مجزوءة مفاهيم", "McpqR-nC4Cs", "مفهوم الإبداع: مجزوءة مفاهيم: الاستعداد الشامل للامتحان الجهوي أولى باك", "Saradeeb Arabia", "9:33", "Cours"),
  ],
  "ar-1bac-qiyam-shiir": [
    v1("مجزوءة القيم الإنسانية في الشعر العربي", "OubS2KyFGoA", "الملخص المنتظر: مجزوءة قيم في الشعر العربي: التسامح والتضامن ومنهجية الامتحان أولى باك", "Saradeeb Arabia", "29:53", "Cours"),
    v1("مجزوءة القيم الإنسانية في الشعر العربي", "84QX1NTqcEc", "منهجية التعامل مع أسئلة الامتحان الجهوي وطريقة الإجابة على مكون النصوص اللغة العربية أولى باك علوم", "Saradeeb Arabia", "22:46", "Cours"),
  ],
  "ar-1bac-ulum-lugha": [
    v1("علوم اللغة (الأولى باك علوم)", "6ZyRIXGHULg", "أفضل شرح لدرس التمييز شرح ممتع بطريقة مميزة استعداد للامتحان الجهوي والفرض الأول", "Saradeeb Arabia", "21:01", "Cours"),
    v1("علوم اللغة (الأولى باك علوم)", "cV5SUWE1ciY", "نقط مضمونة في أسلوب الاستفهام استعدادا للامتحان الجهوي للغة العربية أولى باك الشعب العلمية والتقنية", "Saradeeb Arabia", "17:26", "Cours"),
    v1("علوم اللغة (الأولى باك علوم)", "G0OsCz7-61Y", "لا تذهب إلى الامتحان الجهوي قبل مشاهدة الفيديو الذي يضم أهم ما يجب معرفته حول الطباق والمقابلة", "Saradeeb Arabia", "6:29", "Cours"),
  ],
  "ar-1bac-taabir": [
    v1("التعبير والإنشاء (الأولى باك علوم)", "eFPJRfFLlcE", "جميع مهارات التعبير والإنشاء في فيديو واحد أولى باك جميع الشعب العلمية والتقنية استعدادا للجهوي", "Saradeeb Arabia", "19:31", "Cours"),
    v1("التعبير والإنشاء (الأولى باك علوم)", "mumHPyYqGvo", "ستتساقط عليك الأفكار كالمطر بعد مشاهدة الفيديو: مهارة توسيع فكرة أولى باك", "Saradeeb Arabia", "23:01", "Cours"),
    v1("التعبير والإنشاء (الأولى باك علوم)", "KGIPz-8uP10", "لن يكون لديك مشكل في مهارة تحليل صورة بعد الآن، أولى باك الشعب العلمية والتقنية", "Saradeeb Arabia", "23:42", "Cours"),
  ],
  "lsh-adab-ihya-namudaj": [
    v("إحياء النموذج", "LIrNczEas3Y", "أسهل شرح لدرس إحياء النموذج: الخصائص، العوامل، والرواد: ثانية باك آداب وعلوم إنسانية", "Saradeeb Arabia", "5:43", "Exercices corrigés"),
    v("إحياء النموذج", "aHiFSJuLRkw", "شرح تجربة إحياء النموذج: مادة اللغة العربية آداب", "Prof Adil Jarraoui", "8:36", "Cours"),
    v("إحياء النموذج", "OZ3Ut1oyFuE", "مراجعة للنص التطبيقي: إحياء النموذج وسؤال الذات", "Prof Adil Jarraoui", "11:21", "Exercices corrigés"),
  ],
  "lsh-adab-sual-dhat": [
    v("سؤال الذات", "l-7f6nIZDEI", "أسهل شرح لدرس سؤال الذات: الخصائص، الجماعات، والرواد: ثانية باك آداب وعلوم إنسانية", "Saradeeb Arabia", "11:22", "Cours"),
    v("سؤال الذات", "gM6yj4yqU3c", "شرح حركة سؤال الذات: مادة اللغة العربية آداب", "Prof Adil Jarraoui", "5:57", "Cours"),
    v("سؤال الذات", "OpKjmK9JlGU", "مراجعة للنص التطبيقي: سؤال الذات", "Prof Adil Jarraoui", "24:42", "Exercices corrigés"),
  ],
  "lsh-adab-taksir-bunya": [
    v("تكسير البنية", "fx0tx_AcWg0", "الاشتغال على استخراج مضامين القصيدة: تكسير البنية", "Prof Adil Jarraoui", "6:20", "Cours"),
    v("تكسير البنية", "nBF1D-peebQ", "مراجعة للنص التطبيقي: تكسير البنية وتجديد الرؤيا بالاشتغال على امتحان وطني", "Prof Adil Jarraoui", "1:01:47", "Exercices corrigés"),
    v("تكسير البنية", "B1ZkgZYVtR4", "الاشتغال على استخراج أفكار القصيدة", "Prof Adil Jarraoui", "13:38", "Exercices corrigés"),
  ],
  "lsh-adab-tajdid-ruya": [
    v("تجديد الرؤيا", "BEmY74vwlmE", "شرح تطور الشعر: إحياء النموذج، سؤال الذات، تكسير البنية، تجديد الرؤيا", "Prof Adil Jarraoui", "8:53", "Cours"),
    v("تجديد الرؤيا", "nBF1D-peebQ", "مراجعة للنص التطبيقي: تكسير البنية وتجديد الرؤيا بالاشتغال على امتحان وطني", "Prof Adil Jarraoui", "1:01:47", "Exercices corrigés"),
  ],
  "lsh-adab-qissa-qasira": [
    v("القصة القصيرة", "GqRCbCGi5aE", "شرح القصة القصيرة ثانية باك آداب وعلوم إنسانية", "Prof Adil Jarraoui", "47:35", "Cours"),
    v("القصة القصيرة", "zQgMtMnMXKI", "خصائص القصة القصيرة ثانية باك آداب", "Prof Adil Jarraoui", "28:54", "Cours"),
    v("القصة القصيرة", "EWWHkUKbexE", "الاشتغال على النص النظري: القصة القصيرة", "Prof Adil Jarraoui", "24:19", "Exercices corrigés"),
  ],
  "lsh-adab-masrahiyya": [
    v("المسرحية", "YqK1h5pZ9yo", "تصحيح نص نظري حول المسرحية", "Prof Adil Jarraoui", "1:11:16", "Exercices corrigés"),
    v("المسرحية", "Oss7-B_hhDs", "منهجية النص النظري مع الشرح", "Prof Adil Jarraoui", "19:26", "Cours"),
  ],
  "lsh-adab-manhaj-ijtimai-binyawi": [
    v("المنهج الاجتماعي والمنهج البنيوي", "j01SQ9DMsEE", "شرح المنهج الاجتماعي والمنهج البنيوي ثانية باك آداب وعلوم إنسانية", "Prof Adil Jarraoui", "11:43", "Cours"),
    v("المنهج الاجتماعي والمنهج البنيوي", "pwzyYB9tX3A", "خصائص المنهج البنيوي مع امتحان وطني", "Prof Adil Jarraoui", "12:29", "Exercices corrigés"),
  ],
  "lsh-adab-muallafat-zahirat-shiir-hadith": [
    v("المؤلفات: ظاهرة الشعر الحديث", "pJw_ZLmgjjg", "مؤلف ظاهرة الشعر الحديث: شرح الفصل الأول", "Prof Adil Jarraoui", "12:54", "Cours"),
    v("المؤلفات: ظاهرة الشعر الحديث", "txCOWYbVdus", "مؤلف ظاهرة الشعر الحديث: شرح الفصل الثاني: تجربة الغربة والضياع", "Prof Adil Jarraoui", "12:04", "Cours"),
    v("المؤلفات: ظاهرة الشعر الحديث", "7RjFH4TTbUc", "مؤلف ظاهرة الشعر الحديث: شرح الفصل الثالث: تجربة الحياة والموت", "Prof Adil Jarraoui", "14:03", "Cours"),
  ],
  "lsh-adab-muallafat-liss-walkilab": [
    v("المؤلفات: اللص والكلاب", "HfVqQU5rQD0", "منهجية رواية اللص والكلاب مع الشرح", "Prof Adil Jarraoui", "45:15", "Cours"),
    v("المؤلفات: اللص والكلاب", "Swr2_QUki2A", "ضبط فصول رواية اللص والكلاب", "Prof Adil Jarraoui", "20:02", "Cours"),
    v("المؤلفات: اللص والكلاب", "7XxIpK6P-aY", "شوف راسك واش ضابط رواية اللص والكلاب: اختبر مكتسباتك", "Prof Adil Jarraoui", "7:08", "Exercices corrigés"),
  ],
};

export const ARABE_EXERCISE_VIDEOS: ExerciseVideoItem[] = [
  ev1("ar-1bac-khitab", 1, "مجزوءة أنواع الخطاب", "cA-OeSKGA0g", "شرح غير مسبوق لمجزوءة أنواع الخطاب أولى بكالوريا الشعب العلمية والتقنية استعدادا للفرض الأول والجهوي", "Saradeeb Arabia", "28:05"),
  ev1("ar-1bac-khitab", 2, "مجزوءة أنواع الخطاب", "pZZpfk_FITQ", "الخطاب الإشهاري: تحليل تطبيقي لنصي مراكش ونظريات الإشهار استعداداً للفرض الأول والجهوي", "Saradeeb Arabia", "22:00"),
  ev1("ar-1bac-qadaya", 1, "مجزوءة قضايا معاصرة", "JGpkHeJ3caE", "الاستعداد للجهوي: ملخص شامل لمجزوءة قضايا معاصرة: التنمية، التكنولوجيا، الهجرة", "Saradeeb Arabia", "20:35"),
  ev1("ar-1bac-qadaya", 2, "مجزوءة قضايا معاصرة", "84QX1NTqcEc", "منهجية التعامل مع أسئلة الامتحان الجهوي وطريقة الإجابة على مكون النصوص اللغة العربية أولى باك علوم", "Saradeeb Arabia", "22:46"),
  ev1("ar-1bac-mafahim", 1, "مجزوءة مفاهيم", "F5DGZCvkmhM", "مجزوءة مفاهيم: الحداثة كما لم تسمع عنها من قبل: المنهج الذي سيجعلك تتفوق في الجهوي", "Saradeeb Arabia", "16:11"),
  ev1("ar-1bac-mafahim", 2, "مجزوءة مفاهيم", "aOHjIc5ahoA", "كيف تضمن نقطة متميزة في الامتحان الجهوي في موضوع التواصل؟", "Saradeeb Arabia", "12:13"),
  ev1("ar-1bac-mafahim", 3, "مجزوءة مفاهيم", "McpqR-nC4Cs", "مفهوم الإبداع: مجزوءة مفاهيم: الاستعداد الشامل للامتحان الجهوي أولى باك", "Saradeeb Arabia", "9:33"),
  ev1("ar-1bac-qiyam-shiir", 1, "مجزوءة القيم الإنسانية في الشعر العربي", "OubS2KyFGoA", "الملخص المنتظر: مجزوءة قيم في الشعر العربي: التسامح والتضامن ومنهجية الامتحان أولى باك", "Saradeeb Arabia", "29:53"),
  ev1("ar-1bac-qiyam-shiir", 2, "مجزوءة القيم الإنسانية في الشعر العربي", "84QX1NTqcEc", "منهجية التعامل مع أسئلة الامتحان الجهوي وطريقة الإجابة على مكون النصوص اللغة العربية أولى باك علوم", "Saradeeb Arabia", "22:46"),
  ev1("ar-1bac-ulum-lugha", 1, "علوم اللغة (الأولى باك علوم)", "6ZyRIXGHULg", "أفضل شرح لدرس التمييز شرح ممتع بطريقة مميزة استعداد للامتحان الجهوي والفرض الأول", "Saradeeb Arabia", "21:01"),
  ev1("ar-1bac-ulum-lugha", 2, "علوم اللغة (الأولى باك علوم)", "cV5SUWE1ciY", "نقط مضمونة في أسلوب الاستفهام استعدادا للامتحان الجهوي للغة العربية أولى باك الشعب العلمية والتقنية", "Saradeeb Arabia", "17:26"),
  ev1("ar-1bac-ulum-lugha", 3, "علوم اللغة (الأولى باك علوم)", "G0OsCz7-61Y", "لا تذهب إلى الامتحان الجهوي قبل مشاهدة الفيديو الذي يضم أهم ما يجب معرفته حول الطباق والمقابلة", "Saradeeb Arabia", "6:29"),
  ev1("ar-1bac-taabir", 1, "التعبير والإنشاء (الأولى باك علوم)", "eFPJRfFLlcE", "جميع مهارات التعبير والإنشاء في فيديو واحد أولى باك جميع الشعب العلمية والتقنية استعدادا للجهوي", "Saradeeb Arabia", "19:31"),
  ev1("ar-1bac-taabir", 2, "التعبير والإنشاء (الأولى باك علوم)", "mumHPyYqGvo", "ستتساقط عليك الأفكار كالمطر بعد مشاهدة الفيديو: مهارة توسيع فكرة أولى باك", "Saradeeb Arabia", "23:01"),
  ev1("ar-1bac-taabir", 3, "التعبير والإنشاء (الأولى باك علوم)", "KGIPz-8uP10", "لن يكون لديك مشكل في مهارة تحليل صورة بعد الآن، أولى باك الشعب العلمية والتقنية", "Saradeeb Arabia", "23:42"),
  ev("lsh-adab-ihya-namudaj", 1, "إحياء النموذج", "LIrNczEas3Y", "أسهل شرح لدرس إحياء النموذج: الخصائص، العوامل، والرواد: ثانية باك آداب وعلوم إنسانية", "Saradeeb Arabia", "5:43"),
  ev("lsh-adab-ihya-namudaj", 2, "إحياء النموذج", "aHiFSJuLRkw", "شرح تجربة إحياء النموذج: مادة اللغة العربية آداب", "Prof Adil Jarraoui", "8:36"),
  ev("lsh-adab-ihya-namudaj", 3, "إحياء النموذج", "OZ3Ut1oyFuE", "مراجعة للنص التطبيقي: إحياء النموذج وسؤال الذات", "Prof Adil Jarraoui", "11:21"),
  ev("lsh-adab-sual-dhat", 1, "سؤال الذات", "l-7f6nIZDEI", "أسهل شرح لدرس سؤال الذات: الخصائص، الجماعات، والرواد: ثانية باك آداب وعلوم إنسانية", "Saradeeb Arabia", "11:22"),
  ev("lsh-adab-sual-dhat", 2, "سؤال الذات", "gM6yj4yqU3c", "شرح حركة سؤال الذات: مادة اللغة العربية آداب", "Prof Adil Jarraoui", "5:57"),
  ev("lsh-adab-sual-dhat", 3, "سؤال الذات", "OpKjmK9JlGU", "مراجعة للنص التطبيقي: سؤال الذات", "Prof Adil Jarraoui", "24:42"),
  ev("lsh-adab-taksir-bunya", 1, "تكسير البنية", "fx0tx_AcWg0", "الاشتغال على استخراج مضامين القصيدة: تكسير البنية", "Prof Adil Jarraoui", "6:20"),
  ev("lsh-adab-taksir-bunya", 2, "تكسير البنية", "nBF1D-peebQ", "مراجعة للنص التطبيقي: تكسير البنية وتجديد الرؤيا بالاشتغال على امتحان وطني", "Prof Adil Jarraoui", "1:01:47"),
  ev("lsh-adab-taksir-bunya", 3, "تكسير البنية", "B1ZkgZYVtR4", "الاشتغال على استخراج أفكار القصيدة", "Prof Adil Jarraoui", "13:38"),
  ev("lsh-adab-tajdid-ruya", 1, "تجديد الرؤيا", "BEmY74vwlmE", "شرح تطور الشعر: إحياء النموذج، سؤال الذات، تكسير البنية، تجديد الرؤيا", "Prof Adil Jarraoui", "8:53"),
  ev("lsh-adab-tajdid-ruya", 2, "تجديد الرؤيا", "nBF1D-peebQ", "مراجعة للنص التطبيقي: تكسير البنية وتجديد الرؤيا بالاشتغال على امتحان وطني", "Prof Adil Jarraoui", "1:01:47"),
  ev("lsh-adab-qissa-qasira", 1, "القصة القصيرة", "GqRCbCGi5aE", "شرح القصة القصيرة ثانية باك آداب وعلوم إنسانية", "Prof Adil Jarraoui", "47:35"),
  ev("lsh-adab-qissa-qasira", 2, "القصة القصيرة", "zQgMtMnMXKI", "خصائص القصة القصيرة ثانية باك آداب", "Prof Adil Jarraoui", "28:54"),
  ev("lsh-adab-qissa-qasira", 3, "القصة القصيرة", "EWWHkUKbexE", "الاشتغال على النص النظري: القصة القصيرة", "Prof Adil Jarraoui", "24:19"),
  ev("lsh-adab-masrahiyya", 1, "المسرحية", "YqK1h5pZ9yo", "تصحيح نص نظري حول المسرحية", "Prof Adil Jarraoui", "1:11:16"),
  ev("lsh-adab-masrahiyya", 2, "المسرحية", "Oss7-B_hhDs", "منهجية النص النظري مع الشرح", "Prof Adil Jarraoui", "19:26"),
  ev("lsh-adab-manhaj-ijtimai-binyawi", 1, "المنهج الاجتماعي والمنهج البنيوي", "j01SQ9DMsEE", "شرح المنهج الاجتماعي والمنهج البنيوي ثانية باك آداب وعلوم إنسانية", "Prof Adil Jarraoui", "11:43"),
  ev("lsh-adab-manhaj-ijtimai-binyawi", 2, "المنهج الاجتماعي والمنهج البنيوي", "pwzyYB9tX3A", "خصائص المنهج البنيوي مع امتحان وطني", "Prof Adil Jarraoui", "12:29"),
  ev("lsh-adab-muallafat-zahirat-shiir-hadith", 1, "المؤلفات: ظاهرة الشعر الحديث", "pJw_ZLmgjjg", "مؤلف ظاهرة الشعر الحديث: شرح الفصل الأول", "Prof Adil Jarraoui", "12:54"),
  ev("lsh-adab-muallafat-zahirat-shiir-hadith", 2, "المؤلفات: ظاهرة الشعر الحديث", "txCOWYbVdus", "مؤلف ظاهرة الشعر الحديث: شرح الفصل الثاني: تجربة الغربة والضياع", "Prof Adil Jarraoui", "12:04"),
  ev("lsh-adab-muallafat-zahirat-shiir-hadith", 3, "المؤلفات: ظاهرة الشعر الحديث", "7RjFH4TTbUc", "مؤلف ظاهرة الشعر الحديث: شرح الفصل الثالث: تجربة الحياة والموت", "Prof Adil Jarraoui", "14:03"),
  ev("lsh-adab-muallafat-liss-walkilab", 1, "المؤلفات: اللص والكلاب", "HfVqQU5rQD0", "منهجية رواية اللص والكلاب مع الشرح", "Prof Adil Jarraoui", "45:15"),
  ev("lsh-adab-muallafat-liss-walkilab", 2, "المؤلفات: اللص والكلاب", "Swr2_QUki2A", "ضبط فصول رواية اللص والكلاب", "Prof Adil Jarraoui", "20:02"),
  ev("lsh-adab-muallafat-liss-walkilab", 3, "المؤلفات: اللص والكلاب", "7XxIpK6P-aY", "شوف راسك واش ضابط رواية اللص والكلاب: اختبر مكتسباتك", "Prof Adil Jarraoui", "7:08"),
];
