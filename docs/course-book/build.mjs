// Builds the course book PDF from course.mjs.
// Usage: FONTS=<dir containing node_modules/@fontsource> node docs/course-book/build.mjs <out.pdf>
import fs from 'fs';
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import { part1, parts, letters } from './course.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const out = process.argv[2];
const F = process.env.FONTS + '/node_modules/@fontsource';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// phonetic text between slashes gets the IPA font
const ipa = (s) => esc(s).replace(/\/([^\/\s][^\/]{0,16}?)\/(?!\w)/g, (m, x) => (/^[\sa-zɪeæʌɒʊəiːuɑɔɜaɡŋθðʃʒˈˌ.]+$/.test(x) ? `<span class="ipa">/${x}/</span>` : m));
const n = (s) => `<span class="np" lang="ne">${esc(s)}</span>`;

let ch = 0;
const all = [
  { name: 'Sounds and letters', np: 'ध्वनि र अक्षर', level: 'Zero', color: '#7A4B2A', aim: 'Hear, say, read and spell all 44 English sounds before learning grammar.', chapters: part1.map((c) => ({ ...c, no: ++ch, sound: true })) },
  ...parts.map((p) => ({ ...p, chapters: p.chapters.map((c) => ({ ...c, no: ++ch })) })),
];
const kinds = [['Words', 'शब्द', 'w'], ['Sounds', 'ध्वनि', 's'], ['Spelling', 'हिज्जे', 'sp'], ['Grammar', 'व्याकरण', 'g'], ['Conversation', 'कुराकानी', 'c']];
const lessonsOf = (c) => (c.sound ? c.lessons.length : 5);
const totalLessons = all.flatMap((p) => p.chapters).reduce((a, c) => a + lessonsOf(c), 0);

const tbl = (cls, head, rows) => `<table class="${cls}"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const extras = {
  foundations: () => `
  <div style="break-inside:avoid"><h4>For lesson 1.2: letter names and sounds</h4>
  <div class="letters">${letters.map(([l, i, nn, s]) => `<div><b>${l}${l.toLowerCase()}</b><span class="ipa">/${i}/</span> ${n(nn)}<br><small>${ipa(s)}</small></div>`).join('')}</div>
  <p class="small">Americans call Z “zee” /ziː/.</p></div>
  <h4>For lesson 1.4: where each consonant is made</h4>
  ${tbl('plain', ['Place', 'नेपाली', 'What touches', 'Sounds'], [
    ['Both lips', n('दुवै ओठ'), 'Bottom lip and top lip', '/p/ /b/ /m/ /w/'],
    ['Lip and teeth', n('ओठ र दाँत'), 'Top teeth on bottom lip', '/f/ /v/'],
    ['Teeth', n('दाँत'), 'Tongue tip at the teeth', '/θ/ /ð/'],
    ['Gum ridge', n('गिजा'), 'Tongue tip on the bump behind the top teeth', '/t/ /d/ /s/ /z/ /n/ /l/'],
    ['Behind the ridge', n('गिजाको पछाडि'), 'Tongue just behind the bump', '/ʃ/ /ʒ/ /tʃ/ /dʒ/ /r/'],
    ['Hard palate', n('कठोर तालु'), 'Middle of the tongue, raised', '/j/'],
    ['Soft palate', n('कोमल तालु'), 'Back of the tongue', '/k/ /ɡ/ /ŋ/'],
    ['Throat', n('घाँटी'), 'Nothing: open breath', '/h/'],
  ].map((r) => r.map(ipa0)))}
  <h4>For lesson 1.5: the eight buzz pairs</h4>
  ${tbl('plain center', ['No buzz', 'p', 't', 'k', 'tʃ', 'f', 'θ', 's', 'ʃ'].map((x, i) => (i ? `<span class="ipa">/${x}/</span>` : x)), [['<b>Buzz</b>', ...['b', 'd', 'ɡ', 'dʒ', 'v', 'ð', 'z', 'ʒ'].map((x) => `<span class="ipa">/${x}/</span>`)]])}`,
  spelling: () => `
  <h4>For lesson 8.2: two letters, one sound</h4>
  ${tbl('plain', ['Letters', 'Sound', 'Start', 'Middle', 'End'], [['sh', '/ʃ/', 'ship', 'fashion', 'fish'], ['ch', '/tʃ/', 'chair', 'kitchen', 'lunch'], ['th', '/θ/ or /ð/', 'think, this', 'nothing, mother', 'month, with'], ['ph', '/f/', 'phone', 'elephant', 'graph'], ['ng', '/ŋ/', '–', 'singer', 'long'], ['ck', '/k/', '–', 'pocket', 'black']].map((r) => r.map(ipa0)))}
  <h4>For lesson 8.3: Magic E</h4>
  ${tbl('plain', ['Vowel', 'Without e', 'With e', 'The change'], [['a', 'cap, mad', 'cape, made', '/æ/ → /eɪ/'], ['i', 'bit, kit', 'bite, kite', '/ɪ/ → /aɪ/'], ['o', 'hop, not', 'hope, note', '/ɒ/ → /əʊ/'], ['u', 'cut, tub', 'cute, tube', '/ʌ/ → /juː/']].map((r) => r.map(ipa0)))}
  <h4>For lesson 8.6: C, K or CK?</h4>
  ${tbl('plain', ['Write', 'When', 'Words'], [['c', 'before a, o, u, or a consonant', 'cat, cold, cup, class'], ['k', 'before e, i, y', 'keep, kite, sky'], ['ck', 'at the end, right after a short vowel', 'back, neck, sick, clock'], ['k', 'at the end, after a long vowel or a consonant', 'book, week, milk, park']])}
  <p class="small">These are strong patterns, not perfect laws. “Book” has a short vowel sound but two vowel letters, so it takes k.</p>`,
  speech: () => `
  <h4>For lesson 9.3: how small words shrink</h4>
  ${tbl('plain', ['Word', 'Alone', 'In a sentence', 'Example'], [['a', '/eɪ/', '/ə/', 'a cup'], ['to', '/tuː/', '/tə/', 'go to work'], ['of', '/ɒv/', '/əv/', 'a cup of tea'], ['and', '/ænd/', '/ən/', 'bread and butter'], ['can', '/kæn/', '/kən/', 'I can help'], ['for', '/fɔː/', '/fə/', 'wait for me']].map((r) => r.map(ipa0)))}
  <p class="small">The -s endings come in chapters 11 and 12 and the -ed endings in chapter 17, when the learner first needs them.</p>`,
};
function ipa0(s) { return s.startsWith('<') ? s : ipa(s); }

const soundTable = (c) => tbl('sounds', ['Sound', 'Type', 'How to make it', 'For Nepali speakers', 'Where you see it', 'Start · middle · end'],
  c.sounds.map(([s, w, wn, type, how, nep, sp, pos]) => [
    `<span class="sym ipa">/${s}/</span><b>${w}</b> ${n(wn)}`, esc(type), ipa(how), ipa(nep).replace(/[\u0900-\u097F]+/g, (m) => n(m)),
    sp.split(' · ').map((x) => { const i = x.indexOf(' '); return `<span class="g">${esc(x.slice(0, i))}</span> ${esc(x.slice(i + 1))}`; }).join(', '), esc(pos)]));

const chapterHtml = (c, p) => `
<section class="chapter ${c.sound ? 'big' : ''}" style="--c:${p.color}">
  <header><span class="no">${c.no}</span><div><div class="mark">CHAPTER ${c.no}${c.sound ? '' : c.app ? ` <i class="have">already in the app: lecture ${c.app}</i>` : ' <i class="new">new</i>'}</div>
  <h3>${ipa(c.t || c.title)}</h3>${n(c.np)}</div></header>
  <p class="can"><b>After this chapter you can</b> ${ipa(c.can)}</p>
  ${c.sound
    ? tbl('lessons', ['', 'Lesson', 'What you learn', 'Practice'], c.lessons.map((l, i) => [`${c.no}.${i + 1}`, `<b>${ipa(l[0])}</b><br>${n(l[1])}`, ipa(l[2]).replace(/[\u0900-\u097F]+/g, (m) => n(m)), ipa(l[3])]))
      + (c.sounds ? soundTable(c) : '') + (c.note ? `<p class="small">${esc(c.note)}</p>` : '') + (c.extra ? extras[c.extra]() : '')
    : tbl('lessons five', ['', 'Lesson', 'What it covers'], kinds.map(([k, kn, key], i) => [`${c.no}.${i + 1}`, `<b>${k}</b> ${n(kn)}`, ipa(c[key]).replace(/[\u0900-\u097F]+/g, (m) => n(m))]))}
</section>`;

const vowels = [['iː', 6, 5], ['ɪ', 25, 21], ['e', 27, 47], ['æ', 35, 80], ['ʌ', 66, 72], ['ɑː', 76, 86], ['ɒ', 93, 82], ['ɔː', 94, 50], ['ʊ', 77, 22], ['uː', 94, 5], ['ə', 66, 38], ['ɜː', 49, 52]];
const word = Object.fromEntries(part1.flatMap((c) => c.sounds || []).map((s) => [s[0], s[1]]));
const vowelChart = `<svg viewBox="-14 -9 128 116" class="vc"><path d="M0 0H100V100H45Z" fill="#FBF6EC" stroke="#CBB89D" stroke-width=".6"/><path d="M16 35H100M31 68H100M50 0L70 100" stroke="#E6DCC8" stroke-width=".4" fill="none"/>
${vowels.map(([s, x, y]) => `<g><circle cx="${x}" cy="${y}" r="5.6" fill="${s.includes('ː') ? '#9E2A2B' : '#2D6A4F'}"/><text x="${x}" y="${y + 1.7}" class="ipa" text-anchor="middle" font-size="5" fill="#fff">${s}</text><text x="${x}" y="${y + 9.4}" text-anchor="middle" font-size="3.3" fill="#3D342B">${word[s]}</text></g>`).join('')}
<text x="0" y="-5" font-size="3.4" fill="#6E685F">front of the mouth</text><text x="100" y="-5" font-size="3.4" fill="#6E685F" text-anchor="end">back</text><text x="-12" y="7" font-size="3.4" fill="#6E685F" transform="rotate(-90 -9 7)" text-anchor="end">mouth closed</text><text x="22" y="99" font-size="3.4" fill="#6E685F">mouth open</text></svg>`;
const grid = { cols: ['Lips', 'Lip + teeth', 'Teeth', 'Gum ridge', 'Behind ridge', 'Hard palate', 'Soft palate', 'Throat'], rows: [['Stop', ['p b', '', '', 't d', '', '', 'k ɡ', '']], ['Stop + friction', ['', '', '', '', 'tʃ dʒ', '', '', '']], ['Friction', ['', 'f v', 'θ ð', 's z', 'ʃ ʒ', '', '', 'h']], ['Nose', ['m', '', '', 'n', '', '', 'ŋ', '']], ['Side', ['', '', '', 'l', '', '', '', '']], ['Glide', ['w', '', '', '', 'r', 'j', '', '']]] };
const voiced = new Set('b d ɡ dʒ v ð z ʒ m n ŋ l w r j'.split(' '));
const consChart = tbl('cons', ['', ...grid.cols], grid.rows.map(([k, r]) => [`<b>${k}</b>`, ...r.map((x) => x.split(' ').filter(Boolean).map((s) => `<span class="cell ${voiced.has(s) ? 'v' : ''}"><i class="ipa">${s}</i>${word[s]}</span>`).join(''))]));

const css = ['fraunces/600', 'fraunces/700', 'plus-jakarta-sans/400', 'plus-jakarta-sans/600', 'plus-jakarta-sans/700', 'noto-sans-devanagari/400', 'noto-sans-devanagari/600', 'noto-sans/400', 'noto-sans/600']
  .map((x) => { const f = `${F}/${x}.css`; return fs.readFileSync(f, 'utf8').replace(/url\(\.\/files/g, `url(file://${F}/${x.split('/')[0]}/files`); }).join('\n');

const html = (pg) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>BhashaSetu course book: zero to hero</title><style>${css}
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
</style></head><body>
<div class="cover"><div class="logo">भ</div><h1>English from<br>zero to hero</h1><div class="np" lang="ne" style="margin:5mm 0 8mm">शून्यबाट निपुणतासम्म</div><p>The BhashaSetu course book for Nepali speakers. Six parts, ${ch} chapters, ${totalLessons} lessons, starting from the sounds of English.</p><div class="f">Course structure, version 1 for review · 30 December 2026</div></div>

<h2>How the course works</h2>
<p>A learner who knows no English starts at 1.1. The course teaches in this order, because each step needs the one before it:</p>
<ol><li><b>Hear and say</b> the 44 sounds, and read the phonetic letters for them.</li><li><b>Spell</b> those sounds: which letters make them, and where in a word.</li><li><b>Join</b> sounds into words, and words into sentences with the right rhythm.</li><li><b>Use</b> them: words, grammar and real conversations, from A1 up to C1.</li></ol>
${tbl('plain', ['Part', 'Level', 'Chapters', 'Lessons', 'What it is for'], all.map((p, i) => [`<span style="color:${p.color}">${i + 1}. ${p.name}</span>`, p.level, `${p.chapters[0].no}–${p.chapters.at(-1).no}`, p.chapters.reduce((a, c) => a + lessonsOf(c), 0), esc(p.aim)]))}
<h4>Numbering</h4><p>Chapter 6 is Friction consonants. Lesson 6.2 is the second lesson in it. The same numbers will appear in the app. In Parts 2 to 6 the last digit always means the same thing: .1 words, .2 sounds, .3 spelling, .4 grammar, .5 conversation.</p>
<h4>Inside one sound lesson (Part 1)</h4><p><b>Hear</b> the sound → <b>see</b> the mouth → <b>say</b> it → <b>tell it apart</b> from its closest neighbour → <b>find</b> it in spelling → <b>short quiz</b>. All explanations are in Nepali, with English beside them.</p>
<h4>Moving forward</h4><ul><li>Each chapter ends with a ten-question check. 80% opens the next chapter; missed items go to the mistake notebook.</li><li>Each part ends with a longer test: listening, reading, spelling and speaking.</li><li>A placement test lets people who already know some English skip ahead. Nobody has to start at 1.1.</li></ul>
<h4>Which English?</h4><p>British pronunciation, matching the app today. Main American differences are pointed out where they matter.</p>
<h4>How far this takes a learner</h4><p>“Hero” means the end of this course’s C1 material. Going from zero to real C1 usually takes several hundred hours of study and use. The lessons give the path; review, the practice arena and talking to people supply most of the hours.</p>

<div class="page"><h2>What changes from today’s app</h2>
<p>The app has 12 lectures and all of them stay. They become chapters inside Parts 4, 5 and 6. What is missing is everything before them, and a few steps between them.</p>
${tbl('plain', ['Today', 'In the new course'], [
  ['Starts at B1', 'Starts at zero, with 9 chapters on sounds and letters'],
  ['Lecture 1 teaches basic Subject–Verb–Object order next to <i>knight</i> and <i>subtle</i>', 'Word order is taught in chapter 12 with easy words. Lecture 1 becomes chapter 24, as review and extension'],
  ['No lesson on am / is / are, present, past or future', 'Chapters 10 to 23 cover them one at a time'],
  ['Relative clauses first appear at C1', 'Introduced in chapter 28 (B1), then in depth in chapter 37'],
  ['Conditionals start with the second and third', 'Zero and first conditional come first, in chapter 26'],
  ['The Articulation Guide covers 5 sounds', 'Every one of the 44 sounds has its own entry'],
].map((r) => [`<span style="white-space:normal;font-weight:400">${r[0]}</span>`, r[1]]))}
<h4>Size of the work</h4><p>${ch} chapters in total: 12 already in the app and ${ch - 12} to write. Nine of those are the sound chapters, which need a new kind of lesson screen. The other ${ch - 21} use the five-step lesson screen the app already has.</p></div>

<div class="page"><h2>Contents</h2><div class="toc">${all.map((p, i) => `<div class="p" style="--c:${p.color}"><h4>Part ${i + 1}. ${p.name} (${p.level})</h4>${p.chapters.map((c) => `<a href="#c${c.no}"><b>${c.no}</b><span>${ipa(c.t || c.title)}</span><span>${pg[c.no] || ''}</span></a>`).join('')}</div>`).join('')}<div class="p" style="--c:#1C1917"><h4>At the front</h4><a href="#chart"><b></b><span>The 44 sounds on one page</span><span>${pg.chart || ''}</span></a></div></div></div>

<div class="page" id="chart"><h2>The 44 sounds on one page</h2>
<h4 style="margin-top:0">12 pure vowels</h4>${vowelChart}<p class="small" style="text-align:center;margin:0 auto">Green is short, red is long. The position shows where the tongue is.</p>
<h4>8 gliding vowels</h4><table class="cons"><tbody><tr>${part1[3].sounds.map((s) => `<td style="text-align:center"><span class="cell"><i class="ipa">${s[0]}</i>${s[1]}</span></td>`).join('')}</tr></tbody></table>
<h4>24 consonants</h4>${consChart}<p class="small">Red symbols are voiced: the throat buzzes.</p></div>

${all.map((p, i) => `<div class="part" style="--c:${p.color}"><div class="l">Part ${i + 1} · ${p.level}</div><h2>${p.name}</h2>${n(p.np)}<p>${p.aim}</p></div>${p.chapters.map((c, k) => chapterHtml(c, p).replace('class="chapter big"', `class="chapter big${k ? '' : ' first'}"`).replace('<section', `<section id="c${c.no}"`)).join('')}`).join('')}
</body></html>`;

const b = await chromium.launch();
const page = await b.newPage();
const render = async (pg, file) => { const h = file + '.html'; fs.writeFileSync(h, html(pg)); await page.goto('file://' + h); await page.evaluate(() => document.fonts.ready); await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true }); fs.unlinkSync(h); };
await render({}, out);
const txt = execFileSync('pdftotext', ['-layout', out, '-'], { encoding: 'utf8', maxBuffer: 1e8 }).split('\f');
const pg = {};
txt.forEach((t, i) => { for (const m of t.matchAll(/CHAPTER (\d+)/g)) pg[m[1]] ??= i + 1; if (/12 pure vowels/.test(t) && /24 consonants/.test(t)) pg.chart ??= i + 1; });
await render(pg, out);
await b.close();
console.log('pages', txt.length - 1, 'chapters located', Object.keys(pg).length - 1);
