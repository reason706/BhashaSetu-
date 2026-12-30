// Builds the course book PDF from course.mjs.
// Usage: FONTS=<dir containing node_modules/@fontsource> node docs/course-book/build.mjs <out.pdf>
import fs from 'fs';
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import { part1, parts } from './course.mjs';
import { sounds, letters } from './sounds.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const out = process.argv[2];
const F = process.env.FONTS + '/node_modules/@fontsource';

// Check: 44 sounds, each taught once, and no reading word uses a sound that is not taught yet.
{
  const known = new Set(['i']); const errors = [];
  for (const l of part1) {
    for (const s of (l.snd || '').split(' ').filter(Boolean)) { if (!sounds[s] || known.has(s)) errors.push(`${l.n}: sound ${s}`); known.add(s); }
    for (const w of (l.read || '').split(';').filter(Boolean)) for (const s of w.split('|')[1].split(' ')) if (!known.has(s)) errors.push(`${l.n}: ${w} uses ${s}`);
  }
  if (known.size !== 45) errors.push(`${known.size - 1} sounds`);
  if (errors.length) throw new Error(errors.join('\n'));
}
const readTotal = part1.flatMap((l) => (l.read || '').split(';').filter(Boolean)).length;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const n = (s) => `<span class="np" lang="ne">${esc(s)}</span>`;
// phonetic text between slashes gets the IPA font, Nepali letters get the Devanagari font
const ipa = (s) => esc(s)
  .replace(/\/([^\/\s][^\/]{0,20}?)\/(?!\w)/g, (m, x) => (/^[\sa-zɪeæʌɒʊəiːuɑɔɜaɡŋθðʃʒˈˌ.]+$/.test(x) ? `<span class="ipa">/${x}/</span>` : m))
  .replace(/[\u0900-\u097F]+(?:[\s,;।]+[\u0900-\u097F]+)*/g, (m) => `<span class="np" lang="ne">${m}</span>`);
const all = parts.flatMap((p) => p.lessons);
const total = all.length;
const toWrite = all.filter((l) => !l.app).length;
const wordLessons = (p) => p.lessons.filter((l) => !l.review && l.t !== 'The hero project').length;
let run = 0;
const wordRows = parts.map((p, i) => { const w = wordLessons(p) * p.words; run += w; return [`${i + 1}. ${p.name} (${p.level})`, p.words, w.toLocaleString('en'), run.toLocaleString('en')]; });
const tbl = (cls, h, rows) => `<table class="${cls}"><thead><tr>${h.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const I = (rows) => rows.map((r) => r.map(ipa));

const letterGrid = (a, b) => `<div class="letters">${letters.slice(a, b).map(([l, i, nn, s]) => `<div><b>${l}${l.toLowerCase()}</b><span class="ipa">/${i}/</span> ${n(nn)}<br><small>${ipa(s)}</small></div>`).join('')}</div>`;
const extras = {
  2: () => `<h4>For 2.1: letters A to M</h4>${letterGrid(0, 13)}<p class="small">Learn the names now, for spelling aloud. The sounds beside them come lesson by lesson.</p>`,
  3: () => `<h4>For 3.1: letters N to Z</h4>${letterGrid(13, 26)}<p class="small">Americans call Z “zee” /ziː/.</p>`.replace('/ziː/', '<span class="ipa">/ziː/</span>'),
  4: () => `<h4>For 3.2 and 4.2: the eight buzz pairs</h4>${tbl('plain center', ['No buzz', ...'p t k tʃ f θ s ʃ'.split(' ').map((x) => `<span class="ipa">/${x}/</span>`)], [['Buzz', ...'b d ɡ dʒ v ð z ʒ'.split(' ').map((x) => `<span class="ipa">/${x}/</span>`)]])}`,
  9: () => `<h4>For 9.3: magic e</h4>${tbl('plain', ['Vowel', 'Without e', 'With e', 'The change', 'Lesson'], I([['a', 'mad, cap', 'made, cape', '/æ/ → /eɪ/', '8'], ['i', 'bit, kit', 'bite, kite', '/ɪ/ → /aɪ/', '9'], ['o', 'hop, not', 'hope, note', '/ɒ/ → /əʊ/', '10'], ['u', 'cut, tub', 'cute, tube', '/ʌ/ → /juː/', '13']]))}`,
  13: () => `<h4>For 13.3: two letters, one sound</h4>${tbl('plain', ['Letters', 'Sound', 'Start', 'Middle', 'End', 'Lesson'], I([['ck', '/k/', '–', 'pocket', 'black', '3'], ['sh', '/ʃ/', 'ship', 'fashion', 'fish', '10'], ['ch', '/tʃ/', 'chair', 'kitchen', 'lunch', '10'], ['ph', '/f/', 'phone', 'elephant', 'graph', '10'], ['th', '/θ/ or /ð/', 'think, this', 'nothing, mother', 'month, with', '12'], ['ng', '/ŋ/', '–', 'singer', 'long', '13']]))}`,
  15: () => `<h4>For 15.2: where each consonant is made</h4>${tbl('plain tight', ['Place', 'नेपाली', 'What touches', 'Sounds'], I([['Both lips', 'दुवै ओठ', 'Bottom lip and top lip', '/p/ /b/ /m/ /w/'], ['Lip and teeth', 'ओठ र दाँत', 'Top teeth on bottom lip', '/f/ /v/'], ['Teeth', 'दाँत', 'Tongue tip at the teeth', '/θ/ /ð/'], ['Gum ridge', 'गिजा', 'Tongue tip on the bump behind the top teeth', '/t/ /d/ /s/ /z/ /n/ /l/'], ['Behind the ridge', 'गिजाको पछाडि', 'Tongue just behind the bump', '/ʃ/ /ʒ/ /tʃ/ /dʒ/ /r/'], ['Hard palate', 'कठोर तालु', 'Middle of the tongue, raised', '/j/'], ['Soft palate', 'कोमल तालु', 'Back of the tongue', '/k/ /ɡ/ /ŋ/'], ['Throat', 'घाँटी', 'Nothing: open breath', '/h/']]))}`,
  16: () => `<h4>For 16.2: how small words shrink</h4>${tbl('plain', ['Word', 'Alone', 'In a sentence', 'Example'], I([['a', '/eɪ/', '/ə/', 'a cup'], ['to', '/tuː/', '/tə/', 'go to work'], ['of', '/ɒv/', '/əv/', 'a cup of tea'], ['and', '/ænd/', '/ən/', 'bread and butter'], ['can', '/kæn/', '/kən/', 'I can help'], ['for', '/fɔː/', '/fə/', 'wait for me']]))}`,
};
const soundTable = (l) => tbl('sounds', ['Sound', 'Type', 'How to make it', 'For Nepali speakers', 'Where you will see it', 'Start · middle · end'],
  l.snd.split(' ').map((s) => { const o = sounds[s]; return [`<span class="sym ipa">/${s}/</span><b>${o.w}</b> ${n(o.wn)}`, esc(o.type), ipa(o.how), ipa(o.nep),
    o.sp.split(' · ').map((x) => { const i = x.indexOf(' '); return `<span class="g">${esc(x.slice(0, i))}</span> ${esc(x.slice(i + 1))}`; }).join(', '), esc(o.pos)]; }));
const sub = (k, v) => (v ? `<div class="sub"><b>${k}</b> ${ipa(v)}</div>` : '');
const lessonHtml = (l, p) => {
  const steps = [
    ['Vocab', 'शब्द', ipa(l.w) + sub('Do:', l.do) + sub('Know by sight:', l.sight) + sub('Phrasal verbs:', l.pv)],
    ['Speak', 'बोल्ने', (l.snd ? `New sounds: ${l.snd.split(' ').map((s) => `<span class="ipa">/${s}/</span>`).join(' ')}` : ipa(l.s)) + sub('Ear test:', l.ear) + (l.skill ? `<div class="sub dark"><b>${ipa(l.skill[0])}</b> ${n(l.skill[1])}<br>${ipa(l.skill[2])}</div>` + sub('Do:', l.skill[3]) : '')],
    ['Spell', 'हिज्जे', ipa(l.sp) + (l.read ? `<div class="read">${l.read.split(';').map((x) => x.split('|')[0]).join(' · ')}</div>` : '')],
    ['Grammar', 'व्याकरण', ipa(l.g)],
    ['Dialogue', 'कुराकानी', ipa(l.c) + sub('Finish:', l.end) + sub('Read and write:', l.rw) + sub('Part test:', l.test)],
  ];
  return `<section id="c${l.n}" class="chapter" style="--c:${p.color}"><header><span class="no">${l.n}</span><div><div class="mark">LESSON ${l.n}${l.app ? ` <i class="have">in the app today: lecture ${l.app}</i>` : ''}</div><h3>${ipa(l.t)}</h3>${n(l.np)}</div></header>
  <p class="can"><b>After this lesson you can</b> ${ipa(l.can)}</p>
  ${tbl('lessons', ['', 'Step', 'What it covers'], steps.map(([k, kn, v], i) => [`${l.n}.${i + 1}`, `<b>${k}</b> ${n(kn)}`, v]))}
  ${l.add ? `<p class="add"><b>Change in the lecture:</b> ${ipa(l.add)}</p>` : ''}${l.snd ? soundTable(l) : ''}${p.level === 'Pre-A1' && extras[l.n] ? extras[l.n]() : ''}</section>`;
};
const grammar = [
  ['A1 and A2', [['Question words', '18'], ['a, an, the', '19, 24'], ['“the” or no article', '25, 44'], ['Possessive ’s', '20'], ['have got', '20'], ['to + verb for a reason', '31'], ['Adjectives and prepositions (good at)', '39'], ['Adjectives ending in -ed and -ing', '39']]],
  ['B1 and B2', [['Present perfect continuous', '43'], ['just, already, yet', '43'], ['very tired, absolutely exhausted', '50'], ['so and such', '50'], ['Past perfect', '50'], ['much cheaper, a bit bigger', '34'], ['could and was able to', '49'], ['too and enough', '38'], ['as and like', '47'], ['Verb + preposition (depend on)', '52'], ['Verbs with no -ing form (I agree)', '52'], ['myself, yourself, each other', '48'], ['Tag questions', '53'], ['I wish, if only', '51, 61'], ['Relative clauses: extra information', '60'], ['Reporting verbs (suggest, promise)', '59'], ['Future continuous and future perfect', '64'], ['How sure about the future (likely to)', '64']]],
  ['C1', [['Avoiding repetition', '67'], ['Leaving words out', '67'], ['Advanced passives (is thought to have)', '68'], ['may well, can’t possibly', '68'], ['Patterns with reporting verbs', '59, 68'], ['Had I known…', '70'], ['I’d rather you didn’t, it’s time', '70'], ['Having finished…, Built in 1920…', '71'], ['Noun + noun', '71'], ['What we need is…, It was Maya who…', '72'], ['Present tense in stories', '72'], ['turn it down, not turn down it', '63']]],
];
const vowels = [['iː', 6, 5], ['ɪ', 25, 21], ['e', 27, 47], ['æ', 35, 80], ['ʌ', 66, 72], ['ɑː', 76, 86], ['ɒ', 93, 82], ['ɔː', 94, 50], ['ʊ', 77, 22], ['uː', 94, 5], ['ə', 66, 38], ['ɜː', 49, 52]];
const word = Object.fromEntries(Object.entries(sounds).map(([s, o]) => [s, o.w]));
const vowelChart = `<svg viewBox="-14 -9 128 116" class="vc"><path d="M0 0H100V100H45Z" fill="#FBF6EC" stroke="#CBB89D" stroke-width=".6"/><path d="M16 35H100M31 68H100M50 0L70 100" stroke="#E6DCC8" stroke-width=".4" fill="none"/>
${vowels.map(([s, x, y]) => `<g><circle cx="${x}" cy="${y}" r="5.6" fill="${s.includes('ː') ? '#9E2A2B' : '#2D6A4F'}"/><text x="${x}" y="${y + 1.7}" class="ipa" text-anchor="middle" font-size="5" fill="#fff">${s}</text><text x="${x}" y="${y + 9.4}" text-anchor="middle" font-size="3.3" fill="#3D342B">${word[s]}</text></g>`).join('')}
<text x="0" y="-5" font-size="3.4" fill="#6E685F">front of the mouth</text><text x="100" y="-5" font-size="3.4" fill="#6E685F" text-anchor="end">back</text><text x="-12" y="7" font-size="3.4" fill="#6E685F" transform="rotate(-90 -9 7)" text-anchor="end">mouth closed</text><text x="22" y="99" font-size="3.4" fill="#6E685F">mouth open</text></svg>`;
const grid = { cols: ['Lips', 'Lip + teeth', 'Teeth', 'Gum ridge', 'Behind ridge', 'Hard palate', 'Soft palate', 'Throat'], rows: [['Stop', ['p b', '', '', 't d', '', '', 'k ɡ', '']], ['Stop + friction', ['', '', '', '', 'tʃ dʒ', '', '', '']], ['Friction', ['', 'f v', 'θ ð', 's z', 'ʃ ʒ', '', '', 'h']], ['Nose', ['m', '', '', 'n', '', '', 'ŋ', '']], ['Side', ['', '', '', 'l', '', '', '', '']], ['Glide', ['w', '', '', '', 'r', 'j', '', '']]] };
const voiced = new Set('b d ɡ dʒ v ð z ʒ m n ŋ l w r j'.split(' '));
const consChart = tbl('cons', ['', ...grid.cols], grid.rows.map(([k, r]) => [`<b>${k}</b>`, ...r.map((x) => x.split(' ').filter(Boolean).map((s) => `<span class="cell ${voiced.has(s) ? 'v' : ''}"><i class="ipa">${s}</i>${word[s]}</span>`).join(''))]));

const css = ['fraunces/600', 'fraunces/700', 'plus-jakarta-sans/400', 'plus-jakarta-sans/600', 'plus-jakarta-sans/700', 'noto-sans-devanagari/400', 'noto-sans-devanagari/600', 'noto-sans/400', 'noto-sans/600']
  .map((x) => { const f = `${F}/${x}.css`; return fs.readFileSync(f, 'utf8').replace(/url\(\.\/files/g, `url(file://${F}/${x.split('/')[0]}/files`); }).join('\n');

const html = (pg) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>BhashaSetu course book, version 3</title><style>${css}
@page{size:A4;margin:17mm 16mm 18mm;@bottom-right{content:counter(page);font:600 9pt 'Plus Jakarta Sans';color:#6E685F}@bottom-left{content:'BhashaSetu course book';font:400 8pt 'Plus Jakarta Sans';color:#8C857B}}
@page cover{margin:0;@bottom-right{content:none}@bottom-left{content:none}}
*{box-sizing:border-box}body{margin:0;font:400 9.6pt/1.5 'Plus Jakarta Sans','Noto Sans','Noto Sans Devanagari',sans-serif;color:#1C1917;-webkit-print-color-adjust:exact}
.np{font-family:'Noto Sans Devanagari';color:#5F584E}.ipa{font-family:'Noto Sans';font-style:normal;white-space:nowrap}
h1,h2,h3{font-family:Fraunces,serif;font-weight:700;line-height:1.15;margin:0;break-after:avoid}h2{font-size:23pt;margin-bottom:3mm}h4{font-size:10.5pt;margin:6mm 0 2mm;break-after:avoid}
p{margin:0 0 2.6mm;max-width:155mm}.small{font-size:8.6pt;color:#5F584E}.page{break-before:page}
.cover{page:cover;height:297mm;background:#9E2A2B;color:#fff;padding:32mm 22mm;display:flex;flex-direction:column}.cover h1{font-size:50pt;line-height:1.04;margin-top:auto}.cover .np{color:#F3D9C9;font-size:20pt}.cover p{font-size:13pt;color:#F8E7E3;max-width:130mm}.cover .f{font-size:10pt;margin-top:20mm}
.cover .logo{width:18mm;height:18mm;border-radius:5mm;background:#FAF8F4;color:#9E2A2B;font:600 26pt 'Noto Sans Devanagari';display:grid;place-items:center}
table{width:100%;border-collapse:collapse;margin:0 0 3mm;font-size:8.9pt;line-height:1.42}th{text-align:left;font-size:8pt;font-weight:600;color:#6E685F;padding:1mm 2mm 1mm 0;border-bottom:.35mm solid #1C1917;vertical-align:bottom}td{padding:1.5mm 2mm 1.5mm 0;border-bottom:.2mm solid #E0D8CA;vertical-align:top}tr{break-inside:avoid}thead{display:table-header-group}
.chapter{break-inside:avoid;margin-bottom:9mm}.chapter.big{break-before:page;break-inside:auto}.chapter.big.first{break-before:auto}
.chapter header{display:flex;gap:4.5mm;align-items:flex-start;margin-bottom:2.5mm;break-after:avoid}.no{font:700 30pt/1 Fraunces;color:var(--c);min-width:15mm}.mark{font-size:7.6pt;font-weight:600;color:#6E685F}.mark i{font-style:normal;font-weight:600;border-radius:3mm;padding:.4mm 2mm;margin-left:1.5mm}.have{background:#E3EFE8;color:#1F5C3D}.new{background:#F5EBD6;color:#6B4D1E}h3{font-size:16pt}
.can{background:#FAF6EE;padding:2.2mm 3mm;border-radius:2mm;max-width:none;break-after:avoid}
.lessons td:first-child{font-weight:700;color:var(--c);width:11mm}.lessons td:nth-child(2){width:46mm}.lessons td:nth-child(4){width:38mm;color:#5F584E}.five td:nth-child(2){width:42mm}
.sounds{font-size:8.2pt;margin-top:4mm}.sounds td:nth-child(1){width:23mm}.sounds td:nth-child(2){width:23mm}.sounds td:nth-child(5){width:35mm}.sounds td:nth-child(6){width:26mm}.sym{display:block;font-size:15pt;line-height:1.2;color:var(--c);font-weight:600}.g{font-weight:700;color:#9E2A2B}
.plain td:first-child{font-weight:600;white-space:nowrap}.center td,.center th{text-align:center}
.letters{display:grid;grid-template-columns:repeat(4,1fr);gap:0 4mm;font-size:8.8pt;line-height:1.4}.letters div{border-bottom:.2mm solid #E0D8CA;padding:1.1mm 0;break-inside:avoid}.letters b{font:700 13pt Fraunces;color:var(--c);margin-right:2mm}.letters small{font-size:7.9pt;color:#5F584E}
.part{break-before:page;margin-bottom:7mm;border-left:2.2mm solid var(--c);padding:1mm 0 1mm 5mm}.part .l{font-weight:600;color:var(--c)}.part h2{font-size:27pt;margin:0}.part p{font-size:11pt;margin:2mm 0 0}
.toc{columns:2;column-gap:10mm}.toc .p{break-inside:avoid-column;margin-bottom:5mm}.toc h4{margin:0 0 1mm;color:var(--c)}.toc a{display:flex;gap:2mm;color:inherit;text-decoration:none;font-size:9pt;padding:.55mm 0}.toc a b{width:6mm}.toc a span:last-child{margin-left:auto;color:#6E685F}
.vc{width:104mm;display:block;margin:0 auto 2mm}.cons td{text-align:center;padding:1.2mm .6mm;font-size:7.6pt}.cons td:first-child{text-align:left;white-space:nowrap}.cons th{text-align:center;padding-right:0}.cell{display:inline-block;margin:0 1mm;color:#5F584E}.cell .ipa{display:block;font-size:13pt;font-weight:600;color:#1C1917;line-height:1.25}.cell.v .ipa{color:#9E2A2B}
ol,ul{margin:0 0 3mm;padding-left:5.5mm;max-width:155mm}li{margin-bottom:1.3mm}

.chapter{break-inside:avoid}.sub{font-size:8.4pt;color:#5F584E;margin-top:.6mm}.sub b{font-weight:600}.sub.dark{color:#1C1917;margin-top:1.2mm;font-size:8.9pt}.read{font-weight:700;margin-top:.8mm}.add{background:#E6F0EA;border-radius:2mm;padding:2mm 3mm;font-size:8.8pt;max-width:none}
.lessons td:nth-child(2){width:33mm}.lessons td:nth-child(4){width:auto;color:inherit}.lessons td:first-child{width:12mm}.free td:first-child{white-space:normal;font-weight:400}.free2 td:first-child{white-space:normal;width:48mm}
.tight td{padding-top:.8mm;padding-bottom:.8mm}.toc a{font-size:8.6pt;padding:.3mm 0;line-height:1.4}.toc .p{margin-bottom:3.5mm}
.gm{columns:2;column-gap:10mm;font-size:8.9pt}.gm div{display:flex;border-bottom:.2mm solid #E0D8CA;padding:.9mm 0;break-inside:avoid}.gm div b{margin-left:auto;padding-left:3mm;font-weight:600}.gm h4{margin-top:0}.gm h4:not(:first-child){margin-top:5mm}
.num td:nth-child(n+2),.num th:nth-child(n+2){text-align:right}
</style></head><body>
<div class="cover"><div class="logo">भ</div><h1>English from<br>zero to hero</h1><div class="np" lang="ne" style="margin:5mm 0 8mm">शून्यबाट निपुणतासम्म</div><p>The BhashaSetu course book for Nepali speakers. Six parts, ${total} lessons, five steps in each: Vocab, Speak, Spell, Grammar, Dialogue.</p><div class="f">Course structure, version 3 · 31 December 2026</div></div>

<h2>How the course works</h2>
<p>The course is ${total} lessons in six parts. A lesson is what the app calls a lecture, and each one has the app’s own five steps. A learner who knows no English starts at 1.1 and speaks straight away.</p>
${tbl('plain', ['Part', 'Level', 'Lessons', 'How many', 'What it is for'], parts.map((p, i) => [`<span style="color:${p.color}">${i + 1}. ${p.name}</span>`, p.level, `${p.lessons[0].n}–${p.lessons.at(-1).n}`, p.lessons.length, p.aim]))}
<h4>Numbering</h4>
<p>Lesson 12 has five steps: 12.1, 12.2, 12.3, 12.4 and 12.5. The last digit always means the same thing, in every lesson. The app will show the same numbers.</p>
${tbl('plain', ['Step', 'In Part 1', 'In Parts 2 to 6'], [['.1 Vocab', 'Useful phrases, by ear and with pictures', 'New words and phrasal verbs'], ['.2 Speak', 'Two to four new sounds, an ear test and one sound skill', 'One step on the accent path'], ['.3 Spell', 'Read and type words, with sounds already taught', 'One spelling pattern'], ['.4 Grammar', 'One sentence pattern', 'One grammar point, beside the Nepali word order'], ['.5 Dialogue', 'A tiny conversation', 'Listen without the text, then with it, then your turn; then a short read-and-write task']])}
<h4>Moving forward</h4><ul><li>From lesson 2, each lesson opens with five quick questions from earlier lessons. Every lesson ends with a ten-question check. 80% opens the next lesson; missed items go to the mistake notebook.</li><li>The last lesson of each part is a review and ends with the part test.</li><li>A placement test lets people who already know some English skip ahead. Nobody has to start at lesson 1.</li><li>Explanations are in Nepali with English beside them in Parts 1 to 3. From Part 4 the English comes first, with Nepali one tap away.</li></ul>

<div class="page"><h2>What changed from version 2</h2>
<p>Version 2’s plan stays: speaking from day one, vowels and consonants mixed, reviews, and the same five steps. These are the changes.</p>
${tbl('plain free', ['In version 2', 'In version 3'], [
  ['Part 1 had 9 lessons, with five or six new sounds in each. Lesson 2 also had all 26 letter names, and lesson 4 had word stress and many spellings.', `Part 1 has 16 shorter lessons, with two to four new sounds in each. The alphabet is split over lessons 2 and 3. All ${readTotal} reading words use only sounds already taught, and a program checks this.`],
  ['Steps had no number of their own.', 'Steps are numbered 1.1 to 1.5, 2.1 to 2.5 and so on.'],
  ['“No new lesson screen.” The tests, warm-ups and mouth pictures were not counted as work.', 'A full list of what the app needs, and when. See “What to build in the app”.'],
  ['Did not say who marks writing.', 'The learner compares with a model answer. See “How writing is marked”.'],
  ['Only the first 1,000 words of the word list were planned.', 'Every stage has its own share of the list, up to about 3,800 words.'],
  ['Finished lectures were kept, but new lessons could lock the next lecture for today’s learners.', 'Everything a learner can open today stays open.'],
  ['New levels were added without the cloud rules that must accept them.', 'The cloud rules are updated first.'],
])}
<h4>Where every version 2 lesson went</h4>
${tbl('plain center', ['Version 2', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10 to 67'], [['Version 3', '1, 2', '2, 3, 4', '4, 5', '6, 7', '8, 9', '10, 11', '12, 13', '14, 15', '16', 'Same lesson, 7 higher']])}
<p class="small">Sounds are spread more evenly, so a few moved to a neighbouring lesson.</p>
<h4>Where today’s 12 lectures go</h4>
${tbl('plain center', ['Lecture', ...all.filter((l) => l.app).sort((a, b) => a.app - b.app).map((l) => l.app)], [['Lesson', ...all.filter((l) => l.app).sort((a, b) => a.app - b.app).map((l) => l.n)]])}</div>

<div class="page"><h2>Time, writing and words</h2>
<h4>How long it takes</h4><p>A step in Part 1 is about 10 minutes. From Part 2 it is about 20 minutes. One step a day is enough; nobody needs to finish a lesson in one sitting. All the lessons together are around 110 hours.</p>
<p>“Hero” means the end of this course’s C1 material. Cambridge English puts C1 at roughly 700 to 800 guided hours from zero. The rest comes from review, the practice arena, reading, and talking to people.</p>
<h4>How writing is marked</h4><ol><li>The learner writes an answer in the app.</li><li>A model answer appears beside it, with three things to check. For lesson 21: a time in every sentence, -s after he or she, the verb after the subject.</li><li>The learner ticks what they got right and fixes the rest.</li></ol><p>This works without internet and costs nothing to run. AI feedback can come later as an extra for people who are online.</p>
<h4>How speaking is marked</h4><p>The voice check needs a browser that supports speech recognition, and not all do. Where it is missing, the learner records, listens to both voices and marks themselves. Nobody is blocked by a microphone.</p>
<h4>Which English?</h4><p>British pronunciation, matching the app today. American differences are pointed out where they matter, and lesson 73 trains the ear for American and Australian speech too.</p>
<h4>Word targets</h4>
${tbl('plain num', ['Part', 'New words in each lesson', 'In the part', 'Total so far'], wordRows)}
<p>Reviews and the hero project add no new words. From Part 3 on, about a quarter of the words are taught in step .1 and the rest sit in the lesson’s word pack for flashcards. A learner in lesson 21 sees 1 / 50, not 1 / 870 as in the app today.</p>
<p class="small">Studies link A2 to about 1,500 to 2,500 of the most common words, B1 to 2,750 to 3,250, B2 to 3,250 to 3,750 and C1 to 3,750 to 4,500. Source, carried over from version 2: James Milton and Thomaï Alexiou, vocabulary size and the CEFR (2009).</p></div>

<div class="page"><h2>The accent path</h2>
<p>The Speak step of every lesson is part of one path, from single sounds to natural speech.</p>
${tbl('plain', ['Part', 'What the ear and mouth learn'], parts.map((p, i) => [`<span style="color:${p.color}">${i + 1}. ${p.name}</span>`, p.accent]))}
<h2 style="margin-top:12mm">Where the grammar is</h2>
<p>Basic grammar is in the lesson titles and steps. This list finds the points that are easy to miss. The number is the lesson.</p>
<div class="gm">${grammar.map(([t, r]) => `<h4>${t}</h4>${r.map(([a, b]) => `<div>${a}<b>${b}</b></div>`).join('')}`).join('')}</div></div>

<div class="page"><h2>What to build in the app</h2>
<p>The five steps stay as they are. These parts are new or need work.</p>
${tbl('plain free2', ['What', 'What the app has today', 'Needed by'], [
  ['Sound card in .2: mouth picture, how to make it, ear test', 'A mouth guide for 5 sounds and an ear test for 4 pairs, both in the practice arena', 'Stage 1'],
  ['Each lesson carries its own level and number', 'The level is worked out from the lecture number', 'Stage 1'],
  ['Cloud rules that accept the new levels', 'Only B1, B2 and C1 are accepted', 'Stage 1'],
  ['Everything open today stays open', 'A lecture opens when the one before it is finished', 'Stage 1'],
  ['.1 shows only the lesson’s own words', 'About 870 cards in every lecture; 750 are automatic pairs. They move behind “More words”', 'Stage 1'],
  ['Cards that belong to one lecture', 'Five cards show lecture 1’s content in every lecture', 'Stage 1'],
  ['“How much English do you know?” at the start', 'Welcome screen with a choice of B1, B2 or C1', 'Stage 1'],
  ['Ten-question check at the end of a lesson', 'Quizzes inside the Spell, Grammar and Dialogue steps', 'Stage 1'],
  ['Five warm-up questions', 'A review schedule for words', 'Stage 2'],
  ['Part test', 'An exam simulator to build on', 'Stage 2'],
  ['Listening without the text, and the read-and-write card', 'Dialogue always shows the text; there is no writing task', 'Stage 3'],
  ['Word pack flashcards for each lesson', 'A flashcard deck the learner builds', 'Stage 4'],
  ['Placement test', 'Nothing yet', 'Stage 4'],
])}
<h4>Keeping today’s learners safe</h4><ol><li><b>Same lecture ids.</b> Finished lectures are saved by id, so progress follows a lecture when its number changes.</li><li><b>Nothing locks.</b> The first time the new version opens, the app notes every lecture that is finished, started or open. Those stay open for good.</li><li><b>Cloud rules first.</b> Publish the new Firebase rules before the new app. Until then the app saves a beginner’s level as B1.</li><li><b>New lessons are an offer.</b> A learner at B1 sees “New: start from the sounds”, not a locked door.</li></ol></div>

<div class="page"><h2>The order of work</h2>
<p>${total} lessons in total. The app has 12, so ${toWrite} are to write.</p>
${tbl('plain', ['Stage', 'Lessons', 'New lessons', 'New words', 'Why now'], [
  ['1. Try the start', '1–3', 3, 45, 'Test with five real beginners. Change the plan now if it doesn’t work'],
  ['2. Finish Part 1', '4–16', 13, 180, 'A complete beginner can now use the app'],
  ['3. Part 2 (A1)', '17–29', 13, 600, 'The largest gap in today’s app'],
  ['4. Part 3 (A2)', '30–41', 12, 825, 'Joins the new start to the lectures that exist'],
  ['5. Part 4 (B1)', '42–54', 9, '1,200', 'Around lectures 1 to 4, so today’s learners get something new too'],
  ['6. Part 5 (B2)', '55–66', 5, 550, 'Around lectures 5 to 11'],
  ['7. Part 6 (C1)', '67–74', 7, 420, 'Around lecture 12. Last, because few learners are ready for it yet'],
])}
<h4>The word list is the biggest job</h4><p>About 3,800 words each need a Nepali meaning, a phonetic spelling, an example and its translation. The list is written part by part, with the lessons. Words come in order of how common they are and how soon a lesson needs them.</p>
<h4>What to watch in stage 1</h4><ul><li>Can a beginner finish step 1.1 without help?</li><li>Which step do people leave in the middle?</li><li>Do they hear the difference in the ear tests by the end of lesson 3?</li><li>Do they come back the next day?</li></ul>
<h4>Before each stage goes live</h4><ul><li>A fluent Nepali speaker reads every Nepali line.</li><li>Someone listens to every sound and word. The app’s computer voice can’t always say a single sound clearly, so the 44 sounds may need real recordings.</li></ul></div>

<div class="page"><h2>Contents</h2><div class="toc">${parts.map((p, i) => `<div class="p" style="--c:${p.color}"><h4>Part ${i + 1}. ${p.name} (${p.level})</h4>${p.lessons.map((l) => `<a href="#c${l.n}"><b>${l.n}</b><span>${ipa(l.t)}</span><span>${pg[l.n] || ''}</span></a>`).join('')}</div>`).join('')}<div class="p" style="--c:#1C1917"><h4>For reference</h4><a href="#chart"><b></b><span>The 44 sounds on one page</span><span>${pg.chart || ''}</span></a></div></div></div>

<div class="page" id="chart"><h2>The 44 sounds on one page</h2>
<h4 style="margin-top:0">12 pure vowels</h4>${vowelChart}<p class="small" style="text-align:center;margin:0 auto">Green is short, red is long. The position shows where the tongue is.</p>
<h4>8 gliding vowels</h4><table class="cons"><tbody><tr>${['eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'əʊ', 'ɪə', 'eə', 'ʊə'].map((s) => `<td style="text-align:center"><span class="cell"><i class="ipa">${s}</i>${word[s]}</span></td>`).join('')}</tr></tbody></table>
<h4>24 consonants</h4>${consChart}<p class="small">Red symbols are voiced: the throat buzzes. One more symbol, <span class="ipa">/i/</span>, is the short, weak ending of happy and city.</p></div>

${parts.map((p, i) => `<div class="part" style="--c:${p.color}"><div class="l">Part ${i + 1} · ${p.level}</div><h2>${p.name}</h2>${n(p.np)}<p>${p.aim}</p><p style="font-size:9pt"><b>Accent goal:</b> ${p.accent}</p></div>${p.lessons.map((l) => lessonHtml(l, p)).join('')}`).join('')}
</body></html>`;

const b = await chromium.launch();
const page = await b.newPage();
const render = async (pg, file) => { const h = file + '.html'; fs.writeFileSync(h, html(pg)); await page.goto('file://' + h); await page.evaluate(() => document.fonts.ready); await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true }); fs.unlinkSync(h); };
await render({}, out);
const txt = execFileSync('pdftotext', ['-layout', out, '-'], { encoding: 'utf8', maxBuffer: 1e8 }).split('\f');
const pg = {};
txt.forEach((t, i) => { for (const m of t.matchAll(/LESSON (\d+)/g)) pg[m[1]] ??= i + 1; if (/12 pure vowels/.test(t) && /24 consonants/.test(t)) pg.chart ??= i + 1; });
await render(pg, out);
await b.close();
console.log('pages', txt.length - 1, 'lessons', total, 'located', Object.keys(pg).length - 1, 'reading words', readTotal);
