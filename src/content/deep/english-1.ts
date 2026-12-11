// Deep course "english" (English Home Language, CAPS Gr 4-6), units 1-10:
// nouns, sentences, articles and determiners, pronouns, abstract/compound/collective nouns,
// prefixes and suffixes, story elements, reading stories, poems, instructions.
// The lesson language is English only, so the same English text fills both the `af` and `en` fields.
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';
import { cap } from './english-helpers';

const T = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: T(q),
  a: T(a),
  wrong: [T(w[0]), T(w[1]), T(w[2])],
  why: T(why),
  ...(pic ? { pic } : {}),
});
/** one page */
const pg = (title: string, text: string, extra: { pic?: string; fun?: string; diagram?: Diagram } = {}): Page => ({
  title: T(title),
  text: T(text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: T(extra.fun) } : {}),
  ...(extra.diagram ? { diagram: extra.diagram } : {}),
});
/** a diagram: svg and parts [id, x, y, name, info] */
const dg = (svg: string, parts: Array<[string, number, number, string, string]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: T(name), info: T(info) })),
});
const S = 'stroke="#333" stroke-width="2"';

// ───────────────────────── Unit 1: types of nouns ─────────────────────────

const TREE = `
<rect x="140" y="18" width="120" height="44" rx="10" fill="#ffe3a3" ${S}/>
<path d="M200 62 L110 108 M200 62 L290 108 M110 150 L65 208 M110 150 L165 208" fill="none" ${S}/>
<rect x="50" y="108" width="120" height="44" rx="10" fill="#cfe8f7" ${S}/>
<rect x="230" y="108" width="120" height="44" rx="10" fill="#f6c6d4" ${S}/>
<rect x="10" y="208" width="110" height="44" rx="10" fill="#d5ecc2" ${S}/>
<rect x="125" y="208" width="120" height="44" rx="10" fill="#e3d6f7" ${S}/>
<g fill="#333"><circle cx="290" cy="130" r="3"/><circle cx="305" cy="130" r="3"/><circle cx="320" cy="130" r="3"/></g>
`;

const U1: Unit = {
  id: 'english-nouns-types',
  title: B('Selfstandige naamwoorde: soorte', 'Types of nouns'),
  blurb: B('Wat is ŉ naamwoord? Gewone en eiename, telbare en ontelbare, enkelvoud en meervoud.', 'Common and proper, countable and uncountable, one and many: sort every noun you meet.'),
  pic: 'label',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Nouns: common, proper, countable and uncountable'),
    cap('L', 4, 1, 'Nouns: singular and plural forms'),
  ],
  pages: [
    pg(
      'What is a noun?',
      `A noun is a naming word. It names a person (teacher), an animal (zebra), a place (beach) or a thing (pencil).\n\nA word's job in the sentence decides what it is. In "We went for a swim", swim is a noun. In "We swim every day", swim is a verb. Ask yourself: is this word naming something?`,
      { pic: 'label', fun: 'Almost every sentence you say has at least one noun in it. Try saying one without!' },
    ),
    pg(
      'Common and proper nouns',
      `A common noun is a general name: girl, city, river, day. A proper noun is the special name of one particular person, place or thing, and it always begins with a capital letter: Lerato, Durban, Orange River, Monday, December.\n\nDays, months and names of places are proper nouns. Seasons (summer) and general words (town) are common nouns.`,
      { pic: 'world-map' },
    ),
    pg(
      'Countable and uncountable nouns',
      `Countable nouns can be counted: one chair, two chairs, ten chairs. Uncountable nouns cannot be counted one by one: water, rice, sand, music, furniture. We say "some rice" or "a bowl of rice", not "two rices".\n\nHere is a quick test: can you put a number in front of it? Two spoons: yes. Two sugars: no. Tap the diagram to see how the nouns sort.`,
      {
        pic: 'shopping-cart',
        diagram: dg(TREE, [
          ['noun', 200, 40, 'Noun', 'Every naming word. First we ask: is it a special name, or a general one?'],
          ['common', 110, 130, 'Common noun', 'A general name: boy, city, mountain. It has no capital letter unless it starts a sentence.'],
          ['proper', 290, 130, 'Proper noun', 'The name of one particular person, place, day or month: Sipho, Cape Town, Friday. It always has a capital letter.'],
          ['countable', 65, 230, 'Countable', 'Can be counted: one apple, two apples. It has a singular and a plural.'],
          ['uncountable', 185, 230, 'Uncountable', 'Cannot be counted one by one: water, flour, advice, music. We use "some" or "a bottle of".'],
        ]),
      },
    ),
    pg(
      'Making the plural',
      `Most nouns add -s: book, books. After s, x, ch or sh add -es: box, boxes; bus, buses. When a noun ends in a consonant plus y, change y to -ies: baby, babies. A vowel plus y just adds -s: key, keys.\n\nSome plurals are irregular: child, children; mouse, mice; man, men. A few do not change: sheep, fish. And scissors and trousers always look plural, even when you mean one thing: "The scissors are on the desk."`,
      { pic: 'books' },
    ),
    pg(
      'At the spaza shop',
      `Naledi's gogo gave her a list for the spaza shop in Soweto: bread, a tin of beans, two bottles of milk, sugar and a bar of soap. "Bring the change home," said Gogo.\n\nNaledi counted her coins on the way. At the shop, Mr Dlamini packed everything into a plastic bag. On Saturday, Naledi would go again.\n\nCan you find the proper nouns (Naledi, Gogo, Soweto, Mr Dlamini, Saturday) and the uncountable nouns (bread, milk, sugar, soap)`,
      { pic: 'convenience-store', fun: 'Many uncountable nouns can be counted by using a container word: a loaf of bread, a tin of beans, a bar of soap.' },
    ),
  ],
  asks: [
    k(1, `Which of these words is a noun?`, `teacher`, [`quickly`, `beautiful`, `under`], `A teacher is a person, so teacher names someone. The other words describe or show position.`),
    k(1, 'Which of these is a proper noun?', 'Kruger National Park', ['a big river near town', 'a herd of zebras', 'the tall mountain'], 'It is the name of one particular place, so it has capital letters.', 'lion'),
    k(1, `What is the plural of "book"?`, `books`, [`bookes`, `book's`, `bookies`], `Most nouns just add -s to make the plural.`, 'books'),
    k(1, `Which of these nouns is uncountable?`, `rice`, [`chair`, `spoon`, `apple`], `We cannot say "two rices". We count rice with a container word, such as two bowls of rice.`),
    k(2, `What is the plural of "box"?`, `boxes`, [`boxs`, `boxen`, `boxies`], `After x, s, ch and sh we add -es.`),
    k(2, `What is the plural of "baby"?`, `babies`, [`babys`, `babyes`, `babyies`], `A consonant (b) before the y means we change y to -ies.`),
    k(2, `Which sentence uses capital letters correctly?`, `On Monday, Lerato visited Durban.`, [`On monday, Lerato visited durban.`, `On Monday, lerato visited Durban.`, `on Monday, Lerato visited durban.`], `Days, names of people and names of places are proper nouns, and each starts with a capital letter.`),
    k(2, `What is the plural of "child"?`, `children`, [`childs`, `childes`, `childrens`], `Child is an irregular noun. Children is already plural, so it needs no extra s.`),
    k(2, `How many nouns are in the sentence "Sipho kicked the ball."?`, `Two`, [`One`, `Three`, `Four`], `Sipho (a person) and ball (a thing). Kicked is a verb and the is an article.`),
    k(2, 'Which word is a noun that names a place?', 'harbour', ['swimming', 'bravely', 'nearby'], 'A harbour is a place where boats stay.'),
    k(3, 'Which of these is a proper noun?', 'Thursday', ['holiday', 'weekend', 'afternoon'], 'The names of days of the week are proper nouns, so they begin with a capital letter.'),
    k(3, `What is the plural of "mouse"?`, `mice`, [`mouses`, `mices`, `meese`], `Mouse is an irregular noun. It changes its vowel sound in the plural.`),
    k(3, 'Which noun is NOT normally counted with numbers (we do not say "two ___s")?', 'furniture', ['bookshelf', 'cupboard', 'armchair'], 'Furniture is uncountable. We count the things in it: two tables, one sofa.'),
    k(3, 'Which noun looks plural even when it names one thing?', 'trousers', ['sweater', 'raincoat', 'blanket'], 'Trousers and scissors have two parts, so the word always ends in s.'),
    k(3, `Which sentence is correct?`, `The scissors are on the desk.`, [`The scissors is on the desk.`, `The scissors was on the desk.`, `The scissor are on the desk.`], `Scissors is always plural, so it takes the plural verb are.`),
    k(3, `What is the plural of "city"?`, `cities`, [`citys`, `cityes`, `citis`], `City ends in a consonant plus y, so y changes to -ies.`),
    k(4, `Which noun in this sentence is uncountable? "Naledi bought a loaf, a tin of beans and some sugar."`, `sugar`, [`loaf`, `tin`, `beans`], `We say a loaf, a tin and beans, but we cannot say "two sugars" in the same way.`, 'convenience-store'),
    k(4, `Which sentence has TWO proper nouns?`, `Thandi lives near Cape Town.`, [`The girl lives near the sea.`, `Thandi lives near a farm.`, `The girl lives in a city.`], `Thandi is a person's name and Cape Town is a place's name. The other sentences have at most one.`),
    k(4, `Which sentence is written correctly?`, `In July, we saw lions in Kruger National Park.`, [`In july, we saw Lions in Kruger National Park.`, `In July, we saw lions in kruger national park.`, `in July, we saw lions in Kruger National Park.`], `July and Kruger National Park are proper nouns, and the sentence starts with a capital. Lions is a common noun.`),
    k(4, `What is the plural of "sheep"?`, `sheep`, [`sheeps`, `sheepes`, `sheepen`], `A few nouns, such as sheep and fish, do not change in the plural.`),
    k(4, 'In "The town of Kimberley is famous for diamonds", why does Kimberley have a capital letter but town does not?', 'Kimberley names one particular place, but town is a general word.', ['Kimberley is a much longer word than town, so it gets a capital.', 'Kimberley comes near the middle of the sentence, so it is capitalised.', 'Names only get capital letters when they come after the word "of".'], 'Proper nouns name one particular thing and always have a capital letter; common nouns do not.', 'cityscape'),
    k(5, `In "We went for a swim", which word is a noun?`, `swim`, [`went`, `for`, `We`], `After the word "a", swim names an activity as a thing, so it is a noun. Went is a verb.`),
    k(5, `Which list contains ONLY uncountable nouns?`, `water, sand, music, rice`, [`water, sand, song, rice`, `milk, flour, apple, soup`, `oil, bread, tin, honey`], `Each wrong list hides a countable noun: song, apple or tin.`),
    k(5, 'Lungile wrote: "The childrens are playing in the park." What is the mistake?', 'Children is already plural, so it needs no -s.', ['Park needs a capital letter because it names a place.', 'Playing should be plays, because it is about a game.', 'Are should be is, because there is only one park.'], 'Child has an irregular plural, children. Adding -s again is a common mistake.'),
    k(5, `How many nouns are in "Thandi packed bread, apples and two bottles of water in a bag."?`, `Six`, [`Four`, `Five`, `Seven`], `Thandi, bread, apples, bottles, water and bag. Two is a number word and packed is a verb.`),
  ],
};

// ───────────────────────── Unit 2: sentences ─────────────────────────

const TRAIN = `
<path d="M20 190 H380" fill="none" ${S}/>
<g ${S}>
<rect x="20" y="105" width="62" height="70" rx="8" fill="#ffc48a"/>
<rect x="95" y="105" width="62" height="70" rx="8" fill="#cfe8f7"/>
<rect x="170" y="105" width="62" height="70" rx="8" fill="#d5ecc2"/>
<rect x="245" y="105" width="62" height="70" rx="8" fill="#fff0a8"/>
<rect x="320" y="105" width="62" height="70" rx="8" fill="#f6b8c6"/>
<path d="M82 140 H95 M157 140 H170 M232 140 H245 M307 140 H320" fill="none"/>
</g>
<g ${S} fill="#bbb"><circle cx="51" cy="188" r="9"/><circle cx="126" cy="188" r="9"/><circle cx="201" cy="188" r="9"/><circle cx="276" cy="188" r="9"/><circle cx="351" cy="188" r="9"/></g>
<path d="M30 95 V60 H50" fill="none" stroke="#999" stroke-width="5"/>
<circle cx="351" cy="140" r="7" fill="#333"/>
`;

const U2: Unit = {
  id: 'english-sentences-basics',
  title: B('Sinne: die basiese', 'Sentences and basic punctuation'),
  blurb: B('Wat maak ŉ sin ŉ sin? Hoofletters, leestekens en die vier soorte sinne.', 'What makes a sentence a sentence? Capital letters, end marks and four kinds of sentence.'),
  pic: 'memo',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Sentences: simple sentences, statements and questions'),
    cap('L', 4, 1, 'Punctuation: full stop, capital letters, question mark and exclamation mark'),
  ],
  pages: [
    pg(
      'What is a sentence?',
      `A sentence is a group of words that makes complete sense. It tells us who or what, and what happens. So every sentence needs a subject (who or what) and a verb (the action or state).\n\n"The dog barked." is a sentence: The dog is the subject and barked is the verb. "The big brown dog" is only a piece, because it does not say what the dog did.`,
      { pic: 'memo', fun: 'The shortest sentences in English have only one word, such as "Stop!" The subject "you" is understood.' },
    ),
    pg(
      'Capital letters and end marks',
      `Every sentence begins with a capital letter and ends with an end mark. Think of a train: the capital letter is the engine that pulls the sentence, and the end mark is the last carriage that tells us it has stopped.\n\nThe end marks are the full stop (.), the question mark (?) and the exclamation mark (!). Tap the parts of the train to learn what each does.`,
      {
        pic: 'locomotive',
        diagram: dg(TRAIN, [
          ['capital', 51, 140, 'Capital letter', 'The engine. It starts every sentence: "The dog barked." Proper nouns also get capital letters inside a sentence.'],
          ['subject', 126, 140, 'Subject', 'Who or what the sentence is about: "The dog".'],
          ['verb', 201, 140, 'Verb', 'What the subject does or is: "barked". A sentence needs a verb.'],
          ['rest', 276, 140, 'The rest', 'More detail, such as where, when or how: "at the postman".'],
          ['endmark', 351, 140, 'End mark', 'The last carriage. A full stop, question mark or exclamation mark shows the sentence is finished.'],
        ]),
      },
    ),
    pg(
      'Four kinds of sentence',
      `A statement tells us something and ends with a full stop: "Cape Town is by the sea."\n\nA question asks something and ends with a question mark: "Is Cape Town by the sea?"\n\nA command tells someone to do something and usually ends with a full stop: "Visit Cape Town." An exclamation shows strong feeling and ends with an exclamation mark: "What a lovely view!"`,
      { pic: 'red-question-mark' },
    ),
    pg(
      'Fragments and word order',
      `A fragment is a piece of a sentence that does not make complete sense on its own: "Running down the road" or "Because it was raining". We can mend a fragment by adding the missing part: "Running down the road, Sipho fell."\n\nWord order matters too. "Sipho kicked the ball" makes sense; "Kicked ball the Sipho" does not. The subject usually comes first, then the verb.`,
      { pic: 'soccer-ball' },
    ),
    pg(
      'A school trip',
      `Read this: we went to the museum. It was cold. Sipho wore his jersey. Then a guide asked, "Who can name a dinosaur?" Everyone shouted, "Me!"\n\nNotice how each sentence starts with a capital and ends with the right mark. The question needs a question mark. A shout needs an exclamation mark. Without the marks, the story would run together like one very long breath.`,
      { pic: 'school' },
    ),
  ],
  asks: [
    k(1, `Which is a complete sentence?`, `The dog barked.`, [`The big brown dog`, `Running down the road`, `Under the table`], `Only "The dog barked." has a subject (the dog) and a verb (barked) and makes complete sense.`),
    k(1, `Which mark ends a question?`, `?`, [`.`, `!`, `,`], `A question ends with a question mark.`),
    k(1, 'What must the first word of every sentence start with?', 'A capital letter', ['A comma and a space', 'A full stop', 'A question mark'], 'A capital letter shows where a new sentence begins.'),
    k(1, `Which sentence is a command?`, `Close the door.`, [`The door is closed.`, `Is the door closed?`, `What a heavy door!`], `A command tells someone to do something.`),
    k(2, `Which sentence is a question?`, `Where is my bag?`, [`My bag is here.`, `Look for my bag.`, `What a big bag!`], `It asks something, so it is a question and ends with a question mark.`),
    k(2, `Which sentence is an exclamation?`, `What a fantastic goal!`, [`Did you see that goal?`, `He scored a goal.`, `Watch the goal.`], `An exclamation shows strong feeling and ends with an exclamation mark.`),
    k(2, 'Which group of words is NOT a sentence?', 'Walking to school every day', ['Thabo walks to school every day.', 'We walk to school together.', 'Walk with me to school.'], 'The first group has no subject, and it does not say who is walking.'),
    k(2, `Which sentence is a statement?`, `Cape Town is by the sea.`, [`Is Cape Town by the sea?`, `Visit Cape Town.`, `How lovely Cape Town is!`], `A statement just tells us something.`),
    k(2, `Put the words in order: "the / kicked / Sipho / ball / the"`, `Sipho kicked the ball.`, [`Kicked Sipho ball the the.`, `The Sipho kicked ball the.`, `Ball the kicked Sipho the.`], `The subject (Sipho) comes first, then the verb (kicked), then what he kicked.`),
    k(2, 'What does a sentence need to make complete sense?', 'A subject and a verb', ['Three adjectives or more', 'A question mark at the end', 'Two commas inside it'], 'Without a subject and verb we only have a fragment.'),
    k(3, `Which statement is written correctly?`, `Our school has a big field.`, [`our school has a big field.`, `Our school has a big field`, `Our School has a big field.`], `It begins with a capital letter, ends with a full stop and has no extra capital.`),
    k(3, 'Which group of words is a fragment?', 'Because it was raining', ['It was raining hard.', 'The rain fell all afternoon.', 'Stay inside the house.'], '"Because it was raining" leaves us waiting for the rest of the idea.'),
    k(3, `Which word is the verb in "Lerato sings loudly."?`, `sings`, [`Lerato`, `loudly`, `Lerato sings`], `Sings is the action. Lerato is the subject.`),
    k(3, `Which of these is a complete sentence, even though it has only one word?`, `Stop!`, [`Quickly`, `Beside the gate`, `Many children`], `A one-word command is a sentence: the subject "you" is understood.`),
    k(3, `Which question is written correctly?`, `What time is it?`, [`what time is it?`, `What time is it.`, `what time is it`], `It needs a capital letter at the start and a question mark at the end.`),
    k(3, `"Pass the salt, please." What kind of sentence is this?`, `A command`, [`A question`, `An exclamation`, `A fragment`], `It tells (politely) someone to do something.`),
    k(4, `Which is punctuated correctly?`, `We went to the museum. It was cold. Sipho wore his jersey.`, [`We went to the museum it was cold. Sipho wore his jersey.`, `We went to the museum. it was cold. Sipho wore his jersey.`, `We went to the museum. It was cold, Sipho wore his jersey.`], `Each complete thought needs a capital letter at the start and an end mark at the end.`, 'school'),
    k(4, 'How many sentences are in this? "Run! The bus is coming. Are you ready?"', 'Three sentences', ['Four sentences', 'Two sentences', 'One sentence only'], 'Run! is a command, The bus is coming. is a statement and Are you ready? is a question.'),
    k(4, 'Which sentence is a statement even though it contains the word "why"?', 'I do not know why the bus is late.', ['Why is the bus always late on Mondays?', 'Tell me why the bus is late.', 'Why on earth is the bus so late!'], 'It does not ask the reader anything. It tells us what the speaker does not know.'),
    k(4, `Which sentence has its words in the right order?`, `The little girl planted a tree.`, [`The little planted girl a tree.`, `Girl the little tree a planted.`, `Planted the little a tree girl.`], `The subject (the little girl) comes first, then the verb, then the object.`),
    k(4, 'Gugu wrote: "Where are my shoes." What should she change?', 'Change the full stop to a question mark.', ['Add a comma after the word Where and after shoes.', 'Start the sentence with a small letter instead.', 'Change shoes to shoe, because she lost only one.'], 'Where are my shoes is a question, so it needs a question mark.'),
    k(4, 'Sipho says, "Close the window." Tebogo says, "Why is the window open?" Which kinds of sentence are these?', 'Sipho gave a command; Tebogo asked a question.', ['Sipho asked a question; Tebogo gave a command.', 'Both made statements about the window.', 'Both of them gave commands to the class.'], 'Sipho tells someone to do something; Tebogo asks why.'),
    k(5, 'Which group of words is ONE complete sentence?', 'When the rain stopped, we played outside.', ['When the rain stopped in the afternoon', 'Playing outside after the rain had stopped.', 'The rain stopped, and then, finally.'], 'The first part, "When the rain stopped", is a fragment, but with "we played outside" the idea is complete.'),
    k(5, `Which pair of sentences is punctuated correctly?`, `Look out! A snake is on the path.`, [`Look out. a snake is on the path!`, `Look out! a snake is on the path.`, `Look out, A snake is on the path.`], `Each sentence starts with a capital letter and ends with a suitable mark. Look out! is a shout.`),
    k(5, `Which choice mends the fragment "Under the old bridge" into a complete sentence?`, `Under the old bridge lives a frog.`, [`Under the old bridge and the river.`, `Under the old bridge, very old.`, `Under the old bridge near.`], `Only the first one adds a verb (lives) and tells us who or what is under the bridge.`),
    k(5, `Which of these is a statement, a question, a command and an exclamation, in that order?`, `The sun is out. Is it warm? Wear your hat. How hot it is!`, [`Is it warm? The sun is out. Wear your hat. How hot it is!`, `The sun is out. Wear your hat. Is it warm? How hot it is!`, `How hot it is! The sun is out. Is it warm? Wear your hat.`], `Only the first group follows the order in the question.`),
  ],
};

// ───────────────────────── Unit 3: articles and determiners ─────────────────────────

const NEARFAR = `
<rect x="0" y="238" width="400" height="62" fill="#d5ecc2"/>
<path d="M0 238 H400" fill="none" ${S}/>
<circle cx="50" cy="112" r="17" fill="#ffd9b3" ${S}/>
<rect x="36" y="130" width="28" height="60" rx="8" fill="#8ec5f0" ${S}/>
<path d="M44 190 V236 M56 190 V236" fill="none" ${S}/>
<path d="M64 145 L100 130" fill="none" ${S}/>
<circle cx="125" cy="85" r="13" fill="#f28b82" ${S}/>
<circle cx="330" cy="105" r="8" fill="#f28b82" ${S}/>
<circle cx="120" cy="205" r="13" fill="#fbc65c" ${S}/>
<circle cx="150" cy="205" r="13" fill="#fbc65c" ${S}/>
<circle cx="320" cy="215" r="8" fill="#fbc65c" ${S}/>
<circle cx="345" cy="215" r="8" fill="#fbc65c" ${S}/>
<path d="M200 60 V230" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="6 6"/>
`;

const U3: Unit = {
  id: 'english-articles-determiners',
  title: B('Lidwoorde en bepalers', 'Articles and determiners'),
  blurb: B('A, an, the, this, that, much, many, few: klein woordjies met groot werk.', 'A, an, the, this, that, much, many, few: small words that do big jobs.'),
  pic: 'shopping-bags',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Articles: a, an and the'),
    cap('L', 5, 1, 'Determiners and articles'),
    cap('L', 5, 4, 'Definite and indefinite articles'),
  ],
  pages: [
    pg(
      'A, an and the',
      `The words a, an and the are called articles. They come before a noun.\n\n"A" and "an" mean any one: a dog, an egg. We use "an" before a vowel SOUND (a, e, i, o, u) and "a" before a consonant sound. So we say "an hour" (the h is silent) and "an honest girl", but "a university" and "a uniform" (they start with a "yoo" sound).\n\n"The" points to a particular thing both people know about: "The dog next door barks."`,
      { pic: 'shopping-bags', fun: 'The letter decides nothing: it is the first SOUND that counts. That is why we say "an MP3 player" and "a one-rand coin".' },
    ),
    pg(
      'This, that, these, those',
      `These words show whether something is near or far, and whether there is one or more than one.\n\nNear: this (one) and these (more than one). Far: that (one) and those (more than one).\n\n"This apple in my hand is red." "That apple on the tree is green." "These apples here are sweet." "Those apples over there are sour." Tap the picture to see how it works.`,
      {
        pic: 'red-apple',
        diagram: dg(NEARFAR, [
          ['this', 125, 85, 'This', 'One thing that is near the speaker: "This ball is mine."'],
          ['that', 330, 105, 'That', 'One thing that is far from the speaker: "That ball is yours."'],
          ['these', 135, 205, 'These', 'Two or more things that are near: "These balls are mine."'],
          ['those', 332, 215, 'Those', 'Two or more things that are far away: "Those balls are over there."'],
          ['child', 50, 112, 'The speaker', 'Near or far always depends on where the speaker stands.'],
        ]),
      },
    ),
    pg(
      'How much? How many?',
      `Quantity words tell us how much or how many.\n\nWith countable nouns use many, few and fewer: many books, few chairs, fewer learners.\n\nWith uncountable nouns use much, little and less: much water, little time, less sugar.\n\nA lot of, some and enough work with both. "Few" and "little" mean "not much". "Some" is for statements ("I have some sweets") and "any" for questions and negatives ("Do you have any sweets?" "I don't have any.")`,
      { pic: 'balance-scale' },
    ),
    pg(
      'Each, every, both and neither',
      `"Each" and "every" are used with one thing at a time, so the noun and the verb stay singular: "Every learner has a book." "Each of the girls is ready."\n\n"Both" means two together: "Both boys are tired." "Neither" means not one and not the other: "Neither answer is right." "Either" means one or the other: "Either road leads to town."`,
      { pic: 'two-hearts' },
    ),
    pg(
      'At the market',
      `On Saturday, Grandpa and Palesa went to the market in Gqeberha. "These tomatoes are cheap," said Palesa, holding one up. "Those oranges over there look juicier," said Grandpa.\n\n"How many do you want?" asked the seller. "Not many," said Grandpa, "just a few. We have little room in the bag."\n\nIn the end they bought an orange, some tomatoes and a loaf of bread. Every coin counted.`,
      { pic: 'tomato' },
    ),
  ],
  asks: [
    k(1, `Which word fits? "I ate ___ orange."`, `an`, [`a`, `these`, `those`], `Orange begins with a vowel sound, so we use "an".`),
    k(1, `Which word fits? "I saw ___ banana."`, `a`, [`an`, `these`, `much`], `Banana begins with a consonant sound, so we use "a".`),
    k(1, `Which word points to many things that are near you?`, `these`, [`this`, `that`, `those`], `"These" is for more than one thing that is near.`),
    k(1, `Which word points to ONE thing that is far away?`, `that`, [`this`, `these`, `those`], `"That" is for one thing that is far.`),
    k(2, `Which word fits? "We waited for ___ hour."`, `an`, [`a`, `these`, `those`], `The h in hour is silent, so the word starts with a vowel sound: "an hour".`),
    k(2, 'Which phrase is correct?', 'an umbrella', ['a umbrella', 'an cupboard', 'a hour'], 'Umbrella starts with a vowel sound; book starts with a consonant; hour starts with a vowel sound.'),
    k(2, `Which word fits? "How ___ water is in the jug?"`, `much`, [`many`, `few`, `these`], `Water is uncountable, so we use "much".`),
    k(2, `Which word fits? "How ___ chairs are in the room?"`, `many`, [`much`, `little`, `less`], `Chairs can be counted, so we use "many".`),
    k(2, 'Which word fits? "There is ___ sugar left, almost none."', 'little', ['a few', 'many', 'several'], 'Sugar is uncountable, and "little" means "hardly any".'),
    k(2, `Which word fits? "I have ___ friends here, only two."`, `few`, [`little`, `much`, `less`], `Friends can be counted, so we use "few".`),
    k(3, 'Which phrase is correct?', 'an honest answer', ['a honest answer', 'an house by the road', 'a apple for lunch'], 'Honest starts with a silent h, so we hear a vowel sound: "an honest answer".'),
    k(3, `Which phrase is correct?`, `a uniform`, [`an uniform`, `an cup`, `a umbrella`], `Uniform starts with a "yoo" sound, which is a consonant sound, so we say "a uniform".`),
    k(3, 'Which sentence is correct?', 'There are fewer learners in class today.', ['There are less learners in class today.', 'There is fewer learners in the class today.', 'There are much learners in class today.'], 'Learners can be counted, so we use "fewer".'),
    k(3, `Which word fits? "___ apples in my hand are red."`, `These`, [`This`, `That`, `Those`], `The apples are in my hand, so they are near and there is more than one: "These".`),
    k(3, `A boy points to a bus far down the road. What does he say?`, `That is my bus.`, [`This is my bus.`, `These is my bus.`, `Those is my bus.`], `One thing that is far away needs "that".`),
    k(3, `Which word fits? "I do not have ___ sweets."`, `any`, [`some`, `a`, `an`], `After a negative ("do not have") we use "any".`),
    k(4, `Which sentence is correct?`, `Every child in Grade 4 has a book.`, [`Every children in Grade 4 has a book.`, `Every child in Grade 4 have a book.`, `Every children in Grade 4 have a book.`], `"Every" goes with a singular noun and a singular verb.`),
    k(4, 'Which word fits? "___ of the two answers is right: they are both wrong."', 'Neither', ['Several', 'Either', 'Both'], 'Neither means "not the one and not the other".'),
    k(4, `"Lerato has a dog and a cat. ___ dog is brown." Which word fits?`, `The`, [`A`, `An`, `Many`], `We already know which dog we mean, so we use "the".`),
    k(4, `Which word is wrong in this sentence? "How many water do you drink each day?"`, `many`, [`How`, `drink`, `day`], `Water is uncountable, so it needs "much".`),
    k(4, 'Which sentence is correct?', 'Look at those stars far up in the sky.', ['Look at this stars far up in the sky.', 'Look at that stars far up in the night sky.', 'Look at a stars far up in the sky.'], 'Stars is plural and far away, so we need "those".'),
    k(5, `Which sentence uses a, an and the correctly?`, `An hour ago, I saw a zebra in the Karoo.`, [`A hour ago, I saw an zebra in the Karoo.`, `An hour ago, I saw an zebra in Karoo.`, `A hour ago, I saw a zebra in the Karoo.`], `Hour starts with a vowel sound (an) and zebra with a consonant sound (a). The wrong choices contain "a hour" or "an zebra".`),
    k(5, `Which pair fits? "There are ___ cars on the road at night and ___ noise."`, `fewer ... less`, [`less ... fewer`, `fewer ... fewer`, `less ... less`], `Cars are countable (fewer); noise is uncountable (less).`),
    k(5, `Which sentence has a mistake?`, `That books on the shelf are mine.`, [`Those books on the shelf are mine.`, `This book on the desk is mine.`, `These books in my hand are mine.`], `Books is plural, so "that" must change to "those" (or "these").`),
    k(5, 'Which sentence uses "any" correctly?', 'Do you have any oranges?', ['I bought any oranges today.', 'We ate any oranges at lunch.', 'She has any oranges left.'], '"Any" is used in questions and negatives. The other sentences are statements, so they need "some".'),
  ],
};

// ───────────────────────── Unit 4: pronouns ─────────────────────────

const PRON = `
<rect x="145" y="115" width="110" height="70" rx="12" fill="#ffe3a3" ${S}/>
<g fill="none" ${S}><path d="M170 115 L100 62 M230 115 L300 62 M170 185 L100 238 M230 185 L300 238"/></g>
<rect x="20" y="20" width="130" height="46" rx="10" fill="#cfe8f7" ${S}/>
<rect x="250" y="20" width="130" height="46" rx="10" fill="#f6c6d4" ${S}/>
<rect x="20" y="236" width="130" height="46" rx="10" fill="#d5ecc2" ${S}/>
<rect x="250" y="236" width="130" height="46" rx="10" fill="#e3d6f7" ${S}/>
`;

const U4: Unit = {
  id: 'english-pronouns-basic',
  title: B('Voornaamwoorde', 'Pronouns: personal, possessive and reflexive'),
  blurb: B('Hy, haar, myne, myself: kort woordjies wat vir naamwoorde instaan.', 'He, her, mine, myself: little words that stand in for nouns.'),
  pic: 'speech-balloon',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Pronouns: personal, possessive and demonstrative'),
    cap('L', 4, 3, 'Pronouns: reflexive'),
  ],
  pages: [
    pg(
      'Words that stand in for nouns',
      `A pronoun takes the place of a noun. Compare these:\n\n"Thandi has a dog. Thandi's dog is called Rex. Thandi takes the dog to the park."\n"Thandi has a dog called Rex. She takes him to the park."\n\nThe second version is smoother. She stands for Thandi and him stands for Rex. Pronouns stop us repeating nouns again and again.`,
      { pic: 'speech-balloon' },
    ),
    pg(
      'Subject and object pronouns',
      `Personal pronouns change their shape depending on their job.\n\nSubject (does the action): I, you, he, she, it, we, they. "She kicked the ball."\n\nObject (receives the action): me, you, him, her, it, us, them. "Sipho kicked it to her."\n\nHere is a tip: with two people, test each one alone. "Thandi and (I / me) went home." Say "I went home", so it is "Thandi and I". Tap the diagram to see all the forms of "Thandi".`,
      {
        pic: 'busts-in-silhouette',
        diagram: dg(PRON, [
          ['noun', 200, 150, 'The noun: Thandi', 'The name that the pronouns stand in for. Which pronoun we choose depends on the job in the sentence.'],
          ['subject', 85, 43, 'Subject: she', 'Does the action: "She likes maths." Others: I, you, he, it, we, they.'],
          ['object', 315, 43, 'Object: her', 'Receives the action: "Sipho helped her." Others: me, you, him, it, us, them.'],
          ['possessive', 85, 259, 'Possessive: hers', 'Shows ownership and stands alone: "The bag is hers." Others: mine, yours, his, ours, theirs.'],
          ['reflexive', 315, 259, 'Reflexive: herself', 'The doer and the receiver are the same person: "She taught herself." Others: myself, himself, ourselves, themselves.'],
        ]),
      },
    ),
    pg(
      'Mine, yours, hers',
      `Possessive pronouns show who owns something, and they stand on their own: mine, yours, his, hers, ours, theirs.\n\n"That bag is mine." "The red one is hers." We do NOT write an apostrophe: not "her's" or "their's".\n\nDo not mix them up with my, your, her and their, which come before a noun: "my bag", "her book".`,
      { pic: 'backpack' },
    ),
    pg(
      'Myself and themselves',
      `A reflexive pronoun is used when the person who does the action is also the person who receives it: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.\n\n"I cut myself." "The children made themselves a snack." "We taught ourselves to swim."\n\nTake care: the forms "hisself" and "theirselves" do not exist in standard English. Say "himself" and "themselves".`,
      { pic: 'person-swimming' },
    ),
  ],
  asks: [
    k(1, `Which word is a pronoun?`, `she`, [`girl`, `run`, `table`], `She takes the place of a noun, for example Thandi.`),
    k(1, `Which pronoun can replace "Sipho" in "Sipho is tall"?`, `He`, [`She`, `They`, `It`], `Sipho is a boy, so we use "he".`),
    k(1, 'Which pronoun can replace "the cats" in "The cats sleep all day"?', 'They', ['Them', 'She', 'He'], 'The cats is plural, so "they" replaces it.'),
    k(1, 'Which pronoun can replace "Mrs Naidoo" in "Mrs Naidoo is kind"?', 'She', ['He', 'They', 'It'], 'Mrs Naidoo is one woman, so we use "she".'),
    k(2, `Which word fits? "Thandi and ___ went home."`, `I`, [`me`, `myself`, `mine`], `Test it alone: "I went home". "I" is the subject.`),
    k(2, `Which word fits? "The teacher gave the book to ___." (Lerato)`, `her`, [`she`, `hers`, `herself`], `"Her" is the object form: the book goes to her.`),
    k(2, `Which word fits? "That bag is ___." (It belongs to me.)`, `mine`, [`me`, `my`, `myself`], `A possessive pronoun that stands alone is "mine".`),
    k(2, `Which word replaces "the boys" in "I saw the boys"?`, `them`, [`they`, `their`, `him`], `The boys are the object here and are plural: "them".`),
    k(2, `Which word fits? "We taught ___ to swim."`, `ourselves`, [`ourself`, `ours`, `themselves`], `The same people do and receive the action, so we need the reflexive "ourselves".`),
    k(2, `Which word is a possessive pronoun?`, `hers`, [`she`, `them`, `herself`], `Hers shows ownership and stands alone: "The coat is hers."`),
    k(3, `Which sentence is correct?`, `He and I like pizza.`, [`Him and me like pizza.`, `Me and him like pizza.`, `Him and I like pizza.`], `"He" and "I" are subjects: "He likes pizza. I like pizza."`),
    k(3, `Which word fits? "The prize was given to Sipho and ___."`, `me`, [`I`, `myself`, `mine`], `Test it alone: "The prize was given to me." After "to" we need the object form.`),
    k(3, 'Which word is a reflexive pronoun?', 'themselves', ['everything', 'everybody', 'theirs'], 'Reflexive pronouns end in -self or -selves.'),
    k(3, `Which word fits? "These shoes are ___, not yours." (They belong to Zinhle.)`, `hers`, [`her`, `she`, `herself`], `The pronoun stands alone with no noun after it, so it is "hers".`),
    k(3, `Which sentence is correct?`, `The children made themselves a snack.`, [`The children made theirselves a snack.`, `The children made themself a snack.`, `The children made hisself a snack.`], `The correct reflexive form for "they" is "themselves".`),
    k(3, `Which word is an OBJECT pronoun in "Zinhle gave me a book"?`, `me`, [`Zinhle`, `gave`, `book`], `"Me" receives the action. Zinhle is a noun, gave is a verb and book is a noun.`),
    k(4, `Which pair of sentences is the smoothest and correct?`, `Sipho found a coin. He showed it to his mother.`, [`Sipho found a coin. He showed him to his mother.`, `Sipho found a coin. Him showed it to his mother.`, `Sipho found a coin. He showed it to him mother.`], `"He" stands for Sipho (subject) and "it" stands for the coin (object).`),
    k(4, `Which sentence has a mistake?`, `Me and Thabo went to the shop.`, [`Thabo and I went to the shop.`, `Thabo and she went to the shop.`, `We went to the shop.`], `"Me" cannot be the subject. We say "Thabo and I".`),
    k(4, `Which sentence is correct?`, `The idea was theirs.`, [`The idea was their.`, `The idea was them.`, `The idea was theirselves.`], `Possessive pronouns that stand alone are mine, yours, his, hers, ours and theirs.`),
    k(4, `Which sentence uses a reflexive pronoun correctly?`, `I cut myself while cooking.`, [`I cut me while cooking.`, `I cut mine while cooking.`, `I cut myselves while cooking.`], `The same person cuts and is cut, so "myself" is right.`),
    k(4, `How many pronouns are in "We told them that it was ours."?`, `Four`, [`Two`, `Three`, `Five`], `We, them, it and ours. "That" joins the two parts, but it is not a pronoun here.`),
    k(5, `"Lerato told Thandi that she was late." Why can this sentence be confusing?`, `She could mean Lerato or Thandi.`, [`Told is the wrong verb.`, `Late needs a capital letter.`, `Pronouns can never be used with names.`], `A pronoun must clearly stand for one noun. Here two girls could be "she".`),
    k(5, `Which list has ONLY object pronouns?`, `me, him, us, them`, [`me, he, us, them`, `I, him, us, them`, `me, him, we, them`], `Each wrong list hides a subject pronoun: he, I or we.`),
    k(5, 'Which sentence uses both a possessive and a reflexive pronoun correctly?', 'That cup is mine, so I will fill it myself.', ['That cup is me, so I will fill it myself.', 'That cup is mine, so I will fill it me again.', 'That cup is my, so I will fill it mine.'], 'Mine stands alone to show ownership; myself shows that I do the filling.'),
    k(5, `Which version flows best?`, `Thandi has a dog called Rex. She takes him to the park.`, [`Thandi has a dog called Rex. She takes her to the park.`, `Thandi has a dog called Rex. Her takes him to the park.`, `Thandi has a dog called Rex. Him takes she to the park.`], `She (subject) stands for Thandi and him (object) stands for Rex.`),
  ],
};

// ───────────────────────── Unit 5: abstract, concrete, compound and collective nouns ─────────────────────────

const BUILD = `
<rect x="25" y="70" width="130" height="64" rx="12" fill="#ffe3a3" ${S}/>
<rect x="245" y="70" width="130" height="64" rx="12" fill="#d5ecc2" ${S}/>
<path d="M200 88 V116 M186 102 H214" fill="none" stroke-width="5" stroke="#333"/>
<path d="M200 150 V190 M184 176 L200 192 L216 176" fill="none" ${S}/>
<rect x="45" y="205" width="310" height="70" rx="14" fill="#cfe8f7" ${S}/>
<path d="M200 205 V275" fill="none" stroke="#333" stroke-width="2" stroke-dasharray="5 5"/>
`;

const U5: Unit = {
  id: 'english-nouns-abstract-compound',
  title: B('Abstrakte, konkrete, saamgestelde en versamelnaamwoorde', 'Abstract, concrete, compound and collective nouns'),
  blurb: B('ŉ Swerm bye, ŉ trop leeus, ŉ reënboog en moed: noem die dinge wat jy nie kan raak nie.', 'A swarm of bees, a pride of lions, a rainbow and courage: name what you can and cannot touch.'),
  pic: 'lion',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Nouns: abstract, concrete and compound'),
    cap('L', 4, 3, 'Nouns: collective nouns'),
    cap('L', 5, 2, 'Nouns: collective and abstract nouns'),
  ],
  pages: [
    pg(
      'Concrete or abstract?',
      `A concrete noun names something you can see, hear, smell, taste or touch with your senses: tree, taxi, thunder, bread.\n\nAn abstract noun names an idea, feeling or quality that you cannot touch: love, courage, honesty, freedom, fear, friendship.\n\nQuick test: could you put it in a bag? A stone, yes. Bravery, no!`,
      { pic: 'thinking-face', fun: 'Many abstract nouns are built from adjectives or verbs: brave becomes bravery, kind becomes kindness, free becomes freedom.' },
    ),
    pg(
      'Compound nouns',
      `A compound noun is made when two words join to make one new noun: sun + flower = sunflower; foot + ball = football; tooth + brush = toothbrush; rain + bow = rainbow.\n\nThe new word often has its own meaning. A butterfly is not a butter that flies! Tap the picture to see how two words build one.`,
      {
        pic: 'rainbow',
        diagram: dg(BUILD, [
          ['first', 90, 102, 'First word', 'The first small word, for example "sun".'],
          ['plus', 200, 102, 'Joined together', 'Two nouns join to make a brand new noun.'],
          ['second', 310, 102, 'Second word', 'The second small word, for example "flower".'],
          ['compound', 200, 240, 'Compound noun', 'The new word, "sunflower", names a plant with a big yellow head. It is usually written as one word.'],
        ]),
      },
    ),
    pg(
      'Collective nouns',
      `A collective noun names a group of animals, people or things as one: a pride of lions, a herd of elephants, a swarm of bees, a flock of birds, a pod of dolphins, a team of players, a bunch of keys.\n\nWe use a singular verb when we think of the group as one: "The herd is crossing the river."`,
      { pic: 'elephant' },
    ),
    pg(
      'A bar of soap',
      `Uncountable nouns cannot be counted, so we count them with a container or measure word: a loaf of bread, a bar of soap, a bottle of milk, a tin of beans, a bag of rice, a glass of water.\n\nThese words are called classifiers. They let us say how much without changing the noun: we say "two loaves of bread", not "two breads".`,
      { pic: 'bread' },
    ),
    pg(
      'Game-reserve diary',
      `Saturday. We drove into the reserve before sunrise. First we saw a herd of buffalo drinking at the river. Dad stopped the car when a pride of lions crossed the road, and my sister held her breath. Above us, a flock of birds flew in a V-shape.\n\nI felt wonder and a little fear. When we got back, Gran gave us a bar of chocolate each.\n\nWhich nouns are concrete? Which are abstract (wonder, fear)?`,
      { pic: 'camera' },
    ),
  ],
  asks: [
    k(1, `Which noun is concrete?`, `tree`, [`love`, `honesty`, `fear`], `You can see and touch a tree. The others are feelings or qualities.`),
    k(1, 'Which noun is abstract?', 'kindness', ['bicycle', 'sandwich', 'blanket'], 'You cannot touch kindness. It is a quality.'),
    k(1, `A group of lions is called a ___.`, `pride`, [`herd`, `flock`, `swarm`], `We say a pride of lions.`),
    k(1, `Which word is a compound noun?`, `rainbow`, [`running`, `quickly`, `happy`], `Rainbow is made of rain + bow.`),
    k(2, `A ___ of bees`, `swarm`, [`herd`, `pride`, `pod`], `We say a swarm of bees.`),
    k(2, `A ___ of elephants`, `herd`, [`flock`, `swarm`, `pride`], `We say a herd of elephants.`),
    k(2, `Which compound noun do you get from "sun" and "flower"?`, `sunflower`, [`flowersun`, `sunflowering`, `sunny flower`], `The two nouns join in this order to make sunflower.`),
    k(2, 'Which word names something you CANNOT touch?', 'courage', ['bridge', 'cloud', 'mountain'], 'Courage is an abstract noun, a quality inside a person.'),
    k(2, `Which collective noun fits? "a ___ of keys"`, `bunch`, [`pride`, `pod`, `swarm`], `We say a bunch of keys.`),
    k(2, `Which classifier fits? "a ___ of bread"`, `loaf`, [`bar`, `pod`, `herd`], `Bread is counted by the loaf.`),
    k(3, 'Which sentence has an abstract noun?', 'Her bravery saved the child.', ['The strong dog saved the child.', 'The river near us is deep.', 'The teacher saved a seat for us.'], 'Bravery is a quality, so it is abstract.'),
    k(3, 'Which pair are BOTH concrete nouns?', 'bucket, hill', ['hope, mountain', 'bucket, kindness', 'fear, courage'], 'A bucket and a hill can be seen and touched. Hope and joy are feelings.'),
    k(3, `A group of whales or dolphins is called a ___.`, `pod`, [`pride`, `flock`, `swarm`], `We say a pod of dolphins.`),
    k(3, 'Which of these is NOT a compound noun?', 'beautiful', ['toothbrush', 'sunshine', 'raincoat'], 'Beautiful is an adjective. The others are two nouns joined together.'),
    k(3, `Which noun fits? "a bar of ___"`, `soap`, [`milk`, `rice`, `bread`], `We say a bar of soap.`),
    k(3, `Which noun in "The children showed their joy at the party in the hall." is abstract?`, `joy`, [`children`, `party`, `hall`], `Joy is a feeling. Children, party and hall are concrete.`),
    k(4, `Which sentence uses a collective noun correctly?`, `A pride of lions rested under the tree.`, [`A pride of zebras rested under the tree.`, `A swarm of lions rested under the tree.`, `A herd of bees rested under the tree.`], `Pride goes with lions, swarm with bees and herd with grazing animals such as zebras.`),
    k(4, 'Why is "friendship" an abstract noun?', 'It names a relationship that we cannot touch.', ['It is a long word that has many letters in it.', 'It names a person who is your closest friend.', 'It ends in -ship, and that makes it a verb.'], 'Abstract nouns name ideas, feelings and qualities.'),
    k(4, 'Which group of words are ALL compound nouns?', 'toothpaste, sunrise, classroom', ['toothpaste, sunny, classroom', 'sunrise, quickly, classroom', 'toothpaste, sunrise, friendship'], 'Each wrong group hides a word that is not made of two nouns: sunny, quickly or kindness.'),
    k(4, `Which sentence is correct?`, `We saw a herd of buffalo and a pride of lions.`, [`We saw a pride of buffalo and a herd of lions.`, `We saw a swarm of buffalo and a pride of lions.`, `We saw a herd of buffalo and a flock of lions.`], `Buffalo form a herd; lions form a pride.`, 'lion'),
    k(4, `Which sentence uses classifiers correctly?`, `She bought a loaf of bread and a bar of soap.`, [`She bought a bar of bread and a loaf of soap.`, `She bought a pride of bread and a bar of soap.`, `She bought a loaf of bread and a herd of soap.`], `A loaf goes with bread and a bar goes with soap.`),
    k(5, `Which sentence has TWO abstract nouns?`, `Her honesty showed great courage.`, [`The honest girl lifted the heavy box.`, `His hat and shoe were new.`, `The tall boy kicked the ball.`], `Honesty and courage are both qualities. The other sentences have only concrete nouns.`),
    k(5, 'In "Fear made him freeze", what kind of noun is "fear"?', 'An abstract noun used as the subject', ['A concrete noun used as the subject', 'A collective noun used as the subject', 'A compound noun used as the object'], 'Fear is a feeling, so it is abstract, and it does the action as the subject.'),
    k(5, `Which word is the odd one out?`, `bravery`, [`bucket`, `bridge`, `bicycle`], `Bravery is abstract; the other three are concrete.`),
    k(5, `Which pair of words joins to make a real compound noun?`, `butter + fly`, [`sun + door`, `book + water`, `tooth + rain`], `Butterfly is a real word. The other pairs do not make a word we use.`),
  ],
};

// ───────────────────────── Unit 6: prefixes, roots and suffixes ─────────────────────────

const BRICKS = `
<rect x="15" y="85" width="115" height="70" rx="10" fill="#cfe8f7" ${S}/>
<rect x="135" y="85" width="135" height="70" rx="10" fill="#d5ecc2" ${S}/>
<rect x="275" y="85" width="110" height="70" rx="10" fill="#fff0a8" ${S}/>
<path d="M72 160 V198 M200 160 V198 M330 160 V198" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="5 5"/>
<rect x="15" y="200" width="370" height="70" rx="14" fill="#f3f3f3" ${S}/>
`;

const U6: Unit = {
  id: 'english-prefixes-suffixes',
  title: B('Voorvoegsels, stamme en agtervoegsels', 'Prefixes, roots and suffixes'),
  blurb: B('Breek lang woorde in bousteentjies en ontdek wat hulle beteken.', 'Break long words into bricks and work out what they mean.'),
  pic: 'magnifying-glass-tilted-left',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Prefix, root and suffix'),
    cap('L', 4, 3, 'Word stems'),
    cap('L', 5, 4, 'Stems, prefixes and suffixes'),
    cap('L', 6, 2, 'Stems, prefixes and suffixes'),
  ],
  pages: [
    pg(
      'Word bricks',
      `Many long words are built like a wall of bricks. The root (or stem) is the main part with the main meaning. A prefix is a group of letters added BEFORE the root. A suffix is a group of letters added AFTER the root.\n\nTake unhappiness: un- (prefix) + happy (root) + -ness (suffix). Tap each brick to find out more.`,
      {
        pic: 'magnifying-glass-tilted-left',
        diagram: dg(BRICKS, [
          ['prefix', 72, 120, 'Prefix: un-', 'Goes before the root and changes its meaning. Un- means "not".'],
          ['root', 200, 120, 'Root: happy', 'The main part. It carries the basic meaning and can often stand alone.'],
          ['suffix', 330, 120, 'Suffix: -ness', 'Goes after the root. It often changes the kind of word: happy (adjective) becomes happiness (noun).'],
          ['whole', 200, 235, 'The whole word', 'un + happi + ness = unhappiness, which means "the state of not being happy".'],
        ]),
      },
    ),
    pg(
      'Prefixes that change meaning',
      `A prefix changes the meaning of the root.\n\nun-: not, or the opposite (unkind, unlock)\nre-: again (rewrite, rebuild)\ndis-: not, opposite (dislike, disappear)\nmis-: wrongly (misspell, misunderstand)\npre-: before (preview, prehistoric)\nin- / im-: not (incorrect, impossible)\n\nSo "rewrite" means to write again, and "misspell" means to spell wrongly.`,
      { pic: 'writing-hand' },
    ),
    pg(
      'Suffixes that add meaning',
      `A suffix is added at the end. Common suffixes:\n\n-ful: full of (thankful)\n-less: without (hopeless)\n-ness: the state of being (kindness)\n-ment: the result of (agreement)\n-able: can be (breakable)\n-er: a person who does something (teacher)\n-ly: in a certain way (quickly)\n\nSuffixes often change the word class: care (noun) + -ful = careful (adjective); careful + -ly = carefully (adverb).`,
      { pic: 'ladder' },
    ),
    pg(
      'Spelling changes',
      `Sometimes the spelling of the root changes when we add a suffix.\n\nWhen a root ends in a consonant plus y, change y to i: happy + ness = happiness; easy + ly = easily.\n\nWhen a root ends in a silent e, drop the e before a suffix that starts with a vowel: hope + ing = hoping; love + able = lovable.\n\nBut keep the e before a suffix that starts with a consonant: hope + ful = hopeful.`,
      { pic: 'pencil' },
    ),
    pg(
      'The word detective',
      `Thabo found a very long word in his book: unforgettable. He did not panic. He was a word detective.\n\nFirst he looked for the root: forget. Then he looked in front. "Un-" means "not". Then he looked at the end. "-able" means "can be". Put them together: "not able to be forgotten".\n\n"So the trip was something I will always remember!" he laughed. The detective had cracked the case.`,
      { pic: 'detective' },
    ),
  ],
  asks: [
    k(1, `In "unhappy", which part is the prefix?`, `un-`, [`happy`, `-py`, `hap`], `A prefix goes before the root. Here it is un-.`),
    k(1, `Which suffix means "without"?`, `-less`, [`-ful`, `-ness`, `-er`], `Hopeless means without hope.`),
    k(1, `What does the prefix "re-" mean?`, `again`, [`not`, `before`, `wrongly`], `Rewrite means to write again.`),
    k(1, `What is the root of "careful"?`, `care`, [`ful`, `car`, `carefu`], `The suffix -ful is added to the root care.`),
    k(2, `What does "dislike" mean?`, `to not like`, [`to like very much`, `to like again`, `to like before`], `Dis- means not or the opposite.`),
    k(2, `Which word means "to write again"?`, `rewrite`, [`unwrite`, `miswrite`, `inwrite`], `Re- means again.`),
    k(2, `What does "hopeless" mean?`, `without hope`, [`full of hope`, `able to hope`, `hoping again`], `The suffix -less means without.`),
    k(2, `Which word means "a person who teaches"?`, `teacher`, [`teachless`, `teachful`, `teachly`], `The suffix -er makes a word for the person who does the action.`),
    k(2, `What does the prefix "pre-" mean in "preview"?`, `before`, [`again`, `not`, `wrongly`], `A preview is a look before the real thing.`),
    k(2, `Which suffix turns "quick" into "quickly"?`, `-ly`, [`-ful`, `-ment`, `-er`], `The suffix -ly shows how something is done.`),
    k(3, 'What does "misspell" mean?', 'to spell wrongly', ['to spell again and again', 'to spell too slowly', 'to spell ahead of time'], 'Mis- means wrongly.'),
    k(3, `Which word is built correctly from "agree" and a suffix meaning "the result of"?`, `agreement`, [`agreeness`, `agreeful`, `agreeless`], `The suffix -ment makes a noun for the result of an action.`),
    k(3, `Which word means "able to be broken"?`, `breakable`, [`breakful`, `breakness`, `breakless`], `The suffix -able means can be.`),
    k(3, 'What happens to the spelling of "happy" when we add -ness?', 'The y changes to i: happiness.', ['The y is doubled: happyyness.', 'Nothing at all changes: happyness.', 'The y is simply dropped: happness.'], 'After a consonant, a final y changes to i before a suffix.'),
    k(3, 'Which word has BOTH a prefix and a suffix?', 'unhelpful', ['helpfully', 'unhappy', 'rewrite'], 'Unhelpful = un- + help + -ful. Helpful has only a suffix, unhappy only a prefix and helper only a suffix.'),
    k(3, 'What does the suffix -ful mean in "thankful"?', 'full of', ['without', 'many times', 'not at all'], 'Thankful means full of thanks.'),
    k(4, `What is the root of "unkindness"?`, `kind`, [`unkind`, `kindness`, `ness`], `Take away the prefix un- and the suffix -ness and the root kind remains.`),
    k(4, `The word "kindness" is a ___.`, `noun`, [`verb`, `adjective`, `adverb`], `The suffix -ness makes nouns from adjectives.`),
    k(4, `Which word fits? "Ayanda ___ the question and gave a wrong answer."`, `misunderstood`, [`reunderstood`, `disunderstood`, `preunderstood`], `Mis- means wrongly. She understood it wrongly.`),
    k(4, 'Which pair are opposites made with a prefix?', 'possible / impossible', ['thankful / thankfully', 'care / carefully', 'kind / kindness'], 'Im- means not, so impossible means not possible.'),
    k(4, `Which word is spelt correctly?`, `happiness`, [`happyness`, `happines`, `happinness`], `Change the y to i and add -ness.`),
    k(5, `"Unbelievable" is un- + believe + -able. What does it mean?`, `not able to be believed`, [`able to be believed again`, `believing very much`, `full of belief`], `Un- means not and -able means can be, so the word means cannot be believed.`),
    k(5, `A word detective splits "disappear" into dis- + appear. Which is the best meaning?`, `to stop being seen`, [`to be seen again`, `to be seen before`, `to be seen wrongly`], `Dis- reverses the meaning of appear.`),
    k(5, `Which word means "able to be used again"?`, `reusable`, [`unusable`, `useful`, `misuse`], `Reusable = re- (again) + use + -able (can be).`),
    k(5, `In which word does the root change its spelling when the suffix is added?`, `hoping`, [`playing`, `kindness`, `careful`], `Hope loses its silent e before -ing. In the other words the roots stay the same.`),
  ],
};

// ───────────────────────── Unit 7: story elements ─────────────────────────

const MOUNTAIN = `
<rect x="0" y="250" width="400" height="50" fill="#d5ecc2"/>
<path d="M20 250 L190 55 L380 250 Z" fill="#e3d6f7" ${S}/>
<path d="M20 250 L110 147 L110 250 Z" fill="#cfe8f7" stroke="none"/>
<path d="M300 250 L300 160 L380 250 Z" fill="#fff0a8" stroke="none"/>
<path d="M20 250 L190 55 L380 250" fill="none" stroke="#333" stroke-width="4"/>
<path d="M190 55 L190 250" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="6 6"/>
`;

const U7: Unit = {
  id: 'english-story-elements',
  title: B('Storie-elemente', 'Story elements: character, setting, plot and message'),
  blurb: B('Wie, waar, wat gebeur en wat leer ons dit? Die bouplan van elke storie.', 'Who, where, what happens and what does it teach? The blueprint of every story.'),
  pic: 'open-book',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 1, 'Story elements: plot, characters, setting and message'),
    cap('R', 5, 0, 'Key features of stories: characterisation and theme'),
    cap('R', 4, 1, 'Realistic and unrealistic events'),
  ],
  pages: [
    pg(
      'Characters and setting',
      `The characters are the people (or animals) in a story. The main character is the one the story is mostly about. Minor characters play smaller parts. Writers show us what characters are like by what they say, do and feel.\n\nThe setting is where and when the story happens: a muddy road in Gqeberha on a rainy Monday, a farm in the Karoo during a drought, a taxi rank at five o'clock.`,
      { pic: 'busts-in-silhouette', fun: 'The setting can change the whole story. A lost shoe in a desert is a very different problem from a lost shoe on a rainy road.' },
    ),
    pg(
      'The plot: the shape of a story',
      `The plot is the order in which things happen. Most plots look like a mountain.\n\n1. Orientation (beginning): we meet the characters and the setting.\n2. Complication: a problem starts and tension rises.\n3. Climax: the highest point, the most exciting moment.\n4. Resolution (ending): the problem is solved and things calm down.\n\nTap the story mountain to see each part.`,
      {
        pic: 'mountain',
        diagram: dg(MOUNTAIN, [
          ['orientation', 50, 216, 'Orientation', 'The beginning: we meet the characters and find out where and when the story happens.'],
          ['complication', 120, 135, 'Complication', 'The problem begins and gets harder. This is the rising action.'],
          ['climax', 190, 75, 'Climax', 'The highest point: the most exciting or tense moment, when the problem is faced.'],
          ['falling', 270, 137, 'Falling action', 'The problem is being solved and the tension drops.'],
          ['resolution', 350, 220, 'Resolution', 'The ending: the problem is solved and we see how the characters end up.'],
        ]),
      },
    ),
    pg(
      'Theme, narrator and real or make-believe',
      `The theme or message is the big idea the story shows us, such as "friends help each other". A writer seldom tells us the message directly; we work it out from what happens.\n\nThe narrator is the voice telling the story. A first-person narrator says "I" ("I opened the door"). A third-person narrator says he, she or they ("She opened the door").\n\nRealistic events could really happen. Unrealistic events cannot: a tortoise that talks to the moon belongs to a fable or a fantasy.`,
      { pic: 'speaking-head' },
    ),
    pg(
      'The lost shoe',
      `It was a rainy Monday in Gqeberha. Lwazi hurried along the muddy road to school, holding his umbrella with both hands. Splash! His left shoe stuck in the mud and stayed behind. Lwazi hopped on one foot, trying to dig it out, but the shoe would not move.\n\nMrs Pieterse from next door saw him and ran out with a spade, while Mr Khumalo held an umbrella over them all. Together they freed the shoe. Lwazi arrived at school muddy, late and smiling. "My neighbours rescued me," he told his teacher.`,
      { pic: 'umbrella-with-rain-drops' },
    ),
  ],
  asks: [
    k(1, 'Who is the main character in a story?', 'The person the story is mostly about', ['The person who wrote the story down', 'The first person who speaks in the story', 'The person who has the longest name'], 'The main character is the one whose problem and actions drive the story.'),
    k(1, 'The setting of a story tells us ___.', 'where and when it happens', ['who wrote it and who read it', 'how it ends and who wins', 'what the lesson of the story is'], 'Setting means the place and the time of the story.'),
    k(1, 'What is the problem that the characters must solve called?', 'the complication', ['the orientation', 'the title of it', 'the final resolution'], 'The complication is the problem that starts the action of the plot.'),
    k(1, `Which part of the plot comes at the end, when the problem is solved?`, `the resolution`, [`the orientation`, `the complication`, `the setting`], `Resolution means the problem is resolved (solved).`),
    k(2, 'Read: "It was a rainy Monday in Gqeberha. Lwazi hurried along the muddy road." Which detail is part of the SETTING?', 'a rainy Monday in Gqeberha', ['Lwazi hurried quickly', 'his left shoe stuck fast', 'Mrs Pieterse ran out to help'], 'A rainy Monday in Gqeberha tells us when and where. Hurrying is something the character does.'),
    k(2, 'In the story, Lwazi\'s left shoe sticks in the mud. What part of the plot is this?', 'The complication', ['The orientation', 'The resolution', 'The final message'], 'The stuck shoe is the problem that starts the action.'),
    k(2, 'What is the orientation of a story?', 'The start, where we meet the characters and setting', ['The exciting point where the problem is at its highest', 'The ending, where the problem is solved for good', 'The moral that the story teaches at the end'], 'Orientation means finding our bearings at the start.'),
    k(2, 'A story says: "Once upon a time a tortoise talked to the moon." Is this realistic?', 'No, tortoises cannot talk to the moon.', ['Yes, because anything can happen in a story.', 'Yes, because tortoises live very long.', 'No, because tortoises are far too slow.'], 'A realistic event could really happen. A talking tortoise could not.'),
    k(2, `Which story event is realistic?`, `A boy loses a shoe in the mud.`, [`A river speaks to the boy.`, `A tortoise flies to the moon.`, `A shoe grows legs and runs away.`], `Only losing a shoe in mud could happen in real life.`),
    k(2, `Which sentence has a FIRST-person narrator?`, `I felt my heart pounding.`, [`She felt her heart pounding.`, `Lwazi felt his heart pounding.`, `The boy felt his heart pounding.`], `A first-person narrator uses "I" or "we".`),
    k(3, `Which is the correct order of the plot?`, `orientation, complication, climax, resolution`, [`complication, orientation, resolution, climax`, `resolution, climax, complication, orientation`, `orientation, climax, complication, resolution`], `Stories start with the orientation, build up to a climax and end with a resolution.`),
    k(3, '"Lwazi arrived at school muddy, late and smiling." Which part of the plot is this?', 'the resolution (ending)', ['the orientation (beginning)', 'the complication (problem)', 'the climax (highest point)'], 'The problem is solved and the story winds down.'),
    k(3, 'Which message does the story about Lwazi and his neighbours show?', 'Neighbours who help each other can solve a problem.', ['Always carry two pairs of shoes to school.', 'Never walk to school in the rain, because the mud is bad.', 'Mud is very dangerous, so avoid every road.'], 'Theme is the big idea. Here the neighbours help Lwazi.'),
    k(3, `"Lwazi hopped on one foot, trying to dig it out." What does this show about him?`, `He does not give up easily.`, [`He is lazy.`, `He wants to be late.`, `He is angry with his umbrella.`], `He keeps trying, even on one foot.`),
    k(3, `Mrs Pieterse only helps Lwazi for a moment in the story. What kind of character is she?`, `A minor character`, [`The main character`, `The narrator`, `The setting`], `Minor characters appear briefly and help the main character's story.`),
    k(3, `"The story takes place on a farm in the Karoo during a drought." What does this tell us?`, `the setting`, [`the plot`, `the theme`, `the narrator`], `It tells us where and when the story happens.`),
    k(4, 'Read: "Sizwe wanted to win the race. On the last lap he saw a boy fall. Sizwe stopped and helped him up. He came last, but the whole school cheered." What is the most likely message?', 'Helping others can matter more than winning.', ['Always finish last, so others can win.', 'Races are dangerous, so never run in them.', 'Only the fastest runners can ever be real heroes.'], 'The school cheers for Sizwe\'s kindness, so the story values helping over winning.'),
    k(4, 'In the race story above, what is the complication?', 'Sizwe sees a boy fall on the last lap.', ['Sizwe wants to win the race very badly.', 'The whole school cheers at the end.', 'Sizwe comes last in the race.'], 'The fall creates a problem: help or keep running.'),
    k(4, 'In the race story, Sizwe stops to help the boy who fell. What does this show about his character?', 'He cares about others more than winning.', ['He is selfish and only wants a prize.', 'He is afraid of the other runners.', 'He does not really like races or running.'], 'A character\'s choices show what he is like.'),
    k(4, 'Which of these describes the TIME part of a setting?', 'a cold winter morning', ['a small village in the hills', 'a tall man with a hat', 'a loud noise from outside'], 'A winter morning tells when. A village tells where.'),
    k(4, 'Which is the best title for the story about Sizwe?', 'Helping Hands on the Last Lap', ['A Boy Who Ran Away from School', 'The Broken Stopwatch of Sizwe', 'Winners Never Help Anybody'], 'A good title fits the story\'s events and message.'),
    k(5, 'Compare "I opened the door and screamed." with "She opened the door and screamed." How do they differ?', 'The first has a first-person narrator; the second has a third-person one.', ['The first is in the past tense, but the second is in the present tense.', 'The first is a question that asks about the door; the second is a statement.', 'The first is a realistic story, but the second is an unrealistic story.'], '"I" shows a first-person narrator; "she" a third-person narrator.'),
    k(5, 'A story begins: "Ayanda\'s stomach was in knots. Today she would sing alone at assembly." What is the most likely problem in the story?', 'Ayanda is nervous about singing in front of everyone.', ['Ayanda has no school uniform for the assembly.', 'Ayanda loses her bus fare on the way to school.', 'Ayanda wins a big prize for the best singing in school.'], 'Stomach in knots shows fear, and singing alone is the cause.'),
    k(5, 'Ayanda forgot the first line of her song. Which is the best resolution?', 'A friend whispered the words, and Ayanda sang to the end.', ['Ayanda ate a sandwich in the hall and then went outside.', 'The school bell rang for the end of term, and the hall emptied.', 'The next day it rained so hard that the school roof leaked.'], 'A resolution must solve the problem of the forgotten words.'),
    k(5, '"The clever hare tricked the lion by pretending the lion\'s reflection in the well was another lion." What makes this a folktale rather than a realistic story?', 'Animals act and think like people.', ['It has a setting, a place where it happens.', 'It has a main character who wants something.', 'It has a problem that is solved at the end.'], 'All stories have settings, characters and problems. Talking, tricking animals show a folktale.'),
  ],
};

// ───────────────────────── Unit 8: reading comprehension ─────────────────────────

const PAPER = `
<rect x="50" y="12" width="300" height="276" rx="8" fill="#fff" ${S}/>
<rect x="75" y="35" width="150" height="16" rx="4" fill="#555"/>
<rect x="255" y="30" width="70" height="55" rx="6" fill="#cfe8f7" ${S}/>
<g fill="#ccc"><rect x="75" y="100" width="250" height="9" rx="3"/><rect x="75" y="120" width="250" height="9" rx="3"/><rect x="75" y="180" width="250" height="9" rx="3"/><rect x="75" y="200" width="250" height="9" rx="3"/><rect x="75" y="220" width="200" height="9" rx="3"/><rect x="75" y="240" width="250" height="9" rx="3"/></g>
<rect x="70" y="136" width="260" height="22" rx="4" fill="#ffe94d" opacity="0.85"/>
<rect x="75" y="143" width="250" height="9" rx="3" fill="#999"/>
`;

const U8: Unit = {
  id: 'english-reading-stories',
  title: B('Leesbegrip: stories', 'Reading comprehension: understanding stories'),
  blurb: B('Lees, dink en bewys: vind antwoorde in die teks en lees tussen die reëls.', 'Read, think and prove it: find answers in the text and read between the lines.'),
  pic: 'magnifying-glass-tilted-left',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 0, 'Reading comprehension: predicting, inferring and drawing conclusions'),
    cap('R', 5, 0, 'Reading comprehension: literal, inferential and evaluative questions'),
    cap('R', 6, 0, 'Reading comprehension: explaining the writer\'s point of view'),
  ],
  pages: [
    pg(
      'Three kinds of questions',
      `Good readers ask three kinds of questions.\n\nLiteral: the answer is written in the text. "What was the dog's name?"\n\nInferential: the answer is not written, but the clues are. "How does Ruan feel? How do you know?" We infer: we put clues and what we know together.\n\nEvaluative: we judge the text and give an opinion with reasons. "Do you agree with Ruan? Why?"`,
      { pic: 'thinking-face', fun: 'To infer means to work something out from clues, just like a detective.' },
    ),
    pg(
      'Reading tools',
      `Before reading, look at the title and pictures and predict what will happen. While reading, you can skim (read quickly to get the main idea) or scan (search for one name, number or word).\n\nWhen you meet a new word, use the context, the words around it, to guess its meaning. Then check: does my guess make sense in the sentence? When you answer, always go back to the text and find the evidence. Tap the picture to see how.`,
      {
        pic: 'books',
        diagram: dg(PAPER, [
          ['title', 150, 43, 'The title', 'Read it first and predict: what do you think the text is about?'],
          ['picture', 290, 57, 'The picture', 'Pictures give clues about the characters, setting and mood.'],
          ['evidence', 200, 147, 'The evidence', 'Highlight the sentence that proves your answer. Never answer without evidence.'],
          ['text', 200, 210, 'The rest of the text', 'Skim it for the main idea. Scan it when you need one detail.'],
        ]),
      },
    ),
    pg(
      'Passage 1: sports day',
      `On Friday morning, the whole school gathered at the field for sports day. Zanele's stomach felt as if it were full of butterflies. She was in the 100 metre race, and she had never come first. "Just run," whispered her friend Pieter, squeezing her hand.\n\nBang! The starter's gun cracked. Zanele's legs pumped, and the red ribbon at the finish line seemed to rush towards her. She did not hear the cheering, only her own breath. She crossed the line a step behind Aisha and grinned so widely her cheeks hurt. "Second!" she shouted, and Pieter threw his cap into the air.`,
      { pic: 'person-running' },
    ),
    pg(
      'Passage 2: the missing dog',
      `Mr Botha's old dog, Skollie, was missing. By the time the sun set over the Karoo, the whole farm had searched the sheds, the dam and the long dry riverbed. Little Ruan pressed his nose to the window. "He never stays out in the dark," he said quietly.\n\nThen, from far away, came a thin bark. Ruan grabbed the torch and ran. Beside a fallen fence, Skollie lay with a thorn in his paw, wagging his tail weakly. Ruan carried him home in his arms. That night Skollie slept on Ruan's bed, and nobody said a word about the rules.`,
      { pic: 'dog-face' },
    ),
  ],
  asks: [
    k(1, `Which kind of question asks for a detail that is written in the text?`, `A literal question`, [`An inferential question`, `An evaluative question`, `A spelling question`], `Literal means the answer is right there in the words.`),
    k(1, '"Why do you think she felt that way?" is usually what kind of question?', 'An inferential question', ['A literal question about facts', 'A spelling question about words', 'A question about the title'], 'We must work it out from clues, so it is inferential.'),
    k(1, 'Before reading, what can you use to predict what a story is about?', 'The title and the pictures', ['The very last line of the story', 'The page number at the bottom', 'The number of paragraphs on a page'], 'The title and pictures give clues about the story.'),
    k(1, `Read: "She was in the 100 metre race... 'Just run,' whispered her friend Pieter." Who whispered to Zanele?`, `Pieter`, [`Aisha`, `Her mother`, `The starter`], `The text says Pieter whispered "Just run".`, 'person-running'),
    k(2, '"Zanele\'s stomach felt as if it were full of butterflies." How did she feel?', 'nervous', ['hungry', 'sleepy', 'furious'], 'Butterflies in your stomach is a way of describing nerves.'),
    k(2, '"The starter\'s gun cracked." What does "cracked" mean here?', 'made a sharp, loud sound', ['broke into two small pieces', 'fell down on the hard track', 'stopped working altogether'], 'The context (a starter\'s gun and Bang!) shows it made a sharp noise.'),
    k(2, '"Zanele\'s legs pumped." What does "pumped" mean here?', 'moved up and down strongly', ['filled with air like a tyre', 'hurt so badly she stopped', 'stopped moving altogether'], 'Her legs were working hard as she ran.'),
    k(2, 'Read: "Beside a fallen fence, Skollie lay with a thorn in his paw." Where was Skollie found?', 'Beside a fallen fence', ['In the dam behind the farm', 'In a shed near the house', 'On Ruan\'s bed in the house'], 'The answer is written in the text.', 'dog-face'),
    k(2, 'What is the main idea of a text?', 'The most important point the whole text is about', ['The longest sentence in the first paragraph', 'A tiny detail that is found in one sentence only', 'The name of the writer and the date it was written'], 'Supporting details explain the main idea.'),
    k(2, 'Which strategy is skimming?', 'Reading quickly to get the main idea', ['Reading every single word slowly and carefully', 'Searching for one name or date in the text', 'Copying the text out in your own book'], 'Searching for one detail is scanning.'),
    k(3, '"He never stays out in the dark," Ruan said quietly. What can we infer about Ruan?', 'He is worried about Skollie.', ['He is bored and wants to leave.', 'He is angry at Skollie for running off.', 'He is tired and wants to go to bed.'], 'Ruan is pressing his nose to the window, and talking quietly. These clues show worry.'),
    k(3, '"That night Skollie slept on Ruan\'s bed, and nobody said a word about the rules." What can we infer?', 'The dog was normally not allowed there, but everyone was glad.', ['Skollie always slept there, as he did every night of the week.', 'Nobody noticed the dog, because everybody was fast asleep.', 'Ruan was punished by his parents for breaking the rules.'], 'The rules are being broken, and nobody minds.'),
    k(3, 'Zanele "grinned so widely her cheeks hurt". What does this show?', 'She was very happy.', ['She was in a lot of pain.', 'She was shy and embarrassed.', 'She was tired after the race.'], 'A huge grin shows great happiness.'),
    k(3, 'Which is an inference question?', 'How do you think Ruan felt, and how do you know?', ['What was the name of the dog that went missing?', 'On which farm did the story take place, and when?', 'What did Ruan grab before he went out to look?'], 'Feelings and "how do you know" need clues.'),
    k(3, '"Pieter threw his cap into the air." What does this show?', 'He was excited and proud of Zanele.', ['He was cold and wanted to go home.', 'He wanted to leave before the end.', 'He was angry because the race was over.'], 'Throwing a cap is a way to celebrate.'),
    k(3, `"A thin bark came from far away." What does "thin" suggest about the bark?`, `It was weak and faint.`, [`It was loud and angry.`, `It was very long.`, `It was happy.`], `Skollie was hurt, and the bark came from far away.`),
    k(4, 'Pieter is a good friend. Which detail from the sports-day story best supports this?', 'He whispered encouragement and squeezed her hand.', ['He wore a cap and a blue jersey that day.', 'The race was held on a very hot Friday afternoon in March.', 'The ribbon at the finish line was red and long.'], 'Evidence for an opinion must be about what the person does.'),
    k(4, 'The writer says "the red ribbon seemed to rush towards her". Why?', 'To show how fast she was running', ['To show the ribbon was loose and flapping', 'To show it was a very windy day outside', 'To show she was tired after running'], 'If the ribbon seems to rush, Zanele must be moving fast.'),
    k(4, 'The writer says "she did not hear the cheering, only her own breath". Why?', 'To show how focused she was', ['To show that nobody came to watch', 'To show she was deaf in one ear', 'To show that it was very quiet'], 'Zanele is concentrating on running.'),
    k(4, 'Which is the best summary of the missing-dog story?', 'Ruan finds the lost, injured Skollie and carries him home.', ['Ruan loses his dog Skollie in the dark and gives up looking.', 'Mr Botha searches the sheds and the dam all night long.', 'Skollie runs away because he does not like the rules.'], 'A summary covers the whole story: the loss, the search and the rescue.'),
    k(4, 'At the end Ruan carried Skollie home. What is the most sensible prediction?', 'The family will take the thorn out of Skollie\'s paw.', ['Skollie will run away again tonight, into the dark.', 'Ruan will walk to school tomorrow in the dark, alone.', 'The whole farm will be moved to another province.'], 'The thorn is the clue: the dog needs care.'),
    k(5, 'A story ends with "Nobody said a word about the rules." Why is this a good ending?', 'It shows relief and love without saying it directly.', ['It tells us clearly that the dog died during the night.', 'It explains in detail what all of the rules are.', 'It introduces a brand new problem for the whole family.'], 'Good writers sometimes show feelings through what people do (or do not do).'),
    k(5, 'Which is a LITERAL question about the sports-day story?', 'What colour was the ribbon at the finish line?', ['Why do you think Zanele grinned so widely?', 'What can we infer about Pieter from this?', 'Do you agree that coming second is always a success?'], 'The colour of the ribbon is written in the text.'),
    k(5, 'Why is it not enough to answer an inference question with only a guess?', 'The answer must be supported by clues in the text.', ['Guesses are always wrong, so we never make them.', 'Inference questions have no answer in the text at all.', 'Only literal answers count in a test or exam.'], 'Inference is working out an answer from evidence.'),
    k(5, 'Aisha says: "Coming second is not winning." Zanele says: "Coming second is great." What is the best way to judge who is right?', 'Compare what each values, using evidence from the story.', ['Pick whichever girl ran faster in the race.', 'Choose whichever opinion has more words in it.', 'There is only one correct opinion, and it is the teacher\'s.'], 'An evaluative answer gives your view with reasons from the text.'),
  ],
};

// ───────────────────────── Unit 9: poems ─────────────────────────

const STANZA = `
<g fill="#ddd"><rect x="25" y="48" width="270" height="14" rx="5"/><rect x="25" y="98" width="270" height="14" rx="5"/><rect x="25" y="148" width="270" height="14" rx="5"/><rect x="25" y="198" width="270" height="14" rx="5"/></g>
<rect x="300" y="42" width="70" height="26" rx="8" fill="#8ec5f0" ${S}/>
<rect x="300" y="92" width="70" height="26" rx="8" fill="#8ec5f0" ${S}/>
<rect x="300" y="142" width="70" height="26" rx="8" fill="#f6a5b9" ${S}/>
<rect x="300" y="192" width="70" height="26" rx="8" fill="#f6a5b9" ${S}/>
<path d="M12 40 V225" fill="none" stroke="#333" stroke-width="3"/>
`;

const U9: Unit = {
  id: 'english-poems-rhyme',
  title: B('Gedigte: rym en ritme', 'Poems: rhyme, rhythm and syllables'),
  blurb: B('Tik-tik-tik: hoor die musiek in woorde.', 'Tap, tap, tap: hear the music hiding in words.'),
  pic: 'musical-note',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 1, 'Poem or song: rhyme, rhythm and syllables'),
    cap('R', 4, 3, 'Poem: rhyme, rhythm and repetition'),
    cap('R', 5, 1, 'Poem: stanzas, rhyme and refrain'),
  ],
  pages: [
    pg(
      'Lines and stanzas',
      `A poem is written in lines, and groups of lines are called stanzas. Poems often use rhyme: words that end with the same sound, like tap and lap.\n\nRead this poem about rain:\n\nRain on the roof goes tap, tap, tap,\nA song for me on Gran's warm lap.\nThe puddles are growing all over the yard,\nThe raindrops are drumming, drumming hard.\n\nThe hens run for cover, the dog hides away,\nThe sky has decided to cry today.\nBut I am warm with a mug in my hand,\nListening to the rain's wild band.`,
      { pic: 'cloud-with-rain' },
    ),
    pg(
      'Rhyme and rhyme scheme',
      `Words rhyme when they sound the same at the end, whatever the spelling: blue and through rhyme, but cough and tough do not.\n\nWe name the rhymes with letters. The rhyme scheme AABB means lines 1 and 2 rhyme (A), and lines 3 and 4 rhyme (B). In ABAB, line 1 rhymes with line 3 and line 2 with line 4.\n\nTap the coloured line endings to see the pattern of the rain poem.`,
      {
        pic: 'bell',
        diagram: dg(STANZA, [
          ['line', 150, 55, 'A line of a poem', 'Each row of the poem is a line. A group of lines makes a stanza.'],
          ['a1', 335, 55, 'Line 1 ends: tap', 'Blue (A). It rhymes with the end of line 2.'],
          ['a2', 335, 105, 'Line 2 ends: lap', 'Blue (A). Tap and lap share the same ending sound.'],
          ['b1', 335, 155, 'Line 3 ends: yard', 'Pink (B). A new rhyme begins.'],
          ['b2', 335, 205, 'Line 4 ends: hard', 'Pink (B). Yard and hard rhyme, so the scheme is AABB.'],
        ]),
      },
    ),
    pg(
      'Syllables and rhythm',
      `A syllable is one beat of sound in a word. Clap it out: ta-ble (2), el-e-phant (3), but-ter-fly (3), rain (1).\n\nRhythm is the beat of a poem, made by the pattern of stressed and quiet syllables. "Rain on the roof goes tap, tap, tap" has 8 syllables, and so does "A song for me on Gran's warm lap". That matching beat makes the lines feel balanced when you read them aloud.`,
      { pic: 'drum' },
    ),
    pg(
      'Repetition and refrain',
      `Poets repeat sounds, words and lines to make a beat that sticks in our minds. A refrain is a line (or lines) that comes back again and again, like the chorus of a song.\n\nRead this chant:\n\nSun on the veld, sun on the hill,\nSun on the river, running still.\nShine, shine, shine on me!\nGold on the grass and gold on the tree.\nShine, shine, shine on me!\n\nThe refrain is "Shine, shine, shine on me!" It comes back, and it rhymes with "tree".`,
      { pic: 'sun' },
    ),
    pg(
      'What does the poem make you feel?',
      `Poems are about feelings as well as words. The rain poem sounds cosy: rain drums outside, but the child is warm and dry. We call this the mood.\n\nAsk three questions of any poem. What is it about (the main idea)? What feeling does it give me (the mood)? Which sounds help (rhyme, rhythm, repetition)?`,
      { pic: 'heart-with-ribbon' },
    ),
  ],
  asks: [
    k(1, `What do we call a group of lines in a poem?`, `A stanza`, [`A paragraph`, `A chapter`, `A sentence`], `A stanza is a group of lines, like a paragraph in prose.`),
    k(1, `Which two words rhyme?`, `tap, lap`, [`tap, tape`, `lap, lip`, `hand, hard`], `Tap and lap end in the same sound.`),
    k(1, 'How many syllables are in "elephant"?', 'Three', ['Two', 'Four', 'Seven'], 'El-e-phant has three beats.'),
    k(1, 'A line that comes back again and again in a poem or song is called a ___.', 'refrain', ['syllable', 'stanza', 'rhythm'], 'A refrain works like a chorus.'),
    k(2, `Which word rhymes with "away"?`, `today`, [`toady`, `tide`, `awake`], `Away and today end in the same sound.`),
    k(2, `How many syllables are in "table"?`, `Two`, [`One`, `Three`, `Four`], `Ta-ble has two beats.`),
    k(2, 'In "tap, tap, tap" the poet repeats the word. Why?', 'To copy the sound of rain and make a beat', ['Because the poet forgot what to write next', 'To make the poem shorter than the others', 'To change the rhyme at the end of lines'], 'Repetition makes rhythm and imitates the sound.'),
    k(2, 'What does the rhyme scheme AABB mean?', 'Lines 1 and 2 rhyme, and lines 3 and 4 rhyme.', ['Lines 1 and 3 rhyme, and lines 2 and 4 rhyme.', 'All four lines rhyme with each other.', 'No lines rhyme with any other line.'], 'Each letter stands for one rhyme sound.'),
    k(2, 'How many syllables are in "butterfly"?', 'Three syllables', ['Two syllables only', 'Four syllables', 'Five syllables'], 'But-ter-fly has three beats.'),
    k(2, `Which are the end rhymes in "The puddles are growing all over the yard, / The raindrops are drumming, drumming hard."?`, `yard and hard`, [`puddles and raindrops`, `growing and drumming`, `over and all`], `End rhymes come at the end of lines.`),
    k(3, `Which pair rhymes even though the endings are spelled differently?`, `blue, through`, [`cough, tough`, `though, through`, `bough, rough`], `Blue and through both end in the "oo" sound.`),
    k(3, `Which set of line endings shows the rhyme scheme ABAB?`, `sun, hill, run, still`, [`sun, run, hill, still`, `sun, hill, still, run`, `sun, hill, tree, door`], `Lines 1 and 3 rhyme (sun, run) and lines 2 and 4 rhyme (hill, still).`),
    k(3, `How many syllables are in the line "A song for me on Gran's warm lap"?`, `Eight`, [`Seven`, `Nine`, `Six`], `A-song-for-me-on-Gran's-warm-lap: eight beats.`),
    k(3, 'A poem ends: "But I am warm with a mug in my hand, / Listening to the rain\'s wild band." What is the poem\'s mood?', 'The child feels cosy and enjoys the rain.', ['The child is afraid of the loud storm outside.', 'The child is angry and cleaning the whole yard.', 'The child is sad and wants the rain to stop.'], 'Warm, mug in hand and listening: all of these show contentment.'),
    k(3, `Which word does NOT rhyme with the others: hill, still, bill, hall?`, `hall`, [`hill`, `still`, `bill`], `Hill, still and bill end in "-ill". Hall ends differently.`),
    k(3, `In the chant "Shine, shine, shine on me! / Gold on the grass and gold on the tree. / Shine, shine, shine on me!" which is the refrain?`, `Shine, shine, shine on me!`, [`Gold on the grass and gold on the tree.`, `Gold on the grass`, `Sun on the hill`], `The refrain is the line that returns.`),
    k(4, `In "Shine, shine, shine on me! / Gold on the grass and gold on the tree." which words rhyme?`, `me and tree`, [`shine and grass`, `gold and grass`, `on and gold`], `Me and tree end with the same sound.`),
    k(4, 'Why do poets use rhythm?', 'To give a beat that we can feel and enjoy', ['To make the poem much longer and harder to read', 'To make the words much harder to say', 'To avoid rhyme and make the lines even'], 'Rhythm gives poems a musical quality.'),
    k(4, `How many syllables are in "The raindrops are drumming, drumming hard"?`, `Nine`, [`Seven`, `Eight`, `Ten`], `The-rain-drops-are-drum-ming-drum-ming-hard has nine beats.`),
    k(4, `A poet repeats the first line at the end of every stanza. What is this line called?`, `a refrain`, [`a rhyme scheme`, `a syllable`, `an end mark`], `A repeated line is a refrain.`),
    k(4, 'Which line, added to "The puddles are growing all over the yard," would keep the AABB pattern going?', 'The children are splashing, and splashing hard.', ['The children are splashing in the deep mud.', 'The children go to school in the cold morning rain.', 'It is very wet outside the whole day long.'], 'Only the first line ends with a word that rhymes with yard.'),
    k(5, `Which pair does NOT rhyme, although the endings are spelled the same?`, `cough, tough`, [`light, night`, `cat, hat`, `clue, blue`], `Cough ends in an "off" sound and tough ends in an "uff" sound.`),
    k(5, `A poet wants the rhythm to sound like quick, bouncing footsteps. Which line fits best?`, `Hop, skip, jump, run, down the hill we go!`, [`Quietly the long grey river slides away.`, `Slowly the sleepy moon sinks over the sea.`, `Gently, gently, the old cat sleeps.`], `Short, sharp syllables give a quick, bouncy beat.`),
    k(5, `Which rhyme scheme do these line endings make: day, tree, play, sea?`, `ABAB`, [`AABB`, `ABBA`, `AAAA`], `Day and play rhyme (A); tree and sea rhyme (B): A B A B.`),
    k(5, 'Why is "The sky has decided to cry today" a good line for a poem about rain?', 'It makes the rain feel like tears from a sad sky.', ['It tells us exactly how many millimetres of rain fell.', 'It rhymes perfectly with the word "yard".', 'It teaches the reader a difficult spelling rule.'], 'Poets use pictures in words to help us feel what they describe.'),
  ],
};

// ───────────────────────── Unit 10: instructions and procedures ─────────────────────────

const MAP = `
<rect x="0" y="0" width="400" height="300" fill="#f7f3e3"/>
<rect x="0" y="185" width="400" height="30" fill="#bdbdbd"/>
<rect x="235" y="0" width="30" height="185" fill="#bdbdbd"/>
<rect x="130" y="95" width="90" height="80" rx="10" fill="#bfe3a8" ${S}/>
<rect x="40" y="228" width="80" height="55" rx="6" fill="#f6c6d4" ${S}/>
<rect x="275" y="125" width="70" height="50" rx="6" fill="#ffd9a8" ${S}/>
<rect x="275" y="28" width="70" height="55" rx="6" fill="#cfe8f7" ${S}/>
<path d="M80 228 V200 H250 V70" fill="none" stroke="#e53935" stroke-width="4" stroke-dasharray="9 6"/>
<path d="M240 82 L250 62 L260 82" fill="none" stroke="#e53935" stroke-width="4"/>
`;

const U10: Unit = {
  id: 'english-instructions-procedures',
  title: B('Instruksies en prosedures', 'Instructions and procedures'),
  blurb: B('Skryf stappe so duidelik dat enigiemand dit kan volg, en wys die pad.', 'Write steps so clearly that anyone can follow them, and show the way.'),
  pic: 'clipboard',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 1, 'Instructional text: command form and sequence'),
    cap('W', 4, 1, 'Writing instructions'),
    cap('R', 4, 2, 'Instructions with visuals and giving directions'),
    cap('W', 5, 2, 'Writing instructions and procedures'),
  ],
  pages: [
    pg(
      'Goal, materials and steps',
      `Instructions (or a procedure) tell the reader how to do something. They have three parts.\n\nThe goal: a title that says what you will make or do ("How to make a fruit salad").\n\nThe materials: a list of everything you need.\n\nThe steps: what to do, one at a time, in the right order. We number the steps or use bullet points so they are easy to follow.`,
      { pic: 'clipboard', fun: 'Recipes, board-game rules, science experiments and the safety notice on a taxi door are all procedures.' },
    ),
    pg(
      'Commands and time words',
      `Instructions are written as commands: each step starts with a verb that tells the reader what to do. Wash the fruit. Cut the banana. Mix gently.\n\nSequence words show the order: first, next, then, after that, finally. "First wash the fruit. Next peel the banana. Finally mix everything in a bowl."\n\nCommands (also called imperatives) do not need a subject. The reader is "you".`,
      { pic: 'stopwatch' },
    ),
    pg(
      'Clear and exact',
      `Good instructions are clear. Give amounts ("two spoons of sugar", "250 ml of water"), say how long ("wait three minutes") and say how ("cut into thin slices").\n\nCheck that no step is missing, and that you have not mixed up the order. It also helps to say why: "Do not touch the pot, because it is very hot."\n\nVague steps such as "Do it now" or "Add some stuff" leave the reader guessing.`,
      { pic: 'straight-ruler' },
    ),
    pg(
      'Giving directions',
      `Directions are a kind of instruction that tells someone how to get somewhere. Use direction words (left, right, straight on, north, south), distances ("walk 200 metres") and landmarks (a bakery, a park, a school).\n\nExample: "Leave the school and walk north to Main Road. Turn right and walk east. At Church Street turn left. Walk past the shop, and the library is next, on your right."\n\nTap the map to follow the red route.`,
      {
        pic: 'world-map',
        diagram: dg(MAP, [
          ['school', 80, 255, 'School', 'The start. The route leaves the school gate and goes north to Main Road.'],
          ['mainroad', 150, 200, 'Main Road', 'The long road. At Main Road we turn right and walk east.'],
          ['park', 175, 135, 'Park', 'A landmark on the left of the route, to the west of Church Street. We do not go through it.'],
          ['church', 250, 120, 'Church Street', 'At the junction we turn left, because we face east, and walk north.'],
          ['shop', 310, 150, 'Shop', 'A landmark on the right as you walk north along Church Street.'],
          ['library', 310, 55, 'Library', 'The destination, on the right, just after the shop.'],
        ]),
      },
    ),
    pg(
      'How to make a fruit salad',
      `Goal: make a fruit salad for four people.\n\nMaterials: 2 bananas, 2 apples, 1 orange, a handful of grapes, a bowl, a knife, a spoon.\n\n1. First wash all the fruit.\n2. Ask an adult to help you cut the apples and bananas into small pieces.\n3. Peel the orange and break it into pieces.\n4. Put everything into the bowl.\n5. Finally mix gently with the spoon and serve.`,
      { pic: 'green-salad' },
    ),
  ],
  asks: [
    k(1, 'What does a list of materials in instructions tell us?', 'What we need before we start', ['The order in which we do the steps', 'How long the writer took to write it', 'Who the writer of the text is'], 'Materials are the things you must gather first.'),
    k(1, `Which word is a sequence word?`, `first`, [`banana`, `bright`, `beside`], `First shows the order of the steps.`),
    k(1, `Which sentence is a command (an instruction)?`, `Wash the fruit.`, [`The fruit is fresh.`, `Fruit is healthy.`, `Is the fruit washed?`], `Instructions tell the reader to do something.`),
    k(1, `Which part of a recipe says what you are making?`, `the goal (title)`, [`the materials`, `the last step`, `the picture only`], `The goal comes first, for example "How to make a fruit salad".`),
    k(2, 'Which sequence word usually comes at the END?', 'finally', ['first of all', 'next', 'after that'], 'Finally shows the last step.'),
    k(2, `Put the steps in order: wash the fruit; eat the salad; cut the fruit; mix it in a bowl.`, `wash, cut, mix, eat`, [`cut, wash, mix, eat`, `wash, mix, cut, eat`, `eat, wash, cut, mix`], `We wash before we cut, mix after cutting and eat last.`),
    k(2, `Which sentence is written like an instruction?`, `Pour the milk into the jug.`, [`She pours the milk into the jug.`, `The milk was poured into the jug.`, `Milk is in the jug.`], `Instructions start with a command verb.`),
    k(2, 'Why do instructions use numbers or bullet points?', 'To show the order of the steps clearly', ['To make the text longer and fill the page', 'To hide mistakes that the writer made', 'To show who wrote the text and when'], 'Numbers make the order and the steps clear.'),
    k(2, `"Turn left" and "turn right" tell us ___.`, `which way to go`, [`how far to go`, `how fast to go`, `how long it takes`], `They are direction words.`),
    k(2, 'Which step is clearest?', 'Add two spoons of sugar.', ['Add some sugar to the bowl.', 'Add sugar if you feel like it.', 'Add the sugar thing to the cup.'], 'Exact amounts help the reader.'),
    k(3, 'Which sentence is NOT an instruction? "Peel the banana. / Slice it thinly. / Bananas are rich in potassium. / Put the slices in a bowl."', 'Bananas are rich in potassium.', ['Peel the banana carefully.', 'Slice it thinly with a knife.', 'Put all of the slices into a big bowl.'], 'It gives a fact and does not tell the reader to do anything.'),
    k(3, 'A step says: "Now cut it." What is wrong with it?', 'It does not say what to cut or how.', ['It uses a verb, which is not allowed.', 'It ends with a full stop instead of a comma.', 'It starts with a capital letter, which is wrong.'], 'A good step is specific.'),
    k(3, 'Which step is missing from this list? "1 Gather the bread, butter and cheese. 2 Spread butter on a slice. 3 Put the sandwich on a plate and eat it."', 'Put the cheese on the bread and add a second slice.', ['Toast the cheese in the oven for a whole hour first.', 'Wash the plate and the knife in the sink before eating.', 'Pour a glass of milk and drink it slowly.'], 'The sandwich is not yet made.'),
    k(3, `Which pair of words are both sequence words?`, `next, finally`, [`next, under`, `finally, banana`, `first, green`], `Next and finally show order.`),
    k(3, `"Walk straight for 100 metres, then turn left at the bakery." Which is a landmark?`, `the bakery`, [`100 metres`, `turn left`, `walk`], `A landmark is a building or object that helps us find our way.`),
    k(3, 'Why should instructions give amounts, such as "250 ml of water"?', 'So that the reader can follow them exactly', ['So that the text sounds longer and more serious', 'So the cook can guess how much to use', 'Amounts are never important in a recipe'], 'Exact amounts help the result turn out right.'),
    k(4, `"Leave the school gate, walk north to Main Road, turn right, walk east to Church Street, turn left, walk north." Which way are you facing after the last turn?`, `north`, [`south`, `east`, `west`], `Facing east and turning left means you face north.`, 'compass'),
    k(4, `Which instructions put making tea in the most sensible order?`, `Boil the water. Put a teabag in a cup. Pour in the water. Wait three minutes.`, [`Put a teabag in a cup. Pour in the water. Boil the water. Wait three minutes.`, `Wait three minutes. Boil the water. Pour in the water. Put a teabag in a cup.`, `Wait three minutes. Put a teabag in a cup. Boil the water. Pour in the water.`], `You cannot pour boiled water before you boil it, and you wait last.`),
    k(4, 'Why are the materials listed BEFORE the steps?', 'So the reader can get everything ready first', ['Because the steps are less important than things', 'So the writer can sign the bottom of the page', 'Because materials come last in the sentence'], 'Nobody wants to find a missing ingredient halfway through.'),
    k(4, 'Which instruction gives a distance?', 'Walk 200 metres past the school.', ['Turn left at the shop on the corner.', 'Look for the red gate next to the library.', 'Wait at the corner for a few minutes.'], '200 metres is a distance.'),
    k(4, 'Which sentence uses cause and effect in instructions?', 'Do not touch the pot, because it is very hot.', ['Touch the pot, then touch the lid.', 'The pot is on the stove beside the sink.', 'First wash the pot, then dry it with a clean cloth.'], '"Because" tells us why we should not touch the pot.'),
    k(5, 'A procedure for making a paper boat says: "Fold it in half. Fold it again." A learner cannot follow it. What is the BEST improvement?', 'Say which way to fold, and number each step.', ['Make the sentences much longer and more poetic.', 'Remove the numbers and write one paragraph.', 'Use more adjectives to describe the paper.'], 'Clear details and numbered steps make instructions easy.'),
    k(5, 'Which is the best instruction?', 'Fold the paper in half lengthways and crease it firmly.', ['Fold the paper in a bit and press it down hard.', 'You might want to fold the paper somehow and then press.', 'The paper should probably be folded at some stage.'], 'It starts with a command verb and gives exact details.'),
    k(5, `A friend says: "Turn left at the park, then right at the shop." You are facing north at the park. Which way are you facing after turning left?`, `west`, [`east`, `north`, `south`], `Left of north is west.`, 'compass'),
    k(5, `Which pair shows command (imperative) verbs?`, `mix, add`, [`mixing, adding`, `mixed, added`, `mixes, adds`], `A command uses the plain form of the verb.`),
  ],
};

export const UNITS_ENGLISH1: Unit[] = [U1, U2, U3, U4, U5, U6, U7, U8, U9, U10];
