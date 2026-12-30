import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, RotateCcw, Volume2, X } from 'lucide-react';
import { speechService } from '../../services/speech';
import { shuffled } from '../../utils/shuffle';

export interface QuizItem {
  id: string;
  q: string;
  sub?: string;
  /** Played when the question opens, and again with the listen button */
  say?: string;
  options: string[];
  answer: string;
  /** Shown after a wrong answer */
  why?: string;
  /** Which sound this question practises */
  sound?: string;
  /** Show the options in the symbol font */
  mono?: boolean;
}

export interface QuizAnswer {
  item: QuizItem;
  picked: string;
  right: boolean;
}

interface QuizRunnerProps {
  items: QuizItem[];
  rate?: number;
  showNepali?: boolean;
  onAnswer?: (answer: QuizAnswer) => void;
  onDone: (answers: QuizAnswer[]) => void;
  doneLabel?: string;
}

/** One question at a time: used by lesson checks, warm-ups, the placement test and Phonetics. */
export function QuizRunner({ items, rate = 0.85, showNepali = true, onAnswer, onDone, doneLabel = 'See result' }: QuizRunnerProps) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const item = items[idx];
  const options = useMemo(() => (item ? shuffled(item.options) : []), [item]);

  useEffect(() => {
    if (item?.say) speechService.speak(item.say, { rate });
    return () => speechService.stop();
  }, [item, rate]);

  if (!item) return null;
  const isRight = picked === item.answer;
  const isLast = idx === items.length - 1;

  const pick = (option: string) => {
    if (picked !== null) return;
    const right = option === item.answer;
    const answer = { item, picked: option, right };
    setPicked(option);
    setAnswers((prev) => [...prev, answer]);
    if (right) speechService.playCorrectTone();
    else speechService.playWrongTone();
    onAnswer?.(answer);
  };

  const next = () => {
    if (isLast) {
      onDone(answers);
      return;
    }
    setPicked(null);
    setIdx((i) => i + 1);
  };

  return (
    <section className="card flex flex-col gap-4" aria-label={`Question ${idx + 1} of ${items.length}`}>
      <div className="flex items-center gap-3">
        <span className="track flex-1">
          <span className="fill" style={{ width: `${((idx + (picked ? 1 : 0)) / items.length) * 100}%` }} />
        </span>
        <span className="mono muted text-xs font-bold">
          {idx + 1}/{items.length}
        </span>
      </div>

      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="serif m-0 text-lg md:text-xl leading-snug text-[#1C1917] dark:text-[#F5F2EB]">{item.q}</h3>
          {item.sub && <p className="np muted m-0 mt-1 text-sm">{item.sub}</p>}
        </div>
        {item.say && (
          <button
            type="button"
            aria-label="Listen again"
            onClick={() => speechService.speak(item.say!, { rate })}
            className="w-12 h-12 shrink-0 rounded-full bg-[#9E2A2B] text-white flex items-center justify-center hover:bg-[#872223]"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {options.map((option) => {
          const state =
            picked === null ? '' : option === item.answer ? 'ok' : option === picked ? 'no' : 'opacity-60';
          return (
            <button
              key={option}
              type="button"
              disabled={picked !== null}
              onClick={() => pick(option)}
              className={`opt ${state} ${item.mono ? 'mono' : ''} flex items-center justify-between gap-2 text-left`}
            >
              <span className="min-w-0 break-words">{option}</span>
              {picked !== null && option === item.answer && <Check className="w-4 h-4 shrink-0" />}
              {picked === option && !isRight && <X className="w-4 h-4 shrink-0" />}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className={picked === null ? 'hidden' : 'flex flex-col sm:flex-row sm:items-center gap-3'}>
        <p className="flex-1 m-0 text-sm text-[#3D342B] dark:text-[#D6CFC4]">
          <strong className={isRight ? 'sage' : 'crim'}>{isRight ? 'Right!' : `It’s “${item.answer}”.`}</strong>{' '}
          {item.why && showNepali && <span className="np">{item.why}</span>}
        </p>
        <button type="button" onClick={next} className="btn btn-p shrink-0">
          {isLast ? doneLabel : 'Next'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}

interface QuizResultProps {
  answers: QuizAnswer[];
  passMark?: number;
  title: string;
  note?: string;
  onRetry?: () => void;
  children?: React.ReactNode;
}

export function QuizResult({ answers, passMark, title, note, onRetry, children }: QuizResultProps) {
  const right = answers.filter((a) => a.right).length;
  const passed = passMark === undefined || right >= passMark;
  const missed = answers.filter((a) => !a.right);
  return (
    <section className="card flex flex-col gap-4 text-center items-center">
      <span
        className={`serif w-20 h-20 rounded-full flex items-center justify-center text-2xl ${
          passed
            ? 'bg-[#E3EFE8] text-[#1F5C3D] dark:bg-emerald-950/50 dark:text-emerald-300'
            : 'bg-[#F5EBD6] text-[#6B4D1E] dark:bg-amber-950/50 dark:text-amber-300'
        }`}
      >
        {right}/{answers.length}
      </span>
      <div>
        <h3 className="serif m-0 text-xl md:text-2xl text-[#1C1917] dark:text-[#F5F2EB]">{title}</h3>
        {note && <p className="muted m-0 mt-1 text-sm">{note}</p>}
      </div>
      {missed.length > 0 && (
        <ul className="w-full m-0 p-0 list-none text-left divide-y divide-[#EFE9DD] dark:divide-[#2E2924]">
          {missed.map((a) => (
            <li key={a.item.id} className="py-2.5 flex items-center gap-3 text-sm">
              <button
                type="button"
                aria-label={`Listen to ${a.item.say || a.item.answer}`}
                onClick={() => speechService.speak(a.item.say || a.item.answer, { rate: 0.8 })}
                className="ico xs i-crim"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
              <span className="min-w-0">
                <span className="muted block text-xs">{a.item.q}</span>
                <strong className="text-[#1C1917] dark:text-[#F5F2EB]">{a.item.answer}</strong>
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {onRetry && (
          <button type="button" onClick={onRetry} className={`btn ${passed ? 'btn-g' : 'btn-p'}`}>
            <RotateCcw className="w-4 h-4" />
            Try again
          </button>
        )}
        {children}
      </div>
    </section>
  );
}
