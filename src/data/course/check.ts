// Content check: run with `npx tsx src/data/course/check.ts`
import { COURSE_LESSONS } from './index';

const path_has_line = (p: string) => p.includes('.lines.');
let problems = 0;
const bad = (n: number, msg: string) => {
  problems++;
  console.log(`Lesson ${n}: ${msg}`);
};
const seen = new Map<string, number>();
for (const l of COURSE_LESSONS) {
  const n = l.lectureNumber;
  const strings: [string, unknown][] = [];
  const walk = (v: unknown, path: string) => {
    if (v === undefined) return;
    if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, `${path}.${k}`));
    else strings.push([path, v]);
  };
  walk({ ...l, moduleE_dialogue: { ...l.moduleE_dialogue, lines: l.moduleE_dialogue?.lines.map((x) => ({ ...x, role: 'x' })) } }, '');
  strings.forEach(([p, v]) => {
    if (typeof v === 'string' && (!v.trim() || v.includes('undefined') || v.includes('|') || (path_has_line(p) && v.includes(' = ')))) {
      if (!/formula|readWrite|englishText|exceptions/i.test(p)) bad(n, `odd text at ${p}: "${v}"`);
    }
  });
  if (l.moduleA_vocabulary.length < 8) bad(n, `only ${l.moduleA_vocabulary.length} words`);
  l.moduleA_vocabulary.forEach((v) => {
    if (!/[\u0900-\u097F]/.test(v.nepaliMeaning) || !/[\u0900-\u097F]/.test(v.nepaliExampleTranslation)) bad(n, `Nepali missing for ${v.word}`);
    if (/[\u0900-\u097F]/.test(v.ipa + v.englishExample)) bad(n, `columns mixed for ${v.word}`);
    const k = v.word.toLowerCase();
    if (seen.has(k)) console.log(`  note: "${k}" in lessons ${seen.get(k)} and ${n}`);
    seen.set(k, n);
  });
  l.moduleB_pronunciation.forEach((p) => {
    if (p.syllables.length > 1 && !p.simplifiedPhonetic.split('-').some((x) => x === x.toUpperCase())) bad(n, `no stress marked in ${p.word}`);
  });
  const quizzes = [...l.moduleC_spelling.quizzes, ...l.moduleD_grammar.capstoneExercises, ...(l.moduleE_dialogue?.comprehensionQuestions || [])];
  quizzes.forEach((q) => {
    if (q.options.length !== 3 || new Set(q.options).size !== 3 || !q.options.includes(q.correctAnswer)) bad(n, `options ${JSON.stringify(q.options)}`);
  });
  l.moduleD_grammar.syntaxComparisons.forEach((c) =>
    c.tokens.forEach((t) => {
      if (!c.nepaliFullSentence?.includes(t.nepaliText)) bad(n, `"${t.nepaliText}" not in "${c.nepaliFullSentence}"`);
    })
  );
  if (l.moduleE_dialogue!.lines.length < 6) bad(n, 'short dialogue');
}
const ids = COURSE_LESSONS.map((l) => l.id);
if (new Set(ids).size !== ids.length) console.log('duplicate ids'), problems++;
console.log(`${COURSE_LESSONS.length} lessons, ${COURSE_LESSONS.reduce((s, l) => s + l.moduleA_vocabulary.length, 0)} words, ${problems} problems`);
