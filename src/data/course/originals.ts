import type { LectureUnit } from '../../types/curriculum';

type Extras = Pick<LectureUnit, 'canDo' | 'phoneticsUnit' | 'grammarPoints' | 'readWrite'>;

/** What the course book adds to the 12 original lectures. Their own content is not changed. */
export const ORIGINAL_LECTURE_EXTRAS: Record<string, Extras> = {
  'lecture-1-silent-consonants': {
    canDo: 'say words with silent k, w, l and gh, and describe an injury at a clinic.',
    phoneticsUnit: 9,
    readWrite: {
      text: 'Accident report. Name: Ram Thapa. Ram slipped on a wet step and hurt his left knee and his wrist. The nurse cleaned his knee gently and wrapped his wrist. He can walk slowly, but he should not climb stairs for a week.',
      task: 'Write a short accident report about yourself or a friend. Say what happened, what hurts and what to do next.',
      model: 'My friend Sita fell off her bike yesterday. She hurt her thumb and her right knee. The doctor cleaned her knee carefully and wrapped her thumb. She should rest at home for three days. She must not write with that hand.',
    },
  },
  'lecture-2-deceptive-vowels': {
    canDo: 'book a ticket, ask for a receipt and say when things happen.',
    phoneticsUnit: 4,
    grammarPoints: [
      'Use “an” before a vowel sound, not a vowel letter: an hour, a university.',
      'on + day or date, in + month or year, at + clock time.',
      'Leave out “the” for people and things in general: People love tea.',
    ],
    readWrite: {
      text: 'Flight YA 603, Kathmandu to Pokhara. Wednesday 11 February, at 10:20. Please be at the airport an hour before. One bag of 20 kg is included. Keep your receipt.',
      task: 'Write a message to a friend with your travel plan. Use on, in and at.',
      model: 'Hi Maya! I’m flying to Pokhara on Wednesday. The plane leaves at 10:20, so I have to be at the airport at 9:20. I’ll stay for four days and come back on Sunday. The weather is usually clear in February. See you soon!',
    },
  },
  'lecture-8-culinary-loanwords-quantifiers': {
    canDo: 'plan a meal and talk about how much and how many.',
    phoneticsUnit: 9,
    grammarPoints: [
      'advice, furniture, equipment and information have no plural -s.',
      'a piece of advice, a bottle of water, two pieces of furniture.',
      'a few and a little mean “some”; few and little mean “not enough”.',
    ],
    readWrite: {
      text: 'Vegetable soup for four. Slice two carrots and a few potatoes. Fry an onion in a little oil. Add a litre of water and some salt, and boil for twenty minutes. There isn’t much work, and there’s very little washing up!',
      task: 'Write a recipe for something you can cook. Use a few, a little, some and much.',
      model: 'Lentil soup for two. Wash a cup of lentils. Boil them in three cups of water with a little salt and turmeric. Fry a few cumin seeds and some garlic in butter and add them to the pot. Don’t use too much oil. Eat it with rice and a little pickle.',
    },
  },
  'lecture-7-silent-mb-stl-causatives': {
    canDo: 'arrange repairs and say who did the work.',
    phoneticsUnit: 9,
    grammarPoints: [
      'I had my roof fixed = someone fixed it for me.',
      'I fixed it myself = I did it alone.',
      'have + person + verb: I had him fix it; get + person + to: I got him to fix it.',
    ],
    readWrite: {
      text: 'Dear tenant, a plumber will come on Tuesday to repair the leaking tap. We are also having the hall painted next week. Please move your shoes and bikes. If you have fixed anything yourself, tell us and we will pay you back.',
      task: 'Write an email to a landlord about two things that need repair. Use have something done.',
      model: 'Dear Mr Rana, I’m writing about two problems in my flat. The kitchen tap is leaking, and one window doesn’t close. Could we have the tap repaired this week? I’d also like to have the window checked before winter. I tried to fix it myself, but the lock is broken. Thank you, Leela',
    },
  },
  'lecture-3-consonant-doubling': {
    canDo: 'talk about your experience and when you did things.',
    phoneticsUnit: 10,
    grammarPoints: [
      'I’ve visited Lumbini = in my life, no time given.',
      'I visited Lumbini last year = a finished time.',
      'I’ve read it = finished; I’ve been reading it = still going on.',
    ],
    readWrite: {
      text: 'Anil Gurung. I have worked in tourism since 2018. I began as a trainee and preferred the front desk. In 2021, I was offered a job as a team leader. I have planned more than forty tours and have referred many guests to our partner hotels.',
      task: 'Write a short profile of your own work or study. Use I have… and I … in (year).',
      model: 'I have studied computer science for two years. I began in 2023 at a college in Butwal. Last summer I planned a small website for my uncle’s shop, and it has already had a thousand visitors. I have been learning English as well. I preferred maths at school, but now I enjoy both.',
    },
  },
  'lecture-4-loanwords-politeness': {
    canDo: 'ask for things politely at work and at a bank.',
    phoneticsUnit: 12,
    grammarPoints: [
      'Could you tell me where he lives? The verb goes back after the subject.',
      'Would you mind + -ing: Would you mind waiting?',
      'Could and would are softer than can and will.',
    ],
    readWrite: {
      text: 'Dear customer, thank you for your question about a loan. Could you tell us how much you would like to borrow? Would you mind sending a copy of your last three pay slips? The committee meets every Thursday.',
      task: 'Answer the bank. Ask two polite questions of your own.',
      model: 'Dear Sir or Madam, thank you for your message. I would like to borrow 200,000 rupees. I have attached my last three pay slips. Could you tell me when the committee will decide? I would also like to know whether I can pay the loan back early. Kind regards, Hari Lama',
    },
  },
  'lecture-9-business-silent-passive': {
    canDo: 'follow and give formal business information.',
    phoneticsUnit: 9,
    grammarPoints: [
      'Passive = be + third form: The debt was cleared.',
      'Use it when the action matters more than the person.',
      'Add by only when the person is important.',
    ],
    readWrite: {
      text: 'Invoice 114. The goods were delivered on 3 May. Payment is due by the deadline of 2 June. If the invoice has not been paid by then, five per cent will be added.',
      task: 'Write a polite reminder to a customer who has not paid. Use the passive twice.',
      model: 'Dear Mr Shah, this is a friendly reminder about invoice 114. The goods were delivered on 3 May, but according to our records the invoice has not been paid. The deadline was 2 June. If the payment has already been sent, please ignore this message. Kind regards, Priya',
    },
  },
  'lecture-10-prefixes-reported-speech': {
    canDo: 'report what people said and asked.',
    phoneticsUnit: 9,
    grammarPoints: [
      '“I am busy” → She said that she was busy.',
      '“Is it ready?” → He asked whether it was ready.',
      'suggest doing, promise to do, warn someone not to do.',
    ],
    readWrite: {
      text: 'Meeting notes. Leo: “I can’t finish by Friday.” Priya: “Why don’t we ask for help?” Omar: “I’ll call the agency today.”',
      task: 'Write a report of the meeting. Use said, suggested and promised.',
      model: 'Leo said that he couldn’t finish by Friday. Priya suggested asking for help. Omar promised to call the agency that day. We agreed that we would meet again on Wednesday, and Priya warned us not to change the plan before then.',
    },
  },
  'lecture-5-schwa-relative-clauses': {
    canDo: 'explain a policy and add extra information smoothly.',
    phoneticsUnit: 11,
    grammarPoints: [
      'The describing part comes after the noun: the policy that protects us.',
      'No commas when it tells us which one.',
      'Commas for extra information: Mr Rai, who lives here, agreed.',
    ],
    readWrite: {
      text: 'The town, which has 9,000 people, has a new plan for its rubbish. Families who sort their waste will pay less. The plan was written by Ms Tamang, whose team visited forty towns.',
      task: 'Write about a rule or plan in your town. Use who, which and whose.',
      model: 'My town has a new rule that stops lorries from driving through the centre in the morning. The mayor, who used to be a teacher, wanted a safer road for children. Drivers whose lorries are electric can still enter. The rule, which started in April, has already made the air cleaner.',
    },
  },
  'lecture-6-confusables-conditionals': {
    canDo: 'talk about unreal situations and regrets.',
    phoneticsUnit: 9,
    grammarPoints: [
      'If I were you, I would… = imagining now.',
      'If I had known, I would have… = imagining the past.',
      'I wish I had known = I didn’t know, and I’m sorry.',
    ],
    readWrite: {
      text: '“I shared my password with a friend, and it affected my whole team. If I had read the rules, I would never have done it. I wish I had asked my manager first.”',
      task: 'Write about a mistake and what you would have done differently.',
      model: 'Last year I left my job without telling my colleagues. If I had talked to them, they would have understood. I wish I had written a short message. If I were in the same situation now, I would tell people early and say thank you. The effect of a few kind words is bigger than we think.',
    },
  },
  'lecture-11-academic-ch-connectors': {
    canDo: 'contrast two ideas in one clear sentence.',
    phoneticsUnit: 9,
    grammarPoints: [
      'although and even though + a sentence.',
      'despite and in spite of + a noun or -ing.',
      'Never “despite of”, and never although … but.',
    ],
    readWrite: {
      text: 'Although the old school is spacious, the roof leaks. Despite the cost, the architect wants to keep it. In spite of several technical problems, the town has voted yes.',
      task: 'Should old buildings be kept or replaced? Write about 100 words. Use although and despite.',
      model: 'I believe that old buildings should be kept whenever it is safe. Although a new building is often cheaper to heat, it cannot replace the character of an old one. Despite the high cost of repairs, a restored school or temple brings visitors and pride. Of course, some buildings are dangerous, and people come first. In spite of that, I think architects should always look for a way to save at least the front.',
    },
  },
  'lecture-12-diplomatic-french-inversion': {
    canDo: 'speak formally and add strong emphasis.',
    phoneticsUnit: 9,
    grammarPoints: [
      'Never have I seen…: the helping verb comes before the subject.',
      'Not only did she call, but she also came.',
      'Hardly had we sat down when…; No sooner had we left than…; Only then did I…',
    ],
    readWrite: {
      text: 'Never before have so many countries agreed on one text. Not only did they set a date, but they also promised the money. Only then did the room begin to clap.',
      task: 'Write the opening of a formal speech. Use two of: Never have…, Not only did…, Only then did…',
      model: 'Ladies and gentlemen, never have I been so proud to stand in this hall. Ten years ago, this valley had no clinic. Not only did the people here build one, but they also trained their own nurses. Only when the first child was born there did we understand what we had achieved. Tonight I would like to thank them, one by one.',
    },
  },
};
