import { SOUNDS, soundBySymbol } from './sounds';

export interface IdeaCard {
  /** What is shown big: a word, a pattern or a symbol */
  head: string;
  ipa?: string;
  /** What the voice says (defaults to head) */
  say?: string;
  note: string;
  np: string;
}

export interface IdeaQuestion {
  q: string;
  /** Played with a listen button when present */
  say?: string;
  /** The right answer comes first; the player mixes them */
  options: string[];
  why: string;
}

export type PhoneticsLesson = { id: string; num: string; unit: number; title: string; np: string } & (
  | { kind: 'sound'; sounds: string[] }
  | { kind: 'idea'; intro: string; introNp: string; cards: IdeaCard[]; sayIt: string[]; quiz: IdeaQuestion[] }
);

export interface PhoneticsUnit {
  n: number;
  title: string;
  np: string;
  about: string;
  lessons: PhoneticsLesson[];
}

type Idea = {
  id: string;
  t: string;
  np: string;
  intro: string;
  introNp: string;
  /** head|ipa|note|Nepali (add "=what to say" after head when it differs) */
  cards: string;
  say: string;
  /** question|say (or -)|right / wrong / wrong|why, in Nepali */
  quiz: string;
};

const rows = (t: string) => t.trim().split('\n').map((r) => r.split('|').map((c) => c.trim()));

const ideaLessons = (unit: number, ideas: Idea[]): PhoneticsLesson[] =>
  ideas.map((x, i) => ({
    kind: 'idea',
    id: `ph-${unit}-${x.id}`,
    num: `${unit}.${i + 1}`,
    unit,
    title: x.t,
    np: x.np,
    intro: x.intro,
    introNp: x.introNp,
    cards: rows(x.cards).map(([rawHead, ipa, note, np]) => {
      const [head, say] = rawHead.split('=');
      return { head: head.trim(), say: (say ?? head).trim(), ipa: ipa ? `/${ipa}/` : undefined, note, np };
    }),
    sayIt: x.say.split(';').map((s) => s.trim()),
    quiz: rows(x.quiz).map(([q, say, opts, why]) => ({
      q,
      say: say === '-' ? undefined : say,
      options: opts.split(' / '),
      why,
    })),
  }));

const soundLessons = (unit: number, groups: string[]): PhoneticsLesson[] =>
  groups.map((g, i) => {
    const sounds = g.split(' ');
    const info = sounds.map((s) => soundBySymbol.get(s)!);
    return {
      kind: 'sound',
      id: `ph-${unit}-${sounds.join('-')}`,
      num: `${unit}.${i + 1}`,
      unit,
      title: info.map((s) => `/${s.symbol}/ ${s.key}`).join(' and '),
      np: info.map((s) => s.keyNp).join(', '),
      sounds,
    };
  });

export const PHONETICS_UNITS: PhoneticsUnit[] = [
  {
    n: 1,
    title: 'How sound works',
    np: 'ध्वनि कसरी बन्छ',
    about: 'Letters and sounds are different things. Start here.',
    lessons: ideaLessons(1, [
      {
        id: 'letter-or-sound',
        t: 'Letter or sound?',
        np: 'अक्षर कि ध्वनि?',
        intro: 'English has 26 letters but 44 sounds. One letter can make many sounds, so we learn the sounds first.',
        introNp: 'अंग्रेजीमा २६ अक्षर छन्, तर ४४ ध्वनि। एउटै अक्षरले धेरै ध्वनि दिन्छ, त्यसैले पहिले ध्वनि सिक्छौँ।',
        cards: `cat|kæt|The letter a makes the sound /æ/.|यहाँ a को ध्वनि /æ/।
cake|keɪk|The same letter a makes the sound /eɪ/.|उही a, तर ध्वनि /eɪ/।
car|kɑː|Here a and r together make /ɑː/.|a र r मिलेर /ɑː/।
about|əˈbaʊt|Here a is very weak: /ə/.|यहाँ a धेरै कमजोर: /ə/।
fish|fɪʃ|Four letters, three sounds: f, i, sh.|चार अक्षर, तीन ध्वनि।
knee|niː|Four letters, two sounds. The k is silent.|चार अक्षर, दुई ध्वनि। k बोलिँदैन।`,
        say: 'cat; cake; car; about',
        quiz: `How many sounds are in “fish”?|fish|3 / 4 / 2|f, i र sh: तीन ध्वनि।
How many sounds are in “knee”?|knee|2 / 4 / 3|k मौन: n र ई मात्र।
How many sounds does English have?|-|44 / 26 / 36|२६ अक्षर, ४४ ध्वनि।
Do the a in “cat” and the a in “cake” sound the same?|cat, cake|No / Yes|cat मा /æ/, cake मा /eɪ/।
Which word has a silent letter?|-|knee / cat / fish|knee को k बोलिँदैन।`,
      },
      {
        id: 'mouth-map',
        t: 'The mouth map',
        np: 'मुखको नक्सा',
        intro: 'Every sound is made in one place: the lips, the teeth, the ridge behind the teeth, or further back. Put your tongue there and feel it.',
        introNp: 'हरेक ध्वनि मुखको एउटा ठाउँमा बन्छ: ओठ, दाँत, दाँतपछिको डाँडो वा अझ पछाडि। जिब्रो त्यहाँ राखेर महसुस गर्नुहोस्।',
        cards: `pen|pen|Lips: both lips close for /p/, /b/ and /m/.|ओठ: दुवै ओठ बन्द।
fan|fæn|Lip and teeth: top teeth touch the bottom lip for /f/ and /v/.|ओठ र दाँत: माथिल्लो दाँत तल्लो ओठमा।
think|θɪŋk|Teeth: the tongue tip goes between them for the two th sounds.|दाँत: जिब्रोको टुप्पो दाँतबीच।
tea|tiː|Gum ridge: just behind the top teeth, for /t/ /d/ /n/ /l/ /s/ /z/.|गिजाको डाँडो: माथिल्लो दाँतको ठीक पछाडि।
shoe|ʃuː|Behind the ridge: /ʃ/, /tʃ/ and /dʒ/, with the lips forward.|डाँडोपछि: ओठ अगाडि।
key|kiː|Soft palate: the back of the tongue goes up for /k/, /ɡ/ and /ŋ/.|कोमल तालु: जिब्रोको पछिल्लो भाग माथि।`,
        say: 'pen; fan; think; tea; key',
        quiz: `Where is /p/ made?|pen|With both lips / Between the teeth / At the back|दुवै ओठ बन्द हुन्छन्।
Where does the tongue go for th in “think”?|think|Between the teeth / Behind the ridge / It does not move|जिब्रोको टुप्पो दाँतबीच।
For /f/, what touches the bottom lip?|fan|The top teeth / The tongue / The top lip|माथिल्लो दाँत तल्लो ओठमा।
Where is English /t/ made?|tea|On the gum ridge / On the teeth / At the back|त भन्दा अलि पछाडि, ट भन्दा अगाडि।
Which sound uses the back of the tongue?|-|/k/ / /p/ / /t/|/k/ कोमल तालुमा बन्छ।`,
      },
      {
        id: 'buzz',
        t: 'Buzz or no buzz?',
        np: 'घाँटी कम्पन हुन्छ कि हुँदैन?',
        intro: 'Put two fingers on your throat. Some sounds make it buzz and some do not. This is the only difference between pairs like s and z.',
        introNp: 'दुई औँला घाँटीमा राख्नुहोस्। कुनै ध्वनिमा कम्पन हुन्छ, कुनैमा हुँदैन। s र z को फरक यही मात्र हो।',
        cards: `Sue / zoo=Sue. zoo.||/s/ has no buzz. /z/ buzzes.|/s/ मा कम्पन छैन, /z/ मा छ।
fan / van=fan. van.||/f/ has no buzz. /v/ buzzes.|/f/ मा छैन, /v/ मा छ।
pen / Ben=pen. Ben.||/p/ has no buzz, but a puff of air. /b/ buzzes.|/p/ मा हावाको झोक्का, /b/ मा कम्पन।
ten / den=ten. den.||/t/ has no buzz. /d/ buzzes.|/t/ मा छैन, /d/ मा छ।
coat / goat=coat. goat.||/k/ has no buzz. /ɡ/ buzzes.|/k/ मा छैन, /ɡ/ मा छ।
bus / buzz=bus. buzz.||The same thing happens at the end of a word.|शब्दको अन्त्यमा पनि त्यस्तै।`,
        say: 'Sue; zoo; fan; van; bus; buzz',
        quiz: `Which word starts with a buzz?|-|zoo / Sue / sun|/z/ मा घाँटी कम्पन हुन्छ।
What did you hear?|van|van / fan / pan|/v/: कम्पन छ।
What did you hear?|coat|coat / goat / boat|/k/: कम्पन छैन।
Which pair is different only in the buzz?|-|/f/ and /v/ / /f/ and /s/ / /p/ and /k/|ठाउँ एउटै, कम्पन मात्र फरक।
What did you hear?|buzz|buzz / bus / but|अन्त्यमा /z/।`,
      },
      {
        id: 'reading-symbols',
        t: 'Reading the symbols',
        np: 'ध्वनि चिन्ह पढ्ने',
        intro: 'Dictionaries write sounds between slashes: /kæt/. Each symbol is always the same sound. Two dots mean long. A small line ˈ comes before the strong beat.',
        introNp: 'शब्दकोशले ध्वनि / / भित्र लेख्छ। हरेक चिन्हको एउटै मात्र ध्वनि। ː भए लामो, ˈ को पछिको भाग बलियो।',
        cards: `cat|kæt|Read it one by one: k + æ + t.|एक एक गरी: k + æ + t।
sheep|ʃiːp|/ʃ/ is “sh”. The dots ː make the vowel long.|/ʃ/ = श, ː = लामो।
job|dʒɒb|/dʒ/ is the sound of the letter j.|/dʒ/ = j को ध्वनि।
yes|jes|Be careful: /j/ is the sound of y in “yes”.|होसियार: /j/ भनेको "य" हो।
think|θɪŋk|/θ/ is th without a buzz. /ŋ/ is ng.|/θ/ = th, /ŋ/ = ङ।
teacher|ˈtiːtʃə|The line ˈ shows the strong beat: TEA-cher.|ˈ पछिको भाग बलियो।`,
        say: 'cat; sheep; job; yes; teacher',
        quiz: `Which word is /ʃɪp/?|-|ship / sheep / chip|/ʃ/ = sh, /ɪ/ छोटो।
Which word is /jes/?|-|yes / Jess / chess|/j/ = य।
What do the two dots in /iː/ mean?|-|The sound is long / The sound is weak / The word ends|ː = लामो।
Which word is /dʒʌmp/?|-|jump / dump / yump|/dʒ/ = j को ध्वनि।
In /ˈbɪzi/, which part is strong?|busy|The first / The second / Both|ˈ पछिको भाग बलियो।
Which word is /θriː/?|-|three / tree / free|/θ/ = th।`,
      },
      {
        id: 'letter-names',
        t: 'Saying the 26 letter names',
        np: '२६ अक्षरको नाम',
        intro: 'You need letter names to spell your name on the phone. Some of them are easy to mix up, so learn them in groups with the same vowel.',
        introNp: 'फोनमा नाम हिज्जे गर्न अक्षरको नाम चाहिन्छ। एउटै स्वर भएका समूहमा सिके सजिलो।',
        cards: `A H J K=A. H. J. K.||These four have the sound /eɪ/ as in day.|यी चारमा /eɪ/ (day)।
B C D E G P T V=B. C. D. E. G. P. T. V.||These eight have /iː/ as in see.|यी आठमा /iː/ (see)।
F L M N S X Z=F. L. M. N. S. X. Zed.||These start with /e/ as in bed. Z is “zed” in Britain, “zee” in America.|/e/ बाट सुरु। Z: ब्रिटिश zed, अमेरिकी zee।
I Y=I. Y.||These have /aɪ/ as in my.|/aɪ/ (my)।
Q U W=Q. U. W.||These have /uː/. W is “double u”.|/uː/। W = डबल यू।
O R=O. R.||O has /əʊ/ as in go. R is /ɑː/ as in car.|O = /əʊ/, R = /ɑː/।`,
        say: 'A, H, J, K; B, C, D, E; I, Y; G, J',
        quiz: `Which letter did you hear?|G|G / J / Z|G = जी, J = जे।
Which letter did you hear?|J|J / G / A|J = जे।
Which letter did you hear?|E|E / A / I|E = ई।
Which letter did you hear?|I|I / E / Y|I = आई।
Which letter did you hear?|V|V / B / P|V: दाँत र ओठ, कम्पन।`,
      },
    ]),
  },
  {
    n: 2,
    title: 'Short vowels',
    np: 'छोटा स्वर',
    about: 'Seven quick sounds. The first one, /ɪ/, is the one Nepali speakers stretch most.',
    lessons: soundLessons(2, ['ɪ', 'e', 'æ', 'ʌ', 'ɒ', 'ʊ', 'ə']),
  },
  {
    n: 3,
    title: 'Long vowels',
    np: 'लामा स्वर',
    about: 'Five sounds you hold. The dots ː tell you so.',
    lessons: soundLessons(3, ['iː', 'ɑː', 'ɔː', 'uː', 'ɜː']),
  },
  {
    n: 4,
    title: 'Gliding vowels',
    np: 'सर्ने स्वर',
    about: 'Eight sounds that start in one place and move to another.',
    lessons: soundLessons(4, ['eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'əʊ', 'ɪə', 'eə', 'ʊə']),
  },
  {
    n: 5,
    title: 'Stop sounds',
    np: 'रोकिने व्यञ्जन',
    about: 'The air stops, then bursts out. Learn them in pairs: no buzz, then buzz.',
    lessons: soundLessons(5, ['p b', 't d', 'k ɡ', 'tʃ dʒ']),
  },
  {
    n: 6,
    title: 'Friction sounds',
    np: 'घर्षण हुने व्यञ्जन',
    about: 'The air never stops: it rubs. /f/, /v/ and both th sounds live here.',
    lessons: soundLessons(6, ['f v', 'θ ð', 's z', 'ʃ ʒ', 'h']),
  },
  {
    n: 7,
    title: 'Nose, side and gliding sounds',
    np: 'नाक, छेउ र सर्ने व्यञ्जन',
    about: 'The last seven, with /l/ and /r/ side by side and the round /w/.',
    lessons: soundLessons(7, ['m n', 'ŋ', 'l r', 'w', 'j']),
  },
  {
    n: 8,
    title: 'From sound to letters',
    np: 'ध्वनिबाट अक्षर',
    about: 'You know the sounds. Now see how they are written.',
    lessons: ideaLessons(8, [
      {
        id: 'letter-teams',
        t: 'Two letters, one sound',
        np: 'दुई अक्षर, एक ध्वनि',
        intro: 'Some letters work as a team. Never read them one by one.',
        introNp: 'केही अक्षर जोडी बनेर एउटै ध्वनि दिन्छन्। अलग-अलग नपढ्नुहोस्।',
        cards: `sh → shop=shop|ʃɒp|sh is always /ʃ/.|sh = /ʃ/।
ch → chair=chair|tʃeə|ch is usually /tʃ/, but /k/ in school and /ʃ/ in machine.|ch प्रायः /tʃ/; school मा /k/।
th → think, this=think. this.||th is /θ/ or, with a buzz, /ð/.|th = /θ/ वा /ð/।
ph → phone=phone|fəʊn|ph is /f/.|ph = /f/।
ng → sing=sing|sɪŋ|ng is /ŋ/. Do not add a hard g.|ng = /ŋ/, पछाडि ग् नथप्ने।
ck → back=back|bæk|ck is one /k/ after a short vowel.|ck = एउटा /k/।`,
        say: 'shop; chair; think; phone; sing; back',
        quiz: `How many sounds are in “shop”?|shop|3 / 4 / 2|sh एउटै ध्वनि।
What sound does ph make in “phone”?|phone|/f/ / /p/ / /h/|ph = /f/।
In which word is ch the sound /k/?|-|school / chair / cheap|school /skuːl/।
Which word starts with /ʃ/?|-|shoe / chew / sue|sh = /ʃ/।
How many sounds are in “sing”?|sing|3 / 4 / 2|s, i, ng।`,
      },
      {
        id: 'magic-e',
        t: 'The magic e',
        np: 'जादुई e',
        intro: 'A silent e at the end makes the vowel before it say its own name: cap becomes cape.',
        introNp: 'अन्त्यको मौन e ले अघिल्लो स्वरलाई आफ्नै नाम बोलाउँछ: cap → cape।',
        cards: `cap → cape=cap. cape.||/æ/ changes to /eɪ/.|/æ/ → /eɪ/
kit → kite=kit. kite.||/ɪ/ changes to /aɪ/.|/ɪ/ → /aɪ/
hop → hope=hop. hope.||/ɒ/ changes to /əʊ/.|/ɒ/ → /əʊ/
cut → cute=cut. cute.||/ʌ/ changes to /juː/.|/ʌ/ → /juː/
have=have|hæv|A rule breaker! have, give, love and some keep the short sound.|नियम तोड्ने: have, give, love, some।`,
        say: 'cap, cape; kit, kite; hop, hope; cut, cute',
        quiz: `What did you hear?|cape|cape / cap / keep|e ले a लाई /eɪ/ बनायो।
What did you hear?|hop|hop / hope / hoop|e छैन: छोटो /ɒ/।
Add e to “kit”. What is it now?|-|kite / keet / kett|/ɪ/ → /aɪ/।
Which word breaks the magic e rule?|-|give / five / time|give /ɡɪv/: छोटै रहन्छ।
How do you spell /neɪm/?|name|name / nam / neme|/eɪ/ → a_e।`,
      },
      {
        id: 'soft-c-g',
        t: 'Soft c and soft g',
        np: 'नरम c र g',
        intro: 'Before e, i or y, the letter c says /s/ and g often says /dʒ/. Everywhere else they are hard: /k/ and /ɡ/.',
        introNp: 'e, i, y अगाडि c = /s/ र g प्रायः /dʒ/। अरू ठाउँमा /k/ र /ɡ/।',
        cards: `city|ˈsɪti|c before i: /s/.|i अगाडि c = /s/
cup|kʌp|c before u: /k/.|u अगाडि c = /k/
face|feɪs|c before e: /s/.|e अगाडि c = /s/
giant|ˈdʒaɪənt|g before i: /dʒ/.|i अगाडि g = /dʒ/
game|ɡeɪm|g before a: /ɡ/.|a अगाडि g = /ɡ/
get|ɡet|Rule breakers: get, give and girl keep the hard /ɡ/.|नियम तोड्ने: get, give, girl।`,
        say: 'city; cup; face; giant; game',
        quiz: `What sound does c make in “pencil”?|pencil|/s/ / /k/ / /ʃ/|i अगाडि c = /s/।
What sound does g make in “page”?|page|/dʒ/ / /ɡ/ / /ʒ/|e अगाडि g = /dʒ/।
Which word has a hard /k/?|-|coat / city / ice|o अगाडि c = /k/।
Which word breaks the soft g rule?|-|girl / giant / gym|girl मा /ɡ/ कडा।
What sound does c make in “bicycle” the first time?|bicycle|/s/ / /k/ / /tʃ/|y अगाडि c = /s/।`,
      },
      {
        id: 'vowel-teams',
        t: 'Vowel teams',
        np: 'स्वर जोडी',
        intro: 'Two vowels together usually make one sound. The same team can have two sounds, so listen first.',
        introNp: 'दुई स्वर मिलेर प्रायः एउटै ध्वनि बन्छ। एउटै जोडीका दुई ध्वनि पनि हुन सक्छन्।',
        cards: `ea → tea, bread=tea. bread.||Mostly /iː/, sometimes /e/: bread, head, breakfast.|प्रायः /iː/, कहिले /e/।
oo → food, book=food. book.||/uː/ in food, /ʊ/ in book, good and look.|food मा /uː/, book मा /ʊ/।
ai, ay → rain, day=rain. day.||ai in the middle, ay at the end: /eɪ/.|बीचमा ai, अन्त्यमा ay।
oa, ow → boat, snow=boat. snow.||Both /əʊ/. But ow is /aʊ/ in now and town.|/əʊ/; now मा /aʊ/।
igh → night=night|naɪt|Three letters, one sound: /aɪ/.|तीन अक्षर, एक ध्वनि।`,
        say: 'tea, bread; food, book; rain, day; boat, now',
        quiz: `Which word has the sound /e/?|-|bread / tea / meat|bread /bred/।
Which word has the short /ʊ/?|-|good / food / moon|good /ɡʊd/।
How do you spell the end of /pleɪ/?|play|play / plai / plae|अन्त्यमा ay।
Which “ow” is /aʊ/?|-|town / snow / slow|town /taʊn/।
How many sounds are in “night”?|night|3 / 5 / 4|n, igh, t।`,
      },
    ]),
  },
  {
    n: 9,
    title: 'Silent letters',
    np: 'मौन अक्षर',
    about: 'Letters we write but never say.',
    lessons: ideaLessons(9, [
      {
        id: 'kn-wr-gn',
        t: 'Silent at the start: kn, wr, gn',
        np: 'सुरुमा मौन: kn, wr, gn',
        intro: 'When k or g comes before n, or w before r, do not say it.',
        introNp: 'n अगाडिको k वा g, र r अगाडिको w बोलिँदैन।',
        cards: `knee|niː|Silent k.|k मौन
know|nəʊ|Silent k. It sounds the same as “no”.|k मौन; no जस्तै सुनिन्छ।
write|raɪt|Silent w. It sounds the same as “right”.|w मौन; right जस्तै।
wrong|rɒŋ|Silent w.|w मौन
sign|saɪn|Silent g before n.|n अगाडिको g मौन
psychology|saɪˈkɒlədʒi|Silent p before s, in words from Greek.|s अगाडिको p मौन`,
        say: 'knee; know; write; wrong; sign',
        quiz: `Which letter is silent in “knife”?|knife|k / n / f|n अगाडिको k मौन।
Which word sounds the same as “right”?|right|write / white / wrote|w मौन।
How do you spell /nɒk/?|knock|knock / nock / konck|सुरुमा मौन k।
Which letter is silent in “design”?|design|g / d / s|n अगाडिको g मौन।
Which word has NO silent letter?|-|kind / know / knee|kind मा k बोलिन्छ।`,
      },
      {
        id: 'mb-bt-lk',
        t: 'Silent at the end: mb, bt, lk, lf',
        np: 'अन्त्यमा मौन: mb, bt, lk, lf',
        intro: 'After m, the b is silent. Before t, the b is silent. The l is often silent before k, f and m.',
        introNp: 'm पछिको र t अघिको b मौन। k, f, m अगाडिको l प्रायः मौन।',
        cards: `thumb|θʌm|Silent b after m.|m पछि b मौन
climb|klaɪm|Silent b after m.|b मौन
doubt|daʊt|Silent b before t.|t अगाडि b मौन
walk|wɔːk|Silent l before k: also talk and chalk.|k अगाडि l मौन
half|hɑːf|Silent l before f.|f अगाडि l मौन
calm|kɑːm|Silent l before m.|m अगाडि l मौन`,
        say: 'thumb; climb; doubt; walk; half; calm',
        quiz: `Which letter is silent in “lamb”?|lamb|b / m / l|m पछिको b मौन।
Which letter is silent in “debt”?|debt|b / d / t|t अगाडिको b मौन।
In which word do we SAY the l?|-|milk / talk / half|milk मा l बोलिन्छ।
How do you spell /wɔːk/?|walk|walk / wok / wauk|l मौन छ।
Which letter is silent in “comb”?|comb|b / c / m|m पछिको b मौन।`,
      },
      {
        id: 'gh-h-t',
        t: 'Silent gh, h and t',
        np: 'मौन gh, h र t',
        intro: 'gh is silent before t. The h is silent in a few common words. The t is silent in -sten and -stle.',
        introNp: 't अगाडिको gh मौन। केही शब्दमा h मौन। -sten, -stle मा t मौन।',
        cards: `light|laɪt|Silent gh before t.|gh मौन
daughter|ˈdɔːtə|Silent gh.|gh मौन
hour|ˈaʊə|Silent h. It sounds the same as “our”.|h मौन; our जस्तै।
honest|ˈɒnɪst|Silent h, so we say “an honest man”.|h मौन, त्यसैले an honest।
listen|ˈlɪsən|Silent t.|t मौन
castle|ˈkɑːsəl|Silent t.|t मौन`,
        say: 'light; daughter; hour; honest; listen; castle',
        quiz: `Which letter is silent in “listen”?|listen|t / s / l|-sten मा t मौन।
Which one is right?|an hour|an hour / a hour / the hour an|h मौन, त्यसैले an।
Which letters are silent in “eight”?|eight|gh / ei / t|t अगाडि gh मौन।
In “laugh”, what sound does gh make?|laugh|/f/ / Nothing / /ɡ/|laugh मा gh = /f/।
Which word has a silent h?|-|honest / house / happy|honest /ˈɒnɪst/।`,
      },
    ]),
  },
  {
    n: 10,
    title: 'Beats and stress',
    np: 'ताल र बलियो भाग',
    about: 'One beat in every word is stronger. Get it right and people understand you at once.',
    lessons: ideaLessons(10, [
      {
        id: 'beats',
        t: 'Counting beats',
        np: 'ताल गन्ने',
        intro: 'Put your hand under your chin. Each time it moves, that is one beat.',
        introNp: 'हात चिउँडोमुनि राख्नुहोस्। जति पटक चल्छ, त्यति ताल।',
        cards: `school|skuːl|One beat. Do not add इ at the start.|एक ताल, अगाडि इ नथप्ने।
sister|ˈsɪstə|Two beats: SIS-ter.|दुई ताल
banana|bəˈnɑːnə|Three beats: ba-NA-na.|तीन ताल
vegetable|ˈvedʒtəbəl|It looks like four, but we say three: VEJ-ta-bl.|चार देखिन्छ, तीन बोलिन्छ।
chocolate|ˈtʃɒklət|We say two: CHOC-lat.|दुई मात्र बोलिन्छ।`,
        say: 'school; sister; banana; vegetable; chocolate',
        quiz: `How many beats are in “street”?|street|1 / 2 / 3|एउटा मात्र, अगाडि इ छैन।
How many beats are in “chocolate”?|chocolate|2 / 3 / 4|CHOC-lat।
How many beats are in “tomorrow”?|tomorrow|3 / 2 / 4|to-MO-rrow।
How many beats are in “played”?|played|1 / 2 / 3|-ed ले नयाँ ताल थपेन।
How many beats are in “wanted”?|wanted|2 / 1 / 3|t पछि -ed ले ताल थप्छ।`,
      },
      {
        id: 'strong-beat',
        t: 'Find the strong beat',
        np: 'बलियो भाग खोज्ने',
        intro: 'The strong beat is longer, louder and higher. Nepali gives every beat about the same weight; English does not.',
        introNp: 'बलियो भाग लामो, ठूलो र अग्लो स्वरको। नेपालीमा सबै ताल करिब बराबर, अंग्रेजीमा होइन।',
        cards: `SIS·ter=sister|ˈsɪstə|Most two-beat names of people and things are strong at the start.|नाममा प्रायः पहिलो बलियो।
ho·TEL=hotel|həʊˈtel|Some borrowed words are strong at the end.|केही शब्दमा अन्तिम बलियो।
ba·NA·na=banana|bəˈnɑːnə|Strong in the middle. The two outer a’s are weak.|बीच बलियो।
in·for·MA·tion=information|ˌɪnfəˈmeɪʃən|The beat before -tion is always strong.|-tion को अघिल्लो भाग बलियो।
PHO·to / pho·TO·gra·pher=photo. photographer.||The strong beat can move in a word family.|परिवारमा बलियो भाग सर्छ।`,
        say: 'sister; hotel; banana; information; photo, photographer',
        quiz: `Which is right?|hotel|ho-TEL / HO-tel / HO-TEL|दोस्रो भाग बलियो।
Which is right?|computer|com-PU-ter / COM-pu-ter / com-pu-TER|बीच बलियो।
Which is right?|education|e-du-CA-tion / E-du-ca-tion / e-DU-ca-tion|-tion अघिल्लो भाग बलियो।
Which is right?|doctor|DOC-tor / doc-TOR / DOC-TOR|पहिलो बलियो।
Which is right?|tomorrow|to-MO-rrow / TO-mo-rrow / to-mo-RROW|बीच बलियो।`,
      },
      {
        id: 'schwa',
        t: 'The weak beats use /ə/',
        np: 'कमजोर भागमा /ə/',
        intro: 'When a beat is weak, its vowel often turns into the tiny sound /ə/, whatever letter is written. It is the most common sound in English.',
        introNp: 'कमजोर भागको स्वर जुन अक्षर भए पनि प्रायः /ə/ हुन्छ। अंग्रेजीको सबैभन्दा धेरै आउने ध्वनि यही हो।',
        cards: `about|əˈbaʊt|a is weak: /ə/.|a कमजोर
teacher|ˈtiːtʃə|er is weak: /ə/. No r in British English.|er कमजोर, र नबोलिने।
doctor|ˈdɒktə|or is weak: /ə/.|or कमजोर
problem|ˈprɒbləm|e is weak: /ə/.|e कमजोर
famous|ˈfeɪməs|ous is weak: /əs/.|ous कमजोर`,
        say: 'about; teacher; doctor; problem; famous',
        quiz: `Where is the /ə/ in “sofa”?|sofa|At the end / At the start / There is none|/ˈsəʊfə/।
Where is the /ə/ in “ago”?|ago|At the start / At the end / There is none|/əˈɡəʊ/।
Can /ə/ be the strong beat?|-|No / Yes|/ə/ सधैँ कमजोर।
Which word ends in /ə/?|-|water / hotel / begin|/ˈwɔːtə/।
How many /ə/ sounds are in “banana”?|banana|2 / 3 / 1|पहिलो र अन्तिम।`,
      },
      {
        id: 'noun-verb',
        t: 'A REcord, to reCORD',
        np: 'नाम र क्रियामा फरक बल',
        intro: 'Some words are spelled the same but change meaning with the strong beat: first beat for the thing, second beat for the action.',
        introNp: 'हिज्जे एउटै, तर नाममा पहिलो भाग र क्रियामा दोस्रो भाग बलियो।',
        cards: `a PREsent=I bought a present.|ˈprezənt|The thing: a gift.|नाम: उपहार
to preSENT=I will present the plan.|prɪˈzent|The action: to show or give.|क्रिया: प्रस्तुत गर्नु
a REcord=It was a new record.|ˈrekɔːd|The thing.|नाम: कीर्तिमान, अभिलेख
to reCORD=Please record your voice.|rɪˈkɔːd|The action.|क्रिया: रेकर्ड गर्नु
an INcrease / to inCREASE=There was an increase. Prices will increase.||The same pattern again.|उही ढाँचा`,
        say: 'I bought a present; I will present the plan; It was a new record; Please record your voice',
        quiz: `“Please ___ your voice.” Which beat is strong?|Please record your voice.|re-CORD / RE-cord / RE-CORD|क्रिया: दोस्रो बलियो।
“She got a ___.” Which beat is strong?|She got a present.|PRE-sent / pre-SENT / PRE-SENT|नाम: पहिलो बलियो।
“Prices will ___.” Which beat is strong?|Prices will increase.|in-CREASE / IN-crease / IN-CREASE|क्रिया: दोस्रो बलियो।
In a noun like this, the strong beat is usually…|-|the first / the second / both|नाम = पहिलो।`,
      },
    ]),
  },
  {
    n: 11,
    title: 'Weak words and joining',
    np: 'कमजोर शब्द र जोडिने ध्वनि',
    about: 'Why English sounds so fast, and how to keep up.',
    lessons: ideaLessons(11, [
      {
        id: 'weak-words',
        t: 'Small words go weak',
        np: 'साना शब्द कमजोर',
        intro: 'Words like a, of, to, and, can and was are usually very quick. The strong words carry the meaning.',
        introNp: 'a, of, to, and, can, was प्रायः छिटो र कमजोर। अर्थ बलियो शब्दले दिन्छ।',
        cards: `a cup of tea|ə ˈkʌp əv ˈtiː|a and of are both weak.|a र of कमजोर
fish and chips|ˈfɪʃ ən ˈtʃɪps|and becomes /ən/.|and = /ən/
I can swim|aɪ kən ˈswɪm|can is /kən/. But can’t is strong: /kɑːnt/.|can कमजोर, can’t बलियो
I was at home|aɪ wəz ət ˈhəʊm|was is /wəz/ and at is /ət/.|was, at कमजोर
Yes, I can.|jes aɪ ˈkæn|At the end of a sentence it is strong again.|अन्त्यमा फेरि बलियो`,
        say: 'a cup of tea; fish and chips; I can swim; I was at home',
        quiz: `What did you hear?|I can swim.|I can swim. / I can’t swim. / I could swim.|can कमजोर: /kən/।
What did you hear?|I can’t swim.|I can’t swim. / I can swim. / I can’t swing.|can’t बलियो र लामो।
Which words are strong in “a cup of tea”?|a cup of tea|cup, tea / a, of / all of them|अर्थ दिने शब्द बलियो।
How is “and” usually said in “fish and chips”?|fish and chips|/ən/ / /ænd/ / /end/|छिटो: /ən/।
Where is “can” strong?|-|Yes, I can. / I can help. / Can you help?|वाक्यको अन्त्यमा बलियो।`,
      },
      {
        id: 'joining',
        t: 'Joining words together',
        np: 'शब्द जोडिने',
        intro: 'When a word ends in a consonant and the next one starts with a vowel, slide the consonant over. “Turn it off” becomes “tur-ni-toff”.',
        introNp: 'शब्द व्यञ्जनमा सकिएर अर्को स्वरबाट सुरु भए, व्यञ्जन अर्को शब्दमा सर्छ।',
        cards: `turn it off|ˌtɜːn ɪt ˈɒf|tur · ni · toff|टर्‌-नि-टफ
an apple|ən ˈæpəl|a · napple|अ-न्यापल
pick it up|ˌpɪk ɪt ˈʌp|pi · ki · tup|पि-कि-टप
go on|ˌɡəʊ ˈɒn|After a round vowel, a small /w/ slides in: go-w-on.|बीचमा सानो /w/
I am|ˌaɪ ˈæm|After /aɪ/ or /iː/, a small /j/ slides in: I-y-am.|बीचमा सानो /j/`,
        say: 'turn it off; an apple; pick it up; go on; I am',
        quiz: `“a-napple” is really…|an apple|an apple / a napple / and apple|n सरेको।
What did you hear?|Pick it up.|Pick it up. / Pick up. / Picked a cup.|pi-ki-tup।
Where can words join?|-|consonant + vowel / vowel + consonant only / never|व्यञ्जन + स्वर।
Which small sound joins “go on”?|go on|/w/ / /j/ / /r/|गोलो स्वरपछि /w/।
What did you hear?|Turn it off.|Turn it off. / Turn off. / Turned off.|tur-ni-toff।`,
      },
      {
        id: 'disappearing',
        t: 'Sounds that disappear',
        np: 'हराउने ध्वनि',
        intro: 'In fast speech /t/ and /d/ often disappear between two consonants. You do not have to do it, but you need to hear it.',
        introNp: 'छिटो बोल्दा दुई व्यञ्जनबीचको /t/, /d/ हराउँछ। बोल्नैपर्छ भन्ने छैन, तर सुनेर चिन्नुपर्छ।',
        cards: `next day|ˌneks ˈdeɪ|The t is gone.|t हरायो
last night|ˌlɑːs ˈnaɪt|The t is gone.|t हरायो
don’t know|ˌdəʊn ˈnəʊ|The t is gone.|t हरायो
sandwich|ˈsænwɪdʒ|Many people drop the d.|धेरैले d बोल्दैनन्
did you|ˈdɪdʒə|d + y can become /dʒ/.|d + y = /dʒ/`,
        say: 'next day; last night; I don’t know; did you see it?',
        quiz: `“neks day” is really…|next day|next day / necks day / nest day|t हराएको।
“didja see it?” is really…|did you see it?|Did you see it? / Did he see it? / Do you see it?|d + y = /dʒ/।
Which sounds often disappear?|-|/t/ and /d/ / /s/ and /z/ / /m/ and /n/|दुई व्यञ्जनबीच।
What did you hear?|last night|last night / lass night / late night|t हराएको।`,
      },
    ]),
  },
  {
    n: 12,
    title: 'Endings and voice tone',
    np: 'अन्त्य र स्वरको उतारचढाव',
    about: 'The last piece: clear endings, and a voice that goes up and down.',
    lessons: ideaLessons(12, [
      {
        id: 's-endings',
        t: 'Three ways to say -s',
        np: '-s का तीन ध्वनि',
        intro: 'After a sound with no buzz, say /s/. After a buzz, say /z/. After s, sh, ch or x sounds, add a beat: /ɪz/.',
        introNp: 'कम्पन नभएपछि /s/, कम्पन भएपछि /z/, s, sh, ch, x ध्वनिपछि नयाँ ताल /ɪz/।',
        cards: `cups|kʌps|/p/ has no buzz, so /s/.|/s/
books|bʊks|/k/ has no buzz, so /s/.|/s/
dogs|dɒɡz|/ɡ/ buzzes, so /z/.|/z/
cars|kɑːz|A vowel buzzes, so /z/.|/z/
buses|ˈbʌsɪz|After /s/, one more beat: /ɪz/.|/ɪz/, एक ताल थपिन्छ
watches|ˈwɒtʃɪz|After /tʃ/, one more beat: /ɪz/.|/ɪz/`,
        say: 'cups; dogs; buses; She likes cats and dogs',
        quiz: `How does “dogs” end?|dogs|/z/ / /s/ / /ɪz/|/ɡ/ मा कम्पन।
How does “cats” end?|cats|/s/ / /z/ / /ɪz/|/t/ मा कम्पन छैन।
How does “boxes” end?|boxes|/ɪz/ / /s/ / /z/|x पछि नयाँ ताल।
How many beats are in “watches”?|watches|2 / 1 / 3|/ɪz/ ले ताल थप्छ।
How does “plays” end?|plays|/z/ / /s/ / /ɪz/|स्वरपछि /z/।`,
      },
      {
        id: 'ed-endings',
        t: 'Three ways to say -ed',
        np: '-ed का तीन ध्वनि',
        intro: 'After no buzz, say /t/. After a buzz, say /d/. Only after t or d do we add a beat: /ɪd/.',
        introNp: 'कम्पन नभएपछि /t/, कम्पन भएपछि /d/। t वा d पछि मात्र नयाँ ताल /ɪd/।',
        cards: `walked|wɔːkt|One beat. Not “walk-ed”.|एक ताल, वक्-एड होइन
washed|wɒʃt|One beat: /t/.|/t/
played|pleɪd|One beat: /d/.|/d/
lived|lɪvd|One beat: /d/.|/d/
wanted|ˈwɒntɪd|After t, two beats: /ɪd/.|t पछि दुई ताल
needed|ˈniːdɪd|After d, two beats: /ɪd/.|d पछि दुई ताल`,
        say: 'walked; played; wanted; I walked home and cooked dinner',
        quiz: `How does “walked” end?|walked|/t/ / /d/ / /ɪd/|/k/ मा कम्पन छैन।
How does “played” end?|played|/d/ / /t/ / /ɪd/|स्वरपछि /d/।
How does “wanted” end?|wanted|/ɪd/ / /t/ / /d/|t पछि /ɪd/।
How many beats are in “stopped”?|stopped|1 / 2 / 3|/stɒpt/ एक ताल।
How does “decided” end?|decided|/ɪd/ / /d/ / /t/|d पछि /ɪd/।`,
      },
      {
        id: 'up-down',
        t: 'Voice up, voice down',
        np: 'स्वर माथि, स्वर तल',
        intro: 'The voice goes down at the end of a statement and a wh- question. It goes up at the end of a yes/no question.',
        introNp: 'सामान्य वाक्य र wh- प्रश्नको अन्त्यमा स्वर तल। yes/no प्रश्नमा माथि।',
        cards: `I live in Pokhara. ↘=I live in Pokhara.||A statement: down.|सामान्य वाक्य: तल
Where do you live? ↘=Where do you live?||A wh- question: down.|wh- प्रश्न: तल
Do you like tea? ↗=Do you like tea?||A yes/no question: up.|yes/no प्रश्न: माथि
Tea ↗, coffee ↗ or milk? ↘=Tea, coffee or milk?||A list: up, up, then down.|सूची: माथि, माथि, तल
Really? ↗=Really?||Surprise: up.|अचम्म: माथि`,
        say: 'I live in Pokhara; Do you like tea?; Where do you live?; Tea, coffee or milk?',
        quiz: `“Are you ready?” Where does the voice go?|Are you ready?|Up / Down / It stays flat|yes/no प्रश्न: माथि।
“What’s your name?” Where does the voice go?|What’s your name?|Down / Up / It stays flat|wh- प्रश्न: तल।
“I’m from Nepal.” Where does the voice go?|I’m from Nepal.|Down / Up / It stays flat|सामान्य वाक्य: तल।
In a list, the last thing goes…|-|down / up / flat|सूची सकियो भन्ने संकेत।`,
      },
      {
        id: 'strong-word',
        t: 'The strong word changes the meaning',
        np: 'बलियो शब्दले अर्थ बदल्छ',
        intro: 'Every sentence has one strongest word, usually the new information. Move it and the meaning changes.',
        introNp: 'हरेक वाक्यमा एउटा सबैभन्दा बलियो शब्द हुन्छ, प्रायः नयाँ जानकारी। त्यो सर्दा अर्थ बदलिन्छ।',
        cards: `I want TEA.=I want tea.||The usual way: tea is the new information.|सामान्य: चिया नयाँ जानकारी
I want TEA, not COFFEE.=I want tea, not coffee.||Correcting: two strong words.|सच्याउँदा दुई बलियो शब्द
SHE wants tea.=She wants tea.||She does, not me.|म होइन, उनी
She wants HOT tea.=She wants hot tea.||Hot, not cold.|चिसो होइन, तातो`,
        say: 'I want tea, not coffee; She wants hot tea; My name is Maya, not Mina',
        quiz: `“I said TUESday.” What does it mean?|-|Not another day / Someone else said it / I said it before|बलियो शब्द: दिन।
“She wants HOT tea.” What does it mean?|-|Not cold tea / Not coffee / Not me|बलियो शब्द: hot।
“MAYA called.” What does it mean?|-|Maya, not someone else / Maya didn’t write / Maya called today|बलियो शब्द: व्यक्ति।
Which word is usually strongest?|-|The new information / The first word / The smallest word|नयाँ जानकारी।`,
      },
    ]),
  },
];

export const PHONETICS_LESSONS: PhoneticsLesson[] = PHONETICS_UNITS.flatMap((u) => u.lessons);

export const lessonForSound = (symbol: string) =>
  PHONETICS_LESSONS.find((l) => l.kind === 'sound' && l.sounds.includes(symbol));

if (import.meta.env?.DEV) {
  const taught = PHONETICS_LESSONS.flatMap((l) => (l.kind === 'sound' ? l.sounds : []));
  const missing = SOUNDS.filter((s) => !taught.includes(s.symbol));
  if (missing.length || taught.length !== SOUNDS.length) {
    console.warn('Phonetics: every sound should be taught exactly once', missing.map((s) => s.symbol));
  }
}
