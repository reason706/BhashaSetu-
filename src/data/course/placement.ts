import type { CEFRLevel } from '../../types/curriculum';

/** Three questions for each level. The right answer comes first; the quiz mixes them. */
export interface PlacementQuestion {
  q: string;
  say?: string;
  options: string[];
}

export const PLACEMENT: Record<CEFRLevel, PlacementQuestion[]> = {
  'Pre-A1': [
    { q: 'Which word did you hear?', say: 'ship', options: ['ship', 'sheep', 'shop'] },
    { q: 'Someone says “Hello, how are you?” What do you say?', options: ['I’m fine, thank you.', 'I’m Ramesh.', 'Goodbye.'] },
    { q: 'What number is this?', say: 'thirteen', options: ['13', '30', '3'] },
  ],
  A1: [
    { q: 'She ___ in Kathmandu.', options: ['lives', 'live', 'living'] },
    { q: 'What time did you hear?', say: 'It’s half past six.', options: ['6:30', '5:30', '6:15'] },
    { q: '___ you like tea?', options: ['Do', 'Are', 'Is'] },
  ],
  A2: [
    { q: 'I ___ my grandmother yesterday.', options: ['visited', 'visit', 'have visit'] },
    { q: 'This bus is ___ than the taxi.', options: ['cheaper', 'more cheap', 'cheapest'] },
    { q: 'How many beats does “wanted” have?', say: 'wanted', options: ['2', '1', '3'] },
  ],
  B1: [
    { q: 'I ___ here since 2020.', options: ['have worked', 'am working', 'work'] },
    { q: 'If it rains tomorrow, we ___ at home.', options: ['will stay', 'would stay', 'stayed'] },
    { q: 'Which letter is silent in “doubt”?', say: 'doubt', options: ['b', 'd', 'u'] },
  ],
  B2: [
    { q: 'The report ___ by Friday, so please check it now.', options: ['must be finished', 'must finish', 'must be finish'] },
    { q: 'He told me that he ___ late.', options: ['would be', 'will being', 'is be'] },
    { q: 'Which is the most polite?', options: ['Would you mind sending it again?', 'Send it again.', 'You have to send it again.'] },
  ],
  C1: [
    { q: 'Hardly ___ the office when the phone rang.', options: ['had I left', 'I had left', 'I left'] },
    { q: 'Choose the most formal sentence.', options: ['The results indicate a decline.', 'The results show it got worse.', 'Looks like it went down.'] },
    { q: 'Had we known, we ___ earlier.', options: ['would have come', 'would come', 'will have come'] },
  ],
};
