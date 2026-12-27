// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Khmer, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["បើក", null, "Open"],
    ["ថ្ងៃនេះ​បិទ", null, "Closed today"],
    ["ច្រក​ចេញ", null, "Exit"],
    ["បន្ទប់ទឹក", null, "Toilet"],
    ["ឱសថស្ថាន", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Sokha introduces herself", kind: "An introduction", lines: [
    ["សួស្តី! ខ្ញុំ​ឈ្មោះ​សុខា។", null, "Hello! My name is Sokha."],
    ["ខ្ញុំ​រស់នៅ​ភ្នំពេញ។", null, "I live in Phnom Penh."],
    ["ខ្ញុំ​អាយុ​សាមសិប។ ខ្ញុំ​ជា​គ្រូ។", null, "I'm thirty, and I'm a teacher."],
    ["ខ្ញុំ​រៀបការ​ហើយ។ ខ្ញុំ​មាន​កូន​ពីរ​នាក់។", null, "I'm married and I have two children."],
    ["ខ្ញុំ​ចូលចិត្ត​ស្តាប់​ចម្រៀង។", null, "I like music."],
  ], questions: [
    ["How old is Sokha?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["សួស្តី! សុំទោស ខ្ញុំ​មក​យឺត។", null, "Hi! Sorry, I'm late."],
    ["ភ្លៀង​ខ្លាំង​ណាស់។", null, "It's raining a lot."],
    ["ខ្ញុំ​នៅ​លើ​ឡានក្រុង។", null, "I'm on the bus."],
    ["ដប់​នាទី​ទៀត ខ្ញុំ​ទៅ​ដល់​ហាង​កាហ្វេ។", null, "I'll be at the café in ten minutes."],
    ["ខ្ញុំ​ឃ្លាន​ណាស់! ជួប​គ្នា​ពេលក្រោយ!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["សូម​ទៅ​ផ្សារ។", null, "Please go to the market."],
    ["យើង​ត្រូវការ​នំប៉័ង ទឹកដោះគោ និង​ពងមាន់។", null, "We need bread, milk and eggs."],
    ["និង​ប៉េងប៉ោះ​មួយ​គីឡូ។", null, "And a kilo of tomatoes."],
    ["កុំ​ទិញ​ត្រី ថ្លៃ​ពេក។", null, "Don't buy fish: it's too expensive."],
    ["អរគុណ! ជួប​គ្នា​ពេលល្ងាច។", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Siem Reap", kind: "A message", lines: [
    ["សួស្តី! ឥឡូវនេះ​ខ្ញុំ​នៅ​សៀមរាប។", null, "Hi! I'm in Siem Reap now."],
    ["ខ្ញុំ​មក​ទីនេះ​ជា​លើកដំបូង ស្អាត​ណាស់។", null, "This is my first time here, and it's very beautiful."],
    ["ម្សិលមិញ​ខ្ញុំ​ទៅ​សារមន្ទីរ។", null, "Yesterday I went to the museum."],
    ["ម្ហូប​ឆ្ងាញ់​ណាស់ ហើយ​ថោក។", null, "The food is very good, and it's cheap."],
    ["ថ្ងៃស្អែក​ភ្លៀង ដូច្នេះ​ខ្ញុំ​នៅ​សណ្ឋាគារ។", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["ខ្ញុំ​នឹក​អ្នក!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["សួស្តី​កូន! ថ្ងៃនេះ​សុខសប្បាយ​ទេ?", null, "Hello, my dear! How are you today?"],
    ["ម្តាយ​និយាយ​ថា អ្នក​ក្តៅខ្លួន។", null, "Your mum says you have a fever."],
    ["ញ៉ាំ​តែ ហើយ​គេង​ឱ្យ​ច្រើន។", null, "Drink tea and sleep a lot."],
    ["ថ្ងៃស្អែក​កុំ​ទៅ​ធ្វើការ។", null, "Don't go to work tomorrow."],
    ["ខ្ញុំ​អធិស្ឋាន​សម្រាប់​អ្នក។", null, "I'm praying for you."],
    ["ឆាប់​ជា​ណា! សូម​ព្រះជាម្ចាស់​ប្រទានពរ​អ្នក!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["ថ្ងៃ​មួយ បុប្ផា​ទៅ​ផ្សារ។", null, "One day Bopha went to the market."],
    ["ស្រាប់តែ​គាត់​និយាយ​ថា៖ \"កាបូប​ខ្ញុំ​នៅ​ឯណា?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["គាត់​បារម្ភ​ណាស់។", null, "She was very worried."],
    ["បុរស​ម្នាក់​និយាយ​ថា៖ \"នេះ​ជា​កាបូប​របស់​អ្នក​មែន​ទេ?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ចាស! អរគុណ!\" បុប្ផា​និយាយ។", null, "“Yes! Thank you!” said Bopha."],
    ["ចុងក្រោយ គាត់​សប្បាយចិត្ត។ \"អរព្រះគុណ​ព្រះជាម្ចាស់!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Bopha go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
