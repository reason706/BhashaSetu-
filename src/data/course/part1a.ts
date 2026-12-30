import type { LessonSeed } from './build';

// Part 1 (Pre-A1): First sounds, first words. Lessons 1-8.
export const PART_1A: LessonSeed[] = [
  {
    n: 1, id: 'hello', t: 'Hello!', np: 'नमस्ते!', can: 'greet someone, say your name and read your first six words.', unit: 1,
    snd: 's t p æ', read: 'at|æ t;sat|s æ t;pat|p æ t;tap|t æ p;taps|t æ p s;pats|p æ t s',
    w: `hello|həˈləʊ|greeting|नमस्ते|Hello, I’m Maya.|नमस्ते, म माया हुँ।
goodbye|ˌɡʊdˈbaɪ|greeting|बिदा, फेरि भेटौँला|Goodbye, Ram.|बिदा, राम।
I|aɪ|pronoun|म|I’m Maya.|म माया हुँ।
name|neɪm|noun|नाम|My name is Ram.|मेरो नाम राम हो।
nice|naɪs|adjective|राम्रो, रमाइलो|Nice to meet you.|तपाईंलाई भेटेर खुसी लाग्यो।
meet|miːt|verb|भेट्नु|Nice to meet you too.|मलाई पनि भेटेर खुसी लाग्यो।
sat|sæt|verb|बस्यो (बितेको कुरा)|The cat sat.|बिरालो बस्यो।
tap|tæp|noun|धारा|The tap is on.|धारा खुला छ।`,
    p: ['Written is not spoken', 'अक्षर a को ध्वनि cat मा एउटा र cake मा अर्को हुन्छ। त्यसैले हरेक ध्वनिको आफ्नै चिन्ह हुन्छ, जस्तै /æ/।', `sat|sæt|स्याट (छोटो)|सट
pat|pæt|प्ह्याट: सुरुमा हावाको फुस्स|पट
tap|tæp|ट्याप: जिब्रो दाँतको पछाडि|तप
hel·LO|həˈləʊ|ह-लो: दोस्रो भाग बलियो|HEllo भनेर पहिलो भाग थिच्नु`],
    s: ['Join sound by sound', 'ध्वनि जोडेर पढ्ने', '/s/ + /æ/ + /t/ = sat', 'हरेक अक्षरको ध्वनि भन्नुहोस्, अनि छिटो जोड्नुहोस्।', `s + a + t|sat|set|sta
p + a + t|pat|pet|apt
t + a + p|tap|tep|pta
a + t|at|ta|et`],
    g: ['I’m Maya', 'म … हुँ', 'नेपालीमा "हुँ" अन्त्यमा आउँछ: म माया हुँ। अंग्रेजीमा "am" बीचमा आउँछ: I am Maya।', 'I am becomes I’m when we speak; am sits in the middle, not at the end; Names start with a capital letter'],
    cmp: ['I:S=म ~ am:V=हुँ ~ Maya:O=माया || म माया हुँ।', 'I:S=म ~ am:V=हुँ ~ Ram:O=राम || म राम हुँ।'],
    q: `I ___ Maya.|म माया हुँ।|am / is / are|"I" सँग सधैँ "am" आउँछ।
Which one is right?|म राम हुँ।|I am Ram. / I Ram am. / Am I Ram.|अंग्रेजीमा am नामभन्दा अगाडि आउँछ।
Nice to ___ you.|तपाईंलाई भेटेर खुसी लाग्यो।|meet / name / am|"meet" भनेको भेट्नु हो।`,
    d: ['Meeting for the first time', 'पहिलो भेट', 'In front of a school'],
    lines: `Maya: Hello. = नमस्ते।
Ram: Hello. I’m Ram. = नमस्ते। म राम हुँ।
Maya: I’m Maya. Nice to meet you. = म माया हुँ। भेटेर खुसी लाग्यो।
Ram: Nice to meet you too. = मलाई पनि भेटेर खुसी लाग्यो।
Maya: Goodbye, Ram. = बिदा, राम।
Ram: Goodbye. = बिदा।`,
    dq: `Who does Maya meet?|मायाले कसलाई भेटिन्?|Ram / A teacher / Her brother
What does Ram say first?|रामले सबैभन्दा पहिले के भन्छन्?|Hello. / Goodbye. / Nice.`,
    rw: ['Hello. I’m Maya. Nice to meet you.', 'Write two sentences: say hello and say your name.', 'Hello. I’m Sita.'],
  },
  {
    n: 2, id: 'whats-your-name', t: 'What’s your name?', np: 'तपाईंको नाम के हो?', can: 'ask someone’s name and say the letters A to M.', unit: 1,
    snd: 'ɪ n m', read: 'in|ɪ n;it|ɪ t;sit|s ɪ t;pin|p ɪ n;tin|t ɪ n;man|m æ n;map|m æ p;nap|n æ p;pan|p æ n;ant|æ n t',
    w: `w(h)at|wɒt|question word|के|What’s your name?|तपाईंको नाम के हो?
your|jɔː|word before a noun|तपाईंको|Your name is nice.|तपाईंको नाम राम्रो छ।
my|maɪ|word before a noun|मेरो|My name is Maya.|मेरो नाम माया हो।
and|ænd|joining word|र, अनि|I’m Maya. And you?|म माया हुँ। अनि तपाईं?
letter|ˈletə|noun|अक्षर|M is a letter.|M एउटा अक्षर हो।
man|mæn|noun|मानिस, पुरुष|The man is Ram.|त्यो मानिस राम हो।
map|mæp|noun|नक्सा|The map is in the bag.|नक्सा झोलामा छ।
sit|sɪt|verb|बस्नु|Sit here, please.|कृपया यहाँ बस्नुहोस्।`,
    p: ['A name and a sound', 'अक्षरको नाम र ध्वनि फरक हुन्छ। M को नाम "एम" हो, तर ध्वनि /m/ मात्र हो। हिज्जे भन्दा नाम, पढ्दा ध्वनि प्रयोग गर्नुहोस्।', `sit|sɪt|सिट: धेरै छोटो|सीट (seat)
pin|pɪn|पिन: छोटो|पीन
man|mæn|म्यान: मुख खोलेर|मेन (men)
map|mæp|म्याप: ओठ बन्द गरेर टुङ्ग्याउने|मेप`],
    s: ['Short i in the middle', 'बीचमा छोटो i', 's + i + t = sit', 'i ले छोटो इ को ध्वनि दिन्छ। लामो ई होइन।', `s + i + t|sit|seet|set
p + i + n|pin|peen|pen
m + a + p|map|mep|mip
m + a + n|man|men|min`],
    g: ['My name is…', 'मेरो नाम … हो', 'आफ्नो लागि "my", अरूको लागि "your"। "is" नामको पछाडि आउँछ, वाक्यको अन्त्यमा होइन।', 'my is for me, your is for you; What’s is short for What is; is comes before the name'],
    cmp: ['My name:S=मेरो नाम ~ is:V=हो ~ Maya:O=माया || मेरो नाम माया हो।', 'What:O=के ~ is:V=हो ~ your name:S=तपाईंको नाम || तपाईंको नाम के हो?'],
    q: `My name ___ Ram.|मेरो नाम राम हो।|is / am / are|"My name" एउटा कुरा हो, त्यसैले "is"।
What’s ___ name?|तपाईंको नाम के हो?|your / you / I|नामको अगाडि "your" चाहिन्छ, "you" होइन।
I’m Maya. ___ you?|म माया हुँ। अनि तपाईं?|And / Is / My|"And you?" भनेर उही प्रश्न फर्काइन्छ।`,
    d: ['Two new students', 'दुई नयाँ विद्यार्थी', 'The first day in class'],
    lines: `Maya: Hello. What’s your name? = नमस्ते। तपाईंको नाम के हो?
Sam: My name is Sam. And you? = मेरो नाम साम हो। अनि तपाईं?
Maya: I’m Maya. = म माया हुँ।
Sam: Nice to meet you, Maya. = भेटेर खुसी लाग्यो, माया।
Maya: Nice to meet you too. Sit here, please. = मलाई पनि। कृपया यहाँ बस्नुहोस्।
Sam: Thank you. = धन्यवाद।`,
    dq: `What is the man’s name?|केटाको नाम के हो?|Sam / Ram / Maya
What does Maya ask Sam to do?|मायाले सामलाई के गर्न भन्छिन्?|Sit / Read / Go`,
    rw: ['My name is Sam. I’m a student. What’s your name?', 'Answer Sam in two short sentences.', 'My name is Gita. Nice to meet you, Sam.'],
  },
  {
    n: 3, id: 'how-do-you-spell-it', t: 'How do you spell it?', np: 'यसको हिज्जे के हो?', can: 'spell your name aloud and write a name that you hear.', unit: 1,
    snd: 'k ɡ ɒ', read: 'cat|k æ t;cap|k æ p;gap|ɡ æ p;pig|p ɪ ɡ;top|t ɒ p;pot|p ɒ t;got|ɡ ɒ t;kit|k ɪ t;skin|s k ɪ n;sick|s ɪ k;sock|s ɒ k;stop|s t ɒ p',
    w: `how|haʊ|question word|कसरी|How do you spell it?|यसको हिज्जे के हो?
spell|spel|verb|हिज्जे भन्नु|Can you spell your name?|तपाईं आफ्नो नामको हिज्जे भन्न सक्नुहुन्छ?
that|ðæt|word for something far|त्यो|How do you spell that?|त्यसको हिज्जे के हो?
repeat|rɪˈpiːt|verb|दोहोर्‍याउनु|Can you repeat that, please?|कृपया त्यो फेरि भन्नुहुन्छ?
please|pliːz|polite word|कृपया|Spell it, please.|कृपया हिज्जे भन्नुहोस्।
cat|kæt|noun|बिरालो|The cat is on the mat.|बिरालो गुन्द्रीमा छ।
sock|sɒk|noun|मोजा|This is my sock.|यो मेरो मोजा हो।
stop|stɒp|verb|रोकिनु|Stop, please.|कृपया रोकिनुहोस्।`,
    p: ['Buzz or no buzz?', 'घाँटीमा हात राख्नुहोस्। /ɡ/ भन्दा घाँटी थर्किन्छ, /k/ भन्दा थर्किँदैन। अंग्रेजीका आठ जोडी ध्वनि यति मात्र फरक छन्।', `cap|kæp|ख जस्तो हावासहित क्याप|गाप
gap|ɡæp|ग्याप: घाँटी थर्किन्छ|क्याप
got|ɡɒt|गट: ओठ अलि गोलो|गोट
stop|stɒp|स्टप: अगाडि इ नभन्ने|इस्टप`],
    s: ['c, k or ck?', 'c, k कि ck?', 'c before a, o · k before e, i · ck after a short vowel', 'तीनैको ध्वनि /k/ हो। छोटो स्वरपछि अन्त्यमा ck लेखिन्छ।', `/k/ before a|cat|kat|ckat
/k/ before i|kit|cit|ckit
/k/ at the end|sock|soc|sok
/k/ at the end|sick|sik|sic`],
    g: ['The question word comes first', 'प्रश्न शब्द सुरुमा', 'नेपालीमा "के" बीचमा आउँछ, अंग्रेजीमा What र How सधैँ सुरुमा आउँछन्।', 'What and How start the question; Then comes is or do; Add please to be polite'],
    cmp: ['What:O=के ~ is:V=हो ~ that:S=त्यो || त्यो के हो?', 'How:M=कसरी ~ do:C=हिज्जे ~ you:S=तपाईं ~ spell it:V=भन्नुहुन्छ || तपाईं यसको हिज्जे कसरी भन्नुहुन्छ?'],
    q: `___ do you spell it?|यसको हिज्जे के हो?|How / Is / Name|तरिका सोध्दा "How" प्रयोग हुन्छ।
Which question is right?|तपाईंको नाम के हो?|What is your name? / Your name is what? / Is what your name?|प्रश्न शब्द सुरुमा आउँछ।
Can you repeat that, ___?|कृपया फेरि भन्नुहुन्छ?|please / hello / what|"please" ले अनुरोध नम्र बनाउँछ।`,
    d: ['At the front desk', 'रिसेप्सनमा', 'A hotel front desk'],
    lines: `Clerk: Hello. What’s your name, please? = नमस्ते। तपाईंको नाम के हो?
Maya: Maya Rai. = माया राई।
Clerk: How do you spell that? = त्यसको हिज्जे के हो?
Maya: M, A, Y, A. R, A, I. = एम, ए, वाई, ए। आर, ए, आई।
Clerk: Can you repeat that, please? = कृपया फेरि भन्नुहुन्छ?
Maya: M, A, Y, A. R, A, I. = एम, ए, वाई, ए। आर, ए, आई।
Clerk: Thank you, Maya. = धन्यवाद, माया।`,
    dq: `How do you spell the family name?|थरको हिज्जे के हो?|R, A, I / R, I, A / R, A, Y
What does the clerk ask Maya to do?|क्लर्कले मायालाई के गर्न भन्छन्?|Repeat it / Stop / Sit`,
    rw: ['Name: Maya Rai. Can you spell it? M, A, Y, A. R, A, I.', 'Write your full name in capital letters, then in normal letters.', 'SITA THAPA. Sita Thapa.'],
  },
  {
    n: 4, id: 'my-number', t: 'My number', np: 'मेरो नम्बर', can: 'count to ten and give your phone number.', unit: 5,
    snd: 'd e b', read: 'ten|t e n;bed|b e d;bad|b æ d;dog|d ɒ ɡ;desk|d e s k;big|b ɪ ɡ;bag|b æ ɡ;pen|p e n;men|m e n;neck|n e k;egg|e ɡ;kid|k ɪ d;and|æ n d;best|b e s t',
    w: `number|ˈnʌmbə|noun|नम्बर, सङ्ख्या|My number is five five two.|मेरो नम्बर पाँच पाँच दुई हो।
one|wʌn|number|एक|One pen, please.|एउटा कलम दिनुहोस्।
t(w)o|tuː|number|दुई|I have two bags.|मसँग दुईवटा झोला छन्।
three|θriː|number|तीन|Three men sat.|तीन जना मानिस बसे।
four|fɔː|number|चार|Four eggs, please.|चारवटा अण्डा दिनुहोस्।
ei(gh)t|eɪt|number|आठ|It’s number eight.|यो आठ नम्बर हो।
ten|ten|number|दस|I have ten pens.|मसँग दसवटा कलम छन्।
bag|bæɡ|noun|झोला|The bag is big.|झोला ठूलो छ।`,
    p: ['The tongue sits between त and ट', '/t/ र /d/ मा जिब्रोले माथिल्लो दाँतको पछाडिको उठेको भाग छुन्छ। दाँत छुँदैन (त, द) र पछाडि मोडिँदैन (ट, ड)।', `ten|ten|टेन: जिब्रो नमोडी|तेन
desk|desk|डेस्क|देस्क
bed|bed|बेड: छोटो|बेट
NUM·ber|ˈnʌmbə|नम्-ब: अन्त्यमा र नभन्ने|नम्बर्र`],
    s: ['Short e in the middle', 'बीचमा छोटो e', 'b + e + d = bed', 'e ले छोटो ए को ध्वनि दिन्छ। egg मा अन्त्यमा दुईवटा g लेखिन्छ।', `t + e + n|ten|tan|tin
b + e + d|bed|bad|bid
d + e + s + k|desk|desc|disk
e + /ɡ/|egg|eg|agg`],
    g: ['My number is…', 'मेरो नम्बर … हो', 'एउटा कुरापछि "is" आउँछ। फोन नम्बर एक-एक अङ्क गरेर भनिन्छ।', 'One thing takes is; Say a phone number one digit at a time; 0 is “oh” or “zero”'],
    cmp: ['My number:S=मेरो नम्बर ~ is:V=हो ~ ten:O=दस || मेरो नम्बर दस हो।', 'The bag:S=झोला ~ is:V=छ ~ big:O=ठूलो || झोला ठूलो छ।'],
    q: `My number ___ six two four.|मेरो नम्बर छ दुई चार हो।|is / am / are|"My number" एउटै कुरा हो: is।
Seven, eight, nine, ___.|सात, आठ, नौ, …|ten / two / one|नौपछि दस।
___ your number?|तपाईंको नम्बर के हो?|What’s / How’s / My|नम्बर सोध्दा "What’s"।`,
    d: ['Can I have your number?', 'तपाईंको नम्बर पाउन सक्छु?', 'After class'],
    lines: `Sam: What’s your number, Maya? = तिम्रो नम्बर के हो, माया?
Maya: It’s two four one, eight five nine. = दुई चार एक, आठ पाँच नौ।
Sam: Two four one, eight five five? = दुई चार एक, आठ पाँच पाँच?
Maya: No. Eight five nine. = होइन। आठ पाँच नौ।
Sam: Eight five nine. Thank you. = आठ पाँच नौ। धन्यवाद।
Maya: And your number? = अनि तिम्रो नम्बर?`,
    dq: `What are the last three numbers?|अन्तिम तीन अङ्क के हुन्?|8 5 9 / 8 5 5 / 2 4 1
Is Sam right the first time?|साम पहिलो पटक सही हुन्?|No / Yes / He does not ask`,
    rw: ['Maya Rai. Phone: 241 859. Room: 10.', 'Write your name, a phone number in digits, and one number in letters.', 'Ram Thapa. Phone: 552 340. My number is ten.'],
  },
  {
    n: 5, id: 'whats-this', t: 'What’s this?', np: 'यो के हो?', can: 'name the things around you.', unit: 2,
    snd: 'h l ʌ', read: 'cup|k ʌ p;bus|b ʌ s;sun|s ʌ n;hot|h ɒ t;hat|h æ t;hand|h æ n d;leg|l e ɡ;lamp|l æ m p;milk|m ɪ l k;help|h e l p;bell|b e l;hill|h ɪ l;plan|p l æ n',
    w: `this|ðɪs|word for something near|यो|What’s this?|यो के हो?
cup|kʌp|noun|कप|It’s my cup.|यो मेरो कप हो।
phone|fəʊn|noun|फोन|This is my phone.|यो मेरो फोन हो।
lamp|læmp|noun|बत्ती|The lamp is on the desk.|बत्ती टेबलमा छ।
milk|mɪlk|noun|दूध|The milk is hot.|दूध तातो छ।
hand|hænd|noun|हात|My hand is big.|मेरो हात ठूलो छ।
bus|bʌs|noun|बस|It’s a big bus.|यो ठूलो बस हो।
help|help|verb|मद्दत गर्नु|Can you help me?|मलाई मद्दत गर्न सक्नुहुन्छ?`,
    p: ['Consonants in a row', 'stop लाई /stɒp/ भन्नुहोस्, "इस्टप" होइन। व्यञ्जनको अगाडि वा बीचमा थप इ नराख्नुहोस्।', `cup|kʌp|कप: छोटो अ|काप
lamp|læmp|ल्याम्प: m र p सँगै|ल्यामप
milk|mɪlk|मिल्क: बीचमा अ छैन|मिलक
hand|hænd|ह्यान्ड: अन्त्यको d पनि सुनिन्छ|ह्यान`],
    s: ['Double l at the end', 'अन्त्यमा ll', 'short vowel + ll: bell, hill', 'छोटो स्वरपछि अन्त्यको /l/ प्रायः ll लेखिन्छ।', `/bel/|bell|bel|ball
/hɪl/|hill|hil|heel
/kʌp/|cup|cap|kup
/mɪlk/|milk|milc|melk`],
    g: ['It’s a cup', 'यो एउटा कप हो', 'एउटा गन्न मिल्ने चीजको अगाडि "a" चाहिन्छ। नेपालीमा "एउटा" नभने पनि हुन्छ, अंग्रेजीमा a छुटाउन मिल्दैन।', 'One thing needs a: a cup, a bag; With my or your, there is no a; It’s is short for It is'],
    cmp: ['This:S=यो ~ is:V=हो ~ a cup:O=कप || यो कप हो।', 'Is:V=हो ~ this:S=यो ~ your bag:O=तपाईंको झोला || यो तपाईंको झोला हो?'],
    q: `It’s ___ cup.|यो एउटा कप हो।|a / an / am|एउटा चीजको अगाडि "a"।
This is ___ phone.|यो मेरो फोन हो।|my / a my / I|my भए a चाहिँदैन।
___ this your bag?|यो तपाईंको झोला हो?|Is / Am / What|प्रश्नमा "Is" अगाडि आउँछ।`,
    d: ['Whose bag is this?', 'यो कसको झोला हो?', 'In a classroom'],
    lines: `Sam: What’s this? = यो के हो?
Maya: It’s a bag. = यो झोला हो।
Sam: Is this your bag? = यो तिम्रो झोला हो?
Maya: No. My bag is big. = होइन। मेरो झोला ठूलो छ।
Sam: Is this your cup? = यो तिम्रो कप हो?
Maya: Yes, it’s my cup. Thank you. = हो, यो मेरो कप हो। धन्यवाद।`,
    dq: `Which thing is Maya’s?|मायाको कुन चीज हो?|The cup / The bag / The lamp
How is Maya’s bag?|मायाको झोला कस्तो छ?|Big / Hot / Small`,
    rw: ['This is my desk. It’s a big desk. This is my lamp, and this is my cup.', 'Write three things on your table. Start with “This is…”.', 'This is my phone. This is a pen. This is my cup.'],
  },
  {
    n: 6, id: 'this-is-my-sister', t: 'This is my sister', np: 'यिनी मेरी बहिनी हुन्', can: 'introduce a person and hear the strong beat in a word.', unit: 10,
    snd: 'r iː ə', read: 'red|r e d;run|r ʌ n;tree|t r iː;green|ɡ r iː n;see|s iː;sleep|s l iː p;tea|t iː;eat|iː t;read|r iː d;sister|s ɪ s t ə;dinner|d ɪ n ə;letter|l e t ə;happy|h æ p i',
    w: `sister|ˈsɪstə|noun|दिदी, बहिनी|This is my sister.|यिनी मेरी बहिनी हुन्।
brother|ˈbrʌðə|noun|दाजु, भाइ|He’s my brother.|उनी मेरा दाजु हुन्।
mother|ˈmʌðə|noun|आमा|This is my mother.|यहाँ मेरी आमा हुनुहुन्छ।
(w)ho|huː|question word|को|Who’s this?|यो को हो?
he|hiː|pronoun|उनी, ऊ (पुरुष)|He’s Ram.|उनी राम हुन्।
she|ʃiː|pronoun|उनी (महिला)|She’s my mother.|उहाँ मेरी आमा हो।
happy|ˈhæpi|adjective|खुसी|My sister is happy.|मेरी बहिनी खुसी छिन्।
eat|iːt|verb|खानु|We eat dinner at six.|हामी छ बजे खाना खान्छौँ।`,
    p: ['Strong beat, weak beat', 'अंग्रेजी शब्दमा एउटा भाग लामो, ठूलो र उच्च हुन्छ: SISter। अर्को भाग सानो भएर कमजोर स्वर /ə/ बन्छ। नेपालीमा सबै भाग बराबर हुन्छन्, अंग्रेजीमा हुँदैनन्।', `SIS·ter|ˈsɪstə|सिस्-ट: पहिलो बलियो|सिस्टर्र (दुवै बराबर)
MO·ther|ˈmʌðə|मद्-अ: th मा हावा नरोक्ने|मदर
HAP·py|ˈhæpi|ह्याप्-इ: अन्त्य छोटो|ह्याप्पी
tree|triː|ट्री: लामो ई|टिरी`],
    s: ['ee and ea say /iː/', 'ee र ea को ध्वनि लामो ई', 'tree, green · tea, eat', 'लामो ई प्रायः ee वा ea ले लेखिन्छ।', `/triː/|tree|tre|trea
/iːt/|eat|eet|it
/ɡriːn/|green|grean|gren
/ˈsɪstə/|sister|sista|sistar`],
    g: ['He’s and She’s', 'He र She', 'पुरुषलाई "he", महिलालाई "she"। नेपालीमा "उनी" एउटै हुन्छ, त्यसैले यहाँ ध्यान दिनुहोस्।', 'he for a man or boy; she for a woman or girl; He’s = He is, She’s = She is'],
    cmp: ['She:S=उनी ~ is:V=हुन् ~ my sister:O=मेरी बहिनी || उनी मेरी बहिनी हुन्।', 'He:S=उनी ~ is:V=हुन् ~ my brother:O=मेरा दाजु || उनी मेरा दाजु हुन्।'],
    q: `This is my mother. ___ is happy.|यहाँ मेरी आमा हुनुहुन्छ। उहाँ खुसी हुनुहुन्छ।|She / He / It|आमा महिला हो: She।
This is Ram. ___ my brother.|यो राम हो। उनी मेरा भाइ हुन्।|He’s / She’s / I’m|राम पुरुष हो: He’s।
___ this? It’s my sister.|यो को हो? मेरी बहिनी हो।|Who’s / What’s / How’s|मानिस सोध्दा "Who"।`,
    d: ['This is my family', 'यो मेरो परिवार हो', 'Maya shows Sam a photo'],
    lines: `Sam: Who’s this? = यो को हो?
Maya: This is my sister. = यिनी मेरी बहिनी हुन्।
Sam: And who’s he? = अनि उनी को हुन्?
Maya: He’s my brother, Bikash. = उनी मेरा भाइ, विकास हुन्।
Sam: Is this your mother? = यहाँ तिम्री आमा हो?
Maya: Yes, she is. She’s happy. = हो। उहाँ खुसी हुनुहुन्छ।`,
    dq: `Who is Bikash?|विकास को हुन्?|Maya’s brother / Sam’s brother / Maya’s teacher
Who is happy?|को खुसी हुनुहुन्छ?|Her mother / Sam / Bikash`,
    rw: ['This is my sister. She’s Gita. This is my brother. He’s Hari.', 'Introduce two people in your family. Use he and she.', 'This is my mother. She’s Rita. This is my brother. He’s Anil.'],
  },
  {
    n: 7, id: 'shes-a-doctor', t: 'She’s a doctor', np: 'उहाँ डाक्टर हुनुहुन्छ', can: 'say what someone’s job is and ask about it.', unit: 3,
    snd: 'ɑː ʊ uː', read: 'car|k ɑː;park|p ɑː k;arm|ɑː m;hard|h ɑː d;star|s t ɑː;book|b ʊ k;look|l ʊ k;good|ɡ ʊ d;cook|k ʊ k;put|p ʊ t;moon|m uː n;soon|s uː n;room|r uː m;blue|b l uː;doctor|d ɒ k t ə',
    w: `doctor|ˈdɒktə|noun|डाक्टर|She’s a doctor.|उहाँ डाक्टर हुनुहुन्छ।
student|ˈstjuːdənt|noun|विद्यार्थी|I’m a student.|म विद्यार्थी हुँ।
nurse|nɜːs|noun|नर्स|My sister is a nurse.|मेरी दिदी नर्स हुनुहुन्छ।
driver|ˈdraɪvə|noun|चालक|He’s a bus driver.|उनी बस चालक हुन्।
cook|kʊk|noun, verb|भान्से; पकाउनु|He’s a good cook.|उनी राम्रा भान्से हुन्।
work|wɜːk|verb, noun|काम गर्नु; काम|I work in a hotel.|म होटलमा काम गर्छु।
good|ɡʊd|adjective|असल, राम्रो|That’s a good book.|त्यो राम्रो किताब हो।
car|kɑː|noun|गाडी|The car is blue.|गाडी नीलो छ।`,
    p: ['Short or long?', 'लम्बाइले अर्थ बदल्छ। /ɑː/ र /uː/ तानेर भन्नुहोस्, /ʌ/ र /ʊ/ छिटो छोड्नुहोस्। ब्रिटिश अंग्रेजीमा car को r बोलिँदैन।', `car|kɑː|खा (लामो आ), र छैन|कार्र
book|bʊk|बुक: छोटो|बूक
moon|muːn|मून: लामो|मुन
DOC·tor|ˈdɒktə|डक्-ट: पहिलो बलियो|डाक्टर्र`],
    s: ['oo has two sounds', 'oo का दुई ध्वनि', 'book, good /ʊ/ · moon, room /uː/', 'oo कहिले छोटो उ, कहिले लामो ऊ हुन्छ। शब्दसँगै याद गर्नुहोस्।', `/bʊk/|book|buk|bock
/muːn/|moon|mun|muun
/kɑː/|car|ca|kar
/ˈdɒktə/|doctor|docter|dokter`],
    g: ['A job needs “a”', 'पेसा अगाडि "a"', 'पेसा भन्दा "a" वा "an" चाहिन्छ: She’s a doctor। "She’s doctor" गलत हो।', 'She’s a nurse, not She’s nurse; Is she a doctor? Yes, she is; No, she isn’t'],
    cmp: ['She:S=उहाँ ~ is:V=हुनुहुन्छ ~ a doctor:O=डाक्टर || उहाँ डाक्टर हुनुहुन्छ।', 'I:S=म ~ am:V=हुँ ~ a student:O=विद्यार्थी || म विद्यार्थी हुँ।'],
    q: `She’s ___ nurse.|उनी नर्स हुन्।|a / an / is|पेसाको अगाडि "a"।
Is he a cook? Yes, he ___.|उनी भान्से हुन्? हो।|is / am / are|छोटो उत्तर: Yes, he is।
Which one is right?|म चालक हुँ।|I’m a driver. / I’m driver. / I a driver.|am र a दुवै चाहिन्छ।`,
    d: ['What do they do?', 'उनीहरू के काम गर्छन्?', 'Looking at a photo of friends'],
    lines: `Sam: Who’s this? = यो को हो?
Maya: This is Asha. She’s a doctor. = यिनी आशा हुन्। उनी डाक्टर हुन्।
Sam: And is he a doctor too? = अनि उनी पनि डाक्टर हुन्?
Maya: No, he isn’t. He’s a driver. = होइन। उनी चालक हुन्।
Sam: What do you do, Maya? = तिमी के काम गर्छौ, माया?
Maya: I’m a student. = म विद्यार्थी हुँ।`,
    dq: `What does Asha do?|आशा के काम गर्छिन्?|She’s a doctor / She’s a driver / She’s a student
Who is a student?|को विद्यार्थी हो?|Maya / Asha / The man`,
    rw: ['My brother is a cook. He’s a good cook. My sister is a nurse.', 'Write what three people do.', 'I’m a student. My father is a driver. My sister is a doctor.'],
  },
  {
    n: 8, id: 'what-time-is-it', t: 'What time is it?', np: 'कति बज्यो?', can: 'ask and tell the time, and keep /v/ away from /w/.', unit: 6,
    snd: 'v w eɪ', read: 'day|d eɪ;play|p l eɪ;rain|r eɪ n;train|t r eɪ n;wait|w eɪ t;make|m eɪ k;name|n eɪ m;late|l eɪ t;wake|w eɪ k;wet|w e t;went|w e n t;west|w e s t;we|w iː;seven|s e v ə n',
    w: `time|taɪm|noun|समय|What time is it?|कति बज्यो?
o’clock|əˈklɒk|adverb|बजे (पूरा घण्टा)|It’s seven o’clock.|सात बज्यो।
late|leɪt|adjective|ढिलो|I’m late.|मलाई ढिलो भयो।
wait|weɪt|verb|पर्खनु|Wait, please.|कृपया पर्खनुहोस्।
train|treɪn|noun|रेल|The train is late.|रेल ढिलो छ।
day|deɪ|noun|दिन|It’s a good day.|आज राम्रो दिन हो।
seven|ˈsevən|number|सात|It’s seven o’clock.|सात बज्यो।
we|wiː|pronoun|हामी|We wait here.|हामी यहाँ पर्खन्छौँ।`,
    p: ['The V and W clinic', '/v/ मा माथिल्लो दाँतले तल्लो ओठ छुन्छ। /w/ मा ओठ गोलो हुन्छ, दाँतले केही छुँदैन। नेपाली व ले दुवैको काम गर्छ, त्यसैले पहिले कान, अनि मुख तालिम दिनुहोस्।', `wait|weɪt|वेइट: ओठ गोलो|भेट
west|west|वेस्ट: ओठ गोलो|भेस्ट (vest)
SE·ven|ˈsevən|सेभ्-न: दाँत र ओठ|सेवेन
day|deɪ|डेइ: एकै सासमा|डे (सपाट)`],
    s: ['Magic e, ai and ay', 'जादुई e, ai र ay', 'mad → made · rain · day', 'अन्त्यको e बोलिँदैन तर अगाडिको a लाई /eɪ/ बनाउँछ। बीचमा ai, अन्त्यमा ay।', `/leɪt/|late|lat|layt
/reɪn/|rain|rayn|ran
/deɪ/|day|dai|dey
/meɪk/|make|mak|maik`],
    g: ['It’s six o’clock', 'छ बज्यो', 'समय भन्दा अंग्रेजीमा "It’s" चाहिन्छ। नेपालीमा कर्ता नचाहिए पनि अंग्रेजीमा खाली छोड्न मिल्दैन।', 'Use it for the time; o’clock only for a full hour; What time is it? is one fixed question'],
    cmp: ['It:S=अहिले ~ is:V=बज्यो ~ seven o’clock:O=सात || अहिले सात बज्यो।', 'I:S=मलाई ~ am:V=भयो ~ late:O=ढिलो || मलाई ढिलो भयो।'],
    q: `___ seven o’clock.|सात बज्यो।|It’s / He’s / I’m|समयका लागि "It’s"।
What ___ is it?|कति बज्यो?|time / day / late|समय सोध्दा "What time"।
Which one is right?|मलाई ढिलो भयो।|I’m late. / I late. / It’s I late.|"am" छुटाउन मिल्दैन।`,
    d: ['Am I late?', 'के मलाई ढिलो भयो?', 'At a train station'],
    lines: `Maya: What time is it? = कति बज्यो?
Sam: It’s seven o’clock. = सात बज्यो।
Maya: Am I late? = के मलाई ढिलो भयो?
Sam: No, the train is late. = होइन, रेल ढिलो छ।
Maya: OK. We wait here. = ठीक छ। हामी यहाँ पर्खौँ।
Sam: Look! The train! = हेर! रेल!`,
    dq: `What time is it?|कति बज्यो?|Seven o’clock / Six o’clock / Eleven o’clock
What is late?|के ढिलो छ?|The train / Maya / The bus`,
    rw: ['It’s eight o’clock. The train is late. We wait in the rain.', 'Write the time now and one more sentence about it.', 'It’s six o’clock. I’m late.'],
  },
];
