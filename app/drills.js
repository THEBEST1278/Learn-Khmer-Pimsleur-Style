// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Khmer, pronunciation (null: made from the spelling), meaning]   gender marks {m|f} and {>m|f} as in course.js
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['អ្នក​ឈ្មោះ​សុខា?', null, 'Is your name Sokha?'],
    ['សួស្តី ខ្ញុំ​ឈ្មោះ​សុខា', null, 'Hello, my name is Sokha.'],
    ['សុំទោស អ្នក​ឈ្មោះ​អី?', null, 'Excuse me, what\'s your name?'],
    ['អរគុណ ជួប​គ្នា​ពេលក្រោយ', null, 'Thank you, see you again.'],
  ] },
  { unit: 'getting-by', items: [
    ['អ្នក​យល់​ទេ?', null, 'Do you understand?'],
    ['ខ្ញុំ​អត់​ចេះ​ខ្មែរ​ទេ', null, 'I can\'t speak Khmer.'],
    ['គាត់​ចេះ​ភាសាអង់គ្លេស', null, 'He can speak English.'],
    ['គាត់​អត់​ដឹង​ទេ', null, 'He doesn\'t know.'],
  ] },
  { unit: 'numbers', items: [
    ['ម្ភៃ​ប្រាំ', null, 'Twenty-five.'],
    ['សាមសិប​បី', null, 'Thirty-three.'],
    ['ពីរ​រយ', null, 'Two hundred.'],
    ['ប្រាំ​ពាន់', null, 'Five thousand.'],
  ] },
  { unit: 'money', items: [
    ['ពីរ​ដុល្លារ', null, 'Two dollars.'],
    ['អត់​ថ្លៃ​ទេ', null, 'It\'s not expensive.'],
    ['ថ្លៃ​ណាស់', null, 'It\'s very expensive.'],
    ['ប្រាំ​ពាន់​រៀល', null, 'Five thousand riel.'],
  ] },
  { unit: 'want-have-can', items: [
    ['ខ្ញុំ​អត់​មាន​ទឹក​ទេ', null, 'I don\'t have water.'],
    ['អ្នក​ចង់​បាន​ទឹក​ទេ?', null, 'Do you want some water?'],
    ['អ្នក​ចង់​ទៅ​ទេ?', null, 'Do you want to go?'],
    ['គាត់​ត្រូវការ​ជំនួយ', null, 'He needs help.'],
  ] },
  { unit: 'question-words', items: [
    ['អ្នក​នៅ​ឯណា?', null, 'Where are you?'],
    ['អ្នក​ចង់​បាន​អី?', null, 'What do you want?'],
    ['អ្នក​ទៅ​ពេលណា?', null, 'When are you going?'],
    ['គាត់​ជា​អ្នកណា?', null, 'Who is he?'],
  ] },
  { unit: 'cafe', items: [
    ['សុំ​តែ​ក្តៅ​មួយ', null, 'One hot tea, please.'],
    ['កាហ្វេ​អត់​ស្ករ', null, 'Coffee with no sugar.'],
    ['សុំ​ទឹក​ពីរ​ដប', null, 'Two bottles of water, please.'],
    ['តែ​អត់​ទឹកកក', null, 'Tea with no ice.'],
  ] },
  { unit: 'food', items: [
    ['ត្រី​ឆ្ងាញ់​ណាស់', null, 'The fish is delicious.'],
    ['គាត់​ឃ្លាន​បាយ', null, 'He\'s hungry.'],
    ['ខ្ញុំ​អត់​ញ៉ាំ​សាច់ជ្រូក​ទេ', null, 'I don\'t eat pork.'],
    ['អ្នក​ញ៉ាំ​ត្រី​ទេ?', null, 'Do you eat fish?'],
  ] },
  { unit: 'shopping', items: [
    ['អាវ​នេះ​តូច​ពេក', null, 'This shirt is too small.'],
    ['ខ្ញុំ​ចង់​ទិញ​ក្រមា', null, 'I want to buy a krama.'],
    ['អាវ​នេះ​ថ្លៃ​ប៉ុន្មាន?', null, 'How much is this shirt?'],
    ['ខ្ញុំ​យក​ពីរ', null, 'I\'ll take two.'],
  ] },
  { unit: 'directions', items: [
    ['ផ្សារ​នៅ​ជិត', null, 'The market is near.'],
    ['បន្ទប់ទឹក​នៅ​ឆ្ងាយ', null, 'The toilet is far.'],
    ['ទៅ​ត្រង់ ហើយ​បត់​ស្តាំ', null, 'Go straight, then turn right.'],
    ['គាត់​វង្វេង​ផ្លូវ', null, 'He\'s lost.'],
  ] },
  { unit: 'transport', items: [
    ['ខ្ញុំ​ចង់​ទៅ​សៀមរាប', null, 'I want to go to Siem Reap.'],
    ['ឡាន​ចេញ​ម៉ោង​ប្រាំបី', null, 'The car leaves at eight.'],
    ['សំបុត្រ​មួយ​ថ្លៃ​ប៉ុន្មាន?', null, 'How much is one ticket?'],
    ['ខ្ញុំ​ទៅ​តាម​ម៉ូតូ', null, 'I\'m going by motorbike.'],
  ] },
  { unit: 'airport', items: [
    ['គាត់​មក​ធ្វើការ', null, 'He came to work.'],
    ['លិខិតឆ្លងដែន​របស់​ខ្ញុំ​នៅ​ឯណា?', null, 'Where is my passport?'],
    ['យន្តហោះ​ដល់​ហើយ', null, 'The plane has arrived.'],
    ['កាបូប​របស់​អ្នក​នៅ​ទីនេះ', null, 'Your bag is here.'],
  ] },
  { unit: 'hotel', items: [
    ['ខ្ញុំ​ស្នាក់នៅ​មួយ​យប់', null, 'I\'m staying one night.'],
    ['កូនសោ​នៅ​ឯណា?', null, 'Where is the key?'],
    ['បន្ទប់​អត់​មាន​វ៉ាយហ្វាយ​ទេ', null, 'The room doesn\'t have wifi.'],
    ['ម៉ាស៊ីនត្រជាក់​ខូច​ហើយ', null, 'The air conditioner is broken.'],
  ] },
  { unit: 'about-you', items: [
    ['គាត់​ជា​គ្រូ', null, 'He is a teacher.'],
    ['គាត់​មក​ពី​ភ្នំពេញ', null, 'He\'s from Phnom Penh.'],
    ['អ្នក​ជា​និស្សិត​ទេ?', null, 'Are you a student?'],
    ['គាត់​អាយុ​ម្ភៃ', null, 'He is twenty.'],
  ] },
  { unit: 'family', items: [
    ['គាត់​មាន​កូន​បី​នាក់', null, 'He has three children.'],
    ['ម្តាយ​របស់​ខ្ញុំ​ជា​គ្រូ', null, 'My mother is a teacher.'],
    ['យាយ​នៅ​ផ្ទះ', null, 'Grandmother is at home.'],
    ['ខ្ញុំ​អត់​មាន​កូន​ទេ', null, 'I don\'t have children.'],
  ] },
  { unit: 'free-time', items: [
    ['គាត់​ចូលចិត្ត​អាន​សៀវភៅ', null, 'He likes reading books.'],
    ['ខ្ញុំ​អត់​ចូលចិត្ត​បាល់ទាត់​ទេ', null, 'I don\'t like football.'],
    ['អ្នក​ចូលចិត្ត​ម្ហូប​ខ្មែរ​ទេ?', null, 'Do you like Khmer food?'],
    ['ថ្ងៃនេះ​ខ្ញុំ​រវល់', null, 'Today I\'m busy.'],
  ] },
  { unit: 'days', items: [
    ['ថ្ងៃស្អែក​ថ្ងៃសុក្រ', null, 'Tomorrow is Friday.'],
    ['ថ្ងៃអាទិត្យ​ខ្ញុំ​ទំនេរ', null, 'On Sunday I\'m free.'],
    ['ម្សិលមិញ​ថ្ងៃពុធ', null, 'Yesterday was Wednesday.'],
    ['ថ្ងៃសៅរ៍​ខ្ញុំ​ទៅ​ផ្សារ', null, 'On Saturday I go to the market.'],
  ] },
  { unit: 'telling-time', items: [
    ['ម៉ោង​ប្រាំបួន', null, 'Nine o\'clock.'],
    ['ម៉ោង​បួន​កន្លះ', null, 'Half past four.'],
    ['ជួប​គ្នា​ម៉ោង​ដប់', null, 'Let\'s meet at ten.'],
    ['ឡាន​ចេញ​ពេលព្រឹក', null, 'The car leaves in the morning.'],
  ] },
  { unit: 'weather', items: [
    ['ម្សិលមិញ​ភ្លៀង', null, 'It rained yesterday.'],
    ['ថ្ងៃនេះ​ត្រជាក់', null, 'It\'s cool today.'],
    ['អ្នក​មាន​ឆ័ត្រ​ទេ?', null, 'Do you have an umbrella?'],
    ['រដូវប្រាំង​អត់​ភ្លៀង​ទេ', null, 'In the dry season it doesn\'t rain.'],
  ] },
  { unit: 'feelings', items: [
    ['គាត់​ខឹង​ណាស់', null, 'He\'s very angry.'],
    ['ខ្ញុំ​អត់​ខ្លាច​ទេ', null, 'I\'m not scared.'],
    ['អ្នក​ហត់​ទេ?', null, 'Are you tired?'],
    ['ខ្ញុំ​នឹក​ម្តាយ', null, 'I miss my mother.'],
  ] },
  { unit: 'health', items: [
    ['គាត់​ឈឺ​ពោះ', null, 'He has a stomach ache.'],
    ['ឱសថស្ថាន​នៅ​ឯណា?', null, 'Where is the pharmacy?'],
    ['កូន​ក្តៅខ្លួន', null, 'The child has a fever.'],
    ['ខ្ញុំ​ត្រូវការ​ថ្នាំ', null, 'I need medicine.'],
  ] },
  { unit: 'phone', items: [
    ['ខ្ញុំ​នឹង​ផ្ញើ​សារ', null, 'I\'ll send a message.'],
    ['ទូរស័ព្ទ​របស់​ខ្ញុំ​នៅ​ឯណា?', null, 'Where is my phone?'],
    ['អ្នក​ឮ​ទេ?', null, 'Can you hear?'],
    ['គាត់​អត់​មាន​ទូរស័ព្ទ​ទេ', null, 'He doesn\'t have a phone.'],
  ] },
  { unit: 'holidays', items: [
    ['កាដូ​នេះ​សម្រាប់​ម្តាយ', null, 'This gift is for mother.'],
    ['ចូលឆ្នាំ​ខ្មែរ​សប្បាយ​ណាស់', null, 'Khmer New Year is a lot of fun.'],
    ['ថ្ងៃនេះ​ថ្ងៃកំណើត​របស់​ខ្ញុំ', null, 'Today is my birthday.'],
    ['គាត់​ចូលចិត្ត​បុណ្យអុំទូក', null, 'He likes the Water Festival.'],
  ] },
  { unit: 'faith', items: [
    ['ព្រះជាម្ចាស់​ល្អ​ណាស់', null, 'God is very good.'],
    ['ខ្ញុំ​អាន​ព្រះគម្ពីរ', null, 'I read the Bible.'],
    ['គាត់​ទៅ​វត្ត', null, 'He goes to the pagoda.'],
    ['ព្រះយេស៊ូវ​ស្រឡាញ់​អ្នក', null, 'Jesus loves you.'],
  ] },
  { unit: 'reactions', items: [
    ['អ្នក​ពូកែ​ណាស់!', null, 'You\'re very good at it!'],
    ['ប្រហែលជា​ថ្ងៃស្អែក', null, 'Maybe tomorrow.'],
    ['ស្រេចតែ​អ្នក​បង', null, 'It\'s up to you, brother or sister.'],
    ['ផ្ទះ​នេះ​ស្អាត​ណាស់', null, 'This house is beautiful.'],
  ] },
  { unit: 'places', items: [
    ['ធនាគារ​នៅ​ជិត​ផ្សារ', null, 'The bank is near the market.'],
    ['គាត់​ទៅ​សាលារៀន', null, 'He goes to school.'],
    ['ផ្ទះ​របស់​ខ្ញុំ​នៅ​ខេត្ត', null, 'My house is in the countryside.'],
    ['ខ្ញុំ​រស់នៅ​ទីក្រុង', null, 'I live in the city.'],
  ] },
  { unit: 'temples', items: [
    ['ប្រាសាទ​នេះ​ចាស់​ណាស់', null, 'This temple is very old.'],
    ['យើង​ទៅ​អង្គរវត្ត', null, 'We\'re going to Angkor Wat.'],
    ['ខ្ញុំ​ចង់​មើល​របាំអប្សរា', null, 'I want to see the Apsara dance.'],
    ['ថតរូប​នៅ​ទីនេះ​បាន​ទេ?', null, 'Can I take photos here?'],
  ] },
  { unit: 'problems', items: [
    ['ឡាន​ខូច​ហើយ', null, 'The car has broken down.'],
    ['គាត់​បាត់​កូនសោ', null, 'He\'s lost the key.'],
    ['អ្នក​មាន​បញ្ហា​ទេ?', null, 'Do you have a problem?'],
    ['គេ​លួច​ទូរស័ព្ទ​ខ្ញុំ', null, 'Someone stole my phone.'],
  ] },
  { unit: 'opinions', items: [
    ['ខ្ញុំ​គិត​ថា​ពិបាក', null, 'I think it\'s difficult.'],
    ['កាហ្វេ​នេះ​ល្អ​ជាង', null, 'This coffee is better.'],
    ['អ្នក​យល់ព្រម​ទេ?', null, 'Do you agree?'],
    ['ភ្នំពេញ​ស្អាត​ណាស់', null, 'Phnom Penh is beautiful.'],
  ] },
  { unit: 'past-1', items: [
    ['ខ្ញុំ​មិនទាន់​ទិញ​ទេ', null, 'I haven\'t bought it yet.'],
    ['គាត់​ញ៉ាំ​ហើយ', null, 'He\'s already eaten.'],
    ['គាត់​មក​ហើយ', null, 'He\'s already come.'],
    ['អ្នក​ទិញ​ហើយ​ឬ​នៅ?', null, 'Have you bought it yet?'],
  ] },
  { unit: 'past-2', items: [
    ['អាទិត្យ​មុន​ខ្ញុំ​ឈឺ', null, 'Last week I was sick.'],
    ['គាត់​ធ្លាប់​ទៅ​អាមេរិក', null, 'He\'s been to America before.'],
    ['ខ្ញុំ​អត់​ដែល​ញ៉ាំ​ទេ', null, 'I\'ve never eaten it.'],
    ['ម្សិលមិញ​គាត់​មក​ផ្ទះ', null, 'Yesterday he came to the house.'],
  ] },
  { unit: 'future', items: [
    ['គាត់​នឹង​មក​ថ្ងៃស្អែក', null, 'He will come tomorrow.'],
    ['ខ្ញុំ​នឹង​ទិញ​ឡាន', null, 'I will buy a car.'],
    ['គាត់​ជិត​មក​ហើយ', null, 'He\'s about to come.'],
    ['យើង​នឹង​ជួប​គ្នា', null, 'We will meet.'],
  ] },
  { unit: 'infinitives', items: [
    ['គាត់​ចេះ​បើក​ឡាន', null, 'He can drive a car.'],
    ['អ្នក​គួរតែ​ទៅ', null, 'You should go.'],
    ['ខ្ញុំ​ត្រូវ​ទិញ​ថ្នាំ', null, 'I have to buy medicine.'],
    ['គាត់​មក​អត់​បាន​ទេ', null, 'He can\'t come.'],
  ] },
  { unit: 'connectors', items: [
    ['ត្រី​ឬ​សាច់មាន់?', null, 'Fish or chicken?'],
    ['ខ្ញុំ​ចង់​ទៅ ប៉ុន្តែ​ខ្ញុំ​ហត់', null, 'I want to go, but I\'m tired.'],
    ['បើ​អ្នក​ទៅ ខ្ញុំ​ក៏​ទៅ​ដែរ', null, 'If you go, I\'ll go too.'],
    ['ខ្ញុំ​នៅ​ផ្ទះ​ព្រោះ​ភ្លៀង', null, 'I\'m staying home because it\'s raining.'],
  ] },
  { unit: 'story', items: [
    ['ថ្ងៃ​មួយ​គាត់​ទៅ​ផ្សារ', null, 'One day he went to the market.'],
    ['ស្រាប់តែ​ភ្លៀង', null, 'Suddenly it rained.'],
    ['ដំបូង​ខ្ញុំ​ខ្លាច', null, 'At first I was scared.'],
    ['តា​និយាយ​ថា​ទន្សាយ​ឆ្លាត', null, 'Grandfather said that the rabbit was clever.'],
  ] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
