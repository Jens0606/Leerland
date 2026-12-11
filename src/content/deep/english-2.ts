// Deep course "english", units 11–20: news reports, adjectives, verbs and tenses, subject/object/concord,
// adverbs, conjunctions and prepositions, synonyms and antonyms, dictionary and spelling, punctuation, idioms.
// A language course: lesson and question text is English only (the same text in the af and en fields).
import { B, type Ask, type Both, type Diagram, type Page, type Unit } from './kit';
import { cap } from './english-helpers';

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

// ───────────────────────── Unit 11: news reports ─────────────────────────

const NEWS_SVG = `
<rect x="20" y="10" width="360" height="280" rx="6" fill="#fffdf5" stroke="#333" stroke-width="2"/>
<rect x="40" y="26" width="320" height="26" rx="3" fill="#333"/>
<rect x="40" y="62" width="120" height="7" rx="3" fill="#8e6fd1"/>
<rect x="40" y="80" width="150" height="100" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<circle cx="160" cy="104" r="14" fill="#ffd966" stroke="#333" stroke-width="1.5"/>
<path d="M40 180V152Q80 118 115 150Q150 126 190 156V180Z" fill="#9ed18c" stroke="#333" stroke-width="1.5"/>
<path d="M40 190H190M40 200H140" stroke="#999" stroke-width="5" stroke-linecap="round"/>
<path d="M205 84H360M205 97H360M205 110H360M205 123H320" stroke="#555" stroke-width="6" stroke-linecap="round"/>
<rect x="205" y="138" width="155" height="48" rx="8" fill="#ffe9b3" stroke="#333" stroke-width="1.5"/>
<g fill="#d9822b"><circle cx="222" cy="154" r="5"/><circle cx="236" cy="154" r="5"/></g>
<path d="M216 168H350M216 177H320" stroke="#aaa" stroke-width="5" stroke-linecap="round"/>
<path d="M40 214H140M40 224H140M40 234H140M40 244H140M40 254H140M40 264H110M150 214H250M150 224H250M150 234H250M150 244H250M150 254H250M150 264H225M260 214H360M260 224H360M260 234H360M260 244H360M260 254H360M260 264H330" stroke="#bbb" stroke-width="5" stroke-linecap="round"/>`;

const U11: Unit = {
  id: 'english-news-reports',
  title: B('Nuusberigte', 'News reports'),
  blurb: B('Wie, wat, waar, wanneer, hoekom, hoe: leer om nuus soos ŉ joernalis te lees en te skryf.', 'Who, what, where, when, why, how: learn to read and write news like a journalist.'),
  pic: 'newspaper',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 1, 'Newspaper and magazine articles: headline, by-line and lead paragraph'),
    cap('W', 4, 1, 'Writing a news report'),
    cap('R', 5, 1, 'Newspaper article'),
    cap('R', 6, 1, 'Newspaper and radio articles'),
  ],
  pages: [
    pg(
      'What is a news report?',
      `A news report tells readers about something that really happened, usually very recently. A reporter finds the facts and writes them down clearly.\n\nA good report answers six questions: Who? What? Where? When? Why? How?\n\nIt is written in the third person (he, she, they) and in the past tense, because the event has already happened. The reporter's own name goes in the by-line.`,
      { pic: 'newspaper', fun: 'The first newspapers in South Africa appeared in the early 1800s, and the word "news" is really just the plural of "new" things.' },
    ),
    pg(
      'A report to read',
      `LEARNERS CLEAN UP THE RIVER\nBy Naledi Mokoena\n\nOn Saturday 14 March, about 120 learners and parents of Protea Primary School cleaned the banks of the Klein River in Kleinrivier. They filled 85 bags with plastic bottles, cans and old tyres.\n\nThe clean-up started at 8 o'clock because the organisers wanted to finish before the heat. "The river is our playground, so we must look after it," said Grade 6 learner Sipho Dlamini.\n\nThe school hopes to repeat the clean-up every term.`,
      { pic: 'recycling-symbol' },
    ),
    pg(
      'How a report is built',
      `A report has parts, and each has a job:\n• The headline is the short title in big letters.\n• The by-line says who wrote it.\n• The lead is the first paragraph. It gives the most important facts.\n• The body gives the details, often with a quote: the exact words of a person, in quotation marks.\n\nThe most important facts come first. If an editor must cut the end because of space, the story still makes sense.\n\nTap the numbered dots on the newspaper page.`,
      {
        diagram: dg(NEWS_SVG, [
          ['headline', 200, 39, 'Headline', 'The short title in big, dark letters. It tells you what the story is about in a few words.'],
          ['byline', 100, 65, 'By-line', 'Shows the name of the reporter who wrote the story, after the word "By".'],
          ['photo', 115, 135, 'Photograph', 'A picture of the event. Pictures make readers want to read the story.'],
          ['caption', 115, 195, 'Caption', 'A line or two under the photo that says who or what is in it.'],
          ['lead', 282, 100, 'Lead paragraph', 'The first paragraph. It answers most of Who? What? Where? When? in a few sentences.'],
          ['quote', 282, 160, 'Quote', 'The exact words of someone who was there, in quotation marks, with their name.'],
          ['body', 200, 244, 'Body', 'The rest of the story: details in order of importance, the least important last.'],
        ]),
      },
    ),
    pg(
      'Fact or opinion?',
      `A fact can be checked and shown to be true: "The learners filled 85 bags."\n\nAn opinion is what someone thinks or feels. It cannot be proved: "The clean-up was the best day of the year." Opinion words include best, worst, beautiful, boring, terrible and should.\n\nA reporter keeps opinions out of the report. When opinions appear, they are inside quotes, with the name of the person who said them.`,
      { pic: 'magnifying-glass-tilted-left' },
    ),
    pg(
      'Writing a headline',
      `A headline is short and gets to the point. It usually leaves out small words such as a, an and the, and uses strong verbs: "Learners clean up river".\n\nA good headline is true. It matches the story and is based on facts, not on an opinion such as "Terrible mess shocks town".\n\nTip: write the lead first. Then take its most important words and shorten them into a headline.`,
      { pic: 'pencil' },
    ),
  ],
  asks: [
    k(1, 'What do we call the title in big letters at the top of a news report?', 'The headline', ['The by-line', 'The caption', 'The lead paragraph'], 'The headline is the short title that sums up the story.'),
    k(1, 'What does the by-line of a news report tell the reader?', 'Who wrote the report', ['When the event took place', 'What the photograph shows', 'Where the paper was printed'], 'The by-line gives the reporter\'s name, after the word "By".'),
    k(1, 'Which list contains the six questions a news report should answer?', 'Who? What? Where? When? Why? How?', ['Who? What? Whose? Whom? Which? Whether?', 'Who? Where? Whether? Whose? Which? What?', 'What? Where? Why? Whom? Which? Whether?'], 'The six questions are Who, What, Where, When, Why and How.'),
    k(1, 'In a news report, "The river is our playground," said Sipho. What is the part in quotation marks called?', 'A quote', ['A headline', 'A by-line', 'A caption'], 'A quote gives the exact words that a person said.'),
    k(2, 'Which sentence states a fact?', 'The learners filled 85 bags with litter.', ['The learners were very brave to do this.', 'Cleaning a river is a boring thing to do.', 'The river looked lovelier than the sea does.'], 'The number of bags can be counted and checked. "Brave", "boring" and "lovelier" are opinions.'),
    k(2, 'Which question does the sentence "The clean-up started at 8 o\'clock" answer?', 'When?', ['Who?', 'Where?', 'Why?'], '"At 8 o\'clock" tells us the time, so it answers When.'),
    k(2, 'A news report tells what has already happened. Which sentence is written the way a report would write it?', 'The mayor opened the new library on Friday.', ['The mayor opens the new library on Friday.', 'The mayor is opening the new library on Friday.', 'The mayor will open the new library on Friday.'], 'Reports are usually in the past tense because the event has already happened.'),
    k(2, 'Where do the most important facts of a news report go?', 'In the lead, the first paragraph', ['In the last paragraph', 'In the caption of the photograph', 'Anywhere, as the order does not matter'], 'The most important facts come first, so readers who stop early still know the main story.'),
    k(2, 'Which is the best headline for a report about learners cleaning a river?', 'Learners clean up river', ['Learners', 'A very long and interesting story about something that happened by the river on Saturday', 'Rubbish is bad'], 'A good headline is short but says what happened. "Learners" says too little and the long one is not a headline.'),
    k(2, 'Which sentence is written in the third person, as a news report is?', 'The learners filled 85 bags.', ['We filled 85 bags of litter.', 'I think we filled 85 bags.', 'You filled 85 bags of litter.'], 'Reporters write about other people (they, he, she), not about "I", "we" or "you".'),
    k(3, 'Which would be the best lead for a report about a lost dog that was found?', 'A lost dog named Rex was found on Tuesday by two learners at Aloe Primary School.', ['Dogs are wonderful animals that everyone loves, and many families have one at home.', 'Rex is a brown dog with a long tail and a very loud bark.', 'It was a cold day and the sky was grey, with a strong wind from the south.'], 'The best lead answers several of the six questions at once: who, what, where, when.'),
    k(3, 'A report says: "A fire damaged the school hall on Monday night." Which question is NOT answered yet?', 'How did the fire start?', ['What was damaged by the fire?', 'When did the fire happen?', 'Where did the fire happen?'], 'The sentence says what (fire damage), when (Monday night) and where (the school hall), but not how or why.'),
    k(3, 'Where do reporters usually put opinions in a news report?', 'Inside quotes, with the speaker\'s name', ['In the headline', 'In the by-line, next to the reporter\'s name', 'In the first sentence as the reporter\'s own view'], 'The reporter stays neutral. Other people\'s opinions can appear as quotes.'),
    k(3, 'The last paragraph of a report is cut because the page is too full. Why does the report still make sense?', 'The most important facts came first', ['The headline repeats the whole story', 'The photograph tells everything', 'The reporter\'s name is enough'], 'This is why the facts are written from most important to least important.'),
    k(3, 'Which word shows the writer\'s opinion? "The terrible storm broke 12 windows on Monday."', 'terrible', ['storm, the name of the weather', '12, the number of windows', 'Monday, the day it happened'], '"Terrible" is a judgement. The storm, the number 12 and Monday are all facts.'),
    k(3, 'An article says: "Taxi drivers and the council agreed on Thursday to fix the potholes in Main Road before the end of April." Which headline fits best?', 'Council agrees to fix Main Road potholes', ['Taxis are better and faster than buses', 'Main Road is a very long road in the town', 'Thursday was a busy day for the council'], 'The best headline matches the main fact of the story.'),
    k(4, 'Sizwe wrote this as the first sentence of a report on the school concert: "I loved the concert because it was the best night of my life." What is wrong with it as a news report?', 'It gives an opinion and uses "I" instead of facts', ['It is in the past tense, which reports must always avoid', 'It does not say which school', 'It is much too short to be used as a lead sentence'], 'A report states facts (who, what, where, when) about others. A personal feeling belongs in a diary.'),
    k(4, 'Which statement could a reporter check by looking at the scoreboard?', 'The match ended 3–2 to Greenpoint.', ['It was the most exciting match of the year.', 'The crowd was too noisy.', 'Greenpoint deserved to win.'], 'A score can be checked. "Most exciting", "too noisy" and "deserved" are opinions.'),
    k(4, 'Which lead paragraph answers the most of Who, What, Where and When?', 'Two Grade 5 learners won the maths quiz in Gqeberha on Friday.', ['Two learners won a quiz that was held on a Friday.', 'The quiz was very hard and everyone tried their best on it that day.', 'Maths is important for the future of South Africa and all its children.'], 'It tells who (two Grade 5 learners), what (won a maths quiz), where (Gqeberha) and when (Friday).'),
    k(4, 'Which sentence would an editor remove from a school news report?', 'I think everyone should be ashamed of the mess.', ['About 40 learners joined the clean-up.', 'Mrs Naidoo, the principal, said the bins will be emptied weekly.', 'The clean-up ended at noon.'], 'It is the reporter\'s own opinion, written in the first person. The others are facts.'),
    k(4, 'Why do reporters add quotes from people who were there?', 'They give a witness\'s exact words, which makes the story real', ['They make the report longer and fill up the space on the page', 'They show what the reporter thinks about the story', 'They let the reporter leave out the headline of the report'], 'Quotes bring in the voices of real people while the reporter stays neutral.'),
    k(5, 'A report says: "Heavy rain flooded the taxi rank on Monday, leaving about 200 commuters stranded." Which conclusion is best supported?', 'Many people could not get home easily that day', ['No taxi has ever come to this rank again', 'Exactly 200 people waited for two hours in the pouring rain', 'The rain lasted for the whole week and the rank stayed shut'], '"Stranded" means stuck, so we can infer that many people struggled to get home. The other options go beyond the text.'),
    k(5, 'Which headline sticks to facts that can be checked?', 'Bus crash leaves three hurt in Paarl', ['Terrible bus crash shocks town', 'Nobody should ride that dangerous bus', 'Paarl\'s worst day ever'], 'It names the event, the number hurt and the place. The others use opinion words such as "terrible", "dangerous" and "worst".'),
    k(5, 'Which is the correct order of the parts of a news report, from the top of the page down?', 'Headline, by-line, lead paragraph, details and quotes, least important facts', ['By-line, details, headline, lead paragraph, quotes, least important facts, and the date', 'Lead paragraph, headline, by-line, quotes, details, least important facts, and a photo', 'Details, lead paragraph, headline, by-line, quotes, least important facts, then a title'], 'The reader first meets the headline and the by-line. The facts then run from most to least important.'),
  ],
};

// ───────────────────────── Unit 12: adjectives and comparison ─────────────────────────

const LADDER_SVG = `
<rect x="40" y="220" width="100" height="50" fill="#ffe3ea" stroke="#333" stroke-width="2"/>
<rect x="150" y="180" width="100" height="90" fill="#d5ecc2" stroke="#333" stroke-width="2"/>
<rect x="260" y="140" width="100" height="130" fill="#cfe8f7" stroke="#333" stroke-width="2"/>
<circle cx="90" cy="206" r="14" fill="#ffd966" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="158" r="22" fill="#ffd966" stroke="#333" stroke-width="2"/>
<circle cx="310" cy="108" r="32" fill="#ffd966" stroke="#333" stroke-width="2"/>
<path d="M60 40H178" stroke="#d9822b" stroke-width="6" stroke-linecap="round"/>
<polygon points="176,28 202,40 176,52" fill="#d9822b"/>
<path d="M40 280H360" stroke="#333" stroke-width="2"/>`;

const U12: Unit = {
  id: 'english-adjectives',
  title: B('Byvoeglike naamwoorde en vergelyking', 'Adjectives and comparison'),
  blurb: B('Groot, groter, grootste: maak jou beskrywings skerp.', 'Big, bigger, biggest: make your descriptions sharp.'),
  pic: 'artist-palette',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 2, 'Adjectives and degrees of comparison'),
    cap('L', 5, 3, 'Adjectives: degrees of comparison'),
    cap('L', 6, 2, 'Adjectives: attributive'),
  ],
  pages: [
    pg(
      'Describing words',
      `An adjective is a word that describes a noun. It tells us what kind, how many or which one.\n\n• what kind: a tall giraffe, a sweet mango\n• how many: three boys, many stars\n• which one: this book, that road\n\nAn adjective can come before the noun: "a tall giraffe". It can also come after a verb such as is, was or seems: "The giraffe is tall."`,
      { pic: 'giraffe' },
    ),
    pg(
      'Climbing the ladder',
      `Adjectives have three degrees:\n• positive: just describes (big)\n• comparative: compares two things (bigger)\n• superlative: the most of three or more (biggest)\n\nShort adjectives add -er and -est. Watch the spelling: big, bigger, biggest (double the last letter); happy, happier, happiest (y becomes i).\n\nLong adjectives use more and most: beautiful, more beautiful, most beautiful. Use "than" after a comparative: "Thabo is taller than Sam."`,
      {
        diagram: dg(LADDER_SVG, [
          ['pos', 90, 206, 'Positive', 'big: no comparison, we only describe one thing. "The ball is big."'],
          ['comp', 200, 158, 'Comparative', 'bigger: compares two things, usually with "than". "This ball is bigger than that one."'],
          ['sup', 310, 108, 'Superlative', 'biggest: one thing at the top of three or more, with "the". "This is the biggest ball of all."'],
          ['arrow', 120, 40, 'Going up', 'Each step on the ladder adds more of the quality: big, bigger, biggest.'],
        ]),
      },
    ),
    pg(
      'Rule breakers',
      `Some adjectives do not follow the rules. Their forms are completely different:\n• good, better, best\n• bad, worse, worst\n• much or many, more, most\n• little, less, least\n\nWe never say "more better" or "most worst". Each degree already means "more", so adding more or most would say it twice.`,
      { pic: 'thumbs-up', fun: 'The word "better" has been used in English for over a thousand years, long before anyone wrote down rules about it.' },
    ),
    pg(
      'Bored or boring?',
      `Some adjectives end in -ing, others in -ed.\n\n• -ing describes the thing or person that causes the feeling: "The film was boring."\n• -ed describes the person who has the feeling: "Lindiwe was bored."\n\nMore pairs: exciting and excited, tiring and tired, amazing and amazed. Ask yourself: is the word describing the cause (-ing) or the person who feels (-ed)?`,
      { pic: 'yawning-face' },
    ),
    pg(
      'A description to read',
      `Gogo's kitchen is a small, warm room with a bright red floor. On the old wooden table stand three enormous pumpkins. A tall blue jug of cold water sits beside them.\n\nThe pumpkin soup is the tastiest soup in the whole village. It is thick, sweet and golden. Even the shyest visitor asks for a second bowl.\n\nAdjectives (small, warm, bright, enormous, tall, cold, tastiest, thick, sweet, golden, shyest) help us to see, feel and taste the kitchen.`,
      { pic: 'pot-of-food' },
    ),
  ],
  asks: [
    k(1, 'Which word is an adjective in the sentence "The tall boy kicked the ball"?', 'tall', ['boy', 'kicked', 'ball'], 'An adjective describes a noun. "Tall" describes the boy.'),
    k(1, 'What is the comparative form of "small"?', 'smaller', ['smallest', 'more small', 'most small'], 'Short adjectives add -er to compare two things.'),
    k(1, 'What is the superlative form of "fast"?', 'fastest', ['faster', 'more fast', 'fastly'], 'The superlative ends in -est and is used for the most of three or more.'),
    k(1, 'Which is the correct comparative of "good"?', 'better', ['gooder', 'more good', 'best'], '"Good" is irregular: good, better, best.'),
    k(2, 'Choose the correct word: "Sipho is ___ than his brother."', 'taller', ['tallest', 'more tall', 'tall'], 'We compare two people, so we need the comparative: taller.'),
    k(2, 'Choose the correct word: "Table Mountain is the ___ mountain I have climbed."', 'highest', ['higher', 'more high', 'high'], 'It is the top of many mountains, so we use the superlative: highest.'),
    k(2, 'What is the comparative of "happy"?', 'happier', ['happyer', 'more happy', 'happiest'], 'When an adjective ends in a consonant plus y, the y changes to i: happy, happier, happiest.'),
    k(2, 'What is the superlative of "big"?', 'biggest', ['bigest', 'most big', 'bigger'], 'Short words with one vowel before the last consonant double that consonant: big, bigger, biggest.'),
    k(2, 'Which sentence has the adjective AFTER the verb?', 'The soup is hot.', ['The hot soup spilled.', 'We ate a hot meal.', 'She poured hot soup.'], 'In "The soup is hot" the adjective follows the verb "is".'),
    k(2, 'Which adjective tells us HOW MANY?', 'seven', ['golden', 'enormous', 'that'], 'Number words such as seven tell us how many.'),
    k(3, 'Choose the right word: "The film was so ___ that Lindiwe fell asleep."', 'boring', ['bored', 'boredom', 'bores'], 'The film causes the feeling, so we use the -ing adjective.'),
    k(3, 'Choose the right word: "The ___ learners ran outside when the bell rang."', 'excited', ['exciting', 'excite', 'excitement'], 'The learners feel the excitement, so we use the -ed adjective.'),
    k(3, 'Which sentence is correct?', 'This is the worst day of my life.', ['This is the most worst day of my life.', 'This is the baddest day of my life.', 'This is the worse day of my life.'], 'The irregular superlative of bad is worst. "Most worst" says "most" twice.'),
    k(3, 'Which sentence uses the comparative correctly?', 'A cheetah is faster than a lion.', ['A cheetah is fastest than a lion.', 'A cheetah is more faster than a lion.', 'A cheetah is the faster than a lion.'], 'Use the comparative with "than" when comparing two animals.'),
    k(3, 'What is the superlative of "beautiful"?', 'most beautiful', ['beautifulest', 'more beautiful', 'beautifuler'], 'Long adjectives use "most": beautiful, more beautiful, most beautiful.'),
    k(3, 'Which adjective best completes this description? "The old tree stood alone in the ___ Karoo."', 'dry', ['quickly', 'wetly', 'runs'], 'Only "dry" is an adjective that can describe the noun Karoo.'),
    k(4, 'Which sentence contains a superlative?', 'Naledi is the cleverest girl in the class.', ['Naledi is cleverer than Lesego in the class.', 'Naledi is a clever girl in the class, they say.', 'Naledi is more clever now than she was before.'], 'Cleverest is the superlative and it picks out Naledi from the whole class.'),
    k(4, 'Which sentence has a mistake in the adjective?', 'My bag is more heavier than yours.', ['My bag is heavier than yours.', 'My bag is the heaviest in the room.', 'My bag is heavy.'], '"More" and the -er ending both show the comparative. Only one is needed: heavier.'),
    k(4, 'Choose the right word: "Thandi felt ___ when she saw the huge cake."', 'amazed', ['amazing', 'amaze', 'amazement'], 'Thandi has the feeling, so we use the -ed adjective. The cake would be amazing.'),
    k(4, 'What is the comparative of "little" in the sense of "not much" (as in "little sugar")?', 'less', ['littler', 'more little', 'least'], 'It is irregular: little, less, least. Least is the superlative.'),
    k(4, 'Which pair has a spelling mistake?', 'funny, funnyer', ['lazy, lazier, laziest', 'thin, thinner, thinnest', 'wet, wetter, wettest'], 'Words ending in a consonant plus y change y to i: funny, funnier, funniest.'),
    k(5, 'Kamo has 4 sweets, Dineo has 7 and Aziz has 10. Which sentence is correct?', 'Aziz has the most sweets, and Dineo has more than Kamo.', ['Aziz has more sweets than anybody, and Dineo has the most than Kamo.', 'Aziz has the more sweets, and Dineo has the most.', 'Aziz has more sweets, and Kamo has the less.'], 'The superlative (most) picks the top of three. The comparative (more than) compares two.'),
    k(5, 'Which sentence compares THREE or more things correctly?', 'Of the four dams, this one is the deepest.', ['Of the four dams, this one is deeper.', 'Of the four dams, this one is more deep.', 'Of the four dams, this one is deepest than the others.'], 'With three or more, we use "the" and the superlative: the deepest.'),
    k(5, 'In "The bored learners found the long lesson boring", which word describes the CAUSE of the feeling?', 'boring', ['bored, the word for the learners', 'long, the word for the lesson', 'found, the verb of the sentence'], 'The lesson causes the feeling, so it is the lesson that is boring. The learners are bored.'),
  ],
};

// ───────────────────────── Unit 13: verbs and simple tenses ─────────────────────────

const TIME_SVG = `
<path d="M20 175H368" stroke="#333" stroke-width="4" stroke-linecap="round"/>
<polygon points="366,163 392,175 366,187" fill="#333"/>
<path d="M90 112V160M200 112V155M310 112V160" stroke="#333" stroke-width="3"/>
<rect x="40" y="50" width="100" height="62" rx="10" fill="#ffd9b8" stroke="#333" stroke-width="2"/>
<rect x="150" y="50" width="100" height="62" rx="10" fill="#c6eab5" stroke="#333" stroke-width="2"/>
<rect x="260" y="50" width="100" height="62" rx="10" fill="#bfe0f7" stroke="#333" stroke-width="2"/>
<path d="M55 70H125M55 82H110M55 94H120M165 70H235M165 82H220M165 94H230M275 70H345M275 82H330M275 94H340" stroke="#888" stroke-width="5" stroke-linecap="round"/>
<circle cx="90" cy="175" r="15" fill="#ffd9b8" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="175" r="20" fill="#c6eab5" stroke="#333" stroke-width="3"/>
<circle cx="310" cy="175" r="15" fill="#bfe0f7" stroke="#333" stroke-width="2"/>
<rect x="130" y="228" width="140" height="30" rx="15" fill="#fff3d6" stroke="#333" stroke-width="2"/>
<path d="M160 243H240" stroke="#d9822b" stroke-width="5" stroke-linecap="round"/>`;

const U13: Unit = {
  id: 'english-verbs-tenses',
  title: B('Werkwoorde en eenvoudige tye', 'Verbs and simple tenses'),
  blurb: B('Gister, vandag en môre: wanneer gebeur dit?', 'Yesterday, today and tomorrow: when does it happen?'),
  pic: 'hourglass-not-done',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 2, 'Verbs: main verbs, regular and irregular, transitive and intransitive'),
    cap('L', 4, 2, 'Simple past and simple future tense'),
    cap('L', 5, 1, 'Simple present tense'),
  ],
  pages: [
    pg(
      'The verb: the heart of the sentence',
      `A verb is a word that tells what someone or something does, or what it is: kick, sleep, grow, is, belongs.\n\nEvery sentence needs a verb. In "Thandi kicks the ball", the verb is kicks.\n\nThe tense of a verb tells us WHEN something happens: in the past, in the present or in the future.`,
      { pic: 'person-running' },
    ),
    pg(
      'Past, present and future',
      `• Simple present: habits and facts. "Sipho walks to school." "Water boils at 100 °C." With he, she and it we add -s or -es: she goes, he carries.\n• Simple past: finished events. Regular verbs add -ed: walked, hurried (a final y changes to i), stopped (the last letter doubles). Irregular verbs change: go, went; see, saw; eat, ate; swim, swam; buy, bought.\n• Simple future: will + the verb. "We will visit Gogo tomorrow."\n\nTap the timeline.`,
      {
        diagram: dg(TIME_SVG, [
          ['past', 90, 80, 'Past', 'Finished: yesterday, last week. "I walked." "She saw a springbok."'],
          ['present', 200, 80, 'Present', 'Habits and facts: every day, always. "I walk." "She sees well."'],
          ['future', 310, 80, 'Future', 'Still to come: tomorrow, next year. "I will walk."'],
          ['now', 200, 175, 'Now', 'The present is the point on the time arrow that is "now". The past lies behind us and the future ahead.'],
          ['clue', 200, 243, 'Time clues', 'Words such as yesterday, every day and tomorrow help you choose the tense.'],
        ]),
      },
    ),
    pg(
      'Does the verb need an object?',
      `A transitive verb needs an object, a person or thing that receives the action: "Lesego kicked the ball." (kicked what? the ball).\n\nAn intransitive verb makes sense without an object: "The baby slept." "We arrived."\n\nMany verbs can be both: "Mama opens the window" (transitive) and "The shop opens at eight" (intransitive).`,
      { pic: 'soccer-ball' },
    ),
    pg(
      'Verbs that describe a state',
      `Most verbs are actions: run, jump, throw. A few describe a state, how things are. Examples: know, like, love, own, belong, want, seem.\n\n"Mama owns a spaza shop." "I know the answer."\n\nIt sounds odd to say "I am knowing" or "She is owning". State verbs are normally used in the simple tenses.`,
      { pic: 'light-bulb' },
    ),
    pg(
      'A day at the market',
      `Zodwa gets up early. She takes her basket and walks to the market. There she sees the mangoes and buys six. A vendor gives her a free orange.\n\nNow read the same day told in the past:\n\nZodwa got up early. She took her basket and walked to the market. There she saw the mangoes and bought six. A vendor gave her a free orange.\n\nNotice the irregular verbs: get, got; take, took; see, saw; buy, bought; give, gave.`,
      { pic: 'basket' },
    ),
  ],
  asks: [
    k(1, 'Which word is the verb in "Thandi kicks the ball"?', 'kicks', ['Thandi', 'the', 'ball'], 'A verb tells what someone does. Thandi does the kicking.'),
    k(1, 'Which sentence is in the simple past?', 'We walked to school yesterday.', ['We walk to school every day.', 'We will walk to school tomorrow.', 'We can walk to school.'], '"Walked" is the simple past and "yesterday" is a time clue for the past.'),
    k(1, 'What is the simple past of "go"?', 'went', ['goed', 'gone', 'going'], '"Go" is irregular. Its past is went.'),
    k(1, 'Which helping word is used to make the simple future?', 'will', ['did do', 'was being', 'has been'], 'We make the future with will + verb: "I will go."'),
    k(2, 'Choose the correct verb: "Water ___ at 100 °C at sea level."', 'boils', ['boil', 'boiled', 'boiling'], 'A fact uses the simple present. With "water" (it) we add -s.'),
    k(2, 'What is the simple past of "hurry"?', 'hurried', ['hurryed', 'hurrid', 'hurries'], 'When a verb ends in a consonant plus y, the y changes to i before -ed.'),
    k(2, 'What is the simple past of "stop"?', 'stopped', ['stoped', 'stopt', 'stopping'], 'A short verb with one vowel before the last consonant doubles that consonant before -ed.'),
    k(2, 'Which verb does NOT form its past tense by adding -ed?', 'swim', ['jump', 'walk', 'help'], '"Swim" is irregular: swim, swam. Jumped, walked and helped are regular.'),
    k(2, 'What is the simple past of "see"?', 'saw', ['seed', 'seen', 'sawed'], '"See" is irregular. Its simple past is saw.'),
    k(2, 'Which sentence is in the future tense?', 'The bus will leave at six.', ['The bus left at six.', 'The bus leaves at six every day.', 'The bus was late.'], '"Will leave" looks forward to something that has not happened yet.'),
    k(3, 'Which sentence has a verb that needs an object (a transitive verb)?', 'Lesego kicked the ball.', ['The baby slept soundly all night.', 'The sun rose over the hills early.', 'We arrived at the station late.'], 'You kick something. In the other sentences, the verbs do not need an object.'),
    k(3, 'Why is "slept" in "The baby slept" an intransitive verb?', 'It makes sense without an object', ['It is written in the past tense', 'It is an irregular verb of English', 'It is what we call a state verb'], 'Intransitive verbs do not need an object. Sleeping does not happen to something.'),
    k(3, 'Which verb describes a state rather than an action?', 'know', ['jump', 'throw', 'shout'], 'To know is to be in a state of knowing. You do not do it like jumping.'),
    k(3, 'Which sentence is the correct past tense of "Thandi opens the door and sees a snake"?', 'Thandi opened the door and saw a snake.', ['Thandi opened the door and seed a snake.', 'Thandi opens the door and saw a snake.', 'Thandi opened the door and sees a snake.'], 'Both verbs must change to the past: opened and saw.'),
    k(3, 'Choose the correct verb: "Yesterday we ___ pap and wors at the braai."', 'ate', ['eat', 'eaten', 'eated'], '"Eat" is irregular. The simple past is ate.'),
    k(3, 'Choose the correct verb: "She ___ water from the river every day."', 'carries', ['carrys', 'carryes', 'carry'], 'With she we add -s. For a consonant plus y the y becomes i: carries.'),
    k(4, 'Which sentence has a tense mistake?', 'Yesterday, Naledi goes to the market and bought apples.', ['Tomorrow, Naledi will go to the market and buy apples.', 'Every Saturday, Naledi goes to the market and buys apples.', 'Last week, Naledi went to the market and bought apples.'], '"Yesterday" needs the past tense, so "goes" should be "went".'),
    k(4, 'In which sentence does the verb "open" have NO object?', 'The shop opens at eight.', ['Mama opens the window.', 'Thabo opened the gift.', 'Gogo will open the gate.'], 'In the first sentence, nobody is opening anything. The verb stands alone, so it is intransitive.'),
    k(4, 'Which sentence uses a state verb in the normal way?', 'I know the answer.', ['I am knowing the answer.', 'I knowing the answer.', 'I knows the answer.'], 'State verbs such as know are normally used in the simple tenses.'),
    k(4, 'Which sentence tells us about something planned for the future?', 'We will visit the Kruger Park in December.', ['We were in the Kruger Park last December.', 'We visit the Kruger Park every December.', 'We saw lions in the Kruger Park in December.'], '"Will visit" points to the future.'),
    k(4, 'Which sentence matches its time word?', 'Yesterday, Mr Nkosi taught us fractions.', ['Yesterday, Mr Nkosi teaches us fractions.', 'Tomorrow, Mr Nkosi taught us fractions.', 'Last week, Mr Nkosi will teach us fractions.'], 'Yesterday needs a past verb: taught. The other time words do not match their verbs.'),
    k(5, 'Which is the correct past version of: "Sipho gets up and sees the rain. He takes an umbrella and runs to school."?', 'Sipho got up and saw the rain. He took an umbrella and ran to school.', ['Sipho got up and saw the rain. He takes an umbrella and ran to school.', 'Sipho gets up and saw the rain. He took an umbrella and runned to school.', 'Sipho got up and seen the rain. He took an umbrella and ran to school.'], 'Every verb must change to the past, and the irregular forms must be right: got, saw, took, ran.'),
    k(5, 'Which sentence keeps the same tense all the way through?', 'Last night we ate supper, washed the dishes and went to bed.', ['Last night we ate supper, wash the dishes and went to bed.', 'Last night we eat supper, washed the dishes and go to bed.', 'Last night we ate supper, washed the dishes and will go to bed.'], 'All three verbs are in the simple past: ate, washed, went.'),
    k(5, 'Which sentence contains a state verb?', 'Mama owns a spaza shop.', ['Mama sells bread.', 'Mama baked bread.', 'Mama will run the shop.'], '"Owns" describes a state of having. Selling, baking and running are actions.'),
  ],
};

// ───────────────────────── Unit 14: subject, object and concord ─────────────────────────

const CONCORD_SVG = `
<rect x="20" y="95" width="120" height="80" rx="12" fill="#ffd0dc" stroke="#333" stroke-width="2"/>
<rect x="150" y="95" width="100" height="80" rx="12" fill="#c6eab5" stroke="#333" stroke-width="2"/>
<rect x="260" y="95" width="120" height="80" rx="12" fill="#c3dff5" stroke="#333" stroke-width="2"/>
<circle cx="80" cy="123" r="14" fill="#ffe0bd" stroke="#333" stroke-width="2"/>
<path d="M60 172Q60 140 80 140Q100 140 100 172Z" fill="#e57fa0" stroke="#333" stroke-width="2"/>
<path d="M168 135H222" stroke="#3e8e41" stroke-width="9" stroke-linecap="round"/>
<polygon points="218,117 244,135 218,153" fill="#3e8e41"/>
<circle cx="320" cy="135" r="26" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M298 119Q320 135 342 119M298 151Q320 135 342 151" fill="none" stroke="#333" stroke-width="2"/>
<path d="M80 195Q140 255 200 195" fill="none" stroke="#d9822b" stroke-width="4" stroke-dasharray="8 6"/>
<polygon points="190,189 210,180 206,203" fill="#d9822b"/>`;

const U14: Unit = {
  id: 'english-subject-concord',
  title: B('Onderwerp, voorwerp en kongruensie', 'Subject, object and agreement'),
  blurb: B('Wie doen dit, wat gebeur daarmee, en watter werkwoord pas?', 'Who does it, what happens to it, and which verb fits?'),
  pic: 'link',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Subject and object'),
    cap('L', 4, 2, 'Subject-verb agreement'),
    cap('L', 5, 0, 'Concord'),
  ],
  pages: [
    pg(
      'Who or what does it? The subject',
      `The subject of a sentence is the person or thing that does the action, or that the sentence is about.\n\nTo find it, ask "Who or what" before the verb:\n"The dog barked loudly." Who barked? The dog. So "the dog" is the subject.\n\nThe subject can be one word ("Thandi") or a group of words ("The tall girl with the red bag").`,
      { pic: 'dog-face' },
    ),
    pg(
      'Who or what receives it? The object',
      `The object is the person or thing that receives the action.\n\nAsk "who or what?" after the verb:\n"Thabo kicked the ball." Kicked what? The ball. So "the ball" is the object.\n\nNot every sentence has an object: "The baby slept." has a subject (the baby) and a verb (slept) only.\n\nSubject, verb and object usually come in this order in English.`,
      { pic: 'soccer-ball' },
    ),
    pg(
      'The verb must agree',
      `Subject-verb agreement is also called concord. A singular subject needs a singular verb. A plural subject needs a plural verb.\n\n• He runs. They run.\n• The girl is tall. The girls are tall.\n• She has a book. They have books.\n• He does it. We do it.\n• The boy was late. The boys were late.\n\nThe verb agrees with the SUBJECT, not with the words next to it. Tap the diagram.`,
      {
        diagram: dg(CONCORD_SVG, [
          ['subject', 80, 150, 'Subject', 'Who or what does the action. It decides whether the verb is singular or plural.'],
          ['verb', 200, 135, 'Verb', 'The action or state. It must agree with the subject: "She runs", "They run".'],
          ['object', 320, 135, 'Object', 'Who or what receives the action. The object does NOT change the verb.'],
          ['agree', 140, 222, 'Agreement', 'The curved arrow shows that the verb looks back at the subject to choose its form.'],
        ]),
      },
    ),
    pg(
      'Tricky cases',
      `• Words that come between the subject and the verb do not change the verb: "The box of apples IS heavy." (the subject is box).\n• Two subjects joined by and are plural: "Lesego and Thabo ARE friends."\n• Each, every, everyone, one of take a singular verb: "Each of the boys HAS a ball." "One of the girls IS lost." "Everyone IS here."\n• Both takes a plural verb: "Both of the girls HAVE finished."`,
      { pic: 'warning' },
    ),
    pg(
      'Spot the mistakes',
      `Read this note and find the four mistakes:\n\n"My brother and I goes to the market on Saturdays. Each of us carry a bag. The apples is fresh, and the vendor give us extra."\n\nThe correct version:\n"My brother and I go to the market on Saturdays. Each of us carries a bag. The apples are fresh, and the vendor gives us extra."\n\nCheck each verb against its subject: my brother and I (two people, go), each (one, carries), apples (many, are), vendor (one, gives).`,
      { pic: 'magnifying-glass-tilted-left' },
    ),
  ],
  asks: [
    k(1, 'What is the subject in "The dog barked loudly"?', 'The dog', ['barked', 'loudly', 'barked loudly'], 'Ask who or what barked. The dog did.'),
    k(1, 'What is the object in "Thabo kicked the ball"?', 'the ball', ['Thabo', 'kicked', 'Thabo kicked'], 'The ball receives the kick.'),
    k(1, 'Choose the correct verb: "The girl ___ happy."', 'is', ['are', 'were', 'am'], 'One girl needs the singular verb is.'),
    k(1, 'Choose the correct verb: "The boys ___ tall."', 'are', ['is', 'am', 'was'], 'More than one boy needs the plural verb are.'),
    k(2, 'Which question helps you find the subject?', 'Who or what does the action?', ['Who or what receives the action?', 'When did it happen?', 'Where did it happen?'], 'Ask "who or what" before the verb.'),
    k(2, 'Choose the correct verb: "Each of the boys ___ a ball in his bag."', 'has', ['have', 'haves', 'are have'], '"Each" is singular, so it takes has.'),
    k(2, 'Choose the correct verb: "___ your sister like mangoes?"', 'Does', ['Do', 'Doing', 'Done'], 'One sister (she) goes with does.'),
    k(2, 'Choose the correct verb: "Nomsa ___ her homework every day before supper."', 'does', ['do', 'doing', 'doed'], 'With Nomsa (she) we use does.'),
    k(2, 'What is the object in "Mama cooked samp"?', 'samp', ['Mama', 'cooked', 'Mama cooked'], 'Mama cooked what? Samp.'),
    k(2, 'Choose the correct verb: "Thabo and Lerato ___ friends."', 'are', ['is', 'was', 'be'], 'Two subjects joined by and are plural.'),
    k(3, 'Choose the correct verb: "The box of apples ___ heavy."', 'is', ['are', 'were', 'am'], 'The subject is "box" (one), not "apples".'),
    k(3, 'Choose the correct verb: "One of the boys ___ lost."', 'is', ['are', 'were', 'been'], '"One of" is singular, so it takes is.'),
    k(3, 'Choose the correct verb: "Everyone ___ here."', 'is', ['are', 'were', 'am'], '"Everyone" is singular, even though it means many people.'),
    k(3, 'Choose the correct verb: "The learners in the front row ___ the board clearly."', 'see', ['sees', 'is seeing', 'seeing'], 'The subject is "learners" (plural), so we use see.'),
    k(3, 'Which sentence has a mistake in subject-verb agreement?', 'The children was playing outside.', ['The child was playing outside.', 'The children were playing outside.', 'The children play outside.'], '"Children" is plural, so it needs were, not was.'),
    k(3, 'What is the object in "Sipho carried the heavy bag"?', 'the heavy bag', ['Sipho, who did the carrying', 'carried, the verb', 'heavy, the describing word'], 'Sipho carried what? The heavy bag.'),
    k(4, 'Choose the correct verb: "Both of the girls ___ finished."', 'have', ['has', 'is being', 'was'], '"Both" means two, so it is plural: have.'),
    k(4, 'Choose the correct verb: "The flowers in the vase ___ from my garden."', 'are', ['is', 'am', 'was'], 'The subject is flowers (plural), not vase.'),
    k(4, 'Choose the correct verb: "Naledi and her sister ___ to the library every Friday."', 'go', ['goes', 'gone', 'is go'], 'Two people are plural, so we use go.'),
    k(4, 'Which sentence is correct?', 'Lesego and Thabo were late.', ['Lesego and Thabo was late.', 'Lesego and Thabo is late.', 'Lesego and Thabo been late.'], 'Two names joined by and make a plural subject: were.'),
    k(4, 'In "The lion chased the zebra across the plain", which are the subject and the object, in that order?', 'the lion, the zebra', ['the zebra, the lion', 'the lion, the plain', 'chased, the zebra'], 'The lion does the chasing (subject); the zebra receives it (object).'),
    k(4, 'Which sentence has a mistake in subject-verb agreement?', 'The price of the books are high.', ['The prices of the books are high.', 'The price of the book is high.', 'The books are expensive.'], 'The subject is "price" (singular), so it should be "is high".'),
    k(5, 'Which version has all the verbs correct? "My brother and I (1) ___ to the market. Each of us (2) ___ a bag. The apples (3) ___ fresh."', '(1) go, (2) carries, (3) are', ['(1) goes, (2) carries, (3) are', '(1) go, (2) carry, (3) are', '(1) go, (2) carries, (3) is'], 'My brother and I are plural (go). Each is singular (carries). Apples are plural (are).'),
    k(5, 'Choose the correct verb: "A packet of biscuits and two apples ___ on the table."', 'are', ['is', 'was', 'has been'], 'Two things joined by and make a plural subject, so we use are.'),
    k(5, 'Which sentence has a PLURAL subject?', 'The girls in the choir sing well.', ['The girl with the long plaits sings well.', 'Each girl in the group sings well.', 'One of the girls sings well.'], 'Only the first has "girls" as the subject. The others are singular.'),
  ],
};

// ───────────────────────── Unit 15: adverbs ─────────────────────────

const WHEEL_SVG = `
<path d="M200 150V60M200 150H290M200 150V240M200 150H110" stroke="#333" stroke-width="3"/>
<circle cx="200" cy="150" r="38" fill="#ffe9b3" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="60" r="36" fill="#ffd0dc" stroke="#333" stroke-width="2"/>
<circle cx="290" cy="150" r="36" fill="#c3dff5" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="240" r="36" fill="#c6eab5" stroke="#333" stroke-width="2"/>
<circle cx="110" cy="150" r="36" fill="#e0d4f7" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="60" r="18" fill="#fff" stroke="#333" stroke-width="2"/>
<path d="M200 60V48M200 60L209 66" stroke="#333" stroke-width="2.5" stroke-linecap="round"/>
<path d="M290 168C278 154 275 147 275 142a15 15 0 0 1 30 0C305 147 302 154 290 168Z" fill="#e8665c" stroke="#333" stroke-width="2"/>
<circle cx="290" cy="142" r="5" fill="#fff"/>
<g fill="#3e8e41" stroke="#333" stroke-width="1.5"><circle cx="180" cy="240" r="7"/><circle cx="200" cy="240" r="7"/><circle cx="220" cy="240" r="7"/></g>
<path d="M90 150q10 -15 20 0t20 0" fill="none" stroke="#333" stroke-width="4" stroke-linecap="round"/>
<path d="M188 160L212 140" fill="none" stroke="#333" stroke-width="4" stroke-linecap="round"/>
<polygon points="216,136 202,138 212,150" fill="#333"/>`;

const U15: Unit = {
  id: 'english-adverbs',
  title: B('Bywoorde', 'Adverbs'),
  blurb: B('Hoe, wanneer, waar, hoe dikwels: vier vrae wat jou sinne lewend maak.', 'How, when, where, how often: four questions that bring your sentences to life.'),
  pic: 'rocket',
  ages: ['9-11'],
  caps: [
    cap('L', 4, 3, 'Adverbs'),
    cap('L', 5, 2, 'Adverbs of manner, time, place and degree'),
    cap('L', 6, 4, 'Adverbs of degree, duration, frequency, manner, time and place'),
  ],
  pages: [
    pg(
      'Words that add to the verb',
      `An adverb gives us more information about a verb. It answers questions such as How? When? Where? How often?\n\n"The cheetah ran swiftly." (How did it run?)\n"The bus arrived yesterday." (When?)\n"Come here." (Where?)\n"We always sing." (How often?)\n\nAdverbs can also describe an adjective or another adverb: "very tall", "quite slowly".`,
      { pic: 'leopard' },
    ),
    pg(
      'The adverb wheel',
      `Five jobs, five kinds of adverb:\n• manner (How?): slowly, gently, well\n• time (When?): yesterday, soon, late\n• place (Where?): here, outside, nearby\n• frequency (How often?): never, sometimes, always\n• degree (How much?): very, quite, almost, extremely\n\nTap the wheel. The verb is at the centre; each adverb type answers one question about it.`,
      {
        diagram: dg(WHEEL_SVG, [
          ['manner', 110, 150, 'Manner: How?', 'Tells how something is done: slowly, loudly, carefully, well, happily.'],
          ['time', 200, 60, 'Time: When?', 'Tells when it happens: yesterday, today, soon, later, already.'],
          ['place', 290, 150, 'Place: Where?', 'Tells where it happens: here, there, outside, upstairs, nearby.'],
          ['often', 200, 240, 'Frequency: How often?', 'Tells how often: never, rarely, sometimes, often, usually, always.'],
          ['verb', 200, 150, 'The verb', 'The action in the middle. Every adverb of the wheel tells us more about it.'],
        ]),
      },
    ),
    pg(
      'Making adverbs of manner',
      `Most adverbs of manner are made by adding -ly to an adjective:\nslow, slowly; quiet, quietly; careful, carefully.\n\nWatch the spelling: happy, happily (y becomes i); gentle, gently (the e is dropped); terrible, terribly.\n\nBe careful: some -ly words are adjectives: friendly, lovely, lonely. Some adverbs have the same form as the adjective: fast, hard, late. And the adverb of good is well: "She sings well."`,
      { pic: 'snail' },
    ),
    pg(
      'How often? How sure? How much?',
      `Adverbs of frequency, from the least to the most often: never, rarely, sometimes, usually, always.\n"Gogo always makes pap on Sundays." (They usually come before the main verb.)\n\nAdverbs of probability show how sure we are: perhaps, maybe, probably, certainly.\n"It will certainly rain tomorrow." is stronger than "Perhaps it will rain."\n\nAdverbs of degree say how much: very, quite, extremely, almost, too.`,
      { pic: 'umbrella-with-rain-drops' },
    ),
    pg(
      'The match',
      `The Kruger Rangers were losing 10–12 with two minutes left. Thabo caught the ball and ran swiftly down the left wing. He almost slipped on the wet grass, but he steadied himself quickly.\n\nThree tacklers rushed at him. He passed the ball cleverly to Sipho, who dived across the line. The referee blew his whistle loudly. The crowd cheered happily.\n\nAdverbs: swiftly, almost, quickly, cleverly, loudly, happily.`,
      { pic: 'rugby-football' },
    ),
  ],
  asks: [
    k(1, 'Which word is the adverb in "The cheetah ran swiftly"?', 'swiftly', ['cheetah, the animal', 'ran, the verb', 'the, the article'], 'It tells us how the cheetah ran.'),
    k(1, 'What does the adverb "yesterday" tell us?', 'When', ['How', 'Where', 'How often'], '"Yesterday" is an adverb of time.'),
    k(1, 'What kind of adverb is "here"?', 'Place', ['Manner', 'Time', 'Frequency'], '"Here" tells us where.'),
    k(1, 'Which question does an adverb of manner answer?', 'How?', ['When?', 'Where?', 'How often?'], 'Manner means "the way something is done".'),
    k(2, 'Choose the correct word: "The bird sang ___."', 'beautifully', ['beautiful', 'beauty', 'beautifulness'], 'The adverb that describes the verb sang is beautifully.'),
    k(2, 'Which word is an adverb of frequency?', 'often', ['soon', 'here', 'slowly'], '"Often" tells us how often.'),
    k(2, 'Choose the correct word: "Zinzi sings ___."', 'well', ['good', 'goodly', 'bestly'], 'The adverb of "good" is "well".'),
    k(2, 'Choose the correct word: "The children played ___."', 'happily', ['happy', 'happyly', 'happiness'], 'Happy becomes happily (y changes to i before -ly).'),
    k(2, 'Which list is in order from the least to the most often?', 'never, rarely, sometimes, usually, always', ['rarely, never, usually, sometimes, always', 'always, usually, sometimes, rarely, never', 'sometimes, never, always, rarely, usually'], 'The scale starts at never and ends at always.'),
    k(2, 'Which word is the adverb of degree in "The soup was very hot"?', 'very', ['soup', 'was', 'hot'], '"Very" tells us how hot.'),
    k(3, 'Which sentence uses an adverb correctly?', 'The learner answered correctly.', ['The learner answered correct.', 'The learner gave a correctly answer.', 'The learner answered correctness.'], 'An adverb (correctly) is needed to describe the verb answered.'),
    k(3, 'Which word is an adjective, not an adverb?', 'friendly', ['slowly', 'hurriedly', 'happily'], '"Friendly" describes a noun (a friendly dog). It is an -ly adjective.'),
    k(3, 'Choose the correct word: "Lerato studied ___ for the test and passed."', 'hard', ['hardly', 'hardness', 'hardy'], '"Hard" is an adverb with the same form as the adjective. "Hardly" means "almost not".'),
    k(3, 'Which adverb shows that something is possible but not certain?', 'perhaps', ['certainly', 'never', 'always'], '"Perhaps" means maybe.'),
    k(3, 'In "The taxi arrived late", what kind of adverb is "late"?', 'Time', ['Place', 'Degree', 'Frequency'], '"Late" tells us when the taxi arrived.'),
    k(3, 'Which word is an adverb of degree?', 'extremely', ['yesterday', 'outside', 'usually'], '"Extremely" tells us how much.'),
    k(4, 'In "Mandla ran quickly down the hill yesterday", which words are an adverb of manner and an adverb of time?', 'quickly, yesterday', ['ran, yesterday, hill', 'hill, quickly, down', 'Mandla, down the hill'], '"Quickly" tells how he ran. "Yesterday" tells when.'),
    k(4, 'Which statement about "fast" is true?', 'It is an adjective in "a fast runner" and an adverb in "runs fast".', ['It is an adjective in both "a fast runner" and "runs fast", describing a noun each time.', 'It is an adverb in both "a fast runner" and "runs fast", describing a verb each time.', 'It is a verb in both "a fast runner" and "runs fast", showing an action each time.'], 'In "a fast runner" it describes the noun. In "runs fast" it describes the verb.'),
    k(4, 'In "They almost won the cup", what kind of adverb is "almost"?', 'Degree', ['Place', 'Time', 'Frequency'], '"Almost" tells how close to winning they came: how much.'),
    k(4, 'Which sentence shows the strongest certainty?', 'It will certainly rain tomorrow.', ['It will perhaps rain tomorrow afternoon.', 'It will maybe rain tomorrow evening.', 'It will possibly rain tomorrow morning.'], '"Certainly" is stronger than perhaps, maybe and possibly.'),
    k(4, 'Which word ending in -ly is an adverb in "The lonely boy walked slowly home"?', 'slowly', ['lonely', 'boy', 'walked'], '"Slowly" describes how he walked. "Lonely" describes the boy, so it is an adjective.'),
    k(4, 'Which pair has an adjective followed by its adverb?', 'gentle, gently', ['quick, quicker', 'happy, happiness', 'slow, slowest'], 'Gentle (adjective) becomes gently (adverb), dropping the e. The other pairs are comparison forms or nouns.'),
    k(5, 'How many adverbs does "Thabo never kicks the ball carelessly" contain, and what are they?', 'Two: never (frequency) and carelessly (manner)', ['One: carelessly, which tells how (manner)', 'Two: never (time) and carelessly (place)', 'Three: never, kicks and carelessly (all three)'], 'Never tells how often and carelessly tells how. Kicks is the verb.'),
    k(5, 'Which sentence has an adverb of degree AND an adverb of manner?', 'The old man spoke very softly.', ['The old man spoke softly yesterday.', 'The very old man spoke.', 'The old man spoke here.'], '"Softly" is manner and "very" (degree) describes the adverb softly.'),
    k(5, 'In which sentence does an adverb describe an ADJECTIVE?', 'The water was extremely cold.', ['The water ran quickly.', 'The water was cold yesterday.', 'The water is here.'], '"Extremely" tells how cold. The others describe the verb.'),
  ],
};

// ───────────────────────── Unit 16: conjunctions and prepositions ─────────────────────────

const SCENE_SVG = `
<rect x="0" y="0" width="400" height="235" fill="#eef6fb"/>
<rect x="0" y="235" width="400" height="65" fill="#e8d5b5"/>
<rect x="130" y="62" width="140" height="9" fill="#a9743a" stroke="#333" stroke-width="2"/>
<rect x="150" y="38" width="22" height="24" fill="#e8665c" stroke="#333" stroke-width="2"/>
<rect x="176" y="42" width="18" height="20" fill="#5fa8d3" stroke="#333" stroke-width="2"/>
<rect x="112" y="150" width="176" height="14" fill="#c98b4b" stroke="#333" stroke-width="2"/>
<rect x="124" y="164" width="12" height="76" fill="#c98b4b" stroke="#333" stroke-width="2"/>
<rect x="264" y="164" width="12" height="76" fill="#c98b4b" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="134" r="16" fill="#f6b8c6" stroke="#333" stroke-width="2"/>
<path d="M186 130Q200 124 214 130" fill="none" stroke="#fff" stroke-width="2"/>
<rect x="168" y="205" width="64" height="35" rx="8" fill="#8ec9f0" stroke="#333" stroke-width="2"/>
<path d="M186 205Q200 190 214 205" fill="none" stroke="#333" stroke-width="3"/>
<polygon points="335,178 339,190 352,190 342,198 346,210 335,202 324,210 328,198 318,190 331,190" fill="#ffd966" stroke="#333" stroke-width="1.5"/>
<rect x="300" y="200" width="70" height="40" rx="4" fill="#e8c28a" stroke="#333" stroke-width="2"/>
<rect x="45" y="205" width="40" height="35" fill="#d9822b" stroke="#333" stroke-width="2"/>
<g fill="#5fbf63" stroke="#333" stroke-width="2"><ellipse cx="55" cy="190" rx="9" ry="18" transform="rotate(-20 55 190)"/><ellipse cx="75" cy="188" rx="9" ry="18" transform="rotate(20 75 188)"/><ellipse cx="65" cy="182" rx="8" ry="18"/></g>`;

const U16: Unit = {
  id: 'english-conjunctions-prepositions',
  title: B('Voegwoorde en voorsetsels', 'Conjunctions and prepositions'),
  blurb: B('Die kleinwoorde wat sinne aanmekaar hou en vir ons sê waar en wanneer.', 'The little words that hold sentences together and tell us where and when.'),
  pic: 'chains',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 3, 'Conjunctions and prepositions'),
    cap('L', 5, 1, 'Prepositions'),
    cap('L', 6, 1, 'Conjunctions'),
  ],
  pages: [
    pg(
      'Words that join: conjunctions',
      `A conjunction joins words or sentences. Each one has its own job:\n• and adds: "bread and butter"\n• but shows a contrast: "I was hungry, but there was no food."\n• or shows a choice: "tea or coffee"\n• so shows a result: "It rained, so we stayed in."\n• because gives a reason: "We stayed in because it rained."\n• although shows a surprise: "Although it was cold, she swam."\n• if, when, while, until relate to conditions and time.`,
      { pic: 'link' },
    ),
    pg(
      'Words that place: prepositions',
      `A preposition shows how a noun is related to something else, usually in place, time or direction.\n\n• Place: in, on, under, above, between, behind, next to\n• Time: at 6 o'clock, on Monday, in July, during, since\n• Direction: across, through, into, towards\n\nLook at the room and tap the dots.`,
      {
        diagram: dg(SCENE_SVG, [
          ['on', 200, 134, 'on', 'The ball is on the table: it touches the top of the table.'],
          ['under', 200, 225, 'under', 'The bag is under the table: lower than it, and covered by it.'],
          ['in', 335, 195, 'in', 'The star is in the box: inside it.'],
          ['above', 163, 50, 'above', 'The books are above the table: higher than it, on the shelf. The opposite is below.'],
          ['next', 65, 200, 'next to', 'The plant stands next to the table: beside it, with a gap.'],
        ]),
      },
    ),
    pg(
      'Little words about time',
      `We use at, on and in for time:\n• at for clock times and points in time: at 7 o'clock, at midnight\n• on for days and dates: on Monday, on 16 June\n• in for months, years and seasons: in July, in 2030, in summer\n\nSome prepositions are made of two or three words: in front of, next to, because of, according to, instead of.\n"We stayed inside because of the rain." (because of + noun) but "because it rained" (because + sentence).`,
      { pic: 'alarm-clock' },
    ),
    pg(
      'Words that go together',
      `Some adjectives and verbs need a particular preposition after them. We learn these as pairs:\n• afraid of spiders\n• good at maths\n• interested in birds\n• proud of her work\n• listen to the teacher\n• wait for the bus\n• laugh at a joke\n• divided by two\n\nIf you are not sure, check a dictionary. Using the wrong preposition ("afraid from") sounds wrong to a reader.`,
      { pic: 'speech-balloon' },
    ),
    pg(
      'The playground',
      `Our playground is large. The swings are next to the fence, and the sandpit is in front of the library. Between the two stands a big marula tree.\n\nAlthough the grass is dry in winter, we play there at break and after school. We usually sit under the tree because it is cool, but on hot days some children run through the sprinkler.\n\nConjunctions: although, because, but. Prepositions: next to, in front of, between, under, at, after, through.`,
      { pic: 'deciduous-tree' },
    ),
  ],
  asks: [
    k(1, 'Which of these words is a conjunction?', 'because', ['table', 'under', 'quickly'], '"Because" joins two parts of a sentence. "Under" is a preposition.'),
    k(1, 'Choose the correct word: "The bird sat ___ the roof."', 'on', ['but', 'or', 'so'], '"On" is a preposition of place.'),
    k(1, 'Which conjunction shows a choice?', 'or', ['and', 'but', 'because'], '"Or" gives a choice: tea or coffee.'),
    k(1, 'Which conjunction gives a reason?', 'because', ['but', 'however', 'although'], '"Because" introduces a reason.'),
    k(2, 'Choose the correct word: "Sipho was tired, ___ he went to bed early."', 'so', ['but', 'or', 'until'], '"So" shows a result: tired, therefore bed.'),
    k(2, 'Choose the correct word: "The concert starts ___ 7 o\'clock."', 'at', ['on', 'in', 'under'], 'We use "at" for clock times.'),
    k(2, 'Choose the correct word: "We have school ___ Monday."', 'on', ['at', 'in', 'to'], 'We use "on" for days of the week.'),
    k(2, 'Choose the correct word: "My birthday is ___ July."', 'in', ['on', 'at', 'to'], 'We use "in" for months.'),
    k(2, 'Choose the correct word: "The taxi drove ___ the bridge."', 'across', ['at', 'since', 'between'], '"Across" shows movement from one side to the other.'),
    k(2, 'Which word is a preposition?', 'between', ['because', 'although', 'and'], '"Between" shows place: it relates two things. The others are conjunctions.'),
    k(3, 'Choose the correct word: "She is afraid ___ spiders."', 'of', ['at', 'to', 'for'], '"Afraid of" is a fixed pair.'),
    k(3, 'Choose the correct word: "Mpho is good ___ maths."', 'at', ['to', 'of', 'by'], '"Good at" is a fixed pair.'),
    k(3, 'Choose the correct word: "I am interested ___ birds."', 'in', ['on', 'at', 'of'], '"Interested in" is a fixed pair.'),
    k(3, 'Choose the correct word: "I stayed inside ___ it was raining."', 'because', ['but', 'although', 'unless'], '"Because" gives the reason.'),
    k(3, 'Choose the correct word: "You may have tea ___ coffee."', 'or', ['because', 'but', 'so'], 'You can have one or the other, so "or" is needed.'),
    k(3, 'Which compound preposition fits? "The learners lined up ___ the classroom door."', 'in front of', ['because of', 'according to', 'instead of'], '"In front of" shows place.'),
    k(4, 'Choose the correct word or words: "We could not play outside ___ the rain."', 'because of', ['because', 'although', 'in front of'], '"Because of" is followed by a noun (the rain). "Because" needs a sentence.'),
    k(4, 'Choose the correct word: "___ it was cold, Lindiwe swam in the sea."', 'Although', ['Because', 'Therefore', 'Or'], '"Although" shows that swimming was surprising on a cold day.'),
    k(4, 'Choose the correct word: "Mrs Dube was proud ___ her class."', 'of', ['at', 'on', 'with'], '"Proud of" is a fixed pair.'),
    k(4, 'Which sentence uses a conjunction to show a contrast?', 'It was sunny, but the wind was cold.', ['It was sunny, and the wind was cold.', 'It was sunny, so the wind was cold.', 'It was sunny, or the wind was cold.'], '"But" shows two things that do not match: sun and cold wind.'),
    k(4, 'Which is the best way to join "Thabo studied hard. He passed."?', 'Thabo studied hard, so he passed.', ['Thabo studied hard, but he passed.', 'Thabo studied hard or he passed.', 'Thabo studied hard because he passed.'], '"So" shows that passing was the result of studying hard.'),
    k(5, 'The cat is under the table and the ball is on it. Which sentence is true?', 'The ball is above the cat.', ['The cat is above the ball.', 'The ball is under the cat.', 'The cat is on the ball.'], 'On the table means higher than something under it.'),
    k(5, 'In "Sipho sat on the wall because the grass was wet", which word is the preposition and which is the conjunction?', 'on is the preposition; because is the conjunction', ['because is the preposition; on is the conjunction', 'wall is the preposition; was is the conjunction', 'sat is the preposition; wet is the conjunction'], '"On" relates Sipho to the wall (place). "Because" joins the two parts of the sentence.'),
    k(5, 'Which sentence uses "although" correctly?', 'Although Lerato was frightened, she walked across the dark field.', ['Although Lerato was frightened but she walked across the dark field.', 'Although Lerato frightened, she walked across the dark field.', 'Although was Lerato frightened, she walked across the dark field.'], '"Although" does the work of contrast, so "but" is not needed. The verb "was" must follow Lerato.'),
    k(5, 'Which sentence is correct?', 'We were late because of the traffic.', ['We were late because the traffic.', 'We were late because of the traffic was heavy.', 'We were late although of the traffic.'], '"Because of" is followed by a noun (the traffic). With a sentence, we use "because".'),
  ],
};

// ───────────────────────── Unit 17: synonyms and antonyms ─────────────────────────

const HEAT_SVG = `
<path d="M20 160H380" stroke="#333" stroke-width="4" stroke-linecap="round"/>
<path d="M60 125Q200 35 340 125" fill="none" stroke="#d9822b" stroke-width="4" stroke-dasharray="9 7"/>
<polygon points="52,122 70,112 70,134" fill="#d9822b"/>
<polygon points="348,122 330,112 330,134" fill="#d9822b"/>
<circle cx="60" cy="160" r="24" fill="#3b6fb6" stroke="#333" stroke-width="2"/>
<circle cx="130" cy="160" r="24" fill="#6aa9e0" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="160" r="24" fill="#bfe3f7" stroke="#333" stroke-width="2"/>
<circle cx="270" cy="160" r="24" fill="#ffc48a" stroke="#333" stroke-width="2"/>
<circle cx="340" cy="160" r="24" fill="#e8665c" stroke="#333" stroke-width="2"/>
<path d="M60 195V240M130 195V225M200 195V212M270 195V225M340 195V240" stroke="#999" stroke-width="5" stroke-linecap="round"/>`;

const U17: Unit = {
  id: 'english-synonyms-antonyms',
  title: B('Sinonieme en antonieme', 'Synonyms and antonyms'),
  blurb: B('Woorde wat dieselfde beteken, woorde wat teenoorgesteld is, en die presiese woord vir elke geleentheid.', 'Words that mean the same, words that are opposites, and the exact word for every occasion.'),
  pic: 'thermometer',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Antonyms'),
    cap('L', 4, 2, 'Synonyms and antonyms'),
    cap('L', 5, 1, 'Synonyms and antonyms'),
    cap('L', 6, 1, 'Synonyms and antonyms'),
  ],
  pages: [
    pg(
      'Same meaning: synonyms',
      `Synonyms are words that have the same or almost the same meaning: big and large, begin and start, quick and fast.\n\nRarely do two words mean exactly the same. A synonym can be stronger or weaker, or can sound more polite or more casual. "Cross" and "furious" both mean angry, but furious is much stronger.\n\nA thesaurus is a book (or website) that lists synonyms.`,
      { pic: 'books' },
    ),
    pg(
      'Shades of meaning',
      `Look at the line of words about temperature. From the coldest to the hottest: freezing, cold, cool, warm, hot.\n\nFreezing, cold and cool are all synonyms of "cold", but each is a different shade. A winter morning on the Highveld might be freezing; a drink from the fridge is cold; a breeze in the evening is cool.\n\nThe words at opposite ends are antonyms: freezing and hot, cold and warm. Tap the dots.`,
      {
        diagram: dg(HEAT_SVG, [
          ['freezing', 60, 160, 'freezing', 'Extremely cold: below the temperature at which water turns to ice. A very strong word.'],
          ['cold', 130, 160, 'cold', 'A low temperature that makes you shiver. Stronger than cool.'],
          ['cool', 200, 160, 'cool', 'A little cold, and often pleasant. The mildest of the "cold" words.'],
          ['warm', 270, 160, 'warm', 'A pleasant, medium-high temperature. The mildest of the "hot" words.'],
          ['hot', 340, 160, 'hot', 'A high temperature, the opposite of cold.'],
          ['opposite', 200, 80, 'Antonyms', 'The dotted arch joins words that are opposites: freezing/hot and cold/warm.'],
        ]),
      },
    ),
    pg(
      'Opposites: antonyms',
      `Antonyms are words with opposite meanings: hot and cold, early and late, full and empty.\n\nSome antonyms are made with a prefix: happy, unhappy; possible, impossible; agree, disagree; polite, impolite.\n\nOther antonyms are separate words: hot, cold; brave, cowardly; polite, rude.\n\nBe careful: a word can have different antonyms with different meanings. "Light" is the opposite of heavy (a light bag) but also the opposite of dark (a light room).`,
      { pic: 'yin-yang' },
    ),
    pg(
      'Choose the exact word',
      `Good writers choose the word that gives the clearest picture.\n\n"The man walked." tells us little. Compare:\n• strolled (slowly, relaxed)\n• marched (with firm steps)\n• trudged (tired and heavy)\n• tiptoed (quietly)\n\nThe same is true of "said": whispered, shouted, muttered, announced, replied.\n\nWords like nice, good and big are weak. Replace them with pleasant, delicious, enormous.`,
      { pic: 'person-walking' },
    ),
    pg(
      'A plain paragraph made better',
      `Plain: "The big dog ran to the nice park. It said hello to a small boy, and the boy was happy."\n\nBetter: "The enormous dog bounded into the pleasant park. It greeted a tiny boy, and the boy was delighted."\n\nEvery new word means almost the same thing as the plain one, but each is more exact, and more interesting. Notice that the sense stays the same: that is why they are synonyms.`,
      { pic: 'dog' },
    ),
  ],
  asks: [
    k(1, 'Which word is a synonym of "big"?', 'large', ['tiny', 'thin', 'short'], 'Big and large mean almost the same.'),
    k(1, 'Which word is the antonym of "hot"?', 'cold', ['warm', 'boiling', 'sunny'], 'Cold is the true opposite of hot.'),
    k(1, 'Which pair are synonyms?', 'begin and start', ['hot and cold', 'above and below', 'happy and unhappy'], 'They have almost the same meaning.'),
    k(1, 'Which pair are antonyms?', 'early and late', ['big and large', 'quick and fast', 'tiny and small'], 'Early and late are opposites. The other pairs are synonyms.'),
    k(2, 'Which word is a synonym of "angry"?', 'cross', ['gentle', 'tired', 'calm'], 'Cross is a mild word for angry.'),
    k(2, 'Which word is the antonym of "brave"?', 'cowardly', ['bold and fearless', 'daring', 'strong'], 'A cowardly person has no courage: the opposite of brave.'),
    k(2, 'Which word is the antonym of "ancient"?', 'modern', ['old', 'antique', 'historic'], 'Ancient means very old; modern means new.'),
    k(2, 'Which word is a synonym of "begin"?', 'start', ['end', 'finish', 'stop'], 'Begin and start mean the same.'),
    k(2, 'Which word is a synonym of "tiny"?', 'little', ['enormous', 'loud', 'narrow'], 'Tiny and little both mean small.'),
    k(2, 'Which word is the antonym of "empty"?', 'full', ['hollow', 'bare', 'clean'], 'Full is the opposite of empty.'),
    k(3, 'Which word is an antonym of "happy" made by adding a prefix?', 'unhappy', ['sad', 'joyful', 'cheerful'], 'Adding un- to happy gives its opposite. "Sad" is a separate word.'),
    k(3, 'What is the antonym of "possible"?', 'impossible', ['unpossible', 'dispossible', 'nonpossible'], 'The prefix im- is used before the letter p.'),
    k(3, 'Which word does NOT belong with the others? "small, little, tiny, enormous"', 'enormous', ['small', 'little', 'tiny'], 'The first three mean small. Enormous means very large.'),
    k(3, 'Choose the best word: "The tired hikers ___ up the steep hill."', 'trudged', ['danced', 'skipped', 'raced'], '"Trudged" means walked slowly and heavily, as tired people do.'),
    k(3, 'Which word is a stronger synonym of "cold"?', 'freezing', ['slightly cool', 'a bit chilly', 'mild'], 'Freezing means extremely cold. Cool, chilly and mild are weaker.'),
    k(3, 'Which word is the antonym of "light" in "The bag is light"?', 'heavy', ['dark', 'bright', 'pale'], 'In this sentence, light refers to weight, so the opposite is heavy.'),
    k(4, 'Which word is the antonym of "light" in "The room is light"?', 'dark', ['heavy', 'soft', 'narrow'], 'Here light refers to brightness, so the opposite is dark.'),
    k(4, 'Choose the best word: "The tiny mouse ___ across the floor."', 'scurried', ['stomped', 'marched', 'strutted'], '"Scurried" means ran quickly with small steps, which suits a mouse.'),
    k(4, 'Which pair of antonyms is NOT made with a prefix?', 'hot, cold', ['legal, illegal', 'kind, unkind', 'agree, disagree'], 'Hot and cold are two different words. The other pairs add il-, un- and dis-.'),
    k(4, 'Choose the best word: "Don\'t wake the baby," she ___.', 'whispered', ['shouted', 'screamed loudly', 'roared'], 'We do not shout when we do not want to wake a baby.'),
    k(4, 'Which word could replace "nice" in "We had a nice day" without changing the sense?', 'pleasant', ['boring', 'miserable', 'stormy'], '"Pleasant" has almost the same meaning as nice.'),
    k(5, 'Gogo said the soup was hot. Sipho said it was scalding. Which statement is true?', 'Scalding is a stronger synonym of hot, but not exactly the same.', ['The words hot and scalding are antonyms of each other, with opposite meanings.', 'Hot and scalding mean exactly the same thing in English, with no difference.', 'Scalding is a weaker word than hot, so the soup was cooler than Gogo said.'], 'Scalding means so hot that it can burn. It is a stronger shade of meaning.'),
    k(5, 'Which word is an antonym of "polite" but NOT made by adding a prefix?', 'rude', ['impolite', 'unpolite', 'dispolite'], '"Impolite" is made with im-. "Rude" is a different word.'),
    k(5, 'Which list shows the three words from the weakest to the strongest?', 'cool, cold, freezing', ['freezing, cold, cool', 'cold, cool, freezing', 'cold, freezing, cool'], 'Cool is mild, cold is stronger and freezing is the most extreme.'),
    k(5, 'Choose the best word: "I won the race!" Naledi ___.', 'cheered', ['muttered', 'sighed', 'whispered'], 'Naledi is excited, so "cheered" fits. Muttering, sighing and whispering suit quiet or sad moods.'),
  ],
};

// ───────────────────────── Unit 18: dictionary, spelling and word division ─────────────────────────

const DICT_PAGE = (dx: number) => `
<rect x="${30 + dx}" y="60" width="50" height="9" rx="2" fill="#333"/><rect x="${86 + dx}" y="58" width="22" height="12" rx="6" fill="#f6b8c6"/>
<path d="M${30 + dx} 82H${178 + dx}M${30 + dx} 92H${150 + dx}" stroke="#aaa" stroke-width="4" stroke-linecap="round"/><path d="M${38 + dx} 104H${160 + dx}" stroke="#8ec9f0" stroke-width="4" stroke-linecap="round"/>
<rect x="${30 + dx}" y="122" width="62" height="9" rx="2" fill="#333"/><rect x="${98 + dx}" y="120" width="22" height="12" rx="6" fill="#c6eab5"/>
<path d="M${30 + dx} 144H${178 + dx}M${30 + dx} 154H${140 + dx}" stroke="#aaa" stroke-width="4" stroke-linecap="round"/><path d="M${38 + dx} 166H${150 + dx}" stroke="#8ec9f0" stroke-width="4" stroke-linecap="round"/>
<rect x="${30 + dx}" y="184" width="44" height="9" rx="2" fill="#333"/><rect x="${80 + dx}" y="182" width="22" height="12" rx="6" fill="#ffc48a"/>
<path d="M${30 + dx} 206H${178 + dx}M${30 + dx} 216H${155 + dx}" stroke="#aaa" stroke-width="4" stroke-linecap="round"/><path d="M${38 + dx} 228H${165 + dx}" stroke="#8ec9f0" stroke-width="4" stroke-linecap="round"/>`;

const DICT_SVG = `
<rect x="15" y="20" width="182" height="260" rx="6" fill="#fffdf5" stroke="#333" stroke-width="2"/>
<rect x="203" y="20" width="182" height="260" rx="6" fill="#fffdf5" stroke="#333" stroke-width="2"/>
<path d="M200 20V280" stroke="#333" stroke-width="3"/>
<rect x="30" y="30" width="50" height="12" rx="3" fill="#8e6fd1"/><rect x="132" y="30" width="50" height="12" rx="3" fill="#8e6fd1"/>
<rect x="218" y="30" width="50" height="12" rx="3" fill="#8e6fd1"/><rect x="320" y="30" width="50" height="12" rx="3" fill="#8e6fd1"/>
<path d="M30 48H182M218 48H370" stroke="#ccc" stroke-width="2"/>
${DICT_PAGE(0)}
${DICT_PAGE(188)}
<rect x="95" y="256" width="20" height="10" rx="3" fill="#bbb"/>`;

const U18: Unit = {
  id: 'english-dictionary-spelling',
  title: B('Woordeboek, spelling en woordverdeling', 'Dictionary, spelling and word division'),
  blurb: B('Vind enige woord in sekondes, deel dit reg op, en vermy die gewone spelfoute.', 'Find any word in seconds, divide it correctly and avoid the common spelling mistakes.'),
  pic: 'open-book',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Dictionary use'),
    cap('L', 4, 2, 'Word division'),
    cap('L', 4, 3, 'Abbreviations: acronyms, truncation and initialisation'),
    cap('L', 5, 0, 'Dictionary usage and vocabulary development'),
  ],
  pages: [
    pg(
      'Alphabetical order',
      `A dictionary lists words in alphabetical order: A, B, C ... Z.\n\nWhen two words start with the same letter, look at the second letter: "bat" comes before "bus" because a comes before u.\n\nIf the first two letters are also the same, look at the third: "plan" comes before "plum". "Brave" comes before "bread" because the third letters are a and e.\n\nKeep going until the letters differ: "bread" comes before "break" because d comes before k.`,
      { pic: 'input-latin-letters' },
    ),
    pg(
      'A dictionary page',
      `At the top of every dictionary page are two guide words: the first and the last headword on that page. If your word falls alphabetically between them, it is on this page.\n\nEach entry has:\n• the headword (in bold)\n• its word class: n. (noun), v. (verb), adj. (adjective), adv. (adverb)\n• the meaning(s)\n• an example sentence.\n\nTap the dots on the page.`,
      {
        diagram: dg(DICT_SVG, [
          ['guide', 55, 36, 'Guide words', 'The first and the last headword on the page. Here you check if your word is on this page.'],
          ['head', 55, 64, 'Headword', 'The word being explained, in bold, with the entries in alphabetical order.'],
          ['class', 97, 64, 'Word class', 'A short label: n. for noun, v. for verb, adj. for adjective, adv. for adverb.'],
          ['meaning', 104, 85, 'Meaning', 'What the word means. If there are several meanings, they are numbered.'],
          ['example', 99, 104, 'Example sentence', 'Shows the word used in a sentence, so you can see how to use it.'],
          ['pageno', 105, 261, 'Page number', 'Tells where you are in the book, handy when the index points to a page.'],
        ]),
      },
    ),
    pg(
      'Many meanings and word classes',
      `Many words have more than one meaning. Choose the meaning that fits the sentence.\n\nbank (n.) 1. a place where people keep money. 2. the land along the side of a river.\n\n"The fisherman sat on the bank of the river." Here meaning 2 fits.\n\nThe same spelling can belong to two word classes: "a walk" (n.) and "to walk" (v.). The dictionary shows each class separately.`,
      { pic: 'fishing-pole' },
    ),
    pg(
      'Syllables and word division',
      `A syllable is a beat in a word, with one vowel sound: el-e-phant has three syllables.\n\nWe can divide a long word with a hyphen at the end of a line. Rules:\n• Divide only between syllables: im-por-tant.\n• Never leave one letter alone: not "i-mportant".\n• Never divide a one-syllable word: school, grass, thought.\n\nIf the word does not fit, move the whole word to the next line.`,
      { pic: 'scissors' },
    ),
    pg(
      'Short forms',
      `We shorten some words in writing:\n• Abbreviations: Mr (Mister), Dr (Doctor), etc. (and so on)\n• Acronyms are said as a word: NASA, UNICEF.\n• Initialisms are said letter by letter: SA, ATM.\n• Truncations (clipped words): phone (telephone), photo (photograph), maths (mathematics).\n\nA short form saves time and space, but use the full word in careful writing.`,
      { pic: 'rocket' },
    ),
    pg(
      'Spelling rules',
      `Some rules help with spelling:\n• i before e, except after c: believe, but receive.\n• Double the last letter of a short word before -ing or -ed: run, running; stop, stopped.\n• Drop a silent e before -ing: hope, hoping.\n• Change y to i after a consonant, then add -es: baby, babies; carry, carries.\n• Some letters are silent: knee, write, lamb, honest.\n\nThere are exceptions (weird, science), so check a dictionary when unsure.`,
      { pic: 'pencil' },
    ),
  ],
  asks: [
    k(1, 'Which word comes first in alphabetical order: banana, apple, cherry, date?', 'apple', ['banana', 'cherry', 'date'], 'A comes before B, C and D.'),
    k(1, 'Under which letter of the dictionary would you find "kraal"?', 'K', ['C', 'R', 'L'], 'Words are listed by their first letter.'),
    k(1, 'What are guide words?', 'The first and last headword on a dictionary page', ['Words that rhyme with the headword at the top', 'The two words that explain what the headword means', 'The words that are used in the example sentence'], 'They show the range of words on that page.'),
    k(1, 'What does "n." mean in a dictionary entry?', 'noun', ['number', 'negative', 'name'], 'n. is the short form for noun.'),
    k(2, 'Which list is in correct alphabetical order?', 'cat, cow, cup, curl', ['cow, cat, cup, curl', 'cat, cup, cow, curl', 'curl, cup, cow, cat'], 'Look at the second letter (a, o, u), then the third letter for cup and curl (p comes before r).'),
    k(2, 'The guide words are "mango – melon". Which word is on that page?', 'market', ['lemon', 'mouse', 'monkey'], '"Market" comes after mango and before melon. The others fall outside.'),
    k(2, 'What is the headword of an entry?', 'The word being explained, printed in bold', ['The last word of the meaning that is given', 'The example sentence that shows the word in use', 'The page number printed at the top of the page'], 'The headword is the entry\'s main word.'),
    k(2, 'How many syllables does "elephant" have?', 'Three', ['Two', 'Four', 'Five or six'], 'el-e-phant: three beats.'),
    k(2, 'What is the short form of "Mister"?', 'Mr', ['Mt', 'Ms', 'Mst'], 'Mr is the abbreviation. Ms and Mt are other words.'),
    k(2, 'Which letter is silent in "lamb"?', 'b', ['l', 'a', 'm'], 'We say "lam" without the b.'),
    k(3, 'Which word comes LAST in alphabetical order: plate, play, plane, plant?', 'play', ['plane', 'plant', 'plate'], 'The first three letters are the same (pla), so look at the fourth: n, n, t, y. The order is plane, plant, plate, play.'),
    k(3, 'A dictionary says: bank (n.) 1. a place where money is kept. 2. the land beside a river. Which meaning fits "We had a picnic on the bank of the Vaal"?', 'Meaning 2', ['Meaning 1', 'Both meanings equally', 'Neither meaning'], 'A picnic by the river happens on the land beside it.'),
    k(3, 'Which is a correct way to divide "important" at the end of a line?', 'im-por-tant', ['impo-rtant', 'i-mpor-tant', 'importa-nt'], 'We divide between syllables, and never leave one letter alone.'),
    k(3, 'Which word should NOT be divided at the end of a line?', 'school', ['children', 'holiday', 'umbrella'], '"School" has only one syllable, so it cannot be divided.'),
    k(3, 'What is the plural of "baby"?', 'babies', ['babys', 'babyes', 'babeys'], 'A consonant plus y becomes ies.'),
    k(3, 'Add -ing to "hope".', 'hoping', ['hopeing', 'hopping', 'hoppeing'], 'We drop the silent e before -ing. "Hopping" comes from hop.'),
    k(4, 'Which word is spelled correctly?', 'receive', ['recieve', 'receeve', 'receve'], '"I before e, except after c": receive.'),
    k(4, 'NASA, said as one word "NAH-suh", is a(n) ...', 'acronym', ['truncation', 'contraction', 'compound word'], 'An acronym is made from initial letters and said as a word.'),
    k(4, 'Which is a clipped form (truncation) of "photograph"?', 'photo', ['phot.', 'pgh', 'phgr'], 'We cut the word short: photograph becomes photo.'),
    k(4, 'A dictionary says: stride (v.) to walk with long steps. What word class is "stride"?', 'verb', ['noun', 'adjective', 'adverb'], 'The label v. means verb.'),
    k(4, 'Which is the correct -ing form of "run"?', 'running', ['runing', 'runnning', 'runneing'], 'A short word with one vowel before the last consonant doubles that consonant.'),
    k(5, 'Which list is in correct alphabetical order?', 'brave, bread, break, brick', ['bread, brave, break, brick', 'brave, break, bread, brick', 'brick, break, bread, brave'], 'brave (v) before bread and break (e); bread before break (d before k); brick has i.'),
    k(5, 'The guide words on a page are "fence – fish". Which word would be on this page?', 'field', ['fan, which comes before fence', 'flag, which comes after fish', 'fork, which comes after fish'], '"Field" sits between fence and fish. "Fan" comes before; "flag" and "fork" come after.'),
    k(5, 'Which pair correctly shows an acronym and an initialism?', 'NASA (acronym) and ATM (initialism)', ['NASA (initialism) and ATM (acronym)', 'NASA and ATM are both truncations', 'NASA and ATM are both contractions'], 'NASA is said as a word; ATM is said letter by letter.'),
    k(5, 'Which word is divided correctly into syllables?', 'pen-guin', ['peng-uin', 'pe-nguin', 'pengu-in'], 'Penguin has two syllables, pen and guin.'),
  ],
};

// ───────────────────────── Unit 19: punctuation ─────────────────────────

const TOOLS_SVG = `
<rect x="20" y="25" width="360" height="250" rx="18" fill="#ffe9b3" stroke="#333" stroke-width="3"/>
<g fill="#fff" stroke="#333" stroke-width="2"><rect x="38" y="48" width="104" height="100" rx="10"/><rect x="148" y="48" width="104" height="100" rx="10"/><rect x="258" y="48" width="104" height="100" rx="10"/><rect x="38" y="156" width="104" height="100" rx="10"/><rect x="148" y="156" width="104" height="100" rx="10"/><rect x="258" y="156" width="104" height="100" rx="10"/></g>
<g fill="#333" stroke="#333" stroke-width="3" stroke-linecap="round">
<circle cx="90" cy="108" r="8"/><path d="M92 116Q92 130 80 140" fill="none" stroke-width="5"/>
<circle cx="200" cy="82" r="8"/><circle cx="200" cy="118" r="8"/>
<circle cx="310" cy="82" r="8"/><circle cx="310" cy="112" r="8"/><path d="M312 120Q312 134 300 142" fill="none" stroke-width="5"/>
<circle cx="90" cy="186" r="8"/><path d="M92 194Q92 208 80 218" fill="none" stroke-width="5"/>
<circle cx="172" cy="216" r="7"/><circle cx="200" cy="216" r="7"/><circle cx="228" cy="216" r="7"/>
<path d="M286 208H334" fill="none" stroke-width="9"/>
</g>`;

const U19: Unit = {
  id: 'english-punctuation',
  title: B('Leestekens: komma, dubbelpunt, kommapunt', 'Commas, colons, semicolons and more'),
  blurb: B('Klein merke wat die betekenis van ŉ sin verander.', 'Tiny marks that change the meaning of a sentence.'),
  pic: 'memo',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Punctuation: comma, colon and semi-colon'),
    cap('L', 6, 3, 'Commas'),
    cap('L', 6, 4, 'Colon, semi-colon and contraction'),
  ],
  pages: [
    pg(
      'The comma',
      `A comma tells the reader to pause. Use it:\n• between items in a list: "We bought apples, oranges and pears."\n• after an introductory word or phrase: "First, wash your hands." "However, the rain stopped."\n• before or after the words of a speaker: Mama said, "Supper is ready."\n• around extra information: "My bag, which is red, is lost."\n• when you speak to someone: "Thandi, come here!"\n\nDo not put a comma between the subject and its verb.`,
      { pic: 'speech-balloon' },
    ),
    pg(
      'The colon and the semicolon',
      `A colon (:) introduces something: a list or an explanation. "Pack these things: a towel, sunscreen and a hat." The part before the colon is a complete statement.\n\nA semicolon (;) joins two complete sentences that are closely linked in meaning, instead of using a full stop: "It was late; the shops were closed."\n\nBoth parts around a semicolon must be able to stand alone as sentences.`,
      { pic: 'memo' },
    ),
    pg(
      'The apostrophe',
      `An apostrophe (') has two jobs.\n\n1. It shows letters left out in a contraction: don't (do not), it's (it is), we're (we are), can't (cannot).\n\n2. It shows who owns something: Thandi's book (one owner); the girls' bags (several owners); the children's toys (children is already plural, so add 's).\n\nIts (no apostrophe) means belonging to it: "The dog wagged its tail." It's means it is. Plurals never take an apostrophe: tomatoes, not tomatoe's.`,
      { pic: 'dog' },
    ),
    pg(
      'The punctuation toolbox',
      `More marks to know:\n• Hyphen (-) joins words or parts of words: well-known, twenty-one.\n• Ellipsis (...) shows a pause, suspense or words left out: "Then the lights went out..."\n• Brackets ( ) hold extra information: "Cape Town (the Mother City) is beautiful."\n\nTap the tools in the box.`,
      {
        diagram: dg(TOOLS_SVG, [
          ['comma', 90, 112, 'Comma (,)', 'A short pause: in lists, after opening words, around extra information and before speech.'],
          ['colon', 200, 100, 'Colon (:)', 'Introduces a list or an explanation after a complete statement.'],
          ['semi', 310, 112, 'Semicolon (;)', 'Joins two complete, closely related sentences. Stronger than a comma, weaker than a full stop.'],
          ['apos', 90, 200, 'Apostrophe (\')', 'Shows missing letters (don\'t) or ownership (Thandi\'s book).'],
          ['ellipsis', 200, 216, 'Ellipsis (...)', 'Three dots for a pause, for suspense or for words left out.'],
          ['hyphen', 310, 208, 'Hyphen (-)', 'Joins words or parts of words: well-known, twenty-one.'],
        ]),
      },
    ),
    pg(
      'Fix the note',
      `Thabo found this note on the fridge with no punctuation:\n\nMum said we need bread milk eggs and cheese dont forget the money\n\nThe correct version:\n\nMum said, "We need bread, milk, eggs and cheese. Don't forget the money."\n\nCommas separate the list. A comma follows "said" before the speech. Quotation marks surround the words spoken. The apostrophe in Don't shows missing letters, and full stops end the sentences.`,
      { pic: 'pencil' },
    ),
  ],
  asks: [
    k(1, 'Which punctuation mark shows the missing letters in "don\'t"?', 'The apostrophe', ['The comma, a little curved mark', 'The hyphen, a short straight line', 'The colon, which has two dots'], 'An apostrophe replaces the o in do not.'),
    k(1, 'Which sentence is punctuated correctly?', 'We bought apples, oranges and pears.', ['We bought, apples oranges and pears.', 'We bought apples oranges, and pears.', 'We, bought apples oranges and pears.'], 'Items in a list are separated by commas.'),
    k(1, 'Which mark most often introduces a list after a complete statement?', 'The colon', ['The hyphen', 'The apostrophe', 'The question mark'], '"You need three things: a bowl, a spoon and a cup."'),
    k(1, 'What do the three dots (...) show?', 'A pause, or words left out', ['A question that is being asked', 'A list of items in a row', 'The ownership of something'], 'An ellipsis shows a pause or suspense.'),
    k(2, 'What does the apostrophe show in "Thandi\'s book"?', 'The book belongs to Thandi', ['Letters have been left out of the name', 'There are many girls called Thandi', 'The words of the book are a quotation'], 'An apostrophe plus s shows ownership.'),
    k(2, 'What is the contraction of "do not"?', 'don\'t', ['do\'nt', 'dont\'', 'd\'ont'], 'The apostrophe goes where the o is missing.'),
    k(2, 'Which sentence is correct?', 'First, wash your hands.', ['First wash, your hands.', 'First wash your, hands.', 'First wash your hands,.'], 'A comma follows an introductory word.'),
    k(2, 'Which sentence is punctuated correctly?', 'Mama said, "Supper is ready."', ['Mama said, "supper is ready."', 'Mama said "Supper is ready".', 'Mama said, "Supper is ready'], 'A comma comes after "said", and quotation marks surround the spoken words. The spoken sentence starts with a capital and its full stop goes inside the marks.'),
    k(2, 'What does a semicolon join?', 'Two complete, closely linked sentences', ['A list item and the name of a person', 'A question and the answer to that question', 'A name and a number in a short list'], 'Each side of a semicolon should be able to stand alone.'),
    k(2, 'Which mark joins the parts of "well-known"?', 'The hyphen', ['The colon', 'The comma', 'The apostrophe'], 'A hyphen (-) joins words.'),
    k(3, 'Which sentence uses a colon correctly?', 'Pack these: a towel, sunscreen and a hat.', ['Pack: these a towel, sunscreen and a hat.', 'Pack these a towel: sunscreen and a hat.', 'Pack these a towel, sunscreen: and a hat.'], 'The colon follows a complete statement and introduces the list.'),
    k(3, 'Which sentence uses a semicolon correctly?', 'It was late; the shops were already closed.', ['It was; late the shops were already closed.', 'It was late, the shops; were closed.', 'It was late the shops were already; closed.'], 'Both sides are complete sentences about the same idea.'),
    k(3, 'Which phrase means that the bags belong to SEVERAL girls?', 'the girls\' bags', ['the girl\'s bags', 'the girls bag\'s', 'the girls\'s bags'], 'For a regular plural ending in s, the apostrophe goes after the s.'),
    k(3, 'Choose the correct word: "The dog wagged ___ tail."', 'its', ['it\'s', 'its\'', 'it is\''], '"Its" without an apostrophe means belonging to it.'),
    k(3, 'Choose the correct word: "___ going to rain."', 'It\'s', ['Its', 'Its\'', 'It\'ss'], 'Here we need it is, so it\'s.'),
    k(3, 'What do brackets show in "Cape Town (the Mother City) is beautiful"?', 'Extra information', ['A question', 'The words of a speaker', 'A list'], 'Brackets hold extra information that could be left out.'),
    k(4, 'Which sentence has a comma in the WRONG place?', 'Sipho, is my friend.', ['My bag, which is red, is lost.', 'Yesterday, we went to Kimberley.', 'Thandi, come here!'], 'You must not put a comma between the subject and its verb.'),
    k(4, 'Which sentence has the apostrophe in the wrong place?', 'The tomatoe\'s are ripe.', ['The cat\'s tail is long.', 'We\'re late.', 'Thabo\'s shoes are muddy.'], 'Plurals do not take an apostrophe. It should be "The tomatoes are ripe."'),
    k(4, 'Choose the correct mark: "Naledi packed the following ___ a torch, a map and water."', 'a colon', ['a semicolon', 'a comma', 'an apostrophe'], 'A colon introduces a list after a complete statement.'),
    k(4, 'What does "..." do in "Then the lights went out..."?', 'It builds suspense', ['It shows a list', 'It shows ownership', 'It shows missing letters'], 'The ellipsis creates a pause and a sense of waiting.'),
    k(4, 'Which sentence has all its punctuation correct?', '"Please sit down," said Mrs Naidoo.', ['"Please sit down" said, Mrs Naidoo.', '"Please sit down." said Mrs Naidoo.', 'Please sit down," said Mrs Naidoo.'], 'The comma goes before the closing quotation mark, and both marks are needed.'),
    k(5, 'Which is the correctly punctuated version of: Mum said we need bread milk eggs and cheese dont forget the money', 'Mum said, "We need bread, milk, eggs and cheese. Don\'t forget the money."', ['Mum said, "We need bread, milk, eggs and cheese. Dont forget the money."', 'Mum said "We need bread milk, eggs and cheese. Don\'t forget the money."', 'Mum said, "We need bread, milk, eggs and cheese, Don\'t forget the money."'], 'It needs commas in the list, a comma after said, a full stop and an apostrophe in Don\'t.'),
    k(5, 'Which sentence is correctly punctuated?', 'It\'s a lovely day, isn\'t it?', ['Its a lovely day, is\'nt it?', 'It\'s a lovely day isnt it?', 'Its\' a lovely day, isn\'t it.'], 'It is becomes it\'s, is not becomes isn\'t, and a question needs a question mark.'),
    k(5, 'Several boys share one room, and the children\'s toys are there. Which sentence is correct?', 'The children\'s toys were in the boys\' room.', ['The childrens\' toys were in the boys room.', 'The children\'s toys were in the boy\'s room.', 'The children\'s toy\'s were in the boys room.'], 'Children is already a plural, so it takes \'s. Boys ends in s, so the apostrophe comes after it.'),
  ],
};

// ───────────────────────── Unit 20: idioms and proverbs ─────────────────────────

const FLIP_SVG = `
<rect x="20" y="40" width="170" height="220" rx="14" fill="#eaf6ff" stroke="#333" stroke-width="2.5"/>
<rect x="210" y="40" width="170" height="220" rx="14" fill="#fff3d6" stroke="#333" stroke-width="2.5"/>
<g fill="#fff" stroke="#333" stroke-width="2"><ellipse cx="85" cy="88" rx="30" ry="18"/><ellipse cx="115" cy="82" rx="32" ry="20"/><ellipse cx="105" cy="96" rx="40" ry="16"/></g>
<g stroke="#333" stroke-width="2"><circle cx="70" cy="172" r="14" fill="#f4a259"/><polygon points="58,164 60,148 70,160" fill="#f4a259"/><polygon points="82,164 80,148 70,160" fill="#f4a259"/></g>
<g stroke="#333" stroke-width="2"><circle cx="130" cy="210" r="15" fill="#c9a27a"/><ellipse cx="115" cy="206" rx="6" ry="12" fill="#8c6a43"/><ellipse cx="145" cy="206" rx="6" ry="12" fill="#8c6a43"/></g>
<circle cx="66" cy="170" r="2" fill="#333"/><circle cx="76" cy="170" r="2" fill="#333"/><circle cx="125" cy="209" r="2" fill="#333"/><circle cx="136" cy="209" r="2" fill="#333"/>
<g fill="#b8c4d0" stroke="#333" stroke-width="2"><ellipse cx="275" cy="88" rx="30" ry="18"/><ellipse cx="305" cy="82" rx="32" ry="20"/><ellipse cx="295" cy="96" rx="40" ry="16"/></g>
<path d="M250 118L244 146M268 118L262 146M286 118L280 146M304 118L298 146M322 118L316 146M340 118L334 146M259 158L253 186M277 158L271 186M295 158L289 186M313 158L307 186M331 158L325 186" stroke="#3b82c4" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="295" cy="238" rx="55" ry="9" fill="#8ec9f0" stroke="#333" stroke-width="2"/>
<circle cx="200" cy="150" r="17" fill="#d9822b" stroke="#333" stroke-width="2"/>
<path d="M192 144H208M192 156H208" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;

const U20: Unit = {
  id: 'english-idioms-proverbs',
  title: B('Idiome en spreekwoorde', 'Idioms and proverbs'),
  blurb: B('Wanneer reën katte en honde, en waarom moet jy nooit die boontjies mors nie?', 'When do cats and dogs fall from the sky, and why must you never spill the beans?'),
  pic: 'speech-balloon',
  ages: ['6-8', '9-11'],
  caps: [
    cap('L', 4, 1, 'Idioms and proverbs'),
    cap('L', 4, 2, 'Idioms and proverbs'),
    cap('L', 5, 1, 'Idioms and proverbs'),
    cap('L', 6, 1, 'Idioms and proverbs'),
  ],
  pages: [
    pg(
      'Words that mean something else',
      `An idiom is a phrase whose meaning is different from the meanings of the separate words. If you took it word for word (literally), it would make no sense.\n\n"It is raining cats and dogs" does not mean that animals fall from the sky. It means it is raining very hard.\n\nThe real meaning is called the figurative meaning. We learn idioms as whole phrases, and we cannot change their words: "a piece of cake", never "a slice of cake" if we mean "very easy".`,
      { pic: 'thinking-face' },
    ),
    pg(
      'Literal and figurative',
      `Look at the two cards. The left card shows the words taken literally: cats and dogs falling from a cloud. The right card shows what the idiom really means: heavy rain.\n\nWhen you meet a phrase that does not make sense, ask: "Is it an idiom?" Use the rest of the sentence to work out its meaning. Tap the dots.`,
      {
        diagram: dg(FLIP_SVG, [
          ['cat', 70, 172, 'The cat', 'In the literal picture, a cat falls from the cloud. This cannot really happen.'],
          ['dog', 130, 210, 'The dog', 'The dog is also falling. A literal reading makes no sense, which is the sign of an idiom.'],
          ['link', 200, 150, 'Same phrase, two meanings', 'The same words can be read literally (left) or figuratively (right). The idiom means the right card.'],
          ['rain', 295, 150, 'The real meaning', 'Heavy rain: the idiom "raining cats and dogs" means it is raining very hard.'],
          ['puddle', 295, 238, 'A big puddle', 'A sign that it has rained hard: the idiom is about heavy rain.'],
        ]),
      },
    ),
    pg(
      'Eight idioms',
      `• a piece of cake: very easy\n• spill the beans: tell a secret\n• break the ice: make people feel at ease, so that they start talking\n• under the weather: feeling ill\n• hold your horses: wait, be patient\n• cost an arm and a leg: be very expensive\n• once in a blue moon: very rarely\n• raining cats and dogs: raining very hard\n\n"The maths test was a piece of cake, and I finished early."`,
      { pic: 'shortcake' },
    ),
    pg(
      'Proverbs',
      `A proverb is a short, well-known saying that gives advice or wisdom.\n• Actions speak louder than words: what you do matters more than what you say.\n• A stitch in time saves nine: fix a small problem now, before it becomes big.\n• Rome was not built in a day: big things take time.\n• Many hands make light work: a job is easier when people share it.\n• Look before you leap: think before you act.\n\nProverbs from Africa: "A person is a person through other people" (Ubuntu). "If you want to go fast, go alone; if you want to go far, go together."`,
      { pic: 'scroll' },
    ),
    pg(
      'Mr Literal',
      `Sipho's little sister Anele takes everything literally.\n\n"Anele, hold your horses!" said Sipho. Anele looked around. "We don't have any horses," she said.\n\n"Don't spill the beans about the party," Sipho whispered. Anele carried the tin of beans carefully into the kitchen and put it on the shelf. "I will never spill them," she promised.\n\nSipho laughed. "It means do not tell the secret!" Anele laughed too. "Oh! I'll keep it a secret then," she said.`,
      { pic: 'beans' },
    ),
  ],
  asks: [
    k(1, 'What does "It is raining cats and dogs" mean?', 'It is raining very hard', ['Cats and dogs are falling from the sky', 'The weather is warm', 'The pets are afraid of thunder'], 'It is an idiom for heavy rain.'),
    k(1, 'What does "a piece of cake" mean?', 'Very easy', ['Very tasty', 'A small party', 'Very sweet'], 'Something easy is "a piece of cake".'),
    k(1, 'What does "spill the beans" mean?', 'Tell a secret', ['Drop a plate of food', 'Cook the supper tonight', 'Make a mess in the kitchen'], 'To spill the beans is to reveal something that was secret.'),
    k(1, 'What is an idiom?', 'A phrase whose meaning differs from its words', ['A word that has the opposite meaning to another word', 'A very long word that is hard to say or spell', 'A rule of spelling that we must all learn by heart'], 'Idioms have a figurative meaning.'),
    k(2, 'What does "break the ice" mean?', 'Help people to start talking and relax', ['Break a layer of ice on a pond', 'Become very cold after standing in the snow', 'End a friendship after a big argument at school'], 'Breaking the ice makes an awkward situation friendlier.'),
    k(2, 'What does "I am feeling under the weather" mean?', 'I am feeling ill', ['I am standing outside', 'I am very happy', 'I am afraid of storms'], 'Under the weather means unwell.'),
    k(2, 'What does "Hold your horses!" mean?', 'Wait and be patient', ['Ride your horse faster', 'Catch the animals that ran off', 'Be quiet and do not say a word'], 'It asks someone to slow down and wait.'),
    k(2, 'Complete the proverb: "Actions speak louder than ___."', 'words', ['voices', 'noise', 'shouts'], 'What you do matters more than what you say.'),
    k(2, 'Complete the proverb: "A stitch in time saves ___."', 'nine', ['ten', 'seven', 'three'], 'A small repair early prevents a bigger one later.'),
    k(2, 'Complete the proverb: "Rome was not built in a ___."', 'day', ['year', 'week', 'minute'], 'Great things take a long time.'),
    k(3, 'Which situation matches "Many hands make light work"?', 'The whole class cleans the hall and it is done in ten minutes.', ['One boy cleans the hall alone and it takes him the whole day long.', 'A girl loses her bag.', 'The hall is very old and the roof leaks every time that it rains.'], 'Sharing the job makes it quick and easy.'),
    k(3, 'What does "It cost an arm and a leg" mean?', 'It was very expensive', ['It caused a big accident', 'It was very cheap', 'It was hard to find'], 'The idiom is about a high price.'),
    k(3, 'What does "once in a blue moon" mean?', 'Very rarely', ['Every night', 'At midnight', 'On a cold evening'], 'A blue moon does not happen often.'),
    k(3, 'What advice does "Look before you leap" give?', 'Think about what may happen before you act', ['Always jump quickly into every new thing you do', 'Learn to swim before you go to the dam to play', 'Watch the clouds'], 'It warns us not to act without thinking.'),
    k(3, 'In which sentence is the idiom used figuratively?', 'The test was a piece of cake, and I finished in ten minutes.', ['Gogo baked a piece of cake for tea, and we ate it in the lounge.', 'He dropped the cake on the floor, and the dog ran over to it.', 'The cake was in the oven, and the whole house smelled of it.'], '"A piece of cake" here means very easy. In the others, it is a real cake.'),
    k(3, 'Which proverb says that big jobs take time?', 'Rome was not built in a day.', ['Actions speak louder than words.', 'Look before you leap.', 'Many hands make light work.'], 'Large achievements need time.'),
    k(4, 'Lerato said, "I am feeling under the weather, so I will stay home." Why is Lerato staying home?', 'She is ill', ['It is raining', 'She wants to study the weather', 'She lost her umbrella'], 'Under the weather means unwell.'),
    k(4, 'Which sentence is NOT an idiom?', 'The sky is covered with grey clouds.', ['It is raining cats and dogs outside.', 'The sum was a piece of cake for me.', 'Please do not spill the beans to her.'], 'This sentence means exactly what it says.'),
    k(4, 'Which is the correct idiom for "very easy"?', 'a piece of cake', ['a slice of bread', 'a bit of pie', 'a lump of sugar'], 'Idioms are fixed: we cannot change their words.'),
    k(4, 'What does the saying "A person is a person through other people" teach?', 'We depend on and care for one another', ['People should live alone, far from others', 'Only the members of your own family matter', 'Strong people never need any help from others'], 'This is the idea behind Ubuntu.'),
    k(4, 'What does "If you want to go fast, go alone; if you want to go far, go together" mean?', 'Working together helps you to go further in the end', ['It is always better to work alone on every kind of job', 'Only walking is good for travelling long distances in life', 'You should always take a bus when you want to travel far'], 'Going alone may be quicker, but shared effort carries us further.'),
    k(5, 'Anele carried a tin of beans to the kitchen when Sipho said, "Don\'t spill the beans." Why is this funny?', 'She took the idiom literally', ['Sipho spilled the beans', 'The party was cancelled', 'Anele did not know about the party'], 'Anele thought the words were about real beans.'),
    k(5, 'Nomsa studied a little every day for a month and passed her exam. Which proverb fits best?', 'Rome was not built in a day.', ['Actions speak louder than words.', 'Look before you leap.', 'Many hands make light work.'], 'Success comes from steady work over time.'),
    k(5, 'Mum said, "Fix that small tear now, or it will become a big hole." Which proverb is she using?', 'A stitch in time saves nine.', ['Rome was not built in a day.', 'Many hands make light work.', 'Actions speak louder than words.'], 'A small repair now prevents a bigger problem later.'),
  ],
};

export const UNITS_ENGLISH2: Unit[] = [U11, U12, U13, U14, U15, U16, U17, U18, U19, U20];
