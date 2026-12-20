import { ALL_LESSONS, EXAMS, VAULT, FLASHCARDS, HIDDEN_LESSON_SLUGS, FLASHCARD_REPAIR_STATS } from '../lib/content/index';
import { EXERCISES, EXERCISE_VIDEOS, exercisesForLesson, exerciseVideosForLesson } from '../lib/content/exercises';
import { buildStudyCards } from '../lib/content/flashcards-build';
import { answerTypeOf, buildChoices, hasBadUnicode, hasBareLatexMath, isNearDuplicate, normalizeForCompare, normalizeOption, textMatchesLang, unitOf } from '../lib/content/flashcards-engine';
import { isBadConclusion, isTemplateExplanation, isTemplateQuestion, isUsableFlashcardQuestion } from '../lib/content/flashcards-quality';

const ARABIC_SUBJECTS = new Set(['philo', 'ar', 'histgeo', 'islamique', 'traduction']);
const LATIN = /[A-Za-z]/;

let errors: string[] = [];

function fail(msg: string) { errors.push(msg); }

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) for (const item of value) collectStrings(item, out);
  else if (value && typeof value === 'object') for (const item of Object.values(value)) collectStrings(item, out);
  return out;
}

// Guard math text against LaTeX commands whose leading backslash was stripped.
for (const lesson of ALL_LESSONS) {
  for (const value of collectStrings(lesson)) {
    if (hasBareLatexMath(value)) fail(`Lesson ${lesson.slug}: bare LaTeX command inside math: ${value.slice(0, 80)}`);
  }
}
for (const card of (FLASHCARDS as any)) {
  for (const value of collectStrings(card)) {
    if (hasBareLatexMath(value)) fail(`Flashcard ${card.id}: bare LaTeX command inside math: ${value.slice(0, 80)}`);
  }
}

// 1. Lessons: >=5 quiz questions, every question has an explanation.
for (const lesson of ALL_LESSONS) {
  const quizCount = lesson.chunks.length + (lesson.extra?.length || 0);
  if (quizCount < 5) {
    fail(`Lesson ${lesson.slug}: only ${quizCount} quiz questions (need >=5)`);
  }
  const qs = [...lesson.chunks.map((c) => c.checkpoint), ...(lesson.extra || [])];
  if (lesson.extraAr) qs.push(...lesson.extraAr);
  for (const q of qs) {
    if (!q.explain || !q.explain.trim()) {
      fail(`Lesson ${lesson.slug}: a question lacks an explanation`);
    }
    if (!q.q || !q.q.trim()) fail(`Lesson ${lesson.slug}: empty question`);
    if (!Array.isArray(q.options) || q.options.length < 2) fail(`Lesson ${lesson.slug}: bad options`);
  }
  // Arabic-only: no Latin in any text field.
  if (ARABIC_SUBJECTS.has(lesson.subject)) {
    const fields: string[] = [
      lesson.title.fr, lesson.title.ar, lesson.title.dar || '',
      lesson.summary.fr, lesson.summary.ar, lesson.summary.dar || '',
    ];
    if (lesson.fiche) { fields.push(lesson.fiche.fr, lesson.fiche.ar, lesson.fiche.dar || ''); }
    for (const c of lesson.chunks) {
      fields.push(c.title, c.body, c.checkpoint.q, c.checkpoint.explain, ...c.checkpoint.options);
      if (c.ar) { if (c.ar.title) fields.push(c.ar.title); if (c.ar.body) fields.push(c.ar.body); if (c.ar.checkpoint) { fields.push(c.ar.checkpoint.q, c.ar.checkpoint.explain, ...c.ar.checkpoint.options); } }
    }
    for (const q of lesson.extra || []) { fields.push(q.q, q.explain, ...q.options); }
    if (lesson.extraAr) for (const q of lesson.extraAr) { fields.push(q.q, q.explain, ...q.options); }
    for (const f of fields) {
      if (LATIN.test(f)) { fail(`Lesson ${lesson.slug}: Latin char in Arabic content: ${f.slice(0, 60)}`); break; }
    }
  }
}

// 2. Exams: sum to 20 points; Arabic-only no Latin.
for (const exam of EXAMS) {
  const sum = exam.questions.reduce((a, q) => a + q.points, 0);
  // English national papers follow the official 40-point grid.
  const expected = exam.subject === "en" && exam.totalPoints === 40 ? 40 : 20;
  if (sum !== expected) fail(`Exam ${exam.id}: sums to ${sum}, expected ${expected}`);
  if (sum !== exam.totalPoints) fail(`Exam ${exam.id}: totalPoints ${exam.totalPoints} != sum ${sum}`);
  if (ARABIC_SUBJECTS.has(exam.subject)) {
    const fields = [exam.title.fr, exam.title.ar, exam.title.dar || ''];
    for (const q of exam.questions) { fields.push(q.prompt, q.solution); }
    for (const f of fields) {
      if (LATIN.test(f)) { fail(`Exam ${exam.id}: Latin char in Arabic content: ${f.slice(0, 60)}`); break; }
    }
  }
}

// 3. Vault: Arabic-only no Latin; bilingual cards carry Arabic rules.
for (const card of VAULT) {
  if (ARABIC_SUBJECTS.has(card.topic as any)) {
    const fields = [card.title.fr, card.title.ar, card.title.dar || '', ...card.rules];
    for (const f of fields) {
      if (LATIN.test(f)) { fail(`Vault ${card.id}: Latin char in Arabic content: ${f.slice(0, 60)}`); break; }
    }
  } else if (card.topic !== 'en') {
    if (!card.rulesAr || card.rulesAr.length !== card.rules.length) {
      fail(`Vault ${card.id}: Arabic rules missing or count mismatch`);
    }
    if (card.rulesAr?.some((r) => !r.trim())) {
      fail(`Vault ${card.id}: empty Arabic rule`);
    }
  }
}

// 4. Flashcards: Arabic-only no Latin; every card has a real conclusion in both languages.
for (const card of (FLASHCARDS as any)) {
  for (const k of ['q', 'answer', 'explain']) {
    if (!card[k]?.fr?.trim()) fail(`Flashcard ${card.id}: empty ${k} (fr)`);
    if (!card[k]?.ar?.trim()) fail(`Flashcard ${card.id}: empty ${k} (ar)`);
  }
  for (const lang of ['fr', 'ar'] as const) {
    const q = card.q?.[lang] || '';
    const answer = card.answer?.[lang] || '';
    const explain = card.explain?.[lang] || '';
    if (isTemplateQuestion(q) || isTemplateExplanation(explain)) fail(`Flashcard ${card.id} (${lang}): template question/conclusion`);
    if (isBadConclusion(explain, answer)) fail(`Flashcard ${card.id} (${lang}): empty, echo or placeholder conclusion`);
    if (hasBadUnicode(q, answer, explain)) fail(`Flashcard ${card.id} (${lang}): corrupted Unicode character`);
  }
  if (ARABIC_SUBJECTS.has(card.subject)) {
    const fields: string[] = [];
    for (const k of ['q', 'answer', 'explain']) {
      if (card[k]) { fields.push(card[k].fr, card[k].ar, card[k].dar || ''); }
    }
    for (const f of fields) {
      if (LATIN.test(f)) { fail(`Flashcard ${card.id}: Latin char in Arabic content: ${f.slice(0, 60)}`); break; }
    }
  }
}

// 4b. Lesson banks feeding /flashcards: every question must be usable and non-circular.
function quotedTitleIsAnswer(question: string, answer: string): boolean {
  const answerNorm = normalizeForCompare(answer);
  if (!answerNorm) return false;
  const quotes = [...question.matchAll(/[«"]([^»"]+)[»"]/g)].map((m) => normalizeForCompare(m[1]));
  return quotes.some((quote) => quote === answerNorm);
}

for (const lesson of ALL_LESSONS) {
  const questions: { id: string; q: string; options: string[]; answer: number; explain: string }[] = [];
  lesson.chunks.forEach((chunk, index) => {
    questions.push({ id: `${lesson.slug}:c${index}`, ...chunk.checkpoint });
    if (chunk.ar?.checkpoint) questions.push({ id: `${lesson.slug}:c${index}:ar`, ...chunk.ar.checkpoint });
  });
  (lesson.extra || []).forEach((question, index) => questions.push({ id: `${lesson.slug}:e${index}`, ...question }));
  (lesson.extraAr || []).forEach((question, index) => questions.push({ id: `${lesson.slug}:ea${index}`, ...question }));

  for (const question of questions) {
    const correct = question.options?.[question.answer] || '';
    if (!isUsableFlashcardQuestion(question as any)) {
      fail(`Flashcard question ${question.id}: fails quality guard (template, echo/placeholder conclusion, bad shape or Unicode)`);
    }
    if (isTemplateQuestion(question.q) || isTemplateExplanation(question.explain)) {
      fail(`Flashcard question ${question.id}: circular template question/conclusion`);
    }
    if (isBadConclusion(question.explain, correct)) {
      fail(`Flashcard question ${question.id}: empty, echo or placeholder conclusion`);
    }
    if (hasBadUnicode(question.q, question.explain, ...(question.options || []))) {
      fail(`Flashcard question ${question.id}: corrupted Unicode character`);
    }
    if (quotedTitleIsAnswer(question.q, correct)) {
      fail(`Flashcard question ${question.id}: self-answering question (answer repeats quoted title)`);
    }
    const normalized = (question.options || []).map(normalizeOption);
    if (new Set(normalized).size !== normalized.length) {
      fail(`Flashcard question ${question.id}: duplicate options after normalization`);
    }
    if (answerTypeOf(correct, question.q) === 'year' && !(question.options || []).every((option) => /^\d{4}$/.test(option.trim()))) {
      fail(`Flashcard question ${question.id}: year answer with non-year distractors`);
    }

  }
}

// 4c. Built /flashcards deck for every level, filière and language option.
const VERIFY_PROFILES = [
  { level: '1bac', track: 'sciExp' },
  { level: '1bac', track: 'sciExp', arabicOption: true },
  { level: '1bac', track: 'sm' },
  { level: '1bac', track: 'eco' },
  { level: '1bac', track: 'lettres' },
  { level: '2bac', track: 'pc' },
  { level: '2bac', track: 'pc', arabicOption: true },
  { level: '2bac', track: 'svt' },
  { level: '2bac', track: 'svt', arabicOption: true },
  { level: '2bac', track: 'sm' },
  { level: '2bac', track: 'eco' },
  { level: '2bac', track: 'lettres' },
  { level: '2bac', track: 'pc', bacLibre: true },
  { level: '2bac', track: 'lettres', bacLibre: true },
] as const;

let builtCardsChecked = 0;
for (const rawProfile of VERIFY_PROFILES) {
  const profile = { name: 'verify', onboarded: true, ...rawProfile } as any;
  const cards = buildStudyCards(profile, 'ar');
  for (const card of cards) {
    builtCardsChecked++;
    if (isBadConclusion(card.explain, card.answer) || isTemplateQuestion(card.q)) {
      fail(`Built flashcard ${card.id}: template question or bad conclusion`);
    }
    if (hasBadUnicode(card.q, card.answer, card.explain, ...(card.rawOptions || []))) {
      fail(`Built flashcard ${card.id}: corrupted Unicode character`);
    }
    if (quotedTitleIsAnswer(card.q, card.answer)) {
      fail(`Built flashcard ${card.id}: self-answering question`);
    }
    let choices;
    try {
      choices = buildChoices(card, cards);
    } catch (error: any) {
      fail(`Built flashcard ${card.id}: ${error?.message || error}`);
      continue;
    }
    const again = buildChoices(card, cards);
    if (JSON.stringify(choices) !== JSON.stringify(again)) {
      fail(`Built flashcard ${card.id}: non-deterministic choice order`);
    }
    if (choices.options.length !== 4 || choices.options[choices.correctIndex] !== card.answer) {
      fail(`Built flashcard ${card.id}: bad choice set or correct index`);
    }
    for (let i = 0; i < choices.options.length; i++) {
      const option = choices.options[i];
      if (hasBareLatexMath(option)) {
        fail(`Built flashcard ${card.id}: bare LaTeX command inside math: ${option.slice(0, 80)}`);
      }
      if (!textMatchesLang(option, card.lang, card.subject)) {
        fail(`Built flashcard ${card.id}: cross-language option "${option.slice(0, 40)}"`);
      }
      for (let j = i + 1; j < choices.options.length; j++) {
        if (isNearDuplicate(option, choices.options[j])) {
          fail(`Built flashcard ${card.id}: near-duplicate options "${option}" / "${choices.options[j]}"`);
        }
      }
    }
    const type = answerTypeOf(card.answer, card.q);
    if (type === 'year' && !choices.options.every((option) => answerTypeOf(option, card.q) === 'year')) {
      fail(`Built flashcard ${card.id}: year answer with non-year distractor`);
    }
    if (type === 'number' && !choices.options.every((option) => answerTypeOf(option, card.q) === 'number')) {
      fail(`Built flashcard ${card.id}: numeric answer with non-numeric distractor`);
    }
    if (type === 'person' && !choices.options.every((option) => answerTypeOf(option, card.q) === 'person')) {
      fail(`Built flashcard ${card.id}: person answer with non-person distractor`);
    }
    if (type === 'formula' && !choices.options.every((option) => answerTypeOf(option, card.q) === 'formula')) {
      fail(`Built flashcard ${card.id}: formula answer with non-formula distractor`);
    }
    if (type === 'unit' && !choices.options.every((option) => answerTypeOf(option, card.q) === 'unit' && unitOf(option) === unitOf(card.answer))) {
      fail(`Built flashcard ${card.id}: unit answer with non-matching-unit distractor`);
    }
  }
}

// 5. Exercises: linked to existing visible lessons, 3 per lesson, strict level/filiere rules.
const ACTIVE_LESSONS = ALL_LESSONS.filter((l) => !HIDDEN_LESSON_SLUGS.has(l.slug));
const activeBySlug = new Map(ACTIVE_LESSONS.map((l) => [l.slug, l]));
const exerciseIds = new Set<string>();
const DIFFS = ['easy', 'medium', 'hard'] as const;
const coveredTracks = (f: string): string[] => {
  if (['sm', 'smA', 'smB'].includes(f)) return ['sm'];
  if (f === 'sciExp') return ['pc', 'svt'];
  if (['se', 'sgc'].includes(f)) return ['eco'];
  return [f];
};
for (const ex of EXERCISES) {
  const lesson = activeBySlug.get(ex.lessonSlug);
  if (!lesson) {
    fail(`Exercise ${ex.id}: non-existent or hidden lessonSlug ${ex.lessonSlug}`);
    continue;
  }
  if (exerciseIds.has(ex.id)) fail(`Exercise ${ex.id}: duplicate id`);
  exerciseIds.add(ex.id);
  if (ex.id !== `ex-${ex.lessonSlug}-${ex.difficulty}-1`) fail(`Exercise ${ex.id}: bad id format`);
  if (ex.subject !== lesson.subject) fail(`Exercise ${ex.id}: subject mismatch`);
  if (!ex.filieres || ex.filieres.length === 0) fail(`Exercise ${ex.id}: no filiere`);
  if (!ex.estimatedMinutes || !ex.points) fail(`Exercise ${ex.id}: missing time/points`);
  const levelOk = ex.level === 'both' ? lesson.levels.length === 2 : lesson.levels.length === 1 && lesson.levels[0] === ex.level;
  if (!levelOk) fail(`Exercise ${ex.id}: level ${ex.level} contradicts lesson [${lesson.levels.join(',')}]`);
  const is1Bac = lesson.levels.includes('1bac') && !lesson.levels.includes('2bac');
  const covered = new Set<string>();
  for (const f of ex.filieres) {
    if (is1Bac && (f === 'smA' || f === 'smB')) fail(`Exercise ${ex.id}: smA/smB filiere in 1ère Bac`);
    if (!is1Bac && (f === 'sm' || f === 'sciExp')) fail(`Exercise ${ex.id}: legacy filiere ${f} in 2ème Bac`);
    for (const t of coveredTracks(f)) {
      covered.add(t);
      if (!(lesson.tracks as string[]).includes(t)) fail(`Exercise ${ex.id}: filiere ${f} contradicts lesson track ${t}`);
    }
  }
  for (const t of lesson.tracks) {
    if (!covered.has(t)) fail(`Exercise ${ex.id}: lesson track ${t} not covered by filieres`);
  }
  for (const key of ['fr', 'ar'] as const) {
    if (!ex.title[key]?.trim()) fail(`Exercise ${ex.id}: empty title (${key})`);
    if (!ex.statement[key]?.trim()) fail(`Exercise ${ex.id}: empty statement (${key})`);
    if (!ex.solution[key]?.trim()) fail(`Exercise ${ex.id}: empty solution (${key})`);
  }
  if (!ex.hints?.fr?.length && !ex.hints?.ar?.length) fail(`Exercise ${ex.id}: no hint`);
}
for (const lesson of ACTIVE_LESSONS) {
  const list = exercisesForLesson(lesson.slug);
  if (list.length < 3) fail(`Lesson ${lesson.slug}: only ${list.length} exercises (need >=3)`);
  for (const d of DIFFS) {
    if (!list.some((e) => e.difficulty === d)) fail(`Lesson ${lesson.slug}: missing ${d} exercise`);
  }
}
// Sensitive chapter guards: exact chapter and track separation.
const CHAPTER_RULES: Record<string, { must: RegExp; forbid?: RegExp }> = {
  'math-limites': { must: /limite|asymptote|continuit|bijection/i },
  'math-derivation': { must: /dériv|tangente|variation|polynôme|rationnelle/i },
  'pc-modulation-amplitude': { must: /modulation|démodulation|porteuse/i, forbid: /immun|génétique/i },
  'pc-chute-frottements-champs': { must: /chute|frottement|projectile|champ/i, forbid: /immun|génétique/i },
  'pc-cc-champ-electrostatique': { must: /champ|électrique|Coulomb|électrostatique|plaque/i, forbid: /satellite|orbite|gravitation|Laplace/i },
  'pc-cc-champ-magnetique': { must: /magnétique|Laplace|tesla|courant|particule/i, forbid: /satellite|orbite|gravitation/i },
  'pc-cc-avancement': { must: /avancement|réactif limitant|bilan de matière|x_?max/i, forbid: /champ|magnétique/i },
  'svt-cc-hormonale': { must: /glycémie|insuline|glucagon|hormon/i },
  'svt-cc-nerveuse': { must: /neurone|potentiel d'action|synapse|nerveu/i },
  'pc-cc-reactions': { must: /acide|base|pH|oxydo|réduction|dosage|titrage/i, forbid: /ammoniac|combustion/i },
  'pc-cc-organique': { must: /alcane|alcène|alcool|organique|éthanol|isomère|combustion/i, forbid: /estérification|ester/i },
  'svt-immunologie': { must: /immun|VIH|SIDA|antigène|anticorps|lymphocyte/i, forbid: /Hardy|allélique/i },
  'svt-genetique-pop': { must: /fréquence|allél|Hardy|généalogique|population/i, forbid: /immun|SIDA|VIH/i },
  'svt-pollution-matieres-radioactives': { must: /radioact|pollution|iode|césium|déchet/i },
  'fr-1bac-boite-a-merveilles': { must: /Boîte à Merveilles|Sefrioui|Sidi Mohammed|Dar Chouafa/i },
  'fr-1bac-antigone': { must: /Antigone|Créon|Ismène/i },
  'fr-1bac-dernier-jour': { must: /Dernier Jour|Condamné|Hugo|Bicêtre|Conciergerie/i },
  'fr-1bac-langue': { must: /figure|métaphore|comparaison|discours|focalisation|registre/i },
};
for (const lesson of ACTIVE_LESSONS) {
  const rule = CHAPTER_RULES[lesson.slug];
  if (!rule) continue;
  for (const ex of exercisesForLesson(lesson.slug)) {
    const text = `${ex.title.fr}\n${ex.title.ar}\n${ex.statement.fr}\n${ex.statement.ar}`;
    if (!rule.must.test(text)) fail(`Exercise ${ex.id}: topic does not match chapter ${lesson.slug}`);
    if (rule.forbid && rule.forbid.test(text)) fail(`Exercise ${ex.id}: off-chapter content in ${lesson.slug}`);
  }
}
// Track separation: PC-only and SVT-only chapters must never cross tracks.
for (const ex of EXERCISES) {
  const svtOnly = ['svt-immunologie', 'svt-genetique-pop'];
  const pcOnly = ['pc-modulation-amplitude', 'pc-chute-frottements-champs', 'svt-pollution-matieres-radioactives'];
  if (svtOnly.includes(ex.lessonSlug) && ex.filieres.includes('pc')) fail(`Exercise ${ex.id}: SVT-only chapter includes PC`);
  if (pcOnly.includes(ex.lessonSlug) && (ex.filieres.includes('svt') || ex.filieres.includes('sciExp'))) fail(`Exercise ${ex.id}: PC-only chapter includes SVT`);
}

// 6. Exercise videos: active lessons only, 2-3 valid IDs per language, level and language rules.
const ARABIC_SUBJECTS_SET = new Set(['philo', 'ar', 'histgeo', 'islamique', 'traduction']);
const FRENCH_ONLY = new Set(['fr', 'eco', 'gestion', 'si']);
const SM_ONLY_MATH = new Set(['sm-structures-algebriques', 'sm-arithmetique-z', 'sm-espaces-vectoriels', 'sm-probabilites-avance', 'math-cc-denombrement']);
const videoIds = new Set<string>();
for (const v of EXERCISE_VIDEOS) {
  if (!/^[A-Za-z0-9_-]{11}$/.test(v.youtubeId)) fail(`Video ${v.id}: invalid YouTube id ${v.youtubeId}`);
  if (!v.title?.trim() || !v.channel?.trim() || !v.focus?.trim()) fail(`Video ${v.id}: missing metadata`);
  const lesson = activeBySlug.get(v.lessonSlug);
  if (!lesson) { fail(`Video ${v.id}: non-existent or hidden lessonSlug ${v.lessonSlug}`); continue; }
  if (videoIds.has(v.id)) fail(`Video ${v.id}: duplicate id`);
  videoIds.add(v.id);
  if (lesson.levels.length === 1 && v.level !== lesson.levels[0]) fail(`Video ${v.id}: level ${v.level} contradicts lesson [${lesson.levels.join(',')}]`);
  if (ARABIC_SUBJECTS_SET.has(lesson.subject) && v.lang !== 'ar') fail(`Video ${v.id}: expected Arabic video`);
  if (FRENCH_ONLY.has(lesson.subject) && v.lang !== 'fr') fail(`Video ${v.id}: expected French video`);
  if (lesson.subject === 'en' && v.lang !== 'en') fail(`Video ${v.id}: expected English video`);
  if (['math', 'pc', 'svt'].includes(lesson.subject) && !['fr', 'ar'].includes(v.lang)) fail(`Video ${v.id}: expected French or Arabic`);
}
for (const lesson of ACTIVE_LESSONS) {
  const vids = exerciseVideosForLesson(lesson.slug);
  if (vids.length < 2) fail(`Lesson ${lesson.slug}: only ${vids.length} videos`);
  if (['math', 'pc', 'svt'].includes(lesson.subject)) {
    if (vids.length > 4) fail(`Lesson ${lesson.slug}: ${vids.length} videos (max 4)`);
    if (vids.filter((v) => v.lang === 'fr').length < 2) fail(`Lesson ${lesson.slug}: need 2 French videos`);
    if (!SM_ONLY_MATH.has(lesson.slug) && vids.filter((v) => v.lang === 'ar').length < 2) {
      fail(`Lesson ${lesson.slug}: need 2 Arabic videos`);
    }
  } else if (vids.length > 3) {
    fail(`Lesson ${lesson.slug}: ${vids.length} videos (need 2-3)`);
  }
}

// 7. Lesson-page videos: valid ids, language rules, takeaways, timestamps, no duplicates.
function secondsOf(time: string): number {
  const parts = time.split(':').map(Number);
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return -1;
}
function checkTimestamps(label: string, duration: string | undefined, timestamps: { time: string; label: { fr: string; ar: string } }[] | undefined) {
  if (!timestamps) return;
  if (!Array.isArray(timestamps)) { fail(`${label}: timestamps must be an array`); return; }
  const total = duration ? secondsOf(duration) : -1;
  let previous = -1;
  for (const t of timestamps) {
    if (!/^\d{1,2}:\d{2}(:\d{2})?$/.test(t.time || '')) { fail(`${label}: bad timestamp "${t.time}"`); continue; }
    const sec = secondsOf(t.time);
    if (sec < 0) fail(`${label}: bad timestamp "${t.time}"`);
    if (sec < previous) fail(`${label}: timestamps not sorted ("${t.time}")`);
    if (total >= 0 && sec > total) fail(`${label}: timestamp ${t.time} beyond duration ${duration}`);
    previous = sec;
    if (!t.label?.fr?.trim() || !t.label?.ar?.trim()) fail(`${label}: timestamp ${t.time} missing label`);
  }
}
for (const lesson of ALL_LESSONS) {
  const vids = (lesson.videos ?? []) as { youtubeId?: string; title?: string; channel?: string; lang?: string; level?: string; focus?: string; duration?: string; takeaway?: { fr?: string; ar?: string }; timestamps?: { time: string; label: { fr: string; ar: string } }[] }[];
  const seenLessonVideos = new Set<string>();
  for (const v of vids) {
    const tag = `Lesson ${lesson.slug} video ${v.youtubeId ?? '?'}`;
    if (!v.youtubeId || !/^[A-Za-z0-9_-]{11}$/.test(v.youtubeId)) { fail(`${tag}: invalid YouTube id`); continue; }
    if (seenLessonVideos.has(v.youtubeId)) fail(`${tag}: duplicate video in lesson`);
    seenLessonVideos.add(v.youtubeId);
    if (!v.title?.trim()) fail(`${tag}: missing title`);
    if (!v.channel?.trim()) fail(`${tag}: missing channel`);
    if (v.level && lesson.levels.length === 1 && v.level !== lesson.levels[0] && v.level !== 'both') fail(`${tag}: level ${v.level} contradicts lesson [${lesson.levels.join(',')}]`);
    if (v.focus && !['Cours', 'Exercices corrigés', 'Examen National / Régional'].includes(v.focus)) fail(`${tag}: bad focus ${v.focus}`);
    if (ARABIC_SUBJECTS_SET.has(lesson.subject) && v.lang !== 'ar') fail(`${tag}: expected Arabic video`);
    if (FRENCH_ONLY.has(lesson.subject) && v.lang !== 'fr') fail(`${tag}: expected French video`);
    if (lesson.subject === 'en' && v.lang !== 'en') fail(`${tag}: expected English video`);
    if (['math', 'pc', 'svt'].includes(lesson.subject) && !['fr', 'ar'].includes(v.lang || '')) fail(`${tag}: expected French or Arabic`);
    if (!v.takeaway?.fr?.trim() || !v.takeaway?.ar?.trim()) fail(`${tag}: missing takeaway (fr/ar)`);
    if (v.duration !== undefined && !/^\d+(?::\d{2}){1,2}$/.test(v.duration)) fail(`${tag}: bad duration ${v.duration}`);
    checkTimestamps(tag, v.duration, v.timestamps);
  }
}
for (const v of EXERCISE_VIDEOS) {
  if (!v.takeaway?.fr?.trim() || !v.takeaway?.ar?.trim()) fail(`Video ${v.id}: missing takeaway (fr/ar)`);
  if (v.duration && !/^\d+(?::\d{2}){1,2}$/.test(v.duration)) fail(`Video ${v.id}: bad duration ${v.duration}`);
  checkTimestamps(`Video ${v.id}`, v.duration, v.timestamps);
}

if (errors.length) {
  console.error(`verify-content: ${errors.length} error(s):`);
  for (const e of errors.slice(0, 50)) console.error('  - ' + e);
  process.exit(1);
}
console.log(
  `verify-content: OK | flashcards: ${builtCardsChecked} built checks, ${FLASHCARD_REPAIR_STATS.templateQuestionsReplaced} template questions replaced, ${FLASHCARD_REPAIR_STATS.takeawaysRewritten} takeaways rewritten, ${FLASHCARD_REPAIR_STATS.textArtifactsFixed} artifacts fixed`
);
