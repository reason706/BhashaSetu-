import type { LessonSeed } from './build';

// Part 3 (A2): Everyday English. Lessons 30-41.
export const PART_3: LessonSeed[] = [
  {
    n: 30, id: 'yesterday', t: 'Yesterday', np: 'हिजो', can: 'tell someone what you did and didn’t do.', unit: 12,
    w: `arrive|əˈraɪv|verb|आइपुग्नु|We arrived at ten.|हामी दस बजे आइपुग्यौँ।
stay in|ˌsteɪ ˈɪn|phrasal verb|घरमै बस्नु|I stayed in on Saturday.|शनिबार म घरमै बसेँ।
go out|ˌɡəʊ ˈaʊt|phrasal verb|बाहिर निस्कनु|We go out on Fridays.|हामी शुक्रबार बाहिर निस्कन्छौँ।
clean up|ˌkliːn ˈʌp|phrasal verb|सफा गर्नु|He cleaned up the kitchen.|उनले भान्सा सफा गरे।
ago|əˈɡəʊ|adverb|अघि|I called you two hours ago.|मैले दुई घण्टाअघि फोन गरेँ।
last week|ˌlɑːst ˈwiːk|adverb|गत हप्ता|She started last week.|उनले गत हप्ता सुरु गरिन्।
invite|ɪnˈvaɪt|verb|निम्त्याउनु|They invited us to dinner.|उनीहरूले हामीलाई खानामा निम्त्याए।
enjoy|ɪnˈdʒɔɪ|verb|रमाइलो मान्नु|I enjoyed the film.|मलाई फिल्म रमाइलो लाग्यो।
film|fɪlm|noun|फिल्म|We watched a film.|हामीले फिल्म हेर्‍यौँ।
alone|əˈləʊn|adverb|एक्लै|He walked home alone.|उनी एक्लै घर हिँडे।`,
    p: ['Three sounds of -ed', '-ed का तीन ध्वनि छन्: walked /t/, played /d/, wanted /ɪd/। t वा d पछि मात्र थप भाग बोलिन्छ।', `walked|wɔːkt|वोक्ट: एउटै भाग|वाकेड
played|pleɪd|प्लेइड: एउटै भाग|प्लेयेड
WAN·ted|ˈwɒntɪd|वन्ट्-इड: दुई भाग|वान्ट्ड
ar·RIVED|əˈraɪvd|अ-राइभ्ड|अराइबेड`],
    s: ['Adding -ed', '-ed थप्ने', 'stop → stopped · study → studied · live → lived', 'छोटो स्वर + एक व्यञ्जन: दोब्बर। व्यञ्जन + y: ied। अन्त्यमा e भए d मात्र।', `stop + ed|stopped|stoped|stopt
study + ed|studied|studyed|studyied
arrive + ed|arrived|arriveed|arrivd
play + ed|played|plaied|playd`],
    g: ['Past simple: I cooked, I didn’t cook', 'बितेको काम', 'सकिएको कामका लागि क्रियामा -ed। नकारमा didn’t + साधारण क्रिया: "didn’t went" गलत, "didn’t go" सही।', 'Regular verbs add -ed for every person; Not: didn’t + plain verb; Question: Did you + plain verb?'],
    cmp: ['We:S=हामीले ~ watched:V=हेर्‍यौँ ~ a film:O=फिल्म ~ last night:M=हिजो राति || हामीले हिजो राति फिल्म हेर्‍यौँ।', 'I:S=मैले ~ didn’t cook:V=पकाइनँ ~ dinner:O=खाना || मैले खाना पकाइनँ।'],
    q: `She ___ at home yesterday.|हिजो उनी घरमै बसिन्।|stayed / stays / staying|हिजो: -ed।
I ___ call him.|मैले उनलाई फोन गरिनँ।|didn’t / don’t / wasn’t|बितेको नकार: didn’t।
He didn’t ___ the film.|उनलाई फिल्म रमाइलो लागेन।|enjoy / enjoyed / enjoying|didn’t पछि साधारण क्रिया।
___ you clean the room?|कोठा सफा गर्नुभयो?|Did / Do / Were|बितेको प्रश्न: Did।`,
    d: ['How was your weekend?', 'सप्ताहन्त कस्तो रह्यो?', 'Monday morning at work'],
    lines: `Omar: Did you go out at the weekend? = सप्ताहन्तमा बाहिर जानुभयो?
Maya: No, I stayed in on Saturday. I cleaned up the flat. = गइनँ, शनिबार घरमै बसेँ। फ्ल्याट सफा गरेँ।
Omar: And on Sunday? = अनि आइतबार?
Maya: Asha invited us to dinner. We cooked momos and watched a film. = आशाले खानामा निम्त्याइन्। हामीले मःम पकायौँ र फिल्म हेर्‍यौँ।
Omar: Did you enjoy it? = रमाइलो भयो?
Maya: The momos, yes. I didn’t like the film! What about you? = मःम त रमाइलो। फिल्म मन परेन! अनि तपाईं?
Omar: I worked. I finished two hours ago! = मैले काम गरेँ। दुई घण्टाअघि मात्र सकेँ!`,
    dq: `What did Maya do on Saturday?|शनिबार मायाले के गरिन्?|She cleaned the flat / She watched a film / She worked
What didn’t Maya like?|मायालाई के मन परेन?|The film / The momos / The flat`,
    rw: ['Dear Mum, we arrived in Pokhara on Friday. We walked round the lake and visited a temple. It rained in the afternoon, so we stayed in and played cards. I didn’t want to come home! Love, Asha', 'Write a postcard about a day out. Use five past verbs.', 'Dear Ram, we visited Chitwan last week. We arrived at noon. We watched the birds and walked by the river. I didn’t see a tiger. I enjoyed the food. Love, Sita'],
  },
  {
    n: 31, id: 'my-dashain-holiday', t: 'My Dashain holiday', np: 'मेरो दसैँ बिदा', can: 'talk about a trip or a festival and ask about someone else’s.', unit: 2,
    w: `festival|ˈfestɪvəl|noun|चाडपर्व|Dashain is a big festival.|दसैँ ठूलो चाड हो।
gift|ɡɪft|noun|उपहार|I bought gifts for my parents.|मैले आमाबुबालाई उपहार किनेँ।
feast|fiːst|noun|भोज|We had a feast at home.|हामीले घरमा भोज खायौँ।
village|ˈvɪlɪdʒ|noun|गाउँ|My village is in the hills.|मेरो गाउँ पहाडमा छ।
come back|ˌkʌm ˈbæk|phrasal verb|फर्कनु|We came back on Sunday.|हामी आइतबार फर्क्यौँ।
dress up|ˌdres ˈʌp|phrasal verb|सजिनु|Everyone dressed up.|सबै सजिए।
get together|ˌɡet təˈɡeðə|phrasal verb|भेला हुनु|The whole family got together.|पूरै परिवार भेला भयो।
parents|ˈpeərənts|noun (plural)|आमाबुबा|My parents live in the village.|मेरा आमाबुबा गाउँमा बस्नुहुन्छ।
kite|kaɪt|noun|चङ्गा|The children flew kites.|केटाकेटीले चङ्गा उडाए।
holiday|ˈhɒlədeɪ|noun|बिदा|How was your holiday?|तपाईंको बिदा कस्तो रह्यो?`,
    p: ['Vowels that change in the past', 'धेरै क्रियामा बीचको स्वर फेरिन्छ: drink / drank, give / gave। स्वर स्पष्ट भएन भने समय नै बुझिँदैन।', `drank|dræŋk|ड्र्याङ्क|ड्रिङ्क (अहिले)
gave|ɡeɪv|गेइभ्|गिभ (give)
bought|bɔːt|बोट: gh मौन|बोघ्ट
FES·ti·val|ˈfestɪvəl|फेस्-टि-भल|फेस्टिबल`],
    s: ['bought, thought, caught', 'bought, thought, caught', '-ought · -aught = /ɔːt/', 'gh बोलिँदैन, तर लेखिन्छ।', `buy, past|bought|buyed|bout
think, past|thought|thinked|thougt
catch, past|caught|catched|cought
bring, past|brought|bringed|brougt`],
    g: ['Irregular past: went, saw, bought', 'अनियमित भूतकाल', 'केही क्रियामा -ed लाग्दैन: go / went, see / saw, buy / bought। प्रश्न र नकारमा फेरि साधारण रूप: Did you go? कारण बताउन to + क्रिया।', 'Learn the past form with the verb: go, went; Did you see…? not Did you saw…?; to + verb gives a reason: I went home to see my parents'],
    cmp: ['I:S=म ~ went:V=गएँ ~ home:M=घर ~ to see my parents:M=आमाबुबालाई भेट्न || म आमाबुबालाई भेट्न घर गएँ।', 'We:S=हामीले ~ bought:V=किन्यौँ ~ gifts:O=उपहार ~ for everyone:M=सबैलाई || हामीले सबैलाई उपहार किन्यौँ।'],
    q: `I ___ to my village.|म गाउँ गएँ।|went / goed / go|go को भूतकाल went।
Did you ___ kites?|चङ्गा देख्नुभयो?|see / saw / seen|Did पछि साधारण रूप।
I went home ___ my parents.|म आमाबुबा भेट्न घर गएँ।|to see / for see / see|कारण: to + क्रिया।
She ___ me a gift.|उनले मलाई उपहार दिइन्।|gave / gived / give|give को भूतकाल gave।`,
    d: ['My Dashain holiday', 'मेरो दसैँ बिदा', 'Back at work after the holiday'],
    lines: `Omar: Welcome back! Where did you go? = स्वागत छ! कहाँ जानुभयो?
Maya: I went home to see my parents. It was Dashain. = म आमाबुबा भेट्न घर गएँ। दसैँ थियो।
Omar: What did you do? = के-के गर्नुभयो?
Maya: The whole family got together. We dressed up and had a feast. = पूरै परिवार भेला भयो। हामी सजियौँ र भोज खायौँ।
Omar: Did the children enjoy it? = केटाकेटीलाई रमाइलो भयो?
Maya: Yes! They flew kites and got money from everyone. = हो! चङ्गा उडाए र सबैबाट पैसा पाए।
Omar: When did you come back? = कहिले फर्कनुभयो?
Maya: Last night. I brought you some sweets! = हिजो राति। तपाईंलाई मिठाई ल्याएकी छु!`,
    dq: `Why did Maya go home?|माया घर किन गइन्?|To see her parents / To buy gifts / To work
What did the children do?|केटाकेटीले के गरे?|They flew kites / They cooked / They came back late`,
    rw: ['Holi is in spring. Last year we got together in the street. We threw colours and drank sweet milk. My sister took photos. We came back home at two, tired and very happy.', 'Write about a festival you know well. Say where you went, what you did and what you ate.', 'Last Tihar I went to my village. We cleaned the house and bought lights. My sister gave me a gift. We ate sweets and sang songs. I came back after five days.'],
  },
  {
    n: 32, id: 'plans-and-weather', t: 'Plans and weather', np: 'योजना र मौसम', can: 'make a plan and change it if the weather changes.', unit: 6,
    w: `weather|ˈweðə|noun|मौसम|The weather is good today.|आज मौसम राम्रो छ।
cloudy|ˈklaʊdi|adjective|बदली|It’s cloudy this morning.|आज बिहान बदली छ।
storm|stɔːm|noun|आँधी|There’s going to be a storm.|आँधी आउँदै छ।
plan|plæn|noun, verb|योजना; योजना बनाउनु|What’s the plan?|योजना के छ?
trip|trɪp|noun|भ्रमण, यात्रा|We’re planning a trip.|हामी भ्रमणको योजना बनाउँदै छौँ।
set off|ˌset ˈɒf|phrasal verb|हिँड्नु, प्रस्थान गर्नु|We set off at six.|हामी छ बजे हिँड्छौँ।
stay over|ˌsteɪ ˈəʊvə|phrasal verb|रात बिताउनु|You can stay over at my place.|तपाईं मेरोमा रात बिताउन सक्नुहुन्छ।
look forward to|ˌlʊk ˈfɔːwəd tə|phrasal verb|उत्सुकतापूर्वक पर्खनु|I’m looking forward to the trip.|म यात्राको प्रतीक्षामा छु।
February|ˈfebruəri|noun|फेब्रुअरी|It’s cold in February.|फेब्रुअरीमा जाडो हुन्छ।
tomorrow|təˈmɒrəʊ|adverb|भोलि|I’m working tomorrow.|भोलि मेरो काम छ।`,
    p: ['weather and travel: /w/ and /v/', 'weather मा ओठ गोलो, travel मा दाँतले ओठ छुन्छ। going to को to कमजोर /tə/ हुन्छ।', `WEA·ther|ˈweðə|वेद़्-अ: ओठ गोलो|भेदर
TRA·vel|ˈtrævəl|ट्र्याभ्-ल: दाँत र ओठ|ट्राबल
to·MO·rrow|təˈmɒrəʊ|ट-मर्-ओउ: बीच बलियो|TOmorrow
FEB·ru·ary|ˈfebruəri|फेब्-रु-रि|फेब्रुवारी (बराबर)`],
    s: ['The twelve months', 'बाह्र महिना', 'January, February … capital letter', 'महिनाको नाम ठूलो अक्षरबाट। February मा पहिलो r नबिर्सनुहोस्।', `महिना २|February|Febuary|Februry
महिना १|January|Januray|Jenuary
महिना ८|August|Augest|Agust
महिना ९|September|Septembar|Setember`],
    g: ['going to and I’m meeting', 'योजना: going to', 'मनमा सोचेको योजना: I’m going to visit। समय मिलाइसकेको: I’m meeting Asha at five।', 'am, is, are + going to + verb for a plan; Present continuous for a fixed time: We’re leaving at six; Look at those clouds! It’s going to rain'],
    cmp: ['We:S=हामी ~ are going to visit:V=जाने योजनामा छौँ ~ Pokhara:O=पोखरा || हामी पोखरा जाने योजनामा छौँ।', 'I:S=म ~ am meeting:V=भेट्दै छु ~ Asha:O=आशालाई ~ tomorrow:M=भोलि || म भोलि आशालाई भेट्दै छु।'],
    q: `Look at the clouds. It ___ rain.|बादल हेर। पानी पर्ने भयो।|is going to / goes to / going to|प्रमाण देखिँदा is going to।
We ___ going to stay over.|हामी रात बिताउने छौँ।|are / do / will|are going to।
I’m ___ the dentist at three tomorrow.|भोलि तीन बजे दाँतको डाक्टर भेट्दै छु।|seeing / see / going see|मिलाइसकेको समय: -ing।
I’m looking forward to ___ you.|तपाईंलाई भेट्न उत्सुक छु।|seeing / see / saw|look forward to + -ing।`,
    d: ['A trip to Pokhara', 'पोखरा भ्रमण', 'Planning a weekend away'],
    lines: `Asha: Are we still going to Pokhara this weekend? = हामी यो सप्ताहन्त पोखरा जाँदै छौँ नि?
Maya: Yes! I’m really looking forward to it. = हो! म धेरै उत्सुक छु।
Asha: What’s the plan? = योजना के छ?
Maya: We’re going to set off at six. The bus takes seven hours. = हामी छ बजे हिँड्ने। बसलाई सात घण्टा लाग्छ।
Asha: What about the weather? = मौसम नि?
Maya: It’s going to be cloudy, and there’s a storm on Sunday. = बदली हुने छ, अनि आइतबार आँधी छ।
Asha: Then let’s stay over and come back on Monday. = त्यसो भए बसौँ र सोमबार फर्कौँ।
Maya: Good idea. I’m calling the hotel now. = राम्रो विचार। म अहिले होटलमा फोन गर्दै छु।`,
    dq: `When are they going to come back?|उनीहरू कहिले फर्कने छन्?|On Monday / On Sunday / On Saturday
Why do they change the plan?|योजना किन फेरे?|There’s a storm on Sunday / The bus is late / The hotel is full`,
    rw: ['Saturday: sunny in the morning, cloudy later, 22 degrees. Sunday: storms and heavy rain, 15 degrees. Monday: cold but dry.', 'Read the forecast. Write an invitation for the best day, with a time and a place.', 'Hi Ram! It’s going to be sunny on Saturday morning. We’re going to walk to the lake. Do you want to come? We’re meeting at the bus stop at eight.'],
  },
  {
    n: 33, id: 'ill-call-you', t: 'I’ll call you', np: 'म तपाईंलाई फोन गर्छु', can: 'handle a short phone call, offer help and make a promise.', unit: 11,
    w: `call back|ˌkɔːl ˈbæk|phrasal verb|फेरि फोन गर्नु|I’ll call you back later.|म पछि फेरि फोन गर्छु।
hold on|ˌhəʊld ˈɒn|phrasal verb|एकछिन पर्खनु|Hold on, please.|एकछिन पर्खनुहोस्।
hang up|ˌhæŋ ˈʌp|phrasal verb|फोन राख्नु|Don’t hang up!|फोन नराख्नुहोस्!
reply|rɪˈplaɪ|verb, noun|जवाफ दिनु; जवाफ|She didn’t reply.|उनले जवाफ दिइनन्।
promise|ˈprɒmɪs|verb, noun|वाचा गर्नु; वाचा|I promise I’ll come.|म आउँछु, वाचा गर्छु।
battery|ˈbætəri|noun|ब्याट्री|My battery is low.|मेरो ब्याट्री कम छ।
soon|suːn|adverb|चाँडै|I’ll see you soon.|चाँडै भेटौँला।
moment|ˈməʊmənt|noun|एकछिन, क्षण|Just a moment, please.|एकछिन है।
send|send|verb|पठाउनु|I’ll send you a message.|म तपाईंलाई सन्देश पठाउँछु।
worry|ˈwʌri|verb|चिन्ता गर्नु|Don’t worry.|चिन्ता नगर्नुहोस्।`,
    p: ['Dark L in I’ll and call', 'शब्दको अन्त्यको L गाढा हुन्छ: जिब्रोको पछाडिको भाग माथि उठ्छ। I’ll छिटो भन्दा "आइल" जस्तो सुनिन्छ।', `I’ll|aɪl|आइ-ल्: छोटो|आई विल
call|kɔːl|कोल्: लामो ओ|कल
PRO·mise|ˈprɒmɪs|प्रम्-इस: अन्त्य छोटो|प्रोमाइज
re·PLY|rɪˈplaɪ|रि-प्लाइ: दोस्रो बलियो|REply`],
    s: ['Text message words', 'सन्देशका छोटा शब्द', 'u → you · pls → please · thx → thanks', 'साथीलाई छोटो लेख्न मिल्छ, तर कार्यालयमा पूरा शब्द लेख्नुहोस्।', `pls|please|pleas|plese
thx|thanks|thankes|thancks
u|you|yu|yuo
2moro|tomorrow|tommorow|tomorow`],
    g: ['will: offers, promises, quick decisions', 'will: प्रस्ताव, वाचा, तुरुन्तको निर्णय', 'भन्दाभन्दै गरेको निर्णय वा वाचामा will। पहिले नै सोचेको योजनामा going to। मद्दत गर्न खोज्दा Shall I…?', 'I’ll + plain verb for an offer or a promise; Decide now: I’ll. Planned before: I’m going to; Shall I help? offers help; won’t = will not'],
    cmp: ['I:S=म ~ will call:V=फोन गर्छु ~ you:O=तपाईंलाई ~ later:M=पछि || म तपाईंलाई पछि फोन गर्छु।', 'Shall:C=म ~ I:S=म ~ carry:V=बोकिदिऊँ ~ your bag:O=तपाईंको झोला || म तपाईंको झोला बोकिदिऊँ?'],
    q: `The phone is ringing. I ___ it!|फोन बज्यो। म उठाउँछु!|’ll answer / am answering / answer|तुरुन्तको निर्णय: I’ll।
___ I open the window for you?|झ्याल खोलिदिऊँ?|Shall / Will / Do|प्रस्ताव: Shall I।
I promise I ___ be late.|वाचा गर्छु, ढिलो गर्दिनँ।|won’t / don’t / am not|will not = won’t।
Don’t worry. I’ll ___ you back.|चिन्ता नगर्नुहोस्। म फेरि फोन गर्छु।|call / calling / to call|will पछि साधारण क्रिया।`,
    d: ['Leaving a message', 'सन्देश छोड्दै', 'Maya phones the clinic'],
    lines: `Receptionist: Good morning, Park Clinic. = शुभ प्रभात, पार्क क्लिनिक।
Maya: Hello, this is Maya Rai. Can I speak to Doctor Green, please? = नमस्ते, म माया राई बोल्दै छु। डाक्टर ग्रिनसँग कुरा गर्न सक्छु?
Receptionist: Hold on, please. I’m sorry, she’s busy. Shall I take a message? = एकछिन है। माफ गर्नुहोस्, उहाँ व्यस्त हुनुहुन्छ। सन्देश लिऊँ?
Maya: Yes, please. Can she call me back? = हजुर। उहाँले मलाई फेरि फोन गर्न सक्नुहुन्छ?
Receptionist: Of course. What’s your number? = अवश्य। तपाईंको नम्बर?
Maya: It’s 0771 245. My battery is low, so I’ll send it in a text too. = ०७७१ २४५। ब्याट्री कम छ, त्यसैले म सन्देशमा पनि पठाउँछु।
Receptionist: Don’t worry. She’ll call you before five. = चिन्ता नगर्नुहोस्। उहाँले पाँच बजेअघि फोन गर्नुहुनेछ।`,
    dq: `Why can’t Maya speak to the doctor?|माया डाक्टरसँग किन कुरा गर्न सक्दिनन्?|The doctor is busy / The clinic is closed / The number is wrong
What will the doctor do?|डाक्टरले के गर्नेछिन्?|Call before five / Send a text / See Maya at five`,
    rw: ['1. Hi, I’m on the bus. Battery low. Talk later! 2. Can you call the bank, please? 3. Sorry, I can’t come tonight. 4. Shall I bring food?', 'Write polite replies to messages 3 and 4.', '3. Don’t worry! I’ll see you next week. 4. Yes, please. That’s very kind. I’ll make the tea.'],
  },
  {
    n: 34, id: 'better-cheaper-best', t: 'Better, cheaper, best', np: 'राम्रो, सस्तो, सबैभन्दा राम्रो', can: 'compare two things and say which you prefer.', unit: 11,
    w: `better|ˈbetə|adjective|अझ राम्रो|This phone is better.|यो फोन अझ राम्रो छ।
expensive|ɪkˈspensɪv|adjective|महँगो|It’s too expensive.|यो धेरै महँगो छ।
heavy|ˈhevi|adjective|गह्रौँ|This bag is heavier.|यो झोला अझ गह्रौँ छ।
modern|ˈmɒdən|adjective|आधुनिक|I like modern houses.|मलाई आधुनिक घर मन पर्छ।
reliable|rɪˈlaɪəbəl|adjective|भरपर्दो|It’s a reliable car.|यो भरपर्दो गाडी हो।
prefer|prɪˈfɜː|verb|बढी मन पराउनु|I prefer the blue one.|मलाई नीलो बढी मन पर्छ।
try on|ˌtraɪ ˈɒn|phrasal verb|लगाएर हेर्नु|Can I try on this shirt?|यो कमिज लगाएर हेर्न सक्छु?
take back|ˌteɪk ˈbæk|phrasal verb|फिर्ता गर्नु|I took the shoes back.|मैले जुत्ता फिर्ता गरेँ।
sell out|ˌsel ˈaʊt|phrasal verb|बिकेर सकिनु|The tickets sold out.|टिकट बिकेर सकियो।
size|saɪz|noun|साइज|What size are you?|तपाईंको साइज कति हो?`,
    p: ['Weak -er and than', '-er को अन्त्य कमजोर /ə/ हो र than /ðən/ हुन्छ: CHEAper than। बलियो भाग विशेषणमा पर्छ।', `CHEA·per|ˈtʃiːpə|ची-प: अन्त्य कमजोर|चिपर्र
ex·PEN·sive|ɪkˈspensɪv|इक्-स्पेन्-सिभ्: बीच बलियो|EXpensive
re·LI·a·ble|rɪˈlaɪəbəl|रि-लाइ-अ-बल|रिलाएबल (बराबर)
pre·FER|prɪˈfɜː|प्रि-फअ: दोस्रो बलियो|PREfer`],
    s: ['big → bigger, happy → happier', '-er र -est थप्ने', 'double after a short vowel · y → i', 'छोटो स्वर + एक व्यञ्जन भए दोब्बर; व्यञ्जन + y भए i।', `big + er|bigger|biger|biggar
happy + er|happier|happyer|happer
hot + est|hottest|hotest|hotist
heavy + er|heavier|heavyer|heavyier`],
    g: ['cheaper than, the cheapest, as cheap as', 'तुलना', 'छोटो विशेषण: -er than। लामो: more … than। सबैभन्दा: the …est / the most …। "भन्दा" को ठाउँमा than, विशेषणपछि।', 'Short word: cheaper than. Long word: more expensive than; the best, the cheapest, the most modern; as good as = equal; much and a bit make it exact'],
    cmp: ['This phone:S=यो फोन ~ is:V=छ ~ cheaper:O=सस्तो ~ than that one:M=त्योभन्दा || यो फोन त्योभन्दा सस्तो छ।', 'It:S=यो ~ is:V=हो ~ the best phone:O=सबैभन्दा राम्रो फोन ~ in the shop:M=पसलको || यो पसलको सबैभन्दा राम्रो फोन हो।'],
    q: `This bag is ___ than that one.|यो झोला त्योभन्दा गह्रौँ छ।|heavier / more heavy / heavy|heavy → heavier।
It’s the ___ phone in the shop.|यो पसलको सबैभन्दा महँगो फोन हो।|most expensive / more expensive / expensivest|लामो शब्द: the most।
My room is as big ___ yours.|मेरो कोठा तपाईंको जत्तिकै ठूलो छ।|as / than / like|as … as।
This one is ___ than mine.|यो मेरोभन्दा राम्रो छ।|better / gooder / more good|good → better।`,
    d: ['Choosing a new phone', 'नयाँ फोन छान्दै', 'In a phone shop'],
    lines: `Maya: Hi. Which phone is better, this one or that one? = नमस्ते। कुन फोन राम्रो छ, यो कि त्यो?
Seller: This one is more modern, but it’s more expensive. = यो बढी आधुनिक छ, तर महँगो छ।
Maya: And that one? = अनि त्यो?
Seller: It’s much cheaper, and the battery is better. = त्यो धेरै सस्तो छ, र ब्याट्री राम्रो छ।
Maya: Is it as reliable as this one? = त्यो यो जत्तिकै भरपर्दो छ?
Seller: Yes. It’s the most popular phone in the shop. = छ। यो पसलको सबैभन्दा लोकप्रिय फोन हो।
Maya: I prefer the cheaper one, then. Can I bring it back? = त्यसो भए म सस्तो नै लिन्छु। फिर्ता गर्न मिल्छ?
Seller: Yes, you can take it back in fourteen days. = मिल्छ, चौध दिनभित्र।`,
    dq: `Which phone does Maya choose?|मायाले कुन फोन छानिन्?|The cheaper one / The more modern one / She doesn’t choose
What is better on the cheaper phone?|सस्तो फोनमा के राम्रो छ?|The battery / The colour / The size`,
    rw: ['Bike A: fast and light, but the seat is hard. It’s the most expensive. Bike B: heavier and slower, but it’s more comfortable and much cheaper.', 'Write a short review. Compare two things that you own.', 'I have two bags. The black one is bigger and more modern. The old one is lighter and as strong as the new one. I prefer the old one because it’s more comfortable.'],
  },
  {
    n: 35, id: 'you-should-see-a-doctor', t: 'You should see a doctor', np: 'डाक्टरलाई देखाउनुपर्छ', can: 'describe a health problem and give advice.', unit: 11,
    w: `fever|ˈfiːvə|noun|ज्वरो|I have a fever.|मलाई ज्वरो आएको छ।
cough|kɒf|noun, verb|खोकी; खोक्नु|He has a bad cough.|उनलाई धेरै खोकी लागेको छ।
medicine|ˈmedsən|noun|औषधि|Take this medicine.|यो औषधि खानुहोस्।
appointment|əˈpɔɪntmənt|noun|भेट्ने समय|I have an appointment at ten.|मेरो दस बजे भेट्ने समय छ।
tablet|ˈtæblət|noun|चक्की|Take one tablet a day.|दिनको एक चक्की खानुहोस्।
lie down|ˌlaɪ ˈdaʊn|phrasal verb|पल्टनु|You should lie down.|तपाईं पल्टनुपर्छ।
throw up|ˌθrəʊ ˈʌp|phrasal verb|बान्ता गर्नु|She threw up twice.|उनले दुई पटक बान्ता गरिन्।
get over|ˌɡet ˈəʊvə|phrasal verb|निको हुनु|It takes a week to get over a cold.|रुघा निको हुन एक हप्ता लाग्छ।
pain|peɪn|noun|दुखाइ|I have a pain in my back.|मेरो ढाड दुखेको छ।
rest|rest|noun, verb|आराम; आराम गर्नु|You need some rest.|तपाईंलाई आराम चाहिन्छ।`,
    p: ['Weak should, strong next verb', '"You should REST" मा should कमजोर /ʃəd/ र क्रिया बलियो। must पनि /məst/ हुन्छ।', `FE·ver|ˈfiːvə|फी-भ: दुवै दाँत र ओठ|फिबर
cough|kɒf|कफ्: gh को ध्वनि /f/|कोघ
ME·di·cine|ˈmedsən|मेड्-सन: दुई भाग|मेडिसिन
a·PPOINT·ment|əˈpɔɪntmənt|अ-पोइन्ट्-मन्ट|APpointment`],
    s: ['could, should, would', 'could, should, would', '-ould = /ʊd/, silent l', 'तीनैमा l मौन हुन्छ तर लेखिन्छ।', `/ʃʊd/|should|shoud|shuld
/kʊd/|could|coud|culd
/wʊd/|would|woud|wuld
/kɒf/|cough|coff|cogh`],
    g: ['should, must, have to', 'गर्नुपर्छ: should, must, have to', 'सल्लाह: should। नियम वा जरुरी: must / have to। ध्यान दिनुहोस्: mustn’t = नगर्नू, don’t have to = नगरे पनि हुन्छ।', 'should gives advice; must and have to are stronger; mustn’t = it is not allowed; don’t have to = it is not necessary'],
    cmp: ['You:S=तपाईंले ~ should see:V=देखाउनुपर्छ ~ a doctor:O=डाक्टरलाई || तपाईंले डाक्टरलाई देखाउनुपर्छ।', 'You:S=तपाईंले ~ mustn’t drink:V=पिउनु हुँदैन ~ cold water:O=चिसो पानी || तपाईंले चिसो पानी पिउनु हुँदैन।'],
    q: `You look tired. You ___ rest.|थाकेको देखिनुहुन्छ। आराम गर्नुपर्छ।|should / should to / are|should + क्रिया, to छैन।
It’s free. You ___ pay.|सित्तैँ हो। तिर्नु पर्दैन।|don’t have to / mustn’t / shouldn’t to|आवश्यक छैन: don’t have to।
You ___ smoke in a hospital.|अस्पतालमा चुरोट खान पाइँदैन।|mustn’t / don’t have to / must|मनाही: mustn’t।
She has ___ take two tablets a day.|उनले दिनको दुई चक्की खानुपर्छ।|to / must / for|has to।`,
    d: ['At the doctor’s', 'डाक्टरकहाँ', 'In the doctor’s room'],
    lines: `Doctor: Come in. What’s the matter? = आउनुहोस्। के भयो?
Omar: I have a fever and a bad cough. I threw up last night. = मलाई ज्वरो र धेरै खोकी छ। हिजो राति बान्ता गरेँ।
Doctor: How long have you felt ill? = कहिलेदेखि बिरामी हुनुहुन्छ?
Omar: For three days. Do I have to go to hospital? = तीन दिनदेखि। अस्पताल जानुपर्छ?
Doctor: No, you don’t have to. But you should lie down and drink water. = पर्दैन। तर पल्टनुपर्छ र पानी पिउनुपर्छ।
Omar: Should I take any medicine? = औषधि खानुपर्छ?
Doctor: Take one tablet after food. You mustn’t take more than three a day. = खानापछि एक चक्की। दिनमा तीनभन्दा बढी खानु हुँदैन।
Omar: Thank you, doctor. = धन्यवाद, डाक्टर।`,
    dq: `What must Omar not do?|ओमारले के गर्नु हुँदैन?|Take more than three tablets a day / Drink water / Lie down
Does Omar have to go to hospital?|ओमारले अस्पताल जानुपर्छ?|No, he doesn’t have to / Yes, today / Yes, in three days`,
    rw: ['Have you got a cold? You should rest and drink a lot of water. You don’t have to see a doctor for a cold. But if you have a fever for more than three days, you must make an appointment.', 'A friend has a fever and a headache. Write four lines of advice.', 'Hi Sam. You should lie down and drink water. You mustn’t go to work today. You don’t have to cook, I’ll bring food. If you have a fever tomorrow, you should see a doctor.'],
  },
  {
    n: 36, id: 'on-the-way', t: 'On the way', np: 'बाटोमा', can: 'buy a ticket and ask politely for travel information.', unit: 11,
    w: `platform|ˈplætfɔːm|noun|प्लेटफर्म|The train leaves from platform two.|रेल प्लेटफर्म दुईबाट छुट्छ।
passport|ˈpɑːspɔːt|noun|राहदानी|Can I see your passport?|तपाईंको राहदानी हेर्न सक्छु?
delay|dɪˈleɪ|noun|ढिलाइ|There’s a delay of ten minutes.|दस मिनेट ढिलाइ छ।
luggage|ˈlʌɡɪdʒ|noun|सामान, लगेज|Where can I leave my luggage?|म सामान कहाँ राख्न सक्छु?
get on|ˌɡet ˈɒn|phrasal verb|(गाडीमा) चढ्नु|Get on the number five bus.|पाँच नम्बर बसमा चढ्नुहोस्।
get off|ˌɡet ˈɒf|phrasal verb|(गाडीबाट) ओर्लनु|Get off at the park.|पार्कमा ओर्लनुहोस्।
pick up|ˌpɪk ˈʌp|phrasal verb|लिन आउनु|I’ll pick you up at six.|म छ बजे लिन आउँछु।
return|rɪˈtɜːn|noun, verb|दुईतर्फी टिकट; फर्कनु|A return to Pokhara, please.|पोखराको दुईतर्फी टिकट दिनुहोस्।
seat|siːt|noun|सिट|Is this seat free?|यो सिट खाली छ?
journey|ˈdʒɜːni|noun|यात्रा|Have a good journey!|यात्रा शुभ होस्!`,
    p: ['Linking words together', 'व्यञ्जनपछि स्वर आए जोडेर भनिन्छ: get off at → "ge-to-fat", an apple → "a-napple"। शब्द-शब्द नछुट्याउनुहोस्।', `PLAT·form|ˈplætfɔːm|प्ल्याट्-फोम: फ मा दाँत|प्लेटफर्म
PASS·port|ˈpɑːspɔːt|पास्-पोट|पासपोर्ट्ट
LUG·gage|ˈlʌɡɪdʒ|लग्-इज: अन्त्य नरम|लगेज (लामो)
JOUR·ney|ˈdʒɜːni|जअ-नि: r नबोलिने|जर्नी`],
    s: ['ai / ay and oa / ow', 'ai / ay र oa / ow', 'middle: train, coach · end: delay, slow', 'बीचमा ai / oa, अन्त्यमा ay / ow।', `/dɪˈleɪ/|delay|delai|dilay
/kəʊtʃ/|coach|cowch|cotch
/treɪn/|train|trayn|tran
/ˈlʌɡɪdʒ/|luggage|lugage|luggege`],
    g: ['to, from, through, by · Could you…?', 'यात्राका सम्बन्धसूचक शब्द', 'गन्तव्यमा to, साधनमा by: go to Pokhara by bus। home अघि to हुँदैन। Can भन्दा Could बढी नम्र।', 'go to a place, but go home; by bus, by train, but on foot; in a car, on a bus; Could you tell me…? is very polite'],
    cmp: ['I:S=म ~ go:V=जान्छु ~ to work:M=काममा ~ by bus:M=बसमा || म बसमा काममा जान्छु।', 'The train:S=रेल ~ leaves:V=छुट्छ ~ from platform two:M=प्लेटफर्म दुईबाट ~ at nine:M=नौ बजे || रेल नौ बजे प्लेटफर्म दुईबाट छुट्छ।'],
    q: `I go to work ___ bus.|म बसमा काममा जान्छु।|by / with / in the|साधन: by bus।
We went ___ home at ten.|हामी दस बजे घर गयौँ।|(no word) / to / at|go home मा to छैन।
Get ___ the bus at the park.|पार्कमा बसबाट ओर्लनुहोस्।|off / out / down|bus बाट: get off।
___ you tell me the time, please?|कृपया समय भनिदिनुहुन्छ?|Could / Do / Should|नम्र अनुरोध: Could you।`,
    d: ['At the bus station', 'बसपार्कमा', 'At the ticket window'],
    lines: `Maya: Excuse me, could you tell me the time of the next bus to Pokhara? = माफ गर्नुहोस्, पोखरा जाने अर्को बस कति बजे छ भनिदिनुहुन्छ?
Clerk: It leaves at nine from stop four, but there’s a delay. = नौ बजे, बिसौनी चारबाट। तर ढिलाइ छ।
Maya: How long is the delay? = कति ढिलाइ?
Clerk: About twenty minutes. Single or return? = करिब बीस मिनेट। एकतर्फी कि दुईतर्फी?
Maya: A return, please. Could I have a seat near the window? = दुईतर्फी। झ्यालनजिकको सिट पाउन सक्छु?
Clerk: Yes, seat six. You can leave your luggage over there. = सक्नुहुन्छ, सिट छ। सामान त्यहाँ राख्न सक्नुहुन्छ।
Maya: Where do I get off for the lake? = ताल जान कहाँ ओर्लने?
Clerk: Get off at the last stop. Have a good journey! = अन्तिम बिसौनीमा। यात्रा शुभ होस्!`,
    dq: `What time will the bus leave?|बस कति बजे छुट्ला?|About 9.20 / 9.00 / 8.40
What ticket does Maya buy?|मायाले कस्तो टिकट किनिन्?|A return / A single / Two singles`,
    rw: ['Bus 5. Kathmandu 07.00, Mugling 10.15, Pokhara 14.00. Bus 9. Kathmandu 09.00, Mugling 12.10, Pokhara 15.45. Sundays: no Bus 5.', 'It is Sunday. Write to a friend: say which bus you will take and when you will arrive.', 'Hi Gita! I’m coming by bus on Sunday. I’ll get on at nine and arrive at 15.45. Could you pick me up at the station?'],
  },
  {
    n: 37, id: 'what-happened', t: 'What happened?', np: 'के भयो?', can: 'tell a short story with a beginning, middle and end.', unit: 11,
    w: `accident|ˈæksɪdənt|noun|दुर्घटना|There was an accident.|दुर्घटना भयो।
suddenly|ˈsʌdənli|adverb|अचानक|Suddenly, the lights went out.|अचानक बत्ती गयो।
lose|luːz|verb|हराउनु|I lost my wallet.|मेरो पर्स हरायो।
wallet|ˈwɒlɪt|noun|पर्स|My wallet was on the seat.|मेरो पर्स सिटमा थियो।
police|pəˈliːs|noun|प्रहरी|I called the police.|मैले प्रहरीलाई फोन गरेँ।
lucky|ˈlʌki|adjective|भाग्यमानी|You were lucky!|तपाईं भाग्यमानी हुनुहुन्थ्यो!
run away|ˌrʌn əˈweɪ|phrasal verb|भाग्नु|The dog ran away.|कुकुर भाग्यो।
find out|ˌfaɪnd ˈaʊt|phrasal verb|थाहा पाउनु|I found out later.|मैले पछि थाहा पाएँ।
give back|ˌɡɪv ˈbæk|phrasal verb|फिर्ता दिनु|She gave it back.|उनले फिर्ता दिइन्।
while|waɪl|joining word|गर्दागर्दै, जब|I fell while I was running.|दौडँदा-दौडँदै म लडेँ।`,
    p: ['Strong words tell the story', 'कथा भन्दा अर्थ बोक्ने शब्द मात्र बलियो: I LOST my WALlet on the BUS। my, on, the छिटो र कमजोर।', `SUD·den·ly|ˈsʌdənli|सड्-न्-लि|सुडेन्ली
AC·ci·dent|ˈæksɪdənt|याक्-सि-डन्ट|एक्सिडेन्ट (बराबर)
po·LICE|pəˈliːs|प-लीस: अन्त्य बलियो|पुलिस
lose|luːz|लूज़्: लामो|लुस (loose)`],
    s: ['Same sound, different word', 'उही ध्वनि, फरक शब्द', 'to, too, two · there, their, they’re', 'ध्वनि एउटै भए पनि अर्थअनुसार हिज्जे फेरिन्छ।', `पनि|too|to|two
उनीहरूको|their|there|they’re
उनीहरू … हुन्|they’re|their|there
हराउनु|lose|loose|loss`],
    g: ['I was walking when…', 'गर्दै थिएँ, अनि…', 'लामो काम was / were + -ing, बीचमा आउने छोटो काम साधारण भूतकाल: I was walking when I saw him।', 'was, were + -ing for the long action; Past simple for the short action; when + short action, while + long action; so gives a result, because gives a reason'],
    cmp: ['I:S=म ~ was waiting:V=पर्खिरहेको थिएँ ~ for the bus:M=बस || म बस पर्खिरहेको थिएँ।', 'A boy:S=एउटा केटाले ~ found:V=भेट्टायो ~ my wallet:O=मेरो पर्स || एउटा केटाले मेरो पर्स भेट्टायो।'],
    q: `I ___ when the phone rang.|फोन बज्दा म सुत्दै थिएँ।|was sleeping / slept / sleep|लामो काम: was + -ing।
While we were eating, the lights ___ out.|हामी खाँदै गर्दा बत्ती गयो।|went / were going / go|छोटो काम: साधारण भूतकाल।
It was raining, ___ we took a taxi.|पानी परिरहेको थियो, त्यसैले ट्याक्सी लियौँ।|so / because / but|परिणाम: so।
I was late ___ I missed the bus.|बस छुटेकाले ढिलो भएँ।|because / so / while|कारण: because।`,
    d: ['I lost my wallet', 'मेरो पर्स हरायो', 'Omar tells Maya a story'],
    lines: `Maya: You look tired. What happened? = थाकेको देखिनुहुन्छ। के भयो?
Omar: I lost my wallet on the bus yesterday! = हिजो बसमा मेरो पर्स हरायो!
Maya: Oh no! How? = ओहो! कसरी?
Omar: I was talking on the phone when the bus stopped, so I ran out. = बस रोकिँदा म फोनमा कुरा गर्दै थिएँ, त्यसैले हतारमा ओर्लेँ।
Maya: Did you call the police? = प्रहरीलाई फोन गर्नुभयो?
Omar: I was looking for the number when a boy ran after me. = नम्बर खोज्दै थिएँ, एउटा केटा पछ्याउँदै आयो।
Maya: And he had your wallet? = उसँग पर्स थियो?
Omar: Yes! He gave it back with all the money in it. I was so lucky. = हो! सबै पैसासहित फिर्ता दियो। म कति भाग्यमानी!`,
    dq: `What was Omar doing when the bus stopped?|बस रोकिँदा ओमार के गर्दै थिए?|Talking on the phone / Sleeping / Looking for his wallet
Who found the wallet?|पर्स कसले भेट्टायो?|A boy / The police / The driver`,
    rw: ['A dog on the train. On Monday, a small dog got on the 8.15 train alone. While people were reading, it sat on a seat and slept. At the last stop, a woman was waiting. The dog ran to her. “He does this every week,” she said.', 'Write a story in five sentences. Use “was …ing”, “suddenly” and “so”.', 'Last night I was cooking dinner. Suddenly the lights went out. I couldn’t see, so I dropped the rice. While I was cleaning up, my neighbour came with a lamp. We ate at her house!'],
  },
  {
    n: 38, id: 'looking-for-a-room', t: 'Looking for a room', np: 'कोठा खोज्दै', can: 'explain what you need and say what is wrong with a place.', unit: 10,
    w: `rent|rent|noun, verb|भाडा; भाडामा लिनु|How much is the rent?|भाडा कति हो?
deposit|dɪˈpɒzɪt|noun|धरौटी|You pay one month’s deposit.|एक महिनाको धरौटी तिर्नुपर्छ।
landlord|ˈlændlɔːd|noun|घरबेटी|The landlord is friendly.|घरबेटी मिलनसार छन्।
quiet|ˈkwaɪət|adjective|शान्त|I need a quiet room.|मलाई शान्त कोठा चाहिन्छ।
furniture|ˈfɜːnɪtʃə|noun|फर्निचर|There isn’t enough furniture.|पर्याप्त फर्निचर छैन।
nearby|ˌnɪəˈbaɪ|adverb|नजिकै|Is there a shop nearby?|नजिकै पसल छ?
move in|ˌmuːv ˈɪn|phrasal verb|सरेर आउनु|When can I move in?|म कहिले सर्न सक्छु?
move out|ˌmuːv ˈaʊt|phrasal verb|छोडेर जानु|He moved out last month.|उनी गत महिना सरे।
look for|ˈlʊk fə|phrasal verb|खोज्नु|I’m looking for a room.|म कोठा खोज्दै छु।
bill|bɪl|noun|बिल|Are bills included?|बिल समावेश छ?`,
    p: ['Two words, one strong beat', 'जोडिएका नाममा पहिलो भाग बलियो: BEDroom, LANDlord, BUS stop। दुवैलाई बराबर नभन्नुहोस्।', `LAND·lord|ˈlændlɔːd|ल्यान्ड्-लोड|ल्यान्ड-लर्ड (बराबर)
FUR·ni·ture|ˈfɜːnɪtʃə|फअ-नि-च|फर्निचर
de·PO·sit|dɪˈpɒzɪt|डि-पज़्-इट: बीच बलियो|DEposit
QUI·et|ˈkwaɪət|क्वाइ-अट: दुई भाग|क्वाइट (quite)`],
    s: ['One word or two?', 'एक शब्द कि दुई?', 'bathroom, bedroom · living room, washing machine', 'कुनै जोडिएर एक शब्द, कुनै छुट्टै लेखिन्छ। शब्दसँगै याद गर्नुहोस्।', `सुत्ने कोठा|bedroom|bed room|beadroom
बैठक कोठा|living room|livingroom|liveing room
शान्त|quiet|quite|quit
लुगा धुने मेसिन|washing machine|washingmachine|washing mashine`],
    g: ['too small, not big enough', 'धेरै सानो, पर्याप्त ठूलो छैन', 'too विशेषणको अगाडि, enough विशेषणको पछाडि तर नामको अगाडि: big enough, enough money।', 'too + adjective is a problem; adjective + enough, but enough + noun; a few chairs, a little money; something in a yes sentence, anything with not'],
    cmp: ['The room:S=कोठा ~ is:V=छ ~ too small:O=धेरै सानो ~ for two people:M=दुई जनालाई || कोठा दुई जनालाई धेरै सानो छ।', 'We:S=हामीसँग ~ don’t have:V=छैन ~ enough money:O=पर्याप्त पैसा || हामीसँग पर्याप्त पैसा छैन।'],
    q: `This flat is ___ expensive for me.|यो फ्ल्याट मेरा लागि धेरै महँगो छ।|too / enough / to|समस्या: too।
The bed isn’t ___.|खाट पर्याप्त ठूलो छैन।|big enough / enough big / too big enough|विशेषणपछि enough।
There’s ___ in the fridge.|फ्रिजमा केही छैन।|nothing / anything / something|is + nothing।
I have a ___ friends here.|यहाँ मेरा केही साथी छन्।|few / little / much|गन्न मिल्ने: a few।`,
    d: ['Calling about a room', 'कोठाको बारेमा फोन', 'Omar phones a landlord'],
    lines: `Omar: Hello, I’m calling about the room. Is it still free? = नमस्ते, कोठाको बारेमा फोन गरेको। अझै खाली छ?
Landlord: Yes, it is. What are you looking for? = छ। तपाईं कस्तो खोज्दै हुनुहुन्छ?
Omar: Something quiet, near the hospital. How much is the rent? = अस्पतालनजिक, शान्त कोठा। भाडा कति हो?
Landlord: Four hundred a month, and one month’s deposit. = महिनाको चार सय, र एक महिनाको धरौटी।
Omar: Are the bills included? = बिल समावेश छ?
Landlord: Yes, everything is. But there isn’t much furniture. = छ, सबै। तर फर्निचर धेरै छैन।
Omar: That’s fine. Is the room big enough for a desk? = ठीकै छ। टेबल राख्न पुग्ने ठूलो छ?
Landlord: Yes. You can come and see it today, and move in on Friday. = छ। आज आएर हेर्नुहोस्, शुक्रबार सर्न सकिन्छ।`,
    dq: `What is the problem with the room?|कोठाको कमी के हो?|There isn’t much furniture / It’s too noisy / It’s far from the hospital
What does Omar pay first?|ओमारले सुरुमा के तिर्नुपर्छ?|Rent and a deposit / Only the bills / Two months’ rent`,
    rw: ['A. Small room, 300 a month, bills not included. Near the station, a little noisy. B. Large quiet room, 450 a month with bills. No washing machine. Bus stop nearby.', 'Write a short email to ask about room B. Ask two questions.', 'Hello, I’m looking for a quiet room and I saw your advert. Is the room still free? Is there a place nearby where I can wash my clothes? I can come and see it on Saturday. Thank you, Omar'],
  },
  {
    n: 39, id: 'how-do-you-feel', t: 'How do you feel?', np: 'तपाईंलाई कस्तो लाग्छ?', can: 'talk about feelings, interests and the reasons for them.', unit: 12,
    w: `bored|bɔːd|adjective|दिक्क लागेको|I’m bored at home.|मलाई घरमा दिक्क लाग्यो।
boring|ˈbɔːrɪŋ|adjective|दिक्कलाग्दो|The film was boring.|फिल्म दिक्कलाग्दो थियो।
worried|ˈwʌrid|adjective|चिन्तित|She’s worried about the exam.|उनी परीक्षाको चिन्तामा छिन्।
excited|ɪkˈsaɪtɪd|adjective|उत्साहित|The children are excited.|केटाकेटी उत्साहित छन्।
proud|praʊd|adjective|गर्वित|I’m proud of my son.|मलाई मेरो छोरामाथि गर्व छ।
afraid|əˈfreɪd|adjective|डराएको|He’s afraid of dogs.|उनी कुकुरसँग डराउँछन्।
cheer up|ˌtʃɪər ˈʌp|phrasal verb|खुसी हुनु, हौसिनु|Cheer up! It’s Friday.|खुसी होऊ! आज शुक्रबार हो।
calm down|ˌkɑːm ˈdaʊn|phrasal verb|शान्त हुनु|Please calm down.|कृपया शान्त हुनुहोस्।
fall out with|ˌfɔːl ˈaʊt wɪð|phrasal verb|(साथीसँग) मनमुटाव हुनु|I fell out with my brother.|भाइसँग मेरो मनमुटाव भयो।
interested|ˈɪntrəstɪd|adjective|रुचि भएको|I’m interested in music.|मलाई सङ्गीतमा रुचि छ।`,
    p: ['-ed in feeling words', 'bored /d/, stressed /t/, excited /ɪd/। interested मा तीन भाग मात्र: INT-res-ted।', `bored|bɔːd|बोड: एउटै भाग|बोरेड
ex·CI·ted|ɪkˈsaɪtɪd|इक्-साइट्-इड|एक्साइट
IN·teres·ted|ˈɪntrəstɪd|इन्-ट्रस्-टिड|इन्टरेस्टेड (पाँच भाग)
WO·rried|ˈwʌrid|वर्-इड: ओठ गोलो|भरिड`],
    s: ['interested or interesting?', '-ed कि -ing?', '-ed = how I feel · -ing = what it is like', 'मान्छेको भावना -ed, कारण बन्ने चीज -ing: I’m bored because the film is boring।', `मलाई दिक्क लाग्यो: I’m …|bored|boring|bord
चाखलाग्दो किताब|interesting|interested|intresting
worry + ed|worried|worryed|worrid
excite + ed|excited|exciteed|exited`],
    g: ['good at, afraid of; want to go, enjoy going', 'विशेषण + सम्बन्धसूचक; क्रिया + to / -ing', 'afraid of, good at, proud of सँगै याद गर्नुहोस्। want, need, hope पछि to; enjoy, finish पछि -ing।', 'Learn the pair: good at, afraid of, worried about, interested in; want to go, hope to go; enjoy going, finish working'],
    cmp: ['I:S=मलाई ~ am interested:V=रुचि छ ~ in music:O=सङ्गीतमा || मलाई सङ्गीतमा रुचि छ।', 'She:S=उनलाई ~ enjoys:V=रमाइलो लाग्छ ~ cooking:O=पकाउन || उनलाई पकाउन रमाइलो लाग्छ।'],
    q: `The lesson was so ___ that I slept.|पाठ यति दिक्कलाग्दो थियो कि म निदाएँ।|boring / bored / bore|चीज: -ing।
She’s good ___ football.|उनी फुटबलमा राम्री छिन्।|at / in / on|good at।
I enjoy ___.|मलाई पौडी खेल्न रमाइलो लाग्छ।|swimming / to swim / swim|enjoy + -ing।
He wants ___ a doctor.|उनी डाक्टर बन्न चाहन्छन्।|to be / being / be|want + to।`,
    d: ['A friend has a problem', 'साथीको समस्या', 'Asha and Maya at the tea shop'],
    lines: `Maya: You look sad. How do you feel? = उदास देखिन्छौ। कस्तो लागिरहेछ?
Asha: I’m worried. I fell out with my sister. = चिन्ता लागिरहेछ। बहिनीसँग मनमुटाव भयो।
Maya: Oh, I’m sorry. What happened? = ओहो, नराम्रो भयो। के भयो?
Asha: I forgot her birthday, and she’s really upset. = मैले उनको जन्मदिन बिर्सेँ, उनी धेरै दुःखी छिन्।
Maya: Calm down. Do you want to call her? = शान्त होऊ। फोन गर्न चाहन्छौ?
Asha: I’m afraid of her answer! = उनको जवाफसँग डर लाग्छ!
Maya: She’s interested in music, right? Take her to a concert. = उनलाई सङ्गीतमा रुचि छ, होइन? कन्सर्ट लैजाऊ।
Asha: That’s a good idea. You always cheer me up. = राम्रो विचार। तिमी सधैँ मलाई खुसी पार्छौ।`,
    dq: `Why is Asha’s sister upset?|आशाकी बहिनी किन दुःखी छिन्?|Asha forgot her birthday / Asha lost her phone / The concert was boring
What does Maya suggest?|मायाले के सुझाव दिन्छिन्?|A concert / A holiday / A letter`,
    rw: ['Hi. I start my new job tomorrow and I’m really worried. I’m not good at talking to new people. What if they are bored with me? I can’t sleep! Sam', 'Write a kind reply to Sam: say you understand, then give two ideas.', 'Hi Sam. Don’t worry, everybody feels nervous on the first day. You’re good at listening, and people like that. Ask one question and smile. I’m proud of you! Call me tomorrow evening.'],
  },
  {
    n: 40, id: 'my-first-interview', t: 'My first interview', np: 'मेरो पहिलो अन्तर्वार्ता', can: 'talk about your experience in a simple job interview.', unit: 11,
    w: `experience|ɪkˈspɪəriəns|noun|अनुभव|Do you have any experience?|तपाईंसँग अनुभव छ?
skill|skɪl|noun|सीप|She has good computer skills.|उनको कम्प्युटर सीप राम्रो छ।
manager|ˈmænɪdʒə|noun|व्यवस्थापक|The manager is very busy.|व्यवस्थापक धेरै व्यस्त हुनुहुन्छ।
shift|ʃɪft|noun|सिफ्ट, पालो|I work the night shift.|म राति सिफ्टमा काम गर्छु।
salary|ˈsæləri|noun|तलब|What is the salary?|तलब कति हो?
interview|ˈɪntəvjuː|noun|अन्तर्वार्ता|I have an interview tomorrow.|भोलि मेरो अन्तर्वार्ता छ।
fill in|ˌfɪl ˈɪn|phrasal verb|(फारम) भर्नु|Please fill in this form.|कृपया यो फारम भर्नुहोस्।
turn up|ˌtɜːn ˈʌp|phrasal verb|आइपुग्नु, हाजिर हुनु|He always turns up on time.|उनी सधैँ समयमै आइपुग्छन्।
look after|ˌlʊk ˈɑːftə|phrasal verb|हेरचाह गर्नु|I looked after old people.|मैले वृद्धहरूको हेरचाह गरेँ।
customer|ˈkʌstəmə|noun|ग्राहक|The customer is waiting.|ग्राहक पर्खिरहनुभएको छ।`,
    p: ['Weak have: I’ve, he’s', 'I’ve worked मा have छोटो /v/ मात्र हुन्छ। interview मा पहिलो भाग बलियो।', `IN·ter·view|ˈɪntəvjuː|इन्-ट-भ्यु: दाँत र ओठ|इन्टरब्यु
ex·PE·ri·ence|ɪkˈspɪəriəns|इक्-स्पिअ-रि-अन्स|EXperience
MA·na·ger|ˈmænɪdʒə|म्यान्-इ-ज: पहिलो बलियो|म्यानेजर
SA·la·ry|ˈsæləri|स्याल्-अ-रि|सालरी`],
    s: ['Past participles', 'तेस्रो रूप', 'write, wrote, written · teach, taught, taught', 'have पछि क्रियाको तेस्रो रूप आउँछ।', `write, have …|written|writen|wrote
drive, have …|driven|drived|drove
teach, have …|taught|teached|taugt
speak, have …|spoken|speaked|spoke`],
    g: ['Have you ever worked in a café?', 'के तपाईंले कहिल्यै … गर्नुभएको छ?', 'जीवनभरको अनुभव, कहिले भन्ने नभनी: have + तेस्रो रूप। कहिले भन्नेबित्तिकै साधारण भूतकाल: I worked there in 2020।', 'have or has + third form for experience; ever in questions, never for zero times; been to = went and came back; Say when? Use the past simple'],
    cmp: ['I:S=मैले ~ have worked:V=काम गरेको छु ~ in a café:M=क्याफेमा || मैले क्याफेमा काम गरेको छु।', 'She:S=उनले ~ has never driven:V=कहिल्यै चलाएकी छैनन् ~ a bus:O=बस || उनले बस कहिल्यै चलाएकी छैनन्।'],
    q: `Have you ever ___ in a café?|के क्याफेमा काम गर्नुभएको छ?|worked / work / working|have + तेस्रो रूप।
She has ___ been to London.|उनी कहिल्यै लन्डन गएकी छैनन्।|never / ever / not ever|शून्य पटक: never।
I ___ there in 2020.|मैले २०२० मा त्यहाँ काम गरेँ।|worked / have worked / work|समय भनेपछि साधारण भूतकाल।
He ___ written two books.|उनले दुई किताब लेखेका छन्।|has / have / is|he + has।`,
    d: ['A café job interview', 'क्याफेको अन्तर्वार्ता', 'Asha meets the café manager'],
    lines: `Manager: Thanks for coming, Asha. Have you ever worked in a café? = आउनुभएकोमा धन्यवाद, आशा। क्याफेमा काम गर्नुभएको छ?
Asha: No, I haven’t, but I’ve worked in a hotel kitchen. = छैन, तर होटलको भान्सामा काम गरेकी छु।
Manager: When was that? = त्यो कहिले?
Asha: I worked there from 2021 to 2023. = सन् २०२१ देखि २०२३ सम्म।
Manager: What are your skills? = तपाईंका सीप के हुन्?
Asha: I’m good with customers, and I always turn up on time. = म ग्राहकसँग राम्रो व्यवहार गर्छु, र सधैँ समयमै आउँछु।
Manager: Can you work the early shift? = बिहानको सिफ्ट गर्न सक्नुहुन्छ?
Asha: Yes, I can. Could I ask about the salary? = सक्छु। तलबको बारेमा सोध्न सक्छु?
Manager: Of course. Please fill in this form first. = अवश्य। पहिले यो फारम भर्नुहोस्।`,
    dq: `What experience does Asha have?|आशाको के अनुभव छ?|She has worked in a hotel kitchen / She has worked in a café / She has no experience
What does Asha ask about?|आशाले के सोधिन्?|The salary / The holidays / The food`,
    rw: ['Café assistant wanted. 20 hours a week, early shifts. Are you friendly and on time? You don’t need experience. Write to Leo at the Lake Café.', 'Write a short message to apply for the job.', 'Dear Leo, I would like to apply for the café job. I have worked in a shop for two years and I’m good with customers. I can work early shifts. I live nearby, so I’m always on time. Kind regards, Asha Gurung'],
  },
  {
    n: 41, id: 'review-everyday-english', t: 'Review: Everyday English', np: 'पुनरावलोकन: दैनिक अंग्रेजी', can: 'tell a true story in two minutes and answer questions about it.', unit: 12, review: true,
    w: `surprise|səˈpraɪz|noun|अचम्म, आश्चर्य|What a surprise!|कस्तो अचम्म!
remember|rɪˈmembə|verb|सम्झनु|I remember that day.|मलाई त्यो दिन याद छ।
forget|fəˈɡet|verb|बिर्सनु|Don’t forget your keys.|चाबी नबिर्सनुहोस्।
decide|dɪˈsaɪd|verb|निर्णय गर्नु|We decided to walk.|हामीले हिँड्ने निर्णय गर्‍यौँ।
important|ɪmˈpɔːtənt|adjective|महत्त्वपूर्ण|This is important.|यो महत्त्वपूर्ण छ।
problem|ˈprɒbləm|noun|समस्या|There’s a small problem.|सानो समस्या छ।
funny|ˈfʌni|adjective|हाँसउठ्दो|It was a funny story.|त्यो हाँसउठ्दो कथा थियो।
strange|streɪndʒ|adjective|अनौठो|I heard a strange noise.|मैले अनौठो आवाज सुनेँ।
true|truː|adjective|साँचो|Is that true?|के त्यो साँचो हो?
finally|ˈfaɪnəli|adverb|अन्ततः|Finally, we got home.|अन्ततः हामी घर पुग्यौँ।`,
    p: ['Endings and linking again', 'तीन -ed ध्वनि, शब्द जोड्ने बानी, र θ / t को फरक फेरि अभ्यास गर्नुहोस्।', `re·MEM·ber|rɪˈmembə|रि-मेम्-ब: बीच बलियो|REmember
de·CI·ded|dɪˈsaɪdɪd|डि-साइड्-इड: तीन भाग|डिसाइड
im·POR·tant|ɪmˈpɔːtənt|इम्-पो-टन्ट|इम्पोर्ट्यान्ट
strange|streɪndʒ|स्ट्रेइन्ज: अगाडि इ नभन्ने|इस्ट्रेन्ज`],
    s: ['Mixed practice', 'मिश्रित अभ्यास', '-ed, doubles, there / their, could / should', 'पाठ ३० देखि ४० सम्मका हिज्जे नियम मिसाइएका छन्।', `plan + ed|planned|planed|plannd
उनीहरूको घर: … house|their|there|they’re
/səˈpraɪz/|surprise|suprise|surprize
/kʊd/|could|coud|cood`],
    g: ['Past, present and future in one talk', 'एउटै कुराकानीमा तीन काल', 'बितेको: I went; अनुभव: I’ve been; योजना: I’m going to; तुरुन्तको निर्णय: I’ll।', 'Say when: past simple; Life so far: have + third form; Plan: going to; Decide now: will'],
    cmp: ['We:S=हामीले ~ decided:V=निर्णय गर्‍यौँ ~ to walk:O=हिँड्ने || हामीले हिँड्ने निर्णय गर्‍यौँ।', 'I:S=मैले ~ have never forgotten:V=कहिल्यै बिर्सेको छैन ~ that day:O=त्यो दिन || मैले त्यो दिन कहिल्यै बिर्सेको छैन।'],
    q: `We ___ to walk home.|हामीले घर हिँड्ने निर्णय गर्‍यौँ।|decided / have decide / deciding|सकिएको काम।
I ___ to Pokhara three times.|म तीन पटक पोखरा गएको छु।|have been / went / am|जीवनको अनुभव।
It’s hot. I ___ open the window.|गर्मी छ। म झ्याल खोल्छु।|’ll / am going / did|तुरुन्तको निर्णय।
This road is ___ than that one.|यो बाटो त्योभन्दा लामो छ।|longer / more long / longest|long → longer।`,
    d: ['A true story', 'साँचो कथा', 'Asha tells a story to friends'],
    lines: `Asha: Have I told you about my first day in London? = मैले लन्डनको पहिलो दिनको कुरा सुनाएकी छु?
Leo: No, you haven’t. What happened? = छैनौ। के भयो?
Asha: I was looking for my hotel when it started to rain. = म होटल खोज्दै थिएँ, पानी पर्न थाल्यो।
Leo: Did you have an umbrella? = छाता थियो?
Asha: No! I’d never felt so cold. Then a strange woman stopped her car. = थिएन! त्यति जाडो कहिल्यै लागेको थिएन। अनि एउटी नचिनेकी महिलाले गाडी रोकिन्।
Leo: Were you afraid? = डर लाग्यो?
Asha: A little. But she spoke Nepali! She was from Butwal. = अलिकति। तर उनी नेपाली बोल्थिन्! बुटवलकी रहिछन्।
Leo: What a surprise! Are you still friends? = कस्तो अचम्म! अझै साथी छौ?
Asha: Yes. I’m going to visit her this weekend. = छौँ। यो सप्ताहन्त म उनलाई भेट्न जाँदै छु।`,
    dq: `What was Asha doing when it rained?|पानी पर्दा आशा के गर्दै थिइन्?|Looking for her hotel / Driving a car / Visiting a friend
What was the surprise?|अचम्म के थियो?|The woman spoke Nepali / The hotel was closed / The rain stopped
What is Asha going to do this weekend?|यो सप्ताहन्त आशा के गर्दै छिन्?|Visit the woman / Go to Butwal / Look for a hotel`,
    rw: ['Hi Maya, thanks for the photos! Your new flat looks great. I’ve decided to come in March. Is it colder there than here? Should I bring a coat? I’ll send you the date soon. Love, Gita', 'Write a reply of about 60 words to Gita.', 'Hi Gita, that’s great news! Yes, it’s much colder here, so you should bring a warm coat. I’ll pick you up at the airport. You don’t have to find a hotel because there’s enough room in the flat. We’re going to have a party for you. Have you ever seen snow? See you soon! Maya'],
  },
];
