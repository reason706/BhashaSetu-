import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SOUNDS } from '../../data/phonetics/sounds';
import { soundStatus, SoundStatus } from '../../services/phoneticsProgress';
import type { PhoneticsProgress } from '../../types/curriculum';

const CELL: Record<SoundStatus, string> = {
  new: 'bg-[#F2EEE6] text-[#6E685F] dark:bg-[#24201B] dark:text-[#A8A29E]',
  learning: 'bg-[#F4E4C8] text-[#7A5417] dark:bg-[#3A2C14] dark:text-[#E9C77B]',
  strong: 'bg-[#2D6A4F] text-white',
};
const LABEL: Record<SoundStatus, string> = { new: 'New', learning: 'Learning', strong: 'Strong' };

const GROUPS: { title: string; kinds: string[] }[] = [
  { title: 'Vowels', kinds: ['short', 'long', 'glide'] },
  { title: 'Consonants', kinds: [] },
];

/** Every sound of English as one small tile, coloured by how well the learner knows it. */
export function SoundMap({ progress, onOpen }: { progress?: PhoneticsProgress; onOpen?: () => void }) {
  const statusOf = (symbol: string) => soundStatus(progress?.sounds[symbol]);
  const count = (s: SoundStatus) => SOUNDS.filter((x) => statusOf(x.symbol) === s).length;
  const isVowel = (kind: string) => GROUPS[0].kinds.includes(kind);

  return (
    <section className="card !p-5 sm:!p-6 flex flex-col gap-4" aria-labelledby="sound-map">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="sound-map" className="serif h2 m-0 text-[#1C1917] dark:text-[#F5F2EB]">Your 44 sounds</h2>
          <p className="muted text-[13px] m-0 mt-1">
            {count('strong')} strong · {count('learning')} learning · {count('new')} new
          </p>
        </div>
        {onOpen && (
          <button type="button" onClick={onOpen} className="btn btn-g btn-sm shrink-0">
            Practise <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="grid md:grid-cols-2 gap-4 md:gap-6">
        {GROUPS.map((g, i) => (
          <div key={g.title}>
            <h3 className="eyebrow m-0 mb-2">{g.title}</h3>
            <ul className="m-0 p-0 list-none grid grid-cols-[repeat(auto-fill,minmax(38px,1fr))] gap-1.5">
              {SOUNDS.filter((s) => isVowel(s.kind) === (i === 0)).map((s) => {
                const st = statusOf(s.symbol);
                return (
                  <li
                    key={s.symbol}
                    title={`/${s.symbol}/ as in ${s.key} · ${LABEL[st]}`}
                    aria-label={`${s.symbol} as in ${s.key}, ${LABEL[st]}`}
                    className={`mono h-[38px] rounded-[10px] flex items-center justify-center text-[15px] ${CELL[st]}`}
                  >
                    {s.symbol}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/** One thin bar per sound: the short version for Home. */
export function SoundStrip({ progress }: { progress?: PhoneticsProgress }) {
  return (
    <span aria-hidden="true" className="flex gap-[2px] h-2.5">
      {SOUNDS.map((s) => (
        <span key={s.symbol} className={`flex-1 rounded-[2px] ${CELL[soundStatus(progress?.sounds[s.symbol])]}`} />
      ))}
    </span>
  );
}
