import type { LessonSeed } from './build';

// Part 2 (A1): First English. Lessons 17-29.
export const PART_2: LessonSeed[] = [
  {
    n: 17, id: 'hello-i-am', t: 'Hello, I am…', np: 'नमस्ते, म…', can: 'say your name, country and job, and ask someone theirs.', unit: 6,
    w: `country|ˈkʌntri|noun|देश|Nepal is a small country.|नेपाल सानो देश हो।
from|frɒm|preposition|बाट|I’m from Nepal.|म नेपालबाट हुँ।
teacher|ˈtiːtʃə|noun|शिक्षक|She’s a teacher.|उहाँ शिक्षक हुनुहुन्छ।
farmer|ˈfɑːmə|noun|किसान|My father is a farmer.|मेरो बुबा किसान हुनुहुन्छ।
engineer|ˌendʒɪˈnɪə|noun|इन्जिनियर|He’s an engineer.|उनी इन्जिनियर हुन्।
nei(gh)bour|ˈneɪbə|noun|छिमेकी|Our neighbour is from India.|हाम्रो छिमेकी भारतबाट हुनुहुन्छ।
job|dʒɒb|noun|काम, जागिर|I like my job.|मलाई मेरो काम मन पर्छ।
married|ˈmærid|adjective|विवाहित|They are married.|उनीहरू विवाहित छन्।
young|jʌŋ|adjective|जवान, कम उमेरको|The students are young.|विद्यार्थीहरू कम उमेरका छन्।
busy|ˈbɪzi|adjective|व्यस्त|We are busy today.|हामी आज व्यस्त छौँ।`,
    p: ['Short forms and /h/', 'बोल्दा I am होइन I’m, he is होइन he’s भनिन्छ। छोटो रूप नभन्दा अंग्रेजी कडा सुनिन्छ।', `COUN·try|ˈkʌntri|कन्-ट्रि: पहिलो बलियो|काउन्ट्री
TEA·cher|ˈtiːtʃə|टी-च: अन्त्य कमजोर|टिचर्र
en·gi·NEER|ˌendʒɪˈnɪə|एन्-जि-निअ: अन्त्य बलियो|ENgineer
NEIGH·bour|ˈneɪbə|नेइ-ब: gh मौन|नेघबर`],
    s: ['Capital letters', 'ठूलो अक्षर', 'names, countries and I', 'नाम, देश र "I" सधैँ ठूलो अक्षरमा लेखिन्छ। I’m मा छुटेको अक्षरको ठाउँमा \u2019 राखिन्छ।', `a country|Nepal|nepal|NePal
I am, short|I’m|Im|i’m
you are, short|you’re|your|youre
he is, short|he’s|hes|his`],
    g: ['am, is, are', 'am, is, are', 'I am, he / she / it is, you / we / they are। नेपालीमा "छु, छ, छौँ" फेरिएझैँ अंग्रेजीमा यी तीन शब्द फेरिन्छन्।', 'I am; he, she, it is; you, we, they are; not goes after: I’m not a student; For a question, swap: Are you a teacher?'],
    cmp: ['I:S=म ~ am:V=हुँ ~ from Nepal:M=नेपालबाट || म नेपालबाट हुँ।', 'We:S=हामी ~ are:V=छौँ ~ busy:O=व्यस्त ~ today:M=आज || हामी आज व्यस्त छौँ।', 'Are:V=हुनुहुन्छ ~ you:S=तपाईं ~ a teacher:O=शिक्षक || तपाईं शिक्षक हुनुहुन्छ?'],
    q: `They ___ from India.|उनीहरू भारतबाट हुन्।|are / is / am|they = are।
___ you a farmer?|तपाईं किसान हुनुहुन्छ?|Are / Is / Do|you सँग Are, प्रश्नमा अगाडि।
He’s ___ engineer.|उनी इन्जिनियर हुन्।|an / a / the|engineer स्वर ध्वनिबाट सुरु: an।
I ___ married.|मेरो विवाह भएको छैन।|am not / not am / isn’t|am पछि not।`,
    d: ['A new neighbour', 'नयाँ छिमेकी', 'On the stairs of a building'],
    lines: `Maya: Hello! Are you our new neighbour? = नमस्ते! तपाईं हाम्रो नयाँ छिमेकी हुनुहुन्छ?
Omar: Yes, I am. I’m Omar. = हो। म ओमार हुँ।
Maya: I’m Maya. I’m from Nepal. And you? = म माया हुँ। म नेपालबाट हुँ। अनि तपाईं?
Omar: I’m from Egypt. I’m a teacher. What’s your job? = म इजिप्टबाट हुँ। म शिक्षक हुँ। तपाईंको काम के हो?
Maya: I’m a nurse. My husband is an engineer. = म नर्स हुँ। मेरो श्रीमान् इन्जिनियर हुनुहुन्छ।
Omar: Nice to meet you, Maya. = भेटेर खुसी लाग्यो, माया।`,
    dq: `Where is Omar from?|ओमार कहाँबाट हुन्?|Egypt / Nepal / India
What is Maya’s job?|मायाको काम के हो?|She’s a nurse / She’s a teacher / She’s an engineer`,
    rw: ['I’m Ana. I’m from Spain. I’m a cook in a small hotel. I’m married. My husband is a farmer. We are busy but happy.', 'Write four sentences: your name, your country, your job and one more thing.', 'I’m Hari. I’m from Nepal. I’m a student. I’m not married.'],
  },
  {
    n: 18, id: 'who-what-where', t: 'Who, what, where?', np: 'को, के, कहाँ?', can: 'ask and answer basic questions and fill in a simple form.', unit: 12,
    w: `address|əˈdres|noun|ठेगाना|What’s your address?|तपाईंको ठेगाना के हो?
surname|ˈsɜːneɪm|noun|थर|My surname is Rai.|मेरो थर राई हो।
age|eɪdʒ|noun|उमेर|What’s your age?|तपाईंको उमेर कति हो?
email|ˈiːmeɪl|noun|इमेल|This is my email.|यो मेरो इमेल हो।
birthday|ˈbɜːθdeɪ|noun|जन्मदिन|When is your birthday?|तपाईंको जन्मदिन कहिले हो?
w(h)en|wen|question word|कहिले|When is the class?|कक्षा कहिले हो?
w(h)y|waɪ|question word|किन|Why are you here?|तपाईं यहाँ किन हुनुहुन्छ?
form|fɔːm|noun|फारम|Write your name on the form.|फारममा आफ्नो नाम लेख्नुहोस्।
clinic|ˈklɪnɪk|noun|क्लिनिक|The clinic is near here.|क्लिनिक यहीँ नजिक छ।
old|əʊld|adjective|पुरानो; (उमेर) वर्षको|I’m thirty years old.|म तीस वर्षको भएँ।`,
    p: ['Questions go down or up', 'What, Where, Who बाट सुरु हुने प्रश्नमा स्वर अन्त्यमा तल झर्छ। Yes / No प्रश्नमा प्रायः माथि जान्छ।', `ad·DRESS|əˈdres|अ-ड्रेस: दोस्रो बलियो|ADdress
SUR·name|ˈsɜːneɪm|सअ-नेइम|सर्नेम
BIRTH·day|ˈbɜːθdeɪ|बअथ्-डेइ: th मा हावा|बर्थडे (थ रोकेर)
CLI·nic|ˈklɪnɪk|क्लिन्-इक|किलिनिक`],
    s: ['The question words', 'प्रश्न शब्दहरू', 'who, what, where, when, why · how', 'पाँचवटा wh बाट सुरु हुन्छन्। who मा w मौन, अरूमा h मौन हुन्छ।', `को?|who|hoo|whoo
कहिले?|when|wen|whan
किन?|why|whi|wy
कहाँ?|where|were|whare`],
    g: ['Question word first', 'प्रश्न शब्द सुरुमा', 'नेपालीमा प्रश्न शब्द बीचमा हुन्छ: तपाईंको नाम के हो? अंग्रेजीमा सुरुमा: What is your name?', 'Question word + is or are + the rest; Who for people, Where for places, When for time; How old are you? asks for age'],
    cmp: ['Where:M=कहाँ ~ are:V=हुनुहुन्छ ~ you:S=तपाईं || तपाईं कहाँ हुनुहुन्छ?', 'When:M=कहिले ~ is:V=हो ~ your birthday:S=तपाईंको जन्मदिन || तपाईंको जन्मदिन कहिले हो?'],
    q: `___ is your birthday? It’s in May.|तपाईंको जन्मदिन कहिले हो?|When / Where / Who|समय सोध्दा When।
___ is she? She’s my sister.|उनी को हुन्?|Who / What / When|मानिस सोध्दा Who।
How ___ are you?|तपाईं कति वर्षको हुनुभयो?|old / age / year|उमेर सोध्दा How old।
Which question is right?|तपाईं कहाँबाट हुनुहुन्छ?|Where are you from? / You are from where are? / From where you?|Where + are + you + from।`,
    d: ['Registering at a clinic', 'क्लिनिकमा दर्ता', 'At the clinic desk'],
    lines: `Receptionist: Good morning. What’s your surname, please? = शुभ प्रभात। तपाईंको थर के हो?
Maya: It’s Rai. R, A, I. = राई। आर, ए, आई।
Receptionist: And what’s your address? = अनि तपाईंको ठेगाना?
Maya: Twelve Park Street. = बाह्र, पार्क स्ट्रिट।
Receptionist: How old are you? = तपाईं कति वर्षको हुनुभयो?
Maya: I’m twenty-nine. My birthday is in May. = म उनन्तीस वर्षकी भएँ। मेरो जन्मदिन मेमा हो।
Receptionist: Thank you. Please write your email on the form. = धन्यवाद। कृपया फारममा इमेल लेख्नुहोस्।`,
    dq: `What is Maya’s address?|मायाको ठेगाना के हो?|Twelve Park Street / Twenty Park Street / Twelve Hill Road
How old is Maya?|माया कति वर्षकी हुन्?|29 / 19 / 30`,
    rw: ['Surname: Rai. First name: Maya. Age: 29. Address: 12 Park Street. Email: maya@mail.com. Job: nurse.', 'Write the same form for yourself, or for a person you invent.', 'Surname: Thapa. First name: Ram. Age: 35. Address: 4 Hill Road. Job: driver.'],
  },
  {
    n: 19, id: 'whats-this-things', t: 'One bag, two bags', np: 'एउटा झोला, दुईवटा झोला', can: 'name everyday things, one or many.', unit: 12,
    w: `key|kiː|noun|चाबी|Where are my keys?|मेरा चाबी कहाँ छन्?
umbrella|ʌmˈbrelə|noun|छाता|It’s an umbrella.|यो छाता हो।
watch|wɒtʃ|noun|घडी|These watches are new.|यी घडी नयाँ छन्।
charger|ˈtʃɑːdʒə|noun|चार्जर|Is this your charger?|यो तपाईंको चार्जर हो?
glasses|ˈɡlɑːsɪz|noun (plural)|चस्मा|My glasses are on the desk.|मेरो चस्मा टेबलमा छ।
box|bɒks|noun|बाकस|Two boxes, please.|दुईवटा बाकस दिनुहोस्।
pencil|ˈpensəl|noun|सिसाकलम|I have three pencils.|मसँग तीनवटा सिसाकलम छन्।
ticket|ˈtɪkɪt|noun|टिकट|The tickets are here.|टिकटहरू यहाँ छन्।
orange|ˈɒrɪndʒ|noun, adjective|सुन्तला|Can I have an orange?|मलाई एउटा सुन्तला दिनुहुन्छ?
those|ðəʊz|word for things far|ती|Those are my bags.|ती मेरा झोला हुन्।`,
    p: ['Three sounds of -s', 'बहुवचनको s तीन तरिकाले बोलिन्छ: books /s/, keys /z/, watches /ɪz/। नेपालीभाषीले प्रायः सबैलाई /s/ भन्छन्।', `keys|kiːz|कीज़्: अन्त्य घाँटी थर्किने|कीस
WATCH·es|ˈwɒtʃɪz|वच्-इज़्: दुई भाग|वाच्स
BOX·es|ˈbɒksɪz|बक्स्-इज़्|बक्स
um·BRE·lla|ʌmˈbrelə|अम्-ब्रे-ल: बीच बलियो|UMbrella`],
    s: ['Adding -s and -es', '-s र -es थप्ने', '-s · after s, x, ch, sh: -es', 's, x, ch, sh मा टुङ्गिने शब्दमा es थपिन्छ, किनकि थप एउटा भाग बोलिन्छ।', `watch, two|watches|watchs|watchies
box, two|boxes|boxs|boxies
key, two|keys|keyes|kies
ticket, two|tickets|tickits|ticketes`],
    g: ['a, an and plurals', 'a, an र बहुवचन', 'an स्वर ध्वनिअघि: an umbrella। धेरै भए a हट्छ र s थपिन्छ। नजिक this / these, टाढा that / those।', 'a cup, an orange; more than one: add -s and drop a; this and these are near, that and those are far'],
    cmp: ['These:S=यी ~ are:V=हुन् ~ my keys:O=मेरा चाबी || यी मेरा चाबी हुन्।', 'That:S=त्यो ~ is:V=हो ~ an umbrella:O=छाता || त्यो छाता हो।'],
    q: `It’s ___ orange.|यो सुन्तला हो।|an / a / two|orange स्वरबाट सुरु: an।
___ are my glasses.|यी मेरा चस्मा हुन्।|These / This / That|धेरै र नजिक: These।
Three ___, please.|तीनवटा बाकस दिनुहोस्।|boxes / box / boxs|x पछि es।
What are ___ over there?|त्यहाँ ती के हुन्?|those / these / this|टाढाका धेरै: those।`,
    d: ['The lost property desk', 'हराएका सामानको काउन्टर', 'At a bus station'],
    lines: `Maya: Excuse me, my bag is lost. = माफ गर्नुहोस्, मेरो झोला हरायो।
Clerk: What’s in it? = त्यसमा के छ?
Maya: My keys, my glasses and an umbrella. = मेरा चाबी, चस्मा र एउटा छाता।
Clerk: Is this your bag? = यो तपाईंको झोला हो?
Maya: No, my bag is orange. = होइन, मेरो झोला सुन्तला रङको छ।
Clerk: And that one? = अनि त्यो?
Maya: Yes! And those are my keys! = हो! अनि ती मेरा चाबी हुन्!`,
    dq: `What is not in the bag?|झोलामा के छैन?|A watch / An umbrella / Keys
What colour is Maya’s bag?|मायाको झोला कुन रङको छ?|Orange / Blue / Green`,
    rw: ['For the trip: two shirts, a map, an umbrella, my glasses, three pens, tickets and a phone charger.', 'Write a list of six things for a trip. Use a, an and numbers.', 'A bag, an umbrella, two shirts, my glasses, a phone and four oranges.'],
  },
  {
    n: 20, id: 'my-family', t: 'My family', np: 'मेरो परिवार', can: 'talk about your family and what belongs to whom.', unit: 6,
    w: `family|ˈfæməli|noun|परिवार|I have a big family.|मेरो परिवार ठूलो छ।
father|ˈfɑːðə|noun|बुबा|My father is a driver.|मेरो बुबा चालक हुनुहुन्छ।
son|sʌn|noun|छोरा|Their son is five.|उनीहरूको छोरा पाँच वर्षको छ।
dau(gh)ter|ˈdɔːtə|noun|छोरी|Her daughter is a student.|उनकी छोरी विद्यार्थी हुन्।
wife|waɪf|noun|श्रीमती|His wife is a teacher.|उनकी श्रीमती शिक्षक हुन्।
husband|ˈhʌzbənd|noun|श्रीमान्|Her husband is kind.|उनका श्रीमान् दयालु छन्।
child|tʃaɪld|noun|बच्चा|They have one child.|उनीहरूको एउटा बच्चा छ।
tall|tɔːl|adjective|अग्लो|He’s a tall man.|उनी अग्ला मानिस हुन्।
kind|kaɪnd|adjective|दयालु|My mother is very kind.|मेरी आमा धेरै दयालु हुनुहुन्छ।
love|lʌv|verb, noun|माया गर्नु; माया|I love my family.|म मेरो परिवारलाई माया गर्छु।`,
    p: ['Two sounds in one family', 'mother, brother, father तीनैमा /ð/ छ: जिब्रो दाँतको बीचमा, हावा नरोक्ने। son र love मा o को ध्वनि /ʌ/ हुन्छ।', `FA·ther|ˈfɑːðə|फा-द़: /f/ मा दाँत र ओठ|फादर
son|sʌn|सन: sun जस्तै|सोन
DAUGH·ter|ˈdɔːtə|डो-ट: gh मौन|डटर
love|lʌv|लभ्: अन्त्य /v/|लब`],
    s: ['The o that says /ʌ/', '/ʌ/ भन्ने o', 'son, love, money, mother', 'यी शब्दमा o लेखिन्छ तर अ जस्तो बोलिन्छ।', `/sʌn/ a boy|son|sun|sone
/lʌv/|love|luv|lave
/ˈmʌðə/|mother|mather|muther
/ˈdɔːtə/|daughter|doughter|dauter`],
    g: ['Whose? my, his, her, Maya’s', 'कसको?', '"को" को ठाउँमा his, her, their वा नामपछि ’s आउँछ: Maya’s brother। नेपालीमा विशेषण जस्तै "a tall man" मा पनि विशेषण अगाडि आउँछ।', 'my, your, his, her, our, their go before the noun; Maya’s brother = the brother of Maya; I have, but she has'],
    cmp: ['She:S=उनको ~ has:V=छ ~ a big family:O=ठूलो परिवार || उनको ठूलो परिवार छ।', 'Maya’s brother:S=मायाको दाजु ~ is:V=हुनुहुन्छ ~ tall:O=अग्लो || मायाको दाजु अग्लो हुनुहुन्छ।'],
    q: `Ram and ___ wife live here.|राम र उनकी श्रीमती यहाँ बस्छन्।|his / her / he|राम पुरुष हुन्: his।
She ___ two sons.|उनका दुई छोरा छन्।|has / have / is|she सँग has।
This is ___ phone.|यो मायाको फोन हो।|Maya’s / Maya / Mayas|"को" = ’s।
He is a ___.|उनी अग्ला मानिस हुन्।|tall man / man tall / tall|विशेषण नामभन्दा अगाडि।`,
    d: ['The family photo', 'परिवारको तस्बिर', 'Maya and Omar look at her phone'],
    lines: `Omar: Is this your family? = यो तपाईंको परिवार हो?
Maya: Yes. This is my father, and that’s my mother. = हो। यहाँ मेरो बुबा, अनि त्यहाँ मेरी आमा।
Omar: Who’s the tall man? = त्यो अग्लो मानिस को हो?
Maya: That’s my brother, Bikash. This is his wife. = उनी मेरा दाजु, विकास। यिनी उनकी श्रीमती।
Omar: Do they have a child? = उनीहरूको बच्चा छ?
Maya: Yes, they have a daughter. She’s four. = छ, एउटी छोरी छिन्। चार वर्षकी भइन्।
Omar: What a lovely family! = कति राम्रो परिवार!`,
    dq: `Who is Bikash?|विकास को हुन्?|Maya’s brother / Maya’s husband / Maya’s son
How old is the child?|बच्चा कति वर्षकी भइन्?|Four / Five / Fourteen`,
    rw: ['This is my family. My wife is Rita. She’s a cook. We have a son and a daughter. Our son is tall. Our daughter is kind. I love my family.', 'Write five sentences about your family. Use my, his, her or their.', 'I have a small family. My father is a farmer. His name is Dil. My sister has a son. Her son is two.'],
  },
  {
    n: 21, id: 'my-day', t: 'My day', np: 'मेरो दिन', can: 'describe your daily routine in the right word order.', unit: 12,
    w: `wake up|ˌweɪk ˈʌp|verb|ब्युँझनु|I wake up at six.|म छ बजे ब्युँझन्छु।
wash|wɒʃ|verb|धुनु|She washes her face.|उनी अनुहार धुन्छिन्।
breakfast|ˈbrekfəst|noun|बिहानको खाजा|I eat breakfast at seven.|म सात बजे खाजा खान्छु।
start|stɑːt|verb|सुरु गर्नु|He starts work at nine.|उनी नौ बजे काम सुरु गर्छन्।
finish|ˈfɪnɪʃ|verb|सक्नु, सकिनु|I finish at five.|म पाँच बजे सक्छु।
study|ˈstʌdi|verb|पढ्नु, अध्ययन गर्नु|She studies English.|उनी अंग्रेजी पढ्छिन्।
sleep|sliːp|verb|सुत्नु|We sleep at ten.|हामी दस बजे सुत्छौँ।
early|ˈɜːli|adverb|सबेरै|He gets up early.|उनी सबेरै उठ्छन्।
evening|ˈiːvnɪŋ|noun|साँझ|In the evening I cook.|साँझ म खाना पकाउँछु।
every|ˈevri|word before a noun|हरेक|I work every day.|म हरेक दिन काम गर्छु।`,
    p: ['He works, she goes, it finishes', 'he, she, it सँग क्रियामा s थपिन्छ र त्यसका तीन ध्वनि हुन्छन्: works /s/, goes /z/, finishes /ɪz/।', `works|wɜːks|वअक्स: अन्त्य स्|वर्क
goes|ɡəʊz|गोउज़्: अन्त्य घाँटी थर्किने|गोस
FI·nish·es|ˈfɪnɪʃɪz|फिनिश्-इज़्: तीन भाग|फिनिस
BREAK·fast|ˈbrekfəst|ब्रेक्-फस्ट: पहिलो छोटो|ब्रेकफास्ट`],
    s: ['goes, watches, studies', 's थप्दा हिज्जे', '-o, -sh, -ch: -es · y → ies', 'go बाट goes, study बाट studies। तर play बाट plays किनकि y अघि स्वर छ।', `go + s|goes|gos|goies
study + s|studies|studys|studyes
finish + s|finishes|finishs|finishies
play + s|plays|plaies|playes`],
    g: ['The verb goes in the middle', 'क्रिया बीचमा', 'नेपाली: म चिया खान्छु (कर्ता, कर्म, क्रिया)। अंग्रेजी: I drink tea (कर्ता, क्रिया, कर्म)।', 'Subject + verb + object: I eat rice; he, she, it: add -s; Questions and “not” use do or does: Do you work? She doesn’t work'],
    cmp: ['I:S=म ~ eat:V=खान्छु ~ breakfast:O=बिहानको खाजा ~ at seven:M=सात बजे || म सात बजे बिहानको खाजा खान्छु।', 'She:S=उनी ~ studies:V=पढ्छिन् ~ English:O=अंग्रेजी || उनी अंग्रेजी पढ्छिन्।'],
    q: `Which one is right?|म भात खान्छु।|I eat rice. / I rice eat. / Eat I rice.|क्रिया कर्मभन्दा अगाडि।
She ___ at nine.|उनी नौ बजे सुरु गर्छिन्।|starts / start / starting|she सँग s।
___ you work on Sunday?|तपाईं आइतबार काम गर्नुहुन्छ?|Do / Are / Does|you सँग Do।
He ___ work at night.|उनी राति काम गर्दैनन्।|doesn’t / don’t / isn’t|he सँग doesn’t।`,
    d: ['What time do you start work?', 'तपाईं कति बजे काम सुरु गर्नुहुन्छ?', 'Omar and Maya talk about their day'],
    lines: `Omar: What time do you start work, Maya? = माया, तपाईं कति बजे काम सुरु गर्नुहुन्छ?
Maya: I start at seven. I wake up at five! = सात बजे। म पाँच बजे ब्युँझन्छु!
Omar: That’s early! Do you eat breakfast? = कति सबेरै! खाजा खानुहुन्छ?
Maya: Yes, I drink tea and eat eggs. = हजुर, चिया पिउँछु र अण्डा खान्छु।
Omar: And when do you finish? = अनि कति बजे सकिन्छ?
Maya: I finish at three. My husband finishes at six. = म तीन बजे सक्छु। मेरो श्रीमान् छ बजे।
Omar: Who cooks in the evening? = साँझ कसले पकाउँछ?
Maya: I cook, and he washes the plates. = म पकाउँछु, उहाँ भाँडा माझ्नुहुन्छ।`,
    dq: `When does Maya wake up?|माया कति बजे ब्युँझन्छिन्?|At five / At seven / At three
What does her husband do in the evening?|उनका श्रीमान् साँझ के गर्छन्?|He washes the plates / He cooks / He sleeps`,
    rw: ['Asha is a nurse. She wakes up at five. She starts work at six and finishes at two. In the evening she studies English. She sleeps at ten.', 'Write five sentences about your day, with times.', 'I wake up at six. I eat breakfast at seven. I start work at nine. I finish at five. I sleep at ten.'],
  },
  {
    n: 22, id: 'my-week', t: 'My week', np: 'मेरो हप्ता', can: 'say how often you do things, what you like, and agree a time to meet.', unit: 11,
    w: `week|wiːk|noun|हप्ता|I work five days a week.|म हप्तामा पाँच दिन काम गर्छु।
weekend|ˌwiːkˈend|noun|सप्ताहन्त|What do you do at the weekend?|सप्ताहन्तमा के गर्नुहुन्छ?
We(d)nesday|ˈwenzdeɪ|noun|बुधबार|I’m free on Wednesday.|म बुधबार फुर्सदमा छु।
market|ˈmɑːkɪt|noun|बजार|We go to the market on Saturday.|हामी शनिबार बजार जान्छौँ।
football|ˈfʊtbɔːl|noun|फुटबल|My son plays football.|मेरो छोरा फुटबल खेल्छ।
always|ˈɔːlweɪz|adverb|सधैँ|She always drinks tea.|उनी सधैँ चिया पिउँछिन्।
usually|ˈjuːʒuəli|adverb|प्रायः|I usually cook at home.|म प्रायः घरमै पकाउँछु।
of(t)en|ˈɒfən|adverb|अक्सर|He is often late.|उनी अक्सर ढिलो हुन्छन्।
never|ˈnevə|adverb|कहिल्यै … होइन|I never drink coffee.|म कहिल्यै कफी पिउँदिनँ।
free|friː|adjective|फुर्सद; सित्तैँ|Are you free on Friday?|शुक्रबार फुर्सद छ?`,
    p: ['Small weak words', '"What do you do?" मा पहिलो do कमजोर /də/ हुन्छ, दोस्रो do बलियो। सबै शब्द बराबर नभन्नुहोस्।', `WED·nes·day|ˈwenzdeɪ|वेन्ज़्-डेइ: पहिलो d मौन|वेड्-नेस्-डे
U·su·al·ly|ˈjuːʒuəli|यू-ज़ु-अ-लि: नरम ʒ|युजुअली
OF·ten|ˈɒfən|अफ्-अन: t प्रायः मौन|अफ्टेन
NE·ver|ˈnevə|नेभ्-अ: दाँत र ओठ|नेवर`],
    s: ['The seven days', 'सात दिन', 'capital letter: Monday, Tuesday, Wednesday…', 'दिनको नाम ठूलो अक्षरबाट सुरु हुन्छ। Wednesday मा d लेखिन्छ तर बोलिँदैन।', `बुधबार|Wednesday|Wensday|Wednsday
मङ्गलबार|Tuesday|Tusday|Teusday
बिहीबार|Thursday|Thersday|Tursday
शनिबार|Saturday|Saterday|Satarday`],
    g: ['How often, and when', 'कत्तिको र कहिले', 'always, often, never क्रियाको अगाडि आउँछन्, तर am / is / are को पछाडि। on + दिन, at + समय, in + बिहान / साँझ।', 'always, usually, often, never go before the verb; on Monday, at six, in the morning; I like cooking: like + -ing'],
    cmp: ['I:S=म ~ never:M=कहिल्यै ~ drink:V=पिउँदिनँ ~ coffee:O=कफी || म कहिल्यै कफी पिउँदिनँ।', 'We:S=हामी ~ go:V=जान्छौँ ~ to the market:M=बजार ~ on Saturday:M=शनिबार || हामी शनिबार बजार जान्छौँ।'],
    q: `See you ___ Friday.|शुक्रबार भेटौँला।|on / in / at|दिनको अगाडि on।
I ___ at home.|म प्रायः घरमा पकाउँछु।|usually cook / cook usually / usual cook|क्रियाको अगाडि usually।
She likes ___.|उनलाई पकाउन मन पर्छ।|cooking / cook / to cooking|like + -ing।
He ___ late.|उनी सधैँ ढिलो हुन्छन्।|is always / always is / always|is पछि always।`,
    d: ['Finding a time to meet', 'भेट्ने समय मिलाउँदै', 'Two friends on the phone'],
    lines: `Asha: Hi Maya! Are you free on Wednesday? = हाई माया! बुधबार फुर्सद छ?
Maya: Sorry, I always work on Wednesday. = माफ गर, म बुधबार सधैँ काम गर्छु।
Asha: What about the weekend? = सप्ताहन्त कस्तो छ?
Maya: I usually go to the market on Saturday morning. = शनिबार बिहान म प्रायः बजार जान्छु।
Asha: And in the afternoon? = अनि दिउँसो?
Maya: In the afternoon I’m free! = दिउँसो फुर्सद छ!
Asha: Great. Saturday at two, at the tea shop. = राम्रो। शनिबार दुई बजे, चिया पसलमा।`,
    dq: `When do they meet?|उनीहरू कहिले भेट्छन्?|On Saturday at two / On Wednesday at two / On Saturday morning
Why not on Wednesday?|बुधबार किन होइन?|Maya works / Asha works / The tea shop is closed`,
    rw: ['Monday to Friday: work. Wednesday evening: English class. Saturday morning: market. Saturday afternoon: football. Sunday: free.', 'Write a message to a friend. Say when you are free and ask to meet.', 'Hi Ram! I work on Saturday, but I’m free on Sunday. Do you want to meet at three?'],
  },
  {
    n: 23, id: 'food-and-shopping', t: 'Food and shopping', np: 'खाना र किनमेल', can: 'ask for something, ask the price and count money.', unit: 10,
    w: `bread|bred|noun|रोटी, पाउरोटी|Can I have some bread?|पाउरोटी दिनुहुन्छ?
vegetable|ˈvedʒtəbəl|noun|तरकारी|We need some vegetables.|हामीलाई तरकारी चाहिन्छ।
butter|ˈbʌtə|noun|मक्खन|There isn’t any butter.|मक्खन छैन।
apple|ˈæpəl|noun|स्याउ|How much are the apples?|स्याउ कति पर्छ?
thirteen|ˌθɜːˈtiːn|number|तेह्र|It’s thirteen dollars.|तेह्र डलर भयो।
thirty|ˈθɜːti|number|तीस|It’s thirty dollars.|तीस डलर भयो।
change|tʃeɪndʒ|noun|फिर्ता पैसा, खुद्रा|Here’s your change.|फिर्ता पैसा लिनुहोस्।
want|wɒnt|verb|चाहनु|I want two apples.|मलाई दुईवटा स्याउ चाहियो।
bottle|ˈbɒtəl|noun|बोतल|A bottle of water, please.|एक बोतल पानी दिनुहोस्।
kilo|ˈkiːləʊ|noun|किलो|A kilo of rice, please.|एक किलो चामल दिनुहोस्।`,
    p: ['thirTEEN or THIRty?', '-teen मा अन्त्य बलियो र लामो, -ty मा सुरु बलियो र अन्त्य छोटो। पैसा गन्दा यो फरक धेरै काम लाग्छ।', `thir·TEEN|ˌθɜːˈtiːn|थअ-टीन: अन्त्य लामो|थर्टिन (बराबर)
THIR·ty|ˈθɜːti|थअ-टि: अन्त्य छोटो|थर्टी
VEGE·ta·ble|ˈvedʒtəbəl|भेज्-ट-बल: तीन भाग|भेजिटेबल (चार भाग)
bread|bred|ब्रेड: छोटो ए|ब्रीड`],
    s: ['Double letters in food words', 'खानाका शब्दमा दोब्बर अक्षर', 'apple, butter, coffee, egg', 'छोटो स्वरपछि बीचको व्यञ्जन प्रायः दोब्बर हुन्छ।', `/ˈæpəl/|apple|aple|appel
/ˈbʌtə/|butter|buter|battar
/ˈkɒfi/|coffee|cofee|coffe
/ˈbɒtəl/|bottle|botle|bottel`],
    g: ['some, any, how much, how many', 'some, any, how much, how many', 'गन्न मिल्ने: apples (how many)। नगन्ने: rice, water (how much)। नकार र प्रश्नमा any।', 'How many apples? but How much rice?; some in a yes sentence, any with not and in questions; I’d like is more polite than I want'],
    cmp: ['I:S=मलाई ~ would like:V=चाहियो ~ a kilo of rice:O=एक किलो चामल || मलाई एक किलो चामल चाहियो।', 'We:S=हामीसँग ~ don’t have:V=छैन ~ any butter:O=मक्खन || हामीसँग मक्खन छैन।'],
    q: `How ___ apples do you want?|कतिवटा स्याउ चाहियो?|many / much / any|स्याउ गन्न मिल्छ: many।
How ___ milk is there?|कति दूध छ?|much / many / some|दूध नगन्ने: much।
We don’t have ___ bread.|हामीसँग पाउरोटी छैन।|any / some / a|नकारमा any।
What is polite in a shop?|पसलमा कुन नम्र हो?|I’d like some tea, please. / Give tea. / I want tea now.|I’d like = नम्र।`,
    d: ['At the corner shop', 'टोलको पसलमा', 'A small shop near the bus stop'],
    lines: `Shopkeeper: Hello. Can I help you? = नमस्ते। के चाहियो?
Maya: Yes, I’d like a kilo of rice and some vegetables, please. = हजुर, एक किलो चामल र अलिकति तरकारी दिनुहोस्।
Shopkeeper: Here you are. Anything else? = लिनुहोस्। अरू केही?
Maya: Do you have any bread? = पाउरोटी छ?
Shopkeeper: Sorry, there isn’t any bread. = माफ गर्नुहोस्, पाउरोटी छैन।
Maya: OK. How much is it? = ठीक छ। कति भयो?
Shopkeeper: Thirteen dollars, please. = तेह्र डलर।
Maya: Thirty? = तीस?
Shopkeeper: No, thirteen. One three. Here’s your change. = होइन, तेह्र। एक, तीन। फिर्ता लिनुहोस्।`,
    dq: `How much does Maya pay?|मायाले कति तिरिन्?|13 dollars / 30 dollars / 3 dollars
What does the shop not have?|पसलमा के छैन?|Bread / Rice / Vegetables`,
    rw: ['Menu. Rice and vegetables: 8 dollars. Fish and chips: 13 dollars. Egg and bread: 5 dollars. Tea: 2 dollars. Bottle of water: 1 dollar.', 'Write a shopping list with four things, then one polite order from the menu.', 'A kilo of apples, two bottles of milk, some butter, some bread. I’d like rice and vegetables, please.'],
  },
  {
    n: 24, id: 'my-home', t: 'My home', np: 'मेरो घर', can: 'say what is in a room and where it is.', unit: 11,
    w: `kitchen|ˈkɪtʃɪn|noun|भान्सा|The kitchen is small.|भान्सा सानो छ।
bedroom|ˈbedruːm|noun|सुत्ने कोठा|There are two bedrooms.|दुईवटा सुत्ने कोठा छन्।
window|ˈwɪndəʊ|noun|झ्याल|Open the window, please.|कृपया झ्याल खोल्नुहोस्।
fridge|frɪdʒ|noun|फ्रिज|The milk is in the fridge.|दूध फ्रिजमा छ।
table|ˈteɪbəl|noun|टेबल|The keys are on the table.|चाबी टेबलमाथि छन्।
under|ˈʌndə|preposition|मुनि|The bag is under the bed.|झोला खाटमुनि छ।
behind|bɪˈhaɪnd|preposition|पछाडि|The door is behind you.|ढोका तपाईंको पछाडि छ।
flat|flæt|noun|फ्ल्याट|I live in a small flat.|म सानो फ्ल्याटमा बस्छु।
bathroom|ˈbɑːθruːm|noun|नुहाउने कोठा|Where’s the bathroom?|नुहाउने कोठा कहाँ छ?
garden|ˈɡɑːdən|noun|बगैँचा|There’s a garden behind the house.|घरपछाडि बगैँचा छ।`,
    p: ['Two ways to say “the”', 'व्यञ्जन ध्वनिअघि the /ðə/, स्वर ध्वनिअघि /ði/ हुन्छ: the chair, the oven।', `KIT·chen|ˈkɪtʃɪn|किच्-इन: t छुट्टै नभन्ने|किटचेन
WIN·dow|ˈwɪndəʊ|विन्-डोउ: ओठ गोलो|भिन्डो
be·HIND|bɪˈhaɪnd|बि-हाइन्ड: दोस्रो बलियो|बिहिन्ड
BATH·room|ˈbɑːθruːm|बाथ्-रूम: th मा हावा|बाठरुम`],
    s: ['ch or tch?', 'ch कि tch?', 'short vowel + tch: kitchen, watch', 'छोटो स्वरपछि तुरुन्त /tʃ/ आए प्रायः tch, नत्र ch।', `/ˈkɪtʃɪn/|kitchen|kichen|kitchin
/wɒtʃ/|watch|wach|wotch
/tʃeə/|chair|tchair|chare
/frɪdʒ/|fridge|frige|frij`],
    g: ['There is and there are', 'त्यहाँ … छ / छन्', 'कोठामा के छ भन्दा "There is / There are" बाट सुरु गर्नुहोस्। पहिलो पटक a, दोस्रो पटक the।', 'There is + one, There are + many; first time a, next time the; in, on, under, behind come before the place'],
    cmp: ['There is:V=छ ~ a table:S=टेबल ~ in the kitchen:M=भान्सामा || भान्सामा टेबल छ।', 'The bag:S=झोला ~ is:V=छ ~ under the bed:M=खाटमुनि || झोला खाटमुनि छ।'],
    q: `___ two chairs in the room.|कोठामा दुईवटा कुर्सी छन्।|There are / There is / They are|धेरै भए There are।
The milk is ___ the fridge.|दूध फ्रिजमा छ।|in / on / at|भित्र: in।
There’s a garden. ___ garden is big.|बगैँचा छ। बगैँचा ठूलो छ।|The / A / An|दोस्रो पटक: The।
Which one is right?|झोला टेबलमुनि छ।|The bag is under the table. / The bag is the table under. / Under is the bag table.|under ठाउँको अगाडि आउँछ।`,
    d: ['Looking round a new flat', 'नयाँ फ्ल्याट हेर्दै', 'Maya visits a flat to rent'],
    lines: `Agent: Come in. This is the kitchen. = भित्र आउनुहोस्। यो भान्सा हो।
Maya: It’s nice. Is there a fridge? = राम्रो छ। फ्रिज छ?
Agent: Yes, there’s a new fridge behind the door. = छ, ढोकापछाडि नयाँ फ्रिज छ।
Maya: How many bedrooms are there? = सुत्ने कोठा कतिवटा छन्?
Agent: There are two bedrooms and one bathroom. = दुईवटा सुत्ने कोठा र एउटा नुहाउने कोठा।
Maya: And is there a garden? = अनि बगैँचा छ?
Agent: No, but there’s a big window. Look! = छैन, तर ठूलो झ्याल छ। हेर्नुहोस्!`,
    dq: `Where is the fridge?|फ्रिज कहाँ छ?|Behind the door / Under the window / In the bedroom
What does the flat not have?|फ्ल्याटमा के छैन?|A garden / A bathroom / A window`,
    rw: ['Room to rent. There is a bed, a table and two chairs. There is a big window. The bathroom is near the room. There isn’t a kitchen.', 'Write four sentences about your own room.', 'There is a bed in my room. There are two windows. My table is near the door. My bag is under the bed.'],
  },
  {
    n: 25, id: 'my-town', t: 'My town', np: 'मेरो सहर', can: 'ask the way and follow or give simple directions.', unit: 7,
    w: `hospital|ˈhɒspɪtəl|noun|अस्पताल|The hospital is near the park.|अस्पताल पार्कको नजिक छ।
bus stop|ˈbʌs stɒp|noun|बस बिसौनी|Wait at the bus stop.|बस बिसौनीमा पर्खनुहोस्।
bridge|brɪdʒ|noun|पुल|Go over the bridge.|पुल पार गर्नुहोस्।
corner|ˈkɔːnə|noun|कुना, मोड|The shop is on the corner.|पसल मोडमा छ।
opposite|ˈɒpəzɪt|preposition|सामुन्ने, अर्कोपट्टि|The bank is opposite the school.|बैंक विद्यालयको सामुन्ने छ।
between|bɪˈtwiːn|preposition|(दुईको) बीचमा|It’s between the bank and the shop.|यो बैंक र पसलको बीचमा छ।
next to|ˈnekst tə|preposition|छेउमा|The café is next to the hotel.|क्याफे होटलको छेउमा छ।
cross|krɒs|verb|पार गर्नु|Cross the road here.|यहाँ सडक पार गर्नुहोस्।
minute|ˈmɪnɪt|noun|मिनेट|It’s five minutes from here.|यहाँबाट पाँच मिनेट हो।
walk|wɔːk|verb|हिँड्नु|I walk to work.|म काममा हिँडेर जान्छु।`,
    p: ['No extra इ before st and str', 'stop, street, straight, school: अगाडि इ नराख्नुहोस्। पहिले /s/ मात्र तान्नुहोस्: ssss-top।', `street|striːt|स्स्-ट्रीट|इस्ट्रिट
HO·spi·tal|ˈhɒspɪtəl|हस्-पि-टल: पहिलो बलियो|होस्पिटाल
OP·po·site|ˈɒpəzɪt|अप्-अ-ज़िट|अपोजिट
walk|wɔːk|वोक: l मौन|वाल्क`],
    s: ['ou and ow', 'ou र ow', 'house, out · town, now · slow', 'आउ को ध्वनि ou वा ow ले लेखिन्छ। तर slow, snow मा ow को ध्वनि /əʊ/ हुन्छ।', `/taʊn/|town|toun|twon
/haʊs/|house|hows|hous
/sləʊ/|slow|slou|slo
/brɪdʒ/|bridge|brige|bridg`],
    g: ['Go, don’t go, next to', 'जानुहोस्, नजानुहोस्, छेउमा', 'आदेश दिँदा क्रियाबाट सुरु, रोक्दा Don’t। the bank भन्छौँ, तर at home र at work मा the हुँदैन।', 'Go straight on; Don’t cross here; next to, opposite, between + the place; the bank, but at home, at work'],
    cmp: ['The bank:S=बैंक ~ is:V=छ ~ opposite the school:M=विद्यालयको सामुन्ने || बैंक विद्यालयको सामुन्ने छ।', 'Don’t cross:V=पार नगर्नुहोस् ~ the road:O=सडक ~ here:M=यहाँ || यहाँ सडक पार नगर्नुहोस्।'],
    q: `The café is ___ the bank and the shop.|क्याफे बैंक र पसलको बीचमा छ।|between / next / opposite to|दुईको बीचमा: between।
___ cross here!|यहाँ पार नगर्नुहोस्!|Don’t / Not / No|रोक्दा Don’t।
I’m ___ home.|म घरमा छु।|at / at the / in the|at home मा the छैन।
It’s next ___ the hotel.|होटलको छेउमा छ।|to / of / the|next to।`,
    d: ['The way to the hospital', 'अस्पताल जाने बाटो', 'On a busy street'],
    lines: `Maya: Excuse me, how do I get to the hospital? = माफ गर्नुहोस्, अस्पताल कसरी जाने?
Woman: Go straight on and cross the bridge. = सिधा जानुहोस् र पुल पार गर्नुहोस्।
Maya: OK, cross the bridge. = ठीक छ, पुल पार गर्ने।
Woman: Then turn left at the corner. It’s opposite the park. = अनि मोडमा बायाँ मोडिनुहोस्। पार्कको सामुन्ने छ।
Maya: Can I walk? = हिँडेर जान सकिन्छ?
Woman: Yes, it’s ten minutes. Or there’s a bus stop next to the bank. = सकिन्छ, दस मिनेट लाग्छ। नत्र बैंकको छेउमा बस बिसौनी छ।
Maya: Thank you very much. = धेरै धन्यवाद।`,
    dq: `Where is the hospital?|अस्पताल कहाँ छ?|Opposite the park / Next to the bank / On the bridge
How long is the walk?|हिँड्न कति लाग्छ?|Ten minutes / Two minutes / Twenty minutes`,
    rw: ['From the bus stop, go straight on. Cross the road at the bank. Don’t turn left. Turn right. My house is between the school and the shop.', 'Write directions from a bus stop to your home.', 'Go straight on. Turn left at the corner. Cross the bridge. My house is opposite the school.'],
  },
  {
    n: 26, id: 'what-are-you-doing', t: 'What are you doing?', np: 'के गर्दै हुनुहुन्छ?', can: 'say what is happening right now.', unit: 7,
    w: `talk|tɔːk|verb|कुरा गर्नु|She’s talking to her mother.|उनी आमासँग कुरा गर्दै छिन्।
laugh|lɑːf|verb|हाँस्नु|Why are you laughing?|किन हाँस्दै हुनुहुन्छ?
drive|draɪv|verb|(गाडी) चलाउनु|He’s driving now.|उनी अहिले गाडी चलाउँदै छन्।
wear|weə|verb|लगाउनु|She’s wearing a red shirt.|उनी रातो कमिज लगाइरहेकी छिन्।
clean|kliːn|verb|सफा गर्नु|I’m cleaning the kitchen.|म भान्सा सफा गर्दै छु।
rain|reɪn|verb, noun|पानी पर्नु; पानी|It’s raining.|पानी परिरहेको छ।
listen|ˈlɪsən|verb|सुन्नु|Are you listening?|सुन्दै हुनुहुन्छ?
watch TV|ˌwɒtʃ tiːˈviː|verb|टिभी हेर्नु|They’re watching TV.|उनीहरू टिभी हेर्दै छन्।
now|naʊ|adverb|अहिले|I’m working now.|म अहिले काम गर्दै छु।
call|kɔːl|verb|फोन गर्नु; बोलाउनु|Can I call you later?|पछि फोन गरौँ?`,
    p: ['-ing with no hard g', 'अन्त्यको -ing मा /ŋ/ मात्र हुन्छ। "कुकिङ्ग" होइन, "कुकिङ"।', `COOK·ing|ˈkʊkɪŋ|कुक्-इङ|कुकिङ्ग
DRI·ving|ˈdraɪvɪŋ|ड्राइभ्-इङ|ड्राइबिङ्ग
LIS·ten·ing|ˈlɪsənɪŋ|लिस्-न्-इङ: t मौन|लिस्टेनिङ्ग
laugh|lɑːf|लाफ्: gh को ध्वनि /f/|लाघ`],
    s: ['Adding -ing', '-ing थप्ने', 'make → making · sit → sitting · study → studying', 'अन्त्यको मौन e हट्छ। छोटो स्वर + एक व्यञ्जन भए दोब्बर हुन्छ। y फेरिँदैन।', `make + ing|making|makeing|makking
sit + ing|sitting|siting|siteing
study + ing|studying|studing|studiing
drive + ing|driving|driveing|drivving`],
    g: ['Right now: am, is, are + -ing', 'अहिले भइरहेको कुरा', 'अहिले: I’m cooking (पकाउँदै छु)। सधैँ: I cook every day (पकाउँछु)। am / is / are छुटाउन मिल्दैन।', 'am, is, are + verb-ing for now; Simple present for every day; know, like and want do not take -ing'],
    cmp: ['I:S=म ~ am cooking:V=पकाउँदै छु ~ rice:O=भात ~ now:M=अहिले || म अहिले भात पकाउँदै छु।', 'They:S=उनीहरू ~ are watching:V=हेर्दै छन् ~ TV:O=टिभी || उनीहरू टिभी हेर्दै छन्।'],
    q: `She ___ now.|उनी अहिले सुत्दै छिन्।|is sleeping / sleeping / sleeps|now सँग is + -ing।
I ___ tea every day.|म हरेक दिन चिया पिउँछु।|drink / am drinking / drinking|every day: साधारण वर्तमान।
What ___ you doing?|के गर्दै हुनुहुन्छ?|are / do / is|you + are + doing।
I ___ the answer.|मलाई उत्तर थाहा छ।|know / am knowing / knowing|know मा -ing लाग्दैन।`,
    d: ['A phone call with a friend', 'साथीसँग फोन', 'Asha calls Maya on Sunday'],
    lines: `Asha: Hi Maya! What are you doing? = हाई माया! के गर्दै छौ?
Maya: I’m cooking. What are you doing? = म पकाउँदै छु। तिमी के गर्दै छौ?
Asha: I’m watching TV. It’s raining here. = टिभी हेर्दै छु। यहाँ पानी परिरहेको छ।
Maya: Here too. The children are laughing. Can you hear them? = यहाँ पनि। केटाकेटी हाँस्दै छन्। सुन्यौ?
Asha: Yes! And your husband? = सुनेँ! अनि तिम्रो श्रीमान्?
Maya: He’s driving home. Can I call you later? = उहाँ घर आउँदै हुनुहुन्छ। पछि फोन गरौँ?
Asha: Sure. Talk to you later! = हुन्छ। पछि कुरा गरौँला!`,
    dq: `What is Maya doing?|माया के गर्दै छिन्?|Cooking / Watching TV / Driving
How is the weather?|मौसम कस्तो छ?|It’s raining / It’s hot / It’s sunny`,
    rw: ['Hi! I’m on the bus. It’s raining. / Are you working now? / I’m not at home. I’m eating at the café.', 'Write a message: where you are and what you are doing now.', 'Hi Asha! I’m at home. I’m drinking tea and listening to music.'],
  },
  {
    n: 27, id: 'i-can-help', t: 'I can help', np: 'म मद्दत गर्न सक्छु', can: 'say what you can do, ask permission and offer help.', unit: 11,
    w: `swim|swɪm|verb|पौडी खेल्नु|I can’t swim.|मलाई पौडी आउँदैन।
lift|lɪft|verb|उचाल्नु|Can you lift this box?|यो बाकस उचाल्न सक्नुहुन्छ?
carry|ˈkæri|verb|बोक्नु|I can carry your bag.|म तपाईंको झोला बोक्न सक्छु।
head|hed|noun|टाउको|My head hurts.|मेरो टाउको दुख्यो।
shoulder|ˈʃəʊldə|noun|काँध|His shoulder is bad.|उनको काँध दुखेको छ।
hurt|hɜːt|verb|दुख्नु|Does your knee hurt?|तपाईंको घुँडा दुख्छ?
open|ˈəʊpən|verb|खोल्नु|Can you open the door?|ढोका खोल्न सक्नुहुन्छ?
park|pɑːk|verb, noun|गाडी रोक्नु; पार्क|You can’t park here.|यहाँ गाडी रोक्न पाइँदैन।
speak|spiːk|verb|बोल्नु|She can speak English.|उनी अंग्रेजी बोल्न सक्छिन्।
them|ðem|pronoun|उनीहरूलाई|Can you help them?|उनीहरूलाई मद्दत गर्न सक्नुहुन्छ?`,
    p: ['can and can’t', 'वाक्यको बीचमा can कमजोर /kən/ हुन्छ, can’t बलियो र लामो /kɑːnt/। यही फरकले अर्थ उल्टिन्छ।', `can’t|kɑːnt|कान्ट: लामो आ|क्यान (can)
SHOUL·der|ˈʃəʊldə|शोउल्-ड: ओठ अगाडि|सोल्डर
CA·rry|ˈkæri|क्यार्-इ|क्यारी
head|hed|हेड: छोटो|हीड (heed)`],
    s: ['ea two ways', 'ea का दुई ध्वनि', 'head, bread /e/ · clean, speak /iː/', 'ea प्रायः लामो ई हुन्छ, तर head र bread मा छोटो ए।', `/hed/|head|hed|haed
/spiːk/|speak|speek|speke
/kliːn/|clean|cleen|clene
/ˈʃəʊldə/|shoulder|sholder|soulder`],
    g: ['can + verb', 'can + क्रिया', 'can पछि क्रिया सधैँ साधारण रूपमा: She can swim, "can swims" होइन। "लाई" का लागि me, him, her, us, them।', 'can + plain verb, for every person; Can I…? asks permission; me, him, her, us, them come after the verb'],
    cmp: ['I:S=म ~ can help:V=मद्दत गर्न सक्छु ~ you:O=तपाईंलाई || म तपाईंलाई मद्दत गर्न सक्छु।', 'She:S=उनी ~ can speak:V=बोल्न सक्छिन् ~ English:O=अंग्रेजी || उनी अंग्रेजी बोल्न सक्छिन्।'],
    q: `He can ___ well.|उनी राम्रोसँग पौडी खेल्न सक्छन्।|swim / swims / to swim|can पछि साधारण क्रिया।
Can you help ___?|मलाई मद्दत गर्नुहुन्छ?|me / I / my|क्रियापछि me।
You ___ park here. It’s a hospital door.|यहाँ गाडी रोक्न पाइँदैन।|can’t / can / not can|अनुमति छैन: can’t।
___ I open the window?|झ्याल खोलूँ?|Can / Am / Do|अनुमति माग्दा Can I।`,
    d: ['Helping someone at the clinic', 'क्लिनिकमा मद्दत गर्दै', 'At the clinic door'],
    lines: `Nurse: Hello. Can I help you? = नमस्ते। के मद्दत गरूँ?
Man: Yes, please. My knee hurts. I can’t walk well. = हजुर। मेरो घुँडा दुख्छ। राम्रोसँग हिँड्न सक्दिनँ।
Nurse: Can you sit here? I can carry your bag. = यहाँ बस्न सक्नुहुन्छ? म झोला बोक्छु।
Man: Thank you. My shoulder hurts too. = धन्यवाद। मेरो काँध पनि दुख्छ।
Nurse: Can you lift your arm? = हात उचाल्न सक्नुहुन्छ?
Man: Yes, I can. But it hurts. = सक्छु। तर दुख्छ।
Nurse: OK. The doctor can see you now. = ठीक छ। अब डाक्टरले हेर्नुहुन्छ।`,
    dq: `What can’t the man do well?|ती मानिस के राम्रोसँग गर्न सक्दैनन्?|Walk / Lift his arm / Speak
What does the nurse carry?|नर्सले के बोक्छिन्?|His bag / A box / The chair`,
    rw: ['You can’t park here. / Please don’t run. / You can wait in this room. / Can you close the door, please?', 'Write three rules for a kitchen. Use can, can’t and don’t.', 'You can’t smoke here. Don’t run. You can drink the water in the fridge.'],
  },
  {
    n: 28, id: 'where-were-you', t: 'Where were you?', np: 'तपाईं कहाँ हुनुहुन्थ्यो?', can: 'say where you were and what it was like.', unit: 11,
    w: `yesterday|ˈjestədeɪ|adverb|हिजो|I was at home yesterday.|हिजो म घरमा थिएँ।
last ni(gh)t|ˌlɑːst ˈnaɪt|adverb|हिजो राति|It was cold last night.|हिजो राति जाडो थियो।
tired|ˈtaɪəd|adjective|थाकेको|We were tired.|हामी थाकेका थियौँ।
hungry|ˈhʌŋɡri|adjective|भोकाएको|The children were hungry.|केटाकेटी भोकाएका थिए।
party|ˈpɑːti|noun|भोज, पार्टी|The party was great.|पार्टी राम्रो थियो।
cold|kəʊld|adjective|जाडो, चिसो|The water was cold.|पानी चिसो थियो।
great|ɡreɪt|adjective|धेरै राम्रो|It was a great day.|त्यो धेरै राम्रो दिन थियो।
people|ˈpiːpəl|noun (plural)|मानिसहरू|There were many people.|धेरै मानिस थिए।
ill|ɪl|adjective|बिरामी|My son was ill.|मेरो छोरा बिरामी थियो।
noisy|ˈnɔɪzi|adjective|हल्ला हुने|The street was noisy.|सडकमा हल्ला थियो।`,
    p: ['Weak was and were', 'वाक्यको बीचमा was कमजोर /wəz/, were /wə/ हुन्छ। wasn’t र weren’t बलियो हुन्छन्।', `YES·ter·day|ˈjestədeɪ|येस्-ट-डेइ|यस्टर्डे
HUN·gry|ˈhʌŋɡri|हङ्-ग्रि: पहिलो बलियो|हङ्गरी
TI·red|ˈtaɪəd|टाय-अड|टायर्ड
PEO·ple|ˈpiːpəl|पी-पल: o मौन|पिपुल`],
    s: ['where, were and we’re', 'where, were र we’re', 'where? = place · were = past · we’re = we are', 'तीनै उस्तै देखिन्छन् तर अर्थ फरक। where मा कहाँ, were मा थिए, we’re मा हामी … छौँ।', `कहाँ?|where|were|we’re
(तपाईं) … हुनुहुन्थ्यो|were|where|we’re
हामी … छौँ|we’re|were|where
/ˈhʌŋɡri/|hungry|hungary|hangry`],
    g: ['was and were', 'थियो, थिए, थिएँ', 'I, he, she, it सँग was; you, we, they सँग were। प्रश्नमा अगाडि: Were you at home?', 'I, he, she, it was; you, we, they were; There was one, there were many; Question: Were you at home?'],
    cmp: ['I:S=म ~ was:V=थिएँ ~ at home:M=घरमा ~ yesterday:M=हिजो || हिजो म घरमा थिएँ।', 'The children:S=केटाकेटी ~ were:V=थिए ~ hungry:O=भोकाएका || केटाकेटी भोकाएका थिए।'],
    q: `We ___ tired last night.|हिजो राति हामी थाकेका थियौँ।|were / was / are|we + were।
___ you at the party?|तपाईं पार्टीमा हुनुहुन्थ्यो?|Were / Was / Are|you + Were।
There ___ many people.|धेरै मानिस थिए।|were / was / is|धेरै: there were।
She ___ at work yesterday.|हिजो उनी काममा थिइनन्।|wasn’t / weren’t / isn’t|she + wasn’t।`,
    d: ['I called you last night', 'हिजो राति फोन गरेकी थिएँ', 'Asha calls Maya'],
    lines: `Asha: I called you last night. Where were you? = हिजो राति फोन गरेकी थिएँ। कहाँ थियौ?
Maya: Sorry! I was at a party. = माफ गर! म पार्टीमा थिएँ।
Asha: Oh! How was it? = ओहो! कस्तो थियो?
Maya: It was great, but it was noisy. There were fifty people! = राम्रो थियो, तर हल्ला थियो। पचास जना थिए!
Asha: Was your husband there? = तिम्रो श्रीमान् पनि हुनुहुन्थ्यो?
Maya: No, he wasn’t. He was ill. = हुनुहुन्नथ्यो। बिरामी हुनुहुन्थ्यो।
Asha: Oh no. Is he OK now? = ओहो। अहिले ठीक हुनुहुन्छ?
Maya: Yes, he was only tired. = छ, थकाइ मात्र रहेछ।`,
    dq: `Where was Maya last night?|हिजो राति माया कहाँ थिइन्?|At a party / At home / At work
Why wasn’t her husband there?|उनका श्रीमान् किन थिएनन्?|He was ill / He was busy / He was late`,
    rw: ['Yesterday was a long day. I was at work from seven to six. It was hot and I was tired. In the evening we were at my mother’s house. The food was great.', 'Write four sentences about where you were yesterday.', 'I was at home in the morning. It was cold. In the afternoon I was at the market. There were many people.'],
  },
  {
    n: 29, id: 'review-first-english', t: 'Review: First English', np: 'पुनरावलोकन: पहिलो अंग्रेजी', can: 'talk for a minute about yourself, your family and your day.', unit: 12, review: true,
    w: `about|əˈbaʊt|preposition|बारेमा|Tell me about your family.|आफ्नो परिवारको बारेमा भन्नुहोस्।
together|təˈɡeðə|adverb|सँगै|We eat together.|हामी सँगै खान्छौँ।
because|bɪˈkɒz|joining word|किनभने|I’m happy because it’s Friday.|म खुसी छु किनभने आज शुक्रबार हो।
school|skuːl|noun|विद्यालय|My son is at school.|मेरो छोरा विद्यालयमा छ।
hotel|həʊˈtel|noun|होटल|I work in a hotel.|म होटलमा काम गर्छु।
favourite|ˈfeɪvərɪt|adjective|सबैभन्दा मनपर्ने|My favourite day is Saturday.|मेरो मनपर्ने दिन शनिबार हो।
visit|ˈvɪzɪt|verb|भेट्न जानु|We visit my mother on Sunday.|आइतबार हामी आमालाई भेट्न जान्छौँ।
story|ˈstɔːri|noun|कथा|It’s a short story.|यो छोटो कथा हो।
message|ˈmesɪdʒ|noun|सन्देश|There’s a message for you.|तपाईंका लागि सन्देश छ।
question|ˈkwestʃən|noun|प्रश्न|I have a question.|मेरो एउटा प्रश्न छ।`,
    p: ['Endings and pairs', 'अन्त्यको -s र -ing स्पष्ट भन्नुहोस्। v/w र s/ʃ को फरक फेरि जाँच्नुहोस्।', `VI·sit|ˈvɪzɪt|भिज़्-इट: दाँत र ओठ|विजिट
to·GE·ther|təˈɡeðə|ट-गेद़्-अ: बीच बलियो|टुगेदर
QUES·tion|ˈkwestʃən|क्वेस्-चन|क्वेसन
ho·TEL|həʊˈtel|होउ-टेल: अन्त्य बलियो|HOtel`],
    s: ['Mixed endings', 'मिश्रित अभ्यास', '-s, -es, -ies, -ing', 'पाठ १७ देखि २८ सम्मका हिज्जे नियम मिसाइएका छन्।', `watch, he…|watches|watchs|watchies
study, she…|studies|studys|studyes
write + ing|writing|writeing|writting
/ˈfeɪvərɪt/|favourite|favrit|faverite`],
    g: ['One story, all the patterns', 'एउटै कथामा सबै ढाँचा', 'अहिले: am / is / are वा -ing। सधैँ: साधारण क्रिया। बितेको: was / were। सक्ने: can।', 'Every day: I work; Now: I’m working; Past: I was at work; Ability: I can work'],
    cmp: ['We:S=हामी ~ eat:V=खान्छौँ ~ dinner:O=बेलुकाको खाना ~ together:M=सँगै || हामी बेलुकाको खाना सँगै खान्छौँ।', 'My son:S=मेरो छोरा ~ is playing:V=खेल्दै छ ~ football:O=फुटबल || मेरो छोरा फुटबल खेल्दै छ।'],
    q: `He ___ in a hotel. He’s a cook.|उनी होटलमा काम गर्छन्।|works / work / is work|he + s।
Look! They ___ football.|हेर! उनीहरू फुटबल खेल्दै छन्।|are playing / play / playing|अहिले: are playing।
I ___ ill last week.|गत हप्ता म बिरामी थिएँ।|was / were / am|I + was।
___ she speak English?|उनी अंग्रेजी बोल्न सक्छिन्?|Can / Is / Are|क्षमता: Can।`,
    d: ['Tell me about you', 'आफ्नो बारेमा भन्नुहोस्', 'An English class'],
    lines: `Teacher: Tell me about you, Maya. = माया, आफ्नो बारेमा भन्नुहोस्।
Maya: I’m Maya. I’m from Nepal and I’m a nurse. = म माया हुँ। म नेपालबाट हुँ र म नर्स हुँ।
Teacher: Do you have a family here? = यहाँ परिवार छ?
Maya: Yes, my husband and my son. My son is at school now. = छ, श्रीमान् र छोरा। छोरा अहिले विद्यालयमा छ।
Teacher: What do you do at the weekend? = सप्ताहन्तमा के गर्नुहुन्छ?
Maya: We visit friends and we cook together. = हामी साथीहरू भेट्न जान्छौँ र सँगै पकाउँछौँ।
Teacher: And where were you last weekend? = अनि गत सप्ताहन्त कहाँ हुनुहुन्थ्यो?
Maya: We were at a party. It was great! = हामी पार्टीमा थियौँ। रमाइलो थियो!`,
    dq: `Where is Maya’s son now?|मायाको छोरा अहिले कहाँ छ?|At school / At home / At a party
What do they do at the weekend?|उनीहरू सप्ताहन्तमा के गर्छन्?|Visit friends and cook / Work in a hotel / Play football`,
    rw: ['Message: Hi Maya, this is Asha. I’m at the bus stop, but the bus is late. It’s cold! Can you wait for me at the café? See you at three.', 'Answer Asha’s message, then write four sentences about your family.', 'Hi Asha! That’s OK. I can wait. I have a small family. My wife is a teacher. We have a son. He was ill, but he’s fine now.'],
  },
];
