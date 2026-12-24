// The Khmer script for the Letters tab, in the order it is learned.
//
// Khmer has 33 consonants in two families, called series. Each consonant carries a vowel of its own:
// first series aw (ក kaw), second series or (គ kor). Many sounds have a letter in each family: ក and គ
// are both k. The family matters because it changes how the vowel after it is said: ◌ា is aa after ក
// (kaa) and ia after គ (kia). Learn each letter with its own vowel and you learn its family by ear.
//
// Each item is one letter or sign.
//   th      – the letter, shown big on screen (signs sit on a dotted circle)
//   name    – what the voice says: the letter with its own vowel; a vowel sign on ក, then on គ
//   rom     – the name's guide (made from app/guide.js)
//   kind    – 'first' or 'second' (series), 'vowel' or 'sign'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about it
//   example – a word with it {th, en}
// Every item should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom: null, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });
  const V = (sign, name, sound, say, example) => S('vowel', '\u25CC' + sign, name.replace(' ', '\u200B'), sound, say, example);

  window.LETTERS = {
    groups: [
      {
        key: 'first1', title: 'Letters 1 · First family: aw',
        items: [
          S('first', 'ក', 'ក', 'k', 'this is k without a puff of air, as in sky. First family, so on its own it is kaw', ex('កូន', 'child')),
          S('first', 'ច', 'ច', 'ch', 'this is ch without a puff of air, almost a j. Chaw', ex('ចាន', 'plate, bowl')),
          S('first', 'ដ', 'ដ', 'd', 'this is d. Daw. At the end of a word it is said t', ex('ដី', 'earth, ground')),
          S('first', 'ត', 'ត', 't', 'this is t without a puff of air, as in stop. Taw', ex('តុ', 'table')),
          S('first', 'ប', 'ប', 'b', 'this is b. Baw. At the end of a word it is said p', ex('បាយ', 'rice, a meal')),
          S('first', 'ស', 'ស', 's', 'this is s. Saw. At the end of a word it is only a short breath, h', ex('សាប៊ូ', 'soap')),
          S('first', 'ហ', 'ហ', 'h', 'this is h. Haw', ex('ហាង', 'shop')),
          S('first', 'អ', 'អ', '–', 'this letter has no sound of its own: it carries the vowel. Aw', ex('អាវ', 'shirt')),
        ],
      },
      {
        key: 'first2', title: 'Letters 2 · First family, the rest',
        items: [
          S('first', 'ខ', 'ខ', 'kh', 'this is k with a puff of air, as in king. Khaw', ex('ខែ', 'month, moon')),
          S('first', 'ឆ', 'ឆ', 'chh', 'this is ch with a puff of air, as in church. Chhaw', ex('ឆ្មា', 'cat')),
          S('first', 'ថ', 'ថ', 'th', 'this is t with a puff of air, as in top. Never the th of think. Thaw', ex('ថ្ងៃ', 'day, sun')),
          S('first', 'ផ', 'ផ', 'ph', 'this is p with a puff of air, as in pin. Never f. Phaw', ex('ផ្កា', 'flower')),
          S('first', 'ឡ', 'ឡ', 'l', 'this is l in the first family. Law', ex('ឡាន', 'car')),
          S('first', 'ណ', 'ណ', 'n', 'this is n in the first family. Naw', ex('ណាស់', 'very')),
          S('first', 'ឋ', 'ឋ', 'th', 'this is another t with a puff of air. It is rare, found in words from Pali and Sanskrit', ex('ឋានសួគ៌', 'heaven')),
        ],
      },
      {
        key: 'second1', title: 'Letters 3 · Second family: or',
        items: [
          S('second', 'គ', 'គ', 'k', 'this is k again, but second family, so on its own it is kor, with rounder lips', ex('គោ', 'cow')),
          S('second', 'ជ', 'ជ', 'ch', 'this is ch without a puff of air, second family. Chor', ex('ជើង', 'foot, leg')),
          S('second', 'ទ', 'ទ', 't', 'this is t without a puff of air, second family. Tor', ex('ទា', 'duck')),
          S('second', 'ព', 'ព', 'p', 'this is p without a puff of air, as in spin. Por', ex('ពីរ', 'two')),
          S('second', 'ឃ', 'ឃ', 'kh', 'this is k with a puff of air, second family. Khor', ex('ឃ្មុំ', 'bee')),
          S('second', 'ឈ', 'ឈ', 'chh', 'this is ch with a puff of air, second family. Chhor', ex('ឈើ', 'wood')),
          S('second', 'ធ', 'ធ', 'th', 'this is t with a puff of air, second family. Thor', ex('ធុង', 'bucket')),
          S('second', 'ភ', 'ភ', 'ph', 'this is p with a puff of air, second family. Phor', ex('ភូមិ', 'village')),
        ],
      },
      {
        key: 'second2', title: 'Letters 4 · Second family, the rest',
        items: [
          S('second', 'ង', 'ង', 'ng', 'this is n g, as in singing, and in Khmer it can start a word. Ngor', ex('ងូតទឹក', 'to take a bath')),
          S('second', 'ញ', 'ញ', 'ny', 'this is n y, as in canyon. Nyor', ex('ញញឹម', 'to smile')),
          S('second', 'ន', 'ន', 'n', 'this is n. Nor', ex('នំ', 'cake')),
          S('second', 'ម', 'ម', 'm', 'this is m. Mor', ex('មេឃ', 'sky')),
          S('second', 'យ', 'យ', 'y', 'this is y. Yor', ex('យាយ', 'grandmother')),
          S('second', 'រ', 'រ', 'r', 'this is r, a quick roll of the tongue. At the end of a word it is silent. Ror', ex('រូប', 'picture')),
          S('second', 'ល', 'ល', 'l', 'this is l. Lor', ex('លុយ', 'money')),
          S('second', 'វ', 'វ', 'v', 'this is between v and w. Vor', ex('វែង', 'long')),
          S('second', 'ឌ', 'ឌ', 'd', 'this is d in the second family. It is rare. Dor', ex('ឌុប', 'a ride on the back of a motorbike')),
        ],
      },
      {
        key: 'vowels1', title: 'Letters 5 · Vowel signs 1',
        items: [
          V('ា', 'កា គា', 'aa · ia', 'after a first family letter it is aa; after a second family letter, ia. Listen: kaa, kia', ex('តា', 'grandfather')),
          V('ិ', 'កិ គិ', 'e · i', 'a short vowel, written on top: first family e, second family i', ex('ជិត', 'near')),
          V('ី', 'កី គី', 'ey · ee', 'first family ey, second family ee', ex('បី', 'three')),
          V('ឹ', 'កឹ គឹ', 'euh · eu', 'say oo with a smile, short. Nearly the same in both families', ex('ទឹក', 'water')),
          V('ុ', 'កុ គុ', 'o · u', 'a small hook underneath: first family a short o, second family a short u', ex('កុន', 'film')),
          V('ូ', 'កូ គូ', 'oh · oo', 'a longer hook underneath: first family oh, second family oo', ex('តូច', 'small')),
          V('ួ', 'កួ គួ', 'ua', 'ua, the same in both families', ex('បួន', 'four')),
        ],
      },
      {
        key: 'vowels2', title: 'Letters 6 · Vowel signs 2',
        items: [
          V('ើ', 'កើ គើ', 'aeu · eu', 'it goes around the letter: first family a eu, second family eu', ex('មើល', 'to look')),
          V('ឿ', 'កឿ គឿ', 'eua', 'eu gliding to uh, the same in both families', ex('ជឿ', 'to believe')),
          V('ៀ', 'កៀ គៀ', 'ia', 'ia, the same in both families', ex('រៀន', 'to learn')),
          V('េ', 'កេ គេ', 'ay', 'written before the letter, said after it: ay', ex('ទេ', 'question word; not')),
          V('ែ', 'កែ គែ', 'ae', 'written before the letter, said after it: ae, a long version of the a of cat', ex('ខែ', 'month')),
          V('ៃ', 'កៃ គៃ', 'ai · ey', 'first family ai, as in Thai; second family ey', ex('ដៃ', 'hand, arm')),
          V('ោ', 'កោ គោ', 'ao · oh', 'one part before the letter and one after: first family ao, second family oh', ex('គោ', 'cow')),
          V('ៅ', 'កៅ គៅ', 'av · ov', 'first family av, second family ov', ex('ទៅ', 'to go')),
        ],
      },
      {
        key: 'signs', title: 'Letters 7 · Endings, feet and signs',
        items: [
          V('ុំ', 'កុំ គុំ', 'om · um', 'the little circle on top is an m: om and um', ex('កុំ', "don't")),
          V('ំ', 'កំ គំ', 'om · um', 'the circle alone: om after the first family, um after the second', ex('ធំ', 'big')),
          V('ាំ', 'កាំ គាំ', 'am · oam', 'am after the first family, oam after the second', ex('ប្រាំ', 'five')),
          V('ះ', 'កះ គះ', 'ah · eah', 'two small dots cut the vowel off with a breath', ex('ផ្ទះ', 'house')),
          S('sign', '\u25CC់', 'កត់', 'short', 'this small stroke over the last letter makes the vowel before it short', ex('ចាស់', 'old')),
          S('sign', '\u25CC៉', 'ប៉', '→ first', 'two small teeth move a second family letter to the first family. On ប it makes p', ex('ម៉ោង', 'hour')),
          S('sign', '\u25CC៊', 'ស៊', '→ second', 'a wavy line moves a first family letter to the second family', ex('ស៊ុប', 'soup')),
          S('sign', '\u25CC្រ', 'ក្រ', 'kr', 'when two consonants come together, the second goes underneath as a foot. The foot of r is different: it reaches up in front of the letter', ex('ត្រី', 'fish')),
          S('sign', 'ៗ', 'តិចៗ', '×2', 'this sign means say the word again', ex('យឺតៗ', 'slowly')),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters (app/guide.js).
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
