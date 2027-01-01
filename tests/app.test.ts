// Run with: npm test
import assert from 'node:assert/strict';
import test from 'node:test';
import { CORE_SYLLABUS } from '../src/data/syllabus';
import { isLessonOpen, lecturesOpenBefore, LAST_COURSE_LESSON, LEVELS, ORIGINAL_LECTURE_IDS } from '../src/data/course/levels';
import { SOUNDS, soundBySymbol } from '../src/data/phonetics/sounds';
import { MOUTH_GUIDES } from '../src/data/phonetics/mouthSteps';
import { buildPairGroups } from '../src/data/phonetics/pairGroups';
import { PHONETICS_LESSONS } from '../src/data/phonetics/units';
import { DEFAULT_USER_PROGRESS, recordPhoneticsSound, updateWordSRS } from '../src/services/storage';
import { mergePhonetics } from '../src/services/phoneticsProgress';
import { calendarFile, googleCalendarLink } from '../src/utils/reminder';
import type { UserProgressState } from '../src/types/curriculum';

const learner = (more: Partial<UserProgressState> = {}): UserProgressState => ({
  ...DEFAULT_USER_PROGRESS, selectedLevel: 'Pre-A1', completedUnitIds: [], completedStepsByLecture: {}, keepOpenLectureIds: [], wordSRS: {}, ...more,
});
const open = (n: number, state: UserProgressState) => isLessonOpen(CORE_SYLLABUS[n - 1], CORE_SYLLABUS, state);

test('the course has 74 lessons, numbered in order, each at the right level', () => {
  assert.equal(CORE_SYLLABUS.length, LAST_COURSE_LESSON);
  assert.equal(new Set(CORE_SYLLABUS.map((l) => l.id)).size, LAST_COURSE_LESSON);
  CORE_SYLLABUS.forEach((l, i) => {
    assert.equal(l.lectureNumber, i + 1);
    assert.equal(l.level, LEVELS.find((v) => i + 1 <= v.last)!.id);
    assert.ok(l.moduleA_vocabulary.length > 0, `lesson ${i + 1} has no words`);
  });
});

test('the 12 original lectures are all still there', () => {
  for (const id of ORIGINAL_LECTURE_IDS) assert.ok(CORE_SYLLABUS.some((l) => l.id === id), id);
});

test('a new learner opens lesson 1, and the next one after finishing it', () => {
  assert.equal(open(1, learner()), true);
  assert.equal(open(2, learner()), false);
  assert.equal(open(2, learner({ completedUnitIds: [CORE_SYLLABUS[0].id] })), true);
});

test('a B1 learner can open everything below B1 and the first B1 lesson', () => {
  const state = learner({ selectedLevel: 'B1' });
  const first = LEVELS.find((l) => l.id === 'B1')!.first;
  assert.equal(open(5, state), true);
  assert.equal(open(first, state), true);
  assert.equal(open(first + 1, state), false);
});

test('lectures that were open before the 74-lesson course stay open', () => {
  const before = learner({ completedUnitIds: ORIGINAL_LECTURE_IDS.slice(0, 3) });
  const kept = lecturesOpenBefore(before);
  assert.ok(kept.includes(ORIGINAL_LECTURE_IDS[3]));
  const lesson = CORE_SYLLABUS.find((l) => l.id === ORIGINAL_LECTURE_IDS[3])!;
  assert.equal(isLessonOpen(lesson, CORE_SYLLABUS, learner({ keepOpenLectureIds: kept })), true);
});

test('all 44 sounds have a lesson, a mouth guide and words', () => {
  assert.equal(SOUNDS.length, 44);
  for (const s of SOUNDS) {
    assert.equal(MOUTH_GUIDES[s.symbol]?.steps.length, 3, s.symbol);
    assert.ok(s.words.length >= 5, s.symbol);
    assert.ok(JSON.stringify(PHONETICS_LESSONS).includes(JSON.stringify(s.symbol)), s.symbol);
  }
});

test('the ear lab has every pair of sounds once, with each word on the right side', () => {
  const groups = buildPairGroups([]);
  const keys = groups.map((g) => g.contrastBadge.split(' vs ').sort().join());
  assert.equal(new Set(keys).size, keys.length);
  for (const s of SOUNDS) {
    if (!s.contrast || !soundBySymbol.has(s.contrast)) continue;
    assert.ok(keys.includes([`/${s.symbol}/`, `/${s.contrast}/`].sort().join()), s.symbol);
  }
  for (const g of groups) {
    assert.equal(new Set(g.pairs.map((p) => p.id)).size, g.pairs.length, g.id);
    for (const p of g.pairs) {
      assert.notEqual(p.wordA.word, p.wordB.word);
      assert.equal(`${p.wordA.phonemeSymbol} vs ${p.wordB.phonemeSymbol}`, g.contrastBadge, p.id);
    }
  }
});

test('known words wait longer each time, and a wrong answer brings them back', () => {
  let state = learner();
  const waits: number[] = [];
  for (let i = 0; i < 12; i++) {
    state = updateWordSRS(state, 'w', 'good');
    waits.push(state.wordSRS.w.intervalHours!);
  }
  assert.deepEqual(waits.slice(0, 6), [12, 24, 72, 144, 288, 576]);
  assert.equal(Math.max(...waits), 60 * 24);
  state = updateWordSRS(state, 'w', 'again');
  assert.equal(state.wordSRS.w.intervalHours, 1);
});

test('sound answers are counted, and joining two devices loses nothing', () => {
  const a = recordPhoneticsSound(learner(), 'v', true);
  const b = recordPhoneticsSound(learner(), 'w', false);
  const joined = mergePhonetics(a.phonetics, b.phonetics)!;
  assert.equal(joined.sounds.v.ok, 1);
  assert.equal(joined.sounds.w.no, 1);
});

test('the reminder starts at the next time that comes, every day', () => {
  const now = new Date(2027, 0, 31, 20, 0);
  const link = new URL(googleCalendarLink('19:00', 15, 'Asia/Kathmandu', now));
  assert.equal(link.searchParams.get('dates'), '20270201T190000/20270201T191500');
  assert.equal(link.searchParams.get('recur'), 'RRULE:FREQ=DAILY');
  assert.match(calendarFile('21:30', 15, now), /DTSTART:20270131T213000\r\nDTEND:20270131T214500\r\nRRULE:FREQ=DAILY/);
});
