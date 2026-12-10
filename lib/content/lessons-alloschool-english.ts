import type { Lesson } from "../types";

// English 2ème Bac: the ten units of the AlloSchool / national syllabus.
// English content stays 100 % English, in both interface languages.
const T = (en: string) => ({ fr: en, ar: en });

export const LESSONS_ALLOSCHOOL_ENGLISH: Lesson[] = [
  {
    slug: "en-2bac-unit1-youth",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 1: Youth — Potential and Challenges"),
    summary: T("Vocabulary on youth, functions for opinions, gerund and infinitive, describing a person."),
    minutes: 7,
    module: "Unit 1 - Youth",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: potential, challenge, ambition, opportunity, unemployment, skill, volunteer, self-confidence. Functions: expressing opinions (In my view…, I believe that…), agreeing (I couldn't agree more), disagreeing (I'm afraid I don't agree). Use these phrases to discuss the situation of young people in Morocco.",
        checkpoint: {
          q: "Which phrase expresses disagreement?",
          options: ["I couldn't agree more.", "I'm afraid I don't agree.", "In my view…", "I believe that…"],
          answer: 1,
          explain: "«I'm afraid I don't agree» introduces a polite disagreement.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Gerund or infinitive: after prepositions and as a subject use the -ing form (Learning a trade is useful; interested in starting a business). After want, decide, hope, plan use the infinitive (She decided to study). Writing: describe a person with a topic sentence, physical and moral qualities, examples, and a conclusion.",
        checkpoint: {
          q: "Choose the correct sentence.",
          options: ["She decided studying medicine.", "She decided to study medicine.", "She decided study medicine.", "She decided studies medicine."],
          answer: 1,
          explain: "«Decide» is followed by the infinitive: decided to study.",
        },
      },
    ],
    extra: [
      {
        q: "«I am interested in ___ a business.»",
        options: ["start", "to start", "starting", "started"],
        answer: 2,
        explain: "After the preposition «in» we use the gerund.",
      },
    ],
  },
  {
    slug: "en-2bac-unit2-humour",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 2: Humour"),
    summary: T("Humour vocabulary, asking for clarification, modals, and writing a funny story."),
    minutes: 7,
    module: "Unit 2 - Humour",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: joke, laughter, comedian, satire, irony, punchline, audience, sense of humour. Functions: expressing lack of understanding (I don't quite follow you; Sorry, I didn't get that) and asking for clarification (Could you explain what you mean? What do you mean by…?).",
        checkpoint: {
          q: "Which phrase asks for clarification?",
          options: ["Could you explain what you mean?", "That's hilarious.", "I couldn't agree more.", "See you later."],
          answer: 0,
          explain: "«Could you explain what you mean?» asks for clarification.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Modals: can, could, may, might, must, should, ought to, had better. They express ability, permission, obligation, advice and possibility. Use modal + base verb (You should tell the truth; It might rain). Writing a funny story: set the scene, build the action, use direct speech, and end with a surprising punchline.",
        checkpoint: {
          q: "Which sentence gives advice?",
          options: ["You must be tired.", "You should apologise.", "You can swim.", "It may rain."],
          answer: 1,
          explain: "«Should» expresses advice.",
        },
      },
    ],
    extra: [
      {
        q: "«You ___ see a doctor; you look ill.» (advice)",
        options: ["can", "should", "may", "might"],
        answer: 1,
        explain: "Advice uses «should».",
      },
    ],
  },
  {
    slug: "en-2bac-unit3-education",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 3: Education"),
    summary: T("Education vocabulary, expressing purpose, past perfect, and a narrative paragraph."),
    minutes: 7,
    module: "Unit 3 - Education",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: curriculum, literacy, dropout, scholarship, vocational training, higher education, syllabus, enrolment. Functions: expressing purpose with to, in order to, so as to, so that, and for + noun (She studies hard to get a scholarship; so that she can help her family).",
        checkpoint: {
          q: "Which phrase expresses purpose?",
          options: ["in order to", "however", "although", "because of"],
          answer: 0,
          explain: "«In order to» introduces a purpose.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Past perfect: had + past participle for an action completed before another past action (She had finished school before she moved). Writing a narrative paragraph: use time markers (first, then, afterwards, finally), the past simple for events, and the past perfect for background.",
        checkpoint: {
          q: "«When I arrived, the class ___ .»",
          options: ["already started", "had already started", "has started", "starts"],
          answer: 1,
          explain: "The past perfect shows the action happened before «arrived».",
        },
      },
    ],
    extra: [
      {
        q: "«He trained hard ___ become a teacher.»",
        options: ["so that", "in order to", "because", "although"],
        answer: 1,
        explain: "Before a verb, purpose uses «in order to».",
      },
    ],
  },
  {
    slug: "en-2bac-unit4-sustainable",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 4: Sustainable Development"),
    summary: T("Environment vocabulary, cause and effect, future forms, and civil society in Morocco."),
    minutes: 7,
    module: "Unit 4 - Sustainable development",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: sustainability, renewable energy, pollution, waste, recycling, drought, biodiversity, civil society. Functions: cause and effect (because, since, as, due to, therefore, as a result, consequently). Example: Deforestation causes soil erosion, therefore floods become more frequent.",
        checkpoint: {
          q: "Which word introduces a result?",
          options: ["because", "since", "therefore", "due to"],
          answer: 2,
          explain: "«Therefore» introduces a consequence.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Future simple (will) for predictions and promises; future perfect (will have + past participle) for actions completed before a future time (By 2030, the city will have built a recycling plant). Writing: a paragraph on a local environmental project with a topic sentence, two examples and a recommendation.",
        checkpoint: {
          q: "«By next year, they ___ the new dam.»",
          options: ["will build", "will have built", "built", "are building"],
          answer: 1,
          explain: "«By + future time» takes the future perfect.",
        },
      },
    ],
    extra: [
      {
        q: "«___ the heavy rain, the match was cancelled.»",
        options: ["Because", "Due to", "Therefore", "So"],
        answer: 1,
        explain: "«Due to» is followed by a noun phrase.",
      },
    ],
  },
  {
    slug: "en-2bac-unit5-women",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 5: Women and Power"),
    summary: T("Vocabulary on gender and power, addition and concession, the passive voice."),
    minutes: 7,
    module: "Unit 5 - Women and Power",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: empowerment, equality, leadership, stereotype, discrimination, glass ceiling, rights, achievement. Functions: addition (moreover, in addition, furthermore, besides) and concession (although, though, even though, however, despite + noun). Example: Although women face obstacles, they hold key positions.",
        checkpoint: {
          q: "Which word introduces a concession?",
          options: ["moreover", "although", "besides", "furthermore"],
          answer: 1,
          explain: "«Although» introduces a concession.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Passive voice: be + past participle, used when the action matters more than the doer (The law was passed in 2004; Women are given equal opportunities). Writing: an opinion paragraph on women's leadership with a clear thesis, two arguments and a conclusion.",
        checkpoint: {
          q: "«The report ___ by the minister yesterday.»",
          options: ["presented", "was presented", "is presenting", "presents"],
          answer: 1,
          explain: "Past passive: was + past participle.",
        },
      },
    ],
    extra: [
      {
        q: "«___ the difficulties, she succeeded.»",
        options: ["Despite", "Although", "Moreover", "Because"],
        answer: 0,
        explain: "«Despite» is followed by a noun phrase.",
      },
    ],
  },
  {
    slug: "en-2bac-unit6-culture",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 6: Culture"),
    summary: T("Culture vocabulary, defining, apologising and complaining, relative clauses."),
    minutes: 7,
    module: "Unit 6 - Culture",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: heritage, tradition, identity, custom, festival, crafts, cultural diversity, values. Functions: defining (is a…, refers to…, means…), apologising (I'm sorry for…, I apologise for…, I'm afraid…), complaining (I'm not satisfied with…, I'd like to complain about…).",
        checkpoint: {
          q: "Which phrase makes a complaint?",
          options: ["I'd like to complain about the service.", "It refers to a tradition.", "I'm sorry for the delay.", "It means heritage."],
          answer: 0,
          explain: "«I'd like to complain about…» is a complaint.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Relative clauses: who (people), which (things), where (places), whose (possession), that (defining). Defining clauses give necessary information; non-defining clauses add extra information between commas. Writing: describe a Moroccan festival using relative clauses.",
        checkpoint: {
          q: "«The festival, ___ takes place in Imilchil, attracts many visitors.»",
          options: ["who", "which", "whose", "where"],
          answer: 1,
          explain: "«Which» refers to a thing (the festival).",
        },
      },
    ],
    extra: [
      {
        q: "«The artist ___ paintings I admire lives in Asilah.»",
        options: ["who", "which", "whose", "where"],
        answer: 2,
        explain: "«Whose» shows possession.",
      },
    ],
  },
  {
    slug: "en-2bac-unit7-citizenship",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 7: Citizenship"),
    summary: T("Citizenship vocabulary, asking and giving advice, reported speech."),
    minutes: 7,
    module: "Unit 7 - Citizenship",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: citizen, duty, right, volunteer, solidarity, community, election, association. Functions: asking for advice (What should I do? Could you give me some advice?) and giving advice (You'd better…, If I were you, I would…, Why don't you…?).",
        checkpoint: {
          q: "Which phrase gives advice?",
          options: ["What should I do?", "If I were you, I would volunteer.", "I am a citizen.", "Could you help me?"],
          answer: 1,
          explain: "«If I were you, I would…» gives advice.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Reported speech: move the tense back (present → past, past → past perfect, will → would), change pronouns and time markers (now → then, today → that day). Say + clause; tell + person + clause. Writing: a short report on a citizenship club.",
        checkpoint: {
          q: "«I will help.» → He said he ___ help.",
          options: ["will", "would", "can", "does"],
          answer: 1,
          explain: "«Will» becomes «would» in reported speech.",
        },
      },
    ],
    extra: [
      {
        q: "«She said she ___ busy that day.»",
        options: ["is", "was", "will be", "has been"],
        answer: 1,
        explain: "Present becomes past in reported speech.",
      },
    ],
  },
  {
    slug: "en-2bac-unit8-organizations",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 8: International Organizations"),
    summary: T("Organization vocabulary, reacting to news, conditionals and acronyms."),
    minutes: 7,
    module: "Unit 8 - International Organizations",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: organization, agency, humanitarian aid, peacekeeping, fund, treaty, member state, mission. Acronyms: UN, UNESCO, WHO, UNICEF, FAO, IMF, World Bank, WTO, Red Cross. Functions: responding to good news (That's great! I'm delighted) and bad news (I'm sorry to hear that; That's a pity).",
        checkpoint: {
          q: "WHO deals with:",
          options: ["world health", "world trade", "education", "agriculture"],
          answer: 0,
          explain: "WHO is the World Health Organization.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Conditionals: type 1 (If + present, will) for real possibilities; type 2 (If + past, would) for unreal present; type 3 (If + had + past participle, would have) for unreal past. Writing: present an international organization (aims, actions, impact) in three short paragraphs.",
        checkpoint: {
          q: "«If the UN ___ more funds, it would help more refugees.»",
          options: ["has", "had", "will have", "would have"],
          answer: 1,
          explain: "Type 2 conditional uses the past simple in the if-clause.",
        },
      },
    ],
    extra: [
      {
        q: "UNICEF works mainly for:",
        options: ["children", "trade", "oil", "banks"],
        answer: 0,
        explain: "UNICEF defends children's rights.",
      },
    ],
  },
  {
    slug: "en-2bac-unit9-science",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 9: Science and Technology"),
    summary: T("Technology vocabulary, certainty and uncertainty, conditionals and wish."),
    minutes: 7,
    module: "Unit 9 - Science and Technology",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: device, invention, research, artificial intelligence, privacy, social media, innovation, digital divide. Functions: expressing certainty (I'm sure, definitely, certainly) and uncertainty (I'm not sure, perhaps, it may be, probably).",
        checkpoint: {
          q: "Which phrase expresses uncertainty?",
          options: ["I'm certain that…", "It may be true.", "Definitely.", "I'm sure."],
          answer: 1,
          explain: "«It may be true» expresses uncertainty.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Conditionals and wish: I wish + past simple for a present wish (I wish I had more time), I wish + past perfect for regret (I wish I had studied harder), I wish + would for a complaint. Writing: advantages and disadvantages of the mobile phone, with linking words and a balanced conclusion.",
        checkpoint: {
          q: "«I wish I ___ more time to practise.»",
          options: ["have", "had", "will have", "am having"],
          answer: 1,
          explain: "A present wish uses the past simple.",
        },
      },
    ],
    extra: [
      {
        q: "«I wish I ___ harder for the exam.» (regret)",
        options: ["studied", "had studied", "study", "will study"],
        answer: 1,
        explain: "Regret about the past uses the past perfect.",
      },
    ],
  },
  {
    slug: "en-2bac-unit10-braindrain",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt", "eco", "lettres"],
    title: T("Unit 10: Brain Drain"),
    summary: T("Migration vocabulary, expressing regret, relative pronouns, argumentative essay."),
    minutes: 7,
    module: "Unit 10 - Brain Drain",
    chunks: [
      {
        title: "Vocabulary and functions",
        body: "Key words: brain drain, emigration, qualifications, remittances, opportunity, shortage, skilled workers, return migration. Functions: expressing regret (I regret not trying; I should have stayed; If only I had known; I wish I had applied earlier).",
        checkpoint: {
          q: "Which phrase expresses regret?",
          options: ["I should have stayed.", "I will stay.", "I am staying.", "I may stay."],
          answer: 0,
          explain: "«Should have + past participle» expresses regret.",
        },
      },
      {
        title: "Grammar and writing",
        body: "Relative pronouns: who, whom, which, that, whose, where, when. Use defining clauses without commas and non-defining clauses with commas. Argumentative essay: introduction with thesis, two body paragraphs (for and against, or two arguments), refutation, and a conclusion. Use linking words: firstly, moreover, however, in conclusion.",
        checkpoint: {
          q: "An argumentative essay must contain:",
          options: ["a thesis statement", "a dialogue only", "a poem", "a shopping list"],
          answer: 0,
          explain: "The thesis states the writer's position.",
        },
      },
    ],
    extra: [
      {
        q: "«This is the engineer ___ designed the bridge.»",
        options: ["which", "who", "whose", "where"],
        answer: 1,
        explain: "«Who» refers to a person as subject.",
      },
    ],
  },
];
