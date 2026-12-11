// Deep course "english" (CAPS English Home Language, Grades 4–6), units 21–30: figures of speech, information
// texts, paragraphs, letters and diaries, drama, adverts and notices, modal verbs, continuous tenses,
// possessives and apostrophes, direct and indirect speech.
// Language course: the lesson and the questions are in English only, so the same text goes in both fields.
import { B, type Ask, type Both, type Page, type Diagram, type Unit } from './kit';
import { cap } from './english-helpers';

const T = (s: string): Both => B(s, s);
/** one question (English only): hardness, question, right answer, three wrong answers, why */
const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: T(q),
  a: T(a),
  wrong: [T(w[0]), T(w[1]), T(w[2])],
  why: T(why),
  ...(pic ? { pic } : {}),
});
type Part = [string, number, number, string, string];
const dg = (svg: string, parts: Part[]): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: T(name), info: T(info) })),
});
const pg = (title: string, text: string, pic?: string, fun?: string, diagram?: Diagram): Page => ({
  title: T(title),
  text: T(text),
  ...(pic ? { pic } : {}),
  ...(fun ? { fun: T(fun) } : {}),
  ...(diagram ? { diagram } : {}),
});

// ───────────────────────── Unit 21: similes, metaphors, personification ─────────────────────────

const FIG_SVG = `
<rect x="0" y="0" width="400" height="300" fill="#e4f3fb"/>
<circle cx="320" cy="70" r="36" fill="#ffd24d" stroke="#333" stroke-width="2"/>
<g stroke="#e0a500" stroke-width="3"><path d="M320 18v-12M320 122v12M268 70h-12M372 70h12M283 33l-8 -8M357 107l8 8M357 33l8 -8M283 107l-8 8"/></g>
<g fill="#fff" stroke="#333" stroke-width="2"><ellipse cx="110" cy="62" rx="48" ry="22"/><ellipse cx="82" cy="72" rx="32" ry="18"/><ellipse cx="140" cy="74" rx="34" ry="17"/></g>
<path d="M0 235 C80 205 160 215 240 228 C310 238 360 225 400 215 V300 H0Z" fill="#a8d98c" stroke="#333" stroke-width="2"/>
<rect x="188" y="150" width="20" height="82" fill="#a9744a" stroke="#333" stroke-width="2"/>
<path d="M198 160 C160 150 140 118 162 100 C150 70 190 52 204 68 C228 50 262 78 244 104 C266 130 236 160 198 160Z" fill="#6cc27a" stroke="#333" stroke-width="2"/>
<path d="M192 190 C170 180 150 185 138 168" fill="none" stroke="#a9744a" stroke-width="7" stroke-linecap="round"/>
<path d="M204 186 C230 176 248 180 262 160" fill="none" stroke="#a9744a" stroke-width="7" stroke-linecap="round"/>
<g stroke="#333" stroke-width="2" fill="#fff"><circle cx="190" cy="120" r="5"/><circle cx="212" cy="120" r="5"/></g>
<path d="M190 136 q11 10 22 0" fill="none" stroke="#333" stroke-width="2.5"/>
<g fill="#7bbf5a" stroke="#333" stroke-width="1.5"><path d="M40 262 l5 -25 l5 25z"/><path d="M60 266 l5 -30 l5 30z"/><path d="M330 262 l5 -25 l5 25z"/><path d="M350 268 l5 -30 l5 30z"/></g>
`;

const U21: Unit = {
  id: 'english-figures-of-speech',
  title: B('Vergelykings, metafore en verpersoonliking', 'Similes, metaphors and personification'),
  blurb: B('Skryf woorde wat prente in die kop maak.', 'Make words that paint pictures in the mind.'),
  pic: 'artist-palette',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 3, 'Figurative language: similes and metaphors'),
    cap('L', 5, 1, 'Personification, simile and metaphor'),
    cap('L', 6, 4, 'Figures of speech'),
  ],
  pages: [
    pg(
      'Words that paint pictures',
      'Most of the time we say exactly what we mean. This is literal language: "The sun is hot."\n\nWriters also use figurative language. They say one thing in order to make us imagine something else. "The sun is a golden coin" does not mean that the sun is made of gold. It makes a bright picture in your mind.\n\nFigurative language is used in poems, stories and even adverts. The three most common kinds are the simile, the metaphor and personification.',
      'artist-palette',
    ),
    pg(
      'The simile: "like" and "as"',
      'A simile compares two different things using the word like or as.\n\n"The taxi was as crowded as a tin of sardines."\n"Her laugh rang out like a bell."\n\nThe two things are not the same, but they share one quality: crowded, or clear and ringing. A good simile makes the reader see, hear or feel something new.\n\nTip: if you can find like or as comparing two unlike things, it is a simile.',
      'canned-food',
      'Many people say "as cool as a cucumber". It has been used for hundreds of years, so it is no longer fresh.',
    ),
    pg(
      'The metaphor: "is"',
      'A metaphor also compares two things, but it does not use like or as. It says that one thing IS the other.\n\n"The classroom was a zoo."\n"My brother is a night owl."\n\nA metaphor is stronger than a simile because it does not say "like": it speaks as if the two things were the same. Of course the classroom is not really a zoo. It only means that it was noisy and wild.\n\nSimile: "The classroom was like a zoo." Metaphor: "The classroom was a zoo."',
      'owl',
    ),
    pg(
      'Personification',
      'Personification gives human actions or feelings to something that is not human: an animal, an object, or a part of nature.\n\n"The wind whispered through the grass."\n"The old bakkie coughed and refused to start."\n\nWind cannot whisper and a bakkie cannot cough, but the words let us hear them. Personification is not a comparison with like or as. It is a human action given to a non-human thing.\n\nLook at the picture: the tree is waving, the sun is a coin and the cloud is a soft blanket.',
      'deciduous-tree',
      undefined,
      dg(FIG_SVG, [
        ['sun', 320, 70, 'A metaphor', '"The sun is a golden coin." The sun is said to be a coin. There is no like or as.'],
        ['cloud', 110, 66, 'A simile', '"The cloud was like a soft white blanket." It compares two things using like.'],
        ['tree', 200, 100, 'Personification', '"The tree waved its arms at us." A tree cannot wave: a human action is given to it.'],
        ['grass', 290, 245, 'Literal language', '"The grass is green." This says exactly what is true. It is not figurative.'],
      ]),
    ),
    pg(
      'Fresh or worn out?',
      'Read this short paragraph.\n\n"The storm marched across the Karoo like an angry army. Thunder was a drum in the hills, and the lightning a silver whip. The windmill groaned as the wind pushed it. When the rain came, it was a curtain of beads."\n\nThere is a simile (like an angry army), two metaphors (thunder was a drum; lightning a silver whip), personification (the windmill groaned) and one more metaphor (a curtain of beads).\n\nA cliché is a comparison that has been used so often that it no longer surprises anyone. Try to invent your own.',
      'cloud-with-lightning-and-rain',
    ),
  ],
  asks: [
    k(1, 'Which sentence is a simile?', 'The moon was like a silver plate.', ['The moon was a big silver plate.', 'The moon smiled down on all of us.', 'The moon is very far from the Earth.'], 'It compares the moon to a plate using the word "like".'),
    k(1, 'Which word often shows that a sentence is a simile?', 'as', ['is', 'but', 'then'], 'Similes use "like" or "as" to compare.'),
    k(1, '"The stars danced in the sky." What figure of speech is this?', 'Personification', ['A simile', 'A metaphor', 'Literal language'], 'Stars cannot dance. A human action is given to something that is not human.', 'star'),
    k(1, 'Which sentence is literal (not figurative)?', 'The water in the dam was cold.', ['The dam was a mirror.', 'The water swallowed the stone.', 'The dam was like glass.'], 'It simply says what is true. The others are figurative.'),
    k(1, '"Our teacher is a walking dictionary." What figure of speech is this?', 'Metaphor', ['Simile', 'Personification', 'Literal language'], 'It says the teacher IS a dictionary, with no like or as.', 'books'),
    k(2, 'Which sentence is a metaphor?', 'Life is a long road.', ['Life is like a long road.', 'The road waited for us.', 'The road is long and dusty.'], 'A metaphor says one thing IS another.'),
    k(2, 'Which sentence uses personification?', 'The old gate groaned when we pushed it.', ['The gate was as heavy as a block of solid stone.', 'The gate was made of thick iron and old wood.', 'The gate is a sleeping giant in the garden.'], 'A gate cannot groan. A human sound is given to a thing.', 'door'),
    k(2, 'Which sentence contains a simile?', 'She ran like the wind.', ['She is the wind.', 'The wind pushed her along.', 'She ran very fast.'], '"Ran like the wind" compares her speed to the wind using "like".'),
    k(2, 'What do we call a comparison that has been used so often that it no longer surprises us?', 'A cliché', ['A metaphor', 'A stanza', 'A refrain'], 'A cliché such as "as busy as a bee" has lost its freshness.'),
    k(2, 'Why do writers use similes and metaphors?', 'To help readers picture something new', ['To make the whole text a lot longer', 'To teach readers some new spelling rules', 'To avoid having to use any nouns at all'], 'Figures of speech create images in the reader\'s mind.'),
    k(2, '"The bus was a sardine tin on wheels." What is being compared?', 'A crowded bus and a sardine tin', ['A slow old bus and a long dusty road', 'A small sardine and a much bigger fish', 'The wheels of the bus and a tin of food'], 'Sardines are packed tightly, just like passengers on a crowded bus.', 'bus'),
    k(3, '"The wind whispered through the grass." Why is this personification and not a simile?', 'A human action is given to the wind', ['The word "through" is used in the sentence', 'The wind is compared to the grass with "like"', 'A very long and unusual verb is used in it'], 'Whispering is something people do. There is no like or as.'),
    k(3, 'Which sentence is a metaphor and NOT a simile?', 'The baby was a ball of energy.', ['The baby was as busy as a bee.', 'The baby played like a puppy.', 'The baby was very busy.'], 'Only the first one says the baby WAS a ball of energy, without like or as.'),
    k(3, '"Her words were sharp knives." What does this metaphor suggest about her words?', 'They were hurtful', ['They were useful in the kitchen', 'They were quiet', 'They were very long'], 'Knives cut and hurt, so sharp words hurt feelings.'),
    k(3, 'Which simile best completes the sentence? "The little girl was as quiet as ..."', 'a mouse', ['a lion', 'a drum', 'a hippo'], 'A mouse is a famously quiet animal. The other choices are not quiet.', 'mouse'),
    k(3, '"The sun is a golden coin." Which quality do the sun and a coin share?', 'They are both round and shiny', ['They are both cold and very hard', 'They can both be spent in a shop', 'They are both made of real metal'], 'Both are round, bright and golden. The writer chooses a shared quality.'),
    k(3, 'Which sentence does NOT use figurative language?', 'The cat slept on the mat.', ['The cat was a furry hot-water bottle.', 'The cat\'s eyes were like green marbles.', 'The cat laughed at the dog.'], 'It only states what happened. The others use metaphor, simile and personification.', 'cat'),
    k(4, '"Thunder was a drum in the hills." Which of these is the best explanation of the metaphor?', 'The thunder was deep and loud, like a drum', ['The thunder was really made by a real band', 'The hills in the area were known to be very musical', 'The thunder was soft and quiet on that night'], 'The shared quality is the deep, booming sound.'),
    k(4, 'A writer says: "The computer sulked and refused to work." Which feeling does this give to the computer?', 'A bad mood, like a person', ['A very fast working speed', 'A bright and shiny colour', 'A loud and booming noise'], 'Sulking is human behaviour, so this is personification.', 'laptop'),
    k(4, 'Which pair has the figures of speech in the correct order: "The road was a ribbon" and "The road was like a ribbon"?', 'Metaphor, then simile', ['Simile, then metaphor', 'Personification, then simile', 'Metaphor, then personification'], 'The first says "was a ribbon" (metaphor). The second uses "like" (simile).'),
    k(4, 'Which sentence uses BOTH a simile and personification?', 'The clouds were like cotton wool, and the hills slept below.', ['The clouds were cotton wool, and the hills were soft pillows.', 'The hills slept beneath the clouds all through the night.', 'The clouds were white and fluffy, and the hills were green.'], '"Like cotton wool" is a simile, and hills cannot sleep, so "slept" is personification.'),
    k(4, 'Which of these comparisons is a cliché?', 'as busy as a bee', ['as noisy as a pot of boiling mealie pap', 'as tall as a camel thorn tree in winter', 'as slow as a Sunday afternoon in Prince Albert'], 'People have said "busy as a bee" for so long that it no longer surprises anyone.'),
    k(5, '"The Karoo was a sleeping dog. When the rain came, it stretched and yawned." Which two figures of speech are used?', 'A metaphor and personification', ['A simile and a metaphor, one in each sentence', 'Two similes, because both sentences compare things', 'Personification only, in both of the sentences'], 'The Karoo IS a sleeping dog (metaphor), and the land stretching and yawning is personification.'),
    k(5, 'Why is "Her smile was like the sun" a simile, but "Her smile was the sun" a metaphor, even though they mean nearly the same?', 'Only the first uses "like" to compare', ['Only the first mentions a smile', 'Only the second mentions the sun', 'The first is about sunlight and the second is not'], 'The difference is the form: "like" or "as" makes a simile.'),
    k(5, 'A poet writes: "Time is a thief." What is the most likely idea behind it?', 'Time steals moments without us noticing', ['Time was arrested by the police for a crime', 'Clocks are hidden in people\'s pockets and bags', 'Thieves are always late for work every morning'], 'The poet compares the quiet way time disappears to a thief stealing.'),
  ],
};

// ───────────────────────── Unit 22: information texts, weather, tables ─────────────────────────

const col = (x: number, icon: string, bar: number, fill: string) => `
<rect x="${x}" y="22" width="68" height="256" rx="10" fill="#fff" stroke="#333" stroke-width="2"/>
${icon}
<rect x="${x + 24}" y="${270 - bar}" width="20" height="${bar}" rx="4" fill="${fill}" stroke="#333" stroke-width="2"/>`;
const sun = (cx: number) => `<circle cx="${cx}" cy="70" r="16" fill="#ffd24d" stroke="#333" stroke-width="2"/><g stroke="#e0a500" stroke-width="3"><path d="M${cx} 44v-6M${cx} 96v6M${cx - 26} 70h-6M${cx + 26} 70h6"/></g>`;
const cloud = (cx: number, cy: number, f = '#e8eef4') => `<g fill="${f}" stroke="#333" stroke-width="2"><ellipse cx="${cx - 8}" cy="${cy}" rx="18" ry="11"/><ellipse cx="${cx + 10}" cy="${cy + 3}" rx="18" ry="10"/><ellipse cx="${cx}" cy="${cy - 7}" rx="13" ry="10"/></g>`;
const WEATHER_SVG = `
<rect width="400" height="300" fill="#dcecf7"/>
${col(12, sun(46), 96, '#f08a5d')}
${col(89, sun(113).replace('r="16"', 'r="12"') + cloud(135, 80, '#fff'), 84, '#f4b860')}
${col(166, cloud(200, 62, '#aab4c0') + '<path d="M192 82l-6 14h8l-6 14" fill="none" stroke="#e0a500" stroke-width="3"/>', 64, '#8cc7e8')}
${col(243, cloud(277, 62, '#aab4c0') + '<g stroke="#4a90d9" stroke-width="3" stroke-linecap="round"><path d="M264 82l-3 10M278 82l-3 10M292 82l-3 10"/></g>', 48, '#8cc7e8')}
${col(320, sun(354), 76, '#f4b860')}
`;
const U22: Unit = {
  id: 'english-info-texts',
  title: B('Inligtingsteks, weerkaarte en tabelle', 'Information texts, weather charts and tables'),
  blurb: B('Vind feite vinnig: opskrifte, tabelle en weerkaarte.', 'Find facts fast: headings, tables and weather charts.'),
  pic: 'sun-behind-cloud',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 2, 'Weather information texts'),
    cap('R', 4, 3, 'Information texts with visuals: charts, tables and diagrams'),
    cap('R', 5, 3, 'Weather report'),
    cap('R', 6, 2, 'Weather chart'),
    cap('R', 4, 0, 'Parts of a book: title page, contents, glossary'),
  ],
  pages: [
    pg(
      'How information texts are built',
      'An information text gives facts. It is not a story, so we do not read it from the first word to the last. We look for what we need.\n\nText features help us:\n- The title tells us what the whole text is about.\n- A heading names a section. A subheading names a smaller part.\n- A caption is a short line under a picture or photo.\n- A label names a part of a diagram.\n- Bold words are important words, often explained in a glossary.\n- Bullet points list facts in short lines.',
      'newspaper',
    ),
    pg(
      'Reading an information text',
      'Meerkats of the Kalahari\n\nWhere they live\nMeerkats live in the dry Kalahari Desert in southern Africa. They dig a burrow with many tunnels, where they sleep at night and hide from danger.\n\nLiving in a mob\nA group of meerkats is called a mob. A mob may have up to 40 meerkats. While the mob looks for food, one meerkat, the sentry, stands on its back legs and watches for eagles.\n\nWhat they eat\nMeerkats eat insects, spiders and even scorpions.',
      'paw-prints',
      'A meerkat is only about 30 cm tall when it stands up.',
    ),
    pg(
      'Main idea and supporting details',
      'Every paragraph and every text has a main idea: what it is mostly about. The supporting details are the facts that explain or prove the main idea.\n\nIn "Living in a mob", the main idea is that meerkats live in groups. Supporting details: a mob can have up to 40 meerkats, and a sentry watches for eagles.\n\nSkimming means running your eyes quickly over the headings to get the main idea. Scanning means looking quickly for one particular word or number, like a name in a phone book.',
      'magnifying-glass-tilted-left',
    ),
    pg(
      'Reading a table and a weather chart',
      'A table has rows (they go across) and columns (they go down). To find a fact, find the row, find the column, and see where they meet.\n\nA weather chart is a kind of table with pictures. The symbols show the weather and the numbers show the highest temperature of each day, in degrees Celsius (°C).\n\nThe chart on this page is for Kimberley: Monday sunny, 34 °C; Tuesday partly cloudy, 31 °C; Wednesday thunderstorm, 26 °C; Thursday rain, 22 °C; Friday sunny, 29 °C. Tap the numbered dots.',
      'thermometer',
      undefined,
      dg(WEATHER_SVG, [
        ['mon', 46, 70, 'Monday', 'A sun symbol. The tallest bar: the hottest day, 34 °C.'],
        ['tue', 123, 70, 'Tuesday', 'A sun behind a cloud means partly cloudy. 31 °C.'],
        ['wed', 200, 72, 'Wednesday', 'A cloud with lightning means a thunderstorm. 26 °C.'],
        ['thu', 277, 72, 'Thursday', 'A cloud with raindrops means rain. The shortest bar: the coolest day, 22 °C.'],
        ['fri', 354, 70, 'Friday', 'A sun again: it is clear and 29 °C, so it is warming up.'],
      ]),
    ),
    pg(
      'Parts of a book',
      'Information books have parts that help you find things.\n\n- The title page shows the title, the author and the publisher.\n- The contents page lists chapters and their page numbers, in the order they appear.\n- A chapter is one main section of the book.\n- The glossary explains difficult words, in alphabetical order, near the back.\n- The index is an alphabetical list of topics, with the page numbers where you can find them.\n\nTo find where a book mentions "scorpions", use the index. To see what the chapters are, use the contents.',
      'books',
    ),
  ],
  asks: [
    k(1, 'What is a heading?', 'A short title that names a section', ['A picture that is printed underneath a photo', 'A list of difficult words and their meanings', 'The last line'], 'A heading tells you what the section is about.'),
    k(1, 'What is a caption?', 'A short line of words under a picture', ['A word printed in bold letters', 'The number printed at the bottom of a page', 'The name of the author of the book'], 'A caption explains a picture or photo.'),
    k(1, 'In a table, rows go ...', 'across', ['down', 'in circles', 'upwards only'], 'Rows run across, columns run down.'),
    k(1, 'Which part of a book explains the meanings of hard words?', 'The glossary', ['The title page', 'The contents', 'The chapter heading'], 'A glossary is like a small dictionary for that book.', 'books'),
    k(1, 'The symbol of a cloud with raindrops on a weather chart means ...', 'rain', ['sunshine', 'wind', 'snow'], 'Raindrops falling from a cloud show rain.', 'cloud-with-rain'),
    k(2, 'Where would you look to find the page number of a chapter?', 'The contents page', ['The glossary at the back of the book', 'The caption below the photograph', 'The title page at the front'], 'The contents page lists chapters and page numbers in order.'),
    k(2, 'The Kimberley chart shows Monday 34 °C, Tuesday 31 °C, Wednesday 26 °C, Thursday 22 °C and Friday 29 °C. Which day is the coolest?', 'Thursday', ['Monday', 'Wednesday', 'Friday'], '22 °C is the lowest of the five temperatures.', 'thermometer'),
    k(2, 'In the meerkat text, which heading would you read to find what meerkats eat?', 'What they eat', ['Where they live', 'Living in a mob', 'The title page'], 'The heading names exactly the section you need.', 'paw-prints'),
    k(2, 'What is the job of an index?', 'It lists topics alphabetically with page numbers', ['It lists the chapters in the order they appear in the book', 'It explains each picture and photo in the book', 'It gives the meanings of all the hard words'], 'The index sends you to the exact pages where a topic appears.'),
    k(2, 'Bold words in an information text usually ...', 'are key words or are in the glossary', ['have been spelled wrongly by the author', 'show that the author is feeling angry', 'are the names of places and nothing else'], 'Writers bold key words so that readers notice them.'),
    k(2, '"Meerkats eat insects, spiders and scorpions." What is a good bullet point version?', 'Meerkats eat: insects, spiders, scorpions', ['Meerkats are small animals of the Kalahari desert', 'Eat insects and meerkats and then spiders', 'Insects eat the meerkats and the scorpions'], 'Bullet points list facts in short, clear lines.'),
    k(3, 'You want to know quickly whether a magazine article mentions "Cape Town". Which strategy is best?', 'Scanning for the words "Cape Town"', ['Reading every single word slowly', 'Reading only the last line of the article', 'Looking at the picture on the cover'], 'Scanning means looking quickly for a particular word.'),
    k(3, 'Skimming a text means ...', 'running your eyes over headings and first lines', ['reading every single word slowly and aloud to a friend', 'looking quickly for one number', 'copying the whole text neatly into your exercise book'], 'Skimming gives you the overall idea quickly.'),
    k(3, 'The table: Springbok 40 kg; Meerkat 1 kg; Lion 190 kg. In which column are the animals\' masses?', 'The second column', ['The first column', 'The first row', 'There is no mass in the table'], 'Column 1 holds the names, column 2 holds the masses. Columns go down.'),
    k(3, 'What is the main idea of "Living in a mob"?', 'Meerkats live and work together in groups', ['Eagles are dangerous birds that hunt in the desert', 'Meerkats are only about 30 cm tall when standing up', 'Meerkats dig burrows in the sand to sleep in'], 'The paragraph is mostly about mobs. The sentry detail supports the main idea.', 'paw-prints'),
    k(3, 'Which is a SUPPORTING detail for the main idea "Meerkats work together to stay safe"?', 'One meerkat stands guard while the others look for food', ['Meerkats live in the hot, dry Kalahari Desert of Africa', 'Meerkats are about 30 cm tall when they stand up', 'Meerkats mostly eat insects, spiders and small lizards'], 'The sentry is an example of teamwork for safety.'),
    k(3, 'Why do weather charts use symbols as well as numbers?', 'Pictures show the weather at a glance', ['Numbers on a weather chart are always wrong', 'Symbols are far more expensive to print than numbers', 'Cities on the map cannot be shown with numbers only'], 'A sun or cloud picture is quicker to read than a word.'),
    k(4, 'Kimberley: Monday 34 °C, Tuesday 31 °C, Wednesday 26 °C, Thursday 22 °C, Friday 29 °C. By how many degrees is Monday warmer than Thursday?', '12 °C', ['8 °C', '10 °C', '56 °C'], '34 − 22 = 12.'),
    k(4, 'The same chart: Which prediction is most sensible for Saturday, if the weather is getting warmer after Thursday?', 'About 30 °C and sunny', ['About 15 °C and snowing', 'Exactly 22 °C again', 'About 45 °C with hail'], 'The trend since Thursday is warmer. 30 °C fits it, and snow in Kimberley in this season does not.'),
    k(4, 'A book\'s index says: "scorpion, 12, 45". Which statement is true?', 'The book mentions scorpions on pages 12 and 45', ['Scorpions are the topic of chapters 12 and 45', 'The book has 45 pictures of scorpions in it', 'Scorpions are spelled correctly on page 12 only'], 'Index numbers are page numbers.'),
    k(4, 'You need to find out what a "sentry" means in a book you are reading. The fastest way is to look in ...', 'the glossary', ['the contents page', 'the title page', 'the photo captions'], 'The glossary lists hard words in alphabetical order with meanings.'),
    k(4, 'A caption says: "A sentry meerkat on guard". What does the photo most probably show?', 'A meerkat standing on its back legs, watching', ['A meerkat digging a new burrow in the sand', 'A meerkat lying fast asleep in the warm sun', 'A whole mob of meerkats eating insects together'], 'The caption describes the sentry\'s job: watching for danger.'),
    k(4, 'Which pair has the text features in the correct order for a book: from the front to the back?', 'Title page, contents, chapters, index', ['Index, title page, contents, chapters', 'Chapters, contents, title page, index', 'Contents, index, chapters, title page'], 'The title page comes first, then contents, then chapters, and the index is at the back.'),
    k(5, 'A weather chart shows a cloud with lightning on Wednesday and rain on Thursday, with the temperature falling each day. What can you infer?', 'A storm system is moving in and cooling the air', ['A heatwave is coming to Kimberley later this week', 'It has stopped raining for good in the whole area', 'Thursday will be sunny and hot, with a clear blue sky'], 'Storms and rain are linked to cooler air. The falling temperature supports it.'),
    k(5, 'Text A is titled "Meerkats of the Kalahari". Text B is titled "Why meerkats are in danger". Which question is Text B more likely to answer?', 'What threatens meerkats?', ['How many legs do meerkats have?', 'Where is the Kalahari?', 'What do meerkats eat for breakfast?'], 'The title shows the main idea: danger and threats.'),
    k(5, 'A table lists cities and their highest temperature for three days: Durban 31, 29, 34; Cape Town 24, 27, 25; Polokwane 28, 30, 26. Which city\'s three temperatures have the largest range (highest minus lowest)?', 'Durban', ['Cape Town', 'Polokwane', 'They are all equal'], 'Durban: 34 − 29 = 5. Cape Town: 27 − 24 = 3. Polokwane: 30 − 26 = 4. Durban has the largest range.'),
  ],
};

// ───────────────────────── Unit 23: paragraphs, descriptions, the writing process ─────────────────────────

const SANDWICH_SVG = `
<rect width="400" height="300" fill="#fff8e7"/>
<path d="M70 110 C60 40 340 40 330 110Z" fill="#f2b45e" stroke="#333" stroke-width="2.5"/>
<g fill="#fff3c4"><ellipse cx="150" cy="70" rx="6" ry="3"/><ellipse cx="200" cy="58" rx="6" ry="3"/><ellipse cx="250" cy="70" rx="6" ry="3"/><ellipse cx="200" cy="85" rx="6" ry="3"/></g>
<path d="M62 112 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q8 -2 8 -2 v14 H62Z" fill="#7bc96f" stroke="#333" stroke-width="2"/>
<rect x="68" y="132" width="264" height="22" rx="8" fill="#e85d4a" stroke="#333" stroke-width="2"/>
<rect x="64" y="154" width="272" height="26" rx="10" fill="#8a5a3c" stroke="#333" stroke-width="2"/>
<rect x="68" y="180" width="264" height="14" rx="6" fill="#ffd966" stroke="#333" stroke-width="2"/>
<path d="M70 194 H330 C330 240 320 250 290 250 H110 C80 250 70 240 70 194Z" fill="#f2b45e" stroke="#333" stroke-width="2.5"/>
`;

const U23: Unit = {
  id: 'english-paragraphs',
  title: B('Paragrawe en die skryfproses', 'Paragraphs and the writing process'),
  blurb: B('Bou ŉ paragraaf soos ŉ toebroodjie: bo, vulsel en onder.', 'Build a paragraph like a sandwich: top, filling and bottom.'),
  pic: 'memo',
  ages: ['6-8', '9-11'],
  caps: [
    cap('W', 4, 2, 'Describing a character: topic and supporting sentences'),
    cap('W', 4, 3, 'Writing a descriptive paragraph'),
    cap('W', 4, 0, 'Writing process: planning, drafting, revising, editing and presenting'),
  ],
  pages: [
    pg(
      'What is a paragraph?',
      'A paragraph is a group of sentences about one idea. When the idea changes, we start a new paragraph on a new line.\n\nA good paragraph has three parts:\n- a topic sentence that tells the main idea, usually first;\n- supporting sentences that give details, facts or examples;\n- a concluding sentence that rounds it off.\n\nThink of a sandwich: the topic sentence is the top bun, the details are the filling and the conclusion is the bottom bun.',
      'sandwich',
      undefined,
      dg(SANDWICH_SVG, [
        ['top', 200, 62, 'Topic sentence', 'The top bun. It tells the reader the main idea of the paragraph in one clear sentence.'],
        ['fill1', 200, 120, 'Supporting sentence', 'A detail, fact or example that explains the topic sentence.'],
        ['fill2', 200, 167, 'More details', 'The filling is the biggest part. Every sentence here must stick to the topic.'],
        ['bottom', 200, 222, 'Concluding sentence', 'The bottom bun. It finishes the idea and says it once more in a new way.'],
      ]),
    ),
    pg(
      'A model paragraph',
      'Our mango tree is the heart of our yard. Its thick green leaves make a cool umbrella over the washing line. In summer, its fruit hangs like orange lanterns, and the sweet, sticky smell drifts over the fence. At sunrise the birds argue noisily in its branches, and the rough bark scratches my hands when I climb. Every day, the mango tree gives our family shade, food and fun.\n\nThe topic sentence is first. The details use sight, smell, sound and touch. The last sentence rounds it off.',
      'mango',
      'A mango tree can live for more than 100 years and still bear fruit.',
    ),
    pg(
      'Plan with a mind map',
      'Before you write, plan. A mind map is a quick way to collect ideas. Write the topic in the middle, for example "my school", and draw branches for ideas: "the playground", "my teacher", "the library".\n\nThen choose the best ideas and put them in order. Each branch can become one paragraph.\n\nA good writer also thinks about two questions: Who am I writing for (audience)? Why am I writing (purpose): to entertain, to inform or to persuade?',
      'light-bulb',
    ),
    pg(
      'The writing process',
      'Writers do not finish a text in one go. They follow stages:\n\n1. Planning: choose the topic, audience and purpose; make a mind map.\n2. Drafting: write a first version without worrying about mistakes.\n3. Revising: improve the ideas. Add details, remove sentences that do not belong, change the order.\n4. Editing: fix spelling, grammar and punctuation.\n5. Presenting: write the neat, final version.\n\nRevising changes what you say. Editing corrects how you write it.',
      'pencil',
    ),
    pg(
      'Making descriptions come alive',
      'A description helps a reader to see, hear, smell, taste and feel. Use the five senses.\n\nWeak: "The market was nice."\nStronger: "The market smelled of roasting corn and fresh coriander, and the stallholders called out their prices."\n\nUse exact nouns (taxi rank, not place) and strong verbs (sizzled, not was). Do not put in sentences that wander away from the topic. Every sentence must help the main idea.',
      'eye',
    ),
  ],
  asks: [
    k(1, 'What is a paragraph?', 'A group of sentences about one idea', ['A single very long word in a sentence', 'A list of spelling words to learn at home', 'A picture with a caption printed under it'], 'A paragraph keeps to one idea.'),
    k(1, 'Which sentence in a paragraph tells the main idea?', 'The topic sentence', ['The last sentence', 'Any sentence with a number', 'The title page'], 'The topic sentence states the main idea, usually at the start.'),
    k(1, 'In the sandwich model, the details are the ...', 'filling', ['top bun', 'bottom bun', 'plate'], 'The supporting sentences are the filling.', 'sandwich'),
    k(1, 'Which stage of the writing process comes first?', 'Planning', ['Editing', 'Presenting', 'Revising'], 'You plan before you write anything.'),
    k(1, 'When do we start a new paragraph?', 'When the writing moves to a new idea', ['After every single sentence', 'After every comma in the text', 'Only when you reach the end of the page'], 'A new idea gets a new paragraph.'),
    k(2, 'Which is the best topic sentence for a paragraph about a school library?', 'Our school library is a quiet, friendly place to read.', ['I like books.', 'There are many books on shelves, and a table, and a clock, and a mat, and a window.', 'Yesterday I played soccer.'], 'It states a clear main idea that the rest of the paragraph can explain.'),
    k(2, 'What is a mind map used for?', 'To gather and sort ideas before writing', ['To correct the spelling mistakes in a draft', 'To publish the final neat copy of a story', 'To count all the words that are in a draft'], 'A mind map is a planning tool.'),
    k(2, 'In a paragraph about my dog, which sentence does NOT belong? (1) My dog Jock is very loyal. (2) He waits for me at the gate every afternoon. (3) Mangoes grow well in warm places. (4) He follows me everywhere.', 'Sentence 3', ['Sentence 1', 'Sentence 2', 'Sentence 4'], 'Mangoes have nothing to do with the dog.'),
    k(2, 'Which of these is an editing change?', 'Correcting "recieve" to "receive"', ['Adding a new paragraph about holidays', 'Deleting a whole page', 'Changing the topic'], 'Editing fixes spelling, grammar and punctuation.'),
    k(2, 'Which sense does "The soup smelled of garlic" describe?', 'Smell', ['Sight', 'Taste', 'Hearing'], 'It tells what the nose notices.'),
    k(2, 'The concluding sentence of a paragraph should ...', 'round off the idea', ['start a new topic', 'be the longest sentence', 'be a question only'], 'It finishes the paragraph.'),
    k(3, 'Which of these is a revising change?', 'Adding a sentence that gives an example', ['Adding a missing full stop to a sentence', 'Fixing a spelling mistake in a word', 'Putting a capital letter on "Monday"'], 'Revising improves ideas; the others are edits.'),
    k(3, 'Which pair of sentences is the stronger description?', 'The taxi rattled to a stop and the driver shouted, "Soweto!"', ['The taxi was there and the man said something to the people.', 'There was a vehicle on the road and some people were near it.', 'It was a thing that a lot of people use every day to get around.'], 'It uses exact nouns, strong verbs and sound details.'),
    k(3, 'Put the stages in order: (a) editing (b) drafting (c) planning (d) revising.', 'c, b, d, a', ['b, c, a, d', 'a, b, c, d', 'c, d, b, a'], 'Plan, draft, revise, edit.'),
    k(3, 'A paragraph starts: "Winter in the Karoo is bitterly cold." Which supporting sentence fits best?', 'Frost whitens the veld and the dams freeze.', ['Summer is the hottest time of the year in Durban.', 'Many people like to eat pizza on a Friday night.', 'My uncle has a blue car with a very loud hooter.'], 'The supporting sentence explains the cold winter.'),
    k(3, 'A writer decides she is writing a note for her little brother. Which part of planning is this?', 'Choosing the audience', ['Editing the draft', 'Proofreading for mistakes', 'Drafting the first version'], 'The audience is the reader.'),
    k(3, 'What is the purpose of an advert for ice-cream?', 'To persuade people to buy', ['To teach a new spelling rule', 'To tell a scary ghost story', 'To record a private diary entry'], 'Adverts persuade.'),
    k(4, 'Which topic sentence is too narrow to support a whole paragraph?', 'My cat has one white sock.', ['My cat is the funniest animal I know.', 'My cat has many strange habits.', 'My cat is a good friend.'], 'It is one small fact. A good topic sentence is a main idea with room for details.'),
    k(4, 'Which concluding sentence best fits the mango tree paragraph?', 'The mango tree gives our family shade and food.', ['Now I will talk about my school and my teachers.', 'Mangoes are yellow when they are ripe and sweet.', 'My uncle is coming to visit us again tomorrow.'], 'It rounds off the idea of the paragraph.'),
    k(4, 'Which sentence is the most vivid?', 'Sizzling boerewors spat fat on the hot braai.', ['The meat was cooking on the fire for a long time.', 'There was a lot of food on the table for everyone.', 'It was a really nice braai on a Saturday afternoon.'], 'The sound and sight words make the reader picture it.'),
    k(4, 'A learner writes a draft with five spelling mistakes and a paragraph that wanders to another topic. Which job should she do FIRST?', 'Revise: take out the wandering sentences', ['Edit the five spelling mistakes in the draft first', 'Write a neat final copy straight away and hand it in', 'Draw a new mind map again from the very beginning'], 'Fix content before spelling: no point in correcting sentences that you may delete.'),
    k(4, 'Why must every sentence in a paragraph stick to the topic?', 'Because a paragraph is about one idea, and wandering confuses the reader', ['Because short paragraphs are always better than long ones, whatever the topic is', 'Because the teacher counts the sentences in every paragraph that we write', 'Because topic sentences are never allowed to be the first sentence in a paragraph'], 'One idea per paragraph keeps the writing clear.'),
    k(5, 'Which of these paragraphs has an effective topic sentence and good details? (A) "Load-shedding is hard. Dogs bark. Pizza." (B) "Load-shedding changes how we spend our evenings. We cook early, play board games by candlelight, and listen to the radio."', 'B', ['A', 'Both are equally good', 'Neither has any details'], 'B has a topic sentence and relevant details. A has no clear main idea.'),
    k(5, 'A learner\'s paragraph is 70 words and has one idea, but all the sentences are very short and begin with "I". What is the best revision?', 'Combine some sentences and vary the openings', ['Delete the topic sentence from the paragraph completely', 'Add a new idea about the holidays at the end', 'Only fix the full stops and the capital letters'], 'Revising can improve style: vary sentence length and openings.'),
    k(5, 'You are writing about "my neighbourhood". Your mind map has branches "the spaza shop", "the soccer field", "the school" and "my uncle\'s new job in Cape Town". Which branch should you leave out, and why?', 'My uncle\'s new job, because it does not describe the neighbourhood', ['The school, because schools are not interesting to read about at all', 'The spaza shop, because it is too small to describe in a paragraph', 'None: every branch on a mind map must always be used in the writing'], 'Choose ideas that fit the topic. The job in Cape Town is off the topic.'),
  ],
};

// ───────────────────────── Unit 24: letters, diaries, invitations, emails ─────────────────────────

const LETTER_SVG = `
<rect width="400" height="300" fill="#e9f1f7"/>
<rect x="60" y="14" width="280" height="274" rx="6" fill="#fffdf6" stroke="#333" stroke-width="2.5"/>
<g stroke="#9aa5b1" stroke-width="5" stroke-linecap="round">
<path d="M235 40h80M235 54h70"/>
<path d="M235 76h55" stroke="#4a90d9"/>
<path d="M82 104h65" stroke="#e85d4a"/>
<path d="M82 132h235M82 146h235M82 160h200M82 174h235M82 188h150"/>
<path d="M82 220h90" stroke="#6cc27a"/>
<path d="M82 252h70" stroke="#8e6fd1"/>
</g>
`;

const U24: Unit = {
  id: 'english-letters-diaries',
  title: B('Briewe, dagboeke en uitnodigings', 'Letters, diaries and invitations'),
  blurb: B('Skryf vir ŉ regte leser: ŉ vriend, ŉ skoolhoof of net vir jouself.', 'Write for a real reader: a friend, a principal or just yourself.'),
  pic: 'envelope',
  ages: ['6-8', '9-11'],
  caps: [
    cap('W', 4, 3, 'Writing diary entries'),
    cap('W', 4, 4, 'Writing a friendly letter or diary entry'),
    cap('W', 5, 4, 'Writing a friendly letter or diary entry'),
    cap('W', 6, 3, 'Writing a letter or diary entry'),
  ],
  pages: [
    pg(
      'A friendly letter',
      'A friendly letter is written to someone you know well: a cousin, a grandmother, a pen friend.\n\nIt has parts, always in this order:\n1. Your address (top right)\n2. The date\n3. The greeting: "Dear Lindiwe,"\n4. The body: your news, in paragraphs\n5. The closing: "Love from", "Your friend" or "Yours truly"\n6. Your signature\n\nA friendly letter may use an informal, chatty style, but it should still use full sentences and correct spelling.',
      'envelope',
      undefined,
      dg(LETTER_SVG, [
        ['addr', 275, 46, 'The sender\'s address', 'Top right. It tells the reader where to reply.'],
        ['date', 262, 76, 'The date', 'Written below the address: 12 March 2026.'],
        ['greet', 114, 104, 'The greeting (salutation)', '"Dear Lindiwe," with a comma. It starts at the left.'],
        ['body', 200, 160, 'The body', 'Your message, in short paragraphs.'],
        ['close', 126, 220, 'The closing', '"Love from" or "Your friend": polite and warm.'],
        ['sign', 117, 252, 'The signature', 'Your name, written at the end.'],
      ]),
    ),
    pg(
      'Formal and informal',
      'The way we write depends on the reader. This is called register.\n\nTo a friend: "Hi Thabo! Guess what? We got a puppy!"\nTo a principal: "Dear Mr Naidoo, I would like to request permission to attend the athletics meeting."\n\nA formal letter is polite and short. It starts with "Dear Sir/Madam" if you do not know the name, or "Dear Mrs Pillay". It ends "Yours sincerely" if you used the person\'s name and "Yours faithfully" if you wrote "Dear Sir/Madam".\n\nAn informal letter uses a friendly style and may use contractions.',
      'handshake',
    ),
    pg(
      'A diary entry',
      'A diary is a private record of your days. Each entry has a date, and it is written in the first person ("I") in the past tense, because it tells what has already happened. It also tells how you felt.\n\nSaturday, 13 June\nDear Diary, today was the best. Gogo taught me to bake vetkoek, and mine puffed up like golden balloons! I was so nervous when I dropped the first one. Gogo only laughed and said, "Even I burnt my first batch." I felt proud of myself.',
      'notebook',
    ),
    pg(
      'Invitations and replies',
      'An invitation must answer the questions: What is the event? Where? When (date and time)? Who is invited? It may also say what to wear (dress code) and ask for a reply with RSVP, a short way of saying "please reply".\n\nYou are invited to a braai!\nFor: Aisha\'s 10th birthday\nWhere: 14 Protea Street, Bloemfontein\nWhen: Saturday, 19 September, from 3 pm\nRSVP: Mrs Khan, 082 000 0000, before 15 September\n\nA polite reply: "Thank you so much for inviting me. I would love to come."',
      'party-popper',
    ),
    pg(
      'Emails',
      'An email is quick, but the same rules of good writing still apply.\n\nAn email has: To (the receiver), CC (a copy to another person), a Subject (a short title), the message and your name at the end.\n\nChoose a clear subject: "Homework for Tuesday", not "Hi". Greet the reader, write short paragraphs, and read your email before you send it. Remember that a message to a teacher should be more formal than a message to a friend, and emails can last forever, so write nothing you would not say to the person\'s face.',
      'laptop',
    ),
  ],
  asks: [
    k(1, 'Where does the sender\'s address go in a friendly letter?', 'At the top right', ['At the bottom left', 'After the signature', 'Under the greeting'], 'It is the first part of the letter, at the top right.'),
    k(1, 'Which is a greeting for a friendly letter?', 'Dear Lindiwe,', ['Yours sincerely', 'RSVP', 'Subject: Hello'], 'The greeting is at the start and names the reader.'),
    k(1, 'A diary entry is usually written in the ...', 'first person (I)', ['third person (she)', 'second person (you) only', 'future tense'], 'People write their own thoughts as "I".'),
    k(1, 'What does RSVP mean on an invitation?', 'Please reply', ['Bring a present', 'Come early', 'Wear red'], 'It asks the guest to tell the host whether they will come.'),
    k(1, 'What does "CC" in an email do?', 'Sends a copy to another person', ['Changes the colour of the text', 'Closes the email when it is sent', 'Cancels the message before it goes'], 'CC means carbon copy.'),
    k(2, 'Which closing is best for a letter to your best friend?', 'Love from Sipho', ['Yours faithfully, Mr Sipho Dlamini', 'Yours obediently', 'Dear Sir/Madam'], 'It is warm and informal.'),
    k(2, 'Which closing suits a letter beginning "Dear Sir/Madam"?', 'Yours faithfully', ['Love from your friend', 'Your pal for ever', 'Bye bye for now'], 'Use "Yours faithfully" when you do not know the person\'s name.'),
    k(2, 'Which of these is NOT part of a letter?', 'A subject line', ['The date at the top', 'The greeting at the start', 'The signature at the end'], 'A subject line belongs to emails.'),
    k(2, 'Which detail is MISSING from this invitation? "You are invited to Kea\'s party at 14 Mopani Road on Saturday at 3 pm. RSVP to Kea\'s mom."', 'The date of the Saturday (which Saturday)', ['The place where the party will be', 'The time that the party will start', 'The name of the child who has the birthday'], 'A day name alone is not enough: the full date prevents confusion.'),
    k(2, 'A diary entry always starts with ...', 'the date', ['an address', 'a signature', 'a subject line'], 'Each entry is dated.'),
    k(2, 'Which of these subject lines is clearest for an email to your teacher?', 'Maths homework: question 4', ['Hi, it is me, please read this', 'Please read this when you can', 'URGENT!!! Please answer me now'], 'A good subject tells the reader exactly what the email is about.'),
    k(3, 'Which sentence belongs in a diary entry?', 'I felt so nervous before my first swimming gala.', ['Dear Sir/Madam, I am writing to complain about the service.', 'Please RSVP before Friday, 5 September.', 'To: Mrs Smith, CC: Mr Jones'], 'A diary tells feelings and events in the first person.'),
    k(3, 'Which greeting is best for a letter to a school principal called Mrs Ndlovu?', 'Dear Mrs Ndlovu,', ['Hey Mrs N, how are you?', 'Hi there, Mrs Ndlovu!', 'Dear Mate, Mrs Ndlovu,'], 'A formal register is needed.'),
    k(3, 'Which closing goes with the greeting "Dear Mrs Pillay,"?', 'Yours sincerely', ['Yours faithfully', 'Love and kisses', 'Cheers, mate'], 'When you use the person\'s name, "Yours sincerely" is correct.'),
    k(3, 'Which sentence is the polite way to decline an invitation?', 'Thank you so much for inviting me, but I cannot come.', ['No, I do not want to come to your party at all.', 'I will see what I feel like on the day itself.', 'Why did you not invite my sister to the party as well?'], 'It thanks the host and says no politely.'),
    k(3, 'What is the correct order of a friendly letter?', 'Address, date, greeting, body, closing, signature', ['Greeting, address, date, body, signature, closing', 'Date, body, greeting, closing, address, signature', 'Signature, body, date, greeting, address, closing'], 'This is the standard layout.'),
    k(3, 'A diary entry is in the past tense. Which sentence fits?', 'We walked to the beach after school.', ['We will walk to the beach tomorrow after school.', 'We are walking to the beach right now.', 'We walk to the beach every single day.'], 'The events have already happened.'),
    k(4, 'Which of these is MOST formal?', 'I would be grateful if you could send me the timetable.', ['Send me the timetable right now, please, it is important!', 'Gimme the timetable, ok? Thanks a lot, you are great.', 'Hey, timetable please lol, I really need it for school'], 'A formal register is polite, full and respectful.'),
    k(4, 'You write: "Dear Sir/Madam, I am writing to ask about the school trip. Yours sincerely, Thandi". What is wrong?', 'It should end "Yours faithfully", because no name is used', ['The greeting should be changed to a friendly "Hi" instead', 'Letters of this kind must never have a closing at all', 'The date should come last in the letter, not at the top'], 'The pair rule: Sir/Madam goes with "faithfully", a name goes with "sincerely".'),
    k(4, 'Why is "Subject: Hi" a poor subject line?', 'It does not say what the email is about', ['It is much too long for a subject line in an email', 'It has a capital letter at the start of the line', 'It uses the word "hi", which is not allowed in emails'], 'A subject must be specific so that the reader knows the topic.'),
    k(4, 'A learner writes an invitation: "Come to my party at 3 on Saturday." Which two details should she add?', 'Where the party is and which date', ['Her age and her favourite colour', 'The weather and the price', 'Her teacher\'s name and the time it ends'], 'The place and the date are the most important missing facts.'),
    k(4, 'Which is the best opening sentence for a letter to a pen friend in Kenya?', 'Dear Wanjiru, thank you for your letter; it made me smile.', ['To whom it may concern at your address in Kenya,', 'Dear Sir/Madam, I am writing to you about a matter,', 'Hi. This is a letter from me, so please read it now.'], 'It is friendly and personal.'),
    k(5, 'The entry: "Today I will go to the shop. Yesterday I am going to the dam." What is the error?', 'The tenses do not match: a diary uses the past tense', ['The entry has no date written at the top of it', 'It uses the first person, "I", which is wrong in a diary', 'It contains two sentences instead of just one sentence'], 'Both sentences should be in the past tense: "Today I went ... Yesterday I went ...".'),
    k(5, 'Which message is the BEST email to a teacher you have not met?', 'Dear Mr Smith, Please may I have the date of the science test? Thank you, Kabelo', ['hi sir whens the test lol, i forgot to write it down, can u tell me', 'I NEED THE DATE OF THE TEST NOW!!! Reply to me as quickly as you can, Kabelo', 'Mr Smith I want the test date. From Kabelo, who is in your science class'], 'It is polite, clear and formal.'),
    k(5, 'You are writing to your grandmother and to your principal about the same school concert. What is the most important difference between the two?', 'The register: warm and chatty versus polite and formal', ['The principal\'s letter must be shorter than one line', 'Only the grandmother\'s letter needs a date at the top', 'Only the grandmother\'s letter may be written in English'], 'We choose our register to suit the reader.'),
  ],
};

// ───────────────────────── Unit 25: drama and dialogue ─────────────────────────

const SCRIPT_SVG = `
<rect width="400" height="300" fill="#efe9f7"/>
<rect x="40" y="12" width="320" height="276" rx="6" fill="#fffdf6" stroke="#333" stroke-width="2.5"/>
<rect x="62" y="30" width="190" height="14" rx="4" fill="#f4b860" stroke="#333" stroke-width="1.5"/>
<rect x="62" y="58" width="276" height="22" rx="5" fill="#d8ebff"/>
<g stroke="#9aa5b1" stroke-width="5" stroke-linecap="round"><path d="M62 69h28" stroke="#e85d4a"/><path d="M100 69h120"/>
<path d="M62 100h28" stroke="#4a90d9"/><path d="M100 100h170"/>
<path d="M62 130h28" stroke="#e85d4a"/><path d="M100 130h150"/></g>
<rect x="62" y="146" width="276" height="22" rx="5" fill="#d8f2d4"/>
<path d="M100 157h160" stroke="#6cc27a" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 0"/>
<g stroke="#9aa5b1" stroke-width="5" stroke-linecap="round"><path d="M62 190h28" stroke="#4a90d9"/><path d="M100 190h190"/>
<path d="M62 220h28" stroke="#e85d4a"/><path d="M100 220h120"/>
<path d="M62 250h28" stroke="#4a90d9"/><path d="M100 250h160"/></g>
`;

const U25: Unit = {
  id: 'english-drama',
  title: B('Drama en dialoog', 'Drama and dialogue'),
  blurb: B('Skryf woorde wat spelers kan opvoer.', 'Write words that actors can perform.'),
  pic: 'performing-arts',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 3, 'Drama'),
    cap('W', 4, 3, 'Writing a dialogue'),
    cap('W', 5, 3, 'Writing a play script'),
    cap('W', 6, 1, 'Writing a dialogue'),
    cap('W', 6, 3, 'Writing a short play script'),
  ],
  pages: [
    pg(
      'A play is written to be performed',
      'A story tells events with a narrator. A play (drama) shows events through what the characters say and do. A play is written as a script for actors to perform.\n\nA dialogue is a conversation between two or more characters. In a script we see only what is spoken and what is done: there is no narrator to tell us what a character feels. We must work it out from their words and their actions.',
      'performing-arts',
      'Plays are older than books: people in ancient Greece acted plays 2 500 years ago.',
    ),
    pg(
      'How a script looks',
      'A script has a special layout:\n- The name of the character is written first, then a colon, then the words.\n- Each new speaker starts on a new line.\n- No quotation marks are used.\n- Stage directions are written in brackets, often in italics. They tell the actors how to speak or what to do.\n- The scene heading tells where and when the scene takes place.\n- A long play is divided into acts, and an act into scenes.',
      'scroll',
      undefined,
      dg(SCRIPT_SVG, [
        ['scene', 157, 37, 'The scene heading', 'Tells the place and time: "SCENE ONE: A kitchen, Saturday morning."'],
        ['name', 76, 69, 'The speaker\'s name', 'Written first, then a colon, on a new line for each speaker. No quotation marks.'],
        ['words', 160, 100, 'The spoken words', 'Exactly what the character says. The actor reads these aloud.'],
        ['direction', 180, 157, 'A stage direction', 'In brackets: (Mpho hides the cake behind his back.) It tells what to do, and is not read aloud.'],
      ]),
    ),
    pg(
      'A short script',
      'SCENE ONE: A kitchen, Saturday morning.\n(Zinzi tiptoes in. Mpho is hiding a cake behind his back.)\n\nZINZI: (whispering) Is it ready?\nMPHO: Shh! Mom will hear us!\nZINZI: (looking at the door) She is still asleep. Let me see.\nMPHO: (proudly) Look at the icing. I made it purple.\nZINZI: (laughing quietly) Purple? Mom hates purple!\nMPHO: (his smile fading) Oh no.\nZINZI: (patting his shoulder) Do not worry. It is a surprise, and surprises are always a little bit wrong.',
      'birthday-cake',
    ),
    pg(
      'Words show character',
      'In a play, the way characters speak shows who they are.\n\nA shy character: "Um... maybe... if it is okay with you?"\nAn angry character: "Give me that right now!"\nA cheeky character: "Make me!"\n\nTone is the feeling in the voice: angry, gentle, worried, joyful. Mood is the feeling the whole scene gives the audience. Stage directions like (angrily) or (in a small voice) tell the actor the tone.\n\nRegister also matters: friends chat casually ("Hey, you ok?"), but to a teacher a character speaks politely ("Good morning, ma\'am").',
      'clapper-board',
    ),
  ],
  asks: [
    k(1, 'What do we call a conversation between characters?', 'A dialogue', ['A stage direction', 'A glossary', 'A caption'], 'A dialogue is the words that characters say to each other.'),
    k(1, 'In a script, stage directions are written in ...', 'brackets', ['quotation marks', 'capital letters only', 'a different language'], 'Stage directions are put in brackets.'),
    k(1, 'How does a script show who is speaking?', 'The name comes first, followed by a colon', ['The words are put inside a speech bubble', 'The name is written at the end of each line', 'A narrator says "he said" and "she said"'], 'Script layout is: NAME: words.'),
    k(1, 'Do we use quotation marks in a script?', 'No', ['Yes, always', 'Only for questions', 'Only in the last scene'], 'The name and colon already show who speaks.'),
    k(1, 'What is a script?', 'The written text of a play', ['A picture of the stage and its curtains', 'A review of a film written for a newspaper', 'A list of the actors'], 'A script contains the dialogue and stage directions.'),
    k(2, 'In the line "ZINZI: (whispering) Is it ready?" which word is the stage direction?', '(whispering)', ['ZINZI, the speaker\'s name', '"Is", the first word', '"ready", the last word'], 'The word in brackets tells how to speak.'),
    k(2, 'Which of these is a stage direction?', '(He slams the door.)', ['Where are you going?', 'THABO: I am tired.', 'SCENE ONE'], 'It tells what to do and is in brackets.'),
    k(2, 'A scene heading tells us ...', 'the place and time of the scene', ['the phone number of the actor', 'the name of the person who wrote the play', 'how the whole play ends'], 'It sets up where and when the action happens.'),
    k(2, 'Which line is written correctly as a script?', 'MPHO: Shh! Mom will hear us!', ['"Shh! Mom will hear us!" said Mpho.', 'Mpho said, Shh!', 'Shh! Mom will hear us! Mpho'], 'Script layout: name, colon, words.'),
    k(2, 'Which line shows that a character is SHY?', '"Um... maybe... if that is okay?"', ['"Get out of my way!"', '"I am the best singer in school!"', '"Hurry up, you are late!"'], 'Hesitating words show shyness.'),
    k(2, 'What is a play divided into?', 'Acts and scenes', ['Chapters and verses', 'Stanzas', 'Paragraphs and indexes'], 'Plays are divided into acts, which are divided into scenes.'),
    k(3, 'MPHO: (his smile fading) Oh no. What does the stage direction tell us?', 'Mpho becomes worried or disappointed', ['Mpho is laughing out loud at the joke', 'Mpho leaves the room in a great anger', 'Mpho is fast asleep on the old chair'], 'A fading smile shows that his mood is changing to worry.'),
    k(3, 'What is the difference between a story and a play?', 'A play is performed through dialogue and action', ['A story has no characters in it at all, only places', 'A play never has a setting', 'A story must always be much longer than any play'], 'A play shows rather than tells.'),
    k(3, 'Which line would be best with the direction (angrily)?', 'Give me back my book right now!', ['Thank you for the lovely gift, it is so kind.', 'What a beautiful morning it is, so warm and bright.', 'I am so sleepy that I could sleep all day long.'], 'The words match an angry tone.'),
    k(3, 'Why do stage directions matter?', 'They help the actors know how to move and speak', ['They are read aloud to the audience by the actors', 'They are always the longest part of the script', 'They replace the dialogue in the scene'], 'Directions are instructions for the actors.'),
    k(3, 'Which dialogue is formatted correctly?', 'ZINZI: Is it ready?\nMPHO: Almost.', ['"Is it ready?" ZINZI\n"Almost." MPHO', 'ZINZI Is it ready? MPHO Almost.', 'Zinzi asked, "Is it ready?" Mpho said almost.'], 'A new line and a colon follow each name.'),
    k(3, 'Which character speaks politely to a teacher?', '"Good morning, ma\'am. May I come in?"', ['"Hey you, move out of my way, I want to sit!"', '"What is up, dude?"', '"Tell me the answer to the question right now."'], 'Polite words suit a formal register.'),
    k(4, 'ZINZI: (laughing quietly) Purple? Mom hates purple! From her words and direction, what is Zinzi\'s feeling about the cake?', 'She finds it funny but knows there will be a problem', ['She is furious with Mpho for hiding it from her mom', 'She is bored by the whole idea of having a cake at all', 'She does not care about the cake or about her mom'], 'Laughing shows amusement, while "Mom hates purple" shows she knows it is a problem.'),
    k(4, 'What is the main purpose of the last line: "surprises are always a little bit wrong"?', 'To comfort Mpho', ['To insult Mpho', 'To end the play abruptly', 'To give directions to the actors'], 'Zinzi is patting his shoulder and trying to cheer him up.'),
    k(4, 'Which stage direction best fits a character who is afraid?', '(trembling) Is somebody there?', ['(skipping) I won the game, I won the game!', '(yawning) I am so sleepy, I want to go to bed.', '(beaming) What a lovely day it is, is it not?'], 'Trembling is a sign of fear.'),
    k(4, 'Which of these is the best choice to make a stage direction clear and not too long?', '(Zinzi hides behind the door.)', ['(Zinzi, who is a girl of about ten years of age, and who is a clever child, is wearing her red school jersey because it is cold, and she hides behind the door.)', 'Zinzi hides.', '(door)'], 'It is brief, clear and tells the actor exactly what to do.'),
    k(4, 'Which is a likely mood for a scene with whispering, tiptoeing and a hidden cake?', 'Excited and secretive', ['Sad and gloomy, like a funeral', 'Angry and loud, like a fight', 'Bored and lazy, like a Sunday'], 'These actions build a secret, playful mood.'),
    k(5, 'A scene heading reads "ACT TWO, SCENE THREE: The taxi rank, late afternoon." What can you infer?', 'This is the third scene of the second act', ['This is the last scene of the whole play, with no more after it', 'The play has only three scenes in all, one for each act', 'The taxi rank heading is a stage direction for the actors'], 'Acts contain scenes, so this scene is part of Act Two.'),
    k(5, 'Two friends in a script: THABO: (kicking a stone) I did not want to come anyway. LERATO: (softly) I know you did. Which statement best fits what they feel?', 'Thabo is hurt but hiding it; Lerato understands him', ['Thabo is delighted to be there and Lerato is angry with him', 'Both of them are bored and want to go home to sleep', 'Thabo is laughing at Lerato\'s mistake and she is upset'], 'The stone-kicking and the words show pretended indifference; Lerato\'s soft voice shows understanding.'),
    k(5, 'Why can a script be harder to write than a story?', 'Feelings must be shown through words and actions only', ['Scripts must always rhyme from the beginning to the very end', 'Scripts cannot have more than one character in a scene at a time', 'Scripts cannot use any punctuation marks at all, not even full stops'], 'There is no narrator to say what a character is thinking.'),
  ],
};

// ───────────────────────── Unit 26: adverts, posters, notices ─────────────────────────

const POSTER_SVG = `
<rect width="400" height="300" fill="#dfe9f3"/>
<rect x="60" y="8" width="280" height="284" rx="6" fill="#fff6d6" stroke="#333" stroke-width="3"/>
<rect x="76" y="20" width="248" height="46" rx="8" fill="#e85d4a" stroke="#333" stroke-width="2"/>
<g stroke="#fff" stroke-width="6" stroke-linecap="round"><path d="M96 43h208"/></g>
<ellipse cx="200" cy="130" rx="76" ry="44" fill="#f2b45e" stroke="#333" stroke-width="2.5"/>
<path d="M150 112 q50 -34 100 0" fill="none" stroke="#c4822e" stroke-width="3"/>
<path d="M144 134 q56 -30 112 0" fill="none" stroke="#c4822e" stroke-width="3"/>
<path d="M156 156 q44 -22 88 0" fill="none" stroke="#c4822e" stroke-width="3"/>
<g fill="#ffe9a8" stroke="#333" stroke-width="1.5"><circle cx="270" cy="92" r="4"/><circle cx="128" cy="92" r="4"/><circle cx="296" cy="150" r="4"/></g>
<rect x="76" y="188" width="248" height="34" rx="17" fill="#ffd24d" stroke="#333" stroke-width="2"/>
<path d="M104 205h192" stroke="#8a5a3c" stroke-width="5" stroke-linecap="round" stroke-dasharray="14 8"/>
<rect x="76" y="238" width="248" height="42" rx="6" fill="#fff" stroke="#333" stroke-width="2"/>
<g stroke="#9aa5b1" stroke-width="5" stroke-linecap="round"><path d="M92 252h130M92 267h170"/></g>
`;

const U26: Unit = {
  id: 'english-adverts-notices',
  title: B('Advertensies, plakkate en kennisgewings', 'Adverts, posters and notices'),
  blurb: B('Wie probeer jou oortuig, en hoe doen hulle dit?', 'Who is trying to persuade you, and how do they do it?'),
  pic: 'megaphone',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 4, 'Advertisement: persuasive and emotive language'),
    cap('W', 4, 4, 'Writing an advertisement'),
    cap('W', 5, 3, 'Writing an advertisement'),
    cap('R', 6, 1, 'Persuasive text: advertisement'),
  ],
  pages: [
    pg(
      'What does an advert want?',
      'An advertisement (advert) is made to persuade you to buy something, to go somewhere or to do something. It always has a target audience: the group of people it is made for. An advert for sweets is aimed at children; an advert for medicine for a sore back is aimed at adults.\n\nA poster is a large notice or advert, put up so that people see it from a distance. That is why its main message must be big, clear and short.',
      'megaphone',
    ),
    pg(
      'The parts of an advert',
      'Most adverts have these parts:\n- the headline: big words that catch the eye;\n- a picture or photo, to attract attention;\n- the slogan: a short, catchy phrase that is easy to remember;\n- the details: what is on offer, the price, the place, the time;\n- the contact details: a phone number, address or website;\n- the logo: the special picture or sign of the business.\n\nTap the numbered dots on the poster to see each part.',
      'newspaper',
      undefined,
      dg(POSTER_SVG, [
        ['headline', 200, 43, 'The headline', 'The big words at the top, to catch your eye: "SUNRISE BAKERY: BAKED FRESH EVERY DAY".'],
        ['picture', 200, 130, 'The picture', 'A picture of golden bread makes you hungry, which is part of the persuasion.'],
        ['slogan', 200, 205, 'The slogan', '"Fresh bread, warm hearts!" It is short, has a pleasant rhythm and is easy to remember.'],
        ['contact', 200, 258, 'The details and contact', 'Open 6 am to 6 pm, 14 Beach Road, tel. 041 555 0101: where, when and how to contact them.'],
      ]),
    ),
    pg(
      'Persuasive language',
      'Adverts use persuasive language to make us want something:\n- Emotive words stir feelings: "delicious", "amazing", "you will love it".\n- Superlatives: "the best", "the cheapest", "the freshest".\n- Slogans use rhyme, alliteration (words that start with the same sound) and repetition: "Big bites, bright smiles."\n- Commands: "Buy now!", "Don\'t miss out!"\n\nBe a careful reader: an advert that says "the best bread in town" is an opinion, not a fact. Ask: can this be proved?',
      'speaking-head',
      'A billboard beside a road is seen for only a few seconds, so its message must be very short.',
    ),
    pg(
      'Notices',
      'A notice gives people information or a warning. It is not trying to sell anything, so it must be short, clear and complete: what, where, when and who.\n\nNOTICE\nThe school will close at 12:00 on Friday, 11 December.\nSchool starts again on Tuesday, 12 January.\nPlease collect your child\'s report on the last day.\n\nA notice uses a heading, short sentences and big letters for the most important part. A warning notice uses plain, strong words, for example "DANGER: DEEP WATER".',
      'warning',
    ),
  ],
  asks: [
    k(1, 'What is the purpose of an advert?', 'To persuade people to buy or do something', ['To teach a subject in a school lesson at a desk', 'To tell a bedtime story to the little children', 'To record a day in a diary'], 'Adverts want you to act.'),
    k(1, 'What is a slogan?', 'A short, catchy phrase that is easy to remember', ['The full address of the shop and its phone number', 'The price of one of the items that are on sale', 'A big picture of the shop owner and his family'], 'Slogans stay in your mind.'),
    k(1, 'What is a headline?', 'Big words at the top that catch the eye', ['A short line of small print under a photo', 'A long list of the ingredients that were used', 'A short rhyme'], 'It is the first thing a reader sees.'),
    k(1, 'Which of these is contact information?', 'Tel: 041 555 0101', ['Baked fresh every day', 'The best bread in town', 'A picture of a loaf'], 'A phone number lets customers contact the business.'),
    k(1, 'The target audience of an advert is ...', 'the people it is made for', ['the person who draws it', 'the paper it is printed on', 'the shop that sells it'], 'Advertisers decide who they are speaking to.'),
    k(2, 'Which word is emotive (stirs a feeling)?', 'delicious', ['Tuesday afternoon', 'the shopping centre', 'seven o\'clock'], 'It makes you imagine a lovely taste.'),
    k(2, 'Which is a superlative used in adverts?', 'the cheapest', ['cheap and cheerful', 'a little cheaper', 'cheaply'], 'Superlatives say that something is more than all others: the cheapest.'),
    k(2, 'A notice says: "School closes at 12:00 on Friday, 11 December." What is its purpose?', 'To inform', ['To persuade', 'To entertain', 'To advertise'], 'A notice gives information.'),
    k(2, 'Which slogan uses alliteration?', 'Big bites, bright smiles.', ['Buy it now before it is gone.', 'We sell fresh bread every day.', 'Open from 6 am every morning.'], '"Big bites, bright" repeats the b sound.'),
    k(2, 'Which of these would you find on a notice about a school fete?', 'The date, time and place', ['The price of petrol', 'A long story about the fete\'s history', 'A recipe for koeksisters'], 'A notice must answer what, where and when.'),
    k(2, 'What does a logo do?', 'It is the special sign of the business', ['It tells you the time that the shop opens or closes', 'It gives you the price of every item in the shop', 'It shows you what the weather will be like tomorrow'], 'A logo is a visual symbol.'),
    k(3, 'Which of these is an OPINION in an advert?', 'This is the tastiest ice-cream in the Free State.', ['The shop opens at 9 am on weekdays and 8 am on Saturdays.', 'The ice-cream costs R12 a scoop, or R20 for two scoops.', 'The shop is in Church Street, next to the bank and the post office.'], '"Tastiest" cannot be proved. The others are facts.'),
    k(3, 'Which advert is aimed at young children?', 'Bright colours, a cartoon dinosaur and the words "Roar-some fun!"', ['A long list of bank interest rates with lots of small numbers on it', 'Small grey print about car insurance, with a photo of a grey car', 'A photo of a man in a dark business suit, who is holding a briefcase'], 'Colour, cartoons and playful words appeal to children.'),
    k(3, 'Why are posters written in big, short words?', 'People must read them quickly, from a distance', ['Because posters are always free to make', 'Because small words are always more correct', 'Because long words cannot be printed on a poster'], 'The message needs to be seen and understood in seconds.'),
    k(3, 'Which notice is clearest?', 'NO ENTRY: Staff only', ['It would be appreciated if persons who are not members of staff did not enter this area', 'Hmm, maybe do not come here?', 'This door'], 'It is short and clear, and it tells the reader what to do.'),
    k(3, 'Which phrase is a command used in an advert?', 'Visit us today!', ['We are open', 'The shop is blue', 'Our bread is fresh'], 'A command tells you to do something.'),
    k(3, 'Which of these is the best slogan for a bakery?', 'Fresh bread, warm hearts!', ['A shop where bread is sold on the days that are working days', 'Bread, bread, bread, bread, bread, bread, bread', 'Maybe the bread is fresh'], 'It is short, positive and memorable.'),
    k(4, 'An advert says "9 out of 10 kids love Zippy cereal." What is a good question to ask?', 'How many children were asked, and who were they?', ['What colour is the cereal box that Zippy comes in?', 'Is the cereal nice and crunchy when it is in the bowl?', 'Who drew the funny picture of the tiger on the box?'], 'A careful reader checks the evidence behind statistics.'),
    k(4, 'A shop poster says "SALE!" in huge letters and "on selected items only" in tiny letters. What does this show?', 'The advertiser wants you to notice the good part, not the limit', ['The shop has run out of the paper that it uses for posters', 'The shop prices are very high every single day of the year', 'The shop owner is not very good at spelling words correctly'], 'Layout and font size direct what we notice, sometimes to hide limitations.'),
    k(4, 'Which notice is missing an important detail? "Soccer practice will start next week at the school field."', 'The day and time of the practice', ['The word "school" in the first line of the notice', 'A big heading at the top of the notice board', 'The word "field" at the end of the short notice'], 'People need the day and time, so that they can attend.'),
    k(4, 'Which pair of adverts are both persuading the SAME audience?', 'A toy advert and a sweets advert, both on children\'s TV', ['A toy advert and a home-loan advert, both on children\'s TV', 'A back-pain medicine advert and a sweets advert on TV', 'A baby-food advert and a retirement-home advert in a magazine'], 'Both are for children.'),
    k(4, 'Why does an advert often show a happy smiling person?', 'It links the product with good feelings', ['It proves that the product really works', 'It makes the poster cheaper to print', 'It is a legal requirement for every poster'], 'Positive feelings make us more open to buying. A smile is not proof.'),
    k(5, 'Which advert is MOST likely to mislead a careful reader? (A) "Our bread was baked at 5 am." (B) "Everyone agrees: the best taxi service in Africa!" (C) "We open at 6 am."', 'B, because "everyone" and "best in Africa" cannot be proved', ['A, because it states a baking time that can be checked', 'C, because it states an opening time that can be checked', 'None of them can mislead anyone, because all adverts are true'], 'Broad claims that cannot be checked are persuasion, not fact.'),
    k(5, 'A poster for a school fete reads: "COME ONE, COME ALL! Games, food and fun! Saturday, 19 September, 9:00–14:00, School Hall. Entry: R5." Which statement is a fact?', 'Entry costs R5.', ['The fete will be the best in town.', 'Everyone will have fun.', 'The food will be delicious.'], 'The price can be checked. The others are opinions or predictions.'),
    k(5, 'A shop puts up the notice: "Please do not feed the animals." What would make it better for visitors from other countries?', 'Adding a picture of a hand feeding an animal with a cross through it', ['Using longer and more difficult words that few people know', 'Printing it in a much smaller font size at the bottom', 'Writing the whole notice in the form of a long poem'], 'A symbol is understood across languages.'),
  ],
};

// ───────────────────────── Unit 27: auxiliary and modal verbs, moods ─────────────────────────

const METER_SVG = `
<rect width="400" height="300" fill="#f4f1ea"/>
<rect x="30" y="110" width="68" height="70" fill="#e85d4a" stroke="#333" stroke-width="2"/>
<rect x="98" y="110" width="68" height="70" fill="#f4a261" stroke="#333" stroke-width="2"/>
<rect x="166" y="110" width="68" height="70" fill="#ffe08a" stroke="#333" stroke-width="2"/>
<rect x="234" y="110" width="68" height="70" fill="#b7e4a0" stroke="#333" stroke-width="2"/>
<rect x="302" y="110" width="68" height="70" fill="#4caf6a" stroke="#333" stroke-width="2"/>
<g fill="#333"><path d="M64 96l-10 -20h20z"/><path d="M132 96l-10 -20h20z"/><path d="M200 96l-10 -20h20z"/><path d="M268 96l-10 -20h20z"/><path d="M336 96l-10 -20h20z"/></g>
<path d="M30 220h340" stroke="#333" stroke-width="3"/><path d="M30 212v16M370 212v16" stroke="#333" stroke-width="3"/>
<path d="M350 236l20 -8l-20 -8" fill="none" stroke="#333" stroke-width="3"/>
`;

const U27: Unit = {
  id: 'english-modals-moods',
  title: B('Hulpwerkwoorde, modale werkwoorde en wyses', 'Auxiliary and modal verbs, and moods'),
  blurb: B('Kan, mag, moet of sal? Een woordjie verander die hele sin.', 'Can, may, must or might? One little word changes the whole sentence.'),
  pic: 'speech-balloon',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 2, 'Auxiliary and modal verbs, moods'),
    cap('L', 4, 4, 'Auxiliary verbs'),
    cap('L', 5, 2, 'Moods'),
    cap('L', 6, 2, 'Auxiliary verbs'),
  ],
  pages: [
    pg(
      'Helping verbs',
      'An auxiliary verb (helping verb) comes before the main verb and helps to make a tense or a question. The three auxiliary verbs are be, have and do.\n\n"She is reading." (is helps to make the present continuous)\n"They have finished." (have helps to make the perfect tense)\n"Do you like soup?" (do helps to make a question)\n\nA modal verb is a different kind of helping verb. It tells us about ability, permission, advice, necessity or how sure we are. The modals are can, could, may, might, must, should, would, will and ought to.',
      'handshake',
    ),
    pg(
      'How modals behave',
      'Modal verbs have three special rules:\n1. They never take -s: "She can swim" (not "she cans swim").\n2. They are followed by the plain verb, without "to": "He must go" (not "he must to go"). The exception is "ought to".\n3. They have no -ing form.\n\nQuestions are made by moving the modal to the front: "Can you help me?" Negatives add not: "You must not run", which is also written "mustn\'t".\n\nAbility: I can swim. Permission: May I leave the room? Advice: You should eat breakfast. Necessity: You must wear a seatbelt.',
      'seat',
    ),
    pg(
      'Can or may? Polite requests',
      'In careful English we use can for ability and may for permission.\n"Can you ride a bicycle?" asks about ability.\n"May I ride your bicycle?" asks for permission.\n\nCould, would and may make requests more polite.\n"Give me a pen." (a command, quite rude)\n"Can you give me a pen?" (a request)\n"Could you please give me a pen?" (more polite)\n"Would you mind lending me a pen?" (very polite)\n\nPlease and a friendly tone also help.',
      'raising-hands',
    ),
    pg(
      'How sure are we?',
      'Modals also show how sure the speaker is that something is true. Look at the meter, from impossible to certain.\n\n"That cannot be Thabo: he is in Durban." (impossible)\n"It might rain later." (a small chance)\n"It could be Thabo." (possible)\n"He should be here by now." (probably)\n"That must be Thabo; he always wears that hat." (almost certain)\n\nWe use must to say what we are almost sure about, because of the evidence.',
      'thermometer',
      undefined,
      dg(METER_SVG, [
        ['no', 64, 145, 'Impossible', '"That can\'t be right." Cannot or can\'t: 0 % sure that it is true.'],
        ['maybe', 132, 145, 'Small chance', '"It might rain." Might, may and could show that something is possible but not certain.'],
        ['could', 200, 145, 'Possible', '"It could be Thabo." The speaker is guessing.'],
        ['should', 268, 145, 'Probably', '"He should be here by now." Should shows that you expect it.'],
        ['must', 336, 145, 'Almost certain', '"That must be Thabo." Must is used when the evidence is very strong.'],
      ]),
    ),
    pg(
      'Moods: fact, command and wish',
      'The mood of a verb shows the writer\'s attitude to what is said.\n\nThe indicative mood states facts and asks questions: "The bus leaves at 7." "Is it cold?"\n\nThe imperative mood gives commands, orders and instructions. The verb comes first, and the subject (you) is understood: "Close the door." "Please sit down."\n\nThe subjunctive mood is for wishes and things that are not real: "If I were you, I would apologise." "I wish it were Friday." After "if" and "wish", we use "were" for all subjects.',
      'megaphone',
    ),
  ],
  asks: [
    k(1, 'Which of these is a modal verb?', 'must', ['run', 'table', 'quickly'], 'Must is one of the modals.'),
    k(1, 'Which sentence is a command?', 'Close the window.', ['The window is open.', 'Is the window open?', 'I wish the window were open.'], 'Commands tell someone to do something, and the verb comes first.'),
    k(1, 'Which word completes the sentence? "May I ___ to the toilet?"', 'go', ['goes', 'to go', 'going'], 'After a modal we use the plain verb.'),
    k(1, 'Which of these is an auxiliary verb?', 'have', ['jump', 'happy', 'slowly'], 'Be, have and do are the auxiliary verbs.'),
    k(1, 'Which sentence shows ABILITY?', 'I can swim 50 metres.', ['May I swim 50 metres today?', 'You should swim.', 'I might swim 50 metres later.'], '"Can" shows what you are able to do.'),
    k(2, 'Which sentence asks for PERMISSION?', 'May I borrow your ruler?', ['I can borrow a ruler.', 'You must borrow a ruler.', 'I borrow rulers.'], '"May I...?" is the polite way of asking for permission.'),
    k(2, 'Which sentence is correct?', 'She can sing beautifully.', ['She cans sing beautifully.', 'She can sings beautifully.', 'She can to sing beautifully.'], 'Modals take no -s and are followed by the plain verb.'),
    k(2, 'Which sentence gives ADVICE?', 'You should drink more water.', ['You drank more water.', 'You are drinking more water now.', 'Water is wet, clear and cold.'], '"Should" is used for advice.'),
    k(2, 'Which sentence is in the imperative mood?', 'Put your hand up.', ['He puts his hand up.', 'Did she put her hand up?', 'If I were tall, I would put my hand up.'], 'It gives an instruction.'),
    k(2, 'Which is the correct negative of "You must run in the corridor"?', 'You must not run in the corridor.', ['You not must run in the corridor.', 'You must no run in the corridor.', 'You must not to run in the corridor.'], 'Not follows the modal.'),
    k(2, 'In "The dog has eaten", which word is the auxiliary verb?', 'has', ['dog', 'eaten', 'The'], 'Has helps to form the perfect tense.'),
    k(3, 'Which request is the MOST polite?', 'Could you please pass the salt?', ['Pass the salt to me over here.', 'Give me the salt now, please hurry.', 'Salt! Hey, I need the salt!'], '"Could you please...?" is a polite request.'),
    k(3, 'Which sentence uses "can" to mean ability?', 'Mpho can speak three languages.', ['Can I leave early to go home?', 'You can go now, the bell has rung.', 'Can I have a sweet from the jar?'], 'The others ask permission or give permission.'),
    k(3, 'Which sentence expresses a SMALL chance?', 'It might rain tomorrow.', ['It must rain tomorrow, we are sure.', 'It will rain tomorrow, for certain.', 'It rained yesterday afternoon in town.'], '"Might" shows that something is only possible.'),
    k(3, 'Which sentence has a modal verb of necessity?', 'You must wear a helmet when you ride a bicycle.', ['You wore a helmet when you rode your bicycle.', 'She is wearing a helmet while she rides her bicycle.', 'A helmet is hard on the outside and soft inside.'], 'Must shows a rule or necessity.'),
    k(3, 'Which of these is in the subjunctive mood?', 'If I were you, I would study.', ['I am studying for my test now.', 'Study hard for the test, please!', 'Did you study for the test at home?'], '"If I were" expresses something unreal.'),
    k(3, 'Which sentence is a question made with the auxiliary "do"?', 'Do you like rooibos tea?', ['Can you like rooibos tea?', 'You like rooibos tea.', 'Like rooibos tea!'], '"Do" helps to make a question in the present simple.'),
    k(4, '"The lights are on, so someone ___ be home." Which modal fits best?', 'must', ['can\'t', 'might not', 'shall'], 'The evidence (lights on) makes it almost certain.'),
    k(4, 'Which sentence shows the HIGHEST certainty?', 'That must be the teacher\'s car.', ['That might be the teacher\'s car.', 'That could be the teacher\'s car.', 'That may be the teacher\'s car.'], 'Must shows strong certainty; might, could and may show only possibility.'),
    k(4, 'Which sentence uses the correct form of the subjunctive?', 'I wish it were Saturday.', ['I wish it was Saturday today.', 'I wish it be Saturday.', 'I wish it are Saturday.'], 'After "wish" we use "were" for all subjects.'),
    k(4, '"You may leave the room" and "You can leave the room". In careful English which is the best way to GIVE permission?', 'You may leave the room.', ['You must leave the room.', 'You might leave the room.', 'You will leave the room.'], '"May" is the formal word for permission. "Must" would make it an order.'),
    k(4, 'Which sentence has a modal in the wrong form?', 'She musts finish her homework.', ['She must finish her homework.', 'She should finish her homework.', 'She will finish her homework.'], 'Modals do not take -s.'),
    k(4, 'Which of these is NOT a command?', 'We must hurry.', ['Hurry up!', 'Please sit down.', 'Stop talking.'], 'It says what is necessary but does not give an order to someone else.'),
    k(5, 'Compare: "She must be at school" (A) and "She might be at school" (B). Which statement is correct?', 'The speaker is more certain in A than in B', ['The speaker is more certain in B than in A', 'Both mean exactly the same', 'A is about the past and B about the future'], 'Must shows strong evidence; might shows only a chance.'),
    k(5, 'The footprints are small and the gate is open. A learner says: "A child can\'t have opened that gate, it is too heavy." Which meaning does can\'t have?', 'It is impossible that a child opened it', ['A child is not allowed to open that gate', 'A child is not able to learn how to open gates', 'A child will open that heavy gate later on'], 'Here can\'t shows impossibility, based on the evidence.'),
    k(5, 'Which of these sentences contains both an auxiliary verb and a modal verb?', 'She should have finished before the bell.', ['She finished all her work before the bell.', 'Finish all your work before the bell!', 'She will finish all her work before the bell.'], '"Should" is the modal and "have" is the auxiliary in "should have finished". "Will finish" has only the modal.'),
  ],
};

// ───────────────────────── Unit 28: continuous tenses ─────────────────────────

const TIMELINE_SVG = `
<rect width="400" height="300" fill="#eef3f8"/>
<path d="M24 170H376" stroke="#333" stroke-width="3"/>
<path d="M364 158l14 12l-14 12" fill="none" stroke="#333" stroke-width="3"/>
<rect x="60" y="120" width="190" height="34" rx="17" fill="#8cc7e8" stroke="#333" stroke-width="2"/>
<path d="M82 137h146" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/>
<path d="M170 100l-12 24h14l-10 28l30 -36h-16l12 -16z" fill="#ffd24d" stroke="#333" stroke-width="2"/>
<g stroke="#333" stroke-width="3"><path d="M60 162v16M250 162v16M170 162v16"/></g>
<rect x="276" y="188" width="86" height="30" rx="15" fill="#b7e4a0" stroke="#333" stroke-width="2"/>
<path d="M290 203h58" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/>
`;

const U28: Unit = {
  id: 'english-continuous-tenses',
  title: B('Deurlopende tye', 'Continuous tenses'),
  blurb: B('Wat het aan die gang was toe die ligte afgaan?', 'What was going on when the lights went out?'),
  pic: 'hourglass-not-done',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 3, 'Past continuous and future continuous tenses'),
    cap('L', 5, 2, 'Present, past and future continuous tenses'),
    cap('L', 6, 2, 'Present, past and future continuous tenses'),
  ],
  pages: [
    pg(
      'Actions in progress',
      'A continuous (or progressive) tense shows an action in progress: it is going on, not finished. It is made with a form of be and the main verb with -ing.\n\nPresent continuous (am/is/are + -ing): happening now.\n"I am reading." "She is cooking." "They are playing."\n\nPast continuous (was/were + -ing): in progress in the past.\n"I was reading." "We were playing."\n\nFuture continuous (will be + -ing): will be in progress at a time in the future.\n"At 8 o\'clock tonight I will be watching the match."',
      'hourglass-not-done',
    ),
    pg(
      'A long action and a short one',
      'The past continuous is often used for a longer action, which was interrupted by a shorter one. The shorter action uses the simple past.\n\n"I was doing my homework when the lights went out."\n\nLook at the timeline: the long blue bar is "was doing my homework". The lightning bolt is "the lights went out". The word when often introduces the interruption.\n\nTwo long actions can also go on together: "While Mom was cooking, Dad was setting the table." While often joins two actions in progress.',
      'high-voltage',
      undefined,
      dg(TIMELINE_SVG, [
        ['long', 100, 137, 'The long action', 'Past continuous: "I was doing my homework". It lasts for a while.'],
        ['short', 172, 116, 'The interruption', 'Simple past: "when the lights went out". It is short and happens in the middle.'],
        ['line', 320, 170, 'The timeline', 'Time moves from the past on the left to the future on the right.'],
        ['future', 320, 203, 'Future continuous', '"At 8 tonight I will be watching TV": the action will be going on at that time.'],
      ]),
    ),
    pg(
      'Spelling the -ing forms',
      'Adding -ing sometimes changes the spelling.\n- Most verbs: just add -ing. play, playing; walk, walking.\n- Verbs ending in silent e: drop the e. make, making; write, writing.\n- Short verbs with one vowel and one final consonant: double the consonant. run, running; sit, sitting; stop, stopping.\n- But do not double w, x or y: show, showing; fix, fixing; play, playing.\n- Verbs ending in -ie change to -ying: lie, lying; die, dying.',
      'writing-hand',
    ),
    pg(
      'Verbs that rarely use the continuous',
      'Some verbs describe states, not actions. We usually do not use them in the continuous.\nKnow, like, love, want, need, believe, understand, belong, own.\n\n"I know the answer." (not "I am knowing the answer")\n"She likes rooibos." (not "She is liking rooibos")\n\nBut many verbs do both: "He has a car" (state: has = owns) but "He is having lunch" (action).\n\nStory: "It was a dark evening in Mamelodi. Load-shedding had begun. Mpho was reading when the lights went out. His sister was cooking on the gas stove. Tomorrow evening, they will be using candles again."',
      'candle',
    ),
  ],
  asks: [
    k(1, 'Which sentence is in the present continuous?', 'The children are playing outside.', ['The children played outside yesterday.', 'The children will play outside tomorrow.', 'The children play outside every day.'], 'It uses are + -ing.'),
    k(1, 'Which helping verb is used for the past continuous with "we"?', 'were', ['was', 'will', 'is'], 'The past continuous is was/were + -ing, and "we" takes "were".'),
    k(1, 'Complete: "I ___ reading when the bell rang."', 'was', ['were', 'am', 'will'], 'After "I" in the past continuous we use "was".'),
    k(1, 'Which sentence is in the future continuous?', 'I will be sleeping at ten o\'clock.', ['I slept at ten o\'clock last night.', 'I am sleeping at ten o\'clock now.', 'I sleep at ten o\'clock every night.'], 'It uses will be + -ing.'),
    k(1, 'What is the -ing form of "make"?', 'making', ['makeing', 'makking', 'maekeing'], 'Drop the silent e before -ing.'),
    k(2, 'Complete: "They ___ playing soccer when it started to rain."', 'were', ['was', 'is', 'will be'], '"They" takes "were".'),
    k(2, 'What is the -ing form of "run"?', 'running', ['runing', 'runeing', 'runming'], 'Double the final consonant after one short vowel.'),
    k(2, 'In "She was baking when the phone rang", which action is the interruption?', 'The phone rang.', ['She was baking.', 'She was cooking dinner.', 'She baked a cake.'], 'The short action (simple past) interrupts the longer action.'),
    k(2, 'Which tense is "He is eating"?', 'Present continuous', ['Past continuous tense', 'Future continuous tense', 'Simple past tense'], 'Is + -ing is the present continuous.'),
    k(2, 'Which is the correct -ing form of "play"?', 'playing', ['plaing', 'playying', 'plaiing'], 'We do not double or change the y.'),
    k(2, 'Which sentence is correct?', 'We were watching a movie.', ['We was watching a movie then.', 'We watching a movie at home.', 'We were watch a movie today.'], 'It uses were + -ing.'),
    k(3, 'Which sentence uses the past continuous correctly?', 'I was cooking when the electricity went off.', ['I cooking when the electricity went off suddenly.', 'I was cooked when the electricity went off suddenly.', 'I am cooking when the electricity went off suddenly.'], 'It has was + -ing and the interruption in the simple past.'),
    k(3, 'Which is the correct -ing form of "write"?', 'writing', ['writeing', 'writting', 'writeting'], 'Drop the silent e.'),
    k(3, 'Which verb is NOT normally used in the continuous form?', 'know', ['run', 'eat', 'sing'], 'Know is a state verb.'),
    k(3, 'Complete: "This time next week, we ___ on the beach in Durban."', 'will be lying', ['will lay down', 'were lying down', 'are laying down'], 'A future continuous describes something in progress next week.'),
    k(3, 'Which sentence uses "while" correctly for two actions going on together?', 'While Dad was driving, Mom was reading the map.', ['While Dad drove, Mom reads the map.', 'While Dad was driving, Mom will read the map.', 'While Dad is driving, Mom were reading the map.'], 'Both actions are in the past continuous.'),
    k(3, 'What is the -ing form of "sit"?', 'sitting', ['siting', 'sitteing', 'siteing'], 'Double the final t after a single short vowel.'),
    k(4, 'Which sentence is NOT correct?', 'I am knowing the answer.', ['I know the answer.', 'She is knitting a scarf.', 'We are learning English.'], 'Know is a state verb, so the continuous is not used here.'),
    k(4, 'Choose the best sentence: "Thandi ___ when the teacher walked in."', 'was whispering', ['whispers', 'will be whispering', 'will whisper'], 'The long action (whispering) was interrupted by the teacher walking in.'),
    k(4, 'Which sentence is the future continuous?', 'At noon tomorrow I will be writing a test.', ['At noon yesterday I was writing a test at school.', 'I will write a test tomorrow at noon, not today.', 'I wrote a test at noon, and I passed it.'], 'It describes an action in progress at a future time.'),
    k(4, 'Which sentence describes a SHORT action that interrupted a long one?', 'We were eating supper when the dog barked.', ['We were eating supper while the dog was barking.', 'We eat supper when the dog barks.', 'We will be eating when the dog barks.'], 'Only the first has a long action (eating) and a short one (the bark) in the simple past.'),
    k(4, 'Which pair has the correct -ing spellings?', 'dying, stopping', ['dieing, stoping', 'dying, stoping', 'dieing, stopping'], 'Die changes to dying and stop doubles the p: stopping.'),
    k(4, 'Which sentence shows two actions happening together in the past?', 'While I was cooking, my sister was setting the table.', ['I cooked first, then my sister set the table after me.', 'I will be cooking and she will set the table soon.', 'I am cooking now and she was setting the table before.'], 'Both verbs are past continuous, so the actions went on together.'),
    k(5, 'In the story, "Mpho was reading when the lights went out. His sister was cooking." Which statement is true?', 'The reading and the cooking went on together', ['The sister cooked only after Mpho had finished reading', 'Mpho stopped reading a long time before the lights went out', 'Cooking is the interruption that stopped Mpho from reading'], 'Both past continuous actions were in progress when the interruption happened.'),
    k(5, 'Why is "I am having a good time" acceptable but "I am having a car" not?', 'Having a good time is an action; having a car is a state', ['Because "car" is a long word and "time" is a short word', 'Because good times are always in the future, not now', 'Because the verb "have" never takes an -ing ending at all'], 'The verb have can describe an action (experiencing) or a state (owning).'),
    k(5, 'Which sentence has an error in tense choice? "We watched TV when the lights went out."', 'The first verb should be "were watching"', ['"went out" should be changed to "was going out" instead', 'The sentence needs a future tense to make sense here', 'There is no error in the sentence, it is correct as it is'], 'The long action interrupted should be in the past continuous: "We were watching TV when the lights went out."'),
  ],
};

// ───────────────────────── Unit 29: possessive nouns and apostrophes ─────────────────────────

const OWN_SVG = `
<rect width="400" height="300" fill="#f0f6e8"/>
<g stroke="#333" stroke-width="2">
<circle cx="60" cy="90" r="20" fill="#f6d1a6"/><path d="M60 110v50M60 125l-22 22M60 125l22 22M60 160l-16 40M60 160l16 40" fill="none"/>
<rect x="30" y="206" width="64" height="12" fill="#c4822e"/><path d="M38 218v34M86 218v34" fill="none"/>
<circle cx="190" cy="90" r="16" fill="#f6d1a6"/><path d="M190 106v40M190 118l-16 16M190 118l16 16M190 146l-12 30M190 146l12 30" fill="none"/>
<circle cx="240" cy="90" r="16" fill="#e8b88a"/><path d="M240 106v40M240 118l-16 16M240 118l16 16M240 146l-12 30M240 146l12 30" fill="none"/>
<rect x="168" y="196" width="40" height="10" fill="#c4822e"/><rect x="222" y="196" width="40" height="10" fill="#c4822e"/>
<path d="M176 206v28M254 206v28" fill="none"/>
<circle cx="340" cy="100" r="14" fill="#f6d1a6"/><circle cx="372" cy="112" r="10" fill="#e8b88a"/>
<path d="M340 114v30M372 122v24" fill="none"/>
<rect x="318" y="196" width="26" height="22" fill="#e85d4a"/><rect x="352" y="196" width="26" height="22" fill="#4a90d9"/>
</g>
<g fill="none" stroke="#e85d4a" stroke-width="3"><path d="M60 130C60 160 60 180 60 200" marker-end="none"/><path d="M185 152C180 170 186 184 190 192M244 152C248 170 244 184 240 192"/></g>
`;

const U29: Unit = {
  id: 'english-possessives-apostrophes',
  title: B('Besitlike vorme en die apostrof', 'Possessives and apostrophes'),
  blurb: B('Een klein kommatjie bo-aan wys wie se goed dit is.', 'One tiny mark in the air shows whose things they are.'),
  pic: 'backpack',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 0, 'Nouns: possessive forms and the apostrophe'),
    cap('L', 5, 3, 'Punctuation: apostrophe and inverted commas'),
  ],
  pages: [
    pg(
      'Showing who owns what',
      'A possessive noun shows that something belongs to someone. We use an apostrophe (\') to show it.\n\nSingular noun (one owner): add \'s.\nLesego\'s desk (the desk of Lesego)\nthe dog\'s bone (the bone of one dog)\nthe teacher\'s book\n\nThe apostrophe comes AFTER the owner\'s name. A good test: turn it around with "of": "the desk of Lesego".',
      'backpack',
      undefined,
      dg(OWN_SVG, [
        ['one', 60, 90, 'One owner', 'Lesego owns the desk: Lesego\'s desk. The apostrophe is before the s.'],
        ['two', 215, 90, 'Two owners', 'Two learners own two desks: the learners\' desks. The apostrophe comes after the plural s.'],
        ['mixed', 356, 106, 'Children', 'Children is a plural that does not end in s, so we add \'s: the children\'s bags.'],
      ]),
    ),
    pg(
      'Plural owners',
      'If the plural noun already ends in s, we add only an apostrophe after the s.\n\nthe learners\' desks (many learners)\nthe girls\' toilets (many girls)\nthe two teachers\' cars\n\nIf the plural noun does NOT end in s (children, men, women, people, mice), add \'s.\n\nthe children\'s toys\nthe women\'s choir\nthe mice\'s hole\n\nTest: write the plural first (learners), and then decide: does it end in s?',
      'children-crossing',
    ),
    pg(
      'Contractions: it\'s or its?',
      'A contraction joins two words into one. The apostrophe shows where letters are missing.\n\ndo not becomes don\'t; I am becomes I\'m; it is becomes it\'s; they are becomes they\'re.\n\nIt\'s means "it is" or "it has". Its (no apostrophe) means "belonging to it".\n"It\'s raining." (It is raining.)\n"The dog wagged its tail."\n\nPossessive pronouns never take an apostrophe: mine, yours, his, hers, ours, theirs, its.',
      'dog',
    ),
    pg(
      'Where apostrophes do NOT belong',
      'Never use an apostrophe to make a plural noun.\n\nWrong: Banana\'s for sale.\nRight: Bananas for sale.\n\nWrong: Three taxi\'s arrived.\nRight: Three taxis arrived.\n\nAsk yourself: does something belong to someone? Are letters missing? If neither is true, there is no apostrophe.\n\nStory: In the lost property box we found Sipho\'s jersey, the twins\' caps, the children\'s lunchboxes and a bottle with its lid missing. Whose is this scarf? It\'s Thandi\'s. It\'s hers.',
      'package',
      'The "greengrocer\'s apostrophe" is a mistake so common in shop signs that it has its own name.',
    ),
  ],
  asks: [
    k(1, 'Which shows that the desk belongs to Lesego?', 'Lesego\'s desk', ['Lesegos desk', 'Lesegos\' desk', 'Lesego desk\'s'], 'For one owner we add \'s.'),
    k(1, 'Which is correct for the bone of one dog?', 'the dog\'s bone', ['the dogs\' bone', 'the dog bone\'s', 'the dogs bone\''], 'One dog: add \'s.'),
    k(1, 'What does "it\'s" mean?', 'it is', ['belonging to it', 'its own', 'it was only'], 'The apostrophe in it\'s shows that a letter is missing.'),
    k(1, 'Which sentence uses a possessive pronoun correctly?', 'The red bag is mine.', ['The red bag is mine\'s.', 'The red bag is mine\'.', 'The red bag is min\'e.'], 'Possessive pronouns need no apostrophe.'),
    k(1, 'Which word is the contraction of "do not"?', 'don\'t', ['dont\'', 'do\'nt', 'd\'ont'], 'The apostrophe goes where the o is missing.'),
    k(2, 'Which is correct for the toys of many children?', 'the children\'s toys', ['the childrens\' toys', 'the childrens toys', 'the children toys\''], 'Children is a plural that does not end in s, so add \'s.'),
    k(2, 'Which is correct for the desks of many learners?', 'the learners\' desks', ['the learner\'s desks', 'the learners desk\'s', 'the learner desks\''], 'The plural learners ends in s, so add the apostrophe only.'),
    k(2, 'Complete: "The cat licked ___ paw."', 'its', ['it\'s', 'its\'', 'it is'], '"Its" shows belonging, and has no apostrophe.'),
    k(2, 'Complete: "___ a sunny day."', 'It\'s', ['Its', 'Its\'', 'It\'s\''], 'It\'s means it is.'),
    k(2, 'Which sign has an apostrophe mistake?', 'Fresh orange\'s for sale', ['Sipho\'s Barber Shop for men', 'Mama\'s Kitchen, open all week', 'Girls\' toilets, on the left'], 'Oranges is a plain plural, and needs no apostrophe.'),
    k(2, 'Which is correct for the car of one teacher?', 'the teacher\'s car', ['the teachers car\'', 'the teachers\'s car', 'the teacher car\'s'], 'One teacher owns the car: add \'s.'),
    k(3, 'Which is correct for the cars of two teachers?', 'the two teachers\' cars', ['the two teacher\'s cars', 'the two teachers\'s cars', 'the two teachers cars\''], 'Plural teachers ends in s: add only the apostrophe.'),
    k(3, 'Which sentence is correct?', 'The women\'s choir sang beautifully.', ['The womens\' choir sang beautifully.', 'The womens choir sang beautifully.', 'The women choir\'s sang beautifully.'], 'Women is a plural that does not end in s.'),
    k(3, 'Which sentence is correct?', 'The bird built its nest in the tree.', ['The bird built it\'s nest in the tree.', 'The bird built its\' nest in the tree.', 'The bird built it nest\'s in the tree.'], 'Its (belonging to it) has no apostrophe.'),
    k(3, 'Which sentence has the possessive pronoun spelled correctly?', 'That book is hers.', ['That book is her\'s.', 'That book is hers\'.', 'That book is hers\'s.'], 'Possessive pronouns never take an apostrophe.'),
    k(3, 'Which sentence needs NO apostrophe?', 'Three taxis arrived at the rank.', ['The taxis driver was tired. (one driver)', 'The dogs bowl is empty. (one dog)', 'Thabos hat is red.'], 'It is a simple plural. The others show ownership.'),
    k(3, 'Which is the correct contraction of "they are"?', 'they\'re', ['theyre\'', 'the\'yre', 'they\'er'], 'The apostrophe replaces the missing letter a.'),
    k(4, 'Which sentence uses all apostrophes correctly?', 'It\'s the children\'s turn to clean their classroom.', ['Its the childrens\' turn to clean their classroom.', 'It\'s the childrens turn to clean there classroom.', 'Its\' the children\'s turn to clean their classroom.'], 'It\'s means it is, children\'s is an irregular plural possessive, and their is a possessive adjective.'),
    k(4, 'A shop sign says "Pie\'s for sale". What is the corrected sign?', 'Pies for sale', ['Pie\'s for sale', 'Pies\' for sale', 'Pie for sale\'s'], 'Pies is a plain plural, so there is no apostrophe.'),
    k(4, 'Which sentence is correct?', 'The lion\'s roar frightened the tourists\' children.', ['The lions roar frightened the tourist\'s children.', 'The lion\'s roar frightened the tourists children.', 'The lions\' roar (one lion) frightened the tourists\' child.'], 'One lion: lion\'s. The children of many tourists: tourists\'.'),
    k(4, 'In "Sipho\'s and Thabo\'s bags" (two separate bags), what is each apostrophe doing?', 'Showing that each boy owns his own bag', ['Showing that letters are missing from the names', 'Making the name of each boy into a plural', 'Showing that the bags are shared by all the children'], 'Both are possessive: each boy owns a bag.'),
    k(4, 'Which sentence is wrong?', 'The girl\'s bags were in the hall. (many girls)', ['The girls\' bags were in the hall. (many girls)', 'The girl\'s bag was in the hall. (one girl)', 'The children\'s bags were in the hall. (many children)'], 'If many girls own the bags, it must be girls\'. Girl\'s means one girl.'),
    k(5, 'Which is the correct meaning? "The boy\'s books" vs "The boys\' books".', 'The first has one owner, the second has more than one', ['They mean exactly the same, only the spelling is different', 'The first has more than one owner, the second has only one', 'The second one is wrong and should never be written'], 'The position of the apostrophe shows whether the owner is singular or plural.'),
    k(5, 'A learner writes: "The twin\'s caps were in the box." The twins are two children. What is the correction?', 'The twins\' caps were in the box.', ['The twins caps were in the box.', 'The twin\'s cap\'s were in the box.', 'The twins\'s caps were in the box.'], 'Twins is a plural ending in s, so add only the apostrophe.'),
    k(5, 'Which sentence has exactly ONE apostrophe mistake?', 'The dog lost it\'s collar.', ['Its a pity that the dog lost it\'s collar.', 'It\'s a pity that the dog lost its collar.', 'The dog\'s collar is missing.'], 'In the right answer, "it\'s" should be "its". The first wrong option has two mistakes, and the other two have none.'),
  ],
};

// ───────────────────────── Unit 30: direct and indirect speech ─────────────────────────

const SPEECH_SVG = `
<rect width="400" height="300" fill="#f5eefb"/>
<path d="M30 30 H260 a22 22 0 0 1 22 22 V110 a22 22 0 0 1 -22 22 H110 L70 170 L84 132 H52 a22 22 0 0 1 -22 -22 V52 a22 22 0 0 1 22 -22Z" fill="#fff" stroke="#333" stroke-width="2.5"/>
<g fill="#4a90d9"><circle cx="52" cy="64" r="5"/><circle cx="64" cy="64" r="5"/></g>
<path d="M52 66l-4 12M64 66l-4 12" stroke="#4a90d9" stroke-width="4" stroke-linecap="round"/>
<g stroke="#9aa5b1" stroke-width="6" stroke-linecap="round"><path d="M80 66h60"/><path d="M80 92h100"/></g>
<path d="M150 66h40" stroke="#e85d4a" stroke-width="6" stroke-linecap="round"/>
<path d="M285 82h40" stroke="#333" stroke-width="3"/><path d="M315 72l12 10l-12 10" fill="none" stroke="#333" stroke-width="3"/>
<rect x="40" y="206" width="320" height="64" rx="12" fill="#fffdf6" stroke="#333" stroke-width="2.5"/>
<g stroke="#9aa5b1" stroke-width="6" stroke-linecap="round"><path d="M60 228h70"/><path d="M190 228h80"/><path d="M60 252h90"/></g>
<path d="M136 228h46" stroke="#4a90d9" stroke-width="6" stroke-linecap="round"/>
<path d="M156 252h60" stroke="#e85d4a" stroke-width="6" stroke-linecap="round"/>
<path d="M200 140 V196" stroke="#333" stroke-width="3" stroke-dasharray="6 6"/><path d="M190 186l10 12l10 -12" fill="none" stroke="#333" stroke-width="3"/>
`;

const U30: Unit = {
  id: 'english-direct-indirect-speech',
  title: B('Direkte en indirekte rede', 'Direct and indirect speech'),
  blurb: B('Haal presies aan, of vertel wat iemand gesê het.', 'Quote exactly, or report what someone said.'),
  pic: 'speech-balloon',
  ages: ['9-11'],
  caps: [
    cap('L', 5, 2, 'Direct and indirect speech'),
    cap('L', 5, 3, 'Direct and indirect speech'),
    cap('L', 6, 1, 'Reported speech'),
    cap('L', 6, 4, 'Direct and indirect speech'),
  ],
  pages: [
    pg(
      'Direct speech: the exact words',
      'Direct speech gives a speaker\'s exact words. We put quotation marks (inverted commas) around the words that were spoken.\n\nThandi said, "I am tired."\n"I am tired," said Thandi.\n\nRules:\n- Quotation marks go around the spoken words only.\n- A comma separates the spoken words from the rest: said Thandi, "..." or "...," said Thandi.\n- The first spoken word begins with a capital letter.\n- The end mark (full stop, question mark, exclamation mark) of the speech goes inside the quotation marks, unless the sentence continues.',
      'speech-balloon',
    ),
    pg(
      'Indirect speech: reporting',
      'Indirect (reported) speech tells what someone said without the exact words. There are no quotation marks, and we usually add "that".\n\nDirect: Thandi said, "I am tired."\nIndirect: Thandi said that she was tired.\n\nTwo things change:\n1. The pronouns change to fit the reporter: I becomes she.\n2. The verb moves one step back in time (backshift): am becomes was.\n\nLook at the picture: the words in the bubble become part of a sentence, and the colours show what changed.',
      'speaking-head',
      undefined,
      dg(SPEECH_SVG, [
        ['quotes', 58, 66, 'Quotation marks', 'Direct speech has quotation marks around the exact words. Indirect speech has none.'],
        ['pronoun', 170, 66, 'The pronoun changes', '"I" in the bubble becomes "she" in the report, because the reporter is not the speaker.'],
        ['arrow', 306, 82, 'Reporting', 'The speech is turned into a report with said that.'],
        ['verb', 186, 252, 'The verb moves back', '"am" becomes "was": the verb moves one step back in time.'],
      ]),
    ),
    pg(
      'Backshift and time words',
      'When we report, the verbs shift back one step:\nam, is becomes was\nare becomes were\nwill becomes would\ncan becomes could\nplay (present) becomes played\nhas/have becomes had\nplayed (past) becomes had played\n\nTime and place words change too:\ntoday becomes that day\ntomorrow becomes the next day\nyesterday becomes the day before\nnow becomes then\nhere becomes there\nthis becomes that\n\n"I will visit my gran tomorrow," said Neo.\nNeo said that she would visit her gran the next day.',
      'calendar',
    ),
    pg(
      'Reporting questions and commands',
      'Reported questions use statement word order, with no question mark.\n\nDirect: "Why are you late?" asked Mr Dube.\nIndirect: Mr Dube asked why I was late.\n\nFor a question with a yes/no answer, we use if or whether:\nDirect: "Are you ready?" she asked.\nIndirect: She asked if we were ready.\n\nCommands use told + person + to:\nDirect: "Close the door," said Mom.\nIndirect: Mom told me to close the door.\n\nExample at a bus stop: Lwazi said, "I can\'t find my ticket." Mpho asked, "Did you look in your bag?" Lwazi replied, "I will look again."',
      'bus-stop',
    ),
  ],
  asks: [
    k(1, 'Which sentence is direct speech?', 'Anele said, "I am hungry."', ['Anele said that she was hungry.', 'Anele was hungry.', 'Anele told us she was hungry.'], 'Direct speech has the exact words in quotation marks.'),
    k(1, 'Which sentence is indirect speech?', 'Anele said that she was hungry.', ['Anele said, "I am hungry now."', '"I am hungry now," said Anele.', '"I am so hungry now!" cried Anele.'], 'Indirect speech has no quotation marks.'),
    k(1, 'What do quotation marks show?', 'The exact words that someone said', ['The end of a paragraph in a story', 'That a word has been spelled wrongly', 'The name of a book and nothing else'], 'They enclose the spoken words.'),
    k(1, 'Which word is usually added in indirect speech?', 'that', ['because', 'then', 'and'], '"Said that" introduces the report.'),
    k(1, 'In: Neo said, "I like pizza." which words are spoken?', 'I like pizza', ['Neo said', 'Neo said I like', 'said, I like pizza'], 'Only the words inside the quotation marks were spoken.'),
    k(2, 'Which sentence is punctuated correctly?', 'Dad said, "Please help me."', ['Dad said "please help me."', 'Dad said, "please help me".', 'Dad said, Please help me.'], 'A comma comes before the quotation, the first word has a capital and the full stop is inside the marks.'),
    k(2, 'Change to indirect speech: Thabo said, "I am tired."', 'Thabo said that he was tired.', ['Thabo said that he is tired now.', 'Thabo said that I was tired then.', 'Thabo said, he was tired today.'], 'The pronoun changes to he and am changes to was.'),
    k(2, 'What does "will" become in indirect speech?', 'would', ['could', 'shall', 'is'], 'Will moves back to would.'),
    k(2, 'What does "tomorrow" usually become in indirect speech?', 'the next day', ['the day before', 'the same day', 'right now, at this moment'], 'The reporter speaks at a later time.'),
    k(2, 'Which sentence has the end mark in the correct place?', '"Where are you going?" asked Lerato.', ['"Where are you going" asked Lerato?', '"Where are you going", asked Lerato?', '"Where are you going?, asked Lerato.'], 'The question mark belongs to the speech, so it goes inside the quotation marks.'),
    k(2, 'Which pronoun change is correct? Direct: Sam said, "I like my car." Indirect: Sam said that ___ liked ___ car.', 'he, his', ['I, my', 'he, my', 'she, hers'], 'The reporter is not Sam, so I becomes he and my becomes his.'),
    k(3, 'Change to indirect: Zinzi said, "I can swim."', 'Zinzi said that she could swim.', ['Zinzi said that she can swim well.', 'Zinzi said that I could swim well.', 'Zinzi said she cans swim well.'], 'Can moves back to could, and I becomes she.'),
    k(3, 'Change to indirect: "I will visit my gran tomorrow," said Neo.', 'Neo said that she would visit her gran the next day.', ['Neo said that she will visit her gran tomorrow.', 'Neo said that I would visit my gran the next day.', 'Neo said that she would visit her gran tomorrow yesterday.'], 'Will becomes would, my becomes her, and tomorrow becomes the next day.'),
    k(3, 'Which sentence is a correctly reported question? Direct: "Why are you late?" asked Mr Dube.', 'Mr Dube asked why I was late.', ['Mr Dube asked why was I late?', 'Mr Dube asked, why I was late.', 'Mr Dube asked why am I late.'], 'Reported questions use statement word order and no question mark.'),
    k(3, 'Which sentence reports a command? Direct: "Close the door," said Mom.', 'Mom told me to close the door.', ['Mom asked that I closed the door?', 'Mom said close the door.', 'Mom told me closing the door.'], 'Commands are reported with told + person + to + verb.'),
    k(3, 'Which of these correctly reports: She asked, "Are you ready?"', 'She asked if we were ready.', ['She asked are we ready.', 'She asked that we are ready.', 'She asked, if we were ready?'], 'Yes/no questions use if or whether, and the verb goes back.'),
    k(3, 'Which words change from direct to indirect speech: here, now, this?', 'there, then, that', ['there, then, this', 'here, then, that', 'there, now, those'], 'They become there, then, that.'),
    k(4, 'Which is the correct direct speech for: Lerato said that she was going home the next day.', 'Lerato said, "I am going home tomorrow."', ['Lerato said, "She was going home the next day."', 'Lerato said "she is going home tomorrow".', 'Lerato said, "I was going home yesterday."'], 'We undo the changes: she becomes I, was becomes am, the next day becomes tomorrow.'),
    k(4, 'Which sentence has a mistake in punctuation?', '"I am happy" said Lindiwe.', ['"I am happy," said Lindiwe.', 'Lindiwe said, "I am happy."', '"I am happy!" said Lindiwe.'], 'A comma is needed after "happy" inside the quotation marks.'),
    k(4, 'Change to indirect: Sipho said to Thandi, "I will meet you here tomorrow."', 'Sipho told Thandi that he would meet her there the next day.', ['Sipho told Thandi that he will meet you here tomorrow.', 'Sipho told Thandi that I would meet her there the next day.', 'Sipho told Thandi he meets her here on the next day.'], 'I becomes he, you becomes her, will becomes would, here becomes there, tomorrow becomes the next day.'),
    k(4, 'Which sentence shows the speaker\'s exact words AND is in the correct form?', '"Don\'t touch that," warned the guide.', ['Don\'t touch that, warned the guide.', 'The guide warned, don\'t touch that.', '"Don\'t touch that." warned the guide.'], 'A comma ends the speech inside the quotation marks, because the sentence continues.'),
    k(4, '"Did you finish your homework?" the teacher asked. Which is the correct indirect form?', 'The teacher asked whether I had finished my homework.', ['The teacher asked did I finish my homework yesterday.', 'The teacher asked that I finished my homework yesterday?', 'The teacher asked if you finished your homework yesterday.'], 'The past simple "did finish" moves back to the past perfect "had finished". "You" becomes "I".'),
    k(5, '"The match starts now," said Coach Pillay. Reporting it later, which is best?', 'Coach Pillay said that the match was starting then.', ['Coach Pillay said that the match starts now.', 'Coach Pillay said that the match is starting now.', 'Coach Pillay said that the match started yesterday.'], 'Now becomes then, and the verb moves back.'),
    k(5, 'Which direct sentence could NOT have come from: "Neo said that she had finished"?', 'Neo said, "She finishes."', ['Neo said, "I finished."', 'Neo said, "I have finished."', 'Neo said, "I had finished."'], 'Her pronoun would have been I, not she, and the verb would be past.'),
    k(5, 'Why does the verb often move back a step in reported speech?', 'Because the speech happened earlier than the reporting', ['Because indirect speech must always be shorter than direct speech', 'Because the pronoun in the sentence changes at the same time', 'Because the quotation marks are taken away from the words'], 'The words were said in the past, so the verb shifts to the past.'),
  ],
};

export const UNITS_ENGLISH3: Unit[] = [U21, U22, U23, U24, U25, U26, U27, U28, U29, U30];
