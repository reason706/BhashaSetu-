import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Mic, Radio, Turtle, Volume2 } from 'lucide-react';
import { LanguageMode } from '../types/curriculum';
import { speechService, PronunciationResult } from '../services/speech';
import { SOUNDS, soundBySymbol } from '../data/phonetics/sounds';
import { HARD_SOUNDS, MOUTH_GUIDES, SAME_MOUTH } from '../data/phonetics/mouthSteps';
import { MouthPicture } from './learn/MouthPicture';

const symbolsOf = (kind: string) => SOUNDS.filter((s) => s.kind === kind).map((s) => s.symbol);

const GROUPS = [
  { id: 'hard', label: 'Hard for Nepali speakers', symbols: HARD_SOUNDS },
  { id: 'short', label: 'Short vowels', symbols: symbolsOf('short') },
  { id: 'long', label: 'Long vowels', symbols: symbolsOf('long') },
  { id: 'glide', label: 'Gliding vowels', symbols: symbolsOf('glide') },
  { id: 'consonant', label: 'Consonants', symbols: symbolsOf('consonant') },
];

interface ArticulationGuideLabProps {
  languageMode: LanguageMode;
  preferredSpeechRate: number;
}

export const ArticulationGuideLab: React.FC<ArticulationGuideLabProps> = ({ languageMode, preferredSpeechRate }) => {
  const [groupId, setGroupId] = useState(GROUPS[0].id);
  const [symbol, setSymbol] = useState(GROUPS[0].symbols[0]);
  const [comparing, setComparing] = useState(false);
  const [recordingWord, setRecordingWord] = useState<string | null>(null);
  const [evalMap, setEvalMap] = useState<Record<string, PronunciationResult>>({});
  const [micMessage, setMicMessage] = useState<string | null>(null);
  const alive = useRef(true);
  const mouthRef = useRef<HTMLElement>(null);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const showNepali = languageMode !== 'english-only';
  const group = GROUPS.find((g) => g.id === groupId) || GROUPS[0];
  const sound = soundBySymbol.get(symbol)!;
  const guide = MOUTH_GUIDES[symbol];
  const index = group.symbols.indexOf(symbol);
  const other = sound.contrast ? soundBySymbol.get(sound.contrast) : undefined;
  const twin = SAME_MOUTH[symbol] ? soundBySymbol.get(SAME_MOUTH[symbol]) : undefined;

  const words: { word: string; ipa: string; np: string; note?: string }[] = [
    ...sound.words,
    ...(guide.extra || []).filter((e) => !sound.words.some((w) => w.word === e.word)),
  ];

  const pick = (next: string) => {
    setSymbol(next);
    setComparing(false);
    setMicMessage(null);
  };

  const step = (by: number) => {
    pick(group.symbols[index + by]);
    mouthRef.current?.scrollIntoView({ block: 'start' });
  };

  const pickGroup = (id: string) => {
    setGroupId(id);
    pick(GROUPS.find((g) => g.id === id)!.symbols[0]);
  };

  const practise = async (word: string) => {
    setRecordingWord(word);
    setMicMessage(null);
    try {
      const res = await speechService.evaluatePronunciation(word);
      if (alive.current) setEvalMap((prev) => ({ ...prev, [word]: res }));
    } catch (err) {
      if (alive.current) setMicMessage(err instanceof Error ? err.message : 'The microphone could not be used.');
    } finally {
      if (alive.current) setRecordingWord(null);
    }
  };

  return (
    <div className="flex flex-col gap-4 md:gap-5">
      <div className="card !p-4 sm:!p-6 flex flex-col gap-4">
        <p className="m-0 text-sm md:text-[15px] leading-relaxed max-w-[62ch] text-[#57534E] dark:text-[#A8A29E]">
          Pick a sound. See your lips and tongue, follow three steps, then say the words.
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Kind of sound">
          {GROUPS.map((g) => (
            <button key={g.id} type="button" aria-pressed={g.id === groupId} onClick={() => pickGroup(g.id)} className={`pill ${g.id === groupId ? 'on' : ''}`}>
              {g.label} ({g.symbols.length})
            </button>
          ))}
        </div>
        <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-12 gap-1.5 sm:gap-2" role="group" aria-label={group.label}>
          {group.symbols.map((s) => {
            const item = soundBySymbol.get(s)!;
            const on = s === symbol;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                aria-label={`/${s}/ as in ${item.key}`}
                onClick={() => pick(s)}
                className={`rounded-xl border py-2 text-center min-w-0 transition-colors ${
                  on
                    ? 'bg-[#9E2A2B] border-[#9E2A2B] text-white'
                    : 'bg-[#FAF8F4] dark:bg-[#141210] border-[#E6E0D4] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#9E2A2B]'
                }`}
              >
                <span className="mono block text-lg leading-tight">{s}</span>
                <span className="block text-[11px] font-semibold opacity-80">{item.key}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 md:gap-5 items-start">
        <section ref={mouthRef} className="card !p-4 sm:!p-6 flex flex-col gap-4 scroll-mt-20" aria-label={`Mouth for /${symbol}/`}>
          <div className="flex items-center gap-3">
            <span className="mono w-14 h-14 shrink-0 rounded-2xl bg-[#1C1917] dark:bg-[#F5F2EB] text-[#F4E4D5] dark:text-[#1C1917] flex items-center justify-center text-2xl">{symbol}</span>
            <div className="flex-1 min-w-0">
              <h3 className="serif m-0 text-xl text-[#1C1917] dark:text-[#F5F2EB]">as in “{sound.key}”</h3>
              <span className="muted text-xs font-semibold">{sound.type}</span>
            </div>
            <button type="button" onClick={() => speechService.speakWord(sound.key, preferredSpeechRate)} className="btn btn-p btn-sm shrink-0">
              <Volume2 className="w-4 h-4" />
              Hear “{sound.key}”
            </button>
          </div>

          <MouthPicture symbol={symbol} labels />

          <p className="m-0 text-[13px] leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
            <strong className="text-[#1C1917] dark:text-[#F5F2EB]">Touch your throat.</strong>{' '}
            {sound.voiced ? 'You should feel a buzz.' : 'You should feel no buzz, only air.'}
            {twin && (
              <>
                {' '}
                <span className="mono whitespace-nowrap">/{twin.symbol}/</span> has the same mouth, {twin.voiced ? 'with' : 'without'} the buzz.
              </>
            )}
          </p>

          {other && (
            <div className="border-t border-[#EAE4D8] dark:border-[#2E2924] pt-4 flex flex-col gap-3">
              <button type="button" aria-expanded={comparing} onClick={() => setComparing((v) => !v)} className="btn btn-g btn-sm self-start">
                {comparing ? 'Hide' : 'Compare with'} /{other.symbol}/ as in “{other.key}”
              </button>
              {comparing && (
                <>
                  <MouthPicture symbol={other.symbol} />
                  <p className="m-0 text-[13px] text-[#57534E] dark:text-[#A8A29E]">
                    <span className="mono crim">/{other.symbol}/</span> {other.how}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {sound.pairs.map(([a, b]) => (
                      <button key={a + b} type="button" className="pill" aria-label={`Hear ${a}, then ${b}`} onClick={() => speechService.speak(`${a}. ${b}.`, { rate: 0.7 })}>
                        <Volume2 className="w-3.5 h-3.5" />
                        {a} · {b}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </section>

        <section className="card !p-4 sm:!p-6 flex flex-col gap-4" aria-label="Steps and practice words">
          <div className="flex items-center justify-between gap-2">
            <h3 className="serif m-0 text-lg text-[#1C1917] dark:text-[#F5F2EB]">Three steps</h3>
            <span className="tag t-ochre">
              {index + 1} of {group.symbols.length}
            </span>
          </div>
          <ol className="m-0 p-0 list-none flex flex-col gap-2.5">
            {guide.steps.map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-[#1C1917] dark:text-[#F5F2EB]">
                <span className="mono w-6 h-6 shrink-0 rounded-full bg-[#F6E3E1] dark:bg-[#3A1D1D] text-[#9E2A2B] dark:text-[#F87171] flex items-center justify-center text-xs font-bold">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="rounded-2xl bg-[#F6EEDF] dark:bg-[#2A2218] px-4 py-3 text-[13px] leading-relaxed text-[#1C1917] dark:text-[#F5F2EB]">
            <strong>Nepali and English:</strong> <span className="np">{sound.nepali}</span>
            {showNepali && <p className="np m-0 mt-1.5">{guide.np}</p>}
          </div>

          <h3 className="serif m-0 text-lg text-[#1C1917] dark:text-[#F5F2EB]">Say these words</h3>
          {micMessage && (
            <p role="alert" className="crim m-0 text-[13px]">
              {micMessage}
            </p>
          )}
          <ul className="m-0 p-0 list-none flex flex-col gap-2">
            {words.map((item) => {
              const res = evalMap[item.word];
              const rec = recordingWord === item.word;
              return (
                <li key={item.word} className="rounded-2xl border border-[#EAE4D8] dark:border-[#2E2924] bg-[#FAF8F4] dark:bg-[#141210] px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="text-[15px] font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                        {item.word} <span className="mono muted text-xs font-normal">/{item.ipa}/</span>
                      </div>
                      {showNepali && <div className="np muted text-xs">{item.np}</div>}
                      {item.note && <div className="crim text-xs font-medium">{item.note}</div>}
                    </div>
                    <button type="button" aria-label={`Hear ${item.word}`} onClick={() => speechService.speakWord(item.word, preferredSpeechRate)} className="ibtn shrink-0">
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button type="button" aria-label={`Hear ${item.word} slowly`} onClick={() => speechService.speakWord(item.word, 0.65)} className="ibtn shrink-0">
                      <Turtle className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Say ${item.word}`}
                      disabled={recordingWord !== null}
                      onClick={() => practise(item.word)}
                      className={`w-10 h-10 shrink-0 rounded-full text-white flex items-center justify-center disabled:cursor-default ${
                        rec ? 'bg-[#B07D2E]' : recordingWord ? 'bg-[#9E2A2B] opacity-50' : 'bg-[#9E2A2B] hover:bg-[#872223]'
                      }`}
                    >
                      {rec ? <Radio className="w-4 h-4 motion-safe:animate-pulse" /> : <Mic className="w-4 h-4" />}
                    </button>
                  </div>
                  <div aria-live="polite" className="text-xs">
                    {rec && <span className="ochre font-bold">Listening… speak now</span>}
                    {res && !rec && (
                      <span className={`font-bold ${res.score >= 80 ? 'sage' : 'ochre'}`}>
                        {res.transcript ? `I heard “${res.transcript}” · ${res.score}%` : res.feedbackEnglish}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="flex justify-between gap-3">
        <button type="button" disabled={index === 0} onClick={() => step(-1)} className="btn btn-g disabled:opacity-40">
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
        <button type="button" disabled={index === group.symbols.length - 1} onClick={() => step(1)} className="btn btn-p disabled:opacity-40">
          Next sound
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
