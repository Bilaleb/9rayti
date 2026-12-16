import type { ExerciseFiliere, ExerciseItem } from "../types";
import { M, buildExercises, type LessonExerciseSpec } from "./exercise-kit";

const EN: ExerciseFiliere[] = ["smA", "smB", "pc", "svt", "se", "sgc", "lettres"];
const L2: ExerciseFiliere[] = ["lettres"];

const specs: LessonExerciseSpec[] = [
  {
    slug: "en-2bac-unit1-youth",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary: youth potential and challenges"),
      statement: M(
String.raw`1. Match each word with its definition: (a) resilience, (b) peer pressure, (c) dropout, (d) empowerment.
2. Complete with the correct word: "Many teenagers face ... from their friends to adopt risky behaviour."
3. Give the opposite of: confident, ambitious, responsible.
4. Use "empowerment" in a meaningful sentence about young people.`
      ),
      hints: [M("Resilience = ability to recover from difficulties; dropout = someone who leaves school early.")],
      solution: M(
String.raw`1. (a) resilience = ability to recover after failure or difficulty; (b) peer pressure = influence of friends of the same age; (c) dropout = a student who leaves school before finishing; (d) empowerment = giving young people confidence and power to act.
2. "Many teenagers face peer pressure from their friends to adopt risky behaviour."
3. Opposite of confident: insecure / shy; ambitious: unambitious; responsible: irresponsible.
4. Example: "Youth empowerment programmes help young people gain the skills and confidence to build their own future."`
      ),
    },
    medium: {
      title: M("Reading comprehension: youth and success"),
      statement: M(
String.raw`Read the passage: "In many countries, young people represent both the greatest asset and the biggest challenge. They have energy, creativity and digital skills, but they also face unemployment, social pressure and a lack of opportunities. Experts believe that success depends not only on talent but on perseverance, education and a supportive environment."
1. What are the strengths of young people mentioned in the text?
2. What difficulties do they face? Give two from the text.
3. According to experts, what does success depend on?
4. Do you agree that a supportive environment is essential for youth? Why?`
      ),
      hints: [M("Look for keywords: energy, creativity, digital skills; difficulties: unemployment, social pressure, lack of opportunities.")],
      solution: M(
String.raw`1. The strengths mentioned are energy, creativity and digital skills.
2. They face unemployment, social pressure and a lack of opportunities.
3. Success depends on perseverance, education and a supportive environment, not only on talent.
4. Personal answer. Example: "Yes, I agree because a supportive family, school and society give young people the confidence, guidance and resources they need to develop their talents."`
      ),
    },
    hard: {
      title: M("Writing: article about youth challenges"),
      statement: M(
String.raw`Your school magazine has asked you to write an article (120-150 words) about the challenges facing Moroccan youth and the role of education in overcoming them.
1. Plan your article (title, introduction, two body paragraphs, conclusion).
2. Propose three key challenges young people face.
3. Suggest two solutions and explain how education can help.
4. Write the article using linking words (firstly, moreover, however, finally).`
      ),
      hints: [M("State the problem, give examples, then propose solutions; end with a call to action or positive outlook.")],
      solution: M(
String.raw`1. Plan: Title "Youth: Facing Challenges, Building the Future". Introduction: the youth are the engine of society but face difficulties. Body 1: main challenges (unemployment, lack of skills, peer pressure). Body 2: solutions (quality education, training, entrepreneurship). Conclusion: education is the key to empowerment.
2. Challenges: unemployment, the gap between school and the job market, social pressure and limited access to training.
3. Solutions: modernise education with practical and digital skills, develop vocational training and support young entrepreneurs. Education helps by transmitting knowledge, critical thinking and self-confidence.
4. Sample: "Firstly, unemployment is a major challenge for Moroccan youth. Moreover, many students lack practical skills. However, education can change this situation: vocational training and digital learning prepare young people for the job market. Finally, with quality education and support, youth can turn challenges into opportunities."`
      ),
    },
  },
  {
    slug: "en-2bac-unit2-humour",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary and grammar: humour"),
      statement: M(
String.raw`1. Match: (a) joke, (b) sarcasm, (c) laugh, (d) laughter.
2. Choose the correct word: "Humour can (releave / relieve) stress."
3. Put in the passive: "People enjoy cartoons." → ...
4. Complete: "A sense of humour helps people ... (get on / get over) difficult situations."`
      ),
      hints: [M("Relieve stress = reduce stress; get over = overcome.")],
      solution: M(
String.raw`1. (a) joke = something said to make people laugh; (b) sarcasm = irony used to criticise; (c) laugh = the act of laughing; (d) laughter = the sound/expression of laughing.
2. "Humour can relieve stress."
3. "Cartoons are enjoyed by people."
4. "A sense of humour helps people get over difficult situations."`
      ),
    },
    medium: {
      title: M("Reading: the benefits of humour"),
      statement: M(
String.raw`Read: "Humour is much more than entertainment. Doctors say that laughter reduces stress hormones and strengthens the immune system. Psychologists add that people with a good sense of humour communicate better, solve conflicts more easily and are often more popular among their colleagues."
1. What are the physical benefits of laughter according to doctors?
2. How does humour help communication?
3. What do psychologists say about people with a good sense of humour?
4. Explain the phrase "more than entertainment".`
      ),
      hints: [M("Find the sentences with 'doctors say' and 'psychologists add'.")],
      solution: M(
String.raw`1. Laughter reduces stress hormones and strengthens the immune system.
2. Humour helps people communicate better and solve conflicts more easily.
3. They say such people are often more popular among their colleagues.
4. Humour has health, social and psychological benefits; it is not only a form of fun or entertainment.`
      ),
    },
    hard: {
      title: M("Writing: a short story or essay on humour"),
      statement: M(
String.raw`Write a paragraph (80-100 words) for a school magazine explaining why humour can be a useful tool in education.
1. Give two reasons why humour helps learning.
2. Give one example from a classroom situation.
3. Use at least two linking words.
4. What limit should teachers respect when using humour?`
      ),
      hints: [M("Reasons: lowers stress, attracts attention; limit: avoid hurting students or mocking serious subjects.")],
      solution: M(
String.raw`1. Humour lowers stress and creates a relaxed atmosphere, so students feel more confident to participate; it also attracts attention and helps memorise information.
2. Example: a teacher explains a difficult grammar rule through a funny mistake made by a famous character, and students remember the rule more easily.
3. Linking words: for example, moreover, finally.
4. Model: "Humour can be a powerful tool in the classroom. First, it reduces stress and makes students feel comfortable. For example, a funny example helps learners remember a difficult rule. Moreover, it attracts attention and makes lessons lively. However, teachers should use humour carefully: it must never mock a student or make fun of serious topics. Finally, used with respect, humour can make learning both effective and enjoyable."`
      ),
    },
  },
  {
    slug: "en-2bac-unit3-education",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary and grammar: education"),
      statement: M(
String.raw`1. Match: (a) curriculum, (b) scholarship, (c) literacy, (d) vocational training.
2. Rewrite in the passive: "The ministry reforms the curriculum every few years."
3. Choose: "She is interested (in / on) studying abroad."
4. Give the noun form of: educate, graduate, train.`
      ),
      hints: [M("Scholarship = money given to a student; literacy = ability to read and write.")],
      solution: M(
String.raw`1. (a) curriculum = all subjects taught in a school; (b) scholarship = financial grant for study; (c) literacy = ability to read and write; (d) vocational training = practical training for a job.
2. "The curriculum is reformed by the ministry every few years."
3. "She is interested in studying abroad."
4. education, graduation (or graduate), training.`
      ),
    },
    medium: {
      title: M("Reading: education and development"),
      statement: M(
String.raw`Read: "Education is widely considered the most powerful driver of development. Each extra year of schooling increases a person's future income and improves health awareness. However, many rural areas still suffer from high dropout rates, especially among girls, because of poverty, distance and early marriage."
1. Why is education called a driver of development? Give two reasons from the text.
2. What are the causes of dropout in rural areas?
3. What is especially worrying about girls' education?
4. Propose one government measure to reduce dropout.`
      ),
      hints: [M("Look for 'increases', 'improves' for benefits; 'poverty, distance, early marriage' for causes.")],
      solution: M(
String.raw`1. Each extra year of schooling increases future income and improves health awareness.
2. Poverty, distance to school and early marriage.
3. Girls' dropout is especially worrying because it limits their autonomy, health and economic opportunities and perpetuates inequality.
4. Measure: build boarding schools/dormitories and offer transport and cash transfer programmes to poor families; provide free school meals and raise awareness among parents.`
      ),
    },
    hard: {
      title: M("Writing: education reform proposal"),
      statement: M(
String.raw`Your school board is looking for proposals to improve the quality of education. Write an essay (120-150 words) proposing two reforms.
1. State the problem clearly in the introduction.
2. Develop two proposals with their expected benefits.
3. Use at least one passive structure and one conditional sentence.
4. Conclude with a recommendation.`
      ),
      hints: [M("Use 'should be reformed', 'could be introduced', 'If schools ... , students will ...'.")],
      solution: M(
String.raw`1. Introduction: "Although school attendance has improved, the quality of learning remains a challenge."
2-3. Model: "Firstly, practical skills should be integrated into the curriculum. If students learn coding, communication and financial literacy, they will be better prepared for the job market. Secondly, teachers should receive regular training in modern teaching methods; as a result, classes would become more interactive and motivating."
4. Conclusion: "In short, a modern curriculum and well-trained teachers are needed to make education a real lever for development." (Passive: "should be integrated", "should be received/trained"; conditional: "If students learn ..., they will ...")`
      ),
    },
  },
  {
    slug: "en-2bac-unit4-sustainable",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary: sustainable development"),
      statement: M(
String.raw`1. Match: (a) renewable energy, (b) carbon footprint, (c) waste sorting, (d) depletion.
2. Complete: "Solar power is a ... source of energy because it never runs out."
3. Form the adjective from: environment, recycle, sustain.
4. Give two examples of actions that reduce the carbon footprint.`
      ),
      hints: [M("Renewable = that can be replaced naturally; depletion = using up resources.")],
      solution: M(
String.raw`1. (a) renewable energy = energy from natural sources that renew themselves; (b) carbon footprint = amount of CO₂ released by an activity; (c) waste sorting = separating rubbish for recycling; (d) depletion = using up a resource until it runs out.
2. "Solar power is a renewable source of energy."
3. environmental (or environmentally friendly), recyclable, sustainable.
4. Walking or cycling instead of driving; saving electricity; reducing meat consumption; planting trees.`
      ),
    },
    medium: {
      title: M("Reading: sustainable development and the environment"),
      statement: M(
String.raw`Read: "Sustainable development means meeting present needs without compromising the ability of future generations to meet theirs. It relies on three pillars: economic growth, social inclusion and environmental protection. In Morocco, projects such as the Noor solar plant and factory wastewater treatment help reconcile growth with environmental protection."
1. Define sustainable development according to the text.
2. What are the three pillars mentioned?
3. Give two Moroccan examples of sustainable projects.
4. Explain how the Noor plant contributes to sustainability.`
      ),
      hints: [M("The definition is in the first sentence; pillars are economic, social and environmental.")],
      solution: M(
String.raw`1. Sustainable development is meeting present needs without compromising the ability of future generations to meet theirs.
2. Economic growth, social inclusion and environmental protection.
3. The Noor solar plant and wastewater treatment in factories.
4. The Noor plant produces clean electricity from sunlight, reduces dependence on fossil fuels and lowers CO₂ emissions, while creating local jobs.`
      ),
    },
    hard: {
      title: M("Writing: sustainable development essay"),
      statement: M(
String.raw`Write an essay (120-150 words) on the topic: "Sustainable development is a necessity, not a choice."
1. Explain the main environmental problems we face.
2. Give two examples of sustainable solutions in Morocco.
3. Discuss how citizens and the state can contribute.
4. Conclude with a personal point of view.`
      ),
      hints: [M("Problems: pollution, water scarcity, climate change; solutions: renewable energy, water management, recycling.")],
      solution: M(
String.raw`1. Problems: pollution, water scarcity, climate change, deforestation and loss of biodiversity.
2. Examples: Noor solar complex and sustainable water management through dams and drip irrigation; recycling projects.
3. The state can adopt laws and invest in clean energy; citizens can save water and electricity, sort waste and prefer public transport.
4. Model: "Our planet faces serious threats such as climate change and water scarcity. Fortunately, Morocco has shown that solutions exist through the Noor solar plant and modern irrigation. However, sustainable development requires everyone's effort: the state must invest in clean energy, and citizens must adopt responsible habits. In my opinion, sustainable development is no longer a choice; it is a duty to protect our future."`
      ),
    },
  },
  {
    slug: "en-2bac-unit5-women",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary and grammar: women and power"),
      statement: M(
String.raw`1. Match: (a) gender equality, (b) leadership, (c) empowerment, (d) discrimination.
2. Change to passive: "Society should support women's rights."
3. Give the female equivalents of: actor, waiter, host.
4. Complete: "Women play a key ... (role / rule) in economic development."`
      ),
      hints: [M("Discrimination = unfair treatment; leadership = ability to lead.")],
      solution: M(
String.raw`1. (a) gender equality = equal rights and opportunities for women and men; (b) leadership = ability to guide and influence others; (c) empowerment = giving power and confidence; (d) discrimination = unfair treatment based on sex, race, etc.
2. "Women's rights should be supported by society."
3. actress, waitress, hostess.
4. "Women play a key role in economic development."`
      ),
    },
    medium: {
      title: M("Reading: women's leadership and rights"),
      statement: M(
String.raw`Read: "Women's participation in decision-making has increased thanks to education and legal reforms. Many countries have adopted quotas to ensure that women are represented in parliament and local councils. Yet women still earn less than men for the same work and do most unpaid domestic work, which limits their opportunities."
1. What factors have increased women's participation in decision-making?
2. What measure have many countries taken?
3. What two inequalities remain?
4. Explain how unpaid domestic work limits women's opportunities.`
      ),
      hints: [M("Look for 'thanks to' and 'quotas'.")],
      solution: M(
String.raw`1. Education and legal reforms.
2. They have adopted quotas to guarantee women's representation in parliament and local councils.
3. Women still earn less than men for equal work and do most unpaid domestic work.
4. Unpaid domestic work takes time and energy, so women have less time for paid work, education, training and politics; this limits their career and leadership opportunities.`
      ),
    },
    hard: {
      title: M("Writing: essay on women's empowerment"),
      statement: M(
String.raw`Write an essay (120-150 words): "Educating girls is the best investment a country can make."
1. Give three benefits of girls' education.
2. Provide an example of a Moroccan or international initiative.
3. Address one obstacle to girls' schooling and propose a solution.
4. End with a strong conclusion.`
      ),
      hints: [M("Benefits: better income, health, participation in decision-making; obstacles: poverty, early marriage, rural distance.")],
      solution: M(
String.raw`1. Educating girls improves family income, health and hygiene, lowers child mortality and encourages women's participation in economic and political life.
2. Example: Morocco's boarding houses (Dar Taliba) help rural girls continue their studies; UNICEF scholarships and the Tayssir cash transfer programme also support girls' education.
3. Obstacle: poverty and early marriage in rural areas. Solution: financial support to families, free transport, boarding houses, raising parents' awareness and enforcing the minimum age of marriage.
4. Model: "Investing in girls' education is the best investment a country can make. Indeed, educated women earn more, raise healthier children and take part in decision-making. For example, boarding houses help rural girls continue their studies. However, poverty and early marriage still push some girls out of school. With financial support and awareness campaigns, we can keep every girl in school and build a fairer society."`
      ),
    },
  },
  {
    slug: "en-2bac-unit6-culture",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary: culture and heritage"),
      statement: M(
String.raw`1. Match: (a) heritage, (b) custom, (c) craftsman, (d) tolerance.
2. Choose the correct word: "UNESCO protects cultural (patrimony / heritage) sites."
3. Rewrite in the passive: "People celebrate many festivals in Morocco."
4. Give two examples of Moroccan cultural heritage.`
      ),
      hints: [M("Heritage = traditions and monuments inherited from the past; tolerance = respect for differences.")],
      solution: M(
String.raw`1. (a) heritage = cultural treasures passed down from past generations; (b) custom = traditional practice; (c) craftsman = skilled worker who makes objects by hand; (d) tolerance = acceptance of different beliefs and cultures.
2. "UNESCO protects cultural heritage sites."
3. "Many festivals are celebrated in Morocco."
4. Examples: the medina of Fez, the Koutoubia mosque, the art of zellij, Gnawa music, couscous traditions.`
      ),
    },
    medium: {
      title: M("Reading: cultural diversity and globalisation"),
      statement: M(
String.raw`Read: "Globalisation has brought cultures closer, but it also threatens local traditions. Young people often prefer foreign films and music to their own heritage. However, many governments and associations now use digital media to promote local culture, and UNESCO lists help protect historic sites and living traditions."
1. What positive and negative effects of globalisation does the text mention?
2. How do governments and associations react?
3. Why is cultural diversity important?
4. Do you think globalisation destroys or enriches culture? Justify.`
      ),
      hints: [M("Positive: cultures closer; negative: local traditions threatened.")],
      solution: M(
String.raw`1. Positive: cultures are brought closer. Negative: local traditions are threatened because young people prefer foreign cultural products.
2. They use digital media to promote local culture, and UNESCO lists protect historic sites and living traditions.
3. Cultural diversity preserves identities, encourages tolerance and mutual understanding, and enriches human creativity.
4. Personal answer. Example: "Globalisation can enrich culture by creating dialogue and new forms of art, but only if we protect and promote our own heritage; it becomes destructive when people forget their traditions."`
      ),
    },
    hard: {
      title: M("Writing: promoting cultural heritage"),
      statement: M(
String.raw`Write an essay (120-150 words) on how young people can help preserve cultural heritage.
1. Explain why heritage is important.
2. Propose two actions young people can take.
3. Give an example of a cultural tradition in your region.
4. Conclude with a call for responsibility.`
      ),
      hints: [M("Actions: social media, school clubs, visiting monuments, learning crafts and music.")],
      solution: M(
String.raw`1. Heritage preserves collective memory, identity and values, and it attracts tourism and creates jobs.
2. Young people can promote heritage on social media, create school clubs, visit monuments, learn traditional crafts and music, and take part in local festivals.
3. Example: the moussem, the Ahidous dance, or the craft of leather in a local medina.
4. Model: "Cultural heritage is the memory of a nation. It tells us who we are and attracts visitors from all over the world. As young people, we can promote it on social media and participate in local festivals, for example the Ahidous dance in our region. Every one of us has a responsibility to know, protect and share this treasure so that future generations can be proud of it."`
      ),
    },
  },
  {
    slug: "en-2bac-unit7-citizenship",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary: citizenship and civic behaviour"),
      statement: M(
String.raw`1. Match: (a) citizen, (b) rights, (c) duty, (d) solidarity.
2. Complete: "Every citizen has both rights and ..."
3. Give the opposite of: legal, responsible, active.
4. Give three examples of good citizenship in school.`
      ),
      hints: [M("Citizenship = belonging to a community with rights and duties.")],
      solution: M(
String.raw`1. (a) citizen = member of a community/state; (b) rights = freedoms and protections citizens are entitled to; (c) duty = responsibility citizens must fulfil; (d) solidarity = mutual support among members of a community.
2. "Every citizen has both rights and duties."
3. illegal, irresponsible, passive.
4. Respecting rules, helping classmates, taking care of the classroom and the environment, participating in school clubs and elections.`
      ),
    },
    medium: {
      title: M("Reading: active citizenship"),
      statement: M(
String.raw`Read: "Active citizenship means taking part in the life of the community, not only voting during elections. Citizens can volunteer, join associations, clean their neighbourhood and report problems to local authorities. Young people who engage early often become more responsible adults and contribute to positive change."
1. Define active citizenship according to the text.
2. Give three examples of citizen action.
3. What are the benefits for young people who engage early?
4. Why is voting important but not sufficient?`
      ),
      hints: [M("Active citizenship = taking part in community life beyond voting.")],
      solution: M(
String.raw`1. Active citizenship means taking part in the life of the community, not only voting.
2. Volunteering, joining associations, cleaning the neighbourhood, reporting local problems.
3. They become more responsible adults and contribute to positive change in their society.
4. Voting chooses representatives, but democracy needs daily participation: citizens must also monitor decisions, volunteer and act in their communities between elections.`
      ),
    },
    hard: {
      title: M("Writing: proposal for a school citizenship project"),
      statement: M(
String.raw`Your school wants to launch a citizenship project. Write a proposal (100-120 words).
1. Name the project and state its objective.
2. Describe two concrete activities.
3. Explain how students and the community will benefit.
4. Use at least two modal verbs (can, should, must).`
      ),
      hints: [M("Structure: title, objective, activities, expected impact.")],
      solution: M(
String.raw`1. Project: "Clean School, Proud Citizens". Objective: raise students' awareness of environmental responsibility.
2. Activities: a monthly clean-up campaign in the school and neighbourhood, and a recycling club that collects paper and plastic.
3. Students learn teamwork and responsibility; the community gets a cleaner environment and stronger links between school and neighbourhood.
4. Model: "Our project 'Clean School, Proud Citizens' aims to develop civic responsibility. Students can join a monthly clean-up campaign, and they should separate plastic and paper for recycling. Teachers and parents must support the club, and local associations can provide materials. In conclusion, this project will make our school cleaner and will prepare students to become active citizens."`
      ),
    },
  },
  {
    slug: "en-2bac-unit8-organizations",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary: international organizations"),
      statement: M(
String.raw`1. Match the acronym: (a) UN, (b) WHO, (c) UNESCO, (d) UNICEF.
2. Complete: "The ... protects children's rights."
3. Choose: "The UN was (found / founded) in 1945."
4. Name two objectives of the United Nations.`
      ),
      hints: [M("UN = United Nations; WHO = World Health Organization.")],
      solution: M(
String.raw`1. (a) UN = United Nations; (b) WHO = World Health Organization; (c) UNESCO = United Nations Educational, Scientific and Cultural Organization; (d) UNICEF = United Nations Children's Fund.
2. "UNICEF protects children's rights."
3. "The UN was founded in 1945."
4. Objectives: maintain international peace and security, protect human rights, promote sustainable development and international cooperation.`
      ),
    },
    medium: {
      title: M("Reading: the role of the United Nations"),
      statement: M(
String.raw`Read: "The United Nations was created in 1945 after the Second World War to prevent new conflicts. It now brings together 193 member states and works in peacekeeping, humanitarian aid, health and education. Its agencies, such as WHO and UNICEF, have helped eradicate diseases and protect children. However, critics say the UN can be slow and limited when its permanent members disagree."
1. Why was the UN created?
2. In which fields does it work? Give three.
3. What do critics say about the UN?
4. Explain how the UN helps developing countries.`
      ),
      hints: [M("Look for 'created in 1945 after...' and 'however, critics say...'.")],
      solution: M(
String.raw`1. It was created in 1945 after the Second World War to prevent new conflicts.
2. Peacekeeping, humanitarian aid, health and education.
3. Critics say the UN can be slow and limited when its permanent members disagree.
4. The UN provides humanitarian and food aid, vaccination campaigns, education programmes and emergency assistance, and promotes development through its specialised agencies.`
      ),
    },
    hard: {
      title: M("Writing: the importance of international cooperation"),
      statement: M(
String.raw`Write an essay (120-150 words): "International organizations are necessary in a globalised world."
1. Give two global problems that no country can solve alone.
2. Show how an international organization addresses one of them.
3. Mention one criticism and respond to it.
4. Conclude with your opinion.`
      ),
      hints: [M("Problems: pandemics, climate change, wars, poverty; criticisms: bureaucracy, veto power.")],
      solution: M(
String.raw`1. Problems such as pandemics and climate change affect all countries and cannot be solved by one state alone.
2. The WHO coordinates vaccination and disease surveillance; it helps countries share information and fight epidemics together.
3. Criticism: bureaucracy and veto power can slow decisions. Response: the UN still prevents many conflicts and saves millions of lives; member states should reform it to make it faster and fairer.
4. Model: "In a globalised world, international organizations are more necessary than ever. Pandemics and climate change ignore borders, and no single country can face them alone. For example, the WHO coordinates global vaccination campaigns. Although the UN can be slow and must be reformed, it remains the best forum for dialogue and solidarity. In my opinion, international cooperation is our only chance to build a safer and fairer world."`
      ),
    },
  },
  {
    slug: "en-2bac-unit9-science",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary and grammar: science and technology"),
      statement: M(
String.raw`1. Match: (a) invention, (b) discovery, (c) research, (d) breakthrough.
2. Rewrite in the passive: "Scientists use technology to explore space."
3. Choose: "Technology makes our lives easier, (doesn't it / isn't it)?"
4. Give two examples of modern technology used in education.`
      ),
      hints: [M("Invention creates something new; discovery finds something existing.")],
      solution: M(
String.raw`1. (a) invention = something new created by humans; (b) discovery = finding something that already exists in nature; (c) research = systematic study to find new knowledge; (d) breakthrough = important sudden progress.
2. "Technology is used by scientists to explore space."
3. "Technology makes our lives easier, doesn't it?"
4. E-learning platforms, interactive whiteboards, online libraries, educational applications.`
      ),
    },
    medium: {
      title: M("Reading: science and technology in our lives"),
      statement: M(
String.raw`Read: "Scientific research has transformed daily life through medicine, transport and communication. The Internet allows students to access information quickly, while artificial intelligence helps doctors detect diseases. Yet these advances raise ethical questions about privacy, employment and the digital divide between rich and poor."
1. What examples of scientific progress are mentioned?
2. How does artificial intelligence help medicine?
3. What ethical concerns are raised?
4. Explain the expression "digital divide".`
      ),
      hints: [M("Look for 'medicine, transport and communication' and 'ethical questions about...'.")],
      solution: M(
String.raw`1. Progress in medicine, transport and communication, the Internet and artificial intelligence.
2. Artificial intelligence helps doctors detect diseases.
3. Privacy, employment and the gap between those who have access to technology and those who do not.
4. The digital divide is the inequality between people or regions that have access to digital technologies and those that do not, which creates disadvantages in education, work and services.`
      ),
    },
    hard: {
      title: M("Writing: technology in education"),
      statement: M(
String.raw`Write an essay (120-150 words): "Technology has more advantages than disadvantages in education."
1. State your thesis in the introduction.
2. Give two advantages with examples.
3. Present one disadvantage and a solution.
4. Conclude clearly.`
      ),
      hints: [M("Advantages: access to information, interactive learning; disadvantage: distraction or inequality.")],
      solution: M(
String.raw`1. Thesis: technology is a valuable tool for learners when it is used wisely.
2. Advantages: students can access online courses and libraries at any time; interactive videos and apps make lessons more concrete and motivating.
3. Disadvantage: distraction and the digital divide. Solution: schools should supervise use, teach digital literacy and provide equipment and Internet access to disadvantaged students.
4. Model: "Technology has more advantages than disadvantages in education. First, it gives students access to online libraries and courses that enrich learning. Moreover, interactive applications make difficult concepts easier to understand. However, it can distract students and deepen inequality. This is why schools should teach responsible use and provide devices to all learners. In conclusion, technology is a powerful ally of education when used with clear rules and equal access."`
      ),
    },
  },
  {
    slug: "en-2bac-unit10-braindrain",
    subject: "en",
    level: "2bac",
    filieres: EN,
    easy: {
      title: M("Vocabulary: brain drain and migration"),
      statement: M(
String.raw`1. Match: (a) brain drain, (b) remittances, (c) skilled worker, (d) opportunity.
2. Complete: "Many graduates emigrate in ... of better salaries."
3. Give the opposite of: advantage, skilled, loss.
4. Give two reasons why young people leave their country.`
      ),
      hints: [M("Brain drain = emigration of highly qualified people; remittances = money sent home by migrants.")],
      solution: M(
String.raw`1. (a) brain drain = emigration of highly qualified people; (b) remittances = money sent home by migrant workers; (c) skilled worker = worker with special training; (d) opportunity = favourable chance.
2. "Many graduates emigrate in search of better salaries."
3. disadvantage, unskilled, gain.
4. Better salaries, better working conditions, access to research and career opportunities.`
      ),
    },
    medium: {
      title: M("Reading: causes and effects of brain drain"),
      statement: M(
String.raw`Read: "Every year, thousands of doctors, engineers and researchers leave developing countries to work abroad. Higher salaries, modern equipment and better career prospects attract them. This brain drain deprives their home countries of valuable skills, but it also brings remittances that support families and sometimes investment."
1. Who is affected by brain drain according to the text?
2. What are the two main attractive factors abroad?
3. What are the negative and positive effects on the home country?
4. Propose two measures to limit brain drain.`
      ),
      hints: [M("Skilled professionals; attractive factors: higher salaries and modern equipment.")],
      solution: M(
String.raw`1. Doctors, engineers and researchers.
2. Higher salaries and modern equipment; better career prospects.
3. Negative: loss of valuable skills and workforce. Positive: remittances supporting families and sometimes investment.
4. Measures: improve salaries and working conditions, invest in research, offer career prospects and create incentives for graduates to return.`
      ),
    },
    hard: {
      title: M("Writing: brain drain debate"),
      statement: M(
String.raw`Write an essay (120-150 words): "Young people should stay and build their country, not emigrate."
1. Present both sides of the debate.
2. Give an argument for staying and an argument for emigrating.
3. Propose a balanced solution.
4. Conclude with your personal view.`
      ),
      hints: [M("Stay: loyalty, contribution, family; emigrate: experience, income, skills that can be used later.")],
      solution: M(
String.raw`1. Some argue that young people have a duty to stay and contribute to their country's development; others say emigration brings experience and better income.
2. For staying: educated young people are needed to build schools, hospitals and businesses at home. For emigrating: migrants acquire new skills and can support their families and even invest back home.
3. Balanced solution: states should improve salaries, research and working conditions so that young people feel valued; meanwhile, circular migration and skills transfer should be encouraged.
4. Model: "Should young people stay or leave? On one hand, patriotic duty and family ties encourage them to stay; on the other hand, emigrating offers better income and experience. In my opinion, the real solution is not to close borders but to make staying attractive: with fair salaries, modern equipment and career prospects, young people will choose to build their future at home, or return with new skills."`
      ),
    },
  },
];

export const EXERCISES_EN: ExerciseItem[] = specs.flatMap(buildExercises);
