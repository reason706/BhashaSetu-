// How to make each of the 44 sounds, step by step, for the mouth and tongue guide.
export interface MouthGuide {
  /** What to do, in order */
  steps: [string, string, string];
  /** The same advice in Nepali */
  np: string;
  /** Harder practice words, on top of the ones in sounds.ts */
  extra?: { word: string; ipa: string; np: string; note?: string }[];
}

export const MOUTH_GUIDES: Record<string, MouthGuide> = {
  // Short vowels
  ɪ: {
    steps: ['Relax your lips. Do not smile.', 'Lift the front of your tongue high, but keep it loose.', 'Say it very quickly and stop.'],
    np: 'ओठ खुकुलो राख्नुहोस्। जिब्रोको अगाडिको भाग माथि उठाएर छोटो "इ" भन्नुहोस्। "ई" जस्तो नतान्नुहोस्।',
  },
  e: {
    steps: ['Open your mouth halfway.', 'Keep the front of your tongue in the middle, not high.', 'Say it short. Do not slide to another sound.'],
    np: 'मुख आधा खोल्नुहोस्। "ए" भन्दा अलि बढी मुख खोलेर छोटो भन्नुहोस्।',
  },
  æ: {
    steps: ['Drop your jaw and open your mouth wide.', 'Pull your lips a little to the sides.', 'Keep your tongue low and at the front.'],
    np: 'यो आवाज नेपालीमा छैन। "ए" भन्न सुरु गर्नुहोस्, अनि बङ्गारा तल झारेर मुख धेरै खोल्नुहोस्।',
  },
  ʌ: {
    steps: ['Open your mouth a little.', 'Let your tongue rest in the middle.', 'Say it short, like a small push of air.'],
    np: 'मुख अलिकति खोल्नुहोस्। "अ" जस्तै छोटो भन्नुहोस्। "आ" नभन्नुहोस्।',
  },
  ɒ: {
    steps: ['Open your mouth well.', 'Make your lips a little round.', 'Pull your tongue low and back. Keep it short.'],
    np: 'मुख खोलेर ओठ अलि गोलो पार्नुहोस्। जिब्रो तल र पछाडि राखेर छोटो भन्नुहोस्।',
  },
  ʊ: {
    steps: ['Make your lips round, but keep them loose.', 'Lift the back of your tongue.', 'Say it very quickly and stop.'],
    np: 'ओठ हल्का गोलो पारेर छोटो "उ" भन्नुहोस्। "ऊ" जस्तो नतान्नुहोस्।',
  },
  ə: {
    steps: ['Relax your lips, jaw and tongue.', 'Open your mouth only a little.', 'Say it weak and fast. It is never the strong part of a word.'],
    np: 'मुख पूरै आराममा राख्नुहोस्। धेरै कमजोर र छोटो "अ" भन्नुहोस्। यसमा कहिल्यै जोड दिनुहुँदैन।',
  },
  // Long vowels
  iː: {
    steps: ['Pull your lips wide, like a smile.', 'Lift the front of your tongue very high.', 'Hold the sound: “eeee”.'],
    np: 'मुस्कुराएजस्तै ओठ फैलाउनुहोस्। जिब्रो माथि उठाएर लामो "ई" भन्नुहोस्।',
  },
  ɑː: {
    steps: ['Open your mouth wide, as for a doctor.', 'Keep your tongue low and back.', 'Hold the sound: “aaah”. Do not add r at the end.'],
    np: 'मुख ठूलो खोलेर लामो "आ" भन्नुहोस्। अन्त्यमा "र" नथप्नुहोस्।',
  },
  ɔː: {
    steps: ['Make your lips round.', 'Open your mouth halfway and pull your tongue back.', 'Hold the sound. Keep your lips still.'],
    np: 'ओठ गोलो पार्नुहोस् र मुख आधा खोल्नुहोस्। "ओ" भन्दा अलि खुला र लामो भन्नुहोस्।',
  },
  uː: {
    steps: ['Push your lips forward into a small, tight circle.', 'Lift the back of your tongue high.', 'Hold the sound: “oooo”.'],
    np: 'ओठ सानो र गोलो पारेर अगाडि ल्याउनुहोस्। लामो "ऊ" भन्नुहोस्।',
  },
  ɜː: {
    steps: ['Keep your lips flat and relaxed.', 'Put your tongue in the middle. It touches nothing.', 'Hold the sound. Do not roll or tap an r.'],
    np: 'ओठ गोलो नपार्नुहोस्। जिब्रो मुखको बीचमा राखेर लामो "अ" भन्नुहोस्। "र" नभन्नुहोस्।',
  },
  // Gliding vowels
  eɪ: {
    steps: ['Start with your mouth half open, as in “bed”.', 'Close your mouth a little and lift your tongue.', 'End near “ship”. Make it one smooth sound.'],
    np: '"ए" बाट सुरु गरेर "इ" तिर सर्नुहोस्। दुई आवाज एकै सासमा जोड्नुहोस्।',
  },
  aɪ: {
    steps: ['Start with your mouth wide open.', 'Close your jaw and lift your tongue to the front.', 'End near “ship”. The first part is stronger.'],
    np: '"आ" बाट सुरु गरेर "इ" तिर सर्नुहोस्। पहिलो भाग बलियो हुन्छ।',
  },
  ɔɪ: {
    steps: ['Start with round lips, as in “door”.', 'Pull your lips back and lift your tongue.', 'End near “ship”. Make it one smooth sound.'],
    np: 'ओठ गोलो पारेर "ओ" बाट सुरु गर्नुहोस्। अनि ओठ फैलाएर "इ" तिर सर्नुहोस्।',
  },
  aʊ: {
    steps: ['Start with your mouth wide open.', 'Close your mouth and make your lips round.', 'End near “book”. The first part is stronger.'],
    np: '"आ" बाट सुरु गरेर ओठ गोलो पार्दै "उ" तिर सर्नुहोस्।',
  },
  əʊ: {
    steps: ['Start relaxed, with the weak sound in “about”.', 'Make your lips slowly round.', 'End near “book”. Your lips must move.'],
    np: 'कमजोर "अ" बाट सुरु गरेर ओठ गोलो पार्दै "उ" तिर सर्नुहोस्। सिधा "ओ" नभन्नुहोस्।',
  },
  ɪə: {
    steps: ['Start with a short “ship” sound.', 'Let your tongue drop to the middle.', 'End weak and relaxed. Do not say a strong r.'],
    np: '"इ" बाट सुरु गरेर कमजोर "अ" मा टुङ्ग्याउनुहोस्। अन्त्यमा "र" नभन्नुहोस्।',
  },
  eə: {
    steps: ['Start with your mouth half open, as in “bed”.', 'Let your tongue relax to the middle.', 'End weak. Do not say a strong r.'],
    np: '"ए" बाट सुरु गरेर कमजोर "अ" मा टुङ्ग्याउनुहोस्। अन्त्यमा "र" नभन्नुहोस्।',
  },
  ʊə: {
    steps: ['Start with loose, round lips, as in “book”.', 'Relax your lips and tongue.', 'End weak. Many people now say the “door” sound instead.'],
    np: '"उ" बाट सुरु गरेर कमजोर "अ" मा टुङ्ग्याउनुहोस्।',
  },
  // Stop sounds
  p: {
    steps: ['Close both lips tightly.', 'Hold the air behind them for a moment.', 'Open your lips fast. At the start of a word, a puff of air comes out.'],
    np: 'दुवै ओठ बन्द गरेर हावा रोक्नुहोस्, अनि झट्ट खोल्नुहोस्। शब्दको सुरुमा हावाको झोक्का निस्कन्छ।',
  },
  b: {
    steps: ['Close both lips, the same as for /p/.', 'Turn on your voice.', 'Open your lips gently. There is no big puff of air.'],
    np: 'दुवै ओठ बन्द गरेर "ब" भन्नुहोस्। "भ" जस्तो हावा ननिकाल्नुहोस्।',
  },
  t: {
    steps: ['Touch the bump behind your top teeth with your tongue tip.', 'Hold the air for a moment.', 'Drop your tongue fast. At the start of a word, a puff of air comes out.'],
    np: 'जिब्रोको टुप्पो माथिल्लो दाँतको पछाडिको गिजामा राख्नुहोस्। "त" मा जस्तो दाँत नछुनुहोस्, "ट" मा जस्तो जिब्रो नमोड्नुहोस्।',
  },
  d: {
    steps: ['Put your tongue tip in the same place as for /t/.', 'Turn on your voice.', 'Drop your tongue gently. There is no big puff of air.'],
    np: 'जिब्रो /t/ कै ठाउँमा राखेर घाँटीबाट आवाज निकाल्नुहोस्। यो "द" र "ड" दुवैभन्दा फरक हो।',
  },
  k: {
    steps: ['Lift the back of your tongue to the soft part of the roof of your mouth.', 'Hold the air for a moment.', 'Let go fast. At the start of a word, a puff of air comes out.'],
    np: 'जिब्रोको पछाडिको भाग तालुमा टाँसेर हावा रोक्नुहोस्, अनि छोड्नुहोस्। शब्दको सुरुमा "ख" जस्तो हावा निस्कन्छ।',
  },
  ɡ: {
    steps: ['Put the back of your tongue in the same place as for /k/.', 'Turn on your voice.', 'Let go gently. There is no big puff of air.'],
    np: 'जिब्रो /k/ कै ठाउँमा राखेर "ग" भन्नुहोस्। "घ" जस्तो हावा ननिकाल्नुहोस्।',
  },
  tʃ: {
    steps: ['Push your lips forward a little.', 'Press your tongue just behind the bump of your gums and stop the air.', 'Let the air out with a “sh” sound: t + sh, together.'],
    np: 'ओठ अलि अगाडि ल्याउनुहोस्। जिब्रो "च" भन्दा अलि पछाडि राखेर "ट्श" जस्तो एकैचोटि भन्नुहोस्।',
  },
  dʒ: {
    steps: ['Use the same mouth as for /tʃ/, with your lips forward.', 'Turn on your voice.', 'Stop the air, then let it out with a buzz.'],
    np: 'मुख /tʃ/ जस्तै राखेर घाँटीबाट आवाज निकाल्नुहोस्। जिब्रो "ज" भन्दा अलि पछाडि हुन्छ।',
  },
  // Friction sounds
  f: {
    steps: ['Rest your top front teeth lightly on your bottom lip.', 'Do not close your lips, as you do for फ.', 'Blow quiet air through the small gap: “ffff”.'],
    np: 'नेपाली "फ" बोल्दा दुवै ओठ जोडेर खोलिन्छ। तर अङ्ग्रेजी /f/ (र "ph") बोल्दा माथिल्लो दाँत तल्लो ओठमा राखेर निरन्तर हावा फुकिन्छ।',
    extra: [
      { word: 'fasten', ipa: 'ˈfɑːsən', np: 'बाँध्नु / कस्नु', note: 'The t is silent' },
      { word: 'freight', ipa: 'freɪt', np: 'मालसामान ढुवानी', note: 'The gh is silent' },
      { word: 'soften', ipa: 'ˈsɒfən', np: 'नरम पार्नु', note: 'The t is silent' },
      { word: 'rough', ipa: 'rʌf', np: 'खस्रो', note: 'gh says /f/ here' },
    ],
  },
  v: {
    steps: ['Rest your top front teeth lightly on the inside of your bottom lip.', 'Do not press your lips together, as you do for भ.', 'Blow and use your voice: “vvvv”.'],
    np: 'नेपाली "भ" वा "व" जस्तो दुवै ओठ नजोड्नुहोस्। माथिल्लो दाँतले तल्लो ओठ हल्का थिचेर घाँटीमा कम्पन सहित हावा बाहिर निकाल्नुहोस्।',
    extra: [
      { word: 'vest', ipa: 'vest', np: 'इस्टकोट / भित्री गन्जी' },
      { word: 'receive', ipa: 'rɪˈsiːv', np: 'प्राप्त गर्नु', note: 'After c, write ei' },
      { word: 'perceive', ipa: 'pəˈsiːv', np: 'महसुस गर्नु', note: 'After c, write ei' },
      { word: 'vineyard', ipa: 'ˈvɪnjəd', np: 'अङ्गुरको बगैँचा' },
    ],
  },
  θ: {
    steps: ['Put your tongue tip lightly between your top and bottom teeth.', 'Do not bite. Leave a tiny gap for the air.', 'Blow quiet air over your tongue. Do not stop it.'],
    np: 'नेपाली "थ" बोल्दा जिब्रो दाँतको पछाडि ठोक्किन्छ र झट्का निस्कन्छ। अङ्ग्रेजी /θ/ मा जिब्रोको टुप्पो दाँतको बीचमा हल्का बाहिर निकालेर निरन्तर नरम हावा बगाउनुपर्छ।',
    extra: [
      { word: 'thumb', ipa: 'θʌm', np: 'बुढी औँला', note: 'The b is silent' },
      { word: 'thought', ipa: 'θɔːt', np: 'विचार / सोचाइ', note: 'The gh is silent' },
      { word: 'thigh', ipa: 'θaɪ', np: 'तिघ्रा', note: 'The gh is silent' },
      { word: 'thorough', ipa: 'ˈθʌrə', np: 'पूर्ण / विस्तृत', note: 'The gh is silent' },
    ],
  },
  ð: {
    steps: ['Put your tongue tip between your teeth, the same as for /θ/.', 'Turn on your voice.', 'Let the air keep moving. Your tongue tip should tickle.'],
    np: 'जिब्रोको टुप्पो दाँतको बीचमा राखेर घाँटीबाट आवाज निकाल्नुहोस्। "द" जस्तो हावा नरोक्नुहोस्।',
  },
  s: {
    steps: ['Bring your teeth close together.', 'Hold your tongue tip near the bump behind your top teeth, without touching.', 'Blow a thin line of air: “ssss”.'],
    np: 'दाँत नजिक ल्याएर पातलो "स" भन्नुहोस्। ओठ गोलो नपार्नुहोस्।',
  },
  z: {
    steps: ['Use the same mouth as for /s/.', 'Turn on your voice.', 'Keep it going like a bee: “zzzz”. Your tongue does not touch.'],
    np: '"स" भनिरहेकै बेला घाँटीबाट आवाज निकाल्नुहोस्, मौरी भुनभुनाएजस्तै। "ज" जस्तो जिब्रो नटाँस्नुहोस्।',
  },
  ʃ: {
    steps: ['Push your lips forward a little.', 'Lift your tongue behind the bump of your gums, further back than for /s/.', 'Blow wide, soft air: “shhhh”, as if you want quiet.'],
    np: 'पातलो "स" (/s/) भन्दा फरक पार्न जिब्रोलाई दाँतको गिजाभन्दा अलि पछाडि तालुतिर उचाल्नुहोस् र ओठ हल्का गोलो पारेर "श..." आवाज निकाल्नुहोस्।',
    extra: [
      { word: 'schedule', ipa: 'ˈʃedjuːl', np: 'समय तालिका', note: 'Americans start it with /sk/' },
      { word: 'champagne', ipa: 'ʃæmˈpeɪn', np: 'स्याम्पेन', note: 'ch says /ʃ/, and the g is silent' },
      { word: 'conscientious', ipa: 'ˌkɒnʃiˈenʃəs', np: 'कर्तव्यनिष्ठ' },
      { word: 'stationery', ipa: 'ˈsteɪʃənəri', np: 'कागज-कलम सामग्री' },
    ],
  },
  ʒ: {
    steps: ['Use the same mouth as for /ʃ/, with your lips forward.', 'Turn on your voice.', 'Keep the air moving. Do not stop it, as you do for ज.'],
    np: '"श" भनिरहेकै बेला घाँटीबाट आवाज निकाल्नुहोस्। "ज" जस्तो हावा नरोक्नुहोस्।',
  },
  h: {
    steps: ['Open your mouth, ready for the next vowel.', 'Keep your tongue relaxed.', 'Breathe out softly, as if you warm your hands.'],
    np: 'मुख खोलेर हात तताएजस्तै नरम हावा निकाल्नुहोस्। "ह" भन्दा हलुका हुन्छ।',
  },
  // Nose, side and gliding sounds
  m: {
    steps: ['Close both lips.', 'Turn on your voice.', 'Let the air out through your nose: “mmmm”.'],
    np: 'दुवै ओठ बन्द गरेर नाकबाट "म्" आवाज निकाल्नुहोस्।',
  },
  n: {
    steps: ['Touch the bump behind your top teeth with your tongue tip.', 'Turn on your voice.', 'Let the air out through your nose: “nnnn”.'],
    np: 'जिब्रोको टुप्पो माथिल्लो दाँतको पछाडिको गिजामा राखेर नाकबाट "न्" आवाज निकाल्नुहोस्।',
  },
  ŋ: {
    steps: ['Lift the back of your tongue to the soft part of the roof of your mouth.', 'Turn on your voice and let the air out through your nose.', 'Stop there. Do not add a hard g at the end.'],
    np: 'जिब्रोको पछाडिको भाग तालुमा टाँसेर नाकबाट "ङ" भन्नुहोस्। अन्त्यमा "ग" नथप्नुहोस्।',
  },
  l: {
    steps: ['Touch the bump behind your top teeth with your tongue tip.', 'Turn on your voice.', 'Let the air pass the sides of your tongue. At the end of a word, lift the back of your tongue too.'],
    np: 'जिब्रोको टुप्पो गिजामा राखेर "ल" भन्नुहोस्। शब्दको अन्त्यमा जिब्रोको पछाडिको भाग पनि उठाउनुहोस्।',
  },
  r: {
    steps: ['Push your lips forward a little.', 'Curl your tongue tip up and back. It must not touch anything.', 'Use your voice and move to the vowel. Do not tap or roll.'],
    np: 'जिब्रोको टुप्पो माथि र पछाडि लैजानुहोस्, तर कतै नछुनुहोस्। नेपाली "र" जस्तो नठोक्नुहोस्।',
  },
  w: {
    steps: ['Push both lips forward into a tight, small circle, as if you blow out a candle.', 'Keep your top teeth away from your bottom lip.', 'Open quickly into the next vowel: “oo-est”, west.'],
    np: 'मैनबत्ती निभाउँदा वा "ऊ" भन्दा जस्तै दुवै ओठ गोलो पारेर अगाडि ल्याउनुहोस्। दाँतले तल्लो ओठ कहिल्यै छुनु हुँदैन।',
    extra: [
      { word: 'Wednesday', ipa: 'ˈwenzdeɪ', np: 'बुधबार', note: 'The first d is silent' },
      { word: 'west', ipa: 'west', np: 'पश्चिम' },
      { word: 'warrant', ipa: 'ˈwɒrənt', np: 'आधिकारिक पुर्जी' },
      { word: 'wholesome', ipa: 'ˈhəʊlsəm', np: 'पौष्टिक', note: 'Be careful: this wh says /h/, not /w/' },
    ],
  },
  j: {
    steps: ['Pull your lips a little wide.', 'Lift the middle of your tongue high, near ई.', 'Move quickly to the next vowel.'],
    np: '"ई" बाट सुरु गरेर छिट्टै अर्को स्वरमा जानुहोस्, "य" जस्तै।',
  },
};

/** Sounds with the same mouth, where only the buzz in the throat is different */
export const SAME_MOUTH: Record<string, string> = Object.fromEntries(
  [['p', 'b'], ['t', 'd'], ['k', 'ɡ'], ['tʃ', 'dʒ'], ['f', 'v'], ['θ', 'ð'], ['s', 'z'], ['ʃ', 'ʒ']].flatMap(([a, b]) => [[a, b], [b, a]])
);

/** Sounds that Nepali does not have, or makes in a different way */
export const HARD_SOUNDS = ['v', 'w', 'θ', 'ʃ', 'f', 'ð', 'z', 'ʒ', 'r', 'æ', 'ɒ', 'ɜː'];
