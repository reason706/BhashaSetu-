import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { CEFRLevel } from '../../types/curriculum';
import { LEVELS, levelInfo } from '../../data/course/levels';
import { PLACEMENT } from '../../data/course/placement';
import { MODAL_BACKDROP_CLASS, backdropDismiss, useModalBehavior } from '../../hooks/useModalBehavior';
import { QuizItem, QuizRunner } from './QuizRunner';

interface PlacementTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onChoose: (level: CEFRLevel) => void;
}

/** Goes up one level at a time and stops at the first level where fewer than two of three are right. */
export function PlacementTestModal({ isOpen, onClose, onChoose }: PlacementTestModalProps) {
  const [stage, setStage] = useState(-1);
  const [result, setResult] = useState<CEFRLevel | null>(null);
  useModalBehavior(isOpen, onClose);

  useEffect(() => {
    if (isOpen) {
      setStage(-1);
      setResult(null);
    }
  }, [isOpen]);

  const items = useMemo<QuizItem[]>(() => {
    const lvl = LEVELS[stage];
    return lvl
      ? PLACEMENT[lvl.id].map((x, i) => ({ id: `${lvl.id}-${i}`, q: x.q, say: x.say, options: x.options, answer: x.options[0] }))
      : [];
  }, [stage]);

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4 ${MODAL_BACKDROP_CLASS}`} onMouseDown={backdropDismiss(onClose)}>
      <div role="dialog" aria-modal="true" aria-labelledby="placement-title" className="pp-sheet max-w-xl">
        <span className="pp-grab" aria-hidden="true" />
        <div className="flex items-start gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <span className="eyebrow block">Find my level</span>
            <h2 id="placement-title" className="serif m-0 text-xl text-[#1C1917] dark:text-[#F5F2EB]">
              {result ? `Start at ${levelInfo(result).short}` : stage < 0 ? 'Where should you start?' : 'Pick the best answer'}
            </h2>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} className="ibtn shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        {result ? (
          <div className="flex flex-col gap-4">
            <p className="m-0 text-sm text-[#3D342B] dark:text-[#D6CFC4]">
              {levelInfo(result).name} starts at lesson {levelInfo(result).first}. When you finish it: {levelInfo(result).can} Everything below it is open too, so
              you can always go back.
            </p>
            <button type="button" className="btn btn-p" onClick={() => onChoose(result)}>
              Use this level <ArrowRight className="w-4 h-4" />
            </button>
            <button type="button" className="btn btn-g" onClick={() => { setResult(null); setStage(-1); }}>
              Try again
            </button>
          </div>
        ) : stage < 0 ? (
          <div className="flex flex-col gap-4">
            <p className="m-0 text-sm text-[#3D342B] dark:text-[#D6CFC4]">
              A few short questions that get harder. It stops when they become too hard. Please don’t guess: a level that is too high makes learning slower.
            </p>
            <button type="button" className="btn btn-p" onClick={() => setStage(0)}>
              Start <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <QuizRunner
            key={stage}
            items={items}
            doneLabel="Continue"
            onDone={(answers) => {
              const right = answers.filter((a) => a.right).length;
              if (right < 2 || stage === LEVELS.length - 1) setResult(LEVELS[stage].id);
              else setStage(stage + 1);
            }}
          />
        )}
      </div>
    </div>
  );
}
