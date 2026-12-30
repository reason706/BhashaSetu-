import type { QuizItem } from '../../components/learn/QuizRunner';
import { sample, shuffled } from '../../utils/shuffle';
import { SOUNDS, soundBySymbol, type Sound } from './sounds';

type Kind = 'ear' | 'symbol' | 'which';

const allWords = SOUNDS.flatMap((s) => s.words);

let nextId = 0;
const id = (kind: Kind, s: Sound) => `${kind}-${s.symbol}-${nextId++}`;

/** Hear one word of a pair, choose which. */
function earQuestions(s: Sound): QuizItem[] {
  return s.pairs.map((pair) => {
    const answer = pair[Math.random() < 0.6 ? 0 : 1];
    return {
      id: id('ear', s),
      q: 'Which word did you hear?',
      say: answer,
      options: [...pair],
      answer,
      why: s.nepali,
      sound: s.symbol,
    };
  });
}

/** See the symbols, find the word (or the other way round). */
function symbolQuestions(s: Sound): QuizItem[] {
  return s.words.map((w, i) => {
    const others = sample(
      Array.from(new Map(allWords.filter((o) => o.ipa !== w.ipa && o.word !== w.word).map((o) => [o.word, o])).values()),
      2
    );
    const why = `${w.word} = /${w.ipa}/ (${w.np})`;
    return i % 2 === 0
      ? { id: id('symbol', s), q: `Which word is /${w.ipa}/?`, options: [w.word, ...others.map((o) => o.word)], answer: w.word, why, sound: s.symbol }
      : {
          id: id('symbol', s),
          q: `Which symbols say “${w.word}”?`,
          say: w.word,
          options: [`/${w.ipa}/`, ...others.map((o) => `/${o.ipa}/`)],
          answer: `/${w.ipa}/`,
          why,
          sound: s.symbol,
          mono: true,
        };
  });
}

/** Find the word that has this sound in it. */
function whichQuestions(s: Sound): QuizItem[] {
  const without = allWords.filter((o) => !o.ipa.includes(s.symbol));
  return s.words.map((w) => ({
    id: id('which', s),
    q: `Which word has the sound /${s.symbol}/, as in “${s.key}”?`,
    options: [w.word, ...sample(Array.from(new Set(without.map((o) => o.word))).filter((o) => o !== w.word), 2)],
    answer: w.word,
    why: `${w.word} = /${w.ipa}/`,
    sound: s.symbol,
  }));
}

const makers: Record<Kind, (s: Sound) => QuizItem[]> = {
  ear: earQuestions,
  symbol: symbolQuestions,
  which: whichQuestions,
};

export function buildSoundQuiz(symbols: string[], count: number, kinds: Kind[] = ['ear', 'which', 'symbol']): QuizItem[] {
  const sounds = shuffled(symbols).map((x) => soundBySymbol.get(x)).filter((s): s is Sound => Boolean(s));
  // One queue per sound and kind, then take turns so every sound comes up
  const queues = kinds.flatMap((k) => sounds.map((s) => shuffled(makers[k](s))));
  const picked: QuizItem[] = [];
  while (picked.length < count && queues.some((q) => q.length)) {
    for (const q of queues) {
      const item = q.pop();
      if (item && picked.length < count) picked.push(item);
    }
  }
  return shuffled(picked);
}
