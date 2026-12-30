import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, LayoutGrid, RotateCcw, Square } from 'lucide-react';

interface CardDeckProps<T> {
  items: T[];
  /** true = right, false = wrong, undefined = not answered yet */
  resultOf: (item: T) => boolean | undefined;
  onNewSet: () => void;
  children: (item: T) => React.ReactNode;
}

/** Shows one practice card at a time with progress and a score. "See all" lists every card. */
export function CardDeck<T extends { id: string }>({ items, resultOf, onNewSet, children }: CardDeckProps<T>) {
  const [idx, setIdx] = useState(0);
  const [all, setAll] = useState(false);
  const [done, setDone] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // After moving to another card, bring its top into view if it is above the screen
  useEffect(() => {
    if (!moved.current) return;
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' });
  }, [idx, done]);

  if (items.length === 0) return null;
  const results = items.map(resultOf);
  const right = results.filter((r) => r === true).length;
  const answered = results.filter((r) => r !== undefined).length;
  const last = idx === items.length - 1;
  const go = (n: number) => {
    moved.current = true;
    setDone(false);
    setIdx(n);
  };

  return (
    <div ref={top} className={`w-full mx-auto flex flex-col gap-4 scroll-mt-20 ${all ? '' : 'max-w-2xl'}`}>
      <div className="flex items-center gap-3">
        <span className="mono text-[13px] font-semibold shrink-0 text-[#1C1917] dark:text-[#F5F2EB]">
          {all ? `${answered}/${items.length}` : `${idx + 1}/${items.length}`}
        </span>
        <div className="flex-1 flex gap-1" role="group" aria-label="Go to a question">
          {items.map((it, i) => (
            <button
              key={it.id}
              type="button"
              aria-label={`Question ${i + 1}${results[i] === undefined ? '' : results[i] ? ', right' : ', wrong'}`}
              aria-current={!all && !done && i === idx ? 'step' : undefined}
              onClick={() => {
                setAll(false);
                go(i);
              }}
              className="flex-1 min-w-0 h-8 flex items-center cursor-pointer"
            >
              <span
                className={`block w-full rounded-full transition-all ${!all && !done && i === idx ? 'h-2.5' : 'h-1.5'} ${
                  results[i] === true
                    ? 'bg-[#2D6A4F]'
                    : results[i] === false
                    ? 'bg-[#9E2A2B]'
                    : !all && !done && i === idx
                    ? 'bg-[#1C1917] dark:bg-[#F5F2EB]'
                    : 'bg-[#E0D8C9] dark:bg-[#3A332D]'
                }`}
              />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setAll((v) => !v)} className="btn btn-g btn-sm shrink-0">
          {all ? <Square className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
          {all ? 'One by one' : 'See all'}
        </button>
      </div>

      {all ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
          {items.map((it) => (
            <React.Fragment key={it.id}>{children(it)}</React.Fragment>
          ))}
        </div>
      ) : done ? (
        <div className="pr-start" role="status">
          <span className="serif text-[44px] leading-none text-[#1C1917] dark:text-[#F5F2EB]">
            {right}/{items.length}
          </span>
          <p className="m-0 text-[15px] text-[#3D342B] dark:text-[#D6CFC4]">
            {answered < items.length
              ? `${items.length - answered} not answered yet.`
              : right === items.length
              ? 'Every one right.'
              : 'Tap a red bar above to look at a mistake again.'}
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 mt-1">
            <button type="button" onClick={() => go(0)} className="btn btn-g">
              Look back
            </button>
            <button type="button" onClick={onNewSet} className="btn btn-p">
              <RotateCcw className="w-4 h-4" /> New set
            </button>
          </div>
        </div>
      ) : (
        <>
          <React.Fragment key={items[idx].id}>{children(items[idx])}</React.Fragment>
          <div className="flex items-center justify-between gap-3">
            <button type="button" disabled={idx === 0} onClick={() => go(idx - 1)} className="btn btn-g disabled:opacity-40">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button
              type="button"
              onClick={() => {
                if (last) {
                  moved.current = true;
                  setDone(true);
                } else go(idx + 1);
              }}
              className={`btn ${results[idx] === undefined ? 'btn-g' : 'btn-p'}`}
            >
              {last ? 'See my score' : results[idx] === undefined ? 'Skip' : 'Next'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
