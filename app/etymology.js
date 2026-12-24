// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Khmer, guide (null: from app/guide.js), meaning of the piece]
//   note:  optional; the story behind it, or other words built the same way
// Khmer builds words by putting short ones side by side, so many entries are simply their pieces.
window.ETYMOLOGY = {
  'អរគុណ': { en: 'thank you', parts: [['អរ', null, 'glad'], ['គុណ', null, 'a kindness, a good deed']], note: 'Glad of your kindness.' },
  'សុខសប្បាយ': { en: 'well, fine', parts: [['សុខ', null, 'health, peace'], ['សប្បាយ', null, 'happy, fun']], note: 'How are you asks two things at once: are you healthy, and are you happy?' },
  'អ្នកណា': { en: 'who?', parts: [['អ្នក', null, 'person'], ['ណា', null, 'which?']], note: 'Which person? In the same way ពេលណា, which time, is when.' },
  'ពេលណា': { en: 'when?', parts: [['ពេល', null, 'time'], ['ណា', null, 'which?']] },
  'ប្រាំមួយ': { en: 'six', parts: [['ប្រាំ', null, 'five'], ['មួយ', null, 'one']], note: 'Khmer counts on one hand, then starts again: five-one, five-two, five-three, five-four.' },
  'ប្រាំពីរ': { en: 'seven', parts: [['ប្រាំ', null, 'five'], ['ពីរ', null, 'two']] },
  'ប្រាំបី': { en: 'eight', parts: [['ប្រាំ', null, 'five'], ['បី', null, 'three']] },
  'ប្រាំបួន': { en: 'nine', parts: [['ប្រាំ', null, 'five'], ['បួន', null, 'four']] },
  'ចូលចិត្ត': { en: 'to like', parts: [['ចូល', null, 'to enter'], ['ចិត្ត', null, 'heart, mind']], note: 'It enters your heart.' },
  'សប្បាយចិត្ត': { en: 'happy', parts: [['សប្បាយ', null, 'fun, happy'], ['ចិត្ត', null, 'heart, mind']], note: 'A happy heart. Its opposite is ពិបាកចិត្ត, a difficult heart: sad.' },
  'ពិបាកចិត្ត': { en: 'sad, troubled', parts: [['ពិបាក', null, 'difficult'], ['ចិត្ត', null, 'heart, mind']] },
  'ចិត្តល្អ': { en: 'kind', parts: [['ចិត្ត', null, 'heart, mind'], ['ល្អ', null, 'good']], note: 'A good heart.' },
  'បន្ទប់ទឹក': { en: 'bathroom, toilet', parts: [['បន្ទប់', null, 'room'], ['ទឹក', null, 'water']] },
  'ទឹកកក': { en: 'ice', parts: [['ទឹក', null, 'water'], ['កក', 'kawk', 'frozen']], note: 'Frozen water.' },
  'សាច់មាន់': { en: 'chicken (meat)', parts: [['សាច់', null, 'meat'], ['មាន់', null, 'chicken (the bird)']] },
  'សាច់គោ': { en: 'beef', parts: [['សាច់', null, 'meat'], ['គោ', null, 'cow']] },
  'ស្បែកជើង': { en: 'shoes', parts: [['ស្បែក', null, 'skin, leather'], ['ជើង', null, 'foot']], note: 'The skin of the feet.' },
  'ដើរលេង': { en: 'to go out for fun', parts: [['ដើរ', null, 'to walk'], ['លេង', null, 'to play']] },
  'មន្ទីរពេទ្យ': { en: 'hospital', parts: [['មន្ទីរ', null, 'office, hall'], ['ពេទ្យ', null, 'medicine, doctor']] },
  'គ្រូពេទ្យ': { en: 'doctor', parts: [['គ្រូ', null, 'teacher, master'], ['ពេទ្យ', null, 'medicine']], note: 'A master of medicine. គ្រូ comes from the same Sanskrit word as English guru.' },
  'កូនសោ': { en: 'key', parts: [['កូន', null, 'child, small one'], ['សោ', null, 'lock']], note: 'The little one of the lock.' },
  'មាត់ទន្លេ': { en: 'riverside', parts: [['មាត់', null, 'mouth'], ['ទន្លេ', null, 'river']] },
  'ក្តៅខ្លួន': { en: 'to have a fever', parts: [['ក្តៅ', null, 'hot'], ['ខ្លួន', null, 'body']] },
  'បុណ្យអុំទូក': { en: 'Water Festival', parts: [['បុណ្យ', null, 'festival, merit'], ['អុំ', null, 'to row'], ['ទូក', null, 'boat']], note: 'The boat-rowing festival.' },
  'ម៉ាស៊ីនត្រជាក់': { en: 'air conditioner', parts: [['ម៉ាស៊ីន', null, 'machine (from French)'], ['ត្រជាក់', null, 'cool']] },
  'ម៉ាស៊ីនដកលុយ': { en: 'ATM', parts: [['ម៉ាស៊ីន', null, 'machine'], ['ដក', null, 'to take out'], ['លុយ', null, 'money']] },
  'អង្គរវត្ត': { en: 'Angkor Wat', parts: [['អង្គរ', null, 'city'], ['វត្ត', null, 'temple']], note: 'The city that is a temple. Angkor comes from the Sanskrit word for city, nagara.' },
  'អ្នកគង្វាល': { en: 'shepherd', parts: [['អ្នក', null, 'person'], ['គង្វាល', 'kung-vial', 'to herd animals']] },
  'ភាសាខ្មែរ': { en: 'the Khmer language', parts: [['ភាសា', null, 'language'], ['ខ្មែរ', null, 'Khmer']] },
};

// Word families: one piece, many words. Learn the piece and you can guess the word.
window.ROOTS = [
  { root: 'ទឹក', en: 'water, liquid', note: 'Put it in front of anything that flows.', words: [['ទឹកកក', null, 'ice (frozen water)'], ['ទឹកដោះគោ', null, "milk (cow's milk)"], ['ទឹកអំពៅ', null, 'sugarcane juice'], ['ទឹកត្រី', null, 'fish sauce'], ['ទឹកភ្លៀង', null, 'rainwater'], ['ទឹកភ្នែក', null, 'tears (eye water)']] },
  { root: 'ចិត្ត', en: 'heart, mind', note: 'Where feelings live.', words: [['ចូលចិត្ត', null, 'to like'], ['សប្បាយចិត្ត', null, 'happy'], ['ពិបាកចិត្ត', null, 'sad'], ['ចិត្តល្អ', null, 'kind'], ['ទុកចិត្ត', null, 'to trust (leave your heart with)']] },
  { root: 'អ្នក', en: 'person, one who', note: 'In front of a verb: the person who does it.', words: [['អ្នកលក់', null, 'a seller'], ['អ្នកបើកឡាន', null, 'a driver'], ['អ្នកដំណើរ', null, 'a passenger, a traveller'], ['អ្នកជំងឺ', null, 'a patient'], ['អ្នកណា', null, 'who? (which person)']] },
  { root: 'ថ្ងៃ', en: 'day, sun', words: [['ថ្ងៃនេះ', null, 'today'], ['ថ្ងៃស្អែក', null, 'tomorrow'], ['ថ្ងៃចន្ទ', null, 'Monday'], ['ថ្ងៃកំណើត', null, 'birthday'], ['ថ្ងៃត្រង់', null, 'noon (straight sun)'], ['ថ្ងៃរះ', null, 'sunrise']] },
  { root: 'ពេល', en: 'time', words: [['ពេលណា', null, 'when?'], ['ពេលព្រឹក', null, 'morning'], ['ពេលល្ងាច', null, 'evening'], ['ពេលយប់', null, 'night'], ['ពេលក្រោយ', null, 'later']] },
  { root: 'កូន', en: 'child, little one', note: 'Before an animal it is the baby; before a thing, a small part of it.', words: [['កូនប្រុស', null, 'son'], ['កូនស្រី', null, 'daughter'], ['កូនឆ្មា', null, 'kitten'], ['កូនឆ្កែ', null, 'puppy'], ['កូនសោ', null, 'key']] },
  { root: 'សាច់', en: 'meat', words: [['សាច់មាន់', null, 'chicken'], ['សាច់គោ', null, 'beef'], ['សាច់ជ្រូក', null, 'pork'], ['សាច់ទា', null, 'duck']] },
  { root: 'ភាសា', en: 'language', note: 'Then the name of the people. From Sanskrit, like the Bahasa of Indonesia.', words: [['ភាសាខ្មែរ', null, 'Khmer'], ['ភាសាអង់គ្លេស', null, 'English'], ['ភាសាថៃ', null, 'Thai'], ['ភាសាចិន', null, 'Chinese']] },
  { root: 'ផ្ទះ', en: 'house', words: [['ផ្ទះបាយ', null, 'kitchen (rice house)'], ['ផ្ទះសំណាក់', null, 'guesthouse']] },
  { root: 'ហាង', en: 'shop', words: [['ហាងកាហ្វេ', null, 'coffee shop'], ['ហាងបាយ', null, 'simple restaurant (rice shop)']] },
  { root: 'ព្រះ', en: 'holy', note: 'In front of anything sacred or royal.', words: [['ព្រះជាម្ចាស់', null, 'God'], ['ព្រះយេស៊ូវ', null, 'Jesus'], ['ព្រះវិហារ', null, 'church; temple hall'], ['ព្រះគម្ពីរ', null, 'the Bible']] },
];

// The guide comes from app/guide.js.
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
