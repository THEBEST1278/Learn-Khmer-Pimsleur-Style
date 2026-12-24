// Songs for the Song tab. Only words that are free to use: a counting chant and a greeting song written
// for this app, two old Khmer proverbs, a children's game song, and a line of Psalm 23 in simple Khmer.
// (A modern song needs its writer's permission; one without it can still be "words only", with
// sections: [], teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Khmer, words separated by a zero-width space), en (meaning),
//             gloss: [English, Khmer] pairs in English order, so the meaning lights up word by word
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const Z = s => s.replace(/ /g, '\u200B').replace(/_/g, ' '); // here a space is a word break and _ a pause
const Ln = (th, en, gloss) => ({ th: Z(th), en, gloss });
const Wd = (id, en, th) => ({ id, en, th: Z(th) });
window.SONGS = [
  {
    id: 'counting',
    title: 'មួយ ពីរ បី',
    titleEn: 'One, Two, Three',
    artist: 'A counting chant · written for this app',
    source: '', video: '',
    about: 'Count on one hand, then start again on the other: six is five-one, seven is five-two. Clap on every number, and go faster each time.',
    sections: [
      { name: 'Chant', lines: [
        Ln('មួយ ពីរ បី', 'one, two, three', [['one', 'មួយ'], ['two', 'ពីរ'], ['three', 'បី']]),
        Ln('បួន ហើយ ប្រាំ', 'four and five', [['four', 'បួន'], ['and', 'ហើយ'], ['five', 'ប្រាំ']]),
        Ln('ប្រាំមួយ ប្រាំពីរ', 'six, seven', [['six', 'ប្រាំមួយ'], ['seven', 'ប្រាំពីរ']]),
        Ln('ប្រាំបី ប្រាំបួន ដប់', 'eight, nine, ten', [['eight', 'ប្រាំបី'], ['nine', 'ប្រាំបួន'], ['ten', 'ដប់']]),
      ] },
    ],
    words: [
      Wd('song-count-five-ten', 'five and ten', 'ប្រាំ ហើយ ដប់'),
      Wd('song-one-more', 'one more', 'មួយ ទៀត'),
    ],
  },
  {
    id: 'suasdey-song',
    title: 'សួស្តី សួស្តី',
    titleEn: 'Hello, Hello',
    artist: 'Words written for this app · to the tune of Frère Jacques',
    source: '', video: '',
    about: 'The first conversation you learned, to a tune you already know: Frère Jacques. Sing every line twice.',
    sections: [
      { name: 'Song', lines: [
        Ln('សួស្តី អ្នក_សួស្តី អ្នក', 'hello to you, hello to you', [['hello', 'សួស្តី'], ['you', 'អ្នក']]),
        Ln('សុខសប្បាយ ទេ?_សុខសប្បាយ ទេ?', 'how are you? how are you?', [['how are you?', 'សុខសប្បាយ']]),
        Ln('ខ្ញុំ សុខសប្បាយ_ខ្ញុំ សុខសប្បាយ', "I'm fine, I'm fine", [["I'm", 'ខ្ញុំ'], ['fine', 'សុខសប្បាយ']]),
        Ln('អរគុណ អ្នក_អរគុណ អ្នក', 'thank you, thank you', [['thank', 'អរគុណ'], ['you', 'អ្នក']]),
      ] },
    ],
    words: [
      Wd('song-hello-everyone', 'hello, everyone', 'សួស្តី គ្រប់គ្នា'),
      Wd('song-everyone-fine', 'is everyone well?', 'គ្រប់គ្នា សុខសប្បាយ ទេ?'),
    ],
  },
  {
    id: 'proverbs',
    title: 'ចេះ មក ពី រៀន',
    titleEn: 'Knowing Comes from Learning',
    artist: 'Two old Khmer proverbs',
    source: '', video: '',
    about: 'Two proverbs every Cambodian child learns, and good advice for a language learner. Say them like a poem: they rhyme and swing.',
    sections: [
      { name: 'Proverbs', lines: [
        Ln('ចេះ មក ពី រៀន', 'knowing comes from learning', [['knowing', 'ចេះ'], ['comes', 'មក'], ['from', 'ពី'], ['learning', 'រៀន']]),
        Ln('មាន មក ពី រក', 'having comes from seeking', [['having', 'មាន'], ['comes', 'មក'], ['from', 'ពី'], ['seeking', 'រក']]),
        Ln('តក់ៗ ពេញ បំពង់', 'drop by drop fills the tube', [['drop by drop', 'តក់ៗ'], ['fills', 'ពេញ'], ['the tube', 'បំពង់']]),
      ] },
    ],
    words: [
      Wd('song-seek', 'to look for, to seek', 'រក'),
      Wd('song-looking-for', 'what are you looking for?', 'អ្នក រក អី?'),
      Wd('song-full', 'full', 'ពេញ'),
      Wd('song-drop', 'drop by drop, little by little', 'តក់ៗ'),
    ],
  },
  {
    id: 'leak-kanseng',
    title: 'លាក់ កន្សែង',
    titleEn: 'Hide the Scarf',
    artist: "Traditional · children's game",
    source: yt('លាក់កន្សែង ល្បែងប្រជាប្រិយខ្មែរ'),
    sourceLabel: 'See the game on YouTube',
    video: '',
    about: 'Children sit in a circle at Khmer New Year. One walks around behind them with a twisted scarf, singing this, and drops it behind someone. Notice too late, and you are chased around the circle!',
    sections: [
      { name: 'Song', lines: [
        Ln('លាក់ កន្សែង', 'hide the scarf', [['hide', 'លាក់'], ['the scarf', 'កន្សែង']]),
        Ln('ឆ្មា ខាំ កែង', 'the cat bites your heel', [['the cat', 'ឆ្មា'], ['bites', 'ខាំ'], ['your heel', 'កែង']]),
        Ln('អូស លោង អូស លោង', 'drag along, drag along', [['drag', 'អូស'], ['along', 'លោង']]),
      ] },
    ],
    words: [
      Wd('song-hide', 'to hide', 'លាក់'),
      Wd('song-scarf', 'a towel, a scarf', 'កន្សែង'),
      Wd('song-cat', 'a cat', 'ឆ្មា'),
      Wd('song-cat-bites', 'the cat bites', 'ឆ្មា ខាំ'),
    ],
  },
  {
    id: 'psalm-23',
    title: 'ព្រះជាម្ចាស់ ជា អ្នកគង្វាល',
    titleEn: 'The Lord Is My Shepherd',
    artist: 'Psalm 23:1 · in simple Khmer',
    source: '', video: '',
    about: 'The Lord is my shepherd; I lack nothing. This is a plain translation made for this app from words you know, not the wording of a printed Khmer Bible.',
    sections: [
      { name: 'Song', lines: [
        Ln('ព្រះជាម្ចាស់ ជា អ្នកគង្វាល របស់ ខ្ញុំ', 'God is my shepherd', [['God', 'ព្រះជាម្ចាស់'], ['is', 'ជា'], ['my', 'ខ្ញុំ'], ['shepherd', 'អ្នកគង្វាល']]),
        Ln('ខ្ញុំ មិន ខ្វះ អី ទេ', 'I lack nothing', [['I', 'ខ្ញុំ'], ['lack', 'ខ្វះ'], ['nothing', 'អី']]),
      ] },
    ],
    words: [
      Wd('song-shepherd', 'a shepherd', 'អ្នកគង្វាល'),
      Wd('song-lack', 'to lack, to be missing', 'ខ្វះ'),
    ],
  },
];
for (const s of window.SONGS) s.title = Z(s.title);

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections) for (const l of sec.lines) if (!l.rom) l.rom = window.LANG.romanize(l.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
