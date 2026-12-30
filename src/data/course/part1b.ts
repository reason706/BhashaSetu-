import type { LessonSeed } from './build';

// Part 1 (Pre-A1): First sounds, first words. Lessons 9-16.
export const PART_1B: LessonSeed[] = [
  {
    n: 9, id: 'good-morning', t: 'Good morning, good night', np: 'शुभ प्रभात, शुभ रात्रि', can: 'greet people through the day and say when something is.', unit: 6,
    snd: 'f aɪ ɔː', read: 'five|f aɪ v;time|t aɪ m;drive|d r aɪ v;wife|w aɪ f;life|l aɪ f;night|n aɪ t;light|l aɪ t;my|m aɪ;for|f ɔː;sport|s p ɔː t;door|d ɔː;fan|f æ n;leaf|l iː f;coffee|k ɒ f i',
    w: `morning|ˈmɔːnɪŋ|noun|बिहान|Good morning, Asha.|शुभ प्रभात, आशा।
afternoon|ˌɑːftəˈnuːn|noun|दिउँसो|Good afternoon.|शुभ दिउँसो।
ni(gh)t|naɪt|noun|रात|Good night, Mum.|शुभ रात्रि, आमा।
later|ˈleɪtə|adverb|पछि|See you later.|पछि भेटौँला।
Monday|ˈmʌndeɪ|noun|सोमबार|See you on Monday.|सोमबार भेटौँला।
five|faɪv|number|पाँच|The bus is at five.|बस पाँच बजे छ।
door|dɔː|noun|ढोका|Wait at the door.|ढोकामा पर्खनुहोस्।
coffee|ˈkɒfi|noun|कफी|Coffee is at four.|कफी चार बजे छ।`,
    p: ['/f/ is not फ', 'फ मा दुवै ओठ बन्द हुन्छ। /f/ मा माथिल्लो दाँतले तल्लो ओठ छुन्छ र हावा बगिरहन्छ।', `five|faɪv|फाइभ: दुवै छेउ दाँत र ओठ|फाइब
COF·fee|ˈkɒfi|कफ्-इ: हावा नरोक्ने|कप्फी
door|dɔː|डो (लामो), र छैन|डोर्र
MOR·ning|ˈmɔːnɪŋ|मो-निङ|मर्निङ्ग (कडा ग)`],
    s: ['Long i: i_e, igh, y', 'लामो i का तीन हिज्जे', 'five · night · my', 'आइ को ध्वनि i_e, igh वा अन्त्यको y ले लेखिन्छ। night मा gh बोलिँदैन।', `/naɪt/|night|nite|nihgt
/faɪv/|five|fiv|fyve
/maɪ/|my|mi|migh
/laɪt/|light|lite|ligth`],
    g: ['at five', 'पाँच बजे', 'घडीको समयअघि "at" आउँछ। नेपालीमा "बजे" पछाडि आउँछ, अंग्रेजीमा "at" अगाडि।', 'at + clock time: at five; on + day: on Monday; Good night is for goodbye, not hello'],
    cmp: ['The bus:S=बस ~ is:V=छ ~ at five:M=पाँच बजे || बस पाँच बजे छ।', 'Coffee:S=कफी ~ is:V=छ ~ at four:M=चार बजे || कफी चार बजे छ।'],
    q: `The bus is ___ five.|बस पाँच बजे छ।|at / on / in|घडीको समय: at।
See you ___ Monday.|सोमबार भेटौँला।|on / at / five|बारको अगाडि "on"।
It’s 9 in the evening and you go home. What do you say?|राति घर जाँदा के भन्ने?|Good night. / Good morning. / Good afternoon.|बिदा हुँदा राति "Good night"।`,
    d: ['What time is the bus?', 'बस कति बजे छ?', 'In the morning, at a hotel'],
    lines: `Maya: Good morning. = शुभ प्रभात।
Clerk: Good morning. = शुभ प्रभात।
Maya: What time is the bus? = बस कति बजे छ?
Clerk: It’s at five. = पाँच बजे छ।
Maya: Is coffee at four? = कफी चार बजे छ?
Clerk: Yes, it is. See you later. = छ। पछि भेटौँला।`,
    dq: `What time is the bus?|बस कति बजे छ?|At five / At four / At nine
What is at four?|चार बजे के छ?|Coffee / The bus / Dinner`,
    rw: ['Good morning. The bus is at nine. See you at the door!', 'Write a short message: greet a friend and give a time.', 'Good afternoon, Ram. The bus is at five. See you later.'],
  },
  {
    n: 10, id: 'can-i-have-some-tea', t: 'Can I have some tea?', np: 'मलाई चिया दिनुहोस् न', can: 'ask politely for food and drink.', unit: 5,
    snd: 'ʃ tʃ əʊ', read: 'shop|ʃ ɒ p;fish|f ɪ ʃ;ship|ʃ ɪ p;lunch|l ʌ n tʃ;chips|tʃ ɪ p s;cheap|tʃ iː p;chicken|tʃ ɪ k ɪ n;go|ɡ əʊ;no|n əʊ;coat|k əʊ t;road|r əʊ d;snow|s n əʊ;home|h əʊ m;phone|f əʊ n',
    w: `can|kæn|helping verb|सक्नु; (अनुरोध)|Can I have some tea, please?|मलाई चिया दिनुहुन्छ?
have|hæv|verb|पाउनु, लिनु|I have tea at home.|म घरमा चिया खान्छु।
some|sʌm|word before a noun|केही, अलिकति|Some milk, please.|अलिकति दूध दिनुहोस्।
tea|tiː|noun|चिया|The tea is hot.|चिया तातो छ।
water|ˈwɔːtə|noun|पानी|Can I have some water?|मलाई पानी दिनुहुन्छ?
chicken|ˈtʃɪkɪn|noun|कुखुराको मासु|Chicken and chips, please.|कुखुराको मासु र चिप्स दिनुहोस्।
shop|ʃɒp|noun|पसल|This is a tea shop.|यो चिया पसल हो।
lunch|lʌntʃ|noun|दिउँसोको खाना|Lunch is at one.|दिउँसोको खाना एक बजे छ।`,
    p: ['S or SH?', '/s/ मा ओठ सपाट, /ʃ/ मा ओठ अगाडि। धेरै नेपालीभाषीले shop लाई "सप" भन्छन्।', `shop|ʃɒp|शप: ओठ अगाडि|सप
ship|ʃɪp|शिप: छोटो|सिप
CHI·cken|ˈtʃɪkɪn|चिक्-इन: ओठ अगाडि|सिकेन
go|ɡəʊ|गोउ: ओठ बिस्तारै गोलो|गो (सपाट)`],
    s: ['sh, ch and long o', 'sh, ch र लामो o', 'shop · lunch · coat, snow, home', '/əʊ/ बीचमा oa वा o_e, अन्त्यमा ow वा o ले लेखिन्छ।', `/ʃɒp/|shop|sop|chop
/lʌntʃ/|lunch|lunsh|lanch
/kəʊt/|coat|cote|cot
/həʊm/|home|hom|hoam`],
    g: ['Can I have…?', 'मलाई … दिनुहुन्छ?', 'माग्दा "Give me" होइन, "Can I have … please?" भन्नुहोस्। प्रश्नमा Can सुरुमा आउँछ।', 'Can comes first in a question; Add please at the end; some for tea, water and milk'],
    cmp: ['Can:C=सक्छु ~ I:S=म ~ have:V=पाउन ~ some tea:O=चिया || म चिया पाउन सक्छु?', 'I:S=म ~ have:V=खान्छु ~ tea:O=चिया || म चिया खान्छु।'],
    q: `___ I have some water, please?|मलाई पानी दिनुहुन्छ?|Can / Am / Is|नम्र अनुरोध: Can I have…?
Can I have ___ milk?|अलिकति दूध पाउन सक्छु?|some / a / one|दूध गन्न मिल्दैन: some।
What is polite?|कुन नम्र छ?|Can I have a coffee, please? / Give me coffee. / Coffee! Now!|please र Can ले नम्र बनाउँछ।`,
    d: ['At the tea shop', 'चिया पसलमा', 'A small tea shop'],
    lines: `Shopkeeper: Good morning. = शुभ प्रभात।
Maya: Good morning. Can I have some tea, please? = शुभ प्रभात। मलाई चिया दिनुहुन्छ?
Shopkeeper: With milk? = दूध हालेर?
Maya: Yes, please. = हजुर, कृपया।
Shopkeeper: Here you are. And some chips? = लिनुहोस्। अनि चिप्स पनि?
Maya: No, thank you. = पर्दैन, धन्यवाद।`,
    dq: `What does Maya have?|मायाले के लिइन्?|Tea with milk / Coffee / Chicken
Does Maya have chips?|मायाले चिप्स लिइन्?|No / Yes / With tea`,
    rw: ['Tea shop. Tea, coffee, milk, fish and chips, chicken.', 'You are in this tea shop. Write your order in one polite sentence.', 'Can I have some tea and chicken, please?'],
  },
  {
    n: 11, id: 'how-much-is-it', t: 'How much is it?', np: 'यसको कति पर्छ?', can: 'ask the price, understand it and pay.', unit: 5,
    snd: 'dʒ aʊ ɜː', read: 'job|dʒ ɒ b;jam|dʒ æ m;bridge|b r ɪ dʒ;page|p eɪ dʒ;city|s ɪ t i;rice|r aɪ s;price|p r aɪ s;now|n aʊ;town|t aʊ n;out|aʊ t;round|r aʊ n d;bird|b ɜː d;shirt|ʃ ɜː t;her|h ɜː;turn|t ɜː n',
    w: `much|mʌtʃ|adjective|धेरै (नगन्ने); कति|How much is it?|यसको कति पर्छ?
price|praɪs|noun|मूल्य|The price is ten dollars.|मूल्य दस डलर हो।
dollar|ˈdɒlə|noun|डलर|It’s five dollars.|पाँच डलर हो।
money|ˈmʌni|noun|पैसा|Here’s the money.|पैसा यहाँ छ।
twenty|ˈtwenti|number|बीस|Here’s twenty.|बीस लिनुहोस्।
cheap|tʃiːp|adjective|सस्तो|That’s cheap.|त्यो सस्तो छ।
shirt|ʃɜːt|noun|कमिज|This shirt is blue.|यो कमिज नीलो छ।
rice|raɪs|noun|भात, चामल|Can I have some rice?|मलाई भात दिनुहुन्छ?`,
    p: ['CH and J are not च and ज', '/tʃ/ र /dʒ/ मा जिब्रो च र ज भन्दा अलि पछाडि बस्छ र ओठ अगाडि आउँछ।', `cheap|tʃiːp|ची-प: ओठ अगाडि|चिप
job|dʒɒb|जब: ओठ अगाडि|जब (सपाट ओठ)
shirt|ʃɜːt|शअ-ट: लामो अ, र छैन|सर्ट
MO·ney|ˈmʌni|मन्-इ: पहिलो बलियो|मनी`],
    s: ['Soft c and soft g', 'नरम c र नरम g', 'c, g before e, i, y: city, page', 'e, i, y अगाडि c को ध्वनि /s/ र g को ध्वनि प्रायः /dʒ/ हुन्छ। get र give अपवाद हुन्।', `/praɪs/|price|prise|pric
/peɪdʒ/|page|paje|paig
/ˈsɪti/|city|sity|citi
/brɪdʒ/|bridge|brige|brij`],
    g: ['How much is it?', 'यसको कति पर्छ?', 'मूल्य सोध्दा "How much is it?" भनिन्छ। उत्तर "It’s…" बाट सुरु हुन्छ।', 'How much for a price; It’s ten dollars; Say dollars, with s, after two or more'],
    cmp: ['The shirt:S=कमिज ~ is:V=छ ~ cheap:O=सस्तो || कमिज सस्तो छ।', 'How much:O=कति ~ is:V=पर्छ ~ the rice:S=चामल || चामल कति पर्छ?'],
    q: `How ___ is it?|यसको कति पर्छ?|much / many / price|पैसाका लागि "How much"।
It’s ten ___.|दस डलर।|dollars / dollar / money|एकभन्दा बढी: dollars।
The price is 2 dollars. That’s ___.|त्यो सस्तो छ।|cheap / late / much|कम मूल्य: cheap।`,
    d: ['At the market', 'बजारमा', 'Buying fruit and rice'],
    lines: `Maya: Hello. How much is the rice? = नमस्ते। चामल कति पर्छ?
Seller: It’s ten dollars. = दस डलर।
Maya: And the bananas? = अनि केरा?
Seller: Two dollars. = दुई डलर।
Maya: That’s cheap. Here’s twenty. = सस्तो रहेछ। बीस लिनुहोस्।
Seller: Thank you. Here’s eight dollars. = धन्यवाद। आठ डलर फिर्ता।`,
    dq: `How much is the rice?|चामल कति पर्छ?|Ten dollars / Two dollars / Eight dollars
What is cheap?|के सस्तो छ?|The bananas / The shirt / The rice`,
    rw: ['Rice: 10 dollars. Fish: 7 dollars. Bananas: 2 dollars. Tea: 1 dollar.', 'Write a question about one price, and the answer.', 'How much is the fish? It’s seven dollars.'],
  },
  {
    n: 12, id: 'please-and-thank-you', t: 'Please and thank you', np: 'कृपया र धन्यवाद', can: 'be polite, say no kindly and make both th sounds.', unit: 6,
    snd: 'θ ð z', read: 'three|θ r iː;thin|θ ɪ n;teeth|t iː θ;north|n ɔː θ;this|ð ɪ s;that|ð æ t;then|ð e n;with|w ɪ ð;these|ð iː z;is|ɪ z;his|h ɪ z;has|h æ z;zip|z ɪ p;nose|n əʊ z',
    w: `thank|θæŋk|verb|धन्यवाद दिनु|Thank you, Sam.|धन्यवाद, साम।
welcome|ˈwelkəm|adjective|स्वागत छ|You’re welcome.|स्वागत छ।
excuse|ɪkˈskjuːz|verb|माफ गर्नु|Excuse me, is this seat free?|माफ गर्नुहोस्, यो सिट खाली छ?
sorry|ˈsɒri|adjective|माफ गर्नुहोस्|I’m sorry. I’m late.|माफ गर्नुहोस्। मलाई ढिलो भयो।
OK|əʊˈkeɪ|adjective|ठीक छ|That’s OK.|ठीकै छ।
with|wɪð|preposition|सँग|I’m with my sister.|म मेरी बहिनीसँग छु।
these|ðiːz|word for things near|यी|These are my bags.|यी मेरा झोला हुन्।
no|nəʊ|answer|होइन, पर्दैन|No, thank you.|पर्दैन, धन्यवाद।`,
    p: ['The air must not stop', 'थ, द र ज मा हावा रोकिन्छ। /θ/, /ð/ र /z/ मा कहिल्यै रोकिँदैन। पहिला दुईका लागि जिब्रोको टुप्पो दाँतको बीचमा राख्नुहोस्।', `thank|θæŋk|जिब्रो दाँतबीच, हावा बग्ने|ठ्याङ्क
this|ðɪs|जिब्रो दाँतबीच, घाँटी थर्किने|दिस
three|θriː|th मा हावा, अनि री|टिरी (tree)
SO·rry|ˈsɒri|सर्-इ: पहिलो बलियो|सोरी`],
    s: ['th has two sounds, s can say /z/', 'th का दुई ध्वनि, s को /z/', 'three /θ/ · this /ð/ · is /z/', 'th कहिले घाँटी थर्किने, कहिले नथर्किने हुन्छ। is, his, has को s ले /z/ भन्छ।', `/θriː/|three|tree|thre
/ðɪs/|this|dis|thes
/hɪz/|his|hiz|hizz
/tiːθ/|teeth|teath|teet`],
    g: ['not', 'होइन / छैन', '"not" am, is, are को पछाडि आउँछ। It isn’t = It is not।', 'I’m not late; It isn’t hot; not comes after am, is, are'],
    cmp: ['I:S=मलाई ~ am not:V=भएको छैन ~ late:O=ढिलो || मलाई ढिलो भएको छैन।', 'It:S=यो ~ is not:V=छैन ~ hot:O=तातो || यो तातो छैन।'],
    q: `I’m ___ late.|मलाई ढिलो भएको छैन।|not / no / isn’t|am पछि "not"।
It ___ hot.|यो तातो छैन।|isn’t / no is / not|is + not = isn’t।
“Thank you.” What do you answer?|"धन्यवाद" को जवाफ के हो?|You’re welcome. / I’m sorry. / Excuse me.|धन्यवादको जवाफ: You’re welcome।`,
    d: ['A small mistake on the bus', 'बसमा सानो गल्ती', 'On a full bus'],
    lines: `Man: Excuse me. That’s my bag. = माफ गर्नुहोस्। त्यो मेरो झोला हो।
Maya: Oh! I’m sorry. = ओहो! माफ गर्नुहोस्।
Man: That’s OK. = ठीकै छ।
Maya: Is this your phone? = यो तपाईंको फोन हो?
Man: Yes, it is. Thank you! = हो। धन्यवाद!
Maya: You’re welcome. = स्वागत छ।`,
    dq: `What is the mistake?|गल्ती के हो?|Maya has the man’s bag / Maya is late / The phone is hot
What does Maya say when he says “Thank you”?|उनले धन्यवाद भन्दा माया के भन्छिन्?|You’re welcome. / That’s OK. / I’m sorry.`,
    rw: ['Excuse me. Is this your bag? No? I’m sorry.', 'A friend helps you. Write two polite sentences.', 'Thank you, Asha. I’m sorry I’m late.'],
  },
  {
    n: 13, id: 'i-dont-understand', t: 'I don’t understand', np: 'मैले बुझिनँ', can: 'stop a fast speaker and ask them to say it again.', unit: 7,
    snd: 'ŋ j', read: 'sing|s ɪ ŋ;king|k ɪ ŋ;long|l ɒ ŋ;morning|m ɔː n ɪ ŋ;bank|b æ ŋ k;think|θ ɪ ŋ k;thank|θ æ ŋ k;pink|p ɪ ŋ k;yes|j e s;yellow|j e l əʊ;use|j uː z;cute|k j uː t;music|m j uː z ɪ k',
    w: `understand|ˌʌndəˈstænd|verb|बुझ्नु|I don’t understand.|मैले बुझिनँ।
say|seɪ|verb|भन्नु|Can you say it again?|फेरि भन्नुहुन्छ?
slowly|ˈsləʊli|adverb|बिस्तारै|Say it slowly, please.|कृपया बिस्तारै भन्नुहोस्।
mean|miːn|verb|अर्थ हुनु|What does this mean?|यसको अर्थ के हो?
again|əˈɡen|adverb|फेरि|Can you say that again?|त्यो फेरि भन्नुहुन्छ?
(k)now|nəʊ|verb|थाहा हुनु|I don’t know.|मलाई थाहा छैन।
think|θɪŋk|verb|सोच्नु|I think it’s late.|मलाई लाग्छ ढिलो भयो।
yes|jes|answer|हो, हजुर|Yes, I understand.|हजुर, मैले बुझेँ।`,
    p: ['The hard-sound workout', 'सबैभन्दा ध्यान दिनुपर्ने ध्वनि: /f v θ ð z/। पाँचैमा हावा बगिरहन्छ। /ŋ/ अन्त्यमा कडा ग बिना नाकबाट निस्कन्छ।', `sing|sɪŋ|सिङ: ग नभन्ने|सिङ्ग
think|θɪŋk|जिब्रो दाँतबीच, थिङ्क|टिङ्क
un·der·STAND|ˌʌndəˈstænd|अन्-ड-स्ट्यान्ड: अन्त्य बलियो|UNderstand
yes|jes|येस|एस`],
    s: ['ng, nk and magic e with u', 'ng, nk र जादुई e', 'sing · bank · cut → cute', 'k को अगाडि n को ध्वनि /ŋ/ हुन्छ। अन्त्यको e ले u लाई /juː/ बनाउँछ।', `/sɪŋ/|sing|sin|sign
/bæŋk/|bank|bangk|banc
/kjuːt/|cute|cut|kyut
/ˈjeləʊ/|yellow|yelow|yello`],
    g: ['I don’t…', 'म … दिनँ / मलाई … छैन', '"don’t" क्रियाको अगाडि आउँछ। नेपालीमा नकार क्रियाको पछाडि जोडिन्छ, अंग्रेजीमा अगाडि।', 'don’t goes before the verb; I don’t know, not I not know; don’t = do not'],
    cmp: ['I:S=मलाई ~ don’t know:V=थाहा छैन || मलाई थाहा छैन।', 'I:S=म ~ don’t understand:V=बुझ्दिनँ ~ this:O=यो || म यो बुझ्दिनँ।'],
    q: `I ___ understand.|मैले बुझिनँ।|don’t / not / am not|क्रियाको अगाडि "don’t"।
Can you say it ___, please?|कृपया बिस्तारै भन्नुहुन्छ?|slowly / late / much|"slowly" = बिस्तारै।
What does this ___?|यसको अर्थ के हो?|mean / know / say|अर्थ सोध्दा "mean"।`,
    d: ['Can you say it again?', 'फेरि भन्नुहुन्छ?', 'Asking for an address'],
    lines: `Clerk: It’s ten Hill Road, room seven. = दस, हिल रोड, कोठा नम्बर सात।
Maya: Sorry? I don’t understand. = माफ गर्नुहोस्? मैले बुझिनँ।
Clerk: Ten Hill Road. = दस, हिल रोड।
Maya: Can you say it slowly, please? = कृपया बिस्तारै भन्नुहुन्छ?
Clerk: Yes. Ten. Hill. Road. = हजुर। दस। हिल। रोड।
Maya: Thank you. Now I understand. = धन्यवाद। अब बुझेँ।`,
    dq: `What is the address?|ठेगाना के हो?|Ten Hill Road / Seven Hill Road / Ten Bank Road
What does Maya ask for?|मायाले के माग्छिन्?|To say it slowly / To spell her name / Some water`,
    rw: ['I don’t know this word. What does “bridge” mean?', 'Write one question about a word that you don’t know.', 'What does “yellow” mean?'],
  },
  {
    n: 14, id: 'where-is-it', t: 'Where is it?', np: 'यो कहाँ छ?', can: 'ask where something is and understand near and far.', unit: 4,
    snd: 'ɪə eə', read: 'ear|ɪə;near|n ɪə;hear|h ɪə;here|h ɪə;year|j ɪə;air|eə;hair|h eə;chair|tʃ eə;stairs|s t eə z;care|k eə;share|ʃ eə',
    w: `w(h)ere|weə|question word|कहाँ|Where is the room?|कोठा कहाँ छ?
here|hɪə|adverb|यहाँ|It’s here.|यो यहाँ छ।
there|ðeə|adverb|त्यहाँ|It’s over there.|त्यो त्यहाँ छ।
near|nɪə|preposition|नजिक|It’s near the stairs.|यो भर्‍याङको नजिक छ।
far|fɑː|adverb|टाढा|Is it far?|के यो टाढा छ?
toilet|ˈtɔɪlət|noun|शौचालय|Where is the toilet?|शौचालय कहाँ छ?
stairs|steəz|noun|भर्‍याङ|The stairs are there.|भर्‍याङ त्यहाँ छ।
chair|tʃeə|noun|कुर्सी|The chair is near the door.|कुर्सी ढोकाको नजिक छ।`,
    p: ['Two gliding vowels', '/ɪə/ इ बाट सुरु भएर अ मा टुङ्गिन्छ, /eə/ ए बाट सुरु भएर अ मा। ब्रिटिश अंग्रेजीमा अन्त्यको r बोलिँदैन।', `near|nɪə|निअ: एकै सासमा|नेयर
hair|heə|हेअ|हायर
where|weə|वेअ: ओठ गोलो|भेयर
chair|tʃeə|चेअ: ओठ अगाडि|चियर`],
    s: ['ear, ere, air and are', 'ear, ere, air र are', 'near, here /ɪə/ · hair, care /eə/', 'यी हिज्जे शब्दसँगै याद गर्नुहोस्: here र hear को ध्वनि एउटै, अर्थ फरक।', `/hɪə/ this place|here|hear|heer
/heə/|hair|hare|hear
/tʃeə/|chair|chare|cher
/nɪə/|near|neer|nere`],
    g: ['Where is the room?', 'कोठा कहाँ छ?', '"Where" सुरुमा, त्यसपछि is, अनि ठाउँको नाम।', 'Where first, then is; It’s here, It’s over there; near needs no “to” or “of”'],
    cmp: ['The room:S=कोठा ~ is:V=छ ~ near the stairs:M=भर्‍याङको नजिक || कोठा भर्‍याङको नजिक छ।', 'Where:M=कहाँ ~ is:V=छ ~ the toilet:S=शौचालय || शौचालय कहाँ छ?'],
    q: `___ is the toilet?|शौचालय कहाँ छ?|Where / Who / What|ठाउँ सोध्दा "Where"।
It’s ___ the stairs.|भर्‍याङको नजिक छ।|near / near of / far|near पछि सिधै ठाउँ।
Is it far? No, it’s ___.|टाढा छ? छैन, नजिकै छ।|near / there / late|टाढाको उल्टो: near।`,
    d: ['Finding the toilet', 'शौचालय खोज्दै', 'In a big station'],
    lines: `Maya: Excuse me, where is the toilet? = माफ गर्नुहोस्, शौचालय कहाँ छ?
Man: It’s over there, near the stairs. = त्यहाँ, भर्‍याङको नजिक।
Maya: Is it far? = के टाढा छ?
Man: No, it’s near. = छैन, नजिकै छ।
Maya: And where are the trains? = अनि रेल कहाँ छन्?
Man: They’re here. = यहाँ छन्।
Maya: Thank you. = धन्यवाद।`,
    dq: `Where is the toilet?|शौचालय कहाँ छ?|Near the stairs / Near the shop / It’s far
Where are the trains?|रेल कहाँ छन्?|Here / Over there / In the city`,
    rw: ['The tea shop is near the bank. The stairs are here. The toilet is there.', 'Write where two things in your home are.', 'The chair is near the door. The lamp is here.'],
  },
  {
    n: 15, id: 'go-straight-on', t: 'Go straight on', np: 'सिधा जानुहोस्', can: 'follow simple directions, and read the symbols of any word.', unit: 4,
    snd: 'ɔɪ ʊə ʒ', read: 'boy|b ɔɪ;toy|t ɔɪ;coin|k ɔɪ n;oil|ɔɪ l;join|dʒ ɔɪ n;point|p ɔɪ n t;know|n əʊ;knee|n iː;knife|n aɪ f;write|r aɪ t;wrong|r ɒ ŋ;vision|v ɪ ʒ ə n',
    w: `go|ɡəʊ|verb|जानु|Go straight on.|सिधा जानुहोस्।
turn|tɜːn|verb|मोडिनु|Turn left here.|यहाँ बायाँ मोडिनुहोस्।
left|left|noun|बायाँ|It’s on the left.|यो बायाँपट्टि छ।
ri(gh)t|raɪt|noun|दायाँ|Turn right at the bank.|बैंकमा दायाँ मोडिनुहोस्।
strai(gh)t|streɪt|adverb|सिधा|Go straight on.|सिधा जानुहोस्।
boy|bɔɪ|noun|केटा|The boy is there.|केटा त्यहाँ छ।
(k)nee|niː|noun|घुँडा|My knee is bad.|मेरो घुँडा दुखेको छ।
(w)rite|raɪt|verb|लेख्नु|Write your name here.|यहाँ आफ्नो नाम लेख्नुहोस्।`,
    p: ['Read a dictionary entry', 'अब तपाईंलाई ४४ वटै चिन्ह थाहा छ। ˈ बलियो भागअघि आउँछ, ː को अर्थ लामो हो। teacher /ˈtiːtʃə/ आफैँ पढ्न सक्नुहुन्छ।', `boy|bɔɪ|बोइ: एकै सासमा|ब्वाय
straight|streɪt|स्ट्रेइट: अगाडि इ नभन्ने|इस्ट्रेट
VI·sion|ˈvɪʒən|भिज़्-अन: नरम ʒ|भिजन (कडा ज)
write|raɪt|राइट: w मौन|व्राइट`],
    s: ['First silent letters: kn and wr', 'पहिला मौन अक्षर: kn र wr', 'knee, know · write, wrong', 'सुरुको kn मा k र wr मा w बोलिँदैन, तर लेखिन्छ।', `/niː/|knee|nee|kne
/raɪt/ with a pen|write|rite|wright
/nəʊ/ in the head|know|now|kno
/bɔɪ/|boy|boi|bouy`],
    g: ['Go. Turn. Stop.', 'आदेश र बाटो बताउने', 'बाटो बताउँदा सिधै क्रियाबाट सुरु गर्नुहोस्। कर्ता "you" चाहिँदैन।', 'Start with the verb: Go, Turn, Stop; on the left, on the right; No “you” is needed'],
    cmp: ['Turn:V=मोडिनुहोस् ~ left:M=बायाँ || बायाँ मोडिनुहोस्।', 'Go:V=जानुहोस् ~ straight on:M=सिधा || सिधा जानुहोस्।'],
    q: `___ left at the bank.|बैंकमा बायाँ मोडिनुहोस्।|Turn / You turn to / Turning|क्रियाबाट सुरु गर्ने।
It’s ___ the right.|यो दायाँपट्टि छ।|on / at / in|on the left, on the right।
Go ___ on.|सिधा जानुहोस्।|straight / left / near|"straight on" = सिधा।`,
    d: ['Finding a room in a hospital', 'अस्पतालमा कोठा खोज्दै', 'At a hospital desk'],
    lines: `Maya: Excuse me, where is room nine? = माफ गर्नुहोस्, नौ नम्बर कोठा कहाँ छ?
Nurse: Go straight on. Turn right at the stairs. = सिधा जानुहोस्। भर्‍याङमा दायाँ मोडिनुहोस्।
Maya: Turn left? = बायाँ मोडिने?
Nurse: No, turn right. It’s on the left. = होइन, दायाँ मोडिनुहोस्। कोठा बायाँपट्टि छ।
Maya: Straight on, turn right, on the left. = सिधा, दायाँ मोडिने, बायाँपट्टि।
Nurse: Yes, that’s right. = हो, ठीक।`,
    dq: `Where does Maya turn right?|मायाले कहाँ दायाँ मोडिने?|At the stairs / At the bank / At room nine
Where is room nine?|नौ नम्बर कोठा कहाँ छ?|On the left / On the right / Near the door`,
    rw: ['Go straight on. Turn left at the shop. My home is on the right.', 'Write three short directions from a bus stop to your home.', 'Go straight on. Turn right at the bank. My home is on the left.'],
  },
  {
    n: 16, id: 'first-conversation', t: 'Your first conversation', np: 'तपाईंको पहिलो कुराकानी', can: 'hold a one-minute conversation and read 190 short words.', unit: 2, review: true,
    w: `conversation|ˌkɒnvəˈseɪʃən|noun|कुराकानी|It’s a short conversation.|यो छोटो कुराकानी हो।
friend|frend|noun|साथी|This is my friend, Sam.|यिनी मेरा साथी साम हुन्।
city|ˈsɪti|noun|सहर|Pokhara is a city.|पोखरा एउटा सहर हो।
live|lɪv|verb|बस्नु|I live in Pokhara.|म पोखरामा बस्छु।
new|njuː|adjective|नयाँ|I’m new here.|म यहाँ नयाँ हुँ।
bank|bæŋk|noun|बैंक|The bank is on the left.|बैंक बायाँपट्टि छ।
street|striːt|noun|सडक, गल्ली|Go down this street.|यो सडकमा जानुहोस्।
home|həʊm|noun|घर|My home is near the bank.|मेरो घर बैंकको नजिक छ।`,
    p: ['Pairs that sound close', 'नेपालीभाषीलाई उस्तै लाग्ने जोडीहरू: v र w, s र ʃ, θ र t, छोटो र लामो स्वर। पहिले सुन्नुहोस्, अनि भन्नुहोस्।', `west|west|ओठ गोलो|vest (दाँत र ओठ)
ship|ʃɪp|छोटो इ|sheep (लामो ई)
three|θriː|हावा बग्ने|tree
CI·ty|ˈsɪti|सिट्-इ|सिटी (बराबर)`],
    s: ['Mix: ck, magic e, soft c', 'मिश्रण: ck, जादुई e, नरम c', 'sick · late · city', 'पाठ १ देखि १५ सम्मका नियम मिसाएर अभ्यास गर्नुहोस्।', `/sɪk/|sick|sic|sik
/leɪt/|late|lait|let
/raɪs/|rice|rise|ris
/ðeə/ that place|there|ther|thear`],
    g: ['The patterns together', 'सबै ढाँचा एकैचोटि', 'I’m, It’s a, He’s, at five, Can I have, don’t, Where is: यी साना ढाँचाले पहिलो कुराकानी चल्छ।', 'I’m, He’s, She’s, It’s a; Can I have … please?; Where is … ? and I don’t …'],
    cmp: ['I:S=म ~ live:V=बस्छु ~ in Pokhara:M=पोखरामा || म पोखरामा बस्छु।', 'She:S=उनी ~ is:V=हुन् ~ my friend:O=मेरी साथी || उनी मेरी साथी हुन्।'],
    q: `___ is my friend. She’s a nurse.|यिनी मेरी साथी हुन्। उनी नर्स हुन्।|This / He / Where|मानिस चिनाउँदा "This is"।
Can I ___ some tea, please?|मलाई चिया दिनुहुन्छ?|have / am / is|Can I have…?
I ___ know. I’m new here.|मलाई थाहा छैन। म यहाँ नयाँ हुँ।|don’t / not / isn’t|know क्रिया हो: don’t know।`,
    d: ['A new city', 'नयाँ सहर', 'Maya meets Leo on the street'],
    lines: `Maya: Excuse me, where is the bank? = माफ गर्नुहोस्, बैंक कहाँ छ?
Leo: I don’t know. I’m new here. = मलाई थाहा छैन। म यहाँ नयाँ हुँ।
Maya: Me too! I’m Maya. What’s your name? = म पनि! म माया हुँ। तपाईंको नाम के हो?
Leo: I’m Leo. I’m a cook. And you? = म लियो हुँ। म भान्से हुँ। अनि तपाईं?
Maya: I’m a student. I live near here. = म विद्यार्थी हुँ। म यहीँ नजिक बस्छु।
Leo: Look, the bank is over there, on the left. = हेर्नुहोस्, बैंक त्यहाँ बायाँपट्टि छ।
Maya: Thank you, Leo. Goodbye! = धन्यवाद, लियो। बिदा!`,
    dq: `What does Leo do?|लियो के काम गर्छन्?|He’s a cook / He’s a student / He’s a driver
Where is the bank?|बैंक कहाँ छ?|On the left / On the right / It’s far
Who is new here?|यहाँ नयाँ को हो?|Maya and Leo / Only Leo / Only Maya`,
    rw: ['Hello. I’m Leo. I’m a cook. I live in a big city. The bank is near my home.', 'Write four short sentences about yourself.', 'Hello. I’m Sita. I’m a student. I live in Butwal. I have a sister.'],
  },
];
