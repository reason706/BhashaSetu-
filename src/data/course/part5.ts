import type { LessonSeed } from './build';

// Parts 5 and 6 (B2, C1): the new lessons around lectures 5-12 of the original course.
export const PART_5: LessonSeed[] = [
  {
    n: 57, id: 'it-must-have-been', t: 'It must have been…', np: 'पक्कै… भएको हुनुपर्छ', can: 'guess what happened and solve a problem.', unit: 11,
    w: `evidence|ˈevɪdəns|noun|प्रमाण|There’s no evidence of a mistake.|गल्तीको कुनै प्रमाण छैन।
cause|kɔːz|noun, verb|कारण; निम्त्याउनु|What caused the delay?|ढिलाइ केले भयो?
solve|sɒlv|verb|समाधान गर्नु|We solved it in an hour.|हामीले एक घण्टामा समाधान गर्‍यौँ।
fault|fɔːlt|noun|दोष, खराबी|It wasn’t your fault.|त्यो तपाईंको दोष थिएन।
mix-up|ˈmɪks ʌp|noun|गडबडी, साटफेर|There was a mix-up with the orders.|अर्डरमा गडबडी भयो।
obvious|ˈɒbviəs|adjective|स्पष्ट|The answer is obvious.|उत्तर स्पष्ट छ।
assume|əˈsjuːm|verb|मान्नु, ठान्नु|I assumed you knew.|मैले तपाईंलाई थाहा होला भन्ठानेँ।
work out|ˌwɜːk ˈaʊt|phrasal verb|पत्ता लगाउनु|I can’t work out what happened.|के भयो पत्ता लगाउन सकिनँ।
sort out|ˌsɔːt ˈaʊt|phrasal verb|मिलाउनु, सुल्झाउनु|I’ll sort it out today.|म आजै मिलाउँछु।
rule out|ˌruːl ˈaʊt|phrasal verb|सम्भावना हटाउनु|We can rule out a technical fault.|प्राविधिक खराबी होइन भन्न सकिन्छ।`,
    p: ['must’ve, could’ve', 'must have छिटो भन्दा /ˈmʌstəv/, could have /ˈkʊdəv/ हुन्छ। सुन्दा "of" जस्तो लागे पनि त्यो have हो।', `E·vi·dence|ˈevɪdəns|एभ्-इ-डन्स: पहिलो बलियो|एभिडेन्स (बराबर)
OB·vi·ous|ˈɒbviəs|अब्-भि-अस: b र v दुवै|अबियस
a·SSUME|əˈsjuːm|अ-स्यूम|एजुम
fault|fɔːlt|फोल्ट: दाँत र ओठ|फल्ट (फ)`],
    s: ['could have, never “could of”', 'could have, "could of" होइन', 'must have · should have · could have', 'बोल्दा /əv/ सुनिन्छ, तर लेख्दा सधैँ have।', `/ˈkʊdəv/|could have|could of|coud have
/ˈʃʊdəv/|should have|should of|shoud have
/ˈevɪdəns/|evidence|evidance|evedence
/ˈɒbviəs/|obvious|obvius|obveous`],
    g: ['must have, might have, can’t have', 'पक्कै, सायद, हुनै सक्दैन', 'अहिलेको अनुमान: must be। बितेको अनुमान: must have + तेस्रो रूप। उल्टो निश्चितता: can’t have, "mustn’t have" होइन।', 'must have + third form: I’m almost sure; might or could have: it’s possible; can’t have: I’m sure it didn’t happen; should have: it was a mistake not to'],
    cmp: ['Someone:S=कसैले ~ must have taken:V=पक्कै लगेको हुनुपर्छ ~ the wrong box:O=गलत बाकस || कसैले गलत बाकस पक्कै लगेको हुनुपर्छ।', 'They:S=उनीहरूले ~ can’t have seen:V=देखेको हुनै सक्दैन ~ the email:O=इमेल || उनीहरूले इमेल देखेको हुनै सक्दैन।'],
    q: `The lights are off. They ___ gone home.|बत्ती निभेको छ। उनीहरू घर गइसकेका हुनुपर्छ।|must have / must / should|बितेको अनुमान: must have + V3।
She was with me all day, so she ___ have done it.|उनी दिनभर मसँग थिइन्, उनले गरेको हुनै सक्दैन।|can’t / mustn’t / might|असम्भव: can’t have।
I’m not sure. He ___ have missed the bus.|पक्का छैन। उनको बस छुटेको हुन सक्छ।|might / must / can’t|सम्भावना: might have।
You ___ told me earlier!|मलाई पहिले भन्नुपर्थ्यो!|should have / should of / must|गल्ती औँल्याउँदा should have।`,
    d: ['What went wrong with the order?', 'अर्डरमा के गडबड भयो?', 'In a delivery office'],
    lines: `Priya: The hospital has just called. They’ve received forty boxes of pencils! = अस्पतालबाट फोन आयो। उनीहरूले चालीस बाकस सिसाकलम पाए रे!
Omar: Pencils? Someone must have mixed up two orders. = सिसाकलम? कसैले दुई अर्डर साटेको हुनुपर्छ।
Priya: Could it have been the new system? = नयाँ प्रणालीले गरेको हो कि?
Omar: We can’t rule it out, but the labels were printed correctly. = त्यो सम्भावना हटाउन सकिन्न, तर लेबल ठीक छापिएका थिए।
Priya: Then the driver might have picked up the wrong boxes. = त्यसो भए चालकले गलत बाकस उठाएको हुन सक्छ।
Omar: He can’t have. He was on holiday yesterday. = हुनै सक्दैन। उनी हिजो बिदामा थिए।
Priya: So it must have been the evening team. I should have checked. = त्यसो भए साँझको टोली हुनुपर्छ। मैले जाँच्नुपर्थ्यो।
Omar: It’s not your fault. Somewhere, a school must be opening forty boxes of bandages! = तपाईंको दोष होइन। कतै कुनै विद्यालयले चालीस बाकस पट्टी खोल्दै होला!`,
    dq: `Why can’t the driver be the cause?|चालक किन कारण होइनन्?|He was on holiday / He checked the labels / He called the hospital
What does Priya regret?|प्रियालाई केको पछुतो छ?|Not checking / Calling the hospital / Buying pencils`,
    rw: ['1. “Room 4 was booked for us, but there’s a yoga class in it.” 2. “I sent the booking on Monday. I never got a reply.” 3. “We moved to a new email address last week. Old messages are not forwarded.”', 'Read the three emails. Write what must, might and can’t have happened, and suggest a solution.', 'I think the booking email must have gone to the old address, because messages are not forwarded. The office can’t have seen it, so they gave the room to the yoga class. Someone might have tried to phone, but there’s no evidence of that. We should have asked for a reply. To sort it out, I suggest moving our meeting to Room 6 today and sending all bookings to the new address from now on.'],
  },
  {
    n: 63, id: 'phrasal-verbs-at-work', t: 'Phrasal verbs at work', np: 'काममा प्रयोग हुने phrasal verbs', can: 'use and understand the short verbs people really say at work.', unit: 10,
    w: `put off|ˌpʊt ˈɒf|phrasal verb|पछि सार्नु (postpone)|They’ve put off the meeting.|उनीहरूले बैठक पछि सारे।
call off|ˌkɔːl ˈɒf|phrasal verb|रद्द गर्नु (cancel)|The event was called off.|कार्यक्रम रद्द गरियो।
get rid of|ˌɡet ˈrɪd əv|phrasal verb|हटाउनु (remove)|Let’s get rid of the old files.|पुराना फाइल हटाऔँ।
turn down|ˌtɜːn ˈdaʊn|phrasal verb|अस्वीकार गर्नु (refuse)|She turned down the offer.|उनले प्रस्ताव अस्वीकार गरिन्।
follow up|ˌfɒləʊ ˈʌp|phrasal verb|पछि सोधखोज गर्नु|I’ll follow up next week.|म अर्को हप्ता सोधखोज गर्छु।
set up|ˌset ˈʌp|phrasal verb|तयार गर्नु, मिलाउनु|Can you set up a call?|फोन बैठक मिलाउन सक्नुहुन्छ?
back up|ˌbæk ˈʌp|phrasal verb|प्रतिलिपि राख्नु; साथ दिनु|Back up your work every day.|हरेक दिन कामको प्रतिलिपि राख्नुहोस्।
deal with|ˈdiːl wɪð|phrasal verb|सम्हाल्नु|I’ll deal with the complaint.|म गुनासो सम्हाल्छु।
complaint|kəmˈpleɪnt|noun|गुनासो|We received a complaint.|हामीले गुनासो पायौँ।
refund|ˈriːfʌnd|noun|पैसा फिर्ता|I’d like a refund.|मलाई पैसा फिर्ता चाहियो।`,
    p: ['log IN, but a LOGin', 'क्रिया भए पछिल्लो भाग बलियो: log IN, back UP। नाम भए पहिलो भाग: a LOGin, a BACKup।', `com·PLAINT|kəmˈpleɪnt|कम्-प्लेइन्ट|COMplaint
RE·fund|ˈriːfʌnd|री-फन्ड: नाममा पहिलो बलियो|reFUND (क्रिया)
BACK·up|ˈbækʌp|ब्याक्-अप: नाम|back UP (क्रिया)
SET·up|ˈsetʌp|सेट्-अप: नाम|set UP (क्रिया)`],
    s: ['Verb or noun?', 'क्रिया कि नाम?', 'to set up / a setup · to back up / a backup', 'क्रिया दुई शब्द, नाम एक शब्द।', `Please … your files. (verb)|back up|backup|back-up to
I made a …. (noun)|backup|back up|bakup
How do I …? (verb)|log in|login|log-in to
The … was easy. (noun)|setup|set up|set-ap`],
    g: ['Turn it down, never turn down it', 'सर्वनाम बीचमा', 'it, them जस्ता सर्वनाम क्रियाको बीचमा आउँछन्: turn it down। deal with, get rid of जस्ता छुट्टिँदैनन्: deal with it।', 'Noun: turn down the offer or turn the offer down; Pronoun: only turn it down; Some never split: deal with it, get rid of it, look after it'],
    cmp: ['They:S=उनीहरूले ~ have put off:V=पछि सारेका छन् ~ the meeting:O=बैठक || उनीहरूले बैठक पछि सारेका छन्।', 'I:S=म ~ will deal with:V=सम्हाल्छु ~ the complaint:O=गुनासो || म गुनासो सम्हाल्छु।'],
    q: `The offer was bad, so I turned ___.|प्रस्ताव खराब थियो, त्यसैले अस्वीकार गरेँ।|it down / down it / down|सर्वनाम बीचमा।
Don’t worry, I’ll deal ___.|चिन्ता नगर्नुहोस्, म सम्हाल्छु।|with it / it with / it|deal with छुट्टिँदैन।
“Postpone” means ___.|postpone को अर्थ के हो?|put off / call off / turn down|पछि सार्नु: put off।
The event was ___ because of the storm.|आँधीले कार्यक्रम रद्द भयो।|called off / called up / called back|रद्द: call off।`,
    d: ['Calming an unhappy customer', 'रिसाएका ग्राहकलाई सम्झाउँदै', 'On the phone at a travel company'],
    lines: `Customer: My tour was called off and nobody told me! = मेरो भ्रमण रद्द भयो र कसैले भनेन!
Priya: I’m so sorry about that. Let me look into it. = त्यसको लागि माफ गर्नुहोस्। म हेर्छु।
Customer: I called last week, and they put me off with excuses. = गत हप्ता फोन गरेँ, बहाना बनाएर टारे।
Priya: I understand why you’re upset. I’ll deal with it myself. = रिस उठ्नु स्वाभाविक हो। म आफैँ सम्हाल्छु।
Customer: So what can you do? = अनि के गर्न सक्नुहुन्छ?
Priya: I can offer you a new date, or a full refund. = नयाँ मिति वा पूरै पैसा फिर्ता दिन सक्छु।
Customer: I turned down another tour for this one. I want the refund. = यसका लागि अर्को भ्रमण छोडेको थिएँ। पैसा फिर्ता चाहियो।
Priya: Of course. I’ll set it up now and follow up by email today. = अवश्य। म अहिले मिलाउँछु र आजै इमेल गर्छु।`,
    dq: `What does the customer choose?|ग्राहकले के रोजे?|A refund / A new date / Another tour
What will Priya do today?|प्रियाले आज के गर्नेछिन्?|Send an email / Call the driver / Put off the tour`,
    rw: ['A. “Hi all, the 3 pm call is off. Raj can’t make it. I’ll set up a new one and get back to you.” B. “We regret to inform you that the meeting has been cancelled. A new date will be arranged and communicated shortly.”', 'Turn message A into a formal email to a client. Or turn B into a chatty message to a friend at work.', 'Dear Mrs Lama, I am writing to inform you that today’s 3 pm call has been cancelled, as Mr Rana is unable to attend. We apologise for any inconvenience. I will arrange a new time and contact you by the end of the day. Kind regards, Priya Shah'],
  },
  {
    n: 64, id: 'in-five-years', t: 'Where will we be in five years?', np: 'पाँच वर्षपछि हामी कहाँ हुन्छौँ?', can: 'talk about goals, forecasts and how sure you are.', unit: 10,
    w: `promotion|prəˈməʊʃən|noun|बढुवा|She’s expecting a promotion.|उनी बढुवाको आशामा छिन्।
forecast|ˈfɔːkɑːst|noun, verb|पूर्वानुमान; अनुमान गर्नु|The sales forecast looks good.|बिक्रीको पूर्वानुमान राम्रो छ।
deadline|ˈdedlaɪn|noun|अन्तिम समयसीमा|The deadline is Friday.|अन्तिम दिन शुक्रबार हो।
trend|trend|noun|प्रवृत्ति|The trend is upwards.|प्रवृत्ति माथितिर छ।
goal|ɡəʊl|noun|लक्ष्य|My goal is to lead a team.|टोली नेतृत्व गर्ने मेरो लक्ष्य हो।
likely|ˈlaɪkli|adjective|सम्भावना भएको|Prices are likely to rise.|मूल्य बढ्ने सम्भावना छ।
achieve|əˈtʃiːv|verb|हासिल गर्नु|We achieved our goal.|हामीले लक्ष्य हासिल गर्‍यौँ।
move up|ˌmuːv ˈʌp|phrasal verb|माथि बढ्नु|He moved up quickly.|उनी छिट्टै माथि पुगे।
step down|ˌstep ˈdaʊn|phrasal verb|पद छोड्नु|The director will step down.|निर्देशकले पद छोड्नेछन्।
level off|ˌlevəl ˈɒf|phrasal verb|स्थिर हुनु|Sales have levelled off.|बिक्री स्थिर भएको छ।`,
    p: ['Stress moves in word families', 'उही परिवारका शब्दमा बलियो भाग सर्छ: PHOtograph, phoTOGraphy; eCOnomy, ecoNOmic।', `PHO·to·graph|ˈfəʊtəɡrɑːf|फोउ-ट-ग्राफ|फोटोग्राफ (बराबर)
pho·TO·gra·phy|fəˈtɒɡrəfi|फ-टग्-र-फि|PHOtography
e·CO·no·my|ɪˈkɒnəmi|इ-कन्-अ-मि|इकोनोमी
e·co·NO·mic|ˌiːkəˈnɒmɪk|ई-क-नम्-इक|eCOnomic`],
    s: ['Noun endings: -ment, -ion, -ity, -ness', 'नाम बनाउने प्रत्यय', 'improve → improvement · able → ability', 'प्रत्यय थप्दा e कहिले रहन्छ (achievement), कहिले हट्छ (ability)।', `achieve → noun|achievement|achivement|achievment
promote → noun|promotion|promotation|promosion
able → noun|ability|ablity|abilty
happy → noun|happiness|happyness|happines`],
    g: ['will be doing, will have done, is likely to', 'भविष्यका तीन रूप', 'त्यो बेला भइरहने: will be + -ing। त्यसअघि सकिने: will have + तेस्रो रूप, प्रायः by सँग। निश्चितता: is bound to > is likely to > might।', 'This time next year I’ll be working in Pokhara; By 2030 I’ll have finished; is bound to = certain, is likely to = probable, might well = quite possible'],
    cmp: ['By June,:M=जुनसम्म ~ we:S=हामीले ~ will have finished:V=सकिसकेका हुनेछौँ ~ the project:O=परियोजना || जुनसम्म हामीले परियोजना सकिसकेका हुनेछौँ।', 'Prices:S=मूल्य ~ are likely to rise:V=बढ्ने सम्भावना छ ~ next year:M=अर्को वर्ष || अर्को वर्ष मूल्य बढ्ने सम्भावना छ।'],
    q: `By Friday, I ___ the report.|शुक्रबारसम्म म प्रतिवेदन सकिसक्नेछु।|will have finished / will finish it / finish|by सँग will have + V3।
This time tomorrow, we ___ over the sea.|भोलि यति बेला हामी समुद्रमाथि उड्दै हुनेछौँ।|will be flying / will have fly / fly|त्यो क्षण चलिरहने काम।
He never studies. He’s ___ to fail.|उनी कहिल्यै पढ्दैनन्। पक्कै फेल हुन्छन्।|bound / might / likely that|निश्चित: is bound to।
Sales are ___ to grow.|बिक्री बढ्ने सम्भावना छ।|likely / probably / maybe|be likely to।`,
    d: ['A yearly review', 'वार्षिक समीक्षा', 'Asha meets her manager'],
    lines: `Manager: You’ve had a great year, Asha. Where do you see yourself in five years? = यो वर्ष राम्रो रह्यो, आशा। पाँच वर्षपछि आफूलाई कहाँ देख्नुहुन्छ?
Asha: I hope I’ll be managing a café of my own. = आफ्नै क्याफे चलाइरहेकी हुनेछु भन्ने आशा छ।
Manager: That’s ambitious. What will you have done by then? = महत्त्वाकाङ्क्षी लक्ष्य। त्यसबेलासम्म के-के गरिसक्नुहुनेछ?
Asha: By next June, I’ll have finished my business course. = अर्को जुनसम्म व्यवसाय कोर्स सकिसकेकी हुनेछु।
Manager: Good. Leo is likely to step down in the spring. = राम्रो। लियोले वसन्तमा पद छोड्ने सम्भावना छ।
Asha: So there might well be a promotion? = त्यसो भए बढुवा हुन सक्छ?
Manager: There might. If sales don’t level off, we’re bound to need a new team leader. = सक्छ। बिक्री नरोकिए नयाँ टोली नेता पक्कै चाहिन्छ।
Asha: Then I’ll be working hard on my goals! = त्यसो भए म लक्ष्यमा मेहनत गर्दै हुनेछु!`,
    dq: `When will Asha finish her course?|आशाको कोर्स कहिले सकिन्छ?|By next June / In five years / In the spring
Who is likely to leave?|को जाने सम्भावना छ?|Leo / Asha / The manager`,
    rw: ['Café visitors per month: January 900, March 1,200, May 1,800, July 1,850, September 1,840. New café opening next door in November.', 'Describe the numbers and say what may happen next. Use level off, likely and might well.', 'The number of visitors doubled between January and May, from 900 to 1,800. Since then, it has levelled off at about 1,850. The trend may change soon, because a new café is opening next door in November. We are likely to lose some customers at first, and the numbers might well fall below 1,500. However, by next spring people will have tried both cafés, and our regular visitors are bound to come back if the quality stays high.'],
  },
  {
    n: 65, id: 'making-your-point', t: 'Making your point', np: 'आफ्नो कुरा राख्ने', can: 'write a clear email and defend an opinion.', unit: 12,
    w: `claim|kleɪm|noun, verb|दाबी; दाबी गर्नु|That’s a strong claim.|त्यो ठूलो दाबी हो।
benefit|ˈbenɪfɪt|noun|लाभ|The benefits are clear.|लाभ स्पष्ट छन्।
therefore|ˈðeəfɔː|linking word|त्यसैले (औपचारिक)|It’s late; therefore, we should stop.|ढिलो भयो; त्यसैले रोक्नुपर्छ।
as a result|əz ə rɪˈzʌlt|linking phrase|परिणामस्वरूप|As a result, costs fell.|परिणामस्वरूप खर्च घट्यो।
in contrast|ɪn ˈkɒntrɑːst|linking phrase|यसको विपरीत|In contrast, the old plan is slow.|यसको विपरीत पुरानो योजना ढिलो छ।
propose|prəˈpəʊz|verb|प्रस्ताव राख्नु|I propose a two-week test.|म दुई हप्ताको परीक्षण प्रस्ताव गर्छु।
sum up|ˌsʌm ˈʌp|phrasal verb|सारांश भन्नु|To sum up, we need more time.|छोटकरीमा, हामीलाई थप समय चाहिन्छ।
get across|ˌɡet əˈkrɒs|phrasal verb|(कुरा) बुझाउनु|She got her point across.|उनले आफ्नो कुरा बुझाइन्।
convince|kənˈvɪns|verb|विश्वस्त पार्नु|The numbers convinced me.|तथ्याङ्कले मलाई विश्वस्त पार्‍यो।
budget|ˈbʌdʒɪt|noun|बजेट|It’s over budget.|यो बजेटभन्दा बढी भयो।`,
    p: ['Pause after the linking word', 'However, / Therefore, पछि छोटो रोकिनुहोस्। त्यसले श्रोतालाई तयार गराउँछ।', `BE·ne·fit|ˈbenɪfɪt|बेन्-इ-फिट: दाँत र ओठ|बेनेफिट (फ)
THERE·fore|ˈðeəfɔː|द़ेअ-फो: जिब्रो दाँतबीच|देयरफोर
con·VINCE|kənˈvɪns|कन्-भिन्स: दोस्रो बलियो|CONvince
CON·trast|ˈkɒntrɑːst|कन्-ट्रास्ट: नाममा पहिलो|conTRAST (क्रिया)`],
    s: ['Formal email layout', 'औपचारिक इमेलको ढाँचा', 'Dear …, / I am writing to … / Kind regards,', 'Dear र Kind regards पछि अल्पविराम। छोटो रूप (I’m) नलेख्नुहोस्।', `सुरुवात|Dear Mr Khan,|Dear mr Khan|Hey Mr Khan,
अन्त्य|Kind regards,|Kinds regard,|Kind Regard
उद्देश्य|I am writing to ask|I writing for ask|I am write to ask
/ˈðeəfɔː/|therefore|therefor|therefour`],
    g: ['One idea, one paragraph', 'एक विचार, एक अनुच्छेद', 'दाबी → कारण → उदाहरण → निष्कर्ष। therefore र however ले दुई वाक्य जोड्दा पूर्णविराम वा ; चाहिन्छ, अल्पविराम मात्र पुग्दैन।', 'Claim, reason, example, result; First, In addition, However, As a result, To sum up; Put a full stop or ; before therefore and however'],
    cmp: ['I:S=म ~ propose:V=प्रस्ताव गर्छु ~ a two-week test:O=दुई हप्ताको परीक्षण || म दुई हप्ताको परीक्षण प्रस्ताव गर्छु।', 'As a result,:C=परिणामस्वरूप ~ the team:S=टोलीले ~ saved:V=बचायो ~ a lot of time:O=धेरै समय || परिणामस्वरूप टोलीले धेरै समय बचायो।'],
    q: `The system is old. ___, it breaks every week.|प्रणाली पुरानो छ। परिणामस्वरूप हरेक हप्ता बिग्रन्छ।|As a result / In contrast / Although|परिणाम: As a result।
Plan A is fast. ___, plan B is cheap but slow.|योजना A छिटो छ। यसको विपरीत B सस्तो तर ढिलो।|In contrast / Therefore / So that|तुलना: In contrast।
Which ending is formal?|कुन अन्त्य औपचारिक हो?|Kind regards, / See ya! / Love,|औपचारिक: Kind regards।
Which one is right?|कुन वाक्य सही छ?|It was late; therefore, we stopped. / It was late, therefore we stopped, / It was late therefore. We stopped.|therefore अघि ; चाहिन्छ।`,
    d: ['A team meeting', 'टोली बैठक', 'Four-day week: yes or no?'],
    lines: `Priya: I’d like to propose a four-day week. = म हप्तामा चार दिन काम गर्ने प्रस्ताव राख्न चाहन्छु।
Leo: With respect, I don’t think customers will accept that. = क्षमा गर्नुहोला, ग्राहकले मान्लान् जस्तो लाग्दैन।
Priya: I see why you’d say that. However, we’d work in two groups, so someone is always here. = बुझेँ। तर हामी दुई समूहमा काम गर्छौँ, त्यसैले सधैँ कोही हुन्छ।
Leo: What’s the benefit for the company? = कम्पनीलाई के लाभ?
Priya: In a similar office, people took fewer sick days. As a result, costs fell by eight per cent. = उस्तै कार्यालयमा बिरामी बिदा घट्यो। परिणामस्वरूप खर्च आठ प्रतिशत घट्यो।
Omar: Can you back that up with numbers? = तथ्याङ्कले पुष्टि गर्न सक्नुहुन्छ?
Priya: Yes, I’ll send the report today. = सक्छु, आजै प्रतिवेदन पठाउँछु।
Leo: I’m not completely convinced, but let’s try it for a month. = पूरै विश्वस्त छैन, तर एक महिना प्रयास गरौँ।
Priya: To sum up: a one-month test, and then we decide. = छोटकरीमा: एक महिनाको परीक्षण, अनि निर्णय।`,
    dq: `How does Priya answer Leo’s worry?|प्रियाले लियोको चिन्ताको जवाफ के दिन्छिन्?|They will work in two groups / Customers don’t matter / The office will close
What do they decide?|उनीहरू के निर्णय गर्छन्?|A one-month test / A four-day week for ever / Nothing`,
    rw: ['Proposal: From May, all staff meetings will be online. This will save travel time and 2,000 dollars a year. Please send your views to Leo Martin by Friday.', 'Write a formal email that answers the proposal. Give your view, two reasons and one suggestion.', 'Dear Mr Martin, I am writing about the proposal to hold all staff meetings online. I agree that this would save time and money. In particular, colleagues who live far away would benefit. However, I am worried that new members of staff would find it harder to get to know the team. In addition, long discussions are often difficult online. I would therefore like to suggest one meeting a month in the office, with the others online. As a result, we would keep most of the savings and still work well together. Kind regards, Asha Gurung'],
  },
  {
    n: 66, id: 'review-workplace', t: 'Review: Workplace', np: 'पुनरावलोकन: कार्यस्थल', can: 'run a short meeting in English.', unit: 10, review: true,
    w: `agenda|əˈdʒendə|noun|कार्यसूची|What’s on the agenda?|कार्यसूचीमा के छ?
minutes|ˈmɪnɪts|noun (plural)|बैठकको टिपोट|Who’s taking the minutes?|टिपोट कसले गर्दै छ?
priority|praɪˈɒrəti|noun|प्राथमिकता|Safety is our priority.|सुरक्षा हाम्रो प्राथमिकता हो।
colleague|ˈkɒliːɡ|noun|सहकर्मी|My colleagues are helpful.|मेरा सहकर्मी सहयोगी छन्।
compromise|ˈkɒmprəmaɪz|noun, verb|सम्झौता; सम्झौता गर्नु|We reached a compromise.|हामी सम्झौतामा पुग्यौँ।
postpone|pəʊstˈpəʊn|verb|पछि सार्नु|Can we postpone it?|यसलाई पछि सार्न सकिन्छ?
confirm|kənˈfɜːm|verb|पुष्टि गर्नु|Please confirm the date.|कृपया मिति पुष्टि गर्नुहोस्।
wrap up|ˌræp ˈʌp|phrasal verb|टुङ्ग्याउनु|Let’s wrap up.|अब टुङ्ग्याऔँ।
move on|ˌmuːv ˈɒn|phrasal verb|अर्को विषयमा जानु|Shall we move on?|अर्को विषयमा जाऔँ?
run over|ˌrʌn ˈəʊvə|phrasal verb|समयभन्दा बढी हुनु|The meeting ran over.|बैठक समयभन्दा लामो भयो।`,
    p: ['Rhythm in long words', 'लामो शब्दमा एउटा मात्र भाग बलियो, अरू छिटो। चिन्ह ˈ कहाँ छ हेर्नुहोस्।', `pri·O·ri·ty|praɪˈɒrəti|प्राइ-अर्-अ-टि|PRIority
COM·pro·mise|ˈkɒmprəmaɪz|कम्-प्र-माइज़्|कम्प्रोमिज
COL·league|ˈkɒliːɡ|कल्-ईग: ue मौन|कोलिग्यु
con·FIRM|kənˈfɜːm|कन्-फअम: r नबोलिने|CONfirm`],
    s: ['Mixed: doubles, prefixes, sound-alikes', 'मिश्रित अभ्यास', 'occurred · proceed / precede · affect / effect', 'पाठ ५५ देखि ६५ सम्मका हिज्जे।', `/ˈkɒliːɡ/|colleague|collegue|coleague
असर पार्नु (verb)|affect|effect|afect
occur + ed|occurred|occured|ocurred
/ˈnesəsəri/|necessary|neccessary|necesary`],
    g: ['Reporting, passives and all the ifs', 'सबै मिलाएर', 'She said that she was busy; It was decided that…; If we had known, we would have waited।', 'Reported speech: one step back in time; Passive for decisions: It was agreed that…; If we had known, we would have…; Relative clause with commas for extra information'],
    cmp: ['It:S=यो ~ was agreed:V=सहमति भयो ~ that we should wait:O=हामीले पर्खनुपर्छ भन्ने || हामीले पर्खनुपर्छ भन्ने यो सहमति भयो।', 'Priya:S=प्रियाले ~ said:V=भनिन् ~ that she was busy:O=आफू व्यस्त छु || प्रियाले आफू व्यस्त छु भनिन्।'],
    q: `He said that he ___ tired.|उनले आफू थाकेको बताए।|was / is being / be|अरूको कुरा सुनाउँदा एक कदम भूतमा।
If we ___ earlier, we wouldn’t have missed it.|हामी चाँडै हिँडेका भए छुट्दैनथ्यो।|had left / left / have left|बितेको कल्पना: had + V3।
It ___ decided to postpone the event.|कार्यक्रम पछि सार्ने निर्णय भयो।|was / has / did|कर्मवाच्य: was decided।
My boss, ___ lives nearby, walks to work.|मेरा हाकिम, जो नजिकै बस्छन्, हिँडेर आउँछन्।|who / that / which|थप जानकारी: , who।`,
    d: ['Running a short meeting', 'छोटो बैठक चलाउँदै', 'Asha leads the meeting'],
    lines: `Asha: Thanks for coming, everyone. There are two points on the agenda. = सबैलाई आउनुभएकोमा धन्यवाद। कार्यसूचीमा दुई कुरा छन्।
Asha: First, the spring festival. Leo, could you update us? = पहिलो, वसन्त उत्सव। लियो, जानकारी दिनुहुन्छ?
Leo: The hall has been booked, but the deposit hasn’t been paid. = हल बुक भयो, तर धरौटी तिरिएको छैन।
Priya: I’m afraid the budget won’t cover it. = दुःखको कुरा, बजेटले पुग्दैन।
Asha: I understand. Could we find a compromise? = बुझेँ। बीचको बाटो निकाल्न सकिन्छ?
Priya: If we used the garden instead, we’d save half. = बगैँचा प्रयोग गरे आधा बच्छ।
Asha: Does everyone agree? Good. Let’s move on to the second point. = सबै सहमत? राम्रो। दोस्रो कुरामा जाऔँ।
Leo: Sorry, we’re about to run over. = माफ गर्नुहोस्, समय सकिन लाग्यो।
Asha: Then let’s wrap up. I’ll confirm the garden and send the minutes today. = त्यसो भए टुङ्ग्याऔँ। म बगैँचा पुष्टि गर्छु र आजै टिपोट पठाउँछु।`,
    dq: `What is the problem with the hall?|हलको समस्या के हो?|It’s too expensive / It’s too small / It’s already booked
What is the compromise?|बीचको बाटो के हो?|Using the garden / Paying later / Changing the date
What happens to the second point?|दोस्रो कुरा के हुन्छ?|There is no time for it / They agree on it / Priya explains it`,
    rw: ['Staff report. Last quarter, 12 of our 40 staff said that they felt tired at work. Two reasons were given: long shifts and noisy break rooms. One team, which changed to shorter shifts in March, took 30 per cent fewer sick days.', 'Write a formal email (or a 180-word opinion) that says what the company should do.', 'Dear Ms Shah, I am writing about the recent staff report. Twelve of our forty colleagues said that they felt tired at work, and I believe that we should act now. The report gives two reasons. The first is long shifts. The team that changed to shorter shifts in March took thirty per cent fewer sick days, so this solution has already been tested. I would therefore suggest shorter shifts for every team from September. The second reason is the noise in the break rooms. If we made one of the two rooms a quiet room, staff would be able to rest properly. This would cost almost nothing. I understand that shorter shifts may be difficult to organise. However, if nothing had been changed in March, we would have lost many more working days. To sum up, I propose shorter shifts and one quiet room, followed by a second report in three months. Kind regards, Asha Gurung'],
  },
  {
    n: 67, id: 'sounding-natural', t: 'Sounding natural', np: 'स्वाभाविक अंग्रेजी', can: 'choose words that belong together and stop repeating yourself.', unit: 11,
    w: `make a decision|ˌmeɪk ə dɪˈsɪʒən|word partners|निर्णय गर्नु ("do" होइन)|We made a decision last night.|हामीले हिजो राति निर्णय गर्‍यौँ।
take a risk|ˌteɪk ə ˈrɪsk|word partners|जोखिम लिनु|She took a risk and it paid off.|उनले जोखिम लिइन् र सफल भइन्।
heavy rain|ˌhevi ˈreɪn|word partners|मुसलधारे पानी ("strong" होइन)|Heavy rain closed the road.|मुसलधारे पानीले बाटो बन्द गर्‍यो।
strong tea|ˌstrɒŋ ˈtiː|word partners|कडा चिया ("heavy" होइन)|I like strong tea.|मलाई कडा चिया मन पर्छ।
highly likely|ˌhaɪli ˈlaɪkli|word partners|धेरै सम्भव|It’s highly likely to snow.|हिउँ पर्ने धेरै सम्भावना छ।
deeply grateful|ˌdiːpli ˈɡreɪtfəl|word partners|हृदयदेखि आभारी|I’m deeply grateful for your help.|तपाईंको सहयोगप्रति म हृदयदेखि आभारी छु।
hit it off|ˌhɪt ɪt ˈɒf|phrasal verb|भेट्नेबित्तिकै मिल्नु|We hit it off at once.|भेट्नेबित्तिकै हाम्रो मिल्यो।
drop in|ˌdrɒp ˈɪn|phrasal verb|खबर नगरी आउनु|Drop in any time.|जुनसुकै बेला आउनुहोस्।
catch someone’s eye|ˌkætʃ sʌmwʌnz ˈaɪ|expression|नजर तान्नु|The red door caught my eye.|रातो ढोकाले मेरो नजर तान्यो।
small talk|ˈsmɔːl tɔːk|noun|औपचारिक भलाकुसारी|I’m not good at small talk.|म भलाकुसारीमा सिपालु छैन।`,
    p: ['Fast speech', 'छिटो बोल्दा ध्वनि हराउँछन् र मिल्छन्: next day /neks deɪ/, don’t you /ˈdəʊntʃu/। आफैँ त्यसरी बोल्नैपर्छ भन्ने छैन, तर सुनेर चिन्नुपर्छ।', `HIGH·ly|ˈhaɪli|हाइ-लि: gh मौन|हाइघ्ली
GRATE·ful|ˈɡreɪtfəl|ग्रेइट्-फल|ग्रेटफुल (फ)
risk|rɪsk|रिस्क: अन्त्य जोडेर|रिक्स
eye|aɪ|आइ|एय`],
    s: ['Hyphens before a noun', 'नामअघि हाइफन', 'a well-known writer · a two-day trip', 'दुई शब्द मिलेर नामको वर्णन गर्दा हाइफन। two-day मा day को s हट्छ।', `दुई दिनको यात्रा|a two-day trip|a two-days trip|a two day’s trip
प्रसिद्ध लेखक|a well-known writer|a well known-writer|a wellknown writer
पाँच वर्षकी छोरी|a five-year-old girl|a five-years-old girl|a five year-old girl
/ˈɡreɪtfəl/|grateful|greatful|gratefull`],
    g: ['Leaving words out', 'शब्द नदोहोर्‍याउने', '"I like tea." "So do I." दोहोर्‍याउनुको सट्टा so, one, do प्रयोग गर्नुहोस्। नकारमा Neither do I।', 'So do I, Neither do I; I think so, I hope not; the blue one, the ones on the left; if necessary, if possible, when ready'],
    cmp: ['We:S=हामीले ~ made:V=गर्‍यौँ ~ a decision:O=निर्णय ~ last night:M=हिजो राति || हामीले हिजो राति निर्णय गर्‍यौँ।', 'Heavy rain:S=मुसलधारे पानीले ~ closed:V=बन्द गर्‍यो ~ the road:O=बाटो || मुसलधारे पानीले बाटो बन्द गर्‍यो।'],
    q: `“I love old films.” “___ I.”|"मलाई पुराना फिल्म मन पर्छ।" "मलाई पनि।"|So do / So am / Neither do|love → do: So do I।
We need to ___ a decision.|हामीले निर्णय गर्नुपर्छ।|make / do / take on|make a decision।
“Is he coming?” “I think ___.”|"उनी आउँदै छन्?" "मेरो विचारमा हो।"|so / it / yes that|I think so।
There was ___ rain all night.|रातभर मुसलधारे पानी पर्‍यो।|heavy / strong / big|heavy rain।`,
    d: ['Small talk before a meeting', 'बैठकअघिको भलाकुसारी', 'Asha meets a new client'],
    lines: `Client: You must be Asha. Did you get here all right in this heavy rain? = तपाईं आशा हुनुपर्छ। यति पानीमा सजिलै आइपुग्नुभयो?
Asha: Just about! I hope it stops soon. = जसोतसो! चाँडै रोकिए हुन्थ्यो।
Client: So do I. I’ve got a two-hour walk planned tomorrow. = मलाई पनि त्यही लाग्छ। भोलि दुई घण्टा हिँड्ने योजना छ।
Asha: Really? Do you walk a lot? = हो र? धेरै हिँड्नुहुन्छ?
Client: Whenever possible. I’ve just come back from Mustang, actually. = सकेसम्म। भर्खर मुस्ताङबाट फर्केको।
Asha: No way! I grew up near there. Did you drop in at Marpha? = साँच्चै! म त्यतै हुर्केकी। मार्फा जानुभयो?
Client: I did. The apple pie there is the best one I’ve ever had. = गएँ। त्यहाँको एप्पल पाई अहिलेसम्मकै राम्रो।
Asha: I think so too. Shall we make a start? I have a feeling we’ll hit it off. = मलाई पनि। सुरु गरौँ? हाम्रो राम्रो मिल्ने छ जस्तो लाग्छ।`,
    dq: `What do they both hope?|दुवैको आशा के हो?|That the rain stops / That the meeting is short / That there is pie
What do they have in common?|उनीहरूमा के साझा कुरा छ?|They both know Mustang / They both work in cafés / They both dislike rain and walking`,
    rw: ['“It was a big rain, so we did a decision to stay. We drank heavy tea. The hotel was good and the food was good and the view was good. We said a big thank you.”', 'Rewrite the text. Use stronger word partners and don’t repeat “good”.', 'There was heavy rain, so we made a decision to stay another night. We sat by the window with cups of strong tea and watched the storm. The hotel was cosy, the food was delicious, and the view over the valley was breathtaking. We were deeply grateful to the family who ran it.'],
  },
  {
    n: 68, id: 'it-would-seem-that', t: 'It would seem that…', np: 'यस्तो देखिन्छ कि…', can: 'be careful and exact about how sure you are.', unit: 12,
    w: `tend to|ˈtend tə|verb|प्रायः … गर्ने गर्नु|People tend to forget names.|मानिस प्रायः नाम बिर्सन्छन्।
appear|əˈpɪə|verb|देखिनु|There appears to be a mistake.|गल्ती भएको देखिन्छ।
arguably|ˈɑːɡjuəbli|adverb|भन्न सकिन्छ|It’s arguably his best book.|यो उनको सर्वोत्कृष्ट किताब हो भन्न सकिन्छ।
indicate|ˈɪndɪkeɪt|verb|संकेत गर्नु|The results indicate a change.|परिणामले परिवर्तनको संकेत गर्छ।
to some extent|tə ˌsʌm ɪkˈstent|phrase|केही हदसम्म|I agree to some extent.|म केही हदसम्म सहमत छु।
cautious|ˈkɔːʃəs|adjective|सतर्क|Let’s be cautious.|सतर्क रहौँ।
conclusion|kənˈkluːʒən|noun|निष्कर्ष|It’s too early for a conclusion.|निष्कर्ष निकाल्न धेरै चाँडो भयो।
boil down to|ˌbɔɪl ˈdaʊn tə|phrasal verb|मूल कुरा … हुनु|It boils down to money.|मूल कुरा पैसा हो।
account for|əˈkaʊnt fə|phrasal verb|व्याख्या गर्नु; हिस्सा ओगट्नु|That accounts for the delay.|ढिलाइको कारण त्यही हो।
allow for|əˈlaʊ fə|phrasal verb|ध्यानमा राखेर छुट्याउनु|Allow for heavy traffic.|सवारी चाप हुन सक्छ भनेर समय छुट्याउनुहोस्।`,
    p: ['The tone that means “but…”', 'स्वर झरेर फेरि उठ्यो भने "तर…" भन्ने अर्थ आउँछ: It’s POSsible ↘↗… श्रोताले शङ्का बुझ्छ।', `AR·gu·a·bly|ˈɑːɡjuəbli|आ-ग्यु-अ-ब्लि: r नबोलिने|आर्गुएब्ली
CAU·tious|ˈkɔːʃəs|को-शस: ti = श|कसियस
con·CLU·sion|kənˈkluːʒən|कन्-क्लू-ज़न: नरम ʒ|कन्क्लुसन
a·PPEAR|əˈpɪə|अ-पिअ|एपियर`],
    s: ['Quoting and naming a source', 'स्रोत उल्लेख गर्ने', 'According to Rai (2023), … · Rai argues that “…”', 'According to पछि अल्पविराम, र "says" थप्नु पर्दैन।', `सही वाक्य|According to Rai, prices fell.|According to Rai says prices fell.|According Rai, prices fell.
सही वाक्य|Rai argues that it works.|Rai argues it that works.|Rai argue that it works.
/ˈkɔːʃəs/|cautious|causious|cautios
/ˈɑːɡjuəbli/|arguably|argueably|arguebly`],
    g: ['It is said that…, He is thought to have…', 'भनिन्छ कि…', 'कसले भन्यो नखुलाई दाबी राख्न: It is said that… वा He is believed to be…। बितेको कुरा: He is thought to have left।', 'It is said that he left = He is said to have left; may well = quite probable; can’t possibly = certainly not; seems, appears, tends to make a claim softer'],
    cmp: ['The study:S=अध्ययनले ~ appears to support:V=समर्थन गरेको देखिन्छ ~ this idea:O=यो विचार || अध्ययनले यो विचार समर्थन गरेको देखिन्छ।', 'People:S=मानिसहरू ~ tend to forget:V=प्रायः बिर्सन्छन् ~ names:O=नाम || मानिसहरू नाम प्रायः बिर्सन्छन्।'],
    q: `He is thought ___ the country.|उनी देश छोडेर गएको अनुमान छ।|to have left / that he left / leaving|बितेको: to have + V3।
Which claim is the most careful?|कुन दाबी सबैभन्दा सतर्क छ?|Coffee may help some people focus. / Coffee makes everyone clever. / Coffee always works.|may र some ले दाबी नरम बनाउँछ।
There ___ to be a mistake in the bill.|बिलमा गल्ती भएको देखिन्छ।|appears / appear / is appear|There appears to be।
It ___ well rain later.|पछि पानी पर्न सक्ने राम्रो सम्भावना छ।|may / must / can’t|may well।`,
    d: ['Careful feedback', 'सतर्क प्रतिक्रिया', 'Priya comments on Leo’s report'],
    lines: `Priya: Thanks for the report, Leo. On the whole, it’s very clear. = प्रतिवेदनको लागि धन्यवाद, लियो। समग्रमा धेरै स्पष्ट छ।
Leo: But…? = तर…?
Priya: Well, the conclusion may be a little strong. = निष्कर्ष अलि कडा भयो कि।
Leo: “Music makes staff work faster.” Isn’t that what we found? = "सङ्गीतले कर्मचारी छिटो काम गर्छन्।" हामीले त्यही पाएनौँ र?
Priya: To some extent. But only twelve people took part, so I’d be cautious. = केही हदसम्म। तर बाह्र जना मात्र सहभागी थिए, त्यसैले म सतर्क हुन्थेँ।
Leo: How about “The results indicate that music may help some staff”? = "परिणामले सङ्गीतले केही कर्मचारीलाई मद्दत गर्न सक्ने संकेत गर्छ" भने कसो?
Priya: Much better. You could also allow for the time of day. = धेरै राम्रो। दिनको समयलाई पनि ध्यान दिन सक्नुहुन्छ।
Leo: Fair point. It boils down to how sure we can be. = ठीक कुरा। मूल कुरा हामी कति पक्का हुन सक्छौँ भन्ने हो।`,
    dq: `Why should the conclusion be softer?|निष्कर्ष किन नरम हुनुपर्छ?|Only twelve people took part / Leo doesn’t like music / The report is too long
Which words make the new sentence careful?|कुन शब्दले नयाँ वाक्य सतर्क बनायो?|may, some / music, staff / results, that`,
    rw: ['In a study of 40 office workers, those who took a ten-minute walk at lunch made 12 per cent fewer mistakes in the afternoon. The study lasted two weeks. The workers chose for themselves whether to walk.', 'Write a cautious conclusion of about 80 words.', 'The results appear to suggest that a short walk at lunch may help people to make fewer mistakes. However, we should be cautious. The study was small and lasted only two weeks. In addition, the workers chose whether to walk, so those who did may well have been healthier or more careful already. To some extent, this could account for the difference. A larger study, in which people are put into groups by chance, would be needed before a firm conclusion could be drawn.'],
  },
  {
    n: 70, id: 'had-i-known', t: 'Had I known…', np: 'मलाई थाहा भएको भए…', can: 'talk about how the past shaped the present, and about what might have been.', unit: 12,
    w: `consequence|ˈkɒnsɪkwəns|noun|नतिजा, असर|Every choice has consequences.|हरेक छनोटको नतिजा हुन्छ।
hindsi(gh)t|ˈhaɪndsaɪt|noun|पछि थाहा पाएको ज्ञान|With hindsight, it was a mistake.|अहिले हेर्दा त्यो गल्ती थियो।
reluctant|rɪˈlʌktənt|adjective|अनिच्छुक|I was reluctant to leave.|म जान अनिच्छुक थिएँ।
turning point|ˈtɜːnɪŋ pɔɪnt|noun|मोड, निर्णायक क्षण|That was the turning point.|त्यही निर्णायक मोड थियो।
in the long run|ɪn ðə ˌlɒŋ ˈrʌn|phrase|दीर्घकालमा|It’s cheaper in the long run.|दीर्घकालमा यो सस्तो पर्छ।
regret|rɪˈɡret|verb, noun|पछुताउनु; पछुतो|I don’t regret it.|मलाई पछुतो छैन।
think over|ˌθɪŋk ˈəʊvə|phrasal verb|राम्ररी सोच्नु|Let me think it over.|मलाई राम्ररी सोच्न दिनुहोस्।
miss out on|ˌmɪs ˈaʊt ɒn|phrasal verb|(मौका) गुमाउनु|He missed out on a great job.|उनले राम्रो जागिर गुमाए।
pull out of|ˌpʊl ˈaʊt əv|phrasal verb|(सम्झौताबाट) हट्नु|They pulled out of the deal.|उनीहरू सम्झौताबाट हटे।
otherwise|ˈʌðəwaɪz|linking word|नत्र|Go now, otherwise you’ll be late.|अहिल्यै जानुहोस्, नत्र ढिलो हुन्छ।`,
    p: ['One thought, one strong word', 'लामो वाक्यलाई अर्थका टुक्रामा बाँड्नुहोस् र हरेक टुक्रामा एउटा मात्र शब्द बलियो: Had I KNOWN / I would have STAYED।', `CON·se·quence|ˈkɒnsɪkwəns|कन्-सि-क्वन्स|कन्सिक्वेन्स (बराबर)
re·LUC·tant|rɪˈlʌktənt|रि-लक्-टन्ट|RELuctant
HIND·sight|ˈhaɪndsaɪt|हाइन्ड्-साइट: gh मौन|हिन्डसाइट
O·ther·wise|ˈʌðəwaɪz|अद़्-अ-वाइज़्|अदरवाइस`],
    s: ['Six sounds of -ough', '-ough का छ ध्वनि', 'though, through, thought, tough, cough, bough', 'नियम छैन: हरेक शब्द ध्वनिसँगै याद गर्नुहोस्।', `/θruː/ …को बीचबाट|through|though|thorough
/tʌf/ कडा|tough|tuff|though
/ðəʊ/ तैपनि|though|through|tho’
/θɔːt/ सोच्यो|thought|taught|thougt`],
    g: ['Had I known… and mixed conditionals', 'थाहा भएको भए…', 'if हटाएर had अगाडि: Had I known = If I had known (औपचारिक)। बितेको कारण, अहिलेको परिणाम: If I had taken it, I would be rich now।', 'Had I known, I would have waited; If I had studied law, I would be a lawyer now; Should you need help, call me; I’d rather you didn’t; It’s time we left'],
    cmp: ['Had I known,:C=मलाई थाहा भएको भए ~ I:S=म ~ would have waited:V=पर्खने थिएँ || मलाई थाहा भएको भए म पर्खने थिएँ।', 'It’s time:C=बेला भयो ~ we:S=हामी ~ left:V=जाने || हामी जाने बेला भयो।'],
    q: `___ I known, I would have called.|थाहा भएको भए फोन गर्थेँ।|Had / If / Have|If हटाउँदा Had अगाडि।
If I had taken that job, I ___ in Dubai now.|त्यो जागिर लिएको भए अहिले दुबईमा हुन्थेँ।|would be living / would have lived / will live|अहिलेको परिणाम: would be।
I’d rather you ___ smoke here.|तपाईंले यहाँ चुरोट नखाए हुन्थ्यो।|didn’t / don’t / won’t|I’d rather you + भूतकाल रूप।
It’s time we ___.|हामी जाने बेला भयो।|left / leave / will leave|It’s time we + भूतकाल रूप।`,
    d: ['Looking back on a big decision', 'ठूलो निर्णय फर्केर हेर्दा', 'Maya and her father on the phone'],
    lines: `Father: Do you ever regret leaving Nepal, Maya? = माया, नेपाल छोडेकोमा कहिल्यै पछुतो लाग्छ?
Maya: Sometimes. Had I stayed, I’d have seen you every week. = कहिलेकाहीँ। बसेकी भए हजुरलाई हरेक हप्ता भेट्थेँ।
Father: But you wouldn’t be a nurse in a big hospital now. = तर अहिले ठूलो अस्पतालको नर्स हुँदिनथ्यौ।
Maya: True. I was so reluctant to go. I nearly pulled out of the course. = हो। जान मन नै थिएन। झन्डै कोर्स छोडेकी।
Father: I remember. Your mother told you to think it over. = याद छ। आमाले राम्ररी सोच भन्नुभएको थियो।
Maya: That night was the turning point. If she hadn’t said that, I’d still be in Dharan. = त्यो रात निर्णायक थियो। उहाँले नभन्नुभएको भए म अझै धरानमै हुन्थेँ।
Father: With hindsight, she was right. = अहिले हेर्दा उनी सही रहिछन्।
Maya: She always is! Dad, it’s time you visited me. = उहाँ सधैँ सही हुनुहुन्छ! बुबा, अब मलाई भेट्न आउने बेला भयो।`,
    dq: `What nearly happened?|झन्डै के भएको थियो?|Maya nearly left the course / Maya nearly lost her job / Her father nearly moved
Whose words changed Maya’s mind?|कसको कुराले मायाको मन बदलियो?|Her mother’s / Her father’s / Her teacher’s`,
    rw: ['“I was offered two jobs on the same day. One was safe. The other was with a tiny company nobody had heard of. I chose the tiny company, and it closed after a year. I should regret it. But had I taken the safe job, I would never have met my business partner, and I wouldn’t be writing this in my own office.”', 'Write a paragraph about a decision that shaped your life. Use Had I… or a mixed conditional.', 'When I was eighteen, I failed an exam that I needed for engineering. At the time it felt like the end. With hindsight, it was a turning point. Had I passed, I would have studied in a city far from home, and I wouldn’t be running the family school today. I was reluctant to teach at first, and I only agreed because my father was ill. If someone had told me then that I would love it, I wouldn’t have believed them. In the long run, failing was the best thing that could have happened.'],
  },
  {
    n: 71, id: 'say-more-with-less', t: 'Say more with less', np: 'थोरै शब्दमा धेरै कुरा', can: 'pack ideas tightly, take notes and write a summary.', unit: 10,
    w: `demonstrate|ˈdemənstreɪt|verb|देखाउनु, प्रमाणित गर्नु|The results demonstrate a clear link.|परिणामले स्पष्ट सम्बन्ध देखाउँछ।
imply|ɪmˈplaɪ|verb|घुमाएर भन्नु, संकेत दिनु|Are you implying it’s my fault?|मेरो दोष हो भन्न खोज्नुभएको?
derive|dɪˈraɪv|verb|प्राप्त गर्नु, उत्पत्ति हुनु|The word derives from Greek.|यो शब्द ग्रीकबाट आएको हो।
ac(k)nowledge|əkˈnɒlɪdʒ|verb|स्वीकार गर्नु|She acknowledged the problem.|उनले समस्या स्वीकार गरिन्।
constitute|ˈkɒnstɪtjuːt|verb|बन्नु, गठन गर्नु|Women constitute half the team.|टोलीको आधा हिस्सा महिला छन्।
summary|ˈsʌməri|noun|सारांश|Write a short summary.|छोटो सारांश लेख्नुहोस्।
significant|sɪɡˈnɪfɪkənt|adjective|महत्त्वपूर्ण, उल्लेखनीय|There was a significant rise.|उल्लेखनीय वृद्धि भयो।
set out|ˌset ˈaʊt|phrasal verb|(उद्देश्य) राख्नु, प्रस्तुत गर्नु|The report sets out three aims.|प्रतिवेदनले तीन उद्देश्य राख्छ।
draw on|ˌdrɔː ˈɒn|phrasal verb|(स्रोत) प्रयोग गर्नु|She draws on local stories.|उनी स्थानीय कथा प्रयोग गर्छिन्।
build on|ˌbɪld ˈɒn|phrasal verb|आधार बनाएर अघि बढ्नु|This builds on earlier work.|यो पहिलेको कामको आधारमा छ।`,
    p: ['Endings that fix the stress', '-ic, -ity, -tion को ठीक अघिल्लो भाग सधैँ बलियो: ecoNOMic, aBILity, eduCAtion।', `sig·NI·fi·cant|sɪɡˈnɪfɪkənt|सिग्-निफ्-इ-कन्ट|SIGnificant
DE·mon·strate|ˈdemənstreɪt|डेम्-अन्-स्ट्रेइट|deMONstrate
ac·KNOW·ledge|əkˈnɒlɪdʒ|अक्-नल्-इज: know जस्तो होइन|एक्नोलेज
CON·sti·tute|ˈkɒnstɪtjuːt|कन्-स्टि-ट्यूट|conSTItute`],
    s: ['Colons, semicolons and dashes', ': ; र –', ': gives a list or explains · ; joins two full sentences', ': अघि पूरा वाक्य चाहिन्छ। ; दुवैतिर पूरा वाक्य।', `सही चिन्ह|I need three things: time, money and help.|I need: time, money and help things.|I need three things; time, money and help.
सही चिन्ह|It was late; we went home.|It was late: and we went home.|It was; late we went home.
/əkˈnɒlɪdʒ/|acknowledge|acknowlege|aknowledge
/sɪɡˈnɪfɪkənt/|significant|signifigant|significent`],
    g: ['Having finished…, Built in 1920, …', 'वाक्य छोट्याउने', 'दुई वाक्यको कर्ता एउटै भए मात्र छोट्याउन मिल्छ: Having eaten, we left। "Walking home, the rain started" गलत: पानी हिँड्दैन।', 'Having finished = after we had finished; Built in 1920 = which was built in 1920; Both parts must have the same subject; noun + noun: a road safety campaign'],
    cmp: ['Having finished the work,:M=काम सकेर ~ we:S=हामी ~ went:V=गयौँ ~ home:M=घर || काम सकेर हामी घर गयौँ।', 'The report:S=प्रतिवेदनले ~ sets out:V=राख्छ ~ three aims:O=तीन उद्देश्य || प्रतिवेदनले तीन उद्देश्य राख्छ।'],
    q: `___ dinner, they went for a walk.|खाना खाएर उनीहरू घुम्न गए।|Having finished / Have finished / Had finish|पहिले सकिएको: Having + V3।
___ in 1920, the school is still open.|१९२० मा बनेको विद्यालय अझै खुला छ।|Built / Building / It built|which was built → Built।
Which one is right?|कुन सही छ?|Walking home, I saw a fox. / Walking home, a fox saw me tired. / Walking home, it rained.|कर्ता एउटै हुनुपर्छ: I।
A campaign for safety on the roads: a ___.|सडक सुरक्षा अभियान|road safety campaign / roads safety’s campaign / campaign road safety|नाम + नाम।`,
    d: ['A short lecture', 'छोटो व्याख्यान', 'Bina takes notes'],
    lines: `Lecturer: Today I’ll set out three reasons why hill villages are losing people. = आज म पहाडी गाउँ किन रित्तिँदै छन् भन्ने तीन कारण राख्छु।
Lecturer: First, jobs. Having finished school, most young people leave to find work. = पहिलो, रोजगार। विद्यालय सकेर धेरै युवा काम खोज्न जान्छन्।
Lecturer: Second, services. A village without a clinic is hard to stay in. = दोस्रो, सेवा। क्लिनिक नभएको गाउँमा बस्न गाह्रो छ।
Lecturer: And third, water. Springs used for centuries are drying up. = तेस्रो, पानी। शताब्दीऔँ प्रयोग भएका मुहान सुक्दै छन्।
Bina: Could I ask a question? Does that imply the villages can’t be saved? = प्रश्न सोधूँ? त्यसको अर्थ गाउँ जोगाउन सकिन्न भन्ने हो?
Lecturer: Not at all. Some have been brought back to life. = होइन। केही गाउँ फेरि ब्युँझिएका छन्।
Bina: What constitutes success, then? = त्यसो भए सफलता के हो?
Lecturer: Good question. I’d say: when a child who leaves can choose to come back. = राम्रो प्रश्न। मेरो विचारमा: गएको बच्चाले फर्कने छनोट गर्न पाउनु।`,
    dq: `What are the three reasons?|तीन कारण के हुन्?|Jobs, services, water / Schools, roads, food / Jobs, weather, roads
What is success, for the lecturer?|व्याख्याताका लागि सफलता के हो?|People can choose to come back / Nobody leaves / More schools`,
    rw: ['For most of the last century, spring water in the middle hills was thought to be endless. It is not. A recent survey of springs found that many had become weaker, and some had dried up completely. Several causes have been suggested: new roads that cut through the ground, changes in rainfall, and fields that are no longer farmed and so no longer hold water. In a few villages, however, the trend has been reversed. Having mapped where the water came from, people dug small ponds above the springs. Within two or three years, some springs were flowing again.', 'Write a summary in about 50 to 100 words. Use your own words.', 'Springs in the middle hills, once believed to be endless, are weakening, and some have disappeared. Road building, changing rainfall and unused fields may all be responsible. The problem can be solved, however. By finding out where their water came from and digging ponds above the springs, some villages have brought them back within a few years.'],
  },
  {
    n: 72, id: 'what-i-mean-is', t: 'What I mean is…', np: 'मैले भन्न खोजेको…', can: 'put the weight exactly where you want it and win people over.', unit: 12,
    w: `compelling|kəmˈpelɪŋ|adjective|मन छुने, बलियो (तर्क)|She made a compelling case.|उनले बलियो तर्क राखिन्।
crucial|ˈkruːʃəl|adjective|अत्यन्त महत्त्वपूर्ण|Timing is crucial.|समय अत्यन्त महत्त्वपूर्ण छ।
overlook|ˌəʊvəˈlʊk|verb|बेवास्ता गर्नु, नदेख्नु|We overlooked one cost.|हामीले एउटा खर्च ध्यान दिएनौँ।
illustrate|ˈɪləstreɪt|verb|उदाहरणले बुझाउनु|Let me illustrate with a story.|म एउटा कथाले बुझाउँछु।
at stake|ət ˈsteɪk|phrase|दाउमा, जोखिममा|Our reputation is at stake.|हाम्रो इज्जत दाउमा छ।
persuade|pəˈsweɪd|verb|मनाउनु|He persuaded me to stay.|उनले मलाई बस्न मनाए।
audience|ˈɔːdiəns|noun|श्रोता, दर्शक|Know your audience.|आफ्ना श्रोतालाई चिन्नुहोस्।
win over|ˌwɪn ˈəʊvə|phrasal verb|मन जित्नु|Her honesty won them over.|उनको इमानदारीले सबैको मन जित्यो।
talk into|ˌtɔːk ˈɪntə|phrasal verb|फकाएर गराउनु|She talked me into it.|उनले मलाई फकाइन्।
play down|ˌpleɪ ˈdaʊn|phrasal verb|कम महत्त्व दिएर देखाउनु|They played down the risks.|उनीहरूले जोखिम सानो देखाए।`,
    p: ['Stress that changes the meaning', 'I said TUESday (बुधबार होइन)। I SAID Tuesday (पहिल्यै भनिसकेँ)। एउटै वाक्य, फरक अर्थ।', `CRU·cial|ˈkruːʃəl|क्रू-शल: ci = श|क्रुसियल
per·SUADE|pəˈsweɪd|प-स्वेइड: ओठ गोलो|परसुएड
AU·di·ence|ˈɔːdiəns|ओ-डि-अन्स|अडियन्स
IL·lus·trate|ˈɪləstreɪt|इल्-अस्-ट्रेइट|इलस्ट्रेट (बराबर)`],
    s: ['Emphasis on paper', 'लेखाइमा जोड', 'word order first, not CAPITALS!!!', 'लेख्दा ठूला अक्षर वा !!! होइन, वाक्यको बनोटले जोड दिनुहोस्।', `राम्रो जोड|What we need is time.|We need TIME!!!|We need, time.
/ˈkruːʃəl/|crucial|crutial|crusial
/pəˈsweɪd/|persuade|pursuade|perswade
/kəmˈpelɪŋ/|compelling|compeling|complelling`],
    g: ['What we need is…, It was Maya who…', 'जोड दिने वाक्य', 'What … is … ले अन्त्यको शब्दमा जोड दिन्छ। It was … who / that … ले व्यक्ति वा चीज छुट्याउँछ। do ले सत्यतामा जोड: I do agree।', 'What we need is time: the new idea comes last; It was Maya who called, not Asha; I do agree, but…; Present tense makes a story live: So he walks in and says…'],
    cmp: ['What we need:S=हामीलाई चाहिएको ~ is:V=हो ~ time:O=समय || हामीलाई चाहिएको समय हो।', 'It was:V=हुन् ~ Maya:S=माया ~ who called:M=फोन गर्ने || फोन गर्ने माया हुन्।'],
    q: `___ we need is a better plan.|हामीलाई चाहिएको राम्रो योजना हो।|What / That / Which|What we need is…
It was Leo ___ found the mistake.|गल्ती पत्ता लगाउने लियो हुन्।|who / what / he|It was … who।
I ___ agree with you, but it’s expensive.|म साँच्चै सहमत छु, तर महँगो छ।|do / am / did to|जोड दिने do।
“I said TUESday.” What does the speaker mean?|वक्ताको अर्थ के हो?|Not another day / I said it before / Someone else said it|बलियो शब्द = नयाँ वा सच्याइएको जानकारी।`,
    d: ['Selling an idea', 'विचार बेच्दै', 'Asha asks the bank for a loan'],
    lines: `Asha: What I’m offering isn’t just a café. It’s a place where newcomers can learn. = मैले प्रस्ताव गरेको क्याफे मात्र होइन, नयाँ आउनेहरूले सिक्ने ठाउँ हो।
Banker: It’s a nice idea. But what we look at is numbers. = विचार राम्रो छ। तर हामी हेर्ने तथ्याङ्क हो।
Asha: I do understand that. Let me illustrate. Last month we ran one evening class. = म साँच्चै बुझ्छु। उदाहरण दिऊँ। गत महिना हामीले एउटा साँझको कक्षा चलायौँ।
Asha: So this man walks in, sits down, and doesn’t say a word. = एक जना आउँछन्, बस्छन्, र एक शब्द बोल्दैनन्।
Asha: Two weeks later, it was he who was teaching the others to make dumplings. = दुई हप्तापछि अरूलाई मःम बनाउन सिकाउने उनी नै थिए।
Banker: And how many cups of tea did they buy? = अनि कति कप चिया किने?
Asha: Two hundred and ten. What people come back for is the company. = दुई सय दस। मानिस फर्कने कारण साथ हो।
Banker: You’ve nearly won me over. Don’t play down the risks, though. = झन्डै मन जित्नुभयो। तर जोखिम नलुकाउनुहोस्।
Asha: I won’t. They’re on page three, and so is my plan for each one. = लुकाउँदिनँ। पृष्ठ तीनमा छन्, हरेकको योजनासहित।`,
    dq: `Why do people come back to the café?|मानिस क्याफेमा किन फर्कन्छन्?|For the company / For the prices / For the bank
What does the banker warn Asha about?|बैंकरले के नगर्न भन्छन्?|Playing down the risks / Telling stories / Teaching classes`,
    rw: ['“Look at the person next to you. One of you will need blood at some point in your life. What it takes to give it is ten minutes and a biscuit. It wasn’t a doctor who saved my brother. It was a bus driver called Hari, who gave blood on his lunch break. What will you do on yours?”', 'Write the opening of a short persuasive speech. Use “What … is …” and “It was … who …”.', 'Think of the last book you loved. Someone put it in your hands. For me, it was my neighbour who did that, on a rainy afternoon when I was nine. What she gave me was not a story but a habit. Today our town has six thousand children and not one library. What is at stake is not a building. What we stand to lose is the reader inside every one of them. I’m asking you for one book and one hour a month.'],
  },
  {
    n: 73, id: 'many-englishes', t: 'Many Englishes', np: 'थरीथरीका अंग्रेजी', can: 'follow different accents and choose the right style for each person.', unit: 3,
    w: `accent|ˈæksənt|noun|उच्चारण शैली, लवज|She has a Scottish accent.|उनको लवज स्कटिस छ।
lift|lɪft|noun|लिफ्ट (ब्रिटिश)|Take the lift to floor three.|लिफ्टबाट तेस्रो तला जानुहोस्।
elevator|ˈelɪveɪtə|noun|लिफ्ट (अमेरिकी)|The elevator is broken.|लिफ्ट बिग्रिएको छ।
petrol|ˈpetrəl|noun|पेट्रोल (ब्रिटिश); gas (अमेरिकी)|We’ve run out of petrol.|पेट्रोल सकियो।
pavement|ˈpeɪvmənt|noun|पेटी (ब्रिटिश); sidewalk (अमेरिकी)|Walk on the pavement.|पेटीमा हिँड्नुहोस्।
arvo|ˈɑːvəʊ|noun|दिउँसो (अस्ट्रेलियाली बोलीचाली)|See you this arvo.|आज दिउँसो भेटौँला।
formal|ˈfɔːməl|adjective|औपचारिक|The letter is too formal.|चिठी धेरै औपचारिक छ।
tone down|ˌtəʊn ˈdaʊn|phrasal verb|नरम पार्नु|Tone down the last line.|अन्तिम लाइन नरम पार्नुहोस्।
pick up on|ˌpɪk ˈʌp ɒn|phrasal verb|(सूक्ष्म कुरा) याद गर्नु|He picked up on her accent.|उनले उनको लवज याद गरे।
tune in|ˌtjuːn ˈɪn|phrasal verb|कान मिलाउनु|It takes a minute to tune in.|कान मिलाउन एक मिनेट लाग्छ।`,
    p: ['Same word, different accents', 'car: ब्रिटिश /kɑː/, अमेरिकी /kɑːr/। water: ब्रिटिश /ˈwɔːtə/, अमेरिकामा t नरम ड जस्तो। दुवै सही हुन्: एउटा रोज्नुहोस्, सबै बुझ्नुहोस्।', `AC·cent|ˈæksənt|याक्-सन्ट|एसेन्ट
E·le·va·tor|ˈelɪveɪtə|एल्-इ-भेइ-ट|एलिबेटर
PET·rol|ˈpetrəl|पेट्-रल|पेट्रोल (ओ)
FOR·mal|ˈfɔːməl|फो-मल: दाँत र ओठ|फर्मल (फ)`],
    s: ['-ise / -ize, colour / color', 'ब्रिटिश र अमेरिकी हिज्जे', 'UK: colour, centre, travelled · US: color, center, traveled', 'एउटै लेखमा एउटै शैली। परीक्षामा दुवै मान्य।', `अमेरिकी: रङ|color|colour|coler
अमेरिकी: केन्द्र|center|centre|senter
ब्रिटिश: यात्रा गरेको|travelled|traveled|traveld
ब्रिटिश: चेक (बैंक)|cheque|check|cheqe`],
    g: ['Formal, neutral, informal', 'औपचारिक, सामान्य, अनौपचारिक', 'उही कुरा तीन तरिकाले: Would you mind…? / Can you…? / Give us a hand! अमेरिकीमा Did you eat yet? र ब्रिटिशमा Have you eaten yet? दुवै चल्छ।', 'Formal: I would be grateful if…; Neutral: Could you…, please?; Informal: Can you…? Cheers!; UK Have you eaten yet?, US Did you eat yet?'],
    cmp: ['I:S=म ~ would be grateful:V=आभारी हुनेछु ~ if you could reply:M=तपाईंले जवाफ दिनुभए || तपाईंले जवाफ दिनुभए म आभारी हुनेछु।', 'She:S=उनको ~ has:V=छ ~ a Scottish accent:O=स्कटिस लवज || उनको स्कटिस लवज छ।'],
    q: `Which one is right for a letter to a judge?|न्यायाधीशलाई चिठीमा कुन मिल्छ?|I would be grateful for a reply. / Get back to me! / Can you write back, mate?|औपचारिक।
An American says “elevator”. A British person says ___.|अमेरिकी elevator, ब्रिटिश …|lift / pavement / stairs|lift।
Which spelling is British?|कुन ब्रिटिश हिज्जे हो?|colour / color / coler|-our ब्रिटिश।
“See you this arvo.” When?|"arvo" कहिले हो?|This afternoon / Tonight / Tomorrow|अस्ट्रेलियाली बोलीचाली: afternoon।`,
    d: ['One plan, four accents', 'एउटै योजना, चार लवज', 'A video call between four offices'],
    lines: `Fiona: Morning, all. Can everyone hear me from Glasgow? = सबैलाई शुभ प्रभात। ग्लासगोबाट मलाई सबैले सुन्नुहुन्छ?
Tyler: Hey! Loud and clear in Chicago. Did you guys eat yet? = हाई! शिकागोमा स्पष्ट। खाना खायौ?
Asha: Not yet! It’s still early here. = छैन! यहाँ अझै सबेरै छ।
Jack: G’day from Perth. It’s already arvo here. = पर्थबाट नमस्ते। यहाँ त दिउँसो भइसक्यो।
Fiona: Right. Shall we schedule the visit for the autumn? = ठीक छ। भ्रमण शरद्मा राखौँ?
Tyler: Fall works. Should I book cars, or is there parking on the sidewalk side? = Fall ठीक छ। गाडी बुक गरूँ, पेटीतिर पार्किङ छ?
Asha: He means the pavement. There’s a car park with a lift, so cars are fine. = उनले पेटी भनेका। लिफ्टसहितको पार्किङ छ, गाडी ठीकै छ।
Jack: No worries. You’re a good translator, Asha! = चिन्ता छैन। तिमी राम्री अनुवादक रहिछौ, आशा!`,
    dq: `What does Tyler call the pavement?|टाइलरले पेटीलाई के भन्छन्?|The sidewalk / The arvo / The lift
When is the visit?|भ्रमण कहिले हो?|In the autumn / In the spring / This afternoon`,
    rw: ['A. “Tenants are kindly requested to refrain from smoking in the lift.” B. “Please don’t smoke in the lift.” C. “Hey, no smoking in the lift, OK? Cheers!”', 'Rewrite this formal letter as a message to a friend: “I regret that I shall be unable to attend your celebration on Saturday owing to a prior engagement.”', 'Hey Sam! I’m so sorry, but I can’t make your party on Saturday. I’ve already got something on. Have a great time, and let’s catch up next week!'],
  },
  {
    n: 74, id: 'the-hero-project', t: 'The hero project', np: 'अन्तिम परियोजना', can: 'give a five-minute talk, answer questions and see how far you have come.', unit: 12, review: true,
    w: `presentation|ˌprezənˈteɪʃən|noun|प्रस्तुति|I gave my first presentation.|मैले पहिलो प्रस्तुति दिएँ।
outline|ˈaʊtlaɪn|noun|रूपरेखा|Start with an outline.|रूपरेखाबाट सुरु गर्नुहोस्।
source|sɔːs|noun|स्रोत|Use three good sources.|तीनवटा राम्रा स्रोत प्रयोग गर्नुहोस्।
rehearse|rɪˈhɜːs|verb|अभ्यास गर्नु|Rehearse out loud.|ठूलो स्वरमा अभ्यास गर्नुहोस्।
confident|ˈkɒnfɪdənt|adjective|आत्मविश्वासी|She sounds confident.|उनको स्वर आत्मविश्वासी छ।
gesture|ˈdʒestʃə|noun|हाउभाउ|Use natural gestures.|स्वाभाविक हाउभाउ गर्नुहोस्।
summarise|ˈsʌməraɪz|verb|सारांश बताउनु|Let me summarise.|म सारांश भन्छु।
turn to|ˈtɜːn tə|phrasal verb|(अर्को विषय) मा जानु|Let’s turn to the second point.|दोस्रो कुरामा जाऔँ।
take questions|ˌteɪk ˈkwestʃənz|word partners|प्रश्न लिनु|I’ll take questions at the end.|म अन्त्यमा प्रश्न लिन्छु।
progress|ˈprəʊɡres|noun|प्रगति|You’ve made great progress.|तपाईंले ठूलो प्रगति गर्नुभयो।`,
    p: ['Pauses, stress and tone', 'हरेक विचारपछि रोकिनुहोस्। मुख्य शब्द एउटा मात्र बलियो। वाक्यको अन्त्यमा स्वर तल, प्रश्नमा माथि।', `pre·sen·TA·tion|ˌprezənˈteɪʃən|प्रेज़्-अन्-टेइ-शन|PREsentation
CON·fi·dent|ˈkɒnfɪdənt|कन्-फि-डन्ट|कन्फिडेन्ट (बराबर)
re·HEARSE|rɪˈhɜːs|रि-हअस: r नबोलिने|रिहर्सल
PRO·gress|ˈprəʊɡres|प्रोउ-ग्रेस: नाममा पहिलो|proGRESS (क्रिया)`],
    s: ['Edit your own script', 'आफ्नो लेख सच्याउने', 'read aloud · check -s and -ed · check names', 'ठूलो स्वरमा पढ्दा छुटेका शब्द भेटिन्छन्। त्यसपछि -s, -ed र a / the जाँच्नुहोस्।', `/rɪˈhɜːs/|rehearse|rehurse|rehears
/ˈdʒestʃə/|gesture|jesture|gestur
/ˈkɒnfɪdənt/|confident|confidant|confidential
/sɔːs/|source|sourse|sauce`],
    g: ['Opening, linking and closing', 'सुरु, जोड र अन्त्य', 'सुरु: Today I’d like to talk about…। जोड: Let’s turn to…। अन्त्य: To sum up… / Thank you. Any questions?', 'Open: Today I’d like to talk about…; Link: Let’s turn to…, This brings me to…; Close: To sum up…, What I’d like you to remember is…; Answer: That’s a good question'],
    cmp: ['Today:M=आज ~ I:S=म ~ would like to talk:V=बोल्न चाहन्छु ~ about sounds:O=ध्वनिको बारेमा || आज म ध्वनिको बारेमा बोल्न चाहन्छु।', 'I:S=म ~ will take:V=लिनेछु ~ questions:O=प्रश्न ~ at the end:M=अन्त्यमा || म अन्त्यमा प्रश्न लिनेछु।'],
    q: `Let’s ___ to my second point.|मेरो दोस्रो कुरामा जाऔँ।|turn / go on / change|turn to।
What do you say when you need time to think?|सोच्न समय चाहिँदा के भन्ने?|That’s a good question. Let me think. / I don’t want to answer. / Next!|नम्र तरिकाले समय लिने।
___ I’d like you to remember is this.|तपाईंले सम्झिदिनुहोस् भन्ने कुरा यो हो।|What / That / Which|जोड दिने What … is।
___ sum up, small steps matter.|छोटकरीमा, साना कदम महत्त्वपूर्ण छन्।|To / For / In|To sum up।`,
    d: ['The five-minute talk', 'पाँच मिनेटको प्रस्तुति', 'Maya speaks to a new class of beginners'],
    lines: `Maya: Good evening. Today I’d like to talk about how I learned English. = शुभ साँझ। आज म अंग्रेजी कसरी सिकेँ भन्नेबारे बोल्न चाहन्छु।
Maya: My first sentence was “Hello, I’m Maya.” I was so afraid that I whispered it. = मेरो पहिलो वाक्य "Hello, I’m Maya" थियो। यति डराएकी थिएँ कि कानेखुसी गरेँ।
Maya: What changed everything was sound. Once I could hear /v/ and /w/, people understood me. = सबै बदल्ने कुरा ध्वनि थियो। /v/ र /w/ सुन्न थालेपछि मानिसले मेरो कुरा बुझे।
Maya: Let’s turn to my second point: mistakes. Had I waited to be perfect, I’d still be silent. = दोस्रो कुरा: गल्ती। पूर्ण हुन पर्खेकी भए म अझै चुप हुन्थेँ।
Maya: To sum up: listen first, speak early, and be kind to yourself. Any questions? = छोटकरीमा: पहिले सुन्नुहोस्, चाँडै बोल्नुहोस्, र आफूलाई माया गर्नुहोस्। प्रश्न छन्?
Student: How long did it take? = कति समय लाग्यो?
Maya: That’s a good question. It took three years, fifteen minutes a day. = राम्रो प्रश्न। तीन वर्ष, दिनको पन्ध्र मिनेट।
Student: Do you still make mistakes? = अझै गल्ती गर्नुहुन्छ?
Maya: Every day! And look where I am. = हरेक दिन! अनि हेर्नुहोस्, म कहाँ छु।`,
    dq: `What changed everything for Maya?|मायाका लागि सबै केले बदल्यो?|Hearing the sounds / A good book / Moving house
What does “Had I waited to be perfect” mean?|यसको अर्थ के हो?|She didn’t wait / She waited three years / She is perfect
What is her advice?|उनको सल्लाह के हो?|Listen first and speak early / Learn all the rules first / Never make mistakes`,
    rw: ['A plan for a five-minute talk. 1. Opening: a question or a very short story. 2. Point one, with an example. 3. Point two, with a number from a source. 4. The other side, and your answer. 5. Closing: one sentence to remember. Then questions.', 'Choose a topic you love. Write the outline and the first six sentences of your talk. Then record it.', 'Topic: Why everyone should learn to cook one dish well. Have you ever been hungry in a foreign city? I have, and all I had was a bag of lentils. What I learned that night was that cooking is not about recipes. It is about looking after yourself. Today I’d like to give you two reasons to learn one dish well, and I’ll take questions at the end. Let’s start with money.'],
  },
];
