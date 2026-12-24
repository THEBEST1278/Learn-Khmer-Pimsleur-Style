# Checking the Khmer: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would a Khmer speaker actually say it this way?** The course teaches everyday spoken Khmer, not
   textbook Khmer: *ot … tay* for not, *nyam* for eat, *ey* for what. If people would say it differently, change it.
2. **Gender forms.** Some phrases have a male and a female version, written like `{បាទ|ចាស}`
   (the speaker) or `{>លោក|អ្នកស្រី}` (the person spoken to). Please check both.
3. **The pronunciation guide.** It is written by hand, word by word, in [app/guide.js](../app/guide.js):
   *aw-kun*, *som-toh*. Does it give a fair idea of the sound?
4. **The English meaning** and the short notes the narrator reads.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `how-are-you`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The script** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*dop* / *dawp*).
- **Word families** in [app/etymology.js](../app/etymology.js): words that share a piece.
- **Songs** in [app/songs.js](../app/songs.js): traditional lyrics, and their translations.

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `whats-your-name` | *neak chhmuah ey?*: natural, or *neak chhmuah ahvey?* for a first meeting? |
| `thanks-sir` | *aw-kun lohk / aw-kun neak-srey*: natural, or *bawng* for most people? |
| `n7` | The course writes and says *pram-pee* and mentions *pram-pul*. Right choice? |
| `pay-card` | *bong taam kaat baan tay?*: what people say in shops? |
| `atm` | *maa-seen dawk luy*: or simply *ATM*? |
| `takeaway` | *kh'chop* on its own: enough when ordering? |
| `ot … tay` | The course says *ot … tay* everywhere. Any phrase where *min … tay* is needed? |
| `when-came` | *neak mawk pee ong-kal?*: clear? |
| `hope` | *khnyom song-kheum anh-cheung*: natural? |
| `never-been` | *khnyom ot dael tov tay*: natural? |
| Song `leak-kanseng` | Are the words of the game song right, *oh lohng oh lohng* above all? What does *lohng* mean? |
| Song `psalm-23` | A plain translation made for the app. Does it sound respectful? |
| Guide | *eu* for ឹ and ឺ, *ey* for ី after the first family, *or* for the second family's own vowel. Good defaults? |
