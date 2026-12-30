import React, { useState } from 'react';
import { AudioLines, ArrowRight, Eye, Volume2 } from 'lucide-react';
import { soundBySymbol } from '../../data/phonetics/sounds';
import { PHONETICS_UNITS } from '../../data/phonetics/units';
import { speechService } from '../../services/speech';
import { MouthPicture } from './MouthPicture';

/** New sounds of a Part 1 lesson: mouth picture, how to make it, example words. */
export function LessonSoundCards({ symbols }: { symbols: string[] }) {
  const [active, setActive] = useState(0);
  const s = soundBySymbol.get(symbols[active] || symbols[0]);
  if (!s) return null;
  return (
    <section className="card flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="serif h3 text-[#1C1917] dark:text-[#F5F2EB]">New {symbols.length === 1 ? 'sound' : 'sounds'} in this lesson</h3>
        <div className="flex gap-1.5">
          {symbols.map((x, i) => (
            <button key={x} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={`pill mono !min-h-[38px] ${i === active ? 'on' : ''}`}>
              {x}
            </button>
          ))}
        </div>
      </div>
      <MouthPicture symbol={s.symbol} />
      <div>
        <strong className="block text-[15px] text-[#1C1917] dark:text-[#F5F2EB]">{s.how}</strong>
        <span className="np muted block text-sm mt-0.5">{s.nepali}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {s.words.map((w) => (
          <button key={w.word} type="button" onClick={() => speechService.speak(w.word, { rate: 0.8 })} className="pill">
            <Volume2 className="w-3.5 h-3.5" />
            {w.word}
          </button>
        ))}
      </div>
    </section>
  );
}

/** Words the learner can already read, one sound at a time. */
export function SoundItOut({ words }: { words: { word: string; sounds: string[] }[] }) {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <section className="card flex flex-col gap-3">
      <div>
        <h3 className="serif h3 text-[#1C1917] dark:text-[#F5F2EB]">You can read these now</h3>
        <p className="muted m-0 mt-1 text-sm">Say the sounds one by one, then join them. Tap to check.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {words.map((w) => (
          <button
            key={w.word}
            type="button"
            onClick={() => {
              setOpen((prev) => ({ ...prev, [w.word]: true }));
              speechService.speak(w.word, { rate: 0.75 });
            }}
            className="rounded-2xl border border-[#EAE4D8] dark:border-[#2E2924] bg-[#FAF7F2] dark:bg-[#141210] py-3 px-2 text-center"
          >
            <span className="mono crim block text-base">{w.sounds.join(' · ')}</span>
            <span className="serif block text-lg text-[#1C1917] dark:text-[#F5F2EB]">{open[w.word] ? w.word : '?'}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/** Read a short text, write an answer, then compare it with the model. Nothing is marked or sent. */
export function ReadAndWrite({ text, task, model }: { text: string; task: string; model: string }) {
  const [draft, setDraft] = useState('');
  const [showModel, setShowModel] = useState(false);
  return (
    <section className="card flex flex-col gap-3.5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="serif h3 text-[#1C1917] dark:text-[#F5F2EB]">Read and write</h3>
        <button type="button" onClick={() => speechService.speak(text, { rate: 0.85 })} className="btn btn-g btn-sm">
          <Volume2 className="w-4 h-4" /> Listen
        </button>
      </div>
      <p className="serif m-0 text-base md:text-lg leading-relaxed text-[#1C1917] dark:text-[#F5F2EB]">{text}</p>
      <label className="flex flex-col gap-2 text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">
        {task}
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={4}
          placeholder="Write here…"
          className="input !h-auto py-3 font-normal text-base leading-relaxed resize-y"
        />
      </label>
      {showModel ? (
        <div className="rounded-2xl p-3.5 bg-[#E3EFE8] dark:bg-emerald-950/30 text-sm">
          <strong className="sage block mb-1">One good answer</strong>
          <span className="text-[#1C1917] dark:text-[#F5F2EB]">{model}</span>
          <p className="muted m-0 mt-2 text-xs">Yours can be different. Check your verbs, capital letters and full stops.</p>
        </div>
      ) : (
        <button type="button" disabled={!draft.trim()} onClick={() => setShowModel(true)} className="btn btn-p self-start disabled:opacity-50">
          <Eye className="w-4 h-4" /> Compare with a model answer
        </button>
      )}
    </section>
  );
}

export function PhoneticsLink({ unit, onOpen }: { unit: number; onOpen: (unit: number) => void }) {
  const u = PHONETICS_UNITS[unit - 1];
  if (!u) return null;
  return (
    <button type="button" onClick={() => onOpen(unit)} className="card hov !p-3.5 w-full flex items-center gap-3 text-left">
      <span className="ico sm i-crim">
        <AudioLines className="w-[18px] h-[18px]" />
      </span>
      <span className="flex-1 min-w-0">
        <span className="muted block text-xs font-semibold">Goes well with Phonetics unit {u.n}</span>
        <span className="block text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">{u.title}</span>
      </span>
      <ArrowRight className="w-4 h-4 crim shrink-0" />
    </button>
  );
}
