// The language this app teaches. Everything the engine (app.js) needs to know about Khmer is here.
//
// Khmer is written without spaces between words; a space is a pause. In the course every word is
// followed by a zero-width space (U+200B): it cannot be seen, and it tells the voice, the follow-along
// text and the pronunciation guide where one word ends and the next begins.
//
// The pronunciation guide is written by hand, word by word, in app/guide.js: Khmer spelling follows
// rules, but too many of them, with too many exceptions, for a beginner's guide to be made from it.
//   kh, ph, th, chh   with a puff of air; k, p, t, ch without one, as in sky, spin, stop
//   aa long, a short; aw as in saw; o as in hot; oh as in go; oo as in moon; u as in put
//   ey as in they, said with a little uh before it; ay as in day, without the glide; ae as in cat, long
//   eu is oo said with a smile: the tongue of oo, the lips of ee
//   ia as in Maria, ua as in tour, eua: eu gliding to uh
//   an h at the end is a short breath; an apostrophe is a quick, light uh between two consonants
(function () {
  const ZWSP = '\u200B';
  const GUIDE = () => (typeof window !== 'undefined' && window.GUIDE) || (typeof require !== 'undefined' ? require('./guide.js') : {});
  const WORD = /[\u1780-\u17D3\u17D7\u17DD]+/g;
  const SIGN = /[\u17B4-\u17D3\u17DD]/;           // vowel signs, feet and marks, written around a consonant
  const api = {
    code: 'km',
    bcp47: 'km-KH',           // browser speech and speech recognition
    name: 'Khmer',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's Khmer voices are Piseth and Sreymom; the app
    // calls them Dara and Bopha).
    speakers: { male: 'Dara', female: 'Bopha' },
    testPhrase: 'សួស្តី!',
    // Anything that is not part of a word: Khmer letters and signs are, and ៗ (say it twice).
    notLetters: /[^\u1780-\u17D3\u17D7\u17DD]/g,
    wordRe: /[\u1780-\u17D3\u17D7\u17DD]/,
    // Where a text may be cut between words (the engine and the tools use this).
    gap: /[ \u200B]+/,
    // One guide unit per word, its syllables joined by hyphens.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without spaces, punctuation or the polite word at the start or end.
    speechNorm: s => s.replace(/[\s\u200B.,!?…។៕'"“”-]/g, '').replace(/^(បាទ|ចាស|ចា៎)(?=.)/, '').replace(/ដ/g, 'ត'),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-khmer-sync.businessempire767.workers.dev',

    // The guide for a whole text: each word from app/guide.js (marks like {បាទ|ចាស} stay).
    romanize(text) {
      const g = GUIDE();
      return text
        .replace(WORD, w => {
          if (g[w] == null && typeof console !== 'undefined') console.warn('no guide for', w);
          return g[w] ?? '?';
        })
        .replace(/។/g, '.').replace(/៖/g, ':').replace(/([^.:!?,…]) +(?=\S)/g, '$1, ').replace(/\u200B+/g, ' ');
    },

    // Every "from the end" piece of a text, the whole text first: cut at the word breaks, never inside.
    tails(text) {
      const out = [text], re = /[ \u200B]+/g;
      for (let m; (m = re.exec(text));) if (m.index + m[0].length < text.length) out.push(text.slice(m.index + m[0].length));
      return out;
    },

    // Letters › Sounds: which characters of `text` are the letter of the card `it`.
    //   a consonant: itself, and its foot under another letter (្ក)
    //   a vowel or a sign: the sign itself (a sign of two characters, like ុំ, as a pair)
    part(it, text) {
      const t = [...text], on = t.map(() => false);
      const f = [...it.th.replace(/[\u25CC\s]/g, '')];
      if (!f.length) return on;
      const mark = SIGN.test(f[0]);
      for (let i = 0; i + f.length <= t.length; i++) {
        if (!f.every((c, k) => t[i + k] === c)) continue;
        // a one-character sign is not the first half of a longer one (ុ in ុំ, ា in ាំ, េ in េះ)
        if (mark && f.length === 1 && /[\u17B6-\u17C5]/.test(f[0]) && /[\u17C6\u17C7]/.test(t[i + 1] || '')) continue;
        for (let k = 0; k < f.length; k++) on[i + k] = true;
        if (!mark && t[i - 1] === '\u17D2') on[i - 1] = true;
      }
      return on;
    },

    // The Letters tab: the Khmer script.
    letters: {
      tab: 'Letters',
      kinds: { first: 'letter', second: 'letter', vowel: 'vowel sign', sign: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => (it.kind === 'vowel' ? 'How is this said after each kind of letter?' : 'How is this said?'),
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Khmer letters.',
    },

    // Words that change with who speaks and who listens, written inline in the course text:
    //   {បាទ|ចាស}            the speaker's form: a man says baat, a woman chaah
    //   {>លោក|អ្នកស្រី}       the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. The pronunciation guide uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
