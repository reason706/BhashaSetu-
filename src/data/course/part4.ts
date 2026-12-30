import type { LessonSeed } from './build';

// Part 4 (B1): Independent English. The new lessons between lectures 1-4 of the original course.
export const PART_4: LessonSeed[] = [
  {
    n: 43, id: 'how-long-have-you-lived-here', t: 'How long have you lived here?', np: 'यहाँ बसेको कति भयो?', can: 'talk about life up to now with for, since, already and yet.', unit: 11,
    w: `community|kəˈmjuːnəti|noun|समुदाय|There’s a big Nepali community here.|यहाँ ठूलो नेपाली समुदाय छ।
nei(gh)bourhood|ˈneɪbəhʊd|noun|टोल, छिमेक|It’s a friendly neighbourhood.|यो मिलनसार टोल हो।
recently|ˈriːsəntli|adverb|हालै|I’ve recently changed jobs.|मैले हालै जागिर फेरेको छु।
apply|əˈplaɪ|verb|निवेदन दिनु|She has applied for a visa.|उनले भिसाका लागि निवेदन दिएकी छिन्।
improve|ɪmˈpruːv|verb|सुधार्नु, सुध्रिनु|My English has improved.|मेरो अंग्रेजी सुध्रिएको छ।
decision|dɪˈsɪʒən|noun|निर्णय|It was a hard decision.|त्यो गाह्रो निर्णय थियो।
settle in|ˌsetəl ˈɪn|phrasal verb|नयाँ ठाउँमा जम्नु|We’ve settled in well.|हामी राम्रोसँग जमेका छौँ।
catch up|ˌkætʃ ˈʌp|phrasal verb|(धेरैपछि) कुरा गर्नु; भेट्टाउनु|Let’s catch up over tea.|चिया खाँदै कुराकानी गरौँ।
grow up|ˌɡrəʊ ˈʌp|phrasal verb|हुर्कनु|I grew up in Dharan.|म धरानमा हुर्केँ।
already|ɔːlˈredi|adverb|पहिले नै|I’ve already eaten.|मैले खाइसकेँ।`,
    p: ['Weak been and for', '"I’ve been here for a year" मा been /bɪn/ र for /fə/ छोटो हुन्छ। here र year मात्र बलियो।', `com·MU·ni·ty|kəˈmjuːnəti|क-म्यू-न-टि: दोस्रो बलियो|COMmunity
de·CI·sion|dɪˈsɪʒən|डि-सिज़्-अन: नरम ʒ|डिसिजन (कडा ज)
RE·cent·ly|ˈriːsəntli|री-सन्ट्-लि|रिसेन्टली
im·PROVE|ɪmˈpruːv|इम्-प्रूभ्: अन्त्य /v/|इम्प्रुब`],
    s: ['-tion or -sion?', '-tion कि -sion?', 'station /ʃən/ · decision /ʒən/', '-tion सधैँ शन; स्वरपछि -sion प्रायः नरम ज़न।', `decide → noun|decision|decition|dicision
inform → noun|information|informasion|infomation
invite → noun|invitation|invitasion|invitetion
discuss → noun|discussion|discusion|discution`],
    g: ['for, since, already, yet', 'for, since, already, yet', 'विगतमा सुरु भई अहिलेसम्म चलिरहेको: have + तेस्रो रूप। for = कति समय, since = कहिलेदेखि। yet प्रश्न र नकारको अन्त्यमा।', 'for + how long: for two years; since + start: since 2022; already before the third form, yet at the end; I’ve been living here shows it is still going on'],
    cmp: ['I:S=म ~ have lived:V=बसेको छु ~ here:M=यहाँ ~ for two years:M=दुई वर्षदेखि || म यहाँ दुई वर्षदेखि बसेको छु।', 'We:S=हामीले ~ haven’t found:V=भेट्टाएका छैनौँ ~ a flat:O=फ्ल्याट ~ yet:M=अझै || हामीले अझै फ्ल्याट भेट्टाएका छैनौँ।'],
    q: `I’ve lived here ___ 2021.|म २०२१ देखि यहाँ बस्छु।|since / for / from|सुरुको समय: since।
She’s worked there ___ six months.|उनले छ महिनादेखि त्यहाँ काम गरेकी छिन्।|for / since / in|अवधि: for।
Have you eaten ___?|खाना खाइसक्नुभयो?|yet / already not / since|प्रश्नको अन्त्यमा yet।
How long ___ each other?|एकअर्कालाई चिनेको कति भयो?|have you known / do you know / are you knowing|अहिलेसम्म चलिरहेको: have known।`,
    d: ['Catching up with an old friend', 'पुरानो साथीसँग भेट', 'Two school friends meet by chance'],
    lines: `Bina: Maya? Is that you? I haven’t seen you for ten years! = माया? तिमी हौ? दस वर्षदेखि देखेकी थिइनँ!
Maya: Bina! How long have you lived here? = बिना! यहाँ बसेको कति भयो?
Bina: Since 2022. And you? = २०२२ देखि। अनि तिमी?
Maya: We’ve been here for three years. We’ve settled in well. = तीन वर्षदेखि। राम्रोसँग जमेका छौँ।
Bina: Have you found a job yet? = जागिर पाइसक्यौ?
Maya: Yes, I’ve just started at the city hospital. What about you? = पाएँ, भर्खरै सिटी अस्पतालमा सुरु गरेँ। तिमी?
Bina: I’ve already applied for ten jobs, but nothing yet. = दसवटा जागिरमा निवेदन दिइसकेँ, तर अहिलेसम्म केही छैन।
Maya: Don’t give up. Let’s catch up properly at the weekend. = हरेस नखाऊ। सप्ताहन्तमा राम्रोसँग कुरा गरौँ।`,
    dq: `How long has Maya lived there?|माया त्यहाँ बसेको कति भयो?|For three years / For ten years / Since 2022
Has Bina found a job?|बिनाले जागिर पाइन्?|Not yet / Yes, at the hospital / Yes, recently`,
    rw: ['Dear Sunil, I’ve been in Melbourne since May. I’ve already made some friends, but I haven’t got used to the food yet! I’ve been working in a bakery for two months. My English has improved a lot, but people still speak too fast. How long have you had your new shop? Write soon, Deepa', 'Write a reply to Deepa. Use for, since, already and yet.', 'Dear Deepa, it was great to hear from you! I’ve had the shop since January. I’ve already found some good customers, but I haven’t made much money yet. My brother has been helping me for a month. Have you visited the sea yet? Don’t worry about the food, you can cook dal bhat at home. Take care, Sunil'],
  },
  {
    n: 45, id: 'if-it-rains', t: 'If it rains…', np: 'यदि पानी पर्‍यो भने…', can: 'talk about rules, offers and likely results.', unit: 12,
    w: `warning|ˈwɔːnɪŋ|noun|चेतावनी|There was a storm warning.|आँधीको चेतावनी थियो।
fine|faɪn|noun|जरिवाना|You’ll get a fine.|तपाईंलाई जरिवाना हुन्छ।
allow|əˈlaʊ|verb|अनुमति दिनु|Pets aren’t allowed.|घरपालुवा जनावर राख्न पाइँदैन।
refuse|rɪˈfjuːz|verb|अस्वीकार गर्नु|He refused to pay.|उनले तिर्न मानेनन्।
unless|ənˈles|joining word|नभएसम्म, नगरे|Don’t call unless it’s urgent.|जरुरी नभई फोन नगर्नुहोस्।
rule|ruːl|noun|नियम|The rules are on the wall.|नियम भित्तामा छन्।
keep down|ˌkiːp ˈdaʊn|phrasal verb|कम राख्नु|Keep the noise down, please.|कृपया हल्ला कम गर्नुहोस्।
let in|ˌlet ˈɪn|phrasal verb|भित्र पस्न दिनु|He let me in.|उनले मलाई भित्र पस्न दिए।
tidy up|ˌtaɪdi ˈʌp|phrasal verb|मिलाउनु|Tidy up after you cook.|पकाएपछि मिलाउनुहोस्।
rubbish|ˈrʌbɪʃ|noun|फोहोर|Take the rubbish out on Monday.|सोमबार फोहोर बाहिर राख्नुहोस्।`,
    p: ['Up at the comma, down at the end', 'If वाक्यमा अल्पविराममा स्वर माथि, थोरै रोकिने, अनि अन्त्यमा तल: If it RAINS ↗, we’ll stay HOME ↘।', `a·LLOW|əˈlaʊ|अ-लाउ: दोस्रो बलियो|एलो
re·FUSE|rɪˈfjuːz|रि-फ्यूज़्|रिफ्युस
un·LESS|ənˈles|अन्-लेस|UNless
WAR·ning|ˈwɔːnɪŋ|वो-निङ: ओठ गोलो|भार्निङ`],
    s: ['un-, re-, -ful, -less', 'उपसर्ग र प्रत्यय', 'careful · careless · unhappy · rewrite', '-ful मा एउटा मात्र l। -less = बिना, -ful = भरिएको।', `care + ful|careful|carefull|carful
use + less|useless|usless|useles
un + necessary|unnecessary|unecessary|unneccessary
help + ful|helpful|helpfull|helful`],
    g: ['If you heat ice… / If it rains, we’ll…', 'यदि … भने', 'if पछि वर्तमान, परिणाममा will। "If it will rain" गलत। सधैँ सत्य कुरामा दुवैतिर वर्तमान। unless = if … not।', 'if + present, will + verb for a likely result; if + present, present for a rule; Never will straight after if; unless = if not'],
    cmp: ['If:C=यदि ~ it:S=पानी ~ rains,:V=पर्‍यो भने ~ we:S=हामी ~ will stay:V=बस्छौँ ~ home:M=घरमै || यदि पानी पर्‍यो भने हामी घरमै बस्छौँ।', 'You:S=तपाईंले ~ are not allowed to smoke:V=चुरोट खान पाउनुहुन्न ~ here:M=यहाँ || तपाईंले यहाँ चुरोट खान पाउनुहुन्न।'],
    q: `If it ___, we’ll take a taxi.|पानी पर्‍यो भने ट्याक्सी लिन्छौँ।|rains / will rain / rained|if पछि वर्तमान।
If you park here, you ___ a fine.|यहाँ गाडी रोके जरिवाना हुन्छ।|’ll get / got / would|परिणाम: will।
You won’t pass ___ you study.|नपढे पास हुँदैन।|unless / if / because|unless = if not।
Guests ___ allowed to stay over.|पाहुना रात बस्न पाउँछन्।|are / do / have|be allowed to।`,
    d: ['The rules of the flat', 'फ्ल्याटका नियम', 'Omar moves into his new room'],
    lines: `Landlord: Here’s your key. If you lose it, a new one costs twenty dollars. = यो चाबी। हराए नयाँको बीस डलर लाग्छ।
Omar: I’ll be careful. Are guests allowed? = म होसियार हुन्छु। पाहुना ल्याउन पाइन्छ?
Landlord: Yes, but they aren’t allowed to stay more than two nights. = पाइन्छ, तर दुई रातभन्दा बढी बस्न पाइँदैन।
Omar: And if I cook late? = अनि ढिलो पकाए नि?
Landlord: That’s fine if you keep the noise down and tidy up. = हल्ला कम गरे र मिलाए ठीक छ।
Omar: What happens if the heating stops? = तताउने मेसिन बिग्रे के हुन्छ?
Landlord: If it’s an emergency, call me. Unless it’s urgent, please send a message. = आपत् परे फोन गर्नुहोस्। जरुरी नभए सन्देश पठाउनुहोस्।
Omar: Great. If I have a problem, I’ll let you know. = राम्रो। समस्या परे म खबर गर्छु।`,
    dq: `How long can guests stay?|पाहुना कति बस्न पाउँछन्?|Two nights / A week / They can’t stay
When should Omar phone the landlord?|ओमारले कहिले फोन गर्ने?|If it’s urgent / If he cooks late / Every Monday`,
    rw: ['House rules. 1. If you use the kitchen, clean it. 2. Guests are not allowed after eleven. 3. Unless it is broken, please turn off the heating at night. 4. If you don’t take out the rubbish on Monday, you will pay for the cleaning.', 'Write six rules for your own house or class. Use if and unless.', 'If you borrow a book, bring it back. If you’re late, come in quietly. You aren’t allowed to eat in the room. Don’t use your phone unless it’s an emergency. If you break something, tell the teacher. If you finish early, help a friend.'],
  },
  {
    n: 47, id: 'the-person-who', t: 'The person who…', np: 'जो मान्छे…', can: 'describe exactly which person or thing you mean.', unit: 11,
    w: `generous|ˈdʒenərəs|adjective|उदार|My aunt is very generous.|मेरी काकी धेरै उदार हुनुहुन्छ।
stubborn|ˈstʌbən|adjective|जिद्दी|He’s as stubborn as his father.|उनी बुबा जस्तै जिद्दी छन्।
sensible|ˈsensəbəl|adjective|समझदार|That’s a sensible idea.|त्यो समझदार विचार हो।
patient|ˈpeɪʃənt|adjective, noun|धैर्यवान्; बिरामी|Good teachers are patient.|राम्रा शिक्षक धैर्यवान् हुन्छन्।
stranger|ˈstreɪndʒə|noun|नचिनेको मानिस|A stranger helped me.|एक जना नचिनेकोले मलाई मद्दत गरे।
colour|ˈkʌlə|noun|रङ|What colour is the coat?|कोट कुन रङको छ?
get on with|ˌɡet ˈɒn wɪð|phrasal verb|(कसैसँग) मिल्नु|I get on with my boss.|हाकिमसँग मेरो राम्रो मिल्छ।
look up to|ˌlʊk ˈʌp tə|phrasal verb|आदर गर्नु, आदर्श मान्नु|I look up to my mother.|म आमालाई आदर्श मान्छु।
take after|ˌteɪk ˈɑːftə|phrasal verb|(आमाबुबा) जस्तै हुनु|She takes after her grandmother.|उनी हजुरआमामा गएकी छिन्।
admire|ədˈmaɪə|verb|प्रशंसा गर्नु, मान्नु|I admire people who work hard.|मेहनत गर्नेलाई म मान्छु।`,
    p: ['who’s and whose; weak that', 'who’s र whose को ध्वनि एउटै /huːz/। जोड्ने that कमजोर /ðət/ हुन्छ: the MAN that I MET।', `GE·ne·rous|ˈdʒenərəs|जेन्-अ-रस|जेनेरस
STUB·born|ˈstʌbən|स्टब्-अन: अगाडि इ नभन्ने|इस्टबर्न
PA·tient|ˈpeɪʃənt|पेइ-शन्ट: ti = श|पेसेन्ट
STRAN·ger|ˈstreɪndʒə|स्ट्रेइन्-ज|इस्ट्रेन्जर`],
    s: ['British -our and -re', 'ब्रिटिश हिज्जे -our, -re', 'colour, neighbour, centre', 'अमेरिकीले color, neighbor, center लेख्छन्। एउटै लेखमा एउटै शैली राख्नुहोस्।', `ब्रिटिश: रङ|colour|coulor|collour
ब्रिटिश: छिमेकी|neighbour|nieghbour|neigbour
ब्रिटिश: केन्द्र|centre|centere|sentre
कसको?|whose|who’s|whoose`],
    g: ['who, which, that, where', 'जो, जुन, जहाँ', 'नेपालीमा वर्णन नामको अगाडि आउँछ: "छेउमा बस्ने मान्छे"। अंग्रेजीमा पछाडि: the man who lives next door।', 'who for people, which for things, that for both, where for places; The describing part comes after the noun; What’s she like? asks about character, not looks'],
    cmp: ['I:S=मैले ~ know:V=चिन्छु ~ the man:O=मान्छेलाई ~ who lives next door:M=छेउको घरमा बस्ने || छेउको घरमा बस्ने मान्छेलाई मैले चिन्छु।', 'This:S=यो ~ is:V=हो ~ the café:O=क्याफे ~ where we met:M=हामी भेटेको || हामी भेटेको क्याफे यो हो।'],
    q: `The woman ___ lives upstairs is a doctor.|माथि बस्ने महिला डाक्टर हुन्।|who / which / where|मानिस: who।
This is the school ___ I studied.|मैले पढेको विद्यालय यही हो।|where / which / who|ठाउँमा गरेको काम: where।
What’s your boss ___?|तपाईंको हाकिम कस्तो हुनुहुन्छ?|like / as / look|स्वभाव: What’s … like?
The phone ___ I bought is broken.|मैले किनेको फोन बिग्रियो।|that / who / where|चीज: that वा which।`,
    d: ['A lost grandfather', 'हराएका हजुरबुबा', 'At a festival, Maya asks for help'],
    lines: `Maya: Excuse me, I’ve lost my grandfather. He’s the man who came with me. = माफ गर्नुहोस्, मेरो हजुरबुबा हराउनुभयो। मसँग आउनुभएको मान्छे।
Officer: OK, stay calm. What does he look like? = ठीक छ, नआत्तिनुहोस्। उहाँ कस्तो देखिनुहुन्छ?
Maya: He’s short, and he’s wearing a coat that’s too big for him. = होचो हुनुहुन्छ, र उहाँलाई ठूलो हुने कोट लगाउनुभएको छ।
Officer: What colour is it? = कुन रङको?
Maya: Brown. He’s also got a stick which has a silver top. = खैरो। चाँदीको टुप्पो भएको लट्ठी पनि छ।
Officer: And what’s he like? Is he afraid of crowds? = स्वभाव कस्तो छ? भिडसँग डराउनुहुन्छ?
Maya: No, he’s stubborn! He walks up to strangers and talks. = होइन, जिद्दी हुनुहुन्छ! नचिनेकासँग गएर कुरा गर्नुहुन्छ।
Officer: I think he’s at the tent where they sell tea. He’s telling everyone a story! = चिया बेच्ने पालमा हुनुहुन्छ होला। सबैलाई कथा सुनाउँदै हुनुहुन्छ!`,
    dq: `What is special about the stick?|लट्ठीमा के विशेष छ?|It has a silver top / It’s brown / It’s too big
Where is the grandfather?|हजुरबुबा कहाँ हुनुहुन्छ?|At the tea tent / At home / With the police`,
    rw: ['My teacher, Mrs Shah, is the most patient person that I know. She’s the one who taught me to read. / My flatmate is a man who never washes a cup, but he’s generous. / I look up to my aunt, who runs a shop where ten people work.', 'Describe someone you admire in five sentences. Use who, that and where.', 'The person that I admire most is my grandmother. She’s a woman who never went to school, but she knows everything about plants. She has a garden where she grows medicine. She’s stubborn and generous. I hope that I take after her.'],
  },
  {
    n: 49, id: 'i-used-to', t: 'I used to…', np: 'म पहिले…', can: 'talk about old habits, abilities and changes.', unit: 11,
    w: `habit|ˈhæbɪt|noun|बानी|It’s a bad habit.|यो नराम्रो बानी हो।
avoid|əˈvɔɪd|verb|जोगिनु, टार्नु|I avoid sugar.|म चिनी खान्न।
suggest|səˈdʒest|verb|सुझाव दिनु|She suggested going by bus.|उनले बसमा जाने सुझाव दिइन्।
childhood|ˈtʃaɪldhʊd|noun|बाल्यकाल|I had a happy childhood.|मेरो बाल्यकाल रमाइलो थियो।
grandparent|ˈɡrænpeərənt|noun|हजुरबुबा वा हजुरआमा|My grandparents lived with us.|हजुरबुबा-हजुरआमा हामीसँग बस्नुहुन्थ्यो।
give up|ˌɡɪv ˈʌp|phrasal verb|छोड्नु|He gave up smoking.|उनले चुरोट छोडे।
take up|ˌteɪk ˈʌp|phrasal verb|(नयाँ रुचि) सुरु गर्नु|I’ve taken up yoga.|मैले योग सुरु गरेको छु।
go off|ˌɡəʊ ˈɒf|phrasal verb|मन पर्न छोड्नु|I’ve gone off coffee.|मलाई कफी मन पर्न छोड्यो।
nowadays|ˈnaʊədeɪz|adverb|आजकल|Nowadays everyone has a phone.|आजकल सबैसँग फोन छ।
quite|kwaɪt|adverb|निकै, अलि|It’s quite different now.|अहिले निकै फरक छ।`,
    p: ['used to = /ˈjuːs tə/', 'used to मा d सुनिँदैन: "यूस-ट"। दुई t एकैमा मिल्छन्।', `used|juːst|यूस्ट: /s/, /z/ होइन|युज्ड
a·VOID|əˈvɔɪd|अ-भोइड: दाँत र ओठ|अबोइड
su·GGEST|səˈdʒest|स-जेस्ट: दोस्रो बलियो|SUGgest
CHILD·hood|ˈtʃaɪldhʊd|चाइल्ड्-हुड: छोटो उ|चाइल्डहूड`],
    s: ['Verb + -ing again', 'क्रिया + -ing', 'run → running · lie → lying · write → writing', '-ie मा टुङ्गिने क्रियामा ie हटेर y हुन्छ: lie → lying, die → dying।', `lie + ing|lying|lieing|liing
run + ing|running|runing|runeing
write + ing|writing|writting|writeing
swim + ing|swimming|swiming|swimeing`],
    g: ['used to, would, was able to', 'पहिले … गर्थेँ', 'पुरानो बानी अहिले छैन: used to + क्रिया। नकारमा didn’t use to। "I used to smoking" गलत। एक पटक सफल भएको: was able to।', 'used to + verb for a past habit or state; didn’t use to, Did you use to…?; would for repeated actions, not for states; stop eating = quit; stop to eat = pause in order to eat'],
    cmp: ['We:S=हामी ~ used to live:V=बस्थ्यौँ ~ in a village:M=गाउँमा || हामी पहिले गाउँमा बस्थ्यौँ।', 'My grandmother:S=हजुरआमाले ~ would tell:V=सुनाउनुहुन्थ्यो ~ us:O=हामीलाई ~ stories:O=कथा || हजुरआमाले हामीलाई कथा सुनाउनुहुन्थ्यो।'],
    q: `I ___ to walk to school.|म पहिले हिँडेर विद्यालय जान्थेँ।|used / use / was used|used to।
She didn’t ___ like fish.|उनलाई पहिले माछा मन पर्दैनथ्यो।|use to / used to / using to|didn’t पछि use to।
He stopped ___ last year.|उनले गत वर्ष चुरोट छोडे।|smoking / to smoke / smoke|छोड्नु: stop + -ing।
The door was locked, but I ___ open it.|ढोका बन्द थियो, तर मैले खोल्न सकेँ।|was able to / could to / used to|एक पटकको सफलता: was able to।`,
    d: ['Life then and now', 'त्यो बेला र अहिले', 'Maya talks with her grandfather'],
    lines: `Maya: Grandad, what did you use to do after school? = हजुरबुबा, विद्यालयपछि के गर्नुहुन्थ्यो?
Grandad: I used to look after the goats. We would take them up the hill every day. = म बाख्रा हेर्थेँ। हामी हरेक दिन डाँडामा लैजान्थ्यौँ।
Maya: Didn’t you use to have a TV? = टिभी थिएन?
Grandad: No! There was one radio in the village. We’d all sit round it. = थिएन! गाउँमा एउटा रेडियो थियो। सबै वरिपरि बस्थ्यौँ।
Maya: Could you read? = पढ्न आउँथ्यो?
Grandad: Not at first. But I was able to teach myself from old newspapers. = सुरुमा आउँदैनथ्यो। तर पुराना पत्रिकाबाट आफैँ सिक्न सकेँ।
Maya: That’s amazing. Do you miss those days? = कस्तो गजब। ती दिन सम्झनुहुन्छ?
Grandad: Sometimes. But I don’t miss walking two hours for water! = कहिलेकाहीँ। तर पानी लिन दुई घण्टा हिँडेको चाहिँ सम्झन्न!`,
    dq: `How did Grandad learn to read?|हजुरबुबाले पढ्न कसरी सिके?|From old newspapers / From the radio / At school
What doesn’t he miss?|उनी के सम्झँदैनन्?|Walking for water / The goats / The radio`,
    rw: ['“When I was a girl, we used to wash clothes in the river. My mother would sing while she worked. We didn’t use to have electricity, so we’d go to bed early. Nowadays my granddaughter stops to look at her phone every five minutes!”', 'Write about your childhood in six sentences. Use used to and would.', 'I used to live near a river. My brother and I would swim there every summer. We didn’t use to have a car, so we walked everywhere. My father used to work in India, and he would send us letters. I used to be afraid of the dark. I’m not now!'],
  },
  {
    n: 50, id: 'the-bus-had-already-left', t: 'The bus had already left', np: 'बस छुटिसकेको थियो', can: 'tell a longer story in a clear order, even when it jumps back.', unit: 11,
    w: `miss|mɪs|verb|छुटाउनु; सम्झनु|We missed the last bus.|हामीले अन्तिम बस छुटायौँ।
luckily|ˈlʌkɪli|adverb|भाग्यवश|Luckily, nobody was hurt.|भाग्यवश कसैलाई चोट लागेन।
eventually|ɪˈventʃuəli|adverb|अन्ततः, धेरैपछि|Eventually, a taxi came.|धेरैपछि एउटा ट्याक्सी आयो।
exhausted|ɪɡˈzɔːstɪd|adjective|असाध्यै थाकेको|We were absolutely exhausted.|हामी असाध्यै थाकेका थियौँ।
as soon as|əz ˈsuːn əz|joining phrase|हुनेबित्तिकै|Call me as soon as you arrive.|पुग्नेबित्तिकै फोन गर्नुहोस्।
by the time|baɪ ðə ˈtaɪm|joining phrase|… बेलासम्म|By the time I got there, it was dark.|म पुग्दासम्म अँध्यारो भइसकेको थियो।
break down|ˌbreɪk ˈdaʊn|phrasal verb|(गाडी) बिग्रनु|The bus broke down.|बस बिग्रियो।
end up|ˌend ˈʌp|phrasal verb|अन्त्यमा … पुग्नु|We ended up in the wrong town.|हामी गलत सहरमा पुग्यौँ।
get back|ˌɡet ˈbæk|phrasal verb|फर्कनु|We got back at midnight.|हामी मध्यरातमा फर्क्यौँ।
terrible|ˈterəbəl|adjective|भयानक, धेरै नराम्रो|It was a terrible journey.|त्यो भयानक यात्रा थियो।`,
    p: ['’d for had', 'I’d left = I had left। ’d धेरै हल्का सुनिन्छ, त्यसैले पछाडिको तेस्रो रूप ध्यान दिएर सुन्नुहोस्।', `e·VEN·tu·al·ly|ɪˈventʃuəli|इ-भेन्-चु-अ-लि|इभेन्टुअली
ex·HAUS·ted|ɪɡˈzɔːstɪd|इग्-ज़ोस्-टिड: h मौन|एक्जहस्टेड
LUCK·i·ly|ˈlʌkɪli|लक्-इ-लि|लकिली (बराबर)
TE·rri·ble|ˈterəbəl|टेर्-अ-बल|टेरिबल`],
    s: ['Commas and speech marks', 'अल्पविराम र उद्धरण चिन्ह', '“I’m tired,” she said.', 'बोलेको कुरा “ ” भित्र, अल्पविराम वा प्रश्न चिन्ह पनि भित्रै पर्छ।', `सही चिन्ह|“Wait!” he said.|“Wait”! he said.|Wait! he said.
सही चिन्ह|“I’m late,” she said.|“I’m late”, She said.|I’m late, “she said.”
/ɪˈventʃuəli/|eventually|eventualy|evantually
/ɪɡˈzɔːstɪd/|exhausted|exausted|exhosted`],
    g: ['I had left before…', 'गइसकेको थिएँ', 'दुई बितेका कामध्ये पहिले भएको: had + तेस्रो रूप। पछिको: साधारण भूतकाल। so + विशेषण + that, such a + नाम + that।', 'had + third form for the earlier action; When I arrived, the bus had left; so tired that…, such a long day that…; very tired, but absolutely exhausted'],
    cmp: ['The bus:S=बस ~ had already left:V=छुटिसकेको थियो ~ when I arrived:M=म पुग्दा || म पुग्दा बस छुटिसकेको थियो।', 'I:S=म ~ was so tired:V=यति थाकेको थिएँ ~ that I fell asleep:M=कि निदाएँ || म यति थाकेको थिएँ कि निदाएँ।'],
    q: `When we got there, the film ___.|हामी पुग्दा फिल्म सुरु भइसकेको थियो।|had started / has started / starts|पहिले भएको: had + तेस्रो रूप।
It was ___ a long day that I slept in my clothes.|यति लामो दिन थियो कि लुगै लगाएर सुतेँ।|such / so / very|नाम आउँदा such a।
I was absolutely ___.|म असाध्यै थाकेको थिएँ।|exhausted / tired / very tired|absolutely बलियो विशेषणसँग।
She called me as soon as she ___.|उनी पुग्नेबित्तिकै फोन गरिन्।|arrived / had arrive / arrives|दुवै लगत्तै: साधारण भूतकाल।`,
    d: ['The worst journey of my life', 'जीवनको सबैभन्दा नराम्रो यात्रा', 'Leo tells Maya a story'],
    lines: `Leo: I’ve just had the worst journey of my life! = भर्खरै मेरो जीवनको सबैभन्दा नराम्रो यात्रा भयो!
Maya: What happened? = के भयो?
Leo: By the time I got to the station, the train had already left. = म स्टेसन पुग्दासम्म रेल छुटिसकेको थियो।
Maya: So you took the bus? = अनि बस लिनुभयो?
Leo: Yes, and it broke down in the middle of nowhere! = लिएँ, अनि बाटोको बीचमै बिग्रियो!
Maya: No! Hadn’t you charged your phone? = ओहो! फोन चार्ज गर्नुभएको थिएन?
Leo: No. I’d left the charger at home. It was so cold that we all got off and walked. = थिइनँ। चार्जर घरमै छुटेको थियो। यति जाडो थियो कि सबै ओर्लेर हिँड्यौँ।
Maya: How did you get back? = कसरी फर्कनुभयो?
Leo: Eventually a farmer stopped. I ended up on top of a hundred potatoes! = धेरैपछि एक किसानले रोके। म सयवटा आलुमाथि बसेर आइपुगेँ!`,
    dq: `Why did Leo take the bus?|लियोले बस किन लिए?|The train had left / The train was cold / He likes buses
Why couldn’t he use his phone?|फोन किन चलाउन सकेनन्?|He’d left the charger at home / He’d lost it / It was too cold`,
    rw: ['Rina opened the box and laughed. Inside was the ring that she had lost in 2009. She had looked everywhere. She had even blamed her brother. Her mother had found it the week before, in an old teapot. “I never liked that teapot,” said Rina.', 'Write a short story that starts at the end. Use had + third form three times.', '“I’m never cooking again,” I said. The kitchen was black. An hour before, I had put rice on the fire. Then my friend had called, and we had talked and talked. By the time I smelled the smoke, the neighbours had already called the fire service. Luckily, nobody was hurt.'],
  },
  {
    n: 51, id: 'if-i-had-more-time', t: 'If I had more time…', np: 'मसँग अझ समय भए…', can: 'imagine a different life and say what you wish for.', unit: 11,
    w: `afford|əˈfɔːd|verb|खर्च धान्न सक्नु|I can’t afford a car.|म गाडी किन्न सक्दिनँ।
save|seɪv|verb|बचाउनु|I save a little every month.|म हरेक महिना अलिकति बचाउँछु।
abroad|əˈbrɔːd|adverb|विदेशमा|She wants to study abroad.|उनी विदेशमा पढ्न चाहन्छिन्।
quit|kwɪt|verb|छोड्नु|He quit his job.|उनले जागिर छोडे।
imagine|ɪˈmædʒɪn|verb|कल्पना गर्नु|Imagine a world without cars.|गाडीबिनाको संसार कल्पना गर्नुहोस्।
opportunity|ˌɒpəˈtjuːnəti|noun|अवसर|It’s a great opportunity.|यो राम्रो अवसर हो।
save up|ˌseɪv ˈʌp|phrasal verb|(केहीका लागि) पैसा जम्मा गर्नु|We’re saving up for a house.|हामी घरका लागि पैसा जम्मा गर्दै छौँ।
give away|ˌɡɪv əˈweɪ|phrasal verb|सित्तैँ दिनु|He gave away his old books.|उनले पुराना किताब बाँडे।
settle down|ˌsetəl ˈdaʊn|phrasal verb|एक ठाउँमा घरजम गर्नु|They settled down in Pokhara.|उनीहरू पोखरामा घरजम गरेर बसे।
wish|wɪʃ|verb, noun|इच्छा गर्नु; इच्छा|I wish I had more time.|मसँग अझ समय भए हुन्थ्यो।`,
    p: ['’d for would', 'I’d go मा ’d धेरै छोटो हुन्छ। सुनेन भने वाक्यको अर्थ नै बदलिन्छ: I’d go / I go।', `o·ppor·TU·ni·ty|ˌɒpəˈtjuːnəti|अ-प-ट्यू-न-टि: बीच बलियो|OPportunity
i·MA·gine|ɪˈmædʒɪn|इ-म्याज्-इन|इम्याजिन (बराबर)
a·FFORD|əˈfɔːd|अ-फोड: दाँत र ओठ|अफोर्ड (फ)
a·BROAD|əˈbrɔːd|अ-ब्रोड: लामो ओ|अब्रोड (oʊ)`],
    s: ['Sound-alikes', 'एउटै सुनिने शब्द', 'would / wood · buy / by · hear / here', 'ध्वनि एउटै, अर्थ फरक। वाक्य पढेर छान्नुहोस्।', `If I had money, I … go|would|wood|woud
किन्नु|buy|by|bye
सुन्नु|hear|here|heer
छोड्नु|quit|quite|quiet`],
    g: ['If I had…, I would…', 'भए … गर्थेँ', 'कल्पनामा if पछि भूतकाल रूप, परिणाममा would। समय अहिलेकै हो, भूतकाल होइन। "If I would have" होइन।', 'if + past form, would + verb for an imagined now; If I were you, I’d… gives advice; I wish I had… = but I don’t have; If only is stronger than I wish'],
    cmp: ['If:C=यदि ~ I:S=मसँग ~ had:V=भए ~ more time,:O=अझ समय ~ I:S=म ~ would learn:V=सिक्थेँ ~ the guitar:O=गितार || यदि मसँग अझ समय भए म गितार सिक्थेँ।', 'I:S=म ~ wish:V=चाहन्छु ~ I could travel:O=घुम्न पाए हुन्थ्यो भन्ने || म घुम्न पाए हुन्थ्यो भन्ने चाहन्छु।'],
    q: `If I ___ rich, I’d help my village.|म धनी भए गाउँलाई मद्दत गर्थेँ।|were / am / would be|कल्पना: if I were।
If she had a car, she ___ to work.|उनीसँग गाडी भए गाडीमा काम जान्थिन्।|would drive / will drive / drives|परिणाम: would।
I wish I ___ speak French.|मलाई फ्रेन्च बोल्न आए हुन्थ्यो।|could / can / will|wish पछि एक कदम भूतमा: could।
If I were ___, I’d call her.|म तपाईं भए उनलाई फोन गर्थेँ।|you / your / yours|सल्लाह: If I were you।`,
    d: ['What would you do?', 'तपाईं के गर्नुहुन्थ्यो?', 'Friends dream over tea'],
    lines: `Asha: What would you do if you won a million dollars? = दस लाख डलर जिते के गर्थ्यौ?
Leo: I’d quit my job and travel abroad for a year. And you? = म जागिर छोडेर एक वर्ष विदेश घुम्थेँ। अनि तिमी?
Asha: I’d open a small café by the lake. = म तालको छेउमा सानो क्याफे खोल्थेँ।
Leo: Would you give any away? = केही बाँड्थ्यौ?
Asha: Yes. If I had that much, I’d build a school in my village. = बाँड्थेँ। त्यति भए गाउँमा विद्यालय बनाउँथेँ।
Leo: I wish I could cook. I’d work in your café! = मलाई पकाउन आए हुन्थ्यो। तिम्रो क्याफेमा काम गर्थेँ!
Asha: If I were you, I’d take a class. You’ve got time. = म तिमी भए तालिम लिन्थेँ। समय त छ नि।
Leo: True. And I’m saving up, just in case we don’t win! = हो। नजिते पनि भनेर म पैसा जम्मा गर्दै छु!`,
    dq: `What would Asha build?|आशाले के बनाउँथिन्?|A school / A hotel / A hospital
What does Leo wish?|लियोको इच्छा के हो?|That he could cook / That he had a car / That he lived by a lake`,
    rw: ['“If I could do any job, I’d be a mountain guide,” says bank worker Tom, 34. “I’d wake up with a view, not an alarm. I wouldn’t earn much, but I’d be happy. I wish I weren’t so afraid of heights!”', 'Write about your dream job in 80 words. Use would, could and I wish.', 'If I could do any job, I’d be a radio presenter. I’d talk to people from every part of Nepal and play old songs. I wouldn’t need expensive clothes, because nobody would see me! I wish I had a better voice, but I could practise. If I had more free time, I’d start a small podcast now. Maybe I will.'],
  },
  {
    n: 52, id: 'two-sides', t: 'Two sides', np: 'दुई पक्ष', can: 'give an opinion, admit the other side and disagree politely.', unit: 12,
    w: `opinion|əˈpɪnjən|noun|विचार, राय|In my opinion, it’s too early.|मेरो विचारमा यो धेरै चाँडो हो।
agree|əˈɡriː|verb|सहमत हुनु|I agree with you.|म तपाईंसँग सहमत छु।
depend on|dɪˈpend ɒn|verb|… मा भर पर्नु|It depends on the price.|त्यो मूल्यमा भर पर्छ।
advantage|ədˈvɑːntɪdʒ|noun|फाइदा|The main advantage is speed.|मुख्य फाइदा गति हो।
althou(gh)|ɔːlˈðəʊ|joining word|यद्यपि, भए तापनि|Although it’s small, I like it.|सानो भए पनि मलाई मन पर्छ।
however|haʊˈevə|linking word|तर, तैपनि|It’s cheap. However, it’s slow.|यो सस्तो छ। तर ढिलो छ।
point out|ˌpɔɪnt ˈaʊt|phrasal verb|औँल्याउनु|She pointed out a problem.|उनले एउटा समस्या औँल्याइन्।
bring up|ˌbrɪŋ ˈʌp|phrasal verb|(कुरा) उठाउनु; हुर्काउनु|He brought up the cost.|उनले खर्चको कुरा उठाए।
go along with|ˌɡəʊ əˈlɒŋ wɪð|phrasal verb|मान्नु, साथ दिनु|I’ll go along with your plan.|म तपाईंको योजना मान्छु।
responsible|rɪˈspɒnsəbəl|adjective|जिम्मेवार|Parents are responsible for that.|त्यसका लागि आमाबुबा जिम्मेवार छन्।`,
    p: ['Up on one side, down on the other', 'विरोधाभासमा पहिलो विचारमा स्वर माथि, दोस्रोमा तल: Although it’s CHEAP ↗, it’s SLOW ↘।', `o·PI·nion|əˈpɪnjən|अ-पिन्-यन: बीच बलियो|ओपिनियन
ad·VAN·tage|ədˈvɑːntɪdʒ|अड्-भान्-टिज|एडभान्टेज
al·THOUGH|ɔːlˈðəʊ|ओल्-द़ोउ: gh मौन|अल्थोघ
how·E·ver|haʊˈevə|हाउ-एभ्-अ|हाउएबर`],
    s: ['Commas with although and however', 'although र however को अल्पविराम', 'Although A, B. · A. However, B.', 'however ले दुई वाक्य जोड्दैन: पूर्णविराम राखेर नयाँ वाक्य सुरु गर्नुहोस्।', `सही चिन्ह|It’s old. However, it works.|It’s old however, it works.|It’s old, However it works.
सही चिन्ह|Although it’s old, it works.|Although it’s old. It works.|Although, it’s old it works.
/ɔːlˈðəʊ/|although|altough|allthough
/ədˈvɑːntɪdʒ/|advantage|advantege|advantige`],
    g: ['although, even though, but, however', 'भए पनि, तर', 'although भएको वाक्यमा फेरि but नराख्नुहोस्। "I am agree" गलत, "I agree" सही।', 'although + sentence, without but; However starts a new sentence; I agree, not I am agree; agree with a person, depend on a thing'],
    cmp: ['Although:C=भए पनि ~ the phone:S=फोन ~ is old,:V=पुरानो ~ it works:V=चल्छ || फोन पुरानो भए पनि चल्छ।', 'I:S=म ~ don’t agree:V=सहमत छैन ~ with this idea:O=यो विचारसँग || म यो विचारसँग सहमत छैन।'],
    q: `___ it was raining, we walked.|पानी परिरहे पनि हामी हिँड्यौँ।|Although / However / But|वाक्य जोड्ने: Although।
I ___ with you.|म तपाईंसँग सहमत छु।|agree / am agree / am agreeing|agree क्रिया हो।
It depends ___ the weather.|मौसममा भर पर्छ।|on / of / from|depend on।
It’s cheap. ___, it breaks easily.|सस्तो छ। तर सजिलै बिग्रन्छ।|However / Although / Because|नयाँ वाक्य: However,`,
    d: ['Should children have phones?', 'केटाकेटीलाई फोन दिने?', 'Two parents at the school gate'],
    lines: `Maya: Our daughter wants a phone. In my opinion, ten is too young. = छोरीलाई फोन चाहियो रे। मेरो विचारमा दस वर्ष धेरै सानो हो।
Omar: I see your point. However, a phone can keep her safe. = तपाईंको कुरा बुझेँ। तर फोनले सुरक्षित राख्न सक्छ।
Maya: That’s true, although she’s never alone. = हो, तर उनी कहिल्यै एक्लै हुन्नन्।
Omar: What about homework? That’s an advantage. = गृहकार्य नि? त्यो फाइदा हो।
Maya: It depends on the child. Mine would watch videos all night! = बच्चामा भर पर्छ। मेरी त रातभर भिडियो हेर्थिन्!
Omar: I agree with you there. But you could bring up some rules first. = त्यसमा सहमत छु। तर पहिले नियमको कुरा उठाउन सक्नुहुन्छ।
Maya: Like no phone at night? = राति फोन नचलाउने जस्तो?
Omar: Exactly. Even though it’s hard, it works for us. = ठ्याक्कै। गाह्रो भए पनि हाम्रोमा काम लाग्यो।`,
    dq: `Why does Maya say no to a phone?|माया फोन किन नदिने भन्छिन्?|Her daughter is too young / Phones are expensive / The school has a rule
What do they agree about?|उनीहरू केमा सहमत हुन्छन्?|It depends on the child / Phones are bad / Homework is boring`,
    rw: ['Working from home. FOR: “I save two hours a day, and I’m more relaxed.” AGAINST: “Although it’s comfortable, I feel lonely, and I work longer than before.”', 'What do you think about working from home? Write about 100 words and give both sides.', 'In my opinion, working from home has more advantages than problems. You save time and money, because you don’t have to travel. It’s also easier for parents. However, it isn’t perfect. Although it is quiet at home, some people feel lonely and never really stop working. It depends on the job, too: a nurse can’t work from home! I would choose three days at home and two days in the office. That way, you can see your team and still have time for your family.'],
  },
  {
    n: 53, id: 'made-in-nepal', t: 'Made in Nepal', np: 'नेपालमा बनेको', can: 'explain how something is made and where it comes from.', unit: 12,
    w: `factory|ˈfæktəri|noun|कारखाना|The factory is near Ilam.|कारखाना इलाम नजिक छ।
product|ˈprɒdʌkt|noun|उत्पादन|This is our best product.|यो हाम्रो सबैभन्दा राम्रो उत्पादन हो।
grow|ɡrəʊ|verb|उब्जाउनु, बढ्नु|Tea is grown in the hills.|चिया पहाडमा उब्जाइन्छ।
build|bɪld|verb|निर्माण गर्नु|The bridge was built in 1980.|पुल १९८० मा बनाइयो।
deliver|dɪˈlɪvə|verb|पुर्‍याउनु|It’s delivered every morning.|हरेक बिहान पुर्‍याइन्छ।
pick|pɪk|verb|टिप्नु|The leaves are picked by hand.|पात हातले टिपिन्छ।
dry|draɪ|verb, adjective|सुकाउनु; सुक्खा|The leaves are dried.|पात सुकाइन्छ।
set up|ˌset ˈʌp|phrasal verb|स्थापना गर्नु|She set up a company.|उनले कम्पनी स्थापना गरिन्।
carry out|ˌkæri ˈaʊt|phrasal verb|सञ्चालन गर्नु, पूरा गर्नु|They carried out a test.|उनीहरूले परीक्षण गरे।
throw away|ˌθrəʊ əˈweɪ|phrasal verb|फाल्नु|Nothing is thrown away.|केही पनि फालिँदैन।`,
    p: ['Consonants at the end', 'helped /helpt/, asked /ɑːskt/, products: अन्त्यका व्यञ्जन जोडेर भन्नुहोस्, बीचमा अ नथप्नुहोस्।', `helped|helpt|हेल्प्ट: एउटै भाग|हेल्पेड
asked|ɑːskt|आस्क्ट|आस्केड
PRO·ducts|ˈprɒdʌkts|प्रड्-अक्ट्स: सबै व्यञ्जन|प्रोडक
de·LI·vered|dɪˈlɪvəd|डि-लिभ्-अड|डेलिबर्ड`],
    s: ['Participles for making things', 'बनाउने क्रियाका तेस्रो रूप', 'grown, built, worn, sold, made', 'यी रूप is / was पछि आउँछन्।', `grow → is …|grown|growed|grew
build → was …|built|builded|build
sell → are …|sold|selled|sell
wear → is …|worn|weared|wore`],
    g: ['is made, was built', 'बनाइन्छ, बनाइयो', 'कसले गर्‍यो भन्दा के भयो महत्त्वपूर्ण हुँदा: is / was + तेस्रो रूप। नेपालीको "-इन्छ, -इयो" जस्तै।', 'is, are + third form for now; was, were + third form for the past; by shows who did it; Tag question: It’s grown here, isn’t it?'],
    cmp: ['Tea:S=चिया ~ is grown:V=उब्जाइन्छ ~ in the hills:M=पहाडमा || चिया पहाडमा उब्जाइन्छ।', 'This bridge:S=यो पुल ~ was built:V=बनाइएको थियो ~ in 1980:M=सन् १९८० मा || यो पुल सन् १९८० मा बनाइएको थियो।'],
    q: `These bags ___ in Nepal.|यी झोला नेपालमा बनाइन्छन्।|are made / make / are making|धेरै: are made।
The school ___ in 1995.|विद्यालय १९९५ मा बनाइयो।|was built / built / is built|भूतकाल: was built।
The leaves are picked ___ hand.|पात हातले टिपिन्छ।|by / with / from|by hand।
It’s good tea, ___?|राम्रो चिया छ, होइन र?|isn’t it / is it / doesn’t it|is → isn’t it?`,
    d: ['A tour of a tea factory', 'चिया कारखानाको भ्रमण', 'Omar visits Ilam'],
    lines: `Guide: Welcome! All our tea is grown on these hills. = स्वागत छ! हाम्रो सबै चिया यिनै डाँडामा उब्जाइन्छ।
Omar: It’s beautiful. When was the factory built? = कति राम्रो। कारखाना कहिले बनाइएको हो?
Guide: It was set up in 1978 by two sisters. = सन् १९७८ मा दुई दिदीबहिनीले स्थापना गरेका हुन्।
Omar: How is the tea made? = चिया कसरी बनाइन्छ?
Guide: The leaves are picked by hand. Then they’re dried, rolled and dried again. = पात हातले टिपिन्छ। अनि सुकाइन्छ, मोलिन्छ र फेरि सुकाइन्छ।
Omar: The green tea is made from the same leaves, isn’t it? = हरियो चिया पनि त्यही पातबाट बन्छ, होइन र?
Guide: Yes, it is! And nothing is thrown away. = हो! अनि केही पनि फालिँदैन।
Omar: Where is it sold? = कहाँ बेचिन्छ?
Guide: Half of it is sold in Nepal. The rest is sent to Germany and Japan. = आधा नेपालमै। बाँकी जर्मनी र जापान पठाइन्छ।`,
    dq: `How are the leaves picked?|पात कसरी टिपिन्छ?|By hand / By machine / By the sisters
Where is half of the tea sold?|आधा चिया कहाँ बेचिन्छ?|In Nepal / In Germany / In Japan`,
    rw: ['How paper is made in Nepal. The bark of the lokta plant is cut and cleaned. It is boiled for several hours and beaten until it is soft. Then it is mixed with water and poured onto a frame. The frames are dried in the sun. The plant is not killed: it grows again in a few years.', 'Write how something else is made (food, cloth, a drink). Use five passives.', 'Momos are made from flour, water and meat or vegetables. First, the flour is mixed with water and left for thirty minutes. The vegetables are cut and mixed with salt and spices. Small circles are rolled, filled and closed by hand. Then the momos are steamed for ten minutes. They are served with a hot tomato sauce.'],
  },
  {
    n: 54, id: 'review-independent-english', t: 'Review: Independent English', np: 'पुनरावलोकन: आत्मनिर्भर अंग्रेजी', can: 'explain a problem and give your opinion in a three-minute talk.', unit: 9, review: true,
    w: `environment|ɪnˈvaɪrənmənt|noun|वातावरण|We must protect the environment.|हामीले वातावरण जोगाउनुपर्छ।
traffic|ˈtræfɪk|noun|ट्राफिक, सवारी चाप|The traffic is getting worse.|सवारी चाप झन् बढ्दै छ।
pollution|pəˈluːʃən|noun|प्रदूषण|Pollution is a serious problem.|प्रदूषण गम्भीर समस्या हो।
solution|səˈluːʃən|noun|समाधान|There’s no easy solution.|सजिलो समाधान छैन।
reduce|rɪˈdjuːs|verb|घटाउनु|We need to reduce waste.|हामीले फोहोर घटाउनुपर्छ।
increase|ɪnˈkriːs|verb|बढ्नु, बढाउनु|Prices have increased.|मूल्य बढेको छ।
serious|ˈsɪəriəs|adjective|गम्भीर|It’s a serious question.|यो गम्भीर प्रश्न हो।
public|ˈpʌblɪk|adjective|सार्वजनिक|I use public transport.|म सार्वजनिक यातायात प्रयोग गर्छु।
government|ˈɡʌvənmənt|noun|सरकार|The government changed the law.|सरकारले कानुन फेर्‍यो।
result|rɪˈzʌlt|noun|परिणाम|The result was a surprise.|परिणाम अचम्मको थियो।`,
    p: ['Final clusters and silent letters', 'अन्त्यका व्यञ्जन, ’d / ’ll / ’ve, र व्याख्यान १–४ का मौन अक्षर फेरि अभ्यास गर्नुहोस्।', `en·VI·ron·ment|ɪnˈvaɪrənmənt|इन्-भाइ-रन्-मन्ट|इन्भाइरोमेन्ट
GO·vern·ment|ˈɡʌvənmənt|गभ्-अन्-मन्ट: r र पहिलो n हल्का|गोभर्नमेन्ट
po·LLU·tion|pəˈluːʃən|प-लू-शन|पोलुसन
in·CREASE|ɪnˈkriːs|इन्-क्रीस: क्रियामा अन्त्य बलियो|INcrease (नाम)`],
    s: ['Mixed: silent letters and endings', 'मिश्रित अभ्यास', 'knee, wrist, doubt, castle · -y → -ies', 'पाठ ४२ देखि ५३ सम्मका नियम।', `/ɪnˈvaɪrənmənt/|environment|enviroment|environmant
/ˈɡʌvənmənt/|government|goverment|governmant
/daʊt/|doubt|dout|doupt
city, two|cities|citys|cityes`],
    g: ['Choose the right tense', 'सही काल छान्ने', 'क्रम: had done (पहिले) → did (पछि) → have done (अहिलेसम्म) → will do (भविष्य)। if पछि will होइन।', 'had left, left, have left, will leave: put them on a time line; If it rains, we’ll… / If I had…, I’d…; is made, was made when the doer is not important'],
    cmp: ['The government:S=सरकारले ~ has reduced:V=घटाएको छ ~ the price:O=मूल्य || सरकारले मूल्य घटाएको छ।', 'If:C=यदि ~ people:S=मानिसले ~ used:V=प्रयोग गरे ~ buses,:O=बस ~ the air:S=हावा ~ would be:V=हुन्थ्यो ~ cleaner:O=सफा || यदि मानिसले बस प्रयोग गरे हावा सफा हुन्थ्यो।'],
    q: `When I got home, someone ___ the door.|म घर पुग्दा कसैले ढोका खोलिसकेको थियो।|had opened / has opened / opens|पहिले भएको काम।
If the city ___ more buses, I’d sell my car.|सहरमा धेरै बस भए म गाडी बेच्थेँ।|had / has / will have|कल्पना: had।
The road ___ last year.|बाटो गत वर्ष बनाइयो।|was built / built / has built|कर्मवाच्य, भूतकाल।
I’ve lived here ___ I was born.|म जन्मेदेखि यहीँ बस्छु।|since / for / from|सुरुको समय: since।`,
    d: ['A talk about traffic', 'सवारी चापबारे प्रस्तुति', 'Asha practises her talk'],
    lines: `Asha: Today I’d like to talk about traffic in our city. = आज म हाम्रो सहरको सवारी चापबारे बोल्न चाहन्छु।
Asha: Ten years ago, there used to be two buses for every car. = दस वर्षअघि हरेक गाडीबराबर दुई बस हुन्थे।
Asha: Since then, the number of cars has increased, and pollution has too. = त्यसयता गाडी बढेका छन्, प्रदूषण पनि।
Leo: Can I ask a question? What’s the solution? = एउटा प्रश्न सोधूँ? समाधान के हो?
Asha: In my opinion, we need better public transport. = मेरो विचारमा राम्रो सार्वजनिक यातायात चाहिन्छ।
Leo: But buses are always late. = तर बस सधैँ ढिलो हुन्छन्।
Asha: That’s true. However, if there were bus lanes, they wouldn’t be. = हो। तर बसका लागि छुट्टै लेन भए त्यस्तो हुँदैनथ्यो।
Leo: Good answer! You’ve convinced me. = राम्रो जवाफ! म सहमत भएँ।`,
    dq: `What has increased?|के बढेको छ?|Cars and pollution / Buses / Bus lanes
What is Asha’s solution?|आशाको समाधान के हो?|Better public transport / Fewer roads / Cheaper cars
What does Leo say about buses?|लियो बसबारे के भन्छन्?|They’re always late / They’re expensive / They’re dirty`,
    rw: ['A city without cars? Last June, one town closed its centre to cars for a month. At first, shop owners were worried. “I thought I’d lose my customers,” says Mina, who sells shoes. However, the result was a surprise: more people walked, and sales increased. The air was also cleaner. Although some drivers were angry, the town has decided to do it again.', 'Should your town close its centre to cars? Write about 120 words.', 'In my opinion, our town should close its centre to cars, at least at weekends. First, the air would be cleaner, and it would be safer for children. In the article, the shops also sold more, because people who walk stop and look. However, there are some problems. My grandmother can’t walk far, so she would need a small bus. If the government built a car park outside the centre, drivers would be less angry. We have already tried a car-free day during the festival, and everybody enjoyed it. Although it won’t be easy, I think we should try it for one month and then decide.'],
  },
];
