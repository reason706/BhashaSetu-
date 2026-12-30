import type { LectureUnit, VocabularyItem } from '../../types/curriculum';
import type { QuizItem } from '../../components/learn/QuizRunner';
import { buildSoundQuiz } from '../phonetics/quiz';
import { sample, shuffled } from '../../utils/shuffle';

let nextId = 0;
const uid = () => `lq-${nextId++}`;

const others = (word: VocabularyItem, pool: VocabularyItem[]) =>
  sample(
    // One entry per spelling: two lessons can teach the same word
    Array.from(
      new Map(
        pool
          .filter((w) => w.word.toLowerCase() !== word.word.toLowerCase() && w.nepaliMeaning !== word.nepaliMeaning)
          .map((w) => [w.word.toLowerCase(), w])
      ).values()
    ),
    2
  );

const listenItem = (w: VocabularyItem, pool: VocabularyItem[]): QuizItem => ({
  id: uid(),
  q: 'Which word did you hear?',
  say: w.word,
  options: [w.word, ...others(w, pool).map((o) => o.word)],
  answer: w.word,
  why: `${w.word} /${w.ipa.replace(/^\/|\/$/g, '')}/ = ${w.nepaliMeaning}`,
});

const meaningItem = (w: VocabularyItem, pool: VocabularyItem[]): QuizItem => ({
  id: uid(),
  q: 'Which English word is this?',
  sub: w.nepaliMeaning,
  options: [w.word, ...others(w, pool).map((o) => o.word)],
  answer: w.word,
  why: w.englishExample || undefined,
});

/** Mostly sounds and words, then a little spelling, grammar and listening. */
export function buildLessonCheck(lesson: LectureUnit, count = 10): QuizItem[] {
  const words = shuffled(lesson.moduleA_vocabulary);
  const soundItems = lesson.soundSymbols?.length ? buildSoundQuiz(lesson.soundSymbols, 3) : [];
  const spelling = sample(lesson.moduleC_spelling.quizzes, 2).map((q) => ({
    id: uid(),
    q: q.promptEnglish || q.prompt || "Choose the correct spelling.",
    sub: q.promptNepaliHint || q.nepaliHint,
    options: q.options,
    answer: q.correctAnswer,
    why: q.explanationNepali || q.commonMistakeExplanationNepali,
  }));
  const grammar = sample(lesson.moduleD_grammar.capstoneExercises, 1).map((q) => ({
    id: uid(),
    q: q.questionPrompt,
    sub: q.nepaliContext,
    options: q.options,
    answer: q.correctAnswer,
    why: q.explanationNepali,
  }));
  const dialogue = sample(lesson.moduleE_dialogue?.comprehensionQuestions || [], 1).map((q) => ({
    id: uid(),
    q: q.question,
    sub: q.nepaliQuestion,
    options: q.options,
    answer: q.correctAnswer,
    why: q.explanationNepali,
  }));
  const rest = [...soundItems, ...spelling, ...grammar, ...dialogue];
  const wordCount = Math.max(0, count - rest.length);
  const wordItems = words
    .slice(0, wordCount)
    .map((w, i) => (i % 2 === 0 ? listenItem(w, lesson.moduleA_vocabulary) : meaningItem(w, lesson.moduleA_vocabulary)));
  return shuffled([...rest, ...wordItems]).slice(0, count);
}

/** A review lesson tests the whole part: twenty questions from all of its lessons. */
export function buildPartTest(review: LectureUnit, course: LectureUnit[], count = 20): QuizItem[] {
  const part = course.filter((l) => l.level === review.level && !l.isCustomAI);
  const pool = part.flatMap((l) => l.moduleA_vocabulary);
  const sounds = part.flatMap((l) => l.soundSymbols || []);
  const soundItems = sounds.length ? buildSoundQuiz(sounds, 6) : [];
  const grammar = sample(part, 4).flatMap((l) => buildLessonCheck(l).filter((q) => !q.say).slice(0, 1));
  const words = sample(pool, count - soundItems.length - grammar.length).map((w, i) =>
    i % 2 === 0 ? listenItem(w, pool) : meaningItem(w, pool)
  );
  return shuffled([...soundItems, ...grammar, ...words]);
}

/** Five quick questions from the lessons finished most recently. */
export function buildWarmUp(lesson: LectureUnit, course: LectureUnit[], completedIds: string[]): QuizItem[] {
  const recent = completedIds
    .filter((id) => id !== lesson.id)
    .slice(-3)
    .map((id) => course.find((l) => l.id === id))
    .filter((l): l is LectureUnit => Boolean(l));
  const pool = recent.flatMap((l) => l.moduleA_vocabulary);
  if (pool.length < 6) return [];
  return sample(pool, 5).map((w, i) => (i % 2 === 0 ? meaningItem(w, pool) : listenItem(w, pool)));
}
