import { ALL_LESSONS, EXAMS, VAULT, FLASHCARDS } from '../lib/content/index';

const ARABIC_SUBJECTS = new Set(['philo', 'ar', 'histgeo', 'islamique', 'traduction']);
const LATIN = /[A-Za-z]/;

let errors: string[] = [];

function fail(msg: string) { errors.push(msg); }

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

// 4. Flashcards: Arabic-only no Latin.
for (const card of (FLASHCARDS as any)) {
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

if (errors.length) {
  console.error(`verify-content: ${errors.length} error(s):`);
  for (const e of errors.slice(0, 50)) console.error('  - ' + e);
  process.exit(1);
}
console.log('verify-content: OK');
