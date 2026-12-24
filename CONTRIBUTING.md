# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Khmer:** the polite spoken Khmer of Phnom Penh, as people say it today. *Neak* is the neutral
  you; *ot … tay* is not.
- **Word breaks:** put a zero-width space (U+200B) after every word and a real space only where there is a
  pause.
- **Pronunciation guide:** leave `rom` out: it is put together from `app/guide.js`. Add new words there,
  and their meaning in `app/lexicon.js`.
- **Gender:** write both forms inline, `{male|female}` for the speaker and `{>to a man|to a woman}` for
  the listener (see `app/course.js`): `{បាទ|ចាស}`, `អរគុណ {>លោក|អ្នកស្រី}`.
- **Check your work:** `node tools/check_course.js` catches mismatches and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
