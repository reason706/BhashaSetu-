import { SOUNDS, Sound, soundBySymbol } from './sounds';
import { MOUTH_GUIDES } from './mouthSteps';

export interface PairWord {
  word: string;
  /** With slashes, when the app knows it */
  ipa?: string;
  nepaliMeaning?: string;
  phonemeSymbol: string;
  articulationCue: string;
  nepaliCue: string;
  exampleSentence?: string;
}

export interface PairGroup {
  id: string;
  kind: 'vowel' | 'consonant';
  title: string;
  nepaliTitle?: string;
  contrastBadge: string;
  whyNepaliLearnersMix: string;
  nepaliExplanation: string;
  pairs: { id: string; wordA: PairWord; wordB: PairWord; contextSentence?: string; targetChoiceInContext?: 'A' | 'B' }[];
}

const KNOWN = new Map(SOUNDS.flatMap((s) => s.words).map((w) => [w.word.toLowerCase(), w]));

function toWord(word: string, sound: Sound): PairWord {
  const known = KNOWN.get(word.toLowerCase());
  return {
    word: word[0].toUpperCase() + word.slice(1),
    ipa: known && `/${known.ipa}/`,
    nepaliMeaning: known?.np,
    phonemeSymbol: `/${sound.symbol}/`,
    articulationCue: sound.how,
    nepaliCue: MOUTH_GUIDES[sound.symbol].np,
  };
}

const keyOf = (a: string, b: string) => [a, b].sort().join('|');

/**
 * Every pair of sounds that learners mix up, each once.
 * `detailed` groups come first and keep their own text; more word pairs from sounds.ts are added to them.
 */
export function buildPairGroups(detailed: PairGroup[]): PairGroup[] {
  const groups = new Map<string, PairGroup>();
  for (const g of detailed) {
    const [a, b] = g.pairs[0] ? [g.pairs[0].wordA.phonemeSymbol, g.pairs[0].wordB.phonemeSymbol].map((s) => s.replace(/\//g, '')) : ['', ''];
    groups.set(keyOf(a, b), { ...g, pairs: [...g.pairs] });
  }
  for (const sound of SOUNDS) {
    const other = sound.contrast ? soundBySymbol.get(sound.contrast) : undefined;
    if (!other) continue;
    const key = keyOf(sound.symbol, other.symbol);
    let group = groups.get(key);
    if (!group) {
      group = {
        id: `mp-${sound.symbol}-${other.symbol}`,
        kind: sound.kind === 'consonant' ? 'consonant' : 'vowel',
        title: `${sound.key} and ${other.key}`,
        contrastBadge: `/${sound.symbol}/ vs /${other.symbol}/`,
        whyNepaliLearnersMix: `/${sound.symbol}/: ${sound.nepali} /${other.symbol}/: ${other.nepali}`,
        nepaliExplanation: `/${sound.symbol}/: ${MOUTH_GUIDES[sound.symbol].np} /${other.symbol}/: ${MOUTH_GUIDES[other.symbol].np}`,
        pairs: [],
      };
      groups.set(key, group);
    }
    const flipped = group.pairs[0] ? group.pairs[0].wordA.phonemeSymbol !== `/${sound.symbol}/` : false;
    for (const [mine, theirs] of sound.pairs) {
      const [wordA, wordB] = flipped ? [toWord(theirs, other), toWord(mine, sound)] : [toWord(mine, sound), toWord(theirs, other)];
      if (group.pairs.some((p) => p.wordA.word === wordA.word && p.wordB.word === wordB.word)) continue;
      group.pairs.push({ id: `${group.id}-${wordA.word}-${wordB.word}`.toLowerCase(), wordA, wordB });
    }
  }
  return [...groups.values()];
}
