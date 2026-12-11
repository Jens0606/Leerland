// Deep course "english", coverage units 6–10 (kinds of poems and four reading-practice units with original passages).
// The lesson language is English only (same text in `af` and `en`).
import { B, type Unit } from './kit';
import { cap, dg, k, pg, S } from './english-helpers';

// ───────────────────────── 6: kinds of poems ─────────────────────────

const POEMS = `
<rect x="20" y="20" width="170" height="125" rx="12" fill="#ffe3a3" ${S}/>
<rect x="210" y="20" width="170" height="125" rx="12" fill="#cfe8f7" ${S}/>
<rect x="20" y="160" width="170" height="125" rx="12" fill="#d5ecc2" ${S}/>
<rect x="210" y="160" width="170" height="125" rx="12" fill="#f6c6d4" ${S}/>
<path d="M45 50 h120 M45 70 h120 M45 90 h80 M45 110 h100" fill="none" ${S}/>
<path d="M235 60 h60 M235 85 h120 M235 110 h70" fill="none" ${S}/>
<path d="M45 195 h120 M45 215 h90 M45 235 h120 M45 255 h60" fill="none" ${S}/>
<path d="M300 190 L340 250 L260 250 Z" fill="#fff" ${S}/>
`;

const U6: Unit = {
  id: 'english-poem-kinds',
  title: B('Soorte gedigte', 'Kinds of poems: limerick, haiku, acrostic and praise poems'),
  blurb: B('Elke gedigvorm het sy eie reëls en sy eie slim truuks.', 'Every kind of poem has its own shape and its own tricks: meet five of them.'),
  pic: 'musical-note',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 1, 'Poetry: reading and writing a simple poem or song'),
    cap('W', 4, 3, 'Writing a poem'),
    cap('R', 5, 0, 'Poetry: imagery, word choice, rhythm and rhyme'),
    cap('W', 6, 4, 'Writing a poem and responding critically'),
  ],
  pages: [
    pg(
      'Free verse and rhyming poems',
      `Poems come in many shapes. Some rhyme and have a steady rhythm. Others, called free verse, do not rhyme and have no fixed pattern: the poet decides where each line ends.\n\nFree verse example:\n\nThe taxi hoots.\nSomeone laughs at the window.\nA small hand waves goodbye\nand the road swallows the sound.\n\nIn free verse, the line breaks, the words and the pictures they paint do the work that rhyme does elsewhere. Read it aloud and listen to where you pause.`,
      {
        pic: 'musical-note',
        diagram: dg(POEMS, [
          ['free', 105, 80, 'Free verse', 'No rhyme or fixed pattern. Line breaks and pictures give it shape.'],
          ['rhyme', 295, 80, 'Rhyming poem', 'Lines end in the same sound, in a pattern such as AABB or ABAB.'],
          ['acro', 105, 225, 'Acrostic', 'The first letters of the lines spell a word down the side.'],
          ['shape', 300, 220, 'Shape poem', 'The words are arranged to make the shape of the thing described.'],
        ]),
      },
    ),
    pg(
      'Acrostics and shape poems',
      `An acrostic poem uses the letters of a word as the first letter of each line, read downwards:\n\nShining over the hills,\nUp before the farm wakes,\nNever tired.\n\nThe first letters spell SUN, the subject. Each line says something about it.\n\nA shape poem (concrete poem) arranges its words in the shape of the subject: a poem about a snake may twist across the page, a poem about rain may fall down it in drops. The look of the poem adds to its meaning.`,
      { pic: 'sun' },
    ),
    pg(
      'Limericks and haiku',
      `A limerick is a short, funny poem of five lines. Lines 1, 2 and 5 rhyme with each other (A), and lines 3 and 4 are shorter and rhyme with each other (B). The pattern is AABBA.\n\nA baboon who lived near Hout Bay\nSnatched sandwiches every day.\nHe sat in a tree\nWith a grin, full of glee,\nAnd the picnickers sadly walked away.\n\nA haiku is a short poem about nature or a moment, in three lines of 5, 7 and 5 syllables:\n\nDry Karoo at dawn\nOne small cloud above the hill\nThe first drops of rain`,
      { pic: 'cloud-with-rain', fun: 'Haiku come from Japan and are often only about a single moment, like the sound of one raindrop.' },
    ),
    pg(
      'Praise poems and songs',
      `In many South African communities, the praise poem is a very old art. In isiZulu and isiXhosa it is called izibongo, and the poet is an imbongi. A praise poem names the good qualities of a person, a leader or even an animal, using strong pictures, exaggeration, repetition and titles (epithets).\n\nA modern example:\n\nThando, the runner!\nFast one, who leaves the taxis behind,\nLightning in the soles of her shoes,\nDaughter of the dusty road,\nPride of her mother's house!\n\nSongs and chants also use repeated lines and a strong beat, so that many people can join in.`,
      { pic: 'drum' },
    ),
    pg(
      'How to read a poem closely',
      `When you read a poem, ask these questions.\n\n1. What is it about? (the literal meaning)\n2. What pictures (imagery) do the words create? Is there a simile, metaphor or personification?\n3. Why did the poet choose these words? (word choice: "crept" is quieter than "walked")\n4. What is the mood? How does it make you feel?\n5. What sounds are used (rhyme, rhythm, repetition, alliteration)?\n\nTry it on:\n\nThe night walks slowly down the street,\nswitching off the lamps one by one.\n\nThe night is personified: it walks and switches off lamps, so we picture a gentle, quiet change.`,
      { pic: 'crescent-moon' },
    ),
  ],
  asks: [
    k(1, 'What is a poem that has no rhyme and no fixed pattern called?', 'Free verse', ['A limerick', 'A haiku', 'An acrostic'], 'Free verse lets the poet choose line lengths and does not need rhyme.'),
    k(1, 'In an acrostic poem, the first letters of the lines...', 'spell a word when read downwards', ['rhyme with each other at the end', 'must all be the same letter', 'are written in capital letters only'], 'The first letters make the subject word.'),
    k(1, 'How many lines does a limerick have?', 'Five', ['Three', 'Four', 'Eight'], 'A limerick has five lines with an AABBA rhyme scheme.'),
    k(1, 'Which poem is about nature in three short lines?', 'A haiku', ['A limerick', 'A praise poem', 'A shape poem'], 'Haiku are brief poems, usually about nature.'),
    k(2, 'What do the first letters of these lines spell? "Rivers run to the sea / Always moving on / In the wind and sun / Never stopping"?', 'RAIN', ['RAIL', 'RAID', 'RAIS'], 'The first letters of the four lines are R, A, I and N.'),
    k(2, 'Which pattern do the lines of a limerick follow?', 'AABBA', ['ABABA', 'AAAAA', 'ABCDE'], 'Lines 1, 2 and 5 rhyme; lines 3 and 4 rhyme with each other.'),
    k(2, 'A haiku has three lines. How many syllables does each line have?', '5, 7 and 5', ['7, 5 and 7', '4, 4 and 4', '3, 5 and 3'], 'The traditional pattern is 5-7-5.'),
    k(2, 'What is a shape poem?', 'A poem whose words are arranged in the shape of its subject', ['A poem that is always written in the shape of a circle or a ring', 'A poem about geometry, angles and shapes, with no other subject', 'A poem that has exactly four lines'], 'The shape on the page adds to the meaning.'),
    k(2, 'In isiZulu and isiXhosa, what is a praise poem called?', 'Izibongo', ['Limerick', 'Haiku', 'Acrostic'], 'The poet who recites it is called an imbongi.'),
    k(2, 'Which line is the best title (epithet) for a praise poem about a brave girl?', 'Lioness of the village!', ['The girl who sat down!', 'Small thing in the corner!', 'Person near the door!'], 'Praise epithets use strong pictures and show admirable qualities.'),
    k(3, 'Which of these lines rhymes with "Hout Bay" in a limerick?', 'every day', ['near the sea', 'in a tree', 'with a grin'], '"Bay" and "day" share the same ending sound.'),
    k(3, 'Count the syllables: "Dry Karoo at dawn". How many are there?', 'Five', ['Four', 'Six', 'Seven'], 'Dry (1) Ka-roo (2, 3) at (4) dawn (5).'),
    k(3, 'Why does a limerick usually make us smile?', 'It has a bouncy rhythm and a funny idea, often with a twist at the end', ['It is always about sad animals and lonely people who are far from home', 'Its lines are all exactly the same length and have the same sound', 'It has to be recited slowly at a funeral, as a sad song for the dead and the family'], 'Humour and rhythm are the limerick\'s trademark.'),
    k(3, 'A poem about a snake is written so that the lines curl and wriggle across the page. What kind of poem is it?', 'A shape poem', ['An acrostic poem', 'A haiku', 'A limerick'], 'The layout copies the shape of the snake.'),
    k(3, 'Which line of the praise poem compares Thando\'s speed to something very fast?', 'Lightning in the soles of her shoes', ['Daughter of the dusty road, pride of her mother\'s house', 'Thando, the runner who leaves everyone far behind her', 'Fast one, who is known across the whole village'], 'Comparing her feet to lightning shows how fast she is (a metaphor).'),
    k(4, 'In "The night walks slowly down the street, switching off the lamps one by one", which device is used?', 'Personification', ['Onomatopoeia and alliteration', 'Simile', 'Rhyme scheme'], 'The night does human things: it walks and switches off lamps.'),
    k(4, 'Which feature does a praise poem share with a song or chant?', 'Repetition that people can join in with', ['A strict limit of three lines, as in a haiku', 'Rhymes at the start of every word in every line', 'Instructions for the listener'], 'Both rely on repeated lines and a strong beat.'),
    k(4, 'Which of these four lines has the right number of syllables for the first line of a haiku (5)?', 'Morning on the hill', ['A single raindrop falls today', 'Wind', 'The quiet hills of the Karoo at dawn'], 'Mor-ning (2) on (3) the (4) hill (5).'),
    k(4, 'Which is a limerick-style last line that rhymes with "Hout Bay, day"?', 'And the picnickers sadly walked away.', ['And the picnickers sadly walked home.', 'And the picnickers sadly left the park.', 'And the picnickers sadly said hello.'], 'Away rhymes with Bay and day, giving the A rhyme.'),
    k(4, 'A poet writes "crept" instead of "walked" in "The cat crept along the wall". What is the effect?', 'It shows the cat moving quietly and carefully', ['It makes the sentence rhyme with wall', 'It shows that the cat was very large and very slow', 'It changes the poem into a limerick'], 'Word choice changes the picture and mood.'),
    k(4, 'Which of these is free verse?', 'Four lines about rain with no rhyme and lines of different lengths', ['Five lines in the pattern AABBA, with a funny ending in the last line', 'Three lines of five, seven and five syllables each, about nature', 'Lines whose first letters spell the word SUN down the page'], 'Free verse has no fixed pattern or rhyme.'),
    k(5, 'A poet writes: "The taxi hoots. Someone laughs at the window. A small hand waves goodbye and the road swallows the sound." What is the mood?', 'Busy, but with a touch of sadness at parting', ['Angry, loud and violent from the beginning to the end', 'Silly and completely carefree, like a children\'s game', 'Frightened and mysterious'], 'The wave goodbye and the road swallowing the sound suggest a quiet sad parting.'),
    k(5, 'Why might a poet choose to write a poem about the rain as a free-verse poem rather than a limerick?', 'The mood is gentle, and a jokey limerick would not suit it', ['Because free verse is always easier to write and takes no thought at all', 'Because a limerick cannot ever be about weather, rain or storms', 'Because free verse must be funnier'], 'The form should suit the mood: limericks are light and humorous.'),
    k(5, 'The line "Lightning in the soles of her shoes" is a...', 'metaphor, because her shoes are said to hold lightning', ['simile, because it uses the word like to compare two things', 'rhyme, because it ends in the word shoes at the end of the line', 'refrain, because it is repeated'], 'It directly says the soles hold lightning without using like or as.'),
  ],
};

// ───────────────────────── 7: read and answer: stories (Grade 4) ─────────────────────────

const U7: Unit = {
  id: 'english-read-stories-a',
  title: B('Lees en beantwoord: stories A', 'Read and answer: stories A'),
  blurb: B('Drie kort stories met gewone en slim leesbegripvrae.', 'Three short stories, each followed by questions from "easy to find" to "think about it".'),
  pic: 'open-book',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 1, 'Reading comprehension: short story and personal recount'),
    cap('R', 4, 2, 'Reading comprehension: short story, retell in sequence'),
    cap('R', 4, 4, 'Reading comprehension: short story, characters and feelings'),
  ],
  pages: [
    pg(
      'How to answer comprehension questions',
      `Read each story once for enjoyment, then again for detail. Look at the question words.\n\nLiteral questions (who, what, where, when): the answer is stated in the text. Find the words and check.\nInferential questions (why, how do you know, what does this tell us): the answer is not stated. Use clues and your own knowledge.\nEvaluative questions (do you agree, was it fair): give your opinion and a reason.\n\nIn this unit every question quotes the part of the story it needs, so you can practise on its own. Read the three stories to enjoy them first.`,
      { pic: 'open-book' },
    ),
    pg(
      'Story 1: The cake at the taxi rank',
      `Lwazi's mother sold vetkoek at the taxi rank every morning, and on Saturdays Lwazi helped. This Saturday was his tenth birthday, but nobody had said a word about it. "Maybe they forgot," he thought sadly, as he counted the change into a tin.\n\nAt noon a taxi hooted three times. Out jumped Uncle Sandile, holding a huge box. Behind him came Lwazi's friends, singing at the top of their voices. The driver, the traffic officer and even the woman who sold oranges joined in. "Happy birthday, Lwazi!" they shouted.\n\nInside the box was a chocolate cake shaped like a football. Lwazi laughed until his cheeks hurt. "I thought you had forgotten," he said. His mother smiled. "We only hid it, my boy."`,
      { pic: 'birthday-cake' },
    ),
    pg(
      'Story 2: Nandi and the wobbly tooth',
      `Nandi's front tooth had been wobbly for a week. At breakfast it hung by a thread. "Don't touch it," warned her brother Jabu, "or it will fall out in your porridge." Nandi touched it. Nothing happened.\n\nAt school, Ms Pillay held up a big red apple. "Who wants a bite?" she asked. Nandi hesitated. She loved apples, but her tooth was so loose. Then she took a careful bite. CRUNCH! The tooth stayed in the apple, with a tiny red dot on it.\n\nNandi stared at the apple, then at the tooth, and burst out laughing. "The apple won!" she cried. That night she put the tooth under her pillow, and in the morning there was a shiny five-rand coin.`,
      { pic: 'red-apple' },
    ),
    pg(
      'Story 3: A big fish at the dam',
      `Sizwe and his father had been fishing at the dam since dawn, but the fish were not biting. By late afternoon, grey clouds rolled in over the hills. "We should pack up," Papa said.\n\nJust then Sizwe's rod bent almost double. "I've got something big!" he shouted. He reeled and pulled for ten minutes while thunder grumbled in the distance. At last a silver carp flopped onto the bank. It was as long as his arm.\n\n"Hurry!" laughed Papa as the first fat raindrops fell. They grabbed their things and ran to the bakkie, soaked and shouting with joy. "Nobody will believe me," said Sizwe. Papa grinned. "Then we had better take a photo before the rain ruins my phone."`,
      { pic: 'fishing-pole' },
    ),
  ],
  asks: [
    k(1, 'In Story 1, what did Lwazi\'s mother sell at the taxi rank?', 'Vetkoek', ['Oranges', 'Chocolate cake', 'Newspapers'], 'The story says she "sold vetkoek at the taxi rank every morning".'),
    k(1, 'What was special about the Saturday in Story 1?', 'It was Lwazi\'s tenth birthday', ['It was the day of a football match', 'It was his mother\'s birthday', 'It was the last day of school'], 'The first paragraph says "This Saturday was his tenth birthday".'),
    k(1, 'In Story 2, why did Jabu warn Nandi not to touch her tooth?', 'It might fall out into her porridge', ['It might bleed all over the table', 'The teacher would be cross with her', 'It was not yet time to go to school'], 'He said it "will fall out in your porridge".'),
    k(1, 'In Story 3, what did Sizwe catch?', 'A silver carp', ['A large catfish', 'A rubber boot', 'A tiny bream'], 'The text says "a silver carp flopped onto the bank".'),
    k(2, 'Story 1: "Maybe they forgot," he thought sadly. How did Lwazi feel at that moment?', 'Disappointed', ['Furious and angry', 'Bored', 'Proud'], 'He thought nobody had remembered his birthday, so he felt let down.'),
    k(2, 'Story 1: Who hooted three times at noon?', 'A taxi', ['The traffic officer', 'The orange seller', 'Lwazi\'s friends'], 'The story says "a taxi hooted three times".'),
    k(2, 'Story 1: What was the cake shaped like?', 'A football', ['A vetkoek', 'A taxi', 'A birthday hat'], '"A chocolate cake shaped like a football."'),
    k(2, 'Story 2: What happened to the tooth when Nandi bit the apple?', 'It stayed in the apple', ['It fell into her porridge', 'It broke into two pieces', 'It flew across the classroom'], 'The tooth stayed in the apple with a tiny red dot on it.'),
    k(2, 'Story 2: What was under Nandi\'s pillow in the morning?', 'A five-rand coin', ['A new tooth', 'A note from Jabu', 'A red apple'], 'The tooth fairy left a shiny five-rand coin.'),
    k(2, 'Story 3: What happened as Sizwe landed the fish?', 'Rain began to fall', ['His father fell into the dam', 'The rod snapped in two', 'The sun set behind the hills'], '"The first fat raindrops fell."'),
    k(3, 'Story 1: "We only hid it, my boy." What does this tell us about the adults?', 'They had planned a surprise and not forgotten', ['They had forgotten the birthday and were very sorry', 'They did not have enough money to buy a cake for him', 'They wanted him to stay at work all day'], 'Hiding the cake shows it was a planned secret surprise.'),
    k(3, 'Story 1: The text says "Lwazi laughed until his cheeks hurt." What does this show?', 'He was extremely happy and amused', ['He had been hit on the face by a ball that morning', 'He felt too cold in the morning', 'He was cross with his friends for being late to the party'], 'Laughing until it hurts shows joy.'),
    k(3, 'Story 2: Why did Nandi hesitate before taking a bite?', 'She loved apples but her tooth was very loose', ['She was afraid of Ms Pillay', 'She did not like the colour red or the taste of apples', 'She had already eaten at breakfast'], 'The text says she loved apples "but her tooth was so loose".'),
    k(3, 'Story 2: Nandi cried "The apple won!" What does this tell us about her mood?', 'She was amused rather than upset', ['She was angry with the teacher for the apple', 'She was afraid of the dentist', 'She was sorry she took a bite'], 'She "burst out laughing", so she found it funny.'),
    k(3, 'Story 3: Which event happened FIRST?', 'The fish were not biting', ['Sizwe\'s rod bent almost double', 'Thunder grumbled in the distance', 'They ran to the bakkie'], 'The story begins with the long wait, then the bite, then the storm.'),
    k(3, 'Story 3: What does "soaked" mean in "soaked and shouting with joy"?', 'Completely wet', ['Very tired', 'Quite hungry', 'Rather cold and tired'], 'The rain made them wet through.'),
    k(4, 'Story 1: Which sentence is the best summary?', 'Lwazi thinks his birthday is forgotten, but his friends planned a surprise.', ['Lwazi helps his mother to sell vetkoek at the taxi rank every Saturday morning.', 'Uncle Sandile drives a taxi and sings at the top of his voice to all his friends.', 'A boy eats a football-shaped cake that he bought for himself at the market.'], 'A summary gives the main idea of the whole story.'),
    k(4, 'Story 2: What is the most likely reason that the story has the word "CRUNCH!" in capital letters?', 'To show the loud sound and a dramatic moment', ['To show that Nandi was shouting at Ms Pillay', 'To show the apple was made of plastic', 'To show it was the title of the story'], 'Capitals make us hear the sound: onomatopoeia.'),
    k(4, 'Story 3: Why did Papa say "We should pack up"?', 'The grey clouds meant a storm was coming', ['He was tired of waiting for the fish to bite the hook', 'He wanted to go home for lunch', 'He had forgotten to bring a net'], '"Grey clouds rolled in", which usually brings rain.'),
    k(4, 'Story 3: Why did Sizwe say "Nobody will believe me"?', 'His fish was so big that people might doubt his story', ['He had lied about catching anything and wanted to hide it', 'He was too shy to speak to anyone', 'His father had told him to keep it secret'], 'The fish was as long as his arm, so people may not believe it without proof.'),
    k(4, 'Which story shows a character who solved a problem by laughing?', 'Story 2: Nandi and the wobbly tooth', ['Story 1: The cake at the taxi rank in town', 'Story 3: A big fish at the dam', 'None of the three stories'], 'Nandi laughed when the tooth stayed in the apple.'),
    k(5, 'Story 3: Compare Sizwe at the beginning (no fish) and the end (big carp). How do his feelings change?', 'From patient and a little bored to thrilled and proud', ['From excited and cheerful to frightened and nervous', 'From angry and cross to sleepy and peaceful at the end', 'From jealous to calm'], 'He starts with a long fruitless wait and ends "shouting with joy".'),
    k(5, 'Story 1: Why did the writer include the driver, the traffic officer and the orange seller?', 'To show that the whole community cared about Lwazi', ['To make the story as long as possible for the reader', 'To warn readers about taxi dangers', 'To explain how vetkoek is cooked'], 'Many people joining in shows the warm community around the boy.'),
    k(5, 'Which title would also suit Story 2 well?', 'The Apple That Won', ['A Day at the Dentist', 'The Magic Porridge', 'Jabu\'s Secret'], 'The title captures the main funny event: the apple pulling out the tooth.'),
  ],
};

// ───────────────────────── 8: read and answer: stories (Grade 5–6) ─────────────────────────

const U8: Unit = {
  id: 'english-read-stories-b',
  title: B('Lees en beantwoord: stories B', 'Read and answer: stories B'),
  blurb: B('Twee langer stories met afleidings, stemming en boodskap.', 'Two longer stories: read between the lines for mood, meaning and message.'),
  pic: 'books',
  ages: ['9-11'],
  caps: [
    cap('R', 5, 4, 'Reading comprehension: short story, inference and mood'),
    cap('R', 6, 2, 'Reading comprehension: short story, stereotyping and drawing conclusions'),
    cap('R', 6, 3, 'Reading comprehension: short story, central idea and characters\' feelings'),
  ],
  pages: [
    pg(
      'Reading between the lines',
      `Longer stories hide things that the writer shows but does not say. To understand them, read between the lines.\n\nMood: the feeling of the story, built from setting, weather and word choice ("flickering lights" feel uneasy).\nInference: a conclusion from clues. If a girl checks her watch again and again, we infer she is worried about time.\nPoint of view: who tells the story, "I" (first person) or "he/she" (third person).\nCentral idea (theme): the big message, such as "kindness comes back to you".\nSymbol: an object that stands for an idea, such as a lamp for hope.\n\nWhile you read the two stories below, notice the clues and ask: what is the writer telling me without saying it?`,
      { pic: 'thinking-face' },
    ),
    pg(
      'Story 1: The last bus',
      `I checked my watch again. Five past six, and the last bus to Nyanga had left at six. Wind pushed a plastic bag across the empty platform, and the lights above me began to flicker. I had promised my mother I would be home before dark, and now the sky was turning the colour of a bruise.\n\nA man in a long grey coat walked towards me. My stomach tightened. He stopped a metre away and cleared his throat. "Are you waiting for the number 14?" he asked. I nodded, unable to speak. "It broke down at the corner," he said kindly. "The driver sent me to tell anyone still here. I'm his brother. My car is outside; I can take you."\n\nI stared at his polished shoes. Something in his calm voice made me want to trust him, but I also remembered Mama's rule. I took out my phone. "Thank you, sir," I said, "but I will phone my father first."\n\nHe smiled. "That is the right thing to do."`,
      { pic: 'bus' },
    ),
    pg(
      'Story 2: The lamp seller',
      `Long ago in a market town, an old woman sold clay lamps. Every evening, when the other sellers were packing up, she lit one of her lamps and set it on her stall. Travellers thought it a strange habit, because there was still light in the sky.\n\nOne evening a rich merchant stopped. "Why do you waste oil?" he scoffed. The old woman only smiled.\n\nThat night a great storm rolled over the plain, and the merchant lost his way in the dark. For hours he stumbled between the thorn bushes, until at last he saw a small steady glow in the distance. He walked towards it and found himself back at the market, beside the old woman's stall.\n\n"You lit your lamp for people like me," he said. "I laughed, and you saved me." She nodded. "A light is not wasted if it brings one person home."`,
      { pic: 'candle', fun: 'Clay lamps like these have been used for thousands of years in Africa, the Middle East and Asia, long before electric light.' },
    ),
  ],
  asks: [
    k(1, 'Story 1: What time did the last bus to Nyanga leave?', 'Six o\'clock', ['Five past six', 'Half past five', 'Seven o\'clock'], 'The narrator says "the last bus to Nyanga had left at six".'),
    k(1, 'Story 1: From whose point of view is the story told?', 'The narrator, in the first person', ['An outside narrator who knows everyone\'s thoughts', 'The man in the grey coat', 'The bus driver'], 'The word "I" shows a first-person narrator.'),
    k(1, 'Story 2: What did the old woman sell?', 'Clay lamps', ['Lamp oil', 'Thorn bushes', 'Iron pots'], 'The first sentence says she "sold clay lamps".'),
    k(1, 'Story 2: Who laughed at the old woman?', 'A rich merchant', ['The other sellers', 'A traveller with a lamp', 'A child from the town'], 'The merchant "scoffed" at what he saw as wasted oil.'),
    k(2, 'Story 1: "the sky was turning the colour of a bruise." What does this tell us about the sky?', 'It was becoming dark and purplish', ['It was clear and bright blue', 'It was full of bright orange clouds', 'It was covered in stars'], 'A bruise is dark purple-blue, so evening was falling.'),
    k(2, 'Story 1: Which word best describes the mood at the start?', 'Tense and lonely', ['Cheerful and busy', 'Silly and relaxed', 'Warm and cosy'], 'Empty platform, wind, flickering lights and a promise to be home early build an uneasy mood.'),
    k(2, 'Story 1: "My stomach tightened." How did the narrator feel?', 'Nervous or afraid', ['Hungry and thirsty', 'Bored', 'Proud'], 'A tightened stomach is a common sign of fear.'),
    k(2, 'Story 1: What did the man say had happened to the bus?', 'It had broken down at the corner', ['It had been stolen by thieves', 'It had left early because of the rain', 'It had gone to another station'], 'He told her "It broke down at the corner".'),
    k(2, 'Story 2: When did the old woman light her lamp?', 'Every evening, while it was still light', ['Only on stormy nights when the merchants were home', 'Once a year at the market', 'Only when travellers were present'], 'She lit it "every evening, when the other sellers were packing up".'),
    k(2, 'Story 2: What happened to the merchant that night?', 'He got lost in a storm', ['He was robbed by thieves', 'He lit a lamp of his own', 'He slept in the old woman\'s house'], 'The storm made him lose his way in the dark.'),
    k(3, 'Story 1: Why did the narrator decide to phone her father?', 'Her mother\'s rule about strangers', ['She wanted to complain to her father about the bus', 'Her phone battery was nearly flat', 'She had to ask him to bring her some money for a bus'], 'She "remembered Mama\'s rule" about trusting strangers.'),
    k(3, 'Story 1: The man says "That is the right thing to do." What does this show about him?', 'He respects caution and is probably honest', ['He is angry that she did not trust him or his brother', 'He is trying to trick her', 'He wants her to hurry up and decide before it gets dark'], 'A man with bad intentions would not praise her caution.'),
    k(3, 'Story 1: Why does the writer mention his "polished shoes"?', 'It is a small clue that he is neat and honest', ['It shows that the platform was dirty and badly kept', 'It tells us that he is a bus driver in uniform', 'It shows that he is about to run away from the platform'], 'Small details of appearance help the narrator judge him.'),
    k(3, 'Story 2: Why did the other travellers find the lamp strange?', 'It was lit while there was still daylight', ['It was made of clay and had a wide, flat shape', 'It had a loud noise that frightened the travellers', 'It was placed in a busy market in the afternoon'], '"There was still light in the sky".'),
    k(3, 'Story 2: In "he scoffed", what does scoffed mean?', 'Spoke in a mocking way', ['Spoke in a quiet whisper', 'Spoke in a frightened way', 'Spoke in a sleepy way'], 'He was making fun of her habit.'),
    k(3, 'Story 2: What led the merchant back to the market?', 'The glow of the old woman\'s lamp', ['The sound of the market bell', 'The light of the full moon shining over the plain', 'A map that another traveller had given him earlier'], 'He saw "a small steady glow in the distance".'),
    k(4, 'Story 1: Which lesson does the story teach?', 'Be careful and check with someone you trust before going off with a stranger', ['Never talk to anyone at a bus stop under any circumstances at all, even in daylight', 'Buses always break down in the evening', 'You should avoid waiting in the dark'], 'The narrator\'s choice is rewarded: the lesson is about caution and still being polite.'),
    k(4, 'Story 1: Which of these sentences would be most likely at the very end of the story?', 'My father arrived soon, and I was glad I had called.', ['The bus was repaired and returned and went on to Nyanga.', 'I never went to the platform at that hour again.', 'The man in grey disappeared forever into the night.'], 'It fits the narrator\'s careful choice and brings the story to a gentle close.'),
    k(4, 'Story 1: The writer ends with the man smiling. Why is this a good choice?', 'It relieves the tension and shows the man meant well', ['It proves that the man was dangerous and had a secret plan', 'It makes the story funny and silly for the reader', 'It starts a brand new problem for the narrator'], 'The smile releases the tension built through the story.'),
    k(4, 'Story 2: What is the central idea?', 'A small act of kindness can help someone later', ['Merchants are rich and cruel to everyone in the town', 'Lamps are better than the moon for travelling at night', 'Old people should not sell things at a market at night'], 'The old woman\'s lamp helped the merchant who mocked her.'),
    k(4, 'Story 2: "A light is not wasted if it brings one person home." What does this mean beyond lamps?', 'Kindness is never wasted when it helps one person', ['Lamps should be lit during the whole day and the whole night', 'Merchants should buy much more oil from the market stalls', 'Home is always the best place to be at night'], 'The lamp is a symbol for kind acts.'),
    k(4, 'Story 2: How did the merchant\'s attitude change?', 'He went from mocking her to thanking her', ['He went from thanking her to mocking her', 'He stayed angry at everyone', 'He became afraid of lamps'], 'He first said she wasted oil, and later said "You saved me".'),
    k(5, 'Story 2: What is the lamp a symbol of?', 'Hope and kindness', ['Wealth and success', 'Danger and warnings', 'Old age and weakness'], 'The steady light guides someone who is lost, which stands for care.'),
    k(5, 'Compare the two stories. What do the old woman and the narrator of Story 1 have in common?', 'Both act wisely, which turns out well', ['Both are frightened of strangers and of the dark', 'Both lose their way in the dark and then find it again', 'Both laugh at someone else\'s mistake'], 'The old woman plans ahead and the narrator is careful: both show good judgment.'),
    k(5, 'A reader says "The man in Story 1 must be a criminal because he wears a long grey coat." What is wrong with this thinking?', 'It judges by appearance, a stereotype, with no evidence in the story', ['The coat is too long to be a disguise for any criminal who wants to hide in the dark at the station', 'Criminals never wear grey coats, so he cannot be one', 'The story says that he is the driver of the broken bus'], 'Judging from clothes alone is a stereotype; the story shows he was telling the truth.'),
  ],
};

// ───────────────────────── 9: read and answer: information texts (nature) ─────────────────────────

const U9: Unit = {
  id: 'english-read-info-a',
  title: B('Lees en beantwoord: inligtingsteks A', 'Read and answer: information texts A'),
  blurb: B('Meerkatte, bobbejaanbome en ŉ feitelêer: vind die feite.', 'Meerkats, baobabs and a fact file: find, compare and explain the facts.'),
  pic: 'newspaper',
  ages: ['6-8', '9-11'],
  caps: [
    cap('R', 4, 3, 'Reading information texts: descriptions of animals and plants'),
    cap('R', 5, 1, 'Reading information texts with visuals: tables and fact files'),
    cap('R', 6, 4, 'Reading information texts: main idea, supporting details and cause and effect'),
  ],
  pages: [
    pg(
      'Text 1: Meerkats, a team in the desert',
      `Meerkats are small mammals that live in the dry Kalahari. They live in groups called mobs, which can have up to forty members. A mob shares an underground burrow with many tunnels and rooms. The burrow keeps the animals cool during the day and warm at night.\n\nWhile most of the mob searches for beetles, scorpions and lizards, one meerkat stands guard on a rock or a bush. If it sees a hawk or a snake, it barks a warning and the others dash for the nearest hole.\n\nYoung meerkats are called pups. Older members teach them how to remove the sting from a scorpion before eating it. Without teamwork, meerkats could not survive in the open desert.`,
      { pic: 'otter' },
    ),
    pg(
      'Text 2: The baobab, the upside-down tree',
      `The baobab is one of Africa's most remarkable trees. It grows in the hot, dry lands of the north of South Africa, such as Limpopo. In winter it loses its leaves, and its bare branches look like roots reaching into the sky, so people call it the "upside-down tree".\n\nThe fat trunk stores thousands of litres of water, which helps the tree to survive long droughts. Some baobabs live for more than a thousand years.\n\nThe large white flowers open at night and are visited by bats and moths. The hard fruit holds a dry white pulp that is rich in vitamin C. People mix it with water to make a tangy drink.`,
      { pic: 'deciduous-tree' },
    ),
    pg(
      'Text 3: Fact file of three animals',
      `Fact file (approximate figures):\n\nLion: weight 190 kg (male); lives in a pride; eats meat; hunts mostly at dusk and at night.\nSpringbok: weight 40 kg; lives in herds; eats grass and leaves; can leap high when excited (called "pronking").\nHoney badger: weight 12 kg; lives alone; eats insects, small animals and honey; very fearless.\n\nTables like this one let us compare things quickly. Read across a row to learn about one animal, and down a column to compare all the animals on one feature (for example, weight).`,
      { pic: 'clipboard' },
    ),
  ],
  asks: [
    k(1, 'What is a group of meerkats called?', 'A mob', ['A pride', 'A herd', 'A flock'], 'Text 1 says meerkats "live in groups called mobs".'),
    k(1, 'Where do meerkats live?', 'In the dry Kalahari', ['In the cold Drakensberg', 'On the beaches of Durban', 'In the rain forest of Congo'], 'The first sentence of Text 1 gives the home as the Kalahari.'),
    k(1, 'What do people call the baobab?', 'The upside-down tree', ['The Christmas tree of the bushveld', 'The giant sponge of the north', 'The rain tree of the desert'], 'Its bare branches look like roots in the air.'),
    k(1, 'Which animal in the fact file weighs the least?', 'Honey badger', ['Lion', 'Springbok', 'They weigh the same'], 'The honey badger weighs 12 kg, less than 40 kg and 190 kg.'),
    k(2, 'Text 1: What does a sentry meerkat do?', 'It stands guard and barks a warning of danger', ['It searches for beetles and lizards in the burrow', 'It teaches the pups how to hunt scorpions', 'It builds the tunnels of the burrow all day'], 'One meerkat guards and warns the rest.'),
    k(2, 'Text 1: What are young meerkats called?', 'Pups', ['Cubs', 'Calves', 'Chicks'], 'The text says "Young meerkats are called pups."'),
    k(2, 'Text 2: What does the baobab\'s trunk store?', 'Thousands of litres of water', ['Hundreds of litres of milk and honey', 'Heaps of dry fruit for the winter', 'Large amounts of sweet honey'], 'It stores water for droughts.'),
    k(2, 'Text 2: When do the baobab\'s flowers open?', 'At night', ['At noon', 'In the early morning only', 'They never open'], 'The text says the flowers "open at night".'),
    k(2, 'Text 3: Which animal lives alone?', 'Honey badger', ['Lion', 'Springbok antelope', 'Meerkat'], 'The fact file says the honey badger lives alone.'),
    k(2, 'Text 3: What is "pronking"?', 'A springbok leaping high when excited', ['A lion hunting at dusk', 'A honey badger eating honey in a tree', 'A meerkat standing guard on a rock'], 'The fact file names it in brackets.'),
    k(3, 'Text 1: Why do meerkats live in burrows?', 'The burrows keep them cool by day and warm by night', ['The burrows are the only place where all their food grows', 'Burrows protect them from all rain in the Kalahari desert', 'They are afraid of the sun in every season'], 'The text gives the reason: temperature control.'),
    k(3, 'Text 1: "Without teamwork, meerkats could not survive in the open desert." Which detail supports this?', 'One meerkat stands guard while others forage', ['Meerkats are small mammals of the dry Kalahari desert', 'They can have up to forty members in a mob in the desert', 'They eat beetles, scorpions and lizards for their food'], 'Guarding while others forage is a clear example of teamwork.'),
    k(3, 'Text 2: Why does the baobab have bare branches in winter?', 'It loses its leaves in winter', ['It is dead until spring', 'It has been struck by lightning', 'Animals have eaten all its leaves'], 'The text says it "loses its leaves".'),
    k(3, 'Text 2: What does the baobab\'s fruit contain?', 'A dry white pulp rich in vitamin C', ['A sweet red juice that is very rich in sugar', 'Seeds that grow straight into carrots', 'A heavy liquid used as cooking oil'], 'The text gives the pulp\'s description.'),
    k(3, 'Text 3: Which animal weighs about four times as much as a springbok does?', 'None: the lion is nearly five times heavier', ['The honey badger of the fact file', 'The meerkat from Text 1 above', 'Both the lion and the honey badger weigh that much'], '190 ÷ 40 is a little under 5, so the lion is nearly five times heavier.'),
    k(4, 'Text 1 has a main idea. Which is it?', 'Meerkats survive by working together', ['Meerkats eat only scorpions and beetles all year', 'Hawks and snakes are dangerous animals to meerkats', 'Burrows have many tunnels and rooms underground'], 'The final sentence states it, and the details support it.'),
    k(4, 'Text 2: "The fat trunk stores thousands of litres of water, which helps the tree to survive long droughts." What is the cause and what is the effect?', 'Cause: the trunk stores water. Effect: the tree survives droughts.', ['Cause: the tree survives droughts. Effect: the trunk stores water for it.', 'Cause: the tree loses its leaves. Effect: the trunk gets fat.', 'Cause: people drink the juice. Effect: the tree grows tall.'], 'Water stored in the trunk is why the tree survives dry years.'),
    k(4, 'Text 3: Which feature can be compared across all three animals in the fact file?', 'Their weight', ['Their favourite colour', 'The sound of their voices', 'Their birth month'], 'Weight is listed for every animal.'),
    k(4, 'Which of these is an OPINION, not a fact?', 'The baobab is the most beautiful tree.', ['Some baobabs can live for over a thousand years.', 'Baobab flowers open at night to attract moths.', 'The baobab trunk stores a lot of water.'], 'Beautiful depends on opinion; the others can be checked.'),
    k(4, 'Text 1 says some meerkats guard "on a rock or a bush". Why is a high place useful?', 'The guard can see any danger from far away', ['It keeps the guard cool all day and all night', 'It helps the guard to dig quickly into a hole', 'It hides the guard from the hot midday sun'], 'A high spot gives a better view of approaching hawks or snakes.'),
    k(4, 'In the fact file, which animal eats both plants and no meat?', 'Springbok', ['Lion', 'Honey badger', 'None of them'], 'The springbok eats grass and leaves.'),
    k(5, 'Text 2 says people call the baobab the "upside-down tree". Why is this a good name?', 'The bare branches look like roots in the air', ['It grows mainly underground like a root', 'It hangs down from tall cliffs and caves', 'It grows only in winter, when there are no leaves'], 'The name is a metaphor drawn from how the tree looks without leaves.'),
    k(5, 'A learner says "Texts 1 and 2 are both about how living things survive in dry places." Which detail from each text supports this?', 'Meerkats use burrows to stay cool; baobabs store water', ['Meerkats eat beetles and lizards; baobabs have white flowers', 'Meerkats have pups in a burrow; baobabs live for a long time', 'Meerkats bark a warning; baobabs make a tangy drink'], 'Burrows and water-storing trunks are both adaptations to the dry heat.'),
    k(5, 'If you wanted to find which animal is heaviest, which text feature would help you most?', 'The fact file with weights', ['A photograph of a lion\'s mane in the sun', 'A paragraph about how meerkat pups learn', 'The title of Text 2, "The baobab"'], 'A table lets you compare numbers fast.'),
  ],
};

// ───────────────────────── 10: read and answer: information texts (places, science, opinion) ─────────────────────────

const U10: Unit = {
  id: 'english-read-info-b',
  title: B('Lees en beantwoord: inligtingsteks B', 'Read and answer: information texts B'),
  blurb: B('ŉ Eiland met geskiedenis, die sout in die see en ŉ mening: feit of mening?', 'An island with a history, why the sea is salty, and an opinion piece: fact, cause and point of view.'),
  pic: 'compass',
  ages: ['9-11'],
  caps: [
    cap('R', 5, 3, 'Reading information texts with visuals: descriptions of places and cause and effect'),
    cap('R', 6, 1, 'Reading for fact and opinion, bias and the writer\'s point of view'),
    cap('R', 6, 4, 'Reading information texts: cause and effect, inferences, fact and opinion'),
  ],
  pages: [
    pg(
      'Text 1: Robben Island',
      `Robben Island is a small, flat island in Table Bay, about seven kilometres from the shore near Cape Town. For hundreds of years it was used as a place of banishment: sick people, soldiers and many prisoners were sent there.\n\nIn the twentieth century it became a prison for political prisoners, people who had opposed the unjust apartheid laws. Nelson Mandela spent eighteen of his twenty-seven years in prison on the island.\n\nToday Robben Island is a museum. Visitors take a ferry from the Cape Town waterfront, and former prisoners often act as guides. In 1999 it became a World Heritage Site, which means that it is protected because it is important to everyone in the world.`,
      { pic: 'ferry' },
    ),
    pg(
      'Text 2: Why is the sea salty?',
      `Rainwater is slightly acidic, and as it falls on land it slowly wears away rocks. The water carries tiny amounts of dissolved minerals, called salts, into streams and rivers. The rivers carry the salts to the sea.\n\nWhen the Sun heats the sea, pure water evaporates and rises into the air as vapour. The salts cannot evaporate, so they stay behind in the sea. Over millions of years the amount of salt has built up.\n\nThat is why rivers taste fresh but the ocean tastes salty. If you leave a bowl of seawater in the sun, the water will disappear and a white crust of salt will remain.`,
      { pic: 'water-wave' },
    ),
    pg(
      'Text 3: Letter to the editor',
      `Dear Editor\n\nI think that our school should start an hour later. Everyone knows that teenagers and children are too sleepy to learn before eight o'clock, so classes are completely wasted. Nobody can possibly learn anything at half past seven, and any teacher who disagrees clearly does not care about children's health.\n\nIn fact, a later start would solve all our problems at once: there would be no late-coming, no tired pupils and better marks for everyone. It is obviously the best idea for our school.\n\nYours faithfully\nAyesha Moosa, Grade 6`,
      { pic: 'envelope' },
    ),
  ],
  asks: [
    k(1, 'Text 1: Where is Robben Island?', 'In Table Bay, near Cape Town', ['In the Indian Ocean near Durban', 'In the Orange River near Upington', 'In Lake St Lucia near Richards Bay'], 'The text says it lies in Table Bay, about seven kilometres from the shore.'),
    k(1, 'Text 1: What is Robben Island today?', 'A museum', ['A prison', 'A hospital', 'A farm'], 'The text says "Today Robben Island is a museum".'),
    k(1, 'Text 2: What are "salts" in this text?', 'Dissolved minerals from rocks', ['Tiny fish that live in the rivers and streams', 'Gases that rise from the sea', 'Pieces of ice that melt in the sun and sea'], 'The text says rain carries "dissolved minerals, called salts".'),
    k(1, 'Text 3: Who wrote the letter?', 'Ayesha Moosa, a learner', ['The editor of the school newspaper', 'A teacher at the school in the town', 'The principal of the school'], 'It is signed Ayesha Moosa, Grade 6.'),
    k(2, 'Text 1: How many years did Nelson Mandela spend on Robben Island?', 'Eighteen', ['Twenty-seven', 'Seven', 'Ninety-nine'], 'He spent eighteen of his twenty-seven years in prison on the island.'),
    k(2, 'Text 1: Who often act as guides today?', 'Former prisoners', ['Soldiers from the old fort', 'Ferry captains from the harbour', 'Scientists from a university'], 'The text says former prisoners often act as guides.'),
    k(2, 'Text 2: What happens to the water when the Sun heats the sea?', 'It evaporates and the salt stays behind', ['The salt evaporates and the water stays', 'The salt and water both disappear', 'The water turns into rock'], 'Pure water evaporates; salts cannot.'),
    k(2, 'Text 2: What would be left if you let a bowl of seawater dry in the sun?', 'A white crust of salt', ['A layer of mud and stones', 'A small pile of sand and some dust', 'Nothing at all'], 'The salt stays behind.'),
    k(2, 'Text 3: What does the writer want?', 'The school to start later', ['The school to stop all homework for the year', 'The school to close for a week', 'The school to hire more teachers'], 'The first sentence states her wish.'),
    k(2, 'Text 3: How does the writer end the letter?', 'Yours faithfully', ['Yours sincerely, Ayesha', 'Dear Editor', 'Best of luck for the new year'], 'A letter beginning "Dear Editor" ends with "Yours faithfully".'),
    k(3, 'Text 1: What does "World Heritage Site" mean in this text?', 'A place protected because it matters to everyone', ['A place where only world leaders and their guests may visit', 'A building that is more than a thousand years old and very large', 'A museum that charges visitors a lot of money'], 'The text explains it in the same sentence.'),
    k(3, 'Text 1: "banishment" is used for sending people to the island. What does it mean?', 'Being sent away as a punishment', ['Being invited to visit for a holiday', 'Being taught new skills at a school', 'Being given a job on the ferry'], 'Banishment means forced removal from a place.'),
    k(3, 'Text 2: Why do rivers taste fresh when the ocean tastes salty?', 'Rivers keep flowing to the sea, which collects the salts', ['Rivers have no minerals in them at all, even in the mountains', 'The Sun makes the sea water taste of salt by heating it', 'Fish put salt into the ocean'], 'Salts flow into the sea and build up, because only water evaporates.'),
    k(3, 'Text 2: Which signal word shows a cause and effect link in "The salts cannot evaporate, so they stay behind in the sea"?', 'so', ['cannot', 'in', 'behind'], '"So" links the cause (they cannot evaporate) to the effect (they stay).'),
    k(3, 'Text 3: Which sentence is a fact that could be checked?', 'The school day starts at half past seven.', ['It is obviously the best idea for our school.', 'Nobody can possibly learn anything at half past seven.', 'A later start would solve all our problems at once.'], 'A start time can be checked; the others are opinions or exaggerations.'),
    k(3, 'Text 2: Which of these shows that salt stays behind when water evaporates?', 'A white crust of salt is left in a bowl of seawater that dries in the sun', ['A bowl of seawater turns into fresh water when it is left in the sun', 'The salt rises into the air together with the water vapour and clouds', 'The seawater turns into a layer of sand when the sun has dried it'], 'Only the pure water evaporates, so the salts are left behind as a crust.'),
    k(4, 'Text 3: "Everyone knows that teenagers and children are too sleepy to learn before eight." What technique is Ayesha using?', 'A sweeping claim with no evidence', ['A careful quote from an expert', 'A table of research results', 'A polite request to the principal'], 'She says "everyone knows" without giving evidence.'),
    k(4, 'Text 3: Which phrase shows bias against a group of people?', 'any teacher who disagrees clearly does not care', ['Dear Editor', 'a later start would solve all our problems at once', 'Grade 6 at the school'], 'It unfairly accuses everyone who disagrees.'),
    k(4, 'Text 3: How could Ayesha make her letter more convincing?', 'Give evidence, such as research about sleep', ['Use more words like "obviously", "everyone" and "nobody" in every line', 'Make the letter much longer and more dramatic', 'Say that nobody else has an opinion on the topic'], 'Facts and reasons persuade better than strong words alone.'),
    k(4, 'Text 1: Which statement can we infer?', 'Many people suffered on the island, and it is remembered today', ['Robben Island has always been a happy holiday place for families', 'Nobody visits the island nowadays except guards', 'The island is very far from Cape Town and the shore'], 'The history of prisoners, the museum and the World Heritage status show it is remembered.'),
    k(4, 'Which of these is the main idea of Text 2?', 'The sea is salty because rivers bring it minerals and water evaporates', ['Rivers are cleaner than oceans because they flow fast and clear all year', 'The Sun is hotter in summer than in winter in the south', 'Rain is a gift from the sky to all living things'], 'It sums up the whole text.'),
    k(5, 'Text 3 uses words such as "completely", "nobody" and "all". What effect do they have?', 'They exaggerate, making the argument sound stronger than it is', ['They prove that the letter is based on careful science', 'They make the letter more polite and friendly to all of the teachers', 'They show that the writer is unsure about her views'], 'Absolute words can sound convincing but are often unfair or untrue.'),
    k(5, 'Compare Text 2 and Text 3. What is the main difference?', 'Text 2 gives facts; Text 3 gives an opinion', ['Text 2 is a story about rivers; Text 3 is a poem', 'Text 2 is a letter to a friend; Text 3 is a recipe', 'Both texts argue against something in the world'], 'Text 2 informs; Text 3 persuades.'),
    k(5, 'Why might Robben Island\'s history be told by former prisoners?', 'They give first-hand accounts, which makes history real', ['They are better at steering ferries than other people', 'They are the only people who are allowed to speak on the island', 'They know nothing about Cape Town or its harbour'], 'Eyewitness accounts add personal truth to the facts.'),
  ],
};

export const UNITS_ENGLISH31: Unit[] = [U6, U7, U8, U9, U10];
