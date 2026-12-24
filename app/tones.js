// Khmer has no tones, so the engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that
// differ in one sound an English speaker easily mixes up, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[Khmer, guide, meaning], ...] }  (the guide comes from app/guide.js)
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];
  const SOUNDS = [
    { key: 'breath-1', kind: 'breath', title: 'k or kh', words: [W('កាត់', 'to cut'), W('ខាត់', 'to polish')] },
    { key: 'breath-2', kind: 'breath', title: 't or th', words: [W('តោ', 'lion'), W('ថោ', 'vase')] },
    { key: 'length-1', kind: 'length', title: 'short a or long aa', words: [W('កាត់', 'to cut'), W('កាត', 'card')] },
    { key: 'length-2', kind: 'length', title: 'short a or long aa', words: [W('ចាស់', 'old'), W('ចាស', 'yes (a woman)')] },
    { key: 'length-3', kind: 'length', title: 'short o or long aw', words: [W('ដប់', 'ten'), W('ដប', 'bottle')] },
    { key: 'series-1', kind: 'series', title: 'aa or ia: the two families', words: [W('តា', 'grandfather'), W('ទា', 'duck')] },
    { key: 'series-2', kind: 'series', title: 'ao or oh: the two families', words: [W('កោរ', 'to shave'), W('គោ', 'cow')] },
    { key: 'voice-1', kind: 'voice', title: 'b or p', words: [W('បី', 'three'), W('ប៉ី', 'flute')] },
    { key: 'voice-2', kind: 'voice', title: 'd or t', words: [W('ដប', 'bottle'), W('តប', 'to reply')] },
    { key: 'voice-3', kind: 'voice', title: 'r or l', words: [W('រាង', 'shape'), W('លាង', 'to wash')] },
    { key: 'end-1', kind: 'end', title: 't or k at the end', words: [W('បាត់', 'to lose'), W('បាក់', 'broken, snapped')] },
    { key: 'end-2', kind: 'end', title: 't or n at the end', words: [W('មាត់', 'mouth'), W('មាន់', 'chicken')] },
    { key: 'end-3', kind: 'end', title: 'k or p at the end', words: [W('ចាក់', 'to pour'), W('ចាប់', 'to catch')] },
  ];
  const KINDS = { breath: 'A puff of air', length: 'Short or long', series: 'The two families', voice: 'b, d, r', end: 'Endings' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
