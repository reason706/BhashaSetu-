import type { PhoneticsProgress, SoundRecord } from '../types/curriculum';

export const EMPTY_PHONETICS: PhoneticsProgress = { doneLessonIds: [], sounds: {} };

export type SoundStatus = 'new' | 'learning' | 'strong';

/** Strong = at least five right answers, the last three in a row, and 80% right overall. */
export function soundStatus(rec: SoundRecord | undefined): SoundStatus {
  if (!rec || rec.ok + rec.no === 0) return 'new';
  return rec.ok >= 5 && rec.run >= 3 && rec.ok / (rec.ok + rec.no) >= 0.8 ? 'strong' : 'learning';
}

export function recordSound(
  progress: PhoneticsProgress | undefined,
  sound: string,
  right: boolean
): PhoneticsProgress {
  const base = progress || EMPTY_PHONETICS;
  const old = base.sounds[sound] || { ok: 0, no: 0, run: 0 };
  return {
    ...base,
    sounds: {
      ...base.sounds,
      [sound]: { ok: old.ok + (right ? 1 : 0), no: old.no + (right ? 0 : 1), run: right ? old.run + 1 : 0 },
    },
  };
}

export function finishPhoneticsLesson(progress: PhoneticsProgress | undefined, lessonId: string): PhoneticsProgress {
  const base = progress || EMPTY_PHONETICS;
  return base.doneLessonIds.includes(lessonId)
    ? base
    : { ...base, doneLessonIds: [...base.doneLessonIds, lessonId] };
}

/** Two devices: keep every finished lesson, and for each sound the record with more practice. */
export function mergePhonetics(
  a: PhoneticsProgress | null | undefined,
  b: PhoneticsProgress | null | undefined
): PhoneticsProgress {
  const sounds: Record<string, SoundRecord> = { ...(a?.sounds || {}) };
  for (const [key, rec] of Object.entries(b?.sounds || {})) {
    const mine = sounds[key];
    if (!mine || rec.ok + rec.no > mine.ok + mine.no) sounds[key] = rec;
  }
  return {
    doneLessonIds: Array.from(new Set([...(a?.doneLessonIds || []), ...(b?.doneLessonIds || [])])),
    sounds,
  };
}
