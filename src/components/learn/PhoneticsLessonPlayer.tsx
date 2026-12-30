import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, HelpCircle, Volume2 } from 'lucide-react';
import type { PhoneticsLesson } from '../../data/phonetics/units';
import { soundBySymbol, type Sound } from '../../data/phonetics/sounds';
import { buildSoundQuiz } from '../../data/phonetics/quiz';
import { speechService } from '../../services/speech';
import { MouthPicture } from './MouthPicture';
import { QuizAnswer, QuizItem, QuizResult, QuizRunner } from './QuizRunner';
import { SayIt } from './SayIt';

interface PhoneticsLessonPlayerProps {
  lesson: PhoneticsLesson;
  nextLesson?: PhoneticsLesson;
  isDone: boolean;
  showNepali: boolean;
  onBack: () => void;
  onOpen: (id: string) => void;
  onSound: (sound: string, right: boolean) => void;
  onFinish: (lessonId: string) => void;
}

const SOUND_STEPS = ['Hear', 'Mouth', 'Say', 'Compare', 'Where', 'Quiz'];
const IDEA_STEPS = ['Learn', 'Say', 'Quiz'];

const play = (text: string, rate = 0.8) => speechService.speak(text, { rate });

function ListenButton({ text, label, big }: { text: string; label?: string; big?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label || `Listen to ${text}`}
      onClick={() => play(text)}
      className={`shrink-0 rounded-full bg-[#9E2A2B] text-white flex items-center justify-center hover:bg-[#872223] ${big ? 'w-14 h-14' : 'w-10 h-10'}`}
    >
      <Volume2 className={big ? 'w-6 h-6' : 'w-4 h-4'} />
    </button>
  );
}

/** "sheep" with the letters that make the sound picked out, when the spelling list names them. */
function SoundTile({ s }: { s: Sound }) {
  return (
    <div className="flex items-center gap-4">
      <span className="mono w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-3xl bg-[#1C1917] dark:bg-[#F5F2EB] text-[#F4E4D5] dark:text-[#1C1917] flex items-center justify-center text-3xl md:text-4xl">
        {s.symbol}
      </span>
      <div className="flex-1 min-w-0">
        <div className="serif text-2xl md:text-3xl leading-tight text-[#1C1917] dark:text-[#F5F2EB]">{s.key}</div>
        <div className="np muted text-sm">{s.keyNp}</div>
        <span className="tag t-ochre mt-1.5 inline-flex !whitespace-normal">{s.type}</span>
      </div>
      <ListenButton text={s.key} big />
    </div>
  );
}

function PairRow({ pair, sound, onSound }: { pair: string[]; sound: string; onSound: PhoneticsLessonPlayerProps['onSound'] }) {
  const [hidden, setHidden] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const isTesting = hidden !== null && picked === null;
  const test = () => {
    const word = pair[Math.random() < 0.5 ? 0 : 1];
    setPicked(null);
    setHidden(word);
    play(word);
  };
  const tap = (word: string) => {
    if (!isTesting) {
      play(word);
      return;
    }
    const right = word === hidden;
    setPicked(word);
    if (right) speechService.playCorrectTone();
    else speechService.playWrongTone();
    onSound(sound, right);
  };
  return (
    <div className="flex items-center gap-2">
      {pair.map((word) => {
        const state = picked === null ? '' : word === hidden ? 'ok' : word === picked ? 'no' : '';
        return (
          <button key={word} type="button" onClick={() => tap(word)} className={`opt flex-1 min-w-0 !px-3 ${state}`}>
            <span className="truncate">{word}</span>
            {isTesting ? <HelpCircle className="w-4 h-4 muted shrink-0" /> : <Volume2 className="w-4 h-4 muted shrink-0" />}
          </button>
        );
      })}
      <button type="button" onClick={test} className="btn btn-g btn-sm shrink-0 !px-3">
        {hidden === null ? 'Test me' : 'Again'}
      </button>
    </div>
  );
}

function SoundStep({ step, s, onSound, showNepali }: { step: number; s: Sound; onSound: PhoneticsLessonPlayerProps['onSound']; showNepali: boolean }) {
  if (step === 0) {
    return (
      <>
        <SoundTile s={s} />
        <p className="muted m-0 text-sm">Listen to each word a few times. Do not speak yet.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {s.words.map((w) => (
            <button key={w.word} type="button" onClick={() => play(w.word)} className="opt !py-2">
              <span className="min-w-0">
                {w.word} <span className="mono muted text-xs font-normal">/{w.ipa}/</span>
                {showNepali && <span className="np muted block text-xs font-normal">{w.np}</span>}
              </span>
              <Volume2 className="w-4 h-4 crim shrink-0" />
            </button>
          ))}
        </div>
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <MouthPicture symbol={s.symbol} />
        <div className="flex items-start gap-3">
          <ListenButton text={s.key} />
          <div className="min-w-0">
            <strong className="block text-[15px] text-[#1C1917] dark:text-[#F5F2EB]">{s.how}</strong>
            <span className="np muted block text-sm mt-0.5">{s.nepali}</span>
          </div>
        </div>
      </>
    );
  }
  if (step === 2) {
    return (
      <>
        <p className="muted m-0 text-sm">Listen first, then say it out loud. Start with the word, then the line.</p>
        <div className="flex flex-col gap-2">
          {s.words.slice(0, 4).map((w) => (
            <SayIt key={w.word} text={w.word} ipa={w.ipa} np={showNepali ? w.np : undefined} onResult={(ok) => onSound(s.symbol, ok)} />
          ))}
          <SayIt text={s.phrase} />
        </div>
      </>
    );
  }
  if (step === 3) {
    const other = s.contrast ? soundBySymbol.get(s.contrast) : undefined;
    return (
      <>
        <div className="rounded-2xl p-3.5 bg-[#F5EBD6]/60 dark:bg-amber-950/20 text-sm">
          <strong className="ochre block">Next to Nepali</strong>
          <span className="np text-[#3D342B] dark:text-[#D6CFC4]">{s.nepali}</span>
        </div>
        {s.pairs.length > 0 ? (
          <>
            <p className="m-0 text-sm text-[#3D342B] dark:text-[#D6CFC4]">
              {other ? (
                <>
                  Left is <b className="mono">/{s.symbol}/</b>, right is <b className="mono">/{other.symbol}/</b>.
                </>
              ) : (
                <>Left has the sound, right does not.</>
              )}{' '}
              Tap to listen. Then press “Test me” and pick the one you hear.
            </p>
            <div className="flex flex-col gap-2">
              {s.pairs.map((p) => (
                <PairRow key={p.join()} pair={p} sound={s.symbol} onSound={onSound} />
              ))}
            </div>
          </>
        ) : (
          <p className="muted m-0 text-sm">No other English sound is easily confused with this one. Listen to the words again and move on.</p>
        )}
      </>
    );
  }
  const places = [
    { label: 'Start', word: s.start },
    { label: 'Middle', word: s.middle },
    { label: 'End', word: s.end },
  ];
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        {places.map((p) => (
          <button
            key={p.label}
            type="button"
            disabled={!p.word}
            onClick={() => p.word && play(p.word)}
            className="rounded-2xl border border-[#EAE4D8] dark:border-[#2E2924] bg-[#FAF7F2] dark:bg-[#141210] p-3 text-center disabled:opacity-60"
          >
            <span className="eyebrow block">{p.label}</span>
            <span className="serif block text-base md:text-lg text-[#1C1917] dark:text-[#F5F2EB] truncate">{p.word || '—'}</span>
            <span className="muted block text-[10px]">{p.word ? 'tap to hear' : 'not used here'}</span>
          </button>
        ))}
      </div>
      <div>
        <h3 className="serif h3 text-[#1C1917] dark:text-[#F5F2EB] mb-2">Letters that make this sound</h3>
        <ul className="m-0 p-0 list-none grid sm:grid-cols-2 gap-2">
          {s.spellings.map((sp) => {
            const [letters, ...rest] = sp.split(' ');
            const examples = rest.join(' ');
            return (
              <li key={sp}>
                <button type="button" onClick={() => play(examples)} className="opt w-full !min-h-[46px]">
                  <span className="min-w-0">
                    <b className="mono crim">{letters}</b> <span className="font-normal">{examples}</span>
                  </span>
                  <Volume2 className="w-4 h-4 muted shrink-0" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export function PhoneticsLessonPlayer({ lesson, nextLesson, isDone, showNepali, onBack, onOpen, onSound, onFinish }: PhoneticsLessonPlayerProps) {
  const steps = lesson.kind === 'sound' ? SOUND_STEPS : IDEA_STEPS;
  const [step, setStep] = useState(0);
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[] | null>(null);
  const isQuiz = step === steps.length - 1;

  const quiz = useMemo<QuizItem[]>(() => {
    if (lesson.kind === 'sound') return buildSoundQuiz(lesson.sounds, lesson.sounds.length > 1 ? 8 : 6);
    return lesson.quiz.map((q, i) => ({
      id: `${lesson.id}-${i}`,
      q: q.q,
      say: q.say,
      options: q.options,
      answer: q.options[0],
      why: q.why,
    }));
    // A new round makes a new set of questions
  }, [lesson, round]);
  const passMark = Math.ceil(quiz.length * 0.7);

  const goTo = (i: number) => {
    speechService.stop();
    setStep(i);
    if (i === steps.length - 1) {
      setAnswers(null);
      setRound((r) => r + 1);
    }
    window.scrollTo({ top: 0 });
  };

  const finish = (list: QuizAnswer[]) => {
    setAnswers(list);
    if (list.filter((a) => a.right).length >= passMark) {
      speechService.playCelebrationChime('milestone');
      onFinish(lesson.id);
    }
  };

  const passed = answers !== null && answers.filter((a) => a.right).length >= passMark;

  return (
    <div className="main w-full max-w-[820px] mx-auto px-4 lg:px-10 pt-4 md:pt-7 pb-28 flex flex-col gap-4 md:gap-5">
      <div className="flex items-center gap-3">
        <button type="button" onClick={onBack} aria-label="Back to Phonetics" className="ibtn shrink-0">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 min-w-0">
          <span className="eyebrow block">Phonetics · {lesson.num}</span>
          <h1 className="serif m-0 text-xl md:text-[28px] leading-tight text-[#1C1917] dark:text-[#F5F2EB]">{lesson.title}</h1>
        </div>
        {isDone && (
          <span className="tag t-sage shrink-0">
            <Check className="w-3.5 h-3.5" /> Done
          </span>
        )}
      </div>

      <nav aria-label="Lesson steps" className="flex gap-1.5">
        {steps.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-current={i === step ? 'step' : undefined}
            onClick={() => goTo(i)}
            className="flex-1 min-w-0 pt-1 pb-1.5 text-center"
          >
            <span className={`block h-1.5 rounded-full ${i < step ? 'bg-[#2D6A4F]' : i === step ? 'bg-[#9E2A2B]' : 'bg-[#E3DBCD] dark:bg-[#2E2924]'}`} />
            <span className={`block text-[11px] md:text-xs font-bold mt-1.5 truncate ${i === step ? 'text-[#1C1917] dark:text-[#F5F2EB]' : 'muted'}`}>{name}</span>
          </button>
        ))}
      </nav>

      {lesson.kind === 'sound' &&
        !isQuiz &&
        lesson.sounds.map((symbol) => {
          const s = soundBySymbol.get(symbol)!;
          return (
            <section key={`${symbol}-${step}`} className="card flex flex-col gap-4" aria-label={`Sound ${s.key}`}>
              {step > 0 && (
                <div className="flex items-center gap-2.5">
                  <span className="mono ico sm i-ink !text-base">{s.symbol}</span>
                  <h2 className="serif m-0 text-lg text-[#1C1917] dark:text-[#F5F2EB]">as in “{s.key}”</h2>
                </div>
              )}
              <SoundStep step={step} s={s} onSound={onSound} showNepali={showNepali} />
            </section>
          );
        })}

      {lesson.kind === 'idea' && step === 0 && (
        <>
          <section className="card sand flex flex-col gap-2">
            <p className="serif m-0 text-lg md:text-xl leading-snug text-[#1C1917] dark:text-[#F5F2EB]">{lesson.intro}</p>
            {showNepali && <p className="np muted m-0 text-sm">{lesson.introNp}</p>}
          </section>
          <div className="grid md:grid-cols-2 gap-3">
            {lesson.cards.map((c) => (
              <section key={c.head} className="card !p-4 flex items-start gap-3">
                <ListenButton text={c.say || c.head} label={`Listen: ${c.head}`} />
                <div className="min-w-0">
                  <div className="serif text-lg leading-tight text-[#1C1917] dark:text-[#F5F2EB]">
                    {c.head} {c.ipa && <span className="mono crim text-sm">{c.ipa}</span>}
                  </div>
                  <p className="m-0 mt-1 text-sm text-[#3D342B] dark:text-[#D6CFC4]">{c.note}</p>
                  {showNepali && <p className="np muted m-0 mt-0.5 text-[13px]">{c.np}</p>}
                </div>
              </section>
            ))}
          </div>
        </>
      )}

      {lesson.kind === 'idea' && step === 1 && (
        <section className="card flex flex-col gap-3">
          <p className="muted m-0 text-sm">Listen, then say it out loud. Copy the voice as closely as you can.</p>
          {lesson.sayIt.map((line) => (
            <SayIt key={line} text={line} />
          ))}
        </section>
      )}

      {isQuiz &&
        (answers === null ? (
          <QuizRunner key={round} items={quiz} showNepali={showNepali} onAnswer={(a) => a.item.sound && onSound(a.item.sound, a.right)} onDone={finish} />
        ) : (
          <QuizResult
            answers={answers}
            passMark={passMark}
            title={passed ? 'Lesson finished' : 'Almost there'}
            note={passed ? 'These sounds now count in your progress.' : `You need ${passMark} right to finish. Listen to the ones you missed, then try again.`}
            onRetry={() => {
              setAnswers(null);
              setRound((r) => r + 1);
            }}
          >
            {passed && nextLesson && (
              <button type="button" className="btn btn-p" onClick={() => onOpen(nextLesson.id)}>
                Next: {nextLesson.num}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <button type="button" className="btn btn-g" onClick={onBack}>
              All units
            </button>
          </QuizResult>
        ))}

      {!isQuiz && (
        <div className="flex items-center justify-between gap-3">
          <button type="button" className={`btn btn-g ${step === 0 ? "invisible" : ""}`} onClick={() => goTo(step - 1)}>
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <button type="button" className="btn btn-p" onClick={() => goTo(step + 1)}>
            {steps[step + 1]}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
