// Deep course "english" (CAPS English Home Language, Foundation Phase), units 32–41 of the 6–8 list:
// reading (print, short texts, story elements, sequence and cause, rhymes, graphics) and writing
// (sentences, paragraphs, formats, handwriting). Ages 6–8 only. The lesson language is English: both fields hold the same text.
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';

const E = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why */
const k = (hard: Ask['hard'], q: string, a: string, w1: string, w2: string, w3: string, why: string, pic?: string): Ask => ({
  hard,
  q: E(q),
  a: E(a),
  wrong: [E(w1), E(w2), E(w3)],
  why: E(why),
  ...(pic ? { pic } : {}),
});
const pg = (title: string, text: string, extra: { pic?: string; fun?: string; diagram?: Diagram } = {}): Page => ({
  title: E(title),
  text: E(text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: E(extra.fun) } : {}),
  ...(extra.diagram ? { diagram: extra.diagram } : {}),
});
type PartT = [string, number, number, string, string];
const dg = (svg: string, parts: PartT[]): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: E(name), info: E(info) })),
});
const S = 'stroke="#333" stroke-width="2"';

// ───────────────────────── Unit 32: parts of a book ─────────────────────────

const BOOK = `
<rect x="104" y="26" width="196" height="250" rx="8" fill="#cfe8f7" ${S}/>
<rect x="84" y="26" width="26" height="250" rx="6" fill="#8fbfe0" ${S}/>
<rect x="122" y="42" width="160" height="42" rx="6" fill="#fff1b8" ${S}/>
<path d="M136 56 h132 M136 71 h90" stroke="#333" stroke-width="3" stroke-linecap="round"/>
<rect x="122" y="98" width="160" height="116" rx="6" fill="#d5ecc2" ${S}/>
<circle cx="236" cy="132" r="20" fill="#ffd54a" ${S}/>
<path d="M122 214 L170 150 L214 196 L246 170 L282 214 Z" fill="#a9d18e" ${S}/>
<rect x="150" y="230" width="104" height="24" rx="6" fill="#fff" ${S}/>
<path d="M164 242 h76" stroke="#333" stroke-width="3" stroke-linecap="round"/>
`;

const U32: Unit = {
  id: 'english-g-print-concepts',
  title: B('Dele van ŉ boek', 'Parts of a book'),
  blurb: B('Titel, bladsy, woord en letter', 'Title, page, word and letter: how a book works'),
  pic: 'open-book',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'English Home Language', topic: 'Reading and Viewing: Concepts of print and book handling' }, { grade: 3, term: 2, subject: 'English Home Language', topic: 'Reading and Viewing: Table of contents, index, page numbers, headings' }],
  pages: [
    pg('The front of a book', 'A book has a front cover and a back cover. The title is the name of the book. It is on the front cover. The author is the person who wrote the book.', { pic: 'closed-book', fun: 'Some books are read from right to left!' }),
    pg('Look at the cover', 'Tap the numbers on the cover. The cover shows the title, a picture and the author. The side that holds the pages together is called the spine.', {
      diagram: dg(BOOK, [
        ['title', 202, 63, 'Title', 'The title is the name of the book.'],
        ['picture', 202, 170, 'Picture', 'The picture gives a clue about the story.'],
        ['author', 202, 242, 'Author', 'The author is the person who wrote the book.'],
        ['spine', 97, 150, 'Spine', 'The spine holds the pages together.'],
        ['cover', 288, 262, 'Front cover', 'The front cover is the first thing we see.'],
      ]),
    }),
    pg('Words and letters', 'Letters make a word. A space comes between words. We read English from left to right and from the top of the page to the bottom.', { pic: 'open-book' }),
    pg('Finding things', 'The table of contents is a list at the front. It shows the chapters and their page numbers. The index is a list at the back. Headings tell us what a part is about.', { pic: 'bookmark-tabs', fun: 'The index puts words in A to Z order.' }),
  ],
  asks: [
    k(1, 'Where is the title of a book?', 'On the front cover', 'On the last page', 'Inside the back cover', 'At the end', 'The title is on the front cover.', 'closed-book'),
    k(1, 'What is the name of a book called?', 'The title', 'The author', 'The index', 'The spine', 'The title is the name of the book.'),
    k(1, 'Which way do we read English?', 'Left to right', 'Right to left', 'Bottom to top', 'Round and round', 'English goes from left to right.'),
    k(1, 'What are words made of?', 'Letters', 'Pictures', 'Covers', 'Spines', 'Letters make words.'),
    k(1, 'Who wrote the book?', 'The author', 'The title', 'The spine', 'The page', 'The author writes the book.'),
    k(2, 'Which list shows the chapters?', 'Table of contents', 'Back cover', 'Title', 'Picture', 'The table of contents lists the chapters.'),
    k(2, 'Which list at the back has words in A to Z order?', 'The index', 'The spine', 'The title', 'The cover', 'The index is at the back.'),
    k(2, 'What is a heading?', 'A title for one part', 'The last word', 'A page number', 'A picture', 'A heading tells what a part is about.'),
    k(2, 'What does a page number tell you?', 'Which page it is', 'Who the author is', 'The name of the book', 'How big the book is', 'Page numbers help us find our place.'),
    k(2, 'Line 1: The dog ran. Line 2: It was fast. What is the last word of line 2?', 'fast', 'ran', 'dog', 'It', 'Line 2 ends with the word fast.'),
    k(3, 'Where do we look to see all the chapters?', 'Table of contents', 'The title', 'The author', 'The back cover', 'The contents lists every chapter.'),
    k(3, 'Birds page 8, Frogs page 3, Fish page 12. Which page is Birds?', 'Page 8', 'Page 3', 'Page 12', 'Page 1', 'Birds is on page 8.', 'bird'),
    k(3, 'How many words are in: I see a cat?', '4', '3', '5', '6', 'I, see, a, cat make four words.', 'cat'),
    k(3, 'What does the space between words show?', 'Where a word ends', 'Where the title is', 'Where the page ends', 'Where the picture is', 'Spaces help us see each word.'),
    k(3, 'A cover has a lion on it. What may the book be about?', 'A lion', 'A boat', 'A cake', 'A bus', 'The cover picture gives a clue.', 'lion'),
    k(4, 'Cats page 2, Dogs page 6, Horses page 10. Which is on page 6?', 'Dogs', 'Cats', 'Horses', 'Birds', 'Page 6 is the Dogs chapter.'),
    k(4, 'An index has: ant, bat, cow, dog. Which word comes first?', 'ant', 'bat', 'cow', 'dog', 'A comes first in the alphabet.'),
    k(5, 'One chapter starts on page 12. The next starts on page 20. How many pages is the first chapter?', '8 pages', '7 pages', '9 pages', '12 pages', 'It uses pages 12 to 19, which is 8 pages.'),
  ],
};

// ───────────────────────── Unit 33: read a very short text ─────────────────────────

const U33: Unit = {
  id: 'english-g-read-short-text',
  title: B('Lees ŉ kort teks', 'Read a very short text'),
  blurb: B('Lees, dink en antwoord', 'Read it, think about it, answer it'),
  pic: 'open-book',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 2, subject: 'English Home Language', topic: 'Reading and Viewing: Comprehension of short texts' }, { grade: 2, term: 1, subject: 'English Home Language', topic: 'Reading and Viewing: Key details and higher-order questions' }, { grade: 3, term: 1, subject: 'English Home Language', topic: 'Reading and Viewing: Main idea and characters' }],
  pages: [
    pg('Read, then ask', 'Read the story slowly. Look at the picture too. Then ask: Who? What? Where?', { pic: 'open-book' }),
    pg('Thandi and the kite', 'Thandi has a red kite. She runs in the wind. The kite goes up, up, up! Who is in the story? What does she have?', { pic: 'kite' }),
    pg('Sam and Bruno', 'Sam has a dog called Bruno. Bruno likes to dig in the garden. Sam sees mud on Bruno\'s nose and laughs.', { pic: 'dog-face', fun: 'Dogs dig because it is fun and it keeps them cool.' }),
    pg('Use clues', 'Some answers are not in the words. We find clues and think. The road is wet and Dad takes an umbrella. It is going to rain.', { pic: 'cloud-with-rain' }),
  ],
  asks: [
    k(1, 'Thandi has a red kite. What does Thandi have?', 'A kite', 'A dog', 'A ball', 'A bike', 'The text says she has a kite.', 'kite'),
    k(1, 'Thandi has a red kite. What colour is it?', 'Red', 'Blue', 'Green', 'Yellow', 'The kite is red.'),
    k(1, 'Sam has a dog called Bruno. What is the dog called?', 'Bruno', 'Sam', 'Max', 'Rex', 'The dog is called Bruno.', 'dog-face'),
    k(1, 'Thandi runs in the wind. What does she do?', 'She runs', 'She sleeps', 'She sings', 'She eats', 'The text says she runs.'),
    k(2, 'Bruno likes to dig. What does Bruno like?', 'To dig', 'To swim', 'To sleep', 'To jump', 'Bruno likes to dig.'),
    k(2, 'Sam sees mud on Bruno\'s nose. Where is the mud?', 'On his nose', 'On his tail', 'On his ear', 'On his paw', 'The mud is on his nose.'),
    k(2, 'Zinhle packs a hat and a towel. Her mom takes her to the beach. Where does she go?', 'To the beach', 'To school', 'To a shop', 'To the farm', 'Her mom takes her to the beach.', 'beach-with-umbrella'),
    k(2, 'Sipho shares his lunch with a friend. Was that kind or unkind?', 'Kind', 'Unkind', 'Rude', 'Silly', 'Sharing is kind.'),
    k(2, 'The ice cream sits in the hot sun. What will happen?', 'It will melt', 'It will freeze', 'It will grow', 'It will jump', 'Hot sun melts ice cream.', 'ice-cream'),
    k(3, 'Bruno digs in the garden. Why is there mud on his nose?', 'He dug in the soil', 'He swam in a pool', 'He slept all day', 'Sam painted it', 'Digging gets mud on his nose.'),
    k(3, 'The road is wet. The sky is dark. What is the weather?', 'Rainy', 'Sunny', 'Snowy', 'Hot', 'Wet roads and dark skies mean rain.', 'cloud-with-rain'),
    k(3, 'Mia yawns and rubs her eyes. How does she feel?', 'Sleepy', 'Hungry', 'Angry', 'Excited', 'Yawning means she is sleepy.'),
    k(3, 'Tebogo has a cold. He sneezes and stays home. What is a good title?', 'Tebogo\'s Cold', 'A Red Hat', 'Fun at School', 'The Big Dog', 'The title should be about the story.'),
    k(3, 'Zinhle packs a hat and a towel for the beach. What will she probably do?', 'Swim in the sea', 'Go to school', 'Sleep in bed', 'Read a book', 'People take towels to swim.'),
    k(4, 'Gogo bakes a cake. Ayanda runs to the kitchen. Why does she run?', 'She smells the cake', 'She is cold', 'She hears rain', 'She lost a shoe', 'The smell of cake makes her run.', 'shortcake'),
    k(4, 'Kabelo puts on a jersey and blows on his hands. What kind of day is it?', 'A cold day', 'A hot day', 'A beach day', 'A birthday', 'Jerseys and cold hands are clues.'),
    k(4, 'Tim runs to school. His bag bounces. Why does it bounce?', 'Because he runs', 'Because it is red', 'Because it is new', 'Because it is empty', 'Running makes the bag bounce.'),
    k(5, 'Which sentence does NOT belong? The cat sleeps. The cat purrs. The car is red.', 'The car is red.', 'The cat sleeps.', 'The cat purrs.', 'All belong.', 'The other sentences are about the cat.', 'cat'),
  ],
};

// ───────────────────────── Unit 34: story elements ─────────────────────────

const STORYMAP = `
<path d="M50 150 H350" stroke="#333" stroke-width="4" stroke-dasharray="8 6"/>
<circle cx="50" cy="150" r="32" fill="#cfe8f7" ${S}/>
<circle cx="125" cy="150" r="32" fill="#d5ecc2" ${S}/>
<circle cx="200" cy="150" r="32" fill="#ffd9d0" ${S}/>
<circle cx="275" cy="150" r="32" fill="#fff1b8" ${S}/>
<circle cx="350" cy="150" r="32" fill="#e5d4f2" ${S}/>
<circle cx="50" cy="143" r="9" fill="#fff" ${S}/><path d="M36 172 q14 -22 28 0 z" fill="#fff" ${S}/>
<path d="M108 156 h34 v-14 l-17 -14 l-17 14 z" fill="#fff" ${S}/><rect x="121" y="147" width="9" height="9" fill="#d5ecc2" ${S}/>
<rect x="196" y="130" width="8" height="26" rx="3" fill="#e05a47" ${S}/><circle cx="200" cy="168" r="5" fill="#e05a47" ${S}/>
<path d="M258 150 h32 m-10 -10 l10 10 l-10 10" fill="none" stroke="#333" stroke-width="3.5" stroke-linecap="round"/>
<path d="M338 172 v-44" stroke="#333" stroke-width="3"/><path d="M338 130 h26 l-8 10 l8 10 h-26 z" fill="#fff" ${S}/>
<path d="M30 230 q20 -20 40 0 q20 -20 40 0 q20 -20 40 0 q20 -20 40 0 q20 -20 40 0 q20 -20 40 0 q20 -20 40 0" fill="none" stroke="#8aa9bd" stroke-width="3" stroke-linecap="round" opacity=".6"/>
`;

const U34: Unit = {
  id: 'english-g-story-elements',
  title: B('Karakters en storie-dele', 'Characters, setting and problem'),
  blurb: B('Wie, waar en wat gaan fout?', 'Who is in it, where is it, and what goes wrong?'),
  pic: 'performing-arts',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Reading and Viewing: Sequence and setting' }, { grade: 1, term: 4, subject: 'English Home Language', topic: 'Reading and Viewing: The problem that starts a story' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Reading and Viewing: Main characters and setting' }, { grade: 3, term: 4, subject: 'English Home Language', topic: 'Reading and Viewing: Characters, problem, plot' }],
  pages: [
    pg('Characters', 'The characters are the people or animals in a story. Mama Duck loses an egg. Mama Duck is the main character. She is the one the story is about.', { pic: 'duck' }),
    pg('Setting', 'The setting is where and when the story happens. It may be a farm, a beach or a desert. It may be morning or night.', { pic: 'desert' }),
    pg('Problem and ending', 'The problem is what goes wrong. The ending tells how it is solved. Mama Duck looks for the egg. At the end she finds it by the pond.', { pic: 'egg', fun: 'Most stories have a beginning, a middle and an end.' }),
    pg('The story map', 'Tap the story map. The characters and the setting start a story. A problem comes. Events happen in order. Then the story ends.', {
      diagram: dg(STORYMAP, [
        ['characters', 50, 150, 'Characters', 'Who is in the story.'],
        ['setting', 125, 150, 'Setting', 'Where and when it happens.'],
        ['problem', 200, 150, 'Problem', 'What goes wrong.'],
        ['events', 275, 150, 'Events', 'What happens next, in order.'],
        ['ending', 350, 150, 'Ending', 'How the story finishes.'],
      ]),
    }),
  ],
  asks: [
    k(1, 'Who is a character?', 'Someone in the story', 'The last page', 'The title', 'A picture only', 'Characters are people or animals in a story.'),
    k(1, 'What is the setting?', 'Where the story happens', 'Who wrote it', 'How it ends', 'What it is called', 'The setting is the place and time.'),
    k(1, 'What is a problem in a story?', 'Something that goes wrong', 'The happy end', 'The title', 'The cover', 'A problem is what goes wrong.'),
    k(1, 'Pule lives in the Kalahari desert. Where does the story happen?', 'In the desert', 'At sea', 'In a city', 'On the moon', 'The setting is the Kalahari desert.', 'desert'),
    k(2, 'Mama Duck loses an egg. Who is the story about?', 'Mama Duck', 'The egg', 'The pond', 'The farmer', 'Mama Duck is the main character.', 'duck'),
    k(2, 'Zodwa\'s ball rolls into the river. What is the problem?', 'The ball is in the river', 'It is sunny', 'She likes school', 'She has a hat', 'The ball is lost in the river.', 'soccer-ball'),
    k(2, 'One morning, Tumi went to the shop. Which words tell when?', 'One morning', 'Tumi', 'went', 'the shop', 'One morning tells the time.'),
    k(2, 'Which is a place?', 'At the beach', 'Sipho', 'Kind', 'Ran', 'A beach is a place.', 'beach-with-umbrella'),
    k(2, 'Which part tells how the problem is solved?', 'The ending', 'The title', 'The cover', 'The author', 'The ending solves the problem.'),
    k(3, 'Zodwa\'s ball rolls into the river. Which ending fits best?', 'Dad gets it with a long stick', 'She eats her lunch', 'The sun is hot', 'It is Monday', 'The ending must fix the problem.'),
    k(3, 'Mouse is stuck in a net. Lion bites the net. Who helps Mouse?', 'Lion', 'A bird', 'A farmer', 'The net', 'Lion bites the net and sets Mouse free.', 'lion'),
    k(3, 'Mouse is stuck in a net. What is the problem?', 'Mouse is stuck', 'Lion is hungry', 'It is night', 'The net is red', 'Mouse cannot get out.', 'mouse-face'),
    k(3, 'Gugu plants a seed and waters it. A green shoot comes up. What is a good title?', 'Gugu\'s Seed', 'The Big Storm', 'A Red Car', 'Lost in Town', 'A good title is about the story.', 'seedling'),
    k(3, 'Which is NOT a character: Mouse, Lion, Forest, Girl?', 'Forest', 'Mouse', 'Lion', 'Girl', 'A forest is a place, so it is the setting.'),
    k(4, 'Zinzi is scared of the dark. Her brother gives her a torch. What solves the problem?', 'The torch', 'The moon', 'A blanket', 'A song', 'The torch gives her light.', 'flashlight'),
    k(4, 'Ben has a new bike. The wheel comes off. What is the problem?', 'The wheel comes off', 'Ben has a bike', 'Ben likes red', 'Ben goes home', 'The broken wheel is what goes wrong.', 'bicycle'),
    k(4, 'In a hot, dry desert, a snake looks for shade. Which words tell the setting?', 'A hot, dry desert', 'A snake', 'Looks for', 'Shade', 'The desert is the place.'),
    k(5, 'Sam shares sweets. Zola shares her pencil. Lerato shares her seat. What is it about?', 'Sharing is kind', 'Sweets are nice', 'School is far', 'Sam is tall', 'All three children share.'),
  ],
};

// ───────────────────────── Unit 35: sequence and cause ─────────────────────────

const CAUSE = `
<rect x="16" y="40" width="148" height="190" rx="14" fill="#e3edf5" ${S}/>
<rect x="236" y="40" width="148" height="190" rx="14" fill="#d5ecc2" ${S}/>
<path d="M44 110 q-14 0 -14 -16 q0 -16 18 -14 q6 -22 32 -18 q22 2 24 22 q22 -2 22 16 q0 10 -12 10 z" fill="#c9d4de" ${S}/>
<g stroke="#4a8fd0" stroke-width="3.5" stroke-linecap="round"><path d="M52 130 l-6 18 M76 130 l-6 18 M100 130 l-6 18 M124 130 l-6 18 M64 164 l-6 18 M88 164 l-6 18 M112 164 l-6 18"/></g>
<ellipse cx="310" cy="196" rx="60" ry="16" fill="#8fc4ee" ${S}/>
<ellipse cx="310" cy="196" rx="34" ry="8" fill="none" stroke="#fff" stroke-width="2.5"/>
<path d="M284 150 l8 -22 l8 22 z M320 150 l8 -22 l8 22 z" fill="#7fb36a" ${S}/>
<path d="M300 100 q10 -18 22 0 q-11 24 -22 0 z" fill="#4a8fd0" ${S}/>
<path d="M172 135 H228 M214 118 l16 17 l-16 17" fill="none" stroke="#333" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="150" y="248" width="100" height="26" rx="13" fill="#fff1b8" ${S}/>
<path d="M170 261 h60" stroke="#333" stroke-width="3" stroke-linecap="round"/>
`;

const U35: Unit = {
  id: 'english-g-sequence-cause',
  title: B('Volgorde en oorsaak', 'First, next, finally and because'),
  blurb: B('Wat het eerste gebeur, en hoekom?', 'What happened first, and why did it happen?'),
  pic: 'right-arrow',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Reading and Viewing: Cause and effect' }, { grade: 2, term: 4, subject: 'English Home Language', topic: 'Reading and Viewing: Sequence, cause and effect' }, { grade: 3, term: 2, subject: 'English Home Language', topic: 'Reading and Viewing: Sequence, setting, cause and effect' }],
  pages: [
    pg('First, next, finally', 'These words put things in order. First Dad mixes the dough. Next he bakes it. Finally we eat the bread.', { pic: 'bread', fun: 'The word then also shows order.' }),
    pg('Because', 'Because tells us why something happened. The road was wet because it rained. The rain is the cause. The wet road is the effect.', {
      diagram: dg(CAUSE, [
        ['cause', 90, 120, 'Cause', 'The cause is why it happened. Here it is rain.'],
        ['arrow', 200, 135, 'Because', 'The arrow shows that the cause leads to the effect.'],
        ['effect', 310, 190, 'Effect', 'The effect is what happened. Here there is a puddle.'],
        ['drops', 106, 156, 'Raindrops', 'The rain falls from the cloud.'],
      ]),
    }),
    pg('What happens next?', 'We can guess what comes next. Dark clouds come. Gogo takes in the washing. Next it will rain.', { pic: 'cloud-with-rain' }),
  ],
  asks: [
    k(1, 'Which word starts a list of steps?', 'First', 'Finally', 'Because', 'Never', 'First comes at the start.'),
    k(1, 'Which word comes at the end of the steps?', 'Finally', 'First', 'Because', 'Next', 'Finally comes last.'),
    k(1, 'Which word tells why?', 'Because', 'First', 'Next', 'Finally', 'Because gives the reason.'),
    k(1, 'What do we do first: put on shoes or put on socks?', 'Put on socks', 'Put on shoes', 'Tie the laces', 'Walk to school', 'Socks go on before shoes.', 'socks'),
    k(2, 'First I wake up. Next I eat. Finally I go to school. What do I do last?', 'Go to school', 'Wake up', 'Eat', 'Sleep', 'Finally means last.'),
    k(2, 'The road is wet because it ___.', 'rained', 'snowed', 'burned', 'sang', 'Rain makes a road wet.', 'cloud-with-rain'),
    k(2, 'What is the cause: the road was wet because it rained?', 'The rain', 'The road', 'The wet', 'The shoes', 'The rain is why it happened.'),
    k(2, 'Mia is cold, so she puts on a jersey. What is the cause?', 'She is cold', 'She likes red', 'It is Monday', 'She is hungry', 'Being cold is the reason.'),
    k(2, 'Seed, tiny plant, big tree. Which comes first?', 'Seed', 'Tiny plant', 'Big tree', 'Fruit', 'A plant starts as a seed.', 'seedling'),
    k(3, 'Dark clouds come. Gogo takes in the washing. What will happen next?', 'It will rain', 'It will snow', 'It will be hot', 'It will be night', 'Dark clouds bring rain.', 'cloud-with-rain'),
    k(3, 'The girl broke a window. Why did she get into trouble?', 'She broke a window', 'She ate lunch', 'She was tall', 'She had a hat', 'Breaking the window was the cause.'),
    k(3, 'Tom fell off his bike because the hill was steep. Why did Tom fall?', 'The hill was steep', 'He had a hat', 'He was hungry', 'The bike was red', 'The steep hill was the cause.', 'bicycle'),
    k(3, 'Bake the cake, mix the dough, eat the cake. Which step is first?', 'Mix the dough', 'Bake the cake', 'Eat the cake', 'Wash the plate', 'We mix before we bake.', 'shortcake'),
    k(3, 'Ayanda was late because she missed the bus. What happened to Ayanda?', 'She was late', 'She was early', 'She won', 'She slept', 'Being late is the effect.', 'bus'),
    k(4, 'First the baby cries. Next Mama feeds him. Finally he sleeps. What happens in the middle?', 'Mama feeds him', 'He cries', 'He sleeps', 'He runs', 'Next comes in the middle.'),
    k(4, 'Ice cream is left in the sun. Next we find a puddle. What is the effect?', 'It melts', 'It grows', 'It freezes', 'It sings', 'Heat makes ice cream melt.', 'ice-cream'),
    k(4, 'Zola plants a seed. She waters it every day. What will happen next?', 'A shoot will grow', 'The seed will sing', 'It will turn to stone', 'It will fly away', 'Water helps seeds grow.', 'seedling'),
    k(5, 'The cup fell. It broke. Dad sweeps up. Which is the cause of the broken cup?', 'It fell', 'Dad swept', 'It was white', 'It was Monday', 'The fall broke the cup.'),
  ],
};

// ───────────────────────── Unit 36: rhymes, poems and songs ─────────────────────────

const U36: Unit = {
  id: 'english-g-rhymes-poems',
  title: B('Rympies, gedigte en liedjies', 'Rhymes, poems and songs'),
  blurb: B('Woorde wat dieselfde klink', 'Words that end with the same sound'),
  pic: 'musical-note',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'English Home Language', topic: 'Reading and Viewing: Rhymes, poems and songs' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Reading and Viewing: Nursery rhymes, poems and songs and their formats' }, { grade: 3, term: 3, subject: 'English Home Language', topic: 'Reading and Viewing: Different poem types' }],
  pages: [
    pg('Rhyming words', 'Words that end with the same sound rhyme. Cat and hat rhyme. Sun and run rhyme. Bed and red rhyme.', { pic: 'musical-note', fun: 'Poets love to use rhyme.' }),
    pg('A morning poem', 'The sun comes up, the sky is red. The birds all sing. I jump out of bed. The words red and bed rhyme.', { pic: 'sunrise' }),
    pg('A rain poem', 'Rain, rain on the tin roof, drip, drop, pitter-pat. I stay warm and dry inside and stroke my sleepy cat. The poem is about rain.', { pic: 'cloud-with-rain' }),
    pg('Poems and songs', 'A poem is made of short lines. A song is a poem we sing. A nursery rhyme is a short rhyme for young children.', { pic: 'musical-score' }),
  ],
  asks: [
    k(1, 'Which word rhymes with cat?', 'hat', 'cup', 'dog', 'sun', 'Cat and hat end the same.', 'cat'),
    k(1, 'Which word rhymes with sun?', 'run', 'sit', 'bed', 'pot', 'Sun and run end the same.', 'sun'),
    k(1, 'Which word rhymes with bed?', 'red', 'bin', 'cup', 'dog', 'Bed and red rhyme.'),
    k(1, 'Which word rhymes with tree?', 'bee', 'ant', 'dog', 'pen', 'Tree and bee rhyme.', 'honeybee'),
    k(1, 'A song is a poem we ___.', 'sing', 'eat', 'draw', 'throw', 'We sing songs.'),
    k(2, 'Which word rhymes with pat?', 'cat', 'dog', 'cup', 'tree', 'Pat and cat rhyme.'),
    k(2, 'Which pair rhymes?', 'fish and dish', 'cat and dog', 'sun and moon', 'bee and ant', 'Fish and dish end the same.', 'fish'),
    k(2, 'Which word finishes: I jump out of ___. (rhymes with red)', 'bed', 'house', 'tree', 'car', 'Bed rhymes with red.', 'bed'),
    k(2, 'A short rhyme for young children is a ___.', 'nursery rhyme', 'map', 'recipe', 'sign', 'It is called a nursery rhyme.'),
    k(2, 'Rain, rain, drip, drop, pitter-pat. What is the poem about?', 'Rain', 'Sun', 'Snow', 'Wind', 'It is about rain.', 'cloud-with-rain'),
    k(3, 'I stay warm and dry and stroke my sleepy ___. Which word rhymes with pat?', 'cat', 'dog', 'bird', 'mouse', 'Cat rhymes with pat.', 'cat'),
    k(3, 'Humpty Dumpty sat on a wall. Humpty Dumpty had a great ___.', 'fall', 'day', 'jump', 'nap', 'Fall rhymes with wall.'),
    k(3, 'The sun comes up, the sky is red. The birds all sing, I jump out of bed. Which words rhyme?', 'red and bed', 'up and sing', 'sky and sun', 'birds and out', 'Red and bed end the same.'),
    k(3, 'Which word does NOT rhyme with tap?', 'cup', 'map', 'cap', 'nap', 'Cup does not end like tap.'),
    k(3, 'A poem is made of short ___.', 'lines', 'maps', 'covers', 'numbers', 'Poems are written in short lines.'),
    k(4, 'The sky is red when the sun comes up. When is this?', 'At sunrise', 'At midnight', 'At lunch', 'In the rain', 'The sun comes up at sunrise.', 'sunrise'),
    k(4, 'Which word does NOT rhyme with light?', 'lamp', 'night', 'kite', 'bite', 'Lamp ends in a different sound.'),
    k(5, 'Which word rhymes with blue but is spelt differently?', 'shoe', 'blow', 'bell', 'boy', 'Shoe and blue sound alike.', 'running-shoe'),
  ],
};

// ───────────────────────── Unit 37: pictures, labels, calendars and charts ─────────────────────────

const CAL = `
<rect x="40" y="20" width="320" height="38" rx="8" fill="#e5d4f2" ${S}/>
<rect x="40" y="62" width="320" height="30" fill="#cfe8f7" ${S}/>
<g fill="#fff" ${S}>
<rect x="40" y="92" width="46" height="36"/><rect x="86" y="92" width="46" height="36"/><rect x="132" y="92" width="46" height="36"/><rect x="178" y="92" width="46" height="36"/><rect x="224" y="92" width="46" height="36"/><rect x="270" y="92" width="45" height="36"/><rect x="315" y="92" width="45" height="36"/>
<rect x="40" y="128" width="46" height="36"/><rect x="86" y="128" width="46" height="36"/><rect x="132" y="128" width="46" height="36"/><rect x="178" y="128" width="46" height="36"/><rect x="224" y="128" width="46" height="36"/><rect x="270" y="128" width="45" height="36"/><rect x="315" y="128" width="45" height="36"/>
<rect x="40" y="164" width="46" height="36"/><rect x="86" y="164" width="46" height="36"/><rect x="132" y="164" width="46" height="36"/><rect x="178" y="164" width="46" height="36"/><rect x="224" y="164" width="46" height="36"/><rect x="270" y="164" width="45" height="36"/><rect x="315" y="164" width="45" height="36"/>
<rect x="40" y="200" width="46" height="36"/><rect x="86" y="200" width="46" height="36"/><rect x="132" y="200" width="46" height="36"/><rect x="178" y="200" width="46" height="36"/><rect x="224" y="200" width="46" height="36"/><rect x="270" y="200" width="45" height="36"/><rect x="315" y="200" width="45" height="36"/>
</g>
<rect x="270" y="164" width="45" height="36" fill="#ffd54a" ${S}/>
<g fill="#8aa9bd"><circle cx="63" cy="77" r="4"/><circle cx="109" cy="77" r="4"/><circle cx="155" cy="77" r="4"/><circle cx="201" cy="77" r="4"/><circle cx="247" cy="77" r="4"/><circle cx="292" cy="77" r="4"/><circle cx="337" cy="77" r="4"/></g>
<path d="M120 39 h160" stroke="#333" stroke-width="4" stroke-linecap="round"/>
<path d="M283 182 h20" stroke="#333" stroke-width="3" stroke-linecap="round"/>
`;

const GRAPH = (walk: number, bus: number, car: number): string => {
  const row = (y: number, n: number, color: string) => {
    let s = `<rect x="20" y="${y}" width="60" height="42" rx="8" fill="${color}" ${S}/>`;
    for (let i = 0; i < n; i++) s += `<circle cx="${112 + i * 36}" cy="${y + 21}" r="14" fill="${color}" ${S}/>`;
    return s;
  };
  return `<rect x="10" y="10" width="380" height="280" rx="12" fill="#fffdf2" ${S}/>${row(36, walk, '#cfe8f7')}${row(100, bus, '#ffd9a8')}${row(164, car, '#d5ecc2')}<path d="M90 30 V220" stroke="#333" stroke-width="2"/><rect x="100" y="244" width="200" height="28" rx="8" fill="#e5d4f2" ${S}/>`;
};

const U37: Unit = {
  id: 'english-g-reading-graphics',
  title: B('Prente, kalenders en grafieke', 'Reading signs, calendars and charts'),
  blurb: B('Lees prente, etikette en tabelle', 'Read labels, calendars and picture graphs'),
  pic: 'calendar',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Reading and Viewing: Posters, pictures and a simple calendar' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Reading and Viewing: Pictures, calendars, adverts and posters' }, { grade: 3, term: 3, subject: 'English Home Language', topic: 'Reading and Viewing: Graphs, charts and maps' }],
  pages: [
    pg('Labels and signs', 'A label tells what something is. A tin of beans has a label that says beans. A sign tells us what to do. A STOP sign says stop.', { pic: 'stop-sign' }),
    pg('A calendar', 'A calendar shows the days of a month. A week has seven days. Tap the calendar. The yellow box is the day of the party.', {
      diagram: dg(CAL, [
        ['month', 200, 39, 'Month', 'The month and its name are at the top.'],
        ['days', 63, 77, 'Days of the week', 'Each column is one day of the week.'],
        ['week', 130, 146, 'A week', 'One row is one week of seven days.'],
        ['party', 292, 182, 'Party day', 'The yellow box shows the day of the party.'],
      ]),
      fun: 'There are twelve months in a year.',
    }),
    pg('A picture graph', 'A picture graph counts with pictures. Each circle is one child. Look at the rows. The longest row has the most.', {
      diagram: dg(GRAPH(4, 6, 2), [
        ['walk', 190, 57, 'Walk', 'Four children walk to school.'],
        ['bus', 226, 121, 'Bus', 'Six children come by bus. This is the longest row.'],
        ['car', 154, 185, 'Car', 'Two children come by car. This is the shortest row.'],
        ['title', 200, 258, 'Title', 'The title says what the graph is about.'],
      ]),
    }),
    pg('Posters', 'A poster or advert tells us something. It may say what to buy or where to go. Read the big words first, then the small words.', { pic: 'loudspeaker' }),
  ],
  asks: [
    k(1, 'How many days are in a week?', '7', '5', '10', '12', 'A week has seven days.', 'calendar'),
    k(1, 'How many months are in a year?', '12', '7', '10', '30', 'A year has twelve months.'),
    k(1, 'Which day comes after Monday?', 'Tuesday', 'Sunday', 'Friday', 'Wednesday', 'Tuesday follows Monday.'),
    k(1, 'Which day comes before Friday?', 'Thursday', 'Saturday', 'Monday', 'Sunday', 'Thursday is before Friday.'),
    k(2, 'A label on a tin says beans. What is inside?', 'Beans', 'Peas', 'Rice', 'Milk', 'The label tells what is inside.'),
    k(2, 'Which month comes after January?', 'February', 'December', 'March', 'April', 'February follows January.'),
    k(2, 'Which is a day of the week?', 'Friday', 'April', 'Summer', 'Noon', 'Friday is a day.'),
    k(2, 'A poster says: Ice cream R5. What does ice cream cost?', 'R5', 'R50', '5c', 'R15', 'The poster says R5.', 'ice-cream'),
    k(2, 'A calendar says the party is on Saturday 14 March. What day is the party?', 'Saturday', 'Friday', 'Sunday', 'Monday', 'The party is on a Saturday.', 'party-popper'),
    k(3, 'Walk 4, bus 6, car 2. How many children come by bus?', '6', '4', '2', '12', 'The bus row has six circles.', 'bus'),
    k(3, 'Walk 4, bus 6, car 2. Which way do most children come?', 'By bus', 'By car', 'On foot', 'By bike', 'The bus row is the longest.'),
    k(3, 'Walk 4, bus 6, car 2. Which way do the fewest come?', 'By car', 'By bus', 'On foot', 'By train', 'The car row is the shortest.', 'automobile'),
    k(3, 'A poster says: Sale today only! How long is the sale?', 'One day', 'One week', 'One month', 'One year', 'Today only means one day.'),
    k(3, 'The shop is left of the school. The park is right of the school. What is in the middle?', 'The school', 'The shop', 'The park', 'The road', 'The school is between the two.', 'school'),
    k(4, 'Walk 4, bus 6, car 2. How many children are there in all?', '12', '10', '8', '14', '4 + 6 + 2 = 12.'),
    k(4, 'Walk 4, bus 6, car 2. How many more come by bus than by car?', '4', '2', '6', '8', '6 take away 2 is 4.'),
    k(4, 'A calendar week starts on Monday. What is the last day?', 'Sunday', 'Saturday', 'Friday', 'Monday', 'Monday to Sunday is seven days.'),
    k(5, 'Today is Wednesday. What day is it in three days?', 'Saturday', 'Friday', 'Thursday', 'Sunday', 'Thursday, Friday, Saturday.'),
  ],
};

// ───────────────────────── Unit 38: write a good sentence ─────────────────────────

const CAPTION = `
<rect x="40" y="20" width="320" height="180" rx="12" fill="#cfe8f7" ${S}/>
<path d="M40 160 q80 -30 160 0 t160 0 V190 a12 12 0 0 1 -12 12 H52 a12 12 0 0 1 -12 -12 z" fill="#a9d18e" ${S}/>
<circle cx="310" cy="64" r="20" fill="#ffd54a" ${S}/>
<ellipse cx="190" cy="140" rx="46" ry="26" fill="#d9a066" ${S}/>
<circle cx="238" cy="112" r="22" fill="#d9a066" ${S}/>
<path d="M226 94 l-4 -18 l14 10 z" fill="#b57e45" ${S}/>
<circle cx="244" cy="108" r="3" fill="#333"/><circle cx="256" cy="116" r="4" fill="#333"/>
<path d="M158 160 v26 M178 164 v22 M208 164 v22 M226 160 v26 M145 126 q-26 -16 -22 -34" fill="none" stroke="#333" stroke-width="5" stroke-linecap="round"/>
<rect x="40" y="224" width="320" height="52" rx="10" fill="#fff" ${S}/>
<rect x="56" y="236" width="22" height="28" rx="4" fill="#ffb0a0" ${S}/>
<path d="M88 256 h210" stroke="#333" stroke-width="4" stroke-linecap="round"/>
<circle cx="326" cy="258" r="5" fill="#333"/>
`;

const U38: Unit = {
  id: 'english-g-writing-sentences',
  title: B('Skryf ŉ goeie sin', 'Write a good sentence'),
  blurb: B('Hoofletter, punt en nuus', 'Capital letter, full stop and telling your news'),
  pic: 'pencil',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Writing: Sentences with capitals and full stops' }, { grade: 1, term: 4, subject: 'English Home Language', topic: 'Writing: At least three sentences of news or a story' }, { grade: 2, term: 1, subject: 'English Home Language', topic: 'Writing: Sentences about own news' }],
  pages: [
    pg('A sentence', 'A sentence tells who and what. It starts with a capital letter. It ends with a full stop. The dog runs.', { pic: 'dog' }),
    pg('A caption', 'A caption is a sentence under a picture. It tells what the picture shows. Tap the picture. A caption starts with a capital and ends with a full stop.', {
      diagram: dg(CAPTION, [
        ['picture', 200, 80, 'Picture', 'The picture shows a dog running.'],
        ['capital', 67, 250, 'Capital letter', 'The sentence starts with a capital letter.'],
        ['words', 190, 256, 'The sentence', 'The words tell who and what.'],
        ['stop', 326, 258, 'Full stop', 'The sentence ends with a full stop.'],
      ]),
    }),
    pg('Tell your news', 'Tell news in order. Today I went to the shop. I bought bread. Then I came home. Use words like today, then and last.', { pic: 'shopping-cart' }),
    pg('Names and I', 'Names start with a capital letter. The word I is always a capital. My name is Sipho. I am seven.', { pic: 'waving-hand' }),
  ],
  asks: [
    k(1, 'Which is a sentence?', 'The cat sleeps.', 'The cat', 'sleeps on', 'on the mat', 'A sentence tells a whole idea.', 'cat'),
    k(1, 'What does a sentence start with?', 'A capital letter', 'A full stop', 'A number', 'A picture', 'Sentences start with a capital.'),
    k(1, 'What does a sentence end with?', 'A full stop', 'A capital letter', 'A space', 'A line', 'Sentences end with a full stop.'),
    k(1, 'Which caption fits the picture?', 'A dog runs.', 'A red car.', 'The sun is hot.', 'We eat cake.', 'The picture shows a dog running.', 'dog'),
    k(1, 'Which is the full stop?', '.', ',', '?', '!', 'A full stop is a dot.'),
    k(2, 'Which sentence is written correctly?', 'The dog is big.', 'the dog is big', 'The dog is big', 'the Dog is big.', 'It has a capital and a full stop.'),
    k(2, 'How should we write the name Sipho?', 'My name is Sipho.', 'my name is Sipho.', 'My name is sipho.', 'my name is sipho', 'Names need a capital letter.'),
    k(2, 'Which word is always a capital: I, a, we, my?', 'I', 'a', 'we', 'my', 'The word I is always a capital.'),
    k(2, 'Put in order: bag my is red.', 'My bag is red.', 'Bag red my is.', 'Is my red bag.', 'Red bag is my.', 'Only one order makes sense.', 'backpack'),
    k(2, 'Which sentence is news about yesterday?', 'Yesterday I played soccer.', 'Tomorrow I will play.', 'I like to play.', 'I am playing now.', 'Yesterday tells us it is past.', 'soccer-ball'),
    k(3, 'Which starter fits your news?', 'Today I ...', 'Never ...', 'Because ...', 'Why ...', 'Today I starts a piece of news.'),
    k(3, 'First I woke up. Then I ate. Last I went to school. What did I do last?', 'Went to school', 'Woke up', 'Ate', 'Slept', 'Last means at the end.'),
    k(3, 'Which sentence has a capital and a full stop?', 'We play ball.', 'we play ball.', 'We play ball', 'we play ball', 'It has both.'),
    k(3, 'What is wrong? my dog is brown.', 'It needs a capital', 'It needs a comma', 'It has no words', 'It is too long', 'The first word needs a capital.', 'dog-face'),
    k(3, 'Which has a capital for a name?', 'Today Lerato smiled.', 'today lerato smiled.', 'Today lerato smiled.', 'today Lerato smiled.', 'Lerato is a name, so it needs a capital.'),
    k(4, 'Which is NOT a sentence?', 'The big red', 'I see a bird.', 'We like cake.', 'It is hot.', 'It does not tell a whole idea.'),
    k(4, 'Which caption fits? The picture shows two girls eating mango.', 'Two girls eat mango.', 'A boy kicks a ball.', 'The cat sleeps.', 'It is raining.', 'The caption matches the picture.', 'mango'),
    k(5, 'Which news is in the right order? 1 I woke. 2 I ate. 3 I went to school.', '1, 2, 3', '3, 2, 1', '2, 1, 3', '2, 3, 1', 'We wake up, then eat, then go to school.'),
  ],
};

// ───────────────────────── Unit 39: from sentences to a paragraph ─────────────────────────

const PARA = `
<rect x="60" y="14" width="280" height="34" rx="8" fill="#e5d4f2" ${S}/>
<path d="M120 31 h160" stroke="#333" stroke-width="4" stroke-linecap="round"/>
<rect x="60" y="62" width="280" height="38" rx="8" fill="#cfe8f7" ${S}/>
<path d="M92 81 h226" stroke="#333" stroke-width="3" stroke-linecap="round"/>
<rect x="60" y="106" width="280" height="86" rx="8" fill="#fff1b8" ${S}/>
<g stroke="#333" stroke-width="3" stroke-linecap="round"><path d="M74 124 h252 M74 142 h240 M74 160 h252 M74 178 h180"/></g>
<rect x="60" y="198" width="280" height="38" rx="8" fill="#d5ecc2" ${S}/>
<path d="M74 217 h200" stroke="#333" stroke-width="3" stroke-linecap="round"/>
<path d="M60 250 h280" stroke="#8aa9bd" stroke-width="3" stroke-dasharray="6 6"/>
`;

const U39: Unit = {
  id: 'english-g-writing-paragraph',
  title: B('Van sinne na ŉ paragraaf', 'From sentences to a paragraph'),
  blurb: B('Sinne wat saam oor een ding gaan', 'Sentences that belong together'),
  pic: 'page-facing-up',
  ages: ['6-8'],
  caps: [{ grade: 2, term: 2, subject: 'English Home Language', topic: 'Writing: A paragraph of five sentences' }, { grade: 3, term: 1, subject: 'English Home Language', topic: 'Writing: One paragraph of eight sentences' }, { grade: 3, term: 2, subject: 'English Home Language', topic: 'Writing: Two paragraphs' }],
  pages: [
    pg('A paragraph', 'A paragraph is a group of sentences about one idea. I have a cat called Mimi. She is grey. She likes milk. All the sentences are about Mimi.', { pic: 'page-facing-up' }),
    pg('Parts of a paragraph', 'The first sentence tells the idea. The next sentences give details. The last sentence ends the paragraph. A title tells what it is about.', {
      diagram: dg(PARA, [
        ['title', 200, 31, 'Title', 'The title tells what the writing is about.'],
        ['first', 76, 81, 'First sentence', 'The first sentence tells the main idea.'],
        ['details', 200, 148, 'Details', 'The details tell more about the idea.'],
        ['last', 76, 217, 'Last sentence', 'The last sentence ends the paragraph.'],
      ]),
    }),
    pg('Story words', 'Story words help us write in order. A story starts with once upon a time or one day. It ends with in the end.', { pic: 'sparkles', fun: 'Many old stories start with the words once upon a time.' }),
  ],
  asks: [
    k(1, 'What is a paragraph?', 'Sentences about one idea', 'One word', 'A picture', 'A page number', 'A paragraph holds sentences about one idea.'),
    k(1, 'What does a title tell us?', 'What it is about', 'Who is tall', 'What time it is', 'Where we live', 'A title names the topic.'),
    k(1, 'Which words start a story?', 'Once upon a time', 'The end', 'Goodbye', 'In the end', 'Many stories start that way.'),
    k(1, 'How many sentences are in: I see a bird. It is blue. It sings.', '3', '2', '4', '1', 'There are three full stops.', 'bird'),
    k(2, 'Which sentence tells the main idea? I have a dog. He is brown. He likes bones.', 'I have a dog.', 'He is brown.', 'He likes bones.', 'None of them.', 'The first sentence tells the idea.', 'dog-face'),
    k(2, 'Which words end a story?', 'In the end', 'Once upon a time', 'One day', 'Hello', 'In the end finishes a story.'),
    k(2, 'Which sentence does NOT belong? I have a dog. He is brown. The sun is hot.', 'The sun is hot.', 'He is brown.', 'I have a dog.', 'All belong.', 'The sun is not about the dog.'),
    k(2, 'Which is the best first sentence about my cat?', 'I have a cat called Mimi.', 'The bus is late.', 'It is Monday.', 'We like cake.', 'It tells the main idea.', 'cat'),
    k(2, 'Which word means the story is starting?', 'One day', 'Finally', 'The end', 'Bye', 'One day starts the events.'),
    k(3, 'The first sentence of a paragraph tells the ___.', 'main idea', 'last word', 'page number', 'author', 'It introduces the idea.'),
    k(3, 'Which is the best title? Sentences about frogs.', 'All About Frogs', 'My Red Shoes', 'The Hot Day', 'A Big Bus', 'The title must match the sentences.', 'frog'),
    k(3, 'Which sentence is a detail about a cat? I have a cat.', 'She has soft fur.', 'The bus is blue.', 'I like rain.', 'Gogo is old.', 'A detail tells more about the cat.'),
    k(3, 'Which sentence is a good ending? We went to the beach.', 'It was a great day.', 'Once upon a time.', 'The bus is blue.', 'What is a dog?', 'It finishes the paragraph.', 'beach-with-umbrella'),
    k(3, 'A paragraph has 5 sentences. How many ideas should it have?', 'One', 'Two', 'Five', 'Ten', 'A paragraph has one idea.'),
    k(4, 'Which sentence does NOT belong? Zinhle loves her garden. She grows beans. She plays chess.', 'She plays chess.', 'She grows beans.', 'Zinhle loves her garden.', 'All belong.', 'Chess is not about the garden.'),
    k(4, 'Put in order. 1 He was hungry. 2 He ate bread. 3 Tom woke up. Which is first?', 'Tom woke up.', 'He was hungry.', 'He ate bread.', 'None.', 'Waking comes first.'),
    k(4, 'In the end, the lost puppy came home. Which part of the story is this?', 'The ending', 'The beginning', 'The title', 'The cover', 'In the end shows the ending.', 'dog'),
    k(5, 'Which is the best first sentence for: Rain falls. Rivers fill. Plants drink.', 'Rain helps nature.', 'I like cake.', 'The bus is late.', 'Gogo has a hat.', 'All the details are about rain helping nature.', 'cloud-with-rain'),
  ],
};

// ───────────────────────── Unit 40: cards, letters, lists and recipes ─────────────────────────

const LETTER = `
<rect x="60" y="12" width="280" height="276" rx="10" fill="#fffdf2" ${S}/>
<path d="M232 36 h90" stroke="#333" stroke-width="4" stroke-linecap="round"/>
<rect x="78" y="58" width="88" height="22" rx="6" fill="#cfe8f7" ${S}/>
<g stroke="#8aa9bd" stroke-width="3" stroke-linecap="round"><path d="M78 108 h244 M78 128 h230 M78 148 h244 M78 168 h210"/></g>
<rect x="78" y="196" width="104" height="22" rx="6" fill="#ffd9d0" ${S}/>
<rect x="78" y="228" width="80" height="26" rx="6" fill="#d5ecc2" ${S}/>
`;

const U40: Unit = {
  id: 'english-g-writing-formats',
  title: B('Kaartjies, briewe en resepte', 'Cards, letters, lists and recipes'),
  blurb: B('Elke soort skryfwerk het ŉ plan', 'Each kind of writing has its own plan'),
  pic: 'envelope',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 3, subject: 'English Home Language', topic: 'Writing: Get-well card message' }, { grade: 2, term: 2, subject: 'English Home Language', topic: 'Writing: Thank-you card and letter format' }, { grade: 2, term: 4, subject: 'English Home Language', topic: 'Writing: Recipe' }, { grade: 3, term: 2, subject: 'English Home Language', topic: 'Writing: One-week weather diary' }, { grade: 3, term: 3, subject: 'English Home Language', topic: 'Writing: Diary entry and letter to a relative' }],
  pages: [
    pg('Cards', 'A card says something kind. A get-well card says: Get well soon! A thank-you card says: Thank you for the gift. An invitation says: Please come to my party!', { pic: 'birthday-cake' }),
    pg('A letter', 'A letter has a date, a greeting, a message and a goodbye with your name. The greeting says Dear Gogo.', {
      diagram: dg(LETTER, [
        ['date', 276, 36, 'Date', 'The date goes at the top.'],
        ['greeting', 122, 69, 'Greeting', 'The greeting says Dear and the name.'],
        ['message', 200, 138, 'Message', 'The message tells your news.'],
        ['goodbye', 130, 207, 'Goodbye', 'The goodbye says Love from or Yours.'],
        ['name', 118, 241, 'Your name', 'Last, write your name.'],
      ]),
    }),
    pg('Lists and recipes', 'A list uses commas: eggs, milk and flour. A recipe says what you need, then the steps. First mix. Next bake. Finally eat.', { pic: 'cooking' }),
    pg('A diary', 'A diary tells about your day. Write the date and the weather first. Then say what you did.', { pic: 'notebook', fun: 'Many famous people kept a diary.' }),
  ],
  asks: [
    k(1, 'Which card says Get well soon?', 'A get-well card', 'A birthday card', 'A thank-you card', 'A new-year card', 'It wishes someone to feel better.'),
    k(1, 'Which line is an invitation?', 'Please come to my party!', 'Thank you for the gift.', 'Get well soon.', 'Sit down.', 'An invitation asks someone to come.', 'party-popper'),
    k(1, 'Which line is a thank you?', 'Thank you for the gift.', 'Please come to my party.', 'Get well soon.', 'Go away.', 'It thanks someone.', 'wrapped-gift'),
    k(1, 'Which part is the greeting? Dear Gogo, ...', 'Dear Gogo,', 'Love from Mia', 'Today is hot.', '12 May', 'Dear Gogo greets the reader.'),
    k(1, 'What goes first in a letter?', 'The date', 'Your name', 'The goodbye', 'A picture', 'The date goes at the top.'),
    k(2, 'Which is a goodbye line?', 'Love from Mia', 'Dear Gogo', 'The sun is hot.', '12 May', 'The goodbye says Love from.'),
    k(2, 'Eggs, milk ___ flour. Which word fits?', 'and', 'but', 'under', 'ran', 'We use and before the last item.'),
    k(2, 'Which word do we use to join items in a list?', 'Commas', 'Capitals', 'Full stops', 'Spaces only', 'We use commas in a list.'),
    k(2, 'A recipe says: Mix, bake, eat. Which step is first?', 'Mix', 'Bake', 'Eat', 'Wash up', 'We mix before we bake.', 'cooking'),
    k(2, 'What do we write first in a diary?', 'The date', 'The goodbye', 'A greeting', 'A price', 'A diary starts with the date.'),
    k(3, 'Get well soon, Tumi! Who is the card for?', 'Tumi', 'Gogo', 'The teacher', 'The dog', 'The name tells who it is for.'),
    k(3, 'A recipe lists what you need first. What are they called?', 'Ingredients', 'Greetings', 'Titles', 'Captions', 'Ingredients are the things we need.', 'egg'),
    k(3, 'Which line belongs in a diary?', 'Today I went to the beach.', 'Please come to my party.', 'Get well soon.', 'Thank you for the gift.', 'A diary tells about your day.'),
    k(3, 'Which is a thank-you card for a book?', 'Thank you for the book.', 'Happy birthday.', 'Please come.', 'Get well soon.', 'It thanks the giver.', 'books'),
    k(3, 'I need bread, jam and milk. How many things are in the list?', '3', '2', '4', '5', 'Bread, jam and milk are three things.', 'bread'),
    k(4, 'Put the recipe in order: 1 bake 2 mix 3 eat. Which is the right order?', '2, 1, 3', '1, 2, 3', '3, 1, 2', '3, 2, 1', 'Mix, bake, eat.'),
    k(4, 'Which is the best diary start? 12 May. Sunny.', 'Today I played at the park.', 'Dear Gogo,', 'Please come to my party.', 'Love from Mia', 'A diary says what you did.', 'sun'),
    k(4, 'Dear Gogo, I miss you. Love from Mia. What kind of writing is it?', 'A letter', 'A recipe', 'A list', 'A poem', 'It has a greeting and a goodbye.', 'envelope'),
    k(5, 'Which is a correct list? Choose the one with commas and and.', 'pens, pencils and paper', 'pens pencils and, paper', 'pens and, pencils paper', 'and pens, pencils paper', 'Commas separate items and and goes before the last.'),
  ],
};

// ───────────────────────── Unit 41: letter shapes, capitals and neat writing ─────────────────────────

const LINES = `
<rect x="20" y="30" width="360" height="240" rx="12" fill="#fffdf2" ${S}/>
<path d="M20 60 H380 M20 170 H380" stroke="#4a8fd0" stroke-width="2.5"/>
<path d="M20 110 H380" stroke="#e08a7a" stroke-width="2.5" stroke-dasharray="8 6"/>
<path d="M20 220 H380" stroke="#9dc3e6" stroke-width="2" stroke-dasharray="3 5"/>
<g fill="none" stroke="#333" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
<path d="M100 60 V170"/><circle cx="130" cy="140" r="30"/>
<circle cx="230" cy="140" r="30"/><path d="M260 110 V170"/>
<circle cx="330" cy="140" r="30"/><path d="M360 110 V196 q0 18 -20 18 h-14"/>
</g>
<circle cx="100" cy="52" r="8" fill="#6bbf59" ${S}/>
`;

const U41: Unit = {
  id: 'english-g-handwriting',
  title: B('Letters, hoofletters en netjiese skryfwerk', 'Letter shapes, capitals and neat writing'),
  blurb: B('Lang, kort en met stertjies', 'Tall, short and tailed letters, and spaces'),
  pic: 'writing-hand',
  ages: ['6-8'],
  caps: [{ grade: 1, term: 1, subject: 'English Home Language', topic: 'Handwriting: Pre-writing patterns and lower-case letters' }, { grade: 1, term: 3, subject: 'English Home Language', topic: 'Handwriting: Capital letters and numerals' }, { grade: 2, term: 3, subject: 'English Home Language', topic: 'Handwriting: Start of joined script' }, { grade: 3, term: 2, subject: 'English Home Language', topic: 'Handwriting: Joined script' }],
  pages: [
    pg('Letters sit on the line', 'Letters sit on the line. Tall letters reach the top: b, d, h, l, t. Short letters stay small: a, c, e, m, o. Some letters have a tail: g, j, p, q, y.', {
      diagram: dg(LINES, [
        ['top', 50, 60, 'Top line', 'Tall letters reach up to the top line.'],
        ['base', 50, 170, 'Base line', 'Letters sit on the base line.'],
        ['tall', 100, 90, 'A tall letter', 'The letter b is tall.'],
        ['tail', 360, 190, 'A tail', 'The letter g has a tail that drops below the line.'],
      ]),
    }),
    pg('Capital letters', 'Capital letters are big. We use them at the start of a sentence and for names. Thabo starts with T. The capital for m is M.', { pic: 'input-latin-uppercase' }),
    pg('Space between words', 'Leave a finger space between words. This helps people read. The cat sat is easy to read. Thecatsat is not.', { pic: 'raised-hand' }),
    pg('Joined writing', 'In joined writing the letters hold hands with little tails. We join letters in words like at, in and on.', { pic: 'writing-hand', fun: 'Joined writing is also called cursive.' }),
  ],
  asks: [
    k(1, 'Which letter is tall?', 'b', 'a', 'c', 'e', 'The letter b reaches the top line.'),
    k(1, 'Which letter is short?', 'a', 'b', 'd', 'h', 'The letter a is a short letter.'),
    k(1, 'Which letter has a tail?', 'g', 'a', 'o', 'e', 'The letter g has a tail below the line.'),
    k(1, 'Where do letters sit?', 'On the line', 'Under the line', 'In the air', 'On the page edge', 'Letters sit on the line.'),
    k(1, 'How big is the space between words?', 'One finger', 'No space', 'A big hand', 'A tiny dot', 'One finger space is right.', 'raised-hand'),
    k(2, 'What is the capital letter for m?', 'M', 'N', 'W', 'H', 'The capital of m is M.'),
    k(2, 'Which name is written correctly?', 'Thabo', 'thabo', 'tHabo', 'THabo', 'Names start with one capital.'),
    k(2, 'Which is a number?', '7', 'b', 'g', 'M', 'Seven is a number.'),
    k(2, 'Which letter has a tail: p, a, o, e?', 'p', 'a', 'o', 'e', 'The letter p has a tail.'),
    k(2, 'What is joined writing also called?', 'Cursive', 'Capital', 'Tail', 'Print', 'Joined writing is cursive.'),
    k(3, 'Which is spaced correctly?', 'The cat sat', 'Thecat sat', 'The catsat', 'Th ecat sat', 'There is a space between each word.', 'cat'),
    k(3, 'Which letter is a capital?', 'D', 'd', 'b', 'q', 'D is the big letter.'),
    k(3, 'Which letter is tall?', 'l', 'a', 'o', 'u', 'The letter l is tall.'),
    k(3, 'Which letter has no tail?', 'o', 'g', 'y', 'p', 'The letter o stays on the line.'),
    k(3, 'In joined writing the letters are ___.', 'joined together', 'far apart', 'upside down', 'all capitals', 'Letters are joined by little tails.'),
    k(4, 'Which word has a tall letter and a tail? bag, sun, mum, can', 'bag', 'sun', 'mum', 'can', 'The b is tall and the g has a tail.'),
    k(4, 'Where do we use a capital letter?', 'For a name', 'In the middle of a word', 'At the end of a word', 'After a comma', 'Names start with a capital.'),
    k(5, 'Which word has two tall letters? dad, sun, mum, can', 'dad', 'sun', 'mum', 'can', 'Dad has two d letters.'),
  ],
};

export const UNITS_ENGLISH24: Unit[] = [U32, U33, U34, U35, U36, U37, U38, U39, U40, U41];
