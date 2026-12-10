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
      'A diary is a private record of your days. Each entry has a date, and it is written in the first person ("I") in the past tense, because it tells what has already happened. It also tells how you felt.\n\nSaturday, 14 June\nDear Diary, today was the best. Gogo taught me to bake vetkoek, and mine puffed up like golden balloons! I was so nervous when I dropped the first one. Gogo only laughed and said, "Even I burnt my first batch." I felt proud of myself.',
      'notebook',
    ),
    pg(
      'Invitations and replies',
      'An invitation must answer the questions: What is the event? Where? When (date and time)? Who is invited? It may also say what to wear (dress code) and ask for a reply with RSVP, a short way of saying "please reply".\n\nYou are invited to a braai!\nFor: Aisha\'s 10th birthday\nWhere: 14 Protea Street, Bloemfontein\nWhen: Saturday, 20 September, from 3 pm\nRSVP: Mrs Khan, 082 000 0000, before 15 September\n\nA polite reply: "Thank you so much for inviting me. I would love to come."',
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
