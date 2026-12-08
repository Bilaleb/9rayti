import type { Lesson } from "../types";

export const LESSONS_ISLAMIQUE: Lesson[] = [
  {
    slug: "islamique-1bac",
    subject: "islamique",
    levels: ["1bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "التربية الإسلامية 1ère année", ar: "التربية الإسلامية 1ère année", dar: "Islamique 1bac" },
    summary: { fr: "سورة يوسف، مدخل التزكية، الاقتداء، الاستجابة، القسط، الحكمة.", ar: "سورة يوسف، مدخل التزكية، الاقتداء، الاستجابة، القسط، الحكمة.", dar: "Islamique 1bac" },
    minutes: 8,
    chunks: [
      {
        title: "سورة يوسف",
        body: String.raw`حفظ وتفسير سورة يوسف، واستنباط القيم والأحكام (الصبر، التوكل، العفو).`,
        checkpoint: {
          q: "سورة يوسف تركز على:",
          options: ["الصبر والتوكل", "ال jihad", "التجارة", "الحرب"],
          answer: 0,
          explain: "الصبر والتوكل والعفو.",
        },
      },
      {
        title: "مدخل التزكية",
        body: String.raw`الإيمان والغيب، الإيمان والعلم، الإيمان والفلسفة، الإيمان وعمارة الأرض.`,
        checkpoint: {
          q: "مدخل التزكية يربط الإيمان ب:",
          options: ["العلم", "المال", "القوة", "السلطة"],
          answer: 0,
          explain: "العلم والعمل.",
        },
      },
      {
        title: "مدخل الاقتداء",
        body: String.raw`بعثة الرسول ﷺ، الدعوة السرية والجهرية، صلح الحديبية، فتح مكة، عثمان بن عفان.`,
        checkpoint: {
          q: "صلح الحديبية كان:",
          options: ["هدنة", "حرب", "فتح", "هجرة"],
          answer: 0,
          explain: "هدنة بين المسلمين وقريش.",
        },
      },
      {
        title: "مدخل الاستجابة",
        body: String.raw`فقه الأسرة: الزواج، الطلاق، رعاية الأطفال، الأسرة نواة المجتمع.`,
        checkpoint: {
          q: "الزواج في الإسلام:",
          options: ["عقد وميثاق", "تجارة", "لعبة", "عادة"],
          answer: 0,
          explain: "عقد وميثاق غليظ.",
        },
      },
      {
        title: "مدخل القسط",
        body: String.raw`حق الله، حق النفس، حق الغير، حق البيئة.`,
        checkpoint: {
          q: "حق البيئة يتطلب:",
          options: ["الاعتدال", "الإسراف", "التلوث", "الإهمال"],
          answer: 0,
          explain: "التوسط والاعتدال.",
        },
      },
      {
        title: "مدخل الحكمة",
        body: String.raw`الكفاءة والاستحقاق، العفو والتسامح، وقاية المجتمع، السبعة الذين يظلهم الله.`,
        checkpoint: {
          q: "السبعة الذين يظلهم الله include:",
          options: ["الإمام العادل", "الغني", "القوي", "الشجاع"],
          answer: 0,
          explain: "الإمام العادل among them.",
        },
      },
    ],
    extra: [
      {
        q: "التربية الإسلامية تهدف إلى:",
        options: ["تكوين Muslim واعٍ", "الحفظ فقط", "العلم فقط", "القوة"],
        answer: 0,
        explain: "تكوين إنسان مسلم واع.",
      },
    ],
    videos: [
      {
        title: { fr: "سورة يوسف", ar: "سورة يوسف", dar: "سورة يوسف" },
        url: "https://www.youtube.com/results?search_query=سورة+يوسف+تفسير",
      },
      {
        title: { fr: "مدخل التزكية", ar: "مدخل التزكية", dar: "مدخل التزكية" },
        url: "https://www.youtube.com/results?search_query=مدخل+التزكية",
      },
      {
        title: { fr: "مدخل الاقتداء", ar: "مدخل الاقتداء", dar: "مدخل الاقتداء" },
        url: "https://www.youtube.com/results?search_query=مدخل+الاقتداء",
      },
      {
        title: { fr: "مدخل الاستجابة", ar: "مدخل الاستجابة", dar: "مدخل الاستجابة" },
        url: "https://www.youtube.com/results?search_query=مدخل+الاستجابة",
      },
      {
        title: { fr: "مدخل القسط", ar: "مدخل القسط", dar: "مدخل القسط" },
        url: "https://www.youtube.com/results?search_query=مدخل+القسط",
      },
      {
        title: { fr: "مدخل الحكمة", ar: "مدخل الحكمة", dar: "مدخل الحكمة" },
        url: "https://www.youtube.com/results?search_query=مدخل+الحكمة",
      },
    ],
  },
  {
    slug: "islamique-2bac",
    subject: "islamique",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: { fr: "التربية الإسلامية 2ème année", ar: "التربية الإسلامية 2ème année", dar: "Islamique 2bac" },
    summary: { fr: "سورة يس، مدخل التزكية، الاقتداء، الاستجابة، القسط، الحكمة.", ar: "سورة يس، مدخل التزكية، الاقتداء، الاستجابة، القسط، الحكمة.", dar: "Islamique 2bac" },
    minutes: 8,
    chunks: [
      {
        title: "سورة يس",
        body: String.raw`حفظ وتفسير سورة يس، واستنباط القيم والأحكام.`,
        checkpoint: {
          q: "سورة يس تُسمى:",
          options: ["قلب القرآن", "سورة النور", "سورة الملك", "سورة الرحمن"],
          answer: 0,
          explain: "قلب القرآن.",
        },
      },
      {
        title: "مدخل التزكية",
        body: String.raw`التوحيد والحرية، الإلحاد بين الوهم والحقيقة، النظر والتفكر، القرآن منهاج حياة.`,
        checkpoint: {
          q: "التوحيد يعني:",
          options: ["وحدانية الله", "الشرك", "الإلحاد", "التشكيك"],
          answer: 0,
          explain: "وحدانية الله.",
        },
      },
      {
        title: "مدخل الاقتداء",
        body: String.raw`إكمال الدين ووفاة الرسول ﷺ، الرسول ﷺ نموذج الكمال، علي كرم الله وجهه، واجبنا نحو الرسول ﷺ.`,
        checkpoint: {
          q: "إكمال الدين تم في:",
          options: ["حجة الوداع", "الهجرة", "البعثة", "الفتح"],
          answer: 0,
          explain: "حجة الوداع.",
        },
      },
      {
        title: "مدخل الاستجابة",
        body: String.raw`الخصائص العامة للشريعة، مقاصد الشريعة، الاجتهاد والتجديد، ضوابط فهم النص.`,
        checkpoint: {
          q: "مقاصد الشريعة تهدف إلى:",
          options: ["حفظ الضروريات", "التجارة", "القوة", "السلطة"],
          answer: 0,
          explain: "حفظ الضروريات الخمس.",
        },
      },
      {
        title: "مدخل القسط",
        body: String.raw`خطبة حجة الوداع وحقوق الإنسان، الإسلام وحرية الاعتقاد، التوسط والاعتدال، الاستقامة والصلاح.`,
        checkpoint: {
          q: "الوسطية تعني:",
          options: ["الاعتدال", "التطرف", "الإفراط", "التفريط"],
          answer: 0,
          explain: "الاعتدال.",
        },
      },
      {
        title: "مدخل الحكمة",
        body: String.raw`التصور الإسلامي للحرية، الرحمة والرفق، بناء الحضارة، يسر الإسلام.`,
        checkpoint: {
          q: "يسر الإسلام means:",
          options: ["سهولة الأحكام", "صعوبة الأحكام", "تعقيد الأحكام", "إلغاء الأحكام"],
          answer: 0,
          explain: "سهولة الأحكام.",
        },
      },
    ],
    extra: [
      {
        q: "سورة يس تُقرأ often for:",
        options: ["ال dying", "السفر", "التجارة", "الحرب"],
        answer: 0,
        explain: "لدى المحتضر.",
      },
    ],
    videos: [
      {
        title: { fr: "سورة يس", ar: "سورة يس", dar: "سورة يس" },
        url: "https://www.youtube.com/results?search_query=سورة+يس+تفسير",
      },
      {
        title: { fr: "مدخل التزكية", ar: "مدخل التزكية", dar: "مدخل التزكية" },
        url: "https://www.youtube.com/results?search_query=مدخل+التزكية+2bac",
      },
      {
        title: { fr: "مدخل الاقتداء", ar: "مدخل الاقتداء", dar: "مدخل الاقتداء" },
        url: "https://www.youtube.com/results?search_query=مدخل+الاقتداء+2bac",
      },
      {
        title: { fr: "مدخل الاستجابة", ar: "مدخل الاستجابة", dar: "مدخل الاستجابة" },
        url: "https://www.youtube.com/results?search_query=مدخل+الاستجابة+2bac",
      },
      {
        title: { fr: "مدخل القسط", ar: "مدخل القسط", dar: "مدخل القسط" },
        url: "https://www.youtube.com/results?search_query=مدخل+القسط+2bac",
      },
      {
        title: { fr: "مدخل الحكمة", ar: "مدخل الحكمة", dar: "مدخل الحكمة" },
        url: "https://www.youtube.com/results?search_query=مدخل+الحكمة+2bac",
      },
    ],
  },
];