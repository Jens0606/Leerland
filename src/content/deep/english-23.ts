// Deep course "english", ages 6–8 only (Foundation Phase, Grades 1–3): units 22–31 of the FP outline:
// alphabet order and the dictionary, then nine grammar units (sentences, punctuation, nouns, verbs, adjectives
// and adverbs, pronouns, prepositions, plurals and short forms, sentence kinds and joining words).
// A language course: lesson and question text is English only (the same text in the af and en fields).
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';

const e = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: e(q),
  a: e(a),
  wrong: [e(w[0]), e(w[1]), e(w[2])],
  why: e(why),
  ...(pic ? { pic } : {}),
});
/** one page */
const pg = (title: string, text: string, o: { pic?: string; fun?: string; diagram?: Diagram } = {}): Page => ({
  title: e(title),
  text: e(text),
  ...(o.pic ? { pic: o.pic } : {}),
  ...(o.diagram ? { diagram: o.diagram } : {}),
  ...(o.fun ? { fun: e(o.fun) } : {}),
});
/** a diagram: svg and parts [id, x, y, name, info] */
const dg = (svg: string, parts: Array<[string, number, number, string, string]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: e(name), info: e(info) })),
});

// ───────────────────────── Unit 22: alphabet order and the dictionary ─────────────────────────

const DICT_SVG = `
<rect x="60" y="15" width="280" height="270" rx="8" fill="#fffdf5" stroke="#333" stroke-width="2"/>
<rect x="60" y="15" width="280" height="40" rx="8" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<rect x="85" y="30" width="60" height="12" rx="3" fill="#333"/>
<rect x="255" y="30" width="60" height="12" rx="3" fill="#333"/>
<rect x="85" y="75" width="64" height="14" rx="3" fill="#e8743b"/>
<path d="M165 78H315M165 90H290" stroke="#aaa" stroke-width="6" stroke-linecap="round"/>
<rect x="85" y="130" width="64" height="14" rx="3" fill="#e8743b"/>
<path d="M165 133H315M165 145H300" stroke="#aaa" stroke-width="6" stroke-linecap="round"/>
<rect x="85" y="185" width="64" height="14" rx="3" fill="#e8743b"/>
<path d="M165 188H315M165 200H280" stroke="#aaa" stroke-width="6" stroke-linecap="round"/>
<rect x="250" y="222" width="70" height="50" rx="6" fill="#ffe9b3" stroke="#333" stroke-width="2"/>
<circle cx="285" cy="247" r="14" fill="#9ed18c" stroke="#333" stroke-width="2"/>`;

const U22: Unit = {
  id: 'english-g-dictionary',
  title: B('Alfabetorde en die woordeboek', 'Alphabet order and the dictionary'),
  blurb: B('Watter woord kom eerste? Leer om woorde in volgorde te sit.', 'Which word comes first? Learn to put words in order.'),
  pic: 'books',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'English Home Language', topic: 'Writing: Word bank by first letter' }, { grade: 2, term: 4, subject: 'English Home Language', topic: 'Language Structure and Use: Alphabetical order and the dictionary' }, { grade: 3, term: 1, subject: 'English Home Language', topic: 'Phonics: Alphabetical order' }, { grade: 3, term: 3, subject: 'English Home Language', topic: 'Reading and Viewing: Using a dictionary' }],
  pages: [
    pg('The alphabet', 'The alphabet has 26 letters. They always come in the same order: a, b, c, d, and so on to z.\n\nThis is alphabet order.', { pic: 'input-latin-lowercase', fun: 'The word alphabet comes from the first two Greek letters, alpha and beta.' }),
    pg('Words in order', 'To put words in order, look at the first letter.\n\nant comes before bus, because a comes before b.\n\nIf the first letters are the same, look at the next letter. cat comes before cow, because a comes before o.', { pic: 'books' }),
    pg(
      'The dictionary',
      'A dictionary is a book of words in alphabet order. It tells you what each word means.\n\nTwo guide words at the top show the first and last word on the page.',
      {
        diagram: dg(DICT_SVG, [
          ['guide', 200, 36, 'Guide words', 'The first and last word on this page. Every word on the page comes between them.'],
          ['head', 117, 82, 'The word', 'Words are in alphabet order, so you can find them fast.'],
          ['meaning', 240, 84, 'What it means', 'Words that tell you what the word means.'],
          ['picture', 285, 247, 'A picture', 'Some dictionaries have a picture to help you.'],
        ]),
      },
    ),
  ],
  asks: [
    k(1, 'Which letter comes after c?', 'd', ['a', 'b', 'e'], 'The order is a, b, c, d.'),
    k(1, 'Which letter is first in the alphabet?', 'a', ['z', 'b', 'm'], 'The alphabet begins with a.'),
    k(1, 'How many letters are in the alphabet?', '26', ['20', '24', '30'], 'There are 26 letters.'),
    k(1, 'Which word comes first?', 'ant', ['bus', 'cow', 'dog'], 'a comes before b, c and d.', 'ant'),
    k(2, 'Which letter comes between g and i?', 'h', ['f', 'j', 'k'], 'The order is g, h, i.'),
    k(2, 'Which word comes last?', 'sun', ['hat', 'moon', 'pig'], 's comes after h, m and p.'),
    k(2, 'Which word comes first?', 'goat', ['hen', 'pig', 'sun'], 'g comes before h, p and s.'),
    k(2, 'In a dictionary, words are in which order?', 'Alphabet order', ['Size order', 'Colour order', 'Any order'], 'A dictionary puts words in alphabet order.', 'books'),
    k(2, 'Where is the word zebra in a dictionary?', 'Near the end', ['Near the start', 'In the middle', 'On the cover'], 'z is the last letter.', 'zebra'),
    k(3, 'Which word comes first?', 'can', ['cap', 'car', 'cat'], 'All start with ca. Then n comes before p, r and t.'),
    k(3, 'Which word comes first?', 'bat', ['bee', 'bug', 'bin'], 'Second letters: a comes before e, i and u.'),
    k(3, 'Which word goes between cat and dog?', 'cow', ['ant', 'egg', 'fish'], 'cat, cow, dog: c comes before d, and a comes before o.'),
    k(3, 'The guide words are fan and hat. Which word is on this page?', 'goat', ['bus', 'jam', 'ten'], 'g is between f and h.'),
    k(3, 'Which list is in alphabet order?', 'ant, bee, cow', ['bee, ant, cow', 'cow, bee, ant', 'ant, cow, bee'], 'a, then b, then c.'),
    k(4, 'Which word comes first?', 'plan', ['play', 'plot', 'plum'], 'All start with pl. Then a comes first, and n comes before y.'),
    k(4, 'Which word goes between snail and snow?', 'snake', ['sad', 'star', 'sun'], 'sna comes before sno. sad is too early. star and sun are too late.'),
    k(4, 'Which pair is in the right order?', 'dog, door', ['door, dog', 'tin, ten', 'wet, web'], 'dog: g comes before o in door.'),
    k(5, 'Put in order: frog, fish, fan, fox. Which is second?', 'fish', ['fan', 'fox', 'frog'], 'The order is fan, fish, fox, frog.'),
  ],
};

// ───────────────────────── Unit 23: what is a sentence? ─────────────────────────

const TRAIN_SVG = `
<path d="M10 222H390" stroke="#333" stroke-width="3"/>
<rect x="20" y="130" width="80" height="80" rx="8" fill="#f2a07b" stroke="#333" stroke-width="2"/>
<rect x="76" y="100" width="24" height="30" fill="#c9c9c9" stroke="#333" stroke-width="2"/>
<path d="M42 146H78M60 146V192" stroke="#333" stroke-width="9" stroke-linecap="round"/>
<circle cx="45" cy="214" r="12" fill="#666" stroke="#333" stroke-width="2"/>
<circle cx="80" cy="214" r="12" fill="#666" stroke="#333" stroke-width="2"/>
<rect x="115" y="140" width="78" height="70" rx="6" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<path d="M127 165H181M127 182H165" stroke="#555" stroke-width="7" stroke-linecap="round"/>
<rect x="208" y="140" width="78" height="70" rx="6" fill="#d9f0c4" stroke="#333" stroke-width="2"/>
<path d="M220 165H274M220 182H258" stroke="#555" stroke-width="7" stroke-linecap="round"/>
<path d="M100 190H115M193 190H208M286 190H302" stroke="#333" stroke-width="3"/>
<rect x="302" y="140" width="60" height="70" rx="6" fill="#ffe9b3" stroke="#333" stroke-width="2"/>
<circle cx="332" cy="190" r="9" fill="#333"/>
<circle cx="150" cy="214" r="10" fill="#666" stroke="#333" stroke-width="2"/>
<circle cx="245" cy="214" r="10" fill="#666" stroke="#333" stroke-width="2"/>
<circle cx="332" cy="214" r="10" fill="#666" stroke="#333" stroke-width="2"/>`;

const U23: Unit = {
  id: 'english-g-sentence',
  title: B('Wat is ŉ sin?', 'What is a sentence?'),
  blurb: B('ŉ Hoofletter voor, ŉ punt agter: bou sinne soos ŉ trein.', 'A capital letter at the front, a full stop at the back: build sentences like a train.'),
  pic: 'memo',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'English Home Language', topic: 'Listening and Speaking: The terms sentence, capital letter, full stop' }, { grade: 1, term: 4, subject: 'English Home Language', topic: 'Writing: Capital letter and full stop' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Writing: Capital letters and punctuation' }],
  pages: [
    pg('A sentence', 'A sentence tells a whole idea.\n\nThe dog runs.\n\nIt says who or what, and what they do.', { pic: 'dog-face', fun: 'A sentence can be as short as one word: Run!' }),
    pg(
      'The sentence train',
      'A sentence starts with a capital letter. It ends with a full stop.\n\nWords stand in a line with a space between them.',
      {
        diagram: dg(TRAIN_SVG, [
          ['capital', 60, 170, 'Capital letter', 'The engine. Every sentence starts with a capital letter.'],
          ['words', 154, 175, 'Words', 'The carriages. The words tell the idea.'],
          ['space', 200, 190, 'Space', 'A small gap between words, so we can read them.'],
          ['stop', 332, 190, 'Full stop', 'The last carriage. A full stop shows the sentence is finished.'],
        ]),
      },
    ),
    pg('Special names', 'Names start with a capital letter too.\n\nSipho has a cat.\n\nWe live in Cape Town.', { pic: 'house' }),
  ],
  asks: [
    k(1, 'Which is a sentence?', 'The cat sat.', ['The big', 'On the mat', 'Cat the'], 'It tells a whole idea.', 'cat-face'),
    k(1, 'A sentence starts with what?', 'Capital letter', ['Full stop', 'Question mark', 'Comma'], 'A capital letter is the engine.'),
    k(1, 'A telling sentence ends with what?', 'Full stop', ['Capital letter', 'Comma', 'Apostrophe'], 'A full stop is the last carriage.'),
    k(1, 'Which is a capital letter?', 'G', ['g', 'd', 'm'], 'Capitals are the big letters.'),
    k(2, 'Which sentence is right?', 'I see a dog.', ['i see a dog.', 'I see a dog', 'i see a dog'], 'It has a capital and a full stop.'),
    k(2, 'The girl is called thandi. Which word needs a capital?', 'thandi', ['girl', 'called', 'is'], 'Names need a capital letter.'),
    k(2, 'Which has the right spaces?', 'The dog is big.', ['Thedog is big.', 'The dogis big.', 'The dog isbig.'], 'Leave a space between words.'),
    k(2, 'Which is NOT a sentence?', 'The red hat', ['The hat is red.', 'I like my hat.', 'My hat is on.'], 'It does not tell a whole idea.'),
    k(2, 'Which name is written right?', 'Naledi is my friend.', ['naledi is my friend.', 'Naledi is My friend.', 'naledi Is my friend.'], 'Only the name and the first word get capitals.'),
    k(3, 'Put in order: dog, the, barks', 'The dog barks.', ['Dog the barks.', 'Barks the dog.', 'The barks dog.'], 'Who comes first, then what they do.', 'dog-face'),
    k(3, 'Put in order: red, has, a, Zinzi, hat', 'Zinzi has a red hat.', ['Zinzi a has red hat.', 'Has Zinzi red a hat.', 'Red hat Zinzi has a.'], 'This order makes sense.'),
    k(3, 'Which tells a whole idea?', 'Mum cooks pap.', ['Mum and pap', 'Cooks the pap', 'In the pot'], 'It says who and what they do.', 'pot-of-food'),
    k(3, 'Which is written correctly?', 'Tom and Lerato play.', ['tom and Lerato play.', 'Tom and lerato play.', 'Tom and Lerato play'], 'Both names have capitals, and there is a full stop.'),
    k(3, 'How many sentences? I see a bird. It can fly.', 'Two', ['One', 'Three', 'Four'], 'There are two full stops.', 'bird'),
    k(4, 'Which sentence is perfect?', 'We go to Cape Town.', ['we go to Cape Town.', 'We go to cape town.', 'We go to Cape Town'], 'It has capitals for We and Cape Town, and a full stop.'),
    k(4, 'How many capital letters: sipho and thandi ride the bus.', 'Two', ['One', 'Three', 'Four'], 'The sentence needs capitals for Sipho and Thandi.', 'bus'),
    k(4, 'The boy runs. What must we add?', 'Capital and full stop', ['Only a capital', 'Only a full stop', 'A comma'], 'We need both ends of the train.'),
    k(5, 'How many mistakes: the dog and zola run', 'Three', ['One', 'Two', 'Four'], 'The, Zola and the missing full stop.'),
  ],
};

// ───────────────────────── Unit 24: punctuation marks ─────────────────────────

const U24: Unit = {
  id: 'english-g-punctuation',
  title: B('Leestekens', 'Punctuation marks'),
  blurb: B('Punt, vraagteken, uitroepteken en komma: kleinighede wat groot verskil maak.', 'Full stop, question mark, exclamation mark and comma: small marks that matter.'),
  pic: 'red-question-mark',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'English Home Language', topic: 'Reading: Punctuation marks' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Writing: Full stop, comma, question mark, exclamation mark' }, { grade: 3, term: 1, subject: 'English Home Language', topic: 'Writing: Inverted commas in direct speech' }],
  pages: [
    pg('Telling and asking', 'A telling sentence ends with a full stop.\n\nI like pap.\n\nA question ends with a question mark.\n\nDo you like pap?', { pic: 'red-question-mark', fun: 'The question mark was first used about 1 200 years ago.' }),
    pg('Shouting', 'An exclamation mark shows a shout or a big feeling.\n\nStop that taxi!\n\nWow, a lion!', { pic: 'red-exclamation-mark' }),
    pg('Lists', 'A comma keeps words in a list apart.\n\nI have a hat, a bag and a book.\n\nWe put no comma before and.', { pic: 'school-backpack' }),
    pg('Talking', 'Speech marks go round the words someone says.\n\nMum said, "Supper is ready."', { pic: 'speech-balloon' }),
  ],
  asks: [
    k(1, 'A question ends with which mark?', 'Question mark', ['Full stop', 'Comma', 'Exclamation mark'], 'A question needs a question mark.', 'red-question-mark'),
    k(1, 'Which mark shows a shout?', 'Exclamation mark', ['Full stop', 'Comma', 'Question mark'], 'The exclamation mark is for shouts.', 'red-exclamation-mark'),
    k(1, 'Which mark goes in a list?', 'Comma', ['Full stop', 'Question mark', 'Exclamation mark'], 'A comma keeps list words apart.'),
    k(1, 'Which one is a question?', 'Where is Mum?', ['Mum is here.', 'Mum is kind!', 'Mum is cooking.'], 'It asks something.'),
    k(2, 'Which sentence needs a question mark?', 'Can I come', ['I can run', 'Sit down', 'The sun is hot'], 'It asks something.'),
    k(2, 'Which one is right?', 'What is your name?', ['What is your name.', 'What is your name!', 'What is your name,'], 'A question ends with a question mark.'),
    k(2, 'Which sentence is a shout?', 'Stop that taxi!', ['The taxi is red.', 'Is the taxi here?', 'I see a taxi.'], 'It ends with an exclamation mark.', 'taxi'),
    k(2, 'Which list is right?', 'I have a hat, a bag and a book.', ['I have a, hat a bag, and a book.', 'I have a hat a, bag and a book.', 'I have, a hat a bag and a book.'], 'The commas keep the things apart.'),
    k(2, 'What do speech marks show?', 'Words someone says', ['A list', 'A shout', 'A question'], 'They go round spoken words.', 'speech-balloon'),
    k(3, 'Which mark ends: Who is at the door', 'Question mark', ['Full stop', 'Comma', 'Exclamation mark'], 'Who asks a question.', 'door'),
    k(3, 'Which has the commas in the right place?', 'We have milk, bread and eggs.', ['We have, milk bread and eggs.', 'We have milk bread, and eggs.', 'We have milk bread and, eggs.'], 'Commas come between the things in the list.'),
    k(3, 'Which sentence is a question?', 'Where do frogs live', ['Frogs live in ponds', 'Frogs can jump high', 'Frogs are green'], 'It asks where.', 'frog'),
    k(3, 'Mum said, "Supper is ready." What are Mum\'s words?', 'Supper is ready', ['Mum said', 'Mum said supper', 'Is ready'], 'The speech marks go round her words.'),
    k(3, 'Which is written right?', 'Is it time to go?', ['is it time to go?', 'Is it time to go.', 'Is it time to go,'], 'A capital at the start and a question mark at the end.'),
    k(4, 'Which sentence needs an exclamation mark?', 'Help, a snake is here', ['The snake is long', 'I saw a snake', 'A snake has no legs'], 'Someone is shouting.', 'snake'),
    k(4, 'How many commas: I packed socks shoes a hat and a coat.', 'Two', ['One', 'Three', 'Four'], 'One after socks and one after shoes. None before and.'),
    k(4, 'Mum asked, "Are you ready?" What is Mum doing?', 'Asking a question', ['Shouting', 'Making a list', 'Saying thank you'], 'She ends with a question mark.'),
    k(5, 'Which sentence is correct?', 'Mum said, "Come here!"', ['Mum said, Come here!', 'Mum said "Come here!', 'Mum said, "come here!"'], 'Speech marks round the words, and a capital letter at the start of them.'),
  ],
};

// ───────────────────────── Unit 25: naming words ─────────────────────────

const U25: Unit = {
  id: 'english-g-nouns',
  title: B('Naamwoorde', 'Naming words'),
  blurb: B('Mense, diere, plekke en dinge het almal name.', 'People, animals, places and things all have names.'),
  pic: 'label',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Writing: Nouns (with help)' }, { grade: 2, term: 3, subject: 'English Home Language', topic: 'Language Structure and Use: Nouns' }, { grade: 2, term: 4, subject: 'English Home Language', topic: 'Language Structure and Use: Nouns' }],
  pages: [
    pg('Naming words', 'A noun is a naming word.\n\nIt names a person, an animal, a place or a thing.\n\nteacher, hen, school, chair', { pic: 'teacher', fun: 'Nouns are the biggest group of words in English.' }),
    pg('Special names', 'Some nouns are special names. They start with a capital letter.\n\nSipho\nDurban\nTable Mountain', { pic: 'mountain' }),
    pg('Find the noun', 'To find a noun, ask: can I see it, touch it or name it?\n\nMum buys bread at the shop.\n\nThe nouns are Mum, bread and shop.', { pic: 'bread' }),
  ],
  asks: [
    k(1, 'Which word is a noun?', 'dog', ['run', 'big', 'quickly'], 'A dog is an animal. It has a name.', 'dog-face'),
    k(1, 'Which word names an animal?', 'hen', ['hat', 'car', 'book'], 'A hen is an animal.', 'chicken'),
    k(1, 'Which word names a person?', 'teacher', ['table', 'kitchen', 'window'], 'A teacher is a person.', 'teacher'),
    k(1, 'Which word names a place?', 'school', ['shoe', 'ball', 'bird'], 'A school is a place.', 'school'),
    k(2, 'The big cat sleeps. Which word is a noun?', 'cat', ['The', 'big', 'sleeps'], 'A cat is an animal.', 'cat-face'),
    k(2, 'Which word names a thing?', 'chair', ['mother', 'farm', 'lion'], 'A chair is a thing.'),
    k(2, 'Which word is NOT a noun?', 'jump', ['bag', 'river', 'nurse'], 'Jump is a doing word.'),
    k(2, 'Which noun is a special name?', 'Thandi', ['girl', 'mother', 'doctor'], 'Thandi is one girl\'s own name.'),
    k(2, 'The bus is yellow. Which word is a noun?', 'bus', ['The', 'is', 'yellow'], 'A bus is a thing.', 'bus'),
    k(3, 'Which group has only nouns?', 'lion, river, nurse', ['lion, run, nurse', 'big, river, nurse', 'lion, river, sing'], 'All three name something.'),
    k(3, 'How many nouns: Mum buys bread at the shop.', 'Three', ['One', 'Two', 'Four'], 'Mum, bread and shop.', 'bread'),
    k(3, 'Which sentence is written right?', 'We visit Kruger Park.', ['We visit kruger park.', 'We Visit Kruger Park.', 'we visit Kruger Park.'], 'The special name has capitals.'),
    k(3, 'The girl walks to the library. Which noun is a place?', 'library', ['girl', 'walks', 'to'], 'A library is a place.', 'books'),
    k(3, 'I eat a ripe mango. Which word is a noun?', 'mango', ['eat', 'ripe', 'I'], 'A mango is a thing.', 'mango'),
    k(4, 'Which one needs a capital letter?', 'Soweto', ['school', 'street', 'town'], 'Soweto is a special name.'),
    k(4, 'Which sentence has exactly two nouns?', 'Gogo bakes bread.', ['Gogo bakes bread in the oven.', 'She bakes.', 'Gogo and Mum bake bread.'], 'Gogo and bread are the two.'),
    k(4, 'Which pair are both special names?', 'Zola, Kimberley', ['Zola, girl', 'town, Kimberley', 'boy, city'], 'Both are own names.'),
    k(5, 'Which sentence has a special name with no capital?', 'We drove to johannesburg.', ['We drove to the shop.', 'Mum drove the car.', 'The bus is big.'], 'Johannesburg needs a capital J.'),
  ],
};

// ───────────────────────── Unit 26: doing words and when they happen ─────────────────────────

const TIME_SVG = `
<path d="M25 150H365" stroke="#333" stroke-width="4" stroke-linecap="round"/>
<path d="M350 135L370 150L350 165" fill="none" stroke="#333" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="80" cy="150" r="34" fill="#d9d2e9" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="34" fill="#d9f0c4" stroke="#333" stroke-width="2"/>
<circle cx="320" cy="150" r="34" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<path d="M68 150H92M80 138V162" stroke="#333" stroke-width="5" stroke-linecap="round"/>
<circle cx="200" cy="150" r="12" fill="#e8743b" stroke="#333" stroke-width="2"/>
<path d="M310 138L332 150L310 162Z" fill="#333"/>`;

const U26: Unit = {
  id: 'english-g-verbs',
  title: B('Werkwoorde en tyd', 'Doing words and when'),
  blurb: B('Gister, vandag, môre: wanneer gebeur dit?', 'Yesterday, today, tomorrow: when does it happen?'),
  pic: 'person-running',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Writing: Past tense (with help)' }, { grade: 1, term: 4, subject: 'English Home Language', topic: 'Writing: Present and past tense' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Writing: Present and past tense' }, { grade: 2, term: 3, subject: 'English Home Language', topic: 'Writing: Present, past and future tense' }, { grade: 3, term: 2, subject: 'English Home Language', topic: 'Writing: Present and past progressive' }],
  pages: [
    pg('Doing words', 'A verb is a doing word.\n\nrun, jump, eat, sleep\n\nZola kicks the ball.\n\nKicks is the verb.', { pic: 'person-running', fun: 'Every sentence needs a verb.' }),
    pg(
      'Now, before and later',
      'Verbs show when something happens.\n\nYesterday I played. (past)\nToday I play. (now)\nTomorrow I will play. (future)',
      {
        diagram: dg(TIME_SVG, [
          ['past', 80, 150, 'Past', 'It already happened. We say: yesterday I played.'],
          ['now', 200, 150, 'Now', 'It is happening today. We say: I play.'],
          ['future', 320, 150, 'Future', 'It will happen later. We say: tomorrow I will play.'],
          ['arrow', 360, 150, 'Time moves on', 'Time goes from the past, to now, to the future.'],
        ]),
      },
    ),
    pg('Past words', 'Many past verbs end in ed.\n\nwalk, walked\njump, jumped\n\nSome are special.\n\nrun, ran\neat, ate', { pic: 'footprints' }),
  ],
  asks: [
    k(1, 'Which word is a doing word?', 'jump', ['cat', 'red', 'bag'], 'Jump is something we do.'),
    k(1, 'Which word is a doing word?', 'swim', ['fish', 'wet', 'sea'], 'Swim is something we do.', 'person-swimming'),
    k(1, 'Which word is a clue for the past?', 'yesterday', ['tomorrow', 'now', 'soon'], 'Yesterday has gone.'),
    k(1, 'Which word is a clue for the future?', 'tomorrow', ['yesterday', 'last night', 'before'], 'Tomorrow has not come yet.'),
    k(2, 'Which sentence is about now?', 'I play outside.', ['I played outside.', 'I will play outside.', 'We played outside.'], 'Play is in the present.'),
    k(2, 'Which sentence is about yesterday?', 'We walked to school.', ['We walk to school.', 'We will walk to school.', 'We are at school.'], 'Walked is the past.'),
    k(2, 'Which sentence is about tomorrow?', 'I will visit Gogo.', ['I visited Gogo.', 'I visit Gogo every day.', 'I visited Gogo last week.'], 'Will shows the future.'),
    k(2, 'What is the past of jump?', 'jumped', ['jumps', 'jumping', 'will jump'], 'We add ed.'),
    k(2, 'Zola kicks the ball. Which word is the doing word?', 'kicks', ['Zola', 'the', 'ball'], 'Kicks is what Zola does.', 'soccer-ball'),
    k(3, 'What is the past of run?', 'ran', ['runned', 'running', 'runs'], 'Run is a special word. Its past is ran.'),
    k(3, 'What is the past of eat?', 'ate', ['eated', 'eating', 'eats'], 'Eat is a special word. Its past is ate.'),
    k(3, 'Yesterday I ___ to school.', 'walked', ['walk', 'will walk', 'walks'], 'Yesterday is the past.'),
    k(3, 'Tomorrow we ___ the zoo.', 'will visit', ['visited', 'visiting', 'visits'], 'Tomorrow is the future.'),
    k(3, 'Now the baby ___.', 'sleeps', ['slept', 'will sleep', 'sleeped'], 'Now is the present.', 'baby'),
    k(4, 'Which sentence is NOT about the past?', 'Mum bakes bread every day.', ['Mum baked bread last week.', 'Mum cooked pap yesterday.', 'Mum washed the car.'], 'Bakes is in the present.'),
    k(4, 'Which sentence has a mistake?', 'Yesterday I will play ball.', ['Yesterday I played ball.', 'Tomorrow I will play ball.', 'Today I play ball.'], 'Yesterday needs the past: played.'),
    k(4, 'Which words are both in the past?', 'ran, ate', ['ran, eats', 'run, ate', 'eat, run'], 'Ran and ate are past verbs.'),
    k(5, 'Which sentence has two past verbs?', 'Thabo ran home and ate lunch.', ['Thabo runs home and eats lunch.', 'Thabo ran home and will eat lunch.', 'Thabo will run home and eat lunch.'], 'Ran and ate both tell what already happened.'),
  ],
};

// ───────────────────────── Unit 27: describing words ─────────────────────────

const U27: Unit = {
  id: 'english-g-adjectives',
  title: B('Beskrywende woorde', 'Describing words'),
  blurb: B('Groot, rooi, sag, vinnig: maak sinne kleurryk.', 'Big, red, soft, quickly: make sentences colourful.'),
  pic: 'artist-palette',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 4, subject: 'English Home Language', topic: 'Language Structure and Use: Adjectives' }, { grade: 3, term: 2, subject: 'English Home Language', topic: 'Writing: Adjectives and adverbs' }, { grade: 3, term: 3, subject: 'English Home Language', topic: 'Writing: Adjectives and adverbs' }],
  pages: [
    pg('Describing words', 'An adjective is a describing word.\n\nIt tells us more about a noun.\n\na big dog\na red hat\na soft bed', { pic: 'elephant', fun: 'A good describing word can make a picture in your mind.' }),
    pg('How words', 'Some words tell us how something happens. They are adverbs.\n\nThe snail crawls slowly.\n\nThe cheetah runs quickly.', { pic: 'snail' }),
    pg('Comparing', 'We compare things with er and est.\n\nbig, bigger, biggest\ntall, taller, tallest\n\nUse er for two things. Use est for three or more.', { pic: 'giraffe' }),
  ],
  asks: [
    k(1, 'Which word is a describing word?', 'tall', ['run', 'tree', 'jump'], 'Tall tells what something is like.'),
    k(1, 'Which word tells the size?', 'huge', ['green', 'happy', 'cold'], 'Huge means very big.', 'elephant'),
    k(1, 'Which word is a describing word?', 'soft', ['cat', 'sing', 'house'], 'Soft tells what a thing is like.'),
    k(1, 'Which word tells how?', 'slowly', ['snail', 'walk', 'green'], 'Slowly tells how a snail moves.', 'snail'),
    k(2, 'The big dog barks. Which word describes the dog?', 'big', ['The', 'dog', 'barks'], 'Big tells what the dog is like.', 'dog-face'),
    k(2, 'The snail crawls slowly. Which word tells how?', 'slowly', ['snail', 'crawls', 'The'], 'Slowly tells how it crawls.'),
    k(2, 'Mia is sad. Which word tells how she feels?', 'sad', ['Mia', 'is', 'she'], 'Sad describes Mia.'),
    k(2, 'Which word is the opposite of slowly?', 'quickly', ['softly', 'loudly', 'gently'], 'Quickly means fast.'),
    k(2, 'Which word is the opposite of hot?', 'cold', ['red', 'big', 'soft'], 'Hot and cold are opposites.'),
    k(3, 'We ate a sweet cake. Which word describes the cake?', 'sweet', ['ate', 'We', 'cake'], 'Sweet tells what the cake is like.'),
    k(3, 'Which sentence tells how he ran?', 'He ran quickly.', ['He ran home.', 'He is tall.', 'He has a dog.'], 'Quickly tells how.'),
    k(3, 'Big, bigger, ___', 'biggest', ['bigish', 'most big', 'more big'], 'We add est.'),
    k(3, 'Small, smaller, ___', 'smallest', ['smallish', 'smalliest', 'most small'], 'We add est.'),
    k(3, 'Zola is ___ than Sipho.', 'taller', ['tall', 'tallest', 'tallness'], 'Than compares two, so we use er.'),
    k(4, 'Which sentence has a describing word and a how word?', 'The small boy ran quickly.', ['The boy ran home.', 'The boy sat down.', 'The boys are here.'], 'Small describes the boy. Quickly tells how.'),
    k(4, 'Which spelling is right?', 'bigger', ['biger', 'bigr', 'biggar'], 'Double the g, then add er.'),
    k(4, 'Tom is tall. Sam is taller than Tom. Lee is the tallest. Who is the tallest?', 'Lee', ['Tom', 'Sam', 'Tom and Sam'], 'Est shows the most.'),
    k(5, 'Which sentence has two describing words?', 'The big brown dog ran.', ['The dog ran.', 'The brown dog ran home.', 'The dog barks loudly.'], 'Big and brown both describe the dog.', 'dog-face'),
  ],
};

// ───────────────────────── Unit 28: small words that stand in for nouns ─────────────────────────

const U28: Unit = {
  id: 'english-g-pronouns',
  title: B('Klein woordjies: ek, jy, hy, sy', 'Small words: I, you, he, she'),
  blurb: B('Wie praat? Wie word bedoel? Kies die regte woordjie.', 'Who is talking? Who is meant? Pick the right small word.'),
  pic: 'busts-in-silhouette',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Writing: Pronouns I, you, she, he, it (with help)' }, { grade: 2, term: 3, subject: 'English Home Language', topic: 'Language Structure and Use: Pronouns' }],
  pages: [
    pg('I and you', 'A pronoun is a small word that takes the place of a noun.\n\nI means me. You means the person I talk to.', { pic: 'speaking-head', fun: 'We use pronouns so we do not say the same name again and again.' }),
    pg('He, she, it', 'He is for one boy or man.\nShe is for one girl or woman.\nIt is for one thing or animal.\n\nZola is my sister. She is kind.', { pic: 'girl' }),
    pg('We and they', 'We means me and other people.\nThey means other people or things.\n\nSipho and I run. We run fast.\nThe girls sing. They sing well.', { pic: 'people-hugging' }),
  ],
  asks: [
    k(1, 'Which word is for one boy?', 'he', ['she', 'it', 'they'], 'He is for one boy.', 'boy'),
    k(1, 'Which word is for one girl?', 'she', ['he', 'we', 'they'], 'She is for one girl.', 'girl'),
    k(1, 'Which word is for one thing?', 'it', ['he', 'she', 'we'], 'It is for one thing.'),
    k(1, 'Which word means me and my friends?', 'we', ['he', 'it', 'you'], 'We is me and others.'),
    k(2, 'Zola is my sister. ___ is kind.', 'She', ['He', 'It', 'They'], 'Zola is a girl.'),
    k(2, 'Sipho is my brother. ___ is tall.', 'He', ['She', 'It', 'They'], 'Sipho is a boy.'),
    k(2, 'The book is red. ___ is new.', 'It', ['He', 'We', 'They'], 'A book is a thing.', 'blue-book'),
    k(2, 'The boys play. ___ are happy.', 'They', ['He', 'She', 'It'], 'The boys is more than one.'),
    k(2, 'Mum and I cook. ___ like pap.', 'We', ['They', 'He', 'You'], 'We includes me.', 'pot-of-food'),
    k(3, 'Which word can replace Thandi and Sipho?', 'They', ['We', 'He', 'She'], 'They is for other people.'),
    k(3, 'Which word can replace the dog?', 'it', ['they', 'she', 'we'], 'One animal is it.', 'dog-face'),
    k(3, 'Which word can replace Gogo?', 'she', ['he', 'it', 'they'], 'Gogo is a woman.'),
    k(3, 'I talk to Lerato. Which word do I use for Lerato?', 'you', ['he', 'we', 'it'], 'You is the one we talk to.'),
    k(3, 'Tom lost the ball. ___ looked everywhere.', 'He', ['She', 'It', 'They'], 'Tom is a boy.', 'soccer-ball'),
    k(4, 'Sipho and I run. Which sentence says it with a small word?', 'We run.', ['They run.', 'He runs.', 'It runs.'], 'Sipho and I is we.'),
    k(4, 'Which sentence has a mistake?', 'Zola is a girl and he is tall.', ['Sipho is a boy and he is tall.', 'The ball is round and it is red.', 'The girls run and they laugh.'], 'Zola is a girl, so we say she.'),
    k(4, 'The lions and the cubs sleep. Which is the short way?', 'They sleep.', ['We sleep.', 'It sleeps.', 'He sleeps.'], 'More than one is they.', 'lion'),
    k(5, 'Thabo and I fix the bike. ___ are proud of it.', 'We', ['They', 'He', 'It'], 'Thabo and I is we.'),
  ],
};

// ───────────────────────── Unit 29: place words ─────────────────────────

const PREP_SVG = `
<path d="M10 252H390" stroke="#333" stroke-width="3"/>
<circle cx="70" cy="206" r="16" fill="#e8743b" stroke="#333" stroke-width="2"/>
<rect x="28" y="212" width="84" height="40" rx="4" fill="#e8c18d" stroke="#333" stroke-width="2"/>
<rect x="150" y="150" width="150" height="12" rx="3" fill="#c9a06a" stroke="#333" stroke-width="2"/>
<rect x="160" y="162" width="10" height="90" fill="#c9a06a" stroke="#333" stroke-width="2"/>
<rect x="280" y="162" width="10" height="90" fill="#c9a06a" stroke="#333" stroke-width="2"/>
<circle cx="225" cy="134" r="16" fill="#e8743b" stroke="#333" stroke-width="2"/>
<circle cx="225" cy="234" r="16" fill="#e8743b" stroke="#333" stroke-width="2"/>
<circle cx="350" cy="234" r="16" fill="#e8743b" stroke="#333" stroke-width="2"/>`;

const U29: Unit = {
  id: 'english-g-prepositions',
  title: B('Plekwoorde', 'Place words'),
  blurb: B('In, op, onder, agter: waar is die bal?', 'In, on, under, behind: where is the ball?'),
  pic: 'round-pushpin',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'English Home Language', topic: 'Writing: Prepositions' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Writing: Prepositions' }, { grade: 2, term: 4, subject: 'English Home Language', topic: 'Language Structure and Use: Prepositions' }],
  pages: [
    pg('Where is it?', 'Place words tell us where something is.\n\nThe ball is on the table.\nThe ball is under the table.', { pic: 'soccer-ball', fun: 'Place words are tiny, but a sentence changes a lot if you swap one.' }),
    pg(
      'Look at the picture',
      'Look at the ball and the table.\n\nTap the dots to see the place words.',
      {
        diagram: dg(PREP_SVG, [
          ['on', 225, 134, 'On', 'The ball is on the table, at the top.'],
          ['under', 225, 234, 'Under', 'The ball is under the table, below it.'],
          ['next', 350, 234, 'Next to', 'The ball is next to the table, at the side.'],
          ['in', 70, 222, 'In', 'The ball is in the box, on the inside.'],
        ]),
      },
    ),
    pg('More place words', 'in front of: at the front\nbehind: at the back\nbetween: in the middle of two\n\nZola stands in front of Sipho. Sipho stands behind Zola.', { pic: 'busts-in-silhouette' }),
  ],
  asks: [
    k(1, 'Which word tells where?', 'under', ['jump', 'red', 'quickly'], 'Under tells where.'),
    k(1, 'Which is a place word?', 'behind', ['happy', 'run', 'sweet'], 'Behind tells where.'),
    k(1, 'A pen is inside a bag. The pen is ___ the bag.', 'in', ['on', 'under', 'behind'], 'Inside means in.'),
    k(1, 'A cup sits on top of the table. The cup is ___ the table.', 'on', ['in', 'under', 'behind'], 'Top means on.'),
    k(2, 'A cat sleeps below the bed. The cat is ___ the bed.', 'under', ['on', 'in', 'between'], 'Below means under.', 'cat-face'),
    k(2, 'Thabo stands at the back of Zola. Thabo is ___ Zola.', 'behind', ['in front of', 'on', 'in'], 'The back means behind.'),
    k(2, 'Mia stands at the front of Gogo. Mia is ___ Gogo.', 'in front of', ['behind', 'under', 'in'], 'The front means in front of.'),
    k(2, 'The school is between the shop and the library. Which word tells where?', 'between', ['under', 'behind', 'on'], 'Between means in the middle.'),
    k(2, 'Sipho sits beside Zola. Sipho sits ___ Zola.', 'next to', ['on', 'under', 'in'], 'Beside means next to.'),
    k(3, 'The fish swim ___ the water.', 'in', ['on', 'behind', 'between'], 'Fish are inside the water.', 'fish'),
    k(3, 'Which says the ball is at the back of the box?', 'The ball is behind the box.', ['The ball is on the box.', 'The ball is in front of the box.', 'The ball is under the box.'], 'Behind means at the back.', 'soccer-ball'),
    k(3, 'The dog sits under the tree. Which is the place word?', 'under', ['dog', 'sits', 'tree'], 'Under tells where.', 'dog-face'),
    k(3, 'Sipho is ___ the bus. (He is sitting inside it.)', 'in', ['under', 'between', 'next to'], 'Inside means in.', 'bus'),
    k(3, 'Tom is first, Sam is second, Lee is third. Where is Sam?', 'between Tom and Lee', ['behind Lee', 'in front of Tom', 'on Tom'], 'Second is in the middle.'),
    k(4, 'Tom, Zola and Sam are in a line. Zola is between Tom and Sam. Who is next to Tom?', 'Zola', ['Sam', 'Mum', 'Gogo'], 'Zola is in the middle, next to both.'),
    k(4, 'The ball is in the box. The box is on the table. Where is the ball?', 'In the box on the table', ['Under the table', 'Behind the box', 'Under the box'], 'The ball is in the box, and the box is on the table.'),
    k(4, 'A kitten is in front of a dog. The dog is in front of a cow. Who is at the back?', 'The cow', ['The kitten', 'The dog', 'The farmer'], 'The cow is behind both.', 'cow-face'),
    k(5, 'Mia is behind Zola. Zola is behind Tom. Who is at the front?', 'Tom', ['Mia', 'Zola', 'Gogo'], 'Nobody is in front of Tom.'),
  ],
};

// ───────────────────────── Unit 30: plurals and short forms ─────────────────────────

const U30: Unit = {
  id: 'english-g-plurals',
  title: B('Meervoude en kortvorme', 'Plurals and short forms'),
  blurb: B('Een kat, drie katte. Wat gebeur met die woord?', 'One cat, three cats. What happens to the word?'),
  pic: 'paw-prints',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 4, subject: 'English Home Language', topic: 'Writing: Plurals with s and es' }, { grade: 2, term: 3, subject: 'English Home Language', topic: 'Writing: Apostrophes in contractions' }, { grade: 2, term: 4, subject: 'English Home Language', topic: 'Reading: Apostrophes in contractions and possession' }, { grade: 3, term: 4, subject: 'English Home Language', topic: 'Writing: Apostrophes in contractions and possession' }],
  pages: [
    pg('One and many', 'Singular means one. Plural means more than one.\n\none cat, two cats\n\nMost words add s.', { pic: 'cat-face', fun: 'In English, the word sheep has the same plural as singular.' }),
    pg('es, ies and special words', 'After s, x, sh and ch we add es: box, boxes; dish, dishes.\n\nbaby, babies.\n\nSpecial words: child, children; mouse, mice; foot, feet.', { pic: 'package' }),
    pg('Short forms', 'An apostrophe in a short form shows a missing letter.\n\ndo not, don\'t\ncan not, can\'t\nit is, it\'s', { pic: 'scissors' }),
    pg('Belonging', 'An apostrophe and s also show who owns something.\n\nSipho\'s book\nMum\'s car', { pic: 'blue-book' }),
  ],
  asks: [
    k(1, 'One cup, two ___', 'cups', ['cup', 'cupes', 'cupies'], 'Most words add s.', 'hot-beverage'),
    k(1, 'More than one dog is ___', 'dogs', ['dog', 'doges', 'dogies'], 'We add s.', 'dog-face'),
    k(1, 'Which word means only one?', 'pen', ['pens', 'hats', 'cups'], 'No s means one.'),
    k(1, 'One cat, many ___', 'cats', ['cat', 'cates', 'cattes'], 'We add s.', 'cat-face'),
    k(2, 'One box, two ___', 'boxes', ['boxs', 'boxies', 'boxen'], 'After x we add es.', 'package'),
    k(2, 'One dish, two ___', 'dishes', ['dishs', 'dishies', 'dishen'], 'After sh we add es.'),
    k(2, 'One baby, two ___', 'babies', ['babys', 'babyes', 'babyies'], 'y changes to ies.', 'baby'),
    k(2, 'One child, two ___', 'children', ['childs', 'childes', 'childrens'], 'Child is a special word.'),
    k(2, 'One mouse, two ___', 'mice', ['mouses', 'mices', 'mousies'], 'Mouse is a special word.', 'mouse-face'),
    k(3, 'What does don\'t mean?', 'do not', ['did not', 'does not', 'will not'], 'The o is missing.'),
    k(3, 'What does can\'t stand for?', 'cannot', ['could not', 'can it', 'will not'], 'Letters are missing.'),
    k(3, 'Which letter does the apostrophe replace in it\'s (it is)?', 'i', ['t', 's', 'a'], 'It is: the i is missing.'),
    k(3, 'One foot, two ___', 'feet', ['foots', 'feets', 'feetes'], 'Foot is a special word.', 'footprints'),
    k(3, 'Which is the plural of bus?', 'buses', ['buss', 'busies', 'bus\'s'], 'After s we add es.', 'bus'),
    k(4, 'Which sentence uses the apostrophe right?', 'Sipho\'s book is red.', ['Siphos book is red.', 'Sipho book\'s is red.', 'Sipho\'s, book is red.'], 'The apostrophe s shows the book is his.'),
    k(4, 'Which short form is written right?', 'isn\'t', ['is\'nt', 'isnt', 'i\'snt'], 'The apostrophe is where the o is missing.'),
    k(4, 'Which sentence is right?', 'The babies are asleep.', ['The babys are asleep.', 'The babyes are asleep.', 'The babies is asleep.'], 'The plural of baby is babies. More than one: are.', 'baby'),
    k(5, 'Which sentence is right?', 'The boxes don\'t fit.', ['The boxs don\'t fit.', 'The boxes do\'nt fit.', 'The box\'s dont fit.'], 'Boxes is the plural, and don\'t has its apostrophe in the right place.'),
  ],
};

// ───────────────────────── Unit 31: kinds of sentences and joining words ─────────────────────────

const U31: Unit = {
  id: 'english-g-sentence-types',
  title: B('Soorte sinne en bindwoorde', 'Kinds of sentences and joining words'),
  blurb: B('Vertel, vra of beveel? En hoe bind ons twee idees?', 'Tell, ask or command? And how do we join two ideas?'),
  pic: 'link',
  ages: ['6-8'],
  caps: [{ grade: 3, term: 3, subject: 'English Home Language', topic: 'Writing: Statements, questions and commands' }, { grade: 3, term: 3, subject: 'English Home Language', topic: 'Writing: Joining sentences with and and but' }, { grade: 3, term: 4, subject: 'English Home Language', topic: 'Language Structure and Use: Subject, verb, object; conjunctions' }],
  pages: [
    pg('Tell, ask, command', 'A statement tells something.\nA question asks something.\nA command tells someone to do something.\n\nThe sun is hot.\nIs it hot?\nDrink water.', { pic: 'speech-balloon', fun: 'A command can be only one word: Stop!' }),
    pg('Doer and doing', 'Most sentences have a doer and a doing word.\n\nTom kicks the ball.\n\nTom is the doer. Kicks is the doing word.', { pic: 'soccer-ball' }),
    pg('Joining words', 'We can join two ideas with and or but.\n\nI like pap and I like rice.\n\nI like pap but I do not like spinach.\n\nAnd adds. But shows something different.', { pic: 'link' }),
  ],
  asks: [
    k(1, 'Which sentence asks something?', 'Where is my hat?', ['I lost my hat.', 'Find my hat.', 'My hat is red.'], 'A question asks.'),
    k(1, 'Which sentence tells you to do something?', 'Close the door.', ['The door is open.', 'Is the door open?', 'I see a door.'], 'A command tells you to act.', 'door'),
    k(1, 'A sentence that tells a fact is a ___', 'statement', ['question', 'command', 'title'], 'A statement tells.'),
    k(1, 'Which word joins two sentences?', 'and', ['the', 'red', 'run'], 'And joins ideas.'),
    k(2, 'Wash your hands. This is a ___', 'command', ['statement', 'question', 'name'], 'It tells you to do something.'),
    k(2, 'Is it raining? This is a ___', 'question', ['command', 'statement', 'title'], 'It asks something.'),
    k(2, 'The sun is hot. This is a ___', 'statement', ['question', 'command', 'title'], 'It tells a fact.', 'sun'),
    k(2, 'I like tea ___ I do not like milk.', 'but', ['and', 'the', 'in'], 'The ideas are different, so we use but.', 'hot-beverage'),
    k(2, 'Which joining word shows something different?', 'but', ['and', 'in', 'on'], 'But shows a difference.'),
    k(3, 'Tom kicks the ball. Who is the doer?', 'Tom', ['kicks', 'ball', 'the'], 'Tom does the kicking.', 'soccer-ball'),
    k(3, 'Mum bakes bread. Which is the doing word?', 'bakes', ['Mum', 'bread', 'the'], 'Bakes is what Mum does.', 'bread'),
    k(3, 'The sun is hot, ___ the water is cold.', 'but', ['in', 'on', 'the'], 'Hot and cold are different.'),
    k(3, 'Which joins these well? I have a cat. I have a dog.', 'I have a cat and a dog.', ['I have a cat but a dog.', 'I have cat dog.', 'A cat and I have dog.'], 'And adds one thing to another.', 'cat-face'),
    k(3, 'Which sentence is a statement?', 'Lions sleep in the shade.', ['Where do lions sleep?', 'Go and sleep.', 'Do lions sleep?'], 'It tells a fact.', 'lion'),
    k(4, 'Which sentence is a command?', 'Please close the gate.', ['Is the gate closed?', 'The gate is open.', 'We close the gate.'], 'It tells someone to do something.'),
    k(4, 'Join with and: Thabo plays soccer. Zola plays soccer.', 'Thabo and Zola play soccer.', ['Thabo but Zola play soccer.', 'Thabo and Zola plays soccer.', 'Thabo Zola play soccer.'], 'Two people: play, not plays.'),
    k(4, 'The dog chases the cat. Who is the doer?', 'The dog', ['The cat', 'chases', 'the'], 'The dog does the chasing.', 'dog-face'),
    k(5, 'Which joins two ideas correctly?', 'I like pap, but I do not like spinach.', ['I like pap but, I do not like spinach.', 'I like pap and but I do not like spinach.', 'But I like pap I do not like spinach.'], 'But sits between the two ideas.'),
  ],
};

export const UNITS_ENGLISH23: Unit[] = [U22, U23, U24, U25, U26, U27, U28, U29, U30, U31];
