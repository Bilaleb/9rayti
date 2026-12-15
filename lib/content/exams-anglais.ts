import type { MockExam } from "../types";

// Examen National — Anglais (2ème Bac Sciences Expérimentales PC / SVT)
// 2022 / 2023 / 2024 — 40 points: Comprehension 15, Language 15, Writing 10.
export const ANGLAIS_NATIONAL_EXAMS: MockExam[] = [
  {
    id: "anglais-national-2024",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Anglais · Examen National 2024 — 2ème Bac (PC / SVT)",
      ar: "الإنجليزية · الامتحان الوطني 2024 — الثانية باك (مسالك علمية)",
      dar: "Anglais · Examen National 2024 — 2ème Bac (PC / SVT)",
    },
    titleAr: "الإنجليزية · الامتحان الوطني 2024 — الدورة العادية (المسالك العلمية)",
    durationMin: 120,
    totalPoints: 40,
    instructionsFr:
      "Durée : 2 heures — 40 points.\n**Conseils :** lisez le texte une première fois pour comprendre le thème general, puis relisez-le en cherchant les mots cles pour chaque question. En comprehension, justifiez toujours les reponses True/False par une citation du texte. En language, verifiez le temps du verbe, le sujet et le sens de la phrase avant de repondre. En writing, respectez le nombre de mots demande, organisez votre texte en paragraphes et relisez-vous pour corriger les fautes.",
    instructionsAr:
      "المدة: ساعتان — 40 نقطة.\n**نصائح دراسية:** اقرأ النص مرة أولى لفهم الموضوع العام، ثم أعد قراءته محدداً الكلمات المفتاحية لكل سؤال. في الفهم، برّر دائماً إجاباتك بصحيح أو خطأ باقتباس من النص. في اللغة، تحقق من زمن الفعل والفاعل ومعنى الجملة قبل الإجابة. في التعبير الكتابي، احترم عدد الكلمات المطلوب، ونظّم نصك في فقرات، ثم راجع أخطاءك اللغوية.",
    questions: [
      {
        points: 15,
        prompt: `**I. COMPREHENSION (15 points)**

**Read the following text carefully and answer the questions:**

**Green Ideas, Bright Future**

Across Morocco, young people are increasingly aware that protecting the environment is not only a duty but also a source of opportunity. In Casablanca, two engineering students, Salma and Youssef, designed a cheap solar dryer that helps small farmers dry fruit and vegetables without losing their quality. With a small grant from a local incubator, they tested their prototype in the Souss region. Today, more than thirty farms use it, and the students plan to create jobs for young technicians.

Their success is part of a wider movement. Many Moroccan universities now offer courses in renewable energy, recycling and sustainable agriculture. In addition, some schools have launched “green clubs” where pupils plant trees, reduce plastic waste and organise campaigns in their neighbourhoods. Teachers say these activities make students more responsible and improve their teamwork.

However, young innovators still face difficulties. They often lack money, access to modern equipment and clear information about legal procedures. “The first months were really hard,” says Salma. “We had a good idea, but nobody wanted to lend us money because we were young and unknown.” To overcome these obstacles, the students presented their project at a national competition and won a prize that allowed them to continue.

Experts believe that supporting youth innovation is essential for the country’s sustainable development. They recommend partnerships between universities, private companies and the state, so that creative ideas can move from the classroom to the real world.

**A. Are these statements True or False? Justify your answers from the text. (6 points)**
1. Salma and Youssef bought their solar dryer from a foreign company. (1,5 pt)
2. More than thirty farms already use the students’ invention. (1,5 pt)
3. Young innovators always find enough money and information without any difficulty. (1,5 pt)
4. The students won a prize at a national competition. (1,5 pt)

**B. Answer the following questions from the text. (4,5 points)**
1. How does the solar dryer help small farmers? (1,5 pt)
2. What activities do the “green clubs” organise? (1,5 pt)
3. Why do experts recommend partnerships between universities, companies and the state? (1,5 pt)

**C. Complete the following sentences from the text. (2 points)**
1. Many Moroccan universities offer courses in ... (1 pt)
2. The prize allowed the students to ... (1 pt)

**D. Find in the text words or phrases that mean nearly the same as: (1,5 point)**
1. “not expensive” (paragraph 1) (0,75 pt)
2. “problems or difficulties” (paragraph 3) (0,75 pt)

**E. Which of the following titles best summarises the text? (1 point)**
a. The Dangers of Solar Energy
b. Youth Innovation for a Greener Future
c. How to Buy a Farm in Souss`,
        solution: `**Corrigé officiel — I. COMPREHENSION (15 points)**

**A. True or False + justification (4 × 1,5 = 6 points)**
1. **False.** “two engineering students, Salma and Youssef, designed a cheap solar dryer” — they designed it themselves, they did not buy it. (0,5 pt for False + 1 pt for correct justification)
2. **True.** “Today, more than thirty farms use it.”
3. **False.** “They often lack money, access to modern equipment and clear information about legal procedures.”
4. **True.** “the students presented their project at a national competition and won a prize”.

**B. Wh-questions (3 × 1,5 = 4,5 points)**
1. It helps small farmers to dry fruit and vegetables without losing their quality.
2. They plant trees, reduce plastic waste and organise campaigns in their neighbourhoods. (any two activities accepted)
3. Because supporting youth innovation is essential for the country's sustainable development / to help creative ideas move from the classroom to the real world.

**C. Sentence completion (2 × 1 = 2 points)**
1. ... renewable energy, recycling and sustainable agriculture.
2. ... continue (their project).

**D. Synonyms (2 × 0,75 = 1,5 point)**
1. cheap
2. obstacles (also accepted: difficulties)

**E. Best title (1 point)**
b. Youth Innovation for a Greener Future`,
      },
      {
        points: 15,
        prompt: `**II. LANGUAGE (15 points)**

**A. Fill in the blanks with the appropriate word from the list: (3 points)**
*awareness — overcome — sustainable*
1. Schools should raise students’ ______ of environmental issues. (1 pt)
2. Young people need support to ______ the difficulties they face. (1 pt)
3. Solar energy is a ______ solution that protects natural resources. (1 pt)

**B. Put the words in brackets in the correct form (word formation): (3 points)**
1. The ______ (create) of new jobs is a priority for the government. (1 pt)
2. Their project was very ______ (success); it attracted many farmers. (1 pt)
3. We must take action to protect the environment from ______ (pollute). (1 pt)

**C. Put the verbs in brackets in the correct tense: (3 points)**
1. By the time the competition started, the students ______ (finish) their prototype. (1 pt)
2. By 2030, Morocco ______ (build) several new solar plants. (1 pt)
3. If we ______ (reduce) plastic waste, we would protect the oceans. (1 pt)

**D. Rewrite the following sentences as indicated: (3 points)**
1. “We want to help farmers,” Salma said. (Reported speech) (1,5 pt)
   Salma said that ...
2. People use solar dryers to preserve fruit and vegetables. (Passive voice) (1,5 pt)
   Solar dryers ...

**E. Choose the correct linking word to complete each sentence: (1,5 point)**
1. ______ they were young, the students did not give up. (Although / Because of) (0,75 pt)
2. The project failed ______ a lack of money. (because of / so that) (0,75 pt)

**F. Choose the most appropriate response for each communicative situation: (1,5 point)**
1. “Do you think young people can solve environmental problems?” — “______”
   a. I’m certain they can. b. I’m sorry to hear that. c. It’s none of my business. (0,5 pt)
2. “I’m sorry I forgot to bring your book.” — “______”
   a. That’s all right. b. I’m certain of it. c. How exciting! (0,5 pt)
3. You want to complain about a delayed order. Which sentence is appropriate?
   a. I would like to complain about the delay in the delivery. b. I’m not sure it is a good idea. c. How nice of you! (0,5 pt)`,
        solution: `**Corrigé officiel — II. LANGUAGE (15 points)**

**A. Gap-fill (3 × 1 = 3 points)**
1. awareness
2. overcome
3. sustainable

**B. Word formation (3 × 1 = 3 points)**
1. creation
2. successful
3. pollution

**C. Verb tenses (3 × 1 = 3 points)**
1. had finished (Past Perfect: the action finished before another past action)
2. will have built (Future Perfect: action completed before a point in the future)
3. reduced (Second Conditional: If + Past Simple, would + infinitive)

**D. Rewriting (2 × 1,5 = 3 points)**
1. Salma said that they wanted to help farmers. (0,5 pt for “that” + pronoun change “we” → “they”; 0,5 pt for “want” → “wanted”; 0,5 pt for correct word order.)
2. Solar dryers are used to preserve fruit and vegetables. (0,5 pt for “are”; 0,5 pt for past participle “used”; 0,5 pt for keeping “to preserve fruit and vegetables”.)

**E. Linking words (2 × 0,75 = 1,5 point)**
1. Although
2. because of

**F. Communicative functions (3 × 0,5 = 1,5 point)**
1. a. I’m certain they can. (expressing certainty)
2. a. That’s all right. (apologising / responding to an apology)
3. a. I would like to complain about the delay in the delivery. (complaining)`,
      },
      {
        points: 10,
        prompt: `**III. WRITING (10 points)**

**Task 1: Guided email (4 points)**
Your English friend Amy wants to know about an environmental project you did at your school. Write an email using the notes below.

*From:* [your name]
*To:* Amy
*Subject:* Our school environmental project

Dear Amy,
How are you? I want to tell you about a great project we did at school.
- Name of the project: ...
- What we did: ...
- Results: ...
- Invitation: ...
Write back soon!
Best wishes,
[your name]

**Task 2: Argumentative essay (6 points)**
Some people think that technology helps young people to learn, create and be open-minded. Others believe it isolates them and reduces real communication. Write a short essay (80–100 words) in which you give your opinion, with at least two arguments and examples.`,
        solution: `**Corrigé officiel — III. WRITING (10 points)**

**Global barème — Writing (10 points):**
- Task 1: content/notes (2 pts) + language/grammar (1,5 pt) + mechanics/presentation (0,5 pt) = 4 points.
- Task 2: relevance and ideas (2 pts) + organization and coherence (2 pts) + language accuracy (1,5 pt) + mechanics/spelling (0,5 pt) = 6 points.

**Task 1 — Model email (4 points)**
Dear Amy,
How are you? I want to tell you about a great project we did at school.
- Name of the project: “Our Green School”.
- What we did: we planted twenty trees in the school garden, collected plastic bottles and organised a clean-up day in our neighbourhood.
- Results: our school became cleaner, and we collected money to buy new bins.
- Invitation: would you like to join our next activity? We will organise a workshop on recycling next month.
Write back soon!
Best wishes,
[your name]

**Task 2 — Model essay (6 points)**

*Technology and young people: connection or isolation?*

Nowadays, technology is part of young people's daily lives, and people disagree about its effects. In my opinion, technology is mainly useful if it is used wisely.

First, technology helps young people to learn and create. For example, students can watch lessons online, do research quickly and learn new skills such as programming or design. Social media also allows them to share ideas and discover other cultures.

However, technology can isolate young people when they spend too much time on screens. Some teenagers prefer chatting online to talking with their families, which weakens real communication. Therefore, parents and schools should teach young people to balance online and offline activities.

To conclude, technology is a powerful tool that can open doors for youth, but it must not replace real human relationships.`,
      },
    ],
  },
  {
    id: "anglais-national-2023",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Anglais · Examen National 2023 — 2ème Bac (PC / SVT)",
      ar: "الإنجليزية · الامتحان الوطني 2023 — الثانية باك (مسالك علمية)",
      dar: "Anglais · Examen National 2023 — 2ème Bac (PC / SVT)",
    },
    titleAr: "الإنجليزية · الامتحان الوطني 2023 — الدورة العادية (المسالك العلمية)",
    durationMin: 120,
    totalPoints: 40,
    instructionsFr:
      "Durée : 2 heures — 40 points.\n**Conseils :** lisez le texte en entier avant de répondre. Pour les questions True/False, citez la phrase exacte du texte. En language, faites attention aux indices de temps (by the time, by 2030, if...) et à la forme du verbe. En writing, suivez le plan de la tache et gardez 5 minutes pour la relecture.",
    instructionsAr:
      "المدة: ساعتان — 40 نقطة.\n**نصائح دراسية:** اقرأ النص كاملاً قبل الإجابة. في أسئلة صحيح/خطأ، اقتبس الجملة الدقيقة من النص. في اللغة، انتبه إلى مؤشرات الزمن وبنية الفعل. في التعبير الكتابي، اتبع خطة المهمة واحتفظ بخمس دقائق للمراجعة.",
    questions: [
      {
        points: 15,
        prompt: `**I. COMPREHENSION (15 points)**

**Read the following text carefully and answer the questions:**

**Empowering Women through Education**

In many rural villages in Morocco, girls used to stop going to school at an early age. Their families were poor, schools were far away, and some parents thought that education was more useful for boys. In the last decade, this situation has started to change. The government built boarding houses for girls near secondary schools, gave financial support to poor families and trained teachers to encourage girls to stay in class.

Associations also played an important role. In the High Atlas, a local organisation opened a literacy centre for women where they learn reading, writing and basic accounting. “Before, I could not read a medicine box or help my children with their homework,” says Aicha, a mother of three. “Now, I run a small business and I take part in the decisions of my village.”

Moreover, educated women tend to participate more in public life. They vote, join local associations and defend their rights with confidence. For these reasons, many experts consider girls’ education as the most effective investment for development. However, challenges remain: early marriage, distance and poverty still prevent some girls from finishing school. Therefore, the community, schools and families must work together to guarantee equal chances for every child.

**A. Are these statements True or False? Justify your answers from the text. (6 points)**
1. Schools in rural areas were always close to girls’ homes. (1,5 pt)
2. The government gave financial support to poor families. (1,5 pt)
3. Aicha works as a teacher in the literacy centre. (1,5 pt)
4. Experts believe that educating girls is very useful for development. (1,5 pt)

**B. Answer the following questions from the text. (4,5 points)**
1. Why did some parents not send their daughters to school? (1,5 pt)
2. What does Aicha do now? Give two things. (1,5 pt)
3. What factors still stop some girls from finishing school? (1,5 pt)

**C. Complete the following sentences from the text. (2 points)**
1. In the literacy centre, women learn ... (1 pt)
2. Educated women tend to ... (1 pt)

**D. Find in the text words or phrases that mean nearly the same as: (1,5 point)**
1. “a group of people living in the same area” (paragraph 3) (0,75 pt)
2. “to make sure that something happens” (paragraph 3) (0,75 pt)

**E. Which of the following titles best summarises the text? (1 point)**
a. Girls’ Education: A Key to Development
b. How to Build a Boarding House
c. The Daily Life of a Teacher`,
        solution: `**Corrigé officiel — I. COMPREHENSION (15 points)**

**A. True or False + justification (4 × 1,5 = 6 points)**
1. **False.** “schools were far away” — schools were not close to the girls' homes.
2. **True.** “gave financial support to poor families”.
3. **False.** She is a mother who runs a small business and takes part in village decisions; she attends the literacy centre, she does not teach there.
4. **True.** “many experts consider girls' education as the most effective investment for development”.

**B. Wh-questions (3 × 1,5 = 4,5 points)**
1. Because their families were poor, schools were far away, and some parents thought education was more useful for boys.
2. She runs a small business and takes part in the decisions of her village. (Accepted: she can now read and help her children with their homework.)
3. Early marriage, distance and poverty.

**C. Sentence completion (2 × 1 = 2 points)**
1. ... reading, writing and basic accounting.
2. ... participate more in public life.

**D. Synonyms (2 × 0,75 = 1,5 point)**
1. community
2. guarantee

**E. Best title (1 point)**
a. Girls' Education: A Key to Development`,
      },
      {
        points: 15,
        prompt: `**II. LANGUAGE (15 points)**

**A. Fill in the blanks with the correct phrasal verb from the list: (2 points)**
*set up — give up*
1. The association ______ a literacy centre for women last year. (1 pt)
2. Don’t ______; you will succeed if you keep trying. (1 pt)

**B. Fill in the blanks with the correct modal verb: (2 points)**
*must — can*
1. We ______ protect the environment because it is our responsibility. (1 pt)
2. Students ______ borrow books from the school library free of charge. (1 pt)

**C. Put the verb in brackets in the correct form (gerund or infinitive): (2 points)**
1. She is interested in ______ (run) her own business. (1 pt)
2. The teacher encouraged the girls ______ (continue) their studies. (1 pt)

**D. Fill in the blanks with the correct relative pronoun: (2 points)**
1. Aicha is a woman ______ runs a small business. (1 pt)
2. This is the village ______ she lives. (1 pt)

**E. Rewrite the following sentences as indicated: (4 points)**
1. “Did you finish your homework?” She asked me ... (Reported speech) (2 pts)
2. People built a new school in the village last year. (Passive voice) (2 pts)
   A new school ...

**F. Write a suitable response for each communicative situation: (3 points)**
1. You want to ask your teacher for advice about your studies. What do you say? (1,5 pt)
2. You left school early and you regret it. Express your regret. (1,5 pt)`, 
        solution: `**Corrigé officiel — II. LANGUAGE (15 points)**

**A. Phrasal verbs (2 × 1 = 2 points)**
1. set up
2. give up

**B. Modals (2 × 1 = 2 points)**
1. must (strong obligation / duty)
2. can (permission / possibility)

**C. Gerund or infinitive (2 × 1 = 2 points)**
1. running (after the preposition “in”: interested in + -ing)
2. to continue (after “encourage somebody to do something”)

**D. Relative pronouns (2 × 1 = 2 points)**
1. who (refers to a person, subject)
2. where (refers to a place)

**E. Rewriting (2 × 2 = 4 points)**
1. She asked me if/whether I had finished my homework. (0,5 pt for if/whether; 0,5 pt for “I”; 0,5 pt for “had finished”; 0,5 pt for word order.)
2. A new school was built in the village last year. (1 pt for “was built”; 1 pt for keeping the rest correct.)

**F. Communicative functions (2 × 1,5 = 3 points)**
1. Asking for advice — model: “Could you give me some advice about how to study for the exam?” / “What do you think I should do to improve my English?”
2. Expressing regret — model: “I wish I had not left school early.” / “If only I had continued my studies.”`,
      },
      {
        points: 10,
        prompt: `**III. WRITING (10 points)**

**Task 1: Formal email (4 points)**
You saw an advertisement from a local association that needs volunteers to help children with their studies. Write a formal email to the association asking for more information. Use the following notes:
- Introduce yourself (name, school/level).
- Say why you are interested in volunteering.
- Ask two questions (days/hours, training).
- End politely.

**Task 2: Article (6 points)**
Your school magazine asked students to write an article about “The Benefits of Community Service for Young People”. Write a short article (80–100 words) explaining what community service is, why it is important and how it helps students.`, 
        solution: `**Corrigé officiel — III. WRITING (10 points)**

**Global barème — Writing (10 points):**
- Task 1: content/notes (2 pts) + language (1,5 pt) + format and mechanics (0,5 pt) = 4 points.
- Task 2: relevant ideas (2 pts) + organisation (2 pts) + language (1,5 pt) + mechanics (0,5 pt) = 6 points.

**Task 1 — Model email (4 points)**
Dear Sir or Madam,
I am a second-year Baccalaureate student at Ibn Sina High School, and I would like to volunteer with your association. I am interested in helping children with their studies because I believe that education is the key to a better future, and I enjoy teaching and working with young people.
Could you please tell me when the activities take place and how many hours a week volunteers are expected to work? I would also like to know if you offer any training for new volunteers.
I look forward to hearing from you.
Yours faithfully,
[Your name]

**Task 2 — Model article (6 points)**

*The Benefits of Community Service for Young People*

Community service means doing voluntary work to help people in our neighbourhood, such as cleaning public places, visiting old people or helping children with their homework. It is important because it makes our society stronger and more united.

For young people, community service has many benefits. First, it teaches responsibility and teamwork. For example, when students organise a campaign to collect clothes for poor families, they learn how to plan and cooperate. Second, it builds confidence and new skills such as communication and problem-solving.

In conclusion, community service is a valuable experience for every student. It helps others and prepares young people to become active, responsible citizens.`,
      },
    ],
  },
  {
    id: "anglais-national-2022",
    subject: "en",
    levels: ["2bac"],
    tracks: ["sm", "pc", "svt"],
    title: {
      fr: "Anglais · Examen National 2022 — 2ème Bac (PC / SVT)",
      ar: "الإنجليزية · الامتحان الوطني 2022 — الثانية باك (مسالك علمية)",
      dar: "Anglais · Examen National 2022 — 2ème Bac (PC / SVT)",
    },
    titleAr: "الإنجليزية · الامتحان الوطني 2022 — الدورة العادية (المسالك العلمية)",
    durationMin: 120,
    totalPoints: 40,
    instructionsFr:
      "Durée : 2 heures — 40 points.\n**Conseils :** commences par lire les questions avant le texte pour savoir quelles informations chercher. En language, vérifiez le sens de la phrase pour choisir le bon mot ou la bonne structure. En writing, respectez le sujet, le nombre de mots et la structure du texte (introduction, développement, conclusion).",
    instructionsAr:
      "المدة: ساعتان — 40 نقطة.\n**نصائح دراسية:** اقرأ الأسئلة أولاً لتحدد المعلومات المطلوبة، ثم اقرأ النص. في اللغة، تحقق من معنى الجملة لاختيار الكلمة أو البنية الصحيحة. في التعبير الكتابي، احترم الموضوع وعدد الكلمات ونظم النص في مقدمة وعرض وخاتمة.",
    questions: [
      {
        points: 15,
        prompt: `**I. COMPREHENSION (15 points)**

**Read the following text carefully and answer the questions:**

**Bridging the Gap: Brain Drain and Cultural Exchange**

Every year, thousands of Moroccan graduates leave their country to continue their studies or find jobs in Europe, Canada or the Gulf countries. This phenomenon is known as “brain drain”. For many years, it was seen as a serious loss for the country, because the most talented doctors, engineers and researchers developed their careers elsewhere.

Recently, however, some economists have presented a more balanced view. They argue that migration can also bring benefits. For example, graduates who work abroad send money to their families, create business links between their host countries and Morocco, and develop new skills that they can share if they return or work online. In addition, cultural exchange programmes and organisations such as UNESCO encourage cooperation between universities and protect the cultural heritage of each community.

Nevertheless, the problem remains serious. Poor working conditions, low salaries and a lack of opportunities at home push many young people to leave. To reverse the trend, experts suggest investing in scientific research, improving training and offering young researchers fair pay and better projects. As one sociologist put it: “We do not need to close the door; we need to build a bridge that allows people to leave, learn and come back.”

**A. Are these statements True or False? Justify your answers from the text. (6 points)**
1. Brain drain means that unskilled workers leave their country. (1,5 pt)
2. Migrants sometimes create business links between Morocco and their host countries. (1,5 pt)
3. UNESCO encourages cooperation between universities and protects cultural heritage. (1,5 pt)
4. Experts think that the best solution is to close the borders. (1,5 pt)

**B. Answer the following questions from the text. (4,5 points)**
1. Why is brain drain considered a loss for Morocco? (1,5 pt)
2. What are two benefits of migration mentioned by economists? (1,5 pt)
3. What do experts suggest to keep young graduates in Morocco? (1,5 pt)

**C. Complete the following sentences from the text. (2 points)**
1. Poor working conditions, low salaries and a lack of opportunities push many young people to ... (1 pt)
2. Organisations such as UNESCO encourage cooperation between universities and ... (1 pt)

**D. Find in the text words or phrases that mean nearly the same as: (1,5 point)**
1. “a person who studies society” (paragraph 3) (0,75 pt)
2. “to change a situation in the opposite direction” (paragraph 3) (0,75 pt)

**E. Which of the following titles best summarises the text? (1 point)**
a. Brain Drain: A Complex Challenge
b. The History of UNESCO
c. How to Travel Abroad Cheaply`,
        solution: `**Corrigé officiel — I. COMPREHENSION (15 points)**

**A. True or False + justification (4 × 1,5 = 6 points)**
1. **False.** Brain drain concerns “thousands of Moroccan graduates” / “doctors, engineers and researchers”; it is not about unskilled workers.
2. **True.** “create business links between their host countries and Morocco”.
3. **True.** “organisations such as UNESCO encourage cooperation between universities and protect the cultural heritage of each community”.
4. **False.** “We do not need to close the door; we need to build a bridge that allows people to leave, learn and come back.”

**B. Wh-questions (3 × 1,5 = 4,5 points)**
1. Because the most talented doctors, engineers and researchers develop their careers elsewhere.
2. Any two: they send money to their families; they create business links between their host countries and Morocco; they develop new skills that they can share if they return or work online.
3. They suggest investing in scientific research, improving training and offering young researchers fair pay and better projects.

**C. Sentence completion (2 × 1 = 2 points)**
1. ... leave.
2. ... protect the cultural heritage of each community.

**D. Synonyms (2 × 0,75 = 1,5 point)**
1. sociologist
2. reverse

**E. Best title (1 point)**
a. Brain Drain: A Complex Challenge`,
      },
      {
        points: 15,
        prompt: `**II. LANGUAGE (15 points)**

**A. Choose the correct word to complete each collocation: (3 points)**
*make — play — overcome*
1. Young graduates often ______ a difficult choice between staying and leaving. (1 pt)
2. Universities ______ an important role in scientific research. (1 pt)
3. Students must ______ many obstacles before they succeed. (1 pt)

**B. Rewrite the following sentences in reported speech: (3 points)**
1. “I will return to my country after my studies,” Karim told me. (1,5 pt)
   Karim told me that ...
2. “Where did you find this job?” She asked him ... (1,5 pt)

**C. Rewrite the following sentences in the passive voice: (3 points)**
1. People send thousands of graduates abroad every year. (1,5 pt)
   Thousands of graduates ...
2. The government has created new universities. (1,5 pt)
   New universities ...

**D. Rewrite the following sentences as indicated: (3 points)**
1. I don’t have enough money; I can’t travel. (Second Conditional) (1,5 pt)
   If I ...
2. I regret not studying abroad. (I wish ...) (1,5 pt)
   I wish ...

**E. Choose the correct linking word: (1,5 point)**
1. ______ many graduates leave the country, others choose to stay and contribute to development. (Although / Because) (0,75 pt)
2. Governments should invest in research ______ reduce brain drain. (in order to / because of) (0,75 pt)

**F. Communicative functions: (1,5 point)**
1. Your friend says: “I failed my driving test.” Choose the best reaction: (0,5 pt)
   a. I’m sorry to hear that. b. Congratulations! c. It doesn’t matter to me.
2. A classmate says: “Could you clarify what you mean by ‘brain drain’?” This sentence expresses: (0,5 pt)
   a. asking for clarification b. expressing regret c. giving advice
3. Your friend says: “I got a scholarship to study in Canada!” Choose the best reaction: (0,5 pt)
   a. That’s great news! Congratulations! b. I’m sorry to hear that. c. I’m not sure about it.`,
        solution: `**Corrigé officiel — II. LANGUAGE (15 points)**

**A. Collocations (3 × 1 = 3 points)**
1. make (make a choice)
2. play (play a role)
3. overcome (overcome obstacles)

**B. Reported speech (2 × 1,5 = 3 points)**
1. Karim told me that he would return to his country after his studies. (0,5 pt for “he”; 0,5 pt for “would return”; 0,5 pt for the remaining changes.)
2. She asked him where he had found that job. (0,5 pt for “where”; 0,5 pt for “he had found”; 0,5 pt for “that job” and correct order.)

**C. Passive voice (2 × 1,5 = 3 points)**
1. Thousands of graduates are sent abroad every year. (1 pt for “are sent”; 0,5 pt for the rest.)
2. New universities have been created by the government. (1 pt for “have been created”; 0,5 pt for “by the government”.)

**D. Conditionals and wish (2 × 1,5 = 3 points)**
1. If I had enough money, I could/would travel. (0,75 pt for “had”; 0,75 pt for “could/would travel”.)
2. I wish I had studied abroad. (0,75 pt for “I had studied”; 0,75 pt for correct meaning and form.)

**E. Linking words (2 × 0,75 = 1,5 point)**
1. Although
2. in order to

**F. Communicative functions (3 × 0,5 = 1,5 point)**
1. a. I’m sorry to hear that. (reacting to bad news)
2. a. asking for clarification
3. a. That’s great news! Congratulations! (reacting to good news)`,
      },
      {
        points: 10,
        prompt: `**III. WRITING (10 points)**

**Task 1: Guided email (4 points)**
Your cousin Youssef wants to go abroad after high school, but he is not sure it is a good idea. Write an email to give him advice using the notes:
- Understand his dream and say why it is normal to hesitate.
- Give two pieces of advice (learn the language / choose a good university).
- Remind him to think about returning home.
- End with encouragement.

**Task 2: Argumentative essay (6 points)**
Some people think that brain drain is a loss for the country. Others think that migration of skilled youth can be an opportunity. Write a short essay (80–100 words) giving your opinion, with two arguments and examples.`,
        solution: `**Corrigé officiel — III. WRITING (10 points)**

**Global barème — Writing (10 points):**
- Task 1: content/notes (2 pts) + language (1,5 pt) + mechanics (0,5 pt) = 4 points.
- Task 2: relevant ideas (2 pts) + organisation (2 pts) + language (1,5 pt) + mechanics (0,5 pt) = 6 points.

**Task 1 — Model email (4 points)**
Dear Youssef,
I was happy to receive your email. I understand your dream of studying abroad; it is normal to hesitate before making such an important decision.
First, you should learn the language of the country where you want to study, because good communication is essential for success. Second, choose a university that has a strong programme in your field and check its costs carefully.
Remember also that you can return home after your studies and share your experience. Whatever you decide, I am sure you will do well.
Good luck!
Best wishes,
[Your name]

**Task 2 — Model essay (6 points)**

*Brain drain: a loss or an opportunity?*

Every year, many skilled young people leave their country to study or work abroad. This situation divides opinions. In my view, brain drain is mainly a challenge, but it can become an opportunity if it is well managed.

On the one hand, leaving causes a loss for the country because it costs a lot to train doctors and engineers, and their skills are needed locally. On the other hand, graduates who work abroad can send money to their families, create business links and bring back new knowledge if they return.

In conclusion, the best solution is not to stop young people from leaving, but to improve working conditions and research so that many of them can return and contribute to their country's development.`,
      },
    ],
  },
];
