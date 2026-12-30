import React from 'react';
import { soundBySymbol } from '../../data/phonetics/sounds';

/**
 * Simple mouth drawings: the lips from the front, and a side view that shows where the tongue is.
 * They are teaching sketches, not anatomical pictures.
 */
interface Shape {
  /** Lips from the front: opening width and height, 0-1 */
  w: number;
  h: number;
  /** Teeth on the lip or tongue between the teeth */
  front?: 'teeth-on-lip' | 'tongue-out' | 'teeth-close' | 'closed';
  /** Side view: tongue tip and highest part of the back, in picture units */
  tip: [number, number];
  back: [number, number];
  /** Where the sound is made */
  spot?: [number, number];
}

const S: Record<string, Shape> = {
  // vowels: tongue high/low, front/back
  ɪ: { w: 0.62, h: 0.24, tip: [62, 92], back: [92, 74] },
  iː: { w: 0.86, h: 0.18, tip: [60, 90], back: [90, 66] },
  e: { w: 0.7, h: 0.4, tip: [62, 96], back: [92, 84] },
  æ: { w: 0.8, h: 0.62, tip: [62, 104], back: [92, 97] },
  ʌ: { w: 0.55, h: 0.44, tip: [66, 104], back: [110, 95] },
  ɑː: { w: 0.62, h: 0.8, tip: [70, 110], back: [130, 100] },
  ɒ: { w: 0.44, h: 0.56, tip: [72, 110], back: [132, 96] },
  ɔː: { w: 0.36, h: 0.48, tip: [74, 106], back: [130, 84] },
  ʊ: { w: 0.32, h: 0.28, tip: [72, 102], back: [124, 74] },
  uː: { w: 0.2, h: 0.2, tip: [74, 100], back: [130, 66] },
  ə: { w: 0.5, h: 0.28, tip: [66, 100], back: [108, 88] },
  ɜː: { w: 0.56, h: 0.3, tip: [68, 98], back: [108, 84] },
  // consonants
  p: { w: 0.6, h: 0, front: 'closed', tip: [64, 102], back: [108, 94], spot: [37, 88] },
  t: { w: 0.55, h: 0.2, front: 'teeth-close', tip: [63, 73], back: [104, 84], spot: [63, 70] },
  k: { w: 0.55, h: 0.36, tip: [68, 108], back: [130, 60], spot: [130, 58] },
  tʃ: { w: 0.38, h: 0.34, front: 'teeth-close', tip: [70, 71], back: [96, 74], spot: [74, 66] },
  f: { w: 0.62, h: 0.18, front: 'teeth-on-lip', tip: [64, 102], back: [108, 94], spot: [44, 88] },
  θ: { w: 0.6, h: 0.28, front: 'tongue-out', tip: [44, 87], back: [104, 90], spot: [47, 86] },
  s: { w: 0.7, h: 0.16, front: 'teeth-close', tip: [61, 78], back: [98, 82], spot: [62, 71] },
  ʃ: { w: 0.34, h: 0.36, front: 'teeth-close', tip: [72, 77], back: [98, 74], spot: [76, 67] },
  h: { w: 0.55, h: 0.46, tip: [66, 104], back: [108, 94], spot: [143, 112] },
  l: { w: 0.58, h: 0.32, tip: [62, 73], back: [116, 88], spot: [63, 70] },
  r: { w: 0.32, h: 0.32, tip: [78, 78], back: [116, 88], spot: [80, 72] },
  w: { w: 0.14, h: 0.14, tip: [74, 102], back: [130, 66], spot: [35, 88] },
  j: { w: 0.8, h: 0.18, tip: [60, 92], back: [92, 64], spot: [94, 60] },
};
Object.assign(S, {
  b: S.p, m: S.p, d: S.t, n: S.t, ɡ: S.k, ŋ: S.k, dʒ: S.tʃ, v: S.f, ð: S.θ, z: S.s, ʒ: S.ʃ,
});

const GLIDES: Record<string, [string, string]> = {
  eɪ: ['e', 'ɪ'],
  aɪ: ['ɑː', 'ɪ'],
  ɔɪ: ['ɔː', 'ɪ'],
  aʊ: ['ɑː', 'ʊ'],
  əʊ: ['ə', 'ʊ'],
  ɪə: ['ɪ', 'ə'],
  eə: ['e', 'ə'],
  ʊə: ['ʊ', 'ə'],
};

function Lips({ s }: { s: Shape }) {
  const rx = 14 + s.w * 44;
  const ry = s.h * 34;
  const ox = rx + 13;
  const oy = ry + 13;
  const teeth = s.front === 'teeth-close' || s.w > 0.65;
  const id = `m${Math.round(rx)}-${Math.round(ry)}-${s.front || 'o'}`;
  return (
    <svg viewBox="0 0 160 130" className="w-full h-auto" aria-hidden="true">
      <clipPath id={id}>
        <ellipse cx="80" cy="65" rx={rx} ry={Math.max(ry, 0.1)} />
      </clipPath>
      {/* outer lips with a soft bow at the top */}
      <path
        d={`M${80 - ox} 65 C${80 - ox * 0.6} ${65 - oy * 1.05} ${80 - 10} ${65 - oy * 1.12} 80 ${65 - oy * 0.86} C${80 + 10} ${65 - oy * 1.12} ${80 + ox * 0.6} ${65 - oy * 1.05} ${80 + ox} 65 C${80 + ox * 0.55} ${65 + oy * 1.25} ${80 - ox * 0.55} ${65 + oy * 1.25} ${80 - ox} 65Z`}
        fill="#D98C86"
        stroke="#B4625D"
        strokeWidth="1.5"
      />
      {s.front === 'closed' ? (
        <path d={`M${80 - rx} 65 Q80 69 ${80 + rx} 65`} fill="none" stroke="#7E3532" strokeWidth="3" strokeLinecap="round" />
      ) : (
        <>
          <ellipse cx="80" cy="65" rx={rx} ry={ry} fill="#4A1C1C" />
          <g clipPath={`url(#${id})`}>
            <ellipse cx="80" cy={65 + ry * 0.95} rx={rx * 0.72} ry={Math.max(4, ry * 0.55)} fill="#E58C8C" />
            {(teeth || s.front) && <rect x={80 - rx * 0.8} y={65 - ry - 2} width={rx * 1.6} height={s.front === 'teeth-close' ? ry + 1.4 : Math.min(9, ry * 0.7 + 2)} rx="3" fill="#FFFDF8" />}
            {s.front === 'teeth-close' && <rect x={80 - rx * 0.76} y={66.6} width={rx * 1.52} height={ry} rx="3" fill="#F4EFE4" />}
          </g>
          {s.front === 'teeth-on-lip' && <rect x={80 - rx * 0.62} y={62} width={rx * 1.24} height="11" rx="3" fill="#FFFDF8" stroke="#E2DACB" />}
          {s.front === 'tongue-out' && <ellipse cx="80" cy={65 + ry * 0.55} rx={rx * 0.56} ry="8" fill="#E58C8C" stroke="#C76A6A" />}
        </>
      )}
    </svg>
  );
}

function Side({ s, voiced, nasal, labels }: { s: Shape; voiced: boolean; nasal: boolean; labels?: boolean }) {
  const [tx, ty] = s.tip;
  const [bx, by] = s.back;
  const closed = s.front === 'closed';
  const drop = s.h * 12;
  const push = s.w < 0.4 ? 5 : 0;
  return (
    <svg viewBox="0 0 190 150" className="w-full h-auto" aria-hidden="true">
      {/* face */}
      <path
        d="M60 8 C48 16 46 30 42 42 C38 52 26 58 26 64 C26 68 34 69 38 72 L38 80 L40 100 C38 108 40 118 52 126 C62 132 78 130 92 138 L92 150 L178 150 L178 8 Z"
        className="fill-[#F6EBDD] dark:fill-[#2A241F]"
      />
      <path d="M60 8 C48 16 46 30 42 42 C38 52 26 58 26 64 C26 68 34 69 38 72" fill="none" className="stroke-[#C9AE92] dark:stroke-[#6B5A4B]" strokeWidth="2" strokeLinecap="round" />
      {/* nose passage */}
      <path d="M36 62 C60 50 100 44 142 52 L150 70" fill="none" stroke={nasal ? '#2D6A4F' : '#D9C7B3'} strokeWidth={nasal ? 5 : 3} strokeDasharray={nasal ? '2 8' : undefined} strokeLinecap="round" />
      {/* mouth space and throat */}
      <path d={`M46 82 C52 68 66 62 84 60 C104 58 124 56 140 66 C150 74 154 92 154 150 L134 150 C134 128 128 118 104 ${118 + drop * 0.4} C80 ${120 + drop * 0.5} 58 ${114 + drop} 48 ${98 + drop}Z`} className="fill-[#7A3A38] dark:fill-[#4A2423]" />
      {/* gum ridge and palate line */}
      <path d="M52 78 C56 70 62 69 66 66 C78 60 104 57 124 58 C138 60 146 68 148 80" fill="none" stroke="#D98C86" strokeWidth="5" strokeLinecap="round" />
      {/* tongue */}
      <path
        d={`M${tx} ${ty} C${tx + 10} ${ty - 6} ${bx - 18} ${by + 2} ${bx} ${by} C${bx + 14} ${by - 1} 146 ${by + 16} 146 122 C134 130 100 ${124 + drop * 0.4} 74 ${116 + drop * 0.5} C${tx + 6} ${112 + drop * 0.4} ${tx - 4} ${ty + 8} ${tx} ${ty}Z`}
        fill="#E58C8C"
        stroke="#C76A6A"
        strokeWidth="1.5"
        style={{ transition: 'd .35s ease' }}
      />
      {/* teeth */}
      <path d="M46 74 L54 74 L51 88 L48 88Z" fill="#FFFDF8" stroke="#D9CDBB" />
      <path d={`M47 ${104 + drop} L54 ${104 + drop} L52 ${94 + drop} L49 ${94 + drop}Z`} fill="#FFFDF8" stroke="#D9CDBB" />
      {/* lips */}
      <ellipse cx={38 - push} cy={closed ? 82 : 78} rx="7" ry="6.5" fill="#D98C86" stroke="#B4625D" />
      <ellipse
        cx={(s.front === 'teeth-on-lip' ? 45 : 38) - push}
        cy={closed ? 94 : s.front === 'teeth-on-lip' ? 94 : Math.max(95, 97 + drop)}
        rx="7.5"
        ry="6.5"
        fill="#D98C86"
        stroke="#B4625D"
      />
      {/* voice box */}
      <g>
        <circle cx="144" cy="138" r="7" fill={voiced ? '#B07D2E' : '#FAF8F4'} stroke="#B07D2E" strokeWidth="1.5" />
        {voiced && <path d="M158 130 q5 8 0 16 M164 126 q8 12 0 24" fill="none" stroke="#B07D2E" strokeWidth="2" strokeLinecap="round" />}
      </g>
      {s.spot && (
        <circle cx={s.spot[0]} cy={s.spot[1]} r="8" fill="none" stroke="#9E2A2B" strokeWidth="3" className="dark:stroke-[#F87171]" />
      )}
      {labels && (
        <g fontSize="8.5" fontWeight="700" className="fill-[#6B4A32] dark:fill-[#D6C3AE]">
          <text x="76" y="40">roof of the mouth</text>
          <path d="M106 43 L106 55" className="stroke-[#6B4A32] dark:stroke-[#D6C3AE]" strokeWidth="1" />
          <text x="96" y="109" fill="#5A2222" className="fill-[#5A2222]">tongue</text>
          <text x="58" y="147">throat</text>
          <path d="M86 144 L134 140" className="stroke-[#6B4A32] dark:stroke-[#D6C3AE]" strokeWidth="1" />
          <text x="2" y="72">lips</text>
        </g>
      )}
    </svg>
  );
}

export function MouthPicture({ symbol, labels }: { symbol: string; labels?: boolean }) {
  const sound = soundBySymbol.get(symbol);
  if (!sound) return null;
  const glide = GLIDES[symbol];
  const parts = glide ? [S[glide[0]], S[glide[1]]] : [S[symbol]];
  const nasal = ['m', 'n', 'ŋ'].includes(symbol);
  return (
    <figure className="m-0">
      <div
        role="img"
        aria-label={`Mouth for /${symbol}/: ${sound.how}`}
        className={`grid gap-2.5 ${labels && !glide ? 'grid-cols-[2fr_3fr]' : 'grid-cols-2'}`}
      >
        {glide
          ? parts.map((s, i) => (
              <div key={i} className="rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#EAE4D8] dark:border-[#2E2924] p-2">
                <Lips s={s} />
                <Side s={s} voiced nasal={false} />
                <div className="muted text-center text-[11px] font-bold pt-1">{i === 0 ? '1 · Start here' : '2 · Slide to here'}</div>
              </div>
            ))
          : (
            <>
              <div className="rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#EAE4D8] dark:border-[#2E2924] p-2 flex flex-col justify-between">
                <Lips s={parts[0]} />
                <div className="muted text-center text-[11px] font-bold">Lips</div>
              </div>
              <div className="rounded-2xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#EAE4D8] dark:border-[#2E2924] p-2 flex flex-col justify-between">
                <Side s={parts[0]} voiced={sound.voiced} nasal={nasal} labels={labels} />
                <div className="muted text-center text-[11px] font-bold">Tongue, from the side</div>
              </div>
            </>
          )}
      </div>
      <figcaption className="muted flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[11px] font-semibold">
        {!glide && parts[0].spot && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full border-2 border-[#9E2A2B] dark:border-[#F87171]" /> made here
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <span className={`w-3 h-3 rounded-full border border-[#B07D2E] ${sound.voiced ? 'bg-[#B07D2E]' : ''}`} />
          {sound.voiced ? 'throat buzzes' : 'no buzz in the throat'}
        </span>
        {nasal && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 border-t-2 border-dashed border-[#2D6A4F]" /> air through the nose
          </span>
        )}
      </figcaption>
    </figure>
  );
}
