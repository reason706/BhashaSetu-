import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, AudioLines, Check, ChevronDown, Ear, Languages, Mic, Play, Search, Target, Volume2, Waves, X } from 'lucide-react';
import type { PhoneticsProgress } from '../types/curriculum';
import { SOUNDS, soundBySymbol, LETTERS, type Sound, type SoundKind } from '../data/phonetics/sounds';
import { PHONETICS_LESSONS, PHONETICS_UNITS, lessonForSound } from '../data/phonetics/units';
import { buildSoundQuiz } from '../data/phonetics/quiz';
import { EMPTY_PHONETICS, soundStatus } from '../services/phoneticsProgress';
import { speechService } from '../services/speech';
import { MODAL_BACKDROP_CLASS, backdropDismiss, useModalBehavior } from '../hooks/useModalBehavior';
import { sample } from '../utils/shuffle';
import { MouthPicture } from './learn/MouthPicture';
import { PhoneticsLessonPlayer } from './learn/PhoneticsLessonPlayer';
import { QuizAnswer, QuizItem, QuizResult, QuizRunner } from './learn/QuizRunner';
import { SayIt } from './learn/SayIt';
import type { ArenaToolTab } from './PracticeArenaView';

interface PhoneticsViewProps {
  progress?: PhoneticsProgress;
  showNepali: boolean;
  /** Open this unit first, e.g. when coming from a lesson */
  initialUnit?: number | null;
  onSound: (sound: string, right: boolean) => void;
  onFinishLesson: (lessonId: string) => void;
  onOpenTool: (tool: ArenaToolTab) => void;
}

type Tab = 'learn' | 'chart' | 'practise';
type Drill = 'ear' | 'symbol' | 'weak' | 'say';

const KIND_LABELS: Record<SoundKind, string> = {
  short: 'Short vowels',
  long: 'Long vowels',
  glide: 'Gliding vowels',
  consonant: 'Consonants',
};

const STATUS_STYLE = {
  new: 'bg-white dark:bg-[#1A1714] border-[#E6E0D4] dark:border-[#2E2924] text-[#1C1917] dark:text-[#F5F2EB]',
  learning: 'bg-[#F5EBD6] dark:bg-amber-950/40 border-[#E3CFA3] dark:border-amber-900 text-[#6B4D1E] dark:text-amber-200',
  strong: 'bg-[#E3EFE8] dark:bg-emerald-950/40 border-[#A9CDB9] dark:border-emerald-900 text-[#1F5C3D] dark:text-emerald-200',
};
const STATUS_LABEL = { new: 'New', learning: 'Learning', strong: 'Strong' };

export function PhoneticsView({ progress = EMPTY_PHONETICS, showNepali, initialUnit, onSound, onFinishLesson, onOpenTool }: PhoneticsViewProps) {
  const done = useMemo(() => new Set(progress.doneLessonIds), [progress.doneLessonIds]);
  const nextUp = PHONETICS_LESSONS.find((l) => !done.has(l.id)) || PHONETICS_LESSONS[0];
  const allDone = PHONETICS_LESSONS.every((l) => done.has(l.id));

  const [tab, setTab] = useState<Tab>('learn');
  const [openUnit, setOpenUnit] = useState<number | null>(initialUnit ?? nextUp.unit);
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [drill, setDrill] = useState<Drill | null>(null);
  const [chartSound, setChartSound] = useState<string | null>(null);

  useEffect(() => {
    if (!initialUnit) return;
    setOpenUnit(initialUnit);
    document.getElementById(`ph-unit-${initialUnit}`)?.scrollIntoView({ block: 'center' });
  }, [initialUnit]);
  useEffect(() => () => speechService.stop(), []);

  const statusOf = (symbol: string) => soundStatus(progress.sounds[symbol]);
  const strong = SOUNDS.filter((s) => statusOf(s.symbol) === 'strong').length;
  const learning = SOUNDS.filter((s) => statusOf(s.symbol) === 'learning').length;
  const answersTotal = Object.values(progress.sounds).reduce((n, r) => n + r.ok + r.no, 0);
  const answersRight = Object.values(progress.sounds).reduce((n, r) => n + r.ok, 0);

  const openLesson = (id: string) => {
    setChartSound(null);
    setLessonId(id);
    window.scrollTo({ top: 0 });
  };

  const lesson = lessonId ? PHONETICS_LESSONS.find((l) => l.id === lessonId) : undefined;
  if (lesson) {
    const following = PHONETICS_LESSONS[PHONETICS_LESSONS.indexOf(lesson) + 1];
    return (
      <PhoneticsLessonPlayer
        key={lesson.id}
        lesson={lesson}
        nextLesson={following}
        isDone={done.has(lesson.id)}
        showNepali={showNepali}
        onBack={() => {
          setOpenUnit(lesson.unit);
          setLessonId(null);
        }}
        onOpen={openLesson}
        onSound={onSound}
        onFinish={onFinishLesson}
      />
    );
  }
  if (drill) {
    return <DrillScreen kind={drill} progress={progress} showNepali={showNepali} onSound={onSound} onBack={() => setDrill(null)} />;
  }

  const stats = [
    { key: 'lessons', tone: 'i-crim', Icon: AudioLines, v: done.size, of: PHONETICS_LESSONS.length, l: 'Lessons' },
    { key: 'strong', tone: 'i-sage', Icon: Check, v: strong, of: SOUNDS.length, l: 'Strong sounds' },
    { key: 'acc', tone: 'i-ochre', Icon: Target, v: answersTotal ? `${Math.round((answersRight / answersTotal) * 100)}%` : '—', of: null, l: 'Right answers' },
  ];

  return (
    <div className="main w-full max-w-[1240px] mx-auto px-4 lg:px-10 pt-4 md:pt-7 pb-28 flex flex-col gap-5 md:gap-6">
      <div>
        <h1 className="serif m-0 text-[28px] md:text-[34px] leading-[1.1] text-[#1C1917] dark:text-[#F5F2EB]">Phonetics</h1>
        <p className="muted m-0 mt-1.5 text-sm md:text-[15px]">
          The 44 sounds of English, from the first one to a natural accent.
          {showNepali && <span className="np block text-[13px]">अंग्रेजीका ४४ ध्वनि, सुरुदेखि स्वाभाविक उच्चारणसम्म।</span>}
        </p>
      </div>

      <section aria-label="Phonetics progress" className="card !px-3 !py-2.5 md:!px-5 md:!py-3 !rounded-2xl md:!rounded-[20px] flex items-center justify-between gap-2">
        {stats.map((st, i) => (
          <React.Fragment key={st.key}>
            {i > 0 && <span aria-hidden="true" className="w-px h-7 bg-[#EAE4D8] dark:bg-[#2E2924]" />}
            <div className="flex items-center gap-[7px] md:gap-2.5 min-w-0">
              <span className={`ico xs ${st.tone} hidden md:flex`}>
                <st.Icon className="w-3.5 h-3.5" />
              </span>
              <span>
                <span className="serif block text-lg md:text-xl leading-[1.1] text-[#1C1917] dark:text-[#F5F2EB]">
                  {st.v}
                  {st.of !== null && <small className="muted text-xs font-semibold font-sans">/{st.of}</small>}
                </span>
                <span className="muted block text-[10px] md:text-[11px] font-semibold whitespace-nowrap">{st.l}</span>
              </span>
            </div>
          </React.Fragment>
        ))}
      </section>

      <button
        type="button"
        onClick={() => openLesson(nextUp.id)}
        className="flex items-center gap-3 p-2.5 pr-3 rounded-[18px] bg-[#1C1917] dark:bg-[#F5F2EB] text-[#F5F2EB] dark:text-[#1C1917] text-left shadow-[0_14px_28px_-18px_rgba(28,25,23,0.6)] hover:-translate-y-px transition-transform"
      >
        <span className="mono w-11 h-11 shrink-0 rounded-xl bg-[#9E2A2B] text-white flex items-center justify-center text-sm font-bold">{nextUp.num}</span>
        <span className="flex-1 min-w-0">
          <span className="block text-[11px] font-extrabold tracking-[0.1em] text-[#E9C77B] dark:text-[#9E2A2B]">
            {allDone ? 'START AGAIN' : done.size ? 'CONTINUE' : 'START HERE'} · UNIT {nextUp.unit}
          </span>
          <span className="block text-sm font-bold truncate">{nextUp.title}</span>
        </span>
        <span className="w-10 h-10 shrink-0 rounded-full bg-[#E9C77B] text-[#1C1917] flex items-center justify-center">
          <Play className="w-3.5 h-3.5 fill-current" />
        </span>
      </button>

      <div className="seg self-start" role="tablist" aria-label="Phonetics sections">
        {(
          [
            ['learn', 'Learn'],
            ['chart', 'Sound chart'],
            ['practise', 'Practise'],
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'learn' && (
        <div className="flex flex-col gap-3">
          {PHONETICS_UNITS.map((u) => {
            const unitDone = u.lessons.filter((l) => done.has(l.id)).length;
            const isOpen = openUnit === u.n;
            const finished = unitDone === u.lessons.length;
            return (
              <section key={u.n} id={`ph-unit-${u.n}`} className="card !p-0 overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenUnit(isOpen ? null : u.n)}
                  className={`w-full flex items-center gap-3 px-4 md:px-5 py-3.5 text-left ${isOpen ? 'bg-[#EDE5D6] dark:bg-[#221E1A]' : ''}`}
                >
                  <span className={`serif w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-base ${finished ? 'bg-[#2D6A4F] text-white' : 'bg-[#F8E7E3] text-[#9E2A2B] dark:bg-red-950/40 dark:text-red-200'}`}>
                    {finished ? <Check className="w-5 h-5" /> : u.n}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="serif block text-base md:text-lg leading-tight text-[#1C1917] dark:text-[#F5F2EB]">{u.title}</span>
                    <span className="np muted block text-xs">{u.np}</span>
                  </span>
                  <span className="mono muted text-xs font-bold shrink-0">
                    {unitDone}/{u.lessons.length}
                  </span>
                  <ChevronDown className={`w-4 h-4 muted shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div>
                    <p className="muted m-0 px-4 md:px-5 pt-3 pb-1 text-sm">{u.about}</p>
                    <ul className="m-0 p-0 list-none divide-y divide-[#F0EADF] dark:divide-[#2E2924]">
                      {u.lessons.map((l) => (
                        <li key={l.id}>
                          <button type="button" onClick={() => openLesson(l.id)} className="w-full min-h-[56px] flex items-center gap-3 px-4 md:px-5 py-2.5 text-left hover:bg-[#FAF7F2] dark:hover:bg-[#221E1A]">
                            <span className="mono muted w-9 shrink-0 text-[13px] font-bold">{l.num}</span>
                            <span className="flex-1 min-w-0">
                              <span className="block text-[15px] font-bold text-[#1C1917] dark:text-[#F5F2EB]">{l.title}</span>
                              <span className="np muted block text-xs truncate">{l.np}</span>
                            </span>
                            {done.has(l.id) ? (
                              <span className="tag t-sage shrink-0">Done</span>
                            ) : l.id === nextUp.id ? (
                              <span className="tag t-crim shrink-0">Next</span>
                            ) : (
                              <Play className="w-3.5 h-3.5 muted shrink-0" />
                            )}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {tab === 'chart' && <SoundChart statusOf={statusOf} onPick={setChartSound} />}

      {tab === 'practise' && (
        <>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4">
            {(
              [
                ['ear', Ear, 'i-crim', 'Ear training', 'Ship or sheep? Hear a word and pick it.'],
                ['symbol', Languages, 'i-ochre', 'Read the symbols', 'Match /kæt/ with “cat”, and back again.'],
                ['say', Mic, 'i-sage', 'Say it', 'Ten words to say out loud, with a voice check.'],
                ['weak', Target, 'i-ink', 'My weak sounds', learning ? `${learning} ${learning === 1 ? 'sound needs' : 'sounds need'} more practice.` : 'Opens after your first quiz answers.'],
              ] as [Drill, typeof Ear, string, string, string][]
            ).map(([id, Icon, tone, title, text]) => (
              <button
                key={id}
                type="button"
                disabled={id === 'weak' && learning === 0}
                onClick={() => {
                  setDrill(id);
                  window.scrollTo({ top: 0 });
                }}
                className="card hov !p-4 flex sm:flex-col items-center sm:items-start gap-3 text-left disabled:opacity-60 disabled:pointer-events-none"
              >
                <span className={`ico ${tone}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <span className="min-w-0">
                  <span className="serif block text-[17px] text-[#1C1917] dark:text-[#F5F2EB]">{title}</span>
                  <span className="muted block text-[13px]">{text}</span>
                </span>
              </button>
            ))}
          </div>
          <section className="flex flex-col gap-3">
            <h2 className="serif h2 text-[#1C1917] dark:text-[#F5F2EB]">More accent practice</h2>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {(
                [
                  ['connected-speech', Waves, 'Connected speech', 'How words join together'],
                  ['shadowing', Volume2, 'Shadowing', 'Listen and repeat, hands free'],
                  ['detective', Search, 'Silent-letter detective', 'Find the letters nobody says'],
                  ['minimal-pairs', Ear, 'Minimal pair lab', 'Every pair of sounds people mix up'],
                  ['articulation-guide', Mic, 'Mouth and tongue guide', 'All 44 sounds, step by step'],
                ] as [ArenaToolTab, typeof Ear, string, string][]
              ).map(([tool, Icon, title, text]) => (
                <button key={tool} type="button" onClick={() => onOpenTool(tool)} className="card hov !p-3.5 flex items-center gap-3 text-left">
                  <span className="ico sm i-crim">
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">{title}</span>
                    <span className="muted block text-xs">{text}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      <SoundSheet symbol={chartSound} statusOf={statusOf} showNepali={showNepali} onClose={() => setChartSound(null)} onOpenLesson={openLesson} />
    </div>
  );
}

function SoundChart({ statusOf, onPick }: { statusOf: (s: string) => keyof typeof STATUS_STYLE; onPick: (s: string) => void }) {
  const [showLetters, setShowLetters] = useState(false);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2 text-xs font-bold" aria-label="Colours">
        {(['new', 'learning', 'strong'] as const).map((s) => (
          <span key={s} className={`px-2.5 py-1 rounded-full border ${STATUS_STYLE[s]}`}>
            {STATUS_LABEL[s]}
          </span>
        ))}
      </div>
      {(Object.keys(KIND_LABELS) as SoundKind[]).map((kind) => (
        <section key={kind}>
          <h2 className="serif h3 text-[#1C1917] dark:text-[#F5F2EB] mb-2.5">{KIND_LABELS[kind]}</h2>
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2">
            {SOUNDS.filter((s) => s.kind === kind).map((s) => (
              <button
                key={s.symbol}
                type="button"
                aria-label={`/${s.symbol}/ as in ${s.key}, ${STATUS_LABEL[statusOf(s.symbol)]}`}
                onClick={() => {
                  speechService.speak(s.key, { rate: 0.8 });
                  onPick(s.symbol);
                }}
                className={`rounded-2xl border py-3 text-center transition-transform hover:-translate-y-0.5 ${STATUS_STYLE[statusOf(s.symbol)]}`}
              >
                <span className="mono block text-xl md:text-2xl leading-tight">{s.symbol}</span>
                <span className="block text-xs font-semibold opacity-80">{s.key}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <section className="card !p-0 overflow-hidden">
        <button type="button" aria-expanded={showLetters} onClick={() => setShowLetters((v) => !v)} className="w-full flex items-center justify-between px-4 md:px-5 py-3.5 text-left">
          <span className="serif text-base md:text-lg text-[#1C1917] dark:text-[#F5F2EB]">The 26 letters and their names</span>
          <ChevronDown className={`w-4 h-4 muted transition-transform ${showLetters ? 'rotate-180' : ''}`} />
        </button>
        {showLetters && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 p-4 pt-0">
            {LETTERS.map(([letter, ipa, np, sounds]) => (
              <button key={letter} type="button" onClick={() => speechService.speak(letter === 'Z' ? 'zed' : letter, { rate: 0.8 })} className="opt !min-h-[48px]">
                <span className="min-w-0">
                  <b className="serif text-lg">{letter}</b> <span className="mono muted text-xs">/{ipa}/</span> <span className="np text-xs">{np}</span>
                  <span className="muted block text-xs font-normal">{sounds}</span>
                </span>
                <Volume2 className="w-4 h-4 muted shrink-0" />
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function SoundSheet({
  symbol,
  statusOf,
  showNepali,
  onClose,
  onOpenLesson,
}: {
  symbol: string | null;
  statusOf: (s: string) => keyof typeof STATUS_STYLE;
  showNepali: boolean;
  onClose: () => void;
  onOpenLesson: (id: string) => void;
}) {
  useModalBehavior(symbol !== null, onClose);
  const s: Sound | undefined = symbol ? soundBySymbol.get(symbol) : undefined;
  if (!s) return null;
  const lesson = lessonForSound(s.symbol);
  return (
    <div className={`fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4 ${MODAL_BACKDROP_CLASS}`} onMouseDown={backdropDismiss(onClose)}>
      <div role="dialog" aria-modal="true" aria-label={`Sound /${s.symbol}/`} className="pp-sheet max-w-xl">
        <span className="pp-grab" aria-hidden="true" />
        <div className="flex items-center gap-3 mb-4">
          <span className="mono w-14 h-14 shrink-0 rounded-2xl bg-[#1C1917] dark:bg-[#F5F2EB] text-[#F4E4D5] dark:text-[#1C1917] flex items-center justify-center text-2xl">{s.symbol}</span>
          <div className="flex-1 min-w-0">
            <h2 className="serif m-0 text-xl text-[#1C1917] dark:text-[#F5F2EB]">as in “{s.key}”</h2>
            <span className="muted text-xs font-semibold">
              {s.type} · {STATUS_LABEL[statusOf(s.symbol)]}
            </span>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="ibtn shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>
        <MouthPicture symbol={s.symbol} />
        <p className="m-0 mt-3 text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">{s.how}</p>
        <p className="np muted m-0 mt-1 text-sm">{s.nepali}</p>
        <div className="flex flex-wrap gap-2 my-4">
          {s.words.map((w) => (
            <button key={w.word} type="button" onClick={() => speechService.speak(w.word, { rate: 0.8 })} className="pill" title={showNepali ? w.np : undefined}>
              <Volume2 className="w-3.5 h-3.5" />
              {w.word}
            </button>
          ))}
        </div>
        {lesson && (
          <button type="button" className="btn btn-p w-full" onClick={() => onOpenLesson(lesson.id)}>
            Open lesson {lesson.num}
          </button>
        )}
      </div>
    </div>
  );
}

const DRILL_TITLE: Record<Drill, string> = {
  ear: 'Ear training',
  symbol: 'Read the symbols',
  weak: 'My weak sounds',
  say: 'Say it',
};

function DrillScreen({
  kind,
  progress,
  showNepali,
  onSound,
  onBack,
}: {
  kind: Drill;
  progress: PhoneticsProgress;
  showNepali: boolean;
  onSound: (sound: string, right: boolean) => void;
  onBack: () => void;
}) {
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[] | null>(null);

  // The set is chosen when a round starts; answers given during the round must not reshuffle it
  const { items, words } = useMemo<{ items: QuizItem[]; words: { sound: string; word: string; ipa: string; np: string }[] }>(() => {
    const met = SOUNDS.filter((s) => progress.sounds[s.symbol]).map((s) => s.symbol);
    const pool = met.length >= 6 ? met : SOUNDS.map((s) => s.symbol);
    if (kind === 'say') {
      return {
        items: [],
        words: sample(pool, 10).map((symbol) => ({ sound: symbol, ...sample(soundBySymbol.get(symbol)!.words, 1)[0] })),
      };
    }
    if (kind === 'weak') {
      const weak = met
        .filter((s) => soundStatus(progress.sounds[s]) === 'learning')
        .sort((a, b) => progress.sounds[b].no / (progress.sounds[b].ok + progress.sounds[b].no) - progress.sounds[a].no / (progress.sounds[a].ok + progress.sounds[a].no))
        .slice(0, 5);
      return { items: buildSoundQuiz(weak, 10), words: [] };
    }
    return { items: buildSoundQuiz(sample(pool, 10), 10, [kind]), words: [] };
  }, [kind, round]);

  const again = () => {
    setAnswers(null);
    setRound((r) => r + 1);
  };

  return (
    <div className="main w-full max-w-[820px] mx-auto px-4 lg:px-10 pt-4 md:pt-7 pb-28 flex flex-col gap-4 md:gap-5">
      <div className="flex items-center gap-3">
        <button type="button" onClick={onBack} aria-label="Back to Phonetics" className="ibtn shrink-0">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <span className="eyebrow block">Phonetics · Practise</span>
          <h1 className="serif m-0 text-xl md:text-[28px] leading-tight text-[#1C1917] dark:text-[#F5F2EB]">{DRILL_TITLE[kind]}</h1>
        </div>
      </div>
      {kind === 'say' ? (
        <section className="card flex flex-col gap-2.5">
          {words.map((w) => (
            <SayIt key={`${round}-${w.sound}`} text={w.word} ipa={w.ipa} np={showNepali ? w.np : undefined} onResult={(ok) => onSound(w.sound, ok)} />
          ))}
          <button type="button" className="btn btn-g self-center mt-2" onClick={again}>
            Ten new words
          </button>
        </section>
      ) : answers === null ? (
        <QuizRunner key={round} items={items} showNepali={showNepali} onAnswer={(a) => a.item.sound && onSound(a.item.sound, a.right)} onDone={setAnswers} />
      ) : (
        <QuizResult answers={answers} title={answers.every((a) => a.right) ? 'All right!' : 'Round finished'} onRetry={again}>
          <button type="button" className="btn btn-g" onClick={onBack}>
            Back to Phonetics
          </button>
        </QuizResult>
      )}
    </div>
  );
}
