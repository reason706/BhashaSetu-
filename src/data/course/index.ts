import { buildLesson } from './build';
import { PART_1A } from './part1a';
import { PART_1B } from './part1b';
import { PART_2 } from './part2';
import { PART_3 } from './part3';

export { PART_NAMES } from './build';
export const COURSE_LESSONS = [...PART_1A, ...PART_1B, ...PART_2, ...PART_3].map(buildLesson);
