// Deep course "english" (CAPS English Home Language, Grades 4–6), units 21–30: figures of speech, information
// texts, paragraphs, letters and diaries, drama, adverts and notices, modal verbs, continuous tenses,
// possessives and apostrophes, direct and indirect speech.
// Language course: the lesson and the questions are in English only, so the same text goes in both fields.
import { B, type Ask, type Both, type Page, type Diagram, type Unit } from './kit';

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
  pages: [
    pg(
      'Words that paint pictures',
      'Most of the time we say exactly what we mean. This is literal language: "The sun is hot."\n\nWriters also use figurative language. They say one thing in order to make us imagine something else. "The sun is a golden coin" does not mean that the sun is made of gold. It makes a bright picture in your mind.\n\nFigurative language is used in poems, stories and even adverts. The three most common kinds are the simile, the metaphor and personification.',
      'artist-palette',
    ),
    pg(
      'The simile: "like" and "as"',
      'A simile compares two different things using the word like or as.\n\n"The taxi was as crowded as a tin of sardines."\n"Her laugh rang out like a bell."\n\nThe two things are not the same, but they share one quality: crowded, or clear and ringing. A good simile makes the reader see, hear or feel something new.\n\nTip: if you can find like or as comparing two unlike things, it is a simile.',
      'sardine',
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
      'tree',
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
    k(1, 'Which sentence is a simile?', 'The moon was like a silver plate.', ['The moon was a silver plate.', 'The moon smiled down on us.', 'The moon is far from the Earth.'], 'It compares the moon to a plate using the word "like".'),
    k(1, 'Which word often shows that a sentence is a simile?', 'as', ['is', 'but', 'then'], 'Similes use "like" or "as" to compare.'),
    k(1, '"The stars danced in the sky." What figure of speech is this?', 'Personification', ['Simile', 'Metaphor', 'Literal language'], 'Stars cannot dance. A human action is given to something that is not human.', 'star'),
    k(1, 'Which sentence is literal (not figurative)?', 'The water in the dam was cold.', ['The dam was a mirror.', 'The water swallowed the stone.', 'The dam was like glass.'], 'It simply says what is true. The others are figurative.'),
    k(1, '"Our teacher is a walking dictionary." What figure of speech is this?', 'Metaphor', ['Simile', 'Personification', 'Literal language'], 'It says the teacher IS a dictionary, with no like or as.', 'books'),
    k(2, 'Which sentence is a metaphor?', 'Life is a long road.', ['Life is like a long road.', 'The road waited for us.', 'The road is long and dusty.'], 'A metaphor says one thing IS another.'),
    k(2, 'Which sentence uses personification?', 'The old gate groaned when we pushed it.', ['The gate was as heavy as stone.', 'The gate was made of iron.', 'The gate is a sleeping giant.'], 'A gate cannot groan. A human sound is given to a thing.', 'door'),
    k(2, 'Which sentence contains a simile?', 'She ran like the wind.', ['She is the wind.', 'The wind pushed her along.', 'She ran very fast.'], '"Ran like the wind" compares her speed to the wind using "like".'),
    k(2, 'What do we call a comparison that has been used so often that it no longer surprises us?', 'A cliché', ['A metaphor', 'A stanza', 'A refrain'], 'A cliché such as "as busy as a bee" has lost its freshness.'),
    k(2, 'Why do writers use similes and metaphors?', 'To help readers picture something in a new way', ['To make the text longer', 'To teach new spelling rules', 'To avoid using any nouns'], 'Figures of speech create images in the reader\'s mind.'),
    k(2, '"The bus was a sardine tin on wheels." What is being compared?', 'A crowded bus and a sardine tin', ['A bus and a road', 'A sardine and a fish', 'Wheels and tin'], 'Sardines are packed tightly, just like passengers on a crowded bus.', 'bus'),
    k(3, '"The wind whispered through the grass." Why is this personification and not a simile?', 'It gives a human action (whispering) to the wind', ['It uses the word "through"', 'It compares the wind to grass', 'It uses the word "whispered"'], 'Whispering is something people do. There is no like or as.'),
    k(3, 'Which sentence is a metaphor and NOT a simile?', 'The baby was a ball of energy.', ['The baby was as busy as a bee.', 'The baby played like a puppy.', 'The baby was very busy.'], 'Only the first one says the baby WAS a ball of energy, without like or as.'),
    k(3, '"Her words were sharp knives." What does this metaphor suggest about her words?', 'They were hurtful', ['They were useful in the kitchen', 'They were quiet', 'They were very long'], 'Knives cut and hurt, so sharp words hurt feelings.'),
    k(3, 'Which simile best completes the sentence? "The little girl was as quiet as ..."', 'a mouse', ['a lion', 'a drum', 'a hippo'], 'A mouse is a famously quiet animal. The other choices are not quiet.', 'mouse'),
    k(3, '"The sun is a golden coin." Which quality do the sun and a coin share?', 'They are round and shiny', ['They are cold and hard', 'They can be spent', 'They are made of metal'], 'Both are round, bright and golden. The writer chooses a shared quality.'),
    k(3, 'Which sentence does NOT use figurative language?', 'The cat slept on the mat.', ['The cat was a furry hot-water bottle.', 'The cat\'s eyes were like green marbles.', 'The cat laughed at the dog.'], 'It only states what happened. The others use metaphor, simile and personification.', 'cat'),
    k(4, '"Thunder was a drum in the hills." Which of these is the best explanation of the metaphor?', 'The thunder was deep, loud and rolling like a drum beat', ['The thunder was made by a band', 'The hills were very musical', 'The thunder was quiet'], 'The shared quality is the deep, booming sound.'),
    k(4, 'A writer says: "The computer sulked and refused to work." Which feeling does this give to the computer?', 'A bad mood, as if it were a person', ['A fast speed', 'A bright colour', 'A loud noise'], 'Sulking is human behaviour, so this is personification.', 'laptop'),
    k(4, 'Which pair has the figures of speech in the correct order: "The road was a ribbon" and "The road was like a ribbon"?', 'Metaphor, then simile', ['Simile, then metaphor', 'Personification, then simile', 'Metaphor, then personification'], 'The first says "was a ribbon" (metaphor). The second uses "like" (simile).'),
    k(4, 'Which sentence uses BOTH a simile and personification?', 'The clouds were like cotton wool, and the hills slept beneath them.', ['The clouds were cotton wool, and the hills were pillows.', 'The hills slept beneath the clouds.', 'The clouds were white and the hills were green.'], '"Like cotton wool" is a simile, and hills cannot sleep, so "slept" is personification.'),
    k(4, 'Which of these comparisons is a cliché?', 'as busy as a bee', ['as noisy as a pot of boiling mealie pap', 'as tall as a camel thorn tree in winter', 'as slow as a Sunday afternoon in Prince Albert'], 'People have said "busy as a bee" for so long that it no longer surprises anyone.'),
    k(5, '"The Karoo was a sleeping dog. When the rain came, it stretched and yawned." Which two figures of speech are used?', 'A metaphor and personification', ['A simile and a metaphor', 'Two similes', 'Personification only'], 'The Karoo IS a sleeping dog (metaphor), and the land stretching and yawning is personification.'),
    k(5, 'Why is "Her smile was like the sun" a simile, but "Her smile was the sun" a metaphor, even though they mean nearly the same?', 'Only the first uses "like" to compare', ['Only the first mentions a smile', 'Only the second mentions the sun', 'The first is about sunlight and the second is not'], 'The difference is the form: "like" or "as" makes a simile.'),
    k(5, 'A poet writes: "Time is a thief." What is the most likely idea behind it?', 'Time steals moments from us without us noticing', ['Time has been arrested by the police', 'Clocks are hidden in pockets', 'Thieves are always late'], 'The poet compares the quiet way time disappears to a thief stealing.'),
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
${col(12, sun(46), 200, '#f08a5d')}
${col(89, sun(113).replace('r="16"', 'r="12"') + cloud(135, 80, '#fff'), 170, '#f4b860')}
${col(166, cloud(200, 62, '#aab4c0') + '<path d="M192 82l-6 14h8l-6 14" fill="none" stroke="#e0a500" stroke-width="3"/>', 110, '#8cc7e8')}
${col(243, cloud(277, 62, '#aab4c0') + '<g stroke="#4a90d9" stroke-width="3" stroke-linecap="round"><path d="M264 82l-3 10M278 82l-3 10M292 82l-3 10"/></g>', 80, '#8cc7e8')}
${col(320, sun(354), 140, '#f4b860')}
`;
const U22: Unit = {
  id: 'english-info-texts',
  title: B('Inligtingsteks, weerkaarte en tabelle', 'Information texts, weather charts and tables'),
  blurb: B('Vind feite vinnig: opskrifte, tabelle en weerkaarte.', 'Find facts fast: headings, tables and weather charts.'),
  pic: 'sun-behind-cloud',
  ages: ['6-8', '9-11'],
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
    k(1, 'What is a heading?', 'A short title that names a section of the text', ['A picture under a photo', 'A list of words and their meanings', 'The last line of a text'], 'A heading tells you what the section is about.'),
    k(1, 'What is a caption?', 'A short line of words under a picture', ['A word printed in bold', 'A page number', 'The name of the author'], 'A caption explains a picture or photo.'),
    k(1, 'In a table, rows go ...', 'across', ['down', 'in circles', 'upwards only'], 'Rows run across, columns run down.'),
    k(1, 'Which part of a book explains the meanings of hard words?', 'The glossary', ['The title page', 'The contents', 'The chapter heading'], 'A glossary is like a small dictionary for that book.', 'books'),
    k(1, 'The symbol of a cloud with raindrops on a weather chart means ...', 'rain', ['sunshine', 'wind', 'snow'], 'Raindrops falling from a cloud show rain.', 'cloud-with-rain'),
    k(2, 'Where would you look to find the page number of a chapter?', 'The contents page', ['The glossary', 'The caption', 'The title page'], 'The contents page lists chapters and page numbers in order.'),
    k(2, 'The Kimberley chart shows Monday 34 °C, Tuesday 31 °C, Wednesday 26 °C, Thursday 22 °C and Friday 29 °C. Which day is the coolest?', 'Thursday', ['Monday', 'Wednesday', 'Friday'], '22 °C is the lowest of the five temperatures.', 'thermometer'),
    k(2, 'In the meerkat text, which heading would you read to find what meerkats eat?', 'What they eat', ['Where they live', 'Living in a mob', 'The title page'], 'The heading names exactly the section you need.', 'paw-prints'),
    k(2, 'What is the job of an index?', 'It lists topics alphabetically with their page numbers', ['It lists the chapters in order', 'It explains the book\'s pictures', 'It tells the story\'s ending'], 'The index sends you to the exact pages where a topic appears.'),
    k(2, 'Bold words in an information text usually ...', 'are important or are explained in the glossary', ['are spelled wrongly', 'show that the author is angry', 'are the names of places only'], 'Writers bold key words so that readers notice them.'),
    k(2, '"Meerkats eat insects, spiders and scorpions." What is a good bullet point version?', 'Meerkats eat: insects, spiders, scorpions', ['Meerkats are small animals of the desert', 'Eat insects meerkats and', 'Insects eat meerkats'], 'Bullet points list facts in short, clear lines.'),
    k(3, 'You want to know quickly whether a magazine article mentions "Cape Town". Which strategy is best?', 'Scanning for the words "Cape Town"', ['Reading every word slowly', 'Reading only the last line', 'Looking at the cover picture'], 'Scanning means looking quickly for a particular word.'),
    k(3, 'Skimming a text means ...', 'running your eyes over headings and first lines to get the main idea', ['reading every word aloud', 'looking only for one number', 'copying the text'], 'Skimming gives you the overall idea quickly.'),
    k(3, 'The table: Springbok 40 kg; Meerkat 1 kg; Lion 190 kg. In which column are the animals\' masses?', 'The second column', ['The first column', 'The first row', 'There is no mass in the table'], 'Column 1 holds the names, column 2 holds the masses. Columns go down.'),
    k(3, 'What is the main idea of "Living in a mob"?', 'Meerkats live and work together in groups', ['Eagles are dangerous birds', 'Meerkats are only 30 cm tall', 'Meerkats dig burrows'], 'The paragraph is mostly about mobs. The sentry detail supports the main idea.', 'paw-prints'),
    k(3, 'Which is a SUPPORTING detail for the main idea "Meerkats work together to stay safe"?', 'One meerkat stands guard while the others look for food', ['Meerkats live in the Kalahari', 'Meerkats are about 30 cm tall', 'Meerkats eat insects'], 'The sentry is an example of teamwork for safety.'),
    k(3, 'Why do weather charts use symbols as well as numbers?', 'Pictures show the type of weather at a glance', ['Numbers are always wrong', 'Symbols are more expensive', 'Cities cannot be shown with numbers'], 'A sun or cloud picture is quicker to read than a word.'),
    k(4, 'Kimberley: Monday 34 °C, Tuesday 31 °C, Wednesday 26 °C, Thursday 22 °C, Friday 29 °C. By how many degrees is Monday warmer than Thursday?', '12 °C', ['8 °C', '10 °C', '56 °C'], '34 − 22 = 12.'),
    k(4, 'The same chart: Which prediction is most sensible for Saturday, if the weather is getting warmer after Thursday?', 'About 30 °C and sunny', ['About 15 °C and snowing', 'Exactly 22 °C again', 'About 45 °C with hail'], 'The trend since Thursday is warmer. 30 °C fits it, and snow in Kimberley in this season does not.'),
    k(4, 'A book\'s index says: "scorpion, 12, 45". Which statement is true?', 'The book mentions scorpions on pages 12 and 45', ['Scorpions are in chapter 12 and chapter 45', 'The book has 45 pictures of scorpions', 'Scorpions are spelled on page 12 only'], 'Index numbers are page numbers.'),
    k(4, 'You need to find out what a "sentry" means in a book you are reading. The fastest way is to look in ...', 'the glossary', ['the contents page', 'the title page', 'the photo captions'], 'The glossary lists hard words in alphabetical order with meanings.'),
    k(4, 'A caption says: "A sentry meerkat on guard". What does the photo most probably show?', 'A meerkat standing on its back legs, watching', ['A meerkat digging a burrow', 'A meerkat sleeping', 'A mob eating insects'], 'The caption describes the sentry\'s job: watching for danger.'),
    k(4, 'Which pair has the text features in the correct order for a book: from the front to the back?', 'Title page, contents, chapters, index', ['Index, title page, contents, chapters', 'Chapters, contents, title page, index', 'Contents, index, chapters, title page'], 'The title page comes first, then contents, then chapters, and the index is at the back.'),
    k(5, 'A weather chart shows a cloud with lightning on Wednesday and rain on Thursday, with the temperature falling each day. What can you infer?', 'A storm system is moving in and cooling the air', ['A heatwave is coming', 'It has stopped raining', 'Thursday will be sunny'], 'Storms and rain are linked to cooler air. The falling temperature supports it.'),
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
    k(1, 'What is a paragraph?', 'A group of sentences about one idea', ['A single long word', 'A list of spelling words', 'A picture with a caption'], 'A paragraph keeps to one idea.'),
    k(1, 'Which sentence in a paragraph tells the main idea?', 'The topic sentence', ['The last sentence', 'Any sentence with a number', 'The title page'], 'The topic sentence states the main idea, usually at the start.'),
    k(1, 'In the sandwich model, the details are the ...', 'filling', ['top bun', 'bottom bun', 'plate'], 'The supporting sentences are the filling.', 'sandwich'),
    k(1, 'Which stage of the writing process comes first?', 'Planning', ['Editing', 'Presenting', 'Revising'], 'You plan before you write anything.'),
    k(1, 'When do we start a new paragraph?', 'When the writing moves to a new idea', ['After every sentence', 'After every comma', 'Only at the end of the page'], 'A new idea gets a new paragraph.'),
    k(2, 'Which is the best topic sentence for a paragraph about a school library?', 'Our school library is a quiet, friendly place to read.', ['I like books.', 'There are many books on shelves, and a table, and a clock, and a mat, and a window.', 'Yesterday I played soccer.'], 'It states a clear main idea that the rest of the paragraph can explain.'),
    k(2, 'What is a mind map used for?', 'To collect and organise ideas before writing', ['To correct spelling', 'To publish the final copy', 'To count words'], 'A mind map is a planning tool.'),
    k(2, 'In a paragraph about my dog, which sentence does NOT belong? (1) My dog Jock is very loyal. (2) He waits for me at the gate every afternoon. (3) Mangoes grow well in warm places. (4) He follows me everywhere.', 'Sentence 3', ['Sentence 1', 'Sentence 2', 'Sentence 4'], 'Mangoes have nothing to do with the dog.'),
    k(2, 'Which of these is an editing change?', 'Correcting "recieve" to "receive"', ['Adding a new paragraph about holidays', 'Deleting a whole page', 'Changing the topic'], 'Editing fixes spelling, grammar and punctuation.'),
    k(2, 'Which sense does "The soup smelled of garlic" describe?', 'Smell', ['Sight', 'Taste', 'Hearing'], 'It tells what the nose notices.'),
    k(2, 'The concluding sentence of a paragraph should ...', 'round off the idea', ['start a new topic', 'be the longest sentence', 'be a question only'], 'It finishes the paragraph.'),
    k(3, 'Which of these is a revising change?', 'Adding a sentence that gives an example', ['Adding a missing full stop', 'Fixing a spelling mistake', 'Putting a capital letter on "Monday"'], 'Revising improves ideas; the others are edits.'),
    k(3, 'Which pair of sentences is the stronger description?', 'The taxi rattled to a stop and the driver shouted, "Soweto, Soweto!"', ['The taxi was there and the man said something.', 'There was a vehicle.', 'It was a thing that people use.'], 'It uses exact nouns, strong verbs and sound details.'),
    k(3, 'Put the stages in order: (a) editing (b) drafting (c) planning (d) revising.', 'c, b, d, a', ['b, c, a, d', 'a, b, c, d', 'c, d, b, a'], 'Plan, draft, revise, edit.'),
    k(3, 'A paragraph starts: "Winter in the Karoo is bitterly cold." Which supporting sentence fits best?', 'Frost whitens the veld, and the dams freeze at dawn.', ['Summer is the hottest time in Durban.', 'Many people like pizza.', 'My uncle has a blue car.'], 'The supporting sentence explains the cold winter.'),
    k(3, 'A writer decides she is writing a note for her little brother. Which part of planning is this?', 'Choosing the audience', ['Editing', 'Proofreading', 'Drafting'], 'The audience is the reader.'),
    k(3, 'What is the purpose of an advert for ice-cream?', 'To persuade people to buy', ['To teach a spelling rule', 'To tell a ghost story', 'To record a diary'], 'Adverts persuade.'),
    k(4, 'Which topic sentence is too narrow to support a whole paragraph?', 'My cat has one white sock.', ['My cat is the funniest animal I know.', 'My cat has many strange habits.', 'My cat is a good friend.'], 'It is one small fact. A good topic sentence is a main idea with room for details.'),
    k(4, 'Which concluding sentence best fits the mango tree paragraph?', 'The mango tree gives our family shade, food and fun.', ['Now I will talk about my school.', 'Mangoes are yellow.', 'My uncle is coming tomorrow.'], 'It rounds off the idea of the paragraph.'),
    k(4, 'Which sentence is the most vivid?', 'Sizzling boerewors spat fat on the hot braai.', ['The meat was cooking.', 'There was food.', 'It was a nice braai.'], 'The sound and sight words make the reader picture it.'),
    k(4, 'A learner writes a draft with five spelling mistakes and a paragraph that wanders to another topic. Which job should she do FIRST?', 'Revise: take out the wandering sentences', ['Edit the spelling', 'Write a neat final copy', 'Draw a mind map'], 'Fix content before spelling: no point in correcting sentences that you may delete.'),
    k(4, 'Why must every sentence in a paragraph stick to the topic?', 'Because a paragraph is about one idea, and wandering confuses the reader', ['Because short paragraphs are always better', 'Because the teacher counts sentences', 'Because topic sentences are never first'], 'One idea per paragraph keeps the writing clear.'),
    k(5, 'Which of these paragraphs has an effective topic sentence and good details? (A) "Load-shedding is hard. Dogs bark. Pizza." (B) "Load-shedding changes how we spend our evenings. We cook early, play board games by candlelight, and listen to the radio."', 'B', ['A', 'Both are equally good', 'Neither has any details'], 'B has a topic sentence and relevant details. A has no clear main idea.'),
    k(5, 'A learner\'s paragraph is 70 words and has one idea, but all the sentences are very short and begin with "I". What is the best revision?', 'Combine some sentences and vary the openings', ['Delete the topic sentence', 'Add a new idea about holidays', 'Only fix the full stops'], 'Revising can improve style: vary sentence length and openings.'),
    k(5, 'You are writing about "my neighbourhood". Your mind map has branches "the spaza shop", "the soccer field", "the school" and "my uncle\'s new job in Cape Town". Which branch should you leave out, and why?', 'My uncle\'s new job, because it does not describe the neighbourhood', ['The school, because schools are not interesting', 'The spaza shop, because it is too small', 'None: all branches must always be used'], 'Choose ideas that fit the topic. The job in Cape Town is off the topic.'),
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
    k(1, 'What does "CC" in an email do?', 'Sends a copy to another person', ['Changes the colour', 'Closes the email', 'Cancels the message'], 'CC means carbon copy.'),
    k(2, 'Which closing is best for a letter to your best friend?', 'Love from Sipho', ['Yours faithfully, Mr Sipho Dlamini', 'Yours obediently', 'Dear Sir/Madam'], 'It is warm and informal.'),
    k(2, 'Which closing suits a letter beginning "Dear Sir/Madam"?', 'Yours faithfully', ['Love from', 'Your pal', 'Bye bye'], 'Use "Yours faithfully" when you do not know the person\'s name.'),
    k(2, 'Which of these is NOT part of a letter?', 'A subject line', ['The date', 'The greeting', 'The signature'], 'A subject line belongs to emails.'),
    k(2, 'Which detail is MISSING from this invitation? "You are invited to Kea\'s party at 14 Mopani Road on Saturday at 3 pm. RSVP to Kea\'s mom."', 'The date of the Saturday (which Saturday)', ['The place', 'The time', 'The name of the child with the birthday'], 'A day name alone is not enough: the full date prevents confusion.'),
    k(2, 'A diary entry always starts with ...', 'the date', ['an address', 'a signature', 'a subject line'], 'Each entry is dated.'),
    k(2, 'Which of these subject lines is clearest for an email to your teacher?', 'Maths homework: question 4', ['Hi', 'Please read', 'URGENT!!!'], 'A good subject tells the reader exactly what the email is about.'),
    k(3, 'Which sentence belongs in a diary entry?', 'I felt so nervous before my first swimming gala.', ['Dear Sir/Madam, I am writing to complain.', 'Please RSVP before Friday.', 'To: Mrs Smith'], 'A diary tells feelings and events in the first person.'),
    k(3, 'Which greeting is best for a letter to a school principal called Mrs Ndlovu?', 'Dear Mrs Ndlovu,', ['Hey Mrs N!', 'Hi there,', 'Dear Mate,'], 'A formal register is needed.'),
    k(3, 'Which closing goes with the greeting "Dear Mrs Pillay,"?', 'Yours sincerely', ['Yours faithfully', 'Love and kisses', 'Cheers, mate'], 'When you use the person\'s name, "Yours sincerely" is correct.'),
    k(3, 'Which sentence is the polite way to decline an invitation?', 'Thank you so much for inviting me, but I am afraid I will not be able to come.', ['No, I do not want to.', 'I will see.', 'Why did you not invite my sister?'], 'It thanks the host and says no politely.'),
    k(3, 'What is the correct order of a friendly letter?', 'Address, date, greeting, body, closing, signature', ['Greeting, address, date, body, signature, closing', 'Date, body, greeting, closing, address, signature', 'Signature, body, date, greeting, address, closing'], 'This is the standard layout.'),
    k(3, 'A diary entry is in the past tense. Which sentence fits?', 'We walked to the beach after school.', ['We will walk to the beach tomorrow.', 'We are walking to the beach.', 'We walk to the beach every day.'], 'The events have already happened.'),
    k(4, 'Which of these is MOST formal?', 'I would be grateful if you could send me the timetable.', ['Send me the timetable!', 'Gimme the timetable, ok?', 'Hey, timetable please lol'], 'A formal register is polite, full and respectful.'),
    k(4, 'You write: "Dear Sir/Madam, I am writing to ask about the school trip. Yours sincerely, Thandi". What is wrong?', 'It should end "Yours faithfully", because no name was used in the greeting', ['The greeting should be "Hi"', 'Letters must not have a closing', 'The date should come last'], 'The pair rule: Sir/Madam goes with "faithfully", a name goes with "sincerely".'),
    k(4, 'Why is "Subject: Hi" a poor subject line?', 'It does not tell the reader what the email is about', ['It is too long', 'It has a capital letter', 'It uses the word "hi"'], 'A subject must be specific so that the reader knows the topic.'),
    k(4, 'A learner writes an invitation: "Come to my party at 3 on Saturday." Which two details should she add?', 'Where the party is and which date', ['Her age and her favourite colour', 'The weather and the price', 'Her teacher\'s name and the time it ends'], 'The place and the date are the most important missing facts.'),
    k(4, 'Which is the best opening sentence for a letter to a pen friend in Kenya?', 'Dear Wanjiru, thank you for your letter; it made me smile.', ['To whom it may concern,', 'Dear Sir/Madam,', 'Hi. This is from me.'], 'It is friendly and personal.'),
    k(5, 'The entry: "Today I will go to the shop. Yesterday I am going to the dam." What is the error?', 'The tenses are wrong and do not match: a diary uses the past tense', ['The entry has no date', 'It uses the first person', 'It contains two sentences'], 'Both sentences should be in the past tense: "Today I went ... Yesterday I went ...".'),
    k(5, 'Which message is the BEST email to a teacher you have not met?', 'Dear Mr Smith, Please may I have the date of the science test? Thank you, Kabelo', ['hi sir whens the test', 'DATE OF TEST NOW!!!', 'Mr Smith I want the test date. Kabelo'], 'It is polite, clear and formal.'),
    k(5, 'You are writing to your grandmother and to your principal about the same school concert. What is the most important difference between the two?', 'The register: warm and chatty versus polite and formal', ['The principal\'s letter must be shorter than one line', 'Only the grandmother\'s letter needs a date', 'Only the grandmother\'s letter may be in English'], 'We choose our register to suit the reader.'),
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
<g fill="#333"><circle cx="93" cy="69" r="2"/><circle cx="93" cy="100" r="2"/></g>
`;

const U25: Unit = {
  id: 'english-drama',
  title: B('Drama en dialoog', 'Drama and dialogue'),
  blurb: B('Skryf woorde wat spelers kan opvoer.', 'Write words that actors can perform.'),
  pic: 'performing-arts',
  ages: ['6-8', '9-11'],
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
      'drama-masks',
    ),
  ],
  asks: [
    k(1, 'What do we call a conversation between characters?', 'A dialogue', ['A stage direction', 'A glossary', 'A caption'], 'A dialogue is the words that characters say to each other.'),
    k(1, 'In a script, stage directions are written in ...', 'brackets', ['quotation marks', 'capital letters only', 'a different language'], 'Stage directions are put in brackets.'),
    k(1, 'How does a script show who is speaking?', 'The name comes first, followed by a colon', ['The words are put in a speech bubble', 'The name is written at the end', 'A narrator says "he said"'], 'Script layout is: NAME: words.'),
    k(1, 'Do we use quotation marks in a script?', 'No', ['Yes, always', 'Only for questions', 'Only in the last scene'], 'The name and colon already show who speaks.'),
    k(1, 'What is a script?', 'The written text of a play', ['A picture of a stage', 'A review of a film', 'A list of actors\' ages'], 'A script contains the dialogue and stage directions.'),
    k(2, 'In the line "ZINZI: (whispering) Is it ready?" which word is the stage direction?', '(whispering)', ['ZINZI', 'Is', 'ready'], 'The word in brackets tells how to speak.'),
    k(2, 'Which of these is a stage direction?', '(He slams the door.)', ['Where are you going?', 'THABO: I am tired.', 'SCENE ONE'], 'It tells what to do and is in brackets.'),
    k(2, 'A scene heading tells us ...', 'the place and time of the scene', ['the actor\'s phone number', 'who wrote the play', 'the ending'], 'It sets up where and when the action happens.'),
    k(2, 'Which line is written correctly as a script?', 'MPHO: Shh! Mom will hear us!', ['"Shh! Mom will hear us!" said Mpho.', 'Mpho said, Shh!', 'Shh! Mom will hear us! Mpho'], 'Script layout: name, colon, words.'),
    k(2, 'Which line shows that a character is SHY?', '"Um... maybe... if that is okay?"', ['"Get out of my way!"', '"I am the best singer in school!"', '"Hurry up, you are late!"'], 'Hesitating words show shyness.'),
    k(2, 'What is a play divided into?', 'Acts and scenes', ['Chapters and verses', 'Stanzas', 'Paragraphs and indexes'], 'Plays are divided into acts, which are divided into scenes.'),
    k(3, 'MPHO: (his smile fading) Oh no. What does the stage direction tell us?', 'Mpho becomes worried or disappointed', ['Mpho is laughing', 'Mpho leaves the room', 'Mpho is asleep'], 'A fading smile shows that his mood is changing to worry.'),
    k(3, 'What is the difference between a story and a play?', 'A play is performed through dialogue and action, with no narrator', ['A story has no characters', 'A play never has a setting', 'A story must always be longer than a play'], 'A play shows rather than tells.'),
    k(3, 'Which line would be best with the direction (angrily)?', 'Give me back my book right now!', ['Thank you for the lovely gift.', 'What a beautiful morning.', 'I am so sleepy.'], 'The words match an angry tone.'),
    k(3, 'Why do stage directions matter?', 'They help the actors know how to move and speak', ['They are read aloud by the audience', 'They are the longest part of every script', 'They replace the dialogue'], 'Directions are instructions for the actors.'),
    k(3, 'Which dialogue is formatted correctly?', 'ZINZI: Is it ready?\nMPHO: Almost.', ['"Is it ready?" ZINZI\n"Almost." MPHO', 'ZINZI Is it ready? MPHO Almost.', 'Zinzi asked, "Is it ready?" Mpho said almost.'], 'A new line and a colon follow each name.'),
    k(3, 'Which character speaks politely to a teacher?', '"Good morning, ma\'am. May I come in?"', ['"Hey you, move!"', '"What is up, dude?"', '"Tell me the answer."'], 'Polite words suit a formal register.'),
    k(4, 'ZINZI: (laughing quietly) Purple? Mom hates purple! From her words and direction, what is Zinzi\'s feeling about the cake?', 'She finds it funny but knows there will be a problem', ['She is furious with Mpho', 'She is bored', 'She does not care about the cake'], 'Laughing shows amusement, while "Mom hates purple" shows she knows it is a problem.'),
    k(4, 'What is the main purpose of the last line: "surprises are always a little bit wrong"?', 'To comfort Mpho', ['To insult Mpho', 'To end the play abruptly', 'To give directions to the actors'], 'Zinzi is patting his shoulder and trying to cheer him up.'),
    k(4, 'Which stage direction best fits a character who is afraid?', '(trembling) Is somebody there?', ['(skipping) I won the game!', '(yawning) I am sleepy.', '(beaming) What a lovely day!'], 'Trembling is a sign of fear.'),
    k(4, 'Which of these is the best choice to make a stage direction clear and not too long?', '(Zinzi hides behind the door.)', ['(Zinzi, who is a girl of about ten years of age, and who is a clever child, is wearing her red school jersey because it is cold, and she hides behind the door.)', 'Zinzi hides.', '(door)'], 'It is brief, clear and tells the actor exactly what to do.'),
    k(4, 'Which is a likely mood for a scene with whispering, tiptoeing and a hidden cake?', 'Excited and secretive', ['Sad and gloomy', 'Angry and loud', 'Bored and lazy'], 'These actions build a secret, playful mood.'),
    k(5, 'A scene heading reads "ACT TWO, SCENE THREE: The taxi rank, late afternoon." What can you infer?', 'The play has at least two acts, and this is the third scene of the second act', ['This is the last scene of the play', 'The play has only three scenes', 'The taxi rank scene is a stage direction'], 'Acts contain scenes, so this scene is part of Act Two.'),
    k(5, 'Two friends in a script: THABO: (kicking a stone) I did not want to come anyway. LERATO: (softly) I know you did. Which statement best fits what they feel?', 'Thabo is hurt but hiding it; Lerato understands him', ['Thabo is delighted and Lerato is angry', 'Both are bored', 'Thabo is laughing at Lerato'], 'The stone-kicking and the words show pretended indifference; Lerato\'s soft voice shows understanding.'),
    k(5, 'Why can a script be harder to write than a story?', 'The writer must show feelings only through words and actions, without a narrator', ['Scripts must always rhyme', 'Scripts cannot have more than one character', 'Scripts cannot use punctuation'], 'There is no narrator to say what a character is thinking.'),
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
    k(1, 'What is the purpose of an advert?', 'To persuade people to buy or do something', ['To teach a school subject', 'To tell a bedtime story', 'To record a diary'], 'Adverts want you to act.'),
    k(1, 'What is a slogan?', 'A short, catchy phrase that is easy to remember', ['The address of a shop', 'The price of an item', 'A picture of a person'], 'Slogans stay in your mind.'),
    k(1, 'What is a headline?', 'Big words at the top that catch the eye', ['A line under a photo', 'A list of ingredients', 'A short poem'], 'It is the first thing a reader sees.'),
    k(1, 'Which of these is contact information?', 'Tel: 041 555 0101', ['Baked fresh every day', 'The best bread in town', 'A picture of a loaf'], 'A phone number lets customers contact the business.'),
    k(1, 'The target audience of an advert is ...', 'the people it is made for', ['the person who draws it', 'the paper it is printed on', 'the shop that sells it'], 'Advertisers decide who they are speaking to.'),
    k(2, 'Which word is emotive (stirs a feeling)?', 'delicious', ['Tuesday', 'shop', 'seven'], 'It makes you imagine a lovely taste.'),
    k(2, 'Which is a superlative used in adverts?', 'the cheapest', ['cheap', 'cheaper', 'cheaply'], 'Superlatives say that something is more than all others: the cheapest.'),
    k(2, 'A notice says: "School closes at 12:00 on Friday, 11 December." What is its purpose?', 'To inform', ['To persuade', 'To entertain', 'To advertise'], 'A notice gives information.'),
    k(2, 'Which slogan uses alliteration?', 'Big bites, bright smiles.', ['Buy it now.', 'We sell bread.', 'Open from 6 am.'], '"Big bites, bright" repeats the b sound.'),
    k(2, 'Which of these would you find on a notice about a school fete?', 'The date, time and place', ['The price of petrol', 'A long story about the fete\'s history', 'A recipe for koeksisters'], 'A notice must answer what, where and when.'),
    k(2, 'What does a logo do?', 'It is the special sign of the business, so that people recognise it', ['It tells the time', 'It gives the price', 'It shows the weather'], 'A logo is a visual symbol.'),
    k(3, 'Which of these is an OPINION in an advert?', 'This is the tastiest ice-cream in the Free State.', ['The shop opens at 9 am.', 'The ice-cream costs R12.', 'The shop is in Church Street.'], '"Tastiest" cannot be proved. The others are facts.'),
    k(3, 'Which advert is aimed at young children?', 'Bright colours, a cartoon dinosaur and the words "Roar-some fun!"', ['A long list of bank rates', 'Small grey print about insurance', 'A photo of a business suit'], 'Colour, cartoons and playful words appeal to children.'),
    k(3, 'Why are posters written in big, short words?', 'People must read them quickly, from a distance', ['Because posters are free', 'Because small words are always correct', 'Because long words cannot be printed'], 'The message needs to be seen and understood in seconds.'),
    k(3, 'Which notice is clearest?', 'NO ENTRY: Staff only', ['It would be appreciated if persons who are not members of staff did not enter this area', 'Hmm, maybe do not come here?', 'This door'], 'It is short and clear, and it tells the reader what to do.'),
    k(3, 'Which phrase is a command used in an advert?', 'Visit us today!', ['We are open', 'The shop is blue', 'Our bread is fresh'], 'A command tells you to do something.'),
    k(3, 'Which of these is the best slogan for a bakery?', 'Fresh bread, warm hearts!', ['A shop where bread is sold on the days that are working days', 'Bread, bread, bread, bread, bread, bread, bread', 'Maybe the bread is fresh'], 'It is short, positive and memorable.'),
    k(4, 'An advert says "9 out of 10 kids love Zippy cereal." What is a good question to ask?', 'How many children were asked, and who were they?', ['What colour is the box?', 'Is the cereal crunchy?', 'Who drew the picture?'], 'A careful reader checks the evidence behind statistics.'),
    k(4, 'A shop poster says "SALE!" in huge letters and "on selected items only" in tiny letters. What does this show?', 'The advertiser wants you to notice the good part, and not the limit', ['The shop has no paper', 'The shop prices are very high', 'The shop cannot spell'], 'Layout and font size direct what we notice, sometimes to hide limitations.'),
    k(4, 'Which notice is missing an important detail? "Soccer practice will start next week at the school field."', 'The day and time of the practice', ['The word "school"', 'A heading', 'The word "field"'], 'People need the day and time, so that they can attend.'),
    k(4, 'Which pair of adverts are both persuading the SAME audience?', 'A toy advert on children\'s TV and a sweets advert on children\'s TV', ['A toy advert and a mortgage advert', 'A medicine advert and a sweets advert', 'A baby-food advert and a retirement-home advert'], 'Both are for children.'),
    k(4, 'Why does an advert often show a happy smiling person?', 'It links the product with good feelings', ['It proves that the product works', 'It makes the poster cheaper to print', 'It is a legal requirement'], 'Positive feelings make us more open to buying. A smile is not proof.'),
    k(5, 'Which advert is MOST likely to mislead a careful reader? (A) "Our bread was baked at 5 am." (B) "Everyone agrees: the best taxi service in Africa!" (C) "We open at 6 am."', 'B, because "everyone" and "best in Africa" cannot be proved', ['A, because it has a time', 'C, because it has a time', 'None can mislead'], 'Broad claims that cannot be checked are persuasion, not fact.'),
    k(5, 'A poster for a school fete reads: "COME ONE, COME ALL! Games, food and fun! Saturday, 19 September, 9:00–14:00, School Hall. Entry: R5." Which statement is a fact?', 'Entry costs R5.', ['The fete will be the best in town.', 'Everyone will have fun.', 'The food will be delicious.'], 'The price can be checked. The others are opinions or predictions.'),
    k(5, 'A shop puts up the notice: "Please do not feed the animals." What would make it better for visitors from other countries?', 'Adding a picture symbol of a hand feeding an animal with a cross through it', ['Using longer words', 'Using a smaller font', 'Writing it in a poem'], 'A symbol is understood across languages.'),
  ],
};
