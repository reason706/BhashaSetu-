import type {
  CEFRLevel,
  GrammaticalRole,
  LectureUnit,
  SyntaxComparisonItem,
  WordSegment,
} from '../../types/curriculum';

/**
 * Compact lesson format. Every field is plain text so a lesson can be read and
 * corrected without knowing the app's data model. `buildLesson` expands it.
 */
export interface LessonSeed {
  n: number;
  id: string;
  t: string;
  np: string;
  can: string;
  /** Phonetics unit that belongs to this lesson */
  unit: number;
  review?: boolean;
  /** Part 1 only: new sounds and the words that can be read with them */
  snd?: string;
  read?: string;
  /** word|ipa|part of speech|Nepali|English example|Nepali example. Silent letters go in ( ) */
  w: string;
  /** Rule title, Nepali rule, then: SIS·ter|ipa|Nepali hint|wrong way */
  p: [title: string, np: string, words: string];
  /** Rule title, Nepali title, formula, Nepali explanation, then: how|right|wrong|wrong */
  s: [title: string, np: string, formula: string, npWhy: string, words: string];
  /** Topic, Nepali topic, Nepali explanation, points separated by ; */
  g: [title: string, np: string, npWhy: string, points: string];
  /** English in order, role after ":" and Nepali after "=" ~ ... || full Nepali sentence */
  cmp: string[];
  /** question with ___|Nepali|right / wrong / wrong|Nepali reason */
  q: string;
  d: [title: string, np: string, setting: string];
  /** Speaker: English = Nepali */
  lines: string;
  /** question|Nepali|right / wrong / wrong */
  dq: string;
  rw: [text: string, task: string, model: string];
}

const ROLES: Record<string, GrammaticalRole> = {
  S: 'Subject',
  V: 'Verb',
  O: 'Object',
  M: 'Modifier',
  C: 'Connector',
};
const ROLE_NP: Record<GrammaticalRole, string> = {
  Subject: 'कर्ता',
  Verb: 'क्रिया',
  Object: 'कर्म',
  Modifier: 'विशेषक',
  Connector: 'संयोजक',
};

const rows = (text: string) =>
  text
    .split('\n')
    .map((r) => r.trim())
    .filter(Boolean);
const cells = (row: string) => row.split('|').map((c) => c.trim());

/** Options are written right answer first; rotate so the answer is not always first. */
function mixOptions(raw: string, seed: number): { options: string[]; answer: string } {
  const list = raw.split(' / ').map((o) => o.trim());
  const answer = list[0];
  const shift = seed % list.length;
  return { options: [...list.slice(shift), ...list.slice(0, shift)], answer };
}

function parseSegments(raw: string): { word: string; segments: WordSegment[]; silent: string[] } {
  const segments: WordSegment[] = [];
  const silent: string[] = [];
  raw.split(/(\([^)]*\))/).forEach((part) => {
    if (!part) return;
    if (part.startsWith('(')) {
      const text = part.slice(1, -1);
      silent.push(text);
      segments.push({ text, silent: true });
    } else {
      segments.push({ text: part, silent: false });
    }
  });
  return { word: segments.map((s) => s.text).join(''), segments, silent };
}

function parseComparison(raw: string, id: string): SyntaxComparisonItem {
  const [tokenPart, nepali] = raw.split('||').map((x) => x.trim());
  const tokens = tokenPart.split('~').map((tok) => {
    const eq = tok.lastIndexOf('=');
    const left = tok.slice(0, eq).trim();
    const colon = left.lastIndexOf(':');
    const role = ROLES[left.slice(colon + 1)] ?? 'Modifier';
    return {
      role,
      englishText: left.slice(0, colon).trim(),
      nepaliText: tok.slice(eq + 1).trim(),
      nepaliRoleLabel: ROLE_NP[role],
    };
  });
  const english = tokens.map((t) => t.englishText).join(' ');
  const isQuestion = nepali.endsWith('?');
  return {
    id,
    englishFullSentence: /[.?!]$/.test(english) ? english : `${english}${isQuestion ? '?' : '.'}`,
    nepaliFullSentence: nepali,
    tokens,
  };
}

function levelFor(n: number): CEFRLevel {
  if (n <= 16) return 'Pre-A1';
  if (n <= 29) return 'A1';
  if (n <= 41) return 'A2';
  if (n <= 54) return 'B1';
  if (n <= 66) return 'B2';
  return 'C1';
}

export const PART_NAMES: Record<CEFRLevel, { name: string; np: string }> = {
  'Pre-A1': { name: 'First sounds, first words', np: 'पहिलो ध्वनि, पहिलो शब्द' },
  A1: { name: 'First English', np: 'पहिलो अंग्रेजी' },
  A2: { name: 'Everyday English', np: 'दैनिक अंग्रेजी' },
  B1: { name: 'Independent English', np: 'आत्मनिर्भर अंग्रेजी' },
  B2: { name: 'Workplace', np: 'कार्यस्थल' },
  C1: { name: 'Advanced', np: 'उच्च' },
};

export function buildLesson(seed: LessonSeed): LectureUnit {
  const key = `c${seed.n}`;
  const level = levelFor(seed.n);

  const vocabulary = rows(seed.w).map((row, i) => {
    const [rawWord, ipa, pos, np, en, ne] = cells(row);
    const { word, segments, silent } = parseSegments(rawWord);
    return {
      id: `${key}-v${i + 1}`,
      word,
      ipa: `/${ipa}/`,
      partOfSpeech: pos,
      segments,
      silentLettersSummary: silent.length
        ? `Silent ${silent.map((x) => `"${x.toLowerCase()}"`).join(' and ')}`
        : 'Every letter group is heard',
      nepaliMeaning: np,
      englishExample: en,
      nepaliExampleTranslation: ne,
      usageTipNepali: silent.length
        ? `"${word}" मा ${silent.map((x) => `"${x.toLowerCase()}"`).join(' र ')} बोलिँदैन।`
        : seed.p[1],
    };
  });

  const pronunciation = rows(seed.p[2]).map((row, i) => {
    const [marked, ipa, hint, wrong] = cells(row);
    const parts = marked.split('·');
    const stressed = parts.length === 1 ? 0 : parts.findIndex((x) => x.length > 0 && x === x.toUpperCase());
    const syllables = parts.map((x) => (parts.length === 1 ? x : x.toLowerCase()));
    return {
      id: `${key}-p${i + 1}`,
      word: syllables.join(''),
      ipa: `/${ipa}/`,
      syllables,
      stressedSyllableIndex: Math.max(0, stressed),
      simplifiedPhonetic: marked.replace(/·/g, '-'),
      nepaliPhoneticHint: hint,
      ruleTitle: seed.p[0],
      ruleExplanationNepali: seed.p[1],
      commonMispronunciation: wrong,
    };
  });

  const spellRows = rows(seed.s[4]).map(cells);
  const comparisons = seed.cmp.map((c, i) => parseComparison(c, `${key}-s${i + 1}`));
  const lessonWords = vocabulary.map((v) => v.word);

  const lines = rows(seed.lines).map((row) => {
    const colon = row.indexOf(':');
    const eq = row.lastIndexOf(' = ');
    const english = row.slice(colon + 1, eq).trim();
    const lower = ` ${english.toLowerCase().replace(/[^a-z’' -]/g, ' ')} `;
    return {
      speaker: row.slice(0, colon).trim(),
      role: '',
      english,
      nepali: row.slice(eq + 3).trim(),
      highlightedWords: lessonWords.filter((w) => lower.includes(` ${w.toLowerCase()} `)),
    };
  });

  return {
    id: `course-${seed.n}-${seed.id}`,
    lectureNumber: seed.n,
    title: seed.t,
    nepaliTitle: seed.np,
    subtitle: `After this lesson you can ${seed.can}`,
    canDo: seed.can,
    level,
    category: PART_NAMES[level].name,
    estimatedMinutes: seed.review ? 20 : level === 'Pre-A1' ? 12 : 15,
    isReview: seed.review,
    phoneticsUnit: seed.unit,
    soundSymbols: seed.snd ? seed.snd.split(' ') : undefined,
    readWords: seed.read
      ? seed.read.split(';').map((r) => {
          const [word, sounds] = r.split('|');
          return { word, sounds: sounds.split(' ') };
        })
      : undefined,
    grammarPoints: seed.g[3].split(';').map((x) => x.trim()),
    readWrite: { text: seed.rw[0], task: seed.rw[1], model: seed.rw[2] },
    moduleA_vocabulary: vocabulary,
    moduleB_pronunciation: pronunciation,
    moduleC_spelling: {
      ruleTitle: seed.s[0],
      nepaliRuleTitle: seed.s[1],
      formula: seed.s[2],
      nepaliExplanation: seed.s[3],
      examples: spellRows.map(([how, right, wrong]) => ({
        baseWord: right,
        transformation: how,
        correctSpelling: right,
        commonWrongSpelling: wrong,
      })),
      exceptions: [],
      quizzes: spellRows.map(([how, right, wrong, wrong2], i) => {
        const { options, answer } = mixOptions([right, wrong, wrong2].join(' / '), seed.n + i);
        return {
          id: `${key}-q${i + 1}`,
          type: 'multiple-choice' as const,
          promptEnglish: `Which spelling is right? (${how})`,
          promptNepaliHint: 'सही हिज्जे छान्नुहोस्।',
          options,
          correctAnswer: answer,
          commonMistakeExplanationNepali: seed.s[3],
        };
      }),
    },
    moduleD_grammar: {
      topicTitle: seed.g[0],
      nepaliTopicTitle: seed.g[1],
      explanationNepali: seed.g[2],
      keyTakeawaysNepali: [seed.g[2]],
      syntaxComparisons: comparisons,
      capstoneExercises: rows(seed.q).map((row, i) => {
        const [prompt, np, opts, why] = cells(row);
        const { options, answer } = mixOptions(opts, seed.n + i + 1);
        return {
          id: `${key}-g${i + 1}`,
          questionPrompt: prompt,
          nepaliContext: np,
          options,
          correctAnswer: answer,
          explanationNepali: why,
        };
      }),
      sentenceBuilders: [...comparisons].reverse().map((c, i) => ({
        id: `${key}-b${i + 1}`,
        nepaliPrompt: c.nepaliFullSentence || '',
        englishContextHint: c.englishFullSentence || '',
        correctTokens: c.tokens.map((t) => ({ text: t.englishText, role: t.role })),
        grammarTip: seed.g[3].split(';')[0].trim(),
      })),
    },
    moduleE_dialogue: {
      title: seed.d[0],
      nepaliTitle: seed.d[1],
      setting: seed.d[2],
      lines,
      comprehensionQuestions: rows(seed.dq).map((row, i) => {
        const [question, np, opts] = cells(row);
        const { options, answer } = mixOptions(opts, seed.n + i + 2);
        return {
          id: `${key}-d${i + 1}`,
          question,
          nepaliQuestion: np,
          options,
          correctAnswer: answer,
          explanationEnglish: `The answer is “${answer}”. Listen to the dialogue again and find the line.`,
          explanationNepali: `सही उत्तर "${answer}" हो। संवाद फेरि सुनेर त्यो लाइन खोज्नुहोस्।`,
        };
      }),
    },
  };
}
