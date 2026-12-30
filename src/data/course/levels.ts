import type { CEFRLevel, LectureUnit, UserProgressState } from '../../types/curriculum';

export interface LevelInfo {
  id: CEFRLevel;
  part: number;
  /** Short name used on chips and tabs */
  short: string;
  /** Full part name used in headings */
  name: string;
  np: string;
  /** What the learner can already do (onboarding and settings) */
  can: string;
  first: number;
  last: number;
  tag: string;
  color: string;
}

export const LEVELS: LevelInfo[] = [
  { id: 'Pre-A1', part: 1, short: 'Starter', name: 'First sounds, first words', np: 'पहिलो ध्वनि, पहिलो शब्द', can: 'I am starting from zero', first: 1, last: 16, tag: 't-ochre', color: '#B07D2E' },
  { id: 'A1', part: 2, short: 'Beginner', name: 'First English', np: 'पहिलो अंग्रेजी', can: 'I know the letters and some words', first: 17, last: 29, tag: 't-sage', color: '#2D6A4F' },
  { id: 'A2', part: 3, short: 'Everyday', name: 'Everyday English', np: 'दैनिक अंग्रेजी', can: 'I can say simple things about my day', first: 30, last: 41, tag: 't-crim', color: '#9E2A2B' },
  { id: 'B1', part: 4, short: 'Foundation', name: 'Independent English', np: 'आत्मनिर्भर अंग्रेजी', can: 'I can handle everyday conversations', first: 42, last: 54, tag: 't-sage', color: '#2D6A4F' },
  { id: 'B2', part: 5, short: 'Workplace', name: 'Workplace', np: 'कार्यस्थल', can: 'I use English at work or college', first: 55, last: 66, tag: 't-ochre', color: '#B07D2E' },
  { id: 'C1', part: 6, short: 'Advanced', name: 'Advanced', np: 'उच्च तह', can: 'I want academic and executive English', first: 67, last: 74, tag: 't-crim', color: '#9E2A2B' },
];

export const LEVEL_IDS: CEFRLevel[] = LEVELS.map((l) => l.id);
export const LAST_COURSE_LESSON = LEVELS[LEVELS.length - 1].last;

export const levelInfo = (id: CEFRLevel | undefined): LevelInfo =>
  LEVELS.find((l) => l.id === id) ?? LEVELS[3];
export const levelForLesson = (n: number): CEFRLevel =>
  (LEVELS.find((l) => n <= l.last) ?? LEVELS[LEVELS.length - 1]).id;
export const levelIndex = (id: CEFRLevel | undefined) => LEVEL_IDS.indexOf(id ?? 'B1');

/** The 12 original lectures in the order they used to open, before the course grew to 74 lessons. */
export const ORIGINAL_LECTURE_IDS = [
  'lecture-1-silent-consonants',
  'lecture-2-deceptive-vowels',
  'lecture-7-silent-mb-stl-causatives',
  'lecture-8-culinary-loanwords-quantifiers',
  'lecture-3-consonant-doubling',
  'lecture-4-loanwords-politeness',
  'lecture-9-business-silent-passive',
  'lecture-10-prefixes-reported-speech',
  'lecture-5-schwa-relative-clauses',
  'lecture-6-confusables-conditionals',
  'lecture-11-academic-ch-connectors',
  'lecture-12-diplomatic-french-inversion',
];

type ProgressLike = Pick<
  UserProgressState,
  'completedUnitIds' | 'completedStepsByLecture' | 'onboardingComplete' | 'lastStudyDate'
>;

/** Lectures an existing learner could open under the old 12-lecture order. They stay open for good. */
export function lecturesOpenBefore(state: Partial<ProgressLike>): string[] {
  const done = new Set(state.completedUnitIds || []);
  const steps = state.completedStepsByLecture || {};
  const isExisting =
    done.size > 0 || Object.keys(steps).length > 0 || Boolean(state.lastStudyDate) || Boolean(state.onboardingComplete);
  if (!isExisting) return [];
  return ORIGINAL_LECTURE_IDS.filter(
    (id, i) => i === 0 || done.has(id) || (steps[id]?.length || 0) > 0 || done.has(ORIGINAL_LECTURE_IDS[i - 1])
  );
}

/** One rule for the whole app: which lessons can be opened now. */
export function isLessonOpen(
  lesson: LectureUnit,
  course: LectureUnit[],
  progress: Pick<
    UserProgressState,
    'completedUnitIds' | 'completedStepsByLecture' | 'selectedLevel' | 'keepOpenLectureIds'
  >
): boolean {
  if (lesson.isCustomAI) return true;
  if (progress.completedUnitIds.includes(lesson.id)) return true;
  if ((progress.completedStepsByLecture?.[lesson.id]?.length || 0) > 0) return true;
  if (progress.keepOpenLectureIds?.includes(lesson.id)) return true;
  // Everything below the learner's level is open, and so is the first lesson of their level
  const lessonLevel = levelIndex(lesson.level);
  const own = levelIndex(progress.selectedLevel);
  if (lessonLevel < own) return true;
  const idx = course.findIndex((l) => l.id === lesson.id);
  if (idx <= 0) return true;
  const prev = course[idx - 1];
  if (lessonLevel === own && prev.level !== lesson.level) return true;
  return progress.completedUnitIds.includes(prev.id);
}
