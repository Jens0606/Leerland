// Deep course "english" (English Home Language, CAPS Gr 1-3), units 53+, ages 6-8 only: coverage gap-fill.
// Reading and viewing: adverts and notices, dialogues and plays, poem features, riddles and jokes,
// following directions, a newspaper report.
import { B, type Ask, type Both, type CapsRef, type Diagram, type Page, type Unit } from './kit';

// The lesson language is English only: the same English text fills both the `af` and `en` fields.
const T = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why, picture */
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
const EN = 'English Home Language';
const cap = (grade: number, term: CapsRef['term'], topic: string): CapsRef => ({ grade, term, subject: EN, topic });

const ADVERTS: Unit = {
  id: 'english-g-adverts-notices',
  title: B('Advertensies en kennisgewings', 'Adverts and notices'),
  blurb: B('Wat wil dit hê ek moet doen?', 'What does it want me to do?'),
  pic: 'megaphone',
  ages: ['6-8'],
  caps: [cap(2, 2, 'Reading and Viewing: purpose and audience of adverts'), cap(2, 3, 'Reading and Viewing: adverts and posters'), cap(3, 2, 'Reading and Viewing: adverts, purpose and audience'), cap(3, 4, 'Reading and Viewing: who an advert is meant to appeal to')],
  pages: [
    pg('An advert', 'FRESH BREAD! Baked today. Only R12. Buy it at Sizwe\'s Bakery. An advert wants you to buy something. It says what it is, how much it costs and where to get it.', { pic: 'baguette-bread' }),
    pg('A notice', 'NOTICE. School closes at 12:00 on Friday. Please fetch your child on time. A notice gives news. It tells who, what and when.', { pic: 'memo' }),
    pg('Who is it for?', 'Every advert is for a group of people. A toy advert is for children. A bread advert is for people who shop. Nice words like fresh and best make us want things.', { pic: 'children-crossing' }),
  ],
  asks: [
    k(1, 'FRESH BREAD! Only R12. What does the advert sell?', 'bread', ['milk', 'sweets', 'fish'], 'It sells fresh bread.'),
    k(1, 'Only R12. How much does the bread cost?', 'R12', ['R2', 'R21', 'R120'], 'The price is R12.'),
    k(1, 'What does an advert want you to do?', 'buy something', ['go to sleep', 'write a story', 'sing a song'], 'An advert wants you to buy.'),
    k(1, 'A notice gives ...', 'news', ['a recipe', 'a poem', 'a riddle'], 'A notice gives news.'),
    k(2, 'Buy it at Sizwe\'s Bakery. Where can you buy the bread?', 'Sizwe\'s Bakery', ['the school', 'Gogo\'s house', 'the town library'], 'It says Sizwe\'s Bakery.'),
    k(2, 'School closes at 12:00 on Friday. When does school close?', 'Friday at 12:00', ['Monday at 8:00', 'Friday at 2:00', 'Sunday at 12:00'], 'The notice says Friday at 12:00.'),
    k(2, 'Please fetch your child on time. Who must fetch the child?', 'a parent', ['the teacher', 'the child', 'the baker'], 'The notice is for parents.'),
    k(2, 'Which word tries to make you want bread?', 'fresh', ['school', 'Friday', 'notice'], 'Fresh is a nice word.'),
    k(2, 'A toy advert is mostly for ...', 'children', ['teachers', 'grandparents', 'pilots'], 'Toys are for children.', 'teddy-bear'),
    k(3, 'Where would you see a notice about school?', 'on the school board', ['on a birthday cake', 'in a swimming pool', 'on a bus engine'], 'Notices hang where people look.'),
    k(3, 'Ice cream! Cold and sweet! Only R5! Who is this advert for?', 'people who like ice cream', ['people who hate sweets', 'people who always sleep', 'people who have no money'], 'It wants ice cream lovers to buy.', 'soft-ice-cream'),
    k(3, 'Which is a notice?', 'Pool closed on Monday.', ['I love swimming in summer.', 'Swim and splash all day!', 'The pool is blue and big.'], 'It gives news about when the pool is closed.'),
    k(3, 'Which words are nice words in an advert?', 'new and best', ['and the or but', 'is and was were', 'on and in under'], 'New and best make us want things.'),
    k(3, 'The notice says: Sports Day is on Thursday. What day is Sports Day?', 'Thursday', ['Tuesday', 'Saturday', 'Wednesday'], 'It says Thursday.'),
    k(4, 'Which advert is for children?', 'Fun Park! Rides for kids!', ['Tax forms made easy for you', 'Car tyres on sale this week', 'Garden spades for sale now'], 'Kids and rides are for children.'),
    k(4, 'Why does an advert say Only R5?', 'to make it sound cheap', ['to make it sound very old', 'to tell a long story', 'to give the shop a name'], 'A low price makes people want to buy.'),
    k(4, 'A notice says: Lost: a blue bag. Please see Mrs Dlamini. What must you do if you find it?', 'give it to Mrs Dlamini', ['keep it for yourself', 'throw it in the bin', 'sell it to a friend at school'], 'Please see Mrs Dlamini.'),
    k(5, 'What is the difference between an advert and a notice?', 'An advert sells, a notice gives news.', ['An advert gives news, a notice sells.', 'They are the same.', 'An advert is a story.'], 'An advert wants you to buy. A notice tells something.'),
  ],
};

const DIALOGUE: Unit = {
  id: 'english-g-play-dialogue',
  title: B('Gesprekke en toneelstukke', 'Dialogues and plays'),
  blurb: B('Lees wat elke karakter sê.', 'Read what each character says.'),
  pic: 'performing-arts',
  ages: ['6-8'],
  caps: [cap(3, 3, 'Reading and Viewing: plays'), cap(3, 4, 'Reading and Viewing: dialogues'), cap(3, 4, 'Writing: dialogues')],
  pages: [
    pg('A dialogue', 'A dialogue is two or more people talking. We write the name of the speaker first, then a colon, then the words. Lebo: Hello, Neo. Neo: Hello, Lebo.', { pic: 'speech-balloon' }),
    pg('Lebo and Neo', 'Lebo: Where are you going? Neo: To the shop. I need bread. Lebo: May I come with you? Neo: Yes, come on!', { pic: 'baguette-bread' }),
    pg('A play', 'A play is a story that people act. Words in brackets tell the actor what to do. Lebo (smiling): Thank you! Characters are the people in the play.', { pic: 'performing-arts' }),
  ],
  asks: [
    k(1, 'A dialogue is ...', 'people talking', ['a long poem', 'a picture', 'a list of words'], 'A dialogue is two or more people talking.'),
    k(1, 'In a dialogue, what comes first?', 'the name of the speaker', ['the last word said', 'a picture of the book', 'a page number'], 'We write who speaks first.'),
    k(1, 'Lebo: Hello, Neo. Who is speaking?', 'Lebo', ['Neo', 'the teacher', 'Gogo'], 'The name before the colon speaks.'),
    k(1, 'A play is a story that people ...', 'act', ['paint', 'bake', 'colour'], 'People act in a play.'),
    k(2, 'Neo: To the shop. I need bread. Where is Neo going?', 'to the shop', ['to school', 'to the park', 'to the dam'], 'Neo says he goes to the shop.'),
    k(2, 'Neo: I need bread. What does Neo need?', 'bread', ['milk', 'sweets', 'a book'], 'He needs bread.'),
    k(2, 'Lebo: May I come with you? What does Lebo ask?', 'to go with Neo', ['to stay home', 'for some money', 'for a book'], 'She asks to come with him.'),
    k(2, 'Neo: Yes, come on! What does Neo say to Lebo?', 'Yes, she can come.', ['No, you must stay here.', 'I do not know about it.', 'Please go home now.'], 'He says yes.'),
    k(2, 'Who are the characters in the Lebo and Neo dialogue?', 'Lebo and Neo', ['Neo and the baker', 'Lebo and Gogo', 'Neo and the dog'], 'Lebo and Neo talk.'),
    k(3, 'Lebo (smiling): Thank you! What does the word in brackets tell us?', 'how Lebo says it', ['who Neo is', 'where the shop is', 'what day it is'], 'Brackets tell the actor what to do.'),
    k(3, 'Which is written like a dialogue?', 'Zola: I am hungry.', ['I am hungry Zola.', 'Hungry: I am Zola.', 'Zola I am. Hungry.'], 'The name comes first, then a colon.'),
    k(3, 'How many speakers: Mia: Hi! Tom: Hello! Mia: Let us play. Tom: Yes!', '2', ['1', '3', '4'], 'Mia and Tom.'),
    k(3, 'Tom (sadly): I lost my ball. How does Tom feel?', 'sad', ['happy', 'angry', 'sleepy'], 'Sadly means he is sad.'),
    k(3, 'A play has characters and ...', 'words to say', ['a recipe for a cake', 'a price for a ticket', 'a map of the town'], 'Characters have words to say.'),
    k(4, 'Mia: Where is my hat? Tom: It is on the bed. Who knows where the hat is?', 'Tom', ['Mia', 'nobody', 'the hat'], 'Tom tells Mia.'),
    k(4, 'Which sentence is NOT in a dialogue?', 'Once upon a time there was a king.', ['Mia: I am here with you.', 'Tom: Me too, I am here.', 'Zola (loudly): Stop it now!'], 'It is a story sentence, not someone speaking.'),
    k(4, 'Dad (angrily): Who broke the cup? How does Dad speak?', 'in an angry way', ['in a happy way', 'in a sleepy way', 'in a quiet whisper'], 'Angrily means in an angry way.'),
    k(5, 'Put in order: 1 Neo: Yes! 2 Lebo: May I come? 3 Lebo: Hello.', '3, 2, 1', ['1, 2, 3', '2, 1, 3', '3, 1, 2'], 'Hello, then the question, then the answer.'),
  ],
};

const RAIN_POEM = 'Drip, drop, drip, drop, rain on the roof top. Splish, splash, splish, splash, puddles in a flash.';

const POEMS: Unit = {
  id: 'english-g-poem-features',
  title: B('Hoe ŉ gedig lyk en klink', 'How a poem looks and sounds'),
  blurb: B('Reëls, kwatryne, rym en klankwoorde.', 'Lines, verses, rhyme and sound words.'),
  pic: 'scroll',
  ages: ['6-8'],
  caps: [cap(2, 2, 'Reading and Viewing: nursery rhymes, poems and songs and their formats'), cap(3, 3, 'Reading and Viewing: poem types'), cap(3, 4, 'Reading and Viewing: poems and word choice')],
  pages: [
    pg('Lines and verses', 'A poem is made of lines. A group of lines is a verse. Our poem has four lines. ' + RAIN_POEM, { pic: 'scroll' }),
    pg('Rhyme', 'Words that end the same rhyme. In our poem drop and top rhyme. Splash and flash rhyme too. Rhyme makes a poem sound like music.', { pic: 'musical-notes' }),
    pg('Sound words', 'Some words sound like the thing they name. Drip, splash, buzz and bang are sound words. Alliteration is when words start with the same sound: Sipho sells sweet sugar.', { pic: 'cloud-with-rain' }),
  ],
  asks: [
    k(1, 'A poem is made of ...', 'lines', ['recipes', 'prices', 'maps'], 'A poem has lines.'),
    k(1, 'A group of lines in a poem is a ...', 'verse', ['page', 'title', 'chapter'], 'A group of lines is a verse.'),
    k(1, 'Which word rhymes with drop?', 'top', ['tap', 'tip', 'rain'], 'Drop and top end the same.'),
    k(1, 'Which word rhymes with splash?', 'flash', ['splish', 'drop', 'roof'], 'Splash and flash end the same.'),
    k(2, 'Drip, drop, drip, drop. Which word is a sound word?', 'drip', ['roof', 'rain', 'top'], 'Drip sounds like the water.'),
    k(2, 'Which word is a sound word?', 'buzz', ['bee', 'wing', 'hive'], 'Buzz sounds like a bee.'),
    k(2, 'Which word is a sound word?', 'bang', ['door', 'wall', 'hard'], 'Bang sounds like a loud noise.'),
    k(2, 'Splish, splash, puddles in a flash. What is the poem about?', 'rain', ['a bus', 'a farm', 'a cake'], 'It is about rain and puddles.', 'cloud-with-rain'),
    k(2, 'Which pair rhymes?', 'cat and hat', ['cat and dog', 'hat and top', 'dog and sun'], 'Cat and hat end the same.'),
    k(3, 'Which words rhyme? Rain on the roof top, drip, drop, drop.', 'top and drop', ['rain and roof', 'drip and rain', 'on and roof'], 'Top and drop end the same.'),
    k(3, 'Sipho sells sweet sugar. What is repeated?', 'the s sound at the start', ['the last word in a line', 'the full stop at the end', 'a number at the start'], 'That is alliteration.'),
    k(3, 'Which is an example of alliteration?', 'Big brown bears bounce.', ['The cat sat down on the mat.', 'Rain falls fast on the roof.', 'Zola eats an apple at lunch.'], 'The b sound starts many words.'),
    k(3, 'A poem has four lines. How many verses can it make?', 'one verse', ['four verses', 'ten verses', 'no verses'], 'A group of four lines is one verse.'),
    k(3, 'Which word is a sound word for a clock?', 'tick-tock', ['clock face', 'clock hands', 'clock time'], 'Tick-tock is the sound it makes.', 'alarm-clock'),
    k(4, 'Which line rhymes with I see a star?', 'It shines from afar.', ['It is very bright tonight.', 'It is up in the sky.', 'I love the moon and sun.'], 'Star and afar rhyme.', 'star'),
    k(4, 'Twinkle, twinkle, little star, how I wonder what you are. Which words rhyme?', 'star and are', ['twinkle and star', 'little and wonder', 'how and what'], 'Star and are end the same.'),
    k(4, 'Why do poets use sound words?', 'to help us hear the poem', ['to make the poem longer', 'to use a dictionary word', 'to count the lines'], 'Sound words make us hear the picture.'),
    k(5, 'Which line has a sound word AND alliteration?', 'Splish, splash, Sam says.', ['The sun is hot and yellow.', 'I like cake and tea.', 'Run to the park and play.'], 'Splish and splash are sound words. Splish, splash and Sam all start with s.'),
  ],
};

const RIDDLES: Unit = {
  id: 'english-g-riddles-jokes',
  title: B('Raaisels en grappe', 'Riddles and jokes'),
  blurb: B('Lees die leidrade en raai.', 'Read the clues and guess.'),
  pic: 'puzzle-piece',
  ages: ['6-8'],
  caps: [cap(1, 4, 'Listening and Speaking: riddles and jokes'), cap(2, 2, 'Listening and Speaking: riddles and jokes'), cap(3, 4, 'Listening and Speaking: jokes and riddles')],
  pages: [
    pg('A riddle', 'A riddle gives clues. You guess the answer. I fall from the sky. I make puddles. I am not a bird. What am I? Rain!', { pic: 'cloud-with-rain' }),
    pg('Use the clues', 'Read every clue. I am yellow. I am sweet. Monkeys love me. You peel me. What am I? A banana! Each clue helps.', { pic: 'banana' }),
    pg('Word play jokes', 'Some jokes play with words that sound the same. Why is the sea friendly? It always waves! Waves in the sea, and a wave hello.', { pic: 'water-wave', fun: 'A joke can have two meanings.' }),
  ],
  asks: [
    k(1, 'I fall from the sky. I make puddles. What am I?', 'rain', ['a bird', 'a book', 'a bus'], 'Rain falls and makes puddles.', 'cloud-with-rain'),
    k(1, 'I am yellow and sweet. Monkeys love me. What am I?', 'a banana', ['a lemon', 'a pear', 'a green shoe'], 'You peel a banana.', 'banana'),
    k(1, 'What does a riddle give you?', 'clues', ['prices', 'a map', 'a recipe'], 'A riddle gives clues.'),
    k(1, 'What do you do with a riddle?', 'guess the answer', ['paint it red', 'eat it all up', 'run away with it'], 'You guess the answer.'),
    k(2, 'I have pages. You read me. I cannot fly. What am I?', 'a book', ['a bird', 'a plane', 'a bus'], 'A book has pages.', 'books'),
    k(2, 'You wear me on your head. I keep off the sun. What am I?', 'a hat', ['a sock', 'a shoe', 'a belt'], 'A hat goes on your head.', 'top-hat'),
    k(2, 'I have four legs but I cannot walk. You sit on me. What am I?', 'a chair', ['a dog', 'a cow', 'a big lion'], 'A chair has four legs.', 'chair'),
    k(2, 'I am hot and yellow. I shine in the sky by day. What am I?', 'the sun', ['the moon', 'a star', 'a cloud'], 'The sun shines by day.', 'sun'),
    k(2, 'I have a trunk but I am not a tree. I am big and grey. What am I?', 'an elephant', ['a bear', 'a car', 'a little mouse'], 'An elephant has a trunk.', 'elephant'),
    k(3, 'Why is the sea friendly? It always waves. What is the joke about?', 'the word waves', ['the word sea', 'the word friendly', 'the word always'], 'Waves can be water or a hello.'),
    k(3, 'I buzz and I make honey. What am I?', 'a bee', ['a fly', 'a bat', 'an ant'], 'A bee buzzes and makes honey.', 'honeybee'),
    k(3, 'What has two hands and a face but no body?', 'a clock', ['a doll', 'a mirror', 'a coin'], 'A clock has a face and hands.', 'alarm-clock'),
    k(3, 'I am white and cold. Children make a man from me. What am I?', 'snow', ['sand', 'salt', 'rice'], 'You can make a snowman.', 'snowman'),
    k(3, 'Which clue tells us the riddle is about an animal? I bark. I wag. I guard.', 'I bark', ['I guard', 'I am yellow', 'I am hot'], 'Only animals bark and wag.', 'dog'),
    k(4, 'I lay eggs and I say cluck. What am I?', 'a hen', ['a cow', 'a dog', 'a bee'], 'A hen lays eggs and clucks.', 'chicken'),
    k(4, 'I have petals and smell sweet. Bees visit me. What am I?', 'a flower', ['a big rock', 'a wooden spoon', 'a brick wall'], 'Bees visit flowers.', 'tulip'),
    k(4, 'Which riddle answer is NOT possible? I am cold. I come from a freezer. I am not hot.', 'a candle', ['ice', 'an ice lolly', 'frozen peas'], 'A candle is not cold.'),
    k(5, 'What am I? You can see me in water. I do not get wet. I look like you.', 'a reflection', ['a swimming fish', 'a stone', 'a little boat'], 'A reflection looks like you and is not wet.'),
  ],
};

const MAP: Diagram = dg(
  `
<rect x="0" y="0" width="400" height="300" fill="#eaf6e0"/>
<rect x="10" y="140" width="380" height="30" fill="#c9c9c9" ${S}/>
<rect x="185" y="170" width="30" height="75" fill="#c9c9c9" ${S}/>
<path d="M14 155 h372" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>
<path d="M65 80 L35 100 H95 Z" fill="#d9534f" ${S}/><rect x="40" y="100" width="50" height="38" fill="#ffd9d9" ${S}/>
<rect x="172" y="95" width="56" height="43" fill="#fff1b8" ${S}/><path d="M168 95 H232 L226 82 H174 Z" fill="#f0ad4e" ${S}/>
<rect x="310" y="92" width="62" height="46" fill="#cfe8f7" ${S}/><path d="M306 92 L341 68 L376 92 Z" fill="#5b9bd5" ${S}/>
<ellipse cx="200" cy="268" rx="90" ry="28" fill="#9fd88f" ${S}/>
<circle cx="150" cy="262" r="12" fill="#4caf50" ${S}/><circle cx="250" cy="266" r="12" fill="#4caf50" ${S}/>`,
  [
    ['home', 65, 120, 'Home', 'You start here.'],
    ['shop', 200, 118, 'Shop', 'Walk straight to the shop.'],
    ['school', 341, 118, 'School', 'The school is past the shop, straight on.'],
    ['turn', 200, 156, 'The corner', 'At the shop, turn right to go down the side road.'],
    ['park', 200, 268, 'Park', 'The park is at the end of the side road.'],
  ],
);

const DIRECTIONS: Unit = {
  id: 'english-g-follow-directions',
  title: B('Volg die aanwysings', 'Follow the directions'),
  blurb: B('Stappe in volgorde en die pad na die park.', 'Steps in order and the way to the park.'),
  pic: 'world-map',
  ages: ['6-8'],
  caps: [cap(2, 1, 'Reading and Viewing: reads classroom instructions'), cap(3, 1, 'Reading and Viewing: reads classroom instructions'), cap(3, 2, 'Reading and Viewing: follows directions on a map')],
  pages: [
    pg('Steps in order', 'To make tea: first boil the water. Next put a tea bag in a cup. Then pour in the water. Last add milk. Steps tell us what to do and in what order.', { pic: 'hot-beverage' }),
    pg('Left and right', 'Directions tell us the way. Go straight. Turn left. Turn right. Tap the map. Walk from home, straight past the shop. At the corner turn right to reach the park.', { diagram: MAP }),
    pg('Do what it says', 'Read all the steps first. Draw a circle. Colour it red. Write your name under it. Do each step in order.', { pic: 'pencil' }),
  ],
  asks: [
    k(1, 'To make tea: first boil the water. What do you do first?', 'boil the water', ['add the milk', 'pour in the water', 'drink the tea'], 'Boil the water comes first.', 'hot-beverage'),
    k(1, 'Which way do you turn to go the other way from left?', 'right', ['straight', 'up', 'down'], 'The opposite of left is right.'),
    k(1, 'Which word tells us to go on without turning?', 'straight', ['turn left', 'turn right', 'go back'], 'Straight means no turn.'),
    k(1, 'Steps tell us what to do and in what ...', 'order', ['colour', 'size', 'price'], 'Steps come in order.'),
    k(2, 'Put a tea bag in the cup. Then pour in the water. What do you pour in?', 'the water', ['the milk', 'a spoon', 'the empty cup'], 'You pour the water.'),
    k(2, 'Draw a circle. Colour it red. What do you colour red?', 'the circle', ['your name', 'a square', 'the whole paper'], 'You colour the circle.'),
    k(2, 'Walk straight past the shop. What do you pass?', 'the shop', ['the park', 'the school', 'the home'], 'You walk past the shop.'),
    k(2, 'At the corner turn right. Which way do you turn?', 'right', ['left', 'back', 'up and down'], 'The words say turn right.'),
    k(2, 'The park is at the end of the side road. What is at the end of the side road?', 'the park', ['the shop', 'the school', 'a home'], 'The park is there.', 'national-park'),
    k(3, 'Which step comes LAST when making tea?', 'add milk', ['boil the water', 'put in a tea bag', 'pour in the water'], 'Milk is added last.'),
    k(3, 'Write your name under the circle. Where do you write your name?', 'under the circle', ['above the circle', 'inside the circle', 'next to the paper'], 'Under means below.'),
    k(3, 'From home walk straight to the shop and turn right. Where do you get to?', 'the park', ['the school', 'home', 'the shop'], 'Turning right at the shop leads to the park.'),
    k(3, 'From home walk straight past the shop. What is next after the shop?', 'the school', ['the park', 'home', 'a lake by the road'], 'The school is straight on.'),
    k(3, 'Why must you read all the steps first?', 'to know what to do', ['to waste some time', 'to finish last', 'to colour it in'], 'Reading first helps you do it right.'),
    k(4, 'Sit down. Open your book. Read page 2. What do you do second?', 'open your book', ['sit down', 'read page 2', 'close the book'], 'Open your book is the second step.'),
    k(4, 'Go straight, turn right, then turn left. How many turns?', '2', ['1', '3', '0'], 'One right turn and one left turn.'),
    k(4, 'From the park, go back up the side road. What do you reach?', 'the corner by the shop', ['the school gate', 'home', 'a river in the veld'], 'The side road leads back to the shop corner.'),
    k(5, 'From the park go back, turn left at the corner and walk straight. Where do you get to?', 'home', ['the school', 'the park', 'the shop'], 'Going back, left leads west towards home.'),
  ],
};

const NEWS: Unit = {
  id: 'english-g-newspaper',
  title: B('ŉ Koerantberig', 'A newspaper report'),
  blurb: B('Wie, wat, waar en wanneer?', 'Who, what, where and when?'),
  pic: 'newspaper',
  ages: ['6-8'],
  caps: [cap(3, 4, 'Reading and Viewing: newspaper articles'), cap(3, 4, 'Writing: a short newspaper article')],
  pages: [
    pg('The headline', 'A newspaper report has a headline. The headline is big and short. It tells what the report is about. LIONS WIN THE MATCH.', { pic: 'newspaper' }),
    pg('The report', 'On Saturday the Lions beat the Eagles 3 to 1 at Hillview Primary. Neo scored two goals. The crowd cheered loudly. A good report tells who, what, where and when.', { pic: 'soccer-ball' }),
    pg('Picture and caption', 'A picture has a caption. A caption is a short line under the picture. It says who or what we see. Neo kicks the winning goal.', { pic: 'framed-picture' }),
  ],
  asks: [
    k(1, 'What is at the top of a newspaper report?', 'the headline', ['the price', 'the recipe', 'the end of it'], 'The headline is at the top.'),
    k(1, 'The headline is ...', 'big and short', ['small and long', 'a long story', 'a number'], 'A headline is big and short.'),
    k(1, 'A caption is under a ...', 'picture', ['poem or song', 'map', 'cup'], 'A caption goes under a picture.'),
    k(1, 'Where do we read a report?', 'in a newspaper', ['in a pot', 'on a bus engine', 'in a shoe'], 'Reports are in newspapers.'),
    k(2, 'The Lions beat the Eagles. Who won?', 'the Lions', ['the Eagles', 'Neo', 'the crowd'], 'The Lions beat the Eagles.'),
    k(2, 'Neo scored two goals. How many goals did Neo score?', 'two', ['one', 'three', 'four'], 'Neo scored two.'),
    k(2, 'The match was at Hillview Primary. Where was the match?', 'at Hillview Primary', ['at the beach', 'at a farm', 'at the city zoo'], 'It was at Hillview Primary.'),
    k(2, 'The match was on Saturday. When was the match?', 'on Saturday', ['on Monday', 'on Friday morning', 'on Sunday'], 'It was on Saturday.'),
    k(2, 'The Lions won 3 to 1. How many goals did the Eagles score?', '1', ['3', '2', '0'], 'The score was 3 to 1.'),
    k(3, 'Which headline fits the report?', 'LIONS WIN THE MATCH', ['EAGLES WIN THE CUP TODAY', 'RAIN COMES TO TOWN', 'NEW SHOP OPENS'], 'The report is about the Lions winning.'),
    k(3, 'Which is the best caption for a picture of Neo kicking a goal?', 'Neo kicks the winning goal.', ['A red car in the town.', 'Gogo bakes bread for us.', 'The sun sets over the hills.'], 'The caption says what we see.'),
    k(3, 'The crowd cheered loudly. What did the crowd do?', 'shouted happily', ['went home early', 'fell asleep', 'cried quietly'], 'Cheered means shouted happily.'),
    k(3, 'Which question does a report answer?', 'Who did what?', ['What is your name?', 'Do you like cake?', 'Can I play?'], 'A report says who did what.'),
    k(3, 'Which is a fact in the report?', 'The Lions won 3 to 1.', ['The Lions are the best.', 'The match was boring.', 'The Eagles were sad.'], 'The score can be checked.'),
    k(4, 'Which sentence tells WHEN? A fire burned a shed in Soweto on Tuesday.', 'on Tuesday', ['a shed in town', 'in Soweto', 'a big fire'], 'On Tuesday tells when.'),
    k(4, 'Which sentence tells WHERE? A fire burned a shed in Soweto on Tuesday.', 'in Soweto', ['on Tuesday', 'a fire', 'burned'], 'In Soweto tells where.'),
    k(4, 'Which headline is best for: Mia won the school spelling bee on Friday?', 'MIA WINS SPELLING BEE', ['A GREAT DAY AT SCHOOL FOR EVERYONE', 'SPELLING', 'WORDS'], 'It says who and what in a few words.'),
    k(5, 'Why is a headline short?', 'to tell the news quickly', ['to fill the whole page', 'to hide the news', 'to make it a poem'], 'People can see the news at a glance.'),
  ],
};

export const UNITS_ENGLISH53: Unit[] = [ADVERTS, DIALOGUE, POEMS, RIDDLES, DIRECTIONS, NEWS];
