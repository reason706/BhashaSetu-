import React, { useEffect, useRef, useState } from 'react';
import { Check, Mic, Volume2 } from 'lucide-react';
import { PronunciationResult, speechService } from '../../services/speech';

interface SayItProps {
  text: string;
  ipa?: string;
  np?: string;
  onResult?: (passed: boolean) => void;
}

/** Listen, then speak. Uses the browser's voice check; without one, the learner checks themself. */
export function SayIt({ text, ipa, np, onResult }: SayItProps) {
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [selfChecked, setSelfChecked] = useState(false);
  const alive = useRef(true);
  const canCheck = speechService.isRecognitionSupported();

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const speakNow = async () => {
    setMessage(null);
    setResult(null);
    try {
      const res = await speechService.evaluatePronunciation(text, (on) => alive.current && setListening(on));
      if (!alive.current) return;
      setResult(res);
      if (res.passed) speechService.playCorrectTone();
      else speechService.playWrongTone();
      onResult?.(res.passed);
    } catch (err) {
      if (!alive.current) return;
      setListening(false);
      setMessage(err instanceof Error ? err.message : 'The microphone could not be used.');
    }
  };

  const passed = result?.passed || selfChecked;

  return (
    <div className={`rounded-2xl border p-3 flex items-center gap-3 ${passed ? 'border-[#B8D8C7] bg-[#F1F7F3] dark:bg-emerald-950/20 dark:border-emerald-900' : 'border-[#EAE4D8] bg-white dark:bg-[#1A1714] dark:border-[#2E2924]'}`}>
      <button type="button" aria-label={`Listen to ${text}`} onClick={() => speechService.speak(text, { rate: 0.8 })} className="ico sm i-ink">
        <Volume2 className="w-[18px] h-[18px]" />
      </button>
      <div className="flex-1 min-w-0">
        <div className="font-bold text-[15px] text-[#1C1917] dark:text-[#F5F2EB]">
          {text} {ipa && <span className="mono muted text-xs font-normal">/{ipa}/</span>}
        </div>
        {np && <div className="np muted text-xs">{np}</div>}
        <div aria-live="polite" className="text-xs">
          {listening && <span className="ochre font-bold">Listening… speak now</span>}
          {result && !listening && (
            <span className={result.passed ? 'sage font-bold' : 'crim font-bold'}>
              {result.passed ? 'Clear!' : `I heard “${result.transcript}”. Try again.`}
            </span>
          )}
          {message && <span className="crim">{message}</span>}
        </div>
      </div>
      {canCheck ? (
        <button
          type="button"
          aria-label={`Say ${text}`}
          disabled={listening}
          onClick={speakNow}
          className={`w-11 h-11 shrink-0 rounded-full text-white flex items-center justify-center ${listening ? 'bg-[#B07D2E]' : passed ? 'bg-[#2D6A4F]' : 'bg-[#9E2A2B] hover:bg-[#872223]'}`}
        >
          {passed ? <Check className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>
      ) : (
        <button
          type="button"
          aria-pressed={selfChecked}
          onClick={() => setSelfChecked((v) => !v)}
          className={`btn btn-sm shrink-0 ${selfChecked ? '!bg-[#2D6A4F] !text-white' : 'btn-g'}`}
        >
          {selfChecked && <Check className="w-4 h-4" />}I said it
        </button>
      )}
    </div>
  );
}
